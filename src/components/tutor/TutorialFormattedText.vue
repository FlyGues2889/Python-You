<script setup lang="ts">
import { computed } from 'vue';

const props = withDefaults(
  defineProps<{
    text?: string;
    tag?: string;
    variant?: 'surface' | 'primary' | 'secondary' | 'tertiary' | 'error';
  }>(),
  {
    text: '',
    tag: 'span',
    variant: 'surface'
  }
);

interface TextSegment {
  type: 'text' | 'code';
  content: string;
}

const parsedSegments = computed<TextSegment[]>(() => {
  if (!props.text) return [];

  // Remove triple backtick wrappers if any, then split by single backticks
  const str = props.text.replace(/```[a-z]*\n?/gi, '').replace(/```/g, '');
  const parts = str.split('`');
  const segments: TextSegment[] = [];

  for (let i = 0; i < parts.length; i++) {
    const part = parts[i];
    if (!part) continue;

    if (i % 2 === 1) {
      // Inside backticks -> inline code pill
      segments.push({
        type: 'code',
        content: part
      });
    } else {
      // Normal text segment
      segments.push({
        type: 'text',
        content: part
      });
    }
  }

  return segments;
});
</script>

<template>
  <component :is="tag" class="formatted-tutorial-text">
    <template v-for="(seg, idx) in parsedSegments" :key="idx">
      <code v-if="seg.type === 'code'" class="inline-code-badge" :class="`code-${variant}`">{{ seg.content }}</code>
      <template v-else>{{ seg.content }}</template>
    </template>
  </component>
</template>

<style scoped>
.formatted-tutorial-text {
  line-height: inherit;
  color: inherit;
}

.inline-code-badge {
  font-family: var(--font-mono, 'Fira Code', 'Consolas', monospace);
  font-size: 0.88em;
  border: 1px solid var(--border-color-muted);
  padding: 1px 4px;
  border-radius: 4px;
  margin: 0 2px;
  display: inline;
  line-height: 1.35;
  vertical-align: baseline;
  overflow-wrap: anywhere;
  white-space: pre-wrap;
  /* 行内代码跨行时保持每一行都有边框和底色，而不是只包住首行 */
  -webkit-box-decoration-break: clone;
  box-decoration-break: clone;
}

.code-surface {
  color: var(--on-surface-variant);
  background-color: var(--surface-variant);
}

.code-primary {
  color: var(--on-primary-container);
  background-color: var(--primary-container);
}

.code-secondary {
  color: var(--on-secondary-container);
  background-color: var(--secondary-container);
}

.code-tertiary {
  color: var(--on-tertiary-container);
  background-color: var(--tertiary-container);
}

.code-error {
  color: var(--on-error-container);
  background-color: var(--error-container);
}
</style>
