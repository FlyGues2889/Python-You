import type { FSItem } from '../types';
import { nativeApi, absPath, fsEntriesToFSItems } from './native';

/** 按 id 在文件树中查找节点（深度优先，返回首个命中） */
export function findItemById(items: FSItem[], id: string): FSItem | null {
  for (const item of items) {
    if (item.id === id) return item;
    if (item.isFolder && item.children) {
      const found = findItemById(item.children, id);
      if (found) return found;
    }
  }
  return null;
}

/** 按路径查找文件节点（忽略目录节点） */
export function findFileByPath(items: FSItem[], path: string): FSItem | null {
  for (const item of items) {
    if (item.path === path && !item.isFolder) return item;
    if (item.isFolder && item.children) {
      const found = findFileByPath(item.children, path);
      if (found) return found;
    }
  }
  return null;
}

/**
 * 按路径查找文件；若途经的目录尚未展开（children 为 undefined）则先从磁盘按需加载。
 * 仅原生工作区需要，虚拟工作区的树始终是完整的。
 */
export async function findOrLoadFileByPath(items: FSItem[], path: string, root: string): Promise<FSItem | null> {
  for (const item of items) {
    if (item.path === path && !item.isFolder) return item;
    if (item.isFolder && (path.startsWith(item.path + '/') || path.startsWith(item.path + '\\'))) {
      if (item.children === undefined) {
        try {
          const entries = await nativeApi.readDirectory(absPath(root, item.path));
          item.children = fsEntriesToFSItems(entries, item.id, item.path);
        } catch {
          item.children = [];
        }
      }
      const found = await findOrLoadFileByPath(item.children || [], path, root);
      if (found) return found;
    }
  }
  return null;
}
