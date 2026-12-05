<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue';

const props = withDefaults(defineProps<{
  orientation?: 'horizontal' | 'vertical';
  value: number;
  min?: number;
  max?: number;
  /** 拖动结束低于该百分比时自动吸附到 0 / 100，交给父组件决定是否删除面板 */
  collapseThreshold?: number;
  /** 折叠/展开时让分栏宽度平滑过渡；拖动过程中自动停用，避免跟手延迟 */
  animated?: boolean;
}>(), {
  orientation: 'horizontal',
  min: 0,
  max: 100,
  collapseThreshold: 6,
  animated: false,
});

const emit = defineEmits<{
  (e: 'update:value', value: number): void;
  (e: 'collapse', side: 'start' | 'end'): void;
}>();

const rootRef = ref<HTMLElement | null>(null);
const isDragging = ref(false);
let dragState: { start: number; startValue: number; size: number; lastValue: number } | null = null;

const clamp = (value: number) => Math.min(props.max, Math.max(props.min, value));
const isHorizontal = computed(() => props.orientation === 'horizontal');

const onPointerDown = (e: PointerEvent) => {
  if (e.button !== 0) return;
  const host = rootRef.value;
  if (!host) return;
  dragState = {
    start: isHorizontal.value ? e.clientX : e.clientY,
    startValue: props.value,
    size: isHorizontal.value ? host.clientWidth : host.clientHeight,
    lastValue: props.value,
  };
  if (dragState.size <= 0) {
    dragState = null;
    return;
  }
  isDragging.value = true;
  try {
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
  } catch {
    // 合成事件没有真实 pointer id，捕获失败不影响窗口级拖拽监听
  }
  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', onPointerUp);
  window.addEventListener('pointercancel', onPointerUp);
  e.preventDefault();
};

const onPointerMove = (e: PointerEvent) => {
  if (!dragState) return;
  const current = isHorizontal.value ? e.clientX : e.clientY;
  const delta = ((current - dragState.start) / dragState.size) * 100;
  const next = clamp(dragState.startValue + delta);
  dragState.lastValue = next;
  emit('update:value', next);
};

const stopDrag = () => {
  dragState = null;
  isDragging.value = false;
  window.removeEventListener('pointermove', onPointerMove);
  window.removeEventListener('pointerup', onPointerUp);
  window.removeEventListener('pointercancel', onPointerUp);
};

const onPointerUp = () => {
  const state = dragState;
  if (state && state.size > 0) {
    if (state.lastValue <= props.collapseThreshold) {
      emit('update:value', 0);
      emit('collapse', 'start');
    } else if (state.lastValue >= 100 - props.collapseThreshold) {
      emit('update:value', 100);
      emit('collapse', 'end');
    }
  }
  stopDrag();
};

const onKeydown = (e: KeyboardEvent) => {
  const step = e.shiftKey ? 10 : 2;
  const dec = isHorizontal.value ? 'ArrowLeft' : 'ArrowUp';
  const inc = isHorizontal.value ? 'ArrowRight' : 'ArrowDown';
  if (e.key === dec) {
    emit('update:value', clamp(props.value - step));
    e.preventDefault();
  } else if (e.key === inc) {
    emit('update:value', clamp(props.value + step));
    e.preventDefault();
  } else if (e.key === 'Home') {
    const value = clamp(props.min);
    emit('update:value', value);
    if (value <= props.collapseThreshold) emit('collapse', 'start');
    e.preventDefault();
  } else if (e.key === 'End') {
    const value = clamp(props.max);
    emit('update:value', value);
    if (value >= 100 - props.collapseThreshold) emit('collapse', 'end');
    e.preventDefault();
  }
};

const reset = () => emit('update:value', clamp(50));

onBeforeUnmount(stopDrag);
</script>

<template>
  <div ref="rootRef" class="resizable-pane" :class="[`is-${orientation}`, { 'is-animated': animated, 'is-dragging': isDragging }]"
    :style="{ '--pane-value': `${value}%` }">
    <div class="pane-start">
      <slot name="start"></slot>
    </div>
    <div class="pane-handle" role="separator" tabindex="0"
      :aria-orientation="isHorizontal ? 'vertical' : 'horizontal'"
      :aria-valuemin="min" :aria-valuemax="max" :aria-valuenow="Math.round(value)"
      aria-label="Resize panes" @pointerdown="onPointerDown" @keydown="onKeydown" @dblclick="reset">
      <span class="handle-line"></span>
    </div>
    <div class="pane-end">
      <slot name="end"></slot>
    </div>
  </div>
</template>

<style scoped>
.resizable-pane {
  display: flex;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
}

.resizable-pane.is-horizontal {
  flex-direction: row;
}

.resizable-pane.is-vertical {
  flex-direction: column;
}

.pane-start,
.pane-end {
  min-width: 0;
  min-height: 0;
  overflow: hidden;
}

.pane-start {
  flex: 0 1 max(0px, calc(var(--pane-value) - 4px));
}

.resizable-pane.is-animated:not(.is-dragging) > .pane-start {
  transition: flex-basis var(--motion-spatial-fast);
}

.pane-end {
  flex: 1 1 0;
}

.pane-handle {
  flex: none;
  width: 8px;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  touch-action: none;
  cursor: col-resize;
  outline: none;
}

.is-vertical > .pane-handle {
  width: 100%;
  height: 8px;
  cursor: row-resize;
}

.handle-line {
  display: block;
  width: 2px;
  height: 48px;
  border-radius: 9999px;
  background-color: var(--outline-variant);
  transition: width var(--motion-effects-fast), height var(--motion-effects-fast),
    background-color var(--motion-effects-fast);
}

.is-vertical > .pane-handle > .handle-line {
  width: 48px;
  height: 2px;
}

.pane-handle:hover .handle-line,
.pane-handle:focus-visible .handle-line {
  background-color: var(--secondary);
}

.pane-handle:active .handle-line {
  width: 6px;
  background-color: var(--secondary);
}

.is-vertical > .pane-handle:active > .handle-line {
  width: 48px;
  height: 6px;
}

@media (prefers-reduced-motion: reduce) {
  .handle-line {
    transition: none;
  }

  .resizable-pane.is-animated:not(.is-dragging) > .pane-start {
    transition: none;
  }
}
</style>
