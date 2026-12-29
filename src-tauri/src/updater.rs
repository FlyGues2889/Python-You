//! 自更新：查 GitHub Release → 下载新版单文件 exe → SHA256 校验 → 换掉自身并重启。
//!
//! 不用 tauri-plugin-updater：它在 Windows 上只支持 NSIS/MSI 安装包，本项目只发单文件 exe。
//! 仓库地址在构建期由 build.rs 从 `git remote get-url origin` 取（终端用户机器上不一定有 git）。
//! 新旧判定看 release 的发布时间与本地构建时间，**不比较版本号大小** —— 本项目的版本号
//! 是 0.3.5 / 0.3.51 / 0.3.52 / 0.3.6 / 0.3.62 / 0.3.7 / 0.3.71 / 0.3.72 / 0.3.73 / 0.3.74 这种「系列号 + 修订号」写法，数值与字符串
//! 都排不出正确顺序，按号比迟早会判错方向。

use serde::{Deserialize, Serialize};
use std::collections::HashSet;
use std::path::PathBuf;
use std::sync::atomic::{AtomicBool, Ordering};
use std::time::{Duration, Instant};
use tauri::{AppHandle, Emitter, Manager};

use crate::download::{stream_download, CANCELLED, USER_AGENT};

/// 取消标志：设置页点「取消下载」时置位，下载循环每个分块检查一次
static CANCEL_DOWNLOAD: AtomicBool = AtomicBool::new(false);

/// 构建期固化（见 build.rs）
const REPO: &str = env!("PYTHON_YOU_REPO");
const CURRENT_VERSION: &str = env!("CARGO_PKG_VERSION");
/// 站点托管的版本清单：自更新优先读它，失败再回落 GitHub API
const MANIFEST_URL: &str = env!("PYTHON_YOU_MANIFEST_URL");
/// Release 资产命名约定：Python-You-green-<版本>-windows-x64.exe
const ASSET_SUFFIX: &str = "-windows-x64.exe";
const ASSET_PATTERN: &str = r"Python-You-green-(.+)-windows-x64\.exe";
const REQUEST_TIMEOUT: Duration = Duration::from_secs(10);
/// 单源测速的超时：连得上但迟迟不回的直接记为不可用
const PROBE_TIMEOUT: Duration = Duration::from_secs(6);
/// 测速读取的字节数：只拉前 256 KiB 算吞吐，够区分快慢，不会把整个安装包测一遍
const PROBE_BYTES: usize = 256 * 1024;
/// 下载中的临时文件与替换脚本都放系统临时目录
const NEW_EXE_NAME: &str = "python-you-new.exe";
const SCRIPT_NAME: &str = "python-you-update.bat";

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct DownloadSource {
    pub id: String,
    pub label: String,
    pub url: String,
    /// 探测到的响应延迟（毫秒）；None 表示不可用
    pub latency_ms: Option<u32>,
    /// 探测到的下载速度（KiB/s）；None 表示没读到数据或读不动
    pub speed_kbps: Option<u32>,
}

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct UpdateInfo {
    pub has_update: bool,
    pub current_version: String,
    pub latest_version: String,
    pub notes: String,
    pub download_url: String,
    pub expected_sha256: Option<String>,
    pub repo_url: String,
    /// 下载候选源：有新版时按下载速度降序（速度相同比延迟，不可用在后），下载按此顺序回退
    pub sources: Vec<DownloadSource>,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct Manifest {
    schema: u32,
    version: String,
    tag: String,
    published_at: String,
    #[serde(default)]
    repo_url: String,
    notes: String,
    asset: ManifestAsset,
    sources: Vec<ManifestSource>,
}

#[derive(Debug, Deserialize)]
struct ManifestAsset {
    name: String,
    size: u64,
    sha256: String,
}

#[derive(Debug, Deserialize)]
struct ManifestSource {
    id: String,
    label: String,
    url: String,
}

/// 本程序的构建时间（秒级 epoch，构建期由 build.rs 写入）
const BUILD_TIME: &str = env!("PYTHON_YOU_BUILD_TIME");

fn build_time_epoch() -> Option<i64> {
    BUILD_TIME.trim().parse().ok()
}

/// release 的发布时间（RFC3339）→ epoch 秒
fn published_epoch(rfc3339: &str) -> Option<i64> {
    chrono::DateTime::parse_from_rfc3339(rfc3339.trim())
        .ok()
        .map(|t| t.timestamp())
}

/// 从 release notes 首行提取 `sha256: <64 位十六进制>`
fn extract_sha256(first_line: &str) -> Option<String> {
    let re = regex::Regex::new(r"(?i)sha256:\s*([0-9a-f]{64})").ok()?;
    let caps = re.captures(first_line)?;
    Some(caps.get(1)?.as_str().to_ascii_lowercase())
}

fn temp_path(name: &str) -> PathBuf {
    std::env::temp_dir().join(name)
}

fn is_valid_sha256(value: &str) -> bool {
    value.len() == 64 && value.bytes().all(|b| b.is_ascii_hexdigit())
}

/// 是否 GitHub 官方主机（忽略大小写）；镜像前缀地址的主机不是它
fn is_github_host(url: &str) -> bool {
    url.strip_prefix("https://")
        .and_then(|rest| rest.split('/').next())
        .is_some_and(|host| host.eq_ignore_ascii_case("github.com") || host.eq_ignore_ascii_case("www.github.com"))
}

/// 下载源是否允许：非 GitHub 官方地址必须带校验值，否则镜像可投递任意文件
fn source_download_allowed(url: &str, has_sha: bool) -> bool {
    has_sha || is_github_host(url)
}

/// 解析并校验站点清单；任何字段不合约定都返回 Err，由调用方回落到 GitHub API
fn parse_manifest(text: &str) -> Result<Manifest, String> {
    let mut manifest: Manifest = serde_json::from_str(text).map_err(|e| format!("清单不是合法 JSON：{e}"))?;
    if manifest.schema != 1 {
        return Err(format!("清单 schema 不受支持：{}", manifest.schema));
    }
    manifest.version = manifest.version.trim().to_string();
    if manifest.version.is_empty() {
        return Err("清单缺少 version".to_string());
    }
    if manifest.tag != format!("v{}", manifest.version) {
        return Err(format!("清单 tag 与 version 不一致：{} / {}", manifest.tag, manifest.version));
    }
    if published_epoch(&manifest.published_at).is_none() {
        return Err(format!("清单 publishedAt 无法解析：{}", manifest.published_at));
    }
    let re = regex::Regex::new(ASSET_PATTERN).map_err(|e| format!("资产名正则无效：{e}"))?;
    let name_version = re
        .captures(&manifest.asset.name)
        .and_then(|c| c.get(1))
        .map(|m| m.as_str().to_string());
    if name_version.as_deref() != Some(manifest.version.as_str()) || !manifest.asset.name.ends_with(ASSET_SUFFIX) {
        return Err(format!("清单资产名不合约定：{}", manifest.asset.name));
    }
    if manifest.asset.size == 0 {
        return Err("清单资产大小非法".to_string());
    }
    if !is_valid_sha256(&manifest.asset.sha256) {
        return Err("清单缺少合法的 sha256".to_string());
    }
    manifest.asset.sha256 = manifest.asset.sha256.to_ascii_lowercase();
    if manifest.sources.is_empty() {
        return Err("清单没有下载源".to_string());
    }
    let mut seen = HashSet::new();
    for source in &manifest.sources {
        if source.id.trim().is_empty() || source.url.trim().is_empty() {
            return Err("清单存在缺少 id 或 url 的下载源".to_string());
        }
        if !source.url.starts_with("https://") {
            return Err(format!("清单下载源必须是 https：{}", source.id));
        }
        if !seen.insert(source.id.as_str()) {
            return Err(format!("清单下载源 id 重复：{}", source.id));
        }
    }
    let first = &manifest.sources[0];
    if first.id != "github" || !first.url.starts_with("https://github.com/") {
        return Err("清单首个下载源必须是 GitHub 官方地址".to_string());
    }
    if manifest.repo_url.trim().is_empty() {
        manifest.repo_url = format!("https://github.com/{REPO}");
    } else if !manifest.repo_url.starts_with("https://") {
        return Err("清单 repoUrl 必须是 https".to_string());
    }
    Ok(manifest)
}

/// 排序：速度快的在前，速度相同比延迟；只测得延迟的其次，不可用的保持原顺序垫底。
/// 延迟低不等于下载快（有些源响应头秒回、传数据很慢），所以主序是吞吐不是延迟。
fn sort_sources_by_speed(sources: &mut [DownloadSource]) {
    sources.sort_by(|a, b| {
        let rank = |s: &DownloadSource| match (s.speed_kbps, s.latency_ms) {
            (Some(_), _) => 0u8,
            (None, Some(_)) => 1u8,
            (None, None) => 2u8,
        };
        rank(a)
            .cmp(&rank(b))
            .then_with(|| match (a.speed_kbps, b.speed_kbps) {
                (Some(sa), Some(sb)) => sb.cmp(&sa),
                _ => std::cmp::Ordering::Equal,
            })
            .then_with(|| match (a.latency_ms, b.latency_ms) {
                (Some(la), Some(lb)) => la.cmp(&lb),
                _ => std::cmp::Ordering::Equal,
            })
    });
}

/// 探测单个源：延迟记「响应头到达」的耗时，速度记「读满 PROBE_BYTES 或读到 EOF」的吞吐。
/// 服务器忽略 Range 时读满上限就断开，不会把整个安装包测一遍。
async fn probe_source(client: &reqwest::Client, url: &str) -> (Option<u32>, Option<u32>) {
    let started = Instant::now();
    let mut resp = match client
        .get(url)
        .header("User-Agent", USER_AGENT)
        .header("Range", format!("bytes=0-{}", PROBE_BYTES - 1))
        .send()
        .await
    {
        Ok(r) => r,
        Err(_) => return (None, None),
    };
    if !resp.status().is_success() {
        return (None, None);
    }
    let latency = started.elapsed().as_millis().min(u32::MAX as u128) as u32;
    let mut bytes = 0usize;
    while bytes < PROBE_BYTES {
        match resp.chunk().await {
            Ok(Some(chunk)) => bytes += chunk.len(),
            Ok(None) => break,
            // 响应头到了但数据读到一半失败/超时：结束读取，按已读字节数折算速度
            Err(_) => break,
        }
    }
    drop(resp);
    if bytes == 0 {
        return (Some(latency), None);
    }
    let elapsed_secs = started.elapsed().as_secs_f64().max(0.001);
    let kbps = ((bytes as f64 / 1024.0) / elapsed_secs) as u32;
    (Some(latency), Some(kbps.max(1)))
}

/// 并发探测所有下载源，按下载速度重排
async fn probe_sources(sources: &mut [DownloadSource]) {
    let client = match reqwest::Client::builder().timeout(PROBE_TIMEOUT).build() {
        Ok(c) => c,
        Err(e) => {
            eprintln!("[updater] 初始化测速客户端失败，跳过测速：{e}");
            return;
        }
    };
    let mut handles = Vec::with_capacity(sources.len());
    for source in sources.iter() {
        let client = client.clone();
        let url = source.url.clone();
        handles.push(tauri::async_runtime::spawn(async move { probe_source(&client, &url).await }));
    }
    for (index, handle) in handles.into_iter().enumerate() {
        let (latency_ms, speed_kbps) = handle.await.ok().unwrap_or((None, None));
        sources[index].latency_ms = latency_ms;
        sources[index].speed_kbps = speed_kbps;
    }
    sort_sources_by_speed(sources);
}

/// 从站点清单构造更新信息；失败返回 Err，由调用方回落 GitHub API
async fn check_update_from_manifest(client: &reqwest::Client) -> Result<UpdateInfo, String> {
    let resp = client
        .get(MANIFEST_URL)
        .header("User-Agent", USER_AGENT)
        .send()
        .await
        .map_err(|e| format!("请求清单失败：{e}"))?;
    if !resp.status().is_success() {
        return Err(format!("清单返回 HTTP {}", resp.status().as_u16()));
    }
    let text = resp.text().await.map_err(|e| format!("读取清单失败：{e}"))?;
    let manifest = parse_manifest(&text)?;
    let published = published_epoch(&manifest.published_at)
        .ok_or_else(|| format!("清单发布时间无法解析：{}", manifest.published_at))?;
    let build_time = build_time_epoch().ok_or_else(|| "本地构建时间缺失，无法比较新旧".to_string())?;
    let mut sources: Vec<DownloadSource> = manifest
        .sources
        .into_iter()
        .map(|s| DownloadSource { id: s.id, label: s.label, url: s.url, latency_ms: None, speed_kbps: None })
        .collect();
    let has_update = manifest.version != CURRENT_VERSION && published > build_time;
    // 没有新版就不会下载：跳过测速，避免每次启动都多发请求
    if has_update {
        probe_sources(&mut sources).await;
    }
    let download_url = sources
        .first()
        .map(|s| s.url.clone())
        .ok_or_else(|| "清单没有可用的下载源".to_string())?;
    Ok(UpdateInfo {
        has_update,
        current_version: CURRENT_VERSION.to_string(),
        latest_version: manifest.version,
        notes: manifest.notes,
        download_url,
        expected_sha256: Some(manifest.asset.sha256),
        repo_url: manifest.repo_url,
        sources,
    })
}

/// 回落路径：直接查 GitHub Releases API（与清单化之前的行为一致）
async fn check_update_from_api(client: &reqwest::Client) -> Result<UpdateInfo, String> {
    let url = format!("https://api.github.com/repos/{REPO}/releases/latest");
    let resp = client
        .get(&url)
        .header("User-Agent", USER_AGENT)
        .header("Accept", "application/vnd.github+json")
        .send()
        .await
        .map_err(|e| format!("检查更新失败，请检查网络：{e}"))?;

    if !resp.status().is_success() {
        return Err(format!(
            "检查更新失败：GitHub 返回 {}（仓库 {} 可能还没有发布版本）",
            resp.status().as_u16(),
            REPO
        ));
    }

    let body: serde_json::Value = resp
        .json()
        .await
        .map_err(|e| format!("解析更新信息失败：{e}"))?;

    let notes = body["body"].as_str().unwrap_or("").to_string();

    let asset = body["assets"]
        .as_array()
        .and_then(|assets| {
            assets
                .iter()
                .find(|a| a["name"].as_str().is_some_and(|n| n.ends_with(ASSET_SUFFIX)))
        })
        .ok_or_else(|| format!("该版本没有找到 Windows 单文件资产（*{ASSET_SUFFIX}）"))?;

    let asset_name = asset["name"].as_str().unwrap_or_default();
    let re = regex::Regex::new(ASSET_PATTERN).map_err(|e| format!("资产名正则无效：{e}"))?;
    let latest_version = re
        .captures(asset_name)
        .and_then(|c| c.get(1))
        .map(|m| m.as_str().to_string())
        .ok_or_else(|| format!("资产名不符合命名约定（应为 Python-You-green-<版本>-windows-x64.exe）：{asset_name}"))?;

    let download_url = asset["browser_download_url"]
        .as_str()
        .unwrap_or_default()
        .to_string();
    if download_url.is_empty() {
        return Err("该资产没有下载地址".to_string());
    }

    let expected_sha256 = notes.lines().next().and_then(extract_sha256);
    if expected_sha256.is_none() {
        eprintln!("[updater] release notes 首行没有 sha256: <哈希>，本次跳过完整性校验");
    }

    // 新旧按「发布时间 vs 本地构建时间」判定，不看版本号怎么编号：
    // 同一版本号不必再下一次，其余情况只要这一版发布得比我晚就是新版
    let published_at = body["published_at"].as_str().unwrap_or("");
    let published = published_epoch(published_at)
        .ok_or_else(|| format!("发布信息里的发布时间无法解析：{published_at}"))?;
    let build_time = build_time_epoch().ok_or_else(|| "本地构建时间缺失，无法比较新旧".to_string())?;

    Ok(UpdateInfo {
        has_update: latest_version.trim() != CURRENT_VERSION && published > build_time,
        current_version: CURRENT_VERSION.to_string(),
        latest_version: latest_version.clone(),
        notes,
        download_url: download_url.clone(),
        expected_sha256,
        repo_url: format!("https://github.com/{REPO}"),
        sources: vec![DownloadSource {
            id: "github".to_string(),
            label: "GitHub Releases".to_string(),
            url: download_url,
            latency_ms: None,
            speed_kbps: None,
        }],
    })
}

#[tauri::command]
pub async fn check_update() -> Result<UpdateInfo, String> {
    let client = reqwest::Client::builder()
        .timeout(REQUEST_TIMEOUT)
        .build()
        .map_err(|e| format!("初始化网络客户端失败：{e}"))?;

    match check_update_from_manifest(&client).await {
        Ok(info) => Ok(info),
        Err(err) => {
            eprintln!("[updater] 读取站点清单失败，回落到 GitHub API：{err}");
            check_update_from_api(&client).await
        }
    }
}

/// 按候选列表逐个下载：全部失败才报错；用户取消立即返回。
/// 非 GitHub 官方地址没有校验值时拒绝，防止镜像投递任意文件。
#[tauri::command]
pub async fn download_update(
    app: AppHandle,
    urls: Vec<String>,
    expected_sha256: Option<String>,
) -> Result<String, String> {
    if urls.is_empty() {
        return Err("没有可用的下载源".to_string());
    }
    let sha = expected_sha256
        .as_deref()
        .map(str::trim)
        .filter(|s| !s.is_empty())
        .map(|s| s.to_ascii_lowercase());
    if let Some(value) = &sha {
        if !is_valid_sha256(value) {
            return Err(format!("校验值格式无效：{value}"));
        }
    }
    let target = temp_path(NEW_EXE_NAME);
    CANCEL_DOWNLOAD.store(false, Ordering::SeqCst);
    let mut errors: Vec<String> = Vec::new();
    let total = urls.len();
    for (index, url) in urls.iter().enumerate() {
        if !source_download_allowed(url, sha.is_some()) {
            errors.push(format!("第 {} 个下载源不是 GitHub 官方地址且缺少校验值，已拒绝", index + 1));
            continue;
        }
        // 每次（重新）开始都发 0%，前端据此重置进度条
        let _ = app.emit("download-progress", 0u8);
        match stream_download(&app, url, &target, "download-progress", Some(&CANCEL_DOWNLOAD), sha.as_deref()).await {
            Ok(()) => return Ok(target.to_string_lossy().to_string()),
            Err(err) if err == CANCELLED => return Err(err),
            Err(err) => {
                let _ = std::fs::remove_file(&target);
                errors.push(format!("第 {} 个源失败：{err}", index + 1));
            }
        }
    }
    Err(format!("所有下载源均失败（共 {total} 个）：{}", errors.join("；")))
}

/// 取消正在进行的下载（下载循环每个分块检查一次标志）
#[tauri::command]
pub fn cancel_update_download() {
    CANCEL_DOWNLOAD.store(true, Ordering::SeqCst);
}

/// 换掉正在运行的 exe 并重启。
/// 运行中的 exe 被系统锁定，自己覆盖不了自己，所以交给一个延迟脚本：
/// 等本进程退出 → move 覆盖 → 重新启动。
#[tauri::command]
pub fn replace_and_restart(app: AppHandle) -> Result<(), String> {
    let new_exe = temp_path(NEW_EXE_NAME);
    if !new_exe.exists() {
        return Err("没有已下载的更新文件，请先下载".to_string());
    }
    let current_exe = std::env::current_exe().map_err(|e| format!("取当前程序路径失败：{e}"))?;

    let script_path = temp_path(SCRIPT_NAME);
    let script = format!(
        "@echo off\r\n\
         timeout /t 1 /nobreak >nul\r\n\
         move /y \"{}\" \"{}\" >nul\r\n\
         start \"\" \"{}\"\r\n\
         del \"%~f0\"\r\n",
        new_exe.display(),
        current_exe.display(),
        current_exe.display()
    );
    std::fs::write(&script_path, script).map_err(|e| format!("写入更新脚本失败：{e}"))?;

    // 退出前先做常规清理（杀 Python 子进程、清临时工作区），
    // 与 RunEvent::Exit 里的处理一致 —— std::process::exit 不会触发那个回调
    if let Some(state) = app.try_state::<crate::python::PythonState>() {
        crate::python::shutdown(state.inner());
    }
    crate::fs::cleanup_temp_workspaces();

    spawn_script(&script_path)?;
    std::process::exit(0);
}

#[cfg(windows)]
fn spawn_script(script_path: &PathBuf) -> Result<(), String> {
    use std::os::windows::process::CommandExt;
    const CREATE_NO_WINDOW: u32 = 0x0800_0000;
    // .bat 不能直接 CreateProcess，须经 cmd /C；CREATE_NO_WINDOW 避免弹一下黑框
    std::process::Command::new("cmd")
        .arg("/C")
        .arg(script_path)
        .creation_flags(CREATE_NO_WINDOW)
        .spawn()
        .map_err(|e| format!("启动更新脚本失败：{e}"))?;
    Ok(())
}

#[cfg(not(windows))]
fn spawn_script(_script_path: &PathBuf) -> Result<(), String> {
    Err("当前平台暂不支持自动替换，请手动下载新版本".to_string())
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn parses_github_publish_time() {
        assert_eq!(published_epoch("2026-09-27T12:34:56Z"), Some(1_790_512_496));
        // 带时区偏移的写法等价
        assert_eq!(published_epoch("2026-09-27T20:34:56+08:00"), Some(1_790_512_496));
        assert_eq!(published_epoch("1970-01-01T00:00:00Z"), Some(0));
        // 解析不了就返回 None，调用方报错而不是猜
        assert_eq!(published_epoch(""), None);
        assert_eq!(published_epoch("2026-09-27"), None);
    }

    #[test]
    fn newer_means_published_after_this_build() {
        let build = 1_790_512_496i64;
        assert!(1_790_512_497 > build); // 比构建时间晚一分钟就是新版
        assert!(!(1_790_512_495 > build)); // 早于构建时间的不算
        assert!(!(build > build)); // 同一时刻不算
    }

    #[test]
    fn sha256_is_read_from_first_line() {
        let line = "sha256: 0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef";
        assert_eq!(
            extract_sha256(line).as_deref(),
            Some("0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef")
        );
        // 大写也认，统一转小写
        assert!(extract_sha256("SHA256: ABCDEF0123456789ABCDEF0123456789ABCDEF0123456789ABCDEF0123456789").is_some());
        // 发布页隐藏形式：首行是 HTML 注释，正则仍能提取
        let hidden = "<!-- sha256: 0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef -->";
        assert_eq!(extract_sha256(hidden).as_deref(), Some("0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef"));
        // 没有哈希时返回 None（调用方跳过校验）
        assert!(extract_sha256("本版修复若干问题").is_none());
    }

    fn valid_manifest() -> serde_json::Value {
        serde_json::json!({
            "schema": 1,
            "version": "1.2.3",
            "tag": "v1.2.3",
            "publishedAt": "2026-12-28T12:00:00Z",
            "repoUrl": "https://github.com/o/r",
            "notes": "sha256: 0123",
            "asset": {
                "name": "Python-You-green-1.2.3-windows-x64.exe",
                "size": 42,
                "sha256": "A".repeat(64)
            },
            "sources": [
                { "id": "github", "label": "GitHub Releases", "url": "https://github.com/o/r/releases/download/v1.2.3/x.exe" },
                { "id": "gh-proxy", "label": "gh-proxy", "url": "https://gh-proxy.com/https://github.com/o/r/x.exe" }
            ]
        })
    }

    #[test]
    fn parses_valid_manifest_and_normalizes_sha() {
        let m = parse_manifest(&valid_manifest().to_string()).expect("valid manifest");
        assert_eq!(m.version, "1.2.3");
        assert_eq!(m.sources.len(), 2);
        assert_eq!(m.asset.sha256, "a".repeat(64));
    }

    #[test]
    fn rejects_malformed_manifest() {
        let cases: Vec<(&str, Box<dyn Fn(&mut serde_json::Value)>)> = vec![
            ("schema", Box::new(|v| v["schema"] = serde_json::json!(2))),
            ("tag", Box::new(|v| v["tag"] = serde_json::json!("v9.9.9"))),
            ("asset name", Box::new(|v| v["asset"]["name"] = serde_json::json!("other.exe"))),
            ("sha", Box::new(|v| v["asset"]["sha256"] = serde_json::json!("abc"))),
            ("empty sources", Box::new(|v| v["sources"] = serde_json::json!([]))),
            ("first not github", Box::new(|v| v["sources"][0] = serde_json::json!({
                "id": "mirror", "label": "mirror", "url": "https://mirror.example.com/x.exe"
            }))),
            ("insecure url", Box::new(|v| v["sources"][1]["url"] = serde_json::json!("http://gh-proxy.com/x.exe"))),
            ("duplicate id", Box::new(|v| v["sources"][1]["id"] = serde_json::json!("github"))),
            ("publishedAt", Box::new(|v| v["publishedAt"] = serde_json::json!("2026-12-28"))),
        ];
        for (name, mutate) in cases {
            let mut value = valid_manifest();
            mutate(&mut value);
            assert!(parse_manifest(&value.to_string()).is_err(), "expected reject: {name}");
        }
        assert!(parse_manifest("not json").is_err());
    }

    fn source(id: &str, latency_ms: Option<u32>, speed_kbps: Option<u32>) -> DownloadSource {
        DownloadSource {
            id: id.to_string(),
            label: id.to_string(),
            url: format!("https://example.com/{id}"),
            latency_ms,
            speed_kbps,
        }
    }

    #[test]
    fn sorts_by_speed_then_latency_with_unavailable_last() {
        // d 最快排第一；b、c 速度相同比延迟，c 延迟更低排前；a 只测得延迟；e、f 不可用保持原顺序垫底
        let mut list = vec![
            source("a", Some(20), None),
            source("b", Some(120), Some(900)),
            source("c", Some(80), Some(900)),
            source("d", Some(300), Some(5000)),
            source("e", None, None),
            source("f", None, None),
        ];
        sort_sources_by_speed(&mut list);
        let order: Vec<&str> = list.iter().map(|s| s.id.as_str()).collect();
        assert_eq!(order, vec!["d", "c", "b", "a", "e", "f"]);
    }

    #[test]
    fn speed_beats_low_latency() {
        // 延迟低的并不排在前面：只要速度测得出来，就按速度排
        let mut list = vec![
            source("low-latency", Some(30), Some(100)),
            source("fast", Some(800), Some(3000)),
        ];
        sort_sources_by_speed(&mut list);
        let order: Vec<&str> = list.iter().map(|s| s.id.as_str()).collect();
        assert_eq!(order, vec!["fast", "low-latency"]);
    }

    #[test]
    fn non_github_source_requires_checksum() {
        let github = "https://github.com/o/r/releases/download/v1/x.exe";
        let mirror = "https://gh-proxy.com/https://github.com/o/r/releases/download/v1/x.exe";
        assert!(is_github_host(github));
        assert!(!is_github_host(mirror));
        assert!(!is_github_host("http://github.com/o/r/x.exe"));
        assert!(source_download_allowed(github, false));
        assert!(!source_download_allowed(mirror, false));
        assert!(source_download_allowed(mirror, true));
        assert!(is_valid_sha256(&"a".repeat(64)));
        assert!(!is_valid_sha256(&"g".repeat(64)));
    }
}
