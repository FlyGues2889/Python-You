// 工作区外部变更检测：从「5 秒轮询整树」改成「订阅 Rust 索引的增量事件」。
//
// Rust 侧常驻索引（首扫 + notify 200ms 合并）负责发现变更，这里只把 workspace-diff
// 转成上层能用的 {added, removed, modified}。空闲时没有任何定时器，CPU 为 0。
//
// 降级：notify 溢出、网络盘、重命名风暴时 Rust 会发 workspace-stale；
// 此后改为每 30s 只扫「已展开目录 + 打开标签所在目录」这些候选目录，并保留手动刷新。
import {
  nativeApi,
  type WorkspaceDiffEvent,
  type WorkspaceEntry,
} from './native';

export interface WorkspaceChange {
  added: WorkspaceEntry[];
  removed: string[];
  modified: string[];
}

/** 退化轮询间隔：只扫候选目录，比原来的整树 5 秒轮询便宜得多 */
const DEGRADED_INTERVAL_MS = 30_000;

const emptyChange = (): WorkspaceChange => ({ added: [], removed: [], modified: [] });

const hasChange = (change: WorkspaceChange) =>
  change.added.length > 0 || change.removed.length > 0 || change.modified.length > 0;

const diffEntries = (prev: Map<string, WorkspaceEntry>, next: Map<string, WorkspaceEntry>): WorkspaceChange => {
  const change = emptyChange();
  for (const [path, entry] of next) {
    const before = prev.get(path);
    if (!before) change.added.push(entry);
    else if (!entry.isFolder && (before.mtime !== entry.mtime || before.size !== entry.size)) {
      change.modified.push(path);
    }
  }
  for (const path of prev.keys()) {
    if (!next.has(path)) change.removed.push(path);
  }
  return change;
};

export class WorkspaceWatcher {
  private unlisten: Array<() => void> = [];

  /** 整树基线：只在手动刷新 / 退化对账时用，正常路径不再每轮读整棵树 */
  private snapshot = new Map<string, WorkspaceEntry>();

  /** 退化模式下按目录保存的基线 */
  private dirSnapshots = new Map<string, Map<string, WorkspaceEntry>>();

  private primed = false;

  private degraded = false;

  private degradedTimer: ReturnType<typeof setInterval> | null = null;

  /** 候选目录（相对路径）：已展开的文件夹 + 打开标签所在目录 */
  private candidateDirs: () => string[];

  constructor(
    private readonly onChange: (change: WorkspaceChange) => void,
    candidates: () => string[] = () => []
  ) {
    this.candidateDirs = candidates;
  }

  /** 订阅事件并让 Rust 启动索引与监听；索引首扫在后台进行，不阻塞这里 */
  async start(): Promise<void> {
    this.stop();
    if (!nativeApi.available()) return;
    try {
      this.unlisten.push(await nativeApi.onWorkspaceDiff((payload) => this.handleDiff(payload)));
      this.unlisten.push(await nativeApi.onWorkspaceStale((payload) => this.enterDegraded(payload.reason)));
      this.unlisten.push(await nativeApi.onWorkspaceIndexReady(() => {
        // 索引就绪：如果之前在退化模式，尝试恢复事件驱动
        if (this.degraded) void this.recover();
      }));
      await nativeApi.startWorkspaceWatch();
    } catch (e) {
      // 监听起不来不影响编辑，退化为按需刷新
      this.enterDegraded('监听启动失败');
    }
  }

  stop(): void {
    for (const off of this.unlisten) off();
    this.unlisten = [];
    this.stopDegradedTimer();
    if (nativeApi.available()) void nativeApi.stopWorkspaceWatch().catch(() => {});
  }

  /** 记录整树基线：工作区刚加载、或手动刷新前建立对照 */
  async prime(): Promise<void> {
    if (!nativeApi.available()) return;
    try {
      const entries = await nativeApi.scanWorkspace(true);
      this.snapshot = new Map(entries.map((entry) => [entry.path, entry]));
      this.primed = true;
    } catch {
      // 工作区暂不可用：保留旧基线
    }
  }

  /** 标题栏刷新按钮：立刻对一次账（即使监听处于退化状态也照常跑） */
  async checkNow(): Promise<void> {
    if (!this.primed) {
      await this.prime();
      return;
    }
    try {
      const entries = await nativeApi.scanWorkspace(true);
      const next = new Map(entries.map((entry) => [entry.path, entry]));
      const change = diffEntries(this.snapshot, next);
      this.snapshot = next;
      if (hasChange(change)) this.onChange(change);
      if (this.degraded) await this.recover();
    } catch {
      // 工作区不可用：忽略本次
    }
  }

  private handleDiff(payload: WorkspaceDiffEvent): void {
    const change: WorkspaceChange = {
      added: payload.added || [],
      removed: payload.removed || [],
      modified: payload.modified || [],
    };
    if (hasChange(change)) {
      // 事件驱动的增量也要并进整树基线，手动刷新时才不会把已知变更重报一遍
      for (const entry of change.added) this.snapshot.set(entry.path, entry);
      for (const path of change.removed) this.snapshot.delete(path);
      this.onChange(change);
    }
  }

  private enterDegraded(reason: string): void {
    if (this.degraded) return;
    this.degraded = true;
    this.startDegradedTimer();
    console.warn('[workspace] 监听退化，改为 30s 对账候选目录：', reason);
  }

  private async recover(): Promise<void> {
    try {
      await this.prime();
      this.degraded = false;
      this.dirSnapshots.clear();
      this.stopDegradedTimer();
      await nativeApi.startWorkspaceWatch();
    } catch {
      this.degraded = true;
      this.startDegradedTimer();
    }
  }

  private startDegradedTimer(): void {
    this.stopDegradedTimer();
    this.degradedTimer = setInterval(() => void this.pollCandidates(), DEGRADED_INTERVAL_MS);
  }

  private stopDegradedTimer(): void {
    if (this.degradedTimer !== null) clearInterval(this.degradedTimer);
    this.degradedTimer = null;
  }

  /** 只扫候选目录：绝大部分时间只碰 1~3 个目录，不再是整树遍历 */
  private async pollCandidates(): Promise<void> {
    if (document.visibilityState !== 'visible') return;
    const dirs = Array.from(new Set(['/', ...this.candidateDirs()]));
    for (const dir of dirs) {
      try {
        const entries = await nativeApi.scanDirs([dir]);
        const next = new Map(entries.map((entry) => [entry.path, entry]));
        const prev = this.dirSnapshots.get(dir) || new Map<string, WorkspaceEntry>();
        const change = diffEntries(prev, next);
        this.dirSnapshots.set(dir, next);
        if (hasChange(change)) this.onChange(change);
      } catch {
        // 目录不存在或不可读：跳过
      }
    }
  }
}
