// 学习成果导出：聚合 / Markdown / JSON（纯函数，不碰存储）
import {
  buildStudyExport,
  hasStudyData,
  studyExportFileName,
  toStudyJson,
  toStudyMarkdown,
} from '../src/utils/studyExport';
import { test, assert, assertEq } from './harness.mjs';

const NOW = new Date('2026-12-12T11:00:00').getTime();

const input = {
  generatedAt: NOW,
  series: [
    {
      id: 'python',
      title: 'Python 教程',
      topics: [
        { id: 'p1', title: '认识 Python', completed: true, quizTotal: 3, quizPassed: 2 },
        { id: 'p2', title: '变量与类型', completed: false, quizTotal: 4, quizPassed: 0 },
      ],
    },
    {
      id: 'auto',
      title: '自动化',
      topics: [{ id: 'a1', title: '什么是自动化', completed: true, quizTotal: 2, quizPassed: 1 }],
    },
  ],
  study: { streak: 3, activeDays: 5, totalSeconds: 3900 },
  wrong: [
    { topicId: 'p1', questionId: 'q1', seriesTitle: 'Python 教程', topicTitle: '认识 Python', stem: '下面哪项是 | 正确的？', wrongCount: 3, mastered: false, due: true, lastWrongAt: NOW - 864e5 },
    { topicId: 'p2', questionId: 'q9', seriesTitle: 'Python 教程', topicTitle: '变量与类型', stem: '填空：变量名', wrongCount: 1, mastered: false, due: false, lastWrongAt: NOW - 3 * 864e5 },
    { topicId: 'a1', questionId: 'q5', seriesTitle: '自动化', topicTitle: '什么是自动化', stem: '多选：适合自动化的场景', wrongCount: 2, mastered: true, due: false, lastWrongAt: NOW - 9 * 864e5 },
  ],
};

test('聚合：完成度与正确率按主题累加', () => {
  const model = buildStudyExport(input);
  assertEq(model.summary.topicsTotal, 3);
  assertEq(model.summary.topicsCompleted, 2);
  assertEq(model.summary.completionPercent, 67);
  assertEq(model.summary.quizTotal, 9);
  assertEq(model.summary.quizPassed, 3);
  assertEq(model.summary.quizPercent, 33);
  assertEq(model.summary.wrongPending, 2);
  assertEq(model.summary.wrongMastered, 1);
  assertEq(model.series[0].wrongCount, 2, 'Python 教程的错题数');
});

test('错题清单：到期优先、已掌握最后', () => {
  const model = buildStudyExport(input);
  assertEq(model.wrong.length, 3);
  assertEq(model.wrong[0].status, 'pending');
  assert(model.wrong[0].due, '到期题排第一');
  assertEq(model.wrong[2].status, 'mastered', '已掌握排最后');
});

test('学习时长 / 本地时间 / 题干缺失说明', () => {
  const model = buildStudyExport(input);
  assertEq(model.generatedAtLocal, '2026-12-12 11:00');
  assertEq(model.study.streak, 3);
  assertEq(model.study.activeDays, 5);
  const md = toStudyMarkdown(model);
  assert(md.includes('学习时长：1 小时 5 分 · 连续学习 3 天'), 'Markdown 带学习时长');
  const parsed = JSON.parse(toStudyJson(model));
  assertEq(parsed.study.totalSeconds, 3900, 'JSON 带 study 字段');
  assertEq(parsed.generatedAtLocal, '2026-12-12 11:00');

  const noStem = buildStudyExport({
    generatedAt: NOW,
    series: input.series,
    wrong: [{ topicId: 'gone', questionId: 'q1', seriesTitle: '已卸载插件', topicTitle: '未知主题', stem: '', wrongCount: 1, mastered: false, due: true, lastWrongAt: NOW }],
  });
  assert(toStudyMarkdown(noStem).includes('（题库已移除）'), '题干缺失时给出说明');
});

test('Markdown：含三段结构、转义竖线、不出现 undefined', () => {
  const md = toStudyMarkdown(buildStudyExport(input));
  assert(md.startsWith('# '), '有标题');
  assert(md.includes('## '), '有小节');
  assert(md.includes('2 / 3'), '完成度数字');
  assert(md.includes('\\|'), '题干里的竖线被转义');
  assert(!md.includes('undefined') && !md.includes('NaN'), '无占位符泄漏');
  assert(md.includes('3'), '错次列有值');
});

test('JSON：与模型同源、可解析', () => {
  const model = buildStudyExport(input);
  const parsed = JSON.parse(toStudyJson(model));
  assertEq(parsed.version, 1);
  assertEq(parsed.summary.quizPassed, model.summary.quizPassed);
  assertEq(parsed.wrong.length, 3);
  assertEq(parsed.generatedAt, new Date(NOW).toISOString());
});

test('空数据：hasStudyData 为假，文件名带日期', () => {
  const empty = buildStudyExport({
    generatedAt: NOW,
    series: [{ id: 'python', title: 'Python 教程', topics: [{ id: 'p1', title: '认识 Python', completed: false, quizTotal: 3, quizPassed: 0 }] }],
    wrong: [],
  });
  assert(!hasStudyData(empty), '没读过没答过就不导出');
  assert(hasStudyData(buildStudyExport(input)), '有数据时为真');
  assertEq(studyExportFileName('markdown', NOW), 'python-you-study-2026-12-12.md');
  assertEq(studyExportFileName('json', NOW), 'python-you-study-2026-12-12.json');
});
