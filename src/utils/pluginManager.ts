import { ref, computed } from 'vue';
import { safeStorage } from './storage';
import { nativeApi, absPath } from './native';
import { t, tf } from './i18n';
import type { TutorialSeries, TutorialStage, TutorialTopic } from '../types/tutorial';
import type {
  InstalledPlugin,
  PluginCommand,
  PluginContributes,
  PluginManifest,
  PluginPanel,
  PluginPermission,
  PluginQuiz,
  PluginSettingDescriptor,
  PluginSnippet,
  PluginTheme,
} from '../types/plugin';
import { isPluginPermission } from '../types/plugin';
import type { TopicQuiz } from '../types/quiz';
import {
  createPluginHost,
  sandboxPluginSource,
  sanitizePluginHtml,
  pluginRuntimePanels,
  pluginRuntimeQuizzes,
  pluginRuntimeSnippets,
  pluginRuntimeSettings,
  pluginRuntimeThemes,
  pluginRuntimeTutorials,
  resetPluginRuntime,
  clearPluginConfig,
  clearPluginStorage,
} from './pluginHost';
import { clearPluginDiagnostics, clearPluginDiagnosticsPhase, reportPluginDiagnostic } from './pluginDiagnostics';

const STORAGE_KEY = 'python_you_plugins';

// 插件目录与 WorkSpace 同级，由 Rust 端 ensure_plugins_dir 计算并创建
let pluginRoot: string | null = null;

export function setPluginRoot(path: string | null) {
  pluginRoot = path;
}

export function pluginsRootPath(): string | null {
  return pluginRoot;
}

export function pluginsDirectoryPath(): string | null {
  return pluginsRootPath();
}

export type {
  InstalledPlugin,
  PluginCommand,
  PluginContributes,
  PluginDiagnostic,
  PluginDiagnosticLevel,
  PluginManifest,
  PluginPanel,
  PluginPermission,
  PluginQuiz,
  PluginSettingDescriptor,
  PluginSettingOption,
  PluginSnippet,
  PluginTheme,
} from '../types/plugin';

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
  return {
    id,
    title,
    icon: nonEmptyString(raw.icon),
    keybinding: nonEmptyString(raw.keybinding),
  };
}

const SETTING_TYPES: PluginSettingDescriptor['type'][] = ['boolean', 'string', 'number', 'select'];

function normalizeSetting(raw: unknown): PluginSettingDescriptor | null {
  if (!isRecord(raw)) return null;
  const key = nonEmptyString(raw.key);
  const label = nonEmptyString(raw.label);
  const type = SETTING_TYPES.includes(raw.type) ? raw.type as PluginSettingDescriptor['type'] : undefined;
  if (!key || !label || !type) return null;
  const options = Array.isArray(raw.options)
    ? raw.options
        .filter(isRecord)
        .map((option) => ({ value: String(option.value ?? ''), label: nonEmptyString(option.label) || String(option.value ?? '') }))
        .filter((option) => option.value !== '')
    : undefined;
  return {
    key,
    label,
    description: typeof raw.description === 'string' ? raw.description : undefined,
    type,
    default: typeof raw.default === 'string' || typeof raw.default === 'number' || typeof raw.default === 'boolean' ? raw.default : undefined,
    options,
    min: typeof raw.min === 'number' ? raw.min : undefined,
    max: typeof raw.max === 'number' ? raw.max : undefined,
    step: typeof raw.step === 'number' ? raw.step : undefined,
    placeholder: typeof raw.placeholder === 'string' ? raw.placeholder : undefined,
  };
}

const QUIZ_QUESTION_TYPES = ['choice', 'multi', 'blank', 'order', 'code'] as const;

function isQuizQuestionType(value: unknown): boolean {
  return typeof value === 'string' && (QUIZ_QUESTION_TYPES as readonly string[]).includes(value);
}

function normalizeQuiz(raw: unknown): PluginQuiz | null {
  if (!isRecord(raw)) return null;
  const topicId = nonEmptyString(raw.topicId);
  if (!topicId || !Array.isArray(raw.questions)) return null;
  // 题型不在契约内的题既渲染不出也判不了分（QuizView 按 type 精确分支），整题丢弃
  const questions = raw.questions.filter((question) =>
    isRecord(question) && nonEmptyString(question.id) && isQuizQuestionType(question.type)
  );
  if (!questions.length) return null;
  return { topicId, questions: questions as unknown as TopicQuiz['questions'] };
}

/** 清单里被丢弃的测验题：topicId、条数与原因，用于扫描期给出可见提示 */
function invalidQuizQuestions(raw: unknown): { topicId: string; count: number; detail: string }[] {
  const contributes = isRecord(raw) && isRecord(raw.contributes) ? raw.contributes : null;
  const quizzes = contributes && Array.isArray(contributes.quizzes) ? contributes.quizzes : [];
  const issues: { topicId: string; count: number; detail: string }[] = [];
  for (const quiz of quizzes) {
    if (!isRecord(quiz) || !Array.isArray(quiz.questions)) continue;
    let count = 0;
    const reasons = new Set<string>();
    for (const question of quiz.questions) {
      const reason = !isRecord(question)
        ? '(格式错误)'
        : !nonEmptyString(question.id)
          ? '(缺少 id)'
          : !isQuizQuestionType(question.type)
            ? (typeof question.type === 'string' && question.type ? question.type : '(缺少 type)')
            : null;
      if (!reason) continue;
      count++;
      reasons.add(reason);
    }
    if (count) issues.push({ topicId: nonEmptyString(quiz.topicId) || '(未命名)', count, detail: [...reasons].join(', ') });
  }
  return issues;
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

function normalizeCallout(raw: unknown) {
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
    ? raw.callouts.map(normalizeCallout).filter((callout): callout is NonNullable<ReturnType<typeof normalizeCallout>> => !!callout)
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
  const lists: [keyof PluginContributes, unknown[], (value: unknown) => unknown][] = [
    ['panels', Array.isArray(raw.panels) ? raw.panels : [], normalizePanel],
    ['themes', Array.isArray(raw.themes) ? raw.themes : [], normalizeTheme],
    ['snippets', Array.isArray(raw.snippets) ? raw.snippets : [], normalizeSnippet],
    ['commands', Array.isArray(raw.commands) ? raw.commands : [], normalizeCommand],
    ['settings', Array.isArray(raw.settings) ? raw.settings : [], normalizeSetting],
    ['quizzes', Array.isArray(raw.quizzes) ? raw.quizzes : [], normalizeQuiz],
  ];
  for (const [key, source, normalize] of lists) {
    const values = source.map(normalize).filter((value): value is NonNullable<ReturnType<typeof normalize>> => !!value);
    if (values.length) (out as any)[key] = values;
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
  const permissions = new Set<PluginPermission>(
    Array.isArray(raw.permissions)
      ? raw.permissions.filter((value): value is PluginPermission => typeof value === 'string' && isPluginPermission(value))
      : []
  );
  const contributes = normalizeContributes(raw.contributes);
  // 静态贡献点也是能力：清单声明了面板/命令等，就在启用确认里把它们列出来
  if (contributes?.panels?.length) permissions.add('ui:panel');
  if (contributes?.themes?.length) permissions.add('theme:apply');
  if (contributes?.commands?.length) permissions.add('ui:commands');
  if (contributes?.snippets?.length) permissions.add('editor:read');
  if (contributes?.settings?.length) permissions.add('ui:settings');
  if (contributes?.quizzes?.length || tutorials.length) permissions.add('tutorials:register');
  return {
    id,
    name,
    version: nonEmptyString(raw.version) || '0.0.0',
    description: typeof raw.description === 'string' ? raw.description : '',
    author: nonEmptyString(raw.author),
    icon: nonEmptyString(raw.icon),
    apiVersion: typeof raw.apiVersion === 'number' ? raw.apiVersion : undefined,
    // 缺省按沙箱运行：第三方/AI 生成的清单没写 runtime 时不应直接拿到主窗口能力
    runtime: raw.runtime === 'trusted' ? 'trusted' : 'isolated',
    permissions: [...permissions],
    tutorials: tutorials.length ? tutorials : undefined,
    contributes,
  };
}

interface StoredPlugin {
  id?: unknown;
  name?: unknown;
  version?: unknown;
  description?: unknown;
  author?: unknown;
  icon?: unknown;
  enabled?: unknown;
  dir?: unknown;
  permissions?: unknown;
  grantedPermissions?: unknown;
  installedAt?: unknown;
  runtime?: unknown;
  manifest?: unknown;
}

function normalizeInstalledPlugin(raw: unknown): InstalledPlugin | null {
  if (!isRecord(raw)) return null;
  const stored = raw as StoredPlugin;
  const source = isRecord(stored.manifest) ? stored.manifest : stored;
  const manifest = normalizeManifest(source);
  if (!manifest) return null;
  const declared = manifest.permissions || [];
  const granted = Array.isArray(stored.grantedPermissions)
    ? stored.grantedPermissions.filter((value): value is PluginPermission => typeof value === 'string' && isPluginPermission(value))
    : declared;
  return {
    manifest,
    enabled: stored.enabled !== false,
    installedAt: typeof stored.installedAt === 'number' ? stored.installedAt : Date.now(),
    dir: typeof stored.dir === 'string' ? stored.dir : undefined,
    grantedPermissions: granted,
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
  const stored = _plugins.value.map((plugin) => ({
    id: plugin.manifest.id,
    name: plugin.manifest.name,
    version: plugin.manifest.version,
    description: plugin.manifest.description,
    author: plugin.manifest.author,
    icon: plugin.manifest.icon,
    enabled: plugin.enabled,
    dir: plugin.dir,
    permissions: plugin.manifest.permissions || [],
    grantedPermissions: plugin.grantedPermissions,
    installedAt: plugin.installedAt,
    runtime: plugin.manifest.runtime,
  }));
  safeStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
}

// 上一次确认过的运行方式：用于发现「isolated → trusted」这类静默提权
function storedRuntimeMap(): Map<string, unknown> {
  const map = new Map<string, unknown>();
  try {
    const raw = safeStorage.getItem(STORAGE_KEY);
    if (!raw) return map;
    const arr = JSON.parse(raw) as unknown;
    if (!Array.isArray(arr)) return map;
    for (const item of arr) {
      if (!isRecord(item)) continue;
      const id = nonEmptyString(item.id);
      if (id) map.set(id, (item as StoredPlugin).runtime);
    }
  } catch { /* 存储损坏时按未确认处理 */ }
  return map;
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

export function missingPluginPermissions(plugin: InstalledPlugin): PluginPermission[] {
  const declared = plugin.manifest.permissions || [];
  return declared.filter((permission) => !plugin.grantedPermissions.includes(permission));
}

export async function scanPlugins(): Promise<PluginScanResult> {
  // 插件目录与工作区解耦：根目录没拿到就先自愈，换工作区/启动竞态下也能直接扫描
  if (!pluginsRootPath()) await ensurePluginsDir();
  const root = pluginsRootPath();
  if (!root) return { ok: false, count: 0, skipped: 0, error: t('pluginScanNoRoot') };
  try {
    clearPluginDiagnosticsPhase('scan');
    const runtimeBefore = storedRuntimeMap();
    const folderNames = await nativeApi.listPluginFolders(root);
    const next: InstalledPlugin[] = [];
    const seenIds = new Set<string>();
    let count = 0;
    let skipped = 0;

    for (const folderName of folderNames) {
      const dir = absPath(root, `/${folderName}`);
      const stale = _plugins.value.find((p) => sameDir(p.dir, dir));
      let content: string;
      try {
        content = await nativeApi.readFile(absPath(dir, '/plugin.json'));
      } catch {
        // 没有 plugin.json：保留同目录的旧登记（文件可能只是暂时读不到）
        if (stale) next.push(stale);
        continue;
      }

      let manifest: PluginManifest | null = null;
      let rawManifest: unknown = null;
      try {
        rawManifest = JSON.parse(content);
        manifest = normalizeManifest(rawManifest);
        if (!manifest) throw new Error(t('pluginDiagnosticMissingId'));
      } catch (err) {
        skipped++;
        reportPluginDiagnostic({
          pluginId: stale?.manifest.id || `folder:${folderName}`,
          pluginName: stale?.manifest.name || folderName,
          phase: 'scan',
          message: t('pluginDiagnosticInvalidManifest'),
        }, err);
        if (stale) next.push(stale);
        continue;
      }

      if (seenIds.has(manifest.id)) {
        reportPluginDiagnostic({
          pluginId: manifest.id,
          pluginName: manifest.name,
          level: 'warning',
          phase: 'scan',
          message: tf('pluginDiagnosticDuplicateId', { id: manifest.id, folder: folderName }),
        });
        continue;
      }
      seenIds.add(manifest.id);

      const existing = _plugins.value.find((p) => p.manifest.id === manifest.id) || stale;
      const declared = manifest.permissions || [];
      // 旧记录没有 runtime 字段时按当时默认的 trusted 处理，避免升级后把已启用插件全停掉
      const recordedRuntime = runtimeBefore.get(manifest.id);
      const trustedBefore = recordedRuntime === undefined || recordedRuntime === 'trusted';
      for (const issue of invalidQuizQuestions(rawManifest)) {
        reportPluginDiagnostic({
          pluginId: manifest.id,
          pluginName: manifest.name,
          level: 'warning',
          phase: 'scan',
          message: tf('pluginDiagnosticQuizIssue', { topic: issue.topicId, count: issue.count, detail: issue.detail }),
          silent: !existing?.enabled,
        });
      }
      if (existing) {
        const missing = declared.filter((permission) => !existing.grantedPermissions.includes(permission));
        const escalated = manifest.runtime === 'trusted' && !trustedBefore;
        const reasons = escalated ? [...missing, 'runtime: trusted'] : missing;
        if (existing.enabled && reasons.length > 0) {
          existing.enabled = false;
          reportPluginDiagnostic({
            pluginId: manifest.id,
            pluginName: manifest.name,
            level: 'warning',
            phase: 'scan',
            message: tf('pluginDiagnosticPermissionAdded', { permissions: reasons.join(', ') }),
          });
        }
        existing.manifest = manifest;
        existing.dir = dir;
        next.push(existing);
      } else {
        next.push({
          manifest,
          enabled: false,
          installedAt: Date.now(),
          dir,
          grantedPermissions: [],
        });
      }
      count++;
    }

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
    reportPluginDiagnostic({ pluginId: '__scan__', pluginName: t('pluginDiagnosticScanName'), phase: 'scan', message: t('pluginDiagnosticScanFailed') }, err);
    notifyPluginChange();
    return { ok: false, count: 0, skipped: 0, error: String(err?.message || err) };
  }
}

export async function ensurePluginsDir(): Promise<void> {
  if (!nativeApi.available()) {
    pluginRoot = null;
    return;
  }
  try {
    pluginRoot = await nativeApi.ensurePluginsDir();
  } catch {
    // 单次失败不清空已知根：Rust 侧的目录每次按应用根计算，旧值仍然可用
  }
}

export function uninstallPlugin(id: string): boolean {
  const idx = _plugins.value.findIndex((p) => p.manifest.id === id);
  if (idx < 0) return false;
  _plugins.value.splice(idx, 1);
  persist();
  clearPluginConfig(id);
  clearPluginStorage(id);
  clearPluginDiagnostics(id);
  notifyPluginChange();
  return true;
}

export function togglePlugin(id: string, enabled: boolean): boolean {
  const plugin = _plugins.value.find((p) => p.manifest.id === id);
  if (!plugin) return false;
  if (enabled && missingPluginPermissions(plugin).length > 0) return false;
  if (plugin.enabled === enabled) return true;
  plugin.enabled = enabled;
  persist();
  notifyPluginChange();
  return true;
}

export function grantPluginPermissions(id: string): boolean {
  const plugin = _plugins.value.find((p) => p.manifest.id === id);
  if (!plugin) return false;
  plugin.grantedPermissions = [...(plugin.manifest.permissions || [])];
  persist();
  notifyPluginChange();
  return true;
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
  const staticSeries = _plugins.value
    .filter((p) => p.enabled && p.manifest.tutorials)
    .flatMap((p) => (p.manifest.tutorials || []).map((series) => scopeTutorial(p.manifest.id, series)));
  const runtimeSeries = pluginRuntimeTutorials.value
    .filter((item) => isPluginEnabled(item.pluginId))
    .map((item) => scopeTutorial(item.pluginId, item.series));
  return [...staticSeries, ...runtimeSeries];
}

export function getPluginQuizzes(): TopicQuiz[] {
  const staticQuizzes = _plugins.value
    .filter((p) => p.enabled && p.manifest.contributes?.quizzes)
    .flatMap((p) => (p.manifest.contributes?.quizzes || []).map((quiz) => ({
      ...quiz,
      topicId: scopedId(p.manifest.id, quiz.topicId),
    })));
  const runtimeQuizzes = pluginRuntimeQuizzes.value
    .filter((item) => isPluginEnabled(item.pluginId))
    .map((item) => ({
      ...item.quiz,
      topicId: scopedId(item.pluginId, item.quiz.topicId),
    }));
  return [...staticQuizzes, ...runtimeQuizzes];
}

export interface PluginPanelEntry {
  pluginId: string;
  panel: PluginPanel;
}

// 面板 HTML 由宿主以 v-html 渲染：沙箱插件的内联事件与脚本类标签在出口处剥掉
function panelForDisplay(pluginId: string, panel: PluginPanel): PluginPanel {
  if (!panel.html) return panel;
  const plugin = getPlugin(pluginId);
  if (!plugin || plugin.manifest.runtime === 'trusted') return panel;
  return { ...panel, html: sanitizePluginHtml(panel.html) };
}

export function getPluginPanels(): PluginPanelEntry[] {
  const entries = new Map<string, PluginPanelEntry>();
  for (const plugin of getEnabledPlugins()) {
    for (const panel of plugin.manifest.contributes?.panels || []) {
      entries.set(`${plugin.manifest.id}:${panel.id}`, { pluginId: plugin.manifest.id, panel: panelForDisplay(plugin.manifest.id, panel) });
    }
  }
  for (const panel of pluginRuntimePanels.value) {
    if (!isPluginEnabled(panel.pluginId)) continue;
    entries.set(`${panel.pluginId}:${panel.id}`, {
      pluginId: panel.pluginId,
      panel: panelForDisplay(panel.pluginId, { id: panel.id, title: panel.title, icon: panel.icon, html: panel.html }),
    });
  }
  return [...entries.values()];
}

export interface PluginThemeEntry {
  pluginId: string;
  theme: PluginTheme;
}

export function getPluginThemes(): PluginThemeEntry[] {
  const entries = new Map<string, PluginThemeEntry>();
  for (const plugin of getEnabledPlugins()) {
    for (const theme of plugin.manifest.contributes?.themes || []) {
      entries.set(`${plugin.manifest.id}:${theme.id}`, { pluginId: plugin.manifest.id, theme });
    }
  }
  for (const entry of pluginRuntimeThemes.value) {
    if (!isPluginEnabled(entry.pluginId)) continue;
    entries.set(`${entry.pluginId}:${entry.theme.id}`, { pluginId: entry.pluginId, theme: entry.theme });
  }
  return [...entries.values()];
}

export function getPluginSnippets(): PluginSnippet[] {
  const staticSnippets = _plugins.value
    .filter((p) => p.enabled && p.manifest.contributes?.snippets)
    .flatMap((p) => p.manifest.contributes?.snippets || []);
  const runtimeSnippets = pluginRuntimeSnippets.value
    .filter((item) => isPluginEnabled(item.pluginId))
    .map((item) => ({ label: item.label, body: item.body, description: item.description }));
  return [...staticSnippets, ...runtimeSnippets];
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

export interface PluginSettingsEntry {
  pluginId: string;
  schema: PluginSettingDescriptor[];
}

export function getPluginSettings(): PluginSettingsEntry[] {
  const entries = new Map<string, PluginSettingsEntry>();
  for (const plugin of getEnabledPlugins()) {
    const schema = plugin.manifest.contributes?.settings || [];
    if (schema.length) entries.set(plugin.manifest.id, { pluginId: plugin.manifest.id, schema });
  }
  for (const entry of pluginRuntimeSettings.value) {
    if (!isPluginEnabled(entry.pluginId)) continue;
    const existing = entries.get(entry.pluginId);
    entries.set(entry.pluginId, {
      pluginId: entry.pluginId,
      schema: [...(existing?.schema || []), ...entry.schema],
    });
  }
  return [...entries.values()];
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
      } catch (err) {
        reportPluginDiagnostic({
          pluginId: plugin.manifest.id,
          pluginName: plugin.manifest.name,
          level: 'warning',
          phase: 'css',
          message: tf('pluginDiagnosticCssReadFailed', { file: contributes.cssFile || '' }),
        }, err);
      }
    }
  }
  return parts.join('\n');
}

let runtimes: { id: string; dispose: () => void }[] = [];

export function deactivatePluginScripts(): void {
  for (const runtime of runtimes) {
    try {
      runtime.dispose();
    } catch { /* 单个插件清理失败不影响其他插件 */ }
  }
  runtimes = [];
  resetPluginRuntime();
  // 激活期诊断描述的是「脚本正在跑」的现场：插件停用或重载后应随之清掉
  clearPluginDiagnosticsPhase('activation');
}

export async function activatePluginScripts(): Promise<void> {
  deactivatePluginScripts();
  if (!nativeApi.available()) return;

  for (const plugin of getEnabledPlugins()) {
    const scripts = plugin.manifest.contributes?.scripts;
    if (!scripts?.length || !plugin.dir) continue;

    const cleanups: (() => void)[] = [];
    const host = createPluginHost(plugin, cleanups);
    const sandboxed = plugin.manifest.runtime !== 'trusted';
    // 只有脚本真的要跑进主窗口时才提示：扫描阶段对未启用插件报警会让人以为插件已被执行
    if (!sandboxed) {
      reportPluginDiagnostic({
        pluginId: plugin.manifest.id,
        pluginName: plugin.manifest.name,
        level: 'warning',
        phase: 'activation',
        message: t('pluginTrustedWarning'),
      });
    }

    try {
      for (const file of scripts) {
        const path = resolvePluginFile(plugin.dir, file);
        if (!path) {
          reportPluginDiagnostic({
            pluginId: plugin.manifest.id,
            pluginName: plugin.manifest.name,
            level: 'warning',
            phase: 'activation',
            message: tf('pluginDiagnosticScriptPathInvalid', { file }),
          });
          continue;
        }
        let code: string;
        try {
          code = await nativeApi.readFile(path);
        } catch (err) {
          reportPluginDiagnostic({
            pluginId: plugin.manifest.id,
            pluginName: plugin.manifest.name,
            phase: 'activation',
            message: tf('pluginDiagnosticScriptReadFailed', { file }),
          }, err);
          continue;
        }
        const prepared = sandboxed ? sandboxPluginSource(code) : null;
        if (prepared && !prepared.ok) {
          reportPluginDiagnostic({
            pluginId: plugin.manifest.id,
            pluginName: plugin.manifest.name,
            phase: 'activation',
            message: tf('pluginDiagnosticScriptActivateFailed', { file }),
          }, `沙箱拒绝：${prepared.reason}`);
          continue;
        }
        const url = URL.createObjectURL(new Blob([prepared?.source ?? code], { type: 'text/javascript' }));
        try {
          const mod = await import(/* @vite-ignore */ url);
          const result = await (sandboxed ? mod.__boot?.(host) : mod.activate?.(host));
          if (typeof result === 'function') cleanups.push(result);
        } catch (err) {
          reportPluginDiagnostic({
            pluginId: plugin.manifest.id,
            pluginName: plugin.manifest.name,
            phase: 'activation',
            message: tf('pluginDiagnosticScriptActivateFailed', { file }),
          }, err);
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
      reportPluginDiagnostic({
        pluginId: plugin.manifest.id,
        pluginName: plugin.manifest.name,
        phase: 'activation',
        message: t('pluginDiagnosticScriptInitFailed'),
      }, err);
    }
  }
}

export function getPluginPanelHtml(pluginId: string, panelId: string): string | undefined {
  return getPluginPanels().find((entry) => entry.pluginId === pluginId && entry.panel.id === panelId)?.panel.html;
}
