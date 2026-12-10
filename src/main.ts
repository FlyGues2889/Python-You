import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';
import DetachedEditorApp from './components/DetachedEditorApp.vue';

import "@m3e/web/all";
import './assets/index.css';
import { minimizeWindow, maximizeWindow, closeWindow } from './utils/tauriWindow';
import { ensureSystemThemeWatcher } from './utils/theme';

// 开始跟踪系统明暗偏好（代码主题的 'system' 解析依赖它）
ensureSystemThemeWatcher();

const isDetached = new URLSearchParams(window.location.search).has('detachedGroup');
const app = createApp(isDetached ? DetachedEditorApp : App);
// 每个 Webview 窗口是独立 JS 上下文：detached 窗口同样挂载一份自己的 Pinia，
// 状态由各 store 从 localStorage 初始化，与主窗口保持「同一持久化源、各自内存实例」的既有语义。
app.use(createPinia());
app.mount('#root');

// Window control handlers (supports Tauri v1/v2 & Web fallback)
setTimeout(() => {
  document.getElementById('titlebar-minimize')?.addEventListener('click', () => {
    minimizeWindow();
  });
  document.getElementById('titlebar-maximize')?.addEventListener('click', () => {
    maximizeWindow();
  });
  document.getElementById('titlebar-close')?.addEventListener('click', () => {
    closeWindow();
  });
}, 100);

