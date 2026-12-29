// 并发闸门回归：工作区通道与 REPL 通道各自单执行槽、互不阻塞；
// 同一通道内再入默认拒绝（busy + interrupted），不静默覆盖监听器。
// native 事件是对象形态 {session, kind, text, partial}；nativeApi 是可变对象，测试里桩住方法。
import { nativeApi } from '../src/utils/native';
import { nativePython } from '../src/utils/nativePython';
import { pythonRunner, replRunner } from '../src/utils/pythonRunner';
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

// run / repl 会话事件投递（对象形态）
const fire = (kind, text, partial = false) => captured({ session: 'run', kind, text, partial });
const fireRepl = (kind, text, partial = false) => captured({ session: 'repl', kind, text, partial });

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

test('通道独立：工作区脚本运行中 REPL 语句照常执行', async () => {
  const p1 = pythonRunner.runCode('print(1)', [], () => {});
  await tick(10);
  let replSettled = false;
  const pRepl = replRunner.runREPL('1 + 1', () => {}).then(() => {
    replSettled = true;
  });
  await tick(10);
  // 首次启动：子进程先打印首个 `>>> ` 提示符，之后才发语句
  fireRepl('stderr', '>>> ', false);
  await tick(10);
  assertEq(replRunner.isRunning.value, true, 'REPL 正在执行');
  assertEq(pythonRunner.isRunning.value, true, '工作区运行未被影响');
  releaseRepl();
  await tick(10);
  fireRepl('stderr', '>>> ', false);
  await tick(10);
  assertEq(replSettled, true, 'REPL 语句独立收尾');
  fire('done', '0');
  await p1;
});

test('通道独立：REPL 运行中仍可运行工作区文件', async () => {
  let replDone = false;
  const pRepl = replRunner.runREPL('while True: pass', () => {}).then(() => {
    replDone = true;
  });
  await tick(10);
  assertEq(replRunner.isRunning.value, true, 'REPL 正在执行');
  const pRun = pythonRunner.runCode('print(9)', [], () => {});
  await tick(10);
  assertEq(pythonRunner.isRunning.value, true, '工作区运行已启动');
  fire('done', '0');
  const r = await pRun;
  assertEq(r.success, true, '工作区运行不应被 REPL 挡住');
  assertEq(r.busy, undefined, '不应返回 busy');
  assertEq(replDone, false, '工作区运行结束不影响 REPL');
  releaseRepl();
  await tick(10);
  fireRepl('stderr', '>>> ', false);
  await pRepl;
  assertEq(replDone, true, 'REPL 语句独立收尾');
});

test('REPL 通道内并发语句仍被拒（runnerBusy）', async () => {
  const outs = [];
  const p = replRunner.runREPL('a = 1', () => {});
  await tick(10);
  const v = await replRunner.runREPL('b = 2', (o) => outs.push(o));
  assertEq(v, undefined, 'REPL 通道忙时应拒发');
  assert(
    outs.some((o) => o.type === 'system' && o.text.includes('已有程序在运行')),
    '应提示已有程序在运行'
  );
  releaseRepl();
  await tick(10);
  fireRepl('stderr', '>>> ', false);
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
