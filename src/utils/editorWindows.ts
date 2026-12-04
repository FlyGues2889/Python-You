import { nativeApi } from './native';

const detachedUrl = (groupId: string) =>
  `index.html?detachedGroup=${encodeURIComponent(groupId)}`;

function browserOpen(groupId: string, title: string): boolean {
  const path = `${window.location.pathname}?detachedGroup=${encodeURIComponent(groupId)}`;
  const win = window.open(path, `editor-${groupId}`, `popup,width=1000,height=720,title=${encodeURIComponent(title)}`);
  return !!win;
}

/** 打开一个只渲染单个编辑器组的窗口；返回是否成功发起。 */
export async function openDetachedEditorWindow(groupId: string, title: string): Promise<boolean> {
  if (nativeApi.available()) {
    try {
      const { WebviewWindow } = await import('@tauri-apps/api/webviewWindow');
      const label = `editor-${groupId}-${Date.now().toString(36)}`;
      const win = new WebviewWindow(label, {
        url: detachedUrl(groupId),
        title,
        width: 1000,
        height: 720,
        minWidth: 480,
        minHeight: 360,
        center: true,
        decorations: false,
        transparent: true,
      });
      await new Promise<void>((resolve, reject) => {
        const created = win.once('tauri://created', () => resolve());
        const errored = win.once('tauri://error', (event) => reject(event));
        void created;
        void errored;
      });
      return true;
    } catch (e) {
      console.error('Failed to create detached editor window:', e);
    }
  }
  return browserOpen(groupId, title);
}
