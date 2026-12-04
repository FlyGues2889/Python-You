// 插件契约：清单、权限、扩展点与运行时状态。utils 与组件共用，不反向依赖组件目录。
import type { TutorialSeries } from './tutorial';
import type { QuizQuestion } from './quiz';

export const PLUGIN_PERMISSIONS = [
  'ui:toast',
  'ui:statusbar',
  'ui:toolbar',
  'ui:nav',
  'ui:commands',
  'ui:contextmenu',
  'ui:panel',
  'ui:settings',
  'editor:read',
  'editor:write',
  'workspace:read',
  'workspace:write',
  'theme:apply',
  'tutorials:register',
  'storage',
  'python:run',
] as const;

export type PluginPermission = (typeof PLUGIN_PERMISSIONS)[number];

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
  keybinding?: string;
  /** 静态命令只描述元数据；实际执行函数由脚本通过 host.commands.register 注册 */
}

export type PluginSettingType = 'boolean' | 'string' | 'number' | 'select';

export interface PluginSettingOption {
  value: string;
  label: string;
}

export interface PluginSettingDescriptor {
  key: string;
  label: string;
  description?: string;
  type: PluginSettingType;
  default?: string | number | boolean;
  options?: PluginSettingOption[];
  min?: number;
  max?: number;
  step?: number;
  placeholder?: string;
}

export interface PluginQuiz {
  /** 插件内局部主题 id；运行时自动加 `<插件 id>:` 前缀 */
  topicId: string;
  questions: QuizQuestion[];
}

export interface PluginContributes {
  panels?: PluginPanel[];
  themes?: PluginTheme[];
  snippets?: PluginSnippet[];
  commands?: PluginCommand[];
  settings?: PluginSettingDescriptor[];
  quizzes?: PluginQuiz[];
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
  apiVersion?: number;
  runtime?: 'trusted' | 'isolated';
  permissions?: PluginPermission[];
  tutorials?: TutorialSeries[];
  contributes?: PluginContributes;
}

export interface InstalledPlugin {
  manifest: PluginManifest;
  enabled: boolean;
  installedAt: number;
  dir?: string;
  /** 用户确认过的权限集合；清单新增权限后需要重新确认 */
  grantedPermissions: PluginPermission[];
}

export type PluginDiagnosticLevel = 'error' | 'warning' | 'info';

export interface PluginDiagnostic {
  id: string;
  pluginId: string;
  pluginName: string;
  level: PluginDiagnosticLevel;
  phase: 'scan' | 'activation' | 'css' | 'runtime' | 'permission';
  message: string;
  timestamp: number;
}

export const ALL_PLUGIN_PERMISSIONS: readonly PluginPermission[] = PLUGIN_PERMISSIONS;

export function isPluginPermission(value: string): value is PluginPermission {
  return (PLUGIN_PERMISSIONS as readonly string[]).includes(value);
}
