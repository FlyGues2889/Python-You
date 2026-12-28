// 学习报告导出：同一份模型生成 SVG 海报，再走浏览器原生能力产出 PNG / 静态 HTML。
// 不引入任何依赖：SVG 直接拼字符串，PNG 用 canvas 光栅化，HTML 是内嵌 SVG 的单文件。
import type { ReportModel } from './studyStats';
import { t, tf } from '../../utils/i18n';

const W = 900;
const PAD = 40;
const FONT = "'Microsoft YaHei', 'PingFang SC', 'Segoe UI', system-ui, sans-serif";
const MONO = "'JetBrains Mono', 'Cascadia Mono', Consolas, monospace";

// 导出图的配色跟随应用外观：直接从当前主题变量里取，亮暗切换后导出即为对应一套
const FALLBACK = {
  bg: '#f6f8fb',
  card: '#ffffff',
  border: '#e2e8f0',
  text: '#0f172a',
  muted: '#64748b',
  accent: '#3b5bdb',
  accentSoft: '#e7ecfd',
  warn: '#ba1a1a',
  track: '#eef2f7',
};

const readVar = (name: string, fallback: string) => {
  if (typeof document === 'undefined') return fallback;
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return value || fallback;
};

const paletteFromTheme = () => ({
  bg: readVar('--bg-color', FALLBACK.bg),
  card: readVar('--surface-color', FALLBACK.card),
  border: readVar('--outline-variant', FALLBACK.border),
  text: readVar('--text-color', FALLBACK.text),
  muted: readVar('--text-secondary', FALLBACK.muted),
  accent: readVar('--primary', FALLBACK.accent),
  accentSoft: readVar('--md-sys-color-primary-container', FALLBACK.accentSoft),
  warn: readVar('--md-sys-color-error', FALLBACK.warn),
  track: readVar('--md-sys-color-surface-variant', FALLBACK.track),
});

let COLORS = paletteFromTheme();

const esc = (value: string) => value
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;');

interface TextOptions {
  size: number;
  fill: string;
  weight?: number;
  family?: string;
  anchor?: 'start' | 'middle' | 'end';
}

const text = (x: number, y: number, content: string, options: TextOptions) => {
  const anchor = options.anchor ? ` text-anchor="${options.anchor}"` : '';
  return `<text x="${x}" y="${y}" font-family="${options.family || FONT}" font-size="${options.size}"`
    + ` font-weight="${options.weight || 400}" fill="${options.fill}"${anchor}>${esc(content)}</text>`;
};

const bar = (x: number, y: number, width: number, percent: number, color = COLORS.accent) => {
  const filled = Math.max(0, Math.min(100, percent)) / 100 * width;
  return `<rect x="${x}" y="${y}" width="${width}" height="8" rx="4" fill="${COLORS.track}"/>`
    + `<rect x="${x}" y="${y}" width="${filled.toFixed(1)}" height="8" rx="4" fill="${color}"/>`;
};

const typeLabel = (type: string) => {
  switch (type) {
    case 'choice': return t('questionTypeChoice');
    case 'multi': return t('questionTypeMulti');
    case 'blank': return t('questionTypeBlank');
    case 'order': return t('questionTypeOrder');
    default: return t('questionTypeCode');
  }
};

const durationLabel = (seconds: number) => {
  const minutes = Math.round(seconds / 60);
  if (minutes < 60) return tf('reportDurationMinutes', { minutes });
  return tf('reportDurationHours', { hours: Math.floor(minutes / 60), minutes: minutes % 60 });
};

const dateLabel = (ts: number) => {
  const date = new Date(ts);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
};

/** 生成整页报告 SVG（宽 900，高度随内容自适应） */
export function buildReportSvg(model: ReportModel): string {
  COLORS = paletteFromTheme();
  const seriesRows = model.series.filter(item => item.total > 0 || item.quizTotal > 0);
  const wrongTypeRows = model.wrong.byType.slice(0, 5);
  const wrongSeriesRows = model.wrong.bySeries.slice(0, 5);
  const parts: string[] = [];
  let y = PAD;

  // 头部：logo + 标题 + 生成时间 + 品牌（右对齐）
  parts.push(`<rect x="${PAD}" y="${y}" width="44" height="44" rx="12" fill="${COLORS.accentSoft}"/>`);
  parts.push(text(PAD + 13, y + 30, 'PY', { size: 16, fill: COLORS.accent, weight: 800 }));
  parts.push(text(PAD + 60, y + 22, t('reportTitle'), { size: 22, fill: COLORS.text, weight: 800 }));
  parts.push(text(PAD + 60, y + 42, tf('reportGeneratedAt', { date: dateLabel(model.generatedAt) }),
    { size: 12, fill: COLORS.muted }));
  parts.push(text(W - PAD, y + 42, t('reportBrand'), { size: 12, fill: COLORS.muted, anchor: 'end' }));
  y += 44 + 30;

  // KPI
  const kpis = [
    { label: t('reportKpiCompletion'), value: `${model.overall.percent}%`, hint: tf('reportKpiTopics', { done: model.overall.done, total: model.overall.total }) },
    { label: t('reportKpiQuiz'), value: `${model.overall.quizPercent}%`, hint: model.overall.quizTotal === 0 ? t('learnSeriesQuizNone') : tf('reportKpiQuizHint', { done: model.overall.quizPassed, total: model.overall.quizTotal }) },
    { label: t('reportKpiWrong'), value: String(model.wrong.pending), hint: tf('reportKpiWrongHint', { due: model.wrong.due, mastered: model.wrong.mastered }) },
    { label: t('reportKpiStreak'), value: tf('reportDays', { days: model.study.streak }), hint: durationLabel(model.study.totalSeconds) },
  ];
  const kpiW = (W - PAD * 2 - 12 * 3) / 4;
  kpis.forEach((kpi, index) => {
    const x = PAD + index * (kpiW + 12);
    parts.push(`<rect x="${x}" y="${y}" width="${kpiW}" height="88" rx="16" fill="${COLORS.card}" stroke="${COLORS.border}"/>`);
    parts.push(text(x + 16, y + 24, kpi.label, { size: 12, fill: COLORS.muted, weight: 600 }));
    parts.push(text(x + 16, y + 52, kpi.value, { size: 24, fill: COLORS.text, weight: 800 }));
    parts.push(text(x + 16, y + 72, kpi.hint, { size: 11, fill: COLORS.muted }));
  });
  y += 88 + 26;

  // 各系列完成度
  parts.push(text(PAD, y + 14, t('reportSectionSeries'), { size: 14, fill: COLORS.text, weight: 700 }));
  y += 30;
  if (seriesRows.length === 0) {
    parts.push(text(PAD, y + 12, t('reportNoSeries'), { size: 12, fill: COLORS.muted }));
    y += 24;
  } else {
    for (const item of seriesRows) {
      parts.push(text(PAD, y + 12, item.title, { size: 13, fill: COLORS.text, weight: 600 }));
      const meta = item.quizTotal > 0
        ? `${tf('reportSeriesLine', { done: item.done, total: item.total, percent: item.percent })} · ${tf('reportSeriesQuiz', { passed: item.quizPassed, total: item.quizTotal })}`
        : tf('reportSeriesLine', { done: item.done, total: item.total, percent: item.percent });
      parts.push(text(W - PAD, y + 12, meta, { size: 12, fill: COLORS.muted, anchor: 'end' }));
      parts.push(bar(PAD, y + 18, W - PAD * 2, item.percent));
      y += 44;
    }
  }
  y += 14;

  // 错题分布：左题型、右系列
  parts.push(text(PAD, y + 14, t('reportSectionWrong'), { size: 14, fill: COLORS.text, weight: 700 }));
  y += 30;
  const bodyTop = y;
  parts.push(text(PAD, bodyTop, t('reportWrongByType'), { size: 12, fill: COLORS.muted, weight: 600 }));
  parts.push(text(PAD + 470, bodyTop, t('reportWrongBySeries'), { size: 12, fill: COLORS.muted, weight: 600 }));

  if (wrongTypeRows.length === 0) {
    parts.push(text(PAD, bodyTop + 24, t('reportNoWrong'), { size: 12, fill: COLORS.muted }));
  } else {
    wrongTypeRows.forEach((row, index) => {
      const top = bodyTop + 20 + index * 30;
      parts.push(text(PAD, top + 12, typeLabel(row.type), { size: 12, fill: COLORS.text }));
      parts.push(bar(PAD + 76, top + 6, 320, (row.count / Math.max(model.wrong.pending, 1)) * 100, COLORS.warn));
      parts.push(text(PAD + 408, top + 12, String(row.count), { size: 12, fill: COLORS.muted, weight: 600, family: MONO }));
    });
  }

  if (wrongSeriesRows.length === 0) {
    parts.push(text(PAD + 470, bodyTop + 24, t('reportNoWrong'), { size: 12, fill: COLORS.muted }));
  } else {
    wrongSeriesRows.forEach((row, index) => {
      const top = bodyTop + 20 + index * 26;
      parts.push(text(PAD + 470, top + 12, row.title, { size: 12, fill: COLORS.text }));
      parts.push(text(W - PAD, top + 12, String(row.count), { size: 12, fill: COLORS.muted, weight: 600, anchor: 'end', family: MONO }));
    });
  }
  const bodyHeight = Math.max(
    wrongTypeRows.length === 0 ? 24 : wrongTypeRows.length * 30,
    wrongSeriesRows.length === 0 ? 24 : wrongSeriesRows.length * 26,
  );
  y = bodyTop + 20 + bodyHeight + 10;

  // 页脚
  parts.push(`<line x1="${PAD}" y1="${y}" x2="${W - PAD}" y2="${y}" stroke="${COLORS.border}" stroke-width="1"/>`);
  parts.push(text(PAD, y + 20, tf('reportFooter', { days: model.study.activeDays, time: durationLabel(model.study.totalSeconds) }),
    { size: 11, fill: COLORS.muted }));
  y += 44;

  const height = Math.round(y);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${height}" viewBox="0 0 ${W} ${height}">`
    + `<rect width="${W}" height="${height}" fill="${COLORS.bg}"/>`
    + parts.join('')
    + '</svg>';
}

const safeName = () => `python-you-report-${new Date().toISOString().slice(0, 10)}`;

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 4000);
}

/** SVG → PNG（2 倍图，浅色底不透明，适合直接发群 / 贴文档） */
export async function exportReportPng(model: ReportModel): Promise<string | null> {
  COLORS = paletteFromTheme();
  const svg = buildReportSvg(model);
  const scale = 2;
  const height = Number(/height="(\d+)"/.exec(svg)?.[1] || 1200);
  const source = `<?xml version="1.0" encoding="UTF-8"?>${svg}`;
  const url = URL.createObjectURL(new Blob([source], { type: 'image/svg+xml;charset=utf-8' }));
  try {
    const image = await new Promise<HTMLImageElement>((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error('svg load failed'));
      img.src = url;
    });
    const canvas = document.createElement('canvas');
    canvas.width = W * scale;
    canvas.height = height * scale;
    const context = canvas.getContext('2d');
    if (!context) throw new Error('canvas unavailable');
    context.fillStyle = COLORS.bg;
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, 'image/png'));
    if (!blob) return null;
    const name = `${safeName()}.png`;
    downloadBlob(blob, name);
    return name;
  } finally {
    URL.revokeObjectURL(url);
  }
}

/** 导出单文件静态页（内嵌 SVG，双击即可打开、可直接发出去） */
export function exportReportHtml(model: ReportModel): string {
  COLORS = paletteFromTheme();
  const svg = buildReportSvg(model);
  const html = `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${esc(t('reportTitle'))} · ${esc(dateLabel(model.generatedAt))}</title>
<style>
  html, body { margin: 0; background: ${COLORS.bg}; }
  body { display: flex; justify-content: center; padding: 24px 12px; font-family: ${FONT}; }
  .sheet { width: min(900px, 100%); }
  .sheet svg { width: 100%; height: auto; display: block; border-radius: 16px; }
  @media print { body { padding: 0; } .sheet svg { border-radius: 0; } }
</style>
</head>
<body><div class="sheet">${svg}</div></body>
</html>`;
  const name = `${safeName()}.html`;
  downloadBlob(new Blob([html], { type: 'text/html;charset=utf-8' }), name);
  return name;
}
