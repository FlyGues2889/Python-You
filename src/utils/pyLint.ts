// B-22：不依赖引擎的「内置词法规则子集」。
//
// 定位：没有本机 ruff、也没有 Pyodide 可用时，编辑器仍然能给出确定性的提示。只做词法层
// 无歧义判定的检查——字符串/注释外的中文标点、括号配平、缩进混用、未用导入；语法错、
// 未定义名、作用域相关的结论必须由解释器或静态分析器给出，这里不猜。
//
// 纯函数、零运行时依赖（只读 i18n 文案），主线程与 Pyodide Worker 共用同一份实现：
// Pyodide 路径下它在 Worker 里跑，不占主线程。
import type { CodeDiagnostic } from './diagnostics';
import { t, tf } from './i18n';

/** 全角标点 → 对应的半角写法；表里没有的半角等价物按句面提示，不做替换建议 */
const FULLWIDTH_PUNCT: Record<string, string> = {
  '，': ',',
  '。': '.',
  '；': ';',
  '：': ':',
  '！': '!',
  '？': '?',
  '（': '(',
  '）': ')',
  '【': '[',
  '】': ']',
  '《': '<',
  '》': '>',
  '〈': '<',
  '〉': '>',
  '“': '"',
  '”': '"',
  '‘': "'",
  '’': "'",
  '、': ',',
  '…': '...',
  '·': '',
};

const CLOSER_TO_OPENER: Record<string, string> = { ')': '(', ']': '[', '}': '{' };
const MAX_ITEMS = 200;

export interface LexicalOptions {
  /** 是否附带「未用导入」这类需要跨行统计的规则（严格度 = 完整时开启） */
  unusedImports?: boolean;
}

interface Segment {
  from: number;
  to: number;
}

/** Python 词法层的字符串 / 注释区段。未闭合的三引号按「到文件末尾」处理，单引号遇换行即结束。 */
export function stringCommentRanges(code: string): Segment[] {
  const ranges: Segment[] = [];
  const n = code.length;
  let i = 0;
  while (i < n) {
    const ch = code[i];
    if (ch === '#') {
      const start = i;
      while (i < n && code[i] !== '\n') i += 1;
      ranges.push({ from: start, to: i });
      continue;
    }
    if (ch !== '"' && ch !== "'") {
      i += 1;
      continue;
    }
    const start = i;
    const fence = code.startsWith(ch + ch + ch, i) ? ch + ch + ch : ch;
    const triple = fence.length === 3;
    i += fence.length;
    while (i < n) {
      if (code[i] === '\\') {
        i += 2;
        continue;
      }
      if (code.startsWith(fence, i)) {
        i += fence.length;
        break;
      }
      // 单引号字符串不允许裸换行：走到这里说明写法本身有错，按字符串结束处理，
      // 不要把后面的整段代码都当成字符串吞掉（否则会漏掉真正的错误）
      if (!triple && code[i] === '\n') break;
      i += 1;
    }
    ranges.push({ from: start, to: Math.min(i, n) });
  }
  return ranges;
}

const lineStartsOf = (code: string): number[] => {
  const starts = [0];
  for (let i = 0; i < code.length; i += 1) {
    if (code[i] === '\n') starts.push(i + 1);
  }
  return starts;
};

const locate = (starts: number[], offset: number): { line: number; col: number } => {
  let lo = 0;
  let hi = starts.length - 1;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (starts[mid] <= offset) lo = mid;
    else hi = mid - 1;
  }
  return { line: lo + 1, col: offset - starts[lo] + 1 };
};

const inside = (ranges: Segment[], offset: number): boolean => {
  let lo = 0;
  let hi = ranges.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (offset < ranges[mid].from) hi = mid - 1;
    else if (offset >= ranges[mid].to) lo = mid + 1;
    else return true;
  }
  return false;
};

const makeItem = (
  starts: number[],
  offset: number,
  length: number,
  severity: CodeDiagnostic['severity'],
  code: string,
  message: string
): CodeDiagnostic => {
  const { line, col } = locate(starts, offset);
  return {
    line,
    col,
    endLine: line,
    endCol: col + Math.max(1, length),
    message,
    severity,
    source: 'lint',
    code,
  };
};

/** 导入语句里实际绑定的名字：`import a.b` → a；`import x as y` / `from m import x as y` → y */
const boundNames = (clause: string): string[] =>
  clause
    .replace(/[()]/g, '')
    .split(',')
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => {
      const alias = /\bas\s+([A-Za-z_]\w*)\s*$/.exec(part);
      return alias ? alias[1] : part;
    });

const IMPORT_LINE = /^[ \t]*(?:import[ \t]+(.+)|from[ \t]+([\w.]+)[ \t]+import[ \t]+(.+?))[ \t]*$/;

const unusedImports = (code: string, starts: number[], ranges: Segment[]): CodeDiagnostic[] => {
  const items: CodeDiagnostic[] = [];
  for (let index = 0; index < starts.length; index += 1) {
    const from = starts[index];
    const to = index + 1 < starts.length ? starts[index + 1] - 1 : code.length;
    const text = code.slice(from, to).replace(/\r$/, '');
    if (!/^\s*(import|from)\b/.test(text)) continue;
    if (/noqa/i.test(text)) continue;
    const match = IMPORT_LINE.exec(text);
    if (!match) continue; // 括号跨行写法留给 ruff（词法层拆不准续行）
    if (match[2] === '__future__') continue;
    const clause = match[1] ?? match[3] ?? '';
    if (!clause || clause.includes('*')) continue;
    for (const raw of boundNames(clause)) {
      // 普通 import 允许点号路径，取第一段才是绑定的模块名
      const name = match[1] ? raw.split('.')[0] : raw;
      if (!/^[A-Za-z_]\w*$/.test(name)) continue;
      const used = new RegExp(`\\b${name}\\b`, 'g');
      let hit: RegExpExecArray | null;
      let isUsed = false;
      while ((hit = used.exec(code)) !== null) {
        if (hit.index >= from && hit.index < to) continue;
        if (inside(ranges, hit.index)) continue;
        isUsed = true;
        break;
      }
      if (!isUsed) {
        items.push(makeItem(starts, from + text.length - text.trimStart().length, name.length, 'warning', 'unused-import', tf('lintUnusedImport', { name })));
      }
    }
  }
  return items;
};

/** 缩进同时出现 Tab 与空格：Python 自己会按 tabstop 展开，不报错但几乎都是编辑器混用造成的 */
const mixedIndent = (code: string, starts: number[], ranges: Segment[]): CodeDiagnostic[] => {
  const items: CodeDiagnostic[] = [];
  for (let index = 0; index < starts.length; index += 1) {
    const from = starts[index];
    const to = index + 1 < starts.length ? starts[index + 1] - 1 : code.length;
    const text = code.slice(from, to).replace(/\r$/, '');
    const indent = /^[ \t]+/.exec(text)?.[0];
    if (!indent || !indent.includes('\t') || !indent.includes(' ')) continue;
    if (inside(ranges, from)) continue;
    items.push(makeItem(starts, from, indent.length, 'warning', 'mixed-indent', t('lintMixedIndent')));
  }
  return items;
};

/** 词法规则子集的全部诊断；按行号排序并限量，避免一份坏文件把问题面板刷爆 */
export function lexicalDiagnostics(code: string, options: LexicalOptions = {}): CodeDiagnostic[] {
  if (!code) return [];
  const starts = lineStartsOf(code);
  const ranges = stringCommentRanges(code);
  const items: CodeDiagnostic[] = [];
  const stack: { ch: string; pos: number }[] = [];

  let skip = 0;
  for (let i = 0; i < code.length; i += 1) {
    while (skip < ranges.length && ranges[skip].to <= i) skip += 1;
    if (skip < ranges.length && ranges[skip].from <= i) {
      i = ranges[skip].to - 1;
      continue;
    }
    const ch = code[i];
    if (ch === '(' || ch === '[' || ch === '{') {
      stack.push({ ch, pos: i });
      continue;
    }
    if (ch === ')' || ch === ']' || ch === '}') {
      const top = stack.pop();
      if (!top || top.ch !== CLOSER_TO_OPENER[ch]) {
        items.push(makeItem(starts, i, 1, 'error', 'unmatched-bracket', tf('lintUnmatchedBracket', { char: ch })));
      }
      continue;
    }
    if (ch in FULLWIDTH_PUNCT) {
      const ascii = FULLWIDTH_PUNCT[ch];
      const message = ascii
        ? tf('lintFullwidthPunct', { char: ch, ascii })
        : tf('lintFullwidthPunctNoAscii', { char: ch });
      items.push(makeItem(starts, i, 1, 'warning', 'fullwidth-punct', message));
    }
  }
  for (const opener of stack) {
    items.push(makeItem(starts, opener.pos, 1, 'error', 'unclosed-bracket', tf('lintUnclosedBracket', { char: opener.ch })));
  }

  if (options.unusedImports) items.push(...unusedImports(code, starts, ranges));
  items.push(...mixedIndent(code, starts, ranges));

  return sortAndCap(items);
}

export const sortAndCap = (items: CodeDiagnostic[]): CodeDiagnostic[] => {
  const sorted = [...items].sort((a, b) => {
    if (a.line !== b.line) return a.line - b.line;
    if (a.col !== b.col) return a.col - b.col;
    if (a.severity === b.severity) return 0;
    return a.severity === 'error' ? -1 : 1;
  });
  return sorted.length > MAX_ITEMS ? sorted.slice(0, MAX_ITEMS) : sorted;
};

/**
 * 合并「引擎诊断」与「词法诊断」：引擎已经给出结论的行不再补词法条目。
 * 引擎的定位与说明更权威，同一行两条同义记录只会让问题面板出现重复项、下划线互相覆盖。
 */
export function mergeDiagnostics(primary: CodeDiagnostic[], extra: CodeDiagnostic[]): CodeDiagnostic[] {
  if (extra.length === 0) return sortAndCap(primary);
  const covered = new Set<number>();
  for (const item of primary) {
    covered.add(item.line);
    // 跨行诊断（ruff 的语法错可能跨到文件末尾）覆盖到的行同样算「已有结论」
    for (let line = item.line + 1; line <= item.endLine; line += 1) covered.add(line);
  }
  return sortAndCap([...primary, ...extra.filter((item) => !covered.has(item.line))]);
}
