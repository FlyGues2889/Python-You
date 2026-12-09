<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue';
import { t } from './i18n';
import type { DocGroup, DocPage } from './content';

// 侧栏按桌面端工作区文件树组织：group 是文件夹，page 是文件；
// 行高、图标与缩进沿用 src/components/FileTree.vue 的取值。
const props = defineProps<{
  groups: DocGroup[];
  pages: DocPage[];
  activeId: string;
}>();

const emit = defineEmits<{
  (e: 'select', id: string): void;
}>();

const OPEN_KEY = 'python_you_doc_tree';

const query = ref('');
const openState = reactive<Record<string, boolean>>(readOpenState());

function readOpenState(): Record<string, boolean> {
  try {
    const raw = localStorage.getItem(OPEN_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    if (!parsed || typeof parsed !== 'object') return {};
    const state: Record<string, boolean> = {};
    for (const [key, value] of Object.entries(parsed)) {
      if (typeof value === 'boolean') state[key] = value;
    }
    return state;
  } catch {
    return {};
  }
}

const persist = () => {
  try {
    localStorage.setItem(OPEN_KEY, JSON.stringify({ ...openState }));
  } catch {}
};

const isOpen = (id: string) => openState[id] ?? true;

const setOpen = (id: string, value: boolean) => {
  if (isOpen(id) === value) return;
  openState[id] = value;
  persist();
};

const openActiveGroup = () => {
  const group = props.pages.find((entry) => entry.id === props.activeId)?.group;
  if (group && !isOpen(group)) setOpen(group, true);
};

watch(() => props.activeId, openActiveGroup, { immediate: true });

const visibleGroups = computed(() => {
  const keyword = query.value.trim().toLowerCase();
  return props.groups
    .map((group) => ({
      ...group,
      pages: props.pages.filter((entry) =>
        entry.group === group.id
        && (!keyword || `${entry.title} ${entry.summary}`.toLowerCase().includes(keyword)),
      ),
    }))
    .filter((group) => group.pages.length > 0);
});
</script>

<template>
  <nav class="doc-tree" :aria-label="t('docsAria')">
    <div class="tree-search">
      <m3e-search-bar clearable @clear="query = ''">
        <span slot="leading" class="material-symbols-rounded">search</span>
        <input slot="input" v-model="query" :placeholder="t('treeSearchPlaceholder')"
          :aria-label="t('treeSearchAria')" />
      </m3e-search-bar>
    </div>

    <div class="tree-scroll">
      <m3e-action-list v-if="!query.trim()" class="tree-list">
        <m3e-expandable-list-item v-for="group in visibleGroups" :key="group.id" class="tree-group"
          :open="isOpen(group.id)" @opening="setOpen(group.id, true)" @closing="setOpen(group.id, false)">
          <span slot="leading" class="material-symbols-rounded-fill">
            {{ isOpen(group.id) ? 'folder_open' : 'folder' }}
          </span>
          <span class="tree-name">{{ group.label }}</span>

          <div slot="items" class="tree-children">
            <m3e-list-action v-for="entry in group.pages" :key="entry.id" class="tree-row"
              :class="{ 'is-active': entry.id === activeId }"
              :aria-current="entry.id === activeId ? 'page' : undefined" @click="emit('select', entry.id)">
              <span slot="leading"
                :class="entry.id === activeId ? 'material-symbols-rounded-fill' : 'material-symbols-rounded'">
                {{ entry.icon }}
              </span>
              <span class="tree-name">{{ entry.title }}</span>
            </m3e-list-action>
          </div>
        </m3e-expandable-list-item>
      </m3e-action-list>

      <template v-else>
        <div v-for="group in visibleGroups" :key="group.id" class="tree-result">
          <p class="result-label">{{ group.label }}</p>
          <m3e-action-list class="tree-list">
            <m3e-list-action v-for="entry in group.pages" :key="entry.id" class="tree-row"
              :class="{ 'is-active': entry.id === activeId }"
              :aria-current="entry.id === activeId ? 'page' : undefined" @click="emit('select', entry.id)">
              <span slot="leading"
                :class="entry.id === activeId ? 'material-symbols-rounded-fill' : 'material-symbols-rounded'">
                {{ entry.icon }}
              </span>
              <span class="tree-name">{{ entry.title }}</span>
            </m3e-list-action>
          </m3e-action-list>
        </div>
        <p v-if="visibleGroups.length === 0" class="tree-empty">{{ t('treeEmpty') }}</p>
      </template>
    </div>
  </nav>
</template>

<style scoped>
.doc-tree {
  display: flex;
  flex-direction: column;
  min-height: 0;
  flex: 1;
}

.tree-search {
  flex-shrink: 0;
  padding: 0 10px 6px;
}

.tree-scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 2px 10px 16px;
  overscroll-behavior: contain;
  scrollbar-width: thin;
}

.tree-list {
  overflow: visible;
  --m3e-list-item-one-line-height: 2rem;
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

.tree-group {
  --m3e-list-item-container-shape: 8px;
  --m3e-list-item-hover-container-shape: 8px;
  --m3e-list-item-focus-container-shape: 8px;
  --m3e-expandable-list-item-toggle-icon-container-width: 28px;
  --m3e-expandable-list-item-toggle-icon-size: 18px;
  --m3e-expandable-list-item-expanded-toggle-icon-container-color: transparent;
  --m3e-expandable-list-item-expanded-container-color: transparent;
}

.tree-group [slot='leading'] {
  color: var(--secondary);
}

.tree-children {
  display: flex;
  flex-direction: column;
}

.tree-row {
  --m3e-list-item-leading-space: 22px;
  --m3e-list-item-container-shape: 8px;
  --m3e-list-item-hover-container-shape: 8px;
  --m3e-list-item-focus-container-shape: 8px;
  color: var(--text-secondary);
}

.tree-row.is-active {
  color: var(--primary);
  font-weight: 600;
  --m3e-list-item-container-color: var(--primary-container);
  --m3e-list-item-label-color: var(--on-primary-container);
}

.tree-row.is-active [slot='leading'] {
  color: var(--primary);
}

.tree-name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.tree-result + .tree-result {
  margin-top: 6px;
}

.result-label {
  margin: 10px 10px 2px;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  color: var(--text-secondary);
}

.tree-empty {
  padding: 14px 10px;
  font-size: 0.82rem;
  color: var(--text-secondary);
}
</style>
