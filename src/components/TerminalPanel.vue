<script setup lang="ts">
import { ref, computed, watch, nextTick, onMounted, onUnmounted } from 'vue';
import { ConsoleOutput } from '../types';
import { paneScroller, watchPaneScroll, whenPaneScroller } from '../utils/contentPane';
import { toDisplayLines, displayTextOf } from '../utils/consoleLines';
import { semanticClassOf, isCollapsible, isImage } from '../utils/consoleView';
import { useReplInput } from '../utils/replInput';
import { useI18n } from '../utils/i18n';
import { pythonRunner } from '../utils/pythonRunner';
import { uid } from '../utils/id';
import { diagnosticsCounts, diagnosticsFiles, diagnosticsState, requestJumpTo } from '../utils/diagnostics';

const props = defineProps<{
  outputs: ConsoleOutput[];
  codeTheme?: string;
  demoMode?: boolean;
}>();

const emit = defineEmits<{
  (e: 'clear'): void;
  (e: 'contextmenu-terminal', event: MouseEvent): void;
  (e: 'add-console-output', output: ConsoleOutput): void;
  (e: 'add-log', output: ConsoleOutput): void;
}>();

const { t, tf } = useI18n();

// 输出 / 问题 两个标签页；问题页由状态栏的计数按钮唤起
const activeTab = ref<'output' | 'problems'>('output');
watch(
  () => diagnosticsState.problemsSeq,
  () => {
    activeTab.value = 'problems';
  },
);

// 问题页直接按文件分组平铺：每个打开的文件一级手风琴，错误 / 警告靠行首图标区分
const problemFiles = computed(() =>
  diagnosticsFiles.value
    .map((file) => ({
      ...file,
      items: file.list.filter((item) => item.severity === 'error' || item.severity === 'warning'),
    }))
    .filter((file) => file.items.length > 0),
);

// 点击终端里的图表时放大查看（null = 未打开）
const previewImage = ref<string | null>(null);
const inputRef = ref<HTMLInputElement | null>(null);
const inputRowRef = ref<HTMLDivElement | null>(null);

// 程序正在运行（可能阻塞在 input()）：此时输入行喂给它的 stdin，其余时候就是第二个 REPL。
// 是否在等输入由门面统一派生（stdinWaiting ∨ native runActive），不再在组件里读两个 ref 猜；
// 能喂 stdin 还要求当前后端具备 stdin 能力（演示引擎从不等待输入，此条件恒假，行为不变）
const feedingProgram = () => pythonRunner.awaitingInput.value && pythonRunner.capabilities.value.stdin;

// 图片分支问能力：只有支持出图的后端（native/Pyodide）才会产生带 image 的输出，
// 演示后端不产图，此守卫恒为放行，行为不变
const canShowImages = computed(() => pythonRunner.capabilities.value.images);

const logLine = (type: ConsoleOutput['type'], text: string) => {
  const out: ConsoleOutput = { id: uid(), type, text, timestamp: new Date().toLocaleTimeString() };
  emit('add-console-output', out);
  emit('add-log', out);
};

// 输入模型与交互终端共用（历史、多行续行、粘贴多行）。就是一个普通终端：
// 提示符恒为 `>>>`，输入交给前台——有程序在跑就进它的 stdin，否则当语句执行
const {
  input: inputLine,
  prompt,
  handleEnter,
  handleKeyDown,
  handleInput,
  handlePaste,
} = useReplInput({
  onLog: logLine,
  onOutput: (out) => emit('add-console-output', out),
  onIntercept: (line) => {
    if (!feedingProgram()) return false;
    // 回显由引擎层做（等价于真实终端的 tty 回显）：它要把这行接进进程输出流的拼装器里，
    // 否则提示串会和程序后续输出粘成一行
    pythonRunner.submitRunInput(line);
    return true;
  },
  onClear: () => {
    userScrolledAway.value = false;
    emit('clear');
  },
  demoMode: () => props.demoMode,
  stateKey: 'output-terminal',
});

// 显示行：连续的部分行（同一行分多次到达）合并成一行。
// 末行若还没结束且程序正在运行（例如停在 input("Test: ") 的提示串后面），
// 它不在这里渲染——它的文本要作为输入行的前缀，光标才接得上。
// 进程结束后残留的未结束行按普通行渲染（光标已经不在那里了）。
const allLines = computed(() => toDisplayLines(props.outputs));
const openTail = computed(() => {
  const last = allLines.value[allLines.value.length - 1];
  return last?.open && feedingProgram() ? last : null;
});
const displayLines = computed(() => (openTail.value ? allLines.value.slice(0, -1) : allLines.value));
// 计数按显示行算：流式输出会把同一行拆成很多片段，按片段数会虚高
const lineCount = computed(() => allLines.value.length);

const inputPlaceholder = computed(() => {
  if (openTail.value) return t('replFeedingPlaceholder');
  if (pythonRunner.isRunning.value) return t('replRunningPlaceholder');
  return '';
});

const terminalContainerRef = ref<HTMLDivElement | null>(null);

// FR-4.5：完整 traceback 默认折叠，点击展开/收起（摘要行始终可见）
const expandedLogs = ref<Set<string>>(new Set());
const toggleLogDetail = (id: string) => {
  if (expandedLogs.value.has(id)) expandedLogs.value.delete(id);
  else expandedLogs.value.add(id);
};
// 展示语义统一由 consoleView 判定（输出契约收口：与 REPL 同一套），此处不再有本地分支

// 用户是否主动滚离底部（阅读/选中文本）：一旦滚离，新输出不再强行拉回底部
const userScrolledAway = ref(false);

const onTerminalScroll = () => {
  const sc = paneScroller(terminalContainerRef.value);
  if (!sc) return;
  userScrolledAway.value = sc.scrollHeight - sc.scrollTop - sc.clientHeight >= 40;
};

const scrollTerminalToBottom = () => {
  if (userScrolledAway.value) return;
  const sc = paneScroller(terminalContainerRef.value);
  if (!sc) return;
  sc.scrollTop = sc.scrollHeight;
};

const jumpToLatest = () => {
  userScrolledAway.value = false;
  const sc = paneScroller(terminalContainerRef.value);
  if (sc) sc.scrollTop = sc.scrollHeight;
  inputRef.value?.focus({ preventScroll: true });
};

// 输入行在输出末尾：滚上去阅读时若开始打字，先把输入行拉回视野，避免盲打
const ensureInputVisible = () => {
  nextTick(() => {
    const sc = paneScroller(terminalContainerRef.value);
    const row = inputRowRef.value;
    if (!sc || !row) return;
    const delta = row.getBoundingClientRect().bottom - sc.getBoundingClientRect().bottom;
    if (delta <= 0) return;
    sc.scrollTop += delta;
    userScrolledAway.value = false;
  });
};

const onTerminalInput = () => {
  handleInput();
  ensureInputVisible();
};

// 点击空白处把焦点交回 >>> 输入框；日志行/交互控件保持原行为，
// 否则拖选、双击选词都会被焦点切换打断。
const focusTerminalInput = (e: MouseEvent) => {
  if (e.button !== 0) return;
  const target = e.target as HTMLElement | null;
  if (target?.closest('button, a, input, pre, img, .log-text, .terminal-img, .log-toggle')) return;
  inputRef.value?.focus({ preventScroll: true });
};

watch(() => props.outputs.length, () => {
  nextTick(scrollTerminalToBottom);
});

// 滚动发生在 m3e-content-pane 的 shadow 内：直接监听 shadow 内滚动容器。
// 挂载时 shadow 内元素尚未渲染完成，推迟一帧再注册。
let stopWatchScroll: (() => void) | null = null;
let stopInitialScroll: (() => void) | null = null;

onMounted(() => {
  // 挂载时已有历史输出（如视图切换后重建）也应贴底
  stopInitialScroll = whenPaneScroller(terminalContainerRef.value, (sc) => {
    stopWatchScroll = watchPaneScroll(terminalContainerRef.value, onTerminalScroll);
    sc.scrollTop = sc.scrollHeight;
  });
});

onUnmounted(() => {
  stopInitialScroll?.();
  stopInitialScroll = null;
  stopWatchScroll?.();
  stopWatchScroll = null;
});
</script>

<template>
  <div class="terminal-panel" @contextmenu.prevent="e => emit('contextmenu-terminal', e)" @click="focusTerminalInput">
    <div class="terminal-header">
      <div class="terminal-tabs" role="tablist">
        <button type="button" class="terminal-tab" :class="{ 'is-active': activeTab === 'output' }" role="tab"
          :aria-selected="activeTab === 'output'" @click="activeTab = 'output'">
          <span class="material-symbols-rounded tab-icon">terminal</span>
          <span>{{ t('outputTerminalTitle') }}</span>
          <m3e-badge v-if="lineCount > 0" class="logs-count">{{ lineCount }}</m3e-badge>
        </button>
        <button type="button" class="terminal-tab" :class="{ 'is-active': activeTab === 'problems' }" role="tab"
          :aria-selected="activeTab === 'problems'" @click="activeTab = 'problems'">
          <span class="material-symbols-rounded tab-icon">error</span>
          <span>{{ t('diagnosticsProblems') }}</span>
          <m3e-badge v-if="diagnosticsCounts.total > 0" class="logs-count">{{ diagnosticsCounts.total }}</m3e-badge>
        </button>
      </div>

      <div class="terminal-actions">
        <m3e-icon-button v-if="activeTab === 'output'" size="extra-small" :title="t('clearTerminal')"
          @click="emit('clear')">
          <span class="material-symbols-rounded">clear_all</span>
        </m3e-icon-button>
      </div>
    </div>

    <!-- 主题类挂在这层：theme.css 的 `.theme-*:not(m3e-content-pane) { background-color: … !important }`
         会把代码主题底色刷到带这个类的元素上。黑卡片只从日志区开始，表头不能在里面 -->
    <div v-show="activeTab === 'output'" class="terminal-card" :class="`theme-${props.codeTheme || 'github-dark'}`">
      <m3e-content-pane ref="terminalContainerRef" class="terminal-logs-body"
        :class="`theme-${props.codeTheme || 'github-dark'}`">
        <template v-for="line in displayLines" :key="line.key">
          <!-- 可折叠详情（完整 traceback）：默认只显示展开按钮，避免刷屏 -->
          <div v-if="isCollapsible(line.out)" class="log-line log-collapsible" :class="semanticClassOf(line.out)">
            <m3e-button class="log-toggle" variant="text" size="extra-small" @click="toggleLogDetail(line.out.id)">
              <span slot="icon" class="material-symbols-rounded">{{ expandedLogs.has(line.out.id) ? 'expand_less' : 'expand_more'
              }}</span>
              {{ expandedLogs.has(line.out.id) ? t('tracebackCollapse') : t('tracebackExpand') }}
            </m3e-button>
            <pre v-show="expandedLogs.has(line.out.id)" class="log-text">{{ displayTextOf(line) }}</pre>
          </div>
          <div v-else class="log-line" :class="semanticClassOf(line.out)">
            <pre v-if="!isImage(line.out) || !canShowImages" class="log-text">{{ displayTextOf(line) }}</pre>
            <img v-else class="terminal-img" :src="line.out.image" alt="matplotlib chart" :title="t('chartPreviewOpen')"
              @click="previewImage = line.out.image ?? null" />
          </div>
        </template>

        <!-- 输入行并入输出流：提示符与输入接在最后一条输出之后，不再单独占一行。
           与交互终端同一套行为——始终可输入，回车执行语句；程序运行中则把行喂给它的 stdin -->
        <div ref="inputRowRef" class="log-line terminal-input-line">
          <!-- 程序正在等输入：它的提示串已经停在行尾（未结束的行），输入直接接上；
             其余时候显示本终端的提示符 >>> / ... -->
          <span v-if="openTail" class="terminal-input-tail">{{ displayTextOf(openTail) }}</span>
          <span v-else class="terminal-input-prompt">{{ prompt }}</span>
          <input ref="inputRef" v-model="inputLine" class="terminal-input" type="text" :placeholder="inputPlaceholder"
            autocomplete="off" autocapitalize="off" spellcheck="false" @keydown.enter.prevent="handleEnter"
            @keydown="handleKeyDown" @focus="ensureInputVisible" @input="onTerminalInput" @paste="handlePaste" />
        </div>
      </m3e-content-pane>

      <button v-if="userScrolledAway" type="button" class="terminal-jump-latest" :title="t('scrollToLatest')"
        @click="jumpToLatest">
        <span class="material-symbols-rounded">arrow_downward</span>
      </button>
    </div>

    <!-- 问题列表：按打开的文件分组；错误 / 警告在文件下一级平铺，靠行首图标区分 -->
    <div v-if="activeTab === 'problems'" class="problems-body">
      <m3e-action-list v-if="problemFiles.length === 0" class="problems-list problems-empty-list">
        <m3e-list-item class="problem-empty-item">
          <span slot="leading" class="material-symbols-rounded">check_circle</span>
          <span>{{ t('diagnosticsNoProblems') }}</span>
        </m3e-list-item>
      </m3e-action-list>
      <m3e-action-list v-else class="problems-list">
        <m3e-expandable-list-item v-for="file in problemFiles" :key="file.tabId" class="problem-file-group" open>
          <span slot="leading" class="material-symbols-rounded">description</span>
          <div class="problem-group-title">
            <span class="problem-group-name" :title="file.path || file.name">{{ file.name }}</span>
            <m3e-badge class="problem-group-count">{{ file.items.length }}</m3e-badge>
          </div>
          <div slot="items" class="problem-items">
            <m3e-list-action v-for="(item, index) in file.items" :key="`${file.tabId}-${item.line}-${item.col}-${index}`"
              class="problem-row" :title="item.message" @click="requestJumpTo(file.tabId, item.line, item.col)">
              <span slot="leading" class="material-symbols-rounded problem-sev" :class="`is-${item.severity}`">
                {{ item.severity === 'error' ? 'error' : 'warning' }}
              </span>
              <span class="problem-msg">{{ item.message }}</span>
              <span slot="trailing" class="problem-loc">{{ tf('diagnosticsLine', { line: item.line, col: item.col }) }}</span>
            </m3e-list-action>
          </div>
        </m3e-expandable-list-item>
      </m3e-action-list>
    </div>

    <!-- 图表放大查看（终端里高度受限，细节看不清时可以点开） -->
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
/* 与编辑器区同一套做法（.code-editor-container）：容器自己带圆角并裁剪，
   否则这层不透明底色会平铺成直角、把外层卡片的圆角整个盖掉 —— 终端看起来就没圆角了 */
.terminal-panel {
  height: 100%;
  min-height: 0;
  /* 圆角取 16px，与编辑器区的代码块（.editor-workspace-body）同档。
     这层是不透明底色且铺满整块，必须自己裁剪，否则它的直角底色会盖住外层卡片的圆角 */
  border-radius: 16px;
  overflow: hidden;
  background-color: var(--surface-color);
  display: flex;
  flex-direction: column;
}

.terminal-header {
  height: 36px;
  padding: 0 8px 0 4px;
  margin-left: 1rem;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  background-color: none;
  user-select: none;
}

.terminal-actions {
  align-self: center;
}

.terminal-title {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--text-secondary);
}

/* 计数统一走 m3e-badge：只覆盖颜色与字号，形状/内边距由组件负责 */
.logs-count {
  --m3e-badge-container-color: var(--tertiary-container);
  --m3e-badge-color: var(--on-tertiary-container);
  --m3e-badge-medium-size: 18px;
  --m3e-badge-medium-font-size: 0.6875rem;
  --m3e-badge-medium-font-weight: 500;
  flex: 0 0 auto;
  /* 行内对齐文字中线，否则会贴着基线抬高一截 */
  vertical-align: middle;
}

.terminal-actions {
  display: flex;
  align-items: center;
  gap: 4px;
}

.terminal-card {
  position: relative;
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  border-radius: 16px;
  overflow: hidden;
}

/* 滚离底部时出现的回底入口 */
.terminal-jump-latest {
  position: absolute;
  right: 14px;
  bottom: 14px;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  padding: 0;
  border: 1px solid var(--border-color-muted);
  border-radius: 50%;
  background-color: var(--surface-variant);
  color: var(--text-color);
  box-shadow: 0 2px 8px rgb(0 0 0 / 24%);
  cursor: pointer;
  transition: background-color var(--motion-effects-fast), color var(--motion-effects-fast);
}

.terminal-jump-latest:hover {
  background-color: var(--secondary-container);
  color: var(--secondary);
}

.terminal-jump-latest .material-symbols-rounded {
  font-size: 18px;
}

.terminal-logs-body {
  flex: 1;
  min-height: 0;
  /* host 自身 overflow 为 visible 时 flex item 的 min-height:auto 会取内容高度，
     把 host 撑高导致 shadow 内滚动容器失去滚动空间 → 必须显式归零 */
  font-family: var(--font-terminal);
  font-size: 0.8125rem;
  -webkit-user-select: text !important;
  user-select: text !important;
  /* m3e-content-pane 的外观由 shadow 内 .base/.scroll-container 绘制，经变量控制：
     padding 单值（右端自动扣除滚动条宽度）、圆角、背景色 */
  --m3e-content-pane-container-padding: 8px;
  /* 四角与编辑器区同档（16px）：输入行已并入内容流，下圆角不再需要单独处理 */
  --m3e-content-pane-container-shape: 16px;
  --m3e-content-pane-container-color: var(--bg-color);
}

/* 背景跟随编辑器主题：背景绘制在 shadow 内，须经 --m3e-content-pane-container-color
   传入（与 index.css 全局 .theme-* 根规则同值）；这里补前景色 */
.terminal-logs-body.theme-github-dark {
  --m3e-content-pane-container-color: #0d1117;
  color: #c9d1d9;
}

.terminal-logs-body.theme-monokai {
  --m3e-content-pane-container-color: #272822;
  color: #f8f8f2;
}

.terminal-logs-body.theme-one-dark {
  --m3e-content-pane-container-color: #282c34;
  color: #abb2bf;
}

.terminal-logs-body.theme-vs-code {
  --m3e-content-pane-container-color: #1e1e1e;
  color: #d4d4d4;
}

.terminal-logs-body.theme-github-light {
  --m3e-content-pane-container-color: #ffffff;
  color: #24292e;
}

.terminal-logs-body.theme-one-light {
  --m3e-content-pane-container-color: #fafafa;
  color: #383a42;
}

.terminal-logs-body.theme-vs-code-light {
  --m3e-content-pane-container-color: #ffffff;
  color: #000000;
}

.terminal-logs-body.theme-solarized-light {
  --m3e-content-pane-container-color: #fdf6e3;
  color: #657b83;
}

/* 所有后代均可选中：避免拖选经过 log-line 的空隙/容器时选区被 user-select:none 截断取消 */
.terminal-logs-body *,
.terminal-logs-body *::before,
.terminal-logs-body *::after {
  -webkit-user-select: text !important;
  user-select: text !important;
}

.log-line {
  display: flex;
  gap: 8px;
  line-height: 1.4;
  margin-bottom: 2px;
}

.log-text {
  margin: 0;
  font-family: inherit;
  white-space: pre-wrap;
  word-break: break-word;
  color: inherit;
  -webkit-user-select: text !important;
  user-select: text !important;
}

.log-collapsible {
  flex-direction: column;
  gap: 0;
}

.log-toggle {
  align-self: flex-start;
  --m3e-button-extra-small-container-height: 24px;
  --m3e-button-extra-small-label-text-font-size: 0.75rem;
  --m3e-button-extra-small-leading-space: 6px;
  --m3e-button-extra-small-trailing-space: 8px;
  --m3e-button-extra-small-icon-size: 16px;
}

.log-collapsible .log-text {
  margin-top: 4px;
}

/* 日志语义色随代码主题深浅切换（浅色主题取深色调保证对比度；solarized 单独用其调色板） */
.terminal-logs-body.theme-github-dark,
.terminal-logs-body.theme-monokai,
.terminal-logs-body.theme-one-dark,
.terminal-logs-body.theme-vs-code {
  --log-system-color: var(--secondary);
  --log-warning-color: #f59e0b;
  --log-error-color: #ffb4ab;
}

.terminal-logs-body.theme-github-light,
.terminal-logs-body.theme-one-light,
.terminal-logs-body.theme-vs-code-light,
.terminal-logs-body.theme-solarized-light {
  --log-system-color: var(--secondary);
  --log-warning-color: #b45309;
  --log-error-color: #ba1a1a;
}

.terminal-logs-body.theme-solarized-light {
  --log-system-color: var(--secondary);
  --log-warning-color: #cb4b16;
  --log-error-color: #dc322f;
}

/* INFO / System messages */
.log-system {
  color: var(--log-system-color, var(--secondary));
  font-weight: 600;
}

/* WARN / Warning messages */
.log-warning {
  color: var(--log-warning-color, #f59e0b);
  font-weight: 600;
}

/* ERROR / Exception / Traceback messages */
.log-error {
  color: var(--log-error-color, var(--error));
  font-weight: 600;
}

/* 弹窗宽度取屏幕能给的最宽（全局 m3e-dialog 限到 26rem，图表预览需要更宽），
   图片只在这个宽度里等比缩放，不反过来决定弹窗有多宽 */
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

.terminal-img {
  max-width: min(100%, 460px);
  max-height: 240px;
  margin: 4px 0;
  border-radius: 8px;
  /* CornerSmall（原 6px 不在刻度上） */
  background: #fff;
  /* 图表本身是白底 PNG，深色主题下给个白底免得透明边发灰 */
  cursor: zoom-in;
}

/* 输入行：与 log-line 同一套排版，行高/字号跟随终端文本；
   原来是独立一行的输入条，保持 32px 行高与 10px 左内边距（内容层已有 8px，这里补 2px） */
.terminal-input-line {
  align-items: center;
  min-height: 32px;
  padding-left: 2px;
  margin-bottom: 0;
}

.terminal-input-prompt {
  color: var(--secondary);
  font-weight: 700;
  flex-shrink: 0;
}

/* 未结束的行（程序提示串）作为输入前缀：与日志同色同字体，不做强调 */
.terminal-input-tail {
  white-space: pre-wrap;
  word-break: break-word;
  color: inherit;
}

.terminal-input {
  flex: 1;
  min-width: 0;
  background: transparent;
  border: none;
  outline: none;
  padding: 0;
  margin: 0;
  font-family: inherit;
  font-size: inherit;
  color: inherit;
  caret-color: var(--primary);
}

.terminal-input::placeholder {
  color: var(--text-secondary);
  opacity: 1;
}

/* ---------- 输出 / 问题 标签页（与编辑器标签同款，无关闭按钮） ---------- */

.terminal-tabs {
  display: flex;
  align-items: flex-end;
  gap: 3px;
  align-self: stretch;
}

.terminal-tab {
  display: flex;
  align-items: center;
  gap: 6px;
  height: 34px;
  padding: 0 10px;
  border: none;
  border-radius: 8px 8px 0 0;
  background: transparent;
  color: var(--text-tertiary);
  font: inherit;
  font-size: 0.8125rem;
  cursor: pointer;
  transition: background-color var(--motion-effects-fast), color var(--motion-effects-fast);
}

.terminal-tab:hover {
  background-color: color-mix(in srgb, var(--text-color) 8%, transparent);
  color: var(--text-color);
}

.terminal-tab.is-active {
  color: var(--secondary);
  background-color: var(--secondary-container);
  font-weight: 600;
}

.terminal-tab .tab-icon {
  font-size: 16px;
}

.problems-body {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 4px 10px 10px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  background-color: var(--bg-color);
  border-radius: 16px;
}

.problems-empty-list {
  margin: auto 0;
}

.problem-empty-item {
  --m3e-list-item-label-text-color: var(--text-tertiary);
  --m3e-list-item-leading-color: var(--text-tertiary);
  --m3e-list-item-one-line-height: 32px;
  --m3e-list-item-font-size: 0.8125rem;
}

/* 问题列表：尽量压缩密度；M3E 列表项的密度令牌 + 必要的强制高度兜底 */
.problems-list {
  width: 100%;
  --md-sys-density-scale: -3;
  --m3e-list-item-one-line-height: 26px;
  --m3e-list-item-one-line-top-space: 0px;
  --m3e-list-item-one-line-bottom-space: 0px;
  --m3e-list-item-font-size: 0.75rem;
  --m3e-list-item-leading-space: 6px;
  --m3e-list-item-trailing-space: 6px;
  --m3e-list-item-between-space: 4px;
  --m3e-list-item-container-shape: 6px;
  --m3e-list-item-hover-container-shape: 8px;
  --m3e-list-item-focus-container-shape: 8px;
  --m3e-expandable-list-item-toggle-icon-container-width: 20px;
  --m3e-expandable-list-item-toggle-icon-size: 16px;
}

.problems-list m3e-list-action.problem-row,
.problems-list m3e-list-item {
  min-height: 26px;
}

.problem-file-group {
  --m3e-list-item-one-line-height: 28px;
}

.problem-items {
  display: flex;
  flex-direction: column;
  gap: 1px;
  padding-left: 24px;
}

.problem-group-title {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  min-width: 0;
}

.problem-group-name {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-weight: 600;
}

.problem-group-count {
  --m3e-badge-container-color: var(--surface-variant);
  --m3e-badge-color: var(--text-secondary);
  --m3e-badge-medium-size: 18px;
  --m3e-badge-medium-font-size: 0.6875rem;
  --m3e-badge-medium-font-weight: 500;
  flex: 0 0 auto;
  vertical-align: middle;
}

.problem-row {
  width: 100%;
}

.problem-sev {
  font-size: 15px;
}

.problem-sev.is-error {
  color: var(--error);
}

.problem-sev.is-warning {
  color: var(--tertiary);
}

.problem-msg {
  flex: 1 1 auto;
  width: 100%;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 0.75rem;
}

.problem-loc {
  flex: none;
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  color: var(--text-tertiary);
}
</style>
