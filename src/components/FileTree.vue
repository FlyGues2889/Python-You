<script setup lang="ts">
import { ref, computed, onBeforeUnmount, onMounted, reactive } from 'vue';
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
  (e: 'move-item', item: FSItem, targetFolderId: string | null): void;
  (e: 'refresh-workspace'): void;
  (e: 'contextmenu-filetree', event: MouseEvent, item: FSItem | null): void;
  (e: 'show-toast', msg: string): void;
}>();

const { t } = useI18n();
const searchQuery = ref('');
const listRef = ref<HTMLElement | null>(null);

useScrollbarWidthVar(listRef, '--tree-scrollbar-width');

// ---- 文件树拖拽移动：把文件/文件夹拖到目标文件夹（或根目录） ----
type FsPress = { itemId: string; startX: number; startY: number; dragging: boolean; threshold: number };

const fsDrag = reactive({
  active: false,
  item: null as FSItem | null,
  x: 0,
  y: 0,
  overRoot: false,
});
const dropTargetId = ref<string | null>(null);
const dropLine = ref<{ left: number; top: number; width: number } | null>(null);
const suppressClick = ref(false);
let fsPress: FsPress | null = null;
let suppressClickTimer: ReturnType<typeof setTimeout> | null = null;

// 拖动热点：每次 pointermove 都要按 id 找节点，用扁平索引避免递归扫描整棵树
const itemMap = computed(() => {
  const map = new Map<string, FSItem>();
  const walk = (items: FSItem[]) => {
    for (const item of items) {
      map.set(item.id, item);
      if (item.children) walk(item.children);
    }
  };
  walk(props.workspaceItems);
  return map;
});

const isDescendantOf = (item: FSItem, id: string): boolean => {
  if (!item.children) return false;
  return item.children.some((child) => child.id === id || isDescendantOf(child, id));
};

const clearDragListeners = () => {
  window.removeEventListener('pointermove', onDragPointerMove);
  window.removeEventListener('pointerup', onDragPointerUp);
  window.removeEventListener('pointercancel', onDragPointerCancel);
};

const resetFsDrag = () => {
  fsPress = null;
  clearDragListeners();
  document.body.classList.remove('is-fs-dragging');
  fsDrag.active = false;
  fsDrag.item = null;
  fsDrag.x = 0;
  fsDrag.y = 0;
  fsDrag.overRoot = false;
  dropTargetId.value = null;
  dropLine.value = null;
};

const syncDropTarget = (x: number, y: number) => {
  fsDrag.x = x;
  fsDrag.y = y;
  const dragItem = fsDrag.item;
  const list = listRef.value;
  if (!dragItem || !list) {
    dropTargetId.value = null;
    dropLine.value = null;
    fsDrag.overRoot = false;
    return;
  }
  const el = document.elementFromPoint(x, y) as HTMLElement | null;
  if (!el || !list.contains(el)) {
    dropTargetId.value = null;
    dropLine.value = null;
    fsDrag.overRoot = false;
    return;
  }
  const row = el.closest('[data-fs-item-id]') as HTMLElement | null;
  if (row) {
    const target = itemMap.value.get(row.dataset.fsItemId || '') || null;
    const valid = !!target
      && target.isFolder
      && target.id !== dragItem.id
      && dragItem.parentId !== target.id
      && !(dragItem.isFolder && isDescendantOf(dragItem, target.id));
    dropTargetId.value = valid ? target!.id : null;
    fsDrag.overRoot = false;
    if (valid) {
      // 指示线落在目标文件夹的子级缩进处，线的高度/缩进直接告诉用户文件将进入哪一层
      const listRect = list.getBoundingClientRect();
      const rowRect = row.getBoundingClientRect();
      dropLine.value = {
        left: rowRect.left - listRect.left + list.scrollLeft + 24,
        top: rowRect.top - listRect.top + list.scrollTop + 32,
        width: Math.max(0, rowRect.width - 24 - 12),
      };
    } else {
      dropLine.value = null;
    }
    return;
  }
  // 空白区域 = 工作区根目录；已在根目录的项不显示根落点
  dropTargetId.value = null;
  dropLine.value = null;
  fsDrag.overRoot = dragItem.parentId !== null;
};

const onDragPointerMove = (e: PointerEvent) => {
  if (!fsPress) return;
  if (!fsPress.dragging) {
    if (Math.hypot(e.clientX - fsPress.startX, e.clientY - fsPress.startY) < fsPress.threshold) return;
    const item = itemMap.value.get(fsPress.itemId);
    if (!item) {
      resetFsDrag();
      return;
    }
    fsPress.dragging = true;
    fsDrag.active = true;
    fsDrag.item = item;
    document.body.classList.add('is-fs-dragging');
  }
  e.preventDefault();
  syncDropTarget(e.clientX, e.clientY);
};

const onDragPointerUp = () => {
  const press = fsPress;
  const item = fsDrag.item;
  const targetId = dropTargetId.value;
  const toRoot = fsDrag.overRoot;
  const wasDragging = !!press?.dragging;
  const moved = wasDragging && !!(targetId || toRoot);
  resetFsDrag();
  if (!wasDragging || !item) return;
  // 只有真的落到了新位置才拦掉随后的 click；否则轻点被阈值误判成拖拽时，
  // 点击会被吞掉，表现为“点一次没反应”
  if (!moved) return;
  suppressClick.value = true;
  if (suppressClickTimer) clearTimeout(suppressClickTimer);
  suppressClickTimer = setTimeout(() => {
    suppressClick.value = false;
    suppressClickTimer = null;
  }, 0);
  if (targetId) emit('move-item', item, targetId);
  else if (toRoot) emit('move-item', item, null);
};

const onDragPointerCancel = () => resetFsDrag();

const onDragKeyDown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && fsPress) {
    e.preventDefault();
    resetFsDrag();
  }
};

const onListPointerDown = (e: PointerEvent) => {
  if (e.button !== 0) return;
  const target = e.target as HTMLElement | null;
  if (!target) return;
  if (target.closest('.node-actions, input, button, .node-inline-input')) return;
  // 触摸/手写笔只在图标上起手拖动：行的其余区域要留给列表滚动，
  // 否则浏览器一判定为滚动就会 pointercancel，拖拽半路断掉
  if (e.pointerType !== 'mouse' && !target.closest('.node-leading-icon')) return;
  const row = target.closest('[data-fs-item-id]') as HTMLElement | null;
  const itemId = row?.dataset.fsItemId || '';
  if (!itemId || !itemMap.value.has(itemId)) return;
  fsPress = {
    itemId,
    startX: e.clientX,
    startY: e.clientY,
    dragging: false,
    threshold: e.pointerType === 'mouse' ? 5 : 12,
  };
  window.addEventListener('pointermove', onDragPointerMove);
  window.addEventListener('pointerup', onDragPointerUp);
  window.addEventListener('pointercancel', onDragPointerCancel);
};

const onListClickCapture = (e: MouseEvent) => {
  if (!suppressClick.value) return;
  e.preventDefault();
  e.stopPropagation();
  suppressClick.value = false;
};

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

onMounted(() => {
  document.addEventListener('pointerdown', onDocumentPointerDown, true);
  window.addEventListener('keydown', onDragKeyDown);
});
onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', onDocumentPointerDown, true);
  window.removeEventListener('keydown', onDragKeyDown);
  resetFsDrag();
  if (suppressClickTimer) clearTimeout(suppressClickTimer);
  document.body.classList.remove('is-fs-dragging');
});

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
        <m3e-icon-button slot="trailing" class="tree-refresh-btn" size="extra-small"
          :title="t('refreshWorkspace')" @click="emit('refresh-workspace')">
          <span class="material-symbols-rounded">refresh</span>
        </m3e-icon-button>
      </m3e-list-item>

      <!-- Quick Filter Search Input -->
      <div class="search-box">
        <m3e-search-bar class="tree-search-bar" clearable @clear="searchQuery = ''">
          <span slot="leading" class="material-symbols-rounded">search</span>
          <input slot="input" v-model="searchQuery"/>
        </m3e-search-bar>
      </div>

      <!-- File Tree Node List -->
      <div ref="listRef" class="tree-node-list" :class="{ 'is-drop-root': fsDrag.overRoot }"
        @pointerdown="onListPointerDown" @click.capture="onListClickCapture"
        @contextmenu.prevent="(e: MouseEvent) => emit('contextmenu-filetree', e, null)">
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
            :drop-target-id="dropTargetId"
            :dragging-item-id="fsDrag.active ? fsDrag.item?.id || null : null"
            @select-file="f => emit('select-file', f)" @toggle-folder="f => emit('toggle-folder', f)"
            @start-create-file="p => startCreateFile(p)" @start-create-folder="p => startCreateFolder(p)"
            @start-rename="f => startRename(f)" @confirm-create="(p, n, isF) => handleConfirmCreate(p, n, isF)"
            @confirm-rename="(f, n) => handleConfirmRename(f, n)" @cancel-inline="cancelInline"
            @delete-item="f => emit('delete-item', f)"
            @contextmenu-item="(e, f) => emit('contextmenu-filetree', e, f)" />
        </m3e-action-list>

        <div v-if="dropLine" class="tree-drop-line" aria-hidden="true"
          :style="{ left: `${dropLine.left}px`, top: `${dropLine.top}px`, width: `${dropLine.width}px` }"></div>
      </div>

    </div>

    <Teleport to="body">
      <div v-if="fsDrag.active && fsDrag.item" class="fs-drag-ghost"
        :style="{ left: `${fsDrag.x + 14}px`, top: `${fsDrag.y + 14}px` }">
        <span class="material-symbols-rounded">{{ fsDrag.item.isFolder ? 'folder' : 'description' }}</span>
        <span class="fs-drag-ghost-name">{{ fsDrag.item.name }}</span>
      </div>
    </Teleport>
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
  position: relative;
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

/* 拖拽落点指示线：左端缩进到目标文件夹的子级，和 tab 区的插入线同风格 */
.tree-drop-line {
  position: absolute;
  z-index: 6;
  height: 2px;
  border-radius: 9999px;
  background-color: var(--secondary);
  pointer-events: none;
  transform-origin: left center;
  animation: tree-drop-line-in var(--motion-effects-fast) both;
}

.tree-drop-line::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: var(--secondary);
  transform: translate(-50%, -50%);
}

@keyframes tree-drop-line-in {
  from {
    opacity: 0;
    transform: scaleX(0.4);
  }
  to {
    opacity: 1;
    transform: scaleX(1);
  }
}

.tree-node-list.is-drop-root {
  background-color: color-mix(in srgb, var(--primary) 10%, transparent);
  border-radius: 12px;
}

.fs-drag-ghost {
  position: fixed;
  z-index: 30000;
  display: flex;
  align-items: center;
  gap: 6px;
  max-width: 240px;
  padding: 4px 10px;
  border-radius: 9999px;
  background-color: var(--surface-container-high, var(--surface-variant));
  color: var(--on-surface, var(--text-color));
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.28);
  font-size: 0.8125rem;
  pointer-events: none;
  white-space: nowrap;
  overflow: hidden;
}

.fs-drag-ghost .material-symbols-rounded {
  font-size: 18px;
  flex: none;
}

.fs-drag-ghost-name {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
}

:global(body.is-fs-dragging) {
  cursor: grabbing;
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

.tree-refresh-btn {
  flex: none;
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
