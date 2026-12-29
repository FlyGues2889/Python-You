// src/engine/backends/native.ts —— 本机后端：适配现有 nativePython 适配器（L1 侧的桥之后仍归它）。
// 不自行拼帧；帧与闸门由编排层负责。pip 类操作直接透传 nativePython。
import type { ConsoleOutput, FSItem, RunResult } from '../../types';
import type { BackendCapabilities, ExecutionBackend } from '../types';
import { nativePython } from '../../utils/nativePython';
import type { CodeDiagnostic, LintResult } from '../../utils/diagnostics';

const NATIVE_CAPABILITIES: BackendCapabilities = {
  streaming: true,
  images: true,
  stdin: true,
  replStdin: true,
  interrupt: 'process',
  valueEcho: 'repr',
};

export class NativeBackend implements ExecutionBackend {
  readonly id = 'native' as const;
  readonly capabilities: BackendCapabilities = NATIVE_CAPABILITIES;

  // 'run'：工作区脚本会话；'repl'：交互终端会话。两个实例共享 nativePython 适配器，
  // 但停止 / 中断 / stdin 都按会话隔离，进程槽也分开，因此可同时运行。
  constructor(private readonly session: 'run' | 'repl' = 'run') {}

  // 本机 run 会话是否在飞（编排层 deriving awaitingInput 用；stdinWaiting ∨ runActive）
  get runActive(): boolean {
    return nativePython.runActive.value;
  }

  // 本机 REPL 正在等待用户代码的 input()
  get replAwaitingInput(): boolean {
    return nativePython.replAwaitingInput.value;
  }

  // 输出终端的第二 REPL（term 会话）正在等待 input()
  get termAwaitingInput(): boolean {
    return nativePython.termAwaitingInput.value;
  }

  // 本机脚本停在未结束的行上（input() 的提示串），此时中断需要补一个换行唤醒阻塞读
  get runPromptAwaiting(): boolean {
    return nativePython.runPromptAwaiting;
  }

  /** 运行在桌面端（有 Rust 后端）：与「检测到解释器」无关，ruff 可能是独立安装的可执行文件 */
  get supported(): boolean {
    return nativePython.supported;
  }

  // 工作区根目录由编排层（App 打开本地文件夹时设置）注入；构造时未就绪则取 null
  workspaceRootProvider: () => string | null = () => null;

  async available(): Promise<boolean> {
    if (!nativePython.supported || !nativePython.enabled) return false;
    const det = await nativePython.detect();
    return det.available;
  }

  runScript(code: string, workspaceFiles: FSItem[], onOutput: (out: ConsoleOutput) => void): Promise<RunResult> {
    return nativePython.runCode(code, workspaceFiles, onOutput, this.workspaceRootProvider());
  }

  check(code: string): Promise<CodeDiagnostic[]> {
    return nativePython.check(code);
  }

  lint(code: string): Promise<LintResult> {
    return nativePython.lint(code);
  }

  runStatement(statement: string, onOutput: (out: ConsoleOutput) => void): Promise<unknown> {
    // 工作区通道用独立的 term 会话（输出终端的第二 REPL），与交互页面（repl）互不共享变量与进程
    return nativePython.runREPL(statement, onOutput, this.workspaceRootProvider(), this.session === 'repl' ? 'repl' : 'term');
  }

  requestInput(line: string | null): void {
    if (line === null) return;
    let write: Promise<void>;
    if (this.session === 'repl') write = nativePython.writeReplInput(line, 'repl');
    else if (nativePython.runActive.value) write = nativePython.writeRunInput(line);
    else write = nativePython.writeReplInput(line, 'term');
    write.catch(() => { /* 程序已退出 */ });
  }

  // 请求 KeyboardInterrupt；返回 false 表示中断通道不可用，调用方回退为硬停止
  interrupt(nudge: boolean): Promise<boolean> {
    if (this.session === 'repl') return nativePython.interrupt('repl', nudge);
    return nativePython.interrupt(nativePython.runActive.value ? 'run' : 'term', nudge);
  }

  loadPackage(
    pkgName: string,
    onOutput?: (out: ConsoleOutput) => void,
    onProgress?: (progress: number | null) => void
  ): Promise<boolean> {
    if (!onOutput) return Promise.resolve(false);
    return nativePython.loadPackage(pkgName, onOutput, onProgress);
  }

  uninstall(
    pkgName: string,
    onOutput?: (out: ConsoleOutput) => void,
    onProgress?: (progress: number | null) => void
  ): Promise<'done' | 'list-only' | 'failed'> {
    if (!onOutput) return Promise.resolve('failed');
    return nativePython.uninstallPackage(pkgName, onOutput, onProgress).then((ok) => (ok ? 'done' : 'failed'));
  }

  listInstalled(force = false): Promise<Set<string> | null> {
    return nativePython.installedPackages(force);
  }

  // 从本地文件安装（wheel / sdist），只本机支持
  installFromFile(
    filePath: string,
    fileName: string,
    onOutput: (out: ConsoleOutput) => void,
    onProgress?: (progress: number | null) => void
  ): Promise<boolean> {
    return nativePython.installFromFile(filePath, fileName, onOutput, onProgress);
  }

  stop(): Promise<void> {
    if (!nativePython.supported) return Promise.resolve();
    if (this.session === 'repl') return nativePython.stop('repl');
    // 工作区通道：脚本与输出终端的第二 REPL 一并停止
    return nativePython.stop('run').then(() => nativePython.stop('term'));
  }
}
