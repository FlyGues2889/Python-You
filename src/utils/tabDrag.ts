// 编辑器标签拖拽的共享状态：多个编辑器组需要同时渲染插入指示线和落点高亮。
import { reactive } from 'vue';

export type TabDropEdge = 'left' | 'right' | 'top' | 'bottom' | 'center';

export type TabDropTarget =
  | { kind: 'tab'; groupId: string; index: number }
  | { kind: 'group'; groupId: string; edge: TabDropEdge };

export const tabDrag = reactive({
  active: false,
  tabId: '',
  fromGroupId: '',
  label: '',
  x: 0,
  y: 0,
  target: null as TabDropTarget | null,
});

export const resetTabDrag = () => {
  tabDrag.active = false;
  tabDrag.tabId = '';
  tabDrag.fromGroupId = '';
  tabDrag.label = '';
  tabDrag.x = 0;
  tabDrag.y = 0;
  tabDrag.target = null;
};

/**
 * 把 list[from] 移到落点槽位 slot（slot 以移动前的完整列表计：落在第 slot 项之前，length 表示末尾）。
 * 落点比原位靠后时，移除自身会让槽位左移一格，这里统一换算掉这个偏移，避免「右移一格跑两格」。
 */
export const moveItemToSlot = <T>(list: T[], from: number, slot?: number): boolean => {
  if (from < 0 || from >= list.length) return false;
  const [item] = list.splice(from, 1);
  const insertAt = slot === undefined
    ? list.length
    : Math.max(0, Math.min(slot > from ? slot - 1 : slot, list.length));
  list.splice(insertAt, 0, item);
  return true;
};
