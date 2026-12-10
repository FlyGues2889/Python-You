import { ref } from 'vue';
import { defineStore } from 'pinia';
import { pushNotification } from '../utils/notifications';

/**
 * 跨域共享的界面状态：当前导航页、标题栏通知、键盘焦点区。
 *
 * 只收纳被多个模块共同读写的状态。命令面板、欢迎弹窗、删除确认等纯局部开关
 * 仍留在 App.vue —— 它们只有单一宿主，进 store 只会增加间接层。
 */
export const useUiStore = defineStore('ui', () => {
  const activeNavTab = ref<string>('explorer');
  const focusedArea = ref<'editor' | 'terminal'>('editor');

  const setActiveNavTab = (value: string) => {
    activeNavTab.value = value;
  };

  /** 标题栏通知区提示，3 秒自动消失 */
  const showToast = (msg: string, action?: string, actionCallback?: () => void) => {
    pushNotification(msg, action, actionCallback);
  };

  const focusTerminal = () => {
    focusedArea.value = 'terminal';
  };

  return { activeNavTab, focusedArea, setActiveNavTab, showToast, focusTerminal };
});
