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
