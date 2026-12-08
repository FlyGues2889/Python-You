// 窗口控制：桌面端的真实调用在 native.ts 门面，这里只负责纯浏览器环境的降级。
import { nativeApi } from './native';

export async function minimizeWindow(): Promise<void> {
  if (nativeApi.available()) {
    try {
      await nativeApi.windowMinimize();
      return;
    } catch (e) {
      console.error('Tauri minimize error:', e);
    }
  }
  console.log('Window minimize triggered (Web fallback)');
}

export async function maximizeWindow(): Promise<void> {
  if (nativeApi.available()) {
    try {
      await nativeApi.windowToggleMaximize();
      return;
    } catch (e) {
      console.error('Tauri maximize error:', e);
    }
  }

  // 浏览器没有窗口最大化，退化成整个文档的全屏切换
  if (document.fullscreenElement) {
    document.exitFullscreen().catch(() => {});
  } else {
    document.documentElement.requestFullscreen().catch(() => {});
  }
}

export async function isWindowMaximized(): Promise<boolean> {
  if (typeof document !== 'undefined' && document.fullscreenElement) return true;
  if (!nativeApi.available()) return false;
  try {
    return await nativeApi.windowIsMaximized();
  } catch (e) {
    console.error('Tauri isMaximized error:', e);
    return false;
  }
}

export async function onWindowMaximizedChange(callback: (maximized: boolean) => void): Promise<() => void> {
  const update = () => {
    void isWindowMaximized().then(callback);
  };

  if (nativeApi.available()) {
    try {
      return await nativeApi.onWindowResized(update);
    } catch (e) {
      console.error('Tauri window resize listener error:', e);
      // 监听不可用时退回 DOM 事件，下面的分支会接管
    }
  }

  const handler = () => update();
  window.addEventListener('resize', handler);
  document.addEventListener('fullscreenchange', handler);
  return () => {
    window.removeEventListener('resize', handler);
    document.removeEventListener('fullscreenchange', handler);
  };
}

export async function setWindowTitle(title: string): Promise<void> {
  if (typeof document !== 'undefined') document.title = title;
  if (!nativeApi.available()) return;
  try {
    await nativeApi.windowSetTitle(title);
  } catch (e) {
    console.error('Tauri setTitle error:', e);
  }
}

export async function closeWindow(): Promise<void> {
  if (nativeApi.available()) {
    try {
      await nativeApi.windowClose();
      return;
    } catch (e) {
      console.error('Tauri close error:', e);
    }
  }
  console.log('Window close triggered (Web fallback)');
}
