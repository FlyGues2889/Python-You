import { defineStore } from 'pinia';
import type { FSItem } from '../types';
import { nativeApi, absPath } from '../utils/native';
import { findItemById, findFileByPath, findOrLoadFileByPath } from '../utils/workspaceTree';
import { prefetchCache } from '../utils/filePrefetch';
import { perfOpenStart, perfOpenDone } from '../utils/perf';
import { useEditorTabs } from '../composables/useEditorTabs';
import { useWorkspaceStore } from './workspace';
import { useUiStore } from './ui';

type FileReadResult = { content: string; mtime: number; size: number; truncated: boolean };

// 插件目录保存后的重扫、以及保存成功后的插件宿主通知，都通过钩子倒置注入：
// editor store 不反向依赖插件运行时，插件侧用完即弃的耦合留在 App 层。
let pluginRescanHook: ((path: string) => void) | null = null;
let didSaveHook: ((path: string, content: string) => void) | null = null;

export const setEditorPluginRescanHook = (fn: ((path: string) => void) | null) => {
  pluginRescanHook = fn;
};
export const setEditorDidSaveHook = (fn: ((path: string, content: string) => void) | null) => {
  didSaveHook = fn;
};

/**
 * 编辑器标签与分栏的单一状态源。
 *
 * 内部仍是 useEditorTabs 的实现（标签、会话、冲突、光标记忆），本 store 的职责是：
 * 把工作区/界面依赖接到各自 store，把插件侧副作用留成钩子，让标签状态可被任何组件直接读取。
 */
export const useEditorStore = defineStore('editor', () => {
  const workspace = useWorkspaceStore();
  const ui = useUiStore();

  // 读盘结果落到树节点 + 已打开标签页（只读/截断标记同步过去，编辑器据此出横幅）
  function applyFileRead(file: FSItem, read: FileReadResult) {
    file.content = read.content;
    file.mtime = read.mtime;
    file.size = read.size;
    file.readOnly = read.truncated;
    // 同步已打开的标签页；有未保存修改时保留用户内容（写盘前仍会走冲突检测）
    tabs.refreshTabContent(file, read.content);
    const tab = tabs.openTabs.value.find((item) => item.fileId === file.id || item.path === file.path);
    if (tab) {
      tab.readOnly = read.truncated;
      tab.truncatedBytes = read.truncated ? read.size : undefined;
      tab.size = read.size;
    }
  }

  /**
   * 按需加载文件内容（目录扫描时不预读，打开/运行/下载时才从磁盘读取）。
   * force = true 忽略内存缓存强制回读：文件可能已被其他程序修改。
   * 先查预取缓存：hover 停留已读过一遍的话省掉一次 IPC 往返，命中要过 path+mtime(+size) 校验。
   */
  async function ensureFileContent(file: FSItem, force = false): Promise<void> {
    const root = workspace.workspaceRootPath;
    if (!root || file.isFolder) return;
    if (!force && file.content && file.content.length > 0) return;
    try {
      const abs = absPath(root, file.path);
      perfOpenStart();
      const cached = prefetchCache.take(abs, { mtime: file.mtime, size: file.size });
      if (cached) {
        applyFileRead(file, cached);
        perfOpenDone();
        return;
      }
      const read = await nativeApi.readFileEx(abs);
      applyFileRead(file, read);
      perfOpenDone();
    } catch {
      // 读盘失败：保持节点原状，调用方按内容为空处理
    }
  }

  /** 写盘并记录 mtime（保存前外部修改检测用） */
  async function writeDiskFile(item: FSItem, abs: string, content: string): Promise<void> {
    try {
      await nativeApi.writeFile(abs, content);
      item.mtime = await nativeApi.statMtime(abs);
      prefetchCache.delete(abs);
      // 应用内保存会刷新 watcher 基线，插件目录的改动要主动触发重扫
      pluginRescanHook?.(item.path);
    } catch {
      // 写入失败由调用方通过保存状态反馈
    }
  }

  const tabs = useEditorTabs({
    getWorkspaceItems: () => workspace.workspaceItems,
    getWorkspaceRoot: () => workspace.workspaceRootPath,
    findItemById,
    findFileByPath,
    findOrLoadFileByPath,
    ensureFileContent: (file, force) => ensureFileContent(file, force),
    writeDiskFile: (item, abs, content) => writeDiskFile(item, abs, content),
    showToast: (msg) => ui.showToast(msg),
    setActiveNavTab: (value) => ui.setActiveNavTab(value),
    onDidSave: (path, content) => didSaveHook?.(path, content),
  });

  return { ...tabs, ensureFileContent, writeDiskFile };
});
