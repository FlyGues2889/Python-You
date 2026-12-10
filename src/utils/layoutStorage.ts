// 布局持久化的纯读写逻辑（从 App.vue 抽出）：常量、类型与 localStorage/sessionStorage 读取。
// 只做存取与旧格式迁移，不含组件状态；persist 相关的 ref 仍留在 App.vue。
import { safeStorage } from './storage';
import type { DetachedGroupPlacement } from '../composables/useEditorTabs';

export const TREE_PANE_MIN_PX = 170;
export const TREE_PANE_DEFAULT_VALUE = 18;
export const TREE_PANE_LAYOUT_KEY = 'python_you_editor_tree_layout';
export const TREE_PANE_RATIO_KEY = 'python_you_editor_tree_ratio';
export const TUTORIAL_PANE_RATIO_KEY = 'python_you_editor_tutorial_ratio';
export const DETACHED_GROUPS_KEY = 'python_you_detached_groups';
export const DETACHED_PLACEMENTS_KEY = 'python_you_detached_placements';

export type TreePaneLayout = { ratio: number; collapsed: boolean; recorded: boolean };
export type TutorialPaneLayout = { ratio?: number; collapsed?: boolean };

export const clampTreePaneValue = (value: number) => Math.min(55, Math.max(0, value));

export const readTreePaneLayout = (): TreePaneLayout => {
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

export const readTutorialPaneLayout = (): TutorialPaneLayout => {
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

export const readDetachedGroupIds = (): string[] => {
  try {
    const raw = window.sessionStorage.getItem(DETACHED_GROUPS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
};

export const readDetachedPlacements = (): Record<string, DetachedGroupPlacement> => {
  try {
    const raw = window.sessionStorage.getItem(DETACHED_PLACEMENTS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    return {};
  }
};
