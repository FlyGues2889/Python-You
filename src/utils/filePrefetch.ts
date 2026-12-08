// 打开文件前的预取缓存：文件树 hover / 键盘焦点停留 120ms 后预读内容，
// 真正点开时直接命中，省掉一次 IPC 往返 + 磁盘等待。
//
// 校验口径是 path + mtime + size：文件名不变但内容变了（外部编辑器保存）必须作废，
// 否则点开会看到旧内容。缓存上限 8MB，LRU 淘汰。
export interface PrefetchEntry {
  content: string;
  mtime: number;
  size: number;
  /** 超大文件只读到前缀，只读打开 */
  truncated: boolean;
  readOnly: boolean;
}

export interface PrefetchKey {
  mtime?: number;
  size?: number;
}

const DEFAULT_LIMIT_BYTES = 8 * 1024 * 1024;

export class PrefetchCache {
  private entries = new Map<string, PrefetchEntry>();

  private bytes = 0;

  constructor(private readonly limitBytes: number = DEFAULT_LIMIT_BYTES) {}

  get size(): number {
    return this.bytes;
  }

  get count(): number {
    return this.entries.size;
  }

  set(path: string, entry: PrefetchEntry): void {
    if (entry.content.length > this.limitBytes) return;
    const prev = this.entries.get(path);
    if (prev) {
      this.bytes -= prev.content.length;
      this.entries.delete(path);
    }
    this.entries.set(path, entry);
    this.bytes += entry.content.length;
    while (this.bytes > this.limitBytes && this.entries.size > 1) {
      const oldest = this.entries.keys().next().value as string | undefined;
      if (oldest === undefined) break;
      const dropped = this.entries.get(oldest);
      if (dropped) this.bytes -= dropped.content.length;
      this.entries.delete(oldest);
    }
  }

  /** 命中校验：调用方给出当前的 mtime/size，不一致就当没命中并清掉这一条 */
  take(path: string, expect: PrefetchKey = {}): PrefetchEntry | null {
    const hit = this.entries.get(path);
    if (!hit) return null;
    const stale =
      (expect.mtime !== undefined && expect.mtime !== hit.mtime) ||
      (expect.size !== undefined && expect.size !== 0 && expect.size !== hit.size);
    if (stale) {
      this.bytes -= hit.content.length;
      this.entries.delete(path);
      return null;
    }
    // LRU：命中后移到队尾
    this.entries.delete(path);
    this.entries.set(path, hit);
    return hit;
  }

  peek(path: string): PrefetchEntry | null {
    return this.entries.get(path) ?? null;
  }

  delete(path: string): void {
    const hit = this.entries.get(path);
    if (!hit) return;
    this.bytes -= hit.content.length;
    this.entries.delete(path);
  }

  clear(): void {
    this.entries.clear();
    this.bytes = 0;
  }
}

export const prefetchCache = new PrefetchCache();

// ---- 停留 120ms 才触发的预取调度 ----
let hoverTimer: ReturnType<typeof setTimeout> | null = null;
let pendingPath: string | null = null;
const inflight = new Set<string>();

export function cancelPrefetch(): void {
  if (hoverTimer !== null) clearTimeout(hoverTimer);
  hoverTimer = null;
  pendingPath = null;
}

/**
 * 指针/焦点落在某个文件上：停够 120ms 且没换目标才真的读。
 * 已经缓存过或正在读取的路径直接跳过，避免来回扫同一个文件。
 */
export function schedulePrefetch(path: string, read: () => Promise<PrefetchEntry>, delayMs = 120): void {
  if (!path || prefetchCache.peek(path) || inflight.has(path)) return;
  if (pendingPath === path && hoverTimer !== null) return;
  if (hoverTimer !== null) clearTimeout(hoverTimer);
  pendingPath = path;
  hoverTimer = setTimeout(() => {
    hoverTimer = null;
    pendingPath = null;
    if (inflight.has(path)) return;
    inflight.add(path);
    void read()
      .then((entry) => prefetchCache.set(path, entry))
      .catch(() => { /* 预取失败不影响正常打开 */ })
      .finally(() => inflight.delete(path));
  }, delayMs);
}
