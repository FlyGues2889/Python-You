<script setup lang="ts">
import { ref, computed, watch, nextTick, onMounted } from 'vue';
import EmptyState from '../selfComponents/emptyState.vue';
import { getTutorialSeries, type TutorialSeries, type TutorialStage, type TutorialTopic } from './tutorialData';
import { getTopicQuiz, getTopicQuizScore, type QuizScore } from './quizData';
import { useI18n } from '../../utils/i18n';
import { useScrollbarWidthVar } from '../../utils/scrollbarGutter';
import TutorSearchResults from './TutorSearchResults.vue';
import type { TopicTarget } from './searchIndex';

const { t, tf } = useI18n();

// 树列表的滚动容器（用于把当前主题滚进视野，见 scrollToActiveTopic）
const treeListRef = ref<HTMLElement | null>(null);

useScrollbarWidthVar(treeListRef, '--tree-scrollbar-width');

const props = defineProps<{
  activeTopicId: string;
  collapsed?: boolean;
  completedTopics?: Set<string>;
  quizStats?: Record<string, { correct: number; total: number }>;
  /** 当前系列下的阶段（由 TutorialView 传入，目录只展示该系列） */
  stages?: TutorialStage[];
  /** 当前系列 id：顶部下拉框用来标记选中项 */
  seriesId?: string;
  /** 'quiz' = 侧栏改列该系列的测验目录（做题时用），默认列文章目录 */
  mode?: 'article' | 'quiz';
  /** 手机端只读教程：隐藏测验视图切换与测验入口 */
  mobile?: boolean;
}>();

const emit = defineEmits<{
  (e: 'select-topic', topicId: string): void;
  /** 搜索结果：带上小节/表格行位置，打开后由正文滚动到对应条目 */
  (e: 'open-topic', target: TopicTarget): void;
  (e: 'open-quiz', topicId: string): void;
  /** 顶部「测验」视图切换：打开本系列的测验目录 */
  (e: 'open-quiz-directory'): void;
  /** 顶部下拉框：切换到另一个板块（系列） */
  (e: 'select-series', seriesId: string): void;
  (e: 'toggle-collapse'): void;
  (e: 'back-to-tutorial'): void;
}>();

const isQuizMode = computed(() => props.mode === 'quiz');

const quizDone = (topicId: string): boolean => {
  const stat = props.quizStats?.[topicId];
  return !!stat && stat.total > 0 && stat.correct === stat.total;
};

const stages = computed<TutorialStage[]>(() => props.stages || []);

// 顶部的板块选择：列出所有已有内容的系列（未编写内容的系列不出现）
const seriesOptions = computed<TutorialSeries[]>(() =>
  getTutorialSeries().filter(series => series.stages.length > 0)
);

const onSeriesSelect = (e: Event) => {
  const seriesId = (e.target as HTMLElement & { value?: string }).value;
  if (!seriesId || seriesId === props.seriesId) return;
  emit('select-series', seriesId);
};

// FR-6.6 全局学习进度：课程主题总数 / 已完成数（数据由父级传入，仅统计仍在目录中的主题）
const allTopicIds = computed(() => {
  const ids: string[] = [];
  for (const stage of stages.value) {
    stage.topics?.forEach(topic => ids.push(topic.id));
    stage.subcategories?.forEach(sub => sub.topics?.forEach(topic => ids.push(topic.id)));
  }
  return ids;
});

const completedCount = computed(() =>
  allTopicIds.value.filter(id => props.completedTopics?.has(id)).length
);

// 测验平均分：已作答测验得分的算术平均；无成绩时为 null（显示占位文案）
const quizAverage = computed<number | null>(() => {
  const stats = Object.values(props.quizStats || {}).filter(s => s.total > 0);
  if (stats.length === 0) return null;
  const sum = stats.reduce((acc, s) => acc + s.correct / s.total, 0);
  return Math.round((sum / stats.length) * 100);
});

// ---- 测验目录模式（做题时侧栏列出该系列的测验）----

const getScore = (topicId: string): QuizScore => {
  void props.quizStats; // 成绩由父级传入，父级刷新后这里跟着重算
  return getTopicQuizScore(topicId);
};

// 参考手册没有测验，不列入；整段都没有测验的阶段也不出现（与测验目录页同口径）
const quizStages = computed(() =>
  stages.value
    .map(stage => {
      const withQuiz = (topics?: TutorialTopic[]) =>
        (topics || []).filter(topic => topic.kind !== 'reference');
      const rows: TutorialTopic[] = withQuiz(stage.topics);
      stage.subcategories?.forEach(sub => rows.push(...withQuiz(sub.topics)));
      return { stage, rows };
    })
    .filter(item => item.rows.length > 0)
);

// 已全部答对的测验数（侧栏「测验已通过 x/y」）
const quizPassedCount = computed(() =>
  quizStages.value.reduce((acc, { rows }) =>
    acc + rows.filter(topic => {
      const score = getScore(topic.id);
      return score.total > 0 && score.correct === score.total;
    }).length, 0)
);

const quizTotalCount = computed(() =>
  quizStages.value.reduce((acc, { rows }) => acc + rows.length, 0)
);

// 文章目录行尾的测验入口：只给真正有题目的主题显示
const quizTopicIds = computed(() => {
  const ids = new Set<string>();
  for (const stage of stages.value) {
    for (const topic of stage.topics || []) {
      if (getTopicQuiz(topic.id)) ids.add(topic.id);
    }
    for (const sub of stage.subcategories || []) {
      for (const topic of sub.topics) {
        if (getTopicQuiz(topic.id)) ids.add(topic.id);
      }
    }
  }
  return ids;
});

// 本系列至少有一道课后测验，才显示「文章 / 测验」切换
const hasQuizzes = computed(() => quizTopicIds.value.size > 0);

const switchView = (view: 'article' | 'quiz') => {
  // 搜索视图占据整个列表区，此时切到测验没有意义，也会把结果挤掉
  if (view === 'quiz' && isSearching.value) return;
  if (view === 'article' && isQuizMode.value) {
    emit('back-to-tutorial');
  } else if (view === 'quiz' && !isQuizMode.value) {
    emit('open-quiz-directory');
  }
};

// 单选按钮组：点已选中项会取消选中，强制恢复当前项，保持始终有一项选中
const onViewChange = (e: Event) => {
  const btn = e.target as HTMLElement & { selected?: boolean };
  const view = btn.dataset.view as 'article' | 'quiz' | undefined;
  if (!view) return;
  if (!btn.selected) {
    btn.selected = view === 'quiz' ? isQuizMode.value : !isQuizMode.value;
    return;
  }
  switchView(view);
};

// 本系列有没有「可标完成」的主题（参考手册整册 kind: 'reference'，不标完成）
const hasCompletableTopics = computed(() =>
  stages.value.some(stage => stageTopicsOf(stage).some(topic => topic.kind !== 'reference'))
);

const openQuiz = (topicId: string) => {
  if (getScore(topicId).total === 0) return;
  emit('open-quiz', topicId);
};

// 搜索结果里选中一条：清空输入回到目录（搜索视图只在输入时占据列表区），再跳到该主题
const searchQuery = ref('');
const searchInputRef = ref<HTMLInputElement | null>(null);

// 进入某个系列时把焦点放到搜索框：用户的下一步通常是找一篇或查一个 API
onMounted(() => {
  nextTick(() => searchInputRef.value?.focus());
});

// 搜索期间禁用「测验」切换：列表区已被结果占满，切过去看不到测验内容
const isSearching = computed(() => searchQuery.value.trim().length > 0);

const onOpenSearchResult = (target: TopicTarget) => {
  searchQuery.value = '';
  emit('open-topic', target);
};

// 阶段/子分类的展开状态。
// 只记录用户「折叠过」的那些（collapsed*），默认值算出来 —— 以前写死 stage1/stage2/cmd_help，
// 换成多系列后别的系列阶段 id 是 db_stage1 / sp_stage1 …，落不进那张表，进任何系列都是全折叠。
const collapsedStages = ref<Record<string, boolean>>({});
const collapsedSubs = ref<Record<string, boolean>>({});

const stageTopicsOf = (stage: TutorialStage): TutorialTopic[] => {
  const topics = [...(stage.topics || [])];
  for (const sub of stage.subcategories || []) topics.push(...sub.topics);
  return topics;
};

// 默认展开：系列的前两个阶段，以及整段都是参考手册的阶段（平铺的查阅条目，展开更好找）
const stageOpenByDefault = (stageId: string): boolean => {
  const index = stages.value.findIndex(stage => stage.id === stageId);
  if (index < 0) return false;
  if (index < 2) return true;
  const topics = stageTopicsOf(stages.value[index]);
  return topics.length > 0 && topics.every(topic => topic.kind === 'reference');
};

const isStageOpen = (stageId: string): boolean => {
  if (searchQuery.value) return true;
  const collapsed = collapsedStages.value[stageId];
  return collapsed === undefined ? stageOpenByDefault(stageId) : !collapsed;
};

const isSubOpen = (subId: string): boolean =>
  !!searchQuery.value || !collapsedSubs.value[subId];

// 展开状态由组件内部先切换；事件回来时只在和当前折叠状态不一致时同步，
// 避免搜索/定位触发的程序化展开被当成一次用户点击再翻回去。
const onStageOpening = (stageId: string) => {
  if (isSearching.value) return;
  if (!isStageOpen(stageId)) collapsedStages.value[stageId] = false;
};

const onStageClosing = (stageId: string) => {
  if (isSearching.value) return;
  if (isStageOpen(stageId)) collapsedStages.value[stageId] = true;
};

const onSubOpening = (subId: string) => {
  if (isSearching.value) return;
  if (!isSubOpen(subId)) collapsedSubs.value[subId] = false;
};

const onSubClosing = (subId: string) => {
  if (isSearching.value) return;
  if (isSubOpen(subId)) collapsedSubs.value[subId] = true;
};

// Locate active topic in catalog
const scrollToActiveTopic = () => {
  if (!props.activeTopicId) return;

  // Ensure stage and subcategory containing activeTopicId are expanded
  for (const stage of stages.value) {
    if (stage.topics?.some(t => t.id === props.activeTopicId)) {
      collapsedStages.value[stage.id] = false;
    }
    if (stage.subcategories) {
      for (const sub of stage.subcategories) {
        if (sub.topics?.some(t => t.id === props.activeTopicId)) {
          collapsedStages.value[stage.id] = false;
          collapsedSubs.value[sub.id] = false;
        }
      }
    }
  }

  nextTick(() => {
    setTimeout(() => {
      const sc = treeListRef.value;
      const activeEl = sc?.querySelector<HTMLElement>('.topic-item.is-active');
      if (!activeEl || !sc) return;
      // 只滚侧栏自己的滚动容器：scrollIntoView 会连带滚动所有可滚动祖先（含
      // overflow:hidden 的布局容器），把整块视图顶上去、裁掉面板上圆角
      const delta = activeEl.getBoundingClientRect().top - sc.getBoundingClientRect().top;
      sc.scrollTo({
        top: sc.scrollTop + delta - (sc.clientHeight - activeEl.clientHeight) / 2,
        behavior: 'smooth'
      });
    }, 80);
  });
};

watch(
  () => props.activeTopicId,
  (newId) => {
    if (newId) {
      scrollToActiveTopic();
    }
  },
  { immediate: true }
);

watch(
  () => props.collapsed,
  (isCollapsed) => {
    if (!isCollapsed) {
      scrollToActiveTopic();
    }
  }
);

// Search filter logic
const filteredStages = computed(() => {
  if (!searchQuery.value.trim()) {
    return stages.value;
  }
  const q = searchQuery.value.toLowerCase().trim();

  return stages.value.map(stage => {
    let matchedTopics: TutorialTopic[] = [];
    if (stage.topics) {
      matchedTopics = stage.topics.filter(
        t => t.title.toLowerCase().includes(q) || t.summary.toLowerCase().includes(q)
      );
    }

    let matchedSubs: { id: string; title: string; topics: TutorialTopic[] }[] = [];
    if (stage.subcategories) {
      matchedSubs = stage.subcategories.map(sub => ({
        ...sub,
        topics: sub.topics.filter(
          t => t.title.toLowerCase().includes(q) || t.summary.toLowerCase().includes(q)
        )
      })).filter(sub => sub.topics.length > 0 || sub.title.toLowerCase().includes(q));
    }

    const stageTitleMatches = stage.title.toLowerCase().includes(q);

    if (stageTitleMatches || matchedTopics.length > 0 || matchedSubs.length > 0) {
      return {
        ...stage,
        topics: stageTitleMatches ? stage.topics : matchedTopics,
        subcategories: stageTitleMatches ? stage.subcategories : matchedSubs
      };
    }
    return null;
  }).filter(Boolean) as TutorialStage[];
});
</script>

<template>
  <div class="tutorial-tree-container" :class="{ 'is-collapsed': collapsed }">
    <!-- Collapse Toggle Button -->
    <div class="tree-collapse-toggle" :title="collapsed ? t('tutorialExpandCatalog') : t('tutorialCollapseCatalog')">
      <m3e-icon-button size="extra-small" @click="emit('toggle-collapse')"  width="narrow">
        <span class="material-symbols-rounded-fill">{{ collapsed ? 'chevron_right' : 'chevron_left' }}</span>
      </m3e-icon-button>
    </div>

    <div v-if="!collapsed" class="tree-content">
      <!-- Header：板块下拉框（切换后进入该系列上次读到的文章）。
           不放「学习」那一级：侧栏只有 280px，长系列名（如「爬虫和数据分析」）再加一级
           就会被挤掉半截；首页入口在正文与测验页各自的面包屑里都有，不缺这一处。
           测验目录入口已移到学习首页的系列卡片上，这里不再重复放置。 -->
      <div class="tree-header">
        {{ t('tutorUrl') }}
        <m3e-select class="series-select density-3" :value="seriesId || ''" @change="onSeriesSelect">
          <m3e-option v-for="series in seriesOptions" :key="series.id" :value="series.id"
            :selected="series.id === seriesId">{{ series.title }}</m3e-option>
        </m3e-select>
      </div>

      <!-- Search Input -->
      <div class="search-box">
        <m3e-search-bar class="tree-search-bar" clearable @clear="searchQuery = ''">
          <span slot="leading" class="material-symbols-rounded">search</span>
          <input ref="searchInputRef" slot="input" v-model="searchQuery" :placeholder="t('tutorialSearchPlaceholder')" />
        </m3e-search-bar>
      </div>

      <m3e-button-group v-if="hasQuizzes && !mobile" variant="connected" size="small" class="view-switch density-2">
        <m3e-button toggle variant="tonal" shape="square" size="small" data-view="article"
          :selected="!isQuizMode" @change="onViewChange">
          <span class="material-symbols-rounded" slot="icon">article</span>
          {{ t('viewArticles') }}
        </m3e-button>
        <m3e-button toggle variant="tonal" shape="square" size="small" data-view="quiz"
          :selected="isQuizMode" :disabled="isSearching" @change="onViewChange">
          <span class="material-symbols-rounded" slot="icon">fact_check</span>
          {{ t('quizShort')}}
          </m3e-button>
      </m3e-button-group>

      <!-- Tree Items List -->
      <div ref="treeListRef" class="tree-nodes-scroll">
        <!-- 搜索视图：文章与测验视图里都优先显示，输入即列命中（函数 / 方法 / API 与主题） -->
        <TutorSearchResults v-if="searchQuery.trim()" :query="searchQuery" @open-topic="onOpenSearchResult"
          @close="searchQuery = ''" />

        <m3e-action-list v-else class="tree-action-list">
          <!-- 测验目录：做题时侧栏列本系列的测验（点一行直接换题） -->
          <template v-if="isQuizMode">
            <m3e-expandable-list-item v-for="({ stage, rows }) in quizStages" :key="stage.id" class="stage-item"
              :open="isStageOpen(stage.id)" @opening="onStageOpening(stage.id)"
              @closing="onStageClosing(stage.id)">
              <span slot="leading" class="material-symbols-rounded-fill">folder</span>
              <span class="stage-title-text">{{ stage.title }}</span>

              <div slot="items" class="topic-items">
                <m3e-list-action v-for="topic in rows" :key="topic.id" class="topic-item"
                  :class="{ 'is-active': activeTopicId === topic.id }"
                  :disabled="getScore(topic.id).total === 0" @click="openQuiz(topic.id)">
                  <span slot="leading" class="material-symbols-rounded">fact_check</span>
                  <span class="topic-title-text">{{ topic.title }}</span>
                  <span slot="trailing" class="quiz-score-chip"
                    :class="{ 'chip-none': getScore(topic.id).total === 0, 'chip-done': getScore(topic.id).total > 0 && getScore(topic.id).correct === getScore(topic.id).total }">
                    <template v-if="getScore(topic.id).total === 0">{{ t('scoreNone') }}</template>
                    <template v-else>
                      <span v-if="getScore(topic.id).correct === getScore(topic.id).total"
                        class="material-symbols-rounded chip-icon">check_circle</span>
                      {{ getScore(topic.id).correct }}/{{ getScore(topic.id).total }}
                    </template>
                  </span>
                </m3e-list-action>
              </div>
            </m3e-expandable-list-item>

            <EmptyState v-if="quizStages.length === 0" icon="search_off" :text="t('noTutorialMatch')" />
          </template>

          <!-- 文章目录 -->
          <template v-else>
            <m3e-expandable-list-item v-for="stage in filteredStages" :key="stage.id" class="stage-item"
              :open="isStageOpen(stage.id)" @opening="onStageOpening(stage.id)"
              @closing="onStageClosing(stage.id)">
              <span slot="leading" class="material-symbols-rounded-fill">folder</span>
              <span class="stage-title-text">{{ stage.title }}</span>

              <div slot="items" class="topic-items">
                <!-- Stage Level Topics -->
                <m3e-list-action v-for="topic in stage.topics" :key="topic.id" class="topic-item"
                  :class="{ 'is-active': activeTopicId === topic.id }" @click="emit('select-topic', topic.id)">
                  <span slot="leading"
                    :class="activeTopicId === topic.id ? 'material-symbols-rounded-fill' : 'material-symbols-rounded'">article</span>
                  <span class="topic-title-text">{{ topic.title }}</span>
                  <div v-if="completedTopics?.has(topic.id) || (quizTopicIds.has(topic.id) && !mobile)" slot="trailing"
                    class="topic-trailing">
                    <span v-if="completedTopics?.has(topic.id)"
                      class="material-symbols-rounded completed-check">check_circle</span>
                    <button v-if="quizTopicIds.has(topic.id) && !mobile" type="button" class="quiz-entry-btn"
                      :class="{ 'is-done': quizDone(topic.id) }"
                      :title="quizDone(topic.id) ? t('quizDoneTitle') : t('completeQuizTitle')"
                      :aria-label="quizDone(topic.id) ? t('quizDoneTitle') : t('completeQuizTitle')"
                      @click.stop.prevent="openQuiz(topic.id)" @keydown.stop>
                      <span :class="quizDone(topic.id) ? 'material-symbols-rounded-fill' : 'material-symbols-rounded'">{{ quizDone(topic.id) ? 'done_all' : 'quiz' }}</span>
                    </button>
                  </div>
                </m3e-list-action>

                <!-- Subcategories (e.g. Matplotlib) -->
                <m3e-expandable-list-item v-for="sub in stage.subcategories" :key="sub.id" class="subcat-item"
                  :open="isSubOpen(sub.id)" @opening="onSubOpening(sub.id)" @closing="onSubClosing(sub.id)">
                  <span slot="leading" class="material-symbols-rounded-fill">folder_special</span>
                  <span class="subcat-title-text">{{ sub.title }}</span>

                  <div slot="items" class="topic-items">
                    <m3e-list-action v-for="topic in sub.topics" :key="topic.id" class="topic-item"
                      :class="{ 'is-active': activeTopicId === topic.id }"
                      @click="emit('select-topic', topic.id)">
                      <span slot="leading"
                        :class="activeTopicId === topic.id ? 'material-symbols-rounded-fill' : 'material-symbols-rounded'">article</span>
                      <span class="topic-title-text">{{ topic.title }}</span>
                      <div v-if="completedTopics?.has(topic.id) || (quizTopicIds.has(topic.id) && !mobile)" slot="trailing"
                        class="topic-trailing">
                        <span v-if="completedTopics?.has(topic.id)"
                          class="material-symbols-rounded completed-check">check_circle</span>
                        <button v-if="quizTopicIds.has(topic.id) && !mobile" type="button" class="quiz-entry-btn"
                          :class="{ 'is-done': quizDone(topic.id) }"
                          :title="quizDone(topic.id) ? t('quizDoneTitle') : t('completeQuizTitle')"
                          :aria-label="quizDone(topic.id) ? t('quizDoneTitle') : t('completeQuizTitle')"
                          @click.stop.prevent="openQuiz(topic.id)" @keydown.stop>
                          <span class="material-symbols-rounded">{{ quizDone(topic.id) ? 'done_all' : 'quiz' }}</span>
                        </button>
                      </div>
                    </m3e-list-action>
                  </div>
                </m3e-expandable-list-item>
              </div>
            </m3e-expandable-list-item>

            <EmptyState v-if="filteredStages.length === 0" icon="search_off" :text="t('noTutorialMatch')" />
          </template>
        </m3e-action-list>
      </div>

      
      <!-- 进度：文章目录看完成篇数 + 测验平均分；测验目录看已通过的测验数。
           参考手册整册是查阅材料：标不了完成、也没有测验，两个卡片都不出现 -->
      <div v-if="isQuizMode || hasCompletableTopics || hasQuizzes" class="progress-summary">
        <template v-if="isQuizMode">
          <span class="progress-chip is-score" :title="t('progressQuizTooltip')">
            <span class="material-symbols-rounded">scoreboard</span>
            <span>{{ tf('progressQuizPassed', { done: quizPassedCount, total: quizTotalCount }) }}</span>
          </span>
        </template>
        <template v-else>
          <span v-if="hasCompletableTopics" class="progress-chip" :title="t('progressTopicsTooltip')">
            <span class="material-symbols-rounded">task_alt</span>
            <span>{{ tf('progressTopicsDone', { done: completedCount, total: allTopicIds.length }) }}</span>
          </span>
          <span v-if="hasQuizzes && !mobile" class="progress-chip is-score" :class="{ 'is-empty': quizAverage === null }"
            :title="t('progressQuizTooltip')">
            <span class="material-symbols-rounded">scoreboard</span>
            <span>{{ quizAverage === null ? t('progressNoQuiz') : tf('progressQuizAverage', { score: quizAverage })
              }}</span>
          </span>
        </template>
      </div>

      <!-- FAB: Locate current topic -->
      <m3e-fab class="locate-fab" size="small" :title="t('locateCurrentTopic')" @click="scrollToActiveTopic">
        <span class="material-symbols-rounded">my_location</span>
      </m3e-fab>
    </div>
  </div>
</template>

<style scoped>
.tutorial-tree-container {
  width: 280px;
  min-width: 280px;
  height: 100%;
  background-color: var(--surface-color);
  display: flex;
  flex-direction: column;
  position: relative;
  transition: width var(--motion-spatial-fast), min-width var(--motion-spatial-fast);
  user-select: none;
}

.tutorial-tree-container.is-collapsed {
  width: 0;
  min-width: 0;
  border-right: none;
}

.tree-collapse-toggle {
  position: absolute;
  right: -43px;
  top: 50%;
  transform: translateY(-50%);
  width: 36px;
  height: 36px;
  background-color: var(--surface-color);
  border-left: none;
  border-radius: 0 1rem 1rem 0;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: var(--text-tertiary);
  z-index: 20;
  box-shadow: none;
  transition: background-color var(--motion-spatial-fast), color var(--motion-spatial-fast);
}

.tree-content {
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
}

.tree-header {
  height: 48px;
  padding: 0 12px 0 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

/* 板块下拉框：侧栏里用默认无边框样式，行高压到和原面包屑一致 */
.series-select {
  flex: 1;
  min-width: 0;
  --m3e-select-container-shape: 8px;
  --m3e-form-field-font-size: 0.8125rem;
}

/* 文章 / 测验 视图切换：按钮组撑满侧栏宽度，两段均分 */
.view-switch {
  display: flex;
  width: calc(100% - 24px);
  margin: 0 12px 6px;
}

.view-switch m3e-button {
  flex: 1;
  min-width: 0;
}

.search-box {
  padding: 4px 12px 8px 12px;
  position: relative;
  display: flex;
  align-items: center;
  border-bottom: none;
}

/* 全局学习进度（FR-6.6）：M3 风格统计芯片（32dp 高 / 8dp 圆角，selected 态填充色） */
.progress-summary {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  padding: 0 12px 8px;
  margin-top: 0.25rem;
}

.progress-chip {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 32px;
  padding: 0 12px;
  border-radius: 8px;
  background-color: var(--secondary-container);
  color: var(--on-secondary-container);
  font-size: 0.75rem;
  font-weight: 600;
  white-space: nowrap;
}

.progress-chip .material-symbols-rounded {
  font-size: 1rem;
}

.progress-chip.is-score {
  background-color: var(--tertiary-container);
  color: var(--on-tertiary-container);
}

.progress-chip.is-empty {
  background-color: var(--surface-variant);
  color: var(--text-tertiary);
}

.tree-search-bar {
  flex: 1;
}

.tree-nodes-scroll {
  flex: 1;
  min-height: 0;
  /* 与文件树一致：滚动条常显、右边距扣掉滚动条宽度，两侧视觉边距保持 12px */
  overflow-y: scroll;
  overflow-x: hidden;
  scrollbar-width: thin;
  scrollbar-color: color-mix(in srgb, var(--outline) 40%, transparent) transparent;
  padding: 4px 12px;
  padding-right: max(0px, calc(12px - var(--tree-scrollbar-width, 0px)));
  /* 搜索结果的分组吸附条要盖住滚上来的行，底色必须与侧栏一致；
     容器上内边距 4px：吸附位置同步上移 4px，否则条上方会漏出半行结果 */
  --tutor-search-surface: var(--surface-color);
  --tutor-search-sticky-top: -4px;
}

/* M3E 动作列表：单行行高由 --m3e-list-item-one-line-height 控制，上下留白归零；
   颜色/圆角交给列表项令牌 */
.tree-action-list {
  overflow: visible;
  --m3e-list-item-one-line-height: 2.4rem;
  --m3e-list-item-one-line-top-space: 0px;
  --m3e-list-item-one-line-bottom-space: 0px;
  --m3e-list-item-font-size: 0.8125rem;
  --m3e-list-item-icon-size: 18px;
  --m3e-list-item-leading-space: 8px;
  --m3e-list-item-trailing-space: 8px;
  --m3e-list-item-between-space: 6px;
  --m3e-list-item-container-color: transparent;
  --m3e-list-item-container-shape: 4px;
  --m3e-list-item-hover-container-shape: 8px;
  --m3e-list-item-focus-container-shape: 8px;
}

/* 阶段/子分类：展开项表头同样收成 32px，箭头图标缩到 18px */
.stage-item,
.subcat-item {
  --m3e-list-item-leading-color: var(--secondary);
  --m3e-expandable-list-item-toggle-icon-container-width: 24px;
  --m3e-expandable-list-item-toggle-icon-size: 18px;
  --m3e-expandable-list-item-expanded-toggle-icon-container-color: transparent;
  --m3e-expandable-list-item-expanded-container-color: transparent;
}

.subcat-item {
  --m3e-list-item-leading-color: var(--text-tertiary);
}

.tree-action-list [slot="leading"].material-symbols-rounded,
.tree-action-list [slot="leading"].material-symbols-rounded-fill {
  color: var(--m3e-list-item-leading-color, currentColor);
}

.topic-item[disabled] [slot="leading"].material-symbols-rounded,
.topic-item[disabled] [slot="leading"].material-symbols-rounded-fill {
  color: color-mix(in srgb, var(--m3e-list-item-disabled-leading-color, var(--text-tertiary)) var(--m3e-list-item-disabled-leading-opacity, 38%), transparent);
}

/* 子项容器：阶段下缩进 24px，子分类再缩进 24px，与 18px 图标尺寸拉开层级差 */
.topic-items {
  display: flex;
  flex-direction: column;
  padding-left: 24px;
}

.subcat-item .topic-items {
  padding-left: 24px;
}

.stage-title-text {
  font-size: 0.8125rem;
  font-weight: 700;
  color: var(--text-color);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  contain: inline-size;
}

.subcat-title-text {
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--text-secondary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  contain: inline-size;
}

/* 选中态按 M3 List 令牌走：secondary-container 填充 + on-secondary-container 文字，
   形状取 ItemSelectedContainerShape = CornerLarge */
.topic-item {
  --m3e-list-item-label-text-color: var(--text-secondary);
  --m3e-list-item-leading-color: var(--text-tertiary);
}

.topic-item.is-active {
  --m3e-list-item-container-color: var(--secondary-container);
  /* 展开项会把内部容器的私有令牌设成 transparent 并继承下来，这里显式覆盖 */
  --_list-item-container-color: var(--secondary-container);
  --m3e-list-item-label-text-color: var(--on-secondary-container);
  --m3e-list-item-leading-color: var(--on-secondary-container);
  --m3e-list-item-container-shape: 16px;
  --m3e-list-item-hover-container-shape: 16px;
  --m3e-list-item-focus-container-shape: 16px;
  --m3e-list-item-font-weight: 600;
}

.topic-title-text {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  contain: inline-size;
}

.topic-trailing {
  display: flex;
  align-items: center;
  gap: 2px;
}

/* 测验目录模式的成绩小标签 */
.quiz-score-chip {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  flex-shrink: 0;
  padding: 1px 6px;
  border-radius: 9999px;
  border: 1px solid var(--border-color-muted);
  font-size: 0.6875rem;
  font-weight: 600;
  color: var(--text-secondary);
}

.quiz-score-chip .chip-icon {
  font-size: 12px;
}

.quiz-score-chip.chip-none {
  color: var(--text-tertiary);
  font-weight: 500;
}

.quiz-score-chip.chip-done {
  border-color: transparent;
  background-color: var(--secondary-container);
  color: var(--on-secondary-container);
}

.topic-trailing .completed-check {
  font-size: 0.875rem;
  color: var(--primary);
  flex-shrink: 0;
}

/* 行尾测验入口：点图标直接开始该节测验，不打断整行「打开文章」的点击 */
.quiz-entry-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  margin-left: 2px;
  padding: 0;
  border: none;
  border-radius: 9999px;
  background: transparent;
  color: var(--text-tertiary);
  cursor: pointer;
  flex-shrink: 0;
  transition: background-color var(--motion-effects-fast), color var(--motion-effects-fast);
}

.quiz-entry-btn .material-symbols-rounded,
.quiz-entry-btn .material-symbols-rounded-fill {
  font-size: 0.9375rem !important;
}

.quiz-entry-btn:hover {
  background-color: var(--surface-variant);
  color: var(--secondary);
}

.quiz-entry-btn.is-done {
  color: var(--primary);
}

.locate-fab {
  position: absolute;
  bottom: 3rem;
  right: 16px;
  /* 非模态浮层（后台任务 / 通知历史）打开时也要保持可点，取 FAB 层 */
  z-index: var(--layer-fab);

  --m3e-fab-icon-size: 24px;
}
</style>
