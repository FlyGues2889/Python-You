// 网页端与桌面端共用同一份判分实现：网页入口挂载同一个 App.vue，
// 不再维护 docs/app.js 里的第二套 gradeOutput。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { gradeOutput, normalizeLines } from '../src/utils/quizGrader';
import { test, note, assert, assertEq, assertDeepEq } from './harness.mjs';

const root = process.env.PYSTUDIO_ROOT || path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const webMain = fs.readFileSync(path.join(root, 'web', 'main.ts'), 'utf8');
assert(webMain.includes("from '../src/App.vue'"), '网页入口应挂载共享的 App.vue');
assert(!fs.existsSync(path.join(root, 'docs', 'app.js')), '不应再保留网页端独立 app.js');
assert(fs.existsSync(path.join(root, 'docs', 'index.html')), 'docs/ 应包含网页端构建产物');

/* ---------- 用例（与桌面端教程/测验判分保持一致） ---------- */
const CASES = [
  ['exact 单行命中', ['a\n'], 'a', true],
  ['exact 单行不命中', ['a\n'], 'b', false],
  ['exact 多行命中（含空行与 CRLF）', ['a\r\n\r\n  b \r\n'], 'a\nb', true],
  ['exact 行序不同', ['b\na'], 'a\nb', false],
  ['exact 行数不同', ['a\nb'], 'a', false],
  ['exact 多段流式输出', ['1\n', '\n', '2\n'], '1\n2', true],
  ['exact 中文与空格', ['你好\n  世界  '], '你好\n世界', true],
  ['exact 两边都为空', ['\n  \n'], '', true],
  ['include 顺序命中（夹杂其他行）', ['head\nalpha\nmid\nbeta\ntail'], { mode: 'include', lines: ['alpha', 'beta'] }, true],
  ['include 顺序不符', ['head\nbeta\nalpha'], { mode: 'include', lines: ['alpha', 'beta'] }, false],
  ['include 缺行', ['alpha'], { mode: 'include', lines: ['alpha', 'beta'] }, false],
  ['regex 默认 flags 为 m', ['first\nsecond\nthird'], { mode: 'regex', pattern: '^second$' }, true],
  ['regex 默认 flags 下跨行点号不匹配', ['a\nb'], { mode: 'regex', pattern: 'a.*b' }, false],
  ['regex 显式 flags = i', ['ABC'], { mode: 'regex', pattern: '^abc$', flags: 'i' }, true],
  ['regex 显式 flags = s（教程数据实际用法）', ['本\n14\n笔\n17'], { mode: 'regex', pattern: '本\\s+14\\s*笔\\s+17', flags: 's' }, true],
  ['regex 非法 pattern', ['x'], { mode: 'regex', pattern: '(' }, false],
  ['regex 未命中', ['x'], { mode: 'regex', pattern: '^y$' }, false],
  ['多组答案：第二组命中', ['1\n2\n3'], ['1\n2', '1\n2\n3'], true],
  ['多组答案：都不命中', ['x'], ['a', 'b'], false],
  ['多组答案：候选含 include 对象', ['x\ny'], ['zzz', { mode: 'include', lines: ['y'] }], true],
];

test('共享判分：教程/测验用例全部按期望判定', () => {
  const diffs = [];
  for (const [name, actual, expected, want] of CASES) {
    const got = gradeOutput(actual, expected).passed;
    if (got !== want) diffs.push(`${name}: 实际=${got} 期望=${want}`);
  }
  assertEq(diffs.length, 0, `判分分歧：\n    ${diffs.join('\n    ')}`);
  note(`共享判分：${CASES.length} 组用例全部通过`);
});

test('共享判分：normalizeLines 规范化', () => {
  assertDeepEq(normalizeLines(['a\r\n\r\n b \r\n']), ['a', 'b']);
  assertDeepEq(normalizeLines(['  ']), []);
  assertDeepEq(normalizeLines(['中 文\n']), ['中 文']);
});
