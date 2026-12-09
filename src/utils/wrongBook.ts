// 错题本 + 复习队列：判分失败的题自动归集成记录，按遗忘间隔重新排队。
//
// 与测验进度同源、但只读：判定结果仍由 quizData 的 python_you_quiz_results 保管，
// 本模块只读它做归集，错题本单独落盘在 python_you_quiz_wrong_book（带 version、读时逐条校验），
// 不写回任何既有进度键，因此不影响已有成绩与完成记录。
//
// 复习规则：答错后 1 天到期；到期仍未答对，间隔依次延长到 3 / 7 / 15 天（避免反复打扰），
// 答对即移出复习队列（记录保留，用于统计与「已掌握」计数）。
import { ref } from 'vue';
import { safeStorage } from './storage';
import type { QuizQuestion, QuizWrongRecord } from '../types/quiz';

export type QuizQuestionType = QuizQuestion['type'];
export type QuizVerdict = 'pass' | 'fail' | null;

/** 连续答错档位对应的复习间隔（天） */
export const REVIEW_INTERVALS: readonly number[] = [1, 3, 7, 15];

const WRONG_BOOK_KEY = 'python_you_quiz_wrong_book';
const WRONG_BOOK_VERSION = 1;
const DAY_MS = 86_400_000;
const QUESTION_TYPES: readonly QuizQuestionType[] = ['choice', 'multi', 'blank', 'order', 'code'];

/** 记录变更次数：组件把它读进 computed，写记录后自动重算列表 */
export const wrongBookRevision = ref(0);

const recordKey = (topicId: string, questionId: string) => `${topicId}#${questionId}`;

const isFiniteNumber = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v);
const isFilledString = (v: unknown): v is string => typeof v === 'string' && v.length > 0;

const intervalMs = (step: number) => REVIEW_INTERVALS[step] * DAY_MS;

/** 单条记录的字段校验：字段缺失或类型不对就取安全默认值，坏记录（缺 id）直接丢弃 */
function sanitizeRecord(raw: unknown, now: number): QuizWrongRecord | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>;
  if (!isFilledString(r.topicId) || !isFilledString(r.questionId)) return null;

  const type = QUESTION_TYPES.includes(r.type as QuizQuestionType)
    ? (r.type as QuizQuestionType)
    : 'choice';
  const step = isFiniteNumber(r.scheduleStep)
    ? Math.min(Math.max(Math.floor(r.scheduleStep), 0), REVIEW_INTERVALS.length - 1)
    : 0;
  const lastWrongAt = isFiniteNumber(r.lastWrongAt) ? r.lastWrongAt : now;
  const record: QuizWrongRecord = {
    topicId: r.topicId,
    questionId: r.questionId,
    type,
    wrongCount: isFiniteNumber(r.wrongCount) ? Math.max(1, Math.floor(r.wrongCount)) : 1,
    firstWrongAt: isFiniteNumber(r.firstWrongAt) ? r.firstWrongAt : lastWrongAt,
    lastWrongAt,
    scheduleStep: step,
    dueAt: isFiniteNumber(r.dueAt) ? r.dueAt : lastWrongAt + intervalMs(step),
    lastResult: r.lastResult === 'pass' || r.lastResult === 'fail' ? r.lastResult : 'fail',
  };
  if (isFiniteNumber(r.masteredAt)) record.masteredAt = r.masteredAt;
  if (typeof r.lastAnswer === 'string') record.lastAnswer = r.lastAnswer;
  return record;
}

let cache: QuizWrongRecord[] | null = null;

/** 读出全部记录（含已掌握）。写入只经下面的封装，缓存与落盘始终同步 */
export function loadWrongRecords(): QuizWrongRecord[] {
  if (cache) return cache;
  let raw: unknown = null;
  try {
    const text = safeStorage.getItem(WRONG_BOOK_KEY);
    if (text) raw = JSON.parse(text);
  } catch {
    raw = null;
  }
  // 迁移入口：v0 可能存的是裸数组；更高版本的未知字段忽略、认识字段照旧读出，不整份丢弃
  const list = Array.isArray(raw)
    ? raw
    : raw && typeof raw === 'object' && Array.isArray((raw as { records?: unknown }).records)
      ? ((raw as { records: unknown[] }).records)
      : [];
  const seen = new Set<string>();
  const records: QuizWrongRecord[] = [];
  for (const item of list) {
    const record = sanitizeRecord(item, Date.now());
    if (!record) continue;
    const key = recordKey(record.topicId, record.questionId);
    if (seen.has(key)) continue;
    seen.add(key);
    records.push(record);
  }
  cache = records;
  return records;
}

function save(records: QuizWrongRecord[]) {
  cache = records;
  try {
    safeStorage.setItem(WRONG_BOOK_KEY, JSON.stringify({ version: WRONG_BOOK_VERSION, records }));
  } catch {}
  wrongBookRevision.value++;
}

/** 复习队列：未掌握且已到期的在前（按到期先后），未到期按到期时间，已掌握排最后 */
export function sortWrongRecordsForReview(records: QuizWrongRecord[], now = Date.now()): QuizWrongRecord[] {
  const rank = (r: QuizWrongRecord) => (r.masteredAt ? 2 : r.dueAt <= now ? 0 : 1);
  return [...records].sort((a, b) => {
    const diff = rank(a) - rank(b);
    if (diff !== 0) return diff;
    if (a.dueAt !== b.dueAt) return a.dueAt - b.dueAt;
    return b.lastWrongAt - a.lastWrongAt;
  });
}

export function getWrongRecord(topicId: string, questionId: string): QuizWrongRecord | null {
  return loadWrongRecords().find(r => r.topicId === topicId && r.questionId === questionId) || null;
}

export function isWrongRecordDue(record: QuizWrongRecord, now = Date.now()): boolean {
  return !record.masteredAt && record.dueAt <= now;
}

export interface WrongBookStats {
  /** 今天到期 */
  due: number;
  /** 未到期、仍在复习队列 */
  upcoming: number;
  /** 已答对移出队列 */
  mastered: number;
  /** 记录总数 */
  total: number;
}

export function getWrongStats(now = Date.now()): WrongBookStats {
  const stats: WrongBookStats = { due: 0, upcoming: 0, mastered: 0, total: 0 };
  for (const record of loadWrongRecords()) {
    stats.total++;
    if (record.masteredAt) stats.mastered++;
    else if (record.dueAt <= now) stats.due++;
    else stats.upcoming++;
  }
  return stats;
}

export interface WrongSeriesGroup {
  /** 解析不到系列的记录归到空字符串分组，不丢数据 */
  seriesId: string;
  seriesTitle: string;
  records: QuizWrongRecord[];
}

/**
 * 按系列分组：系列归属由调用方通过 resolveSeries 解析——utils 不能反向依赖 tutorialData，
 * 所以这里只收一个查询函数，分组逻辑仍留在数据层。分组顺序按首次出现的顺序。
 */
export function groupWrongRecordsBySeries(
  records: QuizWrongRecord[],
  resolveSeries: (topicId: string) => { id: string; title: string } | null,
): WrongSeriesGroup[] {
  const groups = new Map<string, WrongSeriesGroup>();
  for (const record of records) {
    const series = resolveSeries(record.topicId);
    const key = series?.id || '';
    const existing = groups.get(key);
    if (existing) {
      existing.records.push(record);
      continue;
    }
    groups.set(key, { seriesId: key, seriesTitle: series?.title || '', records: [record] });
  }
  return [...groups.values()];
}

/** 手动标记为已掌握（与答对同一个出口：移出复习队列，统计保留） */
export function markWrongMastered(topicId: string, questionId: string, now = Date.now()): boolean {
  if (!topicId || !questionId) return false;
  const records = loadWrongRecords();
  if (!applyCorrect(records, topicId, questionId, now)) return false;
  save(records);
  return true;
}

/** 从错题本移除一条记录（含统计），用于「这题不用再练」 */
export function removeWrongRecord(topicId: string, questionId: string): boolean {
  const records = loadWrongRecords();
  const kept = records.filter(r => !(r.topicId === topicId && r.questionId === questionId));
  if (kept.length === records.length) return false;
  save(kept);
  return true;
}

/** 答错：已有记录则累加次数并把间隔档位抬一档，否则按 1 天排期新建 */
function applyWrong(
  records: QuizWrongRecord[],
  topicId: string,
  questionId: string,
  type: QuizQuestionType,
  now: number,
  answer?: string,
) {
  const existing = records.find(r => r.topicId === topicId && r.questionId === questionId);
  if (existing) {
    existing.wrongCount += 1;
    existing.scheduleStep = Math.min(existing.scheduleStep + 1, REVIEW_INTERVALS.length - 1);
    existing.lastWrongAt = now;
    existing.dueAt = now + intervalMs(existing.scheduleStep);
    existing.lastResult = 'fail';
    existing.lastAnswer = answer;
    delete existing.masteredAt;
    return;
  }
  records.push({
    topicId,
    questionId,
    type,
    wrongCount: 1,
    firstWrongAt: now,
    lastWrongAt: now,
    scheduleStep: 0,
    dueAt: now + intervalMs(0),
    lastResult: 'fail',
    lastAnswer: answer,
  });
}

/** 答对：移出复习队列（保留统计）；已掌握或没有记录的题不发生任何变化 */
function applyCorrect(records: QuizWrongRecord[], topicId: string, questionId: string, now: number): boolean {
  const existing = records.find(r => r.topicId === topicId && r.questionId === questionId);
  if (!existing || existing.masteredAt) return false;
  existing.masteredAt = now;
  existing.scheduleStep = 0;
  existing.dueAt = now;
  existing.lastResult = 'pass';
  return true;
}

/** 代码题提交判分失败后直接记账（判分链路已知「这次判 fail」这个状态变化） */
export function recordWrongAnswer(topicId: string, questionId: string, type: QuizQuestionType, now = Date.now()) {
  if (!topicId || !questionId) return;
  const records = loadWrongRecords();
  applyWrong(records, topicId, questionId, type, now);
  save(records);
}

/** 代码题判分通过后结清（没有错题记录时什么也不做） */
export function recordCorrectAnswer(topicId: string, questionId: string, now = Date.now()): boolean {
  if (!topicId || !questionId) return false;
  const records = loadWrongRecords();
  if (!applyCorrect(records, topicId, questionId, now)) return false;
  save(records);
  return true;
}

export interface WrongObservation {
  topicId: string;
  questionId: string;
  type: QuizQuestionType;
  verdict: QuizVerdict;
  /** 当前作答内容的签名：变了就说明又答了一次（内联题用，代码题不传） */
  answer?: string;
}

/**
 * 按最新判定结果对账（内联题只在 QuizView 里判定，这里不介入判分，只读结果）：
 * 状态从非 fail 变成 fail、或作答内容变了之后再次判 fail，才算一次新的答错；
 * 从非 pass 变成 pass 视为答对。verdict 为 null（重新测验清空了成绩）只清观察位，
 * 不动队列与次数。返回实际发生变化的题数。
 */
export function reconcileWrongBook(observations: WrongObservation[], now = Date.now()): number {
  if (observations.length === 0) return 0;
  const records = loadWrongRecords();
  let changed = 0;
  for (const obs of observations) {
    const record = records.find(r => r.topicId === obs.topicId && r.questionId === obs.questionId);
    if (obs.verdict === null) {
      if (record && record.lastResult !== null) {
        record.lastResult = null;
        changed++;
      }
      continue;
    }
    if (obs.verdict === 'fail') {
      const answerChanged = !!record && obs.answer !== undefined && record.lastAnswer !== obs.answer;
      if (!record || record.lastResult !== 'fail' || answerChanged) {
        applyWrong(records, obs.topicId, obs.questionId, obs.type, now, obs.answer);
        changed++;
      }
      continue;
    }
    if (record && record.lastResult !== 'pass' && applyCorrect(records, obs.topicId, obs.questionId, now)) {
      changed++;
    }
  }
  if (changed > 0) save(records);
  return changed;
}

/** 清空某个主题的错题记录（「重新测验」把该主题的作答与判定一起清掉时调用） */
export function clearTopicWrongRecords(topicId: string) {
  const records = loadWrongRecords();
  const kept = records.filter(record => record.topicId !== topicId);
  if (kept.length === records.length) return;
  save(kept);
}

/** 清空错题本（设置页「清除本地数据」按前缀清，这里留给测试与用例重置） */
export function clearWrongBook() {
  cache = null;
  try {
    safeStorage.removeItem(WRONG_BOOK_KEY);
  } catch {}
  wrongBookRevision.value++;
}
