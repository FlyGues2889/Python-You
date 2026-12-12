import { computed, ref } from 'vue';
import type { PluginDiagnostic, PluginDiagnosticLevel } from '../types/plugin';
import { uid } from './id';
import { notifications, pushNotification } from './notifications';

const MAX_DIAGNOSTICS = 200;

export const pluginDiagnostics = ref<PluginDiagnostic[]>([]);

export const pluginDiagnosticCounts = computed(() => {
  const counts: Record<string, number> = {};
  for (const item of pluginDiagnostics.value) {
    if (item.level !== 'error') continue;
    counts[item.pluginId] = (counts[item.pluginId] || 0) + 1;
  }
  return counts;
});

export interface PluginDiagnosticInput {
  pluginId: string;
  pluginName?: string;
  level?: PluginDiagnosticLevel;
  phase: PluginDiagnostic['phase'];
  message: string;
  /** 只写诊断列表，不进通知中心：用于清单静态缺陷这类不涉及运行现场的问题 */
  silent?: boolean;
}

export function reportPluginDiagnostic(input: PluginDiagnosticInput, error?: unknown): PluginDiagnostic {
  const detail = error instanceof Error ? error.message : error ? String(error) : '';
  const message = detail && !input.message.includes(detail) ? `${input.message}：${detail}` : input.message;
  const diagnostic: PluginDiagnostic = {
    id: uid(),
    pluginId: input.pluginId,
    pluginName: input.pluginName || input.pluginId,
    level: input.level || 'error',
    phase: input.phase,
    message,
    timestamp: Date.now(),
  };
  const next = pluginDiagnostics.value.filter((item) => !(item.pluginId === diagnostic.pluginId && item.phase === diagnostic.phase && item.message === message));
  next.unshift(diagnostic);
  pluginDiagnostics.value = next.slice(0, MAX_DIAGNOSTICS);
  // 诊断信息同时进入通知中心；浏览器外（如 Node 测试）不触发通知计时器
  if (!input.silent && typeof window !== 'undefined' && diagnostic.level !== 'info') {
    const text = `[${diagnostic.pluginName}] ${diagnostic.message}`;
    if (!notifications.value.some((item) => item.message === text)) {
      pushNotification(text);
    }
  }
  return diagnostic;
}

export function clearPluginDiagnostics(pluginId?: string) {
  pluginDiagnostics.value = pluginId
    ? pluginDiagnostics.value.filter((item) => item.pluginId !== pluginId)
    : [];
}

export function clearPluginDiagnosticsPhase(phase: PluginDiagnostic['phase']) {
  pluginDiagnostics.value = pluginDiagnostics.value.filter((item) => item.phase !== phase);
}

export function diagnosticsForPlugin(pluginId: string): PluginDiagnostic[] {
  return pluginDiagnostics.value.filter((item) => item.pluginId === pluginId);
}
