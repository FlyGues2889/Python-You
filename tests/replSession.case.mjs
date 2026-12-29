// REPL 通道会话状态回归：首次语句等子进程首个 `>>> ` 提示符；语句以回到 `>>> ` 为完成标志；
// Python 3.13+ 的 `... ` 续行提示只自动补一次空行；input() 哨兵进入等待输入并回显；
// 中断按是否等待输入决定是否补换行；中断/停止只作用于 repl 会话。
import { nativeApi } from '../src/utils/native';
import { nativePython } from '../src/utils/nativePython';
import { replRunner } from '../src/utils/pythonRunner';
import { test, assert, assertEq } from './harness.mjs';

const tick = (ms) => new Promise((r) => setTimeout(r, ms));

let captured = null;
const fedLines = [];
let interruptSession = null;
let interruptNudge = null;
nativeApi.available = () => true;
nativeApi.detectPython = async () => ({ available: true, version: '3.13.0', versions: [] });
nativeApi.onPythonEvent = (cb) => {
  captured = cb;
  return Promise.resolve(() => {});
};
nativeApi.materializeWorkspace = async () => 'C:/tmp/ws';
nativeApi.replStart = async () => {};
nativeApi.replInput = async (line) => {
  fedLines.push(line);
};
nativeApi.interruptPython = async (session, nudge) => {
  interruptSession = session;
  interruptNudge = nudge;
  return true;
};

await nativePython.detect();

const fire = (kind, text, partial = false) => captured({ session: 'repl', kind, text, partial });

test('首次语句等启动提示符，语句以回到 >>> 收尾（提示符分片也能识别）', async () => {
  const outs = [];
  let settled = false;
  const p = replRunner.runREPL('x = 1', (o) => outs.push(o)).then(() => {
    settled = true;
  });
  await tick(10);
  assertEq(fedLines.length, 0, '未收到启动提示符前不得发送语句');
  fire('stderr', '>>> ', false);
  await tick(10);
  assertEq(fedLines[0], 'x = 1', '就绪后发送语句');
  assertEq(replRunner.isRunning.value, true, '写入语句后仍在执行');
  assertEq(settled, false, '未收到提示符前不得结束');
  fire('stderr', '>', false);
  fire('stderr', '>> ', false);
  await tick(10);
  await p;
  assertEq(settled, true, '提示符到达后语句结束');
  assertEq(replRunner.isRunning.value, false, '结束后释放执行槽');
  assert(outs.some((o) => o.type === 'input' && o.text === '>>> x = 1'), '应有 >>> 回显');
});

test('Python 3.13 续行提示 ... 自动补一次空行提交', async () => {
  const p = replRunner.runREPL('for i in range(2): print(i)', () => {});
  await tick(10);
  const before = fedLines.length;
  fire('stderr', '..', false);
  fire('stderr', '. ', false);
  await tick(10);
  const afterFirst = fedLines.slice(before).filter((l) => l === '').length;
  assertEq(afterFirst, 1, '第一次 ... 提示补一个空行');
  fire('stderr', '... ', false);
  await tick(10);
  assertEq(fedLines.slice(before).filter((l) => l === '').length, 1, '同一条语句的后续续行提示不重复补');
  fire('stderr', '>>> ', false);
  await p;
});

test('input() 哨兵进入等待输入，喂入行回显并接在提示串后', async () => {
  const outs = [];
  const p = replRunner.runREPL('name = input()', (o) => outs.push(o));
  await tick(10);
  fire('stderr', '\x1e', true);
  fire('stdout', 'Name: ', true);
  await tick(10);
  assertEq(nativePython.replAwaitingInput.value, true, '哨兵后进入等待输入');
  assertEq(replRunner.awaitingInput.value, true, 'REPL 通道 awaitingInput 暴露等待状态');
  assert(outs.some((o) => o.type === 'stdout' && o.partial && o.text === 'Name: '), '提示串按未结束行送出');

  replRunner.submitRunInput('Bob');
  await tick(10);
  assertEq(nativePython.replAwaitingInput.value, false, '喂入后退出等待态');
  assertEq(fedLines.at(-1), 'Bob', '行写入 REPL stdin');
  const closed = outs.at(-1);
  assertEq(closed.text, 'Bob\n', '回显作为提示串所在行（自动补发的剩余部分）');
  assertEq(closed.partial, undefined, '回显闭合该行');

  fire('stderr', '>>> ', false);
  await p;
});

test('中断按等待输入决定是否补换行，并闭合未完成行', async () => {
  const outs = [];
  const p = replRunner.runREPL('name = input()', (o) => outs.push(o));
  await tick(10);
  fire('stderr', '\x1e', true);
  fire('stdout', 'Age: ', true);
  await tick(10);
  interruptSession = null;
  interruptNudge = null;
  await replRunner.interrupt();
  await tick(10);
  assertEq(interruptSession, 'repl', '中断投递给 repl 会话');
  assertEq(interruptNudge, true, '阻塞在 input() 时中断需补换行唤醒');
  assertEq(nativePython.replAwaitingInput.value, false, '中断后退出等待态');
  assert(
    outs.some((o) => o.type === 'stdout' && o.text === '\n' && !o.partial),
    '被取消的提示行应被换行闭合'
  );
  fire('stderr', 'KeyboardInterrupt', false);
  fire('stderr', '>>> ', false);
  await p;
});

test('非等待输入时中断不补换行', async () => {
  const p = replRunner.runREPL('while True: pass', () => {});
  await tick(10);
  interruptNudge = null;
  await replRunner.interrupt();
  assertEq(interruptNudge, false, '纯计算中断不写 stdin');
  fire('stderr', '>>> ', false);
  await p;
});
