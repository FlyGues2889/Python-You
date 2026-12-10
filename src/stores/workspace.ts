import { ref, watch } from 'vue';
import { defineStore } from 'pinia';
import type { FSItem, ConsoleOutput } from '../types';
import { safeStorage } from '../utils/storage';

export const WORKSPACE_ITEMS_KEY = 'python_you_workspace';
export const WORKSPACE_ROOT_KEY = 'python_you_workspace_root';

/**
 * 工作区文件树、根路径与终端/控制台输出。
 *
 * 持久化策略保持迁移前的语义：仅虚拟工作区（无磁盘根路径）把整棵树写回 localStorage；
 * 原生模式下磁盘即真相，深监听一旦序列化大工作区会阻塞主线程。
 */
export const useWorkspaceStore = defineStore('workspace', () => {
  const workspaceItems = ref<FSItem[]>([]);
  const workspaceRootPath = ref<string | null>(null);
  const consoleOutputs = ref<ConsoleOutput[]>([]);

  watch(workspaceItems, (items) => {
    if (!workspaceRootPath.value) {
      safeStorage.setItem(WORKSPACE_ITEMS_KEY, JSON.stringify(items));
    }
  }, { deep: true });

  return { workspaceItems, workspaceRootPath, consoleOutputs };
});
