// 插件核心契约：默认禁用、权限确认、清单变更、扫描回收、作用域前缀、移除清理。
import { test, assert, assertEq, assertDeepEq } from './harness.mjs';
import { nativeApi } from '../src/utils/native';
import { safeStorage } from '../src/utils/storage';
import {
  setPluginRoot,
  scanPlugins,
  plugins,
  pluginsRootPath,
  getPlugin,
  togglePlugin,
  grantPluginPermissions,
  missingPluginPermissions,
  getPluginQuizzes,
  getPluginTutorials,
  getPluginThemes,
  resolvePluginsCss,
  uninstallPlugin,
} from '../src/utils/pluginManager';
import { getPluginConfig, setPluginConfigValue } from '../src/utils/pluginHost';
import { pluginDiagnostics, clearPluginDiagnostics, reportPluginDiagnostic } from '../src/utils/pluginDiagnostics';

const ROOT = 'C:/plugin-tests';
const PLUGINS_DIR = `${ROOT}/plugins`;

let folders = [];
const files = new Map();

nativeApi.listPluginFolders = async () => folders;
nativeApi.readFile = async (path) => {
  if (!files.has(path)) throw new Error(`ENOENT ${path}`);
  return files.get(path);
};

function putPlugin(folder, manifest) {
  files.set(`${PLUGINS_DIR}/${folder}/plugin.json`, JSON.stringify(manifest));
}

function reset() {
  files.clear();
  folders = [];
  safeStorage.clear();
  clearPluginDiagnostics();
  setPluginRoot(PLUGINS_DIR);
}

const tutorial = {
  id: 'series',
  title: '插件教程',
  stages: [
    {
      id: 'stage',
      title: '阶段',
      topics: [
        {
          id: 'topic',
          title: '主题',
          stage: '阶段',
          summary: '',
          content: { overview: '', sections: [] },
        },
      ],
    },
  ],
};

const fullManifest = {
  id: 'demo',
  name: 'Demo',
  version: '1.0.0',
  description: '测试插件',
  tutorials: [tutorial],
  contributes: {
    panels: [{ id: 'panel', title: '面板' }],
    themes: [{ id: 'theme', name: '主题', colors: { '--primary': '#123456' } }],
    commands: [{ id: 'cmd', title: '命令' }],
    snippets: [{ label: '片段', body: 'print(1)' }],
    settings: [{ key: 'flag', label: '开关', type: 'boolean' }],
    quizzes: [{ topicId: 'topic', questions: [{ id: 'q1', type: 'choice', question: '选哪个？', options: ['A', 'B'], answerIndex: 0 }] }],
  },
};

test('扫描：新插件默认禁用，权限由清单与扩展点合并', async () => {
  reset();
  putPlugin('demo', fullManifest);
  folders = ['demo'];

  const result = await scanPlugins();
  assertEq(result.ok, true);
  assertEq(result.count, 1);
  assertEq(result.skipped, 0);

  const plugin = getPlugin('demo');
  assert(plugin, '应登记插件');
  assertEq(plugin.enabled, false);
  assertDeepEq(plugin.grantedPermissions, []);
  assertDeepEq(
    [...plugin.manifest.permissions].sort(),
    ['editor:read', 'theme:apply', 'tutorials:register', 'ui:commands', 'ui:panel', 'ui:settings']
  );
  assertDeepEq(missingPluginPermissions(plugin), plugin.manifest.permissions);
  assertEq(togglePlugin('demo', true), false, '未授权时不能启用');
  assertEq(plugin.enabled, false);
});

test('启用：授权后可启用，教程与测验自动加插件前缀', async () => {
  reset();
  putPlugin('demo', fullManifest);
  folders = ['demo'];
  await scanPlugins();

  assertEq(grantPluginPermissions('demo'), true);
  assertEq(togglePlugin('demo', true), true);
  assertEq(getPlugin('demo').enabled, true);

  const quizzes = getPluginQuizzes();
  assertEq(quizzes.length, 1);
  assertEq(quizzes[0].topicId, 'demo:topic');

  const series = getPluginTutorials();
  assertEq(series.length, 1);
  assertEq(series[0].id, 'demo:series');
  assertEq(series[0].stages[0].topics[0].id, 'demo:topic');
  assertEq(getPluginThemes().length, 1);
});

test('清单新增权限：已启用插件自动停用并记录诊断', async () => {
  reset();
  putPlugin('demo', fullManifest);
  folders = ['demo'];
  await scanPlugins();
  grantPluginPermissions('demo');
  togglePlugin('demo', true);

  putPlugin('demo', {
    ...fullManifest,
    permissions: ['storage'],
  });
  await scanPlugins();

  const plugin = getPlugin('demo');
  assertEq(plugin.enabled, false);
  assert(plugin.manifest.permissions.includes('storage'), '新权限应写入清单');
  assert(
    pluginDiagnostics.value.some((item) => item.pluginId === 'demo' && item.message.includes('storage')),
    '应记录新增权限诊断'
  );
  assertEq(getPluginQuizzes().length, 0, '停用后不应再提供测验');
});

test('扫描：同 id 重复只保留一个，并给出 warning', async () => {
  reset();
  putPlugin('a', { ...fullManifest, id: 'dup', name: 'A' });
  putPlugin('b', { ...fullManifest, id: 'dup', name: 'B' });
  folders = ['a', 'b'];

  await scanPlugins();
  assertEq(plugins.value.filter((plugin) => plugin.manifest.id === 'dup').length, 1);
  assert(
    pluginDiagnostics.value.some((item) => item.level === 'warning' && item.message.includes('重复')),
    '应提示重复 id'
  );
});

test('扫描：文件夹消失后从列表移除', async () => {
  reset();
  putPlugin('demo', fullManifest);
  folders = ['demo'];
  await scanPlugins();
  assert(getPlugin('demo'), '首次扫描应登记');

  folders = [];
  await scanPlugins();
  assertEq(getPlugin('demo'), undefined);
});

test('移除：同时清理配置、存储与诊断', async () => {
  reset();
  putPlugin('demo', { ...fullManifest, permissions: ['storage'] });
  folders = ['demo'];
  await scanPlugins();
  grantPluginPermissions('demo');

  setPluginConfigValue('demo', 'flag', true);
  safeStorage.setItem('python_you_plugin_storage_demo', JSON.stringify({ token: 'x' }));
  reportPluginDiagnostic({ pluginId: 'demo', pluginName: 'Demo', phase: 'runtime', message: '测试诊断' });
  assertDeepEq(getPluginConfig('demo'), { flag: true });

  assertEq(uninstallPlugin('demo'), true);
  assertEq(getPlugin('demo'), undefined);
  assertEq(safeStorage.getItem('python_you_plugin_config_demo'), null);
  assertEq(safeStorage.getItem('python_you_plugin_storage_demo'), null);
  assertEq(pluginDiagnostics.value.some((item) => item.pluginId === 'demo'), false);
});

test('样式路径：拒绝目录逃逸，只读取插件目录内文件', async () => {
  reset();
  putPlugin('demo', {
    ...fullManifest,
    permissions: ['theme:apply'],
    contributes: { cssFile: 'style.css' },
  });
  folders = ['demo'];
  files.set(`${PLUGINS_DIR}/demo/style.css`, '.demo { color: red; }');
  files.set(`${PLUGINS_DIR}/evil.css`, '.evil { color: red; }');
  await scanPlugins();
  grantPluginPermissions('demo');
  togglePlugin('demo', true);

  const css = await resolvePluginsCss();
  assert(css.includes('.demo'), '应读取合法样式');

  const plugin = getPlugin('demo');
  plugin.manifest.contributes.cssFile = '../evil.css';
  const escaped = await resolvePluginsCss();
  assertEq(escaped.includes('.evil'), false, '不得读取插件目录外的文件');
});

test('测验：题型不在契约内的题被丢弃，已启用插件留下 scan 警告', async () => {
  reset();
  putPlugin('demo', {
    ...fullManifest,
    contributes: {
      ...fullManifest.contributes,
      quizzes: [
        {
          topicId: 'topic',
          questions: [
            { id: 'ok', type: 'choice', question: '合法题', options: ['A', 'B'], answerIndex: 1 },
            { id: 'bad', type: 'single', question: '旧写法', options: ['A', 'B'], answer: 0 },
            { id: 'noType', question: '缺题型' },
          ],
        },
      ],
    },
  });
  folders = ['demo'];
  await scanPlugins();
  grantPluginPermissions('demo');
  togglePlugin('demo', true);

  const quizzes = getPluginQuizzes();
  assertEq(quizzes.length, 1);
  assertEq(quizzes[0].questions.length, 1, '只保留契约内的题型');
  assertEq(quizzes[0].questions[0].id, 'ok');
  assert(
    pluginDiagnostics.value.some((item) => item.phase === 'scan' && item.message.includes('single')),
    '应提示非法题型'
  );
  assertEq(
    pluginDiagnostics.value.some((item) => item.message.includes('缺少 type')),
    true,
    '缺题型的题也应被点名'
  );
});

test('测验：全部题目非法时整份测验不入库', async () => {
  reset();
  putPlugin('demo', { ...fullManifest, contributes: { quizzes: [{ topicId: 'topic', questions: [{ id: 'bad', type: 'single' }] }] } });
  folders = ['demo'];
  await scanPlugins();
  grantPluginPermissions('demo');
  togglePlugin('demo', true);
  assertEq(getPluginQuizzes().length, 0, '无可用题目时不应产生空测验');
});

test('扫描：插件根未知时自愈，换工作区后仍可扫描', async () => {
  reset();
  putPlugin('demo', fullManifest);
  folders = ['demo'];

  const originalAvailable = nativeApi.available;
  const originalEnsure = nativeApi.ensurePluginsDir;
  nativeApi.available = () => true;
  nativeApi.ensurePluginsDir = async () => PLUGINS_DIR;
  try {
    setPluginRoot(null);
    const result = await scanPlugins();
    assertEq(result.ok, true, '根未知时应自愈后照常扫描');
    assertEq(result.count, 1);
    assertEq(pluginsRootPath(), PLUGINS_DIR, '自愈后应写回插件根');
  } finally {
    nativeApi.available = originalAvailable;
    nativeApi.ensurePluginsDir = originalEnsure;
  }
});
