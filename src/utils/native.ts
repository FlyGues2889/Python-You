// 原生能力桥接层：把 Rust 后端命令暴露给前端，并在纯浏览器环境下优雅降级。
// 所有方法都假定调用前已用 nativeApi.available() 判断过环境，否则 invoke 会直接报错。
import { invoke } from '@tauri-apps/api/core';
import { listen } from '@tauri-apps/api/event';
import { open } from '@tauri-apps/plugin-dialog';
import { openPath as openerOpenPath, openUrl } from '@tauri-apps/plugin-opener';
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

export const nativeApi = {
  available(): boolean {
    return typeof window !== 'undefined' && '__TAURI_INTERNALS__' in window;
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

  // 用系统文件管理器打开本地路径（插件目录等）
  openPath(path: string): Promise<void> {
    if (this.available()) return openerOpenPath(path);
    return Promise.resolve();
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
  writeFile(path: string, content: string): Promise<void> {
    return invoke('fs_write_file', { path, content });
  },
  statMtime(path: string): Promise<number> {
    return invoke('fs_stat_mtime', { path });
  },
  scanWorkspace(): Promise<WorkspaceEntry[]> {
    return invoke('fs_scan_workspace');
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
  stopPython(): Promise<void> {
    return invoke('python_stop');
  },
  // hook：启动 REPL 时一并执行的 Python 初始化代码（matplotlib 出图钩子等）
  replStart(cwd?: string | null, hook?: string | null): Promise<void> {
    return invoke('python_repl_start', { cwd: cwd || null, hook: hook || null });
  },
  replInput(line: string): Promise<void> {
    return invoke('python_repl_input', { line });
  },
  runPythonInput(line: string): Promise<void> {
    return invoke('python_run_input', { line });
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

// 工作区根目录 + 虚拟相对路径 => 磁盘绝对路径
export function absPath(root: string, relPath: string): string {
  return root.replace(/[\\/]+$/, '') + relPath;
}
