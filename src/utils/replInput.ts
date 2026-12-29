// 交互终端与输出终端共用的输入模型：命令历史、多行续行（FR-4.4）、粘贴多行、回车执行。
// 两者只有「提交后去哪」不同——交互终端总是当语句执行；输出终端在程序运行中把行喂给 stdin。
//
// 续行按真实 Python REPL 的语义：括号/三引号/反斜杠未闭合时继续，
// 行尾冒号开启的语块要等一个空行才执行（否则教学里的 if/for/def 写不完）。
import { computed, ref, type Ref } from 'vue';
import type { ConsoleOutput } from '../types';
import type { BackendCapabilities } from '../engine/types';
import { pythonRunner } from './pythonRunner';

/** 输入模型只需要执行通道的这几个能力；工作区终端传 pythonRunner，REPL 传 replRunner */
export interface ReplInputRunner {
  isRunning: Ref<boolean>;
  awaitingInput: Ref<boolean>;
  capabilities: Ref<BackendCapabilities>;
  runREPL: (
    statement: string,
    onOutput: (out: ConsoleOutput) => void,
    forceDemoMode?: boolean,
    options?: { echo?: boolean }
  ) => Promise<unknown>;
  interrupt: () => Promise<void>;
}

export interface ReplInputOptions {
  /** 回显与续行提示写进各自的日志 */
  onLog: (type: ConsoleOutput['type'], text: string) => void;
  /** 语句执行产生的输出 */
  onOutput: (out: ConsoleOutput) => void;
  /** 提交前拦截：返回 true 表示这一行已被接管（如喂给正在运行的程序），不再当语句执行 */
  onIntercept?: (line: string) => boolean;
  /** Ctrl+L 清屏 */
  onClear?: () => void;
  /** 演示模式（设置项），透传给执行引擎 */
  demoMode?: () => boolean | undefined;
  /** 同一 key 的草稿、历史与续行缓冲在组件卸载后保留（切页回来不丢） */
  stateKey?: string;
  /** 所属执行通道；缺省为工作区通道（输出终端） */
  runner?: ReplInputRunner;
}

interface ReplInputState {
  input: Ref<string>;
  history: Ref<string[]>;
  historyIndex: Ref<number>;
  pendingLines: Ref<string[]>;
  suiteOpen: Ref<boolean>;
}

const sharedStates = new Map<string, ReplInputState>();

const createState = (): ReplInputState => ({
  input: ref(''),
  history: ref<string[]>([]),
  historyIndex: ref(-1),
  pendingLines: ref<string[]>([]),
  suiteOpen: ref(false)
});

const stateFor = (key?: string): ReplInputState => {
  if (!key) return createState();
  const existing = sharedStates.get(key);
  if (existing) return existing;
  const created = createState();
  sharedStates.set(key, created);
  return created;
};

// 结论文本里未闭合的括号与三引号（跳过注释与普通字符串）
const scanStructure = (text: string): { depth: number; tripleQuote: string | null } => {
  let depth = 0;
  let tripleQuote: string | null = null;
  let quote: string | null = null;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (tripleQuote) {
      if (text.startsWith(tripleQuote, i)) {
        i += tripleQuote.length - 1;
        tripleQuote = null;
      }
      continue;
    }
    if (quote) {
      if (ch === '\\') i++;
      else if (ch === quote) quote = null;
      continue;
    }
    if (ch === '#') {
      const newline = text.indexOf('\n', i);
      if (newline === -1) break;
      i = newline;
      continue;
    }
    if (ch === '"' || ch === "'") {
      const triple = ch.repeat(3);
      if (text.startsWith(triple, i)) {
        tripleQuote = triple;
        i += 2;
        continue;
      }
      quote = ch;
      continue;
    }
    if (ch === '(' || ch === '[' || ch === '{') depth++;
    else if (ch === ')' || ch === ']' || ch === '}') depth = Math.max(0, depth - 1);
  }
  return { depth, tripleQuote };
};

const endsWithBackslash = (text: string) => /\\\s*$/.test(text);

// 行尾冒号开启语块（忽略行内注释；注释符在字符串里不算）
export const opensSuite = (line: string) => {
  let quote: string | null = null;
  let code = line;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (quote) {
      if (ch === '\\') i++;
      else if (ch === quote) quote = null;
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      continue;
    }
    if (ch === '#') {
      code = line.slice(0, i);
      break;
    }
  }
  return code.trim().endsWith(':');
};

export const needsMoreInput = (text: string, suiteOpen: boolean) => {
  const { depth, tripleQuote } = scanStructure(text);
  return depth > 0 || !!tripleQuote || endsWithBackslash(text) || suiteOpen;
};

const hasTextSelection = (): boolean => {
  const el = document.activeElement;
  if (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement) {
    if ((el.selectionStart ?? 0) !== (el.selectionEnd ?? 0)) return true;
  }
  const sel = window.getSelection();
  return !!sel && sel.rangeCount > 0 && !sel.isCollapsed;
};

export const useReplInput = (opts: ReplInputOptions) => {
  const runner = opts.runner ?? pythonRunner;
  const { input, history, historyIndex, pendingLines, suiteOpen } = stateFor(opts.stateKey);
  const isContinuation = computed(() => pendingLines.value.length > 0);
  const prompt = computed(() => (isContinuation.value ? '...' : '>>>'));
  const running = computed(() => runner.isRunning.value);

  const remember = (line: string) => {
    history.value.push(line);
    historyIndex.value = history.value.length;
  };

  const resetPending = () => {
    pendingLines.value = [];
    suiteOpen.value = false;
  };

  const runStatement = async (statement: string, echo = true) => {
    await runner.runREPL(statement, opts.onOutput, opts.demoMode?.(), { echo });
  };

  const executePending = async () => {
    const full = pendingLines.value.join('\n');
    resetPending();
    input.value = '';
    remember(full);
    // 逐行输入时每行已经按 >>>/... 回显过，整段再回显一次会重复
    await runStatement(full, false);
  };

  const submit = async () => {
    const cmd = input.value;

    // 程序在等 stdin（或其它接管方）：空行也要原样送进去，input() 允许空输入
    if (opts.onIntercept?.(cmd)) {
      input.value = '';
      if (cmd) remember(cmd);
      return;
    }

    if (pendingLines.value.length === 0 && !cmd.trim()) {
      input.value = '';
      return;
    }

    // 并发闸门：程序在算的时候，键入照常回显、回车静默（不清空、不写日志、不报错），
    // 输入留在框里；等程序转到等待输入（如 input()）时再回车即可送入
    if (runner.isRunning.value) {
      return;
    }

    if (pendingLines.value.length > 0) {
      // 空行结束语块：与真实 REPL 一致
      if (!cmd.trim()) {
        await executePending();
        return;
      }
      pendingLines.value.push(cmd);
      input.value = '';
      const full = pendingLines.value.join('\n');
      opts.onLog('input', `... ${cmd}`);
      if (needsMoreInput(full, suiteOpen.value)) return;
      resetPending();
      remember(full);
      await runStatement(full, false);
      return;
    }

    input.value = '';
    // 粘贴的多行代码：整体执行（不进入逐行续行状态；回显由 runREPL 统一处理）
    if (cmd.includes('\n')) {
      remember(cmd);
      await runStatement(cmd);
      return;
    }

    suiteOpen.value = opensSuite(cmd);
    if (suiteOpen.value || needsMoreInput(cmd, false)) {
      pendingLines.value = [cmd];
      opts.onLog('input', `>>> ${cmd}`);
      return;
    }
    remember(cmd);
    await runStatement(cmd);
  };

  // 回车执行（输入法组合期间的回车用于选词，不执行）
  const handleEnter = (e: KeyboardEvent) => {
    if (e.isComposing) return;
    void submit();
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.isComposing) return;
    const mod = e.ctrlKey && !e.altKey && !e.metaKey;

    // Ctrl+C：有选区时让浏览器复制；否则像真实终端一样在光标处回显 ^C 并换行。
    // 程序在跑 → 投递中断（KeyboardInterrupt）；空闲 → 只清掉当前输入 / 取消续行
    if (mod && (e.key === 'c' || e.key === 'C')) {
      if (hasTextSelection()) return;
      e.preventDefault();
      const typed = input.value;
      const hadPending = pendingLines.value.length > 0;
      input.value = '';
      resetPending();
      if (runner.isRunning.value) {
        // 先请求中断：引擎会同步闭合被取消的提示行（如 input() 的提示串），再补 ^C 回显，
        // 这样回显落在提示行之后而不是夹在未闭合行前面
        if (runner.capabilities.value.interrupt !== 'none') void runner.interrupt();
        opts.onLog('input', `${typed}^C`);
      } else {
        opts.onLog('input', `${hadPending ? '...' : '>>>'} ${typed}^C`);
      }
      return;
    }

    if (mod && (e.key === 'l' || e.key === 'L')) {
      e.preventDefault();
      opts.onClear?.();
      return;
    }

    if (e.key === 'Escape') {
      if (pendingLines.value.length > 0) resetPending();
      else if (input.value) input.value = '';
      else return;
      e.preventDefault();
      return;
    }

    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (historyIndex.value > 0) {
        historyIndex.value--;
        input.value = history.value[historyIndex.value] || '';
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex.value < history.value.length - 1) {
        historyIndex.value++;
        input.value = history.value[historyIndex.value] || '';
      } else {
        historyIndex.value = history.value.length;
        input.value = '';
      }
    }
  };

  // 用户手输/编辑时退出历史浏览位置，避免下一次 ↑ 从旧位置继续
  const handleInput = () => {
    historyIndex.value = history.value.length;
  };

  // 粘贴多行代码：input 元素会丢弃换行符，须拦截并手动置入（整体执行走 submit 的多行分支）
  const handlePaste = (e: ClipboardEvent) => {
    const pasted = e.clipboardData?.getData('text');
    if (pasted && pasted.includes('\n')) {
      e.preventDefault();
      input.value = pasted.replace(/\r\n/g, '\n');
      void submit();
    }
  };

  return {
    input,
    prompt,
    isContinuation,
    running,
    submit,
    handleEnter,
    handleKeyDown,
    handleInput,
    handlePaste
  };
};
