<script setup lang="ts">
import { ref, computed, watch, nextTick, onMounted, onUnmounted } from 'vue';
import { ConsoleOutput, AppConfig } from '../types';
import { nativePython } from '../utils/nativePython';
import { pythonRunner } from '../utils/pythonRunner';
import { paneScroller, watchPaneScroll, whenPaneScroller } from '../utils/contentPane';
import { toDisplayLines, displayTextOf } from '../utils/consoleLines';
import { semanticClassOf, isCollapsible, isImage } from '../utils/consoleView';
import { useReplInput } from '../utils/replInput';
import { useI18n } from '../utils/i18n';
import { uid } from '../utils/id';

const props = defineProps<{
  config?: AppConfig;
  logs?: ConsoleOutput[];
  codeTheme?: string; // 已解析的代码主题（'system' 由 App.vue 映射为具体主题）
}>();

const emit = defineEmits<{
  (e: 'add-log', output: ConsoleOutput): void;
  (e: 'clear-logs'): void;
  (e: 'add-console-output', output: ConsoleOutput): void;
  (e: 'contextmenu-terminal', event: MouseEvent): void;
}>();

const { t, tf } = useI18n();

// 欢迎语按真实引擎动态生成（L-11 修复）：演示模式 / 本机 Python / Pyodide 各有对应文案
const replWelcome = computed(() => {
  if (props.config?.demoMode) {
    return t('replWelcomeDemo');
  }
  const label = nativePython.statusLabel.value;
  if (label && label !== 'Pyodide') {
    return tf('replWelcomeLocal', { label });
  }
  const version = pythonRunner.pyodideVersion.value;
  if (version) {
    return tf('replWelcomePyodideVersioned', { version });
  }
  return t('replWelcomePyodide');
});

const consoleContainerRef = ref<HTMLDivElement | null>(null);
const replInputRef = ref<HTMLInputElement | null>(null);
const promptRowRef = ref<HTMLDivElement | null>(null);

// 点击 REPL 里的图表放大查看（null = 未打开）
const previewImage = ref<string | null>(null);

// 会话记录由 App 持有（props.logs），切换页面不丢失；应用重启后由 App 内存态自动清空
const logs = computed<ConsoleOutput[]>(() => props.logs || []);

// FR-4.5：完整 traceback 默认折叠，点击展开/收起（摘要行始终可见）
const expandedLogs = ref<Set<string>>(new Set());
const toggleLogDetail = (id: string) => {
  if (expandedLogs.value.has(id)) expandedLogs.value.delete(id);
  else expandedLogs.value.add(id);
};

// 用户是否滚离底部：贴底时新输出自动滚到底部，滚离后不打断阅读/选区
const userScrolledAway = ref(false);

const onBodyScroll = () => {
  const sc = paneScroller(consoleContainerRef.value);
  if (!sc) return;
  userScrolledAway.value = sc.scrollHeight - sc.scrollTop - sc.clientHeight >= 40;
};

const scrollReplToBottom = () => {
  if (userScrolledAway.value) return;
  const sc = paneScroller(consoleContainerRef.value);
  if (!sc) return;
  sc.scrollTop = sc.scrollHeight;
};

// 聚焦/输入时确保提示行可见（终端行为：键入时提示符始终在视野内）。
// 用自身滚动容器滚到底：scrollIntoView 会连带滚动所有可滚动祖先，
// 把整个 REPL 视图顶上去（同上，overflow:hidden 的容器照样会被滚）
const ensurePromptVisible = () => {
  nextTick(() => {
    const sc = paneScroller(consoleContainerRef.value);
    const row = promptRowRef.value;
    if (!sc || !row) return;
    sc.scrollTop += row.getBoundingClientRect().bottom - sc.getBoundingClientRect().bottom;
  });
};

const emitReplLog = (type: ConsoleOutput['type'], text: string) => {
  const out: ConsoleOutput = { id: uid(), type, text, timestamp: new Date().toLocaleTimeString() };
  emit('add-log', out);
  emit('add-console-output', out);
};

// 显示行：同一行的多次到达合并成一行（未结束的行也照常显示，光标不在 REPL 提示行上）
const displayLines = computed(() => toDisplayLines(logs.value));

// 输入模型（历史、多行续行 FR-4.4、粘贴多行、回车执行）与输出终端共用。
// stateKey 让切到别的页面再回来时草稿、历史与未完成的语块仍在。
const {
  input: inputCommand,
  isContinuation,
  handleEnter: handlePromptEnter,
  handleKeyDown,
  handleInput,
  handlePaste,
} = useReplInput({
  onLog: emitReplLog,
  onOutput: (out) => {
    emit('add-log', out);
    emit('add-console-output', out);
  },
  onClear: () => {
    emit('clear-logs');
    userScrolledAway.value = false;
  },
  demoMode: () => props.config?.demoMode,
  stateKey: 'repl',
});

const running = computed(() => pythonRunner.isRunning.value);
const canStop = computed(() => running.value && pythonRunner.capabilities.value.interrupt !== 'none');

const inputPlaceholder = computed(() => {
  if (running.value) return t('replRunningPlaceholder');
  if (isContinuation.value) return t('replContinuationPlaceholder');
  return '';
});

const onPromptInput = () => {
  handleInput();
  ensurePromptVisible();
};

const stopRun = () => {
  if (!canStop.value) return;
  emitReplLog('system', t('replStopping'));
  void pythonRunner.stop();
};

const jumpToLatest = () => {
  userScrolledAway.value = false;
  const sc = paneScroller(consoleContainerRef.value);
  if (sc) sc.scrollTop = sc.scrollHeight;
  replInputRef.value?.focus();
};

// 点击显示区空白处聚焦输入行；点击日志文本或存在选区时不打断选中
const onBodyClick = (e: MouseEvent) => {
  const target = e.target as HTMLElement;
  if (target.closest('.repl-log-line')) return;
  if (!(window.getSelection()?.isCollapsed ?? true)) return;
  replInputRef.value?.focus();
};

// 异步输出（如流式 stdout）到达时同样按贴底规则滚动
watch(() => logs.value.length, () => nextTick(scrollReplToBottom));

// 滚动发生在 m3e-content-pane 的 shadow 内：直接监听 shadow 内滚动容器。
// 挂载时 shadow 内元素尚未渲染完成，推迟一帧再注册。
let stopWatchScroll: (() => void) | null = null;
let stopInitialScroll: (() => void) | null = null;

onMounted(() => {
  // 重新进入页面时日志还在，先贴底再聚焦；否则会停在这段历史的顶部
  stopInitialScroll = whenPaneScroller(consoleContainerRef.value, (sc) => {
    stopWatchScroll = watchPaneScroll(consoleContainerRef.value, onBodyScroll);
    sc.scrollTop = sc.scrollHeight;
  });
  replInputRef.value?.focus();
});

onUnmounted(() => {
  stopInitialScroll?.();
  stopInitialScroll = null;
  stopWatchScroll?.();
  stopWatchScroll = null;
});

const clearLogs = () => {
  emit('clear-logs');
  userScrolledAway.value = false;
};
</script>

<template>
  <div class="repl-console-container" @contextmenu.prevent="e => emit('contextmenu-terminal', e)">
    <div class="repl-header">
      <div class="repl-title">
        <span class="material-symbols-rounded">terminal</span>
        <span>{{ t('replTitle') }}</span>
      </div>
      <div class="repl-actions">
        <span v-if="running" class="repl-running">
          <span class="material-symbols-rounded repl-spinner">progress_activity</span>
          {{ t('replRunning') }}
        </span>
        <m3e-button v-if="canStop" variant="filled" size="extra-small" :title="t('stopCode')" @click="stopRun">
          <span slot="icon" class="material-symbols-rounded-fill">stop</span>
          {{ t('stopCode') }}
        </m3e-button>
        <m3e-button variant="tonal" size="extra-small" :title="t('clearTerminalTooltip')" @click="clearLogs">
          <span slot="icon" class="material-symbols-rounded">clear_all</span>
          {{ t('clearTerminal') }}
        </m3e-button>
      </div>
    </div>

    <!-- 控制台主体卡片：存放终端显示区（圆角、外边距、surface 底色都在这一层） -->
    <div class="repl-console-main">
      <!-- 终端显示区 + 行内输入提示符（终端式：直接在显示区输入）
           主题类只挂在显示区上：全局 .theme-* 规则（index.css）只会涂这一层，
           卡片框与外边距区域保持 --surface-color；滚动监听挂在 shadow 内滚动容器上 -->
      <m3e-content-pane ref="consoleContainerRef" class="repl-body"
        :class="`theme-${codeTheme || config?.codeTheme || 'github-dark'}`" @click="onBodyClick">
        <div v-if="logs.length === 0" class="repl-welcome">
          <pre>{{ replWelcome }}</pre>
        </div>

        <div v-for="line in displayLines" :key="line.key" class="repl-log-line" :class="semanticClassOf(line.out)">
          <button v-if="isCollapsible(line.out)" class="repl-detail-toggle" type="button"
            @click="toggleLogDetail(line.out.id)">
            <span class="material-symbols-rounded">{{ expandedLogs.has(line.out.id) ? 'expand_less' : 'expand_more'
            }}</span>
            <span>{{ expandedLogs.has(line.out.id) ? t('tracebackCollapse') : t('tracebackExpand') }}</span>
          </button>
          <pre v-if="!isImage(line.out)"
            v-show="!isCollapsible(line.out) || expandedLogs.has(line.out.id)">{{ displayTextOf(line) }}</pre>
          <img v-else class="repl-img" :src="line.out.image" :title="t('chartPreviewTitle')" alt="matplotlib chart"
            @click="previewImage = line.out.image ?? null" />
        </div>

        <div ref="promptRowRef" class="repl-inline-prompt">
          <span class="prompt-symbol">{{ isContinuation ? '...' : '&gt;&gt;&gt;' }}</span>
          <input ref="replInputRef" v-model="inputCommand" class="repl-inline-input" type="text"
            :placeholder="inputPlaceholder" autocomplete="off" autocapitalize="off" spellcheck="false"
            @keydown.enter.prevent="handlePromptEnter" @keydown="handleKeyDown" @focus="ensurePromptVisible"
            @input="onPromptInput" @paste="handlePaste" />
        </div>
      </m3e-content-pane>

      <button v-if="userScrolledAway" type="button" class="repl-jump-latest" :title="t('scrollToLatest')"
        @click="jumpToLatest">
        <span class="material-symbols-rounded">arrow_downward</span>
      </button>
    </div>

    <!-- 图表放大查看：与输出终端一致 -->
    <m3e-dialog class="chart-preview-dialog" :open="!!previewImage" @cancel="previewImage = null"
      @closed="previewImage = null">
      <span slot="header" class="m3e-dialog-title-row">
        <span class="m3e-dialog-title">{{ t('chartPreviewTitle') }}</span>
      </span>
      <div v-if="previewImage" class="chart-preview-stage">
        <img class="chart-preview" :src="previewImage" alt="matplotlib chart" />
      </div>
      <div slot="actions" class="chart-preview-actions">
        <m3e-button variant="filled" size="small" @click="previewImage = null">{{ t('closeTitle') }}</m3e-button>
      </div>
    </m3e-dialog>
  </div>
</template>

<style scoped>
.repl-console-container {
  flex: 1;
  display: flex;
  flex-direction: column;
  height: 100%;
  /* 主体卡片外边距区域与标题栏同为 surface 色（与工作区背景一致） */
  background-color: var(--surface-color);
  transition: background-color var(--motion-effects), color var(--motion-effects);
}

/* 主题背景/前景：index.css 的全局 .theme-* 规则负责主样式（!important 优先）；
   此处 scoped 兜底保证即使全局样式未注入/被缓存拦截，显示区也始终呈现主题色，
   不会回退到应用底色（--bg-color/--surface-color）。两者同值，互不冲突。
   背景绘制在 content-pane 的 shadow 内，须经 --m3e-content-pane-container-color 传入；
   color 为前景色，host 上直接继承给 slot 内容。 */
.repl-body.theme-github-dark {
  --m3e-content-pane-container-color: #0d1117;
  color: #c9d1d9;
}

.repl-body.theme-monokai {
  --m3e-content-pane-container-color: #272822;
  color: #f8f8f2;
}

.repl-body.theme-one-dark {
  --m3e-content-pane-container-color: #282c34;
  color: #abb2bf;
}

.repl-body.theme-vs-code {
  --m3e-content-pane-container-color: #1e1e1e;
  color: #d4d4d4;
}

.repl-body.theme-github-light {
  --m3e-content-pane-container-color: #ffffff;
  color: #24292e;
}

.repl-body.theme-one-light {
  --m3e-content-pane-container-color: #fafafa;
  color: #383a42;
}

.repl-body.theme-vs-code-light {
  --m3e-content-pane-container-color: #ffffff;
  color: #000000;
}

.repl-body.theme-solarized-light {
  --m3e-content-pane-container-color: #fdf6e3;
  color: #657b83;
}

.repl-header {
  height: 42px;
  padding: 0 16px;
  background-color: var(--surface-color);
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.repl-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 700;
  font-size: 0.875rem;
  color: var(--text-color);
}

/* 控制台主体卡片：surface 底色 + 圆角描边 + 外边距（外边距区域与标题栏同为容器 surface 底色） */
.repl-console-main {
  position: relative;
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  margin: 0 12px 12px;
  border-radius: 12px;
  background-color: var(--surface-color);
  overflow: hidden;
}

.repl-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.repl-running {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--text-secondary);
}

.repl-spinner {
  font-size: 1rem;
  animation: repl-spin 1s linear infinite;
}

@keyframes repl-spin {
  to {
    transform: rotate(360deg);
  }
}

/* 滚离底部时出现的回底入口 */
.repl-jump-latest {
  position: absolute;
  right: 16px;
  bottom: 16px;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  padding: 0;
  border: 1px solid var(--border-color-muted);
  border-radius: 50%;
  background-color: var(--surface-variant);
  color: var(--text-color);
  box-shadow: 0 2px 8px rgb(0 0 0 / 24%);
  cursor: pointer;
  transition: background-color var(--motion-effects-fast), color var(--motion-effects-fast);
}

.repl-jump-latest:hover {
  background-color: var(--secondary-container);
  color: var(--secondary);
}

.repl-jump-latest .material-symbols-rounded {
  font-size: 18px;
}

.repl-body {
  flex: 1;
  min-height: 0;
  font-size: 0.875rem;
  line-height: 1.5;
  /* m3e-content-pane 的外观由 shadow 内 .base/.scroll-container 绘制，经变量控制：
     padding 单值（右端自动扣除滚动条宽度）、圆角、背景色 */
  --m3e-content-pane-container-padding: 12px;
  /* 嵌在 12px 的 REPL 卡片内：比外圈小一档，别和外层同半径（与终端日志面板统一） */
  --m3e-content-pane-container-shape: 8px;
  -webkit-user-select: text !important;
  user-select: text !important;
}

/* 所有后代均可选中：避免拖选经过行间隙/容器时选区被 user-select:none 截断取消 */
.repl-body *,
.repl-body *::before,
.repl-body *::after {
  -webkit-user-select: text !important;
  user-select: text !important;
}

.repl-welcome {
  color: var(--text-tertiary);
  margin-bottom: 1rem;
}

.repl-welcome pre {
  margin: 0;
  font-family: inherit;
  white-space: pre-wrap;
  word-break: break-word;
}

.repl-log-line pre {
  margin: 0;
  font-family: inherit;
  white-space: pre-wrap;
  word-break: break-word;
}

.repl-detail-toggle {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 10px;
  margin: 2px 0;
  border: 1px solid var(--border-color-muted);
  border-radius: 8px;
  background: none;
  color: var(--text-secondary);
  font-family: inherit;
  font-size: 0.75rem;
  cursor: pointer;
  transition: background-color var(--motion-effects-fast), color var(--motion-effects-fast);
}

.repl-detail-toggle:hover {
  background-color: var(--surface-variant);
  color: var(--text-color);
}

.repl-detail-toggle .material-symbols-rounded {
  font-size: 1rem;
}

/* 日志语义色随代码主题深浅切换（浅色主题取深色调保证对比度；solarized 单独用其调色板）。
   system / warning 与输出终端（TerminalPanel.vue）同值，保证同一语义两端同色 */
.repl-body.theme-github-dark,
.repl-body.theme-monokai,
.repl-body.theme-one-dark,
.repl-body.theme-vs-code {
  --log-input-color: #ffd54f;
  --log-stdout-color: #81c784;
  --log-system-color: var(--secondary);
  --log-warning-color: #f59e0b;
  --log-error-color: #ffb4ab;
}

.repl-body.theme-github-light,
.repl-body.theme-one-light,
.repl-body.theme-vs-code-light,
.repl-body.theme-solarized-light {
  --log-input-color: #7d4e00;
  --log-stdout-color: #1a7f37;
  --log-system-color: var(--secondary);
  --log-warning-color: #b45309;
  --log-error-color: #ba1a1a;
}

.repl-body.theme-solarized-light {
  --log-input-color: #b58900;
  --log-stdout-color: #859900;
  --log-system-color: var(--secondary);
  --log-warning-color: #cb4b16;
  --log-error-color: #dc322f;
}

.log-input {
  color: var(--log-input-color, #ffd54f);
  font-weight: 600;
}

.log-stdout {
  color: var(--log-stdout-color, #81c784);
}

/* 与输出终端的 .log-system / .log-warning 同一套语义色 */
.log-system {
  color: var(--log-system-color, var(--secondary));
  font-weight: 600;
}

.log-warning {
  color: var(--log-warning-color, #f59e0b);
  font-weight: 600;
}

.log-error {
  color: var(--log-error-color, var(--error));
}

/* REPL 里的图表：与输出终端 .terminal-img 同一套视觉（等比缩放、白底、圆角） */
.repl-img {
  max-width: min(100%, 460px);
  max-height: 240px;
  margin: 4px 0;
  border-radius: 8px;
  background: #fff;
  cursor: zoom-in;
}

.chart-preview-dialog {
  --m3e-dialog-max-width: min(92vw, 1200px);
  --m3e-dialog-min-width: min(92vw, 1200px);
}

.chart-preview-stage {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: min(70vh, 720px);
}

.chart-preview {
  display: block;
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  border-radius: 12px;
  background: #fff;
}

.chart-preview-actions {
  display: flex;
  justify-content: flex-end;
}

/* 行内输入提示行：位于输出区末尾，随内容一起滚动 */
.repl-inline-prompt {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 4px 0;
}

.prompt-symbol {
  color: var(--secondary);
  font-weight: 700;
  font-size: 1rem;
  flex-shrink: 0;
}

.repl-inline-input {
  flex: 1;
  min-width: 0;
  background: transparent;
  border: none;
  outline: none;
  padding: 0;
  margin: 0;
  font-family: inherit;
  font-size: inherit;
  line-height: inherit;
  color: inherit;
  caret-color: var(--primary);
}

.repl-inline-input::placeholder {
  color: var(--text-tertiary);
  opacity: 0.7;
}
</style>
