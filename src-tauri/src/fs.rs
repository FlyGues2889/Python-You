// 本地真实文件系统命令：让 Python You 可以直接读写磁盘上的工作区
use std::collections::VecDeque;
use std::fs;
use std::io::{Read, Seek, SeekFrom};
use std::path::{Component, Path, PathBuf};
use std::sync::{Arc, Mutex, OnceLock};

use serde::{Deserialize, Serialize};
use tauri::{AppHandle, Manager};

use crate::workspace::{self, WorkspaceEntry, MAX_INDEX_ENTRIES, PLUGIN_SKIP_DIRS, SKIP_DIRS};

// 当前工作区根目录（前端打开文件夹/加载默认工作区时经 set_workspace_root 设置）。
// 所有 fs_* 命令必须校验目标路径位于该根目录之内，防止路径穿越/符号链接逃逸
// 读写工作区之外的任意文件（NFR-5.2）。
static WORKSPACE_ROOT: OnceLock<Mutex<Option<PathBuf>>> = OnceLock::new();
// 插件根目录：与 WorkSpace 同级（<WorkSpace 的父目录>/plugins）。
// 插件是跨工作区共享的扩展，不应随工作区内容一起被文件树扫描或删除。
static PLUGIN_ROOT: OnceLock<Mutex<Option<PathBuf>>> = OnceLock::new();

pub(crate) fn workspace_root() -> &'static Mutex<Option<PathBuf>> {
    WORKSPACE_ROOT.get_or_init(|| Mutex::new(None))
}

pub(crate) fn plugin_root() -> &'static Mutex<Option<PathBuf>> {
    PLUGIN_ROOT.get_or_init(|| Mutex::new(None))
}

// 校验子进程 cwd（python_run / python_repl_start）：
// 允许工作区根目录内的路径（含子目录），或物化虚拟工作区的临时目录
// （fs_materialize_workspace 生成的 temp/python_you_ws_*，其内部路径已防 .. 逃逸）。
// 拒绝任意路径，防止前端被注入后把 Python 进程 cwd 指向工作区之外（NFR-5.2）。
pub(crate) fn validate_cwd(cwd: &Path) -> Result<(), String> {
    let temp = std::env::temp_dir();
    let in_temp_workspace = cwd
        .file_name()
        .map_or(false, |n| n.to_string_lossy().starts_with("python_you_ws_"))
        && (cwd.starts_with(&temp)
            || downloads_dir().map_or(false, |downloads| cwd.starts_with(downloads)));
    if in_temp_workspace {
        return Ok(());
    }
    let guard = workspace_root().lock().unwrap();
    let root = guard.as_ref().ok_or_else(|| "工作区根目录未设置".to_string())?;
    let root_canon = root.canonicalize().unwrap_or_else(|_| root.clone());
    let cwd_canon = cwd.canonicalize().unwrap_or_else(|_| cwd.to_path_buf());
    if cwd_canon.starts_with(&root_canon) {
        return Ok(());
    }
    Err(format!("cwd 不在工作区内: {}", cwd.display()))
}

#[tauri::command]
pub fn set_workspace_root(path: String) {
    *workspace_root().lock().unwrap() = Some(PathBuf::from(&path));
    // 换工作区：停掉旧监听并清空索引，等前端重新 workspace_watch_start
    workspace::stop_watch();
    workspace::reset_index();
}

// 应用级根目录：优先 exe 同级（便携布局），不可写时回退应用数据目录。
fn app_base_dir(app: &AppHandle) -> Result<PathBuf, String> {
    let app_data_base = || app.path().app_data_dir().map_err(|e| e.to_string());
    match std::env::current_exe() {
        Ok(exe) => match exe.parent() {
            Some(dir) => {
                let candidate = dir.join("WorkSpace");
                if candidate.exists() || fs::create_dir_all(&candidate).is_ok() {
                    Ok(dir.to_path_buf())
                } else {
                    app_data_base()
                }
            }
            None => app_data_base(),
        },
        Err(_) => app_data_base(),
    }
}

// 确保并返回与默认 WorkSpace 同级的 plugins/ 目录。
// 插件是应用级扩展，不随用户打开的工作区移动。
#[tauri::command]
pub fn ensure_plugins_dir(app: AppHandle) -> Result<String, String> {
    let plugins = app_base_dir(&app)?.join("plugins");
    fs::create_dir_all(&plugins).map_err(|e| e.to_string())?;
    *plugin_root().lock().unwrap() = Some(plugins.clone());
    Ok(plugins.to_string_lossy().to_string())
}

// 打开插件目录（或其中的某个插件子目录）。
// 走 Rust 侧 Opener：JS 的 open_path 命令带空 scope，任何路径都会被 ForbiddenPath 拒掉。
#[tauri::command]
pub fn open_plugin_dir(app: AppHandle, path: Option<String>) -> Result<(), String> {
    let root = PathBuf::from(ensure_plugins_dir(app.clone())?);
    let target = match path.map(|p| p.trim().to_string()).filter(|p| !p.is_empty()) {
        Some(p) => {
            let target = PathBuf::from(p);
            // 只允许打开插件目录内的路径，避免这条命令变成任意目录浏览器
            ensure_within_root(&target)?;
            target
        }
        None => root,
    };
    if !target.exists() {
        fs::create_dir_all(&target).map_err(|e| e.to_string())?;
    }
    open_allowed(app, &target, false)
}

// 打开/定位应用已知范围内的本地路径：插件根、工作区，以及导出用的下载目录与临时目录。
// JS 侧 open_path / reveal_item_in_dir 因 capability 的 scope 为空而恒被拒绝，统一走这里。
#[tauri::command]
pub fn open_local_path(app: AppHandle, path: String, reveal: Option<bool>) -> Result<(), String> {
    let target = PathBuf::from(&path);
    ensure_openable(&target)?;
    open_allowed(app, &target, reveal.unwrap_or(false))
}

// 可打开范围：工作区或插件根（ensure_within_root 已覆盖），加导出目录与系统临时目录
fn ensure_openable(path: &Path) -> Result<(), String> {
    if ensure_within_root(path).is_ok() {
        return Ok(());
    }
    let candidates = [downloads_dir(), Some(temp_output_dir()), Some(std::env::temp_dir())];
    for dir in candidates.into_iter().flatten() {
        if target_within(&dir, path).unwrap_or(false) {
            return Ok(());
        }
    }
    Err(format!("不允许打开的路径: {}", path.display()))
}

fn open_allowed(app: AppHandle, target: &Path, reveal: bool) -> Result<(), String> {
    use tauri_plugin_opener::OpenerExt;
    let target = target.to_string_lossy().to_string();
    if reveal {
        app.opener().reveal_item_in_dir(target).map_err(|e| e.to_string())
    } else {
        app.opener().open_path(target, None::<String>).map_err(|e| e.to_string())
    }
}

fn canonical_target(path: &Path) -> Result<PathBuf, String> {
    if path.exists() {
        return path.canonicalize().map_err(|e| e.to_string());
    }
    let parent = path.parent().unwrap_or(path);
    let parent_canon = parent.canonicalize().map_err(|e| e.to_string())?;
    Ok(match path.file_name() {
        Some(name) => parent_canon.join(name),
        None => parent_canon,
    })
}

fn target_within(root: &Path, path: &Path) -> Result<bool, String> {
    let root_canon = root.canonicalize().unwrap_or_else(|_| root.to_path_buf());
    let target = canonical_target(path)?;
    Ok(target.starts_with(&root_canon))
}

// 校验目标路径位于当前工作区根目录或与工作区同级的 plugins/ 目录之内。
// - 存在的路径：canonicalize 双方后比较（解析符号链接，拒绝 symlink 逃逸）
// - 不存在的路径（新建/写入目标）：canonicalize 其父目录 + 文件名再比较
fn ensure_within_root(path: &Path) -> Result<(), String> {
    let workspace = workspace_root().lock().unwrap().clone();
    let plugins = plugin_root().lock().unwrap().clone();
    if let Some(root) = workspace {
        if target_within(&root, path)? {
            return Ok(());
        }
    }
    if let Some(root) = plugins {
        if target_within(&root, path)? {
            return Ok(());
        }
    }
    Err(format!("路径不在工作区或插件目录内: {}", path.display()))
}

// 新建/重命名时的名称校验（与前端 FileTree 校验一致）：拒绝路径分隔符、
// Windows 保留字符、控制字符与 ..（配合 ensure_within_root 防逃逸）
fn ensure_valid_name(name: &str) -> Result<(), String> {
    if name.is_empty()
        || name == "."
        || name == ".."
        || name.contains("..")
        || name.contains('/')
        || name.contains('\\')
        || name.contains(':')
        || name.chars().any(|c| c.is_control())
    {
        return Err(format!("文件名不合法: {name}"));
    }
    Ok(())
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
pub struct FsEntry {
    name: String,
    path: String,
    is_folder: bool,
    children: Option<Vec<FsEntry>>,
    content: Option<String>,
}

#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct ImportItem {
    path: String,
    content: String,
    is_folder: bool,
}

// 打开文件夹时跳过与学习无关的目录，避免拖慢树构建（列表在 workspace 模块，索引与树共用同一份）

// 只读取当前目录的“一层”（懒加载）：文件夹的 children 返回 None，
// 由前端在展开文件夹时再按需调用本命令读取子目录，避免启动时全量递归拖慢初始化。
// 同时用 DirEntry::file_type 判断类型，省掉对每个条目再做一次 stat 系统调用。
fn read_dir_once(dir: &Path) -> std::io::Result<Vec<FsEntry>> {
    let mut entries = Vec::new();
    let rd = fs::read_dir(dir)?;
    for entry in rd.flatten() {
        let name = entry.file_name().to_string_lossy().to_string();
        if SKIP_DIRS.contains(&name.as_str()) {
            continue;
        }
        let file_type = match entry.file_type() {
            Ok(ft) => ft,
            Err(_) => continue,
        };
        if file_type.is_dir() {
            entries.push(FsEntry {
                name,
                path: entry.path().to_string_lossy().to_string(),
                is_folder: true,
                children: None,
                content: None,
            });
        } else if file_type.is_file() {
            // 内容按需加载（打开文件时再读取），启动时不做任何文件内容 IO
            entries.push(FsEntry {
                name,
                path: entry.path().to_string_lossy().to_string(),
                is_folder: false,
                children: None,
                content: None,
            });
        }
    }
    // 文件夹优先，其次文件，均按名称排序
    entries.sort_by(|a, b| {
        if a.is_folder != b.is_folder {
            return if a.is_folder { std::cmp::Ordering::Less } else { std::cmp::Ordering::Greater };
        }
        a.name.to_lowercase().cmp(&b.name.to_lowercase())
    });
    Ok(entries)
}

#[tauri::command]
pub fn fs_read_directory(path: String) -> Result<Vec<FsEntry>, String> {
    let p = PathBuf::from(&path);
    ensure_within_root(&p)?;
    read_dir_once(&p).map_err(|e| e.to_string())
}

// 插件目录专用：只返回文件夹名，且不套用 SKIP_DIRS。
// 工作区树为了性能跳过 dist/build/target 等目录，但插件文件夹可能正好叫这些名字。
#[tauri::command]
pub fn fs_list_plugin_folders(path: String) -> Result<Vec<String>, String> {
    let p = PathBuf::from(&path);
    ensure_within_root(&p)?;
    let mut names = Vec::new();
    for entry in fs::read_dir(&p).map_err(|e| e.to_string())?.flatten() {
        match entry.file_type() {
            Ok(ft) if ft.is_dir() => {
                names.push(entry.file_name().to_string_lossy().to_string());
            }
            _ => {}
        }
    }
    names.sort_by_key(|name| name.to_lowercase());
    Ok(names)
}

// 单次 IPC 搬运的文本上限：超过它就不再整段读，只给只读的前缀（编辑器另有分块续读）
const MAX_INLINE_READ: u64 = 2 * 1024 * 1024;
// 大文件首屏读取量 / 续读块大小
const LARGE_FILE_HEAD: u64 = 1024 * 1024;
const LARGE_FILE_CHUNK: u64 = 1024 * 1024;
// 读缓存预算：按 path+mtime+size 校验，命中就不再读盘（预取与重复打开都靠它）
const READ_CACHE_BUDGET: usize = 24 * 1024 * 1024;

#[derive(Clone)]
struct CachedRead {
    content: Arc<String>,
    size: u64,
    mtime: f64,
    truncated: bool,
}

#[derive(Default)]
struct ReadCache {
    // VecDeque 当 LRU：命中就移到队尾，淘汰从队首取
    entries: VecDeque<(PathBuf, CachedRead)>,
    bytes: usize,
}

impl ReadCache {
    fn get(&mut self, path: &Path, size: u64, mtime: f64) -> Option<CachedRead> {
        let index = self.entries.iter().position(|(p, c)| p == path && c.size == size && c.mtime == mtime)?;
        let entry = self.entries.remove(index)?;
        let hit = entry.1.clone();
        self.entries.push_back(entry);
        Some(hit)
    }

    fn put(&mut self, path: PathBuf, item: CachedRead) {
        if let Some(index) = self.entries.iter().position(|(p, _)| *p == path) {
            let (_, old) = self.entries.remove(index).unwrap();
            self.bytes = self.bytes.saturating_sub(old.content.len());
        }
        self.bytes += item.content.len();
        self.entries.push_back((path, item));
        while self.bytes > READ_CACHE_BUDGET && self.entries.len() > 1 {
            if let Some((_, old)) = self.entries.pop_front() {
                self.bytes = self.bytes.saturating_sub(old.content.len());
            }
        }
    }

    // 写盘/删除/重命名后按路径（含子路径）失效，避免读到旧内容
    fn invalidate(&mut self, path: &Path) {
        let mut freed = 0usize;
        self.entries.retain(|(p, c)| {
            let hit = p == path || p.starts_with(path);
            if hit {
                freed += c.content.len();
            }
            !hit
        });
        self.bytes = self.bytes.saturating_sub(freed);
    }
}

static READ_CACHE: OnceLock<Mutex<ReadCache>> = OnceLock::new();

fn read_cache() -> &'static Mutex<ReadCache> {
    READ_CACHE.get_or_init(|| Mutex::new(ReadCache::default()))
}

fn invalidate_read_cache(path: &Path) {
    read_cache().lock().unwrap().invalidate(path);
}

fn file_mtime(meta: &fs::Metadata) -> f64 {
    meta.modified()
        .ok()
        .and_then(|t| t.duration_since(std::time::UNIX_EPOCH).ok())
        .map(|d| d.as_millis() as f64)
        .unwrap_or(0.0)
}

// 按字节读一段并按 UTF-8 边界截断：截断处不产生替换字符，续读从合法边界继续
fn read_bytes_at(path: &Path, offset: u64, length: u64) -> Result<(String, u64), String> {
    let mut file = fs::File::open(path).map_err(|e| e.to_string())?;
    let total = file.metadata().map_err(|e| e.to_string())?.len();
    if offset >= total {
        return Ok((String::new(), total));
    }
    file.seek(SeekFrom::Start(offset)).map_err(|e| e.to_string())?;
    let want = length.min(total - offset) as usize;
    let mut buf = vec![0u8; want];
    let mut filled = 0usize;
    while filled < want {
        let n = file.read(&mut buf[filled..]).map_err(|e| e.to_string())?;
        if n == 0 {
            break;
        }
        filled += n;
    }
    buf.truncate(filled);
    let valid = match std::str::from_utf8(&buf) {
        Ok(_) => buf.len(),
        Err(e) => e.valid_up_to(),
    };
    let next = offset + valid as u64;
    let text = String::from_utf8(buf[..valid].to_vec()).unwrap_or_default();
    Ok((text, next))
}

fn read_cached(path: &Path, allow_full: bool) -> Result<CachedRead, String> {
    let meta = fs::metadata(path).map_err(|e| e.to_string())?;
    let size = meta.len();
    let mtime = file_mtime(&meta);

    // 全量读大文件不参与缓存：缓存里存的是「只读前缀」，混用会把截断内容当成全文返回
    let bypass_cache = allow_full && size > MAX_INLINE_READ;
    if !bypass_cache {
        if let Some(hit) = read_cache().lock().unwrap().get(path, size, mtime) {
            return Ok(hit);
        }
    }

    // 超过 2MB：只读前缀，标记 truncated —— 整段塞进 JSON 会把 IPC 和编辑器一起拖死
    let item = if size > MAX_INLINE_READ && !allow_full {
        let (content, _) = read_bytes_at(path, 0, LARGE_FILE_HEAD)?;
        CachedRead { content: Arc::new(content), size, mtime, truncated: true }
    } else {
        let content = fs::read_to_string(path).map_err(|e| e.to_string())?;
        CachedRead { content: Arc::new(content), size, mtime, truncated: false }
    };

    // 大文件（尤其全量读的）不进缓存，避免预算被单个文件吃掉
    if !bypass_cache && item.content.len() <= READ_CACHE_BUDGET / 2 {
        read_cache().lock().unwrap().put(path.to_path_buf(), item.clone());
    }
    Ok(item)
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
pub struct FileReadResult {
    content: String,
    size: u64,
    mtime: f64,
    truncated: bool,
    read_only: bool,
}

#[tauri::command]
pub fn fs_read_file(path: String) -> Result<String, String> {
    let p = PathBuf::from(&path);
    ensure_within_root(&p)?;
    // 插件清单等调用方要的是完整文本，这里允许全量读
    read_cached(&p, true).map(|item| (*item.content).clone())
}

// 编辑器路径：带元信息，超大文件只给只读前缀（分块续读交给 fs_read_file_chunk）
#[tauri::command]
pub fn fs_read_file_ex(path: String) -> Result<FileReadResult, String> {
    let p = PathBuf::from(&path);
    ensure_within_root(&p)?;
    let item = read_cached(&p, false)?;
    Ok(FileReadResult {
        content: (*item.content).clone(),
        size: item.size,
        mtime: item.mtime,
        truncated: item.truncated,
        read_only: item.truncated,
    })
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
pub struct FileChunk {
    content: String,
    next_offset: u64,
}

#[tauri::command]
pub fn fs_read_file_chunk(path: String, offset: u64) -> Result<FileChunk, String> {
    let p = PathBuf::from(&path);
    ensure_within_root(&p)?;
    let (content, next_offset) = read_bytes_at(&p, offset, LARGE_FILE_CHUNK)?;
    Ok(FileChunk { content, next_offset })
}

#[tauri::command]
pub fn fs_write_file(path: String, content: String) -> Result<(), String> {
    let p = PathBuf::from(&path);
    ensure_within_root(&p)?;
    let result = fs::write(&p, content).map_err(|e| e.to_string());
    invalidate_read_cache(&p);
    result
}

// 文件最后修改时间（Unix 毫秒）：前端保存前比对，检测工作区文件是否被外部修改（NFR-5.4）
#[tauri::command]
pub fn fs_stat_mtime(path: String) -> Result<f64, String> {
    let p = PathBuf::from(&path);
    ensure_within_root(&p)?;
    let modified = fs::metadata(&p).and_then(|m| m.modified()).map_err(|e| e.to_string())?;
    Ok(modified
        .duration_since(std::time::UNIX_EPOCH)
        .map(|d| d.as_millis() as f64)
        .unwrap_or(0.0))
}

// 工作区整树清单（相对路径 + mtime + 大小）。
// 现在由常驻索引直接给出：不再每轮读盘重扫，也不再套 5000 条上限；
// 索引未建立（冷启动早期 / 监听失败）时才回落到一次串行扫描。
#[tauri::command]
pub fn fs_scan_workspace(refresh: Option<bool>) -> Result<Vec<WorkspaceEntry>, String> {
    // 手动刷新 / 重建基线必须重新读盘：索引可能已经过期（监听失效但没有报错）
    if refresh == Some(true) {
        if let Ok(entries) = workspace::rebuild_index() {
            return Ok(entries);
        }
    }
    if workspace::index_ready() {
        return Ok(workspace::index_snapshot());
    }
    let root = {
        let guard = workspace_root().lock().unwrap();
        guard
            .as_ref()
            .ok_or_else(|| "工作区根目录未设置".to_string())?
            .clone()
    };
    let plugins = plugin_root().lock().unwrap().clone();
    let mut entries = Vec::new();
    if let Some(plugin_root) = plugins {
        if plugin_root.is_dir() {
            entries.extend(workspace::scan_tree_serial(&plugin_root, "@plugins", PLUGIN_SKIP_DIRS, MAX_INDEX_ENTRIES));
        }
    }
    entries.extend(workspace::scan_tree_serial(&root, "", SKIP_DIRS, MAX_INDEX_ENTRIES));
    Ok(entries
        .into_iter()
        .map(|(path, meta)| WorkspaceEntry { path, is_folder: meta.is_folder, mtime: meta.mtime, size: meta.size })
        .collect())
}

// 退化路径用：只扫指定目录（相对路径，空串代表根），不碰整棵树。
// notify 不可信时前端按「已展开目录 + 打开标签所在目录」每 30s 扫这些候选目录。
#[tauri::command]
pub fn fs_scan_dirs(dirs: Vec<String>) -> Result<Vec<WorkspaceEntry>, String> {
    let root = {
        let guard = workspace_root().lock().unwrap();
        guard
            .as_ref()
            .ok_or_else(|| "工作区根目录未设置".to_string())?
            .clone()
    };
    let mut out = Vec::new();
    for dir in dirs {
        let rel = if dir.is_empty() { "/".to_string() } else { dir };
        let abs = if rel == "/" {
            root.clone()
        } else {
            let trimmed = rel.trim_start_matches('/');
            let target = root.join(trimmed);
            if !target.starts_with(&root) {
                continue;
            }
            target
        };
        if !abs.is_dir() {
            continue;
        }
        let scanned = workspace::scan_tree_serial(&abs, rel.trim_end_matches('/'), SKIP_DIRS, 50_000);
        for (path, meta) in scanned {
            out.push(WorkspaceEntry { path, is_folder: meta.is_folder, mtime: meta.mtime, size: meta.size });
        }
    }
    Ok(out)
}


#[tauri::command]
pub fn fs_create_file(parent_path: String, name: String) -> Result<String, String> {
    ensure_valid_name(&name)?;
    let dir = if parent_path.is_empty() {
        PathBuf::from(".")
    } else {
        PathBuf::from(&parent_path)
    };
    ensure_within_root(&dir)?;
    let path = dir.join(&name);
    fs::write(&path, format!("# {name}\n")).map_err(|e| e.to_string())?;
    invalidate_read_cache(&path);
    Ok(path.to_string_lossy().to_string())
}

#[tauri::command]
pub fn fs_create_dir(parent_path: String, name: String) -> Result<String, String> {
    ensure_valid_name(&name)?;
    let dir = if parent_path.is_empty() {
        PathBuf::from(".")
    } else {
        PathBuf::from(&parent_path)
    };
    ensure_within_root(&dir)?;
    let path = dir.join(&name);
    fs::create_dir_all(&path).map_err(|e| e.to_string())?;
    Ok(path.to_string_lossy().to_string())
}

#[tauri::command]
pub fn fs_rename(path: String, new_name: String) -> Result<String, String> {
    ensure_valid_name(&new_name)?;
    let old = PathBuf::from(&path);
    ensure_within_root(&old)?;
    let new_path = old
        .parent()
        .map(|p| p.join(&new_name))
        .unwrap_or_else(|| PathBuf::from(&new_name));
    ensure_within_root(&new_path)?;
    fs::rename(&old, &new_path).map_err(|e| e.to_string())?;
    invalidate_read_cache(&old);
    invalidate_read_cache(&new_path);
    Ok(new_path.to_string_lossy().to_string())
}

#[tauri::command]
pub fn fs_move(path: String, target_dir: String) -> Result<String, String> {
    let src = PathBuf::from(&path);
    ensure_within_root(&src)?;
    if !src.exists() {
        return Err(format!("源路径不存在: {}", src.display()));
    }
    let dir = PathBuf::from(&target_dir);
    ensure_within_root(&dir)?;
    if !dir.is_dir() {
        return Err(format!("目标不是文件夹: {}", dir.display()));
    }
    let name = src
        .file_name()
        .ok_or_else(|| format!("无法读取文件名: {}", src.display()))?;
    let dst = dir.join(name);
    if dst.exists() {
        return Err(format!("目标已存在: {}", dst.display()));
    }
    // 文件夹不能移动到自身或自己的子目录里（Windows 上 fs::rename 也会失败，这里给出明确错误）
    if src.is_dir() {
        let src_canon = src.canonicalize().map_err(|e| e.to_string())?;
        let dir_canon = dir.canonicalize().map_err(|e| e.to_string())?;
        if dir_canon.starts_with(&src_canon) {
            return Err("不能把文件夹移动到它自己或它的子目录里".to_string());
        }
    }
    fs::rename(&src, &dst).map_err(|e| e.to_string())?;
    invalidate_read_cache(&src);
    invalidate_read_cache(&dst);
    Ok(dst.to_string_lossy().to_string())
}

#[tauri::command]
pub fn fs_delete(path: String) -> Result<(), String> {
    let p = PathBuf::from(&path);
    ensure_within_root(&p)?;
    let result = if p.is_dir() {
        fs::remove_dir_all(&p).map_err(|e| e.to_string())
    } else {
        fs::remove_file(&p).map_err(|e| e.to_string())
    };
    invalidate_read_cache(&p);
    result
}

// 首次启动时由本命令创建空的 WorkSpace/ 工作区文件夹（不写入任何示例文件）。
// 便携布局：优先放在 exe 同级目录；若不可写则回退到应用数据目录。
#[tauri::command]
pub fn ensure_default_workspace(app: AppHandle) -> Result<String, String> {
    let base = app_base_dir(&app)?;
    let root = base.join("WorkSpace");
    fs::create_dir_all(&root).map_err(|e| e.to_string())?;
    // 插件目录与 WorkSpace 同级；首次创建 WorkSpace 时一并创建
    let plugins = base.join("plugins");
    if fs::create_dir_all(&plugins).is_ok() {
        *plugin_root().lock().unwrap() = Some(plugins);
    }
    Ok(root.to_string_lossy().to_string())
}

// 用户可见的输出目录：优先「下载」文件夹（跨平台按惯例定位），不可用时回退系统临时目录
pub(crate) fn downloads_dir() -> Option<PathBuf> {
    let home = std::env::var_os("USERPROFILE").or_else(|| std::env::var_os("HOME"))?;
    let dir = PathBuf::from(home).join("Downloads");
    dir.is_dir().then_some(dir)
}

// 应用生成的临时产物根目录：下载文件夹下的 python_you 子目录（便于用户找到），回退系统临时目录
pub(crate) fn temp_output_dir() -> PathBuf {
    downloads_dir()
        .map(|dir| dir.join("python_you"))
        .unwrap_or_else(std::env::temp_dir)
}

// 本次会话创建的临时工作区：退出时清理（NFR-5.7），避免在用户目录里堆积
static TEMP_WORKSPACES: OnceLock<Mutex<Vec<PathBuf>>> = OnceLock::new();

fn temp_workspaces() -> &'static Mutex<Vec<PathBuf>> {
    TEMP_WORKSPACES.get_or_init(|| Mutex::new(Vec::new()))
}

fn collect_stale_temp_workspaces() -> Vec<PathBuf> {
    let mut stale = Vec::new();
    for base in [temp_output_dir(), std::env::temp_dir()] {
        let Ok(rd) = fs::read_dir(&base) else { continue };
        for entry in rd.flatten() {
            if entry.file_name().to_string_lossy().starts_with("python_you_ws_") {
                stale.push(entry.path());
            }
        }
    }
    stale
}

// 退出时清理：本次创建的临时工作区 + 上次异常退出遗留的同名前缀目录
pub(crate) fn cleanup_temp_workspaces() {
    let mut dirs = {
        let mut guard = temp_workspaces().lock().unwrap();
        std::mem::take(&mut *guard)
    };
    dirs.extend(collect_stale_temp_workspaces());
    dirs.dedup();
    for dir in dirs {
        let _ = fs::remove_dir_all(&dir);
    }
}

// 导出文件到下载文件夹（默认位置，重名自动加序号），返回实际保存的绝对路径
#[tauri::command]
pub fn fs_export_file(name: String, content: String) -> Result<String, String> {
    ensure_valid_name(&name)?;
    let dir = downloads_dir().unwrap_or_else(std::env::temp_dir);
    fs::create_dir_all(&dir).map_err(|e| e.to_string())?;

    let mut target = dir.join(&name);
    if target.exists() {
        let stem = Path::new(&name)
            .file_stem()
            .map(|s| s.to_string_lossy().to_string())
            .unwrap_or_else(|| name.clone());
        let ext = Path::new(&name)
            .extension()
            .map(|e| format!(".{}", e.to_string_lossy()))
            .unwrap_or_default();
        for i in 1..1000 {
            let candidate = dir.join(format!("{stem} ({i}){ext}"));
            if !candidate.exists() {
                target = candidate;
                break;
            }
        }
    }
    fs::write(&target, content).map_err(|e| e.to_string())?;
    Ok(target.to_string_lossy().to_string())
}

// 把虚拟工作区（内存中的文件树）落盘到临时目录，供本机 Python 以该目录为 cwd 运行
#[tauri::command]
pub fn fs_materialize_workspace(items: Vec<ImportItem>) -> Result<String, String> {
    let nanos = std::time::SystemTime::now()
        .duration_since(std::time::UNIX_EPOCH)
        .map(|d| d.as_nanos())
        .unwrap_or(0);
    let base = temp_output_dir().join(format!("python_you_ws_{}_{}", std::process::id(), nanos));
    fs::create_dir_all(&base).map_err(|e| e.to_string())?;
    temp_workspaces().lock().unwrap().push(base.clone());
    for item in &items {
        let rel = item.path.trim_start_matches('/');
        // 相对路径不得包含父目录组件（..），防止虚拟工作区文件名逃逸出临时目录
        let rel_path = Path::new(rel);
        if rel_path.components().any(|c| matches!(c, Component::ParentDir)) {
            return Err(format!("虚拟工作区路径包含 .. 逃逸: {}", item.path));
        }
        let target = base.join(rel_path);
        if item.is_folder {
            fs::create_dir_all(&target).map_err(|e| e.to_string())?;
        } else {
            if let Some(parent) = target.parent() {
                fs::create_dir_all(parent).map_err(|e| e.to_string())?;
            }
            fs::write(&target, &item.content).map_err(|e| e.to_string())?;
        }
    }
    Ok(base.to_string_lossy().to_string())
}
