// 布局分栏（文件树 / 编辑器+终端 / 教程面板）的状态、计算与持久化，从 App.vue 抽出。
// 只依赖调用方传入的工作区/尺寸判定；依赖 App 核心状态的动作（新建文件、打开测验、重置布局）仍留在 App.vue。
import { computed, nextTick, ref, type ComputedRef } from 'vue';
import { safeStorage } from '../utils/storage';
import {
  TREE_PANE_MIN_PX,
  TREE_PANE_DEFAULT_VALUE,
  TREE_PANE_LAYOUT_KEY,
  TUTORIAL_PANE_RATIO_KEY,
  readTreePaneLayout,
  readTutorialPaneLayout,
  type TutorialPaneLayout,
} from '../utils/layoutStorage';

interface PaneLayoutDeps {
  isWebNarrowWorkbench: ComputedRef<boolean>;
  narrowPaneUserOpened: { tree: boolean; tutorial: boolean };
  sizeClass: { readonly value: string };
}

export function usePaneLayout({ isWebNarrowWorkbench, narrowPaneUserOpened, sizeClass }: PaneLayoutDeps) {
  /* ---------- 文件树分栏 ---------- */
  const initialTreePaneLayout = readTreePaneLayout();
  const treePaneRef = ref<HTMLElement | null>(null);
  const treePaneValue = ref(initialTreePaneLayout.collapsed ? 0 : initialTreePaneLayout.ratio);
  const lastTreePaneValue = ref(initialTreePaneLayout.ratio > 0 ? initialTreePaneLayout.ratio : TREE_PANE_DEFAULT_VALUE);
  const treePaneUserCollapsed = ref(initialTreePaneLayout.collapsed);
  const treePaneLayoutRecorded = ref(initialTreePaneLayout.recorded);
  const isTreePaneCollapsed = computed(() => (isWebNarrowWorkbench.value && !narrowPaneUserOpened.tree
    ? true
    : treePaneValue.value <= 0));
  const effectiveTreePaneValue = computed(() => (isTreePaneCollapsed.value ? 0 : treePaneValue.value));
  const persistTreePaneLayout = () => {
    treePaneLayoutRecorded.value = true;
    safeStorage.setItem(TREE_PANE_LAYOUT_KEY, JSON.stringify({
      ratio: lastTreePaneValue.value > 0 ? lastTreePaneValue.value : TREE_PANE_DEFAULT_VALUE,
      collapsed: treePaneUserCollapsed.value,
    }));
  };
  const treePaneWidthForValue = (value: number) => {
    const host = treePaneRef.value?.closest('.resizable-pane') as HTMLElement | null;
    const width = host?.clientWidth ?? 0;
    return width > 0 ? Math.max(0, (value / 100) * width - 4) : 0;
  };
  const onTreePaneInput = (value: number) => {
    treePaneValue.value = value;
    if (value > 0) {
      treePaneUserCollapsed.value = false;
      if (treePaneWidthForValue(value) >= TREE_PANE_MIN_PX) {
        lastTreePaneValue.value = value;
      }
      persistTreePaneLayout();
    }
  };
  const onTreePaneCollapse = (side: 'start' | 'end', lastValue?: number, reason: 'user' | 'constraint' = 'user') => {
    if (side !== 'start') return;
    if (reason === 'constraint') {
      const minValue = treePaneMinValue();
      if (!treePaneLayoutRecorded.value && treePaneWidthForValue(minValue) >= TREE_PANE_MIN_PX) {
        treePaneValue.value = minValue;
      }
      return;
    }
    if (lastValue && lastValue > 0 && lastValue <= 55) lastTreePaneValue.value = lastValue;
    treePaneValue.value = 0;
    treePaneUserCollapsed.value = true;
    narrowPaneUserOpened.tree = false;
    persistTreePaneLayout();
  };
  const collapseTreePane = () => {
    if (treePaneValue.value > 0 && treePaneWidthForValue(treePaneValue.value) >= TREE_PANE_MIN_PX) {
      lastTreePaneValue.value = treePaneValue.value;
    }
    treePaneValue.value = 0;
    treePaneUserCollapsed.value = true;
    narrowPaneUserOpened.tree = false;
    persistTreePaneLayout();
  };
  const treePaneMinValue = () => {
    const host = treePaneRef.value?.closest('.resizable-pane') as HTMLElement | null;
    const width = host?.clientWidth ?? 0;
    return width > 0
      ? Math.min(55, ((TREE_PANE_MIN_PX + 4.5) / width) * 100)
      : TREE_PANE_DEFAULT_VALUE;
  };
  const openTreePane = () => {
    const restore = lastTreePaneValue.value > 0 ? lastTreePaneValue.value : TREE_PANE_DEFAULT_VALUE;
    treePaneValue.value = treePaneWidthForValue(restore) >= TREE_PANE_MIN_PX ? restore : treePaneMinValue();
    treePaneUserCollapsed.value = false;
    narrowPaneUserOpened.tree = true;
    persistTreePaneLayout();
  };
  const toggleTreePane = () => {
    if (isTreePaneCollapsed.value) openTreePane();
    else collapseTreePane();
  };
  const onTreePaneExpand = (side: 'start' | 'end') => {
    if (side === 'start') openTreePane();
  };

  /* ---------- 编辑器 / 终端 ---------- */
  const editorPaneValue = ref(75);
  const workbenchSplitRef = ref<HTMLElement | null>(null);
  let terminalHeightPx: number | null = null;
  let workbenchObserver: ResizeObserver | null = null;
  let workbenchSplitObserver: ResizeObserver | null = null;
  const updateEditorPane = () => {
    const host = workbenchSplitRef.value;
    if (!host) return;
    const height = host.clientHeight;
    if (height <= 0) return;
    const available = Math.max(0, height - 8);
    if (terminalHeightPx === null) {
      terminalHeightPx = Math.max(28, ((100 - editorPaneValue.value) / 100) * available);
    }
    const px = Math.min(terminalHeightPx, available);
    editorPaneValue.value = Math.max(0, Math.min(100, ((available - px) / height) * 100));
  };
  const onEditorPaneInput = (value: number) => {
    editorPaneValue.value = value;
    const height = workbenchSplitRef.value?.clientHeight || 0;
    if (height > 0) {
      terminalHeightPx = Math.max(0, ((100 - value) / 100) * Math.max(0, height - 8));
    }
  };

  /* ---------- 教程分栏 ---------- */
  const TUTORIAL_PANE_FIXED_PX: Record<string, number> = {
    compact: 360,
    medium: 360,
    expanded: 360,
    large: 412,
    xlarge: 412,
  };
  const tutorialPaneFixedWidth = computed(() => TUTORIAL_PANE_FIXED_PX[sizeClass.value] ?? 400);
  const tutorialPaneUserRatio = ref<number | null>(readTutorialPaneLayout().ratio ?? null);
  const tutorialPaneCollapsed = ref(readTutorialPaneLayout().collapsed === true);
  const workbenchSplitWidth = ref(0);
  const measureWorkbenchSplitWidth = () => {
    const split = workbenchSplitRef.value?.closest('.workbench-tutorial-split') as HTMLElement | null;
    workbenchSplitWidth.value = split?.clientWidth ?? 0;
  };
  const tutorialPaneFixedValue = computed(() => {
    const width = workbenchSplitWidth.value;
    if (width <= 0) return 68;
    return Math.min(99, Math.max(45, ((width - tutorialPaneFixedWidth.value - 8 + 4.5) / width) * 100));
  });
  const TUTORIAL_PANE_MIN_EDITOR_PX = 420;
  const isTutorialPaneDefaultCollapsed = computed(() => isWebNarrowWorkbench.value
    && (sizeClass.value === 'medium'
      || workbenchSplitWidth.value - tutorialPaneFixedWidth.value < TUTORIAL_PANE_MIN_EDITOR_PX));
  const isTutorialPaneCollapsed = computed(() => (isTutorialPaneDefaultCollapsed.value && !narrowPaneUserOpened.tutorial
    ? true
    : tutorialPaneCollapsed.value));
  const effectiveWorkbenchValue = computed(() => (isTutorialPaneCollapsed.value
    ? 100
    : tutorialPaneUserRatio.value ?? tutorialPaneFixedValue.value));
  const persistWorkbenchRatio = () => {
    safeStorage.setItem(TUTORIAL_PANE_RATIO_KEY, JSON.stringify({
      ratio: tutorialPaneUserRatio.value ?? undefined,
      collapsed: tutorialPaneCollapsed.value,
    } satisfies TutorialPaneLayout));
  };
  const tutorialPaneWidthForValue = (value: number) => {
    const width = workbenchSplitWidth.value;
    if (width <= 0) return Number.POSITIVE_INFINITY;
    return width - Math.max(0, (value / 100) * width - 4) - 8;
  };
  const onWorkbenchPaneInput = (value: number) => {
    if (value >= 100) {
      tutorialPaneCollapsed.value = true;
    } else {
      tutorialPaneCollapsed.value = false;
      const isFixedWidth = Math.abs(tutorialPaneWidthForValue(value) - tutorialPaneFixedWidth.value) <= 12;
      tutorialPaneUserRatio.value = isFixedWidth ? null : value;
    }
    persistWorkbenchRatio();
  };
  const attachWorkbenchObserver = () => {
    const host = workbenchSplitRef.value;
    if (!host) return;
    if (!workbenchObserver) workbenchObserver = new ResizeObserver(updateEditorPane);
    workbenchObserver.disconnect();
    workbenchObserver.observe(host);
    const split = host.closest('.workbench-tutorial-split');
    if (split) {
      if (!workbenchSplitObserver) workbenchSplitObserver = new ResizeObserver(measureWorkbenchSplitWidth);
      workbenchSplitObserver.disconnect();
      workbenchSplitObserver.observe(split);
    }
    measureWorkbenchSplitWidth();
    updateEditorPane();
  };
  const collapseEditorTutorialPane = () => {
    tutorialPaneCollapsed.value = true;
    persistWorkbenchRatio();
    nextTick(() => {
      attachWorkbenchObserver();
      updateEditorPane();
    });
  };

  /* ---------- 重置布局 ---------- */
  const resetPaneSizes = () => {
    treePaneValue.value = TREE_PANE_DEFAULT_VALUE;
    lastTreePaneValue.value = TREE_PANE_DEFAULT_VALUE;
    treePaneUserCollapsed.value = false;
    narrowPaneUserOpened.tree = false;
    narrowPaneUserOpened.tutorial = false;
    persistTreePaneLayout();
    editorPaneValue.value = 75;
    terminalHeightPx = null;
    tutorialPaneUserRatio.value = null;
    tutorialPaneCollapsed.value = false;
    persistWorkbenchRatio();
    nextTick(updateEditorPane);
  };

  /** 停用分栏 observer（App onBeforeUnmount 调用） */
  const disconnectObservers = () => {
    workbenchObserver?.disconnect();
    workbenchSplitObserver?.disconnect();
    workbenchObserver = null;
    workbenchSplitObserver = null;
  };

  return {
    treePaneRef, treePaneValue, lastTreePaneValue, treePaneUserCollapsed,
    isTreePaneCollapsed, effectiveTreePaneValue, persistTreePaneLayout,
    treePaneWidthForValue, onTreePaneInput, onTreePaneCollapse, collapseTreePane,
    treePaneMinValue, openTreePane, toggleTreePane, onTreePaneExpand,
    editorPaneValue, workbenchSplitRef, updateEditorPane, onEditorPaneInput, attachWorkbenchObserver,
    tutorialPaneFixedWidth, tutorialPaneUserRatio, tutorialPaneCollapsed,
    measureWorkbenchSplitWidth, tutorialPaneFixedValue, isTutorialPaneCollapsed,
    effectiveWorkbenchValue, persistWorkbenchRatio, tutorialPaneWidthForValue,
    onWorkbenchPaneInput, collapseEditorTutorialPane,
    resetPaneSizes, disconnectObservers,
  };
}
