// Pyodide 引擎的 Worker 外壳：加载运行时并转发消息。
// 放在 Worker 里是为了让 Python 执行不阻塞主线程，中止也能靠 terminate 生效。
import { PyodideEngine, type WorkspaceFile } from './pyodideEngine';

export type WorkerRequest =
  | { type: 'init' }
  | { type: 'run'; code: string; files: WorkspaceFile[] }
  | { type: 'repl'; statement: string }
  | { type: 'install'; pkg: string }
  | { type: 'sync-fs'; files: WorkspaceFile[] }
  | { type: 'input'; value: string | null }
  | { type: 'check'; code: string };

export type WorkerResponse =
  | { type: 'ready' }
  | { type: 'init-error'; text: string }
  | { type: 'stdout' | 'stderr' | 'system' | 'error'; text: string; partial?: boolean }
  | { type: 'image'; dataUrl: string }
  | { type: 'need-input'; prompt: string }
  | { type: 'done'; success: boolean; value?: string | null }
  | { type: 'check-result'; result: string };

const post = (message: WorkerResponse) => (self as unknown as Worker).postMessage(message);

// 绝对路径 + 变量赋值：让 @vite-ignore 生效，保留为运行时动态 import。
// BASE_URL 在桌面端为 "/"，网页端为 GitHub Pages 子路径（如 "/Python-You/"），
// Pyodide 运行时由各端构建分别复制到 BASE_URL/pyodide/。
const PYODIDE_BASE = import.meta.env.BASE_URL || '/';
const PYODIDE_ESM_URL = `${PYODIDE_BASE}pyodide/pyodide.mjs`;
const PYODIDE_INDEX_URL = `${PYODIDE_BASE}pyodide/`;

let engine: PyodideEngine | null = null;
let resolveInput: ((value: string | null) => void) | null = null;

self.addEventListener('message', async (event: MessageEvent<WorkerRequest>) => {
  const message = event.data;
  try {
    switch (message.type) {
      case 'init':
        engine = new PyodideEngine({
          loadRuntime: async () => {
            const mod: any = await import(/* @vite-ignore */ PYODIDE_ESM_URL);
            return { loadPyodide: mod.loadPyodide, indexURL: PYODIDE_INDEX_URL };
          },
          onOutput: (kind, text, partial) => post({ type: kind, text, partial }),
          onImage: (dataUrl) => post({ type: 'image', dataUrl }),
          // Worker 内没有 prompt：请主线程弹窗并回传用户输入
          requestInput: (promptText) =>
            new Promise<string | null>((resolve) => {
              resolveInput = resolve;
              post({ type: 'need-input', prompt: promptText });
            }),
        });
        await engine.init();
        post({ type: 'ready' });
        break;

      case 'input':
        resolveInput?.(message.value);
        resolveInput = null;
        break;

      case 'run':
        post({ type: 'done', success: await engine!.run(message.code, message.files) });
        break;

      case 'repl':
        post({ type: 'done', success: true, value: await engine!.repl(message.statement) });
        break;

      case 'install':
        post({ type: 'done', success: await engine!.install(message.pkg) });
        break;

      case 'sync-fs':
        engine?.syncFiles(message.files);
        break;

      case 'check':
        post({ type: 'check-result', result: engine ? await engine.check(message.code) : '' });
        break;
    }
  } catch (err: any) {
    const text = String(err?.message || err);
    if (message.type === 'init') {
      post({ type: 'init-error', text });
    } else {
      post({ type: 'error', text });
      post({ type: 'done', success: false });
    }
  }
});
