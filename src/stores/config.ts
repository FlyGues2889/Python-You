import { computed, ref, watch } from 'vue';
import { defineStore } from 'pinia';
import type { AppConfig } from '../types';
import { safeStorage } from '../utils/storage';
import { nativeApi } from '../utils/native';
import { resolveCodeTheme } from '../utils/theme';

export const CONFIG_STORAGE_KEY = 'python_you_config';

/** 应用配置的默认值：首次启动或本地记录损坏时使用 */
export const defaultAppConfig: AppConfig = {
  themeMode: 'dark',
  fontSize: 15,
  tabSize: 4,
  wordWrap: true,
  autoSave: true,
  showLineNumbers: true,
  codeTheme: 'github-dark',
  contrastLevel: 'low',
  enableWheelZoom: true,
  autoPairQuotes: true,
  demoMode: false,
  disableUpdateCheck: false,
  updateSource: 'auto',
  detachedKeepLayout: false,
  interpreter: 'auto',
  diagnosticsEnabled: true,
  diagnosticsLevel: 'syntax',
};

/**
 * 应用配置的单一状态源。
 *
 * 迁移前 config 在 App.vue 与 DetachedEditorApp.vue 各存一份、各自读写 localStorage，
 * 任何新增配置项都要改两处。现在两边共用本 store，持久化与主题派生只实现一次。
 * 跨窗口不共享内存（不同 JS 上下文），但 hydrate 读同一 localStorage 键，行为与迁移前一致。
 */
export const useConfigStore = defineStore('config', () => {
  const config = ref<AppConfig>({ ...defaultAppConfig });
  const isDarkAppearance = ref(false);

  /** 实际生效的代码主题：'system' 按明暗外观映射为具体浅色/深色主题 */
  const resolvedCodeTheme = computed(() => resolveCodeTheme(config.value.codeTheme, config.value.themeMode));

  /** 把当前配置落到文档根节点（明暗 class + 对比度 dataset）；无 DOM 环境只更新派生状态 */
  const applyTheme = () => {
    const hasDom = typeof window !== 'undefined' && typeof window.matchMedia === 'function';
    const systemDark = hasDom && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const isDark = config.value.themeMode === 'dark'
      || (config.value.themeMode === 'system' && systemDark);
    isDarkAppearance.value = isDark;
    if (!hasDom || !window.document?.documentElement) return;
    const root = window.document.documentElement;
    root.classList.toggle('dark', isDark);
    root.dataset.contrast = config.value.contrastLevel || 'low';
  };

  /** 启动时从 localStorage 合并已保存配置，并做一次取值归一 */
  const hydrate = () => {
    const raw = safeStorage.getItem(CONFIG_STORAGE_KEY);
    if (raw) {
      try {
        config.value = { ...config.value, ...JSON.parse(raw) };
      } catch {
        // 记录损坏：按默认配置继续，不阻塞启动
      }
    }
    // FR-3.7：字号三入口统一为 12-24，历史配置可能存有区间外的旧值
    config.value.fontSize = Math.min(24, Math.max(12, Number(config.value.fontSize) || defaultAppConfig.fontSize));
    // 网页端没有本机 Python：导入的桌面端配置可能指向不存在的解释器，一律回落到内置 WASM
    if (!nativeApi.available() && config.value.interpreter !== 'pyodide') {
      config.value.interpreter = 'pyodide';
    }
    applyTheme();
  };

  // 配置变化即持久化并重算主题（迁移前是 App.vue 里的 deep watch）
  watch(config, (val) => {
    safeStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(val));
    applyTheme();
  }, { deep: true });

  /** 手机端顶栏的亮暗切换：锁定到当前外观的反面，避免「跟随系统」下点按无变化 */
  const toggleAppTheme = () => {
    config.value.themeMode = isDarkAppearance.value ? 'light' : 'dark';
  };

  /** 工具栏字号加减：范围 12-24px（与 Ctrl+滚轮缩放、设置页滑块三入口统一） */
  const changeFontSize = (delta: number) => {
    const cur = config.value.fontSize || defaultAppConfig.fontSize;
    config.value.fontSize = Math.min(24, Math.max(12, cur + delta));
  };

  return {
    config,
    isDarkAppearance,
    resolvedCodeTheme,
    hydrate,
    applyTheme,
    toggleAppTheme,
    changeFontSize,
  };
});
