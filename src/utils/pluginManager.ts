import { ref, computed } from 'vue';
import { safeStorage } from './storage';
import { nativeApi, absPath } from './native';
import type {
  TutorialCallout,
  TutorialSeries,
  TutorialStage,
  TutorialTopic,
} from '../types/tutorial';

const STORAGE_KEY = 'python_you_plugins';
const PLUGINS_DIR = '/plugins';

let workspaceRoot: string | null = null;

export function setWorkspaceRoot(path: string | null) {
  workspaceRoot = path;
}


function pluginsRootPath(): string | null {
  if (!workspaceRoot) return null;
  return absPath(workspaceRoot, PLUGINS_DIR);
}

export interface PluginPanel {
  id: string;
  title: string;
  icon?: string;
  html?: string;
}

export interface PluginTheme {
  id: string;
  name: string;
  colors: Record<string, string>;
}

export interface PluginSnippet {
  label: string;
  body: string;
  description?: string;
}

export interface PluginCommand {
  id: string;
  title: string;
  icon?: string;
}

export interface PluginContributes {
  panels?: PluginPanel[];
  themes?: PluginTheme[];
  snippets?: PluginSnippet[];
  commands?: PluginCommand[];
  css?: string;
  cssFile?: string;
  scripts?: string[];
}

export interface PluginManifest {
  id: string;
  name: string;
  version: string;
  description: string;
  author?: string;
  icon?: string;
  tutorials?: TutorialSeries[];
  contributes?: PluginContributes;
}

export interface InstalledPlugin {
  manifest: PluginManifest;
  enabled: boolean;
  installedAt: number;
  dir?: string;
}

export interface PluginRuntimeHost {
  id: string;
  onCleanup(fn: () => void): void;
}

interface PluginRuntime {
  id: string;
  dispose: () => void;
}

type JsonRecord = Record<string, any>;

function isRecord(value: unknown): value is JsonRecord {
  return !!value && typeof value === 'object' && !Array.isArray(value);
}

function nonEmptyString(value: unknown): string | undefined {
  return typeof value === 'string' && value.trim() ? value.trim() : undefined;
}

function normalizePanel(raw: unknown): PluginPanel | null {
  if (!isRecord(raw)) return null;
  const id = nonEmptyString(raw.id);
  const title = nonEmptyString(raw.title);
  if (!id || !title) return null;
  return {
    id,
    title,
    icon: nonEmptyString(raw.icon),
    html: typeof raw.html === 'string' ? raw.html : undefined,
  };
}

function normalizeTheme(raw: unknown): PluginTheme | null {
  if (!isRecord(raw) || !isRecord(raw.colors)) return null;
  const id = nonEmptyString(raw.id);
  const name = nonEmptyString(raw.name);
  if (!id || !name) return null;
  const colors: Record<string, string> = {};
  for (const [key, value] of Object.entries(raw.colors)) {
    if (typeof value === 'string') colors[key] = value;
  }
  return { id, name, colors };
}

function normalizeSnippet(raw: unknown): PluginSnippet | null {
  if (!isRecord(raw)) return null;
  const label = nonEmptyString(raw.label);
  if (!label || typeof raw.body !== 'string') return null;
  return {
    label,
    body: raw.body,
    description: typeof raw.description === 'string' ? raw.description : undefined,
  };
}

function normalizeCommand(raw: unknown): PluginCommand | null {
  if (!isRecord(raw)) return null;
  const id = nonEmptyString(raw.id);
  const title = nonEmptyString(raw.title);
  if (!id || !title) return null;
  return { id, title, icon: nonEmptyString(raw.icon) };
}

type TutorialSection = TutorialTopic['content']['sections'][number];

function normalizeTable(raw: unknown): TutorialSection['table'] {
  if (!isRecord(raw) || !Array.isArray(raw.headers) || !Array.isArray(raw.rows)) return undefined;
  const cell = (value: unknown) => (typeof value === 'string' ? value : String(value ?? ''));
  return {
    headers: raw.headers.map(cell),
    rows: raw.rows
      .filter((row): row is unknown[] => Array.isArray(row))
      .map((row) => row.map(cell)),
  };
}

function normalizeCallout(raw: unknown): TutorialCallout | null {
  if (!isRecord(raw) || typeof raw.content !== 'string') return null;
  const variant = raw.variant === 'secondary' || raw.variant === 'tertiary' || raw.variant === 'error'
    ? raw.variant
    : 'primary';
  return {
    variant,
    label: typeof raw.label === 'string' ? raw.label : undefined,
    content: raw.content,
  };
}

function normalizeSection(raw: unknown): TutorialSection | null {
  if (!isRecord(raw) || typeof raw.text !== 'string') return null;
  const callouts = Array.isArray(raw.callouts)
    ? raw.callouts.map(normalizeCallout).filter((callout): callout is TutorialCallout => !!callout)
    : undefined;
  return {
    heading: typeof raw.heading === 'string' ? raw.heading : undefined,
    text: raw.text,
    table: normalizeTable(raw.table),
    code: typeof raw.code === 'string' ? raw.code : undefined,
    notes: typeof raw.notes === 'string' ? raw.notes : undefined,
    callouts: callouts?.length ? callouts : undefined,
  };
}

function stringList(raw: unknown): string[] | undefined {
  if (!Array.isArray(raw)) return undefined;
  const list = raw.filter((item): item is string => typeof item === 'string');
  return list.length ? list : undefined;
}

function normalizeTopic(raw: unknown): TutorialTopic | null {
  if (!isRecord(raw)) return null;
  const id = nonEmptyString(raw.id);
  const title = nonEmptyString(raw.title);
  if (!id || !title || !isRecord(raw.content) || !Array.isArray(raw.content.sections)) return null;
  const sections = raw.content.sections
    .map(normalizeSection)
    .filter((section): section is TutorialSection => !!section);
  return {
    id,
    title,
    stage: typeof raw.stage === 'string' ? raw.stage : '',
    kind: raw.kind === 'reference' ? 'reference' : undefined,
    summary: typeof raw.summary === 'string' ? raw.summary : '',
    content: {
      overview: typeof raw.content.overview === 'string' ? raw.content.overview : '',
      sections,
      codeExample: typeof raw.content.codeExample === 'string' ? raw.content.codeExample : undefined,
      takeaways: stringList(raw.content.takeaways),
      tips: stringList(raw.content.tips),
    },
  };
}

function normalizeStage(raw: unknown): TutorialStage | null {
  if (!isRecord(raw)) return null;
  const id = nonEmptyString(raw.id);
  const title = nonEmptyString(raw.title);
  if (!id || !title) return null;
  const topics = Array.isArray(raw.topics)
    ? raw.topics.map(normalizeTopic).filter((topic): topic is TutorialTopic => !!topic)
    : undefined;
  const subcategories = Array.isArray(raw.subcategories)
    ? raw.subcategories
        .filter(isRecord)
        .map((sub) => ({
          id: nonEmptyString(sub.id) || '',
          title: nonEmptyString(sub.title) || '',
          topics: Array.isArray(sub.topics)
            ? sub.topics.map(normalizeTopic).filter((topic): topic is TutorialTopic => !!topic)
            : [],
        }))
        .filter((sub) => sub.id && sub.title)
    : undefined;
  return {
    id,
    title,
    icon: nonEmptyString(raw.icon),
    topics,
    subcategories,
  };
}

function normalizeTutorialSeries(raw: unknown): TutorialSeries | null {
  if (!isRecord(raw)) return null;
  const id = nonEmptyString(raw.id);
  if (!id || !Array.isArray(raw.stages)) return null;
  return {
    id,
    title: nonEmptyString(raw.title) || id,
    icon: nonEmptyString(raw.icon) || 'menu_book',
    summary: typeof raw.summary === 'string' ? raw.summary : '',
    stages: raw.stages.map(normalizeStage).filter((stage): stage is TutorialStage => !!stage),
  };
}

function normalizeContributes(raw: unknown): PluginContributes | undefined {
  if (!isRecord(raw)) return undefined;
  const out: PluginContributes = {};
  if (Array.isArray(raw.panels)) {
    const panels = raw.panels.map(normalizePanel).filter((panel): panel is PluginPanel => !!panel);
    if (panels.length) out.panels = panels;
  }
  if (Array.isArray(raw.themes)) {
    const themes = raw.themes.map(normalizeTheme).filter((theme): theme is PluginTheme => !!theme);
    if (themes.length) out.themes = themes;
  }
  if (Array.isArray(raw.snippets)) {
    const snippets = raw.snippets.map(normalizeSnippet).filter((snippet): snippet is PluginSnippet => !!snippet);
    if (snippets.length) out.snippets = snippets;
  }
  if (Array.isArray(raw.commands)) {
    const commands = raw.commands.map(normalizeCommand).filter((command): command is PluginCommand => !!command);
    if (commands.length) out.commands = commands;
  }
  if (typeof raw.css === 'string' && raw.css.trim()) out.css = raw.css;
  const cssFile = nonEmptyString(raw.cssFile);
  if (cssFile) out.cssFile = cssFile;
  if (Array.isArray(raw.scripts)) {
    const scripts = raw.scripts
      .map((script) => nonEmptyString(script))
      .filter((script): script is string => !!script);
    if (scripts.length) out.scripts = scripts;
  }
  return Object.keys(out).length ? out : undefined;
}

function normalizeManifest(raw: unknown): PluginManifest | null {
  if (!isRecord(raw)) return null;
  const id = nonEmptyString(raw.id);
  const name = nonEmptyString(raw.name);
  if (!id || !name) return null;
  const tutorials = Array.isArray(raw.tutorials)
    ? raw.tutorials
        .map(normalizeTutorialSeries)
        .filter((series): series is TutorialSeries => !!series)
    : [];
  return {
    id,
    name,
    version: nonEmptyString(raw.version) || '0.0.0',
    description: typeof raw.description === 'string' ? raw.description : '',
    author: nonEmptyString(raw.author),
    icon: nonEmptyString(raw.icon),
    tutorials: tutorials.length ? tutorials : undefined,
    contributes: normalizeContributes(raw.contributes),
  };
}

function normalizeInstalledPlugin(raw: unknown): InstalledPlugin | null {
  if (!isRecord(raw)) return null;
  const manifest = normalizeManifest(raw.manifest);
  if (!manifest) return null;
  return {
    manifest,
    enabled: raw.enabled !== false,
    installedAt: typeof raw.installedAt === 'number' ? raw.installedAt : Date.now(),
    dir: typeof raw.dir === 'string' ? raw.dir : undefined,
  };
}

// 插件清单、样式或脚本变化后递增：App 监听它重载 CSS 与脚本
export const pluginRevision = ref(0);

function notifyPluginChange() {
  pluginRevision.value += 1;
}

const _plugins = ref<InstalledPlugin[]>(loadPlugins());

function loadPlugins(): InstalledPlugin[] {
  try {
    const raw = safeStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const arr = JSON.parse(raw) as unknown;
    if (!Array.isArray(arr)) return [];
    return arr
      .map(normalizeInstalledPlugin)
      .filter((plugin): plugin is InstalledPlugin => !!plugin);
  } catch {
    return [];
  }
}

function persist() {
  safeStorage.setItem(STORAGE_KEY, JSON.stringify(_plugins.value));
}

export const plugins = computed(() => _plugins.value);

export function getPlugin(id: string): InstalledPlugin | undefined {
  return _plugins.value.find((p) => p.manifest.id === id);
}

export function isPluginEnabled(id: string): boolean {
  return _plugins.value.some((p) => p.manifest.id === id && p.enabled);
}

export interface PluginScanResult {
  ok: boolean;
  count: number;
  skipped: number;
  error?: string;
}

function normalizePath(path: string): string {
  return path.replace(/\\/g, '/').replace(/\/+$/, '').toLowerCase();
}

function sameDir(a: string | undefined, b: string | undefined): boolean {
  return !!a && !!b && normalizePath(a) === normalizePath(b);
}

export async function scanPlugins(): Promise<PluginScanResult> {
  const root = pluginsRootPath();
  if (!root) return { ok: false, count: 0, skipped: 0, error: 'no-workspace' };
  try {
    const entries = await nativeApi.readDirectory(root);
    const folders = entries.filter((entry) => entry.isFolder);
    const next: InstalledPlugin[] = [];
    const seenIds = new Set<string>();
    let count = 0;
    let skipped = 0;

    for (const entry of folders) {
      const dir = absPath(root, `/${entry.name}`);
      const stale = _plugins.value.find((p) => sameDir(p.dir, dir));
      let content: string;
      try {
        content = await nativeApi.readFile(absPath(dir, '/plugin.json'));
      } catch {
        // 没有 plugin.json：保留同目录的旧登记（文件可能只是暂时读不到）
        if (stale) next.push(stale);
        continue;
      }

      try {
        const manifest = normalizeManifest(JSON.parse(content));
        if (!manifest) throw new Error('清单缺少 id / name');
        if (seenIds.has(manifest.id)) continue;
        seenIds.add(manifest.id);
        const existing = _plugins.value.find((p) => p.manifest.id === manifest.id) || stale;
        if (existing) {
          existing.manifest = manifest;
          existing.dir = dir;
          next.push(existing);
        } else {
          next.push({ manifest, enabled: true, installedAt: Date.now(), dir });
        }
        count++;
      } catch (err) {
        skipped++;
        console.warn(`[plugin] 跳过无效插件 ${dir}`, err);
        if (stale) next.push(stale);
      }
    }

    // 以当前工作区磁盘为准：文件夹已删除、改 id、切换工作区留下的旧登记都在这里清掉
    const unique: InstalledPlugin[] = [];
    const added = new Set<string>();
    for (const plugin of next) {
      if (added.has(plugin.manifest.id)) continue;
      added.add(plugin.manifest.id);
      unique.push(plugin);
    }
    _plugins.value = unique;
    persist();
    notifyPluginChange();
    return { ok: true, count, skipped };
  } catch (err: any) {
    // 扫描失败也要刷新一次运行时，避免切换工作区后残留上一个工作区的样式
    notifyPluginChange();
    return { ok: false, count: 0, skipped: 0, error: String(err?.message || err) };
  }
}

export async function ensurePluginsDir(): Promise<void> {
  if (!workspaceRoot) return;
  try {
    await nativeApi.createDir(workspaceRoot, 'plugins');
  } catch { /* 目录已存在 */ }
}

export function uninstallPlugin(id: string): boolean {
  const idx = _plugins.value.findIndex((p) => p.manifest.id === id);
  if (idx < 0) return false;
  _plugins.value.splice(idx, 1);
  persist();
  notifyPluginChange();
  return true;
}

export function togglePlugin(id: string, enabled: boolean) {
  const plugin = _plugins.value.find((p) => p.manifest.id === id);
  if (!plugin || plugin.enabled === enabled) return;
  plugin.enabled = enabled;
  persist();
  notifyPluginChange();
}

export function getEnabledPlugins(): InstalledPlugin[] {
  return _plugins.value.filter((p) => p.enabled);
}

// 插件教程的系列/主题 id 统一加插件前缀，避免与内置教程或其它插件共用完成态、成绩和滚动位置
function scopedId(pluginId: string, id: string): string {
  const prefix = `${pluginId}:`;
  return id.startsWith(prefix) ? id : prefix + id;
}

function scopeTutorial(pluginId: string, series: TutorialSeries): TutorialSeries {
  const scopeTopic = (topic: TutorialTopic): TutorialTopic => ({
    ...topic,
    id: scopedId(pluginId, topic.id),
  });
  return {
    ...series,
    id: scopedId(pluginId, series.id),
    stages: series.stages.map((stage) => ({
      ...stage,
      topics: stage.topics?.map(scopeTopic),
      subcategories: stage.subcategories?.map((sub) => ({
        ...sub,
        topics: sub.topics.map(scopeTopic),
      })),
    })),
  };
}

export function getPluginTutorials(): TutorialSeries[] {
  return _plugins.value
    .filter((p) => p.enabled && p.manifest.tutorials)
    .flatMap((p) => (p.manifest.tutorials || []).map((series) => scopeTutorial(p.manifest.id, series)));
}

export interface PluginPanelEntry {
  pluginId: string;
  panel: PluginPanel;
}

export function getPluginPanels(): PluginPanelEntry[] {
  return getEnabledPlugins()
    .filter((p) => p.manifest.contributes?.panels)
    .flatMap((p) =>
      (p.manifest.contributes!.panels || []).map((panel) => ({
        pluginId: p.manifest.id,
        panel,
      }))
    );
}

export interface PluginThemeEntry {
  pluginId: string;
  theme: PluginTheme;
}

export function getPluginThemes(): PluginThemeEntry[] {
  return getEnabledPlugins()
    .filter((p) => p.manifest.contributes?.themes)
    .flatMap((p) =>
      (p.manifest.contributes!.themes || []).map((theme) => ({
        pluginId: p.manifest.id,
        theme,
      }))
    );
}

export function getPluginSnippets(): PluginSnippet[] {
  return getEnabledPlugins()
    .filter((p) => p.manifest.contributes?.snippets)
    .flatMap((p) => p.manifest.contributes!.snippets || []);
}

export interface PluginCommandEntry {
  pluginId: string;
  command: PluginCommand;
}

export function getPluginCommands(): PluginCommandEntry[] {
  return getEnabledPlugins()
    .filter((p) => p.manifest.contributes?.commands)
    .flatMap((p) =>
      (p.manifest.contributes!.commands || []).map((command) => ({
        pluginId: p.manifest.id,
        command,
      }))
    );
}

// 清单里的 cssFile / scripts 只允许指向插件目录内的文件，拒绝绝对路径与 ..
function resolvePluginFile(dir: string, rel: string): string | null {
  const normalized = rel.replace(/\\/g, '/').trim();
  if (!normalized || normalized.includes('\0') || /^[A-Za-z]:/.test(normalized)) return null;
  if (normalized.split('/').includes('..')) return null;
  return absPath(dir, normalized.startsWith('/') ? normalized : `/${normalized}`);
}

export async function resolvePluginsCss(): Promise<string> {
  const parts: string[] = [];
  for (const plugin of getEnabledPlugins()) {
    const contributes = plugin.manifest.contributes;
    if (!contributes) continue;
    if (contributes.css) {
      parts.push(`/* plugin: ${plugin.manifest.id} */\n${contributes.css}`);
    }
    if (contributes.cssFile && plugin.dir) {
      const file = resolvePluginFile(plugin.dir, contributes.cssFile);
      if (!file) continue;
      try {
        const css = await nativeApi.readFile(file);
        parts.push(`/* plugin: ${plugin.manifest.id} */\n${css}`);
      } catch { /* 样式文件缺失时跳过 */ }
    }
  }
  return parts.join('\n');
}

let runtimes: PluginRuntime[] = [];

export function deactivatePluginScripts(): void {
  for (const runtime of runtimes) {
    try {
      runtime.dispose();
    } catch { /* 单个插件清理失败不影响其他插件 */ }
  }
  runtimes = [];
}

export async function activatePluginScripts(): Promise<void> {
  deactivatePluginScripts();
  if (!nativeApi.available()) return;

  for (const plugin of getEnabledPlugins()) {
    const scripts = plugin.manifest.contributes?.scripts;
    if (!scripts?.length || !plugin.dir) continue;

    const cleanups: (() => void)[] = [];
    const host: PluginRuntimeHost = {
      id: plugin.manifest.id,
      onCleanup: (fn) => cleanups.push(fn),
    };

    try {
      for (const file of scripts) {
        const path = resolvePluginFile(plugin.dir, file);
        if (!path) continue;
        const code = await nativeApi.readFile(path);
        const url = URL.createObjectURL(new Blob([code], { type: 'text/javascript' }));
        try {
          const mod = await import(/* @vite-ignore */ url);
          const result = await mod.activate?.(host);
          if (typeof result === 'function') cleanups.push(result);
        } finally {
          URL.revokeObjectURL(url);
        }
      }
      runtimes.push({
        id: plugin.manifest.id,
        dispose: () => {
          for (const fn of cleanups.reverse()) {
            try {
              fn();
            } catch { /* 清理失败不阻断后续 */ }
          }
        },
      });
    } catch (err) {
      console.warn(`[plugin:${plugin.manifest.id}] activation failed`, err);
    }
  }
}

export function getPluginPanelHtml(pluginId: string, panelId: string): string | undefined {
  const plugin = getEnabledPlugins().find((p) => p.manifest.id === pluginId);
  return plugin?.manifest.contributes?.panels?.find((panel) => panel.id === panelId)?.html;
}
