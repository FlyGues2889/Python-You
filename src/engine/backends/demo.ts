// src/engine/backends/demo.ts —— 演示后端：只在用户于设置中显式开启「演示模式」时使用，
// 不会作为引擎不可用时的自动回退。求值不依赖 eval / new Function（生产 CSP 禁止），
// 只执行明确支持的表达式子集；不支持或出错都如实报告，不伪造成功（FR-4.6）。
import type { ConsoleOutput, FSItem, RunResult } from '../../types';
import type { BackendCapabilities, ExecutionBackend } from '../types';
import { t, tf } from '../../utils/i18n';
import { uid } from '../../utils/id';
import { getStoredInstalledPackages } from '../../utils/packageUtils';
import {
  DemoEvaluator,
  DemoRuntimeError,
  DemoUnsupportedError,
  createDemoBuiltins,
  pyStr,
  pyToNative,
  type DemoScope
} from './demoExpr';

const now = () => new Date().toLocaleTimeString();

const DEMO_CAPABILITIES: BackendCapabilities = {
  streaming: false,
  images: false,
  stdin: false,
  replStdin: false,
  interrupt: 'none',
  valueEcho: 'string',
};

// 块语句/导入等结构性语句：演示引擎不执行，按行如实标记
const BLOCK_STATEMENT =
  /^(?:import|from|def|class|for|while|if|elif|else|try|except|finally|with|return|yield|break|continue|pass|del|global|nonlocal|assert|lambda|raise|async|await)\b/;
const ASSIGNMENT = /^([\p{L}_][\p{L}\p{N}_]*)\s*=(?!=)(.*)$/u;
const UNSUPPORTED_DETAIL_LIMIT = 3;

interface UnsupportedLine {
  line: number;
  reason: string;
}

const seedScope = (): DemoScope => ({
  math: {
    pi: Math.PI,
    e: Math.E,
    sqrt: Math.sqrt,
    sin: Math.sin,
    cos: Math.cos,
    floor: Math.floor,
    ceil: Math.ceil,
    pow: Math.pow,
    factorial: (n: unknown) => {
      const value = Number(n);
      let result = 1;
      for (let i = 2; i <= value; i++) result *= i;
      return result;
    },
    gcd: (a: unknown, b: unknown): number => {
      let left = Math.abs(Number(a));
      let right = Math.abs(Number(b));
      while (right !== 0) [left, right] = [right, left % right];
      return left;
    }
  },
  sys: { version: '3.11.0 (Demo Mode)', platform: 'browser' },
  json: {
    dumps: (value: unknown, ..._args: unknown[]) => JSON.stringify(pyToNative(value), null, 2),
    loads: (text: unknown) => JSON.parse(String(text))
  },
  random: {
    randint: (low: unknown, high: unknown) => {
      const min = Math.ceil(Number(low));
      const max = Math.floor(Number(high));
      return Math.floor(Math.random() * (max - min + 1)) + min;
    }
  }
});

const emitStdout = (onOutput: (out: ConsoleOutput) => void, text: string) => {
  onOutput({ id: uid(), type: 'stdout', text, timestamp: now() });
};

export class DemoBackend implements ExecutionBackend {
  readonly id = 'demo' as const;
  readonly capabilities: BackendCapabilities = DEMO_CAPABILITIES;

  // 交互终端跨语句保留变量；脚本运行每次使用全新的作用域（与本机 / Pyodide 一致）
  private demoScope: DemoScope = seedScope();

  available(): Promise<boolean> {
    return Promise.resolve(true);
  }

  async runScript(code: string, _workspaceFiles: FSItem[], onOutput: (out: ConsoleOutput) => void): Promise<RunResult> {
    const startTime = performance.now();
    onOutput({ id: uid(), type: 'info', text: t('demoModeRunning'), timestamp: now() });

    const scope = seedScope();
    const evaluator = new DemoEvaluator(
      scope,
      createDemoBuiltins({ write: (text) => emitStdout(onOutput, text) })
    );
    const unsupported: UnsupportedLine[] = [];

    for (const [index, raw] of code.split('\n').entries()) {
      const statement = raw.trim();
      if (!statement || statement.startsWith('#')) continue;
      try {
        const keyword = BLOCK_STATEMENT.exec(statement);
        if (keyword) throw new DemoUnsupportedError(`暂不支持 ${keyword[0]} 语句`);
        if (statement.endsWith(':')) throw new DemoUnsupportedError('暂不支持代码块');

        const assignment = ASSIGNMENT.exec(statement);
        if (assignment) {
          scope[assignment[1]] = evaluator.evaluate(assignment[2]);
          continue;
        }
        evaluator.evaluate(statement);
      } catch (error) {
        if (error instanceof DemoUnsupportedError) {
          unsupported.push({ line: index + 1, reason: error.message });
          continue;
        }
        if (error instanceof DemoRuntimeError) {
          const durationMs = Math.round(performance.now() - startTime);
          onOutput({
            id: uid(),
            type: 'error',
            text: tf('demoRuntimeError', { line: index + 1, err: error.message }),
            timestamp: now()
          });
          return { success: false, durationMs, failureKind: 'exception' };
        }
        // 宿主 JS 自身抛出的错误（如字符串重复过长）同样按执行错误报告，不中断调用方
        if (error instanceof Error) {
          const durationMs = Math.round(performance.now() - startTime);
          onOutput({
            id: uid(),
            type: 'error',
            text: tf('demoRuntimeError', { line: index + 1, err: error.message }),
            timestamp: now()
          });
          return { success: false, durationMs, failureKind: 'exception' };
        }
        throw error;
      }
    }

    const durationMs = Math.round(performance.now() - startTime);
    if (unsupported.length > 0) {
      onOutput({
        id: uid(),
        type: 'warning',
        text: tf('demoUnsupportedWarning', {
          count: unsupported.length,
          lines: unsupported.map((item) => item.line).join(', ')
        }),
        timestamp: now()
      });
      const details = unsupported
        .slice(0, UNSUPPORTED_DETAIL_LIMIT)
        .map((item) => tf('demoLineReason', { line: item.line, reason: item.reason }))
        .join('；');
      onOutput({
        id: uid(),
        type: 'warning',
        text: tf('demoUnsupportedDetail', { details }),
        timestamp: now()
      });
      return { success: false, durationMs, failureKind: 'unsupportedSyntax' };
    }

    onOutput({ id: uid(), type: 'system', text: t('demoExecuted'), timestamp: now() });
    return { success: true, durationMs };
  }

  async runStatement(statement: string, onOutput: (out: ConsoleOutput) => void): Promise<unknown> {
    const text = statement.trim();
    if (!text) return undefined;

    const evaluator = new DemoEvaluator(
      this.demoScope,
      createDemoBuiltins({ write: (line) => emitStdout(onOutput, line) })
    );
    try {
      const keyword = BLOCK_STATEMENT.exec(text);
      if (keyword) throw new DemoUnsupportedError(`暂不支持 ${keyword[0]} 语句`);
      if (text.endsWith(':')) throw new DemoUnsupportedError('交互终端不支持代码块');

      const assignment = ASSIGNMENT.exec(text);
      if (assignment) {
        const value = evaluator.evaluate(assignment[2]);
        this.demoScope[assignment[1]] = value;
        return value;
      }

      const value = evaluator.evaluate(text);
      // Python 的交互终端不显示 None；其余值以 str() 形式回显（能力声明 valueEcho: 'string'）
      if (value !== null && value !== undefined) emitStdout(onOutput, pyStr(value));
      return value;
    } catch (error) {
      if (error instanceof DemoUnsupportedError) {
        onOutput({
          id: uid(),
          type: 'error',
          text: tf('demoReplUnsupported', { reason: error.message }),
          timestamp: now()
        });
        return undefined;
      }
      if (error instanceof DemoRuntimeError) {
        onOutput({
          id: uid(),
          type: 'error',
          text: tf('replErrorMsg', { err: error.message }),
          timestamp: now()
        });
        return undefined;
      }
      if (error instanceof Error) {
        onOutput({
          id: uid(),
          type: 'error',
          text: tf('replErrorMsg', { err: error.message }),
          timestamp: now()
        });
        return undefined;
      }
      throw error;
    }
  }

  loadPackage(pkgName: string, onOutput?: (out: ConsoleOutput) => void): Promise<boolean> {
    onOutput?.({
      id: uid(),
      type: 'system',
      text: tf('demoPkgRegistered', { name: pkgName }),
      timestamp: now()
    });
    return Promise.resolve(true);
  }

  uninstall(pkgName: string, onOutput?: (out: ConsoleOutput) => void): Promise<'done' | 'list-only' | 'failed'> {
    onOutput?.({
      id: uid(),
      type: 'system',
      text: tf('pkgUninstalledListOnly', { name: pkgName }),
      timestamp: now()
    });
    return Promise.resolve('list-only');
  }

  listInstalled(): Promise<Set<string> | null> {
    return Promise.resolve(new Set(getStoredInstalledPackages('demo').map((name) => name.toLowerCase())));
  }

  stop(): Promise<void> {
    return Promise.resolve();
  }
}
