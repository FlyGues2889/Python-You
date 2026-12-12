// 学习统计：活跃日、连续天数、报告聚合
import { buildReportModel, getStudySummary, markStudyTime, getOnboardingState } from '../src/components/tutor/studyStats';
import { buildReportSvg } from '../src/components/tutor/reportSvg';
import { test, assert, assertEq } from './harness.mjs';

const DAY = 86_400_000;
const NOW = new Date('2026-12-09T10:00:00').getTime();

test('学习时长：按天累加，今天记为活跃', () => {
  markStudyTime(60, NOW);
  markStudyTime(120, NOW);
  const summary = getStudySummary(NOW);
  assertEq(summary.todaySeconds, 180);
  assert(summary.activeDays >= 1);
  assertEq(summary.streak, 1);
});

test('连续天数：昨天有记录今天没打开仍算连续', () => {
  markStudyTime(0, NOW - DAY);
  assertEq(getStudySummary(NOW).streak, 2, '今天+昨天');
  assertEq(getStudySummary(NOW + DAY).streak, 2, '跨天未打开时从昨天起算');
  assertEq(getStudySummary(NOW + 3 * DAY).streak, 0, '中间断了就归零');
});

test('报告聚合：完成度 / 测验 / 错题都在合法区间', () => {
  const model = buildReportModel(NOW);
  assert(model.series.length > 0, '至少有一个系列');
  assert(model.overall.total > 0, '主题总数应大于 0');
  assert(model.overall.percent >= 0 && model.overall.percent <= 100, '完成率在 0..100');
  assert(model.overall.quizPercent >= 0 && model.overall.quizPercent <= 100, '通过率在 0..100');
  assert(model.wrong.pending >= 0 && model.wrong.mastered >= 0, '错题数非负');
  assert(model.wrong.due <= model.wrong.pending, '到期数不超过待复习总数');
  const done = model.series.reduce((sum, item) => sum + item.done, 0);
  assertEq(model.overall.done, done, '系列完成数应等于总完成数');
});

test('引导状态：三步计数在 0..3', () => {
  const state = getOnboardingState();
  assert(state.done >= 0 && state.done <= 3);
});

test('报告海报：SVG 尺寸合法、无 NaN/undefined', () => {
  const svg = buildReportSvg(buildReportModel(NOW));
  assert(svg.startsWith('<svg'), '应产出 SVG');
  const height = Number(/<svg[^>]*height="(\d+)"/.exec(svg)?.[1]);
  assert(height > 300 && height < 4000, `高度应随内容自适应，实际 ${height}`);
  assert(!svg.includes('NaN'), '坐标不应出现 NaN');
  assert(!svg.includes('undefined'), '文本不应出现 undefined');
  assert(!svg.includes('<script'), '静态图不含脚本');
});
