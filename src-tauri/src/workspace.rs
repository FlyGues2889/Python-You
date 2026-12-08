// 工作区索引：常驻的 path -> 元数据表 + notify 监听。
//
// 索引是扫盘的唯一真相：首扫（jwalk 并行）填表，之后靠 notify 的变更事件做增量更新，
// 前端通过 workspace-diff 事件拿到「增/删/改」，不再轮询整棵树。
// 目录展开走 workspace_list_dir，直接从索引切片，不再每次 read_dir。
use std::collections::{BTreeMap, BTreeSet};
use std::path::{Path, PathBuf};
use std::sync::atomic::{AtomicBool, Ordering};
use std::sync::{Arc, Mutex, OnceLock, RwLock};
use std::time::{Duration, Instant, UNIX_EPOCH};

use notify::{Config, Event, RecommendedWatcher, RecursiveMode, Watcher};
use serde::Serialize;
use tauri::{AppHandle, Emitter};

// 与学习无关的目录：工作区树与索引都跳过
pub const SKIP_DIRS: &[&str] = &[
    ".git", "node_modules", "__pycache__", ".venv", "venv", "env", ".env",
    ".idea", ".vscode", ".pnpm-store", "dist", "target", "build",
];

// 插件目录递归扫描时跳过与插件运行无关的重目录；不跳过 dist/build/target，
// 因为插件本身或它的构建产物可能正好叫这些名字。
pub const PLUGIN_SKIP_DIRS: &[&str] = &[
    ".git", "node_modules", "__pycache__", ".venv", "venv", "env", ".env",
    ".idea", ".vscode", ".pnpm-store",
];

/// 索引条目上限：不是旧的 5000 上限，只是防「误把 C:\ 设为工作区」时把内存吃干；
/// 触顶后索引标记为 degraded，前端退化为按目录扫描。
pub const MAX_INDEX_ENTRIES: usize = 200_000;

#[derive(Clone, Debug, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct WorkspaceEntry {
    pub path: String,
    pub is_folder: bool,
    pub mtime: f64,
    pub size: u64,
}

#[derive(Clone, Debug, Default, PartialEq)]
pub struct EntryMeta {
    pub is_folder: bool,
    pub mtime: f64,
    pub size: u64,
}

pub type Index = BTreeMap<String, EntryMeta>;

fn mtime_of(meta: &std::fs::Metadata) -> f64 {
    meta.modified()
        .ok()
        .and_then(|t| t.duration_since(UNIX_EPOCH).ok())
        .map(|d| d.as_millis() as f64)
        .unwrap_or(0.0)
}

fn to_rel(prefix: &str, path: &Path, root: &Path) -> Option<String> {
    let rel = path.strip_prefix(root).ok()?;
    // 工作区条目一律以 / 开头（前端树用 /main.py 这样的相对路径），
    // 插件目录用 @plugins/ 前缀区分；两者不能互相污染
    let mut out = if prefix.is_empty() { "/".to_string() } else { prefix.to_string() };
    let mut first = true;
    for part in rel.components() {
        let text = part.as_os_str().to_string_lossy();
        if text.is_empty() {
            continue;
        }
        if !first {
            out.push('/');
        }
        out.push_str(&text);
        first = false;
    }
    if out.is_empty() {
        return None;
    }
    Some(out)
}

/// 串行 BFS 扫描（原来的 fs_scan_workspace 实现，保留作为并行失败时的回退与基线对照）
pub fn scan_tree_serial(root: &Path, prefix: &str, skip: &[&str], limit: usize) -> Index {
    use std::collections::VecDeque;

    let mut index = Index::new();
    let mut queue: VecDeque<(PathBuf, String)> = VecDeque::new();
    queue.push_back((root.to_path_buf(), prefix.to_string()));
    while let Some((dir, rel)) = queue.pop_front() {
        if index.len() >= limit {
            break;
        }
        let rd = match std::fs::read_dir(&dir) {
            Ok(rd) => rd,
            Err(_) => continue,
        };
        for entry in rd.flatten() {
            let name = entry.file_name().to_string_lossy().to_string();
            if skip.contains(&name.as_str()) {
                continue;
            }
            let file_type = match entry.file_type() {
                Ok(ft) => ft,
                Err(_) => continue,
            };
            let child_rel = format!("{rel}/{name}");
            if file_type.is_dir() {
                index.insert(child_rel.clone(), EntryMeta { is_folder: true, mtime: 0.0, size: 0 });
                queue.push_back((entry.path(), child_rel));
            } else if file_type.is_file() {
                let meta = entry.metadata().ok();
                let (mtime, size) = match meta.as_ref() {
                    Some(m) => (mtime_of(m), m.len()),
                    None => (0.0, 0),
                };
                index.insert(child_rel, EntryMeta { is_folder: false, mtime, size });
            }
        }
    }
    index
}

/// 并行全树扫描：按目录层级做 rayon 并行 BFS。
/// 每一层的 read_dir 摊到多个线程，层与层之间用屏障收敛——20k 文件的 syscall 等待
/// 不再是串行墙，而层数只有个位数，屏障开销可以忽略。
/// （jwalk 试过：每次新建 rayon 池 + 分片调度，500 文件实测 80ms，比串行 3ms 还慢，故弃用。）
pub fn scan_tree_parallel(root: &Path, prefix: &str, skip: &[&str], limit: usize) -> Index {
    use rayon::prelude::*;

    let mut index = Index::new();
    let mut level: Vec<(PathBuf, String)> = vec![(root.to_path_buf(), prefix.to_string())];
    while !level.is_empty() && index.len() < limit {
        let batches: Vec<(Vec<(String, EntryMeta)>, Vec<(PathBuf, String)>)> = level
            .par_iter()
            .map(|(dir, rel)| {
                let mut files: Vec<(String, EntryMeta)> = Vec::new();
                let mut dirs: Vec<(PathBuf, String)> = Vec::new();
                let Ok(rd) = std::fs::read_dir(dir) else {
                    return (files, dirs);
                };
                for entry in rd.flatten() {
                    let name = entry.file_name().to_string_lossy().to_string();
                    if skip.contains(&name.as_str()) {
                        continue;
                    }
                    let Ok(file_type) = entry.file_type() else { continue };
                    let child_rel = format!("{rel}/{name}");
                    if file_type.is_dir() {
                        files.push((child_rel.clone(), EntryMeta { is_folder: true, mtime: 0.0, size: 0 }));
                        dirs.push((entry.path(), child_rel));
                    } else if file_type.is_file() {
                        let meta = entry.metadata().ok();
                        let (mtime, size) = match meta.as_ref() {
                            Some(m) => (mtime_of(m), m.len()),
                            None => (0.0, 0),
                        };
                        files.push((child_rel, EntryMeta { is_folder: false, mtime, size }));
                    }
                }
                (files, dirs)
            })
            .collect();

        level.clear();
        for (files, dirs) in batches {
            for (path, meta) in files {
                index.insert(path, meta);
            }
            level.extend(dirs);
        }
    }
    index
}

/// 索引里某个目录的直接子项（用于文件树按需展开，不再逐次 read_dir）
pub fn list_dir(index: &Index, dir: &str) -> Vec<WorkspaceEntry> {
    let prefix = if dir == "/" || dir.is_empty() { "/".to_string() } else { format!("{dir}/") };
    let mut out = Vec::new();
    for (path, meta) in index.range(prefix.clone()..) {
        if !path.starts_with(&prefix) {
            break;
        }
        let rest = &path[prefix.len()..];
        if rest.is_empty() || rest.contains('/') {
            continue;
        }
        out.push(WorkspaceEntry { path: path.clone(), is_folder: meta.is_folder, mtime: meta.mtime, size: meta.size });
    }
    out.sort_by(|a, b| {
        if a.is_folder != b.is_folder {
            return if a.is_folder { std::cmp::Ordering::Less } else { std::cmp::Ordering::Greater };
        }
        a.path.to_lowercase().cmp(&b.path.to_lowercase())
    });
    out
}

#[derive(Debug, Default, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct WorkspaceDiff {
    pub added: Vec<WorkspaceEntry>,
    pub removed: Vec<String>,
    pub modified: Vec<String>,
}

pub fn diff_index(old: &Index, new: &Index) -> WorkspaceDiff {
    let mut diff = WorkspaceDiff::default();
    for (path, meta) in new {
        match old.get(path) {
            None => diff.added.push(WorkspaceEntry {
                path: path.clone(),
                is_folder: meta.is_folder,
                mtime: meta.mtime,
                size: meta.size,
            }),
            Some(prev) if !meta.is_folder && (prev.mtime != meta.mtime || prev.size != meta.size) => {
                diff.modified.push(path.clone());
            }
            _ => {}
        }
    }
    for path in old.keys() {
        if !new.contains_key(path) {
            diff.removed.push(path.clone());
        }
    }
    diff
}

// ---- 常驻索引与监听 ----

struct WatchHandle {
    stop: Arc<AtomicBool>,
}

static INDEX: OnceLock<Arc<RwLock<Index>>> = OnceLock::new();
static WATCH: OnceLock<Mutex<Option<WatchHandle>>> = OnceLock::new();

fn shared_index() -> &'static Arc<RwLock<Index>> {
    INDEX.get_or_init(|| Arc::new(RwLock::new(Index::new())))
}

fn watch_slot() -> &'static Mutex<Option<WatchHandle>> {
    WATCH.get_or_init(|| Mutex::new(None))
}

pub fn index_snapshot() -> Vec<WorkspaceEntry> {
    let guard = shared_index().read().unwrap();
    guard
        .iter()
        .map(|(path, meta)| WorkspaceEntry {
            path: path.clone(),
            is_folder: meta.is_folder,
            mtime: meta.mtime,
            size: meta.size,
        })
        .collect()
}

pub fn index_ready() -> bool {
    !shared_index().read().unwrap().is_empty()
}

/// 退出或切换工作区时停掉监听线程（线程在下一个循环点自行退出）
pub fn stop_watch() {
    if let Some(handle) = watch_slot().lock().unwrap().take() {
        handle.stop.store(true, Ordering::SeqCst);
    }
}

/// 换工作区时清空索引：新根的条目由下一次首扫重建，旧的绝不能残留
pub fn reset_index() {
    shared_index().write().unwrap().clear();
}

/// 强制重新读盘重建索引（手动刷新、基线重建用）：索引本身可能是过期的
/// （监听掉了但没报错），这时拿索引充数等于什么也没刷新。
pub fn rebuild_index() -> Result<Vec<WorkspaceEntry>, String> {
    let root = crate::fs::workspace_root()
        .lock()
        .unwrap()
        .clone()
        .ok_or_else(|| "工作区根目录未设置".to_string())?;
    let plugins = crate::fs::plugin_root().lock().unwrap().clone();
    let mut fresh = Index::new();
    fresh.extend(scan_tree_parallel(&root, "", SKIP_DIRS, MAX_INDEX_ENTRIES));
    if let Some(dir) = plugins {
        if dir.is_dir() {
            fresh.extend(scan_tree_parallel(&dir, "@plugins", PLUGIN_SKIP_DIRS, MAX_INDEX_ENTRIES));
        }
    }
    let entries: Vec<WorkspaceEntry> = fresh
        .iter()
        .map(|(path, meta)| WorkspaceEntry {
            path: path.clone(),
            is_folder: meta.is_folder,
            mtime: meta.mtime,
            size: meta.size,
        })
        .collect();
    *shared_index().write().unwrap() = fresh;
    Ok(entries)
}

#[derive(Clone, Serialize)]
#[serde(rename_all = "camelCase")]
struct IndexReadyPayload {
    entries: usize,
    duration_ms: u64,
}

#[derive(Clone, Serialize)]
#[serde(rename_all = "camelCase")]
struct StalePayload {
    reason: String,
}

fn emit_diff(app: &AppHandle, diff: &WorkspaceDiff) {
    if diff.added.is_empty() && diff.removed.is_empty() && diff.modified.is_empty() {
        return;
    }
    let _ = app.emit("workspace-diff", diff);
}

fn emit_stale(app: &AppHandle, reason: &str) {
    let _ = app.emit("workspace-stale", StalePayload { reason: reason.to_string() });
}

/// 把一批绝对路径应用到索引：存在就 upsert（新增目录整棵补扫），不存在就删。
/// 返回本次真正发生的变更，供前端更新文件树。
pub fn apply_paths(index: &mut Index, prefix_map: &[(PathBuf, String, Vec<&'static str>)], paths: &[PathBuf]) -> WorkspaceDiff {
    let mut diff = WorkspaceDiff::default();
    for path in paths {
        // 找到这个路径属于哪个被监听的根（工作区 / 插件目录）
        let owner = prefix_map
            .iter()
            .find(|(root, _, _)| path.starts_with(root))
            .map(|(root, prefix, skip)| (root.clone(), prefix.clone(), skip.clone()));
        let Some((base, prefix, skip)) = owner else { continue };
        let Some(rel) = to_rel(&prefix, path, &base) else { continue };

        if path.exists() {
            let meta = match std::fs::metadata(path) {
                Ok(m) => m,
                Err(_) => continue,
            };
            if meta.is_dir() {
                // 新目录（或整体移入的目录）：整棵补扫，避免只记住目录本身
                let subtree = scan_tree_serial(path, &rel, &skip, MAX_INDEX_ENTRIES);
                for (sub_path, sub_meta) in subtree {
                    let is_new = index.insert(sub_path.clone(), sub_meta.clone()).is_none();
                    if is_new {
                        diff.added.push(WorkspaceEntry {
                            path: sub_path,
                            is_folder: sub_meta.is_folder,
                            mtime: sub_meta.mtime,
                            size: sub_meta.size,
                        });
                    }
                }
                if index.insert(rel.clone(), EntryMeta { is_folder: true, mtime: 0.0, size: 0 }).is_none() {
                    diff.added.push(WorkspaceEntry { path: rel, is_folder: true, mtime: 0.0, size: 0 });
                }
            } else {
                let next = EntryMeta { is_folder: false, mtime: mtime_of(&meta), size: meta.len() };
                match index.get(&rel) {
                    None => diff.added.push(WorkspaceEntry {
                        path: rel.clone(),
                        is_folder: false,
                        mtime: next.mtime,
                        size: next.size,
                    }),
                    // 内容没变的 touch（编辑器保存引起的）不报给前端，省掉一次回读
                    Some(prev) if prev.mtime != next.mtime || prev.size != next.size => diff.modified.push(rel.clone()),
                    _ => {}
                }
                index.insert(rel, next);
            }
        } else {
            // 删除：连同子项一起摘掉
            let child_prefix = format!("{rel}/");
            let doomed: Vec<String> = index
                .range(child_prefix.clone()..)
                .take_while(|(p, _)| p.starts_with(&child_prefix))
                .map(|(p, _)| p.clone())
                .collect();
            for p in doomed {
                index.remove(&p);
                diff.removed.push(p);
            }
            if index.remove(&rel).is_some() {
                diff.removed.push(rel);
            }
        }
    }
    diff
}

/// 启动监听：先做一次全量首扫（并行）填索引，再挂 notify。
/// 首扫完成后只通知「索引就绪」，不把几万条路径推给前端——文件树是按目录懒加载的。
pub fn start_watch(app: AppHandle, workspace: PathBuf, plugins: Option<PathBuf>) {
    stop_watch();
    let stop = Arc::new(AtomicBool::new(false));
    *watch_slot().lock().unwrap() = Some(WatchHandle { stop: stop.clone() });
    let index = shared_index().clone();

    std::thread::spawn(move || {
        let started = Instant::now();
        // 插件目录也要进索引：文件树不显示它，但插件热重载依赖它的变更
        let mut roots: Vec<(PathBuf, String, Vec<&'static str>)> = vec![(
            workspace.clone(),
            String::new(),
            SKIP_DIRS.to_vec(),
        )];
        if let Some(plugin_dir) = plugins.clone() {
            roots.push((plugin_dir, "@plugins".to_string(), PLUGIN_SKIP_DIRS.to_vec()));
        }

        let mut scanned = Index::new();
        for (root, prefix, skip) in roots.iter() {
            if !root.is_dir() {
                continue;
            }
            let part = scan_tree_parallel(root, prefix, skip, MAX_INDEX_ENTRIES);
            scanned.extend(part);
        }
        let count = scanned.len();
        *index.write().unwrap() = scanned;
        let _ = app.emit("workspace-index-ready", IndexReadyPayload {
            entries: count,
            duration_ms: started.elapsed().as_millis() as u64,
        });

        if stop.load(Ordering::SeqCst) {
            return;
        }

        // notify：事件压进 channel，主循环做 200ms 合并，避免编辑器保存/构建时的事件风暴
        let (tx, rx) = std::sync::mpsc::channel::<notify::Result<Event>>();
        let mut watcher: RecommendedWatcher = match RecommendedWatcher::new(
            move |res| {
                let _ = tx.send(res);
            },
            Config::default(),
        ) {
            Ok(w) => w,
            Err(e) => {
                emit_stale(&app, &format!("监听器启动失败: {e}"));
                return;
            }
        };
        for (root, _, _) in roots.iter() {
            if root.is_dir() {
                if let Err(e) = watcher.watch(root, RecursiveMode::Recursive) {
                    emit_stale(&app, &format!("监听目录失败: {e}"));
                }
            }
        }

        let mut pending: BTreeSet<PathBuf> = BTreeSet::new();
        let mut first_event = Instant::now();
        let mut last_event = Instant::now();
        let mut hard_rescan = false;

        loop {
            if stop.load(Ordering::SeqCst) {
                break;
            }
            match rx.recv_timeout(Duration::from_millis(50)) {
                Ok(Ok(event)) => {
                    if event.need_rescan() || matches!(event.kind, notify::EventKind::Other) {
                        hard_rescan = true;
                    }
                    if pending.is_empty() {
                        first_event = Instant::now();
                    }
                    for path in event.paths {
                        pending.insert(path);
                    }
                    last_event = Instant::now();
                    // 事件风暴（解压、git checkout）：先报 stale，让前端走退化路径
                    if pending.len() > 4000 {
                        pending.clear();
                        hard_rescan = true;
                    }
                }
                Ok(Err(e)) => {
                    emit_stale(&app, &format!("监听错误: {e}"));
                    hard_rescan = true;
                }
                Err(std::sync::mpsc::RecvTimeoutError::Timeout) => {}
                Err(std::sync::mpsc::RecvTimeoutError::Disconnected) => break,
            }

            let quiet = last_event.elapsed() >= Duration::from_millis(200);
            let too_long = first_event.elapsed() >= Duration::from_millis(1000);
            if pending.is_empty() && !hard_rescan {
                continue;
            }
            if !quiet && !too_long && !hard_rescan {
                continue;
            }

            if hard_rescan {
                // 事件不可信：整树重扫一次，交给前端按 diff 收敛
                let before = index.read().unwrap().clone();
                let mut fresh = Index::new();
                for (root, prefix, skip) in roots.iter() {
                    if !root.is_dir() {
                        continue;
                    }
                    fresh.extend(scan_tree_parallel(root, prefix, skip, MAX_INDEX_ENTRIES));
                }
                *index.write().unwrap() = fresh.clone();
                emit_diff(&app, &diff_index(&before, &fresh));
                pending.clear();
                hard_rescan = false;
                continue;
            }

            let paths: Vec<PathBuf> = pending.iter().cloned().collect();
            pending.clear();
            let diff = {
                let mut guard = index.write().unwrap();
                apply_paths(&mut guard, &roots, &paths)
            };
            emit_diff(&app, &diff);
        }

        drop(watcher);
    });
}

// ---- 命令层 ----

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
pub struct IndexStatePayload {
    pub ready: bool,
    pub entries: usize,
}

/// 开始监听当前工作区（工作区根 + 同级 plugins/）。首扫在后台线程完成，
/// 完成后 emit workspace-index-ready；这里不等首扫，避免阻塞界面初始化。
#[tauri::command]
pub fn workspace_watch_start(app: AppHandle) -> Result<bool, String> {
    let root = crate::fs::workspace_root()
        .lock()
        .unwrap()
        .clone()
        .ok_or_else(|| "工作区根目录未设置".to_string())?;
    let plugins = crate::fs::plugin_root().lock().unwrap().clone();
    start_watch(app, root, plugins);
    Ok(true)
}

#[tauri::command]
pub fn workspace_watch_stop() {
    stop_watch();
}

#[tauri::command]
pub fn workspace_index_state() -> IndexStatePayload {
    let guard = shared_index().read().unwrap();
    IndexStatePayload { ready: !guard.is_empty(), entries: guard.len() }
}

/// 文件树按需展开：直接切索引，不再逐次 read_dir（索引未就绪时由前端退回 read_directory）
#[tauri::command]
pub fn workspace_list_dir(rel: String) -> Result<Vec<WorkspaceEntry>, String> {
    let guard = shared_index().read().unwrap();
    if guard.is_empty() {
        return Err("索引未就绪".to_string());
    }
    Ok(list_dir(&guard, &rel))
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::time::SystemTime;

    fn temp_root(tag: &str) -> PathBuf {
        let nanos = SystemTime::now()
            .duration_since(UNIX_EPOCH)
            .map(|d| d.as_nanos())
            .unwrap_or(0);
        let dir = std::env::temp_dir().join(format!("python_you_idx_{tag}_{}_{}", std::process::id(), nanos));
        std::fs::create_dir_all(&dir).unwrap();
        dir
    }

    fn meta(is_folder: bool) -> EntryMeta {
        EntryMeta { is_folder, mtime: 0.0, size: 0 }
    }

    #[test]
    fn list_dir_只返回直接子项且文件夹优先() {
        let mut index = Index::new();
        index.insert("/pkg".into(), meta(true));
        index.insert("/pkg/b.py".into(), meta(false));
        index.insert("/pkg/a.py".into(), meta(false));
        index.insert("/pkg/sub".into(), meta(true));
        index.insert("/pkg/sub/deep.py".into(), meta(false));
        index.insert("/other.py".into(), meta(false));

        let items = list_dir(&index, "/pkg");
        let paths: Vec<&str> = items.iter().map(|e| e.path.as_str()).collect();
        assert_eq!(paths, vec!["/pkg/sub", "/pkg/a.py", "/pkg/b.py"]);
        assert!(items[0].is_folder, "文件夹排在文件前面");
    }

    #[test]
    fn diff_index_分别报告增删改() {
        let mut old = Index::new();
        old.insert("/keep.py".into(), EntryMeta { is_folder: false, mtime: 1.0, size: 10 });
        old.insert("/edit.py".into(), EntryMeta { is_folder: false, mtime: 1.0, size: 10 });
        old.insert("/gone.py".into(), EntryMeta { is_folder: false, mtime: 1.0, size: 10 });
        let mut new = Index::new();
        new.insert("/keep.py".into(), EntryMeta { is_folder: false, mtime: 1.0, size: 10 });
        new.insert("/edit.py".into(), EntryMeta { is_folder: false, mtime: 2.0, size: 10 });
        new.insert("/new.py".into(), EntryMeta { is_folder: false, mtime: 3.0, size: 4 });

        let diff = diff_index(&old, &new);
        assert_eq!(diff.added.len(), 1);
        assert_eq!(diff.added[0].path, "/new.py");
        assert_eq!(diff.modified, vec!["/edit.py".to_string()]);
        assert_eq!(diff.removed, vec!["/gone.py".to_string()]);
    }

    #[test]
    fn 并行扫描与串行扫描结果一致且跳过配置目录() {
        let root = temp_root("scan");
        std::fs::create_dir_all(root.join("pkg/nested")).unwrap();
        std::fs::create_dir_all(root.join("node_modules")).unwrap();
        std::fs::write(root.join("main.py"), "print(1)").unwrap();
        std::fs::write(root.join("pkg/a.py"), "a=1").unwrap();
        std::fs::write(root.join("pkg/nested/b.py"), "b=2").unwrap();
        std::fs::write(root.join("node_modules/ignored.js"), "//").unwrap();

        let serial = scan_tree_serial(&root, "", SKIP_DIRS, MAX_INDEX_ENTRIES);
        let parallel = scan_tree_parallel(&root, "", SKIP_DIRS, MAX_INDEX_ENTRIES);
        let mut a: Vec<&String> = serial.keys().collect();
        let mut b: Vec<&String> = parallel.keys().collect();
        a.sort();
        b.sort();
        assert_eq!(a, b, "并行与串行必须给出同一批路径");
        assert!(parallel.contains_key("/main.py"));
        assert!(parallel.contains_key("/pkg/nested/b.py"));
        assert!(!parallel.keys().any(|p| p.contains("node_modules")), "跳过目录不得进索引");
        assert!(parallel.get("/pkg").unwrap().is_folder);
        assert!(!parallel.get("/main.py").unwrap().is_folder);

        let _ = std::fs::remove_dir_all(&root);
    }

    #[test]
    fn apply_paths_新增目录整棵补扫_删除连带子项() {
        let root = temp_root("apply");
        std::fs::create_dir_all(root.join("newdir/sub")).unwrap();
        std::fs::write(root.join("newdir/sub/x.py"), "x").unwrap();
        std::fs::write(root.join("newdir/y.py"), "y").unwrap();

        let roots: Vec<(PathBuf, String, Vec<&'static str>)> =
            vec![(root.clone(), String::new(), SKIP_DIRS.to_vec())];
        let mut index = Index::new();
        let diff = apply_paths(&mut index, &roots, &[root.join("newdir")]);
        assert!(diff.added.iter().any(|e| e.path == "/newdir/sub/x.py"), "新目录里的文件也要进索引");
        assert_eq!(index.len(), 4, "newdir + sub + x.py + y.py");

        std::fs::remove_dir_all(root.join("newdir")).unwrap();
        let diff = apply_paths(&mut index, &roots, &[root.join("newdir")]);
        assert_eq!(index.len(), 0, "删除目录要连带摘掉子项");
        assert!(diff.removed.contains(&"/newdir/sub/x.py".to_string()));

        let _ = std::fs::remove_dir_all(&root);
    }
}
