// 提示词 5 注册表（engine/orchestrator pick）与演示行为迁移对照：
// 演示解释器从 pythonRunner 搬进 demo 后端后，输出序列与 success 语义必须与迁移前一致。
import { nativeApi } from '../src/utils/native';
import { nativePython } from '../src/utils/nativePython';
import { pythonRunner } from '../src/utils/pythonRunner';
import { test, assert, assertEq, assertDeepEq } from './harness.mjs';

test('注册表 pick：forceDemo 恒选 demo', async () => {
  const backend = await pythonRunner.pick(true);
  assertEq(backend.id, 'demo', 'forceDemo 必须选演示引擎');
});

test('注册表 pick：本机可用时选 native（桩住 nativeApi.available 与 detect）', async () => {
  nativeApi.available = () => true;
  nativeApi.detectPython = async () => ({ available: true, version: '3.12.0', versions: [] });
  await nativePython.detect();
  const backend = await pythonRunner.pick(false);
  assertEq(backend.id, 'native', '本机可用时应优先本机引擎');
});

test('注册表 pick：本机不可用且 Pyodide 未就绪 → null（不再自动回退演示）', async () => {
  nativeApi.available = () => false;
  nativeApi.detectPython = async () => ({ available: false, version: '', versions: [] });
  nativePython.detected = null; // 清掉 detect 缓存，重新按桩结果判定
  await nativePython.detect();
  const backend = await pythonRunner.pick(false);
  assertEq(backend, null, '本机不可用且 Pyodide 未就绪时不得自动回退演示引擎');
});

// ---- 演示行为对照（全部 forceDemo，不触碰本机/Pyodide） ----

test('演示脚本（支持语句）：输出序列与 success 语义迁移前后一致', async () => {
  const outs = [];
  const r = await pythonRunner.runCode('print(1)', [], (o) => outs.push(o), true);
  assertEq(r.success, true, '支持语句应成功');
  const seq = outs.map((o) => ({ type: o.type, text: o.text }));
  assertDeepEq(seq, [
    { type: 'info', text: '[演示模式] 正在以演示引擎执行（非真实 Python 运行）...' },
    { type: 'stdout', text: '1' },
    { type: 'system', text: '[演示模式] 演示引擎执行结束（非真实 Python 运行，结果仅供演示）。' },
  ], '演示脚本输出序列与迁移前不一致');
});

test('演示脚本（不支持语句）：诚实警告 + failureKind=unsupportedSyntax，不伪造成功', async () => {
  const outs = [];
  const r = await pythonRunner.runCode('import numpy as np', [], (o) => outs.push(o), true);
  assertEq(r.success, false, '不支持语句不得伪造成功');
  assertEq(r.failureKind, 'unsupportedSyntax', '失败类别应为 unsupportedSyntax');
  assert(
    outs.some((o) => o.type === 'warning' && o.text.includes('无法由演示引擎执行')),
    '应输出包含「无法由演示引擎执行」的警告'
  );
});

test('演示 REPL：统一 >>> 回显 + 值输出 + 返回表达式值', async () => {
  const outs = [];
  const v = await pythonRunner.runREPL('1 + 1', (o) => outs.push(o), true);
  assertEq(v, 2, '表达式值应返回');
  const seq = outs.map((o) => ({ type: o.type, text: o.text }));
  assertDeepEq(seq, [
    { type: 'input', text: '>>> 1 + 1' },
    { type: 'stdout', text: '2' },
  ], '演示 REPL 输出序列不一致');
});

test('演示 REPL print：回显 + 输出，返回 None（不伪造返回值）', async () => {
  const outs = [];
  const v = await pythonRunner.runREPL('print("hi")', (o) => outs.push(o), true);
  assertEq(v, null, 'print() 返回 None');
  const seq = outs.map((o) => ({ type: o.type, text: o.text }));
  assertDeepEq(seq, [
    { type: 'input', text: '>>> print("hi")' },
    { type: 'stdout', text: 'hi' },
  ], '演示 REPL print 输出序列不一致');
});

test('演示包操作：loadPackage 只登记不安装；uninstall 只移出记录；scan 返回 null', async () => {
  const outs = [];
  const ok = await pythonRunner.loadPackage('requests', (o) => outs.push(o), undefined, true);
  assertEq(ok, true, '演示引擎 loadPackage 应返回 true（仅登记）');
  assert(
    outs.some((o) => o.type === 'system' && o.text.includes('仅登记记录')),
    '应输出「仅登记记录」说明'
  );

  const u = await pythonRunner.uninstallPackage('requests', (o) => outs.push(o));
  assertEq(u, 'list-only', '非本机引擎卸载只能移出记录');
  assert(
    outs.some((o) => o.type === 'system' && o.text.includes('移出已安装列表')),
    '应输出「仅移出本应用记录」说明'
  );

  const scanned = await pythonRunner.scanInstalledPackages();
  assertEq(scanned, null, '非本机引擎无法枚举已装包，返回 null');
});
