// 演示引擎求值器：只能执行明确支持的表达式子集；不支持与运行错误必须区分并如实抛出。
// 生产 CSP 无 unsafe-eval，因此实现不得依赖 eval / new Function。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  DemoEvaluator,
  DemoRuntimeError,
  DemoUnsupportedError,
  createDemoBuiltins,
  pyStr,
} from '../src/engine/backends/demoExpr';
import { test, assert, assertEq, assertDeepEq } from './harness.mjs';

const root = process.env.PYSTUDIO_ROOT || path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const evalExpr = (source, scope = {}) => new DemoEvaluator(scope).evaluate(source);

const throwsKind = (fn, kind, msg) => {
  try {
    fn();
  } catch (error) {
    assert(error instanceof kind, `${msg}（实际抛出 ${error?.name}: ${error?.message}）`);
    return;
  }
  throw new Error(`${msg}（没有抛错）`);
};

test('演示求值：四则运算与优先级', () => {
  assertEq(evalExpr('2 + 3 * 4'), 14);
  assertEq(evalExpr('(2 + 3) * 4'), 20);
  assertEq(evalExpr('-2 ** 2'), -4);
  assertEq(evalExpr('7 // 2'), 3);
  assertEq(evalExpr('7 % 3'), 1);
  assertEq(evalExpr('2 ** 10'), 1024);
  assertEq(pyStr(evalExpr('4 / 2')), '2.0', '除法结果必须保留 Python 浮点语义');
});

test('演示求值：比较 / 逻辑 / 成员运算', () => {
  assertEq(evalExpr('1 < 2 <= 3'), true);
  assertEq(evalExpr('not False and True'), true);
  assertEq(evalExpr('0 or "fallback"'), 'fallback');
  assertEq(evalExpr('"bc" in "abcd"'), true);
  assertEq(evalExpr('1 not in [2, 3]'), true);
});

test('演示求值：字符串 / 列表 / 字典方法', () => {
  assertEq(evalExpr('"  Hi ".strip().upper()'), 'HI');
  assertDeepEq(evalExpr('"a,b,c".split(",")'), ['a', 'b', 'c']);
  assertDeepEq(evalExpr('sorted([3, 1, 2])'), [1, 2, 3]);
  assertEq(evalExpr('{"a": 1}.get("b", 0)'), 0);
  assertEq(evalExpr('{"a": 1}["a"]'), 1);
});

test('演示求值：切片与索引', () => {
  assertDeepEq(evalExpr('[1, 2, 3, 4][1:3]'), [2, 3]);
  assertEq(evalExpr('"abcdef"[1:4]'), 'bcd');
  assertEq(evalExpr('[1, 2, 3][-1]'), 3);
  throwsKind(() => evalExpr('"abcdef"[::-1]'), DemoUnsupportedError, '非 1 步长切片应如实报告不支持');
});

test('演示求值：f-string 与内建函数', () => {
  const scope = { name: 'Ada', items: [1, 2, 3] };
  assertEq(evalExpr('f"{name} has {len(items)} items"', scope), 'Ada has 3 items');
  assertEq(evalExpr('f"{4 / 2}"'), '2.0');
  assertEq(evalExpr('f"{0.5:.2f}"'), '0.50');
  assertEq(evalExpr('round(2.5)'), 2, 'round 使用银行家舍入');
  assertDeepEq(evalExpr('list(range(3))'), [0, 1, 2]);
  assertEq(evalExpr('max(3, 1, 2)'), 3);
});

test('演示求值：print 写入输出，返回 None', () => {
  const writes = [];
  const evaluator = new DemoEvaluator({}, createDemoBuiltins({ write: (text) => writes.push(text) }));
  assertEq(evaluator.evaluate('print("a", 1)'), null);
  assertDeepEq(writes, ['a 1']);
});

test('演示求值：运行错误与语法不支持分开报告', () => {
  throwsKind(() => evalExpr('1 / 0'), DemoRuntimeError, '除零应作为运行错误');
  throwsKind(() => evalExpr('missing_name + 1'), DemoRuntimeError, '未定义名应作为运行错误');
  throwsKind(() => evalExpr('[x for x in range(3)]'), DemoUnsupportedError, '推导式应如实报告不支持');
  throwsKind(() => evalExpr('lambda x: x'), DemoUnsupportedError, 'lambda 应如实报告不支持');
});

test('演示引擎源码不依赖 eval / new Function（生产 CSP 无 unsafe-eval）', () => {
  for (const file of ['demo.ts', 'demoExpr.ts']) {
    const source = fs.readFileSync(path.join(root, 'src', 'engine', 'backends', file), 'utf8');
    assert(!/new\s+Function\s*\(/.test(source), `${file} 不得使用 new Function`);
    assert(!/(^|[^\w$.])eval\s*\(/.test(source), `${file} 不得使用 eval(`);
  }
});
