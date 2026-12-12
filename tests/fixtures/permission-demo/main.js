// 权限演示插件的可执行部分：只使用命令、通知与编辑器读写，方便观察权限效果。
// 本插件按 isolated 运行：脚本在遮蔽了宿主全局的作用域内执行，能力只能经 host 触达。
export function activate(host) {
  host.commands.register({
    id: 'hello',
    run: () => host.ui.toast('权限演示插件已运行'),
  });

  host.commands.register({
    id: 'insert',
    run: () => {
      const text = host.editor.getText() || '';
      host.editor.insertText(`\n# 权限演示：当前编辑器共 ${text.length} 个字符\n`);
    },
  });

  host.commands.register({
    id: 'sandbox',
    run: () => {
      const probes = [
        `window=${typeof window}`,
        `document=${typeof document}`,
        `globalThis=${typeof globalThis}`,
        `fetch=${typeof fetch}`,
        `Function=${typeof Function}`,
      ].join(' ');
      host.ui.toast(`权限演示：${probes}`);
    },
  });
}
