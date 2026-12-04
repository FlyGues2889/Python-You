// 插件快捷键匹配：支持 Ctrl/Alt/Shift/Meta 组合与常见键名。
export function matchesKeybinding(event: KeyboardEvent, binding: string): boolean {
  const parts = binding.toLowerCase().split('+').map((part) => part.trim()).filter(Boolean);
  if (parts.length === 0) return false;
  const key = parts[parts.length - 1];
  const modifiers = new Set(parts.slice(0, -1).map((part) => (part === 'control' ? 'ctrl' : part === 'cmd' || part === 'command' ? 'meta' : part)));

  if (event.ctrlKey !== modifiers.has('ctrl')) return false;
  if (event.altKey !== modifiers.has('alt')) return false;
  if (event.shiftKey !== modifiers.has('shift')) return false;
  if (event.metaKey !== modifiers.has('meta')) return false;

  const eventKey = event.key.toLowerCase();
  if (key === 'space') return event.code === 'Space';
  if (key === 'escape' || key === 'esc') return eventKey === 'escape';
  if (key === 'enter' || key === 'return') return eventKey === 'enter';
  if (key === 'tab') return eventKey === 'tab';
  if (key.startsWith('f') && /^f\d{1,2}$/.test(key)) return eventKey === key;
  return eventKey === key;
}

export function formatKeybinding(binding: string): string {
  return binding
    .split('+')
    .map((part) => {
      const value = part.trim().toLowerCase();
      if (value === 'ctrl' || value === 'control') return 'Ctrl';
      if (value === 'meta' || value === 'cmd' || value === 'command') return 'Meta';
      if (value === 'alt') return 'Alt';
      if (value === 'shift') return 'Shift';
      return part.trim().toUpperCase();
    })
    .join('+');
}
