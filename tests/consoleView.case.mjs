// consoleView.ts：输出契约收口（阶段 2）。TerminalPanel.vue 与 REPLConsole.vue 都只用
// semanticClassOf / isCollapsible / isImage 判定展示语义——同一组输出事件喂给同一套函数，
// 两个终端自然得到同一语义类。这里对全部 type + 边界文本逐项断言。
import { semanticClassOf, isCollapsible, isImage, isOpenTail } from '../src/utils/consoleView';
import { test, assert, assertEq } from './harness.mjs';

const out = (type, text = '', extra = {}) => ({ id: 'x', type, text, timestamp: '', ...extra });

test('语义类：全部 7 种 type 落在预期类', () => {
  const cases = [
    ['stdout', 'log-stdout'],
    ['stderr', 'log-error'],
    ['system', 'log-system'],
    ['info', 'log-system'],
    ['warning', 'log-warning'],
    ['error', 'log-error'],
    ['input', 'log-input'],
  ];
  for (const [type, want] of cases) {
    assertEq(semanticClassOf(out(type, 'text')), want, `type=${type}`);
  }
});

test('语义类：文本嗅探兜底与旧行为一致（[ERROR]/[WARN]/[INFO]/▶/Error:/Warning:/Traceback）', () => {
  assertEq(semanticClassOf(out('stdout', '[ERROR] 图片采集失败：xx')), 'log-error');
  assertEq(semanticClassOf(out('stdout', 'Error: boom')), 'log-error');
  assertEq(semanticClassOf(out('stdout', 'Traceback (most recent call last):')), 'log-error');
  assertEq(semanticClassOf(out('stdout', '[WARN] 低磁盘')), 'log-warning');
  assertEq(semanticClassOf(out('stdout', 'Warning: low disk')), 'log-warning');
  assertEq(semanticClassOf(out('stdout', '[INFO] 已保存')), 'log-system');
  assertEq(semanticClassOf(out('stdout', '▶ 运行中')), 'log-system');
  assertEq(semanticClassOf(out('stdout', 'hello')), 'log-stdout', '普通文本仍是 stdout');
});

test('语义类：图片与可折叠条目不因文本为空而误判', () => {
  const img = out('stdout', '', { image: 'data:image/png;base64,AAA' });
  assertEq(semanticClassOf(img), 'log-stdout', '图片条目按 type 着色');
  assertEq(isImage(img), true);
  assertEq(isImage(out('stdout', 'text')), false);
  const col = out('error', 'Traceback...', { collapsible: true });
  assertEq(isCollapsible(col), true);
  assertEq(isCollapsible(out('error', 'x')), false);
  assertEq(isCollapsible(img), false);
});

test('partial 尾行判定：未结束的行 open，完整行不 open', () => {
  assertEq(isOpenTail(out('stdout', 'prompt', { partial: true })), true);
  assertEq(isOpenTail(out('stdout', 'line\n', { partial: false })), false);
  assertEq(isOpenTail(out('stdout', 'line')), false);
});

test('两终端一致性：同一事件集逐项得到同一语义向量（class|collapsible|image|open）', () => {
  const events = [
    out('stdout', 'print 输出'),
    out('stderr', 'warning: x'),
    out('system', '已启动'),
    out('info', '已保存'),
    out('warning', '磁盘低'),
    out('error', 'Traceback (most recent call last):'),
    out('input', '>>> print(1)'),
    out('stdout', '', { image: 'data:image/png;base64,AA' }),
    out('error', 'Traceback...', { collapsible: true }),
    out('stdout', '正在写', { partial: true }),
  ];
  const want = [
    'log-stdout|false|false|false',
    'log-error|false|false|false',
    'log-system|false|false|false',
    'log-system|false|false|false',
    'log-warning|false|false|false',
    'log-error|false|false|false',
    'log-input|false|false|false',
    'log-stdout|false|true|false',
    'log-error|true|false|false',
    'log-stdout|false|false|true',
  ];
  // 两个终端各自的「判定函数」就是 semanticClassOf / isCollapsible / isImage / isOpenTail——
  // 对每个事件得到同一份语义向量，即两端渲染语义一致
  events.forEach((e, i) => {
    const semantic = [semanticClassOf(e), isCollapsible(e), isImage(e), isOpenTail(e)].join('|');
    assertEq(semantic, want[i], `事件 ${i}（${e.type}/${e.text}）`);
  });
});
