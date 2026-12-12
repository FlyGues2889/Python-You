// 教程数据不变量：id 唯一、表格列数一致、测验能对应到主题、正文反引号成对，
// 以及可运行代码块里没有残留的 Python 2 旧写法。
import { TUTORIAL_SERIES } from '../src/components/tutor/tutorialData';
import { TOPIC_QUIZZES } from '../src/components/tutor/quizData';
import { searchTutor } from '../src/components/tutor/searchIndex';
import { test, assert, assertEq } from './harness.mjs';

const topics = [];
for (const series of TUTORIAL_SERIES) {
  for (const stage of series.stages) {
    for (const topic of stage.topics || []) topics.push({ series, stage, topic });
    for (const sub of stage.subcategories || []) {
      for (const topic of sub.topics) topics.push({ series, stage, sub, topic });
    }
  }
}

const topicIds = new Set(topics.map(({ topic }) => topic.id));

test('主题 id 唯一，标题与摘要非空', () => {
  const seen = new Set();
  for (const { topic } of topics) {
    assert(!seen.has(topic.id), `重复主题 id：${topic.id}`);
    seen.add(topic.id);
    assert(topic.title.trim().length > 0, `${topic.id} 标题为空`);
    assert(topic.summary.trim().length > 0, `${topic.id} 摘要为空`);
  }
  assertEq(seen.size, topics.length);
});

test('表格每个单元格数量与表头一致', () => {
  for (const { topic } of topics) {
    topic.content.sections.forEach((section, sectionIndex) => {
      if (!section.table) return;
      const width = section.table.headers.length;
      assert(width > 0, `${topic.id} 第 ${sectionIndex} 节表头为空`);
      section.table.rows.forEach((row, rowIndex) => {
        assertEq(row.length, width, `${topic.id} 第 ${sectionIndex} 节第 ${rowIndex} 行列数不匹配`);
      });
    });
  }
});

test('测验 topicId 都能找到文章，题 id 在组内唯一', () => {
  for (const quiz of TOPIC_QUIZZES) {
    assert(topicIds.has(quiz.topicId), `测验指向不存在的主题：${quiz.topicId}`);
    const seen = new Set();
    for (const question of quiz.questions) {
      assert(!seen.has(question.id), `${quiz.topicId} 重复题目 id：${question.id}`);
      seen.add(question.id);
      assert(question.question.trim().length > 0, `${question.id} 题干为空`);
    }
  }
});

const walkStrings = (value, visit) => {
  if (typeof value === 'string') {
    visit(value);
    return;
  }
  if (Array.isArray(value)) {
    for (const item of value) walkStrings(item, visit);
    return;
  }
  if (value && typeof value === 'object') {
    for (const item of Object.values(value)) walkStrings(item, visit);
  }
};

test('正文里的行内代码反引号成对', () => {
  for (const { topic } of topics) {
    walkStrings(topic, (text) => {
      const count = (text.match(/`/g) || []).length;
      assert(count % 2 === 0, `${topic.id} 存在未闭合的反引号：${text.slice(0, 60)}`);
    });
  }
});

test('全文搜索能命中正文（不只是标题和表格）', () => {
  const results = searchTutor('元组解包');
  assert(results.sections.length > 0, '正文没有命中「元组解包」');
  assert(
    results.sections.some((entry) => entry.snippet.includes('元组解包') && !!entry.term),
    '正文命中项缺少片段或命中词',
  );
});

test('可运行代码块没有 Python 2 写法', () => {
  const legacy = [
    { re: /\bprint\s+["']/, label: 'print 语句' },
    { re: /\braw_input\s*\(/, label: 'raw_input' },
    { re: /\bxrange\s*\(/, label: 'xrange' },
    { re: /\.has_key\s*\(/, label: 'dict.has_key' },
    { re: /\bexecfile\s*\(/, label: 'execfile' },
  ];
  const codeBlocks = [];
  for (const { topic } of topics) {
    if (topic.content.codeExample) codeBlocks.push({ id: topic.id, code: topic.content.codeExample });
    for (const section of topic.content.sections) {
      if (section.code) codeBlocks.push({ id: topic.id, code: section.code });
    }
  }
  for (const quiz of TOPIC_QUIZZES) {
    for (const question of quiz.questions) {
      if (question.type === 'code') codeBlocks.push({ id: question.id, code: question.starterCode });
    }
  }
  for (const block of codeBlocks) {
    for (const rule of legacy) {
      assert(!rule.re.test(block.code), `${block.id} 代码块残留 ${rule.label}`);
    }
  }
});
