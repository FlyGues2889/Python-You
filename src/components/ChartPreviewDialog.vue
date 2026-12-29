<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue';
import { useI18n } from '../utils/i18n';

const props = defineProps<{
  open: boolean;
  src: string | null;
}>();

const emit = defineEmits<{
  (e: 'close'): void;
}>();

const { t } = useI18n();

const MIN_ZOOM = 0.02;
const MAX_ZOOM = 8;
const ZOOM_STEP = 1.25;
// 底部悬浮 toolbar + FAB 占位；适配时把图片排在它上方，缩放/平移后可铺到窗口底边
const CONTROLS_RESERVE = 84;
const CENTER_SHIFT = CONTROLS_RESERVE / 2;

const rootRef = ref<HTMLElement | null>(null);
const stageRef = ref<HTMLDivElement | null>(null);
const imgRef = ref<HTMLImageElement | null>(null);

const natural = ref({ w: 0, h: 0 });
const zoom = ref(1);
const tx = ref(0);
const ty = ref(0);
const fitMode = ref(true);
const dragging = ref(false);
const viewportTop = ref(0);

const zoomPercent = computed(() => `${Math.round(zoom.value * 100)}%`);
const canZoomOut = computed(() => zoom.value > MIN_ZOOM + 0.001);
const canZoomIn = computed(() => zoom.value < MAX_ZOOM - 0.001);
const imageStyle = computed(() => {
  const { w, h } = natural.value;
  if (!w || !h) return { opacity: '0' };
  return {
    width: `${w}px`,
    height: `${h}px`,
    transform: `translate(${tx.value - (w * zoom.value) / 2}px, ${ty.value - (h * zoom.value) / 2}px) scale(${zoom.value})`,
  };
});

const clampPan = () => {
  const stage = stageRef.value;
  const { w, h } = natural.value;
  if (!stage || !w || !h) return;
  const sw = stage.clientWidth;
  const sh = stage.clientHeight;
  if (!sw || !sh) return;
  const imgW = w * zoom.value;
  const imgH = h * zoom.value;
  const halfW = imgW / 2;
  const halfH = imgH / 2;
  const cy = sh / 2 - CENTER_SHIFT;
  // 横向：装得下就锁定居中；放不下时左右边缘可分别贴到视口边缘
  if (imgW <= sw) {
    tx.value = 0;
  } else {
    const range = halfW - sw / 2;
    tx.value = Math.min(range, Math.max(-range, tx.value));
  }
  // 纵向：适配区（控制条上方）装得下就锁定；否则允许上下边缘分别贴到舞台上下边缘
  if (imgH <= sh - CONTROLS_RESERVE) {
    ty.value = 0;
  } else {
    let lo = sh - cy - halfH;
    let hi = halfH - cy;
    if (lo > hi) {
      const tmp = lo;
      lo = hi;
      hi = tmp;
    }
    ty.value = Math.min(hi, Math.max(lo, ty.value));
  }
};

const applyFit = () => {
  const stage = stageRef.value;
  const { w, h } = natural.value;
  if (!stage || !w || !h) return;
  const sw = stage.clientWidth;
  const sh = stage.clientHeight;
  if (!sw || !sh) return;
  const availW = Math.max(1, sw - 48);
  const availH = Math.max(1, sh - CONTROLS_RESERVE - 24);
  zoom.value = Math.min(1, Math.max(MIN_ZOOM, Math.min(availW / w, availH / h)));
  tx.value = 0;
  ty.value = 0;
  fitMode.value = true;
};

const measureViewportTop = () => {
  const bar = document.querySelector<HTMLElement>('.windows-title-bar');
  if (!bar) {
    viewportTop.value = 0;
    return;
  }
  const style = getComputedStyle(bar);
  if (style.display === 'none' || style.visibility === 'hidden') {
    viewportTop.value = 0;
    return;
  }
  const rect = bar.getBoundingClientRect();
  viewportTop.value = rect.height > 0 ? Math.max(0, Math.round(rect.bottom)) : 0;
};

const setZoom = (next: number, clientX?: number, clientY?: number) => {
  const stage = stageRef.value;
  const clamped = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, next));
  if (Math.abs(clamped - zoom.value) < 0.0001) return;
  const ratio = clamped / zoom.value;
  if (stage && clientX !== undefined && clientY !== undefined) {
    const rect = stage.getBoundingClientRect();
    const px = clientX - (rect.left + rect.width / 2);
    const py = clientY - (rect.top + rect.height / 2 - CENTER_SHIFT);
    tx.value = px - (px - tx.value) * ratio;
    ty.value = py - (py - ty.value) * ratio;
  } else {
    tx.value *= ratio;
    ty.value *= ratio;
  }
  zoom.value = clamped;
  fitMode.value = false;
  clampPan();
};

const zoomBy = (factor: number) => setZoom(zoom.value * factor);
const zoomActual = () => setZoom(1);
const toggleActualSize = () => {
  if (fitMode.value) zoomActual();
  else applyFit();
};

const onWheel = (e: WheelEvent) => {
  const raw = Math.exp(-e.deltaY * 0.002);
  const factor = Math.min(1.6, Math.max(0.625, raw));
  setZoom(zoom.value * factor, e.clientX, e.clientY);
};

const pointers = new Map<number, { x: number; y: number }>();
let pinch: { dist: number; zoom: number } | null = null;
let dragState: { pointerId: number; startX: number; startY: number; tx: number; ty: number } | null = null;
let press: { pointerId: number; x: number; y: number; moved: boolean } | null = null;
let pinchUsed = false;

const isPointInImage = (x: number, y: number) => {
  const img = imgRef.value;
  if (!img) return false;
  const r = img.getBoundingClientRect();
  return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
};

const startPinch = () => {
  const pts = [...pointers.values()];
  if (pts.length < 2) return;
  const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y) || 1;
  pinch = { dist, zoom: zoom.value };
  dragState = null;
};

const updatePinch = () => {
  if (!pinch) return;
  const pts = [...pointers.values()];
  if (pts.length < 2) return;
  const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y) || 1;
  const midX = (pts[0].x + pts[1].x) / 2;
  const midY = (pts[0].y + pts[1].y) / 2;
  setZoom(pinch.zoom * (dist / pinch.dist), midX, midY);
};

const onStagePointerDown = (e: PointerEvent) => {
  if (!natural.value.w) return;
  if (e.pointerType === 'mouse' && e.button !== 0) return;
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  const stage = e.currentTarget as HTMLElement;
  stage.setPointerCapture?.(e.pointerId);
  if (pointers.size === 1) {
    press = { pointerId: e.pointerId, x: e.clientX, y: e.clientY, moved: false };
    pinchUsed = false;
    dragState = { pointerId: e.pointerId, startX: e.clientX, startY: e.clientY, tx: tx.value, ty: ty.value };
    dragging.value = true;
  } else if (pointers.size === 2) {
    pinchUsed = true;
    press = null;
    startPinch();
  }
};

const onStagePointerMove = (e: PointerEvent) => {
  if (!pointers.has(e.pointerId)) return;
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (pointers.size >= 2) {
    updatePinch();
    return;
  }
  if (!dragState || dragState.pointerId !== e.pointerId) return;
  const dx = e.clientX - dragState.startX;
  const dy = e.clientY - dragState.startY;
  if (press && press.pointerId === e.pointerId && (Math.abs(dx) > 4 || Math.abs(dy) > 4)) press.moved = true;
  if (dx !== 0 || dy !== 0) fitMode.value = false;
  tx.value = dragState.tx + dx;
  ty.value = dragState.ty + dy;
  clampPan();
};

const onStagePointerUp = (e: PointerEvent) => {
  if (!pointers.has(e.pointerId)) return;
  pointers.delete(e.pointerId);
  if (pointers.size < 2) pinch = null;
  if (pointers.size === 1) {
    const [id, p] = [...pointers.entries()][0];
    dragState = { pointerId: id, startX: p.x, startY: p.y, tx: tx.value, ty: ty.value };
    dragging.value = true;
    return;
  }
  if (pointers.size > 1) return;
  dragState = null;
  dragging.value = false;
  const tap = e.type === 'pointerup' && press && press.pointerId === e.pointerId && !press.moved && !pinchUsed;
  press = null;
  pinchUsed = false;
  if (tap && !isPointInImage(e.clientX, e.clientY)) emit('close');
};

const handleImageLoad = () => {
  const img = imgRef.value;
  if (!img) return;
  natural.value = { w: img.naturalWidth, h: img.naturalHeight };
  applyFit();
};

const focusableControls = () => {
  const root = rootRef.value;
  if (!root) return [] as HTMLElement[];
  return Array.from(root.querySelectorAll<HTMLElement>('m3e-icon-button, m3e-button, m3e-fab')).filter((el) => {
    if (el.hasAttribute('disabled')) return false;
    if (el.getAttribute('aria-disabled') === 'true') return false;
    return true;
  });
};

const trapFocus = (e: KeyboardEvent) => {
  const items = focusableControls();
  if (items.length === 0) {
    e.preventDefault();
    rootRef.value?.focus({ preventScroll: true });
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
  if (e.key === 'Escape') {
    e.preventDefault();
    e.stopPropagation();
    emit('close');
    return;
  }
  if (e.key === 'Tab') {
    trapFocus(e);
    return;
  }
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === '+' || e.key === '=') {
    e.preventDefault();
    e.stopPropagation();
    zoomBy(ZOOM_STEP);
  } else if (e.key === '-' || e.key === '_') {
    e.preventDefault();
    e.stopPropagation();
    zoomBy(1 / ZOOM_STEP);
  } else if (e.key === '0') {
    e.preventDefault();
    e.stopPropagation();
    applyFit();
  } else if (e.key === '1') {
    e.preventDefault();
    e.stopPropagation();
    zoomActual();
  }
};

let stageResizeObserver: ResizeObserver | null = null;
let prevFocus: HTMLElement | null = null;

const startObservingStage = () => {
  if (!stageRef.value || stageResizeObserver) return;
  stageResizeObserver = new ResizeObserver(() => {
    if (fitMode.value) applyFit();
    else clampPan();
  });
  stageResizeObserver.observe(stageRef.value);
};

const stopObservingStage = () => {
  stageResizeObserver?.disconnect();
  stageResizeObserver = null;
};

watch(
  () => props.src,
  () => {
    natural.value = { w: 0, h: 0 };
    zoom.value = 1;
    tx.value = 0;
    ty.value = 0;
    fitMode.value = true;
    if (props.open) {
      nextTick(() => {
        const img = imgRef.value;
        if (img && img.complete && img.naturalWidth) handleImageLoad();
      });
    }
  }
);

watch(
  () => props.open,
  async (open) => {
    if (open) {
      prevFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      natural.value = { w: 0, h: 0 };
      zoom.value = 1;
      tx.value = 0;
      ty.value = 0;
      fitMode.value = true;
      window.addEventListener('keydown', onWindowKeyDown, true);
      window.addEventListener('resize', measureViewportTop);
      measureViewportTop();
      await nextTick();
      const img = imgRef.value;
      if (img && img.complete && img.naturalWidth) handleImageLoad();
      rootRef.value?.focus({ preventScroll: true });
      startObservingStage();
    } else {
      window.removeEventListener('keydown', onWindowKeyDown, true);
      window.removeEventListener('resize', measureViewportTop);
      stopObservingStage();
      pointers.clear();
      pinch = null;
      dragState = null;
      press = null;
      pinchUsed = false;
      dragging.value = false;
      if (prevFocus && prevFocus.isConnected) prevFocus.focus({ preventScroll: true });
      prevFocus = null;
    }
  },
  { immediate: true }
);

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onWindowKeyDown, true);
  window.removeEventListener('resize', measureViewportTop);
  stopObservingStage();
});
</script>

<template>
  <Teleport to="body">
    <Transition name="chart-viewer">
      <div v-if="open" ref="rootRef" class="chart-viewer" role="dialog" aria-modal="true"
        :aria-label="t('chartPreviewTitle')" tabindex="-1">
        <div class="chart-viewer-backdrop" aria-hidden="true" @click="emit('close')"></div>
        <!-- 查看器自带的纯净标题栏：统一底色、只留右上角系统窗口按钮，不显示页面下拉菜单 -->
        <div v-if="viewportTop > 0" class="chart-viewer-titlebar" :style="{ height: `${viewportTop}px` }"
          data-tauri-drag-region></div>
        <div ref="stageRef" class="chart-viewer-stage" :class="{ 'is-dragging': dragging }"
          :style="{ top: `${viewportTop}px` }"
          @wheel.prevent="onWheel" @pointerdown="onStagePointerDown" @pointermove="onStagePointerMove"
          @pointerup="onStagePointerUp" @pointercancel="onStagePointerUp" @dblclick="toggleActualSize">
          <img v-if="src" ref="imgRef" class="chart-viewer-image" :src="src" alt="matplotlib chart"
            draggable="false" :style="imageStyle" @load="handleImageLoad" @dragstart.prevent />
        </div>
        <div class="chart-viewer-controls">
          <m3e-toolbar class="chart-viewer-toolbar" shape="rounded">
            <m3e-icon-button size="small" :title="t('chartZoomOut')" :aria-label="t('chartZoomOut')"
              :disabled="!canZoomOut" @click="zoomBy(1 / ZOOM_STEP)">
              <span class="material-symbols-rounded">zoom_out</span>
            </m3e-icon-button>
            <span class="chart-zoom-label">{{ zoomPercent }}</span>
            <m3e-icon-button size="small" :title="t('chartZoomIn')" :aria-label="t('chartZoomIn')"
              :disabled="!canZoomIn" @click="zoomBy(ZOOM_STEP)">
              <span class="material-symbols-rounded">zoom_in</span>
            </m3e-icon-button>
            <m3e-icon-button size="small" :title="t('chartZoomFit')" :aria-label="t('chartZoomFit')"
              @click="applyFit">
              <span class="material-symbols-rounded">fit_screen</span>
            </m3e-icon-button>
            <m3e-button variant="text" size="small" :title="t('chartZoomActual')" @click="zoomActual">1:1</m3e-button>
          </m3e-toolbar>
          <m3e-fab size="small" :title="t('closeTitle')" :aria-label="t('closeTitle')" @click="emit('close')">
            <span class="material-symbols-rounded">close</span>
          </m3e-fab>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
/* 覆盖整个窗口；顶部由自带的纯净标题栏占住（其下才是遮罩/图片/工具条） */
.chart-viewer {
  position: fixed;
  inset: 0;
  z-index: var(--layer-dialog);
  outline: none;
}

.chart-viewer-backdrop {
  position: absolute;
  inset: 0;
  background-color: color-mix(in srgb, var(--md-sys-color-scrim) 64%, transparent);
}

.chart-viewer-titlebar {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 2;
  background-color: var(--surface-color);
}

/* 舞台从自带标题栏下方铺到窗口底边，图片不会盖住标题栏，缩放后可到达窗口底边（toolbar 悬浮其上） */
.chart-viewer-stage {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 1;
  overflow: hidden;
  cursor: grab;
  touch-action: none;
  user-select: none;
}

.chart-viewer-stage.is-dragging {
  cursor: grabbing;
}

.chart-viewer-image {
  position: absolute;
  left: 50%;
  /* 视觉中心上移控制条占位的一半：适配模式居中在 toolbar 上方，缩放时仍以该点为锚 */
  top: calc(50% - 42px);
  transform-origin: 0 0;
  max-width: none;
  max-height: none;
  display: block;
  border-radius: 8px;
  background-color: #fff;
  pointer-events: none;
  user-select: none;
  -webkit-user-drag: none;
  will-change: transform;
}

.chart-viewer-controls {
  position: absolute;
  left: 50%;
  bottom: 16px;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 12px;
  z-index: 3;
}

.chart-zoom-label {
  position: relative;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 48px;
  font-size: 0.8125rem;
  font-variant-numeric: tabular-nums;
  color: var(--on-surface-variant, var(--text-secondary));
  user-select: none;
}

.chart-viewer-enter-active,
.chart-viewer-leave-active {
  transition: opacity var(--motion-effects);
}

.chart-viewer-enter-from,
.chart-viewer-leave-to {
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .chart-viewer-enter-active,
  .chart-viewer-leave-active {
    transition: none;
  }
}
</style>
