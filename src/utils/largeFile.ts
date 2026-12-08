// 超大文件的续读：首屏只过了前 1MB（见 fs.rs 的 fs_read_file_ex），
// 用户要求看全文时按块把剩余的读回来。块边界由 Rust 按 UTF-8 对齐，
// 这里只需要把 offset 一路带下去。
import { nativeApi } from './native';

/** 一次“加载剩余内容”最多拉多少块，防止异常情况下无限循环 */
const MAX_CHUNKS = 64;

export interface LoadFullResult {
  content: string;
  /** 是否真的读到了文件末尾（false = 提前停下，可能仍需继续加载） */
  complete: boolean;
}

export async function readRemainingFile(
  absPath: string,
  loadedContent: string,
  totalBytes?: number
): Promise<LoadFullResult> {
  let content = loadedContent;
  // 已加载部分是合法的 UTF-8 前缀，字节长度就是下一块的起点
  let offset = new TextEncoder().encode(content).length;
  for (let i = 0; i < MAX_CHUNKS; i += 1) {
    const chunk = await nativeApi.readFileChunk(absPath, offset);
    if (!chunk.content) return { content, complete: true };
    content += chunk.content;
    if (chunk.nextOffset <= offset) return { content, complete: true };
    offset = chunk.nextOffset;
    if (totalBytes !== undefined && offset >= totalBytes) return { content, complete: true };
  }
  return { content, complete: false };
}

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}
