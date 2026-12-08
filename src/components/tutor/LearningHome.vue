<script setup lang="ts">
import { computed, ref } from 'vue';
import { getSeriesById, getTutorialSeries, type TutorialSeries, type TutorialTopic } from './tutorialData';
import { getTopicQuizScore, getTopicQuiz, getQuizAnswers, loadQuizResults } from './quizData';
import { useI18n } from '../../utils/i18n';
import { safeStorage } from '../../utils/storage';
import {
  isWrongRecordDue,
  loadWrongRecords,
  reconcileWrongBook,
  sortWrongRecordsForReview,
  wrongBookRevision,
  type QuizQuestionType,
  type WrongObservation,
} from '../../utils/wrongBook';
import TutorSearchResults from './TutorSearchResults.vue';
import TutorialFormattedText from './TutorialFormattedText.vue';
import type { TopicTarget } from './searchIndex';

const props = defineProps<{
  /** 已完成主题 id 集合（由 TutorialView 传入，与目录树的进度同源） */
  completedTopics?: Set<string>;
  /** 手机端只读教程：隐藏所有测验入口 */
  mobile?: boolean;
}>();

const emit = defineEmits<{
  (e: 'open-series', seriesId: string): void;
  (e: 'open-quiz-directory', seriesId: string): void;
  (e: 'open-topic', target: TopicTarget): void;
  /** 错题本「重新作答」：直接进入该题所属主题的测验页 */
  (e: 'open-quiz-topic', topicId: string): void;
}>();

const { t, tf } = useI18n();

const seriesList = computed<TutorialSeries[]>(() => getTutorialSeries());

interface SeriesProgress {
  total: number;
  done: number;
  percent: number;
  /** 已作答测验的平均得分（0-100）；该系列还没有任何测验成绩时为 null */
  quizAverage: number | null;
}

const topicsOf = (series: TutorialSeries): TutorialTopic[] => {
  const list: TutorialTopic[] = [];
  for (const stage of series.stages) {
    stage.topics?.forEach(topic => list.push(topic));
    stage.subcategories?.forEach(sub => sub.topics.forEach(topic => list.push(topic)));
  }
  return list;
};

const topicIdsOf = (series: TutorialSeries): string[] => topicsOf(series).map(topic => topic.id);

// 每个系列的进度：完成篇数与测验平均分（与目录树的 FR-6.6 统计口径一致）
const progressOf = (series: TutorialSeries): SeriesProgress => {
  const ids = topicIdsOf(series);
  const done = ids.filter(id => props.completedTopics?.has(id)).length;
  // 与目录树同口径：只把「已作答」的测验计入均分，没做过的题不该按 0 分拉低平均
  const scores = ids.map(id => getTopicQuizScore(id)).filter(score => score.answered > 0);
  const sum = scores.reduce((acc, score) => acc + score.correct / score.total, 0);
  return {
    total: ids.length,
    done,
    percent: ids.length === 0 ? 0 : Math.round((done / ids.length) * 100),
    quizAverage: scores.length === 0 ? null : Math.round((sum / scores.length) * 100),
  };
};

// 只在进入首页时算一遍：首页每次从系列返回都会重新挂载，进度自然是最新的
const progressMap = computed<Record<string, SeriesProgress>>(() => {
  const map: Record<string, SeriesProgress> = {};
  for (const series of seriesList.value) {
    map[series.id] = progressOf(series);
  }
  return map;
});

const quizAverageLabel = (series: TutorialSeries): string => {
  const average = progressMap.value[series.id].quizAverage;
  return average === null ? t('learnSeriesQuizNone') : tf('learnSeriesQuizAvg', { score: average });
};

// 有测验的系列才给「测验」入口（参考手册整册无测验，按钮会指向空目录）
const seriesHasQuiz = (series: TutorialSeries): boolean =>
  topicIdsOf(series).some(id => !!getTopicQuiz(id));

// 「继续上次学习」：最后进入的系列 + 该系列最后读到的文章。
// 回学习首页会把 TutorialView 的 session.seriesId 清空，所以最后系列单独存一份。
const LAST_SERIES_KEY = 'python_you_last_series';
const resume = computed(() => {
  const seriesId = safeStorage.getItem(LAST_SERIES_KEY);
  if (!seriesId) return null;
  const series = getSeriesById(seriesId);
  if (!series || series.stages.length === 0) return null;
  const topics = topicsOf(series);
  const topicId = safeStorage.getItem(`python_you_last_series_topic_${seriesId}`)
    || safeStorage.getItem('python_you_last_tutorial_topic')
    || '';
  const topic = topics.find(t => t.id === topicId) || topics[0];
  if (!topic) return null;
  return { seriesId, seriesTitle: series.title, topicTitle: topic.title };
});

// 有可标完成主题的系列才显示进度条（参考手册整册是查阅材料，标不了完成）
const seriesCompletable = (series: TutorialSeries): boolean =>
  topicsOf(series).some(topic => topic.kind !== 'reference');

interface NextStep {
  seriesId: string;
  seriesTitle: string;
  topicId: string;
  topicTitle: string;
  hasQuiz: boolean;
}

// 下一步建议：优先接上次进入的系列，找第一篇没完成的文章；
// 都读完了就推荐一套还没全对的测验。首页不是只给「继续上次」，而是给出具体下一动作。
const nextStep = computed<NextStep | null>(() => {
  const lastSeriesId = safeStorage.getItem(LAST_SERIES_KEY);
  const ordered = [...seriesList.value].sort((a, b) => {
    if (a.id === lastSeriesId) return -1;
    if (b.id === lastSeriesId) return 1;
    return 0;
  });

  for (const series of ordered) {
    const topic = topicsOf(series).find(item =>
      item.kind !== 'reference' && !props.completedTopics?.has(item.id)
    );
    if (topic) {
      return {
        seriesId: series.id,
        seriesTitle: series.title,
        topicId: topic.id,
        topicTitle: topic.title,
        hasQuiz: !!getTopicQuiz(topic.id),
      };
    }
  }

  for (const series of ordered) {
    const topic = topicsOf(series).find(item => {
      const score = getTopicQuizScore(item.id);
      return score.total > 0 && score.answered > 0 && score.correct < score.total;
    });
    if (topic) {
      return {
        seriesId: series.id,
        seriesTitle: series.title,
        topicId: topic.id,
        topicTitle: topic.title,
        hasQuiz: true,
      };
    }
  }

  return null;
});

// 错题本：入口与复习队列都放在首页内部，不新增路由。
// 内联题只在测验页判定，这里只读 python_you_quiz_results 对账一次，把错题补齐或结清。
const reconcileWrongBookFromResults = () => {
  const results = loadQuizResults();
  const observations: WrongObservation[] = [];
  for (const [topicId, verdicts] of Object.entries(results)) {
    const quiz = getTopicQuiz(topicId);
    if (!quiz) continue; // 题库已移除（插件卸载）：保留既有记录，不按未知题型改写
    const answers = getQuizAnswers(topicId);
    for (const question of quiz.questions) {
      const verdict = verdicts[question.id];
      observations.push({
        topicId,
        questionId: question.id,
        type: question.type,
        verdict: verdict === 'pass' || verdict === 'fail' ? verdict : null,
        // 代码题的作答在编辑器缓冲区里，这里只对比内联题的选项 / 文本
        answer: question.type === 'code' ? undefined : JSON.stringify(answers[question.id] ?? null),
      });
    }
  }
  reconcileWrongBook(observations);
};
reconcileWrongBookFromResults();

const QUESTION_TYPE_LABELS: Record<QuizQuestionType, string> = {
  choice: '单选题',
  multi: '多选题',
  blank: '填空题',
  order: '排序题',
  code: '代码题',
};

interface WrongRow {
  key: string;
  topicId: string;
  topicTitle: string;
  label: string;
  due: boolean;
  meta: string;
}

const wrongExpanded = ref(false);

const topicTitleMap = computed<Record<string, string>>(() => {
  const map: Record<string, string> = {};
  for (const series of seriesList.value) {
    for (const topic of topicsOf(series)) map[topic.id] = topic.title;
  }
  return map;
});

// 复习队列：到期题置顶（sortWrongRecordsForReview 负责），已答对的题移出列表
const wrongRows = computed<WrongRow[]>(() => {
  void wrongBookRevision.value;
  const now = Date.now();
  const rows: WrongRow[] = [];
  for (const record of sortWrongRecordsForReview(loadWrongRecords(), now)) {
    if (record.masteredAt) continue;
    const quiz = getTopicQuiz(record.topicId);
    const index = quiz ? quiz.questions.findIndex(q => q.id === record.questionId) : -1;
    const due = isWrongRecordDue(record, now);
    const days = Math.max(Math.ceil((record.dueAt - now) / 86_400_000), 1);
    rows.push({
      key: `${record.topicId}#${record.questionId}`,
      topicId: record.topicId,
      topicTitle: topicTitleMap.value[record.topicId] || record.topicId,
      label: `${index >= 0 ? `第 ${index + 1} 题` : '题目'} · ${QUESTION_TYPE_LABELS[record.type]}`,
      due,
      meta: `错 ${record.wrongCount} 次 · ${due ? '今天到期' : `${days} 天后复习`}`,
    });
  }
  return rows;
});

const wrongDueCount = computed(() => wrongRows.value.filter(row => row.due).length);
const visibleWrongRows = computed(() => (wrongExpanded.value ? wrongRows.value : wrongRows.value.slice(0, 3)));
const hiddenWrongCount = computed(() => Math.max(wrongRows.value.length - visibleWrongRows.value.length, 0));

// 首页搜索：与教程侧栏共用同一个结果视图（同一份索引），点结果直接进对应主题
const searchQuery = ref('');
const onOpenSearchResult = (target: TopicTarget) => {
  searchQuery.value = '';
  emit('open-topic', target);
};
</script>

<template>
  <m3e-content-pane class="learn-home">
    <div class="home-wrapper">
      <!-- 欢迎区 -->
      <header class="home-hero">
        <span class="material-symbols-rounded-fill home-hero-icon">school</span>
        <h2 class="home-hero-title">{{ t('learnWelcomeTitle') }}</h2>
      </header>


      <!-- 全站搜索：主题 + 各板块的函数 / 方法 / API（与教程侧栏同一份索引） -->
      <div class="home-search">
        <m3e-search-bar class="home-search-bar" clearable @clear="searchQuery = ''">
          <span slot="leading" class="material-symbols-rounded">search</span>
          <input slot="input" v-model="searchQuery" :placeholder="t('learnSearchPlaceholder')" />
        </m3e-search-bar>
      </div>

      <m3e-list class="home-resume-list" variant="segmented">
        <!-- 继续上次学习：直接回到最后进入的系列与文章 -->
        <m3e-list-item v-if="resume" @click="emit('open-series', resume.seriesId)">
          <span slot="leading" class="material-symbols-rounded">history</span>
          <span slot="overline" class="next-label">{{ t('learnResumeLabel') }}</span>
          <TutorialFormattedText :text="resume.topicTitle" />
          <span slot="supporting-text">
            {{ resume.seriesTitle }}
          </span>
          <m3e-button slot="trailing" variant="filled" size="small" @click.stop="emit('open-series', resume.seriesId)">
            {{ t('learnResumeContinue') }}
            <span slot="trailing-icon" class="material-symbols-rounded">arrow_forward</span>
          </m3e-button>
        </m3e-list-item>
        <!-- 下一步建议：按完成度给出下一篇 / 下一组测验 -->
        <m3e-list-item v-if="nextStep">
          <span slot="leading" class="material-symbols-rounded">route</span>
          <span slot="overline" class="next-label">{{ t('learnNextStepLabel') }}</span>
          <TutorialFormattedText :text="nextStep.topicTitle" />
          <span slot="supporting-text">
            {{ nextStep.seriesTitle }}
          </span>
          <m3e-icon-button v-if="nextStep.hasQuiz && !mobile" slot="trailing" variant="outlined" size="small"
            style="margin-right: 8px" @click="emit('open-quiz-directory', nextStep.seriesId)">
            <span class="material-symbols-rounded">fact_check</span>
          </m3e-icon-button>
          <m3e-button slot="trailing" variant="filled" size="small"
            @click="emit('open-topic', { topicId: nextStep.topicId })">
            {{ t('learnNextStepRead') }}
            <span slot="trailing-icon" class="material-symbols-rounded">arrow_forward</span>
          </m3e-button>
        </m3e-list-item>
        <m3e-list-item v-else>
          <span slot="leading" class="material-symbols-rounded">verified</span>
          <span slot="overline" class="next-label">{{ t('learnNextStepLabel') }}</span>
          {{ t('learnNextStepDone') }}
        </m3e-list-item>
      </m3e-list>

      <!-- 错题本：入口 + 复习队列（到期置顶），面板留在首页内部，不新增路由 -->
      <m3e-card v-if="!mobile" variant="outlined" class="wrong-card">
        <div slot="header" class="wrong-head">
          <span class="material-symbols-rounded-fill wrong-icon">history_edu</span>
          <div class="wrong-head-text">
            <div class="card-title">错题本</div>
            <div class="card-meta">
              {{ wrongRows.length === 0 ? '暂无错题'
                : `${wrongRows.length} 道待复习 · 今天到期 ${wrongDueCount} 道` }}
            </div>
          </div>
          <m3e-button v-if="wrongRows.length > 3" variant="text" size="small"
            @click="wrongExpanded = !wrongExpanded">
            {{ wrongExpanded ? '收起' : '展开' }}
            <span slot="trailing-icon" class="material-symbols-rounded">{{ wrongExpanded ? 'expand_less' :
              'expand_more' }}</span>
          </m3e-button>
        </div>

        <div v-if="wrongRows.length > 0" slot="content" class="wrong-list">
          <div v-for="row in visibleWrongRows" :key="row.key" class="wrong-row" :class="{ 'is-due': row.due }">
            <span class="wrong-dot" aria-hidden="true"></span>
            <div class="wrong-text">
              <div class="wrong-label">{{ row.label }}</div>
              <div class="wrong-topic">{{ row.topicTitle }}</div>
            </div>
            <span class="wrong-meta">{{ row.meta }}</span>
            <m3e-button variant="outlined" size="small" @click="emit('open-quiz-topic', row.topicId)">
              重新作答
            </m3e-button>
          </div>
          <button v-if="hiddenWrongCount > 0" class="wrong-more" @click="wrongExpanded = true">
            还有 {{ hiddenWrongCount }} 道待复习
          </button>
        </div>
      </m3e-card>

      <!-- 输入即出结果视图，清空输入回到系列卡片 -->
      <TutorSearchResults v-if="searchQuery.trim()" class="home-search-results" :query="searchQuery"
        @open-topic="onOpenSearchResult" @close="searchQuery = ''" />

      <!-- 系列卡片：简介 + 进度 + 「测验」outlined / 「进入」filled 图标按钮 -->
      <div v-else class="series-grid">
        <m3e-card v-for="series in seriesList" :key="series.id" variant="outlined" class="series-card"
          :class="{ 'is-pending': series.stages.length === 0 }">
          <div slot="header" class="card-head">
            <span class="material-symbols-rounded-fill card-icon">{{ series.icon }}</span>
            <div class="card-head-text">
              <div class="card-title">{{ series.title }}</div>
              <div class="card-meta">{{ tf('learnSeriesStageCount', { count: series.stages.length }) }}</div>
            </div>
          </div>

          <div slot="content" class="card-body">
            <p class="card-summary">{{ series.summary }}</p>

            <div v-if="seriesCompletable(series)" class="card-progress">
              <m3e-linear-progress-indicator class="progress-bar" :value="progressMap[series.id].percent">
              </m3e-linear-progress-indicator>
              <span class="progress-text">
                {{ tf('learnSeriesProgress', { done: progressMap[series.id].done, total: progressMap[series.id].total })
                }}
              </span>
            </div>
          </div>

          <div slot="actions" end class="card-actions">
            <span v-if="series.stages.length === 0" class="card-chip chip-pending">{{ t('learnSeriesPending') }}</span>
            <template v-else>
              <span v-if="seriesHasQuiz(series) && !mobile" class="quiz-avg">{{ quizAverageLabel(series) }}</span>
              <m3e-button v-if="seriesHasQuiz(series) && !mobile" variant="outlined" size="small" :title="t('toggleQuizCatalog')"
                @click="emit('open-quiz-directory', series.id)">
                <span slot="icon" class="material-symbols-rounded">fact_check</span>
                {{ t('quizShort') }}
              </m3e-button>
              <m3e-icon-button variant="tonal" :title="t('learnEnterSeries')" @click="emit('open-series', series.id)">
                <span class="material-symbols-rounded">arrow_forward</span>
              </m3e-icon-button>
            </template>
          </div>
        </m3e-card>
      </div>
    </div>
  </m3e-content-pane>
</template>

<style scoped>
.learn-home {
  flex: 1;
  /* flex item 的 min-width 默认 auto = 内容最小宽度：宽表格/长代码会把它钉在
     最小宽度上，窗口变窄时面板不收缩（与上面的 min-height 同理） */
  min-width: 0;
  min-height: 0;
  height: 100%;
  /* 与文章正文/测验页同一套（--bg-color + 1rem + 12px 边距），
     四个页面共用一块阅读区，切页不该跳色跳圆角 */
  margin: 0 12px 0;
  --m3e-content-pane-container-shape: 1rem;
  --m3e-content-pane-container-color: var(--bg-color);
  --m3e-content-pane-container-padding: 32px;
  user-select: text;
}

.home-wrapper {
  max-width: 1040px;
  margin: 0 auto;
}

.home-hero {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 24px 0 32px;
  text-align: center;
}

.home-hero-icon {
  font-size: 3rem;
  color: var(--secondary);
}

.home-hero-title {
  margin: 0;
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--text-color);
}

/* 首页搜索：宽度对齐欢迎区，结果视图略宽一点便于看说明列 */
.home-search {
  max-width: 40rem;
  margin: 0 auto 20px;
}

/* 继续上次学习 / 下一步建议：列表项与卡片统一使用 surface-1 底色 */
.home-resume-list {
  flex-direction: column;
  max-width: 40rem;
  margin: 0 auto 1rem;
  --m3e-segmented-list-item-container-color: var(--surface-1);
}

/* 继续上次：一张与系列卡片同底色的窄条 */
.home-resume {
  max-width: 40rem;
  margin: 0 auto 16px;
}

.resume-card {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  border-radius: 2rem;
  background-color: var(--surface-color);
}

.resume-icon {
  font-size: 1.25rem;
  color: var(--secondary);
  flex-shrink: 0;
}

.resume-text {
  flex: 1;
  min-width: 0;
}

.resume-label {
  font-size: 0.6875rem;
  font-weight: 600;
  letter-spacing: 0.8px;
  color: var(--text-tertiary);
}

.resume-title {
  font-size: 0.875rem;
  font-weight: 700;
  color: var(--text-color);
}

.resume-topic {
  font-size: 0.8125rem;
  color: var(--text-secondary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.home-next {
  max-width: 52rem;
  margin: 0 auto 16px;
}

.next-card {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  border-radius: 1rem;
  background-color: var(--surface-color);
  border: 1px solid color-mix(in srgb, var(--secondary) 14%, transparent);
}

.next-card.is-done {
  border-color: var(--border-color-muted);
}

.next-icon {
  font-size: 1.25rem;
  color: var(--secondary);
  flex-shrink: 0;
}

.next-text {
  flex: 1;
  min-width: 0;
}

.next-label {
  font-size: 0.6875rem;
  font-weight: 600;
  letter-spacing: 0.8px;
  color: var(--text-tertiary);
}

.next-series {
  font-size: 0.75rem;
  color: var(--text-secondary);
}

.next-topic {
  font-size: 0.875rem;
  font-weight: 700;
  color: var(--text-color);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.next-card.is-done .next-topic {
  font-weight: 500;
  font-size: 0.8125rem;
  white-space: normal;
}

.home-search-results {
  max-width: 48rem;
  margin: 0 auto;
  /* 阅读区的滚动容器有 32px 内边距：吸附条跟着上移，避免条上方漏出滚动的行 */
  --tutor-search-sticky-top: -32px;
}

/* 错题本：与系列卡片同底色、同圆角，宽度对齐「继续上次」栏 */
.wrong-card {
  max-width: 40rem;
  margin: 0 auto 20px;
  --m3e-card-container-shape: 1.5rem;
  --m3e-card-container-color: var(--surface-color);
}

.wrong-head {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 12px;
  width: 100%;
}

.wrong-icon {
  font-size: 1.5rem;
  color: var(--secondary);
  flex-shrink: 0;
}

.wrong-head-text {
  min-width: 0;
  margin-right: auto;
}

.wrong-list {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.wrong-row {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 4px;
  border-radius: 0.75rem;
}

.wrong-row.is-due {
  background-color: color-mix(in srgb, var(--primary) 6%, transparent);
}

.wrong-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  flex-shrink: 0;
  background-color: var(--border-color-muted);
}

.wrong-row.is-due .wrong-dot {
  background-color: var(--primary);
}

.wrong-text {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.wrong-label {
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--text-color);
}

.wrong-topic {
  font-size: 0.75rem;
  color: var(--text-tertiary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.wrong-meta {
  flex-shrink: 0;
  font-size: 0.75rem;
  color: var(--text-secondary);
}

.wrong-more {
  align-self: flex-start;
  margin-top: 4px;
  padding: 4px 6px;
  border: none;
  border-radius: 0.5rem;
  background: none;
  color: var(--primary);
  font-family: inherit;
  font-size: 0.75rem;
  cursor: pointer;
}

.wrong-more:hover {
  background-color: color-mix(in srgb, var(--primary) 8%, transparent);
}

/* 一行三张：容器留够 3×300 + 2×16 的宽度，窄窗口再自动降为两列/一列 */
.series-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 16px;
}

.series-card {
  --m3e-card-container-shape: 2rem;
  /* 底色反取 --surface-color：正文底已是 --bg-color，卡片再取同色就只剩描边 */
  --m3e-card-container-color: var(--surface-color);
}

.series-card.is-pending {
  opacity: 0.6;
}

/* 卡片头部：m3e-card 默认把 header 排成列，这里改回一行 */
.card-head {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 12px;
  width: 100%;
}

.card-icon {
  font-size: 1.5rem;
  color: var(--secondary);
  flex-shrink: 0;
}

.card-head-text {
  min-width: 0;
}

.card-title {
  font-size: 1rem;
  font-weight: 700;
  color: var(--text-color);
}

.card-meta {
  font-size: 0.75rem;
  color: var(--text-tertiary);
  margin-top: 2px;
}

/* 简介长短不一时把进度条压到卡片底部，保证同一行三张卡的进度条对齐 */
.card-body {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding-top: 10px;
}

.card-summary {
  margin: 0;
  font-size: 0.8125rem;
  line-height: 1.65;
  color: var(--text-secondary);
}

.card-progress {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: auto;
  padding-top: 14px;
}

/* 进度条用组件库的 m3e-linear-progress-indicator：厚度、圆角、轨道与活动段配色
   都由它自己的 token 决定，这里只占位（与设置页、标题栏的进度条同一套） */
.progress-bar {
  flex: 1;
  min-width: 0;
}

.progress-text {
  font-size: 0.75rem;
  color: var(--text-tertiary);
  flex-shrink: 0;
}

.card-actions {
  gap: 8px;
}

.quiz-avg {
  font-size: 0.75rem;
  color: var(--text-tertiary);
  margin-right: auto;
}

.card-chip {
  font-size: 0.75rem;
  padding: 2px 10px;
  border-radius: 9999px;
  border: 1px solid var(--border-color-muted);
  color: var(--text-tertiary);
  margin-right: auto;
}
</style>
