// 学习统计：活跃日 / 连续天数 / 学习时长 + 学习报告聚合。
//
// 报告的输入全是既有数据的只读汇总：教程目录（tutorialData）、测验成绩（quizData）、
// 错题本（wrongBook）。唯一新增的落盘是活跃日与时长（python_you_study_days），
// 由教程视图心跳累加，供「连续学习天数」「学习时长」使用。
import { safeStorage } from '../../utils/storage';
import { getTutorialSeries, type TutorialSeries, type TutorialTopic } from './tutorialData';
import { getTopicQuiz, getTopicQuizScore } from './quizData';
import { loadWrongRecords, type QuizQuestionType } from '../../utils/wrongBook';

const STUDY_KEY = 'python_you_study_days';
const COMPLETED_KEY = 'python_you_completed_topics';
const STUDY_VERSION = 1;
const DAY_MS = 86_400_000;

export interface StudySummary {
  /** 连续学习天数（今天或昨天有记录即延续） */
  streak: number;
  /** 有学习记录的天数 */
  activeDays: number;
  /** 累计学习秒数 */
  totalSeconds: number;
  todaySeconds: number;
}

interface StudyLogFile {
  version: number;
  days: Record<string, number>;
}

const dayKey = (ts: number) => {
  const date = new Date(ts);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
};

let cachedLog: StudyLogFile | null = null;

function loadLog(): StudyLogFile {
  if (cachedLog) return cachedLog;
  let file: StudyLogFile = { version: STUDY_VERSION, days: {} };
  try {
    const raw = safeStorage.getItem(STUDY_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      // 迁移：裸对象（{日期: 秒}）与带 version 的结构都认，值不是有限数的丢掉
      const days = (parsed && typeof parsed === 'object' && 'days' in parsed ? parsed.days : parsed) as unknown;
      if (days && typeof days === 'object') {
        for (const [key, value] of Object.entries(days as Record<string, unknown>)) {
          if (!/^\d{4}-\d{2}-\d{2}$/.test(key)) continue;
          if (typeof value !== 'number' || !Number.isFinite(value) || value < 0) continue;
          file.days[key] = value;
        }
      }
    }
  } catch {
    file = { version: STUDY_VERSION, days: {} };
  }
  cachedLog = file;
  return file;
}

function saveLog(file: StudyLogFile) {
  cachedLog = file;
  try {
    safeStorage.setItem(STUDY_KEY, JSON.stringify(file));
  } catch {}
}

/** 记录「今天学习过」（秒数为 0 时只记天，不累加时长） */
export function markStudyTime(seconds = 0, now = Date.now()) {
  const file = loadLog();
  const key = dayKey(now);
  const current = file.days[key] || 0;
  const next = current + Math.max(seconds, 0);
  if (next === current && current > 0) return;
  file.days[key] = next;
  saveLog(file);
}

export function getStudySummary(now = Date.now()): StudySummary {
  const file = loadLog();
  const keys = Object.keys(file.days).sort();
  const activeDays = keys.length;
  const totalSeconds = keys.reduce((sum, key) => sum + file.days[key], 0);
  const todaySeconds = file.days[dayKey(now)] || 0;

  // 连续天数：从今天往回数；今天还没学过就从昨天起算，避免「今天还没打开」把连续记录清零。
  // 只看「这一天有没有记录」而不是秒数——只记了天、时长为 0 的日子也算学过
  let streak = 0;
  const cursor = new Date(now);
  const has = (ts: number) => file.days[dayKey(ts)] !== undefined;
  if (!has(now)) cursor.setTime(cursor.getTime() - DAY_MS);
  while (has(cursor.getTime())) {
    streak++;
    cursor.setTime(cursor.getTime() - DAY_MS);
  }
  return { streak, activeDays, totalSeconds, todaySeconds };
}

export function readCompletedTopics(): Set<string> {
  try {
    const raw = safeStorage.getItem(COMPLETED_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return new Set(parsed.filter((id): id is string => typeof id === 'string'));
    }
  } catch {}
  return new Set();
}

const topicsOf = (series: TutorialSeries): TutorialTopic[] => {
  const list: TutorialTopic[] = [];
  for (const stage of series.stages) {
    stage.topics?.forEach(topic => list.push(topic));
    stage.subcategories?.forEach(sub => sub.topics.forEach(topic => list.push(topic)));
  }
  return list;
};

export interface SeriesReport {
  id: string;
  title: string;
  /** 可标记完成的主题数（参考手册不算） */
  total: number;
  done: number;
  percent: number;
  quizPassed: number;
  quizTotal: number;
}

export interface WrongDistribution {
  type: QuizQuestionType;
  count: number;
}

export interface ReportModel {
  generatedAt: number;
  series: SeriesReport[];
  overall: { total: number; done: number; percent: number; quizPassed: number; quizTotal: number; quizPercent: number };
  wrong: {
    pending: number;
    due: number;
    mastered: number;
    byType: WrongDistribution[];
    bySeries: { title: string; count: number }[];
  };
  study: StudySummary;
}

/** 汇总学习报告数据（只读，不改任何进度） */
export function buildReportModel(now = Date.now()): ReportModel {
  const completed = readCompletedTopics();
  const series: SeriesReport[] = [];

  for (const item of getTutorialSeries()) {
    const topics = topicsOf(item).filter(topic => topic.kind !== 'reference');
    const done = topics.filter(topic => completed.has(topic.id)).length;
    let quizPassed = 0;
    let quizTotal = 0;
    for (const topic of topicsOf(item)) {
      if (!getTopicQuiz(topic.id)) continue;
      const score = getTopicQuizScore(topic.id);
      quizPassed += score.correct;
      quizTotal += score.total;
    }
    series.push({
      id: item.id,
      title: item.title,
      total: topics.length,
      done,
      percent: topics.length === 0 ? 0 : Math.round((done / topics.length) * 100),
      quizPassed,
      quizTotal,
    });
  }

  const total = series.reduce((sum, item) => sum + item.total, 0);
  const done = series.reduce((sum, item) => sum + item.done, 0);
  const quizPassed = series.reduce((sum, item) => sum + item.quizPassed, 0);
  const quizTotal = series.reduce((sum, item) => sum + item.quizTotal, 0);

  const titleOf = new Map<string, string>();
  for (const item of getTutorialSeries()) {
    for (const topic of topicsOf(item)) titleOf.set(topic.id, item.title);
  }

  const records = loadWrongRecords();
  const pending = records.filter(record => !record.masteredAt);
  const typeCounter = new Map<QuizQuestionType, number>();
  const seriesCounter = new Map<string, number>();
  for (const record of pending) {
    typeCounter.set(record.type, (typeCounter.get(record.type) || 0) + 1);
    const title = titleOf.get(record.topicId) || '未归类';
    seriesCounter.set(title, (seriesCounter.get(title) || 0) + 1);
  }

  return {
    generatedAt: now,
    series,
    overall: {
      total,
      done,
      percent: total === 0 ? 0 : Math.round((done / total) * 100),
      quizPassed,
      quizTotal,
      quizPercent: quizTotal === 0 ? 0 : Math.round((quizPassed / quizTotal) * 100),
    },
    wrong: {
      pending: pending.length,
      due: pending.filter(record => record.dueAt <= now).length,
      mastered: records.length - pending.length,
      byType: [...typeCounter.entries()]
        .map(([type, count]) => ({ type, count }))
        .sort((a, b) => b.count - a.count),
      bySeries: [...seriesCounter.entries()]
        .map(([title, count]) => ({ title, count }))
        .sort((a, b) => b.count - a.count),
    },
    study: getStudySummary(now),
  };
}

/* ---------- 首次使用引导 ---------- */

const ONBOARDING_KEY = 'python_you_onboarding';

interface OnboardingFile {
  dismissed: boolean;
  ranExample: boolean;
}

export interface OnboardingState {
  /** 进入过某个系列 */
  picked: boolean;
  /** 打开过文章（或标记过完成） */
  read: boolean;
  /** 把示例代码送进编辑器跑过 */
  ran: boolean;
  dismissed: boolean;
  done: number;
}

function loadOnboarding(): OnboardingFile {
  try {
    const raw = safeStorage.getItem(ONBOARDING_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<OnboardingFile>;
      return { dismissed: !!parsed.dismissed, ranExample: !!parsed.ranExample };
    }
  } catch {}
  return { dismissed: false, ranExample: false };
}

function saveOnboarding(file: OnboardingFile) {
  try {
    safeStorage.setItem(ONBOARDING_KEY, JSON.stringify(file));
  } catch {}
}

/** 三步的完成状态从既有进度推断，只有「跑过示例」需要单独记一个标记 */
export function getOnboardingState(): OnboardingState {
  const file = loadOnboarding();
  const picked = !!safeStorage.getItem('python_you_last_series');
  const lastTopic = safeStorage.getItem('python_you_last_tutorial_topic') || '';
  const read = readCompletedTopics().size > 0 || (!!lastTopic && lastTopic !== 'p1_home');
  const done = [picked, read, file.ranExample].filter(Boolean).length;
  return { picked, read, ran: file.ranExample, dismissed: file.dismissed, done };
}

export function markOnboardingRan() {
  const file = loadOnboarding();
  if (file.ranExample) return;
  saveOnboarding({ ...file, ranExample: true });
}

export function dismissOnboarding() {
  const file = loadOnboarding();
  saveOnboarding({ ...file, dismissed: true });
}

/** 「重看引导」：保留已完成状态，只把隐藏标记清掉 */
export function resetOnboarding() {
  const file = loadOnboarding();
  saveOnboarding({ ...file, dismissed: false });
}
