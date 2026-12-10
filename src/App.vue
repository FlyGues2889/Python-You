<script setup lang="ts">
import { ref, reactive, onMounted, onBeforeUnmount, watch, computed, nextTick, provide } from 'vue';
import { FSItem, ConsoleOutput, AppConfig, EditorTab } from './types';
import type { PaletteCommand } from './types/palette';
import { DEFAULT_WORKSPACE_ITEMS } from './utils/defaultWorkspace';
import { pythonRunner } from './utils/pythonRunner';
import { useI18n } from './utils/i18n';
import type { MessageKey } from './utils/i18n';
import FileTree from './components/FileTree.vue';
import ResizablePane from './components/layout/ResizablePane.vue';
import { useWindowSizeClass } from './composables/useWindowSizeClass';
import EditorLayoutNode from './components/editor/EditorLayoutNode.vue';
import TerminalPanel from './components/TerminalPanel.vue';
import REPLConsole from './components/REPLConsole.vue';
import PackageManager from './components/PackageManager.vue';
import TutorialView from './components/tutor/TutorialView.vue';
import TutorialReaderPane from './components/tutor/TutorialReaderPane.vue';
import WrongBookView from './components/tutor/WrongBookView.vue';
import { getQuizCodeDraft, setQuizCodeDraft } from './components/tutor/quizDrafts';
import SettingsView from './components/SettingsView.vue';
import PluginPanel from './components/PluginPanel.vue';
import StatusBar from './components/StatusBar.vue';
import CommandPalette from './components/CommandPalette.vue';
import {
  getPluginPanels,
  getPluginThemes,
  getPlugin,
  getPluginCommands,
  pluginRevision,
  resolvePluginsCss,
  activatePluginScripts,
  setPluginRoot,
  ensurePluginsDir,
  scanPlugins,
} from './utils/pluginManager';
import {
  pluginRuntimeCommands,
  pluginRuntimeContextItems,
  pluginRuntimeNavItems,
  pluginRuntimeStatusItems,
  pluginRuntimeToolbarButtons,
  setPluginHostBridge,
  emitPluginWorkspaceChange,
  runPluginAction,
} from './utils/pluginHost';
import { matchesKeybinding } from './utils/keybinding';
import MD3LoadingModal from './components/selfComponents/loadingModal.vue';
import { minimizeWindow, maximizeWindow, closeWindow, isWindowMaximized, onWindowMaximizedChange } from './utils/tauriWindow';
import ContextMenu from './components/ContextMenu.vue';
import { safeStorage } from './utils/storage';
import { nativeApi, fsEntriesToFSItems, workspaceEntriesToFSItems, nativeFileId, absPath, type WorkspaceEntry } from './utils/native';
import { WorkspaceWatcher, type WorkspaceChange } from './utils/workspaceWatcher';
import { prefetchCache, schedulePrefetch } from './utils/filePrefetch';
import { perfMarkAfterFrame, perfOpenDone, perfOpenStart } from './utils/perf';
import { diagnosticsState } from './utils/diagnostics';
import { pendingDependencies, resolveInstallConfirm } from './utils/dependencyGate';
import { nativePython } from './utils/nativePython';
import { copyToClipboard } from './utils/clipboard';

import { uid } from './utils/id';
import { resolveCodeTheme } from './utils/theme';
import { onEditorWindowMessage, postEditorWindowMessage } from './utils/editorWindowBus';
import { openDetachedEditorWindow } from './utils/editorWindows';
import { checkUpdateOnStartup, appUpdate } from './utils/appUpdate';
import { addBackendTask, updateBackendTask, finishBackendTask } from './utils/backendTasks';
import { pushNotification } from './utils/notifications';
import { setQuizQuestionResult, syncQuizCompletion, getQuizQuestionResult, getTopicQuiz } from './components/tutor/quizData';
import { useEditorTabs, type SplitOrientation, type DetachedGroupPlacement } from './composables/useEditorTabs';
import type { TabDropTarget } from './utils/tabDrag';
import { useLearningSession } from './composables/useLearningSession';
import { useEditorCommands } from './composables/useEditorCommands';

const { t, tf } = useI18n();

// Component refs
const editorInstances = reactive<Record<string, any>>({});
// 编辑器命令通道 + 上抛状态（useEditorCommands）：标题栏/工具栏/右键菜单远程触发、撤销态/光标标签
const { editorCommand, sendEditorCommand, editorUndoState, editorCursor, onEditorCursorChange, handleEditorCopyResult } = useEditorCommands({ onCursorChange: (p) => handleCursorChange(p), showToast });
const fileTreeRef = ref<any>(null);
const openFileInputRef = ref<HTMLInputElement | null>(null);
const openFolderInputRef = ref<HTMLInputElement | null>(null);
const isWindowMaximizedState = ref(false);
let stopWindowMaximizedWatch: (() => void) | null = null;

const refreshWindowMaximized = async () => {
  isWindowMaximizedState.value = await isWindowMaximized();
};
const handleMaximizeToggle = async () => {
  await maximizeWindow();
  await refreshWindowMaximized();
};

// 网页端环境（非 Tauri）：显示环境提示条（FR-6.8：数据仅存本浏览器）
const isWebEnv = computed(() => !nativeApi.available());

// 布局按 M3 窗口尺寸档分档（compact <600 / medium 600–839 / expanded 840–1199 / large 1200–1599 /
// xlarge ≥1600）。桌面端最小窗口 1200（tauri.conf.json 的 minWidth），始终落在 large 及以上。
const { sizeClass } = useWindowSizeClass();
// 手机窄屏（compact）：网页端只开放教程阅读，隐藏编辑器、终端、扩展包与设置
const mobileTutorialOnly = computed(() => isWebEnv.value && sizeClass.value === 'compact');
// 网页端 600–1199：文件树与教程面板默认收起，主窗格留给编辑器；用户手动展开后仍以用户为准
const isWebNarrowWorkbench = computed(() => isWebEnv.value
  && (sizeClass.value === 'medium' || sizeClass.value === 'expanded'));
const narrowPaneUserOpened = reactive({ tree: false, tutorial: false });
watch(isWebNarrowWorkbench, (narrow) => {
  if (!narrow) {
    narrowPaneUserOpened.tree = false;
    narrowPaneUserOpened.tutorial = false;
  }
});

// 工作区布局：文件树比例 + 编辑器/终端固定像素高度（阻尼、折叠等后续再补）
const TREE_PANE_MIN_PX = 170;
const TREE_PANE_DEFAULT_VALUE = 18;
// 布局记录：{ ratio: 上次宽度百分比, collapsed: 用户是否主动收起 }
const TREE_PANE_LAYOUT_KEY = 'python_you_editor_tree_layout';
// 旧键只存比例，且会被“窗口过窄自动收起”误写成 0，仅用于迁移宽度
const TREE_PANE_RATIO_KEY = 'python_you_editor_tree_ratio';
type TreePaneLayout = { ratio: number; collapsed: boolean; recorded: boolean };
const clampTreePaneValue = (value: number) => Math.min(55, Math.max(0, value));
const readTreePaneLayout = (): TreePaneLayout => {
  const raw = safeStorage.getItem(TREE_PANE_LAYOUT_KEY);
  if (raw) {
    try {
      const parsed = JSON.parse(raw) as Partial<TreePaneLayout> | null;
      if (parsed && typeof parsed.ratio === 'number' && Number.isFinite(parsed.ratio)) {
        return { ratio: clampTreePaneValue(parsed.ratio), collapsed: parsed.collapsed === true, recorded: true };
      }
    } catch (e) {
      // 记录损坏：按首次启动处理
    }
  }
  // 没有新记录（首次启动或旧版本升级）一律展开；旧键里的 0 可能来自自动收起，不能当成用户意愿
  const legacy = Number(safeStorage.getItem(TREE_PANE_RATIO_KEY));
  if (Number.isFinite(legacy) && legacy > 0) {
    return { ratio: clampTreePaneValue(legacy), collapsed: false, recorded: true };
  }
  return { ratio: TREE_PANE_DEFAULT_VALUE, collapsed: false, recorded: false };
};
const initialTreePaneLayout = readTreePaneLayout();
const treePaneRef = ref<HTMLElement | null>(null);
const treePaneValue = ref(initialTreePaneLayout.collapsed ? 0 : initialTreePaneLayout.ratio);
const lastTreePaneValue = ref(initialTreePaneLayout.ratio > 0 ? initialTreePaneLayout.ratio : TREE_PANE_DEFAULT_VALUE);
const treePaneUserCollapsed = ref(initialTreePaneLayout.collapsed);
// 是否已有布局记录：没有记录表示首次启动，默认按展开处理
const treePaneLayoutRecorded = ref(initialTreePaneLayout.recorded);
const isTreePaneCollapsed = computed(() => (isWebNarrowWorkbench.value && !narrowPaneUserOpened.tree
  ? true
  : treePaneValue.value <= 0));
// 分栏实际取值：窄档默认收起但保留用户记录，展开一次后按用户选择走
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
  // 只在展开状态记录宽度：被宽度约束挤到 0 时由 collapse 事件决定是否属于用户意愿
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
  // 窗口变窄导致的自动收起不是用户选择：保留原记录，窗口恢复后仍按上次的展开意愿显示
  if (reason === 'constraint') {
    // 首次启动还没记录过布局时按“默认展开”处理：宽度不够就退到最小宽度，而不是首屏直接收起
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
const startTreeCreateFile = () => {
  if (isTreePaneCollapsed.value) openTreePane();
  nextTick(() => fileTreeRef.value?.startCreateFile(null));
};
const startTreeCreateFolder = () => {
  if (isTreePaneCollapsed.value) openTreePane();
  nextTick(() => fileTreeRef.value?.startCreateFolder(null));
};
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

const attachWorkbenchObserver = () => {
  const host = workbenchSplitRef.value;
  if (!host) return;
  if (!workbenchObserver) workbenchObserver = new ResizeObserver(updateEditorPane);
  workbenchObserver.disconnect();
  workbenchObserver.observe(host);
  // 横向分栏宽度决定教程面板固定宽度换算出的比例，窗口或文件树变化时都要重算
  const split = host.closest('.workbench-tutorial-split');
  if (split) {
    if (!workbenchSplitObserver) workbenchSplitObserver = new ResizeObserver(measureWorkbenchSplitWidth);
    workbenchSplitObserver.disconnect();
    workbenchSplitObserver.observe(split);
  }
  measureWorkbenchSplitWidth();
  updateEditorPane();
};

// Context menu state
type ContextMenuTabTarget = {
  tabId: string;
  groupId: string;
  name: string;
  path: string;
  isDirty: boolean;
  isPython: boolean;
};
const contextMenuState = ref<{
  visible: boolean;
  x: number;
  y: number;
  type: 'editor' | 'terminal' | 'filetree' | 'tutorial' | 'general' | 'tab' | 'tabbar';
  targetItem: FSItem | null;
  tabTarget: ContextMenuTabTarget | null;
  tabGroupId: string | null;
  source: 'repl' | 'run' | null;
}>({
  visible: false,
  x: 0,
  y: 0,
  type: 'editor',
  targetItem: null,
  tabTarget: null,
  tabGroupId: null,
  source: null
});

const openContextMenu = (
  e: MouseEvent,
  type: 'editor' | 'terminal' | 'filetree' | 'tutorial' | 'general' | 'tab' | 'tabbar',
  item: FSItem | null = null,
  source: 'repl' | 'run' | null = null
) => {
  e.preventDefault();
  e.stopPropagation();
  // 只收起已有的 m3e 弹层，不恢复编辑器焦点：
  // 右键菜单打开时若把焦点抢回 textarea，会打断菜单操作
  closeOpenMenus();
  contextMenuState.value = {
    visible: true,
    x: e.clientX,
    y: e.clientY,
    type,
    targetItem: item,
    tabTarget: null,
    tabGroupId: null,
    source
  };
};

const openTabContextMenu = (payload: { event: MouseEvent; tabId: string; groupId: string }) => {
  const tab = openTabs.value.find((t) => t.id === payload.tabId);
  if (!tab) return;
  const item = findItemById(workspaceItems.value, tab.fileId);
  openContextMenu(payload.event, 'tab', item);
  contextMenuState.value.tabTarget = {
    tabId: tab.id,
    groupId: payload.groupId,
    name: tab.name,
    path: tab.path,
    isDirty: tab.isDirty,
    isPython: tab.name.endsWith('.py'),
  };
};

const openTabBarContextMenu = (payload: { event: MouseEvent; groupId: string }) => {
  if (!groups.value.some((group) => group.id === payload.groupId)) return;
  openContextMenu(payload.event, 'tabbar');
  contextMenuState.value.tabGroupId = payload.groupId;
};

const handleContextMenuCopy = async () => {
  const type = contextMenuState.value.type;
  // 终端：复制该终端输出区的全部内容（REPL 或脚本运行终端）
  if (type === 'terminal') {
    const logs =
      contextMenuState.value.source === 'repl' ? replLogs.value : consoleOutputs.value;
    const text = logs.map((l) => l.text).join('\n').trim();
    if (!text) {
      showToast(t('toastNoTerminalOutput'));
      return;
    }
    const ok = await copyToClipboard(text);
    showToast(ok ? t('toastCopiedTerminalInfo') : t('toastCopyFailed'));
    return;
  }
  // 教程正文：复制 DOM 选区中的文本
  if (type === 'tutorial') {
    const selected = (window.getSelection()?.toString() || '').trim();
    if (!selected) {
      showToast(t('toastSelectTutorialText'));
      return;
    }
    const ok = await copyToClipboard(selected);
    showToast(ok ? t('toastCopiedSelection') : t('toastCopyFailed'));
    return;
  }
  // 编辑器：复制 textarea 选区；结果经 CodeEditor 的 copy-result 事件回传，提示由 App 负责
  sendEditorCommand('copySelection');
};

const closeContextMenu = () => {
  contextMenuState.value.visible = false;
};

// 在系统文件资源管理器中打开/定位文件（文件选中、文件夹打开）
const handleRevealInExplorer = async (item: FSItem) => {
  if (!workspaceRootPath.value) {
    showToast(t('toastOpenWorkspaceFirst'));
    return;
  }
  const fullPath = absPath(workspaceRootPath.value, item.path);
  try {
    if (item.isFolder) {
      await nativeApi.openPath(fullPath);
    } else {
      await nativeApi.revealItemInDir(fullPath);
    }
  } catch (err: any) {
    showToast(t('toastRevealFailed') + (err?.message || err));
  }
};

// Delete confirmation dialog state
const isDeleteDialogOpen = ref(false);
const deleteTargetItem = ref<FSItem | null>(null);
// 删除确认文案：文件夹删除附加“包含全部内容”警示（NFR-5.4）
const deleteConfirmMsg = computed(() => {
  const item = deleteTargetItem.value;
  if (!item) return '';
  return item.isFolder
    ? tf('confirmDeleteFolderMsg', { name: item.name })
    : tf('confirmDeleteMsg', { name: item.name });
});

const requestDeleteItem = (item: FSItem) => {
  deleteTargetItem.value = item;
  isDeleteDialogOpen.value = true;
};

// 关闭所有已打开的 m3e 菜单弹层（popover 菜单）
const closeOpenMenus = () => {
  let closed = false;
  document.querySelectorAll('m3e-menu').forEach((menu) => {
    const el = menu as HTMLElement & { hide?: () => void };
    if (el.matches(':popover-open')) {
      closed = true;
      el.hide?.();
    }
  });
  return closed;
};

const closeMenus = () => {
  // 只有确实关掉了菜单才需要把焦点还给编辑器；普通点击（终端标签、文件树等）
  // 不应该在 60ms 后把焦点从当前控件抢走，否则终端/诊断区的焦点框会闪一下。
  if (!closeOpenMenus()) return;
  setTimeout(() => {
    const active = document.activeElement as HTMLElement | null;
    if (active?.closest('.terminal-pane')) return;
    if (!active || (active.tagName !== 'INPUT' && active.tagName !== 'TEXTAREA')) {
      sendEditorCommand('focus');
    }
  }, 60);
};

// 标题栏是 Tauri 拖拽区域：mousedown 会被窗口管理器截获，click 事件不会派发到 DOM，
// m3e 菜单自身的 document click 监听因此失效 → 必须在 mousedown 捕获阶段就关闭菜单。
// 菜单内部（选项、子菜单）和触发器交给 m3e 组件自己处理（切换/选择）。
const handleDocumentMousedown = (e: MouseEvent) => {
  const target = e.target as Element | null;
  if (!target) return;
  if (target.closest('m3e-menu, m3e-menu-trigger')) return;
  closeOpenMenus();
};

const handleMenuOpenFile = async () => {
  // Tauri 环境下用原生文件对话框导入单个文件
  if (nativeApi.available()) {
    const path = await nativeApi.pickFile();
    if (path) {
      try {
        const content = await nativeApi.readFile(path);
        const name = path.split(/[\\/]/).pop() || 'imported.py';
        const newFile: FSItem = {
          id: `file-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
          name,
          path: `/${name}`,
          isFolder: false,
          content,
          parentId: null
        };
        workspaceItems.value.push(newFile);
        showToast(t('toastImported'));
        openFileInTab(newFile);
      } catch (err: any) {
        showToast(t('toastImportFailed') + (err?.message || err));
      }
    }
    return;
  }
  openFileInputRef.value?.click();
};

const handleMenuOpenFolder = async () => {
  // Tauri 环境下打开本地真实文件夹作为工作区
  if (nativeApi.available()) {
    const path = await nativeApi.pickFolder();
    if (path) {
      await loadWorkspaceFromDisk(path);
    }
    return;
  }
  openFolderInputRef.value?.click();
};

// 从本地磁盘目录构建工作区（替换虚拟文件树）
const loadWorkspaceFromDisk = async (root: string) => {
  try {
    // 先告知 Rust 工作区根目录：fs 命令将校验路径在根目录之内（NFR-5.2）
    await nativeApi.setWorkspaceRoot(root);
    const entries = await nativeApi.readDirectory(root);
    // 先设置 root 再赋值树，避免深监听把整棵树写回 localStorage
    workspaceRootPath.value = root;
    pythonRunner.workspaceRoot = root;
    workspaceItems.value = fsEntriesToFSItems(entries);
    resetTabs();
    safeStorage.setItem('python_you_workspace_root', root);
    await startWorkspaceWatcher();

    const mainFile = findFileByPath(workspaceItems.value, '/main.py');
    if (mainFile) {
      await ensureFileContent(mainFile);
      openFileInTab(mainFile);
    }
    showToast(t('toastWorkspaceOpened'));
  } catch (err: any) {
    showToast(t('toastWorkspaceOpenFailed') + (err?.message || err));
  }
};

const handleFileInputChange = (e: Event) => {
  const files = (e.target as HTMLInputElement).files;
  if (!files || files.length === 0) return;
  handleImportFiles(files);
};

// App Initialization State
const isInitializing = ref(true);
const loadingStatus = ref<MessageKey>('loadingStart');

// Navigation State
const activeNavTab = ref<string>('explorer');
const updateDialogTrigger = ref(0);

// 导出到本地依赖浏览器下载；桌面端已有原生保存路径，入口不展示
const isBrowserMode = computed(() => !nativeApi.available());

// 工作区布局仅在 explorer 视图下渲染，切入时重新挂载终端固定高度观察器
watch(
  () => activeNavTab.value,
  async (v) => {
    if (v === 'explorer') {
      await nextTick();
      attachWorkbenchObserver();
    }
  }
);

// App Config State
const config = ref<AppConfig>({
  themeMode: 'dark', // 默认深色（用户可在设置里改回浅色/跟随系统）
  fontSize: 15,
  tabSize: 4,
  wordWrap: true,
  autoSave: true,
  showLineNumbers: true,
  codeTheme: 'github-dark',
  contrastLevel: 'low',
  enableWheelZoom: true,
  autoPairQuotes: true,
  demoMode: false,
  disableUpdateCheck: false,
  detachedKeepLayout: false,
  interpreter: 'auto',
  // B-22：诊断默认开启、只报语法错（静态规则要用户显式选「完整」才跑 ruff）
  diagnosticsEnabled: true,
  diagnosticsLevel: 'syntax'
});

// 已解析的代码主题：'system'（跟随系统主题）按外观主题映射为实际浅/深色主题
const resolvedCodeTheme = computed(() => resolveCodeTheme(config.value.codeTheme, config.value.themeMode));

// Toast message notifier — 通过标题栏通知区显示，3 秒自动消失
function showToast(msg: string, action?: string, actionCallback?: () => void) {
  pushNotification(msg, action, actionCallback);
}


// Workspace File System & Editor Tabs State
const workspaceItems = ref<FSItem[]>([]);
const consoleOutputs = ref<ConsoleOutput[]>([]);

// 编辑器标签会话（useEditorTabs）：标签列表 / 活动标签 / 会话保存恢复 / 保存冲突 / 光标记忆
// 依赖以惰性箭头传入：文件树助手在下方定义，调用时（而非 setup 时）才解引用
const editorTabs = useEditorTabs({
  getWorkspaceItems: () => workspaceItems.value,
  getWorkspaceRoot: () => workspaceRootPath.value,
  // 下面这些助手都在本文件下方才声明：必须惰性传（箭头内解引用），
  // 直接按值传会在 setup 期触发 TDZ —— "Cannot access 'X' before initialization"
  findItemById: (items, id) => findItemById(items, id),
  findFileByPath: (items, path) => findFileByPath(items, path),
  findOrLoadFileByPath: (items, path, root) => findOrLoadFileByPath(items, path, root),
  ensureFileContent: (file, force) => ensureFileContent(file, force),
  writeDiskFile: (item, abs, content) => writeDiskFile(item, abs, content),
  showToast: (msg) => showToast(msg),
  setActiveNavTab: (v: string) => { activeNavTab.value = v; },
  onDidSave: (path, content) => {
    const tab = openTabs.value.find((item) => item.path === path);
    emitEditorEvent(editorSaveListeners, {
      path,
      name: tab?.name || path.split('/').filter(Boolean).pop() || path,
      content,
      isDirty: false,
    });
  },
});
const {
  openTabs, activeEditorTabId, sessionCursors, unsavedDialogState, conflictState, activeTabObject,
  saveSession, handleCursorChange, restoreSession, openFileInTab,
  handleSelectTab, handleCloseTab, forceCloseTab,
  handleUnsavedSave, handleUnsavedDontSave, handleUnsavedCancel,
  handleContentChange, handleSaveTab, handleConflictOverwrite, handleConflictCancel,
  closeTabForFileId, resetTabs, renameTabForFile, refreshTabContent,
  groups, layout: editorLayout, activeGroupId, setActiveGroup,
  splitActiveGroup, splitGroup, moveTab, closeGroup, setSplitRatio, collapseSplit,
  detachGroupFromLayout, reattachGroupToLayout,
  resetLayout, resetSplitRatios,
} = editorTabs;

const activeEditor = computed(() => editorInstances[activeGroupId.value] || null);

// 问题面板可能列出多个打开文件：点击其它文件的问题时先切到对应标签页/分栏，再跳转光标
watch(() => diagnosticsState.jumpSeq, async () => {
  const tabId = diagnosticsState.jumpTabId;
  if (!tabId) return;
  const group = groups.value.find((g) => g.tabIds.includes(tabId));
  if (!group) return;
  if (group.id !== activeGroupId.value) setActiveGroup(group.id);
  if (activeEditorTabId.value !== tabId) handleSelectTab(tabId, group.id);
  await nextTick();
  editorInstances[group.id]?.jumpTo?.(diagnosticsState.jumpLine, diagnosticsState.jumpCol);
});
const focusedArea = ref<'editor' | 'terminal'>('editor');
const focusTerminal = () => {
  focusedArea.value = 'terminal';
};

const TUTORIAL_PANE_RATIO_KEY = 'python_you_editor_tutorial_ratio';
// 教程面板固定宽度按 M3 断点取值：expanded 360、large/xlarge 412
const TUTORIAL_PANE_FIXED_PX: Record<string, number> = {
  compact: 360,
  medium: 360,
  expanded: 360,
  large: 412,
  xlarge: 412,
};
const tutorialPaneFixedWidth = computed(() => TUTORIAL_PANE_FIXED_PX[sizeClass.value] ?? 400);
type TutorialPaneLayout = { ratio?: number; collapsed?: boolean };
const readTutorialPaneLayout = (): TutorialPaneLayout => {
  const raw = safeStorage.getItem(TUTORIAL_PANE_RATIO_KEY);
  if (!raw) return {};
  // 旧版本只存一个数字：100 表示用户主动收起，其余当成用户拖出来的比例
  const legacy = Number(raw);
  if (Number.isFinite(legacy)) {
    return legacy >= 100 ? { collapsed: true } : { ratio: Math.max(45, legacy) };
  }
  try {
    const parsed = JSON.parse(raw) as TutorialPaneLayout | null;
    if (parsed && typeof parsed === 'object') {
      const ratio = typeof parsed.ratio === 'number' && Number.isFinite(parsed.ratio)
        ? Math.min(99, Math.max(45, parsed.ratio))
        : undefined;
      return { ratio, collapsed: parsed.collapsed === true };
    }
  } catch {
    // 记录损坏：按首次启动处理
  }
  return {};
};
// ratio 只在用户拖过分隔条后存在；为 null 时按断点的固定宽度取值（M3 固定面板）
const tutorialPaneUserRatio = ref<number | null>(readTutorialPaneLayout().ratio ?? null);
const tutorialPaneCollapsed = ref(readTutorialPaneLayout().collapsed === true);
// 横向分栏宽度：固定宽度换算成比例要用它，随窗口与文件树展开变化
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
// 网页端默认收起：medium 只留一个主窗格；expanded 在编辑器放不下 420px 时也不强制并排
const TUTORIAL_PANE_MIN_EDITOR_PX = 420;
const isTutorialPaneDefaultCollapsed = computed(() => isWebNarrowWorkbench.value
  && (sizeClass.value === 'medium'
    || workbenchSplitWidth.value - tutorialPaneFixedWidth.value < TUTORIAL_PANE_MIN_EDITOR_PX));
const isTutorialPaneCollapsed = computed(() => (isTutorialPaneDefaultCollapsed.value && !narrowPaneUserOpened.tutorial
  ? true
  : tutorialPaneCollapsed.value));// 分栏实际取值：收起为 100；否则优先用户比例，其次按固定宽度换算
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
    // 最小宽度兜底也会回传一个值：与固定宽度基本一致时不算用户拖拽，否则会被当成偏好保存下来
    const isFixedWidth = Math.abs(tutorialPaneWidthForValue(value) - tutorialPaneFixedWidth.value) <= 12;
    tutorialPaneUserRatio.value = isFixedWidth ? null : value;
  }
  persistWorkbenchRatio();
};
const collapseEditorTutorialPane = () => {
  tutorialPaneCollapsed.value = true;
  persistWorkbenchRatio();
  nextTick(() => {
    attachWorkbenchObserver();
    updateEditorPane();
  });
};
const openEditorTutorialPane = () => {
  if (mobileTutorialOnly.value) {
    showToast(t('mobileTutorialOnly'));
    return;
  }
  narrowPaneUserOpened.tutorial = true;
  tutorialPaneCollapsed.value = false;
  persistWorkbenchRatio();
  activeNavTab.value = 'explorer';
  nextTick(() => {
    attachWorkbenchObserver();
    updateEditorPane();
  });
};
const onTutorialPaneExpand = (side: 'start' | 'end') => {
  if (side === 'end') openEditorTutorialPane();
};
const openTutorialQuizFromPane = (topicId: string) => {
  setTutorialTopicId(topicId);
  activeNavTab.value = 'tutorial';
  nextTick(() => tutorialViewRef.value?.openQuizExternally(topicId));
};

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
const handleResetLayout = () => {
  resetLayout();
  resetPaneSizes();
};
const handleResetSplitRatios = () => {
  resetSplitRatios();
  resetPaneSizes();
};

// ---- 独立编辑器窗口 ----
const mainWindowId = uid();
const DETACHED_GROUPS_KEY = 'python_you_detached_groups';
const DETACHED_PLACEMENTS_KEY = 'python_you_detached_placements';
const readDetachedGroupIds = (): string[] => {
  try {
    const raw = window.sessionStorage.getItem(DETACHED_GROUPS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
};
const readDetachedPlacements = (): Record<string, DetachedGroupPlacement> => {
  try {
    const raw = window.sessionStorage.getItem(DETACHED_PLACEMENTS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    return {};
  }
};
const detachedGroupIds = ref<string[]>(readDetachedGroupIds());
const detachedPlacements = ref<Record<string, DetachedGroupPlacement>>(readDetachedPlacements());
const persistDetachedGroupIds = () => {
  try {
    window.sessionStorage.setItem(DETACHED_GROUPS_KEY, JSON.stringify(detachedGroupIds.value));
  } catch (e) { /* 会话存储不可用时只保留内存态 */ }
};
const persistDetachedPlacements = () => {
  try {
    window.sessionStorage.setItem(DETACHED_PLACEMENTS_KEY, JSON.stringify(detachedPlacements.value));
  } catch (e) { /* 会话存储不可用时只保留内存态 */ }
};
const isGroupDetached = (groupId: string) => detachedGroupIds.value.includes(groupId);

const buildDetachedSnapshot = (groupId: string) => {
  const group = groups.value.find((g) => g.id === groupId);
  if (!group) return null;
  const tabs = group.tabIds
    .map((tabId) => openTabs.value.find((tab) => tab.id === tabId))
    .filter(Boolean)
    .map((tab) => ({ ...tab! }));
  return {
    groupId,
    tabs,
    activeTabId: group.activeTabId,
    cursors: { ...sessionCursors.value },
  };
};

const detachGroup = async (groupId: string) => {
  if (!nativeApi.available()) {
    showToast(t('detachUnsupportedWeb'));
    return;
  }
  const group = groups.value.find((g) => g.id === groupId);
  if (!group || isGroupDetached(groupId)) return;
  detachedGroupIds.value = detachedGroupIds.value
    .filter((id) => groups.value.some((g) => g.id === id))
    .concat(groupId);
  persistDetachedGroupIds();

  // 默认不占主窗口布局；最后一个组没有兄弟可分栏，仍保留占位避免主窗口无编辑器。
  const keepLayout = config.value.detachedKeepLayout === true;
  const nextPlacements = { ...detachedPlacements.value };
  if (keepLayout) {
    delete nextPlacements[groupId];
  } else {
    const placement = detachGroupFromLayout(groupId);
    if (placement) nextPlacements[groupId] = placement;
    else delete nextPlacements[groupId];
  }
  detachedPlacements.value = nextPlacements;
  persistDetachedPlacements();

  if (activeGroupId.value === groupId) {
    const next = groups.value.find((g) => g.id !== groupId);
    if (next) {
      focusedArea.value = 'editor';
      setActiveGroup(next.id);
    }
  }
  const detachedActiveTab = openTabs.value.find((tab) => tab.id === group.activeTabId);
  const title = detachedActiveTab?.name || 'Python You';
  const opened = await openDetachedEditorWindow(groupId, title);
  if (!opened) {
    detachedGroupIds.value = detachedGroupIds.value.filter((id) => id !== groupId);
    persistDetachedGroupIds();
    const placement = detachedPlacements.value[groupId];
    if (placement) {
      reattachGroupToLayout(placement);
      const next = { ...detachedPlacements.value };
      delete next[groupId];
      detachedPlacements.value = next;
      persistDetachedPlacements();
    }
    showToast(t('toastDetachWindowFailed'));
    return;
  }
  showToast(t('toastDetachedWindow'));
};

const reattachGroup = (groupId: string, notify = true) => {
  if (!isGroupDetached(groupId)) return;
  const placement = detachedPlacements.value[groupId];
  if (placement) {
    reattachGroupToLayout(placement);
    const next = { ...detachedPlacements.value };
    delete next[groupId];
    detachedPlacements.value = next;
    persistDetachedPlacements();
  }
  detachedGroupIds.value = detachedGroupIds.value.filter((id) => id !== groupId);
  persistDetachedGroupIds();
  if (notify) {
    void postEditorWindowMessage({ type: 'main:reattach', payload: { groupId } });
  }
  focusedArea.value = 'editor';
  setActiveGroup(groupId);
  showToast(t('toastReattachedWindow'));
};

const suppressDetachedBroadcast = new Set<string>();
const lastDetachedContent = new Map<string, { content: string; savedContent: string; isDirty: boolean }>();

const handleEditorWindowMessage = (message: { type: string; target?: string; source?: string; payload?: any }) => {
  if (!message || !message.type) return;
  if (message.type === 'detached:request') {
    const groupId = message.payload?.groupId;
    if (!groupId || !message.source) return;
    const snapshot = buildDetachedSnapshot(groupId);
    if (snapshot) {
      void postEditorWindowMessage({ type: 'main:snapshot', target: message.source, payload: snapshot });
    }
    return;
  }
  if (message.type === 'detached:content') {
    const { groupId, tabId, content } = message.payload || {};
    if (typeof groupId !== 'string' || typeof tabId !== 'string' || typeof content !== 'string') return;
    const group = groups.value.find((g) => g.id === groupId);
    const tab = openTabs.value.find((item) => item.id === tabId);
    if (!group || !tab || !group.tabIds.includes(tabId) || tab.content === content) return;
    suppressDetachedBroadcast.add(tabId);
    handleContentChange(tabId, content);
    window.setTimeout(() => suppressDetachedBroadcast.delete(tabId), 0);
    return;
  }
  if (message.type === 'detached:cursor') {
    if (message.payload?.path) handleCursorChange(message.payload);
    return;
  }
  if (message.type === 'detached:select-tab') {
    const { groupId, tabId } = message.payload || {};
    const group = groups.value.find((g) => g.id === groupId);
    if (!group || !group.tabIds.includes(tabId)) return;
    group.activeTabId = tabId;
    if (activeGroupId.value === groupId) activeEditorTabId.value = tabId;
    return;
  }
  if (message.type === 'detached:save-tab') {
    const tabId = message.payload?.tabId;
    if (typeof tabId === 'string') void handleSaveTab(tabId);
    return;
  }
  if (message.type === 'detached:close-tab') {
    const { groupId, tabId } = message.payload || {};
    if (typeof groupId === 'string' && typeof tabId === 'string') {
      forceCloseTab(tabId, groupId);
    }
    return;
  }
  if (message.type === 'detached:reattach') {
    const groupId = message.payload?.groupId;
    if (typeof groupId === 'string') reattachGroup(groupId, false);
  }
};

// 主窗口侧的内容变化同步给独立窗口（独立窗口回传的内容不回声）
watch(openTabs, () => {
  if (detachedGroupIds.value.length === 0) return;
  for (const groupId of detachedGroupIds.value) {
    const group = groups.value.find((g) => g.id === groupId);
    if (!group) continue;
    for (const tabId of group.tabIds) {
      if (suppressDetachedBroadcast.has(tabId)) continue;
      const tab = openTabs.value.find((item) => item.id === tabId);
      if (!tab) continue;
      const last = lastDetachedContent.get(tabId);
      if (last
        && last.content === tab.content
        && last.savedContent === tab.savedContent
        && last.isDirty === tab.isDirty) continue;
      lastDetachedContent.set(tabId, {
        content: tab.content,
        savedContent: tab.savedContent,
        isDirty: tab.isDirty,
      });
      void postEditorWindowMessage({
        type: 'main:content',
        payload: {
          groupId,
          tabId,
          content: tab.content,
          savedContent: tab.savedContent,
          isDirty: tab.isDirty,
        },
      });
    }
  }
}, { deep: true });
const editorUndoStates = reactive<Record<string, { canUndo: boolean; canRedo: boolean }>>({});
watch(activeGroupId, (id) => {
  editorUndoState.value = editorUndoStates[id] || { canUndo: false, canRedo: false };
});
// REPL 交互终端会话记录：提升到 App 级，切换页面时保留；内存态，应用重启自动清空
const replLogs = ref<ConsoleOutput[]>([]);

// 本地工作区根目录（Tauri 原生文件系统模式），null 表示纯虚拟工作区
const workspaceRootPath = ref<string | null>(null);
const engineLabel = computed(() => {
  const local = nativePython.statusLabel.value;
  if (local && local !== 'Pyodide') return local;
  const wasmVersion = pythonRunner.pyodideVersion.value;
  return wasmVersion ? tf('enginePyodide', { version: wasmVersion }) : local;
});

// 网页端全屏浏览：桌面端已有系统窗口按钮，手机端不提供
const isDocumentFullscreen = ref(false);
const canToggleFullscreen = computed(() => isWebEnv.value
  && !mobileTutorialOnly.value
  && !!document.documentElement.requestFullscreen);
const syncFullscreenState = () => {
  isDocumentFullscreen.value = document.fullscreenElement !== null;
};
const toggleFullscreen = async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch {
    // 浏览器拒绝（缺少用户手势或策略禁止）时保持原状态
  }
  syncFullscreenState();
};

watch(mobileTutorialOnly, (mobile) => {
  if (mobile) activeNavTab.value = 'tutorial';
}, { immediate: true });
watch(activeNavTab, (tab) => {
  if (mobileTutorialOnly.value && tab !== 'tutorial') {
    activeNavTab.value = 'tutorial';
    return;
  }
  if (isWebEnv.value && (tab === 'console' || tab === 'packages')) {
    activeNavTab.value = 'explorer';
  }
});

// ---- 全局底部状态栏：后台任务、行列定位、解释器、更新与通知 ----
// 任务状态集中在 utils/backendTasks 单例：包安装等子组件可直接登记并更新进度（FR-5.6）
const hasUpdate = computed(() => !!appUpdate.info?.hasUpdate);

const handleNavigateToUpdate = () => {
  activeNavTab.value = 'settings';
  updateDialogTrigger.value++;
};

const pluginPanels = computed(() => getPluginPanels());
const activePluginPanel = computed(() => {
  const tab = activeNavTab.value;
  if (!tab.startsWith('plugin:')) return undefined;
  const key = tab.slice(6);
  return pluginPanels.value.find((p) => `${p.pluginId}:${p.panel.id}` === key);
});

let pluginStyleEl: HTMLStyleElement | null = null;
let pluginRefreshTimer: number | undefined;

const refreshPluginRuntime = async () => {
  if (!pluginStyleEl) {
    pluginStyleEl = document.createElement('style');
    pluginStyleEl.id = 'plugin-css';
    document.head.appendChild(pluginStyleEl);
  }
  pluginStyleEl.textContent = await resolvePluginsCss();
  await activatePluginScripts();
};

const schedulePluginRefresh = () => {
  window.clearTimeout(pluginRefreshTimer);
  pluginRefreshTimer = window.setTimeout(() => { void refreshPluginRuntime(); }, 300);
};

// 插件目录已移到 WorkSpace 同级；watcher 用 @plugins/ 前缀区分插件文件
const isPluginPath = (path: string) => {
  const normalized = path.replace(/\\/g, '/').toLowerCase();
  return normalized === '@plugins' || normalized.startsWith('@plugins/');
};

let pluginRescanTimer: number | undefined;
const schedulePluginRescan = () => {
  if (!workspaceRootPath.value) return;
  window.clearTimeout(pluginRescanTimer);
  pluginRescanTimer = window.setTimeout(() => { void scanPlugins(); }, 500);
};

watch(pluginRevision, schedulePluginRefresh);

watch(workspaceRootPath, async (path) => {
  if (!path) {
    setPluginRoot(null);
    return;
  }
  await ensurePluginsDir();
  await scanPlugins();
}, { immediate: true });

// 当前面板所属插件被禁用/移除后回到代码编辑页，避免主区域空白
watch(pluginPanels, (panels) => {
  const tab = activeNavTab.value;
  if (!tab.startsWith('plugin:')) return;
  const key = tab.slice(6);
  if (!panels.some((entry) => `${entry.pluginId}:${entry.panel.id}` === key)) {
    activeNavTab.value = 'explorer';
  }
});

const pluginThemes = computed(() => getPluginThemes());
const appliedPluginThemeVars = new Set<string>();

const clearPluginThemeVars = () => {
  const root = document.documentElement;
  for (const key of appliedPluginThemeVars) root.style.removeProperty(key);
  appliedPluginThemeVars.clear();
};

watch(
  () => [config.value.pluginThemeId, pluginThemes.value] as const,
  ([themeId, themes]) => {
    clearPluginThemeVars();
    if (!themeId) return;
    const entry = themes.find((e) => `${e.pluginId}:${e.theme.id}` === themeId);
    if (!entry) return;
    const root = document.documentElement;
    for (const [key, value] of Object.entries(entry.theme.colors)) {
      // 主题契约只允许覆盖 CSS 变量，避免插件借 colors 设置任意样式属性
      if (!key.startsWith('--') || typeof value !== 'string') continue;
      root.style.setProperty(key, value);
      appliedPluginThemeVars.add(key);
    }
  },
  { immediate: true, flush: 'post' }
);

// ---- 插件宿主桥接：把编辑器 / 工作区 / 通知 / Python 能力交给插件 API ----
const editorChangeListeners = new Set<(file: { path: string; name: string; content: string; isDirty: boolean }) => void>();
const editorSaveListeners = new Set<(file: { path: string; name: string; content: string; isDirty: boolean }) => void>();
const lastTabContent = new Map<string, string>();

const activeEditorSnapshot = () => {
  const tab = activeTabObject.value;
  return tab ? { path: tab.path, name: tab.name, content: tab.content, isDirty: tab.isDirty } : null;
};

const emitEditorEvent = (
  listeners: Set<(file: { path: string; name: string; content: string; isDirty: boolean }) => void>,
  snapshot: { path: string; name: string; content: string; isDirty: boolean }
) => {
  for (const listener of listeners) {
    try {
      listener(snapshot);
    } catch (err) {
      console.warn('[plugin] editor listener failed', err);
    }
  }
};

const pluginWorkspaceRoot = () => {
  if (!workspaceRootPath.value) throw new Error(t('toastOpenWorkspaceFirst'));
  return workspaceRootPath.value;
};
const pluginRelativePath = (path: string) => (path.startsWith('/') ? path : `/${path}`);

setPluginHostBridge({
  toast: (message, action) => showToast(message, action),
  confirm: async (message, title) => window.confirm(title ? `${title}\n\n${message}` : message),
  executeAppCommand: async (id) => {
    const command = appCommands.value.find((item) => item.id === id);
    if (!command) return false;
    await command.run();
    return true;
  },
  editor: {
    getActiveFile: activeEditorSnapshot,
    getText(path) {
      if (!path) return activeEditorSnapshot()?.content ?? null;
      return openTabs.value.find((tab) => tab.path === path)?.content ?? null;
    },
    setText(text) {
      if (activeEditorTabId.value) handleContentChange(activeEditorTabId.value, text);
    },
    insertText(text) {
      sendEditorCommand('pluginInsertText', text);
    },
    replaceSelection(text) {
      sendEditorCommand('pluginReplaceSelection', text);
    },
    async openFile(path) {
      if (!workspaceRootPath.value) return false;
      const file = await findOrLoadFileByPath(workspaceItems.value, pluginRelativePath(path), workspaceRootPath.value);
      if (!file) return false;
      openFileInTab(file);
      return true;
    },
    onDidChange: (cb) => {
      editorChangeListeners.add(cb);
      return () => editorChangeListeners.delete(cb);
    },
    onDidSave: (cb) => {
      editorSaveListeners.add(cb);
      return () => editorSaveListeners.delete(cb);
    },
  },
  workspace: {
    async list(path) {
      const entries = await nativeApi.readDirectory(absPath(pluginWorkspaceRoot(), pluginRelativePath(path || '/')));
      return entries.map((entry) => ({ name: entry.name, isFolder: entry.isFolder }));
    },
    readFile(path) {
      return nativeApi.readFile(absPath(pluginWorkspaceRoot(), pluginRelativePath(path)));
    },
    writeFile(path, content) {
      return nativeApi.writeFile(absPath(pluginWorkspaceRoot(), pluginRelativePath(path)), content);
    },
    createFile(path, content) {
      return nativeApi.writeFile(absPath(pluginWorkspaceRoot(), pluginRelativePath(path)), content ?? '');
    },
    createDir(path) {
      const rel = pluginRelativePath(path);
      const parent = rel.slice(0, rel.lastIndexOf('/')) || '/';
      const name = rel.split('/').filter(Boolean).pop() || 'plugin-folder';
      return nativeApi.createDir(absPath(pluginWorkspaceRoot(), parent), name).then(() => undefined);
    },
    deletePath(path) {
      return nativeApi.deletePath(absPath(pluginWorkspaceRoot(), pluginRelativePath(path)));
    },
    renamePath(path, newName) {
      return nativeApi.renamePath(absPath(pluginWorkspaceRoot(), pluginRelativePath(path)), newName).then(() => undefined);
    },
    getRoot: () => workspaceRootPath.value,
  },
  applyTheme: (themeKey) => {
    config.value.pluginThemeId = themeKey || undefined;
  },
  python: {
    async run(code) {
      const outputs: { type: string; text: string }[] = [];
      const result = await pythonRunner.runCode(
        code,
        workspaceItems.value,
        (out) => {
          outputs.push({ type: out.type, text: out.text });
          consoleOutputs.value.push(out);
        },
        !!config.value.demoMode,
      );
      return { success: result.success, outputs };
    },
  },
});

// 保存成功后通知插件；内容变化对所有已打开标签统一广播
watch(openTabs, (tabs) => {
  const alive = new Set<string>();
  for (const tab of tabs) {
    alive.add(tab.id);
    const previous = lastTabContent.get(tab.id);
    if (previous !== undefined && previous !== tab.content) {
      emitEditorEvent(editorChangeListeners, { path: tab.path, name: tab.name, content: tab.content, isDirty: tab.isDirty });
    }
    lastTabContent.set(tab.id, tab.content);
  }
  for (const id of lastTabContent.keys()) {
    if (!alive.has(id)) lastTabContent.delete(id);
  }
}, { deep: true });

// ---- 命令面板：内置命令 + 插件命令 ----
const isCommandPaletteOpen = ref(false);

const appCommands = computed<PaletteCommand[]>(() => [
  { id: 'view.explorer', title: t('explorer'), group: t('commandGroupView'), icon: 'code', run: () => { activeNavTab.value = 'explorer'; } },
  { id: 'view.tutorial', title: t('navTutorial'), group: t('commandGroupView'), icon: 'school', run: () => { activeNavTab.value = 'tutorial'; } },
  { id: 'view.wrongbook', title: t('navWrongBook'), group: t('commandGroupView'), icon: 'history_edu', run: () => { activeNavTab.value = 'wrongbook'; } },
  { id: 'view.console', title: t('navConsole'), group: t('commandGroupView'), icon: 'terminal', run: () => { activeNavTab.value = 'console'; } },
  { id: 'view.packages', title: t('navPackages'), group: t('commandGroupView'), icon: 'package_2', run: () => { activeNavTab.value = 'packages'; } },
  { id: 'view.settings', title: t('navSettings'), group: t('commandGroupView'), icon: 'settings', run: () => { activeNavTab.value = 'settings'; } },
  { id: 'file.new', title: t('newFile'), group: t('commandGroupFile'), icon: 'note_add', keybinding: 'Ctrl+N', run: () => handleCreateFile(null, 'untitled.py') },
  { id: 'file.newFolder', title: t('newFolder'), group: t('commandGroupFile'), icon: 'create_new_folder', run: () => handleCreateFolder(null, 'new_folder') },
  { id: 'file.open', title: t('openFile'), group: t('commandGroupFile'), icon: 'file_open', run: () => handleMenuOpenFile() },
  { id: 'file.openFolder', title: t('openFolder'), group: t('commandGroupFile'), icon: 'folder_open', run: () => handleMenuOpenFolder() },
  { id: 'file.save', title: t('save'), group: t('commandGroupFile'), icon: 'save', keybinding: 'Ctrl+S', run: () => { if (activeEditorTabId.value) return handleSaveTab(activeEditorTabId.value); } },
  { id: 'editor.find', title: t('find'), group: t('commandGroupEditor'), icon: 'search', keybinding: 'Ctrl+F', run: () => sendEditorCommand('find') },
  { id: 'editor.replace', title: t('replace'), group: t('commandGroupEditor'), icon: 'find_replace', keybinding: 'Ctrl+H', run: () => sendEditorCommand('replace') },
  { id: 'editor.format', title: t('formatDoc'), group: t('commandGroupEditor'), icon: 'bolt_boost', run: () => activeEditor.value?.formatDocument() },
  { id: 'run.start', title: t('runCode'), group: t('commandGroupRun'), icon: 'play_arrow', keybinding: 'F5', run: () => activeEditor.value?.runCode() },
  { id: 'run.stop', title: t('stopCode'), group: t('commandGroupRun'), icon: 'stop', run: () => activeEditor.value?.stopCode() },
  ...(nativeApi.available() ? [{
    id: 'plugin.reload', title: t('commandReloadPlugins'), group: t('commandGroupPlugin'), icon: 'refresh',
    run: async () => {
      const result = await scanPlugins();
      showToast(result.ok
        ? (result.skipped > 0 ? tf('pluginScannedWithSkipped', { count: result.count, skipped: result.skipped }) : tf('pluginScanned', { count: result.count }))
        : tf('pluginScanFailed', { error: result.error || '' }));
    },
  }] : []),
]);

const pluginPaletteCommands = computed<PaletteCommand[]>(() => {
  const items = new Map<string, PaletteCommand>();
  for (const entry of getPluginCommands()) {
    const runtime = pluginRuntimeCommands.value.find((command) =>
      command.pluginId === entry.pluginId
      && (command.id === entry.command.id || command.id === `${entry.pluginId}:${entry.command.id}`));
    if (!runtime) continue;
    items.set(runtime.id, {
      id: runtime.id,
      title: runtime.title,
      group: getPlugin(entry.pluginId)?.manifest.name || entry.pluginId,
      icon: runtime.icon,
      keybinding: runtime.keybinding,
      run: runtime.run,
    });
  }
  for (const runtime of pluginRuntimeCommands.value) {
    if (items.has(runtime.id)) continue;
    items.set(runtime.id, {
      id: runtime.id,
      title: runtime.title,
      group: runtime.pluginName,
      icon: runtime.icon,
      keybinding: runtime.keybinding,
      run: runtime.run,
    });
  }
  return [...items.values()];
});

const paletteCommands = computed(() => {
  const commands = [...appCommands.value, ...pluginPaletteCommands.value];
  // 网页端没有 REPL 终端与包管理页
  return isWebEnv.value
    ? commands.filter((command) => command.id !== 'view.console' && command.id !== 'view.packages')
    : commands;
});

const handleGlobalKeydown = (e: KeyboardEvent) => {
  if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'p') {
    e.preventDefault();
    isCommandPaletteOpen.value = !isCommandPaletteOpen.value;
    return;
  }
  if (isCommandPaletteOpen.value) return;
  if (activeNavTab.value === 'explorer' && (e.ctrlKey || e.metaKey) && e.code === 'Backslash') {
    e.preventDefault();
    splitActiveGroup(e.shiftKey ? 'vertical' : 'horizontal');
    return;
  }
  if (activeNavTab.value === 'explorer' && e.altKey && !e.ctrlKey && !e.metaKey && /^[1-9]$/.test(e.key)) {
    const group = groups.value[Number(e.key) - 1];
    if (group) {
      e.preventDefault();
      setActiveGroup(group.id);
    }
    return;
  }
  for (const command of pluginRuntimeCommands.value) {
    if (!command.keybinding || !matchesKeybinding(e, command.keybinding)) continue;
    e.preventDefault();
    void runPluginAction(command, tf('pluginActivityShortcut', { name: command.title }), command.run);
    return;
  }
};

// 插件贡献的界面项：导航、工具栏、状态栏、右键菜单
const pluginNavItems = computed(() => pluginRuntimeNavItems.value);
const pluginToolbarItems = computed(() => pluginRuntimeToolbarButtons.value);
const pluginStatusItems = computed(() => pluginRuntimeStatusItems.value.map(({ id, text, icon, tooltip, alignment }) => ({ id, text, icon, tooltip, alignment })));
const pluginContextItems = computed(() => pluginRuntimeContextItems.value
  .filter((item) => item.types.includes(contextMenuState.value.type))
  .map((item) => ({ id: item.id, title: item.title, icon: item.icon })));

const handlePluginNavClick = (id: string) => {
  const item = pluginRuntimeNavItems.value.find((entry) => entry.id === id);
  if (item) void runPluginAction(item, tf('pluginActivityNav', { name: item.title }), item.run);
};
const handlePluginToolbarClick = (id: string) => {
  const item = pluginRuntimeToolbarButtons.value.find((entry) => entry.id === id);
  if (item) void runPluginAction(item, tf('pluginActivityToolbar', { name: item.title }), item.run);
};
const handlePluginStatusClick = (id: string) => {
  const item = pluginRuntimeStatusItems.value.find((entry) => entry.id === id);
  if (item?.run) void runPluginAction(item, tf('pluginActivityStatusBar', { id }), item.run);
};
const handlePluginContextAction = (id: string) => {
  const item = pluginRuntimeContextItems.value.find((entry) => entry.id === id);
  if (item) {
    void runPluginAction(item, tf('pluginActivityContextMenu', { name: item.title }), () => item.run({
      type: contextMenuState.value.type,
      path: contextMenuState.value.targetItem?.path,
    }));
  }
  contextMenuState.value.visible = false;
};

// 切换解释器（设置页 / 编辑器版本管理器弹窗）：写入配置并应用
const selectInterpreter = async (id: string) => {
  config.value.interpreter = id;
  addBackendTask('apply-interpreter', t('statusApplyingInterpreter'));
  try {
    await nativePython.applyInterpreter(id);
  } finally {
    finishBackendTask('apply-interpreter');
  }
};

// 版本管理器弹窗
const isInterpreterOpen = ref(false);
const interpreterError = ref('');
// 添加自定义解释器：选择 Python 可执行文件 → Rust 探测版本与真实路径 → 并入列表并切换
const handleAddInterpreter = async () => {
  interpreterError.value = '';
  const path = await nativeApi.pickFile();
  if (!path) return;
  addBackendTask('add-interpreter', t('statusAddingInterpreter'));
  try {
    const entry = await nativePython.addInterpreter(path);
    await selectInterpreter(entry.id);
    showToast(tf('interpreterAdded', { label: entry.label }));
  } catch (err: any) {
    interpreterError.value = t('interpreterAddFailed') + (err?.message || err);
    showToast(interpreterError.value);
  } finally {
    finishBackendTask('add-interpreter');
  }
};
const onInterpreterDialogChange = async (e: Event) => {
  await selectInterpreter((e.target as any).value as string);
};

// 依赖提示里的「安装本机 Python」：关掉提示，打开解释器弹窗 ——
// 本机一个 Python 都没检测到时，弹窗正文里会出现安装引导项（含后台下载）
const openInterpreterGuide = () => {
  resolveInstallConfirm(false);
  isInterpreterOpen.value = true;
};

/* ==================== 本机 Python 安装引导（解释器弹窗内） ==================== */
// 只在本机一个解释器都没检测到时出现：从清华镜像后台下载官方安装包（官方签名文件，
// 按版本号缓存在临时目录），下载完直接拉起安装程序；装好后点「重新检测」刷新列表，
// 引导项随本机解释器出现而消失。
const PYTHON_GUIDE_TASK = 'python-install';
const pythonGuideState = ref<'idle' | 'downloading' | 'installing'>('idle');
const pythonGuidePercent = ref<number | null>(null);
const pythonInstallerPath = ref('');
let stopPythonProgress: (() => void) | null = null;

const showPythonGuide = computed(
  () => nativeApi.available() && nativePython.versions.value.length === 0
);

// 可选的安装版本：列表来自镜像目录（Rust 侧会话内缓存，拉不到时退回内置默认版本），
// 默认选最新的一个
const pythonVersions = ref<string[]>([]);
const pythonVersion = ref('');

const loadPythonVersions = async () => {
  if (pythonVersions.value.length > 0) return;
  try {
    pythonVersions.value = await nativeApi.listPythonInstallers();
    pythonVersion.value = pythonVersions.value[0] || '';
  } catch {
    // 列表拿不到时不挡路：下载按钮在没选中版本时禁用，重开弹窗会再试
  }
};

const onPythonVersionChange = (e: Event) => {
  pythonVersion.value = String((e.target as any).value || '');
};

// 打开解释器弹窗时才去取版本列表（对话场景下用户就在等这个弹窗）
watch(isInterpreterOpen, (open) => {
  if (open) void loadPythonVersions();
});

const pythonGuideText = computed(() => {
  if (pythonGuideState.value === 'downloading') {
    return pythonGuidePercent.value === null
      ? t('pythonGuideDownloading')
      : tf('pythonGuideDownloadingPercent', { percent: pythonGuidePercent.value });
  }
  if (pythonGuideState.value === 'installing') return t('pythonGuideInstalling');
  return t('pythonGuideDesc');
});

const runPythonInstaller = async () => {
  try {
    await nativeApi.runPythonInstaller(pythonInstallerPath.value);
    pythonGuideState.value = 'installing';
  } catch (err: any) {
    pythonGuideState.value = 'idle';
    showToast(String(err?.message || err));
  }
};

const downloadPythonInstaller = async () => {
  if (pythonGuideState.value !== 'idle') return;
  pythonGuideState.value = 'downloading';
  pythonGuidePercent.value = null;
  addBackendTask(PYTHON_GUIDE_TASK, t('pythonGuideDownloading'));
  try {
    stopPythonProgress = await nativeApi.onPythonDownloadProgress((p) => {
      const percent = Math.min(100, Math.max(0, Math.round(p)));
      // 只接受单调递增：服务端长度与实际字节数不符时不来回跳
      if (pythonGuidePercent.value !== null && percent < pythonGuidePercent.value) return;
      pythonGuidePercent.value = percent;
      updateBackendTask(PYTHON_GUIDE_TASK, { progress: percent });
    });
    pythonInstallerPath.value = await nativeApi.downloadPythonInstaller(pythonVersion.value);
    finishBackendTask(PYTHON_GUIDE_TASK, 'done');
    showToast(t('pythonGuideDownloadedToast'));
    await runPythonInstaller();
  } catch (err: any) {
    finishBackendTask(PYTHON_GUIDE_TASK, 'failed');
    pythonGuideState.value = 'idle';
    showToast(t('pythonGuideFailedToast') + (err?.message || err));
  } finally {
    stopPythonProgress?.();
    stopPythonProgress = null;
  }
};

// 安装完成后重新检测：列表刷新，引导项随本机解释器出现而消失
const rescanInterpreters = async () => {
  await nativePython.applyInterpreter(config.value.interpreter);
  const count = nativePython.versions.value.length;
  showToast(count > 0 ? tf('pythonGuideDetected', { count }) : t('pythonGuideStillMissing'));
};


// 在（可能懒加载的）文件树中按路径查找文件；沿途未加载的文件夹从磁盘补载
const findOrLoadFileByPath = async (items: FSItem[], path: string, root: string): Promise<FSItem | null> => {
  for (const item of items) {
    if (item.path === path && !item.isFolder) return item;
    if (item.isFolder && (path.startsWith(item.path + '/') || path.startsWith(item.path + '\\'))) {
      if (item.children === undefined) {
        try {
          const entries = await nativeApi.readDirectory(absPath(root, item.path));
          item.children = fsEntriesToFSItems(entries, item.id, item.path);
        } catch (e) {
          item.children = [];
        }
      }
      const found = await findOrLoadFileByPath(item.children || [], path, root);
      if (found) return found;
    }
  }
  return null;
};


// Initialize Workspace from LocalStorage / 本地工作区
onMounted(async () => {

  // 检测本机 Python，用于引擎徽标展示（异步，不阻塞初始化）；
  // 标题栏后台任务列表同步记录检测任务
  if (nativeApi.available()) {
    addBackendTask('detect-python', t('statusDetectingPython'));
    nativePython.detect().finally(() => {
      finishBackendTask('detect-python');
    });
  }
  // Pyodide 引擎加载状态（首次运行代码时在后台加载）：
  // 开始加载登记任务，完成/失败后标记结束
  pythonRunner.onEngineLoading = (loading) => {
    if (loading) {
      addBackendTask('load-pyodide', t('statusLoadingPyodide'));
    } else {
      finishBackendTask('load-pyodide');
    }
  };
  // 预热 Pyodide：首次运行的 >1s 等待主要来自 Worker + WASM 加载，提前到启动后台完成。
  // 本机 Python 可用时 warmUpPyodide 自己跳过；演示模式不需要预加载。
  if (!config.value.demoMode) pythonRunner.warmUpPyodide();

  // 应用在用户目录生成文件（如运行用的临时工作区）时，用 snackbar 告知保存位置
  nativePython.onNotice = (message) => showToast(message);

  // 恢复/初始化工作区：
  // - Tauri 环境：由 Rust 在应用数据目录确保 WorkSpace 示例工作区存在（首次启动才写入），
  //   再加载最近打开的工作区（或默认的 WorkSpace）。
  // - 纯浏览器：恢复 localStorage 中的虚拟工作区。
  const loadVirtualWorkspace = () => {
    const savedWorkspace = safeStorage.getItem('python_you_workspace');
    if (savedWorkspace) {
      try {
        workspaceItems.value = JSON.parse(savedWorkspace);
        return;
      } catch (e) { }
    }
    workspaceItems.value = DEFAULT_WORKSPACE_ITEMS;
  };

  const savedRoot = safeStorage.getItem('python_you_workspace_root');
  if (nativeApi.available()) {
    // 优先复用已保存的工作区根目录：直接读取，跳过文件夹创建，避免每次启动重复建目录
    let loadedFromDisk = false;
    if (savedRoot) {
      try {
        // 先告知 Rust 工作区根目录：fs 命令将校验路径在根目录之内（NFR-5.2）
        await nativeApi.setWorkspaceRoot(savedRoot);
        loadingStatus.value = 'loadingEnsuringPluginDir';
        await ensurePluginsDir();
        loadingStatus.value = 'loadingScanningWorkspace';
        const entries = await nativeApi.readDirectory(savedRoot);
        workspaceRootPath.value = savedRoot;
        pythonRunner.workspaceRoot = savedRoot;
        workspaceItems.value = fsEntriesToFSItems(entries);
        safeStorage.setItem('python_you_workspace_root', savedRoot);
        await startWorkspaceWatcher();
        loadedFromDisk = true;
      } catch (e) {
        // 保存的根目录已失效，继续走首次创建流程
      }
    }
    if (!loadedFromDisk) {
      try {
        // 仅当文件夹不存在（或上次根目录失效）时才创建
        loadingStatus.value = 'loadingCreatingWorkspace';
        const defaultRoot = await nativeApi.ensureDefaultWorkspace();
        // 先告知 Rust 工作区根目录：fs 命令将校验路径在根目录之内（NFR-5.2）
        await nativeApi.setWorkspaceRoot(defaultRoot);
        loadingStatus.value = 'loadingEnsuringPluginDir';
        await ensurePluginsDir();
        loadingStatus.value = 'loadingScanningWorkspace';
        const entries = await nativeApi.readDirectory(defaultRoot);
        workspaceRootPath.value = defaultRoot;
        pythonRunner.workspaceRoot = defaultRoot;
        workspaceItems.value = fsEntriesToFSItems(entries);
        safeStorage.setItem('python_you_workspace_root', defaultRoot);
        await startWorkspaceWatcher();
      } catch (e) {
        // 磁盘工作区不可用，退回虚拟工作区
        loadVirtualWorkspace();
      }
    }
  } else {
    loadingStatus.value = 'loadingCreatingVirtualWorkspace';
    loadVirtualWorkspace();
    // 让「创建虚拟工作区」至少完成一次绘制，再进入会话恢复
    await new Promise<void>((resolve) => setTimeout(resolve, 16));
  }

  const savedConfig = safeStorage.getItem('python_you_config');
  if (savedConfig) {
    try {
      config.value = { ...config.value, ...JSON.parse(savedConfig) };
    } catch (e) { }
  }
  // FR-3.7：字号三入口统一为 12-24，历史配置可能存有区间外的旧值，启动时归一到区间内
  config.value.fontSize = Math.min(24, Math.max(12, Number(config.value.fontSize) || 15));
  // 网页端没有本机 Python：解释器一律用内置 WASM（导入的桌面端配置可能指向不存在的本机解释器）
  if (!nativeApi.available() && config.value.interpreter !== 'pyodide') {
    config.value.interpreter = 'pyodide';
  }

  // Open default main.py tab
  const mainFile = findFileByPath(workspaceItems.value, '/main.py');
  if (mainFile) {
    await ensureFileContent(mainFile);
    openFileInTab(mainFile);
  }

  // 恢复上次会话打开的标签页与光标位置
  loadingStatus.value = 'loadingRestoringSession';
  await restoreSession();

  // Update theme mode
  updateTheme();
  colorSchemeMedia = window.matchMedia('(prefers-color-scheme: dark)');
  colorSchemeMedia.addEventListener('change', updateTheme);

  // 关闭/刷新前确保会话（标签页 + 光标）落盘
  window.addEventListener('beforeunload', saveSession);

  // 不再无条件输出 "Demo Mode Active" 横幅（FR-4.6 演示模式诚实性）：
  // 实际引擎状态由运行时真实输出（本机 Python / Pyodide / 演示模式各有独立提示）
  isInitializing.value = false;
  // 首屏外壳绘制完成（等两帧，拿到的是已经排好版、画过一帧的时刻）
  perfMarkAfterFrame('shell-paint');
  void postEditorWindowMessage({ type: 'main:ready', source: mainWindowId });

  // 首次启动引导（FR-1.4）：弹窗无论何种情况只展示一次，随后永不开启——
  // 弹出时立即写入标记，用户以任何方式关闭（点按钮/取消/ESC）都不会再次出现
  const welcomeShown = safeStorage.getItem('python_you_welcome_shown');
  if (!welcomeShown) {
    isWelcomeOpen.value = true;
    safeStorage.setItem('python_you_welcome_shown', '1');
  }

  // 应用已保存的解释器选择（Rust 侧同步；detect 异步完成，不阻塞初始化）
  nativePython.applyInterpreter(config.value.interpreter);

  // 每次启动静默检查一次更新（设置里可关）：不阻塞启动、失败不打扰用户；
  // 查到新版时设置页的按钮会变成 filled 的「立即更新」（见 utils/appUpdate.ts）
  if (nativeApi.available() && !config.value.disableUpdateCheck) {
    void checkUpdateOnStartup();
  }

});

// Sync Workspace to LocalStorage
watch(workspaceItems, (newVal) => {
  // 原生模式磁盘即真相，无需把整棵树写回 localStorage——
  // 否则每次懒加载/读取文件内容都会触发深监听，同步序列化大工作区会阻塞主线程拖慢启动。
  if (!workspaceRootPath.value) {
    safeStorage.setItem('python_you_workspace', JSON.stringify(newVal));
  }
}, { deep: true });

watch(config, (newVal) => {
  safeStorage.setItem('python_you_config', JSON.stringify(newVal));
  updateTheme();
}, { deep: true });

// 工具栏字号加减：更新 config.fontSize，由上方 deep watch 自动持久化；
// 范围 12-24px（FR-3.7：与 Ctrl+滚轮缩放、设置页滑块三入口统一）
const changeFontSize = (delta: number) => {
  const cur = config.value.fontSize || 15;
  config.value.fontSize = Math.min(24, Math.max(12, cur + delta));
};

const handleJumpToSearchResult = async (p: { file: FSItem; line: number }) => {
  await handleSelectFile(p.file);
  window.setTimeout(() => sendEditorCommand('reveal', p.line), 60);
};

// 首次启动欢迎引导弹窗（FR-1.4）：无教程完成记录时打开
const isWelcomeOpen = ref(false);
const startTutorial = () => {
  isWelcomeOpen.value = false;
  activeNavTab.value = 'tutorial';
};

// 错题本「重新作答」：切回学习页，再把该题的测验直接打开
const openWrongBookQuizTopic = (topicId: string) => {
  if (!topicId) return;
  activeNavTab.value = 'tutorial';
  nextTick(() => tutorialViewRef.value?.openQuizExternally(topicId));
};

// 使用帮助弹窗
const isHelpOpen = ref(false);


// Theme handling
const isDarkAppearance = ref(false);
const updateTheme = () => {
  const root = window.document.documentElement;
  const isDark =
    config.value.themeMode === 'dark' ||
    (config.value.themeMode === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
  isDarkAppearance.value = isDark;

  if (isDark) {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
  root.dataset.contrast = config.value.contrastLevel || 'low';
};

// 手机端顶栏的亮暗切换：直接锁定到用户当前看到的反面，避免「跟随系统」状态下点按无变化
const toggleAppTheme = () => {
  config.value.themeMode = isDarkAppearance.value ? 'light' : 'dark';
  updateTheme();
};

// File Navigation & Helpers
function findFileByPath(items: FSItem[], path: string): FSItem | null {
  for (const item of items) {
    if (item.path === path && !item.isFolder) return item;
    if (item.isFolder && item.children) {
      const found = findFileByPath(item.children, path);
      if (found) return found;
    }
  }
  return null;
}

// 写盘并记录 mtime（保存前外部修改检测用）
const writeDiskFile = async (item: FSItem, abs: string, content: string) => {
  try {
    await nativeApi.writeFile(abs, content);
    item.mtime = await nativeApi.statMtime(abs);
    noteSelfChange(abs);
    // 应用内保存会刷新 watcher 基线，插件目录的改动要在这里主动触发重扫
    if (isPluginPath(item.path)) schedulePluginRescan();
  } catch (e) { }
};

// 读盘结果落到树节点 + 已打开标签页（只读/截断标记同步过去，编辑器据此出横幅）
const applyFileRead = (file: FSItem, read: { content: string; mtime: number; size: number; truncated: boolean }) => {
  file.content = read.content;
  file.mtime = read.mtime;
  file.size = read.size;
  file.readOnly = read.truncated;
  // 同步已打开的标签页；有未保存修改时保留用户内容（写盘前仍会走冲突检测）
  refreshTabContent(file, read.content);
  const tab = openTabs.value.find((item) => item.fileId === file.id || item.path === file.path);
  if (tab) {
    tab.readOnly = read.truncated;
    tab.truncatedBytes = read.truncated ? read.size : undefined;
    tab.size = read.size;
  }
};

// 按需加载文件内容（目录扫描时不预读，打开/运行/下载时才从磁盘读取）。
// force = true 忽略内存缓存强制回读：文件可能已被其他程序修改，重新打开时应看到磁盘上的最新内容。
// 先看预取缓存：hover 停留 120ms 已经读过一遍的话，这里省掉一次 IPC 往返；
// 命中要过 path+mtime(+size) 校验，校验不过按未命中处理。
const ensureFileContent = async (file: FSItem, force = false): Promise<void> => {
  if (!workspaceRootPath.value || file.isFolder) return;
  if (!force && file.content && file.content.length > 0) return;
  try {
    const abs = absPath(workspaceRootPath.value, file.path);
    perfOpenStart();
    const cached = prefetchCache.take(abs, { mtime: file.mtime, size: file.size });
    if (cached) {
      applyFileRead(file, cached);
      perfOpenDone();
      return;
    }
    const read = await nativeApi.readFileEx(abs);
    applyFileRead(file, read);
    perfOpenDone();
  } catch (e) { }
};

// ---- 工作区外部变更检测（轮询 + 后台状态显示） ----
let workspaceWatcher: WorkspaceWatcher | null = null;
let applyingWorkspaceChange = false;

const stopWorkspaceWatcher = () => {
  workspaceWatcher?.stop();
  workspaceWatcher = null;
};

// 退化轮询的候选目录：已展开的文件夹 + 打开标签所在目录（最多 40 个，避免展开很深时反而变贵）
const collectWatchCandidateDirs = (): string[] => {
  const dirs = new Set<string>();
  const walk = (items: FSItem[]) => {
    for (const item of items) {
      if (!item.isFolder) continue;
      dirs.add(item.path);
      if (item.isOpen && item.children) walk(item.children);
      if (dirs.size >= 40) return;
    }
  };
  walk(workspaceItems.value);
  for (const tab of openTabs.value) {
    const slash = tab.path.lastIndexOf('/');
    dirs.add(slash <= 0 ? '/' : tab.path.slice(0, slash));
  }
  return Array.from(dirs);
};

const startWorkspaceWatcher = async () => {
  stopWorkspaceWatcher();
  if (!workspaceRootPath.value) return;
  const watcher = new WorkspaceWatcher(
    (change) => { void applyWorkspaceChange(change); },
    collectWatchCandidateDirs
  );
  workspaceWatcher = watcher;
  await watcher.start();
  // 整树基线只给「手动刷新 / 退化对账」用，异步建立，不挡首屏
  void watcher.prime();
};

// 应用自身写入文件后：作废该路径的预取缓存（否则点开会命到旧内容）。
// 文件树的增删改由 Rust 索引的 diff 回来，不再整树重扫。
const noteSelfChange = (abs?: string) => { if (abs) prefetchCache.delete(abs); };

// 文件区标题栏的刷新按钮：立即扫描一次工作区，应用外部增删改
const refreshWorkspaceChanges = async () => {
  if (!workspaceRootPath.value) {
    showToast(t('workspaceRefreshVirtual'));
    return;
  }
  if (!workspaceWatcher) await startWorkspaceWatcher();
  await workspaceWatcher?.checkNow();
};

const sortTreeLevel = (items: FSItem[]) => {
  items.sort((a, b) => (a.isFolder !== b.isFolder)
    ? (a.isFolder ? -1 : 1)
    : a.name.toLowerCase().localeCompare(b.name.toLowerCase()));
};

const findFolderByPath = (items: FSItem[], path: string): FSItem | null => {
  for (const item of items) {
    if (!item.isFolder) continue;
    if (item.path === path) return item;
    if (item.children) {
      const found = findFolderByPath(item.children, path);
      if (found) return found;
    }
  }
  return null;
};

const removeItemByPath = (items: FSItem[], path: string): boolean => {
  const index = items.findIndex((item) => item.path === path);
  if (index >= 0) {
    items.splice(index, 1);
    return true;
  }
  for (const item of items) {
    if (item.isFolder && item.children && removeItemByPath(item.children, path)) return true;
  }
  return false;
};

// 把清单里的新条目挂到树上；父目录还没展开（children 未加载）时跳过，展开时会按需读盘
const findItemByPath = (items: FSItem[], path: string): FSItem | null => {
  for (const item of items) {
    if (item.path === path) return item;
    if (item.isFolder && item.children) {
      const found = findItemByPath(item.children, path);
      if (found) return found;
    }
  }
  return null;
};

const addEntryToTree = (entry: WorkspaceEntry) => {
  // 应用自己的写盘也会作为 diff 回来：已在树里的路径只更新元数据，不重复插入
  const existing = findItemByPath(workspaceItems.value, entry.path);
  if (existing) {
    if (!entry.isFolder) {
      existing.mtime = entry.mtime;
      existing.size = entry.size;
    }
    return;
  }
  const name = entry.path.split('/').filter(Boolean).pop() || entry.path;
  const parentPath = entry.path.slice(0, entry.path.lastIndexOf('/'));
  const node: FSItem = {
    id: nativeFileId(entry.path),
    name,
    path: entry.path,
    isFolder: entry.isFolder,
    parentId: null,
    isOpen: false
  };
  if (entry.isFolder) node.children = [];
  else {
    node.mtime = entry.mtime;
    node.size = entry.size;
  }

  if (!parentPath || parentPath === '/') {
    workspaceItems.value.push(node);
    sortTreeLevel(workspaceItems.value);
    return;
  }
  const parent = findFolderByPath(workspaceItems.value, parentPath);
  if (!parent || !Array.isArray(parent.children)) return;
  node.parentId = parent.id;
  parent.children.push(node);
  sortTreeLevel(parent.children);
};

// 应用外部变更：更新文件树、刷新受影响的已打开文件，并在标题栏后台指示区给出同步状态
const applyWorkspaceChange = async (change: WorkspaceChange) => {
  if (applyingWorkspaceChange) return;
  applyingWorkspaceChange = true;
  try {
    // 插件目录（@plugins/）不进入工作区文件树，只触发插件重扫
    const allPaths = [...change.added.map((entry) => entry.path), ...change.removed, ...change.modified];
    if (allPaths.some(isPluginPath)) schedulePluginRescan();

    const added = change.added.filter((entry) => !isPluginPath(entry.path));
    const removed = change.removed.filter((path) => !isPluginPath(path));
    const modified = change.modified.filter((path) => !isPluginPath(path));

    emitPluginWorkspaceChange({
      added: added.map((entry) => entry.path),
      removed,
      modified,
    });

    for (const path of removed) removeItemByPath(workspaceItems.value, path);
    for (const entry of added) addEntryToTree(entry);

    // 外部删除的文件：干净的标签页关闭；有未保存修改的保留，保存时重新写回磁盘
    for (const path of removed) {
      const tab = openTabs.value.find((t) => t.path === path);
      if (tab && !tab.isDirty) forceCloseTab(tab.id);
    }
    // 外部修改且已在标签页中打开的文件：回读磁盘（有未保存修改的标签页保留用户内容）
    for (const path of modified) {
      const file = findFileByPath(workspaceItems.value, path);
      if (file && openTabs.value.some((tab) => tab.fileId === file.id)) {
        await ensureFileContent(file, true);
      }
    }

  } finally {
    applyingWorkspaceChange = false;
  }
};


// 文件树 hover / 键盘焦点停留 120ms：预读内容进 LRU（8MB），点开时直接命中
const handlePrefetchFile = (file: FSItem) => {
  if (!file || file.isFolder || !workspaceRootPath.value) return;
  const abs = absPath(workspaceRootPath.value, file.path);
  schedulePrefetch(abs, async () => {
    const read = await nativeApi.readFileEx(abs);
    return { content: read.content, mtime: read.mtime, size: read.size, truncated: read.truncated, readOnly: read.readOnly };
  });
};

const handleSelectFile = async (file: FSItem) => {
  // 手动从文件树打开文件 = 离开教程流程：清除教程来源，
  // 否则教程分栏会一直保留上一次的代码题上下文
  clearTutorialSource();
  await ensureFileContent(file, true);
  openFileInTab(file);
};

const handleToggleFolder = async (item: FSItem) => {
  // 原生工作区：展开文件夹时按需取子目录（懒加载）。
  // 优先切常驻索引（一次 BTreeMap 区间查询），索引没就绪才退回 read_dir。
  if (item.isFolder && !item.isOpen && workspaceRootPath.value && item.children === undefined) {
    try {
      const entries = await nativeApi.listDirFromIndex(item.path);
      item.children = workspaceEntriesToFSItems(entries, item.id);
    } catch (e) {
      try {
        const entries = await nativeApi.readDirectory(absPath(workspaceRootPath.value, item.path));
        item.children = fsEntriesToFSItems(entries, item.id, item.path);
      } catch (err) {
        item.children = [];
      }
    }
  }
  item.isOpen = !item.isOpen;
};

// Create New File
const handleCreateFile = (parentId: string | null, name: string) => {
  const newFile: FSItem = {
    id: `file-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    name,
    path: parentId ? `${getParentPath(parentId)}/${name}` : `/${name}`,
    isFolder: false,
    content: `# ${name}\n\ndef main():\n    print("Hello from ${name}!")\n\nif __name__ == "__main__":\n    main()\n`,
    parentId
  };

  if (parentId) {
    const parent = findItemById(workspaceItems.value, parentId);
    if (parent && parent.isFolder) {
      if (!parent.children) parent.children = [];
      parent.children.push(newFile);
      parent.isOpen = true;
    }
  } else {
    workspaceItems.value.push(newFile);
  }

  // 原生工作区：在磁盘上创建文件并写入初始内容
  if (workspaceRootPath.value) {
    const parentAbs = parentId
      ? absPath(workspaceRootPath.value, getParentPath(parentId))
      : workspaceRootPath.value;
    writeDiskFile(newFile, absPath(parentAbs, `/${name}`), newFile.content || '');
  }


  openFileInTab(newFile);
};

// Create New Folder
const handleCreateFolder = (parentId: string | null, name: string) => {
  const newFolder: FSItem = {
    id: `folder-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    name,
    path: parentId ? `${getParentPath(parentId)}/${name}` : `/${name}`,
    isFolder: true,
    parentId,
    isOpen: true,
    children: []
  };

  if (parentId) {
    const parent = findItemById(workspaceItems.value, parentId);
    if (parent && parent.isFolder) {
      if (!parent.children) parent.children = [];
      parent.children.push(newFolder);
      parent.isOpen = true;
    }
  } else {
    workspaceItems.value.push(newFolder);
  }

  // 原生工作区：在磁盘上创建真实文件夹
  if (workspaceRootPath.value) {
    const parentAbs = parentId
      ? absPath(workspaceRootPath.value, getParentPath(parentId))
      : workspaceRootPath.value;
    nativeApi.createDir(parentAbs, name)
      .then(() => {
        noteSelfChange();
        if (isPluginPath(newFolder.path)) schedulePluginRescan();
      })
      .catch(() => { });
  }


};

// Rename File/Folder
const handleRenameItem = (item: FSItem, newName: string) => {
  const oldPath = item.path;
  item.name = newName;
  item.path = item.parentId ? `${getParentPath(item.parentId)}/${newName}` : `/${newName}`;

  // 文件夹重命名后同步子节点的相对路径
  if (item.isFolder && item.children) {
    rebaseChildrenPaths(item, oldPath, item.path);
  }

  // Update tabs if file renamed
  renameTabForFile(item, newName);

  // 原生工作区：重命名磁盘上的真实文件/文件夹
  if (workspaceRootPath.value) {
    nativeApi.renamePath(absPath(workspaceRootPath.value, oldPath), newName)
      .then(() => {
        noteSelfChange();
        if (isPluginPath(oldPath) || isPluginPath(item.path)) schedulePluginRescan();
      })
      .catch(() => { });
  }

};

const confirmDelete = () => {
  if (deleteTargetItem.value) {
    const item = deleteTargetItem.value;
    // 原生工作区：先删除磁盘上的真实文件/文件夹
    if (workspaceRootPath.value) {
      const deletedPath = item.path;
      nativeApi.deletePath(absPath(workspaceRootPath.value, deletedPath))
        .then(() => {
          noteSelfChange();
          if (isPluginPath(deletedPath)) schedulePluginRescan();
        })
        .catch(() => { });
    }
    removeItemFromTree(workspaceItems.value, item.id);
    // Close tab if open
    closeTabForFileId(item.id);
    pythonRunner.syncFileSystem(workspaceItems.value);

  }
  isDeleteDialogOpen.value = false;
  deleteTargetItem.value = null;
};

// Run file directly from tree
const handleRunFile = async (item: FSItem) => {
  await ensureFileContent(item, true);
  openFileInTab(item);
  activeNavTab.value = 'explorer';

  consoleOutputs.value.push({
    id: uid(),
    type: 'system',
    text: tf('infoExtractingFile', { name: item.name }),
    timestamp: new Date().toLocaleTimeString()
  });

  const runResult = await pythonRunner.runCode(item.content || '', workspaceItems.value, (out) => {
    consoleOutputs.value.push(out);
  }, config.value.demoMode);
  if (runResult.busy) showToast(t('toastRunnerBusy'));
};

// Download File
const handleDownloadFile = async (item: FSItem | EditorTab) => {
  // 文件树条目可能只有元信息，下载前补读内容；标签页在内存里就是内容的真相，不必回读磁盘
  if ('isFolder' in item) await ensureFileContent(item, true);
  const content = item.content || '';

  // 桌面端：直接写到「下载」文件夹，并把实际保存路径告知用户
  if (nativeApi.available()) {
    try {
      const path = await nativeApi.exportFile(item.name, content);
      showToast(tf('toastExportedPath', { name: item.name, path }), t('openFolder'), () => {
        nativeApi.revealItemInDir(path).catch(() => nativeApi.openPath(path.substring(0, Math.max(path.lastIndexOf('/'), path.lastIndexOf('\\')))));
      });
      return;
    } catch (err: any) {
      // 写盘失败（如无写权限）退回浏览器下载，保证导出仍可用且有反馈
      showToast(t('toastExportFailed') + (err?.message || err));
    }
  }

  // 浏览器：只能走 Blob 下载，落盘位置由浏览器决定
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = item.name;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast(t('toastExportedBrowser'));
};

// Import uploaded files
const handleImportFiles = async (files: FileList) => {
  for (let i = 0; i < files.length; i++) {
    const file = files[i];
    const text = await file.text();
    const newFile: FSItem = {
      id: `file-${Date.now()}-${i}`,
      name: file.name,
      path: `/${file.name}`,
      isFolder: false,
      content: text,
      parentId: null
    };
    workspaceItems.value.push(newFile);
  }
  showToast(t('toastImported'));
};


// Tree Helper Utilities
function findItemById(items: FSItem[], id: string): FSItem | null {
  for (const item of items) {
    if (item.id === id) return item;
    if (item.isFolder && item.children) {
      const found = findItemById(item.children, id);
      if (found) return found;
    }
  }
  return null;
}

function getParentPath(parentId: string): string {
  const parent = findItemById(workspaceItems.value, parentId);
  return parent ? parent.path : '';
}

function removeItemFromTree(items: FSItem[], id: string): boolean {
  const index = items.findIndex((i) => i.id === id);
  if (index !== -1) {
    items.splice(index, 1);
    return true;
  }
  for (const item of items) {
    if (item.isFolder && item.children) {
      if (removeItemFromTree(item.children, id)) return true;
    }
  }
  return false;
}

// 文件夹重命名后，把后代节点的相对路径前缀一并更新
function rebaseChildrenPaths(item: FSItem, oldPrefix: string, newPrefix: string) {
  if (!item.children) return;
  for (const child of item.children) {
    child.path = child.path.replace(oldPrefix, newPrefix);
    if (child.isFolder) rebaseChildrenPaths(child, oldPrefix, newPrefix);
  }
}

function isDescendantOf(item: FSItem, id: string): boolean {
  if (!item.children) return false;
  return item.children.some((child) => child.id === id || isDescendantOf(child, id));
}

// 移动文件夹时，已打开标签的路径也要跟着换，否则保存/会话恢复会指向旧位置
function syncMovedTabPaths(item: FSItem) {
  const tab = openTabs.value.find((t) => t.fileId === item.id);
  if (tab) {
    tab.path = item.path;
    tab.name = item.name;
  }
  item.children?.forEach(syncMovedTabPaths);
}

// 文件树拖拽落点：移动到目标文件夹（null = 工作区根目录）
const handleMoveItem = async (item: FSItem, targetFolderId: string | null) => {
  if (item.parentId === targetFolderId) return;
  const target = targetFolderId ? findItemById(workspaceItems.value, targetFolderId) : null;
  if (targetFolderId && (!target || !target.isFolder)) return;
  if (target && (target.id === item.id || (item.isFolder && isDescendantOf(item, target.id)))) return;

  // 懒加载文件夹：先把磁盘上的现有子项补齐，避免移动后目录里只剩被移动的项
  if (target && target.children === undefined) {
    target.children = [];
    if (workspaceRootPath.value) {
      try {
        const entries = await nativeApi.readDirectory(absPath(workspaceRootPath.value, target.path));
        target.children = fsEntriesToFSItems(entries, target.id, target.path);
      } catch {
        // 读盘失败时保留空列表；移动成功后再次展开会重新加载
      }
    }
  }

  const siblings = target ? (target.children ?? []) : workspaceItems.value;
  if (siblings.some((sibling) => sibling.id !== item.id && sibling.name.toLowerCase() === item.name.toLowerCase())) {
    showToast(t('moveNameConflict'));
    return;
  }

  const oldPath = item.path;
  if (!removeItemFromTree(workspaceItems.value, item.id)) return;
  item.parentId = target ? target.id : null;
  item.path = target ? `${target.path}/${item.name}` : `/${item.name}`;
  rebaseChildrenPaths(item, oldPath, item.path);

  if (target) {
    if (!target.children) target.children = [];
    target.children.push(item);
    target.isOpen = true;
    sortTreeLevel(target.children);
  } else {
    workspaceItems.value.push(item);
    sortTreeLevel(workspaceItems.value);
  }
  syncMovedTabPaths(item);

  // 原生工作区：移动磁盘上的真实文件/文件夹
  if (workspaceRootPath.value) {
    const targetAbs = target ? absPath(workspaceRootPath.value, target.path) : workspaceRootPath.value;
    nativeApi.movePath(absPath(workspaceRootPath.value, oldPath), targetAbs)
      .then(() => {
        noteSelfChange();
        if (isPluginPath(oldPath) || isPluginPath(item.path)) schedulePluginRescan();
      })
      .catch(() => { });
  }
  pythonRunner.syncFileSystem(workspaceItems.value);
};

// 教程/测验会话（useLearningSession）：来源 / 小节 / 通过态 / 缓冲区键 / 判分对比弹窗
const learning = useLearningSession({
  getActiveTab: () => activeTabObject.value,
  runCode: (code, files, onOut, demo) => pythonRunner.runCode(code, files, onOut, demo),
  getWorkspaceItems: () => workspaceItems.value,
  getDemoMode: () => !!config.value.demoMode,
  pushConsole: (out) => { consoleOutputs.value.push(out); },
  showToast,
  setActiveNavTab: (v: string) => { activeNavTab.value = v; },
  openQuizExternally: (topicId) => { tutorialViewRef.value?.openQuizExternally(topicId); },
  quizData: {
    getResult: (id, qid) => getQuizQuestionResult(id, qid),
    setResult: (id, qid, v) => setQuizQuestionResult(id, qid, v),
    syncCompletion: (id) => syncQuizCompletion(id)
  }
});
const {
  activeTutorialTopicId, activeTutorialSource, activeQuizPassed, quizCompareDialog, quizCompareRows,
  setTutorialTopicId, clearTutorialSource, beginTutorialLoad,
  handleCheckAnswerClick,
} = learning;

// 当前代码题在 tutorial_demo.py 里的草稿：切题 / 检查答案 / 输入停顿都落盘
const saveActiveQuizDraft = () => {
  const src = activeTutorialSource.value;
  const tab = activeTabObject.value;
  if (!src?.isQuiz || !src.questionId || !tab || tab.name !== 'tutorial_demo.py') return;
  setQuizCodeDraft(src.id, src.questionId, tab.content || '');
};

let quizDraftTimer: number | null = null;
watch(() => activeTabObject.value?.content, (content) => {
  const src = activeTutorialSource.value;
  if (!src?.isQuiz || !src.questionId || activeTabObject.value?.name !== 'tutorial_demo.py') return;
  if (quizDraftTimer !== null) window.clearTimeout(quizDraftTimer);
  quizDraftTimer = window.setTimeout(() => {
    setQuizCodeDraft(src.id, src.questionId || '', content || '');
    quizDraftTimer = null;
  }, 400);
});

// 代码题题目：只有正在看 tutorial_demo.py 时才算当前题目，
// 切到其它文件后题目跟着隐藏，避免检查答案/返回教程的上下文残留
const activeQuizTask = computed(() => {
  const src = activeTutorialSource.value;
  if (!src?.isQuiz || !src.question || !src.questionId) return null;
  if (activeTabObject.value?.name !== 'tutorial_demo.py') return null;
  const questions = getTopicQuiz(src.id)?.questions || [];
  const codeQuestions = questions.filter((q) => q.type === 'code');
  const codeIndex = codeQuestions.findIndex((q) => q.id === src.questionId);
  const codeQuestion = codeIndex >= 0 ? codeQuestions[codeIndex] : null;
  return {
    topicId: src.id,
    topicTitle: src.title.replace(t('quizSuffix'), ''),
    questionId: src.questionId,
    questionNumber: codeIndex >= 0 ? questions.length - codeQuestions.length + codeIndex + 1 : undefined,
    question: src.question,
    hint: src.hint,
    starterCode: codeQuestion?.type === 'code' ? codeQuestion.starterCode : undefined,
    expectedOutput: src.expectedOutput,
    passed: activeQuizPassed.value,
  };
});

const handleCheckAnswerWithDraft = () => {
  saveActiveQuizDraft();
  handleCheckAnswerClick();
};

const returnToQuizFromEditor = () => {
  if (!activeQuizTask.value) return;
  safeStorage.setItem('python_you_quiz_focus_topic', activeQuizTask.value.topicId);
  openTutorialQuizFromPane(activeQuizTask.value.topicId);
};

// Load tutorial code to editor：会话状态（来源/小节/通过态/缓冲区键）在 useLearningSession 设置，
// 本函数只负责 tutorial_demo.py 的工作区缓冲（落盘 + 开标签）
const handleLoadTutorialCodeToEditor = (payload: { code: string; topicId: string; topicTitle: string; isQuiz?: boolean; questionId?: string; expectedOutput?: string; question?: string; hint?: string } | string) => {
  if (mobileTutorialOnly.value) {
    showToast(t('mobileTutorialOnly'));
    return;
  }
  const incoming = typeof payload === 'string' ? null : payload;
  const isQuizLoad = !!incoming?.isQuiz;

  // 先把上一题的编辑器内容存进草稿，再允许新题/文章示例覆盖 tutorial_demo.py
  saveActiveQuizDraft();

  let demoFile = workspaceItems.value.find((item) => item.name === 'tutorial_demo.py');
  const existingTab = openTabs.value.find(
    (tab) => (demoFile && (tab.fileId === demoFile.id || tab.path === demoFile.path))
      || tab.path === '/tutorial_demo.py'
  );

  // 从文章导入示例会覆盖用户正在写的非测验代码：先确认，避免手一滑丢掉内容
  if (!isQuizLoad) {
    const existingContent = (existingTab?.content ?? demoFile?.content ?? '').trim();
    const incomingCode = (typeof payload === 'string' ? payload : payload.code).trim();
    if (existingContent && existingContent !== incomingCode && !window.confirm(t('confirmOverwriteDemo'))) {
      return;
    }
  }

  const { code, topicId, isQuiz, questionId, bufferKey, prevBufferKey } = beginTutorialLoad(payload);

  // 文件已打开时按「当前焦点组 → 其它正在显示该文件的组」决定落点，
  // 不新建重复标签，也不在文件只存在于后台标签时改动界面
  let focusTarget: { tabId: string; groupId: string } | null = null;
  if (existingTab) {
    const activeGroup = groups.value.find((group) => group.id === activeGroupId.value);
    if (activeGroup?.tabIds.includes(existingTab.id)) {
      focusTarget = { tabId: existingTab.id, groupId: activeGroup.id };
    } else {
      const visibleGroup = groups.value.find((group) => group.activeTabId === existingTab.id);
      if (!visibleGroup) return;
      focusTarget = { tabId: existingTab.id, groupId: visibleGroup.id };
    }
  }

  // 同一道题重复载入（编辑器 ↔ 测验来回切换）时保留已写入的作答：
  // 用起始代码覆盖会把用户写好的答案改掉，之后的「检查答案」就会拿起始代码判分
  const keepAnswer = isQuiz && !!questionId && !!existingTab && prevBufferKey === bufferKey;
  // 换到另一道代码题时优先恢复那道题的草稿；没有草稿才用起始代码
  const draftCode = isQuiz && questionId ? getQuizCodeDraft(topicId, questionId) : '';
  const contentToLoad = draftCode || code;

  if (!demoFile) {
    demoFile = {
      id: 'tutorial_demo_' + Date.now(),
      name: 'tutorial_demo.py',
      path: '/tutorial_demo.py',
      isFolder: false,
      parentId: null,
      content: contentToLoad
    };
    workspaceItems.value.push(demoFile);
  }
  if (!keepAnswer) {
    demoFile.content = contentToLoad;
    // 本地工作区：把 tutorial_demo.py 落盘，保证重启后仍在工作区里
    if (workspaceRootPath.value) {
      writeDiskFile(demoFile, absPath(workspaceRootPath.value, '/tutorial_demo.py'), contentToLoad);
    }
    // 同步到已打开的标签页，编辑器立即显示最新代码（新题载入强制覆盖，不保留旧作答）
    if (existingTab) refreshTabContent(demoFile, contentToLoad, true);
  }

  if (isQuiz && questionId) {
    setQuizCodeDraft(topicId, questionId, keepAnswer ? (existingTab?.content || contentToLoad) : contentToLoad);
  }

  activeNavTab.value = 'explorer';
  if (focusTarget) handleSelectTab(focusTarget.tabId, focusTarget.groupId);
  else openFileInTab(demoFile);
  // 题目合并到右侧教程分栏：分栏收起时先展开，否则题干看不到
  if (isQuizLoad && isTutorialPaneCollapsed.value) openEditorTutorialPane();
  showToast(keepAnswer ? t('toastTutorialCodeKept') : t('toastTutorialCodeLoaded'));
};

const tutorialViewRef = ref<InstanceType<typeof TutorialView> | null>(null);

// 格式化（补空格 + 按 Python 语法重排缩进）只对 .py 生效：其它文件按 Python 规则改会破坏正文
const canFormatDoc = computed(() => !!activeTabObject.value?.name.endsWith('.py'));

/* 全局滚动条 hover 显示（VS Code 风格）：
   mouseover 时沿 composedPath（含 shadow DOM 内元素）找第一个可滚动容器，
   给其 shadow host（或自身）挂 .scroll-hover 类 → 组件库 shadow 内滚动条
   显示半透明（index.css .scroll-hover 变量）；document 树滚动条走
   WebKit 伪元素 :hover，无需此类。
   不能用全局 :hover 规则代替（body 恒 hover 会污染变量继承导致常显）。 */
let scrollHoverEl: HTMLElement | null = null;
const findScrollContainer = (path: EventTarget[]): HTMLElement | null => {
  for (const node of path) {
    if (node instanceof HTMLElement) {
      const s = getComputedStyle(node);
      const scrollable = (s.overflowY === 'auto' || s.overflowY === 'scroll') &&
        (node.scrollHeight > node.clientHeight + 1 || node.scrollWidth > node.clientWidth + 1);
      if (scrollable) {
        // shadow 内元素：类挂到 host（document 树 CSS 匹配不到 shadow 内元素，
        // 变量经 host 继承进 shadow）
        const root = node.getRootNode();
        return (root instanceof ShadowRoot && root.host instanceof HTMLElement) ? root.host : node;
      }
    }
  }
  return null;
};
const handleScrollHover = (e: Event) => {
  const container = findScrollContainer(e.composedPath());
  if (container === scrollHoverEl) return;
  scrollHoverEl?.classList.remove('scroll-hover');
  scrollHoverEl = container;
  container?.classList.add('scroll-hover');
};
const clearScrollHover = () => {
  scrollHoverEl?.classList.remove('scroll-hover');
  scrollHoverEl = null;
};

// ---- 编辑器组上下文：递归布局节点只取 node，其余状态和动作从这里注入 ----
const registerEditor = (groupId: string, instance: any) => {
  if (instance) editorInstances[groupId] = instance;
};

const unregisterEditor = (groupId: string) => {
  delete editorInstances[groupId];
};

const handleGroupUndoState = (groupId: string, state: { canUndo: boolean; canRedo: boolean }) => {
  editorUndoStates[groupId] = state;
  if (groupId === activeGroupId.value) editorUndoState.value = state;
};

const handleTabDrop = (payload: { tabId: string; fromGroupId: string; target: TabDropTarget }) => {
  const { tabId, fromGroupId, target } = payload;
  if (target.kind === 'tab') {
    moveTab(tabId, target.groupId, target.index, fromGroupId);
    return;
  }
  if (target.edge === 'center') {
    // 拖回本组编辑区不改变顺序；只有跨组才移动
    if (fromGroupId !== target.groupId) moveTab(tabId, target.groupId, undefined, fromGroupId);
    return;
  }
  const orientation: SplitOrientation =
    target.edge === 'left' || target.edge === 'right' ? 'horizontal' : 'vertical';
  const position = target.edge === 'left' || target.edge === 'top' ? 'before' : 'after';
  splitGroup(target.groupId, orientation, tabId, true, position, fromGroupId);
};

const handleTabContextSplit = (orientation: 'horizontal' | 'vertical') => {
  const target = contextMenuState.value.tabTarget;
  if (!target) return;
  splitGroup(target.groupId, orientation, target.tabId, false, 'after');
};

const handleGroupContextSplit = (orientation: 'horizontal' | 'vertical') => {
  const groupId = contextMenuState.value.tabGroupId;
  if (!groupId) return;
  const group = groups.value.find((g) => g.id === groupId);
  splitGroup(groupId, orientation, group?.activeTabId || null, false, 'after');
};

const editorCtx = reactive({
  openTabs,
  groups,
  layout: editorLayout,
  activeGroupId,
  detachedGroupIds,
  focusedArea,
  config,
  codeTheme: resolvedCodeTheme,
  workspaceItems,
  workspaceRoot: workspaceRootPath,
  sessionCursors,
  editorCommand,
  actions: {
    registerEditor,
    unregisterEditor,
    setActiveGroup: (groupId: string) => {
      focusedArea.value = 'editor';
      setActiveGroup(groupId);
    },
    selectTab: (groupId: string, tabId: string) => handleSelectTab(tabId, groupId),
    closeTab: (tabId: string, groupId: string) => handleCloseTab(tabId, groupId),
    contentChange: handleContentChange,
    saveTab: handleSaveTab,
    cursorChange: onEditorCursorChange,
    addConsoleOutput: (output: ConsoleOutput) => consoleOutputs.value.push(output),
    contextmenuEditor: (event: MouseEvent) => openContextMenu(event, 'editor'),
    contextmenuTab: openTabContextMenu,
    contextmenuTabBar: openTabBarContextMenu,
    jumpToFile: handleJumpToSearchResult,
    showToast,
    undoState: handleGroupUndoState,
    copyResult: handleEditorCopyResult,
    dropTab: handleTabDrop,
    setRatio: setSplitRatio,
    collapseSplit,
    splitActive: splitActiveGroup,
    splitGroupAt: (groupId: string, orientation: SplitOrientation, position: 'before' | 'after' = 'after') => {
      const group = groups.value.find((g) => g.id === groupId);
      splitGroup(groupId, orientation, group?.activeTabId || null, false, position);
    },
    detachGroup,
    reattachGroup,
    closeGroup,
  },
});
provide('editorCtx', editorCtx);

const handleGlobalFocusIn = (e: FocusEvent) => {
  const target = e.target as HTMLElement | null;
  if (target?.closest('.terminal-pane')) {
    focusedArea.value = 'terminal';
  } else if (target?.closest('.editor-group-wrap')) {
    focusedArea.value = 'editor';
  }
};

let unlistenEditorWindow: (() => void) | null = null;
let colorSchemeMedia: MediaQueryList | null = null;
const preventContextMenu = (e: Event) => e.preventDefault();
onMounted(async () => {
  document.addEventListener('contextmenu', preventContextMenu);
  document.addEventListener('focusin', handleGlobalFocusIn, true);
  document.addEventListener('mousedown', handleDocumentMousedown, true);
  document.addEventListener('mouseover', handleScrollHover);
  document.addEventListener('mouseleave', clearScrollHover);
  document.addEventListener('keydown', handleGlobalKeydown);
  document.addEventListener('fullscreenchange', syncFullscreenState);
  syncFullscreenState();
  unlistenEditorWindow = await onEditorWindowMessage(handleEditorWindowMessage);
  await refreshWindowMaximized();
  stopWindowMaximizedWatch = await onWindowMaximizedChange((value) => {
    isWindowMaximizedState.value = value;
  });
  if (activeNavTab.value === 'explorer') nextTick(attachWorkbenchObserver);
});

onBeforeUnmount(() => {
  unlistenEditorWindow?.();
  unlistenEditorWindow = null;
  stopWindowMaximizedWatch?.();
  stopWindowMaximizedWatch = null;
  document.removeEventListener('contextmenu', preventContextMenu);
  document.removeEventListener('focusin', handleGlobalFocusIn, true);
  document.removeEventListener('mousedown', handleDocumentMousedown, true);
  document.removeEventListener('mouseover', handleScrollHover);
  document.removeEventListener('mouseleave', clearScrollHover);
  document.removeEventListener('keydown', handleGlobalKeydown);
  document.removeEventListener('fullscreenchange', syncFullscreenState);
  window.removeEventListener('beforeunload', saveSession);
  colorSchemeMedia?.removeEventListener('change', updateTheme);
  colorSchemeMedia = null;
  workbenchObserver?.disconnect();
  workbenchSplitObserver?.disconnect();
  workbenchObserver = null;
  setPluginHostBridge(null);
});
</script>

<template>
  <div class="app-container" :class="{ 'is-mobile-tutorial': mobileTutorialOnly }"
    :data-env="isWebEnv ? 'web' : 'desktop'" :data-size="sizeClass">
    <m3e-nav-rail v-if="!mobileTutorialOnly" id="nav-rail">

      <!-- Primary destinations -->
      <m3e-nav-item data-tab="explorer" :selected="activeNavTab === 'explorer'" @click="activeNavTab = 'explorer'">
        <span slot="icon" class="material-symbols-rounded">code</span>
        <span slot="selected-icon" class="material-symbols-rounded-fill">code</span>
        {{ t('explorer') }}
      </m3e-nav-item>
      <m3e-nav-item data-tab="tutorial" :selected="activeNavTab === 'tutorial'" @click="activeNavTab = 'tutorial'">
        <span slot="icon" class="material-symbols-rounded">school</span>
        <span slot="selected-icon" class="material-symbols-rounded-fill">school</span>
        {{ t('navTutorial') }}
      </m3e-nav-item>
      <m3e-nav-item data-tab="wrongbook" :selected="activeNavTab === 'wrongbook'" @click="activeNavTab = 'wrongbook'">
        <span slot="icon" class="material-symbols-rounded">history_edu</span>
        <span slot="selected-icon" class="material-symbols-rounded-fill">history_edu</span>
        {{ t('navWrongBook') }}
      </m3e-nav-item>
      <m3e-nav-item v-if="!isWebEnv" data-tab="console" :selected="activeNavTab === 'console'" @click="activeNavTab = 'console'">
        <span slot="icon" class="material-symbols-rounded">terminal</span>
        <span slot="selected-icon" class="material-symbols-rounded-fill">terminal</span>
        {{ t('navConsole') }}
      </m3e-nav-item>
      <m3e-nav-item v-if="!isWebEnv" data-tab="packages" :selected="activeNavTab === 'packages'" @click="activeNavTab = 'packages'">
        <span slot="icon" class="material-symbols-rounded">package_2</span>
        <span slot="selected-icon" class="material-symbols-rounded-fill">package_2</span>
        {{ t('navPackages') }}
      </m3e-nav-item>

      <m3e-nav-item v-for="entry in pluginPanels" :key="`plugin-nav-${entry.pluginId}-${entry.panel.id}`"
        :data-tab="`plugin:${entry.pluginId}:${entry.panel.id}`"
        :selected="activeNavTab === `plugin:${entry.pluginId}:${entry.panel.id}`"
        @click="activeNavTab = `plugin:${entry.pluginId}:${entry.panel.id}`">
        <span slot="icon" class="material-symbols-rounded">{{ entry.panel.icon || 'extension' }}</span>
        <span slot="selected-icon" class="material-symbols-rounded-fill">{{ entry.panel.icon || 'extension' }}</span>
        {{ entry.panel.title }}
      </m3e-nav-item>

      <m3e-nav-item v-for="entry in pluginNavItems" :key="`plugin-action-nav-${entry.id}`"
        :data-tab="entry.id" @click="handlePluginNavClick(entry.id)">
        <span slot="icon" class="material-symbols-rounded">{{ entry.icon || 'extension' }}</span>
        {{ entry.title }}
      </m3e-nav-item>

      <m3e-nav-item class="nav-rail-settings" data-tab="settings" :selected="activeNavTab === 'settings'"
        @click="activeNavTab = 'settings'">
        <span slot="icon" class="material-symbols-rounded">settings</span>
        <span slot="selected-icon" class="material-symbols-rounded-fill">settings</span>
        {{ t('navSettings') }}
      </m3e-nav-item>
    </m3e-nav-rail>

    <!-- 2. Right Main Column (Title Bar + Workspace Content) -->
    <div class="app-main-column" @click="closeMenus">
      <!-- Title Bar: Title on left, 3 window controls on right -->
      <div v-if="!mobileTutorialOnly" class="windows-title-bar" :data-tauri-drag-region="isWebEnv ? null : ''">
        <div v-if="activeNavTab === 'explorer'" class="app-top-menu-bar" @click.stop>
          <m3e-menu id="fileMenu">
            <m3e-menu-item @click="handleCreateFile(null, 'untitled.py')">
              <span slot="icon" class="material-symbols-rounded">note_add</span>
              {{ t('newFile') }}
            </m3e-menu-item>
            <m3e-menu-item @click="handleCreateFolder(null, 'new_folder')">
              <span slot="icon" class="material-symbols-rounded">create_new_folder</span>
              {{ t('newFolder') }}
            </m3e-menu-item>

            <m3e-divider></m3e-divider>

            <m3e-menu-item @click="handleMenuOpenFile">
              <span slot="icon" class="material-symbols-rounded">file_open</span>
              {{ t('openFile') }}
            </m3e-menu-item>
            <m3e-menu-item @click="handleMenuOpenFolder">
              <span slot="icon" class="material-symbols-rounded">folder_open</span>
              {{ t('openFolder') }}
            </m3e-menu-item>
            <m3e-divider></m3e-divider>
            <m3e-menu-item @click="activeEditorTabId && handleSaveTab(activeEditorTabId)">
              <span slot="icon" class="material-symbols-rounded">save</span>
              {{ t('save') }}
            </m3e-menu-item>
            <m3e-menu-item v-if="isBrowserMode" @click="activeTabObject && handleDownloadFile(activeTabObject)">
              <span slot="icon" class="material-symbols-rounded">download</span>
              {{ t('downloadFile') }}
            </m3e-menu-item>
          </m3e-menu>

          <m3e-menu id="editMenu">
            <m3e-menu-item @click="sendEditorCommand('copy')">
              <span slot="icon" class="material-symbols-rounded">content_copy</span>
              {{ t('copy') }}
            </m3e-menu-item>
            <m3e-menu-item @click="sendEditorCommand('cut')">
              <span slot="icon" class="material-symbols-rounded">content_cut</span>
              {{ t('cut') }}
            </m3e-menu-item>
            <m3e-menu-item @click="sendEditorCommand('paste')">
              <span slot="icon" class="material-symbols-rounded">content_paste</span>
              {{ t('paste') }}
            </m3e-menu-item>
            <m3e-divider></m3e-divider>
            <m3e-menu-item @click="sendEditorCommand('find')">
              <span slot="icon" class="material-symbols-rounded">search</span>
              {{ t('find') }}
            </m3e-menu-item>
            <m3e-menu-item @click="sendEditorCommand('replace')">
              <span slot="icon" class="material-symbols-rounded">find_replace</span>
              {{ t('replace') }}
            </m3e-menu-item>
          </m3e-menu>

          <m3e-menu id="layoutMenu">
            <m3e-menu-item @click="handleResetLayout">
              <span slot="icon" class="material-symbols-rounded">restart_alt</span>
              {{ t('resetLayout') }}
            </m3e-menu-item>
            <m3e-divider></m3e-divider>
            <m3e-menu-item @click="splitActiveGroup('horizontal')">
              <span slot="icon" class="material-symbols-rounded">splitscreen_right</span>
              {{ t('splitEditorRight') }}
            </m3e-menu-item>
            <m3e-menu-item @click="splitActiveGroup('vertical')">
              <span slot="icon" class="material-symbols-rounded">splitscreen_bottom</span>
              {{ t('splitEditorDown') }}
            </m3e-menu-item>
            <m3e-menu-item v-if="!isWebEnv" :disabled="isGroupDetached(activeGroupId)" @click="detachGroup(activeGroupId)">
              <span slot="icon" class="material-symbols-rounded">open_in_new</span>
              {{ t('detachGroupFromLayout') }}
            </m3e-menu-item>
            <m3e-divider></m3e-divider>
            <m3e-menu-item :disabled="groups.length <= 1" @click="closeGroup(activeGroupId)">
              <span slot="icon" class="material-symbols-rounded">close</span>
              {{ t('closeEditorGroup') }}
            </m3e-menu-item>
            <m3e-menu-item @click="handleResetSplitRatios">
              <span slot="icon" class="material-symbols-rounded">grid_view</span>
              {{ t('resetPaneSizes') }}
            </m3e-menu-item>
          </m3e-menu>

          <m3e-button size="extra-small">
            <m3e-menu-trigger for="fileMenu">{{ t('fileMenu') }}</m3e-menu-trigger>
          </m3e-button>

          <m3e-button size="extra-small">
            <m3e-menu-trigger for="editMenu">{{ t('editMenu') }}</m3e-menu-trigger>
          </m3e-button>

          <m3e-button size="extra-small">
            <m3e-menu-trigger for="layoutMenu">{{ t('layoutMenu') }}</m3e-menu-trigger>
          </m3e-button>
        </div>

        <div v-else class="title-bar-brand">
          <span>Python You</span>
        </div>


        <!-- 网页端环境提示条（FR-6.8）：与非 Tauri 环境的标题栏同一行，不额外占用纵向空间 -->
        <div v-if="isWebEnv && !mobileTutorialOnly" class="web-env-banner">
          <span class="material-symbols-rounded web-env-icon">info</span>
          <span class="web-env-text">{{ t('webEnvBanner') }}</span>
        </div>

        <div class="windows-controls">
          <m3e-icon-button v-if="canToggleFullscreen" id="titlebar-fullscreen" size="extra-small"
            :title="isDocumentFullscreen ? t('exitFullscreen') : t('enterFullscreen')" @click="toggleFullscreen">
            <span class="material-symbols-rounded">{{ isDocumentFullscreen ? 'fullscreen_exit' : 'fullscreen' }}</span>
          </m3e-icon-button>
          <m3e-icon-button v-if="!isWebEnv" id="titlebar-minimize" size="extra-small" :title="t('minimize')" @click="minimizeWindow">
            <span class="material-symbols-rounded">minimize</span>
          </m3e-icon-button>
          <m3e-icon-button v-if="!isWebEnv" id="titlebar-maximize" size="extra-small"
            :title="isWindowMaximizedState ? t('restoreWindow') : t('maximize')" @click="handleMaximizeToggle">
            <span class="material-symbols-rounded">{{ isWindowMaximizedState ? 'select_window' : 'crop_7_5' }}</span>
          </m3e-icon-button>
          <m3e-icon-button v-if="!isWebEnv" id="titlebar-close" size="extra-small" :title="t('close')" @click="closeWindow">
            <span class="material-symbols-rounded">close</span>
          </m3e-icon-button>
        </div>
      </div>

      <!-- Main Layout Workspace -->
      <div class="app-layout-wrapper">
        <!-- Editor Action Toolbar：编辑器视图下始终可见；未打开文件时各按钮禁用 -->
        <div v-if="activeNavTab === 'explorer'" class="editor-toolbar">
          <div class="toolbar-group">
            <!-- 网页端窄档（600–1199）文件树默认收起，这里给出明确的展开入口 -->
            <m3e-icon-button v-if="isWebNarrowWorkbench" size="extra-small" :title="t('toggleFileTree')"
              @click="toggleTreePane">
              <span class="material-symbols-rounded">{{ isTreePaneCollapsed ? 'left_panel_open' : 'left_panel_close' }}</span>
            </m3e-icon-button>
            <!-- 新建文件 / 新建文件夹（触发文件树顶部内联输入行；不依赖是否打开文件）/ 保存 / 撤销 / 重做 -->
            <m3e-icon-button variant="standard" size="extra-small" :title="t('newFileTooltip')"
              @click="startTreeCreateFile">
              <span class="material-symbols-rounded">note_add</span>
            </m3e-icon-button>
            <m3e-icon-button variant="standard" size="extra-small" :title="t('newFolderTooltip')"
              @click="startTreeCreateFolder">
              <span class="material-symbols-rounded">create_new_folder</span>
            </m3e-icon-button>
            <m3e-icon-button size="extra-small" :disabled="!activeTabObject?.isDirty" :title="`${t('save')} (Ctrl+S)`"
              @click="activeTabObject && handleSaveTab(activeTabObject.id)">
              <span class="material-symbols-rounded">save</span>
            </m3e-icon-button>

            <m3e-icon-button size="extra-small" class="marginBtn" :disabled="!editorUndoState.canUndo"
              :title="t('undoTitle')" @click="activeEditor?.undo()">
              <span class="material-symbols-rounded">undo</span>
            </m3e-icon-button>
            <m3e-icon-button size="extra-small" :disabled="!editorUndoState.canRedo" :title="t('redoTitle')"
              @click="activeEditor?.redo()">
              <span class="material-symbols-rounded">redo</span>
            </m3e-icon-button>

          </div>

          <div class="toolbar-group is-secondary">
            <!-- 编辑器字号加减：直接更新 config.fontSize（deep watch 自动持久化），范围 10-24px -->
            <m3e-icon-button size="extra-small" :disabled="!activeTabObject" :title="t('fontSizeIncrease')"
              @click="changeFontSize(1)">
              <span class="material-symbols-rounded">text_increase</span>
            </m3e-icon-button>
            <m3e-icon-button size="extra-small" :disabled="!activeTabObject" :title="t('fontSizeDecrease')"
              @click="changeFontSize(-1)">
              <span class="material-symbols-rounded">text_decrease</span>
            </m3e-icon-button>
            <!-- 查找 / 替换 -->
            <m3e-icon-button class="marginBtn" size="extra-small" :disabled="!activeTabObject" :title="t('find')"
              @click="sendEditorCommand('find')">
              <span class="material-symbols-rounded">search</span>
            </m3e-icon-button>
            <m3e-icon-button size="extra-small" :disabled="!activeTabObject" :title="t('replace')"
              @click="sendEditorCommand('replace')">
              <span class="material-symbols-rounded">find_replace</span>
            </m3e-icon-button>
            <m3e-icon-button size="extra-small" :disabled="!canFormatDoc" :title="t('formatDoc')"
              @click="activeEditor?.formatDocument()">
              <span class="material-symbols-rounded">bolt_boost</span>
            </m3e-icon-button>
          </div>

          <div v-if="pluginToolbarItems.length" class="toolbar-group">
            <m3e-icon-button v-for="item in pluginToolbarItems" :key="item.id" size="extra-small"
              :title="item.title" @click="handlePluginToolbarClick(item.id)">
              <span class="material-symbols-rounded">{{ item.icon }}</span>
            </m3e-icon-button>
          </div>

          <div class="run-group">
            <!-- 运行 / 停止：停止按钮只在当前后端可中断时出现（演示引擎瞬时执行且不可中断，不显示停止） -->
            <template v-if="pythonRunner.isRunning.value && pythonRunner.capabilities.value.interrupt !== 'none'">
              <m3e-button variant="outlined" size="extra-small" class="stopBtn" width="wide" :title="t('stopCode')"
                @click="activeEditor?.stopCode()">
                <span slot="icon" class="material-symbols-rounded-fill">stop</span>
                {{ t('stopCode') }}
              </m3e-button>
            </template>
            <template v-else>
              <m3e-button variant="filled" size="extra-small" class="runBtn" width="wide" :disabled="!activeTabObject"
                :title="t('runCode')" @click="activeEditor?.runCode()">
                <span slot="icon" class="material-symbols-rounded-fill">play_arrow</span>
                {{ t('runCode') }}
              </m3e-button>
            </template>
          </div>

          <!-- 右侧操作区：帮助 + 教程边栏入口 -->
          <div class="toolbar-group toolbar-group-end">
            <m3e-icon-button size="extra-small" :disabled="!isTutorialPaneCollapsed"
              :title="t('openTutorialPane')" @click="openEditorTutorialPane">
              <span class="material-symbols-rounded">school</span>
            </m3e-icon-button>
            <m3e-icon-button size="extra-small" class="marginBtn" :title="t('helpTitle')" @click="isHelpOpen = true">
              <span class="material-symbols-rounded">help</span>
            </m3e-icon-button>
          </div>
        </div>


        <!-- Explorer View：自定义分栏（文件树 | 编辑器组 / 终端） -->
        <template v-if="activeNavTab === 'explorer'">
          <ResizablePane class="workspace-split-pane" :value="effectiveTreePaneValue" :min="0" :max="55"
            :start-min-px="TREE_PANE_MIN_PX" animated
            @update:value="onTreePaneInput" @collapse="onTreePaneCollapse" @expand="onTreePaneExpand">
            <div ref="treePaneRef" class="tree-pane" :class="{ 'is-collapsed': isTreePaneCollapsed }">
              <FileTree ref="fileTreeRef" :workspace-items="workspaceItems"
                :active-file-id="activeTabObject?.fileId || null" :workspace-root="workspaceRootPath"
                @select-file="handleSelectFile" @toggle-folder="handleToggleFolder" @create-file="handleCreateFile"
                @prefetch-file="handlePrefetchFile"
                @create-folder="handleCreateFolder" @rename-item="handleRenameItem" @delete-item="requestDeleteItem"
                @move-item="handleMoveItem"
                @refresh-workspace="refreshWorkspaceChanges"
                @show-toast="showToast"
                @contextmenu-filetree="(e, item) => openContextMenu(e, 'filetree', item)" />
            </div>

            <ResizablePane class="workbench-tutorial-split"
              orientation="horizontal" :value="effectiveWorkbenchValue" :min="45" :max="100" :end-min-px="tutorialPaneFixedWidth" animated
              @update:value="onWorkbenchPaneInput" @expand="onTutorialPaneExpand">
              <div ref="workbenchSplitRef" class="workbench-split-host">
                <ResizablePane orientation="vertical" :value="editorPaneValue" :max="100"
                  @update:value="onEditorPaneInput">
                  <EditorLayoutNode :node="editorLayout" />
                  <div class="terminal-pane" :class="{ 'is-focused': focusedArea === 'terminal' }"
                    @pointerdown.capture="focusTerminal" @focusin="focusTerminal">
                    <TerminalPanel :outputs="consoleOutputs" :code-theme="resolvedCodeTheme"
                      :demo-mode="!!config.demoMode" @clear="consoleOutputs = []"
                      @add-console-output="out => consoleOutputs.push(out)" @add-log="out => replLogs.push(out)"
                      @contextmenu-terminal="e => openContextMenu(e, 'terminal', null, 'run')" />
                    <div class="terminal-focus-ring" aria-hidden="true"></div>
                  </div>
                </ResizablePane>
              </div>
              <TutorialReaderPane :topic-id="activeTutorialTopicId" :code-theme="resolvedCodeTheme"
                :quiz-task="activeQuizTask" :collapsed="isTutorialPaneCollapsed"
                @collapse="collapseEditorTutorialPane"
                @return-to-quiz="returnToQuizFromEditor"
                @check-answer="handleCheckAnswerWithDraft"
                @load-code-to-editor="handleLoadTutorialCodeToEditor"
                @open-quiz="openTutorialQuizFromPane" @select-topic="setTutorialTopicId"
                @contextmenu-tutorial="e => openContextMenu(e, 'tutorial')" />
            </ResizablePane>
          </ResizablePane>
        </template>

        <!-- 3. Workspace Main View（非编辑器标签页） -->
        <main v-else class="main-workspace">
          <!-- Python Tutorial View -->
          <TutorialView ref="tutorialViewRef" v-if="activeNavTab === 'tutorial'"
            :active-topic-id-prop="activeTutorialTopicId" :code-theme="resolvedCodeTheme" :mobile="mobileTutorialOnly"
            :dark="isDarkAppearance" @toggle-theme="toggleAppTheme"
            @update-active-topic="setTutorialTopicId" @load-code-to-editor="handleLoadTutorialCodeToEditor"
            @open-editor-pane="openEditorTutorialPane"
            @open-wrongbook="activeNavTab = 'wrongbook'"
            @contextmenu-tutorial="e => openContextMenu(e, 'tutorial')" />

          <!-- Wrong Book View -->
          <WrongBookView v-else-if="activeNavTab === 'wrongbook'" @open-quiz-topic="openWrongBookQuizTopic"
            @open-tutorial="activeNavTab = 'tutorial'" />

          <!-- Interactive Python REPL Console View -->
          <REPLConsole v-else-if="activeNavTab === 'console'" :config="config" :logs="replLogs"
            :code-theme="resolvedCodeTheme" @add-log="out => replLogs.push(out)" @clear-logs="replLogs = []"
            @add-console-output="out => consoleOutputs.push(out)"
            @contextmenu-terminal="e => openContextMenu(e, 'terminal', null, 'repl')" />

          <!-- Package Manager View -->
          <PackageManager v-else-if="activeNavTab === 'packages'" :workspace-files="workspaceItems"
            @add-console-output="out => consoleOutputs.push(out)" @show-toast="showToast" />

          <!-- Settings View -->
          <SettingsView v-else-if="activeNavTab === 'settings'" :config="config" :update-dialog-trigger="updateDialogTrigger"
            @open-wrongbook="activeNavTab = 'wrongbook'" />

          <!-- Plugin Panel View -->
          <PluginPanel v-else-if="activePluginPanel" :plugin-id="activePluginPanel.pluginId"
            :panel-id="activePluginPanel.panel.id" :title="activePluginPanel.panel.title"
            :icon="activePluginPanel.panel.icon" />
        </main>
      </div>

      <!-- 全局状态栏：所有页面可见（后台任务 / 行列 / 解释器 / 更新 / 通知） -->
      <StatusBar v-if="!mobileTutorialOnly" :engine-label="engineLabel" :has-update="hasUpdate" :cursor-line="editorCursor.line"
        :cursor-col="editorCursor.col" :show-cursor="activeNavTab === 'explorer' && !!activeTabObject"
        :plugin-items="pluginStatusItems"
        @open-interpreter="isInterpreterOpen = true" @navigate-to-update="handleNavigateToUpdate"
        @open-command-palette="isCommandPaletteOpen = true"
        @plugin-item-click="handlePluginStatusClick" @click.stop />
    </div>

    <!-- App Initialization Loading Modal -->
    <MD3LoadingModal :show="isInitializing" :status="t(loadingStatus)" />

    <!-- Delete Confirmation Dialog -->
    <m3e-dialog :open="isDeleteDialogOpen" @cancel="isDeleteDialogOpen = false" @closed="isDeleteDialogOpen = false">
      <span slot="header" class="m3e-dialog-title-row">
        <span class="material-symbols-rounded m3e-dialog-icon is-danger">warning</span>
        <span class="m3e-dialog-title">{{ t('confirmDeleteTitle') }}</span>
      </span>
      <p class="m3e-dialog-desc">{{ deleteConfirmMsg }}</p>
      <div slot="actions" class="m3e-dialog-actions">
        <m3e-button variant="text" size="small" @click="isDeleteDialogOpen = false">{{ t('cancel') }}</m3e-button>
        <m3e-button class="dialog-danger-btn" variant="filled" size="small" @click="confirmDelete">{{ t('delete')
        }}</m3e-button>
      </div>
    </m3e-dialog>

    <!-- Unsaved Changes Confirmation Dialog -->
    <m3e-dialog :open="unsavedDialogState.isOpen" @cancel="handleUnsavedCancel" @closed="handleUnsavedCancel">
      <span slot="header" class="m3e-dialog-title-row">
        <span class="material-symbols-rounded m3e-dialog-icon">save</span>
        <span class="m3e-dialog-title">{{ t('unsavedChangesTitle') }}</span>
      </span>
      <p class="m3e-dialog-desc">{{ t('unsavedChangesMsg').replace('{name}', unsavedDialogState.tabName) }}</p>
      <div slot="actions" class="m3e-dialog-actions">
        <m3e-button variant="text" size="small" @click="handleUnsavedCancel">{{ t('cancel') }}</m3e-button>
        <m3e-button variant="outlined" size="small" @click="handleUnsavedDontSave">{{ t('dontSave') }}</m3e-button>
        <m3e-button variant="filled" size="small" @click="handleUnsavedSave">{{ t('save') }}</m3e-button>
      </div>
    </m3e-dialog>

    <!-- 保存冲突 Dialog：磁盘文件已被外部修改（NFR-5.4） -->
    <m3e-dialog :open="!!conflictState" @cancel="handleConflictCancel" @closed="handleConflictCancel">
      <span slot="header" class="m3e-dialog-title-row">
        <span class="material-symbols-rounded m3e-dialog-icon is-danger">sync_problem</span>
        <span class="m3e-dialog-title">{{ t('conflictTitle') }}</span>
      </span>
      <p class="m3e-dialog-desc">{{ tf('conflictMsg', { name: conflictState?.name || '' }) }}</p>
      <div slot="actions" class="m3e-dialog-actions">
        <m3e-button variant="text" size="small" @click="handleConflictCancel">{{ t('cancel') }}</m3e-button>
        <m3e-button variant="filled" size="small" @click="handleConflictOverwrite">{{ t('conflictOverwrite')
        }}</m3e-button>
      </div>
    </m3e-dialog>

    <!-- 运行前依赖确认 Dialog：代码引用了未安装的第三方包（安装后自动继续运行）。
         非本机引擎（Pyodide / 演示模式）装不了第三方库：同一弹窗改为说明 + 引导安装本机 Python -->
    <m3e-dialog :open="!!pendingDependencies" @cancel="resolveInstallConfirm(false)"
      @closed="resolveInstallConfirm(false)">
      <span slot="header" class="m3e-dialog-title-row">
        <span class="material-symbols-rounded m3e-dialog-icon">{{ pendingDependencies?.canInstall ? 'download' : 'block'
        }}</span>
        <span class="m3e-dialog-title">{{ pendingDependencies?.canInstall ? t('depsConfirmTitle') :
          t('depsUnsupportedTitle') }}</span>
      </span>
      <template v-if="pendingDependencies?.canInstall">
        <p class="m3e-dialog-desc">{{ tf('depsConfirmMsg', { packages: pendingDependencies.packages.join('、') }) }}</p>
        <p class="m3e-dialog-desc">{{ t('pkgConfirmRisk') }}</p>
      </template>
      <template v-else>
        <p class="m3e-dialog-desc">{{ t('depsUnsupportedMsg').replace('{packages}', pendingDependencies?.packages.join('、') || '') }}</p>
        <p class="m3e-dialog-desc">{{ isWebEnv ? t('depsUnsupportedHintWeb') : t('depsUnsupportedHint') }}</p>
      </template>
      <div slot="actions" class="m3e-dialog-actions">
        <m3e-button variant="text" size="small" @click="resolveInstallConfirm(false)">{{
          pendingDependencies?.canInstall ? t('cancel') : t('helpGotIt') }}</m3e-button>
        <m3e-button v-if="pendingDependencies?.canInstall" variant="filled" size="small"
          @click="resolveInstallConfirm(true)">{{ t('depsConfirmInstall') }}</m3e-button>
        <!-- 二级（outlined）引导按钮：桌面端才装得了本机 Python，浏览器环境不给 -->
        <m3e-button v-else-if="nativeApi.available()" variant="outlined" size="small" @click="openInterpreterGuide">
          <span slot="icon" class="material-symbols-rounded">download</span>
          {{ t('depsInstallPython') }}
        </m3e-button>
      </div>
    </m3e-dialog>

    <!-- 解释器版本管理器 Dialog（内容比一般弹窗宽：选择框 + 安装引导项） -->
    <m3e-dialog class="interpreter-dialog" :open="isInterpreterOpen" @cancel="isInterpreterOpen = false"
      @closed="isInterpreterOpen = false">
      <span slot="header" class="m3e-dialog-title-row">
        <span class="material-symbols-rounded m3e-dialog-icon">terminal</span>
        <span class="m3e-dialog-title">{{ t('interpreter') }}</span>
      </span>
      <div class="interpreter-dialog-body">
        <p class="interpreter-current-status">
          {{ interpreterError || engineLabel || t('engineLabelDefault') }}
        </p>

        <p v-if="isWebEnv" class="interpreter-current-status">{{ t('interpreterWebOnly') }}</p>

        <m3e-select v-if="!isWebEnv" class="theme-select" @change="onInterpreterDialogChange">
          <m3e-option value="auto" :selected="!config.interpreter || config.interpreter === 'auto'">
            {{ t('interpreterAuto') }}
          </m3e-option>
          <m3e-option value="pyodide" :selected="config.interpreter === 'pyodide'">
            {{ t('interpreterPyodide') }}
          </m3e-option>
          <m3e-optgroup>
            <span slot="label">{{ t('interpreterLocal') }}</span>
            <m3e-option v-for="v in nativePython.versions.value" :key="v.id" :value="v.id"
              :selected="config.interpreter === v.id">
              <span class="interp-option">
                <span>{{ v.label }}</span>
                <span v-if="v.path" class="interp-path">{{ v.path }}</span>
              </span>
            </m3e-option>
          </m3e-optgroup>
        </m3e-select>

        <!-- 本机一个 Python 都没检测到时的安装引导：后台下载官方安装包（清华镜像），
             下载完拉起安装程序，装好后点「重新检测」 -->
        <div v-if="showPythonGuide" class="python-guide-card">
          <m3e-list class="python-guide">
            <m3e-list-item>
              <span slot="leading" class="material-symbols-rounded">warning</span>
              {{ t('pythonGuideTitle') }}
              <span slot="supporting-text">{{ pythonGuideText }}</span>
            </m3e-list-item>
            <!-- 版本选择与下载 / 重新检测另起一行：挤在标题行的 trailing 里放不下 -->
            <div class="python-guide-actions">
              <m3e-select class="python-guide-select" :disabled="pythonGuideState !== 'idle'"
                @change="onPythonVersionChange">
                <m3e-option v-for="v in pythonVersions" :key="v" :value="v" :selected="pythonVersion === v">
                  Python {{ v }}
                </m3e-option>
              </m3e-select>
              <m3e-button v-if="pythonGuideState === 'idle'" class="python-guide-primary" variant="filled" size="small"
                :disabled="!pythonVersion" @click="downloadPythonInstaller">
                <span slot="icon" class="material-symbols-rounded">download</span>
                {{ t('pythonGuideDownload') }}
              </m3e-button>
              <m3e-button v-else-if="pythonGuideState === 'installing'" class="python-guide-secondary"
                variant="outlined" size="small" @click="rescanInterpreters">{{ t('pythonGuideRescan') }}</m3e-button>
              <span v-else class="python-guide-status">{{ pythonGuidePercent === null ? t('pythonGuideDownloading')
                : pythonGuidePercent + '%' }}</span>
            </div>
          </m3e-list>
        </div>
      </div>
      <div slot="actions" class="m3e-dialog-actions">
        <m3e-button v-if="nativeApi.available()" variant="outlined" size="small" @click="handleAddInterpreter">
          <span slot="icon" class="material-symbols-rounded">add</span>
          {{ t('interpreterAdd') }}
        </m3e-button>
        <m3e-button variant="filled" size="small" @click="isInterpreterOpen = false">{{ t('helpGotIt') }}</m3e-button>
      </div>
    </m3e-dialog>

    <!-- 测验输出对比 Dialog（FR-6.5：完整期望 vs 实际，逐行高亮差异） -->
    <m3e-dialog :open="quizCompareDialog.isOpen" @cancel="quizCompareDialog.isOpen = false"
      @closed="quizCompareDialog.isOpen = false">
      <span slot="header" class="m3e-dialog-title-row">
        <span class="material-symbols-rounded m3e-dialog-icon">task_alt</span>
        <span class="m3e-dialog-title">{{ t('quizCompareTitle') }}</span>
      </span>
      <div class="quiz-compare-body">
        <div class="quiz-compare-col">
          <p class="quiz-compare-col-title">{{ t('quizExpectedTitle') }}</p>
          <div class="quiz-compare-lines">
            <div v-for="row in quizCompareRows" :key="row.i" :class="['quiz-compare-line', { diff: row.diff }]">
              <span class="quiz-compare-ln">{{ row.i + 1 }}</span>
              <span class="quiz-compare-txt">{{ row.expected }}</span>
            </div>
          </div>
        </div>
        <div class="quiz-compare-col">
          <p class="quiz-compare-col-title">{{ t('quizActualTitle') }}</p>
          <div class="quiz-compare-lines">
            <div v-for="row in quizCompareRows" :key="row.i" :class="['quiz-compare-line', { diff: row.diff }]">
              <span class="quiz-compare-ln">{{ row.i + 1 }}</span>
              <span class="quiz-compare-txt">{{ row.actual }}</span>
            </div>
          </div>
        </div>
      </div>
      <div slot="actions" class="m3e-dialog-actions">
        <m3e-button variant="filled" size="small" @click="quizCompareDialog.isOpen = false">{{ t('helpGotIt')
        }}</m3e-button>
      </div>
    </m3e-dialog>

    <!-- 首次启动欢迎引导 Dialog（FR-1.4） -->
    <m3e-dialog :open="isWelcomeOpen" @cancel="isWelcomeOpen = false" @closed="isWelcomeOpen = false">
      <span slot="header" class="m3e-dialog-title-row">
        <span class="material-symbols-rounded m3e-dialog-icon">school</span>
        <span class="m3e-dialog-title">{{ t('welcomeDialogTitle') }}</span>
      </span>
      <m3e-content-pane class="help-dialog-body">
        <div class="help-dialog-inner">
          <p class="m3e-dialog-desc">{{ t('welcomeDialogText') }}</p>
        </div>
      </m3e-content-pane>
      <div slot="actions" class="m3e-dialog-actions">
        <m3e-button variant="text" size="small" @click="isWelcomeOpen = false">{{ t('enterWorkspace')
        }}</m3e-button>
        <m3e-button variant="filled" size="small" @click="startTutorial">{{ t('startLearning') }}</m3e-button>
      </div>
    </m3e-dialog>

    <!-- 使用帮助 Dialog -->
    <m3e-dialog :open="isHelpOpen" @cancel="isHelpOpen = false" @closed="isHelpOpen = false">
      <span slot="header" class="m3e-dialog-title-row">
        <span class="material-symbols-rounded m3e-dialog-icon">help</span>
        <span class="m3e-dialog-title">{{ t('helpTitle') }}</span>
      </span>
      <m3e-content-pane class="help-dialog-body">
        <div class="help-dialog-inner">
          <section>
            <h4 class="help-section-title">{{ t('helpBasicsTitle') }}</h4>
            <p class="help-section-text">{{ t('helpBasicsText') }}</p>
          </section>
          <section>
            <h4 class="help-section-title">{{ t('helpShortcutsTitle') }}</h4>
            <p class="help-section-text">{{ t('helpShortcutsText') }}</p>
          </section>
          <section v-if="!isWebEnv">
            <h4 class="help-section-title">{{ t('helpConsoleTitle') }}</h4>
            <p class="help-section-text">{{ t('helpConsoleText') }}</p>
          </section>
          <section v-if="!isWebEnv">
            <h4 class="help-section-title">{{ t('helpPackagesTitle') }}</h4>
            <p class="help-section-text">{{ t('helpPackagesText') }}</p>
          </section>
          <section>
            <h4 class="help-section-title">{{ t('helpTutorialTitle') }}</h4>
            <p class="help-section-text">{{ t('helpTutorialText') }}</p>
          </section>
          <section>
            <h4 class="help-section-title">{{ t('helpSettingsTitle') }}</h4>
            <p class="help-section-text">{{ t('helpSettingsText') }}</p>
          </section>
        </div>
      </m3e-content-pane>
      <div slot="actions" class="m3e-dialog-actions">
        <m3e-button variant="filled" size="small" @click="isHelpOpen = false">{{ t('helpGotIt') }}</m3e-button>
      </div>
    </m3e-dialog>

    <!-- Custom Right-Click Context Menu -->
    <ContextMenu :visible="contextMenuState.visible" :x="contextMenuState.x" :y="contextMenuState.y"
      :type="contextMenuState.type" :target-item="contextMenuState.targetItem"
      :tab-target="contextMenuState.tabTarget" :tab-group-id="contextMenuState.tabGroupId"
      :format-disabled="!canFormatDoc" :web-mode="isWebEnv"
      :plugin-items="pluginContextItems" @close="closeContextMenu"
      @copy="handleContextMenuCopy" @cut="sendEditorCommand('cut')" @paste="sendEditorCommand('paste')"
      @find="sendEditorCommand('find')" @replace="sendEditorCommand('replace')"
      @format="activeEditor?.formatDocument()" @command-palette="isCommandPaletteOpen = true"
      @tab-save="contextMenuState.tabTarget && handleSaveTab(contextMenuState.tabTarget.tabId)"
      @tab-close="contextMenuState.tabTarget && handleCloseTab(contextMenuState.tabTarget.tabId, contextMenuState.tabTarget.groupId)"
      @tab-detach="contextMenuState.tabTarget && detachGroup(contextMenuState.tabTarget.groupId)"
      @tab-split="handleTabContextSplit"
      @group-detach="contextMenuState.tabGroupId && detachGroup(contextMenuState.tabGroupId)"
      @group-split="handleGroupContextSplit"
      @group-close="contextMenuState.tabGroupId && closeGroup(contextMenuState.tabGroupId)"
      @new-file="handleCreateFile(contextMenuState.targetItem?.isFolder ? contextMenuState.targetItem.id : null, 'untitled.py')"
      @new-folder="handleCreateFolder(contextMenuState.targetItem?.isFolder ? contextMenuState.targetItem.id : null, 'new_folder')"
      @rename="item => fileTreeRef?.startRename(item)" @delete="item => requestDeleteItem(item)"
      @run="item => handleRunFile(item)" @reveal-in-explorer="handleRevealInExplorer"
      @plugin-action="handlePluginContextAction" />

    <CommandPalette :open="isCommandPaletteOpen" :commands="paletteCommands" @close="isCommandPaletteOpen = false" />

    <!-- Hidden file inputs for menu open file/folder -->
    <input ref="openFileInputRef" type="file" accept=".py,.txt,.json,.md" style="display:none"
      @change="handleFileInputChange" />
    <input ref="openFolderInputRef" type="file" style="display:none" webkitdirectory directory
      @change="handleFileInputChange" />
  </div>
</template>

<style scoped>
/* 标题栏下拉菜单的分隔线只做分组，不占上下间距 */
.app-top-menu-bar m3e-menu {
  --m3e-menu-divider-spacing: 0px;
}

.app-container {
  --titlebar-height: 32px;
  height: 100vh;
  width: 100vw;
  background-color: var(--bg-color);
  color: var(--text-color);
  display: flex;
  flex-direction: row;
  font-family: var(--font-sans);
  position: relative;
  overflow: hidden;
}

/* 网页端手机：只保留标题栏与教程正文 */
.app-container.is-mobile-tutorial .windows-title-bar {
  justify-content: center;
}

.app-container.is-mobile-tutorial .windows-controls {
  display: none;
}

/* --- m3e Navigation Rail (replaces MD3Sidebar) --- */
m3e-nav-rail {
  height: 100vh;
  background-color: var(--surface-container);
}

.nav-rail-settings {
  margin-top: auto;
}

.app-main-column {
  flex: 1;
  display: flex;
  flex-direction: column;
  height: 100%;
  min-width: 0;
  overflow: hidden;
}

.windows-title-bar {
  height: var(--titlebar-height);
  background-color: var(--surface-color);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-left: 0.5rem;
  padding-right: 0.5rem;
  z-index: 10;
  user-select: none;
  flex-shrink: 0;
  position: relative;
}

.title-bar-brand {
  padding-left: 0.5rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: var(--text-size-xs);
  font-weight: 700;
  color: var(--text-secondary);
  font-family: var(--font-headings);
}

.windows-controls {
  display: flex;
  position: fixed;
  top: 0;
  right: 0;
  /* 与标题栏同高：高出来的部分会让三个按钮的 hover/点击区压到标题栏下面的正文上 */
  height: var(--titlebar-height);
  z-index: 35000;
}

.app-layout-wrapper {
  width: 100%;
  flex: 1;
  min-height: 0;
  overflow: hidden;
  background-color: var(--surface-color);
  display: flex;
  flex-direction: column;
}

/* 外层分栏：工作区布局的 flex 子项，占满工具栏下方的剩余高度；
   底部由状态栏收边；右侧 12px 与教程内容面板对齐 */
.app-layout-wrapper > .workspace-split-pane {
  flex: 1;
  width: auto;
  height: auto;
  min-height: 0;
  margin: 0 12px 0 0;
}

.tree-pane,
.workbench-split-host,
.terminal-pane {
  height: 100%;
  min-height: 0;
  min-width: 0;
}

.workbench-tutorial-split {
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
}

.workbench-tutorial-split :deep(.tutorial-editor-pane) {
  transition: opacity var(--motion-effects-fast);
}

.workbench-tutorial-split :deep(.tutorial-editor-pane.is-collapsed) {
  opacity: 0;
  pointer-events: none;
}

.tree-pane {
  overflow: hidden;
  background-color: var(--surface-color);
}

.tree-pane :deep(.attached-file-tree) {
  transition: opacity var(--motion-effects-fast);
}

.tree-pane.is-collapsed :deep(.attached-file-tree) {
  opacity: 0;
  pointer-events: none;
}

.workbench-split-host {
  display: flex;
  flex-direction: column;
}

.terminal-pane {
  position: relative;
  overflow: hidden;
  border-radius: 16px;
  background-color: var(--surface-color);
}

.terminal-focus-ring {
  position: absolute;
  inset: 36px 0 0 0;
  /* 与编辑器焦点框同层：低于状态栏(8)，避免盖住通知中心与全局 toast */
  z-index: 7;
  box-sizing: border-box;
  border: 2px solid var(--secondary);
  border-radius: 16px;
  opacity: 0;
  pointer-events: none;
  transition: opacity var(--motion-effects-fast);
}

.terminal-pane.is-focused .terminal-focus-ring {
  opacity: 1;
}

.main-workspace {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
}

/* 网页端环境提示条：并入标题栏右侧，只占标题栏高度，不再单独占一行 */
.web-env-banner {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-left: auto;
  min-width: 0;
  padding: 0 8px;
  font-size: 0.75rem;
  color: var(--text-color);
  flex-shrink: 1;
}

.web-env-text {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.web-env-icon {
  font-size: 1rem;
  color: var(--secondary);
  flex: none;
}

/* 网页端标题栏右侧要留出全屏按钮（.windows-controls 为 fixed 定位）的空间 */
.app-container[data-env="web"] .windows-title-bar {
  padding-right: 2.5rem;
}

/* ---- 编辑器操作工具栏：位于三面栏 Split Pane 上方，横贯整个工作区宽度 ---- */
.editor-toolbar {
  height: 2.4rem;
  padding: 0 12px 0 0;
  margin: 0 0.2rem 0.5rem 0.2rem;
  display: flex;
  align-items: center;
  background-color: unset;
  position: relative;
  flex-shrink: 0;
}

.toolbar-group {
  display: flex;
  align-items: center;
  gap: 2px;
  padding: 0.1rem 0.8rem;
  margin-left: 0.8rem;
  background-color: var(--bg-color);
  border-radius: 9999px;
}

.toolbar-group-end {
  margin-left: auto;
}

.run-group {
  gap: 0;
  padding: 0.1rem 0.4rem 0.1rem 0;

  margin-left: 2rem;
}

.marginBtn {
  margin-left: 0.75rem;
}

.tutorBtn {
  --m3e-button-icon-color: var(--text-color);
  --m3e-button-label-text-color: var(--text-color);
  --m3e-button-focus-icon-color: var(--text-color);
  --m3e-button-focus-label-text-color: var(--text-color);
}

/* 解释器版本管理器弹窗：select 撑满、底部显示当前引擎状态 */
/* 默认全局上限 26rem 会把选择框与安装引导项挤在一起，这里放宽 */
.interpreter-dialog {
  --m3e-dialog-max-width: 48rem;
}

.interpreter-dialog-body {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  min-width: 20rem;
}

.interpreter-dialog-body .theme-select {
  width: 100%;
}

.interpreter-current-status {
  font-size: 0.8125rem;
  color: var(--text-tertiary);
  margin: 0;
}

/* 安装引导卡片：tertiary 色系容器（容器色 tertiary-container、文字 on-tertiary-container），
   按钮同色系 —— filled 用 tertiary / on-tertiary，outlined 的文字与描边用 tertiary */
.python-guide-card {
  background-color: var(--md-sys-color-tertiary-container);
  color: var(--md-sys-color-on-tertiary-container);
  border-radius: var(--md-sys-shape-corner-medium);
  overflow: hidden;
}

.python-guide-card m3e-list-item {
  --m3e-list-item-label-text-color: var(--md-sys-color-on-tertiary-container);
  --m3e-list-item-supporting-text-color: var(--md-sys-color-on-tertiary-container);
  --m3e-list-item-leading-color: var(--md-sys-color-on-tertiary-container);
}

.python-guide-card .python-guide-primary {
  --m3e-filled-button-container-color: var(--md-sys-color-tertiary);
  --m3e-filled-button-label-text-color: var(--md-sys-color-on-tertiary);
  --m3e-filled-button-icon-color: var(--md-sys-color-on-tertiary);
}

.python-guide-card .python-guide-secondary {
  --m3e-outlined-button-outline-color: var(--md-sys-color-tertiary);
  --m3e-outlined-button-label-text-color: var(--md-sys-color-tertiary);
  --m3e-outlined-button-icon-color: var(--md-sys-color-tertiary);
}

/* 安装引导项（只在本机没有 Python 时出现）：选择框与按钮另起一行，整行靠右
   （选择框、按钮 / 进度文字依序排在右端），底部与 list-item 内容对齐留 12px */
.python-guide-actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  padding: 0 16px 12px 16px;
}

.python-guide-status {
  font-size: 0.75rem;
  color: var(--md-sys-color-on-tertiary-container);
  white-space: nowrap;
}

.python-guide-select {
  width: 10rem;
}

/* 解释器选项样式在全局 m3eStyle.css（与设置页共用） */

/* m3e-dialog 内容样式 */
.m3e-dialog-title-row {
  display: flex;
  align-items: center;
  gap: 12px;
}

.m3e-dialog-icon {
  font-size: 1.25rem;
  color: var(--primary);
}

.m3e-dialog-icon.is-danger {
  color: var(--error);
}

.m3e-dialog-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--text-color);
}

.m3e-dialog-desc {
  font-size: 0.9375rem;
  line-height: 1.5;
  color: var(--text-secondary);
  margin: 0;
  white-space: pre-wrap;
  word-break: break-word;
}

.m3e-dialog-actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 10px;
}

/* 使用帮助弹窗内容（m3e-content-pane：背景/内边距由 shadow 内元素绘制，经变量控制；
   flex 排列放进 slot 内的包装层） */
.help-dialog-body {
  max-height: 50vh;
  --m3e-content-pane-container-padding: 4px;
  --m3e-content-pane-container-shape: 0;
  /* 必须与 m3e-dialog 容器同色：dialog 默认背景是 surface-container-high（surface 的上级），
     用 var(--surface-color) 会浅一档，与弹窗背景形成色差 */
  --m3e-content-pane-container-color: var(--surface-container-high);
}

.help-dialog-inner {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.help-section-title {
  margin: 0 0 4px;
  font-size: 0.875rem;
  color: var(--primary);
}

.help-section-text {
  margin: 0;
  font-size: 0.8125rem;
  line-height: 1.7;
  color: var(--text-secondary);
  white-space: pre-line;
}

.dialog-danger-btn {
  --m3e-button-container-color: var(--error);
  --m3e-button-label-text-color: var(--on-error);
  --m3e-button-icon-color: var(--on-error);
  --m3e-button-pressed-state-layer-color: var(--on-error);
  --m3e-button-focus-state-layer-color: var(--on-error);
}

/* 测验输出对比弹窗：上下两段（期望 / 实际）、行号对齐、差异行标红 */
.quiz-compare-body {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  width: min(100%, 64rem);
}

.quiz-compare-col {
  min-width: 0;
}

.quiz-compare-col-title {
  margin: 0 0 6px;
  font-size: 0.8125rem;
  font-weight: 700;
  color: var(--text-secondary);
}

.quiz-compare-lines {
  max-height: 26vh;
  overflow-y: auto;
  border: 1px solid var(--border-color-muted);
  border-radius: 8px;
  padding: 6px 0;
  font-family: var(--font-mono);
  font-size: 0.8125rem;
  line-height: 1.5;
}

.quiz-compare-line {
  display: flex;
  gap: 8px;
  padding: 0 10px;
  white-space: pre-wrap;
  word-break: break-word;
}

.quiz-compare-line.diff {
  background-color: color-mix(in srgb, var(--error) 14%, transparent);
  color: var(--error);
}

.quiz-compare-ln {
  flex-shrink: 0;
  min-width: 2ch;
  text-align: right;
  color: var(--text-tertiary);
  user-select: none;
}

m3e-card {
  padding: 0;
}

/* ---- 网页端窄档（600–1199）：工具条改为单行横向滚动，避免换行后按钮散成多排 ---- */
.app-container[data-env="web"][data-size="medium"] .editor-toolbar,
.app-container[data-env="web"][data-size="expanded"] .editor-toolbar {
  overflow-x: auto;
  overflow-y: hidden;
  scrollbar-width: none;
}

.app-container[data-env="web"][data-size="medium"] .editor-toolbar::-webkit-scrollbar,
.app-container[data-env="web"][data-size="expanded"] .editor-toolbar::-webkit-scrollbar {
  display: none;
}

.app-container[data-env="web"][data-size="medium"] .editor-toolbar > *,
.app-container[data-env="web"][data-size="expanded"] .editor-toolbar > * {
  flex: none;
}

.app-container[data-env="web"][data-size="medium"] .toolbar-group,
.app-container[data-env="web"][data-size="expanded"] .toolbar-group {
  padding: 0.1rem 0.4rem;
  margin-left: 0.25rem;
}

/* medium 档放不下全部动作：字号/查找/替换/格式化收进命令面板与快捷键，保留文件操作与执行 */
.app-container[data-env="web"][data-size="medium"] .toolbar-group.is-secondary {
  display: none;
}

/* 触屏：网页端把图标按钮补足到 M3 的 48dp 最小触控目标；鼠标环境保持桌面密度 */
@media (pointer: coarse) {
  .app-container[data-env="web"] m3e-icon-button:not(.tab-close-btn) {
    min-width: 48px;
    min-height: 48px;
  }

  .app-container[data-env="web"] .editor-toolbar {
    height: auto;
    min-height: 48px;
  }

  .app-container[data-env="web"] :deep(.editor-tab-item) {
    min-height: 40px;
  }

  .app-container[data-env="web"] :deep(.tab-close-btn) {
    min-width: 28px;
    min-height: 28px;
  }
}
</style>
