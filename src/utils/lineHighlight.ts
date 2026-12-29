// 行块高亮：把「一次性整段高亮 + 整段 DOM」拆成「高亮一次 → 切行 → 只渲染视口块」。
//
// 为什么要切行而不是按块分别高亮：Python 的三引号字符串、续行表达式会跨行，
// 分块各自高亮会把跨行 token 的颜色算错。这里对整篇做一次 hljs，再把 HTML 按行切开，
// 切点处补上/重开未闭合的标签，颜色与整段高亮完全一致。
import { hljs } from './highlightSetup';

/** 视口外保留的行数：留够一屏以上的缓冲，滚动时不必每帧重建 DOM */
export const VIEWPORT_BUFFER_LINES = 200;
/** 超过这个行数才启用视口渲染，小文件整篇直出更省事 */
export const VIEWPORT_THRESHOLD_LINES = 500;

export interface LineBlocks {
  /** 每行的 HTML 片段（标签已在本行闭合） */
  lines: string[];
  /** 等宽字符计的视觉宽度（CJK 记 2 列），用于给横向滚动留出足够空间 */
  maxWidth: number;
}

export function escapeHtml(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/** 单行在等宽字体里占几个字符宽（CJK/全角按 2 列算，横向滚动宽度才不会偏窄） */
export function visualWidth(text: string): number {
  let width = 0;
  for (const ch of text) {
    const code = ch.codePointAt(0) || 0;
    const wide =
      (code >= 0x1100 && code <= 0x115f) ||
      (code >= 0x2e80 && code <= 0xa4cf) ||
      (code >= 0xac00 && code <= 0xd7a3) ||
      (code >= 0xf900 && code <= 0xfaff) ||
      (code >= 0xfe30 && code <= 0xfe6f) ||
      (code >= 0xff00 && code <= 0xff60) ||
      (code >= 0xffe0 && code <= 0xffe6);
    width += wide ? 2 : 1;
  }
  return width;
}

/** 把整段高亮 HTML 切成每行一段，切点处闭合再重开未闭合标签 */
export function splitHtmlIntoLines(html: string): string[] {
  const lines: string[] = [];
  const stack: string[] = [];
  let buf = '';
  let i = 0;
  while (i < html.length) {
    const ch = html[i];
    if (ch === '<') {
      const end = html.indexOf('>', i);
      if (end === -1) {
        buf += html.slice(i);
        break;
      }
      const tag = html.slice(i, end + 1);
      if (tag.startsWith('</')) {
        stack.pop();
      } else if (!tag.endsWith('/>')) {
        stack.push(tag);
      }
      buf += tag;
      i = end + 1;
      continue;
    }
    if (ch === '\n') {
      const closers = stack
        .map((tag) => `</${tag.slice(1).split(/[\s>]/)[0]}>`)
        .reverse()
        .join('');
      lines.push(buf + closers);
      buf = stack.join('');
      i += 1;
      continue;
    }
    buf += ch;
    i += 1;
  }
  lines.push(buf);
  return lines;
}

function measure(content: string): number {
  let max = 0;
  for (const line of content.split('\n')) {
    const width = visualWidth(line);
    if (width > max) max = width;
  }
  return max;
}

/** 两阶段渲染的第一相：纯文本（只有转义，没有语法分析）。
 *  maxWidth 不在这里算：大文件每次击键都要重建，全量扫描最宽行会拖慢输入回显；
 *  横向宽度由已提交的高亮块提供（第二相 measure），过渡期间沿用上一版高亮块的宽度。 */
export function buildPlainBlocks(content: string): LineBlocks {
  const raw = content.split('\n');
  return { lines: raw.map(escapeHtml), maxWidth: 0 };
}

/** 第二相：整篇高亮一次，再切成行块。language 未注册时退回 highlightAuto */
export function buildHighlightedBlocks(content: string, language: string): LineBlocks {
  let html: string;
  try {
    html = hljs.getLanguage(language)
      ? hljs.highlight(content, { language }).value
      : hljs.highlightAuto(content).value;
  } catch {
    html = escapeHtml(content);
  }
  const lines = splitHtmlIntoLines(html);
  // 高亮结果的行数应与源码行数一致；个别语言末尾差一行时按源码行数补齐/截断，
  // 否则块高度和 textarea 的滚动高度对不上。
  const sourceLines = content.split('\n');
  while (lines.length < sourceLines.length) lines.push('');
  if (lines.length > sourceLines.length) lines.length = sourceLines.length;
  return { lines, maxWidth: measure(content) };
}

export interface LineWindow {
  start: number;
  end: number;
  topPad: number;
  bottomPad: number;
}

/**
 * 按滚动位置算出要渲染的行区间。带缓冲，滚动不会每帧换块；
 * 区间变化时调用方可以整体替换 DOM（块之间有明确边界，不会闪）。
 */
export function lineWindow(
  scrollTop: number,
  viewportHeight: number,
  lineHeight: number,
  totalLines: number,
  buffer = VIEWPORT_BUFFER_LINES
): LineWindow {
  const first = Math.floor(Math.max(0, scrollTop) / lineHeight);
  const visible = Math.ceil(Math.max(0, viewportHeight) / lineHeight) + 1;
  const start = Math.max(0, first - buffer);
  const end = Math.min(totalLines, first + visible + buffer);
  return {
    start,
    end,
    topPad: start * lineHeight,
    bottomPad: Math.max(0, (totalLines - end) * lineHeight),
  };
}

export function joinBlockHtml(lines: string[], start: number, end: number): string {
  return lines.slice(start, end).join('\n');
}

/**
 * 已算好的行块缓存：重复打开同一文件（切标签来回看）时直接复用，
 * 不再重跑 hljs。key 由调用方带上内容标识（路径 + mtime/size 或内容版本号）。
 */
export class BlockCache {
  private entries = new Map<string, LineBlocks>();

  constructor(private readonly maxEntries: number = 8) {}

  get(key: string): LineBlocks | null {
    const hit = this.entries.get(key);
    if (!hit) return null;
    this.entries.delete(key);
    this.entries.set(key, hit);
    return hit;
  }

  set(key: string, blocks: LineBlocks): void {
    if (this.entries.has(key)) this.entries.delete(key);
    this.entries.set(key, blocks);
    while (this.entries.size > this.maxEntries) {
      const oldest = this.entries.keys().next().value as string | undefined;
      if (oldest === undefined) break;
      this.entries.delete(oldest);
    }
  }

  delete(key: string): void {
    this.entries.delete(key);
  }

  clear(): void {
    this.entries.clear();
  }
}

export const highlightBlockCache = new BlockCache();

