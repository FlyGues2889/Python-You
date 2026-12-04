<script setup lang="ts">
import { ref, computed, watch } from 'vue';
import TutorialTree from './TutorialTree.vue';
import TutorialContent from './TutorialContent.vue';
import QuizDirectory from './QuizDirectory.vue';
import QuizView from './QuizView.vue';
import LearningHome from './LearningHome.vue';
import { type TutorialTopic, type TutorialSeries, getSeriesById, getSeriesByTopicId } from './tutorialData';
import type { TopicTarget } from './searchIndex';
import { getTopicQuizScore } from './quizData';
import { safeStorage } from '../../utils/storage';
import { useI18n } from '../../utils/i18n';

const props = defineProps<{
  activeTopicIdProp?: string;
  /** 已解析的代码主题（跟随设置；透传给文章正文的代码块） */
  codeTheme?: string;
}>();

const emit = defineEmits<{
  (e: 'load-code-to-editor', payload: { code: string; topicId: string; topicTitle: string; isQuiz?: boolean; questionId?: string; expectedOutput?: string }): void;
  (e: 'contextmenu-tutorial', event: MouseEvent): void;
  (e: 'update-active-topic', topicId: string): void;
  (e: 'open-editor-pane'): void;
}>();

const { t } = useI18n();

type ViewMode = 'article' | 'quiz-directory' | 'quiz';

// 上次离开教程时的位置（系列 / 视图 / 题目）：教程视图在切换 tab 时会被整体卸载，
// 没有这份记录就会掉回学习首页，把阅读进度丢掉
const SESSION_KEY = 'python_you_tutorial_session';
const lastTopicKeyFor = (seriesId: string) => `python_you_last_series_topic_${seriesId}`;
const LAST_SERIES_KEY = 'python_you_last_series';

interface TutorialSession {
  seriesId: string | null;
  mode: ViewMode;
  /** 文章视图下的当前文章；测验视图下是测验所属的那篇 */
  topicId: string;
}

const topicIdsOf = (series: TutorialSeries): string[] => {
  const ids: string[] = [];
  for (const stage of series.stages) {
    stage.topics?.forEach(topic => ids.push(topic.id));
    stage.subcategories?.forEach(sub => sub.topics.forEach(topic => ids.push(topic.id)));
  }
  return ids;
};

const firstTopicIdOf = (series: TutorialSeries): string | null => {
  for (const stage of series.stages) {
    const topic = stage.topics?.[0] || stage.subcategories?.[0]?.topics[0];
    if (topic) return topic.id;
  }
  return null;
};

// 该系列最后一次读到的那篇；没读过或那篇已不存在时退回第一篇
const resumeTopicIdOf = (series: TutorialSeries): string | null => {
  const remembered = safeStorage.getItem(lastTopicKeyFor(series.id));
  if (remembered && topicIdsOf(series).includes(remembered)) return remembered;
  return firstTopicIdOf(series);
};

const readSession = (): TutorialSession => {
  try {
    const raw = safeStorage.getItem(SESSION_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as TutorialSession;
      const series = parsed.seriesId ? getSeriesById(parsed.seriesId) : undefined;
      if (series && series.stages.length > 0) {
        return {
          seriesId: series.id,
          mode: parsed.mode === 'quiz-directory' || parsed.mode === 'quiz' ? parsed.mode : 'article',
          topicId: parsed.topicId,
        };
      }
    }
  } catch {}
  return { seriesId: null, mode: 'article', topicId: '' };
};

const session = readSession();
const restoredSeries = session.seriesId ? getSeriesById(session.seriesId) : undefined;

const savedTopicId = safeStorage.getItem('python_you_last_tutorial_topic');
const activeTopicId = ref(
  props.activeTopicIdProp
  || (restoredSeries && topicIdsOf(restoredSeries).includes(session.topicId) ? session.topicId : '')
  || savedTopicId
  || 'p1_home'
);
const isTreeCollapsed = ref(false);

// 搜索结果命中的小节 / 表格行：打开文章后由 TutorialContent 滚动过去。
// nonce 保证连续点同一条（主题没变）也能重新触发定位。
const searchTarget = ref<(TopicTarget & { nonce: number }) | null>(null);
let searchTargetNonce = 0;

// 从测验里搜索跳到文章时记下原来的测验：文章页给出「返回测验」入口，
// 避免搜一个 API 就把做到一半的测验丢掉。
const pendingQuizReturn = ref('');

// 系列：null = 学习首页（欢迎 + 系列卡片），选定后进入该系列的文章/测验视图
const activeSeriesId = ref<string | null>(restoredSeries?.id ?? null);
const activeSeries = computed(() => getSeriesById(activeSeriesId.value));
const seriesStages = computed(() => activeSeries.value?.stages || []);
const seriesTitle = computed(() => activeSeries.value?.title || '');

const openSeries = (seriesId: string) => {
  const series = getSeriesById(seriesId);
  // 尚未编写内容的系列不进入（列表里也标记为「内容整理中」）
  if (!series || series.stages.length === 0) return;
  activeSeriesId.value = seriesId;
  viewMode.value = 'article';
  searchTarget.value = null;
  pendingQuizReturn.value = '';
  // 回到该系列上次读到的那篇；第一次进入才从第一篇开始
  const topicId = resumeTopicIdOf(series);
  if (topicId) {
    activeTopicId.value = topicId;
    safeStorage.setItem('python_you_last_tutorial_topic', topicId);
    emit('update-active-topic', topicId);
  }
};

const backToHome = () => {
  activeSeriesId.value = null;
  // 回首页就退出测验视图，否则再次进入系列会先闪一下上次的测验界面
  viewMode.value = 'article';
  searchTarget.value = null;
  pendingQuizReturn.value = '';
};

// 搜索结果：查到主题所属系列后进入该系列并打开这篇（跨系列搜索用）；
// API 条目还带小节/行下标，正文会滚动到对应表格行
const openTopicFromSearch = (target: TopicTarget) => {
  const series = getSeriesByTopicId(target.topicId);
  if (!series) return;
  // 在测验里搜索：记下正在做的测验，文章页顶部给一个返回入口
  if (viewMode.value !== 'article' && quizTopicId.value) {
    pendingQuizReturn.value = quizTopicId.value;
  }
  activeSeriesId.value = series.id;
  handleSelectTopic(target.topicId);
  // 主题条目只打开文章；API 条目才带小节/行下标，需要定位
  searchTarget.value = target.sectionIndex === undefined
    ? null
    : { ...target, nonce: ++searchTargetNonce };
};

// 学习首页卡片上的「测验」按钮：先进入该系列，再切到它的测验目录
const openQuizDirectory = (seriesId: string) => {
  openSeries(seriesId);
  if (activeSeriesId.value !== seriesId) return;
  quizTopicId.value = activeTopicId.value;
  pendingQuizReturn.value = '';
  viewMode.value = 'quiz-directory';
  refreshQuizStats();
};

// 侧栏「测验」视图切换：打开当前系列的测验目录
const openCurrentQuizDirectory = () => {
  if (!activeSeriesId.value) return;
  openQuizDirectory(activeSeriesId.value);
};

const COMPLETED_KEY = 'python_you_completed_topics';
const completedTopics = ref<Set<string>>(new Set());

const loadCompleted = () => {
  try {
    const raw = safeStorage.getItem(COMPLETED_KEY);
    if (raw) {
      const arr = JSON.parse(raw);
      if (Array.isArray(arr)) completedTopics.value = new Set(arr);
    }
  } catch {}
};
loadCompleted();

const toggleCompleted = (topicId: string) => {
  if (completedTopics.value.has(topicId)) {
    completedTopics.value.delete(topicId);
  } else {
    completedTopics.value.add(topicId);
  }
  safeStorage.setItem(COMPLETED_KEY, JSON.stringify(Array.from(completedTopics.value)));
};

watch(() => props.activeTopicIdProp, (newVal) => {
  if (newVal) {
    activeTopicId.value = newVal;
  }
});

// 供外部（编辑器返回）一次性调用：直接打开对应教程的测验界面
const openQuizExternally = (topicId: string) => {
  openQuiz(topicId);
};

defineExpose({ openQuizExternally });

// 记录最后进入的系列：回学习首页后仍能给出「继续上次学习」入口
watch(activeSeriesId, (seriesId) => {
  if (seriesId) safeStorage.setItem(LAST_SERIES_KEY, seriesId);
}, { immediate: true });

watch(activeTopicId, (newTopicId) => {
  if (!newTopicId) return;
  safeStorage.setItem('python_you_last_tutorial_topic', newTopicId);
  // 按系列各记一份，这样从学习首页重新进入某个系列能接着上次那篇看
  if (activeSeriesId.value) {
    safeStorage.setItem(lastTopicKeyFor(activeSeriesId.value), newTopicId);
  }
});

const allTopics = computed(() => {
  const topics: TutorialTopic[] = [];
  for (const stage of seriesStages.value) {
    if (stage.topics) {
      topics.push(...stage.topics);
    }
    if (stage.subcategories) {
      for (const sub of stage.subcategories) {
        if (sub.topics) {
          topics.push(...sub.topics);
        }
      }
    }
  }
  return topics;
});

const currentTopic = computed<TutorialTopic>(() => {
  const found = allTopics.value.find(t => t.id === activeTopicId.value);
  if (found) return found;
  return allTopics.value[0];
});

// ---- Quiz view state ----
const viewMode = ref<ViewMode>(session.mode);
const quizTopicId = ref(session.mode === 'article' ? '' : session.topicId);
const quizRefreshTick = ref(0);

// 离开文章去测验时清掉定位目标：回到文章应恢复阅读位置，而不是再跳一次搜索命中项
watch(viewMode, (mode) => {
  if (mode !== 'article') searchTarget.value = null;
});

// 位置一变就落盘：教程视图被卸载（切 tab）后靠它恢复
watch([activeSeriesId, viewMode, () => activeTopicId.value, quizTopicId], () => {
  const payload: TutorialSession = {
    seriesId: activeSeriesId.value,
    mode: viewMode.value,
    topicId: viewMode.value === 'article' ? activeTopicId.value : quizTopicId.value,
  };
  safeStorage.setItem(SESSION_KEY, JSON.stringify(payload));
}, { immediate: true });

const quizStats = computed<Record<string, { correct: number; total: number }>>(() => {
  void quizRefreshTick.value;
  const stats: Record<string, { correct: number; total: number }> = {};
  for (const topic of allTopics.value) {
    const score = getTopicQuizScore(topic.id);
    // 只收「已作答」的测验：没做过的题按 0 分计入会拉低均分，
    // 与工具提示「已作答测验的平均得分」不符（学习首页的系列卡片同此口径）
    if (score.answered > 0) {
      stats[topic.id] = { correct: score.correct, total: score.total };
    }
  }
  return stats;
});

const refreshQuizStats = () => {
  quizRefreshTick.value++;
  loadCompleted();
};

const handleSelectTopic = (topicId: string) => {
  // 普通目录/上一节下一节跳转不带定位，清掉上一次搜索留下的小节目标
  searchTarget.value = null;
  activeTopicId.value = topicId;
  viewMode.value = 'article';
  isTreeCollapsed.value = false;
  safeStorage.setItem('python_you_last_tutorial_topic', topicId);
  emit('update-active-topic', topicId);
};

const openQuiz = (topicId: string) => {
  // 测验和所属文章保持同一位置：从测验返回时才知道该回哪一篇
  if (topicId) {
    quizTopicId.value = topicId;
    activeTopicId.value = topicId;
    safeStorage.setItem('python_you_last_tutorial_topic', topicId);
    emit('update-active-topic', topicId);
  }
  pendingQuizReturn.value = '';
  viewMode.value = 'quiz';
  refreshQuizStats();
};

const backToArticle = () => {
  // 从测验 / 测验目录返回时，回到测验所属的那篇文章（而不是进入测验前的那篇）
  if (quizTopicId.value) {
    activeTopicId.value = quizTopicId.value;
    safeStorage.setItem('python_you_last_tutorial_topic', quizTopicId.value);
    emit('update-active-topic', quizTopicId.value);
  }
  viewMode.value = 'article';
  refreshQuizStats();
};

// 文章页「返回测验」：回到搜索前正在做的那道测验
const resumeQuiz = () => {
  const topicId = pendingQuizReturn.value;
  if (!topicId) return;
  pendingQuizReturn.value = '';
  openQuiz(topicId);
};

const handleLoadCode = (payload: { code: string; topicId: string; topicTitle: string; isQuiz?: boolean; questionId?: string; expectedOutput?: string }) => {
  emit('load-code-to-editor', payload);
};
</script>

<template>
  <div class="tutorial-main-view">
    <!-- 学习首页：欢迎 + 文章系列卡片（默认进入） -->
    <LearningHome
      v-if="!activeSeriesId"
      :completed-topics="completedTopics"
      @open-series="openSeries"
      @open-quiz-directory="openQuizDirectory"
      @open-topic="openTopicFromSearch"
    />

    <template v-else>
      <!-- Left Tree Navigation -->
      <!-- 文章与测验共用同一栏：顶部切换视图，不再整栏替换；做题时侧栏列出本系列的测验 -->
      <TutorialTree
        :active-topic-id="viewMode === 'article' ? activeTopicId : quizTopicId"
        :collapsed="isTreeCollapsed"
        :completed-topics="completedTopics"
        :quiz-stats="quizStats"
        :stages="seriesStages"
        :series-id="activeSeriesId || ''"
        :mode="viewMode === 'article' ? 'article' : 'quiz'"
        @select-topic="handleSelectTopic"
        @open-topic="openTopicFromSearch"
        @open-quiz="openQuiz"
        @open-quiz-directory="openCurrentQuizDirectory"
        @select-series="openSeries"
        @toggle-collapse="isTreeCollapsed = !isTreeCollapsed"
        @back-to-tutorial="backToArticle"
      />

      <!-- Right Article Content -->
      <TutorialContent
        v-if="viewMode === 'article'"
        :topic="currentTopic"
        :is-completed="completedTopics.has(activeTopicId)"
        :stages="seriesStages"
        :series-title="seriesTitle"
        :code-theme="codeTheme"
        :search-target="searchTarget"
        :return-to-quiz-topic-id="pendingQuizReturn"
        @select-topic="handleSelectTopic"
        @load-code-to-editor="handleLoadCode"
        @toggle-completed="toggleCompleted(activeTopicId)"
        @open-quiz="openQuiz(activeTopicId)"
        @return-to-quiz="resumeQuiz"
        @contextmenu-tutorial="e => emit('contextmenu-tutorial', e)"
        @back-to-home="backToHome"
      />

      <!-- Right Quiz Directory -->
      <QuizDirectory
        v-else-if="viewMode === 'quiz-directory'"
        :stages="seriesStages"
        :series-title="seriesTitle"
        :series-id="activeSeriesId || ''"
        :active-topic-id="quizTopicId"
        @open-quiz="openQuiz"
        @back-to-tutorial="backToArticle"
        @back-to-home="backToHome"
      />

      <!-- Right Quiz View -->
      <QuizView
        v-else
        :topic-id="quizTopicId"
        :stages="seriesStages"
        :series-title="seriesTitle"
        @back-to-tutorial="backToArticle"
        @back-to-home="backToHome"
        @load-code-to-editor="handleLoadCode"
        @results-changed="refreshQuizStats"
        @next-topic="handleSelectTopic"
      />
    </template>

    <div class="tutorial-open-split-fab-wrap">
      <m3e-fab class="tutorial-open-split-fab" size="small" variant="secondary-container" extended
        :title="t('openTutorialPane')" @click="emit('open-editor-pane')">
        <span slot="icon" class="material-symbols-rounded">splitscreen_right</span>
        <span slot="label">{{ t('openTutorialPane') }}</span>
      </m3e-fab>
    </div>
  </div>
</template>

<style scoped>
.tutorial-main-view {
  /* 底部由状态栏收边，各面板不再保留 12px 底边距；右侧 12px 外边距由面板各自保留 */
  display: flex;
  width: 100%;
  height: 100%;
  overflow: hidden;
  position: relative;
  background-color: var(--surface-color);
}

.tutorial-open-split-fab-wrap {
  position: fixed;
  right: 24px;
  /* 位于回到顶部 FAB 下方，贴近正文面板底部（状态栏 + 12px 内缩） */
  bottom: calc(var(--statusbar-height, 26px) + 12px);
  z-index: 7;
  display: flex;
}

/* 学习页同时有「打开教程分栏」和「回到顶部」两个 FAB：
   打开分栏在下，回到顶部在上，间距 8px */
.tutorial-main-view :deep(.tutorial-back-to-top) {
  bottom: calc(var(--statusbar-height, 26px) + 12px + 36px + 8px);
}

.tutorial-open-split-fab {
  --m3e-fab-small-icon-size: 18px;
  --m3e-fab-small-label-text-font-size: 0.75rem;
  --m3e-fab-small-container-height: 36px;
  --m3e-fab-small-leading-space: 12px;
  --m3e-fab-small-trailing-space: 14px;
  --m3e-fab-small-icon-label-space: 6px;
}
</style>
