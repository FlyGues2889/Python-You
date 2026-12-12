// warmup.case.mjs：warmUpPyodide 预热门控——本机可用/已就绪时跳过，本机不可用时后台初始化，
// 连续调用（首个已完成）不重复初始化。桩住三个后端的最小面，直接测 ExecutionOrchestrator。
import { test, assert, assertEq } from './harness.mjs';
import { ExecutionOrchestrator } from '../src/engine/orchestrator';

const tick = (ms) => new Promise((r) => setTimeout(r, ms));

const make = (nativeOk, ready = false) => {
  let inits = 0;
  let readyState = ready;
  const pyodide = {
    get ready() {
      return readyState;
    },
    loading: false,
    capabilities: { interrupt: 'worker-reset' },
    init: async () => {
      inits += 1;
      readyState = true;
      return true;
    },
  };
  const native = {
    capabilities: { interrupt: 'process' },
    available: async () => nativeOk,
  };
  const demo = { capabilities: { interrupt: 'none' } };
  const orch = new ExecutionOrchestrator(native, pyodide, demo);
  return { orch, inits: () => inits };
};

test('预热：本机 Python 可用时不加载 Pyodide', async () => {
  const { orch, inits } = make(true);
  orch.warmUpPyodide();
  await tick(20);
  assertEq(inits(), 0, '本机可用时不得预热 Pyodide');
});

test('预热：本机不可用时后台初始化一次', async () => {
  const { orch, inits } = make(false);
  orch.warmUpPyodide();
  await tick(20);
  assertEq(inits(), 1, '本机不可用时应预热一次');
});

test('预热：已就绪时不重复初始化', async () => {
  const { orch, inits } = make(false, true);
  orch.warmUpPyodide();
  await tick(20);
  assertEq(inits(), 0, '已就绪时不得重复初始化');
});

test('预热：连续调用只初始化一次', async () => {
  const { orch, inits } = make(false);
  orch.warmUpPyodide();
  await tick(20);
  orch.warmUpPyodide();
  await tick(20);
  assertEq(inits(), 1, '首次完成后再次调用不应重复初始化');
});
