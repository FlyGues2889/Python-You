<script setup lang="ts">
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue';
import TutorialTree from './TutorialTree.vue';
import TutorialContent from './TutorialContent.vue';
import QuizDirectory from './QuizDirectory.vue';
import QuizView from './QuizView.vue';
import LearningHome from './LearningHome.vue';
import { type TutorialTopic, type TutorialSeries, getSeriesById, getSeriesByTopicId } from './tutorialData';
import type { TopicTarget } from './searchIndex';
import { getTopicQuizScore } from './quizData';
import { markStudyTime } from './studyStats';
import { safeStorage } from '../../utils/storage';
import { useI18n } from '../../utils/i18n';

const props = defineProps<{
  activeTopicIdProp?: string;
  /** 已解析的代码主题（跟随设置；透传给文章正文的代码块） */
  codeTheme?: string;
  /** 网页端手机：只读教程，目录改为抽屉，隐藏打开编辑器与测验入口 */
  mobile?: boolean;
  /** 当前是否为暗色外观（手机端顶栏主题按钮用） */
  dark?: boolean;
}>();

const emit = defineEmits<{
  (e: 'load-code-to-editor', payload: { code: string; topicId: string; topicTitle: string; isQuiz?: boolean; questionId?: string; expectedOutput?: string; question?: string; hint?: string }): void;
  (e: 'contextmenu-tutorial', event: MouseEvent): void;
  (e: 'update-active-topic', topicId: string): void;
  (e: 'open-editor-pane'): void;
  (e: 'toggle-theme'): void;
  /** 学习首页错题本概览的「查看全部」：由 App 切到独立的错题本分页 */
  (e: 'open-wrongbook'): void;
  /** 复习会话结束：App 负责回错题本并提示本轮成绩 */
  (e: 'review-finished', payload: { total: number; passed: number }): void;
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
  /** 停在首页：此时 seriesId 为 null，但要压住「自动回到上次文章」的兜底 */
  home?: boolean;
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
      // 首页没有系列：先认这条，否则会被 last_topic 兜底拉回某篇文章
      if (parsed?.home === true) {
        return { seriesId: null, mode: 'article', topicId: parsed.topicId || '', home: true };
      }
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

// 外部传入的主题（编辑器返回 / 分栏切换）可能属于另一个系列：以它为准，避免
// 恢复出旧系列后正文回退到该系列第一篇
const propSeries = props.activeTopicIdProp
  ? getSeriesByTopicId(props.activeTopicIdProp)
  : undefined;

const savedTopicId = safeStorage.getItem('python_you_last_tutorial_topic');
const activeTopicId = ref(
  props.activeTopicIdProp
  || (restoredSeries && topicIdsOf(restoredSeries).includes(session.topicId) ? session.topicId : '')
  || savedTopicId
  || 'p1_home'
);
const isTreeCollapsed = ref(!!props.mobile);

// 搜索结果命中的小节 / 表格行：打开文章后由 TutorialContent 滚动过去。
// nonce 保证连续点同一条（主题没变）也能重新触发定位。
const searchTarget = ref<(TopicTarget & { nonce: number }) | null>(null);
let searchTargetNonce = 0;

// 从测验里搜索跳到文章时记下原来的测验：文章页给出「返回测验」入口，
// 避免搜一个 API 就把做到一半的测验丢掉。
const pendingQuizReturn = ref('');

// 系列：null = 学习首页（欢迎 + 系列卡片），选定后进入该系列的文章/测验视图
// 会话里明确停在首页时，首页优先于「外部传入的主题」与「上次系列」
const startAtHome = session.home === true && !props.mobile;
const activeSeriesId = ref<string | null>(
  startAtHome ? null : (propSeries?.id ?? restoredSeries?.id ?? null)
);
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
  viewHistory.value = [];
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
  // 主题条目只打开文章；正文/API 条目带定位信息（正文条目至少带命中词）
  searchTarget.value = target.sectionIndex === undefined && !target.term
    ? null
    : { ...target, nonce: ++searchTargetNonce };
};

// 学习首页卡片上的「测验」按钮：先进入该系列，再切到它的测验目录
const openQuizDirectory = (seriesId: string) => {
  if (props.mobile) return;
  if (activeSeriesId.value) pushHistory();
  openSeries(seriesId);
  if (activeSeriesId.value !== seriesId) return;
  quizTopicId.value = activeTopicId.value;
  pendingQuizReturn.value = '';
  viewMode.value = 'quiz-directory';
  refreshQuizStats();
};

// 侧栏「测验」视图切换：打开当前系列的测验目录
const openCurrentQuizDirectory = () => {
  if (props.mobile) return;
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
  if (!newVal) return;
  // 外部主题可能来自另一个系列（编辑器返回 / 分栏切换）：连带切换系列，
  // 否则 activeTopicId 在旧系列里找不到，正文会回退到该系列第一篇
  const series = getSeriesByTopicId(newVal);
  if (series && series.id !== activeSeriesId.value) {
    activeSeriesId.value = series.id;
    // 主题已经换到另一个系列：先落回文章视图，外部若要打开测验会紧接着再切过去
    viewMode.value = 'article';
    quizTopicId.value = '';
  }
  activeTopicId.value = newVal;
});

// 供外部（编辑器返回）一次性调用：直接打开对应教程的测验界面
// 供外部（编辑器返回 / 错题本复习会话）一次性调用：直接打开对应教程的测验界面
const openQuizExternally = (topicId: string, questionIds?: string[]) => {
  if (props.mobile) return;
  openQuiz(topicId, questionIds);
};

defineExpose({ openQuizExternally });

// 学习时长/连续天数：只统计本视图可见的时间。按「开始计时 → 结算」累计，
// 切标签、失焦、卸载时都把已过秒数结算掉，不会像固定步长那样每次丢掉半分钟。
const FLUSH_MS = 30_000;
let heartbeatTimer: number | undefined;
let activeSince = 0;

const flushStudyTime = () => {
  if (!activeSince) return;
  const seconds = Math.round((Date.now() - activeSince) / 1000);
  activeSince = 0;
  if (seconds > 0) markStudyTime(seconds);
};

const resumeStudyClock = () => {
  if (document.visibilityState === 'hidden') {
    flushStudyTime();
    return;
  }
  if (!activeSince) activeSince = Date.now();
};

onMounted(() => {
  markStudyTime(0); // 当天只要进过学习页就记一天，时长从 0 开始累积
  activeSince = Date.now();
  heartbeatTimer = window.setInterval(flushStudyTime, FLUSH_MS);
  document.addEventListener('visibilitychange', resumeStudyClock);
  window.addEventListener('blur', flushStudyTime);
  window.addEventListener('focus', resumeStudyClock);
});

onBeforeUnmount(() => {
  flushStudyTime();
  if (heartbeatTimer !== undefined) window.clearInterval(heartbeatTimer);
  heartbeatTimer = undefined;
  document.removeEventListener('visibilitychange', resumeStudyClock);
  window.removeEventListener('blur', flushStudyTime);
  window.removeEventListener('focus', resumeStudyClock);
});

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
const viewMode = ref<ViewMode>(props.mobile ? 'article' : session.mode);
const quizTopicId = ref(!props.mobile && session.mode !== 'article' ? session.topicId : '');
// 复习会话的题目子集；null = 整卷测验
const externalQuestionIds = ref<string[] | null>(null);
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
    home: activeSeriesId.value === null,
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

// ---- 视图历史：文章 / 测验目录 / 测验之间统一用「返回上一步」 ----
const viewHistory = ref<TutorialSession[]>([]);

const captureSession = (): TutorialSession => ({
  seriesId: activeSeriesId.value,
  mode: viewMode.value,
  topicId: viewMode.value === 'article' ? activeTopicId.value : quizTopicId.value,
});

const pushHistory = () => {
  if (!activeSeriesId.value) return;
  const current = captureSession();
  const last = viewHistory.value[viewHistory.value.length - 1];
  if (last && last.seriesId === current.seriesId && last.mode === current.mode && last.topicId === current.topicId) {
    return;
  }
  viewHistory.value.push(current);
  if (viewHistory.value.length > 50) viewHistory.value.shift();
};

const applySession = (state: TutorialSession) => {
  const series = state.seriesId ? getSeriesById(state.seriesId) : undefined;
  if (series) activeSeriesId.value = series.id;
  if (state.topicId) {
    activeTopicId.value = state.topicId;
    safeStorage.setItem('python_you_last_tutorial_topic', state.topicId);
    emit('update-active-topic', state.topicId);
  }
  if (state.mode !== 'article') quizTopicId.value = state.topicId;
  viewMode.value = state.mode;
  searchTarget.value = null;
  pendingQuizReturn.value = '';
  refreshQuizStats();
};

const goBack = () => {
  const previous = viewHistory.value.pop();
  if (previous) {
    applySession(previous);
    return;
  }
  // 没有历史时：测验/目录回所属文章，文章回学习首页
  if (viewMode.value !== 'article') {
    backToArticle();
  } else {
    backToHome();
  }
};

const requestOpenSeries = (seriesId: string) => {
  if (!seriesId || seriesId === activeSeriesId.value) return;
  if (viewMode.value !== 'article' && !window.confirm(t('confirmLeaveQuiz'))) return;
  pushHistory();
  openSeries(seriesId);
};

const handleSelectTopic = (topicId: string) => {
  // 普通目录/上一节下一节跳转不带定位，清掉上一次搜索留下的小节目标
  if (topicId !== activeTopicId.value || viewMode.value !== 'article') pushHistory();
  searchTarget.value = null;
  activeTopicId.value = topicId;
  viewMode.value = 'article';
  isTreeCollapsed.value = !!props.mobile;
  safeStorage.setItem('python_you_last_tutorial_topic', topicId);
  emit('update-active-topic', topicId);
};

// questionIds 只在复习会话里传：不传即普通整卷测验，行为与原先一致
const openQuiz = (topicId: string, questionIds?: string[]) => {
  if (props.mobile) return;
  pushHistory();
  // 测验和所属文章保持同一位置：从测验返回时才知道该回哪一篇
  if (topicId) {
    quizTopicId.value = topicId;
    activeTopicId.value = topicId;
    safeStorage.setItem('python_you_last_tutorial_topic', topicId);
    emit('update-active-topic', topicId);
  }
  pendingQuizReturn.value = '';
  externalQuestionIds.value = questionIds && questionIds.length > 0 ? [...questionIds] : null;
  viewMode.value = 'quiz';
  refreshQuizStats();
};

// 从测验 / 测验目录返回时，回到测验所属的那篇文章（而不是进入测验前的那篇）
const backToArticle = () => {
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
  if (props.mobile) return;
  const topicId = pendingQuizReturn.value;
  if (!topicId) return;
  pendingQuizReturn.value = '';
  openQuiz(topicId);
};

const handleLoadCode = (payload: { code: string; topicId: string; topicTitle: string; isQuiz?: boolean; questionId?: string; expectedOutput?: string; question?: string; hint?: string }) => {
  emit('load-code-to-editor', payload);
};
</script>

<template>
  <div class="tutorial-main-view" :class="{ 'is-mobile': mobile }">
    <!-- 手机端顶栏：目录按钮 + 品牌 + 亮暗切换（沿用原教程站的标题样式） -->
    <header v-if="mobile" class="tutorial-mobile-topbar">
      <m3e-icon-button size="small" variant="standard"
        :title="isTreeCollapsed ? t('tutorialExpandCatalog') : t('tutorialCollapseCatalog')"
        @click="isTreeCollapsed = !isTreeCollapsed">
        <span class="material-symbols-rounded">menu</span>
      </m3e-icon-button>
      <div class="tutorial-mobile-brand">Python You <em>{{ t('tutorialBrand') }}</em></div>
      <m3e-icon-button size="small" variant="standard" :title="dark ? t('themeLight') : t('themeDark')"
        @click="emit('toggle-theme')">
        <span class="material-symbols-rounded">{{ dark ? 'light_mode' : 'dark_mode' }}</span>
      </m3e-icon-button>
    </header>

    <div class="tutorial-body">
      <!-- 学习首页：欢迎 + 文章系列卡片（默认进入） -->
      <LearningHome
        v-if="!activeSeriesId"
        :completed-topics="completedTopics"
        :mobile="mobile"
        @open-series="openSeries"
        @open-quiz-directory="openQuizDirectory"
        @open-topic="openTopicFromSearch"
        @open-wrongbook="emit('open-wrongbook')"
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
          :mobile="mobile"
          @select-topic="handleSelectTopic"
          @open-topic="openTopicFromSearch"
          @open-quiz="openQuiz"
          @open-quiz-directory="openCurrentQuizDirectory"
          @select-series="requestOpenSeries"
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
          :mobile="mobile"
          back-mode="home"
          @select-topic="handleSelectTopic"
          @load-code-to-editor="handleLoadCode"
          @toggle-completed="toggleCompleted(activeTopicId)"
          @open-quiz="openQuiz(activeTopicId)"
          @return-to-quiz="resumeQuiz"
          @contextmenu-tutorial="e => emit('contextmenu-tutorial', e)"
          @back-to-home="backToHome"
          @back="goBack"
        />

        <!-- Right Quiz Directory -->
        <QuizDirectory
          v-else-if="!mobile && viewMode === 'quiz-directory'"
          :stages="seriesStages"
          :series-title="seriesTitle"
          :series-id="activeSeriesId || ''"
          :active-topic-id="quizTopicId"
          @open-quiz="openQuiz"
          @back="goBack"
          @back-to-tutorial="backToArticle"
          @back-to-home="backToHome"
        />

        <!-- Right Quiz View -->
        <QuizView
          v-else-if="!mobile"
          :topic-id="quizTopicId"
          :stages="seriesStages"
          :series-title="seriesTitle"
          :question-ids="externalQuestionIds || undefined"
          @back="goBack"
          @back-to-tutorial="backToArticle"
          @back-to-home="backToHome"
          @load-code-to-editor="handleLoadCode"
          @results-changed="refreshQuizStats"
          @next-topic="handleSelectTopic"
          @review-finished="payload => emit('review-finished', payload)"
        />
      </template>

      <div v-if="mobile && !isTreeCollapsed" class="tutorial-tree-backdrop" @click="isTreeCollapsed = true"></div>

      <div v-if="!mobile" class="tutorial-open-split-fab-wrap">
        <m3e-fab class="tutorial-open-split-fab" size="small" variant="secondary-container" extended
          :title="viewMode === 'article' ? t('openTutorialPane') : t('openQuizPane')" @click="emit('open-editor-pane')">
          <span class="material-symbols-rounded">open_in_new</span>
          <span slot="label">{{ viewMode === 'article' ? t('openTutorialPane') : t('openQuizPane') }}</span>
        </m3e-fab>
      </div>
    </div>
  </div>
</template>

<style scoped>
.tutorial-main-view {
  /* 底部由状态栏收边，各面板不再保留 12px 底边距；右侧 12px 外边距由面板各自保留 */
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  overflow: hidden;
  position: relative;
  background-color: var(--surface-color);
}

.tutorial-body {
  flex: 1;
  min-height: 0;
  width: 100%;
  display: flex;
  position: relative;
  overflow: hidden;
}

/* 手机端顶栏：沿用原教程站的菜单 + 品牌 + 主题切换 */
.tutorial-mobile-topbar {
  height: 48px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 0 8px;
  background-color: var(--surface-color);
  border-bottom: 1px solid color-mix(in srgb, var(--outline) 18%, transparent);
  z-index: 40;
}

.tutorial-mobile-brand {
  font-family: var(--font-headings);
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--text-color);
  white-space: nowrap;
}

.tutorial-mobile-brand em {
  font-style: normal;
  color: var(--primary);
}

.tutorial-open-split-fab-wrap {
  position: fixed;
  right: 24px;
  /* 位于回到顶部 FAB 下方，贴近正文面板底部（状态栏 + 12px 内缩） */
  bottom: calc(var(--statusbar-height, 26px) + 12px);
  z-index: 7;
  display: flex;
}

/* 学习页同时有「打开教程/测验分栏」和「回到顶部」两个 FAB：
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

/* 手机端：目录改为覆盖式抽屉，正文占满宽度 */
.tutorial-main-view.is-mobile :deep(.tutorial-tree-container) {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  z-index: 30;
  width: min(300px, 86vw);
  min-width: min(300px, 86vw);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.28);
}

.tutorial-main-view.is-mobile :deep(.tutorial-tree-container.is-collapsed) {
  width: 0;
  min-width: 0;
  box-shadow: none;
}

.tutorial-main-view.is-mobile :deep(.tree-collapse-toggle) {
  display: none;
}

/* 手机端只保留「回到顶部」一个 FAB */
.tutorial-main-view.is-mobile :deep(.locate-fab),
.tutorial-main-view.is-mobile :deep(.tutorial-toc-fab) {
  display: none;
}

/* 网页端窄窗口（<1200，桌面端窗口最小 1200 不会命中）：目录入口由左侧教程树和
   顶栏菜单承担，正文里再挂一个「目录」FAB 是重复入口 */
@media (max-width: 1199.98px) {
  .tutorial-main-view :deep(.tutorial-toc-fab) {
    display: none;
  }
}

.tutorial-main-view.is-mobile :deep(.tutorial-run-btn),
.tutorial-main-view.is-mobile :deep(.code-question-actions) {
  display: none;
}

.tutorial-tree-backdrop {
  position: absolute;
  inset: 0;
  z-index: 25;
  background-color: rgba(0, 0, 0, 0.42);
}

/* 手机端阅读区贴边全宽：圆角要连同 shadow 内的 shape 一起归零，
   否则 m3e-content-pane 仍是 1rem 圆角，抽屉遮罩的直角矩形会把这四个角切掉 */
.tutorial-main-view.is-mobile :deep(.tutorial-content-view),
.tutorial-main-view.is-mobile :deep(.learn-home),
.tutorial-main-view.is-mobile :deep(.quiz-directory) {
  margin: 0;
  border-radius: 0;
  --m3e-content-pane-container-shape: 0;
  --m3e-content-pane-container-padding: 16px;
}

/* 学习首页与测验目录沿用同一套纸面：窄屏下必须和正文一样贴边 + 16px 内边距，
   否则三页切换时文字距窗口边缘会在 16 与 44 之间跳 */
@media (max-width: 839.98px) {
  .tutorial-main-view :deep(.tutorial-content-view),
  .tutorial-main-view :deep(.learn-home),
  .tutorial-main-view :deep(.quiz-directory) {
    margin: 0;
    border-radius: 0;
    --m3e-content-pane-container-shape: 0;
    --m3e-content-pane-container-padding: 16px;
  }
}
</style>
