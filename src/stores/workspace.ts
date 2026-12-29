import { ref, watch } from 'vue';
import { defineStore } from 'pinia';
import type { FSItem, ConsoleOutput } from '../types';
import { safeStorage } from '../utils/storage';
import { useI18n } from '../utils/i18n';

export const WORKSPACE_ITEMS_KEY = 'python_you_workspace';
export const WORKSPACE_ROOT_KEY = 'python_you_workspace_root';

/** 终端/REPL 输出行上限：超出后从最早处截断并插入提示，防止长输出无限占用内存与 DOM */
export const MAX_CONSOLE_OUTPUTS = 4000;

let truncationSeq = 0;

/**
 * 生成带上限的推送函数：超限时裁掉最早的行，并在列表开头插入系统提示；
 * 重复截断时更新同一条提示的累计数字，不会刷出一排提示。
 */
export function createCappedOutputPusher(max: number) {
  const { tf } = useI18n();
  let dropped = 0;
  const push = (arr: ConsoleOutput[], output: ConsoleOutput): void => {
    arr.push(output);
    if (arr.length <= max) return;
    const overflow = arr.length - max;
    arr.splice(0, overflow);
    dropped += overflow;
    const notice: ConsoleOutput = {
      id: `output-cap-${Date.now()}-${truncationSeq++}`,
      type: 'system',
      text: tf('outputTruncated', { count: dropped }),
      timestamp: new Date().toLocaleTimeString(),
    };
    if (arr[0]?.id?.startsWith('output-cap-')) arr.shift();
    arr.unshift(notice);
  };
  const reset = () => { dropped = 0; };
  return { push, reset };
}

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

  const consoleCapper = createCappedOutputPusher(MAX_CONSOLE_OUTPUTS);
  const appendConsoleOutput = (output: ConsoleOutput) => {
    consoleCapper.push(consoleOutputs.value, output);
  };
  const clearConsoleOutputs = () => {
    consoleCapper.reset();
    consoleOutputs.value = [];
  };

  watch(workspaceItems, (items) => {
    if (!workspaceRootPath.value) {
      safeStorage.setItem(WORKSPACE_ITEMS_KEY, JSON.stringify(items));
    }
  }, { deep: true });

  return { workspaceItems, workspaceRootPath, consoleOutputs, appendConsoleOutput, clearConsoleOutputs };
});
