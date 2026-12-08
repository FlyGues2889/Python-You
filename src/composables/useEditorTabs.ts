// useEditorTabs.ts —— 编辑器标签会话（HANDOFF 提示词 6 批次 2）：
// openTabs / 活动标签 / 会话保存与恢复 / 未保存确认与保存冲突 / 光标记忆。
// 从 App.vue 搬出；文件树回调、工作区 watcher、教程载入缓冲三组调用点改走本 composable
// 提供的原子操作（closeTabForFileId / renameTabForFile / refreshTabContent），不再直接改标签状态。
// 依赖注入用惰性箭头（App 侧把引用延后到调用时解引用，避免 setup 期 TDZ）。
import { computed, ref, watch } from 'vue';
import type { EditorTab, FSItem } from '../types';
import { absPath, nativeApi } from '../utils/native';
import { safeStorage } from '../utils/storage';
import { t } from '../utils/i18n';
import { clearDiagnostics } from '../utils/diagnostics';

const SESSION_KEY = 'python_you_session';

export type SplitOrientation = 'horizontal' | 'vertical';

export interface EditorGroup {
  id: string;
  tabIds: string[];
  activeTabId: string | null;
}

export interface EditorLayoutLeaf {
  type: 'leaf';
  groupId: string;
}

export interface EditorLayoutSplit {
  type: 'split';
  id: string;
  orientation: SplitOrientation;
  ratio: number;
  first: EditorLayoutNode;
  second: EditorLayoutNode;
}

export type EditorLayoutNode = EditorLayoutLeaf | EditorLayoutSplit;

export interface DetachedGroupPlacement {
  groupId: string;
  siblingLeafIds: string[];
  orientation: SplitOrientation;
  ratio: number;
  position: 'before' | 'after';
}

export interface EditorTabsDeps {
  getWorkspaceItems: () => FSItem[];
  getWorkspaceRoot: () => string | null;
  findItemById: (items: FSItem[], id: string) => FSItem | null;
  findFileByPath: (items: FSItem[], path: string) => FSItem | null;
  findOrLoadFileByPath: (items: FSItem[], path: string, root: string) => Promise<FSItem | null>;
  ensureFileContent: (file: FSItem, force?: boolean) => Promise<void>;
  writeDiskFile: (item: FSItem, abs: string, content: string) => Promise<void>;
  showToast: (msg: string) => void;
  setActiveNavTab: (v: string) => void;
  /** 保存成功后通知插件宿主（host.editor.onDidSave） */
  onDidSave?: (path: string, content: string) => void;
}

export function useEditorTabs(deps: EditorTabsDeps) {
  const openTabs = ref<EditorTab[]>([]);
  const activeEditorTabId = ref<string | null>(null);
  // 光标记忆：按路径记录最近一次编辑光标位置，会话恢复时回填（NFR 会话连续性）
  const sessionCursors = ref<Record<string, { line: number; col: number }>>({});
  // Unsaved changes confirmation state
  const unsavedDialogState = ref<{
    isOpen: boolean;
    tabId: string | null;
    tabName: string;
    groupId: string | null;
  }>({
    isOpen: false,
    tabId: null,
    tabName: '',
    groupId: null,
  });
  // NFR-5.4：保存前比对 mtime，磁盘被外部修改时挂起保存等用户确认，不静默覆盖
  const conflictState = ref<{ tabId: string; name: string } | null>(null);

  // ---- 编辑器组与布局树 ----
  const groups = ref<EditorGroup[]>([{ id: 'group-1', tabIds: [], activeTabId: null }]);
  const layout = ref<EditorLayoutNode>({ type: 'leaf', groupId: 'group-1' });
  const activeGroupId = ref('group-1');
  let groupSeq = 2;
  let splitSeq = 1;

  const activeTabObject = computed(
    () => openTabs.value.find((t) => t.id === activeEditorTabId.value) || null
  );

  const activeGroup = computed(
    () => groups.value.find((g) => g.id === activeGroupId.value) || groups.value[0] || null
  );

  const findGroupOfTab = (tabId: string): EditorGroup | null =>
    groups.value.find((g) => g.tabIds.includes(tabId)) || null;

  const nextGroupId = () => `group-${groupSeq++}`;

  const addTabToGroup = (tabId: string, groupId: string, index?: number) => {
    const group = groups.value.find((g) => g.id === groupId) || groups.value[0];
    if (!group) return;
    if (!group.tabIds.includes(tabId)) {
      const at = index === undefined ? group.tabIds.length : Math.max(0, Math.min(index, group.tabIds.length));
      group.tabIds.splice(at, 0, tabId);
    }
    group.activeTabId = tabId;
    activeGroupId.value = group.id;
    activeEditorTabId.value = tabId;
  };

  const focusTab = (tabId: string, groupId: string) => {
    const group = groups.value.find((g) => g.id === groupId);
    if (!group) return;
    if (!group.tabIds.includes(tabId)) group.tabIds.push(tabId);
    group.activeTabId = tabId;
    activeGroupId.value = group.id;
    activeEditorTabId.value = tabId;
  };

  const setActiveGroup = (groupId: string) => {
    const group = groups.value.find((g) => g.id === groupId);
    if (!group) return;
    activeGroupId.value = group.id;
    activeEditorTabId.value = group.activeTabId;
  };

  const pickGroupActiveTab = (group: EditorGroup, removedIndex: number) => {
    group.activeTabId = group.tabIds.length > 0
      ? group.tabIds[Math.max(0, Math.min(removedIndex, group.tabIds.length - 1))]
      : null;
  };

  // ---- 布局树操作 ----
  const collectLeafIds = (node: EditorLayoutNode): string[] => {
    if (node.type === 'leaf') return [node.groupId];
    return [...collectLeafIds(node.first), ...collectLeafIds(node.second)];
  };

  const replaceLeaf = (
    node: EditorLayoutNode,
    groupId: string,
    replacement: EditorLayoutNode,
  ): EditorLayoutNode => {
    if (node.type === 'leaf') return node.groupId === groupId ? replacement : node;
    return {
      ...node,
      first: replaceLeaf(node.first, groupId, replacement),
      second: replaceLeaf(node.second, groupId, replacement),
    };
  };

  const replaceSplitNode = (
    node: EditorLayoutNode,
    splitId: string,
    replacement: EditorLayoutNode,
  ): EditorLayoutNode => {
    if (node.type === 'leaf') return node;
    if (node.id === splitId) return replacement;
    return {
      ...node,
      first: replaceSplitNode(node.first, splitId, replacement),
      second: replaceSplitNode(node.second, splitId, replacement),
    };
  };

  const findSplitNode = (node: EditorLayoutNode, splitId: string): EditorLayoutSplit | null => {
    if (node.type === 'leaf') return null;
    if (node.id === splitId) return node;
    return findSplitNode(node.first, splitId) || findSplitNode(node.second, splitId);
  };

  const findParentSplit = (
    node: EditorLayoutNode,
    groupId: string,
  ): { parent: EditorLayoutSplit; side: 'first' | 'second' } | null => {
    if (node.type === 'leaf') return null;
    if (node.first.type === 'leaf' && node.first.groupId === groupId) {
      return { parent: node, side: 'first' };
    }
    if (node.second.type === 'leaf' && node.second.groupId === groupId) {
      return { parent: node, side: 'second' };
    }
    return findParentSplit(node.first, groupId) || findParentSplit(node.second, groupId);
  };

  const leafIdsEqual = (a: string[], b: string[]) =>
    a.length === b.length && a.every((id, index) => id === b[index]);

  const findSubtreeByLeafIds = (node: EditorLayoutNode, ids: string[]): EditorLayoutNode | null => {
    if (leafIdsEqual(collectLeafIds(node), ids)) return node;
    if (node.type === 'leaf') return null;
    return findSubtreeByLeafIds(node.first, ids) || findSubtreeByLeafIds(node.second, ids);
  };

  const findLeafNode = (node: EditorLayoutNode, groupId: string): EditorLayoutLeaf | null => {
    if (node.type === 'leaf') return node.groupId === groupId ? node : null;
    return findLeafNode(node.first, groupId) || findLeafNode(node.second, groupId);
  };

  const replaceSubtreeByLeafIds = (
    node: EditorLayoutNode,
    ids: string[],
    replacement: EditorLayoutNode,
  ): EditorLayoutNode => {
    if (leafIdsEqual(collectLeafIds(node), ids)) return replacement;
    if (node.type === 'leaf') return node;
    return {
      ...node,
      first: replaceSubtreeByLeafIds(node.first, ids, replacement),
      second: replaceSubtreeByLeafIds(node.second, ids, replacement),
    };
  };

  /** 把组从布局中摘下但不删除组本身；返回它原来的相对位置，供还原时插回。 */
  const detachGroupFromLayout = (groupId: string): DetachedGroupPlacement | null => {
    const found = findParentSplit(layout.value, groupId);
    if (!found) return null;
    const sibling = found.side === 'first' ? found.parent.second : found.parent.first;
    const placement: DetachedGroupPlacement = {
      groupId,
      siblingLeafIds: collectLeafIds(sibling),
      orientation: found.parent.orientation,
      ratio: found.parent.ratio,
      position: found.side === 'first' ? 'before' : 'after',
    };
    layout.value = replaceSplitNode(layout.value, found.parent.id, sibling);
    return placement;
  };

  /** 按分离时记录的位置把组插回布局；兄弟组已变化时退化为插在现有布局旁。 */
  const reattachGroupToLayout = (placement: DetachedGroupPlacement) => {
    if (findLeafNode(layout.value, placement.groupId)) return;
    const detachedLeaf: EditorLayoutLeaf = { type: 'leaf', groupId: placement.groupId };
    let sibling = findSubtreeByLeafIds(layout.value, placement.siblingLeafIds);
    if (!sibling && placement.siblingLeafIds.length > 0) {
      sibling = findLeafNode(layout.value, placement.siblingLeafIds[0]);
    }
    if (!sibling) {
      const split: EditorLayoutSplit = {
        type: 'split',
        id: `split-${splitSeq++}`,
        orientation: placement.orientation,
        ratio: 50,
        first: layout.value,
        second: detachedLeaf,
      };
      layout.value = split;
      return;
    }
    const siblingIds = collectLeafIds(sibling);
    const split: EditorLayoutSplit = {
      type: 'split',
      id: `split-${splitSeq++}`,
      orientation: placement.orientation,
      ratio: placement.ratio,
      first: placement.position === 'before' ? detachedLeaf : sibling,
      second: placement.position === 'before' ? sibling : detachedLeaf,
    };
    layout.value = replaceSubtreeByLeafIds(layout.value, siblingIds, split);
  };

  const removeLeaf = (node: EditorLayoutNode, groupId: string): EditorLayoutNode | null => {
    if (node.type === 'leaf') return node.groupId === groupId ? null : node;
    const first = removeLeaf(node.first, groupId);
    const second = removeLeaf(node.second, groupId);
    if (!first) return second;
    if (!second) return first;
    return { ...node, first, second };
  };

  const setSplitRatio = (node: EditorLayoutNode, splitId: string, ratio: number): EditorLayoutNode => {
    if (node.type === 'leaf') return node;
    if (node.id === splitId) {
      return { ...node, ratio: Math.max(0, Math.min(100, ratio)) };
    }
    return {
      ...node,
      first: setSplitRatio(node.first, splitId, ratio),
      second: setSplitRatio(node.second, splitId, ratio),
    };
  };

  const buildLayoutFromGroups = (): EditorLayoutNode => {
    let root: EditorLayoutNode = { type: 'leaf', groupId: groups.value[0].id };
    for (let i = 1; i < groups.value.length; i++) {
      root = {
        type: 'split',
        id: `split-${splitSeq++}`,
        orientation: 'horizontal',
        ratio: 50,
        first: root,
        second: { type: 'leaf', groupId: groups.value[i].id },
      };
    }
    return root;
  };

  // 删除组：组内独有的标签优先并入相邻组，避免关闭组时把文件从会话里丢掉
  const removeGroup = (groupId: string) => {
    if (groups.value.length <= 1) return;
    const index = groups.value.findIndex((g) => g.id === groupId);
    if (index === -1) return;
    const removed = groups.value[index];
    const neighbor = groups.value[index - 1] || groups.value[index + 1];
    if (neighbor) {
      for (const tabId of removed.tabIds) {
        const stillOpen = groups.value.some(
          (g) => g.id !== groupId && g.tabIds.includes(tabId),
        );
        if (!stillOpen && !neighbor.tabIds.includes(tabId)) {
          neighbor.tabIds.push(tabId);
        }
      }
      if (!neighbor.activeTabId) neighbor.activeTabId = neighbor.tabIds[0] ?? null;
    }
    groups.value = groups.value.filter((g) => g.id !== groupId);
    const nextLayout = removeLeaf(layout.value, groupId);
    if (nextLayout) layout.value = nextLayout;
    if (activeGroupId.value === groupId) {
      const nextGroup = neighbor || groups.value[0];
      activeGroupId.value = nextGroup.id;
      activeEditorTabId.value = nextGroup.activeTabId;
    }
  };

  const cleanupEmptyGroups = () => {
    if (groups.value.length <= 1) return;
    let guard = 0;
    while (groups.value.length > 1 && guard++ < 20) {
      const empty = groups.value.find((g) => g.tabIds.length === 0);
      if (!empty) break;
      removeGroup(empty.id);
    }
  };

  // ---- 会话保存与恢复：上次关闭时打开的标签页 + 光标位置 + 编辑器组布局 ----
  // 落盘是 JSON.stringify 整份会话，不能在打开文件/移动光标时同步做：
  // 常规变更加 300ms 防抖，关窗前和显式调用走立即写（flushSession）。
  let sessionTimer: ReturnType<typeof setTimeout> | null = null;

  const flushSession = () => {
    try {
      const pathOfTab = (tabId: string) => openTabs.value.find((t) => t.id === tabId)?.path || '';
      safeStorage.setItem(
        SESSION_KEY,
        JSON.stringify({
          version: 2,
          tabs: openTabs.value.map((t) => t.path),
          active: activeTabObject.value?.path || null,
          cursors: sessionCursors.value,
          groups: groups.value.map((g) => ({
            id: g.id,
            tabs: g.tabIds.map(pathOfTab).filter(Boolean),
            active: g.activeTabId ? pathOfTab(g.activeTabId) || null : null,
          })),
          layout: layout.value,
          activeGroupId: activeGroupId.value,
        }),
      );
    } catch (e) { /* 存储不可用（隐私模式等）时静默跳过 */ }
  };

  const saveSession = () => {
    if (sessionTimer !== null) {
      clearTimeout(sessionTimer);
      sessionTimer = null;
    }
    flushSession();
  };

  const scheduleSessionSave = () => {
    if (sessionTimer !== null) clearTimeout(sessionTimer);
    sessionTimer = setTimeout(() => {
      sessionTimer = null;
      flushSession();
    }, 300);
  };

  const handleCursorChange = (payload: { path: string; line: number; col: number }) => {
    if (!payload?.path) return;
    sessionCursors.value[payload.path] = { line: payload.line, col: payload.col };
    scheduleSessionSave();
  };

  const bumpGroupSeq = () => {
    const max = groups.value.reduce((acc, group) => {
      const n = Number(group.id.split('-').pop());
      return Number.isFinite(n) ? Math.max(acc, n) : acc;
    }, 1);
    groupSeq = max + 1;
  };

  const sanitizeLayout = (node: EditorLayoutNode, ids: Set<string>): EditorLayoutNode | null => {
    if (node.type === 'leaf') return ids.has(node.groupId) ? node : null;
    const first = sanitizeLayout(node.first, ids);
    const second = sanitizeLayout(node.second, ids);
    if (!first) return second;
    if (!second) return first;
    return { ...node, first, second };
  };

  // 重新打开上次会话的标签页，并恢复活动标签与光标
  const restoreSession = async () => {
    try {
      const raw = safeStorage.getItem(SESSION_KEY);
      if (!raw) return;
      const session = JSON.parse(raw);
      if (session.cursors) {
        sessionCursors.value = session.cursors;
      }

      groups.value = [{ id: 'group-1', tabIds: [], activeTabId: null }];
      layout.value = { type: 'leaf', groupId: 'group-1' };
      activeGroupId.value = 'group-1';
      activeEditorTabId.value = null;

      if (Array.isArray(session.tabs) && session.tabs.length > 0) {
        const root = deps.getWorkspaceRoot();
        const files: FSItem[] = [];
        for (const p of session.tabs as string[]) {
          const f = root
            ? await deps.findOrLoadFileByPath(deps.getWorkspaceItems(), p, root)
            : deps.findFileByPath(deps.getWorkspaceItems(), p);
          if (f) files.push(f);
        }
        openTabs.value = [];
        // 并行读取文件内容，避免串行 IPC 拖慢启动
        await Promise.all(files.map((f) => deps.ensureFileContent(f)));
        for (const f of files) {
          openFileInTab(f);
        }
      }

      if (Array.isArray(session.groups) && session.groups.length > 0) {
        const pathToId = new Map(openTabs.value.map((tab) => [tab.path, tab.id] as const));
        const restored: EditorGroup[] = [];
        for (const saved of session.groups) {
          const seenIds = new Set<string>();
          const ids: string[] = [];
          for (const p of (Array.isArray(saved.tabs) ? saved.tabs : []) as unknown[]) {
            if (typeof p !== 'string') continue;
            const id = pathToId.get(p);
            if (id && !seenIds.has(id)) {
              seenIds.add(id);
              ids.push(id);
            }
          }
          const savedActive = typeof saved.active === 'string' ? pathToId.get(saved.active) || null : null;
          restored.push({
            id: typeof saved.id === 'string' && saved.id ? saved.id : nextGroupId(),
            tabIds: ids,
            activeTabId: savedActive || ids[0] || null,
          });
        }
        if (restored.length > 0) {
          // id 去重，避免会话损坏时出现重复组
          const seen = new Set<string>();
          groups.value = restored.map((group) => {
            if (seen.has(group.id)) group.id = nextGroupId();
            seen.add(group.id);
            return group;
          });
          bumpGroupSeq();

          const ids = new Set(groups.value.map((g) => g.id));
          const sanitized = session.layout && typeof session.layout === 'object'
            ? sanitizeLayout(session.layout as EditorLayoutNode, ids)
            : null;
          const leaves = sanitized ? collectLeafIds(sanitized) : [];
          const coversAll = leaves.length === groups.value.length
            && groups.value.every((g) => leaves.includes(g.id));
          layout.value = sanitized && coversAll ? sanitized : buildLayoutFromGroups();

          const wantedActive = typeof session.activeGroupId === 'string' ? session.activeGroupId : '';
          const nextActive = groups.value.find((g) => g.id === wantedActive) || groups.value[0];
          activeGroupId.value = nextActive.id;
          activeEditorTabId.value = nextActive.activeTabId;
        }
      } else {
        // 旧版会话：全部标签落在单组里
        const first = groups.value[0];
        first.tabIds = openTabs.value.map((tab) => tab.id);
        first.activeTabId = session.active
          ? openTabs.value.find((tab) => tab.path === session.active)?.id || first.tabIds[0] || null
          : first.tabIds[0] || null;
        activeEditorTabId.value = first.activeTabId;
        layout.value = { type: 'leaf', groupId: first.id };
      }
    } catch (e) { /* 会话数据损坏时按无会话处理 */ }
  };

  // ---- 打开 / 选择 / 关闭 / 保存 ----
  function openFileInTab(file: FSItem) {
    // 同一路径只允许一个标签实体：教程载入与文件树打开的 fileId 可能不同步
    const existing = openTabs.value.find((t) => t.fileId === file.id || t.path === file.path);
    if (existing) {
      const group = groups.value.find(
        (g) => g.id === activeGroupId.value && g.tabIds.includes(existing.id),
      ) || findGroupOfTab(existing.id);
      if (group) {
        focusTab(existing.id, group.id);
      } else {
        addTabToGroup(existing.id, activeGroupId.value);
      }
    } else {
      const newTab: EditorTab = {
        id: `tab-${file.id}`,
        fileId: file.id,
        name: file.name,
        path: file.path,
        content: file.content || '',
        savedContent: file.content || '',
        isDirty: false,
        language: file.name.endsWith('.py') ? 'python' : 'plaintext'
      };
      openTabs.value.push(newTab);
      addTabToGroup(newTab.id, activeGroupId.value);
    }
    deps.setActiveNavTab('explorer');
  }

  const handleSelectTab = (tabId: string, groupId?: string) => {
    if (groupId) {
      focusTab(tabId, groupId);
      return;
    }
    const group = findGroupOfTab(tabId);
    if (group) focusTab(tabId, group.id);
    else activeEditorTabId.value = tabId;
  };

  const removeTabFromGroup = (groupId: string, tabId: string) => {
    const group = groups.value.find((g) => g.id === groupId);
    if (!group) return false;
    const index = group.tabIds.indexOf(tabId);
    if (index === -1) return false;
    group.tabIds.splice(index, 1);
    if (group.activeTabId === tabId) pickGroupActiveTab(group, index);
    return true;
  };

  const handleCloseTab = (tabId: string, groupId?: string) => {
    const tab = openTabs.value.find((t) => t.id === tabId);
    if (!tab) return;

    if (tab.isDirty) {
      unsavedDialogState.value = {
        isOpen: true,
        tabId: tab.id,
        tabName: tab.name,
        groupId: groupId || null,
      };
    } else {
      forceCloseTab(tabId, groupId);
    }
  };

  const forceCloseTab = (tabId: string, groupId?: string | null) => {
    if (groupId) {
      removeTabFromGroup(groupId, tabId);
      const stillOpen = groups.value.some((g) => g.tabIds.includes(tabId));
      if (!stillOpen) {
        openTabs.value = openTabs.value.filter((t) => t.id !== tabId);
        clearDiagnostics(tabId);
      }
      if (activeGroupId.value === groupId) {
        const group = groups.value.find((g) => g.id === groupId);
        activeEditorTabId.value = group?.activeTabId ?? null;
      }
      cleanupEmptyGroups();
      return;
    }

    let fallbackTabId: string | null = null;
    for (const group of groups.value) {
      const index = group.tabIds.indexOf(tabId);
      if (index === -1) continue;
      group.tabIds.splice(index, 1);
      if (group.activeTabId === tabId) pickGroupActiveTab(group, index);
      if (!fallbackTabId && group.activeTabId) fallbackTabId = group.activeTabId;
    }
    openTabs.value = openTabs.value.filter((t) => t.id !== tabId);
    clearDiagnostics(tabId);
    if (activeEditorTabId.value === tabId) {
      activeEditorTabId.value = fallbackTabId;
    }
    cleanupEmptyGroups();
  };

  const handleUnsavedSave = async () => {
    const tabId = unsavedDialogState.value.tabId;
    const groupId = unsavedDialogState.value.groupId;
    unsavedDialogState.value.isOpen = false;
    if (!tabId) return;
    await handleSaveTab(tabId);
    // 出现保存冲突时保持标签页打开，交给冲突对话框决定
    if (!conflictState.value) forceCloseTab(tabId, groupId);
  };

  const handleUnsavedDontSave = () => {
    if (unsavedDialogState.value.tabId) {
      forceCloseTab(unsavedDialogState.value.tabId, unsavedDialogState.value.groupId);
    }
    unsavedDialogState.value.isOpen = false;
  };

  const handleUnsavedCancel = () => {
    unsavedDialogState.value.isOpen = false;
  };

  const handleContentChange = (tabId: string, newContent: string) => {
    const tab = openTabs.value.find((t) => t.id === tabId);
    if (!tab) return;
    tab.content = newContent;
    // 只读标签页里的内容变化只来自「续读大文件剩余部分」，不是用户编辑，不能标脏
    if (tab.readOnly) {
      tab.savedContent = newContent;
      tab.isDirty = false;
      return;
    }
    tab.isDirty = tab.content !== tab.savedContent;
  };

  const commitSave = async (tab: EditorTab) => {
    tab.savedContent = tab.content;
    tab.isDirty = false;

    // Only update workspace file item content on explicit save
    const file = deps.findItemById(deps.getWorkspaceItems(), tab.fileId);
    if (file) {
      file.content = tab.content;
    }
    // 原生工作区：同时写回磁盘
    if (deps.getWorkspaceRoot()) {
      const abs = absPath(deps.getWorkspaceRoot()!, tab.path);
      if (file) await deps.writeDiskFile(file, abs, tab.content);
      else nativeApi.writeFile(abs, tab.content).catch(() => { /* 写盘失败保持内存态 */ });
    }
    deps.showToast(t('toastFileSaved').replace('{name}', tab.name));
    deps.onDidSave?.(tab.path, tab.content);
  };

  const handleSaveTab = async (tabId: string) => {
    const tab = openTabs.value.find((t) => t.id === tabId);
    if (!tab) return;
    const file = deps.findItemById(deps.getWorkspaceItems(), tab.fileId);
    if (deps.getWorkspaceRoot() && file?.mtime !== undefined) {
      const abs = absPath(deps.getWorkspaceRoot()!, tab.path);
      try {
        const current = await nativeApi.statMtime(abs);
        if (current !== file.mtime) {
          conflictState.value = { tabId, name: tab.name };
          return;
        }
      } catch (e) { /* 文件已不存在等情况按正常保存处理 */ }
    }
    await commitSave(tab);
  };

  const handleConflictOverwrite = async () => {
    const pending = conflictState.value;
    conflictState.value = null;
    if (!pending) return;
    const tab = openTabs.value.find((t) => t.id === pending.tabId);
    if (tab) await commitSave(tab);
  };

  const handleConflictCancel = () => {
    conflictState.value = null;
  };

  // ---- 编辑器组操作 ----

  /** 在目标组旁拆分出一个新组；tabId 存在时把该标签放进新组（move=true 则从源组移走） */
  const splitGroup = (
    groupId: string,
    orientation: SplitOrientation,
    tabId?: string | null,
    move = false,
    position: 'before' | 'after' = 'after',
    fromGroupId?: string,
  ) => {
    const source = groups.value.find((g) => g.id === groupId);
    if (!source) return;
    const target: EditorGroup = { id: nextGroupId(), tabIds: [], activeTabId: null };
    groups.value = [...groups.value, target];

    let movedFrom: EditorGroup | undefined;
    if (tabId) {
      if (move) {
        const ownerId = fromGroupId
          || groups.value.find((g) => g.id !== target.id && g.tabIds.includes(tabId))?.id;
        movedFrom = ownerId ? groups.value.find((g) => g.id === ownerId) : undefined;
        if (movedFrom) removeTabFromGroup(movedFrom.id, tabId);
      }
      target.tabIds = [tabId];
      target.activeTabId = tabId;
    }

    const sourceLeaf: EditorLayoutLeaf = { type: 'leaf', groupId };
    const targetLeaf: EditorLayoutLeaf = { type: 'leaf', groupId: target.id };
    layout.value = replaceLeaf(layout.value, groupId, {
      type: 'split',
      id: `split-${splitSeq++}`,
      orientation,
      ratio: 50,
      first: position === 'before' ? targetLeaf : sourceLeaf,
      second: position === 'before' ? sourceLeaf : targetLeaf,
    });

    activeGroupId.value = target.id;
    activeEditorTabId.value = target.activeTabId;

    // 拖动最后一个标签到边缘拆分：被拖出的源组已空，直接收掉，避免留下空编辑器组
    if (move && movedFrom && movedFrom.id !== target.id
      && movedFrom.tabIds.length === 0 && groups.value.length > 1) {
      removeGroup(movedFrom.id);
    }
  };

  const splitActiveGroup = (orientation: SplitOrientation) => {
    splitGroup(activeGroupId.value, orientation, activeTabObject.value?.id || null, false);
  };

  const moveTab = (tabId: string, targetGroupId: string, index?: number, fromGroupId?: string) => {
    const target = groups.value.find((g) => g.id === targetGroupId);
    if (!target) return;

    // 同组拖动（组内排序）：只调整目标组内的顺序，不能动其他组里的同名标签。
    const sameGroup = fromGroupId === targetGroupId
      || (!fromGroupId && target.tabIds.includes(tabId));
    if (sameGroup) {
      const from = target.tabIds.indexOf(tabId);
      if (from === -1) return;
      target.tabIds.splice(from, 1);
      const to = index === undefined ? target.tabIds.length : Math.max(0, Math.min(index, target.tabIds.length));
      target.tabIds.splice(to, 0, tabId);
      target.activeTabId = tabId;
      activeGroupId.value = target.id;
      activeEditorTabId.value = tabId;
      return;
    }

    // 跨组拖动：以实际拖出的组为准，即使目标组已经显示同一标签，
    // 也要把标签从源组移走，否则拆分后两组共享标签时拖动看起来没有生效。
    const source = (fromGroupId
      ? groups.value.find((g) => g.id === fromGroupId && g.tabIds.includes(tabId))
      : undefined)
      || groups.value.find((g) => g.id !== targetGroupId && g.tabIds.includes(tabId));
    if (source) removeTabFromGroup(source.id, tabId);

    if (target.tabIds.includes(tabId)) {
      if (index !== undefined) {
        const from = target.tabIds.indexOf(tabId);
        target.tabIds.splice(from, 1);
        const to = Math.max(0, Math.min(index, target.tabIds.length));
        target.tabIds.splice(to, 0, tabId);
      }
      target.activeTabId = tabId;
      activeGroupId.value = target.id;
      activeEditorTabId.value = tabId;
      cleanupEmptyGroups();
      return;
    }

    addTabToGroup(tabId, targetGroupId, index);
    cleanupEmptyGroups();
  };

  const reorderTab = (groupId: string, tabId: string, index: number) => {
    moveTab(tabId, groupId, index, groupId);
  };

  const closeGroup = (groupId: string) => {
    removeGroup(groupId);
  };

  /** 拖动分栏把手把一侧压到 0%：删除该侧的组/子树，标签并入保留侧。 */
  const collapseSplit = (splitId: string, side: 'start' | 'end') => {
    const split = findSplitNode(layout.value, splitId);
    if (!split) return;
    const removedNode = side === 'start' ? split.first : split.second;
    const keepNode = side === 'start' ? split.second : split.first;
    const removedIds = collectLeafIds(removedNode);
    const keepIds = collectLeafIds(keepNode);
    if (keepIds.length === 0) return;

    const target = groups.value.find((group) => group.id === keepIds[0]);
    if (!target) return;

    for (const removedId of removedIds) {
      const removed = groups.value.find((group) => group.id === removedId);
      if (!removed) continue;
      for (const tabId of removed.tabIds) {
        if (!target.tabIds.includes(tabId)) target.tabIds.push(tabId);
      }
    }
    if (!target.activeTabId) target.activeTabId = target.tabIds[0] ?? null;

    groups.value = groups.value.filter((group) => !removedIds.includes(group.id));
    layout.value = replaceSplitNode(layout.value, splitId, keepNode);

    if (removedIds.includes(activeGroupId.value)) {
      activeGroupId.value = target.id;
      activeEditorTabId.value = target.activeTabId;
    }
  };

  /** 恢复默认布局：所有标签并回一个编辑器组，清空嵌套拆分。 */
  const resetLayout = () => {
    const first = groups.value[0];
    if (!first) return;
    const seen = new Set<string>();
    const tabIds: string[] = [];
    for (const group of groups.value) {
      for (const tabId of group.tabIds) {
        if (seen.has(tabId)) continue;
        seen.add(tabId);
        tabIds.push(tabId);
      }
    }
    const active = activeEditorTabId.value && seen.has(activeEditorTabId.value)
      ? activeEditorTabId.value
      : tabIds[0] ?? null;
    groups.value = [{ id: first.id, tabIds, activeTabId: active }];
    layout.value = { type: 'leaf', groupId: first.id };
    activeGroupId.value = first.id;
    activeEditorTabId.value = active;
  };

  const resetSplitRatiosInNode = (node: EditorLayoutNode): EditorLayoutNode => {
    if (node.type === 'leaf') return node;
    return {
      ...node,
      ratio: 50,
      first: resetSplitRatiosInNode(node.first),
      second: resetSplitRatiosInNode(node.second),
    };
  };

  /** 所有编辑器组拆分恢复 50/50。 */
  const resetSplitRatios = () => {
    layout.value = resetSplitRatiosInNode(layout.value);
  };

  // ---- 三组调用点的原子操作（避免文件树 / watcher / 教程缓冲直接改标签状态） ----

  /** 按文件 id 关闭标签（删除文件用）：所有组里都移除，并移除标签实体 */
  const closeTabForFileId = (fileId: string) => {
    const tab = openTabs.value.find((t) => t.fileId === fileId);
    if (!tab) return;
    for (const group of groups.value) {
      const index = group.tabIds.indexOf(tab.id);
      if (index === -1) continue;
      group.tabIds.splice(index, 1);
      if (group.activeTabId === tab.id) pickGroupActiveTab(group, index);
    }
    openTabs.value = openTabs.value.filter((t) => t.id !== tab.id);
    clearDiagnostics(tab.id);
    if (activeEditorTabId.value === tab.id) {
      activeEditorTabId.value = activeGroup.value?.activeTabId ?? null;
    }
    cleanupEmptyGroups();
  };

  /** 清空全部标签（切换工作区时），活动标签与组布局同步重置 */
  const resetTabs = () => {
    openTabs.value = [];
    clearDiagnostics();
    activeEditorTabId.value = null;
    groups.value = [{ id: 'group-1', tabIds: [], activeTabId: null }];
    layout.value = { type: 'leaf', groupId: 'group-1' };
    activeGroupId.value = 'group-1';
    groupSeq = 2;
    splitSeq = 1;
  };

  /** 重命名文件后同步标签的 name / path（item.path 已由调用方更新） */
  const renameTabForFile = (item: FSItem, newName: string) => {
    const tab = openTabs.value.find((t) => t.fileId === item.id);
    if (tab) {
      tab.name = newName;
      tab.path = item.path;
    }
  };

  /** 文件内容回读/覆写后同步标签：有未保存修改时保留用户内容（写盘前仍会走冲突检测）；
   *  force = true 强制覆盖（教程新题载入：不保留旧作答） */
  const refreshTabContent = (file: FSItem, content: string, force = false) => {
    const tab = openTabs.value.find((t) => t.fileId === file.id || t.path === file.path);
    if (tab && (!tab.isDirty || force)) {
      tab.content = content;
      tab.savedContent = content;
      if (force) tab.isDirty = false;
    }
  };

  // 活动组变化时同步全局活动标签
  watch(activeGroupId, (id) => {
    const group = groups.value.find((g) => g.id === id);
    if (group) activeEditorTabId.value = group.activeTabId;
  });

  // 标签页、编辑器组与布局变化时保存会话（防抖：打开文件的链路里不再有序列化 + 写 localStorage）
  watch(openTabs, scheduleSessionSave, { deep: true });
  watch(groups, scheduleSessionSave, { deep: true });
  watch(layout, scheduleSessionSave, { deep: true });
  watch(activeGroupId, scheduleSessionSave);
  watch(activeEditorTabId, scheduleSessionSave);

  return {
    openTabs,
    activeEditorTabId,
    sessionCursors,
    unsavedDialogState,
    conflictState,
    activeTabObject,
    groups,
    layout,
    activeGroupId,
    activeGroup,
    saveSession,
    handleCursorChange,
    restoreSession,
    openFileInTab,
    handleSelectTab,
    handleCloseTab,
    forceCloseTab,
    handleUnsavedSave,
    handleUnsavedDontSave,
    handleUnsavedCancel,
    handleContentChange,
    commitSave,
    handleSaveTab,
    handleConflictOverwrite,
    handleConflictCancel,
    closeTabForFileId,
    resetTabs,
    renameTabForFile,
    refreshTabContent,
    // 编辑器组
    findGroupOfTab,
    setActiveGroup,
    splitGroup,
    splitActiveGroup,
    moveTab,
    reorderTab,
    closeGroup,
    collapseSplit,
    detachGroupFromLayout,
    reattachGroupToLayout,
    resetLayout,
    resetSplitRatios,
    setSplitRatio: (splitId: string, ratio: number) => {
      layout.value = setSplitRatio(layout.value, splitId, ratio);
    },
  };
}
