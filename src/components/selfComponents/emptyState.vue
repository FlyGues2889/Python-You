<script setup lang="ts">
withDefaults(defineProps<{
  icon?: string;
  text: string;
  hint?: string;
}>(), {
  icon: 'inbox',
});
</script>

<template>
  <div class="empty-state">
    <span class="material-symbols-rounded empty-state-icon">{{ icon }}</span>
    <p class="empty-state-text">{{ text }}</p>
    <p v-if="hint" class="empty-state-hint">{{ hint }}</p>
  </div>
</template>

<style scoped>
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 20px 12px;
  text-align: center;
  color: var(--text-tertiary);
}

.empty-state-icon {
  font-size: 32px;
  color: var(--text-tertiary);
}

.empty-state-text {
  margin: 0;
  font-size: 0.8125rem;
  line-height: 1.6;
}

.empty-state-hint {
  margin: 0;
  font-size: 0.75rem;
  line-height: 1.5;
}
</style>
