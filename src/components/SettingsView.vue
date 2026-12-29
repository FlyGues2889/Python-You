<script setup lang="ts">
import AppDialog from './AppDialog.vue';
import { computed, ref, watch, onBeforeUnmount } from 'vue';
import { AppConfig } from '../types';
import { useI18n } from '../utils/i18n';
import { resolveCodeTheme } from '../utils/theme';
import { nativePython } from '../utils/nativePython';
import { nativeApi } from '../utils/native';
import { nativeUpdater, type UpdateInfo } from '../utils/nativeUpdater';
import { AUTO_UPDATE_SOURCE, resolveUpdateSourceMode, selectDownloadUrls, sourceAllowed } from '../utils/updateSources';
import { appUpdate } from '../utils/appUpdate';
import { addBackendTask, updateBackendTask, finishBackendTask } from '../utils/backendTasks';
import PageHeader from './PageHeader.vue';
import EditorPreview from './EditorPreview.vue';
import PluginSettingsView from './PluginSettingsView.vue';
import EmptyState from './selfComponents/emptyState.vue';
import { safeStorage } from '../utils/storage';
import { pushNotification } from '../utils/notifications';
import {
  buildStudyExport,
  hasStudyData,
  studyExportFileName,
  toStudyJson,
  toStudyMarkdown,
} from '../utils/studyExport';
import { saveStudyExport } from '../utils/studyExportIo';
import { readStudyExportInput } from './tutor/studyExportData';

const props = defineProps<{ config: AppConfig; updateDialogTrigger?: number }>();

const emit = defineEmits<{
  /** 数据管理里跳到错题本分页 */
  (e: 'open-wrongbook'): void;
}>();

const { t, tf } = useI18n();

// 设置页导航：单级列表，右侧只渲染当前页
type SettingsPageId = 'editor' | 'application' | 'runtime' | 'plugins' | 'about' | 'data';

interface SettingsPage {
  id: SettingsPageId;
  icon: string;
  label: string;
  subtitle: string;
}

const SETTINGS_PAGE_KEY = 'python_you_settings_page';

const readSettingsPage = (): SettingsPageId => {
  const saved = safeStorage.getItem(SETTINGS_PAGE_KEY);
  // 旧版把主题和编辑偏好分成两页，合并后落到编辑器
  if (saved === 'theme') return 'editor';
  // 网页端没有插件能力，历史配置停在插件页时回到编辑器
  if (saved === 'plugins' && !nativeApi.available()) return 'editor';
  const ids = ['editor', 'application', 'runtime', 'plugins', 'about', 'data'];
  return saved && ids.includes(saved) ? (saved as SettingsPageId) : 'application';
};

const activePage = ref<SettingsPageId>(readSettingsPage());

const pages = computed<SettingsPage[]>(() => [
  { id: 'application', icon: 'apps', label: t('settingsNavApplication'), subtitle: nativeApi.available() ? t('settingsPageApplicationSubtitle') : t('settingsPageApplicationSubtitleWeb') },
  { id: 'editor', icon: 'edit_note', label: t('settingsNavEditor'), subtitle: t('settingsPageEditorSubtitle') },
  { id: 'runtime', icon: 'terminal', label: t('settingsNavRuntime'), subtitle: t('settingsPageRuntimeSubtitle') },
  // 插件依赖本地插件目录，网页端不提供
  ...(nativeApi.available()
    ? [{ id: 'plugins' as const, icon: 'extension', label: t('settingsNavPlugins'), subtitle: t('settingsPagePluginsSubtitle') }]
    : []),
  { id: 'about', icon: 'info', label: t('settingsNavAbout'), subtitle: nativeApi.available() ? t('settingsPageAboutSubtitle') : t('settingsPageAboutSubtitleWeb') },
  { id: 'data', icon: 'database', label: t('settingsNavData'), subtitle: t('settingsPageDataSubtitle') },
]);

const currentPage = computed<SettingsPage>(
  () => pages.value.find(page => page.id === activePage.value) || pages.value[0]
);

const dataUsageTick = ref(0);

watch(activePage, (page) => {
  safeStorage.setItem(SETTINGS_PAGE_KEY, page);
  // 进入数据页时重新扫一遍 localStorage，避免拿到上次进入时的旧容量
  if (page === 'data') dataUsageTick.value++;
});

// Settings 面板控件事件（m3e 组件事件 → 更新 config）
// config 是 App.vue 传入的响应式对象：直接改属性会触发 App 的 watch 自动持久化。
// m3e-button-group(variant="connected") 单选组：按钮自身派发 change（Vue 方法引用自动接收事件）。
// 选中 → 从 data-mode/data-size 更新 config；点击已选中项导致取消选中 → 恢复选中，避免出现空白态。
const onThemeModeToggle = (e: Event) => {
  const btn = e.target as HTMLElement & { selected?: boolean };
  if (!btn.selected) {
    btn.selected = true;
    return;
  }
  props.config.themeMode = (btn.dataset.mode as 'system' | 'light' | 'dark');
};
const onContrastToggle = (e: Event) => {
  const btn = e.target as HTMLElement & { selected?: boolean };
  if (!btn.selected) {
    btn.selected = true;
    return;
  }
  props.config.contrastLevel = (btn.dataset.contrast as 'low' | 'medium' | 'high');
};
const onTabSizeToggle = (e: Event) => {
  const btn = e.target as HTMLElement & { selected?: boolean };
  if (!btn.selected) {
    btn.selected = true;
    return;
  }
  props.config.tabSize = Number(btn.dataset.size);
};
const onCodeThemeChange = (e: Event) => {
  props.config.codeTheme = (e.target as any).value;
};
const onFontSizeInput = (e: Event) => {
  const v = (e.target as any).value;
  if (typeof v === 'number' && !Number.isNaN(v)) {
    props.config.fontSize = v;
  }
};
// 'system'（跟随系统主题）在预览处解析为实际主题，与 App.vue 的编辑器/终端保持一致
const resolvedCodeTheme = computed(() =>
  resolveCodeTheme(props.config.codeTheme, props.config.themeMode)
);

// 当前选中的解释器名称：auto / Pyodide / 本机版本都映射成用户能读的标签
const currentInterpreterLabel = computed(() => {
  const id = props.config.interpreter || 'auto';
  if (id === 'auto') return t('interpreterAuto');
  if (id === 'pyodide') return t('interpreterPyodide');
  return nativePython.versions.value.find(version => version.id === id)?.label || id;
});

// 解释器选择：写入配置并应用（与 App.vue 编辑器版本管理器同一状态源）
const onInterpreterChange = async (e: Event) => {
  const id = (e.target as any).value as string;
  props.config.interpreter = id;
  await nativePython.applyInterpreter(id);
};

const onSwitchChange = (e: Event, key: 'enableWheelZoom' | 'demoMode' | 'disableUpdateCheck' | 'detachedKeepLayout' | 'diagnosticsEnabled') => {
  props.config[key] = !!(e.target as any).checked;
};
const onWheelZoomChange = (e: Event) => onSwitchChange(e, 'enableWheelZoom');
const onDemoModeChange = (e: Event) => onSwitchChange(e, 'demoMode');
const onDisableUpdateCheckChange = (e: Event) => onSwitchChange(e, 'disableUpdateCheck');
const onDetachedKeepLayoutChange = (e: Event) => onSwitchChange(e, 'detachedKeepLayout');
const onDiagnosticsEnabledChange = (e: Event) => onSwitchChange(e, 'diagnosticsEnabled');
const onDiagnosticsLevelChange = (e: Event) => {
  props.config.diagnosticsLevel = (e.target as any).value === 'full' ? 'full' : 'syntax';
};

/* ==================== 数据总览 ==================== */
// 只统计应用自己写入的 python_you_* 键，与「清除本地数据」清理的范围保持一致。
interface DataUsageRow {
  id: string;
  icon: string;
  label: string;
  description: string;
  bytes: number;
  percent: number;
}

interface DataUsageSummary {
  rows: DataUsageRow[];
  total: number;
  count: number;
}

interface UsageEntry {
  key: string;
  bytes: number;
}

const dataUsage = computed<DataUsageSummary>(() => {
  void dataUsageTick.value;
  const entries: UsageEntry[] = [];
  try {
    const encoder = new TextEncoder();
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (!key || !key.startsWith('python_you_')) continue;
      const value = localStorage.getItem(key) ?? '';
      entries.push({ key, bytes: encoder.encode(key + value).length });
    }
  } catch {
    // 存储不可用时给出空总览，不影响设置页其它功能
  }

  const categories = [
    { id: 'tutorial', icon: 'school', label: t('dataUsageTutorial'), description: t('dataUsageTutorialDesc'), prefixes: ['python_you_completed_topics', 'python_you_last_tutorial_topic', 'python_you_last_series', 'python_you_tutorial_scroll_', 'python_you_tutorial_session'] },
    { id: 'quiz', icon: 'fact_check', label: t('dataUsageQuiz'), description: t('dataUsageQuizDesc'), prefixes: ['python_you_quiz_answers', 'python_you_quiz_results', 'python_you_quiz_wrong_book', 'python_you_quiz_code_drafts'] },
    { id: 'workspace', icon: 'folder', label: t('dataUsageWorkspace'), description: t('dataUsageWorkspaceDesc'), prefixes: ['python_you_workspace'] },
    { id: 'session', icon: 'edit_note', label: t('dataUsageSession'), description: t('dataUsageSessionDesc'), prefixes: ['python_you_session'] },
    { id: 'config', icon: 'tune', label: t('dataUsageConfig'), description: t('dataUsageConfigDesc'), prefixes: ['python_you_config', 'python_you_settings_page', 'python_you_welcome_shown'] },
    { id: 'packages', icon: 'package_2', label: t('dataUsagePackages'), description: t('dataUsagePackagesDesc'), prefixes: ['python_you_installed_packages', 'python_you_recent_packages'] },
    { id: 'plugins', icon: 'extension', label: t('dataUsagePlugins'), description: t('dataUsagePluginsDesc'), prefixes: ['python_you_plugins', 'python_you_plugin_config_', 'python_you_plugin_storage_'] },
  ];

  const assigned = new Set<string>();
  const rows: DataUsageRow[] = categories.map(category => {
    const categoryEntries = entries.filter(
      entry => !assigned.has(entry.key) && category.prefixes.some(prefix => entry.key.startsWith(prefix))
    );
    categoryEntries.forEach(entry => assigned.add(entry.key));
    return {
      id: category.id,
      icon: category.icon,
      label: category.label,
      description: category.description,
      bytes: categoryEntries.reduce((sum, entry) => sum + entry.bytes, 0),
      percent: 0,
    };
  });

  // 未匹配到分类的 python_you_* 键统一归入「其他数据」
  const otherEntries = entries.filter(entry => !assigned.has(entry.key));
  if (otherEntries.length > 0) {
    rows.push({
      id: 'other',
      icon: 'more_horiz',
      label: t('dataUsageOther'),
      description: t('dataUsageOtherDesc'),
      bytes: otherEntries.reduce((sum, entry) => sum + entry.bytes, 0),
      percent: 0,
    });
  }

  const total = entries.reduce((sum, entry) => sum + entry.bytes, 0);
  for (const row of rows) row.percent = total > 0 ? (row.bytes / total) * 100 : 0;
  return { rows, total, count: entries.length };
});

// 「本地数据总量」手风琴：展开后显示各分类的数据占用
const dataSummaryOpen = ref(false);
const onDataOpening = () => { dataSummaryOpen.value = true; };
const onDataClosing = () => { dataSummaryOpen.value = false; };

const formatBytes = (bytes: number): string => {
  if (bytes < 1024) return `${bytes} B`;
  const units = ['KB', 'MB', 'GB'];
  let value = bytes / 1024;
  let index = 0;
  while (value >= 1024 && index < units.length - 1) {
    value /= 1024;
    index++;
  }
  return `${value >= 10 ? Math.round(value) : value.toFixed(1)} ${units[index]}`;
};

const formatPercent = (percent: number): string => {
  if (percent === 0) return '0%';
  if (percent < 1) return '<1%';
  return `${Math.round(percent)}%`;
};

// 添加自定义解释器：选择 Python 可执行文件 → Rust 探测版本与真实路径 → 并入列表并选中
const interpreterError = ref('');
const handleAddInterpreter = async () => {
  interpreterError.value = '';
  const path = await nativeApi.pickFile();
  if (!path) return;
  try {
    const entry = await nativePython.addInterpreter(path);
    props.config.interpreter = entry.id;
    await nativePython.applyInterpreter(entry.id);
  } catch (err: any) {
    interpreterError.value = t('interpreterAddFailed') + (err?.message || err);
  }
};

/* ==================== 检查更新 ==================== */
// 桌面端（有 Tauri）：本机解释器、应用内更新这些能力只在桌面端存在
const isDesktop = nativeApi.available();
// 更新过程也登记到标题栏后台任务里（与包安装等长任务同一处，FR-1.3 / FR-5.6）
const UPDATE_TASK_ID = 'app-update';
const aboutVersion = ref(__APP_VERSION__); // 构建时注入 package.json 版本；桌面端随后用 Tauri 实际版本覆盖
const isUpdateDialogOpen = ref(false);
// 启动时的静默检查（App.vue 触发）可能已有结果：直接接手，按钮显示「立即更新」
const updateStage = ref<'idle' | 'checking' | 'latest' | 'available' | 'downloading' | 'preparing' | 'error'>(
  appUpdate.info?.hasUpdate ? 'available' : 'idle'
);
const updateInfo = ref<UpdateInfo | null>(appUpdate.info);
const updateError = ref('');
const updatePercent = ref<number | null>(null); // null = 还没拿到真实进度
let downloadToken = 0;      // 每次下载的代号：过期的监听与回调一律忽略
let cancelling = false;     // 是否是「用户点了取消」导致的下载中断
let stopProgressListener: (() => void) | null = null;

if (isDesktop) {
  nativeApi.appVersion().then(v => { aboutVersion.value = v; }).catch(() => { /* 取不到就用兜底版本号 */ });
}

// 仓库地址由后端给出（清单的 repoUrl 或回落时拼出的地址），不再从下载链接正则反推
const updateRepoUrl = computed(() => updateInfo.value?.repoUrl || 'https://github.com/FlyGues2889/Python-You');

// 下载源：配置里保存的 id 不在当前清单或该版本缺校验值时按 auto 处理
const updateHasSha = computed(() => !!updateInfo.value?.expectedSha256);
const updateSourceMode = computed(() =>
  resolveUpdateSourceMode(updateInfo.value?.sources, props.config.updateSource, updateHasSha.value)
);
// 缺校验值时只列出 GitHub 源（其它源后端也会拒绝）
const updateSourceOptions = computed(() =>
  (updateInfo.value?.sources || []).filter((source) => sourceAllowed(source, updateHasSha.value))
);
const formatSpeed = (kbps: number) => (kbps >= 1024 ? `${(kbps / 1024).toFixed(1)} MB/s` : `${kbps} KB/s`);
const sourceOptionLabel = (source: { label: string; latencyMs: number | null; speedKbps?: number | null }) => {
  if (!updateInfo.value?.hasUpdate) return source.label;
  const speed = source.speedKbps ?? null;
  const latency = source.latencyMs;
  // 速度优先展示（排序也按速度），没读到数据时退回延迟，都没有就是不可用
  const part = speed !== null && speed > 0
    ? formatSpeed(speed)
    : latency !== null ? `${latency} ms` : t('updateSourceUnavailable');
  return `${source.label} · ${part}`;
};
const updateSourceSubtitle = computed(() => {
  if (updateInfo.value && !updateHasSha.value) return t('updateSourceNoHash');
  const mode = updateSourceMode.value;
  if (mode !== AUTO_UPDATE_SOURCE) {
    const chosen = updateInfo.value?.sources?.find((source) => source.id === mode);
    if (chosen) return t('updateSourceFixed').replace('{source}', sourceOptionLabel(chosen));
  }
  return t('updateSourceSubtitle');
});
const onUpdateSourceChange = (e: Event) => {
  const value = String((e.target as any).value || AUTO_UPDATE_SOURCE);
  props.config.updateSource = value === AUTO_UPDATE_SOURCE ? AUTO_UPDATE_SOURCE : value;
};

const openUpdateRepo = async () => {
  try {
    await nativeApi.openUrl(updateRepoUrl.value);
  } catch {
    // 打开外链失败不阻塞弹窗，用户仍可手动复制地址
  }
};

// 发布说明首行携带 `sha256: <哈希>`（可能是 HTML 注释形式），只给更新器校验用，不给用户看
const updateNotesText = computed(() => {
  const lines = (updateInfo.value?.notes || '').split('\n');
  if (/^\s*(?:<!--\s*)?sha256:/i.test(lines[0] || '')) lines.shift();
  return lines.join('\n').trim();
});

const updateHeadline = computed(() => {
  if (updateStage.value === 'checking') return t('updateChecking');
  if (updateStage.value === 'latest') return t('updateLatest');
  if (updateStage.value === 'preparing') return t('updatePreparing');
  if (updateStage.value === 'error') return updateError.value;
  const info = updateInfo.value;
  if (!info) return '';
  return t('updateAvailable').replace('{version}', info.latestVersion);
});

// 关于卡片里的状态文案：没检查过就显示当前版本
const updateStatusText = computed(() => {
  if (!isDesktop) return t('updateUnsupported');
  if (updateStage.value === 'checking') return t('updateChecking');
  if (updateStage.value === 'latest') return t('updateLatest');
  if (updateStage.value === 'downloading') {
    return updatePercent.value === null
      ? t('updateDownloadingPlain')
      : t('updateDownloading').replace('{percent}', String(updatePercent.value));
  }
  if (updateStage.value === 'preparing') return t('updatePreparing');
  if (updateInfo.value?.hasUpdate) return t('updateAvailable').replace('{version}', updateInfo.value.latestVersion);
  return t('updateCurrentVersion').replace('{version}', aboutVersion.value);
});

const stopProgress = () => {
  stopProgressListener?.();
  stopProgressListener = null;
};

const closeUpdateDialog = () => {
  if (updateStage.value === 'downloading' || updateStage.value === 'preparing') return; // 下载/重启中不允许关闭
  isUpdateDialogOpen.value = false;
  stopProgress();
};

const handleCheckUpdate = async () => {
  if (!isDesktop) {
    updateStage.value = 'error';
    updateError.value = t('updateUnsupported');
    isUpdateDialogOpen.value = true;
    return;
  }
  updateError.value = '';
  updatePercent.value = null;
  updateStage.value = 'checking';
  isUpdateDialogOpen.value = true;
  addBackendTask(UPDATE_TASK_ID, t('updateChecking'));
  try {
    const info = await nativeUpdater.check();
    updateInfo.value = info;
    appUpdate.info = info;
    updateStage.value = info.hasUpdate ? 'available' : 'latest';
    finishBackendTask(UPDATE_TASK_ID, 'done');
  } catch (err: any) {
    updateStage.value = 'error';
    updateError.value = String(err?.message || err || t('updateFailed'));
    finishBackendTask(UPDATE_TASK_ID, 'failed');
  }
};

// 下载 → 校验通过后后端会给出临时文件路径；随后提示并重启替换
const startUpdate = async () => {
  const info = updateInfo.value;
  if (!info) return;
  const urls = selectDownloadUrls(info.sources, props.config.updateSource, !!info.expectedSha256);
  if (urls.length === 0) {
    updateStage.value = 'error';
    updateError.value = t('updateSourceNone');
    return;
  }
  const token = ++downloadToken;
  cancelling = false;
  updateStage.value = 'downloading';
  updatePercent.value = null;
  stopProgress();
  addBackendTask(UPDATE_TASK_ID, t('statusDownloadingUpdate'));
  try {
    stopProgressListener = await nativeUpdater.onProgress(p => {
      if (token !== downloadToken) return; // 上一轮下载的残留事件
      const percent = Math.min(100, Math.max(0, Math.round(p)));
      // 0 表示后端切换到下一个源，允许重置；其余只接受单调递增，长度不符时不来回跳
      if (percent === 0) {
        updatePercent.value = 0;
        updateBackendTask(UPDATE_TASK_ID, { progress: 0 });
        return;
      }
      if (updatePercent.value !== null && percent < updatePercent.value) return;
      updatePercent.value = percent;
      updateBackendTask(UPDATE_TASK_ID, { progress: percent });
    });
    await nativeUpdater.download(urls, info.expectedSha256);
    if (token !== downloadToken) return;
    stopProgress();
    finishBackendTask(UPDATE_TASK_ID, 'done');
    updateStage.value = 'preparing';
    await nativeUpdater.replaceAndRestart();
  } catch (err: any) {
    stopProgress();
    if (token !== downloadToken) return;
    if (cancelling) {
      // 用户主动取消：不当作失败，回到「可更新」状态让用户还能再来一次
      cancelling = false;
      updatePercent.value = null;
      updateStage.value = 'available';
      finishBackendTask(UPDATE_TASK_ID, 'done');
      return;
    }
    finishBackendTask(UPDATE_TASK_ID, 'failed');
    updateStage.value = 'error';
    updateError.value = String(err?.message || err || t('updateFailed'));
  }
};

const cancelUpdateDownload = async () => {
  if (updateStage.value !== 'downloading') return;
  cancelling = true;
  try {
    await nativeUpdater.cancelDownload();
  } catch { /* 取消失败就让下载继续跑完 */ }
};

// 弹窗动作区：有新版才给「稍后 / 立即更新」，其余状态给「确定」
const canInstallUpdate = computed(() => updateStage.value === 'available' && !!updateInfo.value?.hasUpdate);

// 设置页先于启动检查打开时，结果回来再补显示（用户没在手动检查/下载中才接管）
watch(() => appUpdate.info, (info) => {
  if (!info || updateStage.value !== 'idle') return;
  updateInfo.value = info;
  if (info.hasUpdate) updateStage.value = 'available';
});

// 「检查更新 / 立即更新」是同一个按钮：已知有新版就直接进入下载（弹窗里可取消）
const onUpdateButtonClick = () => {
  if (canInstallUpdate.value) {
    isUpdateDialogOpen.value = true;
    void startUpdate();
  } else {
    void handleCheckUpdate();
  }
};

watch(() => props.updateDialogTrigger, (v) => { if (v && v > 0) onUpdateButtonClick(); });

// 离开设置页时摘掉进度监听（下载本身在后端继续，回到标题栏后台任务可见）
onBeforeUnmount(() => {
  stopProgress();
  downloadToken++; // 让在途回调失效
});

// 学习成果导出（B-12）：只读聚合，桌面端选路径保存、网页端下载；没有数据时不产出空文件
const isExportingStudy = ref(false);

const exportStudy = async (format: 'markdown' | 'json') => {
  if (isExportingStudy.value) return;
  const model = buildStudyExport(readStudyExportInput());
  if (!hasStudyData(model)) {
    pushNotification(t('exportStudyEmpty'));
    return;
  }
  const name = studyExportFileName(format);
  const content = format === 'markdown' ? toStudyMarkdown(model) : toStudyJson(model);
  isExportingStudy.value = true;
  try {
    const outcome = await saveStudyExport(name, content, format);
    if (outcome.canceled) return;
    if (outcome.path) pushNotification(tf('exportStudySaved', { path: outcome.path }));
    else pushNotification(tf('exportStudyDownloaded', { name }));
  } catch (error) {
    pushNotification(tf('exportStudyFailed', { error: String(error) }));
  } finally {
    isExportingStudy.value = false;
  }
};

// 清除本地数据（FR-8.2）：删除全部 python_you_* 键（工作区/配置/会话/教程进度）后重置
const isClearDataDialogOpen = ref(false);
const clearLocalData = () => {
  for (const key of Object.keys(localStorage)) {
    if (key.startsWith('python_you_')) localStorage.removeItem(key);
  }
  isClearDataDialogOpen.value = false;
  // 重置为首次启动状态（工作区、欢迎引导、教程进度均会重新初始化）
  window.location.reload();
};
</script>

<template>
  <div class="settings-shell">
    <div class="settings-main-view">
      <!-- 左侧设置导航：与教程目录同一套列表样式，单级页面列表 -->
      <aside class="settings-nav">
        <div class="settings-nav-header">
          <span>{{ t('navSettings') }}</span>
        </div>
        <div class="settings-nav-scroll">
          <m3e-action-list class="settings-action-list">
            <m3e-list-action v-for="page in pages" :key="page.id" class="settings-nav-item"
              :class="{ 'is-active': activePage === page.id }" @click="activePage = page.id">
              <span slot="leading"
                :class="activePage === page.id ? 'material-symbols-rounded-fill' : 'material-symbols-rounded'">{{
                  page.icon }}</span>
              <span class="settings-nav-label">{{ page.label }}</span>
            </m3e-list-action>
          </m3e-action-list>
        </div>
      </aside>

      <!-- 右侧正文：只渲染当前设置页 -->
      <m3e-content-pane class="settings-content-pane">
        <div class="settings-content-wrapper">
          <PageHeader :title="currentPage.label" :subtitle="currentPage.subtitle" />

          <!-- 编辑器：字体与缩进 -->
          <div v-if="activePage === 'editor'" class="settings-page settings-page--editor">
            <section class="settings-group">

              <EditorPreview :config="config" :code-theme="resolvedCodeTheme" />

              <h3 class="settings-group-title">{{ t('settingsGroupEditor') }}</h3>
              <m3e-list variant="segmented">
                <m3e-list-item>
                  <span slot="leading" class="material-symbols-rounded">format_size</span>
                  {{ t('fontSize') }}: {{ config.fontSize }}px
                  <span slot="supporting-text">{{ t('fontSizeSubtitle') }}</span>
                  <div slot="trailing" class="settings-trailing font-size-trailing">
                    <m3e-slider :min="12" :max="24" :step="1" discrete labelled>
                      <m3e-slider-thumb :value="config.fontSize" @input="onFontSizeInput" />
                    </m3e-slider>
                  </div>
                </m3e-list-item>

                <m3e-list-item>
                  <span slot="leading" class="material-symbols-rounded">zoom_in</span>
                  {{ t('enableWheelZoom') }}
                  <span slot="supporting-text">{{ t('enableWheelZoomSubtitle') }}</span>
                  <div slot="trailing" class="settings-trailing">
                    <m3e-switch :checked="config.enableWheelZoom" @change="onWheelZoomChange" />
                  </div>
                </m3e-list-item>

                <m3e-list-item>
                  <span slot="leading" class="material-symbols-rounded">keyboard_tab</span>
                  {{ t('tabSize') }}
                  <span slot="supporting-text">{{ t('tabSizeSubtitle') }}</span>
                  <div slot="trailing" class="settings-trailing">
                    <m3e-button-group variant="connected" size="small" class="settings-btn-group">
                      <m3e-button toggle variant="tonal" shape="square" size="small" data-size="2"
                        :selected="config.tabSize === 2" @change="onTabSizeToggle">2 Spaces</m3e-button>
                      <m3e-button toggle variant="tonal" shape="square" size="small" data-size="4"
                        :selected="config.tabSize === 4" @change="onTabSizeToggle">4 Spaces</m3e-button>
                    </m3e-button-group>
                  </div>
                </m3e-list-item>
              </m3e-list>
            </section>

            <!-- 代码诊断：开关 + 严格度（严格度「完整」才会跑 ruff / 未用导入等静态规则） -->
            <section class="settings-group">
              <h3 class="settings-group-title">{{ t('settingsGroupDiagnostics') }}</h3>
              <m3e-list variant="segmented">
                <m3e-list-item>
                  <span slot="leading" class="material-symbols-rounded">rule</span>
                  {{ t('diagnosticsEnabled') }}
                  <span slot="supporting-text">{{ t('diagnosticsEnabledSubtitle') }}</span>
                  <div slot="trailing" class="settings-trailing">
                    <m3e-switch :checked="config.diagnosticsEnabled !== false" @change="onDiagnosticsEnabledChange" />
                  </div>
                </m3e-list-item>

                <m3e-list-item>
                  <span slot="leading" class="material-symbols-rounded">tune</span>
                  {{ t('diagnosticsLevel') }}
                  <span slot="supporting-text">{{ t('diagnosticsLevelSubtitle') }}</span>
                  <div slot="trailing" class="settings-trailing">
                    <m3e-select class="theme-select" panel-class="theme-select-panel" @change="onDiagnosticsLevelChange">
                      <m3e-option value="syntax" :selected="config.diagnosticsLevel !== 'full'">
                        {{ t('diagnosticsLevelSyntax') }}</m3e-option>
                      <m3e-option value="full" :selected="config.diagnosticsLevel === 'full'">
                        {{ t('diagnosticsLevelFull') }}</m3e-option>
                    </m3e-select>
                  </div>
                </m3e-list-item>
              </m3e-list>
            </section>

            <section class="settings-group">
              <h3 class="settings-group-title">{{ t('settingsGroupCodeTheme') }}</h3>
              <m3e-list variant="segmented">
                <m3e-list-item>
                  <span slot="leading" class="material-symbols-rounded">palette</span>
                  {{ t('codeTheme') }}
                  <span slot="supporting-text">{{ t('codeThemeSubtitle') }}</span>
                  <div slot="trailing" class="settings-trailing">
                    <m3e-select class="theme-select" panel-class="theme-select-panel" @change="onCodeThemeChange">
                      <!-- 跟随系统主题：独立选项，位于两个分组之上；选中时由
                           resolveCodeTheme 按外观主题映射为浅/深色实际主题 -->
                      <m3e-option value="system" :selected="config.codeTheme === 'system'">
                        {{ t('followSystemTheme') }}
                      </m3e-option>
                      <!-- 按深/浅色分组展示：深色组在前（默认选中项保持首位） -->
                      <m3e-optgroup>
                        <span slot="label">{{ t('themeDark') }}</span>
                        <m3e-option value="github-dark" :selected="config.codeTheme === 'github-dark'">GitHub
                          Dark</m3e-option>
                        <m3e-option value="monokai" :selected="config.codeTheme === 'monokai'">Monokai</m3e-option>
                        <m3e-option value="one-dark" :selected="config.codeTheme === 'one-dark'">One Dark</m3e-option>
                        <m3e-option value="vs-code" :selected="config.codeTheme === 'vs-code'">VS Code</m3e-option>
                      </m3e-optgroup>
                      <m3e-optgroup>
                        <span slot="label">{{ t('themeLight') }}</span>
                        <m3e-option value="github-light" :selected="config.codeTheme === 'github-light'">GitHub
                          Light</m3e-option>
                        <m3e-option value="one-light" :selected="config.codeTheme === 'one-light'">One
                          Light</m3e-option>
                        <m3e-option value="vs-code-light" :selected="config.codeTheme === 'vs-code-light'">VS Code
                          Light</m3e-option>
                        <m3e-option value="solarized-light" :selected="config.codeTheme === 'solarized-light'">Solarized
                          Light</m3e-option>
                      </m3e-optgroup>
                    </m3e-select>
                  </div>
                </m3e-list-item>
              </m3e-list>
            </section>
          </div>

          <!-- 应用程序：外观配色 + 分离窗口 -->
          <div v-else-if="activePage === 'application'" class="settings-page settings-page--application">

            <section class="settings-group">
              <h3 class="settings-group-title">{{ t('settingsGroupAppearance') }}</h3>
              <m3e-list variant="segmented">
                <m3e-list-item>
                  <span slot="leading" class="material-symbols-rounded">contrast</span>
                  {{ t('themeMode') }}
                  <span slot="supporting-text">{{ t('themeModeSubtitle') }}</span>
                  <div slot="trailing" class="settings-trailing">
                    <m3e-button-group variant="connected" size="small" class="settings-btn-group">
                      <!-- variant="tonal" 必须有：m3e-button 默认 text variant 无容器背景，
                           只有文字色 → 按钮组看起来不像按钮 -->
                      <m3e-button toggle variant="tonal" shape="square" size="small" data-mode="system"
                        :selected="config.themeMode === 'system'" @change="onThemeModeToggle">{{ t('themeSystem')
                        }}</m3e-button>
                      <m3e-button toggle variant="tonal" shape="square" size="small" data-mode="light"
                        :selected="config.themeMode === 'light'" @change="onThemeModeToggle">{{ t('themeLight')
                        }}</m3e-button>
                      <m3e-button toggle variant="tonal" shape="square" size="small" data-mode="dark"
                        :selected="config.themeMode === 'dark'" @change="onThemeModeToggle">{{ t('themeDark')
                        }}</m3e-button>
                    </m3e-button-group>
                  </div>
                </m3e-list-item>

                <m3e-list-item>
                  <span slot="leading" class="material-symbols-rounded">tonality</span>
                  {{ t('contrastLevel') }}
                  <span slot="supporting-text">{{ t('contrastLevelSubtitle') }}</span>
                  <div slot="trailing" class="settings-trailing">
                    <m3e-button-group variant="connected" size="small" class="settings-btn-group">
                      <m3e-button toggle variant="tonal" shape="square" size="small" data-contrast="low"
                        :selected="(config.contrastLevel || 'low') === 'low'" @change="onContrastToggle">{{
                          t('contrastLow') }}</m3e-button>
                      <m3e-button toggle variant="tonal" shape="square" size="small" data-contrast="medium"
                        :selected="config.contrastLevel === 'medium'" @change="onContrastToggle">{{ t('contrastMedium')
                        }}</m3e-button>
                      <m3e-button toggle variant="tonal" shape="square" size="small" data-contrast="high"
                        :selected="config.contrastLevel === 'high'" @change="onContrastToggle">{{ t('contrastHigh')
                        }}</m3e-button>
                    </m3e-button-group>
                  </div>
                </m3e-list-item>
              </m3e-list>
            </section>

            <section v-if="isDesktop" class="settings-group">
              <h3 class="settings-group-title">{{ t('settingsGroupDetachedWindow') }}</h3>
              <m3e-list variant="segmented">
                <m3e-list-item>
                  <span slot="leading" class="material-symbols-rounded">open_in_new</span>
                  {{ t('detachedKeepLayout') }}
                  <span slot="supporting-text">{{ t('detachedKeepLayoutSubtitle') }}</span>
                  <div slot="trailing" class="settings-trailing">
                    <m3e-switch :checked="!!config.detachedKeepLayout" @change="onDetachedKeepLayoutChange" />
                  </div>
                </m3e-list-item>
              </m3e-list>
            </section>
          </div>

          <!-- Python：解释器 + 演示模式 -->
          <div v-else-if="activePage === 'runtime'" class="settings-page settings-page--runtime">
            <section class="settings-group">
              <h3 class="settings-group-title">{{ t('settingsGroupInterpreter') }}</h3>
              <m3e-list variant="segmented">
                <!-- 解释器选择：桌面端列出本机解释器（含真实路径）并可添加自定义解释器；
                     网页端没有本机 Python，固定用内置的 WASM 引擎，不给选择项 -->
                <m3e-list-item>
                  <span slot="leading" class="material-symbols-rounded">terminal</span>
                  {{ t('interpreter') }}
                  <span slot="supporting-text">
                    {{ interpreterError || (isDesktop ? t('interpreterSubtitle') : t('interpreterWebOnly')) }}
                    <template v-if="!interpreterError"> · {{ t('interpreterCurrent') }}{{ currentInterpreterLabel
                    }}</template>
                  </span>
                  <div slot="trailing" class="settings-trailing interpreter-trailing">
                    <template v-if="isDesktop">
                      <m3e-select class="theme-select interpreter-select" @change="onInterpreterChange">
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
                      <m3e-icon-button width="narrow" :title="t('interpreterAdd')" @click="handleAddInterpreter">
                        <span class="material-symbols-rounded">add</span>
                      </m3e-icon-button>
                    </template>
                    <span v-else class="interpreter-fixed">{{ t('interpreterWasmFixed') }}</span>
                  </div>
                </m3e-list-item>
              </m3e-list>
            </section>

            <section class="settings-group">
              <h3 class="settings-group-title">{{ t('settingsGroupRuntime') }}</h3>
              <m3e-list variant="segmented">
                <m3e-list-item>
                  <span slot="leading" class="material-symbols-rounded">play_circle</span>
                  {{ t('demoMode') }}
                  <span slot="supporting-text">{{ t('demoModeSubtitle') }}</span>
                  <div slot="trailing" class="settings-trailing">
                    <m3e-switch :checked="config.demoMode" @change="onDemoModeChange" />
                  </div>
                </m3e-list-item>
              </m3e-list>
            </section>
          </div>

          <!-- 插件：概览 / 已安装 / 扩展能力 / 主题 / 设置 / 权限 / 诊断 -->
          <div v-else-if="activePage === 'plugins'" class="settings-page settings-page--plugins">
            <PluginSettingsView :config="config" />
          </div>

          <!-- 关于与更新：应用信息 + 更新设置 -->
          <div v-else-if="activePage === 'about'" class="settings-page settings-page--about">
            <section class="settings-group">
              <h3 class="settings-group-title">{{ t('settingsGroupAppInfo') }}</h3>
              <m3e-list variant="segmented">
                <m3e-list-item>
                  <span slot="leading" class="material-symbols-rounded">info</span>
                  {{ t('aboutApp') }}
                  <span slot="supporting-text">{{ t('aboutAppDesc') }}</span>
                  <div slot="trailing" class="settings-trailing">
                    v{{ aboutVersion }}
                  </div>
                </m3e-list-item>
              </m3e-list>
            </section>

            <section v-if="isDesktop" class="settings-group">
              <h3 class="settings-group-title">{{ t('settingsGroupUpdate') }}</h3>
              <m3e-list variant="segmented">
                <m3e-list-item>
                  <span slot="leading" class="material-symbols-rounded">system_update_alt</span>
                  {{ t('checkUpdate') }}
                  <span slot="supporting-text">{{ updateStatusText }}</span>
                  <div slot="trailing" class="settings-trailing">
                    <!-- 启动检查到新版后这个按钮变成 filled 的「立即更新」，点击直接进入下载 -->
                    <m3e-button :variant="canInstallUpdate ? 'filled' : 'outlined'" size="small"
                      :disabled="updateStage === 'checking' || updateStage === 'downloading' || updateStage === 'preparing'"
                      @click="onUpdateButtonClick">
                      <span slot="icon" class="material-symbols-rounded">{{ canInstallUpdate ? 'system_update_alt' :
                        'refresh'
                      }}</span>
                      {{ canInstallUpdate ? t('updateNow') : t('checkUpdate') }}
                    </m3e-button>
                  </div>
                </m3e-list-item>

                <!-- 更新源：默认自动选下载最快的源，也可固定某个源 -->
                <m3e-list-item>
                  <span slot="leading" class="material-symbols-rounded">cloud_download</span>
                  {{ t('updateSourceLabel') }}
                  <span slot="supporting-text">{{ updateSourceSubtitle }}</span>
                  <div slot="trailing" class="settings-trailing">
                    <m3e-select class="theme-select update-source-select" @change="onUpdateSourceChange">
                      <m3e-option :value="AUTO_UPDATE_SOURCE" :selected="updateSourceMode === AUTO_UPDATE_SOURCE">
                        {{ t('updateSourceAuto') }}
                      </m3e-option>
                      <m3e-option v-for="source in updateSourceOptions" :key="source.id" :value="source.id"
                        :selected="updateSourceMode === source.id">
                        {{ sourceOptionLabel(source) }}
                      </m3e-option>
                    </m3e-select>
                  </div>
                </m3e-list-item>

                <!-- 启动自动检查更新的开关（默认开） -->
                <m3e-list-item>
                  <span slot="leading" class="material-symbols-rounded">update_disabled</span>
                  {{ t('disableUpdateCheck') }}
                  <span slot="supporting-text">{{ t('disableUpdateCheckSubtitle') }}</span>
                  <div slot="trailing" class="settings-trailing">
                    <m3e-switch :checked="!!config.disableUpdateCheck" @change="onDisableUpdateCheckChange" />
                  </div>
                </m3e-list-item>
              </m3e-list>
            </section>
          </div>

          <!-- 数据管理：数据总览 + 清除数据 -->
          <div v-else class="settings-page settings-page--data">
            <section class="settings-group">
              <h3 class="settings-group-title">{{ t('settingsGroupDataUsage') }}</h3>
              <m3e-list variant="segmented">
                <m3e-expandable-list-item class="data-usage-accordion" :open="dataSummaryOpen" @opening="onDataOpening"
                  @closing="onDataClosing">
                  <span slot="leading" class="material-symbols-rounded">storage</span>
                  <span slot="overline" class="data-usage-overline">{{ formatBytes(dataUsage.total) }}</span>
                  {{ t('dataUsageTotal') }}
                  <span slot="supporting-text">{{ t('dataUsageTotalDesc').replace('{count}', String(dataUsage.count))
                  }}</span>
                  <div slot="items" class="data-usage-categories">
                    <div v-for="row in dataUsage.rows" :key="row.id" class="data-usage-row">
                      <div class="data-usage-row-head">
                        <span class="material-symbols-rounded data-usage-row-icon">{{ row.icon }}</span>
                        <span class="data-usage-row-label">{{ row.label }}</span>
                        <span class="data-usage-row-meta">{{ formatBytes(row.bytes) }} · {{ formatPercent(row.percent)
                        }}</span>
                        <m3e-button v-if="row.id === 'quiz'" variant="text" size="small" @click="emit('open-wrongbook')">
                          {{ t('navWrongBook') }}
                        </m3e-button>
                      </div>
                      <m3e-linear-progress-indicator class="data-usage-bar" :value="row.percent" aria-hidden="true">
                      </m3e-linear-progress-indicator>
                    </div>
                  </div>
                </m3e-expandable-list-item>
              </m3e-list>
            </section>

            <section class="settings-group">
              <h3 class="settings-group-title">{{ t('settingsGroupLocalData') }}</h3>
              <m3e-list variant="segmented">
                <m3e-list-item>
                  <span slot="leading" class="material-symbols-rounded">ios_share</span>
                  {{ t('exportStudyTitle') }}
                  <span slot="supporting-text">{{ t('exportStudyDesc') }}</span>
                  <div slot="trailing" class="settings-trailing">
                    <m3e-button variant="outlined" size="small" :disabled="isExportingStudy"
                      @click="exportStudy('markdown')">
                      <span slot="icon" class="material-symbols-rounded">description</span>
                      {{ t('exportStudyMarkdown') }}
                    </m3e-button>
                    <m3e-button variant="outlined" size="small" :disabled="isExportingStudy"
                      @click="exportStudy('json')">
                      <span slot="icon" class="material-symbols-rounded">data_object</span>
                      {{ t('exportStudyJson') }}
                    </m3e-button>
                  </div>
                </m3e-list-item>
                <m3e-list-item>
                  <span slot="leading" class="material-symbols-rounded">delete_forever</span>
                  {{ t('clearData') }}
                  <span slot="supporting-text">{{ t('clearDataSubtitle') }}</span>
                  <div slot="trailing" class="settings-trailing">
                    <m3e-button variant="outlined" size="small" @click="isClearDataDialogOpen = true">
                      <span slot="icon" class="material-symbols-rounded">delete</span>
                      {{ t('clearData') }}
                    </m3e-button>
                  </div>
                </m3e-list-item>
              </m3e-list>
            </section>
          </div>
        </div>
      </m3e-content-pane>
    </div>

    <!-- 清除本地数据确认 Dialog -->
    <AppDialog :open="isClearDataDialogOpen" @cancel="isClearDataDialogOpen = false"
      @closed="isClearDataDialogOpen = false">
      <template #header>
        <span class="settings-dialog-title-row">
          <span class="material-symbols-rounded settings-dialog-icon is-danger">delete_forever</span>
          <span class="settings-dialog-title">{{ t('clearDataConfirmTitle') }}</span>
        </span>
      </template>
      <p class="settings-dialog-desc">{{ t('clearDataConfirmMsg') }}</p>
      <template #actions>
        <div class="settings-dialog-actions">
          <m3e-button variant="text" size="small" @click="isClearDataDialogOpen = false">{{ t('cancel')
          }}</m3e-button>
          <m3e-button class="settings-danger-btn" variant="filled" size="small" @click="clearLocalData">
            {{ t('clearDataConfirm') }}
          </m3e-button>
        </div>
      </template>
    </AppDialog>

    <!-- 检查更新弹窗：左侧状态，右侧更新日志 -->
    <AppDialog class="update-dialog" :open="isUpdateDialogOpen" :aria-label="t('checkUpdate')"
      @cancel="closeUpdateDialog" @closed="closeUpdateDialog">
      <div class="update-dialog-body">
        <div class="update-dialog-status">
          <h2 class="update-dialog-title">{{ t('checkUpdate') }}</h2>
          <p class="settings-dialog-desc">{{ updateHeadline }}</p>

          
          <div class="update-dialog-bottom">
            <div class="update-progress" v-if="updateStage === 'downloading'">
              <span class="update-progress-text">{{ updateStatusText }}</span>
              <m3e-linear-progress-indicator v-if="updatePercent !== null" class="update-progress-bar"
                :value="updatePercent"></m3e-linear-progress-indicator>
              <m3e-linear-progress-indicator v-else class="update-progress-bar" mode="indeterminate">
              </m3e-linear-progress-indicator>
            </div>
            <m3e-list class="density-3 update-repo-list" variant="segmented">
              <m3e-list-action @click="openUpdateRepo">
                <span slot="leading" class="material-symbols-rounded">code</span>
                {{ t('updateRepoLabel') }}
                <span slot="supporting-text">{{ updateRepoUrl }}</span>
                <span slot="trailing" class="material-symbols-rounded">open_in_new</span>
              </m3e-list-action>
            </m3e-list>
          </div>
        </div>

        <div class="update-notes">
          <div class="update-notes-title">{{ t('updateReleaseNotes') }}</div>
          <pre v-if="updateNotesText" class="update-notes-body">{{ updateNotesText }}</pre>
          <EmptyState v-else icon="notes" :text="t('updateNoNotes')" />
        </div>
      </div>

      <template #actions>
        <div class="settings-dialog-actions">
          <!-- 下载中只给取消；重启准备中不给动作；有新版给「稍后 / 立即更新」；其余（最新/出错/检查中）给「确定」 -->
          <template v-if="updateStage === 'downloading'">
            <m3e-button variant="text" size="small" @click="cancelUpdateDownload">{{ t('updateCancelDownload')
            }}</m3e-button>
          </template>
          <template v-else-if="updateStage === 'preparing'">
            <m3e-button variant="text" size="small" disabled>{{ t('updatePreparing') }}</m3e-button>
          </template>
          <template v-else-if="canInstallUpdate">
            <m3e-button variant="text" size="small" @click="closeUpdateDialog">{{ t('updateLater') }}</m3e-button>
            <m3e-button variant="filled" size="small" @click="startUpdate">{{ t('updateNow') }}</m3e-button>
          </template>
          <template v-else>
            <m3e-button variant="filled" size="small" @click="closeUpdateDialog">{{ t('updateConfirm') }}</m3e-button>
          </template>
        </div>
      </template>
    </AppDialog>
  </div>
</template>

<style scoped>
.settings-shell {
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.settings-main-view {
  display: flex;
  width: 100%;
  height: 100%;
  overflow: hidden;
  position: relative;
  background-color: var(--surface-color);
}

/* 左侧导航：与教程目录同一宽度、同一底色；列表项复用 M3 List 令牌 */
.settings-nav {
  width: 232px;
  min-width: 232px;
  height: 100%;
  display: flex;
  flex-direction: column;
  background-color: var(--surface-color);
  user-select: none;
}

.settings-nav-header {
  height: 48px;
  padding: 0 16px;
  display: flex;
  align-items: center;
  font-size: 1rem;
  font-weight: 700;
  color: var(--text-color);
}

.settings-nav-scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 4px 12px;
  scrollbar-width: thin;
  scrollbar-color: color-mix(in srgb, var(--outline) 40%, transparent) transparent;
}

.settings-action-list {
  width: 100%;
  overflow: visible;
  --m3e-list-item-one-line-height: 2.75rem;
  --m3e-list-item-one-line-top-space: 0px;
  --m3e-list-item-one-line-bottom-space: 0px;
  --m3e-list-item-font-size: 1rem;
  --m3e-list-item-icon-size: 20px;
  --m3e-list-item-leading-space: 12px;
  --m3e-list-item-trailing-space: 8px;
  --m3e-list-item-between-space: 8px;
  --m3e-list-item-container-color: transparent;
  --m3e-list-item-container-shape: 4px;
  --m3e-list-item-hover-container-shape: 8px;
  --m3e-list-item-focus-container-shape: 8px;
}

.settings-nav-item {
  --m3e-list-item-label-text-color: var(--text-secondary);
  --m3e-list-item-leading-color: var(--text-tertiary);
}

.settings-nav-item.is-active {
  --m3e-list-item-container-color: var(--secondary-container);
  /* 展开项会把内部容器的私有令牌设成 transparent 并继承下来，这里显式覆盖 */
  --_list-item-container-color: var(--secondary-container);
  --m3e-list-item-label-text-color: var(--on-secondary-container);
  --m3e-list-item-leading-color: var(--on-secondary-container);
  --m3e-list-item-container-shape: 16px;
  --m3e-list-item-hover-container-shape: 16px;
  --m3e-list-item-focus-container-shape: 16px;
  --m3e-list-item-font-weight: 600;
}

.settings-nav-label {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* 右侧正文：与教程文章/学习首页同一块阅读区（--bg-color + 1rem 圆角） */
.settings-content-pane {
  flex: 1;
  min-width: 0;
  min-height: 0;
  height: 100%;
  margin: 0 12px 0;
  --m3e-content-pane-container-shape: 1rem;
  --m3e-content-pane-container-color: var(--bg-color);
  --m3e-content-pane-container-padding: 32px;
  -webkit-user-select: text;
  user-select: text;
}

.settings-content-wrapper {
  width: 100%;
  max-width: 56rem;
  margin: 0 auto;
}

/* 清除数据确认 Dialog 样式（与 App.vue 对话框风格一致） */
.settings-dialog-title-row {
  display: flex;
  align-items: center;
  gap: 12px;
}

.settings-dialog-icon {
  font-size: 1.25rem;
  color: var(--primary);
}

.settings-dialog-icon.is-danger {
  color: var(--error);
}

.settings-dialog-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--text-color);
}

.settings-dialog-desc {
  font-size: 0.9375rem;
  line-height: 1.5;
  color: var(--text-secondary);
  margin: 0;
  white-space: pre-wrap;
}

.settings-dialog-actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 10px;
}

.settings-danger-btn {
  --m3e-button-container-color: var(--error);
  --m3e-button-label-text-color: var(--on-error);
  --m3e-button-icon-color: var(--on-error);
  --m3e-button-pressed-state-layer-color: var(--on-error);
  --m3e-button-focus-state-layer-color: var(--on-error);
}

/* 更新弹窗：左侧状态、右侧更新日志 */
.update-dialog {
  --m3e-dialog-min-width: 44rem;
  --m3e-dialog-max-width: 52rem;
}

.update-dialog-body {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
  gap: 24px;
  align-items: stretch;
}

.update-dialog-status {
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
}

.update-dialog-title {
  margin: 0;
  font-size: 1.5rem;
  line-height: 1.3;
  font-weight: 700;
  color: var(--text-color);
}

.update-dialog-bottom {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: auto;
}

.update-repo-list {
  width: 100%;
  --m3e-segmented-list-item-container-color: var(--surface-color);
  --m3e-list-item-supporting-text-font-size: 0.75rem;
}

.update-notes {
  min-width: 0;
}

.update-notes-title {
  font-size: 0.8125rem;
  font-weight: 700;
  color: var(--text-secondary);
  margin-bottom: 6px;
}

.update-notes-body {
  margin: 0;
  max-height: 220px;
  overflow-y: auto;
  padding: 12px;
  border-radius: 12px;
  background-color: var(--surface-variant);
  color: var(--text-color);
  font-family: var(--font-sans);
  font-size: 0.8125rem;
  line-height: 1.6;
  white-space: pre-wrap;
  word-break: break-word;
}

.update-progress {
  margin: 0;
}

/* 进度条用组件库的 m3e-linear-progress-indicator：厚度 4dp、全圆角、
   轨道 secondary-container、活动段 primary 都由它自己的 token 决定，这里只占位 */
.update-progress-bar {
  display: block;
  width: 100%;
}

.update-progress-text {
  display: block;
  margin-bottom: 8px;
  font-size: 0.8125rem;
  color: var(--text-secondary);
}

.settings-trailing {
  display: flex;
  align-items: center;
  justify-content: flex-end;
}

/* 代码主题选择框：补上边框颜色（m3e-select 默认无边框） */
.theme-select {
  width: 12rem;
  padding: 0.8rem 1rem 0.8rem 1.4rem;
  border: 1.6px solid var(--border-color-muted);
  border-radius: var(--m3e-select-container-shape, 8px);
}

/* 更新源选择：宽度容纳「名称 · 延迟」 */
.update-source-select {
  width: 14rem;
}

/* 解释器选择：更宽的宽度容纳路径，右侧按钮与选择框留 4dp 间隔 */
/* 网页端固定的引擎说明（不可选） */
.interpreter-fixed {
  font-size: 0.8125rem;
  color: var(--text-secondary);
}

.interpreter-trailing {
  gap: 4px;
}

.interpreter-select {
  width: 20rem;
}

.theme-select:focus {
  border: 2px solid var(--primary);
}

.font-size-trailing {
  width: 140px;
}

/* 本地数据总量手风琴：展开后逐项列出各分类占用 */
.data-usage-overline {
  font-size: 0.75rem;
  color: var(--text-tertiary);
  font-variant-numeric: tabular-nums;
}

.data-usage-accordion [slot="leading"] {
  font-size: 1.6rem;
}

.data-usage-accordion {
  --m3e-expandable-list-item-toggle-icon-container-width: 24px;
  --m3e-expandable-list-item-toggle-icon-size: 20px;
  --m3e-expandable-list-item-expanded-container-color: transparent;
  --m3e-expandable-list-item-expanded-toggle-icon-container-color: transparent;
}

.data-usage-categories {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 8px 16px 12px 28px;
}

.data-usage-row {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.data-usage-row-head {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.8125rem;
}

.data-usage-row-icon {
  font-size: 1rem;
  color: var(--text-tertiary);
}

.data-usage-row-label {
  color: var(--text-secondary);
}

.data-usage-row-meta {
  margin-left: auto;
  color: var(--text-tertiary);
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}

.data-usage-bar {
  display: block;
  width: 100%;
}

.settings-page {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

/* 各设置页自行声明普通列表项的图标尺寸，不再依赖全局统一限制 */
.settings-page--editor { --settings-item-icon-size: var(--text-size-l); }
.settings-page--application { --settings-item-icon-size: var(--text-size-l); }
.settings-page--runtime { --settings-item-icon-size: var(--text-size-l); }
.settings-page--about { --settings-item-icon-size: var(--text-size-l); }
.settings-page--data { --settings-item-icon-size: var(--text-size-l); }

.settings-page m3e-list-item > [slot="leading"] {
  font-size: var(--settings-item-icon-size);
}

/* 预览与下方列表同宽，去掉组件自带的左右缩进 */
.settings-page :deep(.editor-preview-container) {
  margin: 0 0 4px;
}

.settings-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.settings-group-title {
  margin: 0;
  padding: 0 4px;
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--secondary);
  letter-spacing: 0.02em;
}

/* segmented 列表默认取 bg-color，和正文底色相同就没分段感；改用 surface-color 拉开层次 */
.settings-content-wrapper m3e-list {
  --m3e-segmented-list-item-container-color: var(--surface-color);
}
</style>

<!-- optgroup 分组 label 样式已全局化（m3eStyle.css 按 m3e-option-panel 元素名
     命中所有 select 面板），此处无需非 scoped 块 -->
