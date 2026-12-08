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

// 分组手风琴：同一时刻只展开一组；标题在前、正文在后，API 单独占一行
type GroupId = 'sections' | 'apis' | 'topics';

/** 显示顺序：主题 + 正文共一行，函数 / 方法 / API 换行 */
const GROUP_ORDER: readonly GroupId[] = ['topics', 'sections', 'apis'];

/** 默认展开的优先级（与显示顺序无关）：正文命中通常最相关 */
const DEFAULT_OPEN_ORDER: readonly GroupId[] = ['sections', 'apis', 'topics'];

const groupCounts = computed<Record<GroupId, number>>(() => ({
  sections: results.value.sections.length,
  apis: results.value.apis.length,
  topics: results.value.topics.length,
}));

const firstFilledGroup = (): GroupId | '' =>
  DEFAULT_OPEN_ORDER.find(id => groupCounts.value[id] > 0) || '';

// 吸附条只列有结果的分组：标题里带条数，宽度不够时换行而不是截断
const groups = computed(() => {
  const meta: { id: GroupId; label: string }[] = [];
  for (const id of GROUP_ORDER) {
    if (groupCounts.value[id] === 0) continue;
    if (id === 'sections') meta.push({ id, label: tf('searchGroupSection', { count: groupCounts.value[id] }) });
    if (id === 'apis') meta.push({ id, label: tf('searchGroupApi', { count: groupCounts.value[id] }) });
    if (id === 'topics') meta.push({ id, label: tf('searchGroupTopic', { count: groupCounts.value[id] }) });
  }
  return meta;
});

const openGroup = ref<GroupId | ''>(firstFilledGroup());

const activeIndex = ref(-1);

// m3e-filter-chip-set 把 chip 的 change 拦在内部再冒泡一份，这里按集合的当前值同步展开项
const onGroupChange = (e: Event) => {
  const value = (e.currentTarget as (HTMLElement & { value: unknown }) | null)?.value;
  activeIndex.value = -1;
  if (typeof value === 'string' && GROUP_ORDER.includes(value as GroupId)) {
    openGroup.value = value as GroupId;
    return;
  }
  // 单选组里点当前项会取消选中：chip 自己已经取消高亮，这里分两帧恢复默认分组，
  // 既把状态写回去（否则 vnode 值没变、Vue 不会重新下发 selected），也避免下面一片空白
  const fallback = firstFilledGroup();
  openGroup.value = '';
  void nextTick(() => {
    openGroup.value = fallback;
  });
};

// 键盘导航只在展开的分组里走：收起的分组不参与 Tab / 方向键
interface FlatItem {
  key: string;
  target: TopicTarget;
}

const flatItems = computed<FlatItem[]>(() => {
  const items: FlatItem[] = [];
  if (openGroup.value === 'sections') {
    for (const entry of results.value.sections) {
      items.push({
        key: sectionKey(entry),
        target: { topicId: entry.topicId, sectionIndex: entry.sectionIndex, term: entry.term },
      });
    }
  }
  if (openGroup.value === 'apis') {
    for (const entry of results.value.apis) {
      items.push({
        key: apiKey(entry),
        target: { topicId: entry.topicId, sectionIndex: entry.sectionIndex, rowIndex: entry.rowIndex },
      });
    }
  }
  if (openGroup.value === 'topics') {
    for (const entry of results.value.topics) {
      items.push({ key: topicKey(entry), target: { topicId: entry.topicId } });
    }
  }
  return items;
});

const flatTargets = computed<TopicTarget[]>(() => flatItems.value.map(item => item.target));

const activeKey = computed(() => flatItems.value[activeIndex.value]?.key || '');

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
  // 继续输入时保留用户已经展开的分组；只有那一组没结果了才切到首个有结果的分组
  if (!openGroup.value || groupCounts.value[openGroup.value] === 0) {
    openGroup.value = firstFilledGroup();
  }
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
      <!-- 分组头吸附在顶部：无论哪一组展开、列表多长，三组始终可见。
           关掉选中勾：勾会在选中时撑宽 chip，把同排的下一项挤过去 -->
      <m3e-filter-chip-set class="group-tabs" aria-label="搜索结果分组"
        @change="onGroupChange">
        <template v-for="(group, index) in groups" :key="group.id">
          <span v-if="group.id === 'apis' && index > 0" class="tab-break" aria-hidden="true"></span>
          <m3e-filter-chip :value="group.id" :selected="openGroup === group.id">
            {{ group.label }}
          </m3e-filter-chip>
        </template>
      </m3e-filter-chip-set>

      <!-- 正文：命中文章里的小节、提示、表格或代码，打开后定位并高亮命中词 -->
      <div v-show="openGroup === 'sections'" class="group-body">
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
      <div v-show="openGroup === 'apis'" class="group-body">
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
      <div v-show="openGroup === 'topics'" class="group-body">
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
  gap: 0;
  /* 纵向内边距全部交给吸附条自己：容器再留 padding/gap 会在条上方多出一层空隙 */
  padding: 0 4px 12px;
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

/* 分组吸附条：m3e-filter-chip 单选组，整条随滚动钉在顶部，三组在任何滚动位置都能点到。
   chip-set 默认 inline-flex，这里改成占满宽度，否则吸顶时只有 chip 那一小段盖住滚动内容；
   底色取宿主容器色（侧栏 --surface-color / 阅读区 --bg-color），否则行会从下面透出来；
   --tutor-search-sticky-top 留给宿主微调吸附位置（滚动容器带内边距时可下压到边缘） */
.group-tabs {
  position: sticky;
  top: var(--tutor-search-sticky-top, 0px);
  z-index: 2;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  width: 100%;
  box-sizing: border-box;
  padding: 4px 4px 6px;
  background-color: var(--tutor-search-surface, var(--bg-color));
  --m3e-chip-set-spacing: 4px;
  --m3e-chip-container-height: 1.6rem;
  --m3e-chip-label-text-font-size: 0.8rem;
  --m3e-chip-padding-start: 10px;
  --m3e-chip-padding-end: 10px;
}

/* 强制换行用的零高占位：把后面的分组推到第二行 */
.tab-break {
  flex-basis: 100%;
  height: 0;
}

.group-body {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 2px 0 6px;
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
