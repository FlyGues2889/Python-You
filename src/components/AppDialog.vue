<script lang="ts">
const dialogStack: symbol[] = [];
</script>

<script setup lang="ts">
import { nextTick, onBeforeUnmount, ref, watch } from 'vue';

defineOptions({ inheritAttrs: false });

const props = withDefaults(defineProps<{
  open: boolean;
  dismissible?: boolean;
  disableClose?: boolean;
}>(), {
  dismissible: false,
  disableClose: false,
});

const emit = defineEmits<{
  (e: 'cancel'): void;
  (e: 'closed'): void;
}>();

const id = Symbol('app-dialog');
const cardRef = ref<HTMLElement | null>(null);
let prevFocus: HTMLElement | null = null;

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  'm3e-button:not([disabled])',
  'm3e-icon-button:not([disabled])',
  'm3e-fab:not([disabled])',
  'm3e-switch:not([disabled])',
  'm3e-checkbox:not([disabled])',
  'm3e-radio:not([disabled])',
  'm3e-select:not([disabled])',
  'm3e-text-field:not([disabled])',
  'm3e-chip:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

const focusableItems = () => {
  const root = cardRef.value;
  if (!root) return [] as HTMLElement[];
  return Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter((el) => {
    if (el.hasAttribute('disabled') || el.getAttribute('aria-disabled') === 'true') return false;
    const rect = el.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0;
  });
};

const trapTab = (e: KeyboardEvent) => {
  const items = focusableItems();
  if (items.length === 0) {
    e.preventDefault();
    cardRef.value?.focus({ preventScroll: true });
    return;
  }
  const current = items.indexOf(document.activeElement as HTMLElement);
  let nextIndex: number;
  if (current === -1) nextIndex = e.shiftKey ? items.length - 1 : 0;
  else nextIndex = (current + (e.shiftKey ? -1 : 1) + items.length) % items.length;
  e.preventDefault();
  items[nextIndex].focus({ preventScroll: true });
};

const onWindowKeyDown = (e: KeyboardEvent) => {
  if (dialogStack[dialogStack.length - 1] !== id) return;
  if (e.key === 'Escape') {
    e.preventDefault();
    e.stopPropagation();
    if (!props.disableClose) emit('cancel');
    return;
  }
  if (e.key === 'Tab') {
    e.stopPropagation();
    trapTab(e);
  }
};

const cancel = () => {
  if (!props.open || props.disableClose) return;
  emit('cancel');
};

watch(
  () => props.open,
  async (open) => {
    if (open) {
      dialogStack.push(id);
      prevFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      window.addEventListener('keydown', onWindowKeyDown, true);
      await nextTick();
      const el = cardRef.value;
      if (!el) return;
      const first = focusableItems()[0];
      (first || el).focus({ preventScroll: true });
    } else {
      window.removeEventListener('keydown', onWindowKeyDown, true);
      const idx = dialogStack.indexOf(id);
      if (idx !== -1) dialogStack.splice(idx, 1);
      if (prevFocus && prevFocus.isConnected) prevFocus.focus({ preventScroll: true });
      prevFocus = null;
    }
  },
  { immediate: true }
);

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onWindowKeyDown, true);
  const idx = dialogStack.indexOf(id);
  if (idx !== -1) dialogStack.splice(idx, 1);
});
</script>

<template>
  <Teleport to="body">
    <Transition name="app-dialog" @after-leave="emit('closed')">
      <div v-if="open" class="app-dialog-layer">
        <div class="app-dialog-backdrop" aria-hidden="true" @click="cancel"></div>
        <div ref="cardRef" v-bind="$attrs" class="app-dialog-card" role="dialog" aria-modal="true" tabindex="-1">
          <header class="app-dialog-header">
            <slot name="header"></slot>
          </header>
          <div class="app-dialog-content" :class="{ 'has-actions': !!$slots.actions }">
            <slot></slot>
          </div>
          <footer v-if="$slots.actions" class="app-dialog-actions">
            <slot name="actions"></slot>
          </footer>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.app-dialog-layer {
  position: fixed;
  inset: 0;
  z-index: var(--layer-dialog);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  box-sizing: border-box;
}

.app-dialog-backdrop {
  position: absolute;
  inset: 0;
  background-color: color-mix(in srgb, var(--md-sys-color-scrim) 32%, transparent);
}

.app-dialog-card {
  position: relative;
  display: flex;
  flex-direction: column;
  width: fit-content;
  min-width: min(var(--m3e-dialog-min-width, 280px), calc(100vw - 48px));
  max-width: min(var(--m3e-dialog-max-width, 26rem), calc(100vw - 48px));
  max-height: var(--m3e-dialog-max-height, min(560px, calc(100vh - 48px)));
  border-radius: var(--m3e-dialog-shape, var(--md-sys-shape-corner-extra-large, 28px));
  background-color: var(--m3e-dialog-container-color, var(--surface-container-high, var(--surface-container)));
  color: var(--m3e-dialog-color, var(--on-surface, var(--text-color)));
  box-shadow:
    0 4px 8px 3px color-mix(in srgb, var(--md-sys-color-shadow) 15%, transparent),
    0 1px 3px 0 color-mix(in srgb, var(--md-sys-color-shadow) 30%, transparent);
  outline: none;
  overflow: hidden;
}

.app-dialog-header {
  flex: none;
  padding: 24px 24px 16px;
}

.app-dialog-content {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  padding: 0 24px;
  font-size: var(--m3e-dialog-content-font-size, 0.875rem);
  line-height: var(--m3e-dialog-content-line-height, 1.43);
  color: var(--m3e-dialog-content-color, var(--on-surface-variant, var(--text-secondary)));
}

.app-dialog-content:not(.has-actions) {
  margin-bottom: 24px;
}

.app-dialog-actions {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  padding: 24px;
}

.app-dialog-enter-active,
.app-dialog-leave-active {
  transition: opacity var(--motion-effects);
}

.app-dialog-enter-from,
.app-dialog-leave-to {
  opacity: 0;
}

.app-dialog-enter-active .app-dialog-card {
  transition: transform var(--motion-spatial-fast), opacity var(--motion-effects);
}

.app-dialog-enter-from .app-dialog-card {
  opacity: 0;
  transform: translateY(-24px) scale(0.96);
}

.app-dialog-leave-active .app-dialog-card {
  transition: transform var(--motion-effects-fast), opacity var(--motion-effects-fast);
}

.app-dialog-leave-to .app-dialog-card {
  opacity: 0;
  transform: translateY(-12px) scale(0.98);
}

@media (prefers-reduced-motion: reduce) {
  .app-dialog-enter-active,
  .app-dialog-leave-active,
  .app-dialog-enter-active .app-dialog-card,
  .app-dialog-leave-active .app-dialog-card {
    transition: none;
  }
}
</style>
