// 提示词 4 并发闸门回归（提示词 5 门面改为编排层后的等价重写）：
// 单执行槽，在飞操作默认拒绝（busy + interrupted），不静默覆盖监听器。
// native 事件是对象形态 {session, kind, text, partial}；nativeApi 是可变对象，测试里桩住方法。
import { nativeApi } from '../src/utils/native';
import { nativePython } from '../src/utils/nativePython';
import { pythonRunner } from '../src/utils/pythonRunner';
import { test, assert, assertEq } from './harness.mjs';

const tick = (ms) => new Promise((r) => setTimeout(r, ms));

let captured = null;
let releaseRepl = null;
nativeApi.available = () => true;
nativeApi.detectPython = async () => ({ available: true, version: '3.12.0', versions: [] });
nativeApi.onPythonEvent = (cb) => {
  captured = cb;
  return Promise.resolve(() => {});
};
nativeApi.materializeWorkspace = async () => 'C:/tmp/ws';
nativeApi.runPython = async () => {};
nativeApi.replStart = async () => {};
nativeApi.replInput = () =>
  new Promise((r) => {
    releaseRepl = r;
  });

// 让本机引擎判定为可用（detect 结果缓存一次即可；supported 直接走 nativeApi.available()）
await nativePython.detect();

// run 会话事件投递（对象形态）
const fire = (kind, text, partial = false) => captured({ session: 'run', kind, text, partial });

test('并发闸门：脚本运行中二次 runCode 被拒（busy）', async () => {
  const p1 = pythonRunner.runCode('print(1)', [], () => {});
  await tick(10);
  const r2 = await pythonRunner.runCode('print(2)', [], () => {});
  assertEq(r2.busy, true, '重入应返回 busy');
  assertEq(r2.failureKind, 'interrupted', 'busy 拒绝的失败类别应为 interrupted');
  fire('done', '0');
  const r1 = await p1;
  assertEq(r1.success, true, '首运行在收到 done 后应成功结算');
});

test('并发闸门：脚本运行中 runREPL 拒发（返回 undefined）', async () => {
  const p1 = pythonRunner.runCode('print(1)', [], () => {});
  await tick(10);
  const v = await pythonRunner.runREPL('1 + 1', () => {});
  assertEq(v, undefined, '运行中 REPL 语句应拒发');
  fire('done', '0');
  await p1;
});

test('并发闸门：REPL 在飞时 runCode 被拒（同一执行槽）', async () => {
  const p = pythonRunner.runREPL('1 + 1', () => {});
  await tick(10);
  const r = await pythonRunner.runCode('print(9)', [], () => {});
  assertEq(r.busy, true, 'REPL 在飞时 runCode 应被拒');
  releaseRepl();
  await p;
});

test('演示引擎：不支持语句诚实失败（unsupportedSyntax）', async () => {
  const outs = [];
  const r = await pythonRunner.runCode('import numpy as np', [], (o) => outs.push(o), true);
  assertEq(r.success, false, '演示引擎不得伪造成功');
  assertEq(r.failureKind, 'unsupportedSyntax', '失败类别应为 unsupportedSyntax');
  assert(
    outs.some((o) => o.type === 'warning' && o.text.includes('无法由演示引擎执行')),
    '应输出诚实警告'
  );
});

test('native 重入：nativePython 层单槽，重入直接 busy', async () => {
  nativePython.listenerRegistered = false; // 重新捕获回调（跨用例重置）
  const p1 = nativePython.runCode('print(1)', [], () => {}, null);
  await tick(10);
  const r2 = await nativePython.runCode('print(2)', [], () => {}, null);
  assertEq(r2.busy, true, 'nativePython 层重入应 busy');
  assertEq(r2.failureKind, 'interrupted', '失败类别应为 interrupted');
  fire('done', '0');
  const r1 = await p1;
  assertEq(r1.success, true, '首运行应成功结算');
});

test('native 失败归类：error 事件 → exception', async () => {
  const p = nativePython.runCode('boom', [], () => {}, null);
  await tick(10);
  fire('error', 'Traceback (most recent call last):\nZeroDivisionError');
  const r = await p;
  assertEq(r.success, false, '失败运行 success=false');
  assertEq(r.failureKind, 'exception', 'error 事件应归为 exception');
});
