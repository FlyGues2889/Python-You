<script setup lang="ts">
import { computed, ref } from 'vue';
import EmptyState from '../selfComponents/emptyState.vue';
import { getTutorialSeries } from './tutorialData';
import { getTopicQuiz } from './quizData';
import {
  getWrongStats,
  groupWrongRecordsBySeries,
  loadWrongRecords,
  markWrongMastered,
  removeWrongRecord,
  sortWrongRecordsForReview,
  wrongBookRevision,
  type QuizQuestionType,
} from '../../utils/wrongBook';
import { useI18n } from '../../utils/i18n';

const emit = defineEmits<{
  /** 去该题所属主题的测验页重新作答 */
  (e: 'open-quiz-topic', topicId: string): void;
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

type StatusFilter = 'all' | 'due' | 'upcoming' | 'mastered';
const STATUS_ORDER: StatusFilter[] = ['all', 'due', 'upcoming', 'mastered'];

const seriesFilter = ref('');
const typeFilter = ref<'' | QuizQuestionType>('');
const statusFilter = ref<StatusFilter>('all');

const formatDate = (ts: number) => {
  const date = new Date(ts);
  return `${date.getMonth() + 1}月${date.getDate()}日`;
};

// 主题 → 系列 / 标题：目录在 components 层，错题记录里只有 topicId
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

interface WrongRow {
  key: string;
  topicId: string;
  questionId: string;
  seriesTitle: string;
  topicTitle: string;
  questionLabel: string;
  type: QuizQuestionType;
  wrongCount: number;
  lastWrongAt: number;
  dueAt: number;
  due: boolean;
  mastered: boolean;
}

const allRows = computed<WrongRow[]>(() => {
  void wrongBookRevision.value;
  const now = Date.now();
  const rows: WrongRow[] = [];
  for (const record of sortWrongRecordsForReview(loadWrongRecords(), now)) {
    const meta = topicMeta.value.get(record.topicId);
    const quiz = getTopicQuiz(record.topicId);
    const index = quiz ? quiz.questions.findIndex(q => q.id === record.questionId) : -1;
    rows.push({
      key: `${record.topicId}#${record.questionId}`,
      topicId: record.topicId,
      questionId: record.questionId,
      seriesTitle: meta?.seriesTitle || '',
      topicTitle: meta?.topicTitle || record.topicId,
      questionLabel: (index >= 0 ? tf('questionIndexText', { n: index + 1 }) + ' · ' : '') + t(TYPE_KEYS[record.type]),
      type: record.type,
      wrongCount: record.wrongCount,
      lastWrongAt: record.lastWrongAt,
      dueAt: record.dueAt,
      due: !record.masteredAt && record.dueAt <= now,
      mastered: !!record.masteredAt,
    });
  }
  return rows;
});

const rows = computed(() => allRows.value.filter(row => {
  if (typeFilter.value && row.type !== typeFilter.value) return false;
  if (seriesFilter.value && topicMeta.value.get(row.topicId)?.seriesId !== seriesFilter.value) return false;
  if (statusFilter.value === 'due') return row.due;
  if (statusFilter.value === 'upcoming') return !row.due && !row.mastered;
  if (statusFilter.value === 'mastered') return row.mastered;
  return true;
}));

const stats = computed(() => {
  void wrongBookRevision.value;
  return getWrongStats();
});

// 按系列分组走数据层（系列归属通过回调传入，utils 不反向依赖目录）
const seriesGroups = computed(() => {
  void wrongBookRevision.value;
  return groupWrongRecordsBySeries(loadWrongRecords(), topicId => {
    const meta = topicMeta.value.get(topicId);
    return meta ? { id: meta.seriesId, title: meta.seriesTitle } : null;
  });
});

// 只列真的有错题的系列，避免下拉里一堆空选项；顺序跟随目录，不随错题产生顺序变
const seriesOptions = computed(() => {
  const used = new Set(seriesGroups.value.map(group => group.seriesId));
  return getTutorialSeries()
    .filter(series => used.has(series.id))
    .map(series => ({ id: series.id, title: series.title }));
});

const dueCount = computed(() => allRows.value.filter(row => row.due).length);

const startReview = () => {
  const first = allRows.value.find(row => row.due);
  if (first) emit('open-quiz-topic', first.topicId);
};

const onSeriesChange = (e: Event) => {
  seriesFilter.value = (e.target as HTMLElement & { value?: string }).value || '';
};

const onTypeChange = (e: Event) => {
  const value = (e.target as HTMLElement & { value?: string }).value || '';
  typeFilter.value = TYPE_ORDER.includes(value as QuizQuestionType) ? (value as QuizQuestionType) : '';
};

const onStatusChange = (e: Event) => {
  const value = (e.target as HTMLElement & { value?: string }).value || 'all';
  statusFilter.value = (STATUS_ORDER.includes(value as StatusFilter) ? value : 'all') as StatusFilter;
};

const onMaster = (row: WrongRow) => {
  markWrongMastered(row.topicId, row.questionId);
};

// 移除会连带删掉错次数等历史，且不可撤销，先确认
const onRemove = (row: WrongRow) => {
  if (!window.confirm(t('wrongBookRemoveConfirm'))) return;
  removeWrongRecord(row.topicId, row.questionId);
};
</script>

<template>
  <m3e-content-pane class="wrongbook-view">
    <div class="wrongbook-wrapper">
      <header class="wrongbook-head">
        <h2 class="head-title">{{ t('navWrongBook') }}</h2>
        <m3e-button variant="filled" size="small" :disabled="dueCount === 0" @click="startReview">
          <span slot="icon" class="material-symbols-rounded">play_arrow</span>
          {{ t('wrongBookStartReview') }}
        </m3e-button>
      </header>

      <!-- 概览：到期 / 未到期 / 已掌握 / 总数 -->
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

      <!-- 筛选：系列 / 题型 / 状态 -->
      <div v-if="stats.total > 0" class="wrongbook-filters">
        <m3e-select class="filter-select density-2" :value="seriesFilter" @change="onSeriesChange">
          <m3e-option value="" :selected="seriesFilter === ''">{{ t('wrongBookFilterSeries') }}</m3e-option>
          <m3e-option v-for="series in seriesOptions" :key="series.id" :value="series.id"
            :selected="seriesFilter === series.id">{{ series.title }}</m3e-option>
        </m3e-select>
        <m3e-select class="filter-select density-2" :value="typeFilter" @change="onTypeChange">
          <m3e-option value="" :selected="typeFilter === ''">{{ t('wrongBookFilterType') }}</m3e-option>
          <m3e-option v-for="type in TYPE_ORDER" :key="type" :value="type" :selected="typeFilter === type">
            {{ t(TYPE_KEYS[type]) }}
          </m3e-option>
        </m3e-select>
        <m3e-select class="filter-select density-2" :value="statusFilter" @change="onStatusChange">
          <m3e-option value="all" :selected="statusFilter === 'all'">{{ t('wrongBookFilterStatus') }}</m3e-option>
          <m3e-option value="due" :selected="statusFilter === 'due'">{{ t('wrongBookDueToday') }}</m3e-option>
          <m3e-option value="upcoming" :selected="statusFilter === 'upcoming'">{{ t('wrongBookUpcoming') }}</m3e-option>
          <m3e-option value="mastered" :selected="statusFilter === 'mastered'">{{ t('wrongBookMastered')
            }}</m3e-option>
        </m3e-select>
      </div>

      <div v-if="stats.total === 0" class="wrongbook-empty">
        <EmptyState icon="fact_check" :text="t('wrongBookEmpty')" :hint="t('wrongBookEmptyHint')" />
        <m3e-button variant="tonal" size="small" @click="emit('open-tutorial')">
          <span slot="icon" class="material-symbols-rounded">school</span>
          {{ t('wrongBookEmptyAction') }}
        </m3e-button>
      </div>
      <EmptyState v-else-if="rows.length === 0" icon="filter_alt_off" :text="t('wrongBookEmptyFiltered')" />

      <div v-else class="wrongbook-list">
        <div v-for="row in rows" :key="row.key" class="wrong-row"
          :class="{ 'is-due': row.due, 'is-mastered': row.mastered }">
          <div class="row-main">
            <div class="row-title">
              <span class="row-topic">{{ row.topicTitle }}</span>
              <span class="row-question">{{ row.questionLabel }}</span>
            </div>
            <div class="row-meta">
              <span class="meta-item">{{ tf('wrongBookWrongCount', { count: row.wrongCount }) }}</span>
              <span class="meta-item">{{ tf('wrongBookLastWrong', { date: formatDate(row.lastWrongAt) }) }}</span>
              <span v-if="row.mastered" class="meta-item">{{ t('wrongBookMastered') }}</span>
              <span v-else class="meta-item is-due">
                {{ row.due ? t('wrongBookDueToday') : tf('wrongBookDueDate', { date: formatDate(row.dueAt) }) }}
              </span>
            </div>
            <div v-if="row.seriesTitle" class="row-where">{{ row.seriesTitle }}</div>
          </div>

          <div class="row-actions">
            <m3e-button variant="tonal" size="small" @click="emit('open-quiz-topic', row.topicId)">
              {{ t('wrongBookReanswer') }}
            </m3e-button>
            <m3e-button v-if="!row.mastered" variant="text" size="small" @click="onMaster(row)">
              {{ t('wrongBookMasterAction') }}
            </m3e-button>
            <m3e-icon-button variant="text" size="small" :title="t('wrongBookRemove')" @click="onRemove(row)">
              <span class="material-symbols-rounded">delete</span>
            </m3e-icon-button>
          </div>
        </div>
      </div>
    </div>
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

.wrongbook-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 12px;
}

.filter-select {
  min-width: 148px;
  --m3e-select-container-shape: 8px;
}

.wrongbook-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 24px 0;
}

.wrongbook-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.wrong-row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 14px;
  border: 1px solid color-mix(in srgb, var(--secondary) 12%, transparent);
  border-radius: 1rem;
  background-color: var(--surface-color);
}

.wrong-row.is-due {
  border-color: color-mix(in srgb, var(--primary) 30%, transparent);
}

.wrong-row.is-mastered {
  opacity: 0.72;
}

.row-main {
  flex: 1;
  min-width: 0;
}

.row-title {
  display: flex;
  align-items: baseline;
  gap: 8px;
  min-width: 0;
}

.row-topic {
  font-size: 0.9375rem;
  font-weight: 700;
  color: var(--text-color);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.row-question {
  flex-shrink: 0;
  font-size: 0.75rem;
  color: var(--text-secondary);
}

.row-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 4px;
  font-size: 0.75rem;
  color: var(--text-tertiary);
}

.meta-item.is-due {
  color: var(--primary);
  font-weight: 600;
}

.row-where {
  margin-top: 2px;
  font-size: 0.6875rem;
  color: var(--text-tertiary);
}

.row-actions {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
}

@media (max-width: 720px) {
  .wrongbook-stats {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
