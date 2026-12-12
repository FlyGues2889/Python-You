<script setup lang="ts">
import { ref, watch, nextTick } from 'vue';
import { useI18n } from '../utils/i18n';
import { FSItem } from '../types';

const props = defineProps<{
  visible: boolean;
  x: number;
  y: number;
  type: 'editor' | 'terminal' | 'filetree' | 'tutorial' | 'general' | 'tab' | 'tabbar';
  targetItem?: FSItem | null;
  tabTarget?: {
    tabId: string;
    groupId: string;
    name: string;
    path: string;
    isDirty: boolean;
    isPython: boolean;
  } | null;
  tabGroupId?: string | null;
  formatDisabled?: boolean;
  pluginItems?: { id: string; title: string; icon?: string }[];
  /** 网页端：隐藏依赖本机能力的菜单项（分离窗口、在资源管理器中显示） */
  webMode?: boolean;
}>();

const emit = defineEmits<{
  (e: 'close'): void;
  (e: 'copy'): void;
  (e: 'cut'): void;
  (e: 'paste'): void;
  (e: 'find'): void;
  (e: 'replace'): void;
  (e: 'format'): void;
  (e: 'command-palette'): void;
  (e: 'new-file'): void;
  (e: 'new-folder'): void;
  (e: 'rename', item: FSItem): void;
  (e: 'reveal-in-explorer', item: FSItem): void;
  (e: 'delete', item: FSItem): void;
  (e: 'run', item: FSItem): void;
  (e: 'tab-save'): void;
  (e: 'tab-close'): void;
  (e: 'tab-detach'): void;
  (e: 'tab-split', orientation: 'horizontal' | 'vertical'): void;
  (e: 'group-detach'): void;
  (e: 'group-split', orientation: 'horizontal' | 'vertical'): void;
  (e: 'group-close'): void;
  (e: 'plugin-action', id: string): void;
}>();

const { t } = useI18n();

const menuRef = ref<HTMLElement | null>(null);
const anchorRef = ref<HTMLDivElement | null>(null);
const pos = ref({ left: 0, top: 0 });

// 显示时把零尺寸锚点放到光标位置，再调用原生 show(anchor) 定位菜单；
// m3e-menu 内置 flip/shift，靠近视口边缘时自动翻转/平移，无需手动计算位置。
const openMenu = async () => {
  pos.value = { left: props.x, top: props.y };
  await nextTick();
  const menu = menuRef.value as HTMLElement & { show?: (trigger: HTMLElement) => Promise<void> };
  if (menu?.show && anchorRef.value) {
    await menu.show(anchorRef.value);
  }
};

watch(
  () => props.visible,
  (v) => {
    if (v) openMenu();
  },
  { immediate: true }
);

// 菜单自行关闭（Escape / 点击外部 / 滚动 / 点击项）后同步父组件状态
const onMenuToggle = (e: Event) => {
  if ((e as any).newState === 'closed') {
    emit('close');
  }
};

const handleAction = (action: string) => {
  if (action === 'copy') emit('copy');
  else if (action === 'cut') emit('cut');
  else if (action === 'paste') emit('paste');
  else if (action === 'find') emit('find');
  else if (action === 'replace') emit('replace');
  else if (action === 'format') emit('format');
  else if (action === 'command-palette') emit('command-palette');
  else if (action === 'new-file') emit('new-file');
  else if (action === 'new-folder') emit('new-folder');
  else if (action === 'tab-save') emit('tab-save');
  else if (action === 'tab-close') emit('tab-close');
  else if (action === 'tab-detach') emit('tab-detach');
  else if (action === 'tab-split-horizontal') emit('tab-split', 'horizontal');
  else if (action === 'tab-split-vertical') emit('tab-split', 'vertical');
  else if (action === 'group-detach') emit('group-detach');
  else if (action === 'group-split-horizontal') emit('group-split', 'horizontal');
  else if (action === 'group-split-vertical') emit('group-split', 'vertical');
  else if (action === 'group-close') emit('group-close');
  else if (action === 'rename' && props.targetItem) emit('rename', props.targetItem);
  else if (action === 'reveal-in-explorer' && props.targetItem) emit('reveal-in-explorer', props.targetItem);
  else if (action === 'delete' && props.targetItem) emit('delete', props.targetItem);
  else if (action === 'run' && props.targetItem) emit('run', props.targetItem);

  emit('close');
};

const handlePluginAction = (id: string) => {
  emit('plugin-action', id);
  emit('close');
};
</script>

<template>
  <Teleport to="body">
    <!-- 光标位置的零尺寸锚点：m3e-menu 通过 show(anchor) 定位 -->
    <div v-if="visible" ref="anchorRef" class="context-menu-anchor"
      :style="{ left: pos.left + 'px', top: pos.top + 'px' }"></div>
    <m3e-menu ref="menuRef" class="context-menu" position-x="after" position-y="below" @toggle="onMenuToggle">
      <!-- Terminal / Console Context Menu (ONLY Copy) -->
      <template v-if="type === 'terminal'">
        <m3e-menu-item class="ctx-item" @click="handleAction('copy')">
          <span slot="icon" class="material-symbols-rounded">content_copy</span>
          <span>{{ t('copyTerminalInfo') }}</span>
        </m3e-menu-item>
      </template>

      <!-- Tutorial Context Menu (ONLY Copy) -->
      <template v-else-if="type === 'tutorial'">
        <m3e-menu-item class="ctx-item" @click="handleAction('copy')">
          <span slot="icon" class="material-symbols-rounded">content_copy</span>
          <span>{{ t('copy') }}</span>
        </m3e-menu-item>
      </template>

      <!-- Editor Context Menu (Edit options) -->
      <template v-else-if="type === 'editor'">
        <m3e-menu-item class="ctx-item" :disabled="formatDisabled" @click="handleAction('format')">
          <span slot="icon" class="material-symbols-rounded">bolt_boost</span>
          <span>{{ t('formatDoc') }}</span>
        </m3e-menu-item>
        <m3e-divider></m3e-divider>
        <m3e-menu-item class="ctx-item" @click="handleAction('cut')">
          <span slot="icon" class="material-symbols-rounded">content_cut</span>
          <span>{{ t('cut') }}</span>
        </m3e-menu-item>
        <m3e-menu-item class="ctx-item" @click="handleAction('copy')">
          <span slot="icon" class="material-symbols-rounded">content_copy</span>
          <span>{{ t('copy') }}</span>
        </m3e-menu-item>
        <m3e-menu-item class="ctx-item" @click="handleAction('paste')">
          <span slot="icon" class="material-symbols-rounded">content_paste</span>
          <span>{{ t('paste') }}</span>
        </m3e-menu-item>
        <m3e-divider></m3e-divider>
        <m3e-menu-item class="ctx-item" @click="handleAction('find')">
          <span slot="icon" class="material-symbols-rounded">search</span>
          <span>{{ t('find') }}</span>
        </m3e-menu-item>
        <m3e-menu-item class="ctx-item" @click="handleAction('replace')">
          <span slot="icon" class="material-symbols-rounded">find_replace</span>
          <span>{{ t('replace') }}</span>
        </m3e-menu-item>
        <m3e-divider></m3e-divider>
        <m3e-menu-item class="ctx-item" @click="handleAction('command-palette')">
          <span slot="icon" class="material-symbols-rounded">keyboard_command_key</span>
          <span>{{ t('commandPaletteTitle') }}</span>
        </m3e-menu-item>
      </template>

      <!-- Tab Bar / Editor Group Context Menu -->
      <template v-else-if="type === 'tabbar' && tabGroupId">
        <template v-if="!webMode">
          <m3e-menu-item class="ctx-item" @click="handleAction('group-detach')">
            <span slot="icon" class="material-symbols-rounded">open_in_new</span>
            <span>{{ t('detachGroup') }}</span>
          </m3e-menu-item>
          <m3e-divider></m3e-divider>
        </template>
        <m3e-menu-item class="ctx-item" @click="handleAction('group-split-horizontal')">
          <span slot="icon" class="material-symbols-rounded">splitscreen_right</span>
          <span>{{ t('splitEditorRight') }}</span>
        </m3e-menu-item>
        <m3e-menu-item class="ctx-item" @click="handleAction('group-split-vertical')">
          <span slot="icon" class="material-symbols-rounded">splitscreen_bottom</span>
          <span>{{ t('splitEditorDown') }}</span>
        </m3e-menu-item>
        <m3e-divider></m3e-divider>
        <m3e-menu-item class="ctx-item" @click="handleAction('group-close')">
          <span slot="icon" class="material-symbols-rounded">close</span>
          <span>{{ t('closeEditorGroup') }}</span>
        </m3e-menu-item>
      </template>

      <!-- Tab Context Menu -->
      <template v-else-if="type === 'tab' && tabTarget">
        <m3e-menu-item v-if="tabTarget.isDirty" class="ctx-item" @click="handleAction('tab-save')">
          <span slot="icon" class="material-symbols-rounded">save</span>
          <span>{{ t('save') }}</span>
        </m3e-menu-item>
        <m3e-menu-item class="ctx-item" @click="handleAction('tab-close')">
          <span slot="icon" class="material-symbols-rounded">close</span>
          <span>{{ t('close') }}</span>
        </m3e-menu-item>
        <m3e-divider></m3e-divider>
        <m3e-menu-item class="ctx-item">
          <span slot="icon" class="material-symbols-rounded">splitscreen_right</span>
          <m3e-menu-trigger for="tabSplitMenu">{{ t('split') }}</m3e-menu-trigger>
        </m3e-menu-item>
        <m3e-menu-item v-if="!webMode" class="ctx-item" @click="handleAction('tab-detach')">
          <span slot="icon" class="material-symbols-rounded">open_in_new</span>
          <span>{{ t('detachGroup') }}</span>
        </m3e-menu-item>
        <m3e-divider v-if="!webMode"></m3e-divider>
        <m3e-menu-item v-if="!webMode" class="ctx-item" @click="handleAction('reveal-in-explorer')">
          <span slot="icon" class="material-symbols-rounded">folder_open</span>
          <span>{{ t('openInExplorer') }}</span>
        </m3e-menu-item>
        <m3e-menu-item class="ctx-item" @click="handleAction('rename')">
          <span slot="icon" class="material-symbols-rounded">edit</span>
          <span>{{ t('rename') }}</span>
        </m3e-menu-item>
        <m3e-menu-item class="ctx-item delete-item" @click="handleAction('delete')">
          <span slot="icon" class="material-symbols-rounded">delete</span>
          <span>{{ t('delete') }}</span>
        </m3e-menu-item>
        <template v-if="tabTarget.isPython">
          <m3e-divider></m3e-divider>
          <m3e-menu-item class="ctx-item run-item" @click="handleAction('run')">
            <span slot="icon" class="material-symbols-rounded">play_arrow</span>
            <span>{{ t('run') }}</span>
          </m3e-menu-item>
        </template>
      </template>

      <!-- File Tree Context Menu -->
      <template v-else-if="type === 'filetree'">
        <template v-if="targetItem">
          <m3e-menu-item v-if="!targetItem.isFolder && targetItem.name.endsWith('.py')" class="ctx-item run-item"
            @click="handleAction('run')">
            <span slot="icon" class="material-symbols-rounded">play_arrow</span>
            <span>{{ t('run') }}</span>
          </m3e-menu-item>
          <m3e-menu-item class="ctx-item" @click="handleAction('rename')">
            <span slot="icon" class="material-symbols-rounded">edit</span>
            <span>{{ t('rename') }}</span>
          </m3e-menu-item>
          <m3e-menu-item v-if="!webMode" class="ctx-item" @click="handleAction('reveal-in-explorer')">
            <span slot="icon" class="material-symbols-rounded">folder_open</span>
            <span>{{ t('openInExplorer') }}</span>
          </m3e-menu-item>
          <m3e-menu-item class="ctx-item delete-item" @click="handleAction('delete')">
            <span slot="icon" class="material-symbols-rounded">delete</span>
            <span>{{ t('delete') }}</span>
          </m3e-menu-item>
          <m3e-divider></m3e-divider>
        </template>

        <m3e-menu-item class="ctx-item" @click="handleAction('new-file')">
          <span slot="icon" class="material-symbols-rounded">note_add</span>
          <span>{{ t('newFile') }}</span>
        </m3e-menu-item>
        <m3e-menu-item class="ctx-item" @click="handleAction('new-folder')">
          <span slot="icon" class="material-symbols-rounded">create_new_folder</span>
          <span>{{ t('newFolder') }}</span>
        </m3e-menu-item>
      </template>

      <template v-if="pluginItems && pluginItems.length > 0">
        <m3e-divider></m3e-divider>
        <m3e-menu-item v-for="item in pluginItems" :key="item.id" class="ctx-item"
          @click="handlePluginAction(item.id)">
          <span slot="icon" class="material-symbols-rounded">{{ item.icon || 'extension' }}</span>
          <span>{{ item.title }}</span>
        </m3e-menu-item>
      </template>
    </m3e-menu>

    <m3e-menu id="tabSplitMenu" class="context-menu context-submenu">
      <m3e-menu-item class="ctx-item" @click="handleAction('tab-split-horizontal')">
        <span slot="icon" class="material-symbols-rounded">splitscreen_right</span>
        <span>{{ t('splitEditorRight') }}</span>
      </m3e-menu-item>
      <m3e-menu-item class="ctx-item" @click="handleAction('tab-split-vertical')">
        <span slot="icon" class="material-symbols-rounded">splitscreen_bottom</span>
        <span>{{ t('splitEditorDown') }}</span>
      </m3e-menu-item>
    </m3e-menu>
  </Teleport>
</template>

<style scoped>
/* 右键菜单的分隔线只做分组，不占上下间距 */
.context-menu {
  --m3e-menu-divider-spacing: 0px;
}

/* 光标锚点：零尺寸，仅用于定位菜单 */
.context-menu-anchor {
  position: fixed;
  width: 0;
  height: 0;
  z-index: var(--layer-menu);
}


/* 运行（绿）与删除（错误色）的语义着色，仅改文字色，保持原生交互 */
.ctx-item.run-item {
  --m3e-menu-item-color: var(--success);
}

.ctx-item.delete-item {
  --m3e-menu-item-color: var(--error);
}

</style>
