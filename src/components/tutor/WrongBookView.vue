<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import EmptyState from '../selfComponents/emptyState.vue';
import TutorialFormattedText from './TutorialFormattedText.vue';
import { getTutorialSeries } from './tutorialData';
import { getTopicQuiz } from './quizData';
import {
  groupWrongRecordsBySeries,
  loadWrongRecords,
  markWrongMastered,
  removeWrongRecord,
  sortWrongRecordsForReview,
  wrongBookRevision,
  REVIEW_INTERVALS,
  type QuizQuestionType,
} from '../../utils/wrongBook';
import type { QuizWrongRecord, TopicQuiz } from '../../types/quiz';
import { useI18n } from '../../utils/i18n';

const emit = defineEmits<{
  /** 去该题所属主题的测验页重新作答；带 questionIds 时进入该主题的复习会话 */
  (e: 'open-quiz-topic', payload: { topicId: string; questionIds?: string[] }): void;
  /** 空态引导：回学习首页开始学习 */
  (e: 'open-tutorial'): void;
}>();

const { t, tf } = useI18n();

const TYPE_KEYS = {
  choice: 'questionTypeChoice',
  multi: 'questionTypeMulti',
  blank: 'questionTypeBlank',
  order: 'questionTypeOrder',
  code: 'questionTypeCode',
} as const;

const TYPE_ORDER: QuizQuestionType[] = ['choice', 'multi', 'blank', 'order', 'code'];

/** 未复习 = 还没掌握的全部（到期 + 未到期），默认只看这一档 */
type StatusFilter = 'pending' | 'due' | 'upcoming' | 'mastered' | 'all';
const STATUS_ORDER: StatusFilter[] = ['pending', 'due', 'upcoming', 'mastered', 'all'];

/** 无答案 / 无法映射时的占位符 */
const EMPTY_LABEL = '—';

const searchQuery = ref('');
// 三个下拉都用真实值（'all' 而不是 ''）：m3e-select 会把空字符串选项当成「空值」过滤掉，
// 选中它时标题栏就一个字都不显示
const seriesFilter = ref('all');
const typeFilter = ref<'all' | QuizQuestionType>('all');
const statusFilter = ref<StatusFilter>('pending');

const formatDate = (ts: number) => {
  const date = new Date(ts);
  return `${date.getMonth() + 1}月${date.getDate()}日`;
};

const records = computed<QuizWrongRecord[]>(() => {
  void wrongBookRevision.value;
  return loadWrongRecords();
});

const topicMeta = computed(() => {
  const map = new Map<string, { seriesId: string; seriesTitle: string; topicTitle: string }>();
  for (const series of getTutorialSeries()) {
    for (const stage of series.stages) {
      const topics = [...(stage.topics || []), ...(stage.subcategories || []).flatMap(sub => sub.topics)];
      for (const topic of topics) {
        map.set(topic.id, { seriesId: series.id, seriesTitle: series.title, topicTitle: topic.title });
      }
    }
  }
  return map;
});

// 题库按题 id 查一次：逐行调 getTopicQuiz 会在 computed 里反复叠加依赖
const quizIndex = computed(() => {
  const map = new Map<string, TopicQuiz | null>();
  for (const record of records.value) {
    if (!map.has(record.topicId)) map.set(record.topicId, getTopicQuiz(record.topicId));
  }
  return map;
});

/**
 * 上次错答的呈现：lastAnswer 是判分时存的「作答签名」（JSON 字符串），
 * 解析失败或题型对不上都静默降级成占位符——错题本只做展示，不能因脏数据报错。
 */
const answerTextOf = (record: QuizWrongRecord, quiz: TopicQuiz | null, index: number): string => {
  if (record.type === 'code') return EMPTY_LABEL;
  const question = index >= 0 ? quiz?.questions[index] : undefined;
  if (!question) return EMPTY_LABEL;
  const raw = record.lastAnswer;
  if (!raw) return EMPTY_LABEL;

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return EMPTY_LABEL;
  }

  switch (question.type) {
    case 'choice': {
      if (typeof parsed !== 'number') return EMPTY_LABEL;
      return question.options[parsed] || EMPTY_LABEL;
    }
    case 'multi': {
      if (!Array.isArray(parsed)) return EMPTY_LABEL;
      const picked = parsed
        .map(item => (typeof item === 'number' ? question.options[item] : ''))
        .filter(text => !!text);
      return picked.length > 0 ? picked.join('、') : EMPTY_LABEL;
    }
    case 'blank': {
      if (!Array.isArray(parsed)) return EMPTY_LABEL;
      // 多空题按顺序连起来；全空（未填 / 只填空格）给占位符而不是空串
      const texts = parsed.map(item => (typeof item === 'string' ? item.trim() : '')).filter(text => !!text);
      return texts.length > 0 ? texts.join('、') : EMPTY_LABEL;
    }
    case 'order': {
      if (!Array.isArray(parsed)) return EMPTY_LABEL;
      const items = parsed
        .map(item => (typeof item === 'number' ? question.items[item] : ''))
        .filter(text => !!text);
      return items.length > 0 ? items.join(' → ') : EMPTY_LABEL;
    }
    default:
      return EMPTY_LABEL;
  }
};

interface WrongRow {
  key: string;
  record: QuizWrongRecord;
  seriesId: string;
  seriesTitle: string;
  topicTitle: string;
  stem: string;
  typeLabel: string;
  answerText: string;
  type: QuizQuestionType;
  wrongCount: number;
  lastWrongAt: number;
  dueAt: number;
  scheduleStep: number;
  due: boolean;
  mastered: boolean;
}

const buildRow = (record: QuizWrongRecord, now: number): WrongRow => {
  const meta = topicMeta.value.get(record.topicId);
  const quiz = quizIndex.value.get(record.topicId) || null;
  const index = quiz ? quiz.questions.findIndex(q => q.id === record.questionId) : -1;
  const question = index >= 0 ? quiz?.questions[index] : undefined;
  return {
    key: `${record.topicId}#${record.questionId}`,
    record,
    seriesId: meta?.seriesId || '',
    seriesTitle: meta?.seriesTitle || '',
    topicTitle: meta?.topicTitle || record.topicId,
    stem: question?.question || '',
    // 题号并进标签，题型自己一个 chip
    typeLabel: t(TYPE_KEYS[record.type]) + (index >= 0 ? ` · 第 ${index + 1} 题` : ''),
    answerText: answerTextOf(record, quiz, index),
    type: record.type,
    wrongCount: record.wrongCount,
    lastWrongAt: record.lastWrongAt,
    dueAt: record.dueAt,
    scheduleStep: Math.min(Math.max(record.scheduleStep, 0), REVIEW_INTERVALS.length - 1),
    due: !record.masteredAt && record.dueAt <= now,
    mastered: !!record.masteredAt,
  };
};

/** 范围筛选（搜索 / 系列 / 题型）：统计卡按这个范围算 */
const matchesScope = (row: WrongRow): boolean => {
  if (typeFilter.value !== 'all' && row.type !== typeFilter.value) return false;
  if (seriesFilter.value !== 'all' && row.seriesId !== seriesFilter.value) return false;
  const query = searchQuery.value.trim().toLowerCase();
  if (!query) return true;
  const haystack = `${row.stem} ${row.topicTitle} ${row.seriesTitle}`.toLowerCase();
  return haystack.includes(query);
};

/** 状态筛选只裁剪列表，避免「已掌握」等统计恒为 0 */
const matchesStatus = (row: WrongRow): boolean => {
  switch (statusFilter.value) {
    case 'pending': return !row.mastered;
    case 'due': return row.due;
    case 'upcoming': return !row.due && !row.mastered;
    case 'mastered': return row.mastered;
    default: return true;
  }
};

// 到期与否、剩余天数都依赖「现在」：定时推进时间基准，页面停留跨过到期时刻也能自己更新
const nowTick = ref(Date.now());

const allRows = computed<WrongRow[]>(() => {
  const now = nowTick.value;
  return sortWrongRecordsForReview(records.value, now).map(record => buildRow(record, now));
});

const scopedRows = computed(() => allRows.value.filter(matchesScope));
const rows = computed(() => scopedRows.value.filter(matchesStatus));

const stats = computed(() => {
  let due = 0;
  let upcoming = 0;
  let mastered = 0;
  for (const row of scopedRows.value) {
    if (row.mastered) mastered++;
    else if (row.due) due++;
    else upcoming++;
  }
  return { due, upcoming, mastered, total: scopedRows.value.length };
});

// 按系列分组：分组逻辑在数据层，系列归属通过回调传进去（utils 不依赖目录）
const rowByKey = computed(() => {
  const map = new Map<string, WrongRow>();
  for (const row of allRows.value) map.set(row.key, row);
  return map;
});

const seriesGroups = computed(() => groupWrongRecordsBySeries(
  rows.value.map(row => row.record),
  topicId => {
    const meta = topicMeta.value.get(topicId);
    return meta ? { id: meta.seriesId, title: meta.seriesTitle } : null;
  },
).map(group => {
  const groupRows = group.records
    .map(record => rowByKey.value.get(`${record.topicId}#${record.questionId}`))
    .filter((row): row is WrongRow => !!row);
  return {
    id: group.seriesId || '__ungrouped__',
    title: group.seriesTitle || t('wrongBookUngrouped'),
    due: groupRows.filter(row => row.due).length,
    rows: groupRows,
  };
}));

const collapsedGroups = ref<Set<string>>(new Set());

const isCollapsed = (id: string) => collapsedGroups.value.has(id);

const setCollapsed = (id: string, collapsed: boolean) => {
  const next = new Set(collapsedGroups.value);
  if (collapsed) next.add(id);
  else next.delete(id);
  collapsedGroups.value = next;
};

const onGroupOpening = (id: string) => setCollapsed(id, false);
const onGroupClosing = (id: string) => setCollapsed(id, true);

// 只列真的有错题的系列，避免下拉里一堆空选项；顺序跟随目录
const seriesOptions = computed(() => {
  const used = new Set(allRows.value.map(row => row.seriesId).filter(Boolean));
  return getTutorialSeries()
    .filter(series => used.has(series.id))
    .map(series => ({ id: series.id, title: series.title }));
});

// 复习会话队列：先按系列分组，再把同主题的到期题收成一组，逐主题进入
const reviewQueue = computed(() => {
  const queue: { topicId: string; topicTitle: string; seriesTitle: string; questionIds: string[] }[] = [];
  for (const group of seriesGroups.value) {
    const byTopic = new Map<string, { topicId: string; topicTitle: string; seriesTitle: string; questionIds: string[] }>();
    for (const row of group.rows) {
      if (!row.due) continue;
      const entry = byTopic.get(row.record.topicId) || {
        topicId: row.record.topicId,
        topicTitle: row.topicTitle,
        seriesTitle: row.seriesTitle,
        questionIds: [],
      };
      entry.questionIds.push(row.record.questionId);
      byTopic.set(row.record.topicId, entry);
    }
    queue.push(...byTopic.values());
  }
  return queue;
});

const nextReview = computed(() => reviewQueue.value[0] || null);

const startReview = () => {
  const target = nextReview.value;
  if (target) emit('open-quiz-topic', { topicId: target.topicId, questionIds: [...target.questionIds] });
};

const intervalDays = (row: WrongRow) => REVIEW_INTERVALS[row.scheduleStep];

const statusTextOf = (row: WrongRow) => {
  if (row.mastered) return t('wrongBookMastered');
  return row.due ? t('wrongBookDueToday') : t('wrongBookUpcoming');
};

const onSeriesChange = (e: Event) => {
  seriesFilter.value = (e.target as HTMLElement & { value?: string }).value || 'all';
};

const onTypeChange = (e: Event) => {
  const value = (e.target as HTMLElement & { value?: string }).value || 'all';
  typeFilter.value = TYPE_ORDER.includes(value as QuizQuestionType) ? (value as QuizQuestionType) : 'all';
};

const onStatusChange = (e: Event) => {
  const value = (e.target as HTMLElement & { value?: string }).value || 'pending';
  statusFilter.value = (STATUS_ORDER.includes(value as StatusFilter) ? value : 'pending') as StatusFilter;
};

const onMaster = (row: WrongRow) => {
  markWrongMastered(row.record.topicId, row.record.questionId);
};

// 移除会连带删掉错次数等历史，且不可撤销，走对话框确认
const removeTarget = ref<WrongRow | null>(null);

const askRemove = (row: WrongRow) => {
  removeTarget.value = row;
};

const closeRemoveDialog = () => {
  removeTarget.value = null;
};

const confirmRemove = () => {
  const target = removeTarget.value;
  removeTarget.value = null;
  if (target) removeWrongRecord(target.record.topicId, target.record.questionId);
};

const hasAnyRecord = computed(() => records.value.length > 0);

let nowTimer: number | undefined;

const refreshNow = () => {
  nowTick.value = Date.now();
};

onMounted(() => {
  nowTimer = window.setInterval(refreshNow, 60_000);
  // 切回窗口时立刻对一次时间，避免后台挂久了回来还显示旧状态
  document.addEventListener('visibilitychange', refreshNow);
  window.addEventListener('focus', refreshNow);
});

// 定时器不清会持续触发 computed，卸载时显式收掉
onBeforeUnmount(() => {
  if (nowTimer !== undefined) window.clearInterval(nowTimer);
  nowTimer = undefined;
  document.removeEventListener('visibilitychange', refreshNow);
  window.removeEventListener('focus', refreshNow);
});
</script>

<template>
  <m3e-content-pane class="wrongbook-view">
    <div class="wrongbook-wrapper">
      <header class="wrongbook-head">
        <h2 class="head-title">{{ t('navWrongBook') }}</h2>
        <m3e-button variant="filled" size="small" :disabled="!nextReview" @click="startReview">
          <span slot="icon" class="material-symbols-rounded">play_arrow</span>
          {{ t('wrongBookStartReview') }}
        </m3e-button>
      </header>

      <!-- 概览：跟随搜索 / 系列 / 题型范围，状态筛选只裁剪下面的列表 -->
      <div class="wrongbook-stats">
        <div class="stat-tile is-due">
          <span class="stat-value">{{ stats.due }}</span>
          <span class="stat-label">{{ t('wrongBookDueToday') }}</span>
        </div>
        <div class="stat-tile">
          <span class="stat-value">{{ stats.upcoming }}</span>
          <span class="stat-label">{{ t('wrongBookUpcoming') }}</span>
        </div>
        <div class="stat-tile">
          <span class="stat-value">{{ stats.mastered }}</span>
          <span class="stat-label">{{ t('wrongBookMastered') }}</span>
        </div>
        <div class="stat-tile">
          <span class="stat-value">{{ stats.total }}</span>
          <span class="stat-label">{{ t('wrongBookTotal') }}</span>
        </div>
      </div>

      <!-- 搜索 + 筛选：题干 / 主题 / 系列都能搜 -->
      <div v-if="hasAnyRecord" class="wrongbook-toolbar">
        <m3e-search-bar class="wb-search" clearable @clear="searchQuery = ''">
          <span slot="leading" class="material-symbols-rounded">search</span>
          <input slot="input" v-model="searchQuery" :placeholder="t('wrongBookSearchPlaceholder')" />
        </m3e-search-bar>
        <m3e-select class="filter-select density-2" :value="seriesFilter" @change="onSeriesChange">
          <m3e-option value="all" :selected="seriesFilter === 'all'">{{ t('wrongBookFilterSeries') }}</m3e-option>
          <m3e-option v-for="series in seriesOptions" :key="series.id" :value="series.id"
            :selected="seriesFilter === series.id">{{ series.title }}</m3e-option>
        </m3e-select>
        <m3e-select class="filter-select density-2" :value="typeFilter" @change="onTypeChange">
          <m3e-option value="all" :selected="typeFilter === 'all'">{{ t('wrongBookFilterType') }}</m3e-option>
          <m3e-option v-for="type in TYPE_ORDER" :key="type" :value="type" :selected="typeFilter === type">
            {{ t(TYPE_KEYS[type]) }}
          </m3e-option>
        </m3e-select>
        <m3e-select class="filter-select density-2" :value="statusFilter" @change="onStatusChange">
          <m3e-option value="pending" :selected="statusFilter === 'pending'">{{ t('wrongBookStatusPending')
            }}</m3e-option>
          <m3e-option value="due" :selected="statusFilter === 'due'">{{ t('wrongBookDueToday') }}</m3e-option>
          <m3e-option value="upcoming" :selected="statusFilter === 'upcoming'">{{ t('wrongBookUpcoming') }}</m3e-option>
          <m3e-option value="mastered" :selected="statusFilter === 'mastered'">{{ t('wrongBookMastered')
            }}</m3e-option>
          <m3e-option value="all" :selected="statusFilter === 'all'">{{ t('wrongBookFilterStatus') }}</m3e-option>
        </m3e-select>
      </div>

      <div v-if="!hasAnyRecord" class="wrongbook-empty">
        <EmptyState icon="fact_check" :text="t('wrongBookEmpty')" :hint="t('wrongBookEmptyHint')" />
        <m3e-button variant="tonal" size="small" @click="emit('open-tutorial')">
          <span slot="icon" class="material-symbols-rounded">school</span>
          {{ t('wrongBookEmptyAction') }}
        </m3e-button>
      </div>
      <EmptyState v-else-if="rows.length === 0" icon="filter_alt_off" :text="t('wrongBookEmptyFiltered')" />

      <!-- 按系列分组的手风琴：组头常驻，组内保持复习顺序（到期在前） -->
      <m3e-list v-else class="wrongbook-list">
        <m3e-expandable-list-item v-for="group in seriesGroups" :key="group.id"
          :open="!isCollapsed(group.id)" @opening="onGroupOpening(group.id)" @closing="onGroupClosing(group.id)">
          <span slot="leading" class="material-symbols-rounded group-icon">folder_open</span>
          <span class="group-name">{{ group.title }}</span>
          <span slot="supporting-text" class="group-meta">{{ tf('wrongBookGroupDue', { count: group.rows.length, due:
            group.due }) }}</span>

          <m3e-list slot="items" class="group-items">
            <m3e-list-item v-for="row in group.rows" :key="row.key" class="wrong-item">
              <span slot="overline" class="item-overline">
                <m3e-chip variant="outlined" class="row-chip">{{ row.typeLabel }}</m3e-chip>
                <m3e-chip variant="outlined" class="row-chip" :class="{ 'is-due': row.due, 'is-mastered': row.mastered }">
                  {{ statusTextOf(row) }}
                </m3e-chip>
                <span class="overline-topic">{{ row.topicTitle }}</span>
              </span>

              <p v-if="row.stem" class="item-stem">
                <TutorialFormattedText :text="row.stem" />
              </p>

              <div slot="supporting-text" class="item-support">
                <p class="item-answer">
                  <span class="answer-label">{{ t('wrongBookLastAnswer') }}</span>
                  <span class="answer-text" :class="{ 'is-empty': row.answerText === EMPTY_LABEL }">
                    <TutorialFormattedText v-if="row.answerText !== EMPTY_LABEL" :text="row.answerText" />
                    <template v-else>{{ EMPTY_LABEL }}</template>
                  </span>
                </p>
                <p class="item-meta">
                  <span>{{ tf('wrongBookWrongCount', { count: row.wrongCount }) }}</span>
                  <span>{{ tf('wrongBookLastWrong', { date: formatDate(row.lastWrongAt) }) }}</span>
                  <span v-if="row.mastered">{{ t('wrongBookMastered') }}</span>
                  <span v-else>{{ row.due ? t('wrongBookDueToday') : tf('wrongBookDueDate', { date: formatDate(row.dueAt) })
                    }}</span>
                  <span v-if="!row.mastered" class="schedule">
                    <span v-for="step in REVIEW_INTERVALS.length" :key="step" class="schedule-dot"
                      :class="{ 'is-on': step <= row.scheduleStep + 1 }"></span>
                    <span>{{ tf('wrongBookReviewStep', { days: intervalDays(row) }) }}</span>
                  </span>
                </p>
              </div>

              <div slot="trailing" class="item-actions">
                <m3e-button variant="tonal" size="small" :title="t('wrongBookReanswer')"
                  @click="emit('open-quiz-topic', { topicId: row.record.topicId })">
                  <span slot="icon" class="material-symbols-rounded">refresh</span>
                  <span class="action-text">{{ t('wrongBookReanswer') }}</span>
                </m3e-button>
                <m3e-button v-if="!row.mastered" variant="text" size="small" :title="t('wrongBookMasterAction')"
                  @click="onMaster(row)">
                  <span slot="icon" class="material-symbols-rounded">task_alt</span>
                  <span class="action-text">{{ t('wrongBookMasterAction') }}</span>
                </m3e-button>
                <m3e-icon-button variant="text" size="small" :title="t('wrongBookRemove')" @click="askRemove(row)">
                  <span class="material-symbols-rounded">delete</span>
                </m3e-icon-button>
              </div>
            </m3e-list-item>
          </m3e-list>
        </m3e-expandable-list-item>
      </m3e-list>
    </div>

    <m3e-dialog :open="!!removeTarget" @cancel="closeRemoveDialog" @closed="closeRemoveDialog">
      <span slot="header" class="dialog-title">
        <span class="material-symbols-rounded dialog-icon is-danger">delete_forever</span>
        {{ t('wrongBookRemoveTitle') }}
      </span>
      <p class="dialog-desc">{{ t('wrongBookRemoveConfirm') }}</p>
      <div slot="actions" class="dialog-actions">
        <m3e-button variant="text" size="small" @click="closeRemoveDialog">{{ t('cancel') }}</m3e-button>
        <m3e-button variant="filled" size="small" @click="confirmRemove">{{ t('wrongBookRemove') }}</m3e-button>
      </div>
    </m3e-dialog>
  </m3e-content-pane>
</template>

<style scoped>
.wrongbook-view {
  flex: 1;
  min-width: 0;
  min-height: 0;
  height: 100%;
  margin: 0 12px 0;
  --m3e-content-pane-container-shape: 1rem;
  --m3e-content-pane-container-color: var(--bg-color);
  --m3e-content-pane-container-padding: 32px;
  user-select: text;
}

.wrongbook-wrapper {
  max-width: 1040px;
  margin: 0 auto;
}

.wrongbook-head {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
}

.head-title {
  margin: 0 auto 0 0;
  font-size: 1.5rem;
  font-weight: 800;
  color: var(--text-color);
}

.wrongbook-stats {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
  margin-bottom: 16px;
}

.stat-tile {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 12px 14px;
  border: 1px solid color-mix(in srgb, var(--secondary) 12%, transparent);
  border-radius: 1rem;
  background-color: var(--surface-color);
}

.stat-tile.is-due {
  border-color: color-mix(in srgb, var(--primary) 32%, transparent);
}

.stat-value {
  font-size: 1.5rem;
  font-weight: 800;
  line-height: 1.2;
  color: var(--text-color);
}

.stat-tile.is-due .stat-value {
  color: var(--primary);
}

.stat-label {
  font-size: 0.75rem;
  color: var(--text-tertiary);
}

.wrongbook-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}

.wb-search {
  flex: 1 1 220px;
  min-width: 180px;
}

.filter-select {
  min-width: 140px;
  flex: 0 1 auto;
}

.wrongbook-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 24px 0;
}

.wrongbook-list {
  --m3e-list-container-shape: 1rem;
}

.group-icon {
  color: var(--text-tertiary);
}

.group-name {
  min-width: 0;
  font-weight: 700;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.group-meta {
  font-size: 0.75rem;
  color: var(--text-tertiary);
}

.group-items {
  --m3e-list-container-color: var(--bg-color);
}

/* 行内容比默认列表项更密：三段文字 + 动作区，收紧内边距 */
.wrong-item {
  --m3e-list-item-padding-block: 10px;
  --m3e-list-item-padding-inline: 14px;
}

/* 行之间补一条淡分隔，长列表更好扫 */
.wrong-item + .wrong-item {
  border-top: 1px solid color-mix(in srgb, var(--secondary) 10%, transparent);
}

/* 行内小标签：chip 缩到行高能吞下的尺寸 */
.row-chip {
  --m3e-chip-container-height: 20px;
  --m3e-chip-label-text-font-size: 0.6875rem;
  --m3e-chip-padding-start: 8px;
  --m3e-chip-padding-end: 8px;
}

.row-chip.is-due {
  --m3e-chip-label-text-color: var(--primary);
}

.row-chip.is-mastered {
  --m3e-chip-label-text-color: var(--text-tertiary);
}

.item-overline {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 4px;
  min-width: 0;
}

.overline-topic {
  min-width: 0;
  font-size: 0.75rem;
  color: var(--text-tertiary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.item-stem {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  margin: 0;
  font-size: 0.875rem;
  line-height: 1.5;
  color: var(--text-color);
  word-break: break-word;
}

.item-support {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin-top: 4px;
  min-width: 0;
}

.item-answer {
  display: flex;
  align-items: baseline;
  gap: 6px;
  margin: 0;
  min-width: 0;
  font-size: 0.75rem;
}

.answer-label {
  flex-shrink: 0;
  color: var(--text-tertiary);
}

.answer-text {
  flex: 1 1 auto;
  min-width: 0;
  color: var(--text-secondary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.answer-text.is-empty {
  color: var(--text-tertiary);
}

.item-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin: 0;
  font-size: 0.75rem;
  color: var(--text-tertiary);
}

.schedule {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.schedule-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: color-mix(in srgb, var(--secondary) 20%, transparent);
}

.schedule-dot.is-on {
  background-color: var(--primary);
}

.item-actions {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-wrap: wrap;
  justify-content: flex-end;
}

@media (max-width: 720px) {
  .wrongbook-stats {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  /* 窄屏：搜索独占一行，三个下拉排在同一行里按比例收缩（min-width: 0 才不撑破容器） */
  .wrongbook-toolbar {
    flex-wrap: wrap;
  }

  .wb-search {
    flex: 1 0 100%;
    min-width: 0;
  }

  /* 窄屏三个下拉均分成一行，比换行成 2+1 更整齐 */
  .filter-select {
    flex: 1 1 calc(33.33% - 6px);
    min-width: 0;
  }

  /* 行内动作只留图标，避免把标题区挤成一条 */
  .action-text {
    display: none;
  }
}

.dialog-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 700;
}

.dialog-icon {
  font-size: 1.25rem;
}

.dialog-icon.is-danger {
  color: var(--error, #ba1a1a);
}

.dialog-desc {
  margin: 0;
  font-size: 0.875rem;
  line-height: 1.6;
  color: var(--text-secondary);
}

.dialog-actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
}
</style>
