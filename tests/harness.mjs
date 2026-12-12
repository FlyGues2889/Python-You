// 极简测试夹具：用例文件只 import 这里的 test/assert*，跑完打印 TAP 风格结果并设置退出码。
// 不依赖任何 npm 包，也不依赖浏览器 / Tauri。
import { isDeepStrictEqual } from 'node:util';

let count = 0;
let passed = 0;
let failed = 0;
const failures = [];
let chain = Promise.resolve();

/** 值的可读表示：字符串用 JSON 转义（\r\n 可见），其余用 util 的深比较表示 */
export const show = (v) => {
  if (typeof v === 'string') return JSON.stringify(v);
  if (typeof v === 'undefined') return 'undefined';
  try {
    return JSON.stringify(v) ?? String(v);
  } catch {
    return String(v);
  }
};

const runOne = async (name, fn) => {
  count++;
  try {
    await fn();
    passed++;
    console.log(`ok ${count} - ${name}`);
  } catch (err) {
    failed++;
    failures.push({ name, err });
    console.log(`not ok ${count} - ${name}`);
    const detail = (err && err.stack) || String(err);
    for (const line of String(detail).split('\n')) console.log(`  ${line}`);
  }
};

export function test(name, fn) {
  chain = chain.then(() => runOne(name, fn));
}

/** 只报告不断言：用于记录「现状如此 / 已知分歧」，不参与通过判定 */
export function note(msg) {
  console.log(`# note - ${msg}`);
}

export function assert(cond, msg = '断言失败') {
  if (!cond) throw new Error(msg);
}

export function assertEq(actual, expected, msg = 'assertEq') {
  if (!Object.is(actual, expected)) {
    throw new Error(`${msg}\n    期望: ${show(expected)}\n    实际: ${show(actual)}`);
  }
}

export function assertDeepEq(actual, expected, msg = 'assertDeepEq') {
  if (!isDeepStrictEqual(actual, expected)) {
    throw new Error(`${msg}\n    期望: ${show(expected)}\n    实际: ${show(actual)}`);
  }
}

process.on('beforeExit', () => {
  console.log(`# tests ${count} pass ${passed} fail ${failed}`);
  if (failed > 0) {
    console.log(`# 失败用例：${failures.map((f) => f.name).join(' | ')}`);
    process.exitCode = 1;
  }
});
