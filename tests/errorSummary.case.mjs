// errorSummary.ts：traceback → 面向初学者的错误摘要（FR-4.5），以及本机引擎的 stderr 汇流。
// 摘要判定不得依赖 \r\n（B1）：行尾可能是 CRLF，也可能只剩一个裸 \r。
import { createStderrSink, emitError, extractErrorSummary } from '../src/utils/errorSummary';
import { t } from '../src/utils/i18n';
import { test, note, assert, assertEq, assertDeepEq } from './harness.mjs';

const TB = [
  'Traceback (most recent call last):',
  '  File "main.py", line 3, in <module>',
  '    1/0',
  'ZeroDivisionError: division by zero',
].join('\n');

test('摘要：标准 traceback 取异常名、消息与最近的文件行号', () => {
  assertEq(extractErrorSummary(TB), 'ZeroDivisionError：division by zero（main.py 第 3 行）');
});

test('摘要：CRLF 与「末行只剩裸 \\r」都能提取（B1）', () => {
  assertEq(extractErrorSummary(TB.replace(/\n/g, '\r\n')), 'ZeroDivisionError：division by zero（main.py 第 3 行）');
  assertEq(extractErrorSummary(`${TB}\r`), 'ZeroDivisionError：division by zero（main.py 第 3 行）');
  assertEq(extractErrorSummary(TB.replace(/\n/g, '\r\n') + '\r'), 'ZeroDivisionError：division by zero（main.py 第 3 行）');
});

test('摘要：模块前缀异常名整体保留', () => {
  const text = 'Traceback (most recent call last):\n  File "a/b/main.py", line 9, in <module>\n    json.loads(x)\njson.decoder.JSONDecodeError: Expecting value';
  assertEq(extractErrorSummary(text), 'json.decoder.JSONDecodeError：Expecting value（main.py 第 9 行）');
});

test('摘要：Windows 路径与 <stdin> 的文件名只取末段', () => {
  const win = 'Traceback (most recent call last):\n  File "C:\\Users\\x\\main.py", line 10, in <module>\nKeyboardInterrupt';
  assertEq(extractErrorSummary(win), 'KeyboardInterrupt（main.py 第 10 行）');
  const stdin = "Traceback (most recent call last):\n  File \"<stdin>\", line 1, in <module>\nNameError: name 'x' is not defined";
  assertEq(extractErrorSummary(stdin), "NameError：name 'x' is not defined（<stdin> 第 1 行）");
});

test('摘要：注入代码与解释器内部帧不参与定位，取真正出错的用户帧', () => {
  const text = [
    'Traceback (most recent call last):',
    '  File "<stdin>", line 1, in <module>',
    '    y = input(\'Again: \')',
    '  File "<string>", line 14, in _py_input',
    '    return _py_builtin_input(str(prompt))',
    '  File "<frozen codecs>", line 322, in decode',
    'KeyboardInterrupt',
  ].join('\n');
  assertEq(extractErrorSummary(text), 'KeyboardInterrupt（<stdin> 第 1 行）');
});

test('摘要：消息里再出现冒号时按第一个冒号切分', () => {
  assertEq(extractErrorSummary('File "<stdin>", line 1\nValueError: bad: value'), 'ValueError：bad: value（<stdin> 第 1 行）');
});

test('摘要：裸异常名必须带 traceback 结构才认，否则返回 null', () => {
  assertEq(extractErrorSummary('KeyboardInterrupt'), null, '没有 File 行的裸异常名不当异常');
  assertEq(extractErrorSummary('Traceback (most recent call last):\n  File "main.py", line 4, in <module>\nSystemExit'), 'SystemExit（main.py 第 4 行）');
});

test('摘要：不是 traceback 的普通输出返回 null', () => {
  assertEq(extractErrorSummary('hello world'), null);
  assertEq(extractErrorSummary(''), null);
  assertEq(extractErrorSummary('some var: value'), null, '小写开头的普通文本不算异常');
  assertEq(extractErrorSummary('Traceback (most recent call last):\n  File "a.py", line 1, in <module>\n    x'), null, '只有 File 行没有异常行');
});

test('摘要：异常名可以不以 Error 结尾，也可以不带消息', () => {
  assertEq(extractErrorSummary('File "a.py", line 2\nStopIteration'), 'StopIteration（a.py 第 2 行）');
  assertEq(extractErrorSummary('File "a.py", line 2\nValueError: bad'), 'ValueError：bad（a.py 第 2 行）');
});

test('摘要：链式异常取最后一个（最贴近用户的那条）', () => {
  const chained = [
    'Traceback (most recent call last):',
    '  File "a.py", line 1, in <module>',
    'ValueError: first',
    '',
    'During handling of the above exception, another exception occurred:',
    '',
    'Traceback (most recent call last):',
    '  File "b.py", line 7, in run',
    'TypeError: second',
  ].join('\n');
  assertEq(extractErrorSummary(chained), 'TypeError：second（b.py 第 7 行）');
});

test('摘要：单独 \\r 换行不受支持（已知边界）', () => {
  note('extractErrorSummary 按 /\\r?\\n/ 切行：旧 Mac 的单独 \\r 换行不拆分，摘要会丢失');
  assertEq(extractErrorSummary(TB.split('\n').join('\r')), null);
});

/* ---------- emitError ---------- */

test('emitError：摘要置顶 + 完整 traceback 作为可折叠详情', () => {
  const outs = [];
  emitError((o) => outs.push(o), TB);
  assertEq(outs.length, 2);
  assertEq(outs[0].type, 'error');
  assert(outs[0].text.startsWith(t('errorSummaryPrefix')), `摘要行应以「${t('errorSummaryPrefix')}」开头，实际：${outs[0].text}`);
  assert(outs[0].text.includes('ZeroDivisionError：division by zero（main.py 第 3 行）'));
  assertEq(outs[1].collapsible, true);
  assertEq(outs[1].text, TB);
});

test('emitError：提取不出摘要时只输出原文一条', () => {
  const outs = [];
  emitError((o) => outs.push(o), 'plain message');
  assertEq(outs.length, 1);
  assertEq(outs[0].text, 'plain message');
  assertEq(!!outs[0].collapsible, false);
});

/* ---------- createStderrSink ---------- */

test('stderr 汇流：普通行逐行直出，未结束的行带 partial', () => {
  const outs = [];
  const sink = createStderrSink((o) => outs.push(o));
  sink.push('warning: x');
  sink.push('abc', true);
  assertDeepEq(outs.map((o) => [o.type, o.text, o.partial ?? false]), [
    ['stderr', 'warning: x\n', false],
    ['stderr', 'abc', true],
  ]);
  note('createStderrSink.push(text, partial)：partial=false 时追加换行，partial=true 时标明未结束行');
});

test('stderr 汇流：traceback 攒完整段再输出，摘要在前、详情在后', () => {
  const outs = [];
  const sink = createStderrSink((o) => outs.push(o));
  sink.push('Traceback (most recent call last):');
  sink.push('  File "main.py", line 3, in <module>');
  sink.push('    1/0');
  assertEq(outs.length, 0, '异常行到齐前不输出');
  sink.push('ZeroDivisionError: division by zero');
  assertEq(outs.length, 2, '能提取摘要时自动 flush');
  assert(outs[0].text.includes('ZeroDivisionError：division by zero（main.py 第 3 行）'));
  assertEq(outs[1].collapsible, true);
  assertEq(outs[1].text, 'Traceback (most recent call last):\n  File "main.py", line 3, in <module>\n    1/0\nZeroDivisionError: division by zero');
});

test('stderr 汇流：半截的异常行不提前 flush（不给重复输出）', () => {
  const outs = [];
  const sink = createStderrSink((o) => outs.push(o));
  sink.push('Traceback (most recent call last):');
  sink.push('ZeroDivision', true);
  assertEq(outs.length, 0, 'partial 片段不判定摘要');
  sink.push('Error: division by zero');
  assertEq(outs.length, 2);
  assert(outs[1].text.endsWith('ZeroDivisionError: division by zero'));
});

test('stderr 汇流：flush 前无异常行时整段原文输出，flush 后恢复逐行直出', () => {
  const outs = [];
  const sink = createStderrSink((o) => outs.push(o));
  sink.push('Traceback (most recent call last):');
  sink.push('  File "main.py", line 1, in <module>');
  assertEq(outs.length, 0);
  sink.flush();
  assertEq(outs.length, 1, '没有异常行时只输出一条原文');
  assertEq(outs[0].text, 'Traceback (most recent call last):\n  File "main.py", line 1, in <module>');
  sink.push('later line');
  assertEq(outs.length, 2);
  assertEq(outs[1].text, 'later line\n');
});

test('stderr 汇流：空 buffer 的 flush 不产生输出', () => {
  const outs = [];
  const sink = createStderrSink((o) => outs.push(o));
  sink.flush();
  assertEq(outs.length, 0);
});

/* ---------- stripPrompt：REPL 提示符与 traceback 首行粘连（B4 回归） ---------- */

test('stripPrompt：粘连形态「>>> Traceback…」剥提示符后仍出摘要 + 可折叠，折叠块无残留提示符', () => {
  const outs = [];
  const sink = createStderrSink((o) => outs.push(o));
  sink.push('>>> Traceback (most recent call last):');
  sink.push('  File "main.py", line 3, in <module>');
  sink.push('ZeroDivisionError: division by zero');
  assertEq(outs.length, 2, '应产出「摘要 + 可折叠」两条');
  assert(outs[0].text.startsWith(t('errorSummaryPrefix')), `摘要行应以「${t('errorSummaryPrefix')}」开头，实际：${outs[0].text}`);
  assert(outs[0].text.includes('ZeroDivisionError：division by zero（main.py 第 3 行）'));
  assertEq(outs[1].collapsible, true);
  assert(!outs[1].text.includes('>>>'), '折叠详情里不得残留 REPL 提示符');
  assert(outs[1].text.startsWith('Traceback (most recent call last):'));
});

test('stripPrompt：doctest 风格的「>>> print(1)」不被改写', () => {
  const outs = [];
  const sink = createStderrSink((o) => outs.push(o));
  sink.push('>>> print(1)');
  assertEq(outs.length, 1);
  assertEq(outs[0].type, 'stderr');
  assertEq(outs[0].text, '>>> print(1)\n', '普通 stderr 逐行直出，提示符原样保留');
});

test('stripPrompt：提示符后不是 traceback 时原样保留（守卫不误伤）', () => {
  const outs = [];
  const sink = createStderrSink((o) => outs.push(o));
  sink.push('>>> hello world');
  assertEq(outs.length, 1);
  assertEq(outs[0].type, 'stderr');
  assertEq(outs[0].text, '>>> hello world\n', '提示符后跟普通文本时不得剥前缀');
  sink.push('...     x = 1');
  assertEq(outs.length, 2);
  assertEq(outs[1].text, '...     x = 1\n', '续行提示符后的普通文本同样保留');
});

test('stripPrompt：真实 traceback 不因过滤而丢失摘要（无提示符的对照）', () => {
  const outs = [];
  const sink = createStderrSink((o) => outs.push(o));
  sink.push('Traceback (most recent call last):');
  sink.push('  File "main.py", line 3, in <module>');
  sink.push('ZeroDivisionError: division by zero');
  assertEq(outs.length, 2);
  assert(outs[0].text.includes('ZeroDivisionError：division by zero（main.py 第 3 行）'));
  assertEq(outs[1].text, 'Traceback (most recent call last):\n  File "main.py", line 3, in <module>\nZeroDivisionError: division by zero');
});
