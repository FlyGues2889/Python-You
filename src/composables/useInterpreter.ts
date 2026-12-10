// 解释器选择与本机 Python 安装引导（设置页 / 解释器弹窗内），从 App.vue 抽出。
import { computed, ref, watch, type Ref } from 'vue';
import { nativeApi } from '../utils/native';
import { nativePython } from '../utils/nativePython';
import { addBackendTask, finishBackendTask, updateBackendTask } from '../utils/backendTasks';
import { resolveInstallConfirm } from '../utils/dependencyGate';
import { t, tf } from '../utils/i18n';
import type { AppConfig } from '../types';

interface InterpreterDeps {
  config: Ref<AppConfig>;
  showToast: (msg: string, action?: string, actionCallback?: () => void) => void;
}

export function useInterpreter({ config, showToast }: InterpreterDeps) {
  /* ---------- 切换解释器 ---------- */
  const selectInterpreter = async (id: string) => {
    config.value.interpreter = id;
    addBackendTask('apply-interpreter', t('statusApplyingInterpreter'));
    try {
      await nativePython.applyInterpreter(id);
    } finally {
      finishBackendTask('apply-interpreter');
    }
  };

  const isInterpreterOpen = ref(false);
  const interpreterError = ref('');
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
  const openInterpreterGuide = () => {
    resolveInstallConfirm(false);
    isInterpreterOpen.value = true;
  };

  /* ---------- 本机 Python 安装引导 ---------- */
  const PYTHON_GUIDE_TASK = 'python-install';
  const pythonGuideState = ref<'idle' | 'downloading' | 'installing'>('idle');
  const pythonGuidePercent = ref<number | null>(null);
  const pythonInstallerPath = ref('');
  let stopPythonProgress: (() => void) | null = null;

  const showPythonGuide = computed(
    () => nativeApi.available() && nativePython.versions.value.length === 0,
  );

  // 可选的安装版本：列表来自镜像目录（Rust 侧会话内缓存，拉不到时退回内置默认版本）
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

  // 打开解释器弹窗时才去取版本列表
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

  return {
    selectInterpreter, isInterpreterOpen, interpreterError, handleAddInterpreter,
    onInterpreterDialogChange, openInterpreterGuide, pythonGuideState, pythonGuidePercent,
    showPythonGuide, pythonVersions, pythonVersion, loadPythonVersions, onPythonVersionChange,
    pythonGuideText, runPythonInstaller, downloadPythonInstaller, rescanInterpreters,
  };
}
