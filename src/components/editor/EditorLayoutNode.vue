<script setup lang="ts">
import { computed, inject } from 'vue';
import ResizablePane from '../layout/ResizablePane.vue';
import EditorGroupPane from './EditorGroupPane.vue';
import type { EditorLayoutNode } from '../../composables/useEditorTabs';

defineOptions({ name: 'EditorLayoutNode' });

const props = defineProps<{
  node: EditorLayoutNode;
}>();

const ctx: any = inject('editorCtx');
const group = computed(() =>
  props.node.type === 'leaf' ? ctx.groups.find((g: { id: string }) => g.id === props.node.groupId) : null,
);
</script>

<template>
  <ResizablePane v-if="node.type === 'split'" class="editor-layout-split"
    :orientation="node.orientation" :value="node.ratio" :min="0" :max="100"
    @update:value="(value: number) => ctx.actions.setRatio(node.id, value)"
    @collapse="(side: 'start' | 'end') => ctx.actions.collapseSplit(node.id, side)">
    <template #start>
      <EditorLayoutNode :node="node.first" />
    </template>
    <template #end>
      <EditorLayoutNode :node="node.second" />
    </template>
  </ResizablePane>
  <div v-else class="editor-layout-leaf">
    <EditorGroupPane v-if="group" :group="group" />
    <div v-else class="editor-layout-missing">编辑器组不可用</div>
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
