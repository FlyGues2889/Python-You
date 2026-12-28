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
  getStudySummary,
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
  return average === null ? '' : tf('learnSeriesQuizAvg', { score: average });
};

// 右栏概览：整体完成度与测验正确率只算「可标记完成」的主题，参考手册不拉低完成度
const overall = computed(() => {
  let total = 0;
  let done = 0;
  let correct = 0;
  let answered = 0;
  for (const series of seriesList.value) {
    for (const topic of topicsOf(series)) {
      if (topic.kind === 'reference') continue;
      total++;
      if (props.completedTopics?.has(topic.id)) done++;
      const score = getTopicQuizScore(topic.id);
      if (score.answered > 0) {
        correct += score.correct;
        answered += score.total;
      }
    }
  }
  return {
    total,
    done,
    percent: total === 0 ? 0 : Math.round((done / total) * 100),
    quizPercent: answered === 0 ? null : Math.round((correct / answered) * 100),
  };
});

// 连续学习天数：首页每次返回都会重新挂载，挂载时读一次即可
const study = getStudySummary();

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

// 只写非零项，两个都是 0 就不写：空的「0 待复习 · 0 已掌握」只是噪音
const wrongLine = computed(() => {
  const parts: string[] = [];
  if (wrongStats.value.upcoming > 0) parts.push(`${wrongStats.value.upcoming} ${t('wrongBookUpcoming')}`);
  if (wrongStats.value.mastered > 0) parts.push(`${wrongStats.value.mastered} ${t('wrongBookMastered')}`);
  return parts.join(' · ');
});

// 学习报告：进入后整块替换首页内容，返回即复原（不新增路由）
const showReport = ref(false);

const onboarding = ref<OnboardingState>(getOnboardingState());
// 「重看引导」要能把已经走完 / 跳过的人重新拉回引导卡，但不能重置真实进度
const forceOnboarding = ref(false);

const showOnboarding = computed(() =>
  forceOnboarding.value || (!onboarding.value.dismissed && onboarding.value.done < 3));

const onboardingSteps = computed(() => [
  { key: 'pick', done: onboarding.value.picked, label: t('onboardingStepPick') },
  { key: 'read', done: onboarding.value.read, label: t('onboardingStepRead') },
  { key: 'run', done: onboarding.value.ran, label: t('onboardingStepRun') },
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
      <!-- 顶部一行：标题 + 搜索（原欢迎区与搜索、动作行合并，首屏垂直空间优先留给系列） -->
      <header class="home-top">
        <h2 class="home-title">{{ t('learnWelcomeTitle') }}</h2>
        <div class="home-search">
          <m3e-search-bar class="home-search-bar" clearable @clear="searchQuery = ''">
            <span slot="leading" class="material-symbols-rounded">search</span>
            <input slot="input" v-model="searchQuery" :placeholder="t('learnSearchPlaceholder')" />
          </m3e-search-bar>
        </div>
      </header>

      <!-- 首次使用引导：步骤本身是可点条目，走 action-list 而不是自绘按钮 -->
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
          <m3e-action-list variant="segmented" class="onboarding-list home-segmented">
            <m3e-list-action v-for="step in onboardingSteps" :key="step.key" class="onboarding-step"
              :class="{ 'is-done': step.done }" @click="onOnboardingStep(step.key)">
              <span slot="leading" class="material-symbols-rounded step-icon">
                {{ step.done ? 'check_circle' : 'radio_button_unchecked' }}
                </span>
              <span class="step-label">{{ step.label }}</span>
              <span slot="trailing" class="material-symbols-rounded step-go">chevron_right</span>
            </m3e-list-action>
          </m3e-action-list>
        </div>
      </m3e-card>

      <!-- 输入即出结果，清空回到首页正体 -->
      <TutorSearchResults v-if="searchQuery.trim()" class="home-search-results" :query="searchQuery"
        @open-topic="onOpenSearchResult" @close="searchQuery = ''" />

      <div v-else class="home-layout">
        <div class="home-main">
          <!-- 继续上次 + 下一步：两个可点条目，行本身就是动作，不再嵌按钮 -->
          <m3e-action-list variant="segmented" class="continue-list home-segmented">
            <m3e-list-action v-if="resume" class="continue-row" @click="emit('open-series', resume.seriesId)">
              <span slot="leading" class="material-symbols-rounded continue-icon">history</span>
              <span slot="overline" class="continue-label">{{ t('learnResumeLabel') }}</span>
              <TutorialFormattedText :text="resume.topicTitle" />
              <span slot="supporting-text" class="continue-meta">{{ resume.seriesTitle }}</span>
              <m3e-icon-button width="wide" slot="trailing" variant="filled">
                <span class="material-symbols-rounded">arrow_forward</span>
              </m3e-icon-button>
            </m3e-list-action>
            <m3e-list-action v-if="nextStep" class="continue-row" @click="emit('open-topic', { topicId: nextStep.topicId })">
              <span slot="leading" class="material-symbols-rounded continue-icon">route</span>
              <span slot="overline" class="continue-label">{{ t('learnNextStepLabel') }}</span>
              <TutorialFormattedText :text="nextStep.topicTitle" />
              <span slot="supporting-text" class="continue-meta">{{ nextStep.seriesTitle }}</span>
              <m3e-icon-button width="wide" slot="trailing" variant="tonal">
                <span class="material-symbols-rounded">arrow_forward</span>
              </m3e-icon-button>
            </m3e-list-action>

            <m3e-list-action v-if="!resume && !nextStep" disabled>
              <span slot="leading" class="material-symbols-rounded continue-icon">verified</span>
              {{ t('learnNextStepDone') }}
            </m3e-list-action>
          </m3e-action-list>

          <h3 class="home-section-title">{{ t('homeSeriesSection') }}</h3>

          <!-- 系列：整行可点，说明走 title，详情在系列页里 -->
          <m3e-action-list variant="segmented" class="home-series-list home-segmented">
            <m3e-list-action v-for="series in seriesList" :key="series.id" class="series-row"
              :disabled="series.stages.length === 0" :title="series.summary"
              @click="emit('open-series', series.id)">
              <span slot="leading" class="material-symbols-rounded-fill series-icon">{{ series.icon }}</span>
              <span class="series-name">{{ series.title }}</span>

              <span slot="supporting-text" class="series-support">
                <span class="series-meta">{{ tf('learnSeriesStageCount', { count: series.stages.length }) }}</span>
                <template v-if="series.stages.length > 0">
                  <span v-if="seriesCompletable(series)" class="series-meta">
                    {{ tf('learnSeriesProgress', { done: progressMap[series.id].done, total: progressMap[series.id].total }) }}
                  </span>
                  <span v-if="quizAverageLabel(series)" class="series-meta">{{ quizAverageLabel(series) }}</span>
                </template>
                <span v-else class="series-meta">{{ t('learnSeriesPending') }}</span>
              </span>

              <span slot="trailing" class="series-trailing">
                <span v-if="seriesCompletable(series)" class="series-percent">{{ progressMap[series.id].percent }}%</span>
                <span class="material-symbols-rounded series-go">chevron_right</span>
              </span>
            </m3e-list-action>
          </m3e-action-list>
        </div>

        <aside class="home-rail">
          <m3e-action-list variant="segmented" class="rail-links home-segmented"> 
            <m3e-list-item>
              {{ t('homeProgressLabel') }}
              <div class="rail-value">{{ overall.percent }}%</div>
              <div class="rail-sub">{{ tf('learnSeriesProgress', { done: overall.done, total: overall.total }) }}</div>
              <m3e-linear-progress-indicator class="rail-bar" :value="overall.percent">
              </m3e-linear-progress-indicator>
              <div class="rail-foot">
                <span v-if="overall.quizPercent !== null">{{ tf('homeQuizAccuracy', { percent: overall.quizPercent }) }}</span>
                <span v-if="study.streak > 0">{{ tf('homeStreak', { days: study.streak }) }}</span>
              </div>
            </m3e-list-item>

            <m3e-list-action @click="showReport = true">
              <span slot="leading" class="material-symbols-rounded">insights</span>
              {{ t('reportButton') }}
              <span slot="trailing" class="material-symbols-rounded rail-go">chevron_right</span>
            </m3e-list-action>
            
            <m3e-list-action>
              <span slot="leading" class="material-symbols-rounded">history_edu</span>
              {{ t('navWrongBook') }}
              <span slot="supporting-text">
                {{ wrongLine }}
                <span v-if="wrongStats.due > 0" class="rail-badge"> · {{ t('wrongBookDueToday') }} {{ wrongStats.due }}</span>
              </span>
              <span slot="trailing" class="material-symbols-rounded">open_in_new</span>
            </m3e-list-action>

            <m3e-list-action v-if="!showOnboarding" @click="replayOnboarding">
              <span slot="leading" class="material-symbols-rounded">replay</span>
              {{ t('onboardingReplay') }}
              <span slot="trailing" class="material-symbols-rounded">chevron_right</span>
            </m3e-list-action>
          </m3e-action-list>
        </aside>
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
  /* 与文章正文 / 测验页同一套（--bg-color + 1rem + 12px 边距） */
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

/* 顶部：标题与搜索同一行，页面从第一条内容就进入正题 */
.home-top {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: 20px;
}

.home-title {
  margin: 0;
  flex-shrink: 0;
  font-size: 1.375rem;
  font-weight: 800;
  color: var(--text-color);
}

.home-search {
  flex: 1;
  min-width: 0;
  max-width: 460px;
  margin-left: auto;
}

.home-search-bar {
  width: 100%;
}

.onboarding-card {
  margin: 0 0 20px;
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
  gap: 6px;
}

.onboarding-step {
  --m3e-list-item-padding-block: 4px;
}

.step-icon {
  font-size: 1.125rem;
  color: var(--text-tertiary);
}

.onboarding-step.is-done .step-icon {
  color: var(--accent-emerald-text);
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

.step-go {
  font-size: 1.125rem;
  color: var(--text-tertiary);
}

.onboarding-shortcut {
  display: flex;
  align-items: center;
  gap: 6px;
  margin: 2px 4px 0;
  font-size: 0.6875rem;
  color: var(--text-tertiary);
}

.onboarding-shortcut .material-symbols-rounded {
  font-size: 0.875rem;
}

/* 主布局：左「做什么」右「到哪了」，同一 1040px 对齐基准 */
.home-layout {
  display: grid;
  grid-template-columns: minmax(0, 1.9fr) minmax(240px, 1fr);
  gap: 20px;
  align-items: start;
}

.home-main {
  min-width: 0;
}

.home-rail {
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
}

.continue-list {
  margin-bottom: 20px;
}

/* segmented 的默认项底色取 M3E surface，本项目深色主题下与 --bg-color 同值，默认间距又只有 2px，
   看起来就像普通列表；统一覆盖成 surface-color + 6px 间距，四个分段列表才看得出「一块一块」。 */
.home-segmented {
  --m3e-segmented-list-item-container-color: var(--surface-color);
  --m3e-segmented-list-item-disabled-container-color: var(--surface-color);
  /* 圆角交给组件原生：分段变体自己按首/中/末项与容器外角算形状，覆盖只会让它不统一 */
  --m3e-segmented-list-segment-gap: 6px;
  --m3e-list-container-color: transparent;
}

.continue-icon {
  font-size: 1.25rem;
  color: var(--text-tertiary);
}

.continue-label {
  font-size: 0.6875rem;
  font-weight: 600;
  letter-spacing: 0.02em;
  color: var(--text-tertiary);
}

.continue-meta {
  font-size: 0.75rem;
  color: var(--text-tertiary);
}

.home-section-title {
  margin: 0 0 8px;
  /* h3 会走 --font-headings，但这份标签是纯中文，Nunito 无 CJK 会自动回落到黑体 */
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: var(--text-tertiary);
}

.continue-row,
.series-row {
  --m3e-list-item-padding-block: 6px;
}

.series-icon {
  font-size: 1.25rem;
  color: var(--secondary);
}

.series-name {
  font-weight: 600;
}

.series-support {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  flex-wrap: wrap;
}

/* 同一行里用间隔符分开：进度条夹在文字中间会像一条下划线 */
.series-meta + .series-meta::before {
  content: '·';
  margin-right: 6px;
  color: var(--text-tertiary);
}

.series-meta {
  font-size: 0.75rem;
  color: var(--text-tertiary);
  white-space: nowrap;
}

.series-trailing {
  display: flex;
  align-items: center;
  gap: 4px;
}

.series-percent {
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--text-secondary);
  min-width: 2.5em;
  text-align: right;
}

.series-go {
  font-size: 1.125rem;
  color: var(--text-tertiary);
}

/* 右栏 */
.rail-card {
  --m3e-card-container-shape: 1rem;
  --m3e-card-container-color: var(--surface-color);
}

.rail-label {
  font-size: 0.6875rem;
  font-weight: 600;
  color: var(--text-tertiary);
}

.rail-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
}

.rail-badge {
  padding: 1px 8px;
  border-radius: 999px;
  background-color: color-mix(in srgb, var(--primary) 14%, transparent);
  color: var(--primary);
  font-size: 0.6875rem;
  font-weight: 600;
}

.rail-progress {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.rail-value {
  font-family: var(--font-headings);
  font-size: 2rem;
  font-weight: 800;
  line-height: 1.15;
  color: var(--text-color);
}

.rail-sub {
  font-size: 0.75rem;
  color: var(--text-tertiary);
}

.rail-bar {
  margin: 6px 0 2px;
  /* 细轨在 4% 时几乎看不见，加粗到 6px 才能看出「有进度」 */
  --m3e-linear-progress-indicator-thickness: 6px;
}

.rail-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 0.6875rem;
  color: var(--text-tertiary);
}

.rail-wrong {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
}

.rail-btn {
  align-self: flex-start;
}

.rail-go {
  font-size: 1.125rem;
  color: var(--text-tertiary);
}

/* 搜索结果显示区：整幅宽度，避免又回到 48rem 的第三套宽度 */
.home-search-results {
  max-width: none;
  --tutor-search-sticky-top: -32px;
}

@media (max-width: 1100px) {

  /* 窄屏折叠：右栏落到主列下方，顺序是「继续 / 系列 / 概况 / 错题」 */
  .home-layout {
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
  }

  .home-rail {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 12px;
  }
}

@media (max-width: 720px) {
  .home-top {
    flex-direction: column;
    align-items: stretch;
    gap: 12px;
  }

  .home-search {
    max-width: none;
    margin-left: 0;
  }

  .home-title {
    font-size: 1.25rem;
  }

  .rail-value {
    font-size: 1.75rem;
  }
}
</style>
