// 引擎不可用时必须如实报错：不自动切到演示模式，也不伪造成功。
// 三个入口（脚本 / REPL / 包安装）共用同一套裁决。
import { ExecutionOrchestrator } from '../src/engine/orchestrator';
import { test, assert, assertEq } from './harness.mjs';

const makeOrchestrator = () => {
  let demoUsed = 0;
  const pyodide = {
    ready: false,
    loading: false,
    lastError: 'network down',
    pythonVersion: '',
    capabilities: { streaming: true, images: true, stdin: true, replStdin: false, interrupt: 'worker-reset', valueEcho: 'string' },
    init: async () => false,
    stop: async () => {},
  };
  const native = {
    runActive: false,
    capabilities: { streaming: true, images: true, stdin: true, replStdin: true, interrupt: 'process', valueEcho: 'repr' },
    available: async () => false,
  };
  const demo = {
    capabilities: { streaming: false, images: false, stdin: false, replStdin: false, interrupt: 'none', valueEcho: 'string' },
    runScript: async () => {
      demoUsed += 1;
      return { success: true, durationMs: 0 };
    },
    runStatement: async () => {
      demoUsed += 1;
      return 'demo';
    },
    loadPackage: async () => {
      demoUsed += 1;
      return true;
    },
  };
  return { orch: new ExecutionOrchestrator(native, pyodide, demo), demoUsed: () => demoUsed };
};

const hasEngineError = (outs) =>
  outs.some((o) => o.type === 'error' && o.text.includes('没有可用的 Python 引擎'));

test('无引擎：脚本运行如实失败（engineUnavailable），不落到演示引擎', async () => {
  const { orch, demoUsed } = makeOrchestrator();
  const outs = [];
  const result = await orch.runCode('print(1)', [], (o) => outs.push(o));
  assertEq(result.success, false, '无引擎时不得报告成功');
  assertEq(result.failureKind, 'engineUnavailable', '失败类别应为 engineUnavailable');
  assert(hasEngineError(outs), '应输出无可用引擎的错误说明');
  assert(outs.some((o) => o.text.includes('network down')), '应带上 Pyodide 的失败原因');
  assertEq(demoUsed(), 0, '不得自动调用演示引擎');
});

test('无引擎：REPL 语句不执行，输出错误说明', async () => {
  const { orch, demoUsed } = makeOrchestrator();
  const outs = [];
  const value = await orch.runREPL('1 + 1', (o) => outs.push(o));
  assertEq(value, undefined, '无引擎时 REPL 不应返回值');
  assert(hasEngineError(outs), '应输出无可用引擎的错误说明');
  assertEq(demoUsed(), 0, '不得自动调用演示引擎');
});

test('无引擎：包安装失败并说明原因，不登记假安装', async () => {
  const { orch, demoUsed } = makeOrchestrator();
  const outs = [];
  const ok = await orch.loadPackage('requests', (o) => outs.push(o));
  assertEq(ok, false, '无引擎时安装必须失败');
  assert(hasEngineError(outs), '应输出无可用引擎的错误说明');
  assertEq(demoUsed(), 0, '不得自动调用演示引擎');
});

test('显式演示：只有 forceDemo 才使用演示引擎', async () => {
  const { orch, demoUsed } = makeOrchestrator();
  const result = await orch.runCode('print(1)', [], () => {}, true);
  assertEq(result.success, true, '显式演示应走演示引擎');
  assertEq(demoUsed(), 1, '演示引擎只应被显式调用一次');
});
