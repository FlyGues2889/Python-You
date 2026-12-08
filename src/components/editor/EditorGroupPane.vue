<script setup lang="ts">
import { computed, inject, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import CodeEditor from '../CodeEditor.vue';
import type { EditorGroup } from '../../composables/useEditorTabs';
import { useI18n } from '../../utils/i18n';

const props = defineProps<{
  group: EditorGroup;
}>();

const { t } = useI18n();
const ctx: any = inject('editorCtx');
const editorRef = ref<any>(null);
const wrapRef = ref<HTMLElement | null>(null);
const splitHints = ref<{ horizontal: 'before' | 'after'; vertical: 'before' | 'after' }>({
  horizontal: 'after',
  vertical: 'after',
});

const tabs = computed(() =>
  props.group.tabIds
    .map((id) => ctx.openTabs.find((tab: { id: string }) => tab.id === id))
    .filter(Boolean),
);

const activeTabId = computed(() => props.group.activeTabId);
const isActive = computed(() => ctx.focusedArea === 'editor' && ctx.activeGroupId === props.group.id);
const isLatestGroup = computed(() => ctx.groups[ctx.groups.length - 1]?.id === props.group.id);
const isDetached = computed(() => ctx.detachedGroupIds.includes(props.group.id));
// 「保留布局占位」关闭时，主窗口只剩被分离的组：显示空编辑器欢迎态，
// 而不是反过来在主窗口留下一个占位面板。
const isSoleDetachedEmpty = computed(() => {
  if (!isDetached.value || ctx.config.detachedKeepLayout) return false;
  return ctx.groups.every(
    (g: { id: string }) => g.id === props.group.id || ctx.detachedGroupIds.includes(g.id),
  );
});

let registeredGroupId: string | null = null;
const register = (instance: any) => {
  // 同一个 EditorGroupPane 可能被复用给不同的 group：group 变化时要把旧 key 摘掉
  if (registeredGroupId && registeredGroupId !== props.group.id) {
    ctx.actions.unregisterEditor(registeredGroupId);
    registeredGroupId = null;
  }
  if (instance) {
    ctx.actions.registerEditor(props.group.id, instance);
    registeredGroupId = props.group.id;
  }
};

watch([editorRef, () => props.group.id], ([instance]) => register(instance), { immediate: true });
onBeforeUnmount(() => ctx.actions.unregisterEditor(registeredGroupId || props.group.id));

const activate = () => {
  if (!isActive.value) ctx.actions.setActiveGroup(props.group.id);
};

// 拆分方向跟随组在布局中的相对位置：位于右侧/下侧的组向内侧拆分，
// 让原组留在窗口边缘；图标也使用对应的 left/top。
const updateSplitHints = () => {
  const el = wrapRef.value;
  if (!el) return;
  let horizontal: 'before' | 'after' = 'after';
  let vertical: 'before' | 'after' = 'after';
  let foundHorizontal = false;
  let foundVertical = false;
  let node = el.parentElement;
  while (node && !(foundHorizontal && foundVertical)) {
    if (node.classList.contains('editor-layout-split')) {
      const isVertical = node.classList.contains('is-vertical');
      const end = node.querySelector(':scope > .pane-end');
      const inSecond = !!end && end.contains(el);
      if (isVertical && !foundVertical) {
        vertical = inSecond ? 'before' : 'after';
        foundVertical = true;
      } else if (!isVertical && !foundHorizontal) {
        horizontal = inSecond ? 'before' : 'after';
        foundHorizontal = true;
      }
    }
    node = node.parentElement;
  }
  splitHints.value = { horizontal, vertical };
};

onMounted(() => nextTick(updateSplitHints));
watch(() => ctx.layout, () => nextTick(updateSplitHints), { deep: true });
</script>

<template>
  <div ref="wrapRef" class="editor-group-wrap" @pointerdown.capture="activate" @focusin="activate">
    <m3e-content-pane class="editor-group-surface">
      <div v-if="isSoleDetachedEmpty" class="detached-group-empty">
        <span class="material-symbols-rounded empty-group-icon">code</span>
        <h2>{{ t('welcomeTitle') }}</h2>
        <p>{{ t('welcomeSubtitle') }}</p>
      </div>
      <div v-else-if="isDetached" class="detached-group-placeholder">
        <span class="material-symbols-rounded detached-group-icon">open_in_new</span>
        <h2>{{ t('groupDetachedTitle') }}</h2>
        <p>{{ t('groupDetachedText') }}</p>
        <m3e-button variant="tonal" size="small" @click="ctx.actions.reattachGroup(group.id)">
          {{ t('reattachGroup') }}
        </m3e-button>
      </div>
      <CodeEditor v-else ref="editorRef" :group-id="group.id" :tabs="tabs" :active-tab-id="activeTabId"
      :focused="isActive" @focusin="activate"
      :show-split="isLatestGroup"
      :split-horizontal="splitHints.horizontal" :split-vertical="splitHints.vertical"
      :config="ctx.config" :workspace-files="ctx.workspaceItems" :workspace-root="ctx.workspaceRoot" :code-theme="ctx.codeTheme"
      :initial-cursors="ctx.sessionCursors"
      :command="ctx.editorCommand" :command-active="ctx.activeGroupId === group.id"
      @select-tab="(tabId: string) => ctx.actions.selectTab(group.id, tabId)"
      @close-tab="(tabId: string) => ctx.actions.closeTab(tabId, group.id)"
      @split-group="(orientation: 'horizontal' | 'vertical', position: 'before' | 'after') => ctx.actions.splitGroupAt(group.id, orientation, position)"
      @contextmenu-tab="(payload: { event: MouseEvent; tabId: string; groupId: string }) => ctx.actions.contextmenuTab(payload)"
      @contextmenu-tabbar="(payload: { event: MouseEvent; groupId: string }) => ctx.actions.contextmenuTabBar(payload)"
      @tab-drop="(payload: unknown) => ctx.actions.dropTab(payload)"
      @content-change="(tabId: string, content: string) => ctx.actions.contentChange(tabId, content)"
      @save-tab="(tabId: string) => ctx.actions.saveTab(tabId)"
      @cursor-change="(payload: unknown) => ctx.actions.cursorChange(payload)"
      @add-console-output="(output: unknown) => ctx.actions.addConsoleOutput(output)"
      @contextmenu-editor="(event: MouseEvent) => ctx.actions.contextmenuEditor(event)"
      @jump-to-file="(payload: unknown) => ctx.actions.jumpToFile(payload)"
      @show-toast="(message: string) => ctx.actions.showToast(message)"
      @undo-state="(state: unknown) => ctx.actions.undoState(group.id, state)"
      @copy-result="(ok: boolean) => ctx.actions.copyResult(ok)" />
    </m3e-content-pane>
  </div>
</template>

<style scoped>
.editor-group-wrap {
  position: relative;
  height: 100%;
  min-height: 0;
  min-width: 0;
  border-radius: 16px;
}

.editor-group-surface {
  display: block;
  height: 100%;
  min-height: 0;
  min-width: 0;
  overflow: hidden;
  border-radius: 16px;
  --m3e-content-pane-container-padding: 0;
  --m3e-content-pane-container-shape: 16px;
  --m3e-content-pane-container-color: var(--surface-color);
  animation: group-surface-in var(--motion-effects) both;
}

@keyframes group-surface-in {
  from { opacity: 0.6; transform: scale(0.993); }
  to { opacity: 1; transform: scale(1); }
}

.editor-group-surface :deep(.code-editor-container) {
  height: 100%;
  border-radius: 0;
  background-color: transparent;
}

.detached-group-placeholder {
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 24px;
  text-align: center;
  background-color: var(--surface-color);
  border-radius: 16px;
}

.detached-group-empty {
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  text-align: center;
  background-color: var(--surface-2);
  border-radius: 16px;
  color: var(--text-tertiary);
}

.empty-group-icon {
  margin-bottom: 0.75rem;
  font-size: 3rem;
  color: var(--text-tertiary);
}

.detached-group-empty h2 {
  margin: 0 0 0.5rem;
  font-size: 1.25rem;
  color: var(--text-color);
}

.detached-group-empty p {
  max-width: 400px;
  margin: 0;
  font-size: 0.875rem;
  line-height: 1.6;
}

.detached-group-icon {
  font-size: 40px;
  color: var(--secondary);
  animation: detached-placeholder-in var(--motion-effects) both;
}

.detached-group-placeholder h2 {
  margin: 0;
  font-size: 1rem;
  font-weight: 600;
  color: var(--text-color);
}

.detached-group-placeholder p {
  max-width: 32rem;
  margin: 0;
  color: var(--text-tertiary);
  font-size: 0.8125rem;
  line-height: 1.6;
}

@keyframes detached-placeholder-in {
  from { opacity: 0; transform: translateY(6px) scale(0.96); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}

@media (prefers-reduced-motion: reduce) {
  .detached-group-icon {
    animation: none;
  }
  .editor-group-surface {
    animation: none;
  }
}
</style>
