import { nativeApi } from './native';

export type EditorWindowMessage = {
  type: string;
  /** 目标窗口 id；广播消息可省略 */
  target?: string;
  /** 消息来源窗口 id */
  source?: string;
  payload?: any;
};

const CHANNEL_NAME = 'python-you-editor-windows';
const STORAGE_KEY = '__python_you_editor_window_bus__';
const TAURI_EVENT = 'python-you:editor-window';

let channel: BroadcastChannel | null = null;
if (typeof BroadcastChannel !== 'undefined') {
  try {
    channel = new BroadcastChannel(CHANNEL_NAME);
  } catch {
    channel = null;
  }
}

export async function postEditorWindowMessage(message: EditorWindowMessage): Promise<void> {
  // 消息可能来自 Vue reactive/proxy 对象，先转成纯数据，BroadcastChannel 才能结构化克隆。
  let payload: EditorWindowMessage;
  try {
    payload = JSON.parse(JSON.stringify(message));
  } catch (e) {
    payload = message;
  }
  if (nativeApi.available()) {
    try {
      const { emit } = await import('@tauri-apps/api/event');
      await emit(TAURI_EVENT, payload);
      return;
    } catch (e) {
      // 落到 BroadcastChannel / storage 兜底
    }
  }
  if (channel) {
    channel.postMessage(payload);
    return;
  }
  try {
    const nonce = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...payload, nonce }));
    window.localStorage.removeItem(STORAGE_KEY);
  } catch (e) {
    // 存储不可用时静默跳过
  }
}

export async function onEditorWindowMessage(
  handler: (message: EditorWindowMessage) => void,
): Promise<() => void> {
  if (nativeApi.available()) {
    try {
      const { listen } = await import('@tauri-apps/api/event');
      return await listen<EditorWindowMessage>(TAURI_EVENT, (event) => handler(event.payload));
    } catch (e) {
      // 落到 BroadcastChannel / storage 兜底
    }
  }
  if (channel) {
    const listener = (event: MessageEvent<EditorWindowMessage>) => handler(event.data);
    channel.addEventListener('message', listener);
    return () => channel?.removeEventListener('message', listener);
  }
  const listener = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEY || !event.newValue) return;
    try {
      const message = JSON.parse(event.newValue) as EditorWindowMessage;
      handler(message);
    } catch (e) {
      // 损坏消息忽略
    }
  };
  window.addEventListener('storage', listener);
  return () => window.removeEventListener('storage', listener);
}
