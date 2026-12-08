// Pyodide（WASM）执行引擎：运行在 Web Worker 内，主线程不被阻塞（FR-4.2）。
// input() 走「中断 → 主线程弹窗 → 携带已捕获输入重放」，重放时丢弃已显示过的输出前缀。
import { t, tf } from './i18n';
import type { FSItem } from '../types';
// 绘图用中文字体：桌面端完整字体，网页端由 vite.config.site.ts 的别名换成按字符集裁剪的子集
import cjkFontUrl from '@pyodide-cjk-font';

export interface WorkspaceFile {
  path: string;
  content: string;
}

export interface EngineRuntime {
  loadPyodide: (config: { indexURL: string; packageBaseUrl?: string }) => Promise<any>;
  indexURL: string;
  /** 内置包（wheel）的来源：本地 / 官方 CDN / 镜像；由 Worker 在启动时探测决定 */
  packageBaseUrl?: string;
}

export interface EngineHost {
  loadRuntime(): Promise<EngineRuntime>;
  onOutput(kind: 'stdout' | 'stderr' | 'system', text: string, partial?: boolean): void;
  /** 请求用户输入（promptText 为 Python 侧 input() 的提示语，可能为空）；返回 null 表示用户取消 */
  requestInput(promptText: string): Promise<string | null>;
  /** matplotlib 图表渲染完成：data URL（PNG），由终端输出区显示 */
  onImage?(dataUrl: string): void;
}

const INPUT_MARKER = 'PYSTUDIO_INPUT_REQUEST';

/** 取错误信息的最后一行（Pyodide 抛的 PythonError.message 是整段 traceback） */
function errorTail(err: unknown): string {
  const text = String((err as any)?.message || err);
  const lines = text.split('\n').filter((line) => line.trim());
  return lines.length ? lines[lines.length - 1].trim() : text;
}

// Pyodide 的虚拟文件系统里没有任何中文字体（findSystemFonts() 返回空，emscripten 平台也不扫
// ~/.fonts），所以图上中文会画成方框。这里把应用自带的中文字体写进 FS，并装一个 __import__ 钩子：
// matplotlib.pyplot 导入完成的瞬间注册字体并设 rcParams —— 必须早于用户画图（文字对象在创建时
// 就锁定字体），又不能在 matplotlib 自己还在初始化时动手（会撞上循环导入）。
const CJK_FONT_PATH = '/home/pyodide/.fonts/HarmonyOS_Sans_SC_Regular.ttf';
const CJK_FONT_NAME = 'HarmonyOS Sans SC';
const CJK_HOOK = `
import builtins as _py_builtins
_py_orig_import = _py_builtins.__import__

def _py_import_with_cjk(name, *args, **kwargs):
    mod = _py_orig_import(name, *args, **kwargs)
    if name == 'matplotlib.pyplot' and not globals().get('_py_cjk_ready'):
        globals()['_py_cjk_ready'] = True
        try:
            from matplotlib import font_manager
            import matplotlib
            font_manager.fontManager.addfont('${CJK_FONT_PATH}')
            matplotlib.rcParams['font.sans-serif'] = ['${CJK_FONT_NAME}'] + [
                f for f in matplotlib.rcParams['font.sans-serif'] if f != '${CJK_FONT_NAME}'
            ]
            matplotlib.rcParams['axes.unicode_minus'] = False
        except Exception:
            pass
    return mod

_py_builtins.__import__ = _py_import_with_cjk
`;
// 重放上限：防止 `while True: input()` 这类代码无限弹窗与无限重放
// 只编译不执行的语法检查；结果以一行 JSON 返回，没有错误时返回空字符串
const CHECK_SCRIPT = `
import json as _py_check_json

def _py_check():
    try:
        compile(__py_check_source, "<editor>", "exec")
    except SyntaxError as exc:
        return _py_check_json.dumps({
            "line": exc.lineno or 1,
            "col": exc.offset or 1,
            "endLine": getattr(exc, "end_lineno", None) or exc.lineno or 1,
            "endCol": getattr(exc, "end_offset", None) or ((exc.offset or 1) + 1),
            "message": exc.msg or type(exc).__name__,
        })
    return ""

_py_check()
`;
const MAX_INPUT_ATTEMPTS = 20;

// Python 侧引导：接管 input()（无可用输入时抛 BaseException，避免被用户代码的
// `except Exception` 吞掉）与 help()（pydoc 的交互模式在 Worker 里无法工作）。
const BOOTSTRAP = `
import builtins as _py_builtins

class _PyStudioInputRequest(BaseException):
    pass

def _py_input(prompt=''):
    # 提示语只记下来交给宿主终端显示（它会在请求输入的那一刻打印出来，光标停在同一行）；
    # 这里不打印：重放时会在缓冲区里重复一次，而且那样提示语会晚于用户输入才出现
    __py_set_prompt(str(prompt))
    if not __py_has_input():
        raise _PyStudioInputRequest('${INPUT_MARKER}')
    return __py_next_input()

_py_builtins.input = _py_input

def _py_help(obj=None):
    if obj is None:
        print(__py_help_hint)
        return
    import pydoc
    # pydoc.plain 剥离 \\b 粗体/下划线格式（真实终端渲染成样式，
    # 非终端通道会变成 iinntt 式重复字符乱码）
    print(pydoc.plain(pydoc.render_doc(obj)))

_py_builtins.help = _py_help

def __py_prepare_matplotlib():
    # 每次跑用户代码前调用：网页端 matplotlib 的默认后端（webagg / backend_pyodide）要宿主提供
    # globalThis.mpl，plt.show() 会直接抛错。切到 Agg（无宿主依赖，图由 __py_capture_figures 采集）。
    # 这里先 import pyplot 再切，是因为 pyplot 导入过程中就会定下后端；未安装 matplotlib 时静默返回。
    try:
        import matplotlib.pyplot as _plt
    except ModuleNotFoundError:
        return
    import matplotlib as _mpl
    if _mpl.get_backend().lower() != 'agg':
        _mpl.use('Agg')

    def _py_show(*_args, **_kwargs):
        # Agg 没有窗口可显示，真 show() 只会往 stderr 打一条 UserWarning；本机引擎也是把
        # show() 变成空操作，图仍在本次运行结束时统一出图
        pass

    _plt.show = _py_show

def __py_capture_figures():
    # 采集所有未关闭的 figure，返回 JSON：{'images': [PNG base64...], 'errors': [失败原因...]}
    # 没装 matplotlib（用户代码没画过图）时返回空结果，不产生任何输出
    import json as _json
    try:
        import matplotlib.pyplot as _plt
    except ModuleNotFoundError:
        return _json.dumps({'images': [], 'errors': []})
    import base64 as _b64
    import io as _io
    _images = []
    _errors = []
    for _num in list(_plt.get_fignums()):
        try:
            _plt.figure(_num)
            _buf = _io.BytesIO()
            try:
                _plt.savefig(_buf, format='png', bbox_inches='tight', dpi=100)
                _images.append(_b64.b64encode(_buf.getvalue()).decode('ascii'))
            finally:
                _buf.close()
        except Exception as _exc:
            # 单张图失败不影响其余图；失败的图保持打开，下次运行会重试并再次上报
            _errors.append('#%d: %s: %s' % (_num, type(_exc).__name__, _exc))
    if not _errors:
        # 与既有行为一致：全部采集成功才 close('all')
        _plt.close('all')
    return _json.dumps({'images': _images, 'errors': _errors})

async def __py_micropip_install(_spec):
    # 纯 Python 包从 PyPI 安装；micropip 会把 Pyodide 内置包交给 loadPackage
    import micropip
    await micropip.install(_spec)

def __py_dist_version(_name):
    # 用发行版元数据自检：能查到版本号才算真的装进去了
    import importlib.metadata as _meta
    try:
        return _meta.version(_name)
    except Exception:
        return ''

def __py_check_any_import(_modules):
    # lock 文件里有 imports 映射（scikit-learn → sklearn），按模块可导入性判断更可靠
    import importlib.util as _util
    for _mod in _modules:
        try:
            if _util.find_spec(_mod) is not None:
                return True
        except Exception:
            pass
    return False

def __py_has_network_modules():
    import sys as _sys
    return any(_m in _sys.modules for _m in ('requests', 'urllib3'))

def __py_patch_http():
    # requests/httpx/aiohttp 在 WASM 里没有 socket，必须由 pyodide-http 接管
    import pyodide_http
    pyodide_http.patch_all()
    return True
`;

export class PyodideEngine {
  private pyodide: any = null;
  /** Pyodide 自报的 Python 版本（如 3.14.0），初始化完成后可读 */
  public pythonVersion = '';
  private httpPatched = false;
  // loadPackage 下载失败时只打日志不抛错，这里留一份最近的错误文本用于报错分类
  private lastPackageError = '';
  // 本次逻辑运行已捕获的输入（按序，跨尝试保留）与当前尝试待消费的输入
  private capturedInputs: string[] = [];
  private pendingInputs: string[] = [];
  private pendingPrompt = '';
  // 已真正转发出去的输出块数；重放时按此丢弃前缀，避免重复显示
  private streamedChunks = 0;
  private suppressRemaining = 0;

  private host: EngineHost;

  constructor(host: EngineHost) {
    this.host = host;
  }

  get ready(): boolean {
    return !!this.pyodide;
  }

  async init(): Promise<void> {
    const runtime = await this.host.loadRuntime();
    const pyodide = await runtime.loadPyodide({
      indexURL: runtime.indexURL,
      packageBaseUrl: runtime.packageBaseUrl,
    });
    // raw 逐字符回调 + 自己按行缓冲：batched 是「遇到换行才回调」，
    // input() 的提示串（print(..., end='') 后 flush）要等用户回车才会出现，交互顺序就反了
    pyodide.setStdout({ raw: (code: number) => this.pushRaw('stdout', code) });
    pyodide.setStderr({ raw: (code: number) => this.pushRaw('stderr', code) });
    pyodide.globals.set('__py_has_input', () => this.pendingInputs.length > 0);
    pyodide.globals.set('__py_next_input', () => String(this.pendingInputs.shift()));
    pyodide.globals.set('__py_set_prompt', (text: string) => { this.pendingPrompt = String(text || ''); });
    pyodide.globals.set('__py_help_hint', t('pyodideHelpHint'));
    await pyodide.runPython(BOOTSTRAP);
    // 预先取网络兼容层（10KB，本地已随包携带）：等用户装 requests 时只差一次 patch
    try {
      await pyodide.loadPackage('pyodide-http', {
        messageCallback: () => undefined,
        errorCallback: () => undefined,
      });
    } catch {
      /* 拿不到就等安装联网库时再试 */
    }
    await this.installCjkFont(pyodide);
    try {
      this.pythonVersion = String(pyodide.runPython("import sys; sys.version.split()[0]"));
    } catch {
      this.pythonVersion = String(pyodide.version || '');
    }
    this.pyodide = pyodide;
  }

  /** 把中文字体写进 Pyodide 的 FS 并装导入钩子；拿不到字体就跳过（图上的中文会是方框，不影响运行） */
  private async installCjkFont(pyodide: any): Promise<void> {
    try {
      const res = await fetch(cjkFontUrl);
      if (!res.ok) return;
      const bytes = new Uint8Array(await res.arrayBuffer());
      pyodide.FS.mkdirTree('/home/pyodide/.fonts');
      pyodide.FS.writeFile(CJK_FONT_PATH, bytes);
      pyodide.runPython(CJK_HOOK);
    } catch {
      /* 忽略：没有中文字体只是图上中文显示成方框 */
    }
  }

  /** 语法检查：只 compile 不执行，返回 Python 生成的 JSON（无错误时为空串） */
  async check(source: string): Promise<string> {
    const pyodide = this.pyodide;
    if (!pyodide) return '';
    try {
      pyodide.globals.set('__py_check_source', source);
      const result = pyodide.runPython(CHECK_SCRIPT);
      return typeof result === 'string' ? result : '';
    } catch {
      return '';
    } finally {
      try {
        pyodide.globals.delete('__py_check_source');
      } catch {
        /* noop */
      }
    }
  }

  private emit(kind: 'stdout' | 'stderr', text: string, partial = false) {
    if (this.suppressRemaining > 0) {
      this.suppressRemaining--;
      return;
    }
    this.streamedChunks++;
    this.host.onOutput(kind, text, partial);
  }

  // 逐字节回调 → 按行缓冲：遇到换行立刻发，未结束的行短延时后按 partial 发
  // （input() 的提示串没有换行，必须立刻可见，否则会晚于用户输入出现）
  private outBytes: Record<'stdout' | 'stderr', number[]> = { stdout: [], stderr: [] };
  private decoders: Record<'stdout' | 'stderr', TextDecoder> = {
    stdout: new TextDecoder('utf-8'),
    stderr: new TextDecoder('utf-8'),
  };
  private outTimer: ReturnType<typeof setTimeout> | null = null;

  private pushRaw(kind: 'stdout' | 'stderr', code: number) {
    // raw 回调给的是 UTF-8 字节，不是 UTF-16 码元：逐字节攒起来统一解码，
    // 否则中文会被按 Latin-1 拼错（“第二行”变成“ç¬¬äºè¡”）
    const byte = code & 0xff;
    this.outBytes[kind].push(byte);
    if (byte === 0x0a) {
      this.flushStream(kind, false);
      return;
    }
    if (this.outTimer) return;
    this.outTimer = setTimeout(() => {
      this.outTimer = null;
      this.flushStream('stdout', true);
      this.flushStream('stderr', true);
    }, 30);
  }

  private flushStream(kind: 'stdout' | 'stderr', partial: boolean) {
    const bytes = this.outBytes[kind];
    if (!bytes.length) return;
    this.outBytes[kind] = [];
    // partial 时保留跨刷新的半个多字节字符，等下一批字节补齐
    const text = this.decoders[kind].decode(Uint8Array.from(bytes), { stream: partial });
    if (text) {
      this.emit(kind, text, partial);
    }
  }


  /** 写入虚拟 FS（目录按路径创建）。工作区根映射到 Pyodide 的 cwd，
   *  这样 `import utils` 和 `open('data.txt')` 都按工作区相对路径工作。 */
  syncFiles(files: WorkspaceFile[]) {
    if (!this.pyodide) return;
    const fs = this.pyodide.FS;
    const root = '/home/pyodide';
    for (const file of files) {
      const relative = file.path.startsWith('/') ? file.path : '/' + file.path;
      const fullPath = root + relative;
      const parts = fullPath.split('/').filter(Boolean);
      let dir = '';
      for (let i = 0; i < parts.length - 1; i++) {
        dir += '/' + parts[i];
        try { fs.mkdir(dir); } catch { /* 已存在 */ }
      }
      try { fs.writeFile(fullPath, file.content); } catch { /* 忽略 */ }
    }
  }

  /** 执行脚本；input() 触发中断后重放，直到完成或用户取消 */
  async run(code: string, files: WorkspaceFile[]): Promise<boolean> {
    if (!this.pyodide) throw new Error(t('pyodideNotInitialized'));
    this.syncFiles(files);
    this.prepareMatplotlib();
    await this.prepareHttpSupport();
    this.capturedInputs = [];
    this.streamedChunks = 0;

    for (let attempt = 1; attempt <= MAX_INPUT_ATTEMPTS; attempt++) {
      // 每次尝试前重置：重建待消费输入队列，并丢弃「前几次尝试已显示过」的输出前缀
      this.pendingInputs = [...this.capturedInputs];
      this.suppressRemaining = this.streamedChunks;
      try {
        await this.pyodide.runPythonAsync(code);
        await this.captureFigures();
        return true;
      } catch (err: any) {
        const message = String(err?.message || err);
        if (!message.includes(INPUT_MARKER)) {
          // 抛错也要把已经画好的图发出去：本机引擎那边靠 atexit 兜底，这里对齐
          await this.captureFigures();
          throw err;
        }
        // 请求输入的同时把提示串按「未结束的行」发出去：真实终端里程序打印提示后
        // 光标就停在同一行等输入，这里输入行会接在这段文本后面（不重复，重放时 _py_input 不再打印）
        if (this.pendingPrompt) {
          this.host.onOutput('stdout', this.pendingPrompt, true);
        }
        const value = await this.host.requestInput(this.pendingPrompt);
        if (value === null) {
          await this.captureFigures();
          this.host.onOutput('system', t('pyodideInputCanceled'));
          return false;
        }
        this.capturedInputs.push(value);
        // 伪 tty 回显：用户输入接在提示串后面并结束该行（真实终端由 tty 完成）
        this.host.onOutput('stdout', value + '\n');
      }
    }
    throw new Error(t('pyodideInputTooMany'));
  }

  /** 用户代码执行前：把 matplotlib 定成 Agg 后端（否则网页端 plt.show() 直接抛错，见 __py_prepare_matplotlib） */
  private prepareMatplotlib() {
    if (!this.pyodide) return;
    try {
      this.pyodide.runPython('__py_prepare_matplotlib()');
    } catch (err) {
      // 这里失败不吞：后端没切过去的话用户代码的 plt.show() 会接着报错，先给出原因
      this.host.onOutput('system', t('pyodideBackendPrepareFailed') + errorTail(err));
    }
  }

  /** 跑完后把所有未关闭的 matplotlib figure 存成 PNG data URL 推给宿主终端 */
  private async captureFigures(): Promise<void> {
    if (!this.pyodide) return;
    let payload: { images?: string[]; errors?: string[] };
    try {
      // 采集在 Python 侧完成（BytesIO / savefig 都走 Python 调用），只把结果带回来
      payload = JSON.parse(String(this.pyodide.runPython('__py_capture_figures()')));
    } catch (err) {
      this.host.onOutput('system', t('pyodideImageCaptureFailed') + errorTail(err));
      return;
    }
    for (const image of payload.images || []) {
      this.host.onImage?.('data:image/png;base64,' + image);
    }
    for (const reason of payload.errors || []) {
      this.host.onOutput('system', t('pyodideImageCaptureFailed') + reason);
    }
  }

  /** 执行 REPL 单条语句；不支持 input()（重放会重复执行已产生的副作用） */
  async repl(statement: string): Promise<string | null> {
    if (!this.pyodide) throw new Error(t('pyodideNotInitialized'));
    this.prepareMatplotlib();
    await this.prepareHttpSupport();
    this.pendingInputs = [];
    this.streamedChunks = 0;
    this.suppressRemaining = 0;
    try {
      const result = await this.pyodide.runPythonAsync(statement);
      // REPL 里画完图当场出图：run() 只在整段脚本结束后收集，交互式一条条来的时候等不到
      await this.captureFigures();
      return result === undefined ? null : String(result);
    } catch (err: any) {
      const message = String(err?.message || err);
      if (message.includes(INPUT_MARKER)) {
        this.host.onOutput('system', t('pyodideReplInputUnsupported'));
        return null;
      }
      await this.captureFigures();
      throw err;
    }
  }

  /** 包名归一化：PEP 503（大小写、下划线/点都视为连字符） */
  private static normalizeName(name: string): string {
    return name.trim().toLowerCase().replace(/[_\s.]+/g, '-');
  }

  /** 从 `pandas>=2` / `scikit-learn[alldeps]` / `foo.whl` 里取出发行版名与固定版本 */
  private static parseRequirement(spec: string): { name: string; pinned: string } {
    const plain = spec.split(';')[0].trim();
    const nameMatch = plain.match(/^([A-Za-z0-9_.-]+)/);
    const pinMatch = plain.match(/==\s*([^\s,]+)/);
    return { name: nameMatch ? nameMatch[1] : '', pinned: pinMatch ? pinMatch[1] : '' };
  }

  private static looksLikeUrl(spec: string): boolean {
    return /^(https?:|emfs:)/i.test(spec) || /\.whl(\?|$)/i.test(spec);
  }

  /** 当前运行时锁定的内置包表（name → 版本），用于区分「官方 wheel」与「PyPI 纯 Python 包」 */
  private lockPackages(): Record<string, { version?: string; file_name?: string; imports?: string[] }> {
    const packages = this.pyodide?.lockfile?.packages;
    return packages && typeof packages === 'object' ? packages : {};
  }

  private findLockPackage(name: string): { key: string; version?: string; imports: string[] } | null {
    const normalized = PyodideEngine.normalizeName(name);
    const packages = this.lockPackages();
    for (const key of Object.keys(packages)) {
      if (PyodideEngine.normalizeName(key) === normalized) {
        return { key, version: packages[key]?.version, imports: packages[key]?.imports || [] };
      }
    }
    return null;
  }

  private emitPackageMessage(text: string) {
    const line = String(text || '').trim();
    if (line) this.host.onOutput('system', `[Pyodide] ${line}`);
  }

  /** 安装：先在运行时内置包里查（版本锁定、可离线），找不到再走 micropip 从 PyPI 装纯 Python 包 */
  async install(pkg: string): Promise<boolean> {
    if (!this.pyodide) throw new Error(t('pyodideNotInitialized'));
    const spec = pkg.trim();
    if (!spec) return true;
    this.host.onOutput('system', tf('pyodideInstallingPkg', { name: spec }));

    const requirement = PyodideEngine.parseRequirement(spec);
    const lockEntry = requirement.name ? this.findLockPackage(requirement.name) : null;

    try {
      if (lockEntry) {
        if (requirement.pinned && lockEntry.version && requirement.pinned !== lockEntry.version) {
          this.host.onOutput(
            'system',
            tf('pyodideVersionPinned', { name: requirement.name, version: lockEntry.version })
          );
        }
        await this.loadLockedPackage(lockEntry.key);
        if (!(await this.verifyInstalled(lockEntry.imports, requirement.name))) {
          const detail = this.lastPackageError ? ` ${this.lastPackageError}` : '';
          throw new Error(t('pyodideInstallVerifyFail') + detail);
        }
      } else if (PyodideEngine.looksLikeUrl(spec)) {
        await this.installFromMicropip(spec);
      } else if (requirement.name) {
        await this.installFromMicropip(spec);
        if (!(await this.verifyInstalled(undefined, requirement.name))) {
          throw new Error(t('pyodideInstallVerifyFail'));
        }
      } else {
        throw new Error(t('pyodideInvalidPackage'));
      }

      const installedVersion = await this.readInstalledVersion(requirement.name);
      this.host.onOutput('system', tf('pyodideInstalledPkg', { name: spec }));
      if (installedVersion) {
        this.host.onOutput('system', tf('pyodideInstalledVersion', { name: spec, version: installedVersion }));
      }

      if (lockEntry && this.isNetworkPackage(requirement.name)) {
        await this.patchHttpSupport();
      }
      return true;
    } catch (err: any) {
      this.host.onOutput('system', tf('pyodideInstallFail', { name: spec, err: this.describeInstallError(err) }));
      return false;
    }
  }

  private async loadLockedPackage(name: string): Promise<void> {
    this.lastPackageError = '';
    await this.pyodide.loadPackage(name, {
      messageCallback: (message: string) => this.emitPackageMessage(message),
      errorCallback: (message: string) => {
        this.lastPackageError = String(message);
        this.emitPackageMessage(message);
      },
    });
  }

  private async installFromMicropip(spec: string): Promise<void> {
    await this.loadLockedPackage('micropip');
    this.pyodide.globals.set('__py_install_spec', spec);
    try {
      await this.pyodide.runPythonAsync('await __py_micropip_install(__py_install_spec)');
    } finally {
      try {
        this.pyodide.globals.delete('__py_install_spec');
      } catch {
        /* noop */
      }
    }
  }

  /** 安装自检：优先按 lock 的 imports 判断模块可导入，其次查发行版元数据 */
  private async verifyInstalled(imports: string[] | undefined, distName: string): Promise<boolean> {
    if (imports && imports.length > 0) {
      try {
        this.pyodide.globals.set('__py_check_imports', this.pyodide.toPy(imports));
        try {
          return !!this.pyodide.runPython('__py_check_any_import(__py_check_imports)');
        } finally {
          try {
            this.pyodide.globals.delete('__py_check_imports');
          } catch {
            /* noop */
          }
        }
      } catch {
        /* 退回到元数据检查 */
      }
    }
    if (!distName) return true;
    return !!(await this.readInstalledVersion(distName));
  }

  private async readInstalledVersion(name: string): Promise<string> {
    if (!name) return '';
    try {
      this.pyodide.globals.set('__py_check_dist', name);
      const version = this.pyodide.runPython('__py_dist_version(__py_check_dist)');
      return typeof version === 'string' ? version : '';
    } catch {
      return '';
    } finally {
      try {
        this.pyodide.globals.delete('__py_check_dist');
      } catch {
        /* noop */
      }
    }
  }

  private isNetworkPackage(name: string): boolean {
    const normalized = PyodideEngine.normalizeName(name);
    return ['requests', 'urllib3', 'requests-mock'].includes(normalized);
  }

  /** requests/httpx/aiohttp 在 WASM 里必须由 pyodide-http 接管 socket；失败不阻断安装结果 */
  private async patchHttpSupport(): Promise<void> {
    if (this.httpPatched) return;
    try {
      await this.loadLockedPackage('pyodide-http');
      this.pyodide.runPython('__py_patch_http()');
      this.httpPatched = true;
      this.host.onOutput('system', t('pyodideHttpPatched'));
    } catch {
      /* 没有 pyodide-http 只是联网库用不了，安装本身已经成功 */
    }
  }

  /** 用户代码里已经 import 过联网库时，补一次 patch（覆盖「先 import、后装包」之外的路径） */
  private async prepareHttpSupport(): Promise<void> {
    if (this.httpPatched) return;
    try {
      if (!this.pyodide.runPython('__py_has_network_modules()')) return;
    } catch {
      return;
    }
    await this.patchHttpSupport();
  }

  private isNetworkError(err: unknown): boolean {
    return /Failed to fetch|NetworkError|fetch failed|Load failed|NetworkError when attempting|ERR_HTTP2|404|sha256|integrity/i.test(
      String((err as any)?.message || err)
    );
  }

  private describeInstallError(err: unknown): string {
    const text = String((err as any)?.message || err);
    if (/No matching distribution|Couldn't find a version|not be resolved|No solution found/i.test(text)) {
      return `${t('pyodideInstallNoWheel')} ${errorTail(err)}`;
    }
    if (this.isNetworkError(err)) {
      return `${t('pyodideInstallNetwork')} ${errorTail(err)}`;
    }
    return errorTail(err);
  }
}

/** 工作区树 → 待写入文件列表 */
export function flattenWorkspace(items: FSItem[]): WorkspaceFile[] {
  const files: WorkspaceFile[] = [];
  const walk = (list: FSItem[]) => {
    for (const item of list) {
      if (item.isFolder) {
        if (item.children) walk(item.children);
      } else {
        files.push({ path: item.path, content: item.content || '' });
      }
    }
  };
  walk(items);
  return files;
}
