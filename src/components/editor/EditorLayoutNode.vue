<script setup lang="ts">
import { computed, inject } from 'vue';
import ResizablePane from '../layout/ResizablePane.vue';
import EditorGroupPane from './EditorGroupPane.vue';
import { useI18n } from '../../utils/i18n';
import type { EditorLayoutNode } from '../../composables/useEditorTabs';

defineOptions({ name: 'EditorLayoutNode' });

const props = defineProps<{
  node: EditorLayoutNode;
}>();

const { t } = useI18n();
const ctx: any = inject('editorCtx');
const group = computed(() => {
  const node = props.node;
  return node.type === 'leaf' ? ctx.groups.find((g: { id: string }) => g.id === node.groupId) : null;
});

// 模板里的内联箭头函数拿不到 v-if 的类型收窄，收窄放在这两处
const onSetRatio = (value: number) => {
  const node = props.node;
  if (node.type === 'split') ctx.actions.setRatio(node.id, value);
};
const onCollapse = (side: 'start' | 'end') => {
  const node = props.node;
  if (node.type === 'split') ctx.actions.collapseSplit(node.id, side);
};
</script>

<template>
  <ResizablePane v-if="node.type === 'split'" class="editor-layout-split"
    :orientation="node.orientation" :value="node.ratio" :min="0" :max="100"
    @update:value="onSetRatio"
    @collapse="onCollapse">
    <EditorLayoutNode :node="node.first" />
    <EditorLayoutNode :node="node.second" />
  </ResizablePane>
  <div v-else class="editor-layout-leaf">
    <EditorGroupPane v-if="group" :group="group" />
    <div v-else class="editor-layout-missing">{{ t('editorGroupUnavailable') }}</div>
  </div>
</template>

<style scoped>
.editor-layout-split,
.editor-layout-leaf {
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
}

.editor-layout-missing {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: var(--text-tertiary);
  font-size: 0.875rem;
}
</style>
