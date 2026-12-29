<script setup lang="ts">
import { ref, watch, computed, onMounted, onBeforeUnmount, nextTick } from 'vue';
import { EditorTab, ConsoleOutput, AppConfig, FSItem } from '../types';
import { pythonRunner } from '../utils/pythonRunner';
import { useI18n } from '../utils/i18n';
import { copyToClipboard, readClipboard } from '../utils/clipboard';
import { uid } from '../utils/id';
import { getCompletions, getWordAt, getUsage, collectWorkspaceIdentifiers, type CompletionItem } from '../utils/pythonCompletions';
import { focusInlineInput, isOverlayCloseBlur } from '../utils/inlineEdit';
import { formatCodeText } from '../utils/codeFormat';
import { backspaceIndent, indentForNewLine, indentLines, isInsideStringAt, outdentLines, reindentText } from '../utils/pythonIndent';
import CodeUsageTooltip from './CodeUsageTooltip.vue';
import {
  buildHighlightedBlocks,
  buildPlainBlocks,
  escapeHtml,
  highlightBlockCache,
  joinBlockHtml,
  lineWindow,
  visualWidth,
  VIEWPORT_THRESHOLD_LINES,
  type LineBlocks,
} from '../utils/lineHighlight';
import { perfHighlightDone } from '../utils/perf';
import { formatBytes, readRemainingFile } from '../utils/largeFile';
import { clearDiagnostics, diagnosticsState, publishDiagnostics, type CodeDiagnostic, type LintLevel } from '../utils/diagnostics';
import { resetTabDrag, tabDrag, type TabDropTarget } from '../utils/tabDrag';
import 'highlight.js/styles/github-dark.css';

const { t, tf } = useI18n();


const props = withDefaults(defineProps<{
  tabs: EditorTab[];
  activeTabId: string | null;
  groupId: string;
  /** 当前编辑器组是否是最后获得焦点/交互的组（用于持久焦点边界） */
  focused?: boolean;
  /** 只有最近拆分出的编辑器组显示拆分按钮，避免多组时每栏都出现入口 */
  showSplit?: boolean;
  /** 是否允许把标签拖到组边缘拆分；独立窗口只有单组，关闭后只保留标签条上的排序落点 */
  tabDropSplit?: boolean;
  tabDragEnabled?: boolean;
  splitHorizontal?: 'before' | 'after';
  splitVertical?: 'before' | 'after';
  config: AppConfig;
  workspaceFiles: FSItem[];
  /** 原生工作区根：超大文件续读要用绝对路径读盘 */
  workspaceRoot?: string | null;
  codeTheme?: string; // 已解析的代码主题（'system' 由 App.vue 映射为具体主题）
  initialCursors?: Record<string, { line: number; col: number }>;
  // App 侧命令通道（批次 4）：标题栏/工具栏/右键菜单经 command prop 触发编辑器内部动作
  command?: { cmd: string; arg?: unknown; seq: number } | null;
  commandActive?: boolean;
}>(), {
  showSplit: true,
  tabDropSplit: true,
  tabDragEnabled: true,
});

const emit = defineEmits<{
  (e: 'select-tab', tabId: string): void;
  (e: 'close-tab', tabId: string): void;
  (e: 'split-group', orientation: 'horizontal' | 'vertical', position: 'before' | 'after'): void;
  (e: 'contextmenu-tab', payload: { event: MouseEvent; tabId: string; groupId: string }): void;
  (e: 'contextmenu-tabbar', payload: { event: MouseEvent; groupId: string }): void;
  (e: 'tab-drop', payload: { tabId: string; fromGroupId: string; target: TabDropTarget }): void;
  (e: 'content-change', tabId: string, newContent: string): void;
  (e: 'save-tab', tabId: string): void;
  (e: 'add-console-output', output: ConsoleOutput): void;
  (e: 'contextmenu-editor', event: MouseEvent): void;
  (e: 'cursor-change', payload: { path: string; line: number; col: number }): void;
  (e: 'show-toast', msg: string): void;
  (e: 'jump-to-file', payload: { file: FSItem; line: number }): void;
  (e: 'undo-state', state: { canUndo: boolean; canRedo: boolean }): void;
  (e: 'copy-result', ok: boolean): void;
}>();

const textareaRef = ref<HTMLTextAreaElement | null>(null);
const lineNumbersRef = ref<HTMLDivElement | null>(null);
const codeHighlightRef = ref<HTMLPreElement | null>(null);
// 代码区横向滚动：外层 wrapper 承载弹层/滚动条，scrollView 负责横向滚动，
// scrollContent 按最长行撑宽（正文与高亮层同在内容层里一起横向移动）
const codeAreaRef = ref<HTMLDivElement | null>(null);
const codeScrollRef = ref<HTMLDivElement | null>(null);
const codeContentWidth = ref(0);
const scrollContentStyle = computed(() => (codeContentWidth.value > 0 ? { width: `${codeContentWidth.value}px` } : {}));

// 运行会话状态由门面统一维护（阶段 3）：三个运行入口共用 pythonRunner.isRunning
const isExecuting = computed(() => pythonRunner.isRunning.value);
const cursorLine = ref(1);
const cursorCol = ref(1);

const activeTab = computed(() => {
  return props.tabs.find((t) => t.id === props.activeTabId) || null;
});

const altPressed = ref(false);
const canSplitWorkspace = computed(() => props.showSplit && props.workspaceFiles.length > 0);

const activeSplit = computed(() =>
  altPressed.value
    ? {
        orientation: 'vertical' as const,
        position: props.splitVertical || 'after',
        title: t('splitEditorDown'),
        icon: props.splitVertical === 'before' ? 'splitscreen_top' : 'splitscreen_bottom',
      }
    : {
        orientation: 'horizontal' as const,
        position: props.splitHorizontal || 'after',
        title: t('splitEditorRight'),
        icon: props.splitHorizontal === 'before' ? 'splitscreen_left' : 'splitscreen_right',
      },
);

// Detect language from file extension
const getLanguage = (fileName: string) => {
  if (!fileName) return 'python';
  if (fileName.endsWith('.py')) return 'python';
  if (fileName.endsWith('.js')) return 'javascript';
  if (fileName.endsWith('.ts')) return 'typescript';
  if (fileName.endsWith('.json')) return 'json';
  if (fileName.endsWith('.html') || fileName.endsWith('.htm')) return 'xml';
  if (fileName.endsWith('.css')) return 'css';
  if (fileName.endsWith('.md')) return 'markdown';
  return 'python';
};

const getTabIcon = (fileName: string) => {
  if (!fileName) return 'code_blocks';
  const lower = fileName.toLowerCase();
  if (
    lower.endsWith('.py') ||
    lower.endsWith('.js') ||
    lower.endsWith('.ts') ||
    lower.endsWith('.json') ||
    lower.endsWith('.html') ||
    lower.endsWith('.css')
  ) {
    return 'code_blocks';
  }
  return 'text_snippet';
};

/* ==================== 高亮：两阶段 + 视口分块 ====================
   第一相：纯文本（只做转义），打开文件后立刻可读；
   第二相：整篇高亮一次并切成行块，DOM 只放视口 ±200 行。
   行块高度按行数固定，滚动条比例与 textarea 完全一致，不会出现错位。 */
const contentRev = ref(0);
watch(() => activeTab.value?.content, () => { contentRev.value += 1; });

const plainBlocks = computed<LineBlocks>(() => buildPlainBlocks(activeTab.value?.content || ''));

const highlightKey = computed(() => {
  const tab = activeTab.value;
  if (!tab) return '';
  return `${tab.id}|${tab.size ?? 0}|${contentRev.value}`;
});

const highlighted = ref<{ key: string; blocks: LineBlocks } | null>(null);
const activeBlocks = computed<LineBlocks | null>(() => {
  const hit = highlighted.value;
  return hit && hit.key === highlightKey.value ? hit.blocks : null;
});
// 等待整篇重算期间的过渡块：内容没变的行沿用上一次高亮结果，只把改动的行换成纯文本。
// 目的是避免输入时整屏退回无色文本再恢复（用户看到的高亮闪烁）。
const lastGoodHighlight = ref<{ tabId: string; escaped: string[]; blocks: LineBlocks } | null>(null);
const provisionalBlocks = computed<LineBlocks | null>(() => {
  const tab = activeTab.value;
  const last = lastGoodHighlight.value;
  if (!tab || !last || last.tabId !== tab.id) return null;
  const plain = plainBlocks.value.lines;
  const lines = new Array<string>(plain.length);
  let reused = 0;
  for (let i = 0; i < plain.length; i += 1) {
    const prevHtml = last.blocks.lines[i];
    if (prevHtml !== undefined && last.escaped[i] === plain[i]) {
      lines[i] = prevHtml;
      reused += 1;
    } else {
      lines[i] = plain[i];
    }
  }
  return reused > 0 ? { lines, maxWidth: last.blocks.maxWidth } : null;
});
const renderedBlocks = computed<LineBlocks>(() => activeBlocks.value || provisionalBlocks.value || plainBlocks.value);

// Line numbers generation（按当前内容直接数行，避免再 split 一遍）
const linesCount = computed(() => {
  if (!activeTab.value) return 1;
  return plainBlocks.value.lines.length || 1;
});

const lineHeightPx = computed(() => Math.max(1, (props.config?.fontSize || 15) * 1.5));
const useViewportRender = computed(() => linesCount.value > VIEWPORT_THRESHOLD_LINES);
const scrollTopPx = ref(0);
const viewportHeightPx = ref(0);

const overlayWindow = computed(() => {
  const total = linesCount.value;
  if (!useViewportRender.value) return { start: 0, end: total, topPad: 0, bottomPad: 0 };
  return lineWindow(scrollTopPx.value, viewportHeightPx.value, lineHeightPx.value, total);
});

const overlayHtml = computed(() =>
  joinBlockHtml(renderedBlocks.value.lines, overlayWindow.value.start, overlayWindow.value.end)
);

// 覆盖层整体拼成一段 HTML 再用 v-html 输出：<pre> 里 Vue 会保留空白节点，
// 模板中 <code> 内外的换行会被当成真实文本行渲染，高亮层会整体下移（实测差 3 行，≈68px）。
// 所以 spacer + 块 + spacer 全部在这里拼，模板里不留任何空白。
const overlayMarkup = computed(() => {
  const win = overlayWindow.value;
  // 行块高度始终按行数写死：末尾空行在 <pre> 里不产生行盒，不给高度会让图层矮一行，
  // 滚动到底部时光标高亮层滚不到位、文字比光标低一行
  const height = ` style="height:${Math.max(1, win.end - win.start) * lineHeightPx.value}px"`;
  const top = win.topPad > 0 ? `<div class="hl-spacer" style="height:${win.topPad}px"></div>` : '';
  const bottom = win.bottomPad > 0 ? `<div class="hl-spacer" style="height:${win.bottomPad}px"></div>` : '';
  return `${top}<div class="hl-block"${height}>${overlayHtml.value}</div>${bottom}`;
});

// 横向滚动宽度：视口渲染时屏幕外的长行不在 DOM 里，按最长行的字符宽补足
const overlayCodeStyle = computed(() => {
  if (!useViewportRender.value) return {};
  const charWidth = (props.config?.fontSize || 15) * 0.66;
  return { minWidth: `${Math.ceil(renderedBlocks.value.maxWidth * charWidth) + 240}px` };
});

const visibleLineNumbers = computed(() => {
  const { start, end } = overlayWindow.value;
  const out: number[] = [];
  for (let n = start + 1; n <= end; n += 1) out.push(n);
  return out;
});

let highlightTimer: ReturnType<typeof setTimeout> | null = null;
let highlightGeneration = 0;
// 同步高亮的实测耗时：超过预算说明这台机器上逐键同步会拖慢输入回显，退回异步
let syncHighlightCost = 0;
const SYNC_HIGHLIGHT_BUDGET_MS = 12;

const commitHighlight = (key: string, content: string) => {
  const tab = activeTab.value;
  const blocks = buildHighlightedBlocks(content, getLanguage(tab?.name || ''));
  highlightBlockCache.set(key, blocks);
  highlighted.value = { key, blocks };
  // 记住这一版的行文本，供下一次输入的过渡块逐行复用
  lastGoodHighlight.value = tab
    ? { tabId: tab.id, escaped: content.split('\n').map(escapeHtml), blocks }
    : null;
  nextTick(() => perfHighlightDone());
};

const runHighlight = (immediate: boolean) => {
  const tab = activeTab.value;
  if (!tab) return;
  const key = highlightKey.value;
  const cached = highlightBlockCache.get(key);
  if (cached) {
    highlighted.value = { key, blocks: cached };
    lastGoodHighlight.value = { tabId: tab.id, escaped: tab.content.split('\n').map(escapeHtml), blocks: cached };
    nextTick(() => perfHighlightDone());
    return;
  }
  const generation = ++highlightGeneration;
  if (highlightTimer !== null) clearTimeout(highlightTimer);

  // 小文件逐键同步重算，避免输入时退回纯文本造成闪色；内容超阈值或同步超预算时走异步，
  // 期间由 provisionalBlocks 保住未改动行的配色，视觉上不会整屏掉色
  if (linesCount.value <= VIEWPORT_THRESHOLD_LINES && syncHighlightCost <= SYNC_HIGHLIGHT_BUDGET_MS) {
    const started = performance.now();
    commitHighlight(key, tab.content);
    syncHighlightCost = performance.now() - started;
    return;
  }
  syncHighlightCost *= 0.5;
  highlightTimer = setTimeout(() => {
    highlightTimer = null;
    const nextTickFrame = typeof requestAnimationFrame === 'function'
      ? requestAnimationFrame
      : (cb: () => void) => setTimeout(cb, 0);
    nextTickFrame(() => {
      if (generation !== highlightGeneration) return;
      const current = activeTab.value;
      if (!current || highlightKey.value !== key) return;
      commitHighlight(key, current.content);
    });
    // 大文件改内容时哪怕只改一个字符也要重算整篇：这 40ms 防抖让连续输入只算一次
  }, immediate ? 0 : 40);
};

// 切标签/换文件立刻高亮；同一篇内容连续输入时走 runHighlight 内的同步/防抖分支
watch(
  () => highlightKey.value,
  (key, prev) => {
    if (!key) return;
    const prevTab = prev ? prev.split('|')[0] : '';
    runHighlight(!prev || prevTab !== key.split('|')[0]);
  },
  { immediate: true }
);

// 行号列宽度随字号与最大行号位数自适应：
// 等宽字体约 0.6em/字符，宽度向右扩张（行号文字保持右对齐贴列右缘），
// 避免字体过大时行号被裁剪遮挡；最小保持 48px 与原有默认一致
const lineNumberColumnWidth = computed(() => {
  const digits = Math.max(2, String(linesCount.value).length);
  const perDigit = (props.config.fontSize || 15) * 0.6;
  return `${Math.max(48, Math.ceil(digits * perDigit) + 14)}px`;
});

// Line numbers that match find text
const matchedLineNumbers = computed(() => {
  const set = new Set<number>();
  if (!showFindBar.value || !findText.value || !activeTab.value) return set;
  const lines = activeTab.value.content.split('\n');
  const query = findText.value.toLowerCase();
  lines.forEach((lineText, idx) => {
    if (lineText.toLowerCase().includes(query)) {
      set.add(idx + 1);
    }
  });
  return set;
});

/* ---- VS Code 风格自定义滚动条 ----
   原生滚动条在 WebView2 中不可靠（::-webkit-scrollbar 伪元素路径失效、标准通道
   无法控制透明度/自动隐藏），隐藏原生条后用 JS 驱动自绘条：thumb 位置/尺寸跟随
   滚动；滚动中（is-visible，防抖 800ms）或悬停时显示，透明度 0.3，停止后淡出 */
const vScrollbarRef = ref<HTMLElement | null>(null);
const vScrollThumbRef = ref<HTMLElement | null>(null);
const hScrollbarRef = ref<HTMLElement | null>(null);
const hScrollThumbRef = ref<HTMLElement | null>(null);
let scrollbarHideTimer: any = null;

const updateScrollbarGeometry = () => {
  const el = textareaRef.value;
  if (!el) return;

  // 垂直条：thumb 高度 = 视口比例，位置 = 滚动比例
  const vTrack = vScrollbarRef.value;
  const vThumb = vScrollThumbRef.value;
  if (vTrack && vThumb) {
    const canV = el.scrollHeight > el.clientHeight;
    vTrack.style.visibility = canV ? 'visible' : 'hidden';
    if (canV) {
      const trackH = vTrack.clientHeight;
      const thumbH = Math.max(32, (el.clientHeight / el.scrollHeight) * trackH);
      const maxScroll = el.scrollHeight - el.clientHeight;
      vThumb.style.height = `${thumbH}px`;
      vThumb.style.top = `${(el.scrollTop / maxScroll) * (trackH - thumbH)}px`;
    }
  }

  // 水平条：横向滚动由 codeScrollRef 承载（textarea 横向不再滚动）
  const hTrack = hScrollbarRef.value;
  const hThumb = hScrollThumbRef.value;
  const view = codeScrollRef.value;
  if (hTrack && hThumb && view) {
    const canH = view.scrollWidth > view.clientWidth + 0.5;
    hTrack.style.visibility = canH ? 'visible' : 'hidden';
    if (canH) {
      const trackW = hTrack.clientWidth;
      const thumbW = Math.max(32, (view.clientWidth / view.scrollWidth) * trackW);
      const maxScroll = view.scrollWidth - view.clientWidth;
      hThumb.style.width = `${thumbW}px`;
      hThumb.style.left = `${(view.scrollLeft / maxScroll) * (trackW - thumbW)}px`;
    }
  }
};

// 滚动期间显示滚动条（键盘方向键滚动同样触发 scroll 事件），停止后淡出
const showScrollbars = () => {
  vScrollbarRef.value?.classList.add('is-visible');
  hScrollbarRef.value?.classList.add('is-visible');
  clearTimeout(scrollbarHideTimer);
  scrollbarHideTimer = setTimeout(() => {
    vScrollbarRef.value?.classList.remove('is-visible');
    hScrollbarRef.value?.classList.remove('is-visible');
  }, 800);
};

// 点击轨道跳转 / 按住 thumb 拖动：指针位置映射为 scrollTop/scrollLeft
const startScrollDrag = (e: PointerEvent, axis: 'vertical' | 'horizontal') => {
  const el = textareaRef.value;
  const view = codeScrollRef.value;
  const track = axis === 'vertical' ? vScrollbarRef.value : hScrollbarRef.value;
  const thumb = axis === 'vertical' ? vScrollThumbRef.value : hScrollThumbRef.value;
  if (!track || !thumb || (axis === 'vertical' ? !el : !view)) return;
  e.preventDefault();

  const scrollToPointer = (ev: PointerEvent) => {
    const rect = track!.getBoundingClientRect();
    if (axis === 'vertical') {
      const thumbH = thumb!.offsetHeight;
      const maxScroll = el!.scrollHeight - el!.clientHeight;
      const ratio = maxScroll > 0 ? (ev.clientY - rect.top - thumbH / 2) / (rect.height - thumbH) : 0;
      el!.scrollTop = Math.max(0, Math.min(1, ratio)) * maxScroll;
    } else {
      const thumbW = thumb!.offsetWidth;
      const maxScroll = view!.scrollWidth - view!.clientWidth;
      const ratio = maxScroll > 0 ? (ev.clientX - rect.left - thumbW / 2) / (rect.width - thumbW) : 0;
      view!.scrollLeft = Math.max(0, Math.min(1, ratio)) * maxScroll;
    }
  };

  scrollToPointer(e); // 点击即跳转
  const move = (ev: PointerEvent) => scrollToPointer(ev);
  const up = () => {
    track!.classList.remove('is-dragging');
    window.removeEventListener('pointermove', move);
    window.removeEventListener('pointerup', up);
    window.removeEventListener('pointercancel', up);
  };
  track.classList.add('is-dragging');
  window.addEventListener('pointermove', move);
  window.addEventListener('pointerup', up);
  // 触摸被系统手势打断时 pointerup 不会到达，不同一份监听会留下卡住的拖拽态
  window.addEventListener('pointercancel', up);
};

// 视口高度：虚拟渲染按它算能显示几行；split 拖拽/字号变化都要重算
const measureCodeViewport = () => {
  const el = textareaRef.value;
  if (!el) return;
  viewportHeightPx.value = el.clientHeight;
  scrollTopPx.value = el.scrollTop;
};

// 切标签 / 换内容后，浏览器可能把 textarea 滚到光标处（设 value 会把光标放到末尾），
// 这类滚动不一定触发 scroll 事件；这里补一次测量，保证首帧渲染的窗口就是真实位置
watch(
  () => [highlightKey.value, linesCount.value],
  () => nextTick(() => measureCodeViewport())
);

// 纵向滚动同步：行号列、高亮层、诊断层都是独立滚动容器，必须与 textarea 的 scrollTop 严格一致
const syncLayerScroll = () => {
  const el = textareaRef.value;
  if (!el) return;
  const top = el.scrollTop;
  if (lineNumbersRef.value) lineNumbersRef.value.scrollTop = top;
  if (codeHighlightRef.value) codeHighlightRef.value.scrollTop = top;
  if (warningRef.value) warningRef.value.scrollTop = top;
};

// Sync scrolling between textarea, line numbers, and highlight layer
const handleScroll = () => {
  hideHoverTooltip(); // 滚动时悬停提示位置失效，直接隐藏
  // 补全弹层锚定在光标处：跟随滚动重算坐标（不重算会浮在错误位置，direction 键仍被吞）
  if (completionVisible.value && textareaRef.value) {
    completionPos.value = computePopupPosition(textareaRef.value.selectionStart);
  }
  if (textareaRef.value) {
    // 视口窗口必须跟着真实滚动位置走：这里不能加 useViewportRender 条件——
    // 文件从「小」变成「大」的那一次滚动事件往往发生在切换之前，漏掉就会一直渲染旧窗口（错位）
    scrollTopPx.value = textareaRef.value.scrollTop;
    if (viewportHeightPx.value !== textareaRef.value.clientHeight) {
      viewportHeightPx.value = textareaRef.value.clientHeight;
    }
    // 高亮层/诊断层与正文同在横向内容层里，横向由 codeScrollRef 统一滚动，这里同步纵向
    syncLayerScroll();
    updateScrollbarGeometry();
    showScrollbars();
  }
};

// 图层 DOM 更新会改变自身 scrollHeight：更新前写入的 scrollTop 可能被旧高度截断，
// 更新后必须按 textarea 当前位置再同步一次，否则文字与光标相差数 px（Enter 后尤其明显）
watch(
  () => [
    overlayWindow.value,
    linesCount.value,
    renderedBlocks.value,
    activeTab.value?.id,
    scrollTopPx.value,
    viewportHeightPx.value,
    lineHeightPx.value,
  ],
  () => syncLayerScroll(),
  { flush: 'post' }
);

// 内容 / 字号 / 主题变化后重算内容宽度与滚动条几何
watch(
  () => [props.config?.fontSize, props.config?.tabSize, props.codeTheme || props.config?.codeTheme, activeTab.value?.id, activeTab.value?.content],
  () => nextTick(() => {
    measureContentWidth();
    updateScrollbarGeometry();
  })
);

// Track cursor position
const updateCursorPosition = () => {
  if (!textareaRef.value) return;
  const text = textareaRef.value.value;
  const selStart = textareaRef.value.selectionStart;

  const lines = text.substring(0, selStart).split('\n');
  cursorLine.value = lines.length;
  cursorCol.value = lines[lines.length - 1].length + 1;

  // 记录到内存并（防抖）上报，用于会话恢复
  const tab = activeTab.value;
  if (tab) {
    cursorMemory.value[tab.path] = { line: cursorLine.value, col: cursorCol.value };
    scheduleCursorSave(tab.path, cursorLine.value, cursorCol.value);
  }

  // 光标已离开补全词尾：关闭弹层（点击别处、Home/End、左右键都会走到这里）
  if (completionVisible.value && !isCompletionRangeCurrent()) closeCompletions();

  // 光标靠近左右边界时同步横向滚动，保证定位字符与左右边界都留出空间
  revealCaretHorizontally();
  revealCaretVertically();
};

/* ==================== 内容变更的唯一通道 ==================== */
// 编辑器自己发起的内容变更一律从这里走：先把新内容与光标写进 textarea，再通知上游。
// textarea 是 :value 单向绑定，若等上游把新值补丁回来，浏览器会把光标重置到文末
// （补丁只在 DOM 值不同时赋值，先写 DOM 则补丁发现值已相等而跳过，光标不受影响）。
const applyContentEdit = (tabId: string, newContent: string, selStart: number, selEnd = selStart) => {
  const el = textareaRef.value;
  if (el) {
    const scrollTop = el.scrollTop;
    el.value = newContent;
    el.setSelectionRange(selStart, selEnd);
    el.scrollTop = scrollTop;
    updateCursorPosition();
  }
  emit('content-change', tabId, newContent);
};

// 整篇换快照（撤销 / 重做）后的落点：用共同前后缀划出本次变化的区间，
// 光标放在区间末尾（新内容坐标）——「撤销把光标带回这次改动处」；
// 沿用替换前的旧偏移会落在与本次改动无关的位置（文段长度已经变了）。
const changeEndCaret = (oldText: string, newText: string): number => {
  const maxPrefix = Math.min(oldText.length, newText.length);
  let prefix = 0;
  while (prefix < maxPrefix && oldText[prefix] === newText[prefix]) prefix++;
  let suffix = 0;
  while (
    suffix < maxPrefix - prefix &&
    oldText[oldText.length - 1 - suffix] === newText[newText.length - 1 - suffix]
  ) suffix++;
  return newText.length - suffix;
};

// 等行数的整篇替换（格式化、全部替换）后的落点：光标保持原来的行与列，
// 行内容变短时夹到行尾
const caretSameLineCol = (oldText: string, newText: string, oldCaret: number): number => {
  const before = oldText.substring(0, oldCaret);
  const line = before.split('\n').length - 1;
  const col = oldCaret - (before.lastIndexOf('\n') + 1);
  const offsets = lineStartOffsets(newText);
  const lineStart = offsets[Math.min(line, offsets.length - 1)];
  const lineEnd = line + 1 < offsets.length ? offsets[line + 1] - 1 : newText.length;
  return Math.min(lineStart + col, lineEnd);
};

/* ==================== 行号点选整行 ==================== */
// 与常见 IDE 一致：点行号选中整行，按住拖动按行扩展（Shift + 点从当前行扩选）
let lineDragAnchor = 0;        // 拖动起点行（1 基）
let lineDragging = false;

const editorLineHeight = () => (props.config.fontSize || 15) * 1.5;

// 每行起始处的字符偏移（用于把行号换算成 textarea 的选区）
const lineStartOffsets = (text: string): number[] => {
  const offsets = [0];
  for (let i = 0; i < text.length; i++) {
    if (text[i] === '\n') offsets.push(i + 1);
  }
  return offsets;
};

// 选中 [from, to] 覆盖的整行：含行尾换行（末行无换行时到文本末尾），
// 这样复制多行得到的是完整行，粘贴进新文件不会粘连
const selectLineRange = (from: number, to: number) => {
  const el = textareaRef.value;
  if (!el) return;
  const text = el.value;
  const offsets = lineStartOffsets(text);
  const last = offsets.length;
  const startLine = Math.min(Math.max(1, Math.min(from, to)), last);
  const endLine = Math.min(Math.max(1, Math.max(from, to)), last);
  const selStart = offsets[startLine - 1];
  const selEnd = endLine < last ? offsets[endLine] : text.length;

  el.focus();
  el.setSelectionRange(selStart, selEnd);
  updateCursorPosition();
};

// 指针落在第几行：行号列与正文行高一致（1.5 倍字号），每行一个显示行（正文不折行）
const lineAtPointerY = (clientY: number): number => {
  const col = lineNumbersRef.value;
  if (!col) return 1;
  const rect = col.getBoundingClientRect();
  const padTop = parseFloat(getComputedStyle(col).paddingTop) || 0;
  const offsetY = clientY - rect.top - padTop + col.scrollTop;
  const line = Math.floor(offsetY / editorLineHeight()) + 1;
  return Math.min(Math.max(1, line), linesCount.value);
};

const handleLineSelectMove = (e: MouseEvent) => {
  if (!lineDragging) return;
  e.preventDefault();
  selectLineRange(lineDragAnchor, lineAtPointerY(e.clientY));
};

const stopLineSelect = () => {
  lineDragging = false;
  document.removeEventListener('mousemove', handleLineSelectMove);
  document.removeEventListener('mouseup', stopLineSelect);
};

const startLineSelect = (e: MouseEvent, line: number) => {
  if (e.button !== 0) return;
  e.preventDefault(); // 别让行号列开始原生文本选择
  if (e.shiftKey) {
    // Shift + 点：从当前所在行扩选到点的这一行
    lineDragAnchor = cursorLine.value;
    selectLineRange(lineDragAnchor, line);
    return;
  }
  lineDragAnchor = line;
  lineDragging = true;
  selectLineRange(line, line);
  document.addEventListener('mousemove', handleLineSelectMove);
  document.addEventListener('mouseup', stopLineSelect);
};

/* ==================== 光标位置记忆 / 会话恢复 ==================== */
const cursorMemory = ref<Record<string, { line: number; col: number }>>({});
let cursorSaveTimer: any = null;

// 启动时用上次会话的光标位置填充记忆
watch(
  () => props.initialCursors,
  (val) => {
    if (val) Object.assign(cursorMemory.value, val);
  },
  { deep: true, immediate: true }
);

const scheduleCursorSave = (path: string, line: number, col: number) => {
  clearTimeout(cursorSaveTimer);
  cursorSaveTimer = setTimeout(() => {
    emit('cursor-change', { path, line, col });
  }, 400);
};

// 把 line/col 换算成选区偏移并滚动到可视区
const applyCursor = (line: number, col: number) => {
  const el = textareaRef.value;
  if (!el) return;
  const lines = el.value.split('\n');
  const targetLine = Math.max(1, Math.min(line, lines.length));
  let offset = 0;
  for (let i = 0; i < targetLine - 1; i++) offset += (lines[i]?.length ?? 0) + 1;
  const targetCol = Math.max(1, col);
  const targetColInLine = Math.min(targetCol - 1, lines[targetLine - 1]?.length ?? 0);
  offset += targetColInLine;
  el.setSelectionRange(offset, offset);
  const style = getComputedStyle(el);
  const fontSize = parseFloat(style.fontSize) || 15;
  el.scrollTop = Math.max(0, (targetLine - 3) * fontSize * 1.5);
  updateCursorPosition();
};

// ---- 超大文件只读提示与续读 ----
const formatSize = (bytes?: number) => formatBytes(bytes || 0);
const largeFileNotice = computed(() => {
  const tab = activeTab.value;
  if (!tab || !tab.readOnly) return '';
  return tf('largeFileReadOnly', {
    size: formatSize(tab.truncatedBytes),
    loaded: formatSize(new TextEncoder().encode(tab.content).length),
  });
});

// 已加载的字节数追上真实大小时说明全文都在了，继续加载的按钮就该消失
const canLoadRemaining = computed(() => {
  const tab = activeTab.value;
  if (!tab || !tab.readOnly || !tab.truncatedBytes) return false;
  const loaded = new TextEncoder().encode(tab.content).length;
  return loaded < tab.truncatedBytes;
});

const loadRemainingContent = async () => {
  const tab = activeTab.value;
  const root = props.workspaceRoot;
  if (!tab || !root) return;
  try {
    const abs = `${root.replace(/[\\/]+$/, '')}${tab.path}`;
    const result = await readRemainingFile(abs, tab.content, tab.truncatedBytes);
    if (result.content.length !== tab.content.length) {
      applyContentEdit(tab.id, result.content, 0, 0);
      emit('show-toast', t('largeFileLoaded'));
    }
  } catch (e) {
    emit('show-toast', t('largeFileLoadFailed'));
  }
};

const restoreCursorForTab = (path: string) => {
  const mem = cursorMemory.value[path];
  // 没有记忆时也落回开头：新建的 textarea 默认把光标放在文末，窗口重挂载后
  // 聚焦会把视图横向滚到最长行末尾，看起来像代码被裁掉了
  // 先让内容完成一帧绘制，再落光标：打开链路里不再有「等光标定位」这一步
  nextTick(() => {
    const place = () => applyCursor(mem?.line ?? 1, mem?.col ?? 1);
    if (typeof requestAnimationFrame === 'function') requestAnimationFrame(place);
    else setTimeout(place, 0);
  });
};

// 切换标签页时恢复该文件的记忆光标位置
watch(
  () => props.activeTabId,
  () => {
    const tab = activeTab.value;
    if (tab) restoreCursorForTab(tab.path);
  },
  { immediate: true }
);

// Handle Tab key, Enter key auto-indentation, and shortcuts
const handleKeyDown = (e: KeyboardEvent) => {
  if (!activeTab.value || !textareaRef.value) return;
  // 输入法组合期间（如中文选词）不接管任何按键，否则回车选词会被当成接受补全
  if (e.isComposing) return;

  // 补全弹层打开时的键位：↑↓ 选择 / Enter、Tab 确认 / Esc 关闭。
  // 只接管无修饰键的按键——Shift+方向键（扩选）、Ctrl+方向键（按词移动）、Shift+Enter 等交回编辑器原生行为。
  // 光标已离开补全词尾（鼠标点击、Home/End、左右键）或列表为空时弹层视为失效：
  // 先关闭再让按键走默认处理，避免「看不见的弹层吞掉方向键」。
  if (completionVisible.value) {
    const plain = !e.shiftKey && !e.ctrlKey && !e.metaKey && !e.altKey;
    const stale = completionItems.value.length === 0 || !isCompletionRangeCurrent();
    if (stale) {
      closeCompletions();
    } else if (plain && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
      e.preventDefault();
      const total = completionItems.value.length;
      const step = e.key === 'ArrowDown' ? 1 : -1;
      completionIndex.value = (completionIndex.value + step + total) % total;
      return;
    } else if (plain && (e.key === 'Enter' || e.key === 'Tab')) {
      e.preventDefault();
      acceptCompletion();
      return;
    } else if (e.key === 'Escape') {
      e.preventDefault();
      closeCompletions();
      return;
    }
  }

  // Ctrl+Z / Cmd+Z => 撤回；Ctrl+Y、Ctrl+Shift+Z => 重做。
  // 必须自己接管：textarea 的值是 Vue 单向绑定（:value），每次程序化赋值都会让浏览器
  // 原生撤回栈失效，不接管的话 Ctrl+Z 完全没反应（工具栏按钮走的是同一套自建快照栈）。
  if ((e.ctrlKey || e.metaKey) && !e.altKey) {
    const shortcut = e.key.toLowerCase();
    if (shortcut === 'z') {
      e.preventDefault();
      if (e.shiftKey) handleRedo();
      else handleUndo();
      return;
    }
    if (shortcut === 'y') {
      e.preventDefault();
      handleRedo();
      return;
    }
  }

  // Ctrl+Space / Cmd+Space => 主动唤起补全
  if ((e.ctrlKey || e.metaKey) && e.code === 'Space') {
    e.preventDefault();
    openCompletions(true);
    return;
  }

  // 自动配对括号/引号（强制开启，不再读设置开关）
  if (PAIR_OPENS.has(e.key) || PAIR_CLOSERS.has(e.key)) {
    e.preventDefault();
    handleAutoPair(e.key);
    return;
  }

  // Ctrl+S / Cmd+S => Save
  if ((e.ctrlKey || e.metaKey) && e.key === 's') {
    e.preventDefault();
    emit('save-tab', activeTab.value.id);
    return;
  }

  // Ctrl+F => Find
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'f') {
    e.preventDefault();
    openFindBar();
    return;
  }

  // Ctrl+H => Replace
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'h') {
    e.preventDefault();
    openReplaceBar();
    return;
  }

  // Ctrl+Enter / Cmd+Enter => Run Code
  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
    e.preventDefault();
    handleRunCode();
    return;
  }

  // Shift+Alt+F => 格式化文档（与 VS Code 一致）
  if (e.shiftKey && e.altKey && !e.ctrlKey && !e.metaKey && e.key.toLowerCase() === 'f') {
    e.preventDefault();
    formatDocument();
    return;
  }

  const el = textareaRef.value;
  const start = el.selectionStart;
  const end = el.selectionEnd;
  const val = el.value;

  // 轻量自动补空格：运算符两侧、逗号/冒号后（字符串内不处理）
  if (!e.shiftKey && AUTO_SPACE_KEYS.has(e.key) && start === end && !isInsideStringAt(val, start, tabSize(), activeTab.value.id)) {
    if (maybeAutoSpace(e, val, start)) return;
  }

  // Backspace => 光标在行首空白里时删掉一整级缩进（而不是一个空格）
  if (e.key === 'Backspace') {
    const result = backspaceIndent(val, start, end, tabSize());
    if (result) {
      e.preventDefault();
      applyContentEdit(activeTab.value.id, result.content, result.start);
      return;
    }
  }

  // Tab / Shift+Tab => 缩进 / 反缩进当前行或选中的若干行
  if (e.key === 'Tab') {
    e.preventDefault();
    const result = e.shiftKey
      ? outdentLines(val, start, end, tabSize())
      : indentLines(val, start, end, tabSize());
    applyContentEdit(activeTab.value.id, result.content, result.start, result.end);
    return;
  }

  // Enter Key => 新行缩进由语法树决定（块体、续行对齐、else/except 回归都对）
  if (e.key === 'Enter') {
    e.preventDefault();
    // 查询用「换行尚未插入」的文档：换行已存在时末尾空行会被语法树判为块外
    const docForIndent = start === end ? val : val.substring(0, start) + val.substring(end);
    const indent = ' '.repeat(indentForNewLine(docForIndent, start, tabSize(), activeTab.value.id));
    const newContent = val.substring(0, start) + '\n' + indent + val.substring(end);
    applyContentEdit(activeTab.value.id, newContent, start + 1 + indent.length);
    return;
  }
};

const handleInput = (e: Event) => {
  if (!activeTab.value) return;
  const target = e.target as HTMLTextAreaElement;
  emit('content-change', activeTab.value.id, target.value);
  updateCursorPosition();
  openCompletions(false);
};

/* ==================== 代码补全（轻量词法级） ==================== */
const completionItems = ref<CompletionItem[]>([]);
const completionIndex = ref(0);
const completionVisible = ref(false);
const completionPos = ref({ left: 0, top: 0 });
const completionRange = ref({ start: 0, end: 0 });
const completionListRef = ref<HTMLElement | null>(null);
const activeCompletionItemRef = ref<HTMLElement | null>(null);

// 弹层生命周期内光标应停在补全词尾：离开该位置（鼠标点击、Home/End、左右键、扩选）即视为失效
const isCompletionRangeCurrent = () => {
  const el = textareaRef.value;
  return !!el && el.selectionStart === completionRange.value.end && el.selectionEnd === completionRange.value.end;
};

const setActiveItemRef = (el: unknown, idx: number) => {
  if (el && idx === completionIndex.value) activeCompletionItemRef.value = el as HTMLElement;
};

// 键盘上下移动时让高亮项保持可见（弹层内部滚动跟随）
const scrollActiveIntoView = () => {
  const list = completionListRef.value;
  const active = activeCompletionItemRef.value;
  if (!list || !active) return;
  const cTop = list.scrollTop;
  const iTop = active.offsetTop;
  const iBottom = iTop + active.offsetHeight;
  if (iTop < cTop) list.scrollTop = iTop;
  else if (iBottom > cTop + list.clientHeight) list.scrollTop = iBottom - list.clientHeight;
};

watch(completionIndex, () => {
  nextTick(scrollActiveIntoView);
});

const closeCompletions = () => {
  completionVisible.value = false;
  completionItems.value = [];
};

// 字号变化会改变光标的像素位置，弹层坐标随之失效（工具栏加减 / Ctrl+滚轮）
watch(
  () => props.config?.fontSize,
  () => {
    if (completionVisible.value) closeCompletions();
  }
);

// 用 canvas 按真实字体测量文本宽度（等宽字体下更精确地定位弹层）
let measureCanvas: HTMLCanvasElement | null = null;
const measureTextWidth = (text: string, font: string): number => {
  if (!text) return 0;
  if (typeof document === 'undefined') return text.length * 9;
  if (!measureCanvas) measureCanvas = document.createElement('canvas');
  const ctx = measureCanvas.getContext('2d');
  if (!ctx) return text.length * 9;
  ctx.font = font;
  return ctx.measureText(text).width;
};

// Tab 按制表位展开后再量宽，否则含 Tab 的行会低估光标横坐标
const expandTabsForMeasure = (text: string, tabSize: number): string => {
  if (!text.includes('\t')) return text;
  let out = '';
  for (const ch of text) {
    if (ch === '\t') out += ' '.repeat(tabSize - (out.length % tabSize));
    else out += ch;
  }
  return out;
};

/* ---- 横向滚动预留与光标留白 ----
   textarea 原生横向滚动不把 padding-right 计入滚动范围，末字符会贴住右边界。
   改为外层 codeScrollRef 负责横向滚动，内容层按「最长行宽 + 左内边距 + 右侧留白」撑开：
   正文依旧铺满整个代码区，滚到最右时行末距右边界仍有 CODE_END_GAP，
   光标移动时由 revealCaretHorizontally 维持 CODE_CARET_MARGIN 的右侧空间 */
const CODE_END_GAP = 120;
const CODE_CARET_MARGIN = 120;
const CODE_CONTENT_SLACK = 24;

const measureContentWidth = () => {
  const el = textareaRef.value;
  const area = codeAreaRef.value;
  if (!el || !area) return;
  const areaW = area.clientWidth;
  const style = getComputedStyle(el);
  const paddingLeft = parseFloat(style.paddingLeft) || 12;
  const paddingRight = parseFloat(style.paddingRight) || CODE_END_GAP;
  const tabSize = props.config?.tabSize || 4;
  const text = el.value;
  // 只对列宽（CJK 记 2 列、Tab 展开）最长的行做一次精确测宽
  let maxCols = 0;
  let widest = '';
  let start = 0;
  while (start <= text.length) {
    const nl = text.indexOf('\n', start);
    const line = text.slice(start, nl === -1 ? text.length : nl);
    const expanded = line.includes('\t') ? expandTabsForMeasure(line, tabSize) : line;
    const cols = visualWidth(expanded);
    if (cols > maxCols) {
      maxCols = cols;
      widest = expanded;
    }
    if (nl === -1) break;
    start = nl + 1;
  }
  const textW = measureTextWidth(widest, style.font);
  const width = Math.max(areaW, Math.ceil(paddingLeft + textW + CODE_CONTENT_SLACK + paddingRight));
  if (width !== codeContentWidth.value) {
    codeContentWidth.value = width;
    nextTick(updateScrollbarGeometry);
  }
};

const revealCaretHorizontally = () => {
  const el = textareaRef.value;
  const view = codeScrollRef.value;
  if (!el || !view) return;
  const style = getComputedStyle(el);
  const paddingLeft = parseFloat(style.paddingLeft) || 12;
  const before = el.value.substring(0, el.selectionStart);
  const lineText = before.slice(before.lastIndexOf('\n') + 1);
  const caretX = paddingLeft + measureTextWidth(expandTabsForMeasure(lineText, props.config?.tabSize || 4), style.font);
  const viewW = view.clientWidth;
  const maxScroll = Math.max(0, view.scrollWidth - viewW);
  let next = view.scrollLeft;
  if (caretX - next > viewW - CODE_CARET_MARGIN) {
    next = caretX - viewW + CODE_CARET_MARGIN;
  }
  if (caretX - next < paddingLeft) {
    next = caretX - paddingLeft;
  }
  next = Math.max(0, Math.min(next, maxScroll));
  if (Math.abs(next - view.scrollLeft) > 0.5) view.scrollLeft = next;
};

// 光标纵向跟随：程序化改值（Enter 自动缩进、Tab、自动配对、撤销等）会先写 value 再恢复旧 scrollTop，
// 浏览器对光标的自动滚动因此被抹掉；光标不降落在当前视口内时补一次最小滚动
const revealCaretVertically = () => {
  const el = textareaRef.value;
  if (!el) return;
  const style = getComputedStyle(el);
  const lineHeight = parseFloat(style.lineHeight) || (props.config?.fontSize || 15) * 1.5;
  const paddingTop = parseFloat(style.paddingTop) || 12;
  const caretOffset = el.selectionDirection === 'backward' ? el.selectionStart : el.selectionEnd;
  const before = el.value.substring(0, caretOffset);
  let caretLine = 1;
  for (let i = 0; i < before.length; i += 1) if (before.charCodeAt(i) === 10) caretLine += 1;
  const caretTop = paddingTop + (caretLine - 1) * lineHeight;
  const caretBottom = caretTop + lineHeight;
  const viewTop = el.scrollTop;
  const viewBottom = viewTop + el.clientHeight;
  let next = viewTop;
  if (caretTop < viewTop) next = caretTop;
  else if (caretBottom > viewBottom) next = caretBottom - el.clientHeight;
  if (Math.abs(next - viewTop) <= 0.5) return;
  const maxScroll = Math.max(0, el.scrollHeight - el.clientHeight);
  el.scrollTop = Math.max(0, Math.min(next, maxScroll));
  handleScroll();
};

// 方向键按住连发、鼠标拖选、输入法等不经过 keyup 的光标变化也要跟住
const onDocumentSelectionChange = () => {
  const el = textareaRef.value;
  if (!el || document.activeElement !== el) return;
  revealCaretHorizontally();
  revealCaretVertically();
};

const handleHorizontalScroll = () => {
  hideHoverTooltip();
  if (completionVisible.value && textareaRef.value) {
    completionPos.value = computePopupPosition(textareaRef.value.selectionStart);
  }
  updateScrollbarGeometry();
  showScrollbars();
};

const computePopupPosition = (caret: number) => {
  const el = textareaRef.value;
  const wrapper = codeAreaRef.value;
  if (!el || !wrapper) return { left: 12, top: 12 };

  const text = el.value;
  const before = text.slice(0, caret);
  const lines = before.split('\n');
  const lineIdx = lines.length - 1;
  const col = lines[lineIdx].length;

  const style = getComputedStyle(el);
  const fontSize = parseFloat(style.fontSize) || 15;
  const lineHeight = fontSize * 1.5;
  const font = style.font;
  const paddingTop = parseFloat(style.paddingTop) || 12;
  const paddingLeft = parseFloat(style.paddingLeft) || 12;

  const caretX = paddingLeft + measureTextWidth(lines[lineIdx].slice(0, col), font) - (codeScrollRef.value?.scrollLeft || 0);
  const caretY = paddingTop + lineIdx * lineHeight - el.scrollTop;

  const wrapperH = wrapper.clientHeight;
  const wrapperW = wrapper.clientWidth;
  const popupW = 300;
  const estPopupH = Math.min(Math.max(completionItems.value.length, 1), 8) * 30 + 10;

  let top = caretY + lineHeight + 4;
  if (top + estPopupH > wrapperH - 8) {
    top = Math.max(4, caretY - estPopupH - 4);
  }
  const left = Math.max(4, Math.min(caretX, wrapperW - popupW - 4));
  return { left, top };
};

const openCompletions = (force = false) => {
  const el = textareaRef.value;
  if (!el || !activeTab.value) return;
  const caret = el.selectionStart;
  const { word, start, end } = getWordAt(el.value, caret);
  // 自动弹出要求已有部分词；Ctrl+Space 强制时允许空前缀（展示全部）
  if (!force && !word) {
    closeCompletions();
    return;
  }
  // 字符串字面量内部不自动唤起补全（如 "123" 的引号之间）
  if (!force && isInsideStringAt(el.value, caret, tabSize(), activeTab.value.id)) {
    closeCompletions();
    return;
  }
  const identifiers = collectWorkspaceIdentifiers(props.workspaceFiles);
  const items = getCompletions(el.value, caret, identifiers);
  if (items.length === 0) {
    closeCompletions();
    return;
  }
  completionItems.value = items;
  completionIndex.value = 0;
  completionVisible.value = true;
  completionRange.value = { start, end };
  nextTick(() => {
    completionPos.value = computePopupPosition(caret);
    scrollActiveIntoView();
  });
};

const acceptCompletion = () => {
  const el = textareaRef.value;
  const item = completionItems.value[completionIndex.value];
  const rangeCurrent = isCompletionRangeCurrent();
  closeCompletions();
  // 光标已离开原补全位置：放弃本次补全，否则会把文本插到旧位置并把光标拽回去
  if (!el || !item || !activeTab.value || !rangeCurrent) return;
  const { start, end } = completionRange.value;
  const newContent = el.value.slice(0, start) + item.insertText + el.value.slice(end);
  // 函数补全时光标落在括号内（如 print() 的光标在括号中间）
  el.focus();
  applyContentEdit(activeTab.value.id, newContent, start + (item.caretOffset ?? item.insertText.length));
};

/* ==================== 代码悬停用法提示（VS Code hover 风格） ====================
   鼠标悬停在已输入代码中的关键字/内置函数/模块/片段名上时，浮出简略语法用法。
   坐标计算：相对 textarea 的偏移 → 行/列（canvas 逐字符测宽）→ getWordAt → getUsage。 */
const hoverTooltip = ref<{ visible: boolean; syntax: string; description: string; x: number; y: number }>({
  visible: false,
  syntax: '',
  description: '',
  x: 0,
  y: 0
});
let hoverRafId = 0;

const hideHoverTooltip = () => {
  if (hoverTooltip.value.visible) hoverTooltip.value.visible = false;
};

const handleTextareaMousemove = (e: MouseEvent) => {
  cancelAnimationFrame(hoverRafId);
  hoverRafId = requestAnimationFrame(() => computeHoverTooltip(e));
};

const computeHoverTooltip = (e: MouseEvent) => {
  const el = textareaRef.value;
  const wrapper = codeAreaRef.value;
  if (!el || !wrapper || !activeTab.value) { hideHoverTooltip(); return; }
  // 补全弹层打开时不显示悬停提示，避免互相干扰
  if (completionVisible.value) { hideHoverTooltip(); return; }

  const style = getComputedStyle(el);
  const fontSize = parseFloat(style.fontSize) || 15;
  const lineHeight = fontSize * 1.5;
  const paddingTop = parseFloat(style.paddingTop) || 12;
  const paddingLeft = parseFloat(style.paddingLeft) || 12;

  const wrapperRect = wrapper.getBoundingClientRect();
  const yInText = e.clientY - wrapperRect.top - paddingTop + el.scrollTop;
  const xInText = e.clientX - wrapperRect.left - paddingLeft + (codeScrollRef.value?.scrollLeft || 0);

  const row = Math.floor(yInText / lineHeight);
  const lines = el.value.split('\n');
  if (row < 0 || row >= lines.length) { hideHoverTooltip(); return; }
  const line = lines[row];
  if (!line) { hideHoverTooltip(); return; }

  // 逐字符 canvas 测宽 → 鼠标覆盖的列（tab 按 tabSize 展开宽度）
  // measureCanvas 惰性创建：首次悬停时可能尚不存在（未触发过补全弹层），必须先初始化
  if (!measureCanvas) measureCanvas = document.createElement('canvas');
  const ctx = measureCanvas.getContext('2d');
  if (!ctx) { hideHoverTooltip(); return; }
  ctx.font = style.font;
  const tabWidth = ctx.measureText(' ').width * (props.config.tabSize || 4);
  let col = 0;
  let acc = 0;
  for (let i = 0; i < line.length; i++) {
    const w = line[i] === '\t' ? tabWidth : ctx.measureText(line[i]).width;
    if (xInText < acc + w / 2) { col = i; break; }
    acc += w;
    col = i + 1;
  }
  if (col >= line.length) { hideHoverTooltip(); return; }

  // 诊断优先于用法提示：光标停在下划线上时，先说明这一处为什么被标红/标黄
  const hit = diagnostics.value.find(
    (item) => item.line === row + 1 && col + 1 >= item.col && (item.endLine > item.line || col + 1 <= item.endCol)
  );
  if (hit) {
    const label = hit.severity === 'error' ? t('diagnosticsErrorLabel') : t('diagnosticsWarningLabel');
    hoverTooltip.value = {
      visible: true,
      syntax: hit.code ? `${label} · ${hit.code}` : label,
      description: hit.message,
      x: e.clientX,
      y: e.clientY
    };
    return;
  }

  const { word } = getWordAt(line, col);
  const usage = word ? getUsage(word) : null;
  if (!usage) { hideHoverTooltip(); return; }

  // 用法文本为「语法行 + 说明行」：语法行单独渲染以便加粗与强调着色
  const usageLines = usage.split('\n');
  hoverTooltip.value = {
    visible: true,
    syntax: usageLines[0],
    description: usageLines.slice(1).join('\n'),
    // 视口坐标：提示卡片 Teleport 到 body 用 fixed 定位（见 CodeUsageTooltip）
    x: e.clientX,
    y: e.clientY
  };
};

/* ==================== 自动配对括号/引号（强制开启） ==================== */
const PAIR_OPENS = new Set(['(', '[', '{', '"', "'", '`']);
const PAIR_CLOSERS = new Set([')', ']', '}']);
const PAIR_MAP: Record<string, string> = { '(': ')', '[': ']', '{': '}', '"': '"', "'": "'", '`': '`' };
const CLOSE_MATCH: Record<string, string> = { ')': '(', ']': '[', '}': '{' };

const handleAutoPair = (ch: string) => {
  closeCompletions();
  const el = textareaRef.value;
  if (!el || !activeTab.value) return;
  const val = el.value;
  const start = el.selectionStart;
  const end = el.selectionEnd;

  // 有选区：用配对包裹选区，光标移到闭合符之后
  if (start !== end) {
    const close = PAIR_MAP[ch] ?? ch;
    const selected = val.slice(start, end);
    const newContent = val.slice(0, start) + ch + selected + close + val.slice(end);
    el.focus();
    applyContentEdit(activeTab.value.id, newContent, end + ch.length + close.length);
    return;
  }

  // 闭合符：光标后已是对应闭合符 → 直接跳过，不重复补
  if (CLOSE_MATCH[ch] && val[start] === ch) {
    el.setSelectionRange(start + 1, start + 1);
    updateCursorPosition();
    return;
  }
  // 引号/反引号：光标后已是同款符号 → 跳过
  if ((ch === '"' || ch === "'" || ch === '`') && val[start] === ch) {
    el.setSelectionRange(start + 1, start + 1);
    updateCursorPosition();
    return;
  }

  // 开符：插入一对，光标落在中间
  const close = PAIR_MAP[ch] ?? ch;
  const newContent = val.slice(0, start) + ch + close + val.slice(end);
  el.focus();
  applyContentEdit(activeTab.value.id, newContent, start + 1);
};

/* ==================== 轻量自动补空格（运算符/逗号/冒号） ==================== */
const AUTO_SPACE_KEYS = new Set(['=', '+', '-', '*', '/', '%', '<', '>', '!', '&', '|', '^', ',', ':']);
const OPERATOR_CHARS = new Set(['=', '+', '-', '*', '/', '%', '<', '>', '!', '&', '|', '^']);

// 返回 true 表示已接管本次按键
const maybeAutoSpace = (e: KeyboardEvent, val: string, pos: number): boolean => {
  const el = textareaRef.value;
  if (!el || !activeTab.value) return false;
  const key = e.key;
  const prev = val[pos - 1] || '';
  const next = val[pos] || '';

  let left = '';
  let right = '';
  if (key === ',') {
    if (next && !/[\s)\]}]/.test(next)) right = ' ';
  } else if (key === ':') {
    if (next && !/[\s)\]}#]/.test(next)) right = ' ';
  } else {
    // 运算符：两侧补空格，但行首/开括号后/已在运算符/闭合符后不补
    const noLeft = !prev || prev === '\n' || prev === ' ' || prev === '\t' || prev === '(' || prev === '[' || prev === '{' || prev === ',' || prev === ':' || OPERATOR_CHARS.has(prev);
    const noRight = !next || next === '\n' || next === ' ' || next === '\t' || next === ')' || next === ']' || next === '}' || next === ',' || next === ';';
    if (!noLeft) left = ' ';
    if (!noRight) right = ' ';
  }

  // 不补任何空格就走默认输入，避免无意义拦截
  if (!left && !right) return false;

  e.preventDefault();
  const insert = left + key + right;
  const newContent = val.slice(0, pos) + insert + val.slice(pos);
  el.focus();
  applyContentEdit(activeTab.value.id, newContent, pos + left.length + 1);
  return true;
};

const kindLabel = (k: CompletionItem['kind']) => {
  switch (k) {
    case 'keyword': return t('kindKeyword');
    case 'builtin': return t('kindBuiltin');
    case 'module': return t('kindModule');
    case 'snippet': return t('kindSnippet');
    default: return t('kindIdentifier');
  }
};

// 切换标签页时关闭补全
watch(() => props.activeTabId, closeCompletions);

// Run Python Code
const handleRunCode = async () => {
  if (!activeTab.value || isExecuting.value) return;

  emit('add-console-output', {
    id: uid(),
    type: 'system',
    text: tf('infoExtractingFile', { name: `${activeTab.value.name}...` }),
    timestamp: new Date().toLocaleTimeString()
  });

  const code = activeTab.value.content;
  await pythonRunner.runCode(code, props.workspaceFiles, (out) => {
    emit('add-console-output', out);
  }, props.config?.demoMode);
};

// 停止当前运行（本机 Python 引擎可真正中断；Pyodide/演示模式为尽力而为）
const handleStopCode = async () => {
  await pythonRunner.stop();
};

// Undo & Redo History State Tracking per Tab
const historyMap = ref<Record<string, { stack: string[]; index: number }>>({});
let historyDebounceTimer: any = null;

const canUndo = computed(() => {
  if (!props.activeTabId) return false;
  const h = historyMap.value[props.activeTabId];
  return !!h && h.index > 0;
});

const canRedo = computed(() => {
  if (!props.activeTabId) return false;
  const h = historyMap.value[props.activeTabId];
  return !!h && h.index < h.stack.length - 1;
});

// 撤回 / 重做：整篇内容换成快照，光标落在本次变化的末尾（工具栏与快捷键共用）
const handleUndo = () => {
  if (!activeTab.value) return;
  flushPendingSnapshot();
  const h = historyMap.value[activeTab.value.id];
  if (h && h.index > 0) {
    h.index--;
    textareaRef.value?.focus();
    applyContentEdit(activeTab.value.id, h.stack[h.index], changeEndCaret(activeTab.value.content, h.stack[h.index]));
  }
};

const handleRedo = () => {
  if (!activeTab.value) return;
  flushPendingSnapshot();
  const h = historyMap.value[activeTab.value.id];
  if (h && h.index < h.stack.length - 1) {
    h.index++;
    textareaRef.value?.focus();
    applyContentEdit(activeTab.value.id, h.stack[h.index], changeEndCaret(activeTab.value.content, h.stack[h.index]));
  }
};

// Track content changes to record undo/redo history snapshots
// 把「防抖中待记录」的快照立即入栈。撤回/重做前必须先调：
// 否则刚敲完 250ms 内按 Ctrl+Z，这一段还没入栈，会直接跳回更早的状态、把刚写的丢掉。
const flushPendingSnapshot = () => {
  clearTimeout(historyDebounceTimer);
  historyDebounceTimer = null;
  const tabId = props.activeTabId;
  const current = activeTab.value?.content;
  if (!tabId || current === undefined) return;
  const h = historyMap.value[tabId];
  if (!h) {
    historyMap.value[tabId] = { stack: [current], index: 0 };
    return;
  }
  if (current === h.stack[h.index]) return;

  const newStack = h.stack.slice(0, h.index + 1);
  newStack.push(current);
  if (newStack.length > 50) newStack.shift();
  historyMap.value[tabId] = { stack: newStack, index: newStack.length - 1 };
};

watch(
  () => [props.activeTabId, activeTab.value?.content],
  ([newTabId, newContent]) => {
    if (!newTabId || newContent === undefined) return;
    const tabId = newTabId as string;
    const content = newContent as string;

    if (!historyMap.value[tabId]) {
      historyMap.value[tabId] = { stack: [content], index: 0 };
      return;
    }
    if (content === historyMap.value[tabId].stack[historyMap.value[tabId].index]) return;

    clearTimeout(historyDebounceTimer);
    historyDebounceTimer = setTimeout(flushPendingSnapshot, 250);
  },
  { immediate: true }
);

// Ctrl + Mouse Wheel Font Zooming
const handleWheelZoom = (e: WheelEvent) => {
  if (props.config.enableWheelZoom !== false && (e.ctrlKey || e.metaKey)) {
    e.preventDefault();
    const currentSize = props.config.fontSize || 15;
    if (e.deltaY < 0) {
      props.config.fontSize = Math.min(24, currentSize + 1);
    } else if (e.deltaY > 0) {
      props.config.fontSize = Math.max(12, currentSize - 1);
    }
  }
};

// Find and Replace state & logic
const showFindBar = ref(false);
const showReplaceBar = ref(false);
const findText = ref('');
const replaceText = ref('');
const findInputRef = ref<HTMLInputElement | null>(null);
const currentMatchIndex = ref(0);

const matchIndices = computed(() => {
  if (!findText.value || !activeTab.value) return [];
  const text = activeTab.value.content;
  const query = findText.value.toLowerCase();
  const indices: number[] = [];
  let pos = 0;
  while ((pos = text.toLowerCase().indexOf(query, pos)) !== -1) {
    indices.push(pos);
    pos += Math.max(1, query.length);
  }
  return indices;
});

const currentMatchNum = computed(() => {
  if (matchIndices.value.length === 0) return 0;
  return currentMatchIndex.value + 1;
});

const currentMatchedLineNumber = computed(() => {
  if (!showFindBar.value || !findText.value || matchIndices.value.length === 0) return null;
  const activePos = matchIndices.value[currentMatchIndex.value];
  if (activePos === undefined || !activeTab.value) return null;
  return activeTab.value.content.substring(0, activePos).split('\n').length;
});

watch([findText, () => activeTab.value?.id], () => {
  currentMatchIndex.value = 0;
  if (matchIndices.value.length > 0) {
    jumpToMatch(0, false);
  }
});

const jumpToMatch = (idx: number, focusEditor = false) => {
  if (!textareaRef.value || matchIndices.value.length === 0) return;
  const total = matchIndices.value.length;
  const normalized = ((idx % total) + total) % total;
  currentMatchIndex.value = normalized;

  const pos = matchIndices.value[normalized];
  const queryLen = findText.value.length;

  if (focusEditor) {
    textareaRef.value.focus();
  }
  textareaRef.value.setSelectionRange(pos, pos + queryLen);
  updateCursorPosition();

  const content = textareaRef.value.value;
  const targetLine = content.substring(0, pos).split('\n').length;
  const fontPx = props.config.fontSize || 15;
  const lineHeight = fontPx * 1.5;
  const targetScrollTop = Math.max(0, (targetLine - 4) * lineHeight);

  textareaRef.value.scrollTop = targetScrollTop;
  handleScroll();
};

// 查找/替换框的失焦：与文件树内联输入同一套「浮层抢焦」防护 —— 右键菜单里点
// 「查找/替换」时，菜单关闭会还原焦点，刚聚焦的输入框被抢走后键入会落进正文
const onFindInputBlur = (e: FocusEvent) => {
  const el = e.target as HTMLElement;
  if (isOverlayCloseBlur(el)) focusInlineInput(el);
};

const openFindBar = () => {
  showFindBar.value = true;
  showReplaceBar.value = false;
  nextTick(() => {
    if (findInputRef.value) focusInlineInput(findInputRef.value);
    if (matchIndices.value.length > 0) {
      jumpToMatch(currentMatchIndex.value);
    }
  });
};

const openReplaceBar = () => {
  showFindBar.value = true;
  showReplaceBar.value = true;
  nextTick(() => {
    if (findInputRef.value) focusInlineInput(findInputRef.value);
    if (matchIndices.value.length > 0) {
      jumpToMatch(currentMatchIndex.value);
    }
  });
};

const closeFindBar = () => {
  showFindBar.value = false;
  showReplaceBar.value = false;
};

const triggerCopy = async () => {
  if (!textareaRef.value || !activeTab.value) return;
  const el = textareaRef.value;
  const start = el.selectionStart;
  const end = el.selectionEnd;
  const selected = el.value.substring(start, end);
  const ok = await copyToClipboard(selected || el.value);
  emit('show-toast', ok ? (selected ? t('toastCopiedSelection') : t('toastCopiedAll')) : t('toastCopyFailed'));
};

// 返回是否真的复制了“选区”（供右键菜单判断并提示）
const copySelection = async (): Promise<boolean> => {
  if (!textareaRef.value) return false;
  const el = textareaRef.value;
  const start = el.selectionStart;
  const end = el.selectionEnd;
  if (start === end) return false;
  return copyToClipboard(el.value.substring(start, end));
};

const triggerCut = async () => {
  if (!textareaRef.value || !activeTab.value) return;
  const el = textareaRef.value;
  const start = el.selectionStart;
  const end = el.selectionEnd;
  if (start !== end) {
    const val = el.value;
    const copied = await copyToClipboard(val.substring(start, end));
    // 复制失败时不能删内容，否则会静默丢失用户代码
    if (!copied) {
      emit('show-toast', t('toastCopyFailed'));
      return;
    }
    const newContent = val.substring(0, start) + val.substring(end);
    applyContentEdit(activeTab.value.id, newContent, start);
  } else {
    emit('show-toast', t('toastSelectToCut'));
  }
};

const triggerPaste = async () => {
  if (!textareaRef.value || !activeTab.value) return;
  const el = textareaRef.value;
  const pasted = await readClipboard();
  if (pasted !== null) {
    // 剪贴板为空（readText 返回 ''）→ 无事可做，静默返回，不走必然失败的 execCommand
    if (pasted.length === 0) return;
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const val = el.value;
    const newContent = val.substring(0, start) + pasted + val.substring(end);
    applyContentEdit(activeTab.value.id, newContent, start + pasted.length);
    return;
  }
  // Clipboard API 不可用时回退到原生粘贴（会触发 @input 自动同步内容）
  try {
    el.focus();
    const ok = document.execCommand('paste');
    if (!ok) emit('show-toast', t('toastClipboardUnavailable'));
  } catch (e) {
    emit('show-toast', t('toastClipboardUnavailable'));
  }
};

const handleFindNext = () => {
  if (matchIndices.value.length === 0) return;
  jumpToMatch(currentMatchIndex.value + 1);
};

const handleFindPrev = () => {
  if (matchIndices.value.length === 0) return;
  jumpToMatch(currentMatchIndex.value - 1);
};

const handleReplaceOne = () => {
  if (!textareaRef.value || !activeTab.value || !findText.value) return;
  const el = textareaRef.value;
  const start = el.selectionStart;
  const end = el.selectionEnd;
  const selected = el.value.substring(start, end);
  if (selected.toLowerCase() === findText.value.toLowerCase()) {
    const newContent = el.value.substring(0, start) + replaceText.value + el.value.substring(end);
    applyContentEdit(activeTab.value.id, newContent, start + replaceText.value.length);
    handleFindNext();
  } else {
    handleFindNext();
  }
};

const handleReplaceAll = () => {
  if (!activeTab.value || !findText.value) return;
  const regex = new RegExp(findText.value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
  const oldContent = activeTab.value.content;
  const newContent = oldContent.replace(regex, replaceText.value);
  const el = textareaRef.value;
  applyContentEdit(activeTab.value.id, newContent, el ? caretSameLineCol(oldContent, newContent, el.selectionStart) : 0);
};

/* ==================== 任务5：工作区其它文件匹配内联显示 ==================== */
const OTHER_FILE_EXTS = ['.py', '.txt', '.md', '.json', '.js', '.ts'];
const otherFileMatches = computed(() => {
  const empty = { count: 0, first: null as { file: FSItem; line: number } | null };
  if (!findText.value || !showFindBar.value || !activeTab.value) return empty;
  const q = findText.value.toLowerCase();
  const curPath = activeTab.value.path;
  let count = 0;
  let first: { file: FSItem; line: number } | null = null;
  const walk = (items: FSItem[]) => {
    for (const it of items) {
      if (it.isFolder) {
        if (it.children) walk(it.children);
        continue;
      }
      if (it.path === curPath) continue;
      const lowerName = it.name.toLowerCase();
      if (!OTHER_FILE_EXTS.some((ext) => lowerName.endsWith(ext))) continue;
      const lines = (it.content || '').split('\n');
      lines.forEach((ln, idx) => {
        if (ln.toLowerCase().includes(q)) {
          count++;
          if (!first) first = { file: it, line: idx + 1 };
        }
      });
    }
  };
  walk(props.workspaceFiles);
  return { count, first };
});

const jumpToOtherFile = () => {
  const { first } = otherFileMatches.value;
  if (first) emit('jump-to-file', { file: first.file, line: first.line });
};

// 暴露给 App.vue：跳转到指定行并滚动到可视区
const revealLine = (line: number) => {
  const el = textareaRef.value;
  if (!el) return;
  nextTick(() => {
    const lines = el.value.split('\n');
    const targetLine = Math.max(1, Math.min(line, lines.length));
    let offset = 0;
    for (let i = 0; i < targetLine - 1; i++) offset += (lines[i]?.length ?? 0) + 1;
    el.focus();
    el.setSelectionRange(offset, offset);
    const fontPx = props.config.fontSize || 15;
    el.scrollTop = Math.max(0, (targetLine - 4) * fontPx * 1.5);
    updateCursorPosition();
    handleScroll();
  });
};

/* ==================== 任务6：格式化文档（轻量规则化 + 缩进重排） ==================== */
const tabSize = () => props.config.tabSize || 4;

const formatDocument = () => {
  if (!activeTab.value) return;
  // 与工具栏按钮同一条件：非 Python 文件不按 Python 规则改写
  if (!activeTab.value.name.endsWith('.py')) {
    emit('show-toast', t('formatDocPythonOnly'));
    return;
  }
  // 先补空格（词法级，不碰缩进），再按语法树重排缩进：多一个空格 / 少一个空格也一并修正
  const content = activeTab.value.content;
  const formatted = reindentText(formatCodeText(content), tabSize());
  if (formatted !== content) {
    const el = textareaRef.value;
    applyContentEdit(activeTab.value.id, formatted, el ? caretSameLineCol(content, formatted, el.selectionStart) : 0);
  }
  emit('show-toast', t('formattedDoc'));
};

/* ==================== B-22：编辑器叠加诊断（下划线 + 悬浮信息） ==================== */
const diagnostics = computed<CodeDiagnostic[]>(() => {
  const tabId = props.activeTabId;
  return tabId ? (diagnosticsState.byTab[tabId]?.list ?? []) : [];
});
// 诊断开关与严格度来自设置：关掉后连词法规则也不出，严格度决定是否叠加 ruff / 未用导入
const diagnosticsEnabled = computed(() => props.config.diagnosticsEnabled !== false);
const diagnosticsLevel = computed<LintLevel>(() => (props.config.diagnosticsLevel === 'full' ? 'full' : 'syntax'));
let analysisTimer: ReturnType<typeof setTimeout> | null = null;
// 每个标签页分别记录“已分析内容 / 分析中的内容”，避免切换标签时重复跑同一份代码
const analyzedContent = new Map<string, string>();
const inFlightContent = new Map<string, string>();
const tabAnalysisSeq = new Map<string, number>();

const analyzeTab = async (tab: EditorTab) => {
  if (!tab.id) return;
  if (!tab.name.endsWith('.py') || !diagnosticsEnabled.value) {
    analyzedContent.delete(tab.id);
    clearDiagnostics(tab.id);
    return;
  }
  if (analyzedContent.get(tab.id) === tab.content || inFlightContent.get(tab.id) === tab.content) return;
  const seq = (tabAnalysisSeq.get(tab.id) ?? 0) + 1;
  tabAnalysisSeq.set(tab.id, seq);
  inFlightContent.set(tab.id, tab.content);
  const list = await pythonRunner.analyze(tab.content, diagnosticsLevel.value);
  if (inFlightContent.get(tab.id) === tab.content) inFlightContent.delete(tab.id);
  if (tabAnalysisSeq.get(tab.id) !== seq) return;
  if (!list) return; // 引擎正在运行：保留上次结果，等下一次编辑或切换再试
  analyzedContent.set(tab.id, tab.content);
  publishDiagnostics(tab.id, tab.name, list, tab.path);
};

const analyzeOpenTabs = () => {
  for (const tab of props.tabs) void analyzeTab(tab);
};

const scheduleAnalysis = () => {
  if (analysisTimer !== null) {
    clearTimeout(analysisTimer);
    analysisTimer = null;
  }
  const tab = activeTab.value;
  if (!tab) return;
  if (!tab.name.endsWith('.py') || !diagnosticsEnabled.value) {
    clearDiagnostics(tab.id);
    return;
  }
  analysisTimer = setTimeout(() => {
    analysisTimer = null;
    void analyzeTab(tab);
  }, 480);
};

const jumpTo = (line: number, col: number) => {
  nextTick(() => {
    applyCursor(line, col);
    textareaRef.value?.focus();
    const tab = activeTab.value;
    if (tab) emit('cursor-change', { path: tab.path, line, col });
  });
};

const severityByLine = computed(() => {
  const map = new Map<number, CodeDiagnostic['severity']>();
  for (const item of diagnostics.value) {
    if (item.severity === 'error') map.set(item.line, 'error');
    else if (!map.has(item.line)) map.set(item.line, item.severity);
  }
  return map;
});

const lineHint = (line: number): string => {
  const items = diagnostics.value.filter((item) => item.line === line);
  return items.map((item) => (item.code ? `[${item.code}] ${item.message}` : item.message)).join('\n');
};

// 按字符标记诊断区间：0 无、1 警告、2 错误
const diagnosticMarks = computed(() => {
  const code = activeTab.value?.content || '';
  const marks = new Uint8Array(code.length);
  if (!diagnostics.value.length || !code) return marks;

  const starts: number[] = [0];
  for (let i = 0; i < code.length; i += 1) {
    if (code[i] === '\n') starts.push(i + 1);
  }
  const offsetOf = (line: number, col: number) => {
    const base = starts[Math.min(Math.max(line - 1, 0), starts.length - 1)] ?? code.length;
    return Math.min(code.length, base + Math.max(0, col - 1));
  };
  const lineEnd = (line: number) => {
    const next = starts[line];
    if (next === undefined) return code.length;
    let end = next - 1;
    if (end > 0 && code[end - 1] === '\r') end -= 1;
    return Math.max(0, end);
  };

  for (const item of diagnostics.value) {
    const value = item.severity === 'error' ? 2 : 1;
    const from = offsetOf(item.line, item.col);
    if (item.endLine <= item.line) {
      const to = Math.min(Math.max(from + 1, offsetOf(item.line, item.endCol)), lineEnd(item.line));
      marks.fill(value, from, to);
      continue;
    }
    marks.fill(value, from, lineEnd(item.line));
    // 跨行错误只标注前 3 行，避免未闭合括号把整份文件刷成红色
    const lastLine = Math.min(item.endLine, item.line + 2);
    for (let line = item.line + 1; line <= lastLine; line += 1) {
      const start = offsetOf(line, 1);
      const end = line === item.endLine ? Math.min(offsetOf(line, item.endCol), lineEnd(line)) : lineEnd(line);
      if (end > start) marks.fill(value, start, end);
    }
  }
  return marks;
});

// 打开 / 关闭 / 重排标签时，扫描当前编辑器组里所有已打开的标签页
watch(
  () => props.tabs.map((tab) => tab.id).join('|'),
  () => analyzeOpenTabs(),
  { immediate: true },
);

watch(
  () => props.activeTabId,
  () => {
    const tab = activeTab.value;
    if (tab) void analyzeTab(tab);
  },
  { immediate: true },
);

watch(
  () => activeTab.value?.content,
  () => scheduleAnalysis(),
);

// 设置里改了开关或严格度：已分析的结论作废，按新口径重跑一遍（否则切到「完整」后要等下次编辑）
watch([diagnosticsEnabled, diagnosticsLevel], () => {
  analyzedContent.clear();
  inFlightContent.clear();
  if (!diagnosticsEnabled.value) {
    for (const tab of props.tabs) clearDiagnostics(tab.id);
    return;
  }
  analyzeOpenTabs();
});

const warningRef = ref<HTMLPreElement | null>(null);

// 诊断标记按内容缓存：中文标点 / 括号 / 未用导入的扫描已经挪到引擎侧（防抖后跑，Pyodide 在 Worker 里），
// 这里只把已发布的诊断映射成字符标记，不再按每次按键重扫全文
const warningState = computed(() => {
  const code = activeTab.value?.content || '';
  const starts: number[] = [0];
  for (let i = 0; i < code.length; i += 1) {
    if (code[i] === '\n') starts.push(i + 1);
  }
  return { code, marks: diagnosticMarks.value, starts };
});

const warningOverlayHtml = computed(() => {
  const { code, marks, starts } = warningState.value;
  if (!code) return '';
  const { start, end } = overlayWindow.value;
  const from = starts[start] ?? code.length;
  const to = Math.min(code.length, starts[end] ?? code.length);
  let html = '';
  for (let j = from; j < to; j += 1) {
    let c = code[j];
    if (c === '&') c = '&amp;';
    else if (c === '<') c = '&lt;';
    else if (c === '>') c = '&gt;';
    if (marks[j] === 2) html += `<span class="diag-mark diag-error">${c}</span>`;
    else if (marks[j] === 1) html += `<span class="diag-mark diag-warning">${c}</span>`;
    else html += c;
  }
  return html;
});

// 告警层与高亮层共用同一窗口与块结构，同样整段 HTML 输出，避免 <pre> 空白节点
const warningMarkup = computed(() => {
  const win = overlayWindow.value;
  const height = ` style="height:${Math.max(1, win.end - win.start) * lineHeightPx.value}px"`;
  const top = win.topPad > 0 ? `<div class="hl-spacer" style="height:${win.topPad}px"></div>` : '';
  const bottom = win.bottomPad > 0 ? `<div class="hl-spacer" style="height:${win.bottomPad}px"></div>` : '';
  return `${top}<div class="hl-block"${height}>${warningOverlayHtml.value}</div>${bottom}`;
});

// ---- 命令通道：App 标题栏 / 工具栏 / 右键菜单经 command prop 触发编辑器内部动作 ----
// 收敛 expose（批次 4）：可撤销/重做/光标等状态改走事件，剪贴板/查找替换/聚焦/定位改走命令通道
const execEditorCommand = (cmd: string, arg?: unknown) => {
  switch (cmd) {
    case 'find': openFindBar(); break;
    case 'replace': openReplaceBar(); break;
    case 'copy': void triggerCopy(); break;
    case 'cut': void triggerCut(); break;
    case 'paste': void triggerPaste(); break;
    case 'copySelection':
      void copySelection().then((ok) => emit('copy-result', ok));
      break;
    case 'focus': textareaRef.value?.focus(); break;
    case 'reveal': if (typeof arg === 'number') revealLine(arg); break;
    case 'pluginInsertText':
    case 'pluginReplaceSelection': {
      if (typeof arg !== 'string' || !activeTab.value) break;
      const el = textareaRef.value;
      const value = activeTab.value.content;
      const start = el ? el.selectionStart : value.length;
      const end = el ? el.selectionEnd : value.length;
      const next = value.slice(0, start) + arg + value.slice(end);
      applyContentEdit(activeTab.value.id, next, start + arg.length);
      break;
    }
  }
};
let lastCommandSeq = props.command?.seq ?? 0;
watch(() => props.command?.seq, (seq) => {
  if (!seq || seq === lastCommandSeq || !props.command) return;
  lastCommandSeq = seq;
  if (props.commandActive === false) return;
  execEditorCommand(props.command.cmd, props.command.arg);
});
// 撤销/重做可用状态经事件上抛（App 工具栏禁用态；不再经 expose 读取）
watch([canUndo, canRedo], ([cu, cr]) => emit('undo-state', { canUndo: cu, canRedo: cr }), { immediate: true });

// expose 收敛为工具栏 / 问题跳转需要命令式调用的动作
defineExpose({
  runCode: handleRunCode,
  stopCode: handleStopCode,
  undo: handleUndo,
  redo: handleRedo,
  formatDocument,
  jumpTo
});

// ---- 标签条横向滚动：两侧滚动按钮 + 溢出状态跟踪 ----
const tabsBarRef = ref<HTMLDivElement | null>(null);
const canTabsScrollLeft = ref(false);
const canTabsScrollRight = ref(false);
const hasTabsOverflow = ref(false);

const updateTabsScrollState = () => {
  const el = tabsBarRef.value;
  if (!el) return;
  hasTabsOverflow.value = el.scrollWidth > el.clientWidth + 1;
  canTabsScrollLeft.value = el.scrollLeft > 1;
  canTabsScrollRight.value = el.scrollLeft < el.scrollWidth - el.clientWidth - 1;
};

const scrollTabs = (dir: number) => {
  tabsBarRef.value?.scrollBy({ left: dir * 240, behavior: 'smooth' });
};

// 滚轮在标签条上横向滚动，不再把编辑器/页面上下滚
const onTabsWheel = (e: WheelEvent) => {
  if (e.ctrlKey || e.metaKey) return; // Ctrl+滚轮仍交给编辑器字号缩放
  const el = tabsBarRef.value;
  if (!el) return;
  const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
  if (!delta) return;
  e.preventDefault();
  const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? el.clientWidth : 1;
  el.scrollLeft += delta * unit;
  updateTabsScrollState();
};

// 键盘可达（无障碍）：Enter/Space 切换标签页；忽略来自内部关闭按钮的按键（冒泡时 target 不同）
const handleTabKeydown = (e: KeyboardEvent, tabId: string) => {
  if (e.target !== e.currentTarget) return;
  if (e.key !== 'Enter' && e.key !== ' ') return;
  e.preventDefault();
  emit('select-tab', tabId);
};

// ---- 标签拖拽：组内排序、跨组移动、拖到组边缘拆分 ----
const DROP_EDGE_RATIO = 0.25;
let tabPress: {
  tabId: string;
  label: string;
  startX: number;
  startY: number;
  dragging: boolean;
  /** 起拖判定阈值：触摸的手指抖动远大于鼠标，阈值过小会把“轻点”误判成拖拽 */
  threshold: number;
} | null = null;
const suppressTabClick = ref(false);

const computeDropTarget = (x: number, y: number): TabDropTarget | null => {
  // 先按几何范围找标签条：滚动按钮/标签间隙用 elementFromPoint 会落到按钮上，
  // 被误判成组边缘拆分；整条 wrap 区域都应优先当作“插入/排序”落点。
  for (const wrap of document.querySelectorAll('.editor-tabs-wrap') as NodeListOf<HTMLElement>) {
    const wrapRect = wrap.getBoundingClientRect();
    if (x < wrapRect.left || x > wrapRect.right || y < wrapRect.top || y > wrapRect.bottom) continue;
    const tabsBar = wrap.querySelector('.editor-tabs-bar') as HTMLElement | null;
    const groupId = tabsBar?.dataset.groupId || '';
    if (!tabsBar || !groupId) continue;
    const barRect = tabsBar.getBoundingClientRect();
    const items = [...tabsBar.querySelectorAll('.editor-tab-item')] as HTMLElement[];
    let index = items.length;
    for (let i = 0; i < items.length; i++) {
      const rect = items[i].getBoundingClientRect();
      if (x < rect.left + rect.width / 2) {
        index = i;
        break;
      }
    }
    // 落在左侧滚动按钮区域时插入到最前；标签条右侧空白插入到末尾
    if (x < barRect.left - 8) index = 0;
    return { kind: 'tab', groupId, index };
  }

  // 单栏也允许拖到边缘拆分；落点不在标签条上时按组区域计算拆分方向。
  // 独立窗口（只有单组、无拆分动作）只接受标签条上的排序落点
  if (props.tabDropSplit === false) return null;
  const hit = document.elementFromPoint(x, y) as HTMLElement | null;
  const groupEl = hit?.closest('[data-editor-group-id]') as HTMLElement | null;
  const groupId = groupEl?.dataset.editorGroupId || '';
  if (!groupEl || !groupId) return null;
  // 源组只有这一个标签时，拖回本组边缘不会产生新组（源组会随空关闭），
  // 预览按整个区域显示，避免误导成会拆分。
  if (groupId === props.groupId && props.tabs.length <= 1) {
    return { kind: 'group', groupId, edge: 'center' };
  }
  const rect = groupEl.getBoundingClientRect();
  const rx = (x - rect.left) / Math.max(1, rect.width);
  const ry = (y - rect.top) / Math.max(1, rect.height);
  if (rx < DROP_EDGE_RATIO) return { kind: 'group', groupId, edge: 'left' };
  if (rx > 1 - DROP_EDGE_RATIO) return { kind: 'group', groupId, edge: 'right' };
  if (ry < DROP_EDGE_RATIO) return { kind: 'group', groupId, edge: 'top' };
  if (ry > 1 - DROP_EDGE_RATIO) return { kind: 'group', groupId, edge: 'bottom' };
  return { kind: 'group', groupId, edge: 'center' };
};

const cleanupTabDragListeners = () => {
  window.removeEventListener('pointermove', onTabPointerMove);
  window.removeEventListener('pointerup', onTabPointerUp);
  window.removeEventListener('pointercancel', onTabPointerUp);
};

const finishTabDrag = (cancelled: boolean) => {
  const press = tabPress;
  const target = tabDrag.target;
  const fromGroupId = tabDrag.fromGroupId;
  tabPress = null;
  cleanupTabDragListeners();
  document.body.classList.remove('is-tab-dragging');
  const wasDragging = !!press?.dragging;
  resetTabDrag();
  if (!wasDragging || cancelled || !press || !target) return;
  suppressTabClick.value = true;
  setTimeout(() => {
    suppressTabClick.value = false;
  }, 0);
  emit('tab-drop', { tabId: press.tabId, fromGroupId, target });
};

const onTabPointerMove = (e: PointerEvent) => {
  if (!tabPress) return;
  const dx = e.clientX - tabPress.startX;
  const dy = e.clientY - tabPress.startY;
  if (!tabPress.dragging) {
    if (Math.hypot(dx, dy) < tabPress.threshold) return;
    tabPress.dragging = true;
    tabDrag.active = true;
    tabDrag.tabId = tabPress.tabId;
    tabDrag.fromGroupId = props.groupId;
    tabDrag.label = tabPress.label;
    document.body.classList.add('is-tab-dragging');
  }
  tabDrag.x = e.clientX;
  tabDrag.y = e.clientY;
  tabDrag.target = computeDropTarget(e.clientX, e.clientY);
  e.preventDefault();
};

const onTabPointerUp = () => finishTabDrag(false);

const onTabPointerDown = (e: PointerEvent, tab: EditorTab) => {
  if (e.button !== 0) return;
  if ((e.target as HTMLElement).closest('.tab-close-btn')) return;
  // 按下即选中：触摸没有 hover，且 click 可能被拖拽判定吞掉；pointerdown 保证单击一定切换
  emit('select-tab', tab.id);
  if (props.tabDragEnabled === false) return;
  tabPress = {
    tabId: tab.id,
    label: tab.name,
    startX: e.clientX,
    startY: e.clientY,
    dragging: false,
    threshold: e.pointerType === 'mouse' ? 5 : 12,
  };
  window.addEventListener('pointermove', onTabPointerMove);
  window.addEventListener('pointerup', onTabPointerUp);
  window.addEventListener('pointercancel', onTabPointerUp);
};

const handleTabClick = (tabId: string) => {
  if (suppressTabClick.value) return;
  emit('select-tab', tabId);
};

const isTabDropAt = (index: number) =>
  tabDrag.active
  && tabDrag.target?.kind === 'tab'
  && tabDrag.target.groupId === props.groupId
  && tabDrag.target.index === index;

const dropEdge = computed(() =>
  tabDrag.active && tabDrag.target?.kind === 'group' && tabDrag.target.groupId === props.groupId
    ? tabDrag.target.edge
    : null,
);

const dropEdgeStyle = computed(() => {
  switch (dropEdge.value) {
    case 'left':
      return { left: '0%', top: '0%', width: '50%', height: '100%' };
    case 'right':
      return { left: '50%', top: '0%', width: '50%', height: '100%' };
    case 'top':
      return { left: '0%', top: '0%', width: '100%', height: '50%' };
    case 'bottom':
      return { left: '0%', top: '50%', width: '100%', height: '50%' };
    case 'center':
      return { left: '0%', top: '0%', width: '100%', height: '100%' };
    default:
      return null;
  }
});

watch(() => [props.tabs.length, props.activeTabId], () => {
  nextTick(updateTabsScrollState);
}, { deep: true });

watch(
  () => props.tabs.map((tab) => `${tab.id}:${tab.name}`).join('|'),
  () => nextTick(updateTabsScrollState),
);

let tabsResizeObserver: ResizeObserver | null = null;
let editorScrollbarObserver: ResizeObserver | null = null;
const handleAltKeyDown = (e: KeyboardEvent) => {
  if (e.key === 'Alt') altPressed.value = true;
};
const handleAltKeyUp = (e: KeyboardEvent) => {
  if (e.key === 'Alt') altPressed.value = false;
};
const handleWindowBlur = () => {
  altPressed.value = false;
};
onMounted(() => {
  updateTabsScrollState();
  window.addEventListener('keydown', handleAltKeyDown);
  window.addEventListener('keyup', handleAltKeyUp);
  window.addEventListener('blur', handleWindowBlur);
  const el = tabsBarRef.value;
  if (el) {
    tabsResizeObserver = new ResizeObserver(updateTabsScrollState);
    tabsResizeObserver.observe(el);
  }
  document.addEventListener('selectionchange', onDocumentSelectionChange);
  nextTick(() => {
    measureContentWidth();
    updateScrollbarGeometry();
    measureCodeViewport();
    if (textareaRef.value && !editorScrollbarObserver) {
      // 窗口 / 面板尺寸变化（split-pane 拖拽等）时重算内容宽度、滚动条与可视行数
      editorScrollbarObserver = new ResizeObserver(() => {
        measureContentWidth();
        updateScrollbarGeometry();
        measureCodeViewport();
      });
      editorScrollbarObserver.observe(textareaRef.value);
      if (codeAreaRef.value) editorScrollbarObserver.observe(codeAreaRef.value);
    }
  });
});
onBeforeUnmount(() => {
  if (analysisTimer !== null) {
    clearTimeout(analysisTimer);
    analysisTimer = null;
  }
  for (const tab of props.tabs) clearDiagnostics(tab.id);
  window.removeEventListener('keydown', handleAltKeyDown);
  window.removeEventListener('keyup', handleAltKeyUp);
  window.removeEventListener('blur', handleWindowBlur);
  document.removeEventListener('selectionchange', onDocumentSelectionChange);
  tabsResizeObserver?.disconnect();
  tabsResizeObserver = null;
  editorScrollbarObserver?.disconnect();
  editorScrollbarObserver = null;
  clearTimeout(scrollbarHideTimer);
  stopLineSelect(); // 卸载时摘掉行号拖选挂在 document 上的监听
  cleanupTabDragListeners();
  document.body.classList.remove('is-tab-dragging');
});

</script>

<template>
  <div class="code-editor-container" :data-editor-group-id="groupId">
    <!-- Editor Tabs Header（与代码区连体的圆角标签条：无标签页时不渲染；两侧滚动按钮在未溢出时禁用） -->
    <div v-if="tabs.length > 0" class="editor-tabs-wrap"
      @contextmenu.prevent.stop="emit('contextmenu-tabbar', { event: $event, groupId })"
      @wheel="onTabsWheel">
      <m3e-icon-button v-if="hasTabsOverflow" class="tabs-scroll-btn" variant="standard" width="narrow" size="extra-small"
        :disabled="!canTabsScrollLeft" :title="t('tabScrollLeft')" @click="scrollTabs(-1)">
        <span class="material-symbols-rounded">keyboard_double_arrow_left</span>
      </m3e-icon-button>
      <div ref="tabsBarRef" class="editor-tabs-bar" :data-group-id="groupId" @scroll="updateTabsScrollState">
        <template v-for="(tab, index) in tabs" :key="tab.id">
          <span v-if="isTabDropAt(index)" class="tab-drop-line" aria-hidden="true"></span>
          <div class="editor-tab-item" role="button" tabindex="0"
            :class="{ 'is-active': tab.id === activeTabId, 'is-dragging': tabDrag.active && tabDrag.tabId === tab.id }"
            @click="handleTabClick(tab.id)" @pointerdown="onTabPointerDown($event, tab)"
            @contextmenu.prevent.stop="emit('contextmenu-tab', { event: $event, tabId: tab.id, groupId })"
            @keydown="handleTabKeydown($event, tab.id)">
            <span class="material-symbols-rounded tab-icon">
              {{ getTabIcon(tab.name) }}
            </span>
            <span class="tab-name">{{ tab.name }}</span>
            <!-- 右侧固定槽位：未保存圆点与关闭按钮共用同一格、同一尺寸（同 VS Code），
                 两者互换时不推动标签里的任何元素 -->
            <span class="tab-action-slot">
              <span v-if="tab.isDirty" class="dirty-dot" :title="t('tabUnsavedTitle')"></span>
              <m3e-icon-button class="tab-close-btn" variant="standard" width="narrow" size="extra-small" :title="t('tabCloseTitle')"
                @click.stop="emit('close-tab', tab.id)">
                <span class="material-symbols-rounded">close</span>
              </m3e-icon-button>
            </span>
          </div>
        </template>
        <span v-if="isTabDropAt(tabs.length)" class="tab-drop-line" aria-hidden="true"></span>
      </div>
      <m3e-icon-button v-if="hasTabsOverflow" class="tabs-scroll-btn" variant="standard" width="narrow" size="extra-small"
        :disabled="!canTabsScrollRight" :title="t('tabScrollRight')" @click="scrollTabs(1)">
        <span class="material-symbols-rounded">keyboard_double_arrow_right</span>
      </m3e-icon-button>
      <m3e-icon-button v-if="canSplitWorkspace" class="group-split-btn" :class="{ 'is-unfocused': !focused }" variant="standard" width="narrow"
        size="extra-small" :title="activeSplit.title" @click="emit('split-group', activeSplit.orientation, activeSplit.position)">
        <span :key="activeSplit.icon" class="material-symbols-rounded split-icon">{{ activeSplit.icon }}</span>
      </m3e-icon-button>
    </div>

    <Transition name="drop-preview">
      <div v-if="dropEdge" class="tab-drop-edge" :class="`edge-${dropEdge}`" :style="dropEdgeStyle" aria-hidden="true"></div>
    </Transition>

    <Teleport to="body">
      <div v-if="tabDrag.active && tabDrag.fromGroupId === groupId" class="tab-drag-ghost"
        :style="{ left: `${tabDrag.x + 14}px`, top: `${tabDrag.y + 14}px` }">
        {{ tabDrag.label }}
      </div>
    </Teleport>

    <!-- Empty Editor State -->
    <div v-if="!activeTab" class="empty-editor-view" @contextmenu.prevent="e => emit('contextmenu-editor', e)">
      <div class="empty-editor-content">
        <span class="material-symbols-rounded empty-editor-icon">code</span>
        <h2>{{ t('welcomeTitle') }}</h2>
        <p>{{ t('welcomeSubtitle') }}</p>
      </div>
    </div>

    <!-- Active Code Editor View -->
    <div v-else class="active-editor-view">
      <div class="editor-focus-ring" :class="{ 'is-visible': focused }" aria-hidden="true"></div>
      <!-- 超大文件：只加载了前缀，按只读打开；剩余内容可以分块续读 -->
      <div v-if="activeTab.readOnly" class="readonly-banner">
        <span class="material-symbols-rounded">lock</span>
        <span class="readonly-text">{{ largeFileNotice }}</span>
        <m3e-button v-if="canLoadRemaining" variant="text" size="extra-small"
          @click="loadRemainingContent">{{ t('largeFileLoadRest') }}</m3e-button>
      </div>
      <!-- Floating Find & Replace Widget Bar -->
      <div v-if="showFindBar" class="find-replace-widget">
        <div class="find-row">
          <m3e-search-bar class="find-search-bar">
            <span slot="leading" class="material-symbols-rounded">search</span>
            <input slot="input" ref="findInputRef" v-model="findText" :placeholder="t('findPlaceholder')"
              @keydown.enter.prevent="handleFindNext" @keydown.esc="closeFindBar" @blur="onFindInputBlur" />
          </m3e-search-bar>
          <m3e-badge v-if="findText" size="medium" class="find-badge">
            {{ matchIndices.length > 0 ? currentMatchNum + '/' + matchIndices.length : t('noMatches') }}
          </m3e-badge>
          <m3e-icon-button size="extra-small" :title="t('findPrevTitle')" @click="handleFindPrev">
            <span class="material-symbols-rounded">keyboard_arrow_up</span>
          </m3e-icon-button>
          <m3e-icon-button size="extra-small" :title="t('findNextTitle')" @click="handleFindNext">
            <span class="material-symbols-rounded">keyboard_arrow_down</span>
          </m3e-icon-button>
          <m3e-icon-button size="extra-small" :title="t('closeTitle')" @click="closeFindBar">
            <span class="material-symbols-rounded">close</span>
          </m3e-icon-button>
        </div>
        <div v-if="showReplaceBar" class="replace-row">
          <m3e-search-bar class="find-search-bar">
            <span slot="leading" class="material-symbols-rounded">find_replace</span>
            <input slot="input" v-model="replaceText" :placeholder="t('replacePlaceholder')"
              @keydown.enter.prevent="handleReplaceOne" @keydown.esc="closeFindBar" @blur="onFindInputBlur" />
          </m3e-search-bar>

          <m3e-button class="replace-btn" variant="tonal" size="extra-small" :disabled="isExecuting"
            :title="`${t('runCode')} (Ctrl+Enter)`" @click="handleReplaceOne">
            <span slot="icon" class="material-symbols-rounded">{{ isExecuting ? 'sync' : 'check' }}</span>
            {{ t('replaceBtn') }}
          </m3e-button>
          <m3e-button class="replace-btn" variant="text" size="extra-small" :disabled="isExecuting"
            :title="`${t('runCode')} (Ctrl+Enter)`" @click="handleReplaceAll">
            <span slot="icon" class="material-symbols-rounded">{{ isExecuting ? 'sync' : 'done_all' }}</span>
            {{ t('replaceAllBtn') }}
          </m3e-button>
        </div>
        <div v-if="findText && otherFileMatches.count > 0" class="other-files-row">
          <span class="other-files-label">{{ tf('otherFilesMatches', { count: otherFileMatches.count }) }}</span>
          <m3e-button size="extra-small" variant="text" :disabled="!otherFileMatches.first" @click="jumpToOtherFile">
            <span slot="icon" class="material-symbols-rounded">arrow_forward</span>
            {{ t('jump') }}
          </m3e-button>
        </div>
      </div>

      <!-- Code Textarea & Line Numbers Area -->
      <div class="editor-workspace-body" :class="`theme-${codeTheme || config.codeTheme || 'github-dark'}`"
        @contextmenu.prevent="e => emit('contextmenu-editor', e)">
        <!-- Line Numbers Column（主题类同时挂在自身：背景/文字直接跟随代码主题，不依赖父级继承） -->
        <div ref="lineNumbersRef" class="line-numbers-column" :class="`theme-${codeTheme || config.codeTheme || 'github-dark'}`"
          :style="{ fontSize: `${config.fontSize || 15}px`, width: lineNumberColumnWidth }">
          <div v-if="overlayWindow.topPad" class="ln-spacer" :style="{ height: `${overlayWindow.topPad}px` }"
            aria-hidden="true"></div>
          <div v-for="n in visibleLineNumbers" :key="n" class="line-num" :class="{
            'active-line-num': n === cursorLine,
            'matched-line-num': matchedLineNumbers.has(n) && n !== currentMatchedLineNumber,
            'current-matched-line-num': n === currentMatchedLineNumber,
            'line-has-error': severityByLine.get(n) === 'error',
            'line-has-warning': severityByLine.get(n) === 'warning'
          }" :title="lineHint(n) || undefined" @mousedown="startLineSelect($event, n)">
            {{ n }}
          </div>
          <div v-if="overlayWindow.bottomPad" class="ln-spacer" :style="{ height: `${overlayWindow.bottomPad}px` }"
            aria-hidden="true"></div>
        </div>

        <!-- Textarea Code Area -->
        <div ref="codeAreaRef" class="code-area-wrapper">
          <div ref="codeScrollRef" class="code-scroll-view" @scroll="handleHorizontalScroll">
            <div class="code-scroll-content" :style="scrollContentStyle">
              <pre ref="codeHighlightRef" class="code-highlight-overlay" aria-hidden="true" :style="{ fontSize: `${config.fontSize || 15}px`, tabSize: config.tabSize || 4 }"><code class="hljs" :style="overlayCodeStyle" v-html="overlayMarkup"></code></pre>
              <pre ref="warningRef" class="warning-overlay" aria-hidden="true" :style="{ fontSize: `${config.fontSize || 15}px`, tabSize: config.tabSize || 4 }"><code :style="overlayCodeStyle" v-html="warningMarkup"></code></pre>
              <textarea ref="textareaRef" :value="activeTab.content" wrap="off" class="code-textarea"
                :readonly="!!activeTab.readOnly"
                :style="{ fontSize: `${config.fontSize || 15}px`, tabSize: config.tabSize || 4 }" spellcheck="false"
                autocomplete="off" autocorrect="off" autocapitalize="off" @input="handleInput" @keydown="handleKeyDown"
                @scroll="handleScroll" @wheel="handleWheelZoom" @click="updateCursorPosition" @keyup="updateCursorPosition"
                @blur="closeCompletions" @mousemove="handleTextareaMousemove" @mouseleave="hideHoverTooltip"></textarea>
            </div>
          </div>

          <!-- 代码悬停用法提示（VS Code hover 风格）：悬停关键字/函数/模块名显示简略用法 -->
          <CodeUsageTooltip :visible="hoverTooltip.visible" :syntax="hoverTooltip.syntax"
            :description="hoverTooltip.description" :x="hoverTooltip.x" :y="hoverTooltip.y"
            :font-size="config?.fontSize || 15" />

          <!-- Code Completion Popup -->
          <div v-if="completionVisible && completionItems.length > 0" class="completion-popup"
            :style="{ left: `${completionPos.left}px`, top: `${completionPos.top}px` }" @mousedown.prevent>
            <div ref="completionListRef" class="completion-list">
              <div v-for="(item, idx) in completionItems" :key="item.label + idx" class="completion-item"
                :class="{ 'is-active': idx === completionIndex }" :ref="(el) => setActiveItemRef(el, idx)"
                @mouseenter="completionIndex = idx" @mousedown.prevent.stop="completionIndex = idx; acceptCompletion()"
                :title="item.usage || item.detail">
                <span class="completion-kind">{{ kindLabel(item.kind) }}</span>
                <span class="completion-label">{{ item.label }}</span>
                <span class="completion-detail">{{ item.detail }}</span>
              </div>
            </div>
            <div class="completion-footer">
              <kbd>Enter</kbd><span>{{ t('completionConfirm') }}</span>
              <span class="footer-sep">·</span>
              <kbd>Ctrl+Space</kbd><span>{{ t('completionInvoke') }}</span>
            </div>
          </div>

          <!-- VS Code 风格自定义滚动条（原生滚动条隐藏后由 JS 驱动位置与尺寸） -->
          <div ref="vScrollbarRef" class="custom-scrollbar vertical"
            @pointerdown="startScrollDrag($event, 'vertical')">
            <div ref="vScrollThumbRef" class="custom-scrollbar-thumb"></div>
          </div>
          <div ref="hScrollbarRef" class="custom-scrollbar horizontal"
            @pointerdown="startScrollDrag($event, 'horizontal')">
            <div ref="hScrollThumbRef" class="custom-scrollbar-thumb"></div>
          </div>
        </div>

      </div>
    </div>
  </div>
</template>

<style scoped>
.code-editor-container {
  position: relative;
  flex: 1;
  display: flex;
  flex-direction: column;
  height: 100%;
  background-color: var(--surface-color);
  min-width: 0;
  min-height: 0;
  overflow: hidden;
  border-radius: 12px;
  animation: editor-group-in var(--motion-effects) both;
}

@keyframes editor-group-in {
  from { opacity: 0.55; transform: scale(0.992); }
  to { opacity: 1; transform: scale(1); }
}

.tab-drop-line {
  position: relative;
  z-index: 5;
  flex: none;
  width: 2px;
  height: 24px;
  align-self: center;
  border-radius: 9999px;
  background-color: var(--secondary);
  animation: tab-drop-line-in var(--motion-effects-fast) both;
}

@keyframes tab-drop-line-in {
  from { opacity: 0; transform: scaleY(0.35); }
  to { opacity: 1; transform: scaleY(1); }
}

.editor-tab-item.is-dragging {
  opacity: 0.45;
}

.tab-drop-edge {
  position: absolute;
  z-index: 30;
  pointer-events: none;
  background-color: color-mix(in srgb, var(--secondary) 14%, transparent);
  border-radius: 12px;
  transform-origin: center;
  transition:
    left var(--motion-effects-fast),
    top var(--motion-effects-fast),
    width var(--motion-effects-fast),
    height var(--motion-effects-fast),
    border-radius var(--motion-effects-fast);
}

.drop-preview-enter-active,
.drop-preview-leave-active {
  transition:
    opacity var(--motion-effects-fast),
    transform var(--motion-effects-fast),
    left var(--motion-effects-fast),
    top var(--motion-effects-fast),
    width var(--motion-effects-fast),
    height var(--motion-effects-fast);
}

.drop-preview-enter-from,
.drop-preview-leave-to {
  opacity: 0;
  transform: scale(0.96);
}

.tab-drag-ghost {
  position: fixed;
  z-index: 99999;
  max-width: 220px;
  padding: 6px 12px;
  border-radius: 8px;
  background-color: var(--surface-container-high);
  color: var(--text-color);
  box-shadow: 0 4px 12px color-mix(in srgb, var(--md-sys-color-shadow) 24%, transparent);
  font-size: 0.8125rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  pointer-events: none;
  animation: tab-drag-ghost-in var(--motion-effects-fast) both;
}

@keyframes tab-drag-ghost-in {
  from { opacity: 0; transform: translateY(2px) scale(0.94); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}

/* 标签条外框：承载两侧滚动按钮与内部可横向滚动的标签列表 */
.editor-tabs-wrap {
  display: flex;
  align-items: center;
  margin: 0 0.2rem;
  padding: 4px 4px 0 2px;
  background-color: var(--surface-color);
  user-select: none;
  flex-shrink: 0;
}

.tabs-scroll-btn,
.group-split-btn {
  flex-shrink: 0;
}

.tabs-scroll-btn {
  --m3e-icon-button-extra-small-icon-size: 16px;
  --m3e-icon-button-extra-small-container-height: 26px;
  --m3e-icon-button-extra-small-narrow-leading-space: 3px;
  --m3e-icon-button-extra-small-narrow-trailing-space: 3px;
}

.group-split-btn {
  margin-left: 2px;
  animation: split-btn-in var(--motion-effects-fast) both;
}

@keyframes split-btn-in {
  from { opacity: 0; transform: scale(0.8); }
  to { opacity: 1; transform: scale(1); }
}

.split-icon {
  animation: split-icon-in var(--motion-effects-fast) both;
}

@keyframes split-icon-in {
  from { opacity: 0; transform: scale(0.7) rotate(-12deg); }
  to { opacity: 1; transform: scale(1) rotate(0); }
}

.group-split-btn.is-unfocused {
  --m3e-standard-icon-button-icon-color: color-mix(in srgb, var(--text-tertiary) 55%, transparent);
  --m3e-standard-icon-button-hover-icon-color: var(--text-color);
  --m3e-standard-icon-button-focus-icon-color: var(--text-color);
}

.editor-tabs-bar {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: flex-end;
  gap: 2px;
  overflow-x: auto;
  /* 滚动条隐藏：溢出状态由两侧按钮的禁用态表达 */
  scrollbar-width: none;
}

.editor-tabs-bar::-webkit-scrollbar {
  display: none;
}

.editor-tab-item {
  display: flex;
  align-items: center;
  flex: 0 0 auto;
  gap: 4px;
  height: 32px;
  max-width: 280px;
  padding: 0 8px;
  border-radius: 8px 8px 0 0;
  background-color: transparent;
  border: none;
  color: var(--text-tertiary);
  font-size: 0.8125rem;
  cursor: pointer;
  /* 触摸拖拽排序：浏览器不能把横向手势判成标签条滚动，否则中途 pointercancel；
     代价是标签条在触摸下不能滑动，溢出时用两侧按钮滚动 */
  touch-action: none;
  transition: background-color var(--motion-effects-fast), color var(--motion-effects-fast);
  animation: tab-item-in var(--motion-effects-fast) both;
}

@keyframes tab-item-in {
  from { opacity: 0; transform: translateY(3px) scale(0.98); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}

.editor-tab-item:hover {
  background-color: color-mix(in srgb, var(--text-color) 8%, transparent);
  color: var(--text-color);
}

.editor-tab-item.is-active {
  color: var(--secondary);
  background-color: var(--secondary-container);
  font-weight: 600;
}

.tab-icon {
  font-size: 15px;
  letter-spacing: -2px;
}

.tab-name {
  flex: 1;
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* 右侧固定槽位：宽度恒定，圆点与关闭按钮互换时不推动文件名；尽量压缩，给文件名留空间 */
.tab-action-slot {
  flex-shrink: 0;
  width: 22px;
  height: 22px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.tab-action-slot .tab-close-btn {
  --m3e-icon-button-extra-small-container-height: 22px;
  --m3e-icon-button-extra-small-icon-size: 14px;
  --m3e-icon-button-extra-small-narrow-leading-space: 0px;
  --m3e-icon-button-extra-small-narrow-trailing-space: 0px;
}

.dirty-dot {
  width: 8px;
  height: 8px;
  border-radius: 9999px;
  background-color: var(--accent-amber-text);
}

/* 默认显示圆点（干净时该格为空）；悬停时圆点让位给关闭按钮 —— 与 VS Code 一致 */
.tab-action-slot .tab-close-btn {
  display: none;
}

.editor-tab-item:hover .tab-close-btn,
.editor-tab-item:focus-visible .tab-close-btn {
  display: inline-flex;
}

/* 触摸没有 hover：活动标签在没有未保存标记时直接露出关闭按钮，否则触控下关不掉标签 */
.editor-tab-item.is-active:not(:has(.dirty-dot)) .tab-close-btn {
  display: inline-flex;
}

.editor-tab-item:hover .dirty-dot,
.editor-tab-item:focus-visible .dirty-dot {
  display: none;
}

/* Empty View */
.empty-editor-view {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-tertiary);
  min-height: 0;
  overflow: hidden;
  background-color: var(--surface-2);
  border-radius: 0;
}

.empty-editor-content {
  text-align: center;
  max-width: 400px;
  padding: 2rem;
}

.empty-editor-icon {
  font-size: 3rem;
  color: var(--text-tertiary);
  margin-bottom: 0.75rem;
}

.empty-editor-content h2 {
  font-size: 1.25rem;
  color: var(--text-color);
  margin-bottom: 0.5rem;
}

.empty-editor-content p {
  font-size: 0.875rem;
  margin-bottom: 1.5rem;
}

kbd {
  background-color: var(--surface-variant);
  border: 1px solid var(--border-color-muted);
  border-radius: 4px;
  padding: 2px 6px;
  font-family: var(--font-mono);
  font-size: 0.75rem;
}

/* Active Editor Workspace */
.active-editor-view {
  position: relative;
  flex: 1;
  display: flex;
  flex-direction: column;
  min-height: 0;
  border-radius: 1rem;
}

.editor-focus-ring {
  position: absolute;
  inset: 0;
  /* 只压在本面板内容之上（textarea 2、滚动条 5）；必须低于状态栏(8)及其通知浮层，
     否则焦点框会盖住状态栏弹出的面板与 toast */
  z-index: 7;
  box-sizing: border-box;
  border: 2px solid var(--secondary);
  /* 与终端焦点框一致：贴在父容器上，跟随卡片 16px 圆角 */
  border-radius: 1rem;
  opacity: 0;
  pointer-events: none;
  transition: opacity var(--motion-effects-fast);
}

.editor-focus-ring.is-visible {
  opacity: 1;
}

/* Editor Workspace Body */
.editor-workspace-body {
  flex: 1;
  display: flex;
  min-height: 0;
  min-width: 0;
  background-color: var(--bg-color);
  position: relative;
  overflow: hidden;
  contain: size;
  border-radius: 1rem;
}

.line-numbers-column {
  width: 48px;
  font-family: var(--font-mono);
  text-align: right;
  padding: 12px 0 12px 0;
  user-select: none;
  overflow: hidden;
  line-height: 1.5;
  flex-shrink: 0;
  box-sizing: border-box;
}

/* 行号列主题兜底（类挂在行号列自身）：index.css 全局 .theme-* 规则为主（!important 优先），
   此处 scoped 规则保证即使全局样式未注入/被缓存拦截，行号列背景与行号文字
   也始终跟随代码主题，不会回退到应用底色（--bg-color）。两者同值，互不冲突。 */
.line-numbers-column.theme-github-dark { background-color: #0d1117; color: #c9d1d9; }
.line-numbers-column.theme-monokai { background-color: #272822; color: #f8f8f2; }
.line-numbers-column.theme-one-dark { background-color: #282c34; color: #abb2bf; }
.line-numbers-column.theme-vs-code { background-color: #1e1e1e; color: #d4d4d4; }
.line-numbers-column.theme-github-light { background-color: #ffffff; color: #24292e; }
.line-numbers-column.theme-one-light { background-color: #fafafa; color: #383a42; }
.line-numbers-column.theme-vs-code-light { background-color: #ffffff; color: #000000; }
.line-numbers-column.theme-solarized-light { background-color: #fdf6e3; color: #657b83; }

.line-num {
  height: 1.5em;
  line-height: 1.5;
  padding-right: 0.5rem;
  border-radius: 4px;
  cursor: pointer; /* 点一下选整行 */
  transition: background-color var(--motion-effects-fast), color var(--motion-effects-fast);
  opacity: 0.5;
}

.active-line-num {
  opacity: 1;
  font-weight: 700;
}

.matched-line-num {
  background-color: color-mix(in srgb, var(--tertiary-container) 30%, transparent) !important;
  color: var(--tertiary) !important;
  font-weight: 700;
}

.current-matched-line-num {
  background-color: var(--tertiary-container) !important;
  color: var(--tertiary) !important;
  font-weight: 700;
}

.code-area-wrapper {
  flex: 1;
  min-width: 0;
  position: relative;
  height: 100%;
  overflow: hidden;
  background-color: var(--bg-color);
}

/* 横向滚动容器：隐藏原生滚动条，由自绘横向滚动条驱动；纵向仍由内部 textarea 自己滚 */
.code-scroll-view {
  position: absolute;
  inset: 0;
  overflow-x: auto;
  overflow-y: hidden;
  scrollbar-width: none;
}

.code-scroll-view::-webkit-scrollbar {
  display: none;
}

/* 内容层按最长行撑宽（--code-content-width 由脚本测量后写在内联 style 上），
   正文与高亮层/警告层同层，横向一起移动 */
.code-scroll-content {
  position: relative;
  height: 100%;
  min-width: 100%;
  width: 100%;
}

/* Floating Find & Replace Widget */
.find-replace-widget {
  position: absolute;
  top: 48px;
  right: 24px;
  background-color: var(--surface-container);
  border-radius: 16px;
  /* M3 Level 2 elevation：umbra / penumbra / ambient 三层，替代单层大模糊阴影 */
  box-shadow:
    color-mix(in srgb, var(--md-sys-color-shadow) 20%, transparent) 0px 3px 3px -2px,
    color-mix(in srgb, var(--md-sys-color-shadow) 14%, transparent) 0px 3px 4px 0px,
    color-mix(in srgb, var(--md-sys-color-shadow) 12%, transparent) 0px 1px 8px 0px;
  padding: 10px 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  z-index: 50;
}

.find-row,
.replace-row {
  display: flex;
  align-items: center;
  gap: 6px;
}

.find-search-bar {
  flex: 1;
  min-width: 140px;
}

.find-badge {
  flex-shrink: 0;
  /* 徽标默认是错误红（Material 里 badge 的默认语义色）；查找/替换计数不是错误状态，
     改用 tertiary 色系（容器 tertiary-container + 文字 on-tertiary-container） */
  --m3e-badge-container-color: var(--md-sys-color-tertiary-container);
  --m3e-badge-color: var(--md-sys-color-on-tertiary-container);
}

.replace-btn {
  flex-shrink: 0;
}

.code-highlight-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  margin: 0;
  padding: 12px 120px 12px 12px;
  font-family: var(--font-mono);
  line-height: 1.5;
  tab-size: 4;
  white-space: pre;
  word-break: normal;
  word-wrap: normal;
  overflow-wrap: normal;
  overflow: hidden;
  pointer-events: none;
  background: transparent;
  box-sizing: border-box;
}

.code-highlight-overlay code.hljs {
  padding: 0;
  padding-right: 120px;
  background: transparent;
  color: inherit;
  font-family: var(--font-mono);
  font-size: inherit;
  line-height: inherit;
  white-space: pre;
  word-break: normal;
  word-wrap: normal;
  overflow-wrap: normal;
  display: inline-block;
  width: max-content;
  min-width: calc(100% + 120px);
}

.code-textarea {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  padding: 12px 120px 12px 12px;
  border: none;
  outline: none;
  resize: none;
  background-color: transparent;
  color: transparent;
  caret-color: var(--text-color);
  font-family: var(--font-mono);
  line-height: 1.5;
  white-space: pre;
  word-break: normal;
  word-wrap: normal;
  overflow-wrap: normal;
  overflow-x: hidden;
  overflow-y: auto;
  tab-size: 4;
  box-sizing: border-box;
  z-index: 2;
  /* 隐藏原生滚动条（自绘条接管）：标准通道 + webkit 伪元素双保险，
     WebView2 中两者至少一个生效，确保原生条不显示 */
  scrollbar-width: none;
}

.code-textarea::-webkit-scrollbar {
  display: none;
}

.code-textarea::selection {
  /* 文字保持透明，只让选区底色叠在语法高亮层上，避免黑字盖掉语法色 */
  color: transparent;
  background-color: color-mix(in srgb, var(--primary) 30%, transparent);
}

/* 代码主题与应用主题独立：选区颜色跟随代码主题的蓝，而不是应用 primary */
.theme-github-dark .code-textarea::selection {
  background-color: color-mix(in srgb, #58a6ff 32%, transparent);
}

.theme-github-light .code-textarea::selection {
  background-color: color-mix(in srgb, #0969da 28%, transparent);
}

/* ---- VS Code 风格自定义滚动条 ---- */
/* 默认透明（鼠标不在区域内且未滚动时隐藏）；滚动中（is-visible，JS 防抖）或
   悬停时显示；thumb 背景 color-mix 30% = 显示态视觉透明度 0.3，hover 提亮 */
.custom-scrollbar {
  position: absolute;
  z-index: 5;
  border-radius: 9999px;
  opacity: 0;
  /* 触点拖动滚动条时不触发文本区的滚动手势 */
  touch-action: none;
  transition: opacity var(--motion-effects);
  pointer-events: none;
}

/* 默认 10px；hover / 拖拽时加宽到 14px 方便抓取（垂直条右缘不动向左扩，
   水平条底缘不动向上扩，不遮文字：textarea 底部 padding 12px）。
   层级高于分栏把手(6)：把手命中区压进代码区时，滚动条优先响应 */
.custom-scrollbar {
  z-index: 7;
}

.custom-scrollbar.vertical {
  right: 0;
  /* 上下各让出 16px（卡片圆角半径），thumb 滑到两端也不会被圆角弧裁掉 */
  top: 16px;
  bottom: 16px;
  width: 8px;
  transition: opacity var(--motion-effects), width var(--motion-spatial-fast);
}

.custom-scrollbar.vertical:hover,
.custom-scrollbar.vertical.is-dragging {
  width: 12px;
}

.custom-scrollbar.horizontal {
  /* 左右各让出 16px（卡片圆角半径）：滚回最左/最右时 thumb 端头不再与圆角弧相交 */
  left: 16px;
  right: 16px;
  bottom: 0;
  height: 8px;
  transition: opacity var(--motion-effects), height var(--motion-spatial-fast);
}

.custom-scrollbar.horizontal:hover,
.custom-scrollbar.horizontal.is-dragging {
  height: 12px;
}

.custom-scrollbar-thumb {
  position: absolute;
  width: 100%;
  height: 100%;
  border-radius: 9999px;
  background: color-mix(in srgb, var(--outline) 30%, transparent);
  transition: all var(--motion-effects);
}

/* 显示状态：滚动中 / 拖拽中 / 悬停 */
.custom-scrollbar.is-visible,
.custom-scrollbar.is-dragging,
.code-area-wrapper:hover .custom-scrollbar {
  opacity: 1;
  pointer-events: auto;
}

.code-area-wrapper:hover .custom-scrollbar-thumb {
  background: color-mix(in srgb, var(--outline) 50%, transparent);
}

/* Code Completion Popup */
.completion-popup {
  position: absolute;
  z-index: 60;
  display: flex;
  flex-direction: column;
  min-width: 280px;
  max-width: 420px;
  background-color: var(--surface-color);
  border: 1px solid var(--border-color-muted);
  border-radius: 12px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.22);
  padding: 4px;
  font-size: 0.8125rem;
}

.completion-list {
  max-height: 240px;
  overflow-y: auto;
  /* 全局滚动条默认透明、悬停才显形；补全弹层里需要始终可见 */
  scrollbar-color: color-mix(in srgb, var(--outline) 45%, transparent) transparent;
}

.completion-list::-webkit-scrollbar {
  width: 8px;
}

.completion-list::-webkit-scrollbar-thumb {
  background-color: color-mix(in srgb, var(--outline) 45%, transparent);
  border-radius: 9999px;
}

.completion-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 10px;
  border-radius: 8px;
  cursor: pointer;
  color: var(--text-color);
  white-space: nowrap;
}

.completion-item:hover:not(.is-active) {
  background-color: var(--surface-variant);
}

.completion-item.is-active {
  background-color: var(--primary-container);
  color: var(--on-primary-container);
}

.completion-kind {
  flex-shrink: 0;
  font-size: 0.625rem;
  font-weight: 700;
  padding: 1px 6px;
  border-radius: 999px;
  background-color: var(--surface-variant);
  color: var(--text-secondary);
}

.completion-label {
  flex: 1;
  min-width: 0;
  font-family: var(--font-mono);
  overflow: hidden;
  text-overflow: ellipsis;
}

.completion-detail {
  flex-shrink: 0;
  font-size: 0.6875rem;
  color: var(--text-tertiary);
}

.completion-footer {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 5px 10px;
  margin-top: 2px;
  font-size: 0.6875rem;
  color: var(--text-tertiary);
}

.completion-footer kbd {
  font-family: var(--font-mono);
  font-size: 0.625rem;
  padding: 1px 5px;
  border-radius: 4px;
  background-color: var(--surface-variant);
  border: 1px solid var(--border-color-muted);
  color: var(--text-secondary);
}

.completion-footer .footer-sep {
  opacity: 0.6;
  margin: 0 2px;
}

/* 任务8：非字符串内中文标点 / 多余括号的红色细下划线装饰层（与高亮覆盖层同盒模型，滚动同步） */
.warning-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  margin: 0;
  padding: 12px 120px 12px 12px;
  font-family: var(--font-mono);
  line-height: 1.5;
  tab-size: 4;
  white-space: pre;
  word-break: normal;
  word-wrap: normal;
  overflow-wrap: normal;
  overflow: hidden;
  pointer-events: none;
  background: transparent;
  box-sizing: border-box;
  z-index: 1;
}

.warning-overlay code {
  padding: 0;
  padding-right: 120px;
  background: transparent;
  font-family: var(--font-mono);
  font-size: inherit;
  line-height: inherit;
  white-space: pre;
  display: inline-block;
  width: max-content;
  min-width: calc(100% + 120px);
  color: transparent;
  -webkit-text-fill-color: transparent;
}

/* 诊断下划线：只画线，不覆盖高亮层文字 */
:deep(.diag-mark) {
  color: transparent;
  -webkit-text-fill-color: transparent;
  text-decoration-line: underline;
  text-decoration-style: wavy;
  text-decoration-thickness: 1.2px;
  text-underline-offset: 3px;
}

:deep(.diag-mark.diag-error) {
  text-decoration-color: #f87171;
}

:deep(.diag-mark.diag-warning) {
  text-decoration-color: #fbbf24;
}

.line-num.line-has-error {
  color: #f87171;
  opacity: 0.95;
}

.line-num.line-has-warning {
  color: #fbbf24;
  opacity: 0.9;
}

/* 任务5：查找栏下方其它文件匹配行 */
.other-files-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 2px 2px 0;
  font-size: 0.75rem;
  color: var(--text-secondary);
}

.other-files-label {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* 任务3：让 hljs 已识别的方法调用 / 装饰器 / 类型注解着色更醒目（不换内核） */
.code-highlight-overlay .hljs-title.function_{
  font-weight: 600;
}
.code-highlight-overlay .hljs-decorator,
.code-highlight-overlay .hljs-meta {
  opacity: 1;
}

@media (prefers-reduced-motion: reduce) {
  .code-editor-container,
  .editor-tab-item,
  .group-split-btn,
  .tab-drop-line,
  .tab-drag-ghost,
  .split-icon {
    animation: none;
  }
  .drop-preview-enter-active,
  .drop-preview-leave-active {
    transition: none;
  }
  .tab-drop-edge {
    transition: none;
  }
}
/* 视口渲染用的行块：高度按行数固定，屏幕外的行不进 DOM */
.hl-block {
  white-space: pre;
  overflow: hidden;
}

.hl-spacer,
.ln-spacer {
  flex: none;
  pointer-events: none;
}

/* 超大文件只读横幅 */
.readonly-banner {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 4px 12px;
  margin: 0 0 2px 0;
  border-radius: 12px;
  background-color: var(--surface-container-high, var(--surface-variant));
  color: var(--text-secondary);
  font-size: 0.75rem;
}

.readonly-banner .material-symbols-rounded {
  font-size: 16px;
  flex: none;
}

.readonly-text {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
