import { ref } from 'vue';
import { AppConfig } from '../types';

// 系统暗色偏好（响应式）：跟随系统主题（themeMode='system'）时用于映射代码主题，
// 系统偏好变化会触发依赖它的 computed 重算（App.vue/SettingsView.vue 共用）。
// 惰性初始化：模块加载时不触碰 window，避免在无 DOM 环境（SSR / Node / 测试）直接抛错。
const isSystemDark = ref(false);
let mediaQuery: MediaQueryList | null = null;

/** 在浏览器入口调用一次，开始跟踪系统明暗偏好。无 DOM 环境安全跳过。 */
export function ensureSystemThemeWatcher(): void {
  if (mediaQuery || typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
  mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
  isSystemDark.value = mediaQuery.matches;
  mediaQuery.addEventListener('change', (e) => {
    isSystemDark.value = e.matches;
  });
}

// 代码主题解析：'system'（跟随系统主题）时按外观主题 + 系统暗色偏好映射为具体的
// 浅/深色代码主题，其余值原样返回。纯函数，不产生副作用（供 computed 安全调用）。
export function resolveCodeTheme(
  codeTheme: string | undefined,
  themeMode: AppConfig['themeMode']
): string {
  if (codeTheme === 'system') {
    const isDark = themeMode === 'dark' || (themeMode === 'system' && isSystemDark.value);
    return isDark ? 'github-dark' : 'github-light';
  }
  return codeTheme || 'github-dark';
}
