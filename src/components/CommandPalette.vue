<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue';
import { useI18n } from '../utils/i18n';
import type { PaletteCommand } from '../types/palette';
import EmptyState from './selfComponents/emptyState.vue';

const props = defineProps<{
  open: boolean;
  commands: PaletteCommand[];
}>();

const emit = defineEmits<{
  (e: 'close'): void;
}>();

const { t } = useI18n();
const query = ref('');
const selected = ref(0);
const inputRef = ref<HTMLInputElement | null>(null);
const listRef = ref<HTMLElement | null>(null);
const sheetRef = ref<HTMLElement | null>(null);

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase();
  const list = q
    ? props.commands.filter((command) =>
        command.title.toLowerCase().includes(q)
        || command.group.toLowerCase().includes(q)
        || (command.subtitle || '').toLowerCase().includes(q)
      )
    : props.commands;
  return list;
});

const focusableItems = () => {
  const root = sheetRef.value;
  const items: HTMLElement[] = [];
  if (inputRef.value) items.push(inputRef.value);
  if (root) {
    root.querySelectorAll<HTMLElement>('m3e-list-item-button, m3e-button, button').forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) items.push(el);
    });
  }
  return items;
};

const onWindowKeyDown = (e: KeyboardEvent) => {
  if (e.key === 'Escape') {
    e.preventDefault();
    e.stopPropagation();
    emit('close');
    return;
  }
  if (e.key !== 'Tab') return;
  const items = focusableItems();
  if (items.length === 0) return;
  const current = items.indexOf(document.activeElement as HTMLElement);
  let nextIndex: number;
  if (current === -1) nextIndex = e.shiftKey ? items.length - 1 : 0;
  else nextIndex = (current + (e.shiftKey ? -1 : 1) + items.length) % items.length;
  e.preventDefault();
  items[nextIndex].focus({ preventScroll: true });
};

watch(() => props.open, async (open) => {
  if (!open) {
    window.removeEventListener('keydown', onWindowKeyDown, true);
    return;
  }
  window.addEventListener('keydown', onWindowKeyDown, true);
  query.value = '';
  selected.value = 0;
  await nextTick();
  // 等底部面板完成打开动画与焦点接管后再聚焦搜索框
  requestAnimationFrame(() => requestAnimationFrame(() => inputRef.value?.focus()));
});

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onWindowKeyDown, true);
});

watch(filtered, () => {
  if (selected.value >= filtered.value.length) selected.value = Math.max(0, filtered.value.length - 1);
});

const scrollSelectedIntoView = () => {
  nextTick(() => {
    const item = listRef.value?.querySelector<HTMLElement>(`[data-palette-index="${selected.value}"]`);
    item?.scrollIntoView({ block: 'nearest' });
  });
};

const move = (delta: number) => {
  if (filtered.value.length === 0) return;
  selected.value = (selected.value + delta + filtered.value.length) % filtered.value.length;
  scrollSelectedIntoView();
};

const execute = (command: PaletteCommand | undefined) => {
  if (!command) return;
  emit('close');
  void command.run();
};

const onKeydown = (e: KeyboardEvent) => {
  if (e.key === 'ArrowDown') {
    e.preventDefault();
    move(1);
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    move(-1);
  } else if (e.key === 'Enter') {
    e.preventDefault();
    execute(filtered.value[selected.value]);
  } else if (e.key === 'Escape') {
    e.preventDefault();
    emit('close');
  }
};
</script>

<template>
  <Teleport to="body">
    <Transition name="palette-scrim">
      <div v-if="open" class="palette-scrim" aria-hidden="true" @click="emit('close')"></div>
    </Transition>
    <m3e-bottom-sheet ref="sheetRef" class="palette-sheet" :open="open" :inert="!open" hideable
      detents="fit full" detent="0" @closed="emit('close')">
      <span slot="header" class="palette-title">{{ t('commandPaletteTitle') }}</span>

      <div class="palette-body">
        <div class="palette-search">
          <span class="material-symbols-rounded palette-search-icon">search</span>
          <input ref="inputRef" v-model="query" class="palette-input" :placeholder="t('commandPalettePlaceholder')"
            @keydown="onKeydown" />
          <kbd class="palette-kbd">Esc</kbd>
        </div>

        <div ref="listRef" class="palette-list">
          <m3e-list class="palette-list-inner">
            <m3e-list-item-button v-for="(command, index) in filtered" :key="command.id"
              class="palette-item" :class="{ 'is-selected': index === selected }"
              :data-palette-index="index"
              @mouseenter="selected = index" @click="execute(command)">
              <span slot="leading" class="material-symbols-rounded palette-item-icon">{{ command.icon || 'chevron_right' }}</span>
              <span class="palette-item-title">{{ command.title }}</span>
              <span slot="supporting-text" class="palette-item-sub">{{ command.subtitle || command.group }}</span>
              <span slot="trailing" class="palette-item-trailing">
                <m3e-chip variant="outlined" class="palette-item-group">{{ command.group }}</m3e-chip>
                <m3e-chip v-if="command.keybinding" variant="outlined" class="palette-item-key">{{ command.keybinding }}</m3e-chip>
              </span>
            </m3e-list-item-button>
          </m3e-list>
          <EmptyState v-if="filtered.length === 0" icon="search_off" :text="t('commandPaletteEmpty')" />
        </div>

        <footer class="palette-footer">
          <span><kbd class="palette-kbd">↑</kbd><kbd class="palette-kbd">↓</kbd> {{ t('commandPaletteNavigate') }}</span>
          <span><kbd class="palette-kbd">Enter</kbd> {{ t('commandPaletteRun') }}</span>
        </footer>
      </div>
    </m3e-bottom-sheet>
  </Teleport>
</template>

<style scoped>
/* 非模态底部面板：自带 scrim（位于窗口控制按钮之下，不遮挡右上角操作），保留原视觉 */
.palette-scrim {
  position: fixed;
  inset: 0;
  z-index: var(--layer-dialog);
  background-color: color-mix(in srgb, var(--md-sys-color-scrim) 32%, transparent);
}

.palette-scrim-enter-active,
.palette-scrim-leave-active {
  transition: opacity var(--motion-effects);
}

.palette-scrim-enter-from,
.palette-scrim-leave-to {
  opacity: 0;
}

.palette-sheet {
  --m3e-bottom-sheet-max-width: 680px;
  /* 高于自带 scrim、低于窗口控制按钮(35000) */
  --m3e-bottom-sheet-z-index: calc(var(--layer-dialog) + 1);
  --m3e-bottom-sheet-container-color: var(--surface-container);
  --m3e-bottom-sheet-padding-inline: 0px;
  --m3e-bottom-sheet-padding-block: 0px;
}

.palette-title {
  display: flex;
  align-items: center;
  min-height: 48px;
  padding: 0 20px;
  font-size: 1rem;
  font-weight: 600;
  color: var(--text-color);
}

.palette-body {
  display: flex;
  flex-direction: column;
  min-height: 0;
}

.palette-search {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 16px;
  border-bottom: 1px solid var(--outline-variant, color-mix(in srgb, var(--text-color) 12%, transparent));
}

.palette-search-icon {
  font-size: 22px;
  color: var(--tertiary);
}

.palette-input {
  flex: 1;
  min-width: 0;
  border: 0;
  outline: none;
  background: transparent;
  color: var(--text-color);
  font: inherit;
  font-size: 1rem;
}

.palette-input::placeholder {
  color: var(--text-tertiary);
}

.palette-list {
  flex: 1 1 auto;
  min-height: 0;
  overflow: hidden;
  padding: 6px 12px;
}

.palette-list-inner {
  /* 只让命令列表内部滚动，外层面板不滚动 */
  max-height: min(420px, max(120px, calc(100dvh - 320px)));
  overscroll-behavior: contain;
  --m3e-list-divider-inset-start-size: 0;
  --m3e-list-divider-inset-end-size: 0;
}

.palette-item {
  --m3e-list-item-container-shape: 10px;
  --m3e-list-item-container-color: transparent;
  --m3e-list-item-label-text-color: var(--text-color);
  --m3e-list-item-supporting-text-color: var(--text-tertiary);
  --m3e-list-item-two-line-height: 46px;
  --m3e-list-item-two-line-top-space: 4px;
  --m3e-list-item-two-line-bottom-space: 4px;
}

.palette-item.is-selected {
  --m3e-list-item-container-color: var(--secondary-container);
  --m3e-list-item-label-text-color: var(--on-secondary-container);
  --m3e-list-item-supporting-text-color: color-mix(in srgb, var(--on-secondary-container) 72%, transparent);
}

.palette-item-icon {
  font-size: 20px;
  color: var(--secondary);
}

.palette-item.is-selected .palette-item-icon {
  color: var(--on-secondary-container);
}

.palette-item-title {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 0.9375rem;
}

.palette-item-sub {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 0.75rem;
}

.palette-item.is-selected .palette-item-sub {
  color: color-mix(in srgb, var(--on-secondary-container) 72%, transparent);
}

.palette-item-trailing {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.palette-item-group,
.palette-item-key {
  flex-shrink: 0;
  --m3e-chip-container-height: 20px;
  --m3e-chip-label-text-font-size: 0.6875rem;
  --m3e-chip-label-text-color: var(--text-secondary);
  --m3e-outlined-chip-outline-color: color-mix(in srgb, var(--text-color) 18%, transparent);
  --m3e-chip-padding-start: 8px;
  --m3e-chip-padding-end: 8px;
}

.palette-item.is-selected .palette-item-group,
.palette-item.is-selected .palette-item-key {
  --m3e-chip-label-text-color: var(--on-secondary-container);
  --m3e-outlined-chip-outline-color: color-mix(in srgb, var(--on-secondary-container) 30%, transparent);
}

.palette-kbd {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 20px;
  height: 20px;
  padding: 0 5px;
  border-radius: 5px;
  background-color: var(--surface-variant);
  color: var(--text-secondary);
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  line-height: 1;
}

.palette-footer {
  display: flex;
  justify-content: flex-end;
  gap: 16px;
  padding: 8px 16px;
  border-top: 1px solid var(--outline-variant, color-mix(in srgb, var(--text-color) 10%, transparent));
  color: var(--text-tertiary);
  font-size: 0.6875rem;
}

.palette-footer span {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
</style>
