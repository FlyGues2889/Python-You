// 原生能力桥接层：把 Rust 后端命令暴露给前端，并在纯浏览器环境下优雅降级。
// 所有方法都假定调用前已用 nativeApi.available() 判断过环境，否则 invoke 会直接报错。
import { getVersion } from '@tauri-apps/api/app';
import { invoke } from '@tauri-apps/api/core';
import { emit, listen, type UnlistenFn } from '@tauri-apps/api/event';
import { getCurrentWindow } from '@tauri-apps/api/window';
import { WebviewWindow } from '@tauri-apps/api/webviewWindow';
import { open, save } from '@tauri-apps/plugin-dialog';
import { openUrl } from '@tauri-apps/plugin-opener';
import type { FSItem } from '../types';

interface FsEntry {
  name: string;
  path: string;
  isFolder: boolean;
  children?: FsEntry[];
  content?: string | null;
}

interface PythonInfo {
  available: boolean;
  version?: string | null;
  command?: string | null;
  versions?: PythonVersion[];
}

// 本机 Python 解释器（python / python3 / py 启动器及 py -x.y 具体版本）
export interface PythonVersion {
  id: string; // 选择器 id，config.interpreter 存此值
  version: string; // 如 "Python 3.13.14"
  label: string; // 展示名
  command: string[]; // 启动命令拆分，如 ["py", "-3.13"]
  path?: string; // 解释器可执行文件绝对路径（选择器里用于辨认）
}

interface PyOutputEvent {
  kind: string;
  text: string;
  session: string;
  /** true = 这段文本后面还没有换行（正在写的这一行），见 python.rs 的 drain_segments */
  partial?: boolean;
}

// 工作区整树清单条目（fs_scan_workspace），供外部变更检测使用
export interface WorkspaceEntry {
  path: string;
  isFolder: boolean;
  mtime: number;
  size: number;
}

// Rust 侧 workspace-diff 事件：增/删/改，路径都是工作区相对路径（/xxx），插件以 @plugins/ 开头
export interface WorkspaceDiffEvent {
  added: WorkspaceEntry[];
  removed: string[];
  modified: string[];
}

export interface WorkspaceStaleEvent {
  reason: string;
}

export interface WorkspaceIndexReadyEvent {
  entries: number;
  durationMs: number;
}

// 读文件的元信息：超大文件只返回前缀（truncated），并要求只读打开
export interface FileReadResult {
  content: string;
  size: number;
  mtime: number;
  truncated: boolean;
  readOnly: boolean;
}

export interface FileChunk {
  content: string;
  nextOffset: number;
}

// 更新下载源（清单给出）：latencyMs 为响应延迟、speedKbps 为下载速度（KiB/s），null 表示探测不可用
export interface UpdateSource {
  id: string;
  label: string;
  url: string;
  latencyMs: number | null;
  speedKbps: number | null;
}

// 自更新信息（Rust check_update 的返回）
export interface UpdateInfo {
  hasUpdate: boolean;
  currentVersion: string;
  latestVersion: string;
  notes: string;
  downloadUrl: string;
  /** 发布说明首行给出的 sha256；缺失时为 null（后端会跳过校验并打 warning） */
  expectedSha256: string | null;
  /** 仓库主页（清单提供；回落 API 时由仓库名拼出） */
  repoUrl: string;
  /** 下载候选源：有新版时已按延迟升序排好，不可用的在末尾 */
  sources: UpdateSource[];
}

// 独立编辑器窗口的创建参数，避免 @tauri-apps 的类型外泄到调用方
export interface DetachedWindowOptions {
  url: string;
  title: string;
  width: number;
  height: number;
  minWidth?: number;
  minHeight?: number;
  center?: boolean;
  decorations?: boolean;
  transparent?: boolean;
}


export const nativeApi = {
  available(): boolean {
    return typeof window !== 'undefined' && '__TAURI_INTERNALS__' in window;
  },

  // ---------- 应用信息 ----------
  appVersion(): Promise<string> {
    return getVersion();
  },

  // ---------- 文件对话框 ----------
  pickFolder(): Promise<string | null> {
    return open({ directory: true, multiple: false }) as Promise<string | null>;
  },

  pickFile(filters?: { name: string; extensions: string[] }[]): Promise<string | null> {
    return open({ multiple: false, filters }) as Promise<string | null>;
  },

  // ---------- 外部链接 ----------
  // 桌面端交给系统默认浏览器；网页端退回新标签页
  openUrl(url: string): Promise<void> {
    if (this.available()) return openUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
    return Promise.resolve();
  },

  // 用系统文件管理器打开本地路径（插件目录、导出文件所在目录等）
  // 走 Rust 命令：opener 插件的 open_path 受 capability 空 scope 限制，直接调用恒被拒绝
  openPath(path: string): Promise<void> {
    if (this.available()) return invoke('open_local_path', { path, reveal: false });
    return Promise.resolve();
  },

  // 在系统文件管理器中选中该路径（桌面端专有，网页端静默跳过）
  revealItemInDir(path: string): Promise<void> {
    if (this.available()) return invoke('open_local_path', { path, reveal: true });
    return Promise.resolve();
  },

  // ---------- 窗口控制 ----------
  // 仅桌面端可用；调用方先判断 available() 再调，纯浏览器环境由 tauriWindow 走 DOM 降级
  windowMinimize(): Promise<void> {
    return getCurrentWindow().minimize();
  },
  windowToggleMaximize(): Promise<void> {
    return getCurrentWindow().toggleMaximize();
  },
  windowIsMaximized(): Promise<boolean> {
    return getCurrentWindow().isMaximized();
  },
  windowSetTitle(title: string): Promise<void> {
    return getCurrentWindow().setTitle(title);
  },
  windowClose(): Promise<void> {
    return getCurrentWindow().close();
  },
  // 尺寸变化（含最大化/还原、DPI 变更），返回取消监听的函数
  onWindowResized(cb: () => void): Promise<UnlistenFn> {
    return getCurrentWindow().onResized(() => cb());
  },

  // ---------- 跨窗口消息 ----------
  // 只做 Tauri 事件通道的收发，事件名与负载形状由调用方（editorWindowBus）定义
  emitEvent<T>(event: string, payload: T): Promise<void> {
    return emit(event, payload);
  },
  listenEvent<T>(event: string, cb: (payload: T) => void): Promise<UnlistenFn> {
    return listen<T>(event, (e) => cb(e.payload));
  },

  // ---------- 独立窗口 ----------
  // 等 tauri://created 才算创建成功；失败（label 重复、URL 非法、无权限）reject，由调用方退回浏览器弹窗
  openDetachedWindow(label: string, options: DetachedWindowOptions): Promise<void> {
    const win = new WebviewWindow(label, options);
    return new Promise<void>((resolve, reject) => {
      void win.once('tauri://created', () => resolve());
      void win.once('tauri://error', (e) => reject(e));
    });
  },

  // ---------- 自更新 ----------
  checkUpdate(): Promise<UpdateInfo> {
    return invoke('check_update');
  },
  /** 按候选列表依次下载并校验，成功返回临时文件路径 */
  downloadUpdate(urls: string[], expectedSha256: string | null): Promise<string> {
    return invoke('download_update', { urls, expectedSha256 });
  },
  /** 取消正在进行的下载；下载命令会以「已取消下载」失败返回 */
  cancelUpdateDownload(): Promise<void> {
    return invoke('cancel_update_download');
  },
  replaceAndRestart(): Promise<void> {
    return invoke('replace_and_restart');
  },
  /** 下载进度（0-100），返回取消监听的函数 */
  onUpdateProgress(cb: (percent: number) => void): Promise<UnlistenFn> {
    return listen<number>('download-progress', (event) => cb(event.payload));
  },

  // ---------- 文件系统 ----------
  readDirectory(path: string): Promise<FsEntry[]> {
    return invoke('fs_read_directory', { path });
  },
  // 插件目录专用：不套用工作区树的 SKIP_DIRS（插件文件夹可以叫 dist/build 等）
  listPluginFolders(path: string): Promise<string[]> {
    return invoke('fs_list_plugin_folders', { path });
  },
  readFile(path: string): Promise<string> {
    return invoke('fs_read_file', { path });
  },
  // 编辑器路径：带 mtime/size，超大文件只给只读前缀
  readFileEx(path: string): Promise<FileReadResult> {
    return invoke('fs_read_file_ex', { path });
  },
  // 超大文件续读下一块（offset 由上一块的 nextOffset 给出，按 UTF-8 边界对齐）
  readFileChunk(path: string, offset: number): Promise<FileChunk> {
    return invoke('fs_read_file_chunk', { path, offset });
  },

  writeFile(path: string, content: string): Promise<void> {
    return invoke('fs_write_file', { path, content });
  },
  statMtime(path: string): Promise<number> {
    return invoke('fs_stat_mtime', { path });
  },
  scanWorkspace(refresh = false): Promise<WorkspaceEntry[]> {
    return invoke('fs_scan_workspace', { refresh });
  },
  // 退化路径：只扫指定目录（相对路径，'' 表示根），用于监听不可靠时按需对账
  scanDirs(dirs: string[]): Promise<WorkspaceEntry[]> {
    return invoke('fs_scan_dirs', { dirs });
  },
  // 开始/停止工作区监听（Rust：首扫 + notify 增量）
  startWorkspaceWatch(): Promise<boolean> {
    return invoke('workspace_watch_start');
  },
  stopWorkspaceWatch(): Promise<void> {
    return invoke('workspace_watch_stop');
  },
  workspaceIndexState(): Promise<{ ready: boolean; entries: number }> {
    return invoke('workspace_index_state');
  },
  // 文件树展开：直接切索引（索引未就绪会 reject，调用方退回 readDirectory）
  listDirFromIndex(rel: string): Promise<WorkspaceEntry[]> {
    return invoke('workspace_list_dir', { rel });
  },
  onWorkspaceDiff(cb: (payload: WorkspaceDiffEvent) => void): Promise<() => void> {
    return listen<WorkspaceDiffEvent>('workspace-diff', (event) => cb(event.payload));
  },
  onWorkspaceStale(cb: (payload: WorkspaceStaleEvent) => void): Promise<() => void> {
    return listen<WorkspaceStaleEvent>('workspace-stale', (event) => cb(event.payload));
  },
  onWorkspaceIndexReady(cb: (payload: WorkspaceIndexReadyEvent) => void): Promise<() => void> {
    return listen<WorkspaceIndexReadyEvent>('workspace-index-ready', (event) => cb(event.payload));
  },

  createDir(parentPath: string, name: string): Promise<string> {
    return invoke('fs_create_dir', { parentPath, name });
  },
  renamePath(path: string, newName: string): Promise<string> {
    return invoke('fs_rename', { path, newName });
  },
  movePath(path: string, targetDir: string): Promise<string> {
    return invoke('fs_move', { path, targetDir });
  },
  deletePath(path: string): Promise<void> {
    return invoke('fs_delete', { path });
  },
  materializeWorkspace(items: { path: string; content: string; isFolder: boolean }[]): Promise<string> {
    return invoke('fs_materialize_workspace', { items });
  },
  // 导出到「下载」文件夹，返回实际保存的绝对路径
  exportFile(name: string, content: string): Promise<string> {
    return invoke('fs_export_file', { name, content });
  },
  // 选路径保存（系统保存对话框）；用户取消返回 null
  saveAs(defaultPath: string, extensions: string[], filterName: string): Promise<string | null> {
    return save({ defaultPath, filters: [{ name: filterName, extensions }] });
  },
  ensureDefaultWorkspace(): Promise<string> {
    return invoke('ensure_default_workspace');
  },
  // 告知 Rust 当前工作区根目录：所有 fs_* 命令将校验路径必须在根目录之内（NFR-5.2）
  setWorkspaceRoot(path: string): Promise<void> {
    return invoke('set_workspace_root', { path });
  },
  // 确保并返回与 WorkSpace 同级的 plugins/ 目录
  ensurePluginsDir(): Promise<string> {
    return invoke('ensure_plugins_dir');
  },

  // 打开插件目录（Rust 侧直接调 Opener，绕开 JS open_path 的空 scope）
  openPluginDir(path?: string): Promise<void> {
    return invoke('open_plugin_dir', { path: path ?? null });
  },

  // ---------- Python 子进程 ----------
  detectPython(): Promise<PythonInfo> {
    return invoke('python_detect');
  },
  selectPython(id: string): Promise<void> {
    return invoke('python_select', { id });
  },
  runPython(code: string, cwd?: string | null): Promise<void> {
    return invoke('python_run', { code, cwd: cwd || null });
  },
  /** 仅编译不执行的语法检查，返回 JSON 或空字符串 */
  checkPython(code: string): Promise<string> {
    return invoke('python_check', { code });
  },
  /** 静态诊断（ruff）：返回 { engine, items } 的 JSON；本机没装 ruff 时 engine 为 "none" */
  lintPython(code: string): Promise<string> {
    return invoke('python_lint', { code });
  },
  stopPython(): Promise<void> {
    return invoke('python_stop');
  },
  /** 只停止指定 REPL 子进程（"repl" 交互页面 / "term" 输出终端），不影响工作区脚本 */
  stopRepl(session: 'repl' | 'term' = 'repl'): Promise<void> {
    return invoke('python_repl_stop', { session });
  },
  // hook：启动 REPL 时一并执行的 Python 初始化代码（matplotlib 出图钩子等）
  replStart(cwd?: string | null, hook?: string | null, session: 'repl' | 'term' = 'repl'): Promise<void> {
    return invoke('python_repl_start', { cwd: cwd || null, hook: hook || null, session });
  },
  replInput(line: string, session: 'repl' | 'term' = 'repl'): Promise<void> {
    return invoke('python_repl_input', { line, session });
  },
  runPythonInput(line: string): Promise<void> {
    return invoke('python_run_input', { line });
  },
  // 向指定会话（"run" / "repl" / "term"）的 Python 子进程投递 KeyboardInterrupt；返回 false 表示需回退为停止
  interruptPython(session: 'run' | 'repl' | 'term', nudge: boolean): Promise<boolean> {
    return invoke('python_interrupt', { session, nudge });
  },
  pipInstall(pkg: string): Promise<void> {
    return invoke('python_pip_install', { pkg });
  },
  pipUninstall(pkg: string): Promise<void> {
    return invoke('python_pip_uninstall', { pkg });
  },
  pipList(): Promise<string[]> {
    return invoke('python_pip_list');
  },
  pipInstallFile(path: string): Promise<void> {
    return invoke('python_pip_install_file', { path });
  },
  addInterpreter(path: string): Promise<PythonVersion> {
    return invoke('python_add_interpreter', { path });
  },
  // 本机未装 Python 时的安装引导：从清华镜像下载官方安装包，完成后启动安装程序
  listPythonInstallers(): Promise<string[]> {
    return invoke('list_python_installers');
  },
  downloadPythonInstaller(version: string): Promise<string> {
    return invoke('download_python_installer', { version });
  },
  runPythonInstaller(path: string): Promise<void> {
    return invoke('run_python_installer', { path });
  },
  onPythonDownloadProgress(cb: (percent: number) => void): Promise<() => void> {
    return listen<number>('python-download-progress', (event) => cb(event.payload));
  },

  onPythonEvent(cb: (e: PyOutputEvent) => void): Promise<() => void> {
    return listen<PyOutputEvent>('py-output', (event) => cb(event.payload));
  },
};

// 把磁盘上扫描到的原生条目转换为应用内部的虚拟文件树（path 使用相对路径 /xxx）
export function fsEntriesToFSItems(
  entries: FsEntry[],
  parentId: string | null = null,
  relDir = ''
): FSItem[] {
  return entries.map((entry) => {
    const relPath = `${relDir}/${entry.name}`;
    const id = nativeFileId(relPath);
    if (entry.isFolder) {
      return {
        id,
        name: entry.name,
        path: relPath,
        isFolder: true,
        parentId,
        isOpen: false,
        // 懒加载：children 为 null（Rust 只返回一层）时保持 undefined，
        // 前端在展开文件夹时再按需从磁盘读取子目录
        children: entry.children ? fsEntriesToFSItems(entry.children, id, relPath) : undefined,
      };
    }
    return {
      id,
      name: entry.name,
      path: relPath,
      isFolder: false,
      content: entry.content ?? '',
      parentId,
    };
  });
}

// 磁盘工作区节点的稳定 id：由相对路径推导，文件树刷新时标签页与节点的关联不被打断
export function nativeFileId(relPath: string): string {
  return `n:${relPath}`;
}

// 索引条目（workspace_list_dir / workspace-diff 的 WorkspaceEntry）转成树节点。
// 顺序由 Rust 侧排好（文件夹优先、忽略大小写），前端不再排序。
export function workspaceEntriesToFSItems(entries: WorkspaceEntry[], parentId: string | null = null): FSItem[] {
  return entries.map((entry) => {
    const name = entry.path.split('/').filter(Boolean).pop() || entry.path;
    const node: FSItem = {
      id: nativeFileId(entry.path),
      name,
      path: entry.path,
      isFolder: entry.isFolder,
      parentId,
    };
    if (!entry.isFolder) {
      node.content = '';
      node.mtime = entry.mtime;
    }
    return node;
  });
}


// 工作区根目录 + 虚拟相对路径 => 磁盘绝对路径
export function absPath(root: string, relPath: string): string {
  return root.replace(/[\\/]+$/, '') + relPath;
}
