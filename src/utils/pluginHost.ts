// 插件运行时 API：权限校验、命令/UI 注册表、编辑器与工作区桥接。
// 注册表只保存插件通过脚本注册的内容；清单里的静态扩展点由 pluginManager 合并。
import { ref } from 'vue';
import type {
  InstalledPlugin,
  PluginCommand,
  PluginPanel,
  PluginPermission,
  PluginQuiz,
  PluginSettingDescriptor,
  PluginSnippet,
  PluginTheme,
} from '../types/plugin';
import type { TutorialSeries } from '../types/tutorial';
import type { TopicQuiz } from '../types/quiz';
import { reportPluginDiagnostic } from './pluginDiagnostics';
import { safeStorage } from './storage';
import { t, tf } from './i18n';

export interface PluginEditorSnapshot {
  path: string;
  name: string;
  content: string;
  isDirty: boolean;
}

export interface PluginWorkspaceChange {
  added: string[];
  removed: string[];
  modified: string[];
}

export interface PluginHostBridge {
  toast(message: string, action?: string): void;
  confirm(message: string, title?: string): Promise<boolean>;
  executeAppCommand?(id: string): Promise<boolean>;
  editor: {
    getActiveFile(): PluginEditorSnapshot | null;
    getText(path?: string): string | null;
    setText(text: string): void;
    insertText(text: string): void;
    replaceSelection(text: string): void;
    openFile(path: string): Promise<boolean>;
    onDidChange(cb: (file: PluginEditorSnapshot) => void): () => void;
    onDidSave(cb: (file: PluginEditorSnapshot) => void): () => void;
  };
  workspace: {
    list(path?: string): Promise<{ name: string; isFolder: boolean }[]>;
    readFile(path: string): Promise<string>;
    writeFile(path: string, content: string): Promise<void>;
    createFile(path: string, content?: string): Promise<void>;
    createDir(path: string): Promise<void>;
    deletePath(path: string): Promise<void>;
    renamePath(path: string, newName: string): Promise<void>;
    getRoot(): string | null;
  };
  applyTheme(themeKey: string | null): void;
  python: {
    run(code: string): Promise<{ success: boolean; outputs: { type: string; text: string }[] }>;
  };
}

let bridge: PluginHostBridge | null = null;

export function setPluginHostBridge(next: PluginHostBridge | null) {
  bridge = next;
}

export function getPluginHostBridge(): PluginHostBridge | null {
  return bridge;
}

function requireBridge(): PluginHostBridge {
  if (!bridge) throw new Error(t('pluginHostNotReady'));
  return bridge;
}

/* ==================== 运行时注册表 ==================== */

export interface RuntimePanel extends PluginPanel {
  pluginId: string;
  pluginName: string;
}

export interface RuntimeTheme {
  pluginId: string;
  pluginName: string;
  theme: PluginTheme;
}

export interface RuntimeSnippet extends PluginSnippet {
  pluginId: string;
  pluginName: string;
}

export interface RuntimeCommand {
  pluginId: string;
  pluginName: string;
  id: string;
  title: string;
  icon?: string;
  keybinding?: string;
  run: () => unknown;
}

export interface RuntimeNavItem {
  pluginId: string;
  pluginName: string;
  id: string;
  title: string;
  icon?: string;
  run: () => unknown;
}

export interface RuntimeStatusItem {
  pluginId: string;
  pluginName: string;
  id: string;
  text?: string;
  icon?: string;
  tooltip?: string;
  alignment: 'left' | 'right';
  run?: () => unknown;
}

export interface RuntimeToolbarButton {
  pluginId: string;
  pluginName: string;
  id: string;
  title: string;
  icon: string;
  run: () => unknown;
}

export interface RuntimeContextItem {
  pluginId: string;
  pluginName: string;
  id: string;
  title: string;
  icon?: string;
  types: string[];
  run: (context: { type: string; path?: string }) => unknown;
}

export interface RuntimeTutorial {
  pluginId: string;
  series: TutorialSeries;
}

export interface RuntimeQuiz {
  pluginId: string;
  quiz: TopicQuiz;
}

export interface RuntimeSettingsSchema {
  pluginId: string;
  schema: PluginSettingDescriptor[];
}

export const pluginRuntimePanels = ref<RuntimePanel[]>([]);
export const pluginRuntimeThemes = ref<RuntimeTheme[]>([]);
export const pluginRuntimeSnippets = ref<RuntimeSnippet[]>([]);
export const pluginRuntimeCommands = ref<RuntimeCommand[]>([]);
export const pluginRuntimeNavItems = ref<RuntimeNavItem[]>([]);
export const pluginRuntimeStatusItems = ref<RuntimeStatusItem[]>([]);
export const pluginRuntimeToolbarButtons = ref<RuntimeToolbarButton[]>([]);
export const pluginRuntimeContextItems = ref<RuntimeContextItem[]>([]);
export const pluginRuntimeTutorials = ref<RuntimeTutorial[]>([]);
export const pluginRuntimeQuizzes = ref<RuntimeQuiz[]>([]);
export const pluginRuntimeSettings = ref<RuntimeSettingsSchema[]>([]);

const configListeners = new Map<string, Set<(key: string, value: unknown) => void>>();
const pluginCssVars = new Map<string, Set<string>>();
const workspaceChangeListeners = new Set<(change: PluginWorkspaceChange) => void>();

export function emitPluginWorkspaceChange(change: PluginWorkspaceChange) {
  for (const listener of workspaceChangeListeners) {
    try {
      listener(change);
    } catch (err) {
      console.warn('[plugin] workspace listener failed', err);
    }
  }
}

export function resetPluginRuntime() {
  pluginRuntimePanels.value = [];
  pluginRuntimeThemes.value = [];
  pluginRuntimeSnippets.value = [];
  pluginRuntimeCommands.value = [];
  pluginRuntimeNavItems.value = [];
  pluginRuntimeStatusItems.value = [];
  pluginRuntimeToolbarButtons.value = [];
  pluginRuntimeContextItems.value = [];
  pluginRuntimeTutorials.value = [];
  pluginRuntimeQuizzes.value = [];
  pluginRuntimeSettings.value = [];
  configListeners.clear();
  workspaceChangeListeners.clear();
  for (const [pluginId, keys] of pluginCssVars.entries()) {
    for (const key of keys) document.documentElement.style.removeProperty(key);
    pluginCssVars.delete(pluginId);
  }
}

export function runPluginAction(entry: { pluginId: string; pluginName: string }, label: string, fn: () => unknown) {
  try {
    const result = fn();
    if (result instanceof Promise) {
      return result.catch((err) => {
        reportPluginDiagnostic({ pluginId: entry.pluginId, pluginName: entry.pluginName, phase: 'runtime', message: label }, err);
      });
    }
  } catch (err) {
    reportPluginDiagnostic({ pluginId: entry.pluginId, pluginName: entry.pluginName, phase: 'runtime', message: label }, err);
  }
  return undefined;
}

export function executeRuntimeCommand(id: string): boolean {
  const command = pluginRuntimeCommands.value.find((item) => item.id === id || `${item.pluginId}:${item.id}` === id);
  if (!command) return false;
  void runPluginAction(command, tf('pluginHostRunCommand', { name: command.title }), command.run);
  return true;
}

/* ==================== 插件配置与存储 ==================== */

const CONFIG_PREFIX = 'python_you_plugin_config_';
const STORAGE_PREFIX = 'python_you_plugin_storage_';

export const pluginConfigs = ref<Record<string, Record<string, unknown>>>({});

function loadConfig(pluginId: string): Record<string, unknown> {
  if (pluginConfigs.value[pluginId]) return pluginConfigs.value[pluginId];
  let value: Record<string, unknown> = {};
  try {
    const raw = safeStorage.getItem(CONFIG_PREFIX + pluginId);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) value = parsed as Record<string, unknown>;
    }
  } catch { /* 配置损坏时按空配置处理 */ }
  pluginConfigs.value = { ...pluginConfigs.value, [pluginId]: value };
  return value;
}

export function getPluginConfig(pluginId: string): Record<string, unknown> {
  return loadConfig(pluginId);
}

export function getPluginConfigValue(pluginId: string, key: string, fallback?: unknown): unknown {
  const value = loadConfig(pluginId)[key];
  return value === undefined ? fallback : value;
}

export function setPluginConfigValue(pluginId: string, key: string, value: unknown) {
  const next = { ...loadConfig(pluginId), [key]: value };
  pluginConfigs.value = { ...pluginConfigs.value, [pluginId]: next };
  safeStorage.setItem(CONFIG_PREFIX + pluginId, JSON.stringify(next));
  for (const listener of configListeners.get(pluginId) || []) {
    try { listener(key, value); } catch { /* 配置监听失败不影响保存 */ }
  }
}

function loadStorage(pluginId: string): Record<string, unknown> {
  try {
    const raw = safeStorage.getItem(STORAGE_PREFIX + pluginId);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed as Record<string, unknown> : {};
  } catch {
    return {};
  }
}

function saveStorage(pluginId: string, value: Record<string, unknown>) {
  safeStorage.setItem(STORAGE_PREFIX + pluginId, JSON.stringify(value));
}

export function clearPluginConfig(pluginId: string) {
  safeStorage.removeItem(CONFIG_PREFIX + pluginId);
  if (pluginConfigs.value[pluginId]) {
    const next = { ...pluginConfigs.value };
    delete next[pluginId];
    pluginConfigs.value = next;
  }
}

export function clearPluginStorage(pluginId: string) {
  safeStorage.removeItem(STORAGE_PREFIX + pluginId);
}

/* ==================== 权限 ==================== */

export function pluginHasPermission(plugin: InstalledPlugin, permission: PluginPermission): boolean {
  return !!plugin.manifest.permissions?.includes(permission);
}

function requirePermission(plugin: InstalledPlugin, permission: PluginPermission) {
  if (!pluginHasPermission(plugin, permission)) {
    reportPluginDiagnostic({
      pluginId: plugin.manifest.id,
      pluginName: plugin.manifest.name,
      phase: 'permission',
      message: tf('pluginHostPermissionUndeclared', { permission }),
    });
    throw new Error(tf('pluginHostPermissionDenied', { name: plugin.manifest.name, permission }));
  }
}

/* ==================== Host API ==================== */

export interface PluginHost {
  id: string;
  onCleanup(fn: () => void): void;
  commands: {
    register(command: { id: string; title?: string; icon?: string; keybinding?: string; run: () => unknown }): void;
    execute(id: string): Promise<boolean>;
  };
  editor: {
    getActiveFile(): PluginEditorSnapshot | null;
    getText(path?: string): string | null;
    setText(text: string): void;
    insertText(text: string): void;
    replaceSelection(text: string): void;
    openFile(path: string): Promise<boolean>;
    onDidChange(cb: (file: PluginEditorSnapshot) => void): () => void;
    onDidSave(cb: (file: PluginEditorSnapshot) => void): () => void;
  };
  workspace: {
    list(path?: string): Promise<{ name: string; isFolder: boolean }[]>;
    readFile(path: string): Promise<string>;
    writeFile(path: string, content: string): Promise<void>;
    createFile(path: string, content?: string): Promise<void>;
    createDir(path: string): Promise<void>;
    deletePath(path: string): Promise<void>;
    rename(path: string, newName: string): Promise<void>;
    getRoot(): string | null;
    onDidChange(cb: (change: PluginWorkspaceChange) => void): () => void;
  };
  ui: {
    toast(message: string, action?: string): void;
    confirm(message: string, title?: string): Promise<boolean>;
    addPanel(panel: PluginPanel): void;
    addNavItem(item: { id: string; title: string; icon?: string; run: () => unknown }): void;
    addStatusBarItem(item: { id: string; text?: string; icon?: string; tooltip?: string; alignment?: 'left' | 'right'; run?: () => unknown }): void;
    addToolbarButton(item: { id: string; title: string; icon: string; run: () => unknown }): void;
    addContextMenuItem(item: { id: string; title: string; icon?: string; types: string[]; run: (context: { type: string; path?: string }) => unknown }): void;
    addSettings(schema: PluginSettingDescriptor[]): void;
  };
  theme: {
    register(theme: PluginTheme): void;
    apply(themeId: string | null): void;
    setCssVars(vars: Record<string, string>): void;
  };
  snippets: {
    register(snippet: PluginSnippet): void;
  };
  tutorials: {
    registerSeries(series: TutorialSeries): void;
    registerQuizzes(quizzes: PluginQuiz[]): void;
  };
  config: {
    get(key: string, fallback?: unknown): unknown;
    getAll(): Record<string, unknown>;
    set(key: string, value: unknown): void;
    onDidChange(cb: (key: string, value: unknown) => void): void;
  };
  storage: {
    get(key: string, fallback?: unknown): unknown;
    set(key: string, value: unknown): void;
    remove(key: string): void;
  };
  python: {
    run(code: string): Promise<{ success: boolean; outputs: { type: string; text: string }[] }>;
  };
  log(...args: unknown[]): void;
}

const PLUGIN_COMMAND_PREFIX = /^[a-zA-Z0-9_-]+:/;

export function createPluginHost(plugin: InstalledPlugin, cleanups: (() => void)[]): PluginHost {
  const pluginId = plugin.manifest.id;
  const pluginName = plugin.manifest.name;
  const idOf = (id: string) => (PLUGIN_COMMAND_PREFIX.test(id) ? id : `${pluginId}:${id}`);
  const registerCleanup = (fn: () => void) => cleanups.push(fn);

  const host: PluginHost = {
    id: pluginId,
    onCleanup: (fn) => registerCleanup(fn),
    commands: {
      register(command) {
        requirePermission(plugin, 'ui:commands');
        const declared = plugin.manifest.contributes?.commands?.find((item) => item.id === command.id);
        const id = idOf(command.id);
        pluginRuntimeCommands.value = [
          ...pluginRuntimeCommands.value.filter((item) => item.id !== id),
          {
            pluginId,
            pluginName,
            id,
            title: command.title || declared?.title || command.id,
            icon: command.icon || declared?.icon,
            keybinding: command.keybinding || declared?.keybinding,
            run: command.run,
          },
        ];
        registerCleanup(() => {
          pluginRuntimeCommands.value = pluginRuntimeCommands.value.filter((item) => item.id !== id);
        });
      },
      async execute(id) {
        requirePermission(plugin, 'ui:commands');
        if (executeRuntimeCommand(id) || executeRuntimeCommand(idOf(id))) return true;
        return (await requireBridge().executeAppCommand?.(id)) || false;
      },
    },
    editor: {
      getActiveFile() {
        requirePermission(plugin, 'editor:read');
        return requireBridge().editor.getActiveFile();
      },
      getText(path) {
        requirePermission(plugin, 'editor:read');
        return requireBridge().editor.getText(path);
      },
      setText(text) {
        requirePermission(plugin, 'editor:write');
        requireBridge().editor.setText(text);
      },
      insertText(text) {
        requirePermission(plugin, 'editor:write');
        requireBridge().editor.insertText(text);
      },
      replaceSelection(text) {
        requirePermission(plugin, 'editor:write');
        requireBridge().editor.replaceSelection(text);
      },
      openFile(path) {
        requirePermission(plugin, 'editor:read');
        return requireBridge().editor.openFile(path);
      },
      onDidChange(cb) {
        requirePermission(plugin, 'editor:read');
        const off = requireBridge().editor.onDidChange(cb);
        registerCleanup(off);
        return off;
      },
      onDidSave(cb) {
        requirePermission(plugin, 'editor:read');
        const off = requireBridge().editor.onDidSave(cb);
        registerCleanup(off);
        return off;
      },
    },
    workspace: {
      list(path) {
        requirePermission(plugin, 'workspace:read');
        return requireBridge().workspace.list(path);
      },
      readFile(path) {
        requirePermission(plugin, 'workspace:read');
        return requireBridge().workspace.readFile(path);
      },
      writeFile(path, content) {
        requirePermission(plugin, 'workspace:write');
        return requireBridge().workspace.writeFile(path, content);
      },
      createFile(path, content) {
        requirePermission(plugin, 'workspace:write');
        return requireBridge().workspace.createFile(path, content);
      },
      createDir(path) {
        requirePermission(plugin, 'workspace:write');
        return requireBridge().workspace.createDir(path);
      },
      deletePath(path) {
        requirePermission(plugin, 'workspace:write');
        return requireBridge().workspace.deletePath(path);
      },
      rename(path, newName) {
        requirePermission(plugin, 'workspace:write');
        return requireBridge().workspace.renamePath(path, newName);
      },
      getRoot() {
        requirePermission(plugin, 'workspace:read');
        return requireBridge().workspace.getRoot();
      },
      onDidChange(cb) {
        requirePermission(plugin, 'workspace:read');
        workspaceChangeListeners.add(cb);
        const off = () => workspaceChangeListeners.delete(cb);
        registerCleanup(off);
        return off;
      },
    },
    ui: {
      toast(message, action) {
        requirePermission(plugin, 'ui:toast');
        requireBridge().toast(message, action);
      },
      confirm(message, title) {
        requirePermission(plugin, 'ui:toast');
        return requireBridge().confirm(message, title);
      },
      addPanel(panel) {
        requirePermission(plugin, 'ui:panel');
        pluginRuntimePanels.value = [
          ...pluginRuntimePanels.value,
          { pluginId, pluginName, ...panel },
        ];
        registerCleanup(() => {
          pluginRuntimePanels.value = pluginRuntimePanels.value.filter((item) => !(item.pluginId === pluginId && item.id === panel.id));
        });
      },
      addNavItem(item) {
        requirePermission(plugin, 'ui:nav');
        const id = `${pluginId}:${item.id}`;
        pluginRuntimeNavItems.value = [
          ...pluginRuntimeNavItems.value,
          { pluginId, pluginName, ...item, id },
        ];
        registerCleanup(() => {
          pluginRuntimeNavItems.value = pluginRuntimeNavItems.value.filter((entry) => entry.id !== id);
        });
      },
      addStatusBarItem(item) {
        requirePermission(plugin, 'ui:statusbar');
        const id = `${pluginId}:${item.id}`;
        pluginRuntimeStatusItems.value = [
          ...pluginRuntimeStatusItems.value,
          { pluginId, pluginName, alignment: 'right', ...item, id },
        ];
        registerCleanup(() => {
          pluginRuntimeStatusItems.value = pluginRuntimeStatusItems.value.filter((entry) => entry.id !== id);
        });
      },
      addToolbarButton(item) {
        requirePermission(plugin, 'ui:toolbar');
        const id = `${pluginId}:${item.id}`;
        pluginRuntimeToolbarButtons.value = [
          ...pluginRuntimeToolbarButtons.value,
          { pluginId, pluginName, ...item, id },
        ];
        registerCleanup(() => {
          pluginRuntimeToolbarButtons.value = pluginRuntimeToolbarButtons.value.filter((entry) => entry.id !== id);
        });
      },
      addContextMenuItem(item) {
        requirePermission(plugin, 'ui:contextmenu');
        const id = `${pluginId}:${item.id}`;
        pluginRuntimeContextItems.value = [
          ...pluginRuntimeContextItems.value,
          { pluginId, pluginName, ...item, id },
        ];
        registerCleanup(() => {
          pluginRuntimeContextItems.value = pluginRuntimeContextItems.value.filter((entry) => entry.id !== id);
        });
      },
      addSettings(schema) {
        requirePermission(plugin, 'ui:settings');
        pluginRuntimeSettings.value = [
          ...pluginRuntimeSettings.value.filter((item) => item.pluginId !== pluginId),
          { pluginId, schema },
        ];
        registerCleanup(() => {
          pluginRuntimeSettings.value = pluginRuntimeSettings.value.filter((item) => item.pluginId !== pluginId);
        });
      },
    },
    theme: {
      register(theme) {
        pluginRuntimeThemes.value = [
          ...pluginRuntimeThemes.value.filter((item) => !(item.pluginId === pluginId && item.theme.id === theme.id)),
          { pluginId, pluginName, theme },
        ];
        registerCleanup(() => {
          pluginRuntimeThemes.value = pluginRuntimeThemes.value.filter((item) => !(item.pluginId === pluginId && item.theme.id === theme.id));
        });
      },
      apply(themeId) {
        requirePermission(plugin, 'theme:apply');
        requireBridge().applyTheme(themeId ? `${pluginId}:${themeId}` : null);
      },
      setCssVars(vars) {
        requirePermission(plugin, 'theme:apply');
        const keys = pluginCssVars.get(pluginId) || new Set<string>();
        for (const [key, value] of Object.entries(vars)) {
          if (!key.startsWith('--') || typeof value !== 'string') continue;
          document.documentElement.style.setProperty(key, value);
          keys.add(key);
        }
        pluginCssVars.set(pluginId, keys);
        registerCleanup(() => {
          for (const key of keys) document.documentElement.style.removeProperty(key);
          pluginCssVars.delete(pluginId);
        });
      },
    },
    snippets: {
      register(snippet) {
        requirePermission(plugin, 'editor:read');
        pluginRuntimeSnippets.value = [
          ...pluginRuntimeSnippets.value,
          { pluginId, pluginName, ...snippet },
        ];
        registerCleanup(() => {
          pluginRuntimeSnippets.value = pluginRuntimeSnippets.value.filter((item) => !(item.pluginId === pluginId && item.label === snippet.label));
        });
      },
    },
    tutorials: {
      registerSeries(series) {
        requirePermission(plugin, 'tutorials:register');
        pluginRuntimeTutorials.value = [
          ...pluginRuntimeTutorials.value.filter((item) => !(item.pluginId === pluginId && item.series.id === series.id)),
          { pluginId, series },
        ];
      },
      registerQuizzes(quizzes) {
        requirePermission(plugin, 'tutorials:register');
        for (const quiz of quizzes) {
          pluginRuntimeQuizzes.value = [
            ...pluginRuntimeQuizzes.value.filter((item) => !(item.pluginId === pluginId && item.quiz.topicId === quiz.topicId)),
            { pluginId, quiz },
          ];
        }
      },
    },
    config: {
      get(key, fallback) {
        return getPluginConfigValue(pluginId, key, fallback);
      },
      getAll() {
        return { ...getPluginConfig(pluginId) };
      },
      set(key, value) {
        setPluginConfigValue(pluginId, key, value);
      },
      onDidChange(cb) {
        const set = configListeners.get(pluginId) || new Set();
        set.add(cb);
        configListeners.set(pluginId, set);
        registerCleanup(() => set.delete(cb));
      },
    },
    storage: {
      get(key, fallback) {
        requirePermission(plugin, 'storage');
        const value = loadStorage(pluginId)[key];
        return value === undefined ? fallback : value;
      },
      set(key, value) {
        requirePermission(plugin, 'storage');
        saveStorage(pluginId, { ...loadStorage(pluginId), [key]: value });
      },
      remove(key) {
        requirePermission(plugin, 'storage');
        const next = { ...loadStorage(pluginId) };
        delete next[key];
        saveStorage(pluginId, next);
      },
    },
    python: {
      run(code) {
        requirePermission(plugin, 'python:run');
        return requireBridge().python.run(code);
      },
    },
    log(...args) {
      console.log(`[plugin:${pluginId}]`, ...args);
    },
  };

  return deepFreeze(host) as PluginHost;
}

/* ==================== 受限执行环境 ==================== */

// 沙箱里一律为 undefined 的全局名：插件拿不到宿主页面、网络、存储与模块系统。
// 缺失而不是抛错的写法保留了第三方库常见的 `typeof document === 'undefined'` 降级分支。
const SANDBOX_SHADOWED_GLOBALS = [
  'globalThis', 'window', 'self', 'top', 'parent', 'frames', 'opener',
  'document', 'location', 'history', 'navigator', 'screen', 'cookieStore',
  'localStorage', 'sessionStorage', 'indexedDB', 'caches',
  'fetch', 'XMLHttpRequest', 'WebSocket', 'EventSource', 'RTCPeerConnection',
  'Worker', 'SharedWorker', 'importScripts', 'postMessage',
  'Image', 'Blob', 'File', 'FileReader', 'URL', 'URLSearchParams',
  'requestAnimationFrame', 'cancelAnimationFrame', 'performance',
  'getComputedStyle', 'matchMedia', 'devicePixelRatio', 'innerWidth', 'innerHeight',
  'Node', 'Element', 'HTMLElement', 'MutationObserver', 'ResizeObserver',
  'IntersectionObserver', 'CanvasRenderingContext2D', 'WebGLRenderingContext',
  'CSSFontFaceRule', 'Function', 'WebAssembly',
  '__TAURI__', '__TAURI_INTERNALS__', 'require',
] as const;

const SANDBOX_FORBIDDEN: { pattern: RegExp; reason: string }[] = [
  { pattern: /\bimport\b/, reason: '禁止 import（静态与动态模块加载都不允许）' },
  { pattern: /\beval\s*\(/, reason: '禁止 eval' },
  { pattern: /\bFunction\s*\(/, reason: '禁止 Function 构造函数' },
  { pattern: /\bimportScripts\s*\(/, reason: '禁止 importScripts' },
];

/** 抹掉注释与字面量内容（保留换行与长度），用于在真实代码上做 token 判定 */
function stripLiteralsAndComments(source: string): string {
  const out: string[] = [];
  const modes: ('code' | 'template')[] = ['code'];
  const exprDepths: number[] = [];
  let depth = 0;
  let i = 0;
  const blank = (ch: string) => out.push(ch === '\n' ? '\n' : ' ');

  while (i < source.length) {
    const ch = source[i];

    if (modes[modes.length - 1] === 'template') {
      if (ch === '\\') {
        blank(ch);
        if (i + 1 < source.length) blank(source[i + 1]);
        i += 2;
        continue;
      }
      if (ch === '`') {
        out.push('`');
        i++;
        modes.pop();
        continue;
      }
      if (ch === '$' && source[i + 1] === '{') {
        out.push('${');
        i += 2;
        modes.push('code');
        exprDepths.push(depth);
        continue;
      }
      blank(ch);
      i++;
      continue;
    }

    if (ch === '/' && source[i + 1] === '/') {
      while (i < source.length && source[i] !== '\n') {
        blank(source[i]);
        i++;
      }
      continue;
    }
    if (ch === '/' && source[i + 1] === '*') {
      blank(ch);
      blank(source[i + 1]);
      i += 2;
      while (i < source.length && !(source[i] === '*' && source[i + 1] === '/')) {
        blank(source[i]);
        i++;
      }
      if (i < source.length) {
        blank('*');
        blank('/');
        i += 2;
      }
      continue;
    }
    if (ch === '"' || ch === "'") {
      const quote = ch;
      out.push(quote);
      i++;
      while (i < source.length && source[i] !== quote) {
        if (source[i] === '\\') {
          blank(source[i]);
          if (i + 1 < source.length) blank(source[i + 1]);
          i += 2;
          continue;
        }
        blank(source[i]);
        i++;
      }
      if (i < source.length) {
        out.push(quote);
        i++;
      }
      continue;
    }
    if (ch === '`') {
      out.push('`');
      i++;
      modes.push('template');
      continue;
    }
    if (ch === '{') depth++;
    if (ch === '}') {
      if (modes.length > 1 && depth === exprDepths[exprDepths.length - 1]) {
        out.push('}');
        i++;
        modes.pop();
        exprDepths.pop();
        continue;
      }
      depth = Math.max(0, depth - 1);
    }
    out.push(ch);
    i++;
  }
  return out.join('');
}

export interface SandboxedPluginSource {
  ok: boolean;
  source?: string;
  reason?: string;
}

/**
 * 把插件脚本包进遮蔽了宿主全局的作用域。
 * 约定：脚本只导出 `activate(host)`（`export function` / `export default function` / `export const`）。
 * 注释与字面量不参与判定；命中禁项整份拒绝，不静默降级。
 */
export function sandboxPluginSource(code: string): SandboxedPluginSource {
  const body = code
    .replace(/\r\n/g, '\n')
    .replace(/^[ \t]*export\s+default\s+(?=(?:async\s+)?function\s+[\w$])/gm, '')
    .replace(/^[ \t]*export\s+(?=(?:async\s+)?function\s+[\w$]|const\s|let\s|var\s|class\s)/gm, '')
    .replace(/^[ \t]*export\s*\{[^}\n]*\}\s*;?[ \t]*$/gm, '');

  const scanned = stripLiteralsAndComments(body);
  if (/\bexport\b/.test(scanned)) {
    return { ok: false, reason: '不支持的 export 形式，只允许导出 activate(host)' };
  }
  for (const rule of SANDBOX_FORBIDDEN) {
    if (rule.pattern.test(scanned)) return { ok: false, reason: rule.reason };
  }

  const shadow = SANDBOX_SHADOWED_GLOBALS.map((name) => `${name} = undefined`).join(', ');
  const source = [
    '// 由插件宿主生成：下列全局在插件作用域内被遮蔽，__host 是唯一能力入口',
    'export function __boot(__host) {',
    '  return (function () {',
    `    const ${shadow};`,
    '    return (function () {',
    body,
    "      return typeof activate === 'function' ? activate(__host) : undefined;",
    '    })();',
    '  })();',
    '}',
    '',
  ].join('\n');

  return { ok: true, source };
}

function deepFreeze<T>(value: T, seen: Set<unknown> = new Set()): T {
  if (value === null || (typeof value !== 'object' && typeof value !== 'function')) return value;
  if (seen.has(value)) return value;
  seen.add(value);
  for (const key of Reflect.ownKeys(value as object)) {
    let child: unknown;
    try {
      child = (value as Record<string, unknown>)[key as string];
    } catch {
      continue;
    }
    deepFreeze(child, seen);
  }
  return Object.freeze(value);
}

const SCRIPT_BLOCK = /<\s*script\b[^>]*>[\s\S]*?<\s*\/\s*script\s*>/gi;
const SCRIPT_LIKE_TAG = /<\s*\/?\s*(?:script|iframe|frame|object|embed|link|meta|base|form)\b[^>]*>/gi;
const INLINE_HANDLER = /[\s"'/]on[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi;
const URL_ATTR = /(?<![\w-])(?:href|src|action|xlink:href|formaction|srcdoc)\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi;

/** 面板 HTML 由宿主以 v-html 渲染：沙箱插件的内联事件与脚本类标签在这里剥掉 */
export function sanitizePluginHtml(html: string): string {
  return html
    .replace(SCRIPT_BLOCK, '')
    .replace(SCRIPT_LIKE_TAG, '')
    .replace(INLINE_HANDLER, ' ')
    .replace(URL_ATTR, (match) => (/(?:javascript|vbscript|data)\s*:/i.test(match) ? ' ' : match));
}

/** 静态清单里的命令没有执行函数，只作为元数据展示；脚本注册同 id 命令后才会可执行 */
export function commandIsRunnable(pluginId: string, id: string): boolean {
  return pluginRuntimeCommands.value.some((item) => item.pluginId === pluginId && (item.id === id || item.id === `${pluginId}:${id}`));
}

export function getRuntimeCommand(id: string): RuntimeCommand | undefined {
  return pluginRuntimeCommands.value.find((item) => item.id === id || `${item.pluginId}:${item.id}` === id);
}

export function pluginRuntimeCommandMetadata(command: PluginCommand): PluginCommand {
  return command;
}
