// 测验数据：题型定义 + 作答/成绩存取 + TOPIC_QUIZZES 注册表（题库按系列放在 quiz/<系列>Quizzes.ts）
// 代码题通过放入编辑器在编辑器窗口中作答，提交后由编辑器 FAB 校验输出。
import { pythonQuizzes } from './quiz/pythonQuizzes';
import { databaseQuizzes } from './quiz/databaseQuizzes';
import { scrapingQuizzes } from './quiz/scrapingQuizzes';
import { webQuizzes } from './quiz/webQuizzes';
import { automationQuizzes } from './quiz/automationQuizzes';
import { getPluginQuizzes, pluginRevision } from '../../utils/pluginManager';
import { reconcileWrongBook } from '../../utils/wrongBook';
import type {
  QuizOrderQuestion,
  QuizInlineQuestion,
  QuizQuestion,
  TopicQuiz,
} from '../../types/quiz';

export type {
  QuizChoiceQuestion,
  QuizMultiQuestion,
  QuizBlankQuestion,
  QuizOrderQuestion,
  QuizCodeQuestion,
  QuizQuestion,
  QuizInlineQuestion,
  TopicQuiz,
} from '../../types/quiz';

// 每道题一份的初始展示顺序（首次渲染时摇一次并缓存，之后稳定不变）
const initialOrders = new Map<string, number[]>();

/**
 * 排序题未作答时的展示顺序。
 * 契约要求 items 本身就是乱序的，但历史题库里有 18 道按正确次序排列（correctOrder 为 [0,1,2,…]），
 * 那样一打开就等于已经答对、用户按题意重排反而判错。这里对未作答的题统一摇一次：
 * 同一道题多次渲染结果不变（模板里会反复调用），摇出来正好等于正确次序时重摇，避免开局即答对。
 */
export function initialOrderFor(q: QuizOrderQuestion): number[] {
  const cached = initialOrders.get(q.id);
  if (cached) return [...cached];
  const order = q.items.map((_, i) => i);
  for (let attempt = 0; attempt < 8; attempt++) {
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    if (order.some((v, i) => v !== q.correctOrder[i])) break;
  }
  initialOrders.set(q.id, order);
  return [...order];
}

export interface QuizResults {
  [topicId: string]: { [questionId: string]: 'pass' | 'fail' };
}

/** 作答值：单选存下标、多选与排序存下标数组、填空存文本数组（历史数据里的纯数字仍然兼容） */
export type QuizAnswerValue = number | number[] | string[];

// 作答记录（用于返回测验页时恢复已答内容）
export interface QuizAnswersMap {
  [topicId: string]: { [questionId: string]: QuizAnswerValue };
}

const QUIZ_ANSWERS_KEY = 'python_you_quiz_answers';

// 目录树与统计芯片会在一次渲染里多次读取作答/成绩：模块内缓存一份，
// 写操作同时更新缓存，避免反复 JSON.parse 整份 localStorage
let cachedAnswers: QuizAnswersMap | null = null;

function loadQuizAnswers(): QuizAnswersMap {
  if (cachedAnswers) return cachedAnswers;
  try {
    const raw = localStorage.getItem(QUIZ_ANSWERS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        cachedAnswers = parsed as QuizAnswersMap;
        return cachedAnswers;
      }
    }
  } catch {}
  cachedAnswers = {};
  return cachedAnswers;
}

function saveQuizAnswers(map: QuizAnswersMap) {
  cachedAnswers = map;
  try {
    localStorage.setItem(QUIZ_ANSWERS_KEY, JSON.stringify(map));
  } catch {}
}

export function getQuizAnswers(topicId: string): Record<string, QuizAnswerValue> {
  return { ...(loadQuizAnswers()[topicId] || {}) };
}

export function setQuizAnswer(topicId: string, questionId: string, value: QuizAnswerValue) {
  const map = loadQuizAnswers();
  if (!map[topicId]) map[topicId] = {};
  map[topicId][questionId] = value;
  saveQuizAnswers(map);
}

export function clearQuizAnswers(topicId: string) {
  const map = loadQuizAnswers();
  if (map[topicId]) {
    delete map[topicId];
    saveQuizAnswers(map);
  }
}

const QUIZ_RESULTS_KEY = 'python_you_quiz_results';

let cachedResults: QuizResults | null = null;

export function loadQuizResults(): QuizResults {
  if (cachedResults) return cachedResults;
  try {
    const raw = localStorage.getItem(QUIZ_RESULTS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        cachedResults = parsed as QuizResults;
        return cachedResults;
      }
    }
  } catch {}
  cachedResults = {};
  return cachedResults;
}

export function saveQuizResults(results: QuizResults) {
  cachedResults = results;
  try {
    localStorage.setItem(QUIZ_RESULTS_KEY, JSON.stringify(results));
  } catch {}
}

export function setQuizQuestionResult(topicId: string, questionId: string, result: 'pass' | 'fail') {
  const results = loadQuizResults();
  if (!results[topicId]) results[topicId] = {};
  results[topicId][questionId] = result;
  saveQuizResults(results);
  noteWrongBook(topicId, questionId, result);
}

/**
 * 判定结果写进进度后同步错题本：判错入册、判对结清。
 * 只按「判定 / 作答内容」的变化记账，重复提交同一份错答应不重复累加次数。
 * 代码题的记账在 useLearningSession 的提交链路里（那里能拿到运行输出，且已经知道状态变化），
 * 这里跳过，避免同一题被记两次。
 */
function noteWrongBook(topicId: string, questionId: string, verdict: 'pass' | 'fail' | null) {
  const question = findQuizQuestion(topicId, questionId);
  if (!question || question.type === 'code') return;
  const answer = JSON.stringify((loadQuizAnswers()[topicId] || {})[questionId] ?? null);
  reconcileWrongBook([{ topicId, questionId, type: question.type, verdict, answer }]);
}

function findQuizQuestion(topicId: string, questionId: string): QuizQuestion | undefined {
  return getQuizMap().get(topicId)?.questions.find(question => question.id === questionId);
}

export function getQuizQuestionResult(topicId: string, questionId: string): 'pass' | 'fail' | null {
  const results = loadQuizResults();
  return results[topicId]?.[questionId] ?? null;
}

/** 改答一道未通过的题时先清掉旧判定，避免卡片继续显示上一次的「回答错误」 */
export function clearQuizQuestionResult(topicId: string, questionId: string) {
  const results = loadQuizResults();
  if (!results[topicId]?.[questionId]) return;
  delete results[topicId][questionId];
  if (Object.keys(results[topicId]).length === 0) delete results[topicId];
  saveQuizResults(results);
  // 旧判定清空后，下一次判错算新的一次（错题本只在状态变化时累加）
  noteWrongBook(topicId, questionId, null);
}

export interface QuizScore {
  correct: number;
  total: number;
  answered: number;
}

export function getTopicQuizScore(topicId: string): QuizScore {
  const quiz = getTopicQuiz(topicId);
  if (!quiz) return { correct: 0, total: 0, answered: 0 };
  const results = loadQuizResults();
  const answers = results[topicId] || {};
  let correct = 0;
  let answered = 0;
  for (const q of quiz.questions) {
    const r = answers[q.id];
    if (r) {
      answered++;
      if (r === 'pass') correct++;
    }
  }
  return { correct, total: quiz.questions.length, answered };
}

// 主题 → 测验组：题库是静态的，插件启停时按 pluginRevision 重建一次 Map，
// 避免目录里每行都线性扫描一遍整份题库
let quizMap: Map<string, TopicQuiz> | null = null;
let quizMapRevision = -1;

const getQuizMap = (): Map<string, TopicQuiz> => {
  const revision = pluginRevision.value;
  if (!quizMap || revision !== quizMapRevision) {
    quizMap = new Map();
    for (const quiz of TOPIC_QUIZZES) quizMap.set(quiz.topicId, quiz);
    for (const quiz of getPluginQuizzes()) quizMap.set(quiz.topicId, quiz);
    quizMapRevision = revision;
  }
  return quizMap;
};

export function getTopicQuiz(topicId: string): TopicQuiz | null {
  return getQuizMap().get(topicId) || null;
}

// 非代码题的作答判定（单选题 / 多选 / 填空 / 排序）；代码题由编辑器运行输出判分
export function isAnswerCorrect(q: QuizInlineQuestion, answer: QuizAnswerValue | undefined): boolean {
  if (answer === undefined) return false;
  switch (q.type) {
    case 'choice':
      return answer === q.answerIndex;
    case 'multi': {
      if (!Array.isArray(answer)) return false;
      const chosen = [...(answer as number[])].sort((a, b) => a - b);
      const correct = [...q.answerIndexes].sort((a, b) => a - b);
      return chosen.length === correct.length && chosen.every((v, i) => v === correct[i]);
    }
    case 'blank': {
      if (!Array.isArray(answer)) return false;
      const filled = answer as string[];
      if (filled.length !== q.blanks.length) return false;
      return q.blanks.every((accepted, i) => {
        const value = String(filled[i] ?? '').trim().toLowerCase();
        return value.length > 0 && accepted.some(a => a.trim().toLowerCase() === value);
      });
    }
    case 'order': {
      if (!Array.isArray(answer)) return false;
      const order = answer as number[];
      return order.length === q.correctOrder.length && order.every((v, i) => v === q.correctOrder[i]);
    }
    default:
      return false;
  }
}

// 测验是否全部答对
export function isQuizAllCorrect(topicId: string): boolean {
  const score = getTopicQuizScore(topicId);
  return score.total > 0 && score.correct === score.total;
}

const COMPLETED_KEY = 'python_you_completed_topics';

function markTopicCompleted(topicId: string) {
  try {
    const raw = localStorage.getItem(COMPLETED_KEY);
    let arr: string[] = [];
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) arr = parsed;
    }
    if (!arr.includes(topicId)) {
      arr.push(topicId);
      localStorage.setItem(COMPLETED_KEY, JSON.stringify(arr));
    }
  } catch {}
}

// 测验全对时自动把该主题标记为已完成，返回是否刚刚标记
export function syncQuizCompletion(topicId: string): boolean {
  if (isQuizAllCorrect(topicId)) {
    markTopicCompleted(topicId);
    return true;
  }
  return false;
}

export const TOPIC_QUIZZES: TopicQuiz[] = [
  ...pythonQuizzes,
  ...databaseQuizzes,
  ...scrapingQuizzes,
  ...webQuizzes,
  ...automationQuizzes,
];
