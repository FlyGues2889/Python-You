// 错题本：判分失败归集、复习间隔（1/3/7/15 天）、答对移出队列、落盘迁移与对账
import {
  clearTopicWrongRecords,
  clearWrongBook,
  getWrongRecord,
  loadWrongRecords,
  reconcileWrongBook,
  recordCorrectAnswer,
  recordWrongAnswer,
  sortWrongRecordsForReview,
} from '../src/utils/wrongBook';
import { safeStorage } from '../src/utils/storage';
import { TOPIC_QUIZZES, setQuizAnswer, setQuizQuestionResult } from '../src/components/tutor/quizData';
import { test, assert, assertEq, assertDeepEq } from './harness.mjs';

const DAY = 86_400_000;
const NOW = 1_700_000_000_000;
const STORE_KEY = 'python_you_quiz_wrong_book';

test('首次答错：1 天后复习，错次与首次/最近时间为同一刻', () => {
  clearWrongBook();
  recordWrongAnswer('t1', 'q1', 'code', NOW);
  const record = getWrongRecord('t1', 'q1');
  assert(record !== null, '答错后应写入记录');
  assertEq(record.wrongCount, 1);
  assertEq(record.dueAt, NOW + DAY);
  assertEq(record.firstWrongAt, NOW);
  assertEq(record.lastWrongAt, NOW);
  assertEq(record.masteredAt, undefined);
});

test('连续答错：间隔依次抬到 3 / 7 / 15 天并封顶', () => {
  clearWrongBook();
  recordWrongAnswer('t1', 'q1', 'code', NOW);
  recordWrongAnswer('t1', 'q1', 'code', NOW + DAY);
  assertEq(getWrongRecord('t1', 'q1').dueAt, NOW + DAY + 3 * DAY, '第二次答错排 3 天');
  recordWrongAnswer('t1', 'q1', 'code', NOW + 5 * DAY);
  assertEq(getWrongRecord('t1', 'q1').dueAt, NOW + 12 * DAY, '第三次答错排 7 天');
  recordWrongAnswer('t1', 'q1', 'code', NOW + 20 * DAY);
  assertEq(getWrongRecord('t1', 'q1').dueAt, NOW + 35 * DAY, '第四次答错排 15 天');
  recordWrongAnswer('t1', 'q1', 'code', NOW + 40 * DAY);
  assertEq(getWrongRecord('t1', 'q1').dueAt, NOW + 55 * DAY, '间隔封顶 15 天');
  assertEq(getWrongRecord('t1', 'q1').wrongCount, 5);
  assertEq(getWrongRecord('t1', 'q1').firstWrongAt, NOW, '首次答错时间不随后续答错变化');
});

test('答对后移出复习队列，统计保留；再答错重新入队并累加', () => {
  clearWrongBook();
  recordWrongAnswer('t1', 'q1', 'choice', NOW);
  assertEq(recordCorrectAnswer('t1', 'q1', NOW + 2 * DAY), true, '答对应结清记录');
  let record = getWrongRecord('t1', 'q1');
  assertEq(record.masteredAt, NOW + 2 * DAY);
  const pending = sortWrongRecordsForReview(loadWrongRecords(), NOW + 3 * DAY)
    .filter(item => !item.masteredAt);
  assertEq(pending.length, 0, '已答对的题不留在复习队列');

  recordWrongAnswer('t1', 'q1', 'choice', NOW + 9 * DAY);
  record = getWrongRecord('t1', 'q1');
  assertEq(record.masteredAt, undefined, '再次答错要重新入队');
  assertEq(record.wrongCount, 2, '错次跨掌握状态累计');
});

test('复习队列：到期题置顶，未到期按到期时间排后', () => {
  clearWrongBook();
  recordWrongAnswer('t1', 'a', 'choice', NOW);
  recordWrongAnswer('t1', 'b', 'choice', NOW - 5 * DAY);
  recordWrongAnswer('t1', 'c', 'choice', NOW - 2 * DAY);
  const order = sortWrongRecordsForReview(loadWrongRecords(), NOW).map(item => item.questionId);
  assertDeepEq(order, ['b', 'c', 'a']);
});

test('对账：同一次答错只记一次，成绩清空后再答错算新的一次', () => {
  clearWrongBook();
  const observation = [{ topicId: 't2', questionId: 'q2', type: 'blank', verdict: 'fail' }];
  assertEq(reconcileWrongBook(observation, NOW), 1, '首次对账应新建记录');
  assertEq(reconcileWrongBook(observation, NOW + 1000), 0, '结果未变不重复记账');
  assertEq(getWrongRecord('t2', 'q2').wrongCount, 1);

  reconcileWrongBook([{ ...observation[0], verdict: null }], NOW + 2000);
  reconcileWrongBook(observation, NOW + 3000);
  assertEq(getWrongRecord('t2', 'q2').wrongCount, 2, '清空成绩后再答错计新的一次');

  assertEq(reconcileWrongBook([{ ...observation[0], verdict: 'pass' }], NOW + 4000), 1);
  assertEq(getWrongRecord('t2', 'q2').masteredAt, NOW + 4000, '答对即移出队列');
  assertEq(reconcileWrongBook([], NOW + 5000), 0, '空观察不做任何事');
});

test('对账：作答内容变了之后再判错算新的一次', () => {
  clearWrongBook();
  const base = { topicId: 't5', questionId: 'q6', type: 'choice' };
  reconcileWrongBook([{ ...base, verdict: 'fail', answer: '1' }], NOW);
  reconcileWrongBook([{ ...base, verdict: 'fail', answer: '1' }], NOW + 1000);
  assertEq(getWrongRecord('t5', 'q6').wrongCount, 1, '同一份作答重复对账不累加');
  reconcileWrongBook([{ ...base, verdict: 'fail', answer: '2' }], NOW + 2000);
  assertEq(getWrongRecord('t5', 'q6').wrongCount, 2, '换了作答再判错累加');
});

test('落盘迁移：裸数组与更高版本可读，坏记录丢弃、档位夹紧', () => {
  clearWrongBook();
  safeStorage.setItem(STORE_KEY, JSON.stringify([
    {
      topicId: 't3',
      questionId: 'q3',
      type: 'blank',
      wrongCount: 3,
      firstWrongAt: 100,
      lastWrongAt: 200,
      scheduleStep: 9,
      dueAt: 300,
      lastResult: 'unknown',
    },
    { questionId: 'missing-topic' },
  ]));
  let records = loadWrongRecords();
  assertEq(records.length, 1, '缺少 topicId 的记录应丢弃');
  assertEq(records[0].type, 'blank');
  assertEq(records[0].scheduleStep, 3, '档位夹到 0..3');
  assertEq(records[0].dueAt, 300, '已有到期时间保持不变');
  assertEq(records[0].lastResult, 'fail', '未知判定回落为 fail');

  clearWrongBook();
  safeStorage.setItem(STORE_KEY, JSON.stringify({
    version: 99,
    records: [{ topicId: 't3', questionId: 'q4', type: 'order', wrongCount: 2, dueAt: 500 }],
  }));
  records = loadWrongRecords();
  assertEq(records.length, 1, '更高版本的记录仍可读出');
  assertEq(records[0].questionId, 'q4');
  assertEq(records[0].wrongCount, 2);
});

test('重新测验：只清该主题的错题记录', () => {
  clearWrongBook();
  recordWrongAnswer('t6', 'a', 'choice', NOW);
  recordWrongAnswer('t6', 'b', 'blank', NOW);
  recordWrongAnswer('t7', 'c', 'choice', NOW);
  clearTopicWrongRecords('t6');
  assertEq(loadWrongRecords().length, 1, '只留下别的主题');
  assertEq(loadWrongRecords()[0].topicId, 't7');
  // 同一主题判对后再次清空：记录已不存在时不应报错或重建
  clearTopicWrongRecords('t8');
  assertEq(loadWrongRecords().length, 1);
});

test('判定写入即归集：答错入册、同答不重复、换答累加、答对移出', () => {
  clearWrongBook();
  const quiz = TOPIC_QUIZZES.find(item => item.questions.some(q => q.type === 'choice' && q.options.length > 1));
  const question = quiz.questions.find(q => q.type === 'choice');
  const wrongA = (question.answerIndex + 1) % question.options.length;
  const wrongB = (question.answerIndex + 2) % question.options.length;

  setQuizAnswer(quiz.topicId, question.id, wrongA);
  setQuizQuestionResult(quiz.topicId, question.id, 'fail');
  assertEq(getWrongRecord(quiz.topicId, question.id).wrongCount, 1, '首次判错入册');

  setQuizQuestionResult(quiz.topicId, question.id, 'fail');
  assertEq(getWrongRecord(quiz.topicId, question.id).wrongCount, 1, '同一份错答重复提交不累加');

  setQuizAnswer(quiz.topicId, question.id, wrongB);
  setQuizQuestionResult(quiz.topicId, question.id, 'fail');
  assertEq(getWrongRecord(quiz.topicId, question.id).wrongCount, 2, '换了作答再判错累加');

  setQuizAnswer(quiz.topicId, question.id, question.answerIndex);
  setQuizQuestionResult(quiz.topicId, question.id, 'pass');
  assert(getWrongRecord(quiz.topicId, question.id).masteredAt !== undefined, '答对即移出复习队列');
});

test('写入不落到既有进度键', () => {
  clearWrongBook();
  recordWrongAnswer('t4', 'q5', 'code', NOW);
  assertEq(safeStorage.getItem('python_you_quiz_results'), null, '错题本不写进度键');
  assert(loadWrongRecords().length === 1, '记录落在错题本自己的键上');
});
