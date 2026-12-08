// Pyodide 引擎的 Worker 外壳：加载运行时并转发消息。
// 放在 Worker 里是为了让 Python 执行不阻塞主线程，中止也能靠 terminate 生效。
import { PyodideEngine, type WorkspaceFile } from './pyodideEngine';
import { parseSyntaxPayload, type CodeDiagnostic } from './diagnostics';
import { lexicalDiagnostics, mergeDiagnostics } from './pyLint';

export type WorkerRequest =
  | { type: 'init'; packageBaseUrl?: string }
  | { type: 'run'; code: string; files: WorkspaceFile[] }
  | { type: 'repl'; statement: string }
  | { type: 'install'; pkg: string }
  | { type: 'sync-fs'; files: WorkspaceFile[] }
  | { type: 'input'; value: string | null }
  | { type: 'check'; code: string }
  | { type: 'lint'; code: string; unusedImports: boolean };

export type WorkerResponse =
  | { type: 'ready'; pythonVersion?: string }
  | { type: 'init-error'; text: string }
  | { type: 'stdout' | 'stderr' | 'system' | 'error'; text: string; partial?: boolean }
  | { type: 'image'; dataUrl: string }
  | { type: 'need-input'; prompt: string }
  | { type: 'done'; success: boolean; value?: string | null }
  | { type: 'check-result'; result: string }
  | { type: 'lint-result'; items: CodeDiagnostic[] };

const post = (message: WorkerResponse) => (self as unknown as Worker).postMessage(message);

// 绝对路径 + 变量赋值：让 @vite-ignore 生效，保留为运行时动态 import。
// BASE_URL 在桌面端为 "/"，网页端为 GitHub Pages 子路径（如 "/Python-You/"），
// Pyodide 运行时由各端构建分别复制到 BASE_URL/pyodide/。
const PYODIDE_BASE = import.meta.env.BASE_URL || '/';
const PYODIDE_ESM_URL = `${PYODIDE_BASE}pyodide/pyodide.mjs`;
const PYODIDE_INDEX_URL = `${PYODIDE_BASE}pyodide/`;
// packageBaseUrl 由 Pyodide 直接拿去拼 wheel 地址，必须是绝对 URL（相对路径会抛 Invalid base URL）
const PYODIDE_PACKAGE_BASE = new URL(PYODIDE_INDEX_URL, self.location.href).href;

// 内置包（wheel）的来源：官方默认的 cdn.jsdelivr.net 在部分网络下不可达，
// 这里按「可用性」挑一个能连上的镜像；全部失败时退回随应用打包的本地 wheel。
// 顺序按实测可达性排：cdn.jsdelivr.net 在部分网络下超时，fastly 偶发 HTTP2 中断，gcore 最稳
const PACKAGE_MIRRORS = [
  `https://gcore.jsdelivr.net/pyodide/v${__PYODIDE_VERSION__}/full/`,
  `https://fastly.jsdelivr.net/pyodide/v${__PYODIDE_VERSION__}/full/`,
  `https://cdn.jsdelivr.net/pyodide/v${__PYODIDE_VERSION__}/full/`,
];

function normalizeBaseUrl(url: string): string {
  const absolute = new URL(url, self.location.href).href;
  return absolute.endsWith('/') ? absolute : `${absolute}/`;
}

async function probeMirror(base: string, timeoutMs: number): Promise<boolean> {
  if (typeof fetch !== 'function') return false;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(`${base}pyodide-lock.json`, {
      method: 'HEAD',
      signal: controller.signal,
      cache: 'no-store',
    });
    return response.ok;
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}

/** 用户显式配置优先；否则并探测镜像，全部不可达时使用本地 wheel */
async function resolvePackageBase(override?: string): Promise<string> {
  const custom = (override || '').trim();
  if (custom) {
    return custom === 'local' ? PYODIDE_PACKAGE_BASE : normalizeBaseUrl(custom);
  }
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return PYODIDE_PACKAGE_BASE;
  }
  const results = await Promise.all(PACKAGE_MIRRORS.map((base) => probeMirror(base, 1800)));
  const index = results.findIndex(Boolean);
  return index >= 0 ? PACKAGE_MIRRORS[index] : PYODIDE_PACKAGE_BASE;
}

let engine: PyodideEngine | null = null;
let resolveInput: ((value: string | null) => void) | null = null;

self.addEventListener('message', async (event: MessageEvent<WorkerRequest>) => {
  const message = event.data;
  try {
    switch (message.type) {
      case 'init':
        engine = new PyodideEngine({
          loadRuntime: async () => {
            const [mod, packageBaseUrl] = await Promise.all([
              import(/* @vite-ignore */ PYODIDE_ESM_URL),
              resolvePackageBase(message.packageBaseUrl),
            ]);
            return { loadPyodide: (mod as any).loadPyodide, indexURL: PYODIDE_INDEX_URL, packageBaseUrl };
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
        post({ type: 'ready', pythonVersion: engine.pythonVersion });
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

      // 静态诊断：编译检查与词法规则都在 Worker 内完成，主线程只收结果（B-22：不阻塞主线程）
      case 'lint': {
        const lexical = lexicalDiagnostics(message.code, { unusedImports: message.unusedImports });
        if (!engine) {
          post({ type: 'lint-result', items: lexical });
          break;
        }
        const raw = await engine.check(message.code);
        post({ type: 'lint-result', items: mergeDiagnostics(parseSyntaxPayload(raw), lexical) });
        break;
      }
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
