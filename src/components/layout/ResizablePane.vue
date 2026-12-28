<script lang="ts">
import { Comment, Text, computed, defineComponent, h, onBeforeUnmount, onMounted, ref, watch, type PropType } from 'vue';

export default defineComponent({
  name: 'ResizablePane',
  props: {
    orientation: { type: String as PropType<'horizontal' | 'vertical'>, default: 'horizontal' },
    value: { type: Number, required: true },
    min: { type: Number, default: 0 },
    max: { type: Number, default: 100 },
    /** 拖动结束低于该百分比时自动吸附到 0 / 100，交给父组件决定是否删除面板 */
    collapseThreshold: { type: Number, default: 6 },
    /** 结束面板的最小像素宽度：拖到此值以下松手会收起结束面板，容器变窄时也会自动收起 */
    endMinPx: { type: Number, default: 0 },
    /** 起始面板的最小像素宽度：拖到此值以下松手会收起起始面板，容器变窄时也会自动收起 */
    startMinPx: { type: Number, default: 0 },
    /** 折叠/展开时让分栏宽度平滑过渡；拖动过程中自动停用，避免跟手延迟 */
    animated: { type: Boolean, default: false },
  },
  emits: {
    'update:value': (_value: number) => true,
    /** reason: user = 用户拖动/键盘主动收起；constraint = 容器宽度不足时被动收起 */
    collapse: (_side: 'start' | 'end', _lastValue?: number, _reason?: 'user' | 'constraint') => true,
    expand: (_side: 'start' | 'end') => true,
  },
  setup(props, { emit, slots }) {
    const rootRef = ref<HTMLElement | null>(null);
    const isDragging = ref(false);
    let dragState: {
      start: number;
      startValue: number;
      size: number;
      lastValue: number;
      lastValidValue: number;
      lastDelta: number;
    } | null = null;

    // 向外拖动且收起图标达到该比例（约为全尺寸的 1/5）时，松手即展开
    const EXPAND_RELEASE_PROGRESS = 0.2;

    const clamp = (value: number) => Math.min(props.max, Math.max(props.min, value));
    const isHorizontal = computed(() => props.orientation === 'horizontal');

    // 与样式里的 flex-basis 计算保持一致：pane-start = value% - 4px，中间手柄 8px
    const PANE_INSET_PX = 4;
    const HANDLE_PX = 8;

    const orientationSize = () => {
      const host = rootRef.value;
      if (!host) return 0;
      return isHorizontal.value ? host.clientWidth : host.clientHeight;
    };

    const endPaneSize = (value: number, size = orientationSize()) => {
      if (size <= 0) return Number.POSITIVE_INFINITY;
      const start = Math.max(0, (value / 100) * size - PANE_INSET_PX);
      return size - start - HANDLE_PX;
    };

    // 结束面板恰好 px 宽时对应的 value；多留 0.5px 抵消布局取整，避免反复触发
    const valueForEndSize = (px: number) => {
      const size = orientationSize();
      if (size <= 0) return props.max;
      const value = ((size - HANDLE_PX - px + PANE_INSET_PX) / size) * 100;
      return Math.min(props.max, Math.max(props.min, value));
    };

    const endMinValue = () => (props.endMinPx > 0 ? valueForEndSize(props.endMinPx + 0.5) : props.max);

    const startPaneSize = (value: number, size = orientationSize()) => {
      if (size <= 0) return 0;
      return Math.max(0, (value / 100) * size - PANE_INSET_PX);
    };

    // 起始面板恰好 px 宽时对应的 value；同样多留 0.5px 抵消布局取整
    const valueForStartSize = (px: number) => {
      const size = orientationSize();
      if (size <= 0) return props.min;
      const value = ((px + PANE_INSET_PX) / size) * 100;
      return Math.min(props.max, Math.max(props.min, value));
    };

    const startMinValue = () => (props.startMinPx > 0 ? valueForStartSize(props.startMinPx + 0.5) : props.min);

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      const host = rootRef.value;
      if (!host) return;
      dragState = {
        start: isHorizontal.value ? e.clientX : e.clientY,
        startValue: props.value,
        size: isHorizontal.value ? host.clientWidth : host.clientHeight,
        lastValue: props.value,
        lastValidValue: props.value,
        lastDelta: 0,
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
      // 拖动过程中完全跟手，宽度限制留到松手时再判断
      const next = clamp(dragState.startValue + delta);
      // 记录最近一次有效位移方向：松手时用“当前方向”决定收起还是拉开，而不是看起点状态
      if (Math.abs(next - dragState.lastValue) > 1e-6) {
        dragState.lastDelta = next - dragState.lastValue;
      }
      dragState.lastValue = next;
      if (props.startMinPx > 0 && startPaneSize(next, dragState.size) >= props.startMinPx) {
        dragState.lastValidValue = next;
      }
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
        const startWidth = startPaneSize(state.lastValue, state.size);
        const endWidth = endPaneSize(state.lastValue, state.size);
        // 以最近一次拖动方向为准：向外 = 拉开，向内 = 收起
        const outward = state.lastDelta > 0;
        const endOutward = state.lastDelta < 0;

        if (props.startMinPx > 0 && state.lastValue > 0 && startWidth < props.startMinPx) {
          const progress = startWidth / props.startMinPx;
          if (outward && progress >= EXPAND_RELEASE_PROGRESS) {
            stopDrag();
            emit('expand', 'start');
            return;
          }
          // 向内拖动或图标不够明显：收起，并记住最后一个合法宽度
          emit('update:value', 0);
          emit('collapse', 'start', Math.max(state.lastValidValue, startMinValue()), 'user');
        } else if (props.endMinPx > 0 && state.lastValue < 100 && endWidth < props.endMinPx) {
          const progress = endWidth / props.endMinPx;
          if (endOutward && progress >= EXPAND_RELEASE_PROGRESS) {
            stopDrag();
            emit('expand', 'end');
            return;
          }
          emit('update:value', 100);
          emit('collapse', 'end', undefined, 'user');
        } else if (state.lastValue <= props.collapseThreshold) {
          emit('update:value', 0);
          emit('collapse', 'start', state.lastValue, 'user');
        } else if (state.lastValue >= 100 - props.collapseThreshold) {
          emit('update:value', 100);
          emit('collapse', 'end', undefined, 'user');
        }
      }
      stopDrag();
    };

    const onKeydown = (e: KeyboardEvent) => {
      const step = e.shiftKey ? 10 : 2;
      const dec = isHorizontal.value ? 'ArrowLeft' : 'ArrowUp';
      const inc = isHorizontal.value ? 'ArrowRight' : 'ArrowDown';
      if (e.key === dec) {
        // 结束面板从收起状态向左/上展开时直接跳到最小宽度
        if (props.endMinPx > 0 && props.value >= 100) {
          emit('update:value', endMinValue());
          e.preventDefault();
          return;
        }
        const next = clamp(props.value - step);
        if (props.startMinPx > 0 && next > 0 && startPaneSize(next) < props.startMinPx) {
          emit('update:value', 0);
          emit('collapse', 'start', Math.max(props.value, startMinValue()), 'user');
        } else {
          emit('update:value', next);
        }
        e.preventDefault();
      } else if (e.key === inc) {
        // 从收起状态向右/下展开时直接跳到最小宽度，避免每次步进都被阈值弹回 0
        if (props.startMinPx > 0 && props.value <= 0) {
          emit('update:value', startMinValue());
          e.preventDefault();
          return;
        }
        const next = clamp(props.value + step);
        // 与拖动一致：结束面板不足最小宽度时直接收起，而不是停在一个过窄的宽度
        if (props.endMinPx > 0 && props.value < 100 && endPaneSize(next) < props.endMinPx) {
          emit('update:value', 100);
          emit('collapse', 'end', undefined, 'user');
        } else {
          emit('update:value', next);
        }
        e.preventDefault();
      } else if (e.key === 'Home') {
        const value = clamp(props.min);
        emit('update:value', value);
        if (value <= props.collapseThreshold) emit('collapse', 'start', props.value, 'user');
        e.preventDefault();
      } else if (e.key === 'End') {
        const value = clamp(props.max);
        emit('update:value', value);
        if (value >= 100 - props.collapseThreshold) emit('collapse', 'end', undefined, 'user');
        e.preventDefault();
      }
    };

    const reset = () => emit('update:value', clamp(50));

    // endMinPx / startMinPx 约束：容器变窄或恢复上次比例后，面板也不能停在最小宽度以下
    let sizeObserver: ResizeObserver | null = null;
    let minGuardTimer: ReturnType<typeof setTimeout> | null = null;

    const enforceEndMin = () => {
      if (!props.endMinPx || isDragging.value || props.value >= 100) return;
      // 容器尚未完成布局时没有有效宽度，先不判断，避免把面板误收起
      if (orientationSize() <= 0) return;
      if (endPaneSize(props.value) >= props.endMinPx) return;
      const next = endMinValue();
      if (endPaneSize(next) >= props.endMinPx) {
        emit('update:value', next);
      } else {
        // 容器本身放不下最小宽度：和拖动到边界一样收起结束面板
        emit('update:value', 100);
        emit('collapse', 'end', undefined, 'constraint');
      }
    };

    const enforceStartMin = () => {
      if (!props.startMinPx || isDragging.value || props.value <= 0) return;
      // 容器尚未完成布局时没有有效宽度，先不判断，避免把面板误收起
      if (orientationSize() <= 0) return;
      if (startPaneSize(props.value) >= props.startMinPx) return;
      emit('update:value', 0);
      emit('collapse', 'start', startMinValue(), 'constraint');
    };

    // 启动或窗口布局过渡期间宽度会短暂偏小；等布局稳定后再判断最小宽度，
    // 避免面板在侧栏动画结束前被误收起。
    const scheduleMinEnforcement = () => {
      if (minGuardTimer !== null) clearTimeout(minGuardTimer);
      minGuardTimer = setTimeout(() => {
        minGuardTimer = null;
        enforceStartMin();
        enforceEndMin();
      }, 200);
    };

    const startSizeObserver = () => {
      if (sizeObserver || (!props.endMinPx && !props.startMinPx) || !rootRef.value) return;
      sizeObserver = new ResizeObserver(() => {
        scheduleMinEnforcement();
      });
      sizeObserver.observe(rootRef.value);
    };

    onMounted(() => {
      startSizeObserver();
      scheduleMinEnforcement();
    });

    watch(() => props.endMinPx, (value) => {
      if (!value && !props.startMinPx) {
        sizeObserver?.disconnect();
        sizeObserver = null;
        return;
      }
      startSizeObserver();
      scheduleMinEnforcement();
    });

    watch(() => props.startMinPx, (value) => {
      if (!value && !props.endMinPx) {
        sizeObserver?.disconnect();
        sizeObserver = null;
        return;
      }
      startSizeObserver();
      scheduleMinEnforcement();
    });

    // 展开/恢复比例时也要过一遍最小宽度：避免上次的比例在当前容器里把面板挤到最小宽度以下
    watch(() => props.value, () => {
      scheduleMinEnforcement();
    });

    onBeforeUnmount(() => {
      stopDrag();
      sizeObserver?.disconnect();
      sizeObserver = null;
      if (minGuardTimer !== null) {
        clearTimeout(minGuardTimer);
        minGuardTimer = null;
      }
    });

    // 只接收两个默认子节点：第一个进起始面板，第二个进结束面板。
    // 不定义具名插槽，分栏的公开约定只有“传入两个面板”。
    const paneChildren = () => (slots.default?.() ?? []).filter((node) => node.type !== Comment && node.type !== Text);

    // 拖动过程中低于最小宽度：两侧内容让位给一个大的“收起”提示，松手后由父级真正收起
    const collapseSide = computed<'start' | 'end' | null>(() => {
      if (!isDragging.value) return null;
      const size = dragState?.size ?? orientationSize();
      if (props.startMinPx > 0 && props.value > 0 && startPaneSize(props.value, size) < props.startMinPx) {
        return 'start';
      }
      if (props.endMinPx > 0 && props.value < 100 && endPaneSize(props.value, size) < props.endMinPx) {
        return 'end';
      }
      return null;
    });

    // 提示图标随剩余宽度从“阈值宽度”到 0 连续缩小，拖到最窄时自然消失
    const collapseProgress = computed(() => {
      const side = collapseSide.value;
      if (!side) return 0;
      const size = dragState?.size ?? orientationSize();
      if (side === 'start') {
        return props.startMinPx > 0 ? Math.min(1, Math.max(0, startPaneSize(props.value, size) / props.startMinPx)) : 0;
      }
      return props.endMinPx > 0 ? Math.min(1, Math.max(0, endPaneSize(props.value, size) / props.endMinPx)) : 0;
    });

    return () => {
      const children = paneChildren();
      const collapsing = collapseSide.value;
      const intent = collapsing && dragState
        ? (collapsing === 'start'
            ? (dragState.lastDelta > 0 ? 'open' : 'close')
            : (dragState.lastDelta < 0 ? 'open' : 'close'))
        : 'close';
      const hintIcon = collapsing === 'start'
        ? (intent === 'open' ? 'left_panel_open' : 'left_panel_close')
        : (intent === 'open' ? 'right_panel_open' : 'right_panel_close');
      const progress = collapseProgress.value;
      return h(
        'div',
        {
          ref: rootRef,
          class: ['resizable-pane', `is-${props.orientation}`, {
            'is-animated': props.animated,
            'is-dragging': isDragging.value,
          }],
          style: { '--pane-value': `${props.value}%` },
        },
        [
          h('div', { class: ['pane-start', { 'is-collapse-preview': collapsing === 'start' }] }, children[0] ? [children[0]] : []),
          h(
            'div',
            {
              class: 'pane-handle',
              role: 'separator',
              tabindex: 0,
              'aria-orientation': isHorizontal.value ? 'vertical' : 'horizontal',
              'aria-valuemin': props.min,
              'aria-valuemax': props.max,
              'aria-valuenow': Math.round(props.value),
              'aria-label': 'Resize panes',
              onPointerdown: onPointerDown,
              onKeydown: onKeydown,
              onDblclick: reset,
            },
            [h('span', { class: 'handle-line' })],
          ),
          h('div', { class: ['pane-end', { 'is-collapse-preview': collapsing === 'end' }] }, children[1] ? [children[1]] : []),
          collapsing
            ? h('div', {
                class: ['pane-collapse-hint', `is-${collapsing}`],
                style: { '--collapse-progress': String(progress) },
                'aria-hidden': 'true',
              }, [
                h('span', { class: 'material-symbols-rounded' }, hintIcon),
              ])
            : null,
        ],
      );
    };
  },
});
</script>

<style scoped>
.resizable-pane {
  position: relative;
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

/* 拖动时给分栏内容留出淡出通道；平时不改变任何视觉 */
.pane-start :deep(> *),
.pane-end :deep(> *) {
  transition: opacity var(--motion-effects-fast);
}

.pane-start.is-collapse-preview :deep(> *),
.pane-end.is-collapse-preview :deep(> *) {
  opacity: 0;
  pointer-events: none;
}

/* 低于阈值时的收起提示：只出现在即将收起的边栏里，另一侧保持原样 */
.pane-collapse-hint {
  position: absolute;
  z-index: 16;
  display: flex;
  align-items: center;
  justify-content: center;
  width: calc(72px * var(--collapse-progress, 1));
  height: calc(72px * var(--collapse-progress, 1));
  border-radius: 50%;
  background-color: var(--secondary-container);
  color: var(--on-primary-container);
  opacity: var(--collapse-progress, 1);
  pointer-events: none;
  transform: translate(-50%, -50%);
  animation: pane-collapse-hint-in var(--motion-spatial-fast);
}

.pane-collapse-hint > .material-symbols-rounded {
  font-size: calc(40px * var(--collapse-progress, 1));
}

.resizable-pane.is-horizontal > .pane-collapse-hint {
  top: 50%;
}

.resizable-pane.is-horizontal > .pane-collapse-hint.is-start {
  left: max(40px, calc(var(--pane-value) / 2));
}

.resizable-pane.is-horizontal > .pane-collapse-hint.is-end {
  left: min(calc(100% - 40px), calc((var(--pane-value) + 100%) / 2));
}

.resizable-pane.is-vertical > .pane-collapse-hint {
  left: 50%;
}

.resizable-pane.is-vertical > .pane-collapse-hint.is-start {
  top: max(40px, calc(var(--pane-value) / 2));
}

.resizable-pane.is-vertical > .pane-collapse-hint.is-end {
  top: min(calc(100% - 40px), calc((var(--pane-value) + 100%) / 2));
}

@keyframes pane-collapse-hint-in {
  from {
    transform: translate(-50%, -50%) scale(0.82);
  }
  to {
    transform: translate(-50%, -50%) scale(1);
  }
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
  position: relative;
  /* 高于两侧内容（避免被面板内的定位元素压住而抓不到），低于非模态浮层与滚动条 */
  z-index: 6;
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

/* 命中范围就取可见的 8px 条本身，不再向两侧借位：
   借位会压进相邻面板边缘的滚动条，点滚动条反而开始拖分栏 */
.pane-handle::after {
  content: '';
  position: absolute;
  inset: 0;
  touch-action: none;
}

.is-vertical > .pane-handle {
  width: 100%;
  height: 8px;
  cursor: row-resize;
}

.is-vertical > .pane-handle::after {
  inset: 0;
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
