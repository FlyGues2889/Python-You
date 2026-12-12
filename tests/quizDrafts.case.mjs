// 代码题草稿：同一主题下按题目分开保存，切换题目不互相覆盖
import { getQuizCodeDraft, setQuizCodeDraft, clearQuizCodeDrafts } from '../src/components/tutor/quizDrafts';
import { test, assertEq } from './harness.mjs';

test('不同题目的草稿互不覆盖', () => {
  setQuizCodeDraft('topic-a', 'q1', 'print(1)');
  setQuizCodeDraft('topic-a', 'q2', 'print(2)');
  assertEq(getQuizCodeDraft('topic-a', 'q1'), 'print(1)');
  assertEq(getQuizCodeDraft('topic-a', 'q2'), 'print(2)');
  assertEq(getQuizCodeDraft('topic-a', 'q3'), '');
});

test('空内容删除该题草稿，清空主题只影响本主题', () => {
  setQuizCodeDraft('topic-a', 'q1', '');
  assertEq(getQuizCodeDraft('topic-a', 'q1'), '');
  setQuizCodeDraft('topic-b', 'q1', 'print(3)');
  clearQuizCodeDrafts('topic-a');
  assertEq(getQuizCodeDraft('topic-b', 'q1'), 'print(3)');
});
