<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { searchTutor, type ApiKind, type TopicTarget } from './searchIndex';
import TutorialFormattedText from './TutorialFormattedText.vue';
import { useI18n } from '../../utils/i18n';

const props = defineProps<{ query: string }>();
const emit = defineEmits<{
  (e: 'open-topic', target: TopicTarget): void;
  (e: 'close'): void;
}>();

const { t, tf } = useI18n();

const results = computed(() => searchTutor(props.query));

const KIND_KEYS = {
  function: 'searchKindFunction',
  method: 'searchKindMethod',
  module: 'searchKindModule',
  keyword: 'searchKindKeyword',
  exception: 'searchKindException',
  command: 'searchKindCommand',
  api: 'searchKindApi'
} as const;

const kindLabel = (kind: ApiKind) => t(KIND_KEYS[kind]);

// 面包屑式的小字用纯文本，去掉主题标题里可能带的行内代码反引号
const plain = (s: string) => s.replace(/`/g, '');

const sectionKey = (entry: { topicId: string; sectionIndex?: number; heading: string }) =>
  `s|${entry.topicId}|${entry.sectionIndex ?? 'article'}|${entry.heading}`;
const apiKey = (entry: { topicId: string; name: string }) => `a|${entry.topicId}|${entry.name}`;
const topicKey = (entry: { topicId: string }) => `t|${entry.topicId}`;

// 键盘导航按显示顺序摊平：正文 → 函数/API → 主题
const flatTargets = computed<TopicTarget[]>(() => [
  ...results.value.sections.map((entry) => ({
    topicId: entry.topicId,
    sectionIndex: entry.sectionIndex,
    term: entry.term,
  })),
  ...results.value.apis.map((entry) => ({
    topicId: entry.topicId,
    sectionIndex: entry.sectionIndex,
    rowIndex: entry.rowIndex,
  })),
  ...results.value.topics.map((entry) => ({ topicId: entry.topicId })),
]);

const activeIndex = ref(-1);
const activeKey = computed(() => {
  const index = activeIndex.value;
  if (index < 0) return '';
  const sections = results.value.sections;
  if (index < sections.length) return sectionKey(sections[index]);
  const apiIndex = index - sections.length;
  if (apiIndex < results.value.apis.length) return apiKey(results.value.apis[apiIndex]);
  const topicIndex = apiIndex - results.value.apis.length;
  return results.value.topics[topicIndex] ? topicKey(results.value.topics[topicIndex]) : '';
});

const openAt = (index: number) => {
  const target = flatTargets.value[index];
  if (!target) return;
  emit('open-topic', target);
};

const onKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape') {
    e.preventDefault();
    emit('close');
    return;
  }
  const total = flatTargets.value.length;
  if (total === 0) return;
  if (e.key === 'ArrowDown') {
    e.preventDefault();
    activeIndex.value = (activeIndex.value + 1) % total;
    void scrollActiveIntoView();
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    activeIndex.value = activeIndex.value <= 0 ? total - 1 : activeIndex.value - 1;
    void scrollActiveIntoView();
  } else if (e.key === 'Enter') {
    e.preventDefault();
    openAt(activeIndex.value < 0 ? 0 : activeIndex.value);
  }
};

const scrollActiveIntoView = async () => {
  await nextTick();
  const node = document.querySelector<HTMLElement>('.result-row.is-keyboard-active');
  node?.scrollIntoView({ block: 'nearest' });
};

watch(() => props.query, () => {
  activeIndex.value = -1;
});

onMounted(() => window.addEventListener('keydown', onKeydown, true));
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown, true));

interface SnippetPart {
  text: string;
  hit: boolean;
}

const highlightParts = (snippet: string, term: string): SnippetPart[] => {
  const q = term.trim().toLowerCase();
  if (!q) return [{ text: snippet, hit: false }];
  const lower = snippet.toLowerCase();
  const parts: SnippetPart[] = [];
  let from = 0;
  let at = lower.indexOf(q);
  while (at >= 0) {
    if (at > from) parts.push({ text: snippet.slice(from, at), hit: false });
    parts.push({ text: snippet.slice(at, at + q.length), hit: true });
    from = at + q.length;
    at = lower.indexOf(q, from);
  }
  if (from < snippet.length) parts.push({ text: snippet.slice(from), hit: false });
  return parts;
};
</script>

<template>
  <div class="tutor-search">
    <div v-if="results.total === 0" class="search-empty">
      <span class="material-symbols-rounded empty-icon">search_off</span>
      <p>{{ t('searchNoResult') }}</p>
    </div>

    <template v-else>
      <!-- 正文：命中文章里的小节、提示、表格或代码，打开后定位并高亮命中词 -->
      <div v-if="results.sections.length" class="result-group">
        <div class="group-title">{{ tf('searchGroupSection', { count: results.sections.length }) }}</div>
        <button v-for="entry in results.sections" :key="sectionKey(entry)" type="button" class="result-row"
          :class="{ 'is-keyboard-active': activeKey === sectionKey(entry) }"
          @click="emit('open-topic', {
            topicId: entry.topicId,
            sectionIndex: entry.sectionIndex,
            term: entry.term
          })">
          <span class="row-main">
            <span class="kind-chip chip-section">{{ t('searchKindSection') }}</span>
            <span class="row-name is-topic">
              <TutorialFormattedText :text="entry.heading || plain(entry.topicTitle)" />
            </span>
          </span>
          <span class="row-snippet">
            <template v-for="(part, pi) in highlightParts(entry.snippet, entry.term)" :key="pi">
              <mark v-if="part.hit">{{ part.text }}</mark>
              <template v-else>{{ part.text }}</template>
            </template>
          </span>
          <span class="row-where">{{ entry.seriesTitle }} · {{ plain(entry.topicTitle) }}</span>
        </button>
      </div>

      <!-- 函数 / 方法 / API 条目（从各主题的速查表派生） -->
      <div v-if="results.apis.length" class="result-group">
        <div class="group-title">{{ tf('searchGroupApi', { count: results.apis.length }) }}</div>
        <button v-for="entry in results.apis" :key="entry.topicId + '|' + entry.name" type="button" class="result-row"
          :class="{ 'is-keyboard-active': activeKey === apiKey(entry) }"
          @click="emit('open-topic', {
            topicId: entry.topicId,
            sectionIndex: entry.sectionIndex,
            rowIndex: entry.rowIndex
          })">
          <span class="row-main">
            <span class="kind-chip">{{ kindLabel(entry.kind) }}</span>
            <span class="row-name">{{ entry.name }}</span>
          </span>
          <span class="row-detail">{{ entry.detail }}</span>
          <span class="row-where">{{ entry.seriesTitle }} · {{ plain(entry.topicTitle) }}</span>
        </button>
      </div>

      <!-- 主题（标题 / 摘要命中） -->
      <div v-if="results.topics.length" class="result-group">
        <div class="group-title">{{ tf('searchGroupTopic', { count: results.topics.length }) }}</div>
        <button v-for="topic in results.topics" :key="topic.topicId" type="button" class="result-row"
          :class="{ 'is-keyboard-active': activeKey === topicKey(topic) }"
          @click="emit('open-topic', { topicId: topic.topicId })">
          <span class="row-main">
            <span class="row-name is-topic"><TutorialFormattedText :text="topic.title" /></span>
          </span>
          <span class="row-detail"><TutorialFormattedText :text="topic.summary" /></span>
          <span class="row-where">{{ topic.seriesTitle }} · {{ plain(topic.stageTitle) }}</span>
        </button>
      </div>
    </template>
  </div>
</template>

<style scoped>
.tutor-search {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 4px 4px 12px;
}

.search-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 32px 16px;
  color: var(--text-tertiary);
  font-size: 0.8125rem;
  text-align: center;
}

.search-empty .empty-icon {
  font-size: 1.75rem;
}

.search-empty p {
  margin: 0;
}

.result-group {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin-bottom: 6px;
}

.group-title {
  padding: 8px 8px 4px;
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--text-secondary);
}

.result-row {
  display: flex;
  flex-direction: column;
  gap: 2px;
  width: 100%;
  padding: 6px 8px;
  border: none;
  border-radius: 8px;
  background: transparent;
  color: var(--text-color);
  text-align: left;
  cursor: pointer;
  font-family: inherit;
  transition: background-color var(--motion-effects-fast);
}

.result-row:hover,
.result-row.is-keyboard-active {
  background-color: var(--secondary-container);
}

.result-row.is-keyboard-active {
  outline: 2px solid var(--primary);
  outline-offset: -2px;
}

.result-row:focus-visible {
  outline: 2px solid var(--primary);
  outline-offset: -2px;
}

.row-main {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}

.kind-chip {
  flex-shrink: 0;
  padding: 0 6px;
  border-radius: 9999px;
  background-color: var(--surface-variant);
  color: var(--text-secondary);
  font-size: 0.6875rem;
  line-height: 16px;
}

.kind-chip.chip-section {
  background-color: var(--primary-container);
  color: var(--on-primary-container);
}

.row-name {
  font-family: var(--font-mono);
  font-size: 0.8125rem;
  font-weight: 600;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.row-name.is-topic {
  font-family: inherit;
  font-size: 0.8125rem;
}

.row-snippet,
.row-detail,
.row-where {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.row-snippet {
  font-size: 0.75rem;
  color: var(--text-secondary);
}

.row-snippet mark {
  padding: 0 2px;
  border-radius: 3px;
  background-color: color-mix(in srgb, var(--primary) 26%, transparent);
  color: inherit;
  font-weight: 700;
}

.row-detail {
  font-size: 0.75rem;
  color: var(--text-secondary);
}

.row-where {
  font-size: 0.6875rem;
  color: var(--text-tertiary);
}
</style>
