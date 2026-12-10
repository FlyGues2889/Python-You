<script setup lang="ts">
import { computed, ref } from 'vue';
import { getSeriesById, getTutorialSeries, type TutorialSeries, type TutorialTopic } from './tutorialData';
import { getTopicQuizScore, getTopicQuiz, getQuizAnswers, loadQuizResults } from './quizData';
import { useI18n } from '../../utils/i18n';
import { safeStorage } from '../../utils/storage';
import {
  getWrongStats,
  reconcileWrongBook,
  wrongBookRevision,
  type WrongObservation,
} from '../../utils/wrongBook';
import TutorSearchResults from './TutorSearchResults.vue';
import TutorialFormattedText from './TutorialFormattedText.vue';
import StudyReport from './StudyReport.vue';
import {
  dismissOnboarding,
  getOnboardingState,
  resetOnboarding,
  type OnboardingState,
} from './studyStats';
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
  /** 错题本「查看全部」：切到独立的错题本分页 */
  (e: 'open-wrongbook'): void;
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

// 预计算每个系列的元信息（有无测验、是否可标记完成），避免模板每次重渲染都 O(n) 遍历
const seriesMetaMap = computed<Record<string, { hasQuiz: boolean; completable: boolean }>>(() => {
  const map: Record<string, { hasQuiz: boolean; completable: boolean }> = {};
  for (const series of seriesList.value) {
    const topics = topicsOf(series);
    map[series.id] = {
      hasQuiz: topics.some(topic => !!getTopicQuiz(topic.id)),
      completable: topics.some(topic => topic.kind !== 'reference'),
    };
  }
  return map;
});

// 有测验的系列才给「测验」入口（参考手册整册无测验，按钮会指向空目录）
const seriesHasQuiz = (series: TutorialSeries): boolean => seriesMetaMap.value[series.id]?.hasQuiz ?? false;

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
const seriesCompletable = (series: TutorialSeries): boolean => seriesMetaMap.value[series.id]?.completable ?? false;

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

// 错题本只留概览：列表、筛选、复习都在独立分页里（查看全部 → 错题本页）
const wrongStats = computed(() => {
  void wrongBookRevision.value;
  return getWrongStats();
});

// 学习报告：进入后整块替换首页内容，返回即复原（不新增路由）
const showReport = ref(false);

const onboarding = ref<OnboardingState>(getOnboardingState());
// 「重看引导」要能把已经走完 / 跳过的人重新拉回引导卡，但不能重置真实进度
const forceOnboarding = ref(false);

const showOnboarding = computed(() =>
  forceOnboarding.value || (!onboarding.value.dismissed && onboarding.value.done < 3));

const onboardingSteps = computed(() => [
  { key: 'pick', done: onboarding.value.picked, label: t('onboardingStepPick'), hint: t('onboardingStepPickHint') },
  { key: 'read', done: onboarding.value.read, label: t('onboardingStepRead'), hint: t('onboardingStepReadHint') },
  { key: 'run', done: onboarding.value.ran, label: t('onboardingStepRun'), hint: t('onboardingStepRunHint') },
]);

const firstSeriesId = computed(() => seriesList.value.find(series => series.stages.length > 0)?.id || '');

const firstTopicId = computed(() => {
  const series = seriesList.value.find(item => item.stages.length > 0);
  if (!series) return '';
  return topicsOf(series).find(topic => topic.kind !== 'reference')?.id || '';
});

// 引导链路的每一步都落到真实位置：选系列 → 打开系列，读文章 / 跑示例 → 打开第一篇
const onOnboardingStep = (key: string) => {
  if (key === 'pick' && firstSeriesId.value) emit('open-series', firstSeriesId.value);
  else if (firstTopicId.value) emit('open-topic', { topicId: firstTopicId.value });
};

const skipOnboarding = () => {
  dismissOnboarding();
  forceOnboarding.value = false;
  onboarding.value = getOnboardingState();
};

const replayOnboarding = () => {
  resetOnboarding();
  forceOnboarding.value = true;
  onboarding.value = getOnboardingState();
};

// 首页搜索：与教程侧栏共用同一个结果视图（同一份索引），点结果直接进对应主题
const searchQuery = ref('');
const onOpenSearchResult = (target: TopicTarget) => {
  searchQuery.value = '';
  emit('open-topic', target);
};
</script>

<template>
  <m3e-content-pane class="learn-home">
    <StudyReport v-if="showReport" @back="showReport = false" />
    <div v-else class="home-wrapper">
      <!-- 欢迎区 -->
      <header class="home-hero">
        <span class="material-symbols-rounded-fill home-hero-icon">school</span>
        <h2 class="home-hero-title">{{ t('learnWelcomeTitle') }}</h2>
      </header>

      <!-- 首次使用引导：三步都能点，进度取自真实学习记录；可跳过，跳过之后仍能重看 -->
      <m3e-card v-if="showOnboarding" variant="outlined" class="onboarding-card">
        <div slot="header" class="onboarding-head">
          <span class="material-symbols-rounded-fill onboarding-icon">rocket_launch</span>
          <div class="onboarding-head-text">
            <div class="card-title">{{ t('onboardingTitle') }}</div>
            <div class="card-meta">{{ tf('onboardingProgress', { done: onboarding.done }) }}</div>
          </div>
          <m3e-button variant="text" size="small" @click="skipOnboarding">{{ t('onboardingSkip') }}</m3e-button>
        </div>
        <div slot="content" class="onboarding-body">
          <button v-for="step in onboardingSteps" :key="step.key" type="button" class="onboarding-step"
            :class="{ 'is-done': step.done }" @click="onOnboardingStep(step.key)">
            <span class="material-symbols-rounded step-icon">{{ step.done ? 'check_circle' : 'radio_button_unchecked'
              }}</span>
            <span class="step-text">
              <span class="step-label">{{ step.label }}</span>
              <span class="step-hint">{{ step.hint }}</span>
            </span>
            <span class="material-symbols-rounded step-go">chevron_right</span>
          </button>
          <p class="onboarding-shortcut">
            <span class="material-symbols-rounded">keyboard</span>
            {{ t('onboardingShortcut') }}
          </p>
        </div>
      </m3e-card>

      <!-- 首页动作：学习报告；引导被跳过后从这里重看 -->
      <div class="home-actions">
        <m3e-button v-if="!showOnboarding" variant="text" size="small" @click="replayOnboarding">
          <span slot="icon" class="material-symbols-rounded">replay</span>
          {{ t('onboardingReplay') }}
        </m3e-button>
        <m3e-button variant="outlined" size="small" @click="showReport = true">
          <span slot="icon" class="material-symbols-rounded">insights</span>
          {{ t('reportButton') }}
        </m3e-button>
      </div>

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

      <!-- 错题本概览：明细、筛选与复习都在独立分页里 -->
      <m3e-card v-if="!mobile" variant="outlined" class="wrong-card">
        <div slot="header" class="wrong-head">
          <span class="material-symbols-rounded-fill wrong-icon">history_edu</span>
          <div class="wrong-head-text">
            <div class="card-title">{{ t('navWrongBook') }}</div>
            <div class="card-meta">
              {{ wrongStats.total === 0
                ? t('wrongBookEmpty')
                : `${wrongStats.due} ${t('wrongBookDueToday')} · ${wrongStats.upcoming} ${t('wrongBookUpcoming')}` }}
            </div>
          </div>
          <m3e-button variant="outlined" size="small" @click="emit('open-wrongbook')">
            {{ t('wrongBookViewAll') }}
            <span slot="trailing-icon" class="material-symbols-rounded">arrow_forward</span>
          </m3e-button>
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

/* 错题本：与系列卡片同底色、同圆角，宽度对齐「继续上次」栏 */.wrong-card {
  max-width: 40rem;
  margin: 0 auto 20px;
  --m3e-card-container-shape: 1.5rem;
  --m3e-card-container-color: var(--surface-color);
}

/* 首次引导：与错题本卡同宽，步骤整行可点 */
.onboarding-card {
  max-width: 40rem;
  margin: 0 auto 12px;
  --m3e-card-container-shape: 1.5rem;
  --m3e-card-container-color: var(--surface-color);
}

.onboarding-head {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 12px;
  width: 100%;
}

.onboarding-icon {
  font-size: 1.5rem;
  color: var(--primary);
  flex-shrink: 0;
}

.onboarding-head-text {
  min-width: 0;
  margin-right: auto;
}

.onboarding-body {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.onboarding-step {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 8px;
  border: none;
  border-radius: 0.75rem;
  background: transparent;
  text-align: left;
  font-family: inherit;
  cursor: pointer;
  transition: background-color var(--motion-effects-fast);
}

.onboarding-step:hover {
  background-color: color-mix(in srgb, var(--secondary) 8%, transparent);
}

.step-icon {
  font-size: 1.125rem;
  color: var(--text-tertiary);
  flex-shrink: 0;
}

.onboarding-step.is-done .step-icon {
  color: var(--accent-emerald-text);
}

.step-text {
  display: flex;
  flex-direction: column;
  gap: 1px;
  min-width: 0;
  flex: 1;
}

.step-label {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--text-color);
}

.onboarding-step.is-done .step-label {
  color: var(--text-secondary);
  text-decoration: line-through;
}

.step-hint {
  font-size: 0.75rem;
  color: var(--text-tertiary);
}

.step-go {
  font-size: 1.125rem;
  color: var(--text-tertiary);
  flex-shrink: 0;
}

.onboarding-shortcut {
  display: flex;
  align-items: center;
  gap: 6px;
  margin: 6px 8px 0;
  font-size: 0.6875rem;
  color: var(--text-tertiary);
}

.onboarding-shortcut .material-symbols-rounded {
  font-size: 0.875rem;
}

.home-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  max-width: 40rem;
  margin: 0 auto 8px;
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
