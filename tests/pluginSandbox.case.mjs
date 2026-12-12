// 插件沙箱：源码包装、宿主全局遮蔽、禁项拒绝、面板 HTML 净化。
// 执行部分把生成的模块写到临时文件再 import，验证插件代码真的看不到宿主全局。
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { test, assert, assertEq, assertDeepEq } from './harness.mjs';
import { sandboxPluginSource, sanitizePluginHtml, createPluginHost } from '../src/utils/pluginHost';
import { clearPluginDiagnostics, pluginDiagnostics } from '../src/utils/pluginDiagnostics';
import { nativeApi } from '../src/utils/native';
import { safeStorage } from '../src/utils/storage';
import { setPluginRoot, scanPlugins, getPlugin, grantPluginPermissions, togglePlugin } from '../src/utils/pluginManager';

const loadSandboxModule = async (source) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'pystudio-sandbox-'));
  const file = path.join(dir, `plugin-${Date.now()}-${Math.random().toString(36).slice(2)}.mjs`);
  fs.writeFileSync(file, source, 'utf8');
  try {
    return await import(pathToFileURL(file).href);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
};

test('沙箱包装：剥离 export 并生成 __boot，插件体缩进在遮蔽作用域内', () => {
  const result = sandboxPluginSource(`import nothing from 'x';\nexport function activate(host) {\n  return host;\n}\n`);
  assertEq(result.ok, false);

  const wrapped = sandboxPluginSource(`export function activate(host) {\n  return host.id;\n}\n`);
  assertEq(wrapped.ok, true);
  assert(wrapped.source.includes('export function __boot(__host)'), '应导出 __boot');
  assert(wrapped.source.includes('window = undefined'), '应遮蔽 window');
  assert(wrapped.source.includes('document = undefined'), '应遮蔽 document');
  assert(wrapped.source.includes('function activate(host)'), 'activate 应保留但去掉 export');
  assertEq(/\bexport\s+(?:default\s+)?function\s+activate/.test(wrapped.source), false, '插件体内不应残留 export');
});

test('沙箱执行：插件内宿主全局一律 undefined，host 透传，清理函数返回', async () => {
  const wrapped = sandboxPluginSource(`
export function activate(host) {
  const probe = [
    typeof window, typeof document, typeof globalThis,
    typeof fetch, typeof Function, typeof localStorage,
  ];
  let assignBlocked = false;
  try { window = {}; } catch { assignBlocked = true; }
  host.calls.push(probe);
  host.assignBlocked = assignBlocked;
  return () => host.calls.push('cleanup');
}
`);
  assertEq(wrapped.ok, true);

  const mod = await loadSandboxModule(wrapped.source);
  const host = { id: 'demo', calls: [], assignBlocked: false };
  const cleanup = await mod.__boot(host);
  assertDeepEq(
    host.calls[0],
    ['undefined', 'undefined', 'undefined', 'undefined', 'undefined', 'undefined'],
    '宿主全局应全部不可见'
  );
  assertEq(host.assignBlocked, true, '对遮蔽全局的赋值应抛错而不是静默成功');
  assertEq(typeof cleanup, 'function', '应返回插件清理函数');
  cleanup();
  assertDeepEq(host.calls[1], 'cleanup');
});

test('沙箱执行：export const / default function 两种写法都能拿到 activate', async () => {
  const asConst = sandboxPluginSource(`export const activate = (host) => { host.tag = 'const'; };`);
  assertEq(asConst.ok, true);
  const hostA = {};
  await (await loadSandboxModule(asConst.source)).__boot(hostA);
  assertEq(hostA.tag, 'const');

  const asDefault = sandboxPluginSource(`export default function activate(host) { host.tag = 'default'; }`);
  assertEq(asDefault.ok, true);
  const hostB = {};
  await (await loadSandboxModule(asDefault.source)).__boot(hostB);
  assertEq(hostB.tag, 'default');
});

test('沙箱禁项：import / eval / Function / importScripts 整份拒绝', () => {
  const cases = [
    [`export function activate() { import('./x.js'); }`, 'import'],
    [`export function activate() { const url = 'blob:x'; import(url); }`, 'import'],
    [`export function activate() { eval('1'); }`, 'eval'],
    [`export function activate() { return new Function('return 1'); }`, 'Function'],
    [`export function activate() { importScripts('x.js'); }`, 'importScripts'],
    [`export function activate() { return import.meta.url; }`, 'import'],
  ];
  for (const [code, label] of cases) {
    const result = sandboxPluginSource(code);
    assertEq(result.ok, false, `${label} 应被拒绝`);
    assert(result.reason && result.reason.length > 0, `${label} 应给出原因`);
  }
});

test('沙箱禁项：注释与字符串里的关键词不误伤', () => {
  const code = `
// 这里提到 import 与 eval( 只是注释
/* 多行注释里的 Function( 也不该拒绝 */
export function activate(host) {
  const note = '使用 import( 的写法被禁止';
  const tpl = \`模板里的 eval( 也只是文字 \${note.length}\`;
  host.text = note + tpl;
}
`;
  const result = sandboxPluginSource(code);
  assertEq(result.ok, true, result.reason || '不应拒绝');
});

test('沙箱禁项：模板插值里的动态 import 仍被抓住', () => {
  const result = sandboxPluginSource('export function activate() { const s = `${import("./x.js")}`; }');
  assertEq(result.ok, false);
});

test('沙箱禁项：不支持的 export 形式被拒绝', () => {
  const reexport = sandboxPluginSource(`export * from './x.js';\nexport function activate() {}`);
  assertEq(reexport.ok, false);
  const exprDefault = sandboxPluginSource(`export default () => {};`);
  assertEq(exprDefault.ok, false);
});

test('示例插件：permission-demo 的脚本能通过沙箱包装并在沙箱里跑起来', async () => {
  // 读 fixture 而不是 plugins/：后者是运行时数据目录（.gitignore 已忽略），
  // clone 下来的仓库里没有它，CI 上必然 ENOENT。
  const root = process.env.PYSTUDIO_ROOT || process.cwd();
  const file = path.join(root, 'tests', 'fixtures', 'permission-demo', 'main.js');
  const code = fs.readFileSync(file, 'utf8');
  const result = sandboxPluginSource(code);
  assertEq(result.ok, true, result.reason || '脚本应能过沙箱');
  assertEq(/^[ \t]*export\s/m.test(result.source.slice(result.source.indexOf('function activate'))), false, '函数体里不应残留 export');

  const commands = new Map();
  const toasts = [];
  const host = {
    commands: { register: (command) => commands.set(command.id, command) },
    ui: { toast: (message) => toasts.push(message) },
    editor: { getText: () => 'print(1)', insertText: () => {} },
  };
  await (await loadSandboxModule(result.source)).__boot(host);
  assertDeepEq([...commands.keys()], ['hello', 'insert', 'sandbox'], '三条命令应注册成功');

  commands.get('hello').run();
  assertDeepEq(toasts[0], '权限演示插件已运行');
  commands.get('sandbox').run();
  assert(
    toasts[1].includes('window=undefined') && toasts[1].includes('document=undefined') && toasts[1].includes('Function=undefined'),
    `沙箱探针应报告宿主全局不可见，实际：${toasts[1]}`
  );
});

test('宿主对象：交给插件的 host 被冻结，未声明的权限仍被拒绝', () => {
  clearPluginDiagnostics();
  const plugin = {
    manifest: { id: 'frozen', name: 'Frozen', version: '1.0.0', description: '', runtime: 'isolated', permissions: ['ui:toast'] },
    enabled: true,
    installedAt: 0,
    grantedPermissions: ['ui:toast'],
  };
  const host = createPluginHost(plugin, []);
  assertEq(Object.isFrozen(host), true, 'host 应冻结');
  assertEq(Object.isFrozen(host.ui), true, '命名空间应冻结');
  assertEq(Object.isFrozen(host.commands.register), true, '方法应冻结');

  let threw = false;
  try {
    host.storage.get('k');
  } catch {
    threw = true;
  }
  assertEq(threw, true, '未声明 storage 权限时应抛错');
  assert(
    pluginDiagnostics.value.some((item) => item.pluginId === 'frozen' && item.phase === 'permission'),
    '应记录 permission 阶段诊断'
  );
});

test('面板 HTML 净化：剥掉内联事件、脚本类标签与危险协议', () => {
  const dirty = `<h2 onclick="alert(1)">标题</h2><img src="x" onerror="alert(2)"><script>alert(3)</script><a href="javascript:alert(4)">链接</a><iframe src="y"></iframe><code>ret = 1</code>`;
  const clean = sanitizePluginHtml(dirty);
  assertEq(/onerror|onclick/i.test(clean), false, '内联事件应被移除');
  assertEq(/<script/i.test(clean), false, 'script 标签应被移除');
  assertEq(/<iframe/i.test(clean), false, 'iframe 应被移除');
  assertEq(/javascript:/i.test(clean), false, 'javascript: 协议应被移除');
  assert(clean.includes('<h2'), '应保留普通标签');
  assert(clean.includes('标题'), '应保留文本内容');
  assert(clean.includes('<code>ret = 1</code>'), '应保留普通代码块');
});

test('运行方式：缺省 isolated，isolated→trusted 自动停用，停用后不再报警', async () => {
  const root = 'C:/plugin-sandbox-tests/plugins';
  const files = new Map();
  nativeApi.listPluginFolders = async () => ['demo'];
  nativeApi.readFile = async (file) => {
    if (!files.has(file)) throw new Error(`ENOENT ${file}`);
    return files.get(file);
  };
  const manifestPath = `${root}/demo/plugin.json`;
  const put = (extra) => files.set(manifestPath, JSON.stringify({ id: 'demo', name: 'Demo', version: '1.0.0', description: '', ...extra }));

  safeStorage.clear();
  clearPluginDiagnostics();
  setPluginRoot(root);

  put({});
  await scanPlugins();
  assertEq(getPlugin('demo').manifest.runtime, 'isolated', '缺省应为 isolated');
  assertEq(
    pluginDiagnostics.value.some((item) => item.phase === 'scan' && item.message.includes('trusted')),
    false,
    'isolated 插件不应产生 trusted 警告'
  );

  grantPluginPermissions('demo');
  assertEq(togglePlugin('demo', true), true);
  assertEq(getPlugin('demo').enabled, true);

  put({ runtime: 'trusted' });
  await scanPlugins();
  assertEq(getPlugin('demo').manifest.runtime, 'trusted');
  assertEq(getPlugin('demo').enabled, false, '运行方式提升到 trusted 后应停用待确认');
  assert(
    pluginDiagnostics.value.some((item) => item.message.includes('runtime: trusted')),
    '应记录运行方式变更诊断'
  );

  // 已停用的 trusted 插件不得再报警：它没有执行任何脚本
  await scanPlugins();
  assertEq(getPlugin('demo').enabled, false);
  assertEq(
    pluginDiagnostics.value.some((item) => item.message.includes('主窗口')),
    false,
    '未启动的插件不应收到 trusted 警告'
  );
  assertEq(
    pluginDiagnostics.value.some((item) => item.phase === 'activation'),
    false,
    '未启动的插件不应有激活期诊断'
  );
});
