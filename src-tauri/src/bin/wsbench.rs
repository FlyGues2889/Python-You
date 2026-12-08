// 扫盘基准程序（scripts/bench-workspace.mjs 调用）：只测索引与目录列举的耗时，
// 不启动 Tauri、不碰界面。用 required-features 隔离，普通构建/打包不会遇到它。
//
// 用法：cargo run --release --features bench --bin wsbench -- <root> --mode serial|parallel|rescan-diff|index-diff|list --iterations 5
use std::collections::BTreeMap;
use std::path::PathBuf;
use std::time::Instant;

use python_you_lib::workspace::{
    apply_paths, diff_index, list_dir, scan_tree_parallel, scan_tree_serial, EntryMeta, Index,
    MAX_INDEX_ENTRIES, PLUGIN_SKIP_DIRS, SKIP_DIRS,
};

fn arg_value(args: &[String], key: &str) -> Option<String> {
    args.iter().position(|a| a == key).and_then(|i| args.get(i + 1)).cloned()
}

/// 挑一批分散在不同目录里的文件改一下 mtime/内容，模拟编辑器保存
fn touch_samples(root: &PathBuf, count: usize) -> Vec<PathBuf> {
    let mut files = Vec::new();
    let mut stack = vec![root.clone()];
    while let Some(dir) = stack.pop() {
        let Ok(rd) = std::fs::read_dir(&dir) else { continue };
        for entry in rd.flatten() {
            let path = entry.path();
            let Ok(ft) = entry.file_type() else { continue };
            if ft.is_dir() {
                if !SKIP_DIRS.contains(&entry.file_name().to_string_lossy().as_ref()) {
                    stack.push(path);
                }
            } else if ft.is_file() {
                // 代码基准用的样本文件不参与 touch，否则 5k 行样本会被改写成一行
                let name = entry.file_name().to_string_lossy().to_string();
                if name.starts_with("big_") || name.starts_with("small_") {
                    continue;
                }
                files.push(path);
            }
        }
    }
    files.sort();
    if files.is_empty() {
        return Vec::new();
    }
    let stride = (files.len() / count.max(1)).max(1);
    let picked: Vec<PathBuf> = (0..count).filter_map(|i| files.get(i * stride).cloned()).collect();
    for (i, path) in picked.iter().enumerate() {
        let _ = std::fs::write(path, format!("touch-{i}\n"));
    }
    picked
}

fn main() {
    let args: Vec<String> = std::env::args().collect();
    let root = match args.get(1) {
        Some(path) if !path.starts_with("--") => PathBuf::from(path),
        _ => {
            eprintln!("usage: wsbench <root> [--mode serial|parallel|rescan-diff|index-diff|list] [--iterations N]");
            std::process::exit(2);
        }
    };
    let mode = arg_value(&args, "--mode").unwrap_or_else(|| "serial".to_string());
    let iterations: usize = arg_value(&args, "--iterations")
        .and_then(|v| v.parse().ok())
        .unwrap_or(5);

    let mut samples = Vec::new();
    let mut entries = 0usize;

    for i in 0..iterations {
        match mode.as_str() {
            "serial" => {
                let t = Instant::now();
                let index = scan_tree_serial(&root, "", SKIP_DIRS, MAX_INDEX_ENTRIES);
                samples.push(t.elapsed().as_secs_f64() * 1000.0);
                entries = entries.max(index.len());
            }
            "parallel" => {
                let t = Instant::now();
                let index = scan_tree_parallel(&root, "", SKIP_DIRS, MAX_INDEX_ENTRIES);
                samples.push(t.elapsed().as_secs_f64() * 1000.0);
                entries = entries.max(index.len());
            }
            "rescan-diff" => {
                // 旧路径的代价：为了知道「哪些变了」必须整树重扫再比对
                let before: Index = scan_tree_serial(&root, "", SKIP_DIRS, MAX_INDEX_ENTRIES);
                let touched = touch_samples(&root, 5);
                let t = Instant::now();
                let after = scan_tree_serial(&root, "", SKIP_DIRS, MAX_INDEX_ENTRIES);
                let diff = diff_index(&before, &after);
                samples.push(t.elapsed().as_secs_f64() * 1000.0);
                entries = entries.max(after.len());
                if i == 0 {
                    eprintln!(
                        "rescan-diff: touched {} 个文件，比对出 改 {} / 增 {} / 删 {}",
                        touched.len(),
                        diff.modified.len(),
                        diff.added.len(),
                        diff.removed.len()
                    );
                }
            }
            "index-diff" => {
                // 新路径：索引已在内存里，只需处理变更路径
                let index: Index = scan_tree_serial(&root, "", SKIP_DIRS, MAX_INDEX_ENTRIES);
                let touched = touch_samples(&root, 5);
                let roots: Vec<(PathBuf, String, Vec<&'static str>)> =
                    vec![(root.clone(), String::new(), SKIP_DIRS.to_vec())];
                let mut working: Index = index;
                let t = Instant::now();
                let diff = apply_paths(&mut working, &roots, &touched);
                samples.push(t.elapsed().as_secs_f64() * 1000.0);
                entries = entries.max(working.len());
                if i == 0 {
                    eprintln!("index-diff: 处理 {} 条变更路径，命中 改 {}", touched.len(), diff.modified.len());
                }
            }
            "list" => {
                let index = scan_tree_serial(&root, "", SKIP_DIRS, MAX_INDEX_ENTRIES);
                let dir = arg_value(&args, "--dir").unwrap_or_else(|| "/".to_string());
                let t = Instant::now();
                let items = list_dir(&index, &dir);
                samples.push(t.elapsed().as_secs_f64() * 1000.0);
                entries = items.len();
            }
            other => {
                eprintln!("未知 mode: {other}");
                std::process::exit(2);
            }
        }
    }

    let json = format!(
        "{{\"mode\":\"{}\",\"iterations\":{},\"entries\":{},\"samplesMs\":[{}]}}",
        mode,
        iterations,
        entries,
        samples.iter().map(|v| format!("{v:.3}")).collect::<Vec<_>>().join(",")
    );
    println!("{json}");
}

// 保持对未使用导入的显式引用，避免 --mode list 之外的工具链警告噪音
#[allow(dead_code)]
fn _typecheck(_: BTreeMap<String, EntryMeta>, _: &[&str]) {
    let _ = PLUGIN_SKIP_DIRS;
}
