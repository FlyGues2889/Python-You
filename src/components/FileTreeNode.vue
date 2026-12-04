<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { FSItem } from '../types';
import { useI18n } from '../utils/i18n';
import { nativeApi } from '../utils/native';
import { vAutofocus, isOverlayCloseBlur, focusInlineInput } from '../utils/inlineEdit';
import MD3IconButton from './selfComponents/iconButton.vue';

const props = defineProps<{
  item: FSItem;
  activeFileId: string | null;
  editingItemId?: string | null;
  creatingParentId?: string | null;
  creatingIsFolder?: boolean;
}>();

const { t } = useI18n();

const emit = defineEmits<{
  (e: 'select-file', file: FSItem): void;
  (e: 'toggle-folder', item: FSItem): void;
  (e: 'start-create-file', parentFolderId: string): void;
  (e: 'start-create-folder', parentFolderId: string): void;
  (e: 'start-rename', item: FSItem): void;
  (e: 'confirm-create', parentFolderId: string | null, name: string, isFolder: boolean): void;
  (e: 'confirm-rename', item: FSItem, newName: string): void;
  (e: 'cancel-inline'): void;
  (e: 'delete-item', item: FSItem): void;
  (e: 'run-file', item: FSItem): void;
  (e: 'download-file', item: FSItem): void;
  (e: 'contextmenu-item', event: MouseEvent, item: FSItem): void;
}>();

const isHovered = ref(false);
const childrenRef = ref<HTMLElement | null>(null);
// 导出到本地依赖浏览器下载；桌面端已有原生保存路径，入口不展示
const isBrowserMode = computed(() => !nativeApi.available());
const editingName = ref(props.item.name);
const newChildName = ref('');

watch(() => props.item.name, (val) => {
  editingName.value = val;
});

watch(() => props.editingItemId, (val) => {
  if (val === props.item.id) {
    editingName.value = props.item.name;
  }
});

const getFileIcon = (name: string, isFolder: boolean) => {
  if (isFolder) return 'folder';
  const lower = name.toLowerCase();
  if (
    lower.endsWith('.py') ||
    lower.endsWith('.js') ||
    lower.endsWith('.ts') ||
    lower.endsWith('.json') ||
    lower.endsWith('.html') ||
    lower.endsWith('.css')
  ) {
    return 'code_blocks';
  }
  return 'text_snippet';
};

const handleClick = () => {
  if (props.editingItemId === props.item.id) return;
  if (props.item.isFolder) {
    emit('toggle-folder', props.item);
  } else {
    emit('select-file', props.item);
  }
};

// 展开状态由父级数据控制；组件内部先切换了 open，事件回来时只有和 prop 不一致才同步，
// 避免父级程序化展开（搜索/定位/新建）时被当成一次用户点击再翻回去。
const onFolderOpening = () => {
  if (props.item.isOpen !== true) emit('toggle-folder', props.item);
};

const onFolderClosing = () => {
  if (props.item.isOpen !== false) emit('toggle-folder', props.item);
};

// 悬停只针对文件夹自己的表头：指针进入子项区域时隐藏父级操作按钮
const onItemMouseOver = (e: MouseEvent) => {
  isHovered.value = !childrenRef.value?.contains(e.target as Node);
};

const saveRename = () => {
  const name = editingName.value.trim();
  if (name && name !== props.item.name) {
    emit('confirm-rename', props.item, name);
  } else {
    emit('cancel-inline');
  }
};

// 失焦提交前先排除「浮层关闭抢焦」（右键菜单里点重命名/新建时会先被抢一次焦点，
// 判定见 utils/inlineEdit.ts；旧的固定 250ms 窗口会随菜单关闭动画时长变化而失效）
const onRenameBlur = (e: FocusEvent) => {
  const el = e.target as HTMLElement;
  if (isOverlayCloseBlur(el)) {
    focusInlineInput(el);
    return;
  }
  saveRename();
};

const saveCreateChild = () => {
  const name = newChildName.value.trim();
  if (name) {
    emit('confirm-create', props.item.id, name, !!props.creatingIsFolder);
    newChildName.value = '';
  } else {
    emit('cancel-inline');
  }
};

const onCreateChildBlur = (e: FocusEvent) => {
  const el = e.target as HTMLElement;
  if (isOverlayCloseBlur(el)) {
    focusInlineInput(el);
    return;
  }
  saveCreateChild();
};

const cancelInline = () => {
  editingName.value = props.item.name;
  newChildName.value = '';
  emit('cancel-inline');
};
</script>

<template>
  <!-- Folder：可展开列表项，子项放在 items 槽里 -->
  <m3e-expandable-list-item
    v-if="item.isFolder"
    class="tree-item tree-folder-item"
    :open="item.isOpen"
    @opening="onFolderOpening"
    @closing="onFolderClosing"
    @mouseover="onItemMouseOver"
    @mouseleave="isHovered = false"
    @contextmenu.prevent.stop="e => emit('contextmenu-item', e, item)"
  >
    <span slot="leading" class="material-symbols-rounded-fill">{{ item.isOpen ? 'folder_open' : 'folder' }}</span>

    <input
      v-if="editingItemId === item.id"
      v-autofocus
      v-model="editingName"
      type="text"
      class="node-inline-input"
      @keyup.enter="saveRename"
      @keyup.esc="cancelInline"
      @blur="onRenameBlur"
      @click.stop
      @mousedown.stop
      @keydown.stop
    />
    <span v-else class="node-name" :title="item.path">{{ item.name }}</span>

    <!-- Action Buttons on Hover -->
    <div v-if="isHovered && editingItemId !== item.id" class="node-actions" @click.stop
      @mousedown.stop @pointerdown.stop>
      <MD3IconButton variant="standard" size="SM" icon="note_add" :title="t('newFileTooltip')"
        @click="emit('start-create-file', item.id)" />
      <MD3IconButton variant="standard" size="SM" icon="create_new_folder" :title="t('newFolderTooltip')"
        @click="emit('start-create-folder', item.id)" />
      <MD3IconButton variant="standard" size="SM" icon="edit" :title="t('rename')"
        @click="emit('start-rename', item)" />
      <MD3IconButton variant="standard" size="SM" icon="delete" color="error" :title="t('delete')"
        @click="emit('delete-item', item)" />
    </div>

    <!-- Recursive Children for Folders -->
    <div ref="childrenRef" slot="items" class="tree-children">
      <!-- Inline Create Row inside this folder -->
      <m3e-list-item v-if="creatingParentId === item.id" class="tree-inline-create">
        <span slot="leading" class="material-symbols-rounded"
          :style="{ color: creatingIsFolder ? 'var(--accent-amber-text)' : 'var(--text-secondary)' }">{{ creatingIsFolder ? 'folder' : 'code_blocks' }}</span>
        <input
          v-autofocus
          v-model="newChildName"
          type="text"
          class="node-inline-input"
          :placeholder="creatingIsFolder ? t('folderNamePlaceholder') : t('fileNamePlaceholder')"
          @keyup.enter="saveCreateChild"
          @keyup.esc="cancelInline"
          @blur="onCreateChildBlur"
          @click.stop
          @mousedown.stop
          @keydown.stop
        />
      </m3e-list-item>

      <FileTreeNode
        v-for="child in item.children"
        :key="child.id"
        :item="child"
        :active-file-id="activeFileId"
        :editing-item-id="editingItemId"
        :creating-parent-id="creatingParentId"
        :creating-is-folder="creatingIsFolder"
        @select-file="f => emit('select-file', f)"
        @toggle-folder="f => emit('toggle-folder', f)"
        @start-create-file="p => emit('start-create-file', p)"
        @start-create-folder="p => emit('start-create-folder', p)"
        @start-rename="f => emit('start-rename', f)"
        @confirm-create="(p, n, isF) => emit('confirm-create', p, n, isF)"
        @confirm-rename="(f, n) => emit('confirm-rename', f, n)"
        @cancel-inline="emit('cancel-inline')"
        @delete-item="f => emit('delete-item', f)"
        @run-file="f => emit('run-file', f)"
        @download-file="f => emit('download-file', f)"
        @contextmenu-item="(e, f) => emit('contextmenu-item', e, f)"
      />
    </div>
  </m3e-expandable-list-item>

  <!-- File：动作列表项；操作按钮悬浮覆盖在行尾，不挤压文件名 -->
  <m3e-list-action
    v-else
    class="tree-item tree-file-item"
    :class="{ 'is-active': activeFileId === item.id }"
    @click="handleClick"
    @mouseover="onItemMouseOver"
    @mouseleave="isHovered = false"
    @contextmenu.prevent.stop="e => emit('contextmenu-item', e, item)"
  >
    <span slot="leading"
      :class="activeFileId === item.id ? 'material-symbols-rounded-fill' : 'material-symbols-rounded'">{{ getFileIcon(item.name, false) }}</span>

    <input
      v-if="editingItemId === item.id"
      v-autofocus
      v-model="editingName"
      type="text"
      class="node-inline-input"
      @keyup.enter="saveRename"
      @keyup.esc="cancelInline"
      @blur="onRenameBlur"
      @click.stop
      @mousedown.stop
      @keydown.stop
    />
    <span v-else class="node-name" :title="item.path">{{ item.name }}</span>

    <div v-if="isHovered && editingItemId !== item.id" class="node-actions node-actions--file"
      @click.stop @mousedown.stop @pointerdown.stop>
      <MD3IconButton v-if="item.name.endsWith('.py')" variant="standard" size="SM" icon="play_arrow"
        color="primary" :title="t('runScriptTooltip')" @click="emit('run-file', item)" />
      <MD3IconButton variant="standard" size="SM" icon="edit" :title="t('rename')"
        @click="emit('start-rename', item)" />
      <MD3IconButton v-if="isBrowserMode" variant="standard" size="SM" icon="download"
        :title="t('downloadExport')" @click="emit('download-file', item)" />
      <MD3IconButton variant="standard" size="SM" icon="delete" color="error" :title="t('delete')"
        @click="emit('delete-item', item)" />
    </div>
  </m3e-list-action>
</template>

<style scoped>
.tree-folder-item {
  --m3e-list-item-leading-color: var(--secondary);
  --m3e-expandable-list-item-toggle-icon-container-width: 28px;
  --m3e-expandable-list-item-toggle-icon-size: 18px;
  --m3e-expandable-list-item-expanded-toggle-icon-container-color: transparent;
  --m3e-expandable-list-item-expanded-container-color: transparent;
}

.tree-file-item {
  --m3e-list-item-leading-color: var(--text-tertiary);
}

.tree-file-item.is-active {
  --m3e-list-item-container-color: var(--secondary-container);
  --_list-item-container-color: var(--secondary-container);
  --m3e-list-item-label-text-color: var(--on-secondary-container);
  --m3e-list-item-leading-color: var(--on-secondary-container);
  --m3e-list-item-container-shape: 16px;
  --m3e-list-item-hover-container-shape: 16px;
  --m3e-list-item-focus-container-shape: 16px;
  --m3e-list-item-font-weight: 600;
}

.tree-children {
  display: flex;
  flex-direction: column;
  /* 每层缩进 24px，与 18px 图标尺寸拉开明显层级差 */
  padding-left: 24px;
}

.node-name {
  flex: 1 1 auto;
  width: 100%;
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.tree-item {
  min-width: 0;
  overflow: hidden;
}

.node-inline-input {
  width: 100%;
  min-width: 0;
  height: 26px;
  padding: 0 8px;
  font-size: 0.8125rem;
  font-family: inherit;
  border: 1px solid var(--border-color-muted);
  border-radius: 999px;
  background-color: var(--surface-variant);
  color: var(--text-color);
  outline: none;
  box-sizing: border-box;
  transition: border-color var(--motion-effects-fast), border-width var(--motion-effects-fast), background-color var(--motion-effects-fast);
}

.node-inline-input:focus {
  border: 2px solid var(--primary);
  padding: 0 7px;
  background-color: var(--surface-color);
}

.tree-inline-create {
  --m3e-list-item-leading-color: var(--text-secondary);
}

.tree-inline-create [slot="leading"] {
  font-size: 18px;
}

.tree-item [slot="leading"].material-symbols-rounded,
.tree-item [slot="leading"].material-symbols-rounded-fill {
  color: var(--m3e-list-item-leading-color, currentColor);
}

.node-actions {
  display: flex;
  align-items: center;
  gap: 2px;
  background-color: var(--bg-color);
  padding: 2px 4px;
  border-radius: 9999px;
  position: absolute;
  right: 30px;
  top: 50%;
  transform: translateY(-50%);
  z-index: 2;
}

.node-actions--file {
  right: 6px;
}
</style>
