<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import CodeEditor from './CodeEditor.vue';
import type { AppConfig, EditorTab } from '../types';
import { safeStorage } from '../utils/storage';
import { resolveCodeTheme } from '../utils/theme';
import { uid } from '../utils/id';
import { useI18n } from '../utils/i18n';
import { closeWindow, isWindowMaximized, maximizeWindow, minimizeWindow, onWindowMaximizedChange, setWindowTitle } from '../utils/tauriWindow';
import { nativeApi } from '../utils/native';
import { onEditorWindowMessage, postEditorWindowMessage } from '../utils/editorWindowBus';
import { diagnosticsCounts } from '../utils/diagnostics';

// 独立窗口只承载一个编辑器组，内容与主窗口保持同步。
const { t, tf } = useI18n();
const params = new URLSearchParams(window.location.search);
const groupId = params.get('detachedGroup') || '';
const windowId = uid();

const defaultConfig: AppConfig = {
  themeMode: 'dark',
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
};

const config = ref<AppConfig>({ ...defaultConfig });
const tabs = ref<EditorTab[]>([]);
const activeTabId = ref<string | null>(null);
const initialCursors = ref<Record<string, { line: number; col: number }>>({});
const ready = ref(false);
const connectionFailed = ref(false);
const cursorLine = ref(1);
const cursorCol = ref(1);
const cursorText = computed(() => tf('cursorPositionText', { line: cursorLine.value, col: cursorCol.value }));

const codeTheme = computed(() => resolveCodeTheme(config.value.codeTheme, config.value.themeMode));
const activeTabName = computed(
  () => tabs.value.find((tab) => tab.id === activeTabId.value)?.name || '',
);
const activeTab = computed(
  () => tabs.value.find((tab) => tab.id === activeTabId.value) || null,
);
const windowTitle = computed(() => activeTabName.value || 'Python You');
const isWindowMaximizedState = ref(false);

const refreshWindowMaximized = async () => {
  isWindowMaximizedState.value = await isWindowMaximized();
};
const handleMaximizeToggle = async () => {
  await maximizeWindow();
  await refreshWindowMaximized();
};

watch(windowTitle, (value) => {
  document.title = value;
  void setWindowTitle(value);
}, { immediate: true });

const applyTheme = () => {
  const root = document.documentElement;
  const dark =
    config.value.themeMode === 'dark'
    || (config.value.themeMode === 'system'
      && window.matchMedia('(prefers-color-scheme: dark)').matches);
  root.classList.toggle('dark', dark);
  root.dataset.contrast = config.value.contrastLevel || 'low';
};

const loadConfig = () => {
  try {
    const raw = safeStorage.getItem('python_you_config');
    if (raw) config.value = { ...config.value, ...JSON.parse(raw) };
  } catch (e) {
    // 配置损坏时使用默认值
  }
  applyTheme();
};

let unlisten: (() => void) | null = null;
let stopMaximizedWatch: (() => void) | null = null;
let snapshotAttempts = 0;
let snapshotTimer: number | undefined;

const requestSnapshot = async () => {
  snapshotAttempts += 1;
  await postEditorWindowMessage({
    type: 'detached:request',
    source: windowId,
    payload: { groupId },
  });
  if (ready.value) return;
  if (snapshotAttempts < 10) {
    snapshotTimer = window.setTimeout(requestSnapshot, 600);
  } else {
    connectionFailed.value = true;
  }
};

const handleMessage = (message: { type: string; target?: string; payload?: any }) => {
  if (!message || !message.type) return;
  if (message.type === 'main:ready') {
    snapshotAttempts = 0;
    ready.value = false;
    void requestSnapshot();
    return;
  }
  if (message.type === 'main:snapshot' && message.target === windowId) {    ready.value = true;
    connectionFailed.value = false;
    if (snapshotTimer) {
      clearTimeout(snapshotTimer);
      snapshotTimer = undefined;
    }
    const payload = message.payload || {};
    tabs.value = Array.isArray(payload.tabs) ? payload.tabs : [];
    activeTabId.value = payload.activeTabId || tabs.value[0]?.id || null;
    initialCursors.value = payload.cursors || {};
    return;
  }
  if (message.type === 'main:content') {
    const payload = message.payload || {};
    const tab = tabs.value.find((item) => item.id === payload.tabId);
    if (!tab) return;
    if (typeof payload.content === 'string' && tab.content !== payload.content) {
      tab.content = payload.content;
    }
    if (typeof payload.savedContent === 'string') tab.savedContent = payload.savedContent;
    if (typeof payload.isDirty === 'boolean') tab.isDirty = payload.isDirty;
    return;
  }
  if (message.type === 'main:reattach' && message.payload?.groupId === groupId) {
    void closeDetachedWindow();
  }
};

const closeDetachedWindow = async () => {
  await closeWindow();
  if (!nativeApi.available()) window.close();
};

const pendingContent = new Map<string, string>();
let contentTimer: number | undefined;

const flushContent = () => {
  if (contentTimer) {
    clearTimeout(contentTimer);
    contentTimer = undefined;
  }
  for (const [tabId, content] of pendingContent) {
    void postEditorWindowMessage({
      type: 'detached:content',
      source: windowId,
      payload: { groupId, tabId, content },
    });
  }
  pendingContent.clear();
};

const queueContent = (tabId: string, content: string) => {
  const tab = tabs.value.find((item) => item.id === tabId);
  if (tab) {
    tab.content = content;
    tab.isDirty = content !== tab.savedContent;
  }
  pendingContent.set(tabId, content);
  if (contentTimer) clearTimeout(contentTimer);
  contentTimer = window.setTimeout(flushContent, 40);
};

const selectTab = (tabId: string) => {
  activeTabId.value = tabId;
  void postEditorWindowMessage({
    type: 'detached:select-tab',
    source: windowId,
    payload: { groupId, tabId },
  });
};

const closeTab = (tabId: string) => {
  const tab = tabs.value.find((item) => item.id === tabId);
  if (tab?.isDirty && !window.confirm(t('detachedCloseUnsaved'))) return;
  tabs.value = tabs.value.filter((item) => item.id !== tabId);
  if (activeTabId.value === tabId) activeTabId.value = tabs.value[0]?.id || null;
  void postEditorWindowMessage({
    type: 'detached:close-tab',
    source: windowId,
    payload: { groupId, tabId },
  });
  if (tabs.value.length === 0) void reattach();
};

const saveTab = (tabId: string) => {
  flushContent();
  void postEditorWindowMessage({
    type: 'detached:save-tab',
    source: windowId,
    payload: { groupId, tabId },
  });
};

const cursorChange = (payload: { path: string; line: number; col: number }) => {
  cursorLine.value = payload.line;
  cursorCol.value = payload.col;
  void postEditorWindowMessage({
    type: 'detached:cursor',
    source: windowId,
    payload,
  });
};

const reattach = async () => {
  flushContent();
  await postEditorWindowMessage({
    type: 'detached:reattach',
    source: windowId,
    payload: { groupId },
  });
  await closeDetachedWindow();
};

const handleWindowClose = () => {
  void reattach();
};

const onBeforeUnload = () => {
  flushContent();
  void postEditorWindowMessage({
    type: 'detached:reattach',
    source: windowId,
    payload: { groupId },
  });
};

onMounted(async () => {
  loadConfig();
  unlisten = await onEditorWindowMessage(handleMessage);
  await refreshWindowMaximized();
  stopMaximizedWatch = await onWindowMaximizedChange((value) => {
    isWindowMaximizedState.value = value;
  });
  window.addEventListener('beforeunload', onBeforeUnload);
  await requestSnapshot();
});

onBeforeUnmount(() => {
  unlisten?.();
  unlisten = null;
  stopMaximizedWatch?.();
  stopMaximizedWatch = null;
  window.removeEventListener('beforeunload', onBeforeUnload);
  if (snapshotTimer) clearTimeout(snapshotTimer);
  if (contentTimer) clearTimeout(contentTimer);
});
</script>

<template>
  <div class="detached-root" @contextmenu.prevent>
    <div class="detached-titlebar" data-tauri-drag-region>
      <div class="detached-brand" data-tauri-drag-region>
        <span class="material-symbols-rounded detached-brand-icon">open_in_new</span>
        <span class="detached-brand-title">{{ activeTabName || t('detachedWindowTitle') }}</span>
      </div>
      <div class="detached-actions">
        <m3e-icon-button v-if="activeTab?.isDirty" size="extra-small" :title="t('save')" @click="saveTab(activeTab.id)">
          <span class="material-symbols-rounded">save</span>
        </m3e-icon-button>
        <m3e-icon-button variant="tonal" size="extra-small" width="wide" @click="reattach">
          <span class="material-symbols-rounded">tab_close</span>
        </m3e-icon-button>
        <m3e-icon-button size="extra-small" :title="t('minimize')" @click="minimizeWindow">
          <span class="material-symbols-rounded">minimize</span>
        </m3e-icon-button>
        <m3e-icon-button size="extra-small"
          :title="isWindowMaximizedState ? t('restoreWindow') : t('maximize')" @click="handleMaximizeToggle">
          <span class="material-symbols-rounded">{{ isWindowMaximizedState ? 'select_window' : 'crop_7_5' }}</span>
        </m3e-icon-button>
        <m3e-icon-button size="extra-small" :title="t('close')" @click="handleWindowClose">
          <span class="material-symbols-rounded">close</span>
        </m3e-icon-button>
      </div>
    </div>

    <div class="detached-body">
      <div v-if="!ready" class="detached-status">
        <span class="material-symbols-rounded detached-status-icon">sync</span>
        <span>{{ connectionFailed ? t('detachedConnectFailed') : t('detachedConnecting') }}</span>
      </div>
      <m3e-content-pane v-else class="detached-surface">
        <CodeEditor
          :group-id="groupId"
          :tabs="tabs"
          :active-tab-id="activeTabId"
          :focused="false"
          :show-split="false"
          :tab-drag-enabled="false"
          :config="config"
          :workspace-files="[]"
          :code-theme="codeTheme"
          :initial-cursors="initialCursors"
          :command="null"
          @select-tab="selectTab"
          @close-tab="closeTab"
          @content-change="queueContent"
          @save-tab="saveTab"
          @cursor-change="cursorChange"
          @show-toast="() => {}"
          @undo-state="() => {}"
          @copy-result="() => {}"
          @add-console-output="() => {}"
          @contextmenu-editor="() => {}"
          @jump-to-file="() => {}"
          @contextmenu-tab="() => {}"
          @tab-drop="() => {}"
          @split-group="() => {}"
        />
      </m3e-content-pane>
    </div>

    <!-- 独立窗口底栏：只放诊断计数和行列号 -->
    <footer v-if="ready" class="detached-statusbar">
      <div class="detached-status-left">
        <span class="detached-check detached-check-error" :class="{ 'is-zero': diagnosticsCounts.errors === 0 }"
          :title="tf('diagnosticsErrorsTitle', { count: diagnosticsCounts.errors })">
          <span class="material-symbols-rounded">error</span>{{ diagnosticsCounts.errors }}
        </span>
        <span class="detached-check detached-check-warning" :class="{ 'is-zero': diagnosticsCounts.warnings === 0 }"
          :title="tf('diagnosticsWarningsTitle', { count: diagnosticsCounts.warnings })">
          <span class="material-symbols-rounded">warning</span>{{ diagnosticsCounts.warnings }}
        </span>
      </div>
      <span class="detached-cursor">{{ cursorText }}</span>
    </footer>
  </div>
</template>

<style scoped>
.detached-root {
  position: fixed;
  inset: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background-color: var(--surface-color);
  color: var(--text-color);
}

.detached-titlebar {
  flex: none;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 8px 0 16px;
  user-select: none;
}

.detached-brand {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.detached-brand-icon {
  font-size: 18px;
  color: var(--secondary);
}

.detached-brand-title {
  font-size: 0.875rem;
  font-weight: 600;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.detached-actions {
  display: flex;
  align-items: center;
  gap: 2px;
}

.detached-body {
  flex: 1;
  min-height: 0;
  padding: 0;
}

.detached-surface {
  display: block;
  height: 100%;
  overflow: hidden;
  border-radius: 0;
  --m3e-content-pane-container-padding: 0;
  --m3e-content-pane-container-shape: 0;
  --m3e-content-pane-container-color: var(--surface-color);
  animation: detached-surface-in var(--motion-effects) both;
}

.detached-surface :deep(.editor-tabs-wrap) {
  margin: 0;
  padding: 0;
}

.detached-surface :deep(.active-editor-view),
.detached-surface :deep(.editor-focus-ring) {
  border-radius: 0;
}

@keyframes detached-surface-in {
  from { opacity: 0.5; transform: scale(0.992); }
  to { opacity: 1; transform: scale(1); }
}

.detached-surface :deep(.code-editor-container) {
  height: 100%;
  border-radius: 0;
  background-color: transparent;
}

.detached-status {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  color: var(--text-tertiary);
  font-size: 0.875rem;
}

.detached-status-icon {
  font-size: 20px;
  animation: detached-spin 1.4s linear infinite;
}

/* 独立窗口底栏：只保留诊断计数和行列号 */
.detached-statusbar {
  flex: none;
  height: 26px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 0 10px;
  color: var(--text-secondary);
  font-size: 0.75rem;
  user-select: none;
  margin:0 0.5rem;
}

.detached-status-left {
  display: flex;
  align-items: center;
  gap: 10px;
}

.detached-check {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  color: inherit;
  white-space: nowrap;
}

.detached-check .material-symbols-rounded {
  font-size: 15px;
}

.detached-check-error:not(.is-zero) {
  color: var(--error);
}

.detached-check-warning:not(.is-zero) {
  color: var(--tertiary);
}

.detached-cursor {
  margin-left: auto;
  font-family: var(--font-mono);
  color: var(--text-tertiary);
  white-space: nowrap;
}

@keyframes detached-spin {
  to { transform: rotate(360deg); }
}

@media (prefers-reduced-motion: reduce) {
  .detached-status-icon {
    animation: none;
  }
  .detached-surface {
    animation: none;
  }
}
</style>
