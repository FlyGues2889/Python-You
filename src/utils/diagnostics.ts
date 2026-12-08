// 统一的诊断模型：编辑器下划线、行号标记、状态栏和问题面板共用。
// 诊断按标签页（tabId）存放：只保留当前打开的标签页，切分栏 / 切标签不会把其它文件的结果冲掉。
import { computed, reactive } from 'vue';
import { t } from './i18n';

export type DiagnosticSeverity = 'error' | 'warning' | 'info';

/**
 * 诊断来源：
 * - syntax：引擎编译/ruff 给出的语法错（error）
 * - lint：静态检查（ruff 的 F 类规则、内置词法规则子集），多为 warning
 * - runtime：运行期回填（保留位，目前没有生产者）
 */
export type DiagnosticSource = 'syntax' | 'lint' | 'runtime';

/** 诊断严格度：syntax = 只看语法错；full = 叠加 ruff / 词法静态规则 */
export type LintLevel = 'syntax' | 'full';

export interface CodeDiagnostic {
  /** 1-based 行号 */
  line: number;
  /** 1-based 列号 */
  col: number;
  endLine: number;
  /** 1-based，结束列（不含） */
  endCol: number;
  message: string;
  severity: DiagnosticSeverity;
  source: DiagnosticSource;
  /** 规则号（ruff 的 F401 / E9，或内置规则名），问题面板与悬停提示用 */
  code?: string;
}

export interface TabDiagnostics {
  tabId: string;
  name: string;
  path?: string;
  list: CodeDiagnostic[];
}

/** 把 python_check / Pyodide 检查脚本输出的 JSON 转成诊断；空字符串表示没有语法错误 */
export function parseSyntaxPayload(raw: string): CodeDiagnostic[] {
  const text = (raw || '').trim();
  if (!text) return [];
  try {
    const data = JSON.parse(text) as Partial<CodeDiagnostic>;
    const line = Math.max(1, Math.trunc(Number(data.line) || 1));
    const col = Math.max(1, Math.trunc(Number(data.col) || 1));
    const endLine = Math.max(line, Math.trunc(Number(data.endLine) || line));
    let endCol = Math.max(1, Math.trunc(Number(data.endCol) || col + 1));
    if (endLine === line && endCol <= col) endCol = col + 1;
    return [
      {
        line,
        col,
        endLine,
        endCol,
        message: String(data.message || t('syntaxError')),
        severity: 'error',
        source: 'syntax',
      },
    ];
  } catch {
    return [
      {
        line: 1,
        col: 1,
        endLine: 1,
        endCol: 2,
        message: text.slice(0, 300),
        severity: 'error',
        source: 'syntax',
      },
    ];
  }
}

/** 一次静态检查的结果：engine 说明结果来自哪里（none = 本机没有 ruff，由调用方退化） */
export interface LintResult {
  engine: 'ruff' | 'none';
  items: CodeDiagnostic[];
}

/** 解析 python_lint 的 JSON（Rust 已归一化成前端字段）；结构不合法时按「无结果」处理 */
export function parseLintPayload(raw: string): LintResult {
  const text = (raw || '').trim();
  if (!text) return { engine: 'none', items: [] };
  try {
    const data = JSON.parse(text) as { engine?: string; items?: Partial<CodeDiagnostic>[] };
    const engine: LintResult['engine'] = data.engine === 'ruff' ? 'ruff' : 'none';
    const items: CodeDiagnostic[] = [];
    for (const entry of Array.isArray(data.items) ? data.items : []) {
      const line = Math.max(1, Math.trunc(Number(entry.line) || 1));
      const col = Math.max(1, Math.trunc(Number(entry.col) || 1));
      const endLine = Math.max(line, Math.trunc(Number(entry.endLine) || line));
      let endCol = Math.max(1, Math.trunc(Number(entry.endCol) || col + 1));
      if (endLine === line && endCol <= col) endCol = col + 1;
      const severity: DiagnosticSeverity = entry.severity === 'error' ? 'error' : 'warning';
      items.push({
        line,
        col,
        endLine,
        endCol,
        message: String(entry.message || t('syntaxError')),
        severity,
        source: severity === 'error' ? 'syntax' : 'lint',
        code: entry.code ? String(entry.code) : undefined,
      });
    }
    return { engine, items };
  } catch {
    return { engine: 'none', items: [] };
  }
}

/** 当前所有打开标签页的诊断（按 tabId 存放） */
export const diagnosticsState = reactive({
  byTab: {} as Record<string, TabDiagnostics>,
  jumpSeq: 0,
  jumpTabId: '',
  jumpLine: 1,
  jumpCol: 1,
  /** 状态栏点击「问题」时自增，底部面板据此切到问题页 */
  problemsSeq: 0,
});

/** 有问题的打开文件，问题页按文件分组展示 */
export const diagnosticsFiles = computed<TabDiagnostics[]>(() =>
  Object.values(diagnosticsState.byTab)
    .filter((file) => file.list.length > 0)
    .sort((a, b) => a.name.localeCompare(b.name)),
);

export const diagnosticsCounts = computed(() => {
  let errors = 0;
  let warnings = 0;
  for (const file of Object.values(diagnosticsState.byTab)) {
    for (const item of file.list) {
      if (item.severity === 'error') errors += 1;
      else if (item.severity === 'warning') warnings += 1;
    }
  }
  return { errors, warnings, total: errors + warnings };
});

/** 发布 / 更新一个标签页的诊断；空列表会移除该标签页 */
export function publishDiagnostics(tabId: string, name: string, list: CodeDiagnostic[], path?: string): void {
  if (!tabId) return;
  if (!list.length) {
    delete diagnosticsState.byTab[tabId];
    return;
  }
  diagnosticsState.byTab[tabId] = { tabId, name, path, list };
}

/** 标签页关闭 / 编辑器卸载时清理；不传 tabId 时清空全部 */
export function clearDiagnostics(tabId?: string): void {
  if (!tabId) {
    diagnosticsState.byTab = {};
    return;
  }
  delete diagnosticsState.byTab[tabId];
}

export function requestJumpTo(tabId: string, line: number, col: number): void {
  if (!tabId) return;
  diagnosticsState.jumpTabId = tabId;
  diagnosticsState.jumpLine = line;
  diagnosticsState.jumpCol = col;
  diagnosticsState.jumpSeq += 1;
}

export function requestProblems(): void {
  diagnosticsState.problemsSeq += 1;
}
