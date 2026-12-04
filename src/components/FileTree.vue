<script setup lang="ts">
import { ref, computed, onBeforeUnmount, onMounted } from 'vue';
import { FSItem } from '../types';
import FileTreeNode from './FileTreeNode.vue';
import { useI18n } from '../utils/i18n';

import { vAutofocus, isOverlayCloseBlur, focusInlineInput } from '../utils/inlineEdit';
import { useScrollbarWidthVar } from '../utils/scrollbarGutter';

const props = defineProps<{
  workspaceItems: FSItem[];
  activeFileId: string | null;
  workspaceRoot?: string | null;
}>();

const emit = defineEmits<{
  (e: 'select-file', file: FSItem): void;
  (e: 'toggle-folder', item: FSItem): void;
  (e: 'create-file', parentId: string | null, name: string): void;
  (e: 'create-folder', parentId: string | null, name: string): void;
  (e: 'rename-item', item: FSItem, newName: string): void;
  (e: 'delete-item', item: FSItem): void;
  (e: 'run-file', item: FSItem): void;
  (e: 'download-file', item: FSItem): void;
  (e: 'contextmenu-filetree', event: MouseEvent, item: FSItem | null): void;
  (e: 'show-toast', msg: string): void;
}>();

const { t } = useI18n();
const searchQuery = ref('');
const listRef = ref<HTMLElement | null>(null);

useScrollbarWidthVar(listRef, '--tree-scrollbar-width');


// 原生本地工作区时，标题显示根目录名
const rootName = computed(() => {
  if (!props.workspaceRoot) return null;
  const parts = props.workspaceRoot.split(/[\\/]/).filter(Boolean);
  return parts[parts.length - 1] || props.workspaceRoot;
});

// Inline creation and rename state
const creatingState = ref<{ parentId: string | null; isFolder: boolean } | null>(null);
const editingItemId = ref<string | null>(null);
const rootNewName = ref('');

const ensureFolderOpen = (folderId: string) => {
  const findAndOpen = (items: FSItem[]): boolean => {
    for (const item of items) {
      if (item.id === folderId && item.isFolder) {
        if (!item.isOpen) {
          emit('toggle-folder', item);
        }
        return true;
      }
      if (item.children && findAndOpen(item.children)) return true;
    }
    return false;
  };
  findAndOpen(props.workspaceItems);
};

const startCreateFile = (parentId: string | null = null) => {
  editingItemId.value = null;
  creatingState.value = { parentId, isFolder: false };
  rootNewName.value = '';
  if (parentId) {
    ensureFolderOpen(parentId);
  }
};

const startCreateFolder = (parentId: string | null = null) => {
  editingItemId.value = null;
  creatingState.value = { parentId, isFolder: true };
  rootNewName.value = '';
  if (parentId) {
    ensureFolderOpen(parentId);
  }
};

const startRename = (item: FSItem) => {
  creatingState.value = null;
  editingItemId.value = item.id;
};

// 文件名合法性校验（安全需求 FR-2.3 / NFR-5.2）：
// 拒绝路径分隔符、Windows 保留字符、控制字符与 ..（防止逃逸工作区根目录）
const INVALID_NAME_RE = /[/\\:*?"<>|]/;
const hasControlChar = (name: string) => [...name].some((ch) => ch.charCodeAt(0) < 32);
const isValidName = (name: string) => {
  const trimmed = name.trim();
  return (
    trimmed !== '' &&
    trimmed !== '.' &&
    trimmed !== '..' &&
    !trimmed.includes('..') &&
    !hasControlChar(trimmed) &&
    !INVALID_NAME_RE.test(trimmed)
  );
};

const handleConfirmCreate = (parentId: string | null, name: string, isFolder: boolean) => {
  let finalName = name.trim();
  if (!finalName) {
    cancelInline();
    return;
  }
  if (!isFolder && !finalName.includes('.')) {
    finalName += '.py';
  }
  if (!isValidName(finalName)) {
    // 校验失败：保持内联输入框，提示用户修改，不提交、不静默通过
    emit('show-toast', t('invalidFileName'));
    return;
  }
  if (isFolder) {
    emit('create-folder', parentId, finalName);
  } else {
    emit('create-file', parentId, finalName);
  }
  cancelInline();
};

const handleConfirmCreateRoot = () => {
  if (!creatingState.value) return;
  handleConfirmCreate(creatingState.value.parentId, rootNewName.value, creatingState.value.isFolder);
};

// 失焦提交前先排除「浮层关闭抢焦」（右键菜单里点新建时会先被抢一次焦点，见 utils/inlineEdit.ts）
const onRootCreateBlur = (e: FocusEvent) => {
  const el = e.target as HTMLElement;
  if (isOverlayCloseBlur(el)) {
    focusInlineInput(el);
    return;
  }
  handleConfirmCreateRoot();
};

const handleConfirmRename = (item: FSItem, newName: string) => {
  const finalName = newName.trim();
  if (finalName === item.name) {
    editingItemId.value = null;
    return;
  }
  if (!finalName) {
    editingItemId.value = null;
    return;
  }
  if (!isValidName(finalName)) {
    // 校验失败：保持重命名编辑状态，提示用户修改
    emit('show-toast', t('invalidFileName'));
    return;
  }
  emit('rename-item', item, finalName);
  editingItemId.value = null;
};

const cancelInline = () => {
  creatingState.value = null;
  editingItemId.value = null;
  rootNewName.value = '';
};

// 内联新建行在输入框没拿到焦点时不会触发 blur，点击别处会一直留着；这里兜底关闭。
// 输入框已聚焦时交给 blur 的提交/取消逻辑，避免丢掉用户已输入的合法文件名。
const onDocumentPointerDown = (e: PointerEvent) => {
  if (!creatingState.value) return;
  const target = e.target as HTMLElement | null;
  if (target?.closest('.tree-inline-create')) return;
  const active = document.activeElement;
  if (active instanceof HTMLInputElement && active.classList.contains('node-inline-input')) {
    active.blur();
    // 某些容器会 preventDefault 抢焦点，blur 事件不一定送达；下一拍仍未关闭就直接取消
    setTimeout(() => {
      if (creatingState.value) cancelInline();
    }, 0);
  } else {
    cancelInline();
  }
};

onMounted(() => document.addEventListener('pointerdown', onDocumentPointerDown, true));
onBeforeUnmount(() => document.removeEventListener('pointerdown', onDocumentPointerDown, true));

// 供父组件（App 的右键菜单“重命名”）触发内联重命名输入
defineExpose({ startRename, startCreateFile, startCreateFolder });

// Filtered tree logic
const filteredItems = computed(() => {
  if (!searchQuery.value.trim()) return props.workspaceItems;
  const q = searchQuery.value.toLowerCase().trim();

  const filterNodes = (nodes: FSItem[]): FSItem[] => {
    return nodes.reduce<FSItem[]>((acc, item) => {
      if (item.isFolder && item.children) {
        const matchingChildren = filterNodes(item.children);
        if (matchingChildren.length > 0 || item.name.toLowerCase().includes(q)) {
          acc.push({ ...item, isOpen: true, children: matchingChildren });
        }
      } else if (item.name.toLowerCase().includes(q)) {
        acc.push(item);
      }
      return acc;
    }, []);
  };

  return filterNodes(props.workspaceItems);
});
</script>

<template>
  <div class="attached-file-tree">
    <div class="tree-content">
      <!-- Tree Header Bar -->
      <m3e-list-item class="tree-header-item">
        <span slot="overline" class="tree-root-overline">{{ t('explorerLabel') }}</span>
        <span class="tree-root-name">{{ rootName || t('workspace') }}</span>
      </m3e-list-item>

      <!-- Quick Filter Search Input -->
      <div class="search-box">
        <m3e-search-bar class="tree-search-bar" clearable @clear="searchQuery = ''">
          <span slot="leading" class="material-symbols-rounded">search</span>
          <input slot="input" v-model="searchQuery"/>
        </m3e-search-bar>
      </div>

      <!-- File Tree Node List -->
      <div ref="listRef" class="tree-node-list" @contextmenu.prevent="(e: MouseEvent) => emit('contextmenu-filetree', e, null)">
        <m3e-action-list class="tree-action-list">
          <!-- Inline Create Row at Root Level -->
          <m3e-list-item v-if="creatingState && creatingState.parentId === null" class="tree-inline-create">
            <span slot="leading" class="material-symbols-rounded-fill"
              :style="{ color: creatingState.isFolder ? 'var(--accent-amber-text)' : 'var(--text-secondary)' }">{{ creatingState.isFolder ? 'folder' : 'code_blocks' }}</span>
            <input v-autofocus v-model="rootNewName" type="text" class="node-inline-input"
              :placeholder="creatingState.isFolder ? t('folderNamePlaceholder') : t('fileNamePlaceholder')"
              @keyup.enter="handleConfirmCreateRoot" @keyup.esc="cancelInline" @blur="onRootCreateBlur"
              @click.stop @mousedown.stop @keydown.stop />
          </m3e-list-item>

          <div v-if="filteredItems.length === 0 && (!creatingState || creatingState.parentId !== null)"
            class="empty-tree-state">
            <span class="material-symbols-rounded empty-icon">folder_off</span>
            <p>{{ t('noMatchingFiles') }}</p>
          </div>

          <FileTreeNode v-for="item in filteredItems" :key="item.id" :item="item" :active-file-id="activeFileId"
            :editing-item-id="editingItemId"
            :creating-parent-id="creatingState ? creatingState.parentId : null"
            :creating-is-folder="creatingState ? creatingState.isFolder : false"
            @select-file="f => emit('select-file', f)" @toggle-folder="f => emit('toggle-folder', f)"
            @start-create-file="p => startCreateFile(p)" @start-create-folder="p => startCreateFolder(p)"
            @start-rename="f => startRename(f)" @confirm-create="(p, n, isF) => handleConfirmCreate(p, n, isF)"
            @confirm-rename="(f, n) => handleConfirmRename(f, n)" @cancel-inline="cancelInline"
            @delete-item="f => emit('delete-item', f)" @run-file="f => emit('run-file', f)"
            @download-file="f => emit('download-file', f)"
            @contextmenu-item="(e, f) => emit('contextmenu-filetree', e, f)" />
        </m3e-action-list>
      </div>

    </div>
  </div>
</template>

<style scoped>
.attached-file-tree {
  width: 100%;
  height: 100%;
  min-width: 0;
  background-color: var(--surface-color);
  display: flex;
  flex-direction: column;
  user-select: none;
}

.tree-content {
  display: flex;
  flex-direction: column;
  height: 100%;
  min-width: 0;
  overflow: hidden;
}

.search-box {
  padding: 4px 12px 8px 12px;
  position: relative;
  display: flex;
  align-items: center;
}

.tree-search-bar {
  flex: 1;
  /* 不设下限：拉窄资源管理器时搜索条会顶出面板（输入框在组件内已是 min-width:0，
     这里放手让它跟着面板收缩） */
  min-width: 0;
}

.tree-node-list {
  flex: 1;
  min-height: 0;
  /* 始终显示滚动条：避免列表高度变化时行宽/右边距跟着跳。
     滚动条宽度实测后写进 --tree-scrollbar-width，右侧内边距扣掉它，
     让内容左右两侧的视觉边距同为 12px（与搜索框/头部一致）。 */
  overflow-y: scroll;
  overflow-x: hidden;
  scrollbar-width: thin;
  scrollbar-color: color-mix(in srgb, var(--outline) 40%, transparent) transparent;
  padding: 4px 12px;
  padding-right: max(0px, calc(12px - var(--tree-scrollbar-width, 0px)));
}

/* M3E 动作列表 */
.tree-action-list {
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

.empty-tree-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 32px 16px;
  color: var(--text-tertiary);
  font-size: 0.8125rem;
}

.empty-icon {
  font-size: 2rem;
  margin-bottom: 8px;
}

.tree-inline-create {
  --m3e-list-item-leading-color: var(--text-secondary);
}

.tree-inline-create [slot="leading"] {
  font-size: 18px;
}

.node-inline-input {
  width: 100%;
  min-width: 0;
  height: 26px;
  padding: 0 8px;
  font-size: 0.8125rem;
  font-family: inherit;
  border: 1px solid var(--border-color-muted);
  border-radius: 8px;
  background-color: var(--surface-variant);
  color: var(--text-color);
  outline: none;
  box-sizing: border-box;
  transition: border-color var(--motion-effects-fast), border-width var(--motion-effects-fast), background-color var(--motion-effects-fast);
}

.node-inline-input:focus {
  border: 2px solid var(--primary);
  border-radius: 8px;
  padding: 0 7px;
  background-color: var(--surface-color);
}


.tree-header-item {
  margin-top: -0.2rem;
  min-width: 0;
  overflow: hidden;
  --md-sys-density-scale: -2;
  --m3e-list-item-container-color: var(--surface-color);
}

.tree-root-name {
  display: block;
  min-width: 0;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.tree-root-overline {
  display: block;
  min-width: 0;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
