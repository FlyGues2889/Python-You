// 学习成果导出：只读聚合 + Markdown / JSON 两种形态。
// 输入是一份已读出的快照（由 components/tutor/studyExportData 提供），这里不碰任何存储。
import { t, tf } from './i18n';

export interface StudyExportTopicInput {
  id: string;
  title: string;
  completed: boolean;
  /** 该主题测验题数 / 已通过数；没有题库时都为 0 */
  quizTotal: number;
  quizPassed: number;
}

export interface StudyExportSeriesInput {
  id: string;
  title: string;
  topics: StudyExportTopicInput[];
}

export interface StudyExportWrongInput {
  topicId: string;
  questionId: string;
  seriesTitle: string;
  topicTitle: string;
  /** 题干，题库已移除时为空串 */
  stem: string;
  wrongCount: number;
  mastered: boolean;
  due: boolean;
  lastWrongAt: number;
}

export interface StudyExportStudyInput {
  /** 连续学习天数 */
  streak: number;
  /** 有学习记录的天数 */
  activeDays: number;
  /** 累计学习秒数 */
  totalSeconds: number;
}

export interface StudyExportInput {
  series: StudyExportSeriesInput[];
  wrong: StudyExportWrongInput[];
  generatedAt: number;
  /** 学习时长与连续天数；没有活跃记录时可以缺省 */
  study?: StudyExportStudyInput;
}

export interface StudyExportSeries {
  id: string;
  title: string;
  topicsTotal: number;
  topicsCompleted: number;
  completionPercent: number;
  quizTotal: number;
  quizPassed: number;
  quizPercent: number;
  wrongCount: number;
}

export interface StudyExportWrong {
  seriesTitle: string;
  topicTitle: string;
  stem: string;
  wrongCount: number;
  /** pending = 仍在复习队列；mastered = 已答对移出 */
  status: 'pending' | 'mastered';
  due: boolean;
  lastWrongAt: string;
}

export interface StudyExportModel {
  version: 1;
  /** UTC ISO，便于机器处理 */
  generatedAt: string;
  /** 本地时间，报告里直接展示 */
  generatedAtLocal: string;
  study: StudyExportStudyInput | null;
  summary: {
    topicsTotal: number;
    topicsCompleted: number;
    completionPercent: number;
    quizTotal: number;
    quizPassed: number;
    quizPercent: number;
    wrongPending: number;
    wrongMastered: number;
  };
  series: StudyExportSeries[];
  wrong: StudyExportWrong[];
}

const percent = (part: number, total: number) => (total > 0 ? Math.round((part / total) * 100) : 0);

const isoOf = (ts: number) => new Date(ts).toISOString();

const localStamp = (ts: number) => {
  const d = new Date(ts);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
};

/** 把快照聚合成报告模型（纯函数，不改输入） */
export function buildStudyExport(input: StudyExportInput): StudyExportModel {
  const wrongBySeries = new Map<string, number>();
  for (const item of input.wrong) {
    wrongBySeries.set(item.seriesTitle, (wrongBySeries.get(item.seriesTitle) || 0) + 1);
  }

  const series: StudyExportSeries[] = input.series.map(item => {
    const topicsTotal = item.topics.length;
    const topicsCompleted = item.topics.filter(topic => topic.completed).length;
    const quizTotal = item.topics.reduce((sum, topic) => sum + topic.quizTotal, 0);
    const quizPassed = item.topics.reduce((sum, topic) => sum + topic.quizPassed, 0);
    return {
      id: item.id,
      title: item.title,
      topicsTotal,
      topicsCompleted,
      completionPercent: percent(topicsCompleted, topicsTotal),
      quizTotal,
      quizPassed,
      quizPercent: percent(quizPassed, quizTotal),
      wrongCount: wrongBySeries.get(item.title) || 0,
    };
  });

  const topicsTotal = series.reduce((sum, item) => sum + item.topicsTotal, 0);
  const topicsCompleted = series.reduce((sum, item) => sum + item.topicsCompleted, 0);
  const quizTotal = series.reduce((sum, item) => sum + item.quizTotal, 0);
  const quizPassed = series.reduce((sum, item) => sum + item.quizPassed, 0);

  // 错题清单：到期优先、错得多的靠前，已掌握的排最后
  const wrong: StudyExportWrong[] = [...input.wrong]
    .sort((a, b) => {
      const rank = (item: StudyExportWrongInput) => (item.mastered ? 2 : item.due ? 0 : 1);
      const byRank = rank(a) - rank(b);
      if (byRank !== 0) return byRank;
      if (a.wrongCount !== b.wrongCount) return b.wrongCount - a.wrongCount;
      return b.lastWrongAt - a.lastWrongAt;
    })
    .map(item => ({
      seriesTitle: item.seriesTitle,
      topicTitle: item.topicTitle,
      stem: item.stem,
      wrongCount: item.wrongCount,
      status: item.mastered ? 'mastered' : 'pending',
      due: item.due,
      lastWrongAt: isoOf(item.lastWrongAt),
    }));

  return {
    version: 1,
    generatedAt: isoOf(input.generatedAt),
    generatedAtLocal: localStamp(input.generatedAt),
    study: input.study ? { ...input.study } : null,
    summary: {
      topicsTotal,
      topicsCompleted,
      completionPercent: percent(topicsCompleted, topicsTotal),
      quizTotal,
      quizPassed,
      quizPercent: percent(quizPassed, quizTotal),
      wrongPending: input.wrong.filter(item => !item.mastered).length,
      wrongMastered: input.wrong.filter(item => item.mastered).length,
    },
    series,
    wrong,
  };
}

/** 有没有值得导出的东西：没读过、没答过、也没错题就不用生成文件 */
export function hasStudyData(model: StudyExportModel): boolean {
  return model.summary.topicsCompleted > 0 || model.summary.quizPassed > 0 || model.wrong.length > 0;
}

const cell = (value: string) => (value || '').replace(/\s+/g, ' ').replace(/\|/g, '\\|').trim() || '—';

/** 错题题干：题库被移除时给明确说明，而不是留空 */
const stemCell = (value: string) => (value.trim() ? cell(value) : t('exportDocStemMissing'));

const durationLabel = (seconds: number) => {
  const minutes = Math.round(seconds / 60);
  if (minutes < 60) return tf('reportDurationMinutes', { minutes });
  return tf('reportDurationHours', { hours: Math.floor(minutes / 60), minutes: minutes % 60 });
};

const statusText = (item: StudyExportWrong) => {
  if (item.status === 'mastered') return t('wrongBookMastered');
  return item.due ? t('wrongBookDueToday') : t('wrongBookUpcoming');
};

const tableRow = (cells: string[]) => `| ${cells.join(' | ')} |`;

/** 人可读的 Markdown 报告 */
export function toStudyMarkdown(model: StudyExportModel): string {
  const lines: string[] = [];
  lines.push(`# ${t('exportDocTitle')}`);
  lines.push('');
  lines.push(tf('exportDocGeneratedAt', { time: model.generatedAtLocal }));
  lines.push('');

  lines.push(`## ${t('exportDocSummary')}`);
  lines.push(`- ${tf('exportDocTopics', {
    done: String(model.summary.topicsCompleted),
    total: String(model.summary.topicsTotal),
    percent: String(model.summary.completionPercent),
  })}`);
  lines.push(`- ${tf('exportDocQuiz', {
    passed: String(model.summary.quizPassed),
    total: String(model.summary.quizTotal),
    percent: String(model.summary.quizPercent),
  })}`);
  lines.push(`- ${tf('exportDocWrong', {
    pending: String(model.summary.wrongPending),
    mastered: String(model.summary.wrongMastered),
  })}`);
  if (model.study) {
    lines.push(`- ${tf('exportDocStudy', {
      duration: durationLabel(model.study.totalSeconds),
      days: String(model.study.streak),
    })}`);
  }
  lines.push('');

  lines.push(`## ${t('exportDocSeries')}`);
  lines.push('');
  lines.push(tableRow([t('exportColSeries'), t('exportColCompletion'), t('exportColAccuracy'), t('exportColWrong')]));
  lines.push('| --- | --- | --- | --- |');
  for (const item of model.series) {
    lines.push(tableRow([
      cell(item.title),
      `${item.topicsCompleted} / ${item.topicsTotal}（${item.completionPercent}%）`,
      item.quizTotal > 0 ? `${item.quizPassed} / ${item.quizTotal}（${item.quizPercent}%）` : '—',
      String(item.wrongCount),
    ]));
  }
  lines.push('');

  lines.push(`## ${t('exportDocWrongList')}`);
  lines.push('');
  if (model.wrong.length === 0) {
    lines.push(t('exportDocNoWrong'));
  } else {
    lines.push(tableRow([t('exportColSeries'), t('exportColTopic'), t('exportColStem'), t('exportColTimes'), t('exportColStatus')]));
    lines.push('| --- | --- | --- | --- | --- |');
    for (const item of model.wrong) {
      lines.push(tableRow([
        cell(item.seriesTitle),
        cell(item.topicTitle),
        stemCell(item.stem),
        String(item.wrongCount),
        statusText(item),
      ]));
    }
  }
  lines.push('');
  return lines.join('\n');
}

/** 结构化 JSON（字段与 Markdown 同源，便于后续再处理） */
export function toStudyJson(model: StudyExportModel): string {
  return `${JSON.stringify(model, null, 2)}\n`;
}

/** 文件名带日期；桌面端保存对话框也用它作默认名 */
export function studyExportFileName(format: 'markdown' | 'json', now = Date.now()): string {
  const d = new Date(now);
  const pad = (n: number) => String(n).padStart(2, '0');
  const stamp = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  return `python-you-study-${stamp}.${format === 'markdown' ? 'md' : 'json'}`;
}
