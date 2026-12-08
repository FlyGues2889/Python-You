// 界面侧性能埋点（ARCHITECTURE 性能基线）：只在 dev 构建里采集与打印，生产构建全部是空调用。
//
// 埋点语义（都在同一条 performance 时间线上）：
//   shell-paint    应用外壳（导航/编辑器容器）首次绘制完成
//   tree-root      文件树首屏行渲染完成
//   open-start     开始为某个文件取内容（读盘或预取命中）
//   open-done      文件内容已进入标签页，纯文本可显示
//   highlight-done 语法高亮结果已落到 DOM
//
// 数字口径与 scripts/bench-workspace.mjs 的 P50/P95 对齐：都是「JS 侧 CPU + IPC 等待」，
// 不含 WebView 合成器与字体栅格化，后者靠眼睛和帧率判断。
export type PerfMark = 'shell-paint' | 'tree-root' | 'open-start' | 'open-done' | 'highlight-done';

const ENABLED = import.meta.env.DEV;

export const perfEnabled = ENABLED;

const log = (label: string, duration: number) => {
  console.debug(`[perf] ${label} ${duration.toFixed(1)}ms`);
};

export function perfMark(name: PerfMark): void {
  if (!ENABLED) return;
  performance.mark(name);
}

export function perfMeasure(label: string, from: PerfMark, to: PerfMark): void {
  if (!ENABLED) return;
  try {
    log(label, performance.measure(label, from, to).duration);
  } catch {
    // 缺少起点（首屏之外的单次打开、或被刷新打断）时静默跳过
  }
}

/** 一次打开从取内容开始：清掉上一轮的终点标记，避免 measure 落到旧时间点上 */
export function perfOpenStart(): void {
  if (!ENABLED) return;
  performance.clearMarks('open-start');
  performance.clearMarks('open-done');
  performance.clearMarks('highlight-done');
  perfMark('open-start');
}

export function perfOpenDone(): void {
  if (!ENABLED) return;
  perfMark('open-done');
  perfMeasure('open', 'open-start', 'open-done');
}

export function perfHighlightDone(): void {
  if (!ENABLED) return;
  perfMark('highlight-done');
  perfMeasure('open+highlight', 'open-start', 'highlight-done');
  perfMeasure('highlight', 'open-done', 'highlight-done');
}

/** 首屏阶段的一笔：触发布局后再打点，拿到的是「已经排好版」的时刻 */
export function perfMarkAfterFrame(name: PerfMark): void {
  if (!ENABLED) return;
  requestAnimationFrame(() => requestAnimationFrame(() => perfMark(name)));
}
