// quizGrader.ts：测验代码题判分（B-7）——按行序列规范化后比较，
// 支持 exact / 多组答案 / include / regex 四种期望形式
import { gradeOutput, normalizeLines } from '../src/utils/quizGrader';
import { test, assertEq, assertDeepEq } from './harness.mjs';

test('normalizeLines：拆行、去空行、去首尾空格、CRLF 归一', () => {
  assertDeepEq(normalizeLines(['a\n\n  b  \n']), ['a', 'b']);
  assertDeepEq(normalizeLines(['a\r\nb\r\n']), ['a', 'b']);
  assertDeepEq(normalizeLines(['a\n', 'b']), ['a', 'b'], '多个 chunk 依序拼接');
  assertDeepEq(normalizeLines(['   ', '\n', '']), []);
  assertDeepEq(normalizeLines(['中文 空格\n']), ['中文 空格']);
});

test('exact：行序列严格相等（行序不同即失败）', () => {
  const pass = gradeOutput(['a\nb\n'], 'a\nb');
  assertEq(pass.passed, true);
  assertEq(pass.mode, 'exact');
  assertDeepEq(pass.expectedLines, ['a', 'b']);
  assertDeepEq(pass.actualLines, ['a', 'b']);

  assertEq(gradeOutput(['b\na'], 'a\nb').passed, false);
  assertEq(gradeOutput(['a'], 'a\nb').passed, false);
  assertEq(gradeOutput(['a\nb'], 'a').passed, false);
});

test('exact：空行与首尾空白不影响判定，CRLF 结果等价于 LF', () => {
  assertEq(gradeOutput(['a\r\n\r\n  b \r\n'], 'a\nb').passed, true);
  assertEq(gradeOutput([], '').passed, true, '两边都没有有效行时通过');
  assertEq(gradeOutput(['  \n'], 'x').passed, false);
});

test('exact：多行期望与多段实际输出', () => {
  assertEq(gradeOutput(['1\n', '2\n', '3\n'], '1\n2\n3').passed, true);
  assertEq(gradeOutput(['Python\n真好学'], 'Python\n真好学').passed, true);
});

test('include：期望行按顺序出现即可，允许夹杂其他行', () => {
  const r = gradeOutput(['head\nalpha\nmid\nbeta\ntail'], { mode: 'include', lines: ['alpha', 'beta'] });
  assertEq(r.passed, true);
  assertEq(r.mode, 'include');
  assertDeepEq(r.expectedLines, ['alpha', 'beta']);
  assertEq(gradeOutput(['head\nalpha\nbeta'], { mode: 'include', lines: ['beta', 'alpha'] }).passed, false, '顺序不可颠倒');
  assertEq(gradeOutput(['alpha only'], { mode: 'include', lines: ['alpha', 'beta'] }).passed, false);
});

test('include：期望行自身也做规范化', () => {
  assertEq(gradeOutput(['a\n\nb'], { mode: 'include', lines: ['  a  ', '\nb'] }).passed, true);
});

test('regex：默认按 m 标志对归一化后的整段输出匹配', () => {
  const r = gradeOutput(['first\nsecond\nthird'], { mode: 'regex', pattern: '^second$' });
  assertEq(r.passed, true);
  assertEq(r.mode, 'regex');
  assertEq(gradeOutput(['first\nsecond'], { mode: 'regex', pattern: '^nope$' }).passed, false);
});

test('regex：显式 flags 生效（i / s）', () => {
  assertEq(gradeOutput(['ABC'], { mode: 'regex', pattern: '^abc$', flags: 'i' }).passed, true);
  assertEq(gradeOutput(['a\nb'], { mode: 'regex', pattern: 'a.*b', flags: 's' }).passed, true);
  assertEq(gradeOutput(['a\nb'], { mode: 'regex', pattern: 'a.*b' }).passed, false, '不带 s 时点号不跨行');
});

test('regex：非法 pattern 判为不通过而不是抛异常', () => {
  const r = gradeOutput(['x'], { mode: 'regex', pattern: '(' });
  assertEq(r.passed, false);
  assertEq(r.mode, 'regex');
});

test('多组答案：任一命中即通过，mode 记为 multi-case', () => {
  const r = gradeOutput(['1\n2\n3'], ['1\n2', '1\n2\n3']);
  assertEq(r.passed, true);
  assertEq(r.mode, 'multi-case');
  assertDeepEq(r.actualLines, ['1', '2', '3']);
});

test('多组答案：都不命中时 mode 仍是 multi-case，expectedLines 取第一组', () => {
  const r = gradeOutput(['x'], ['a', 'b']);
  assertEq(r.passed, false);
  assertEq(r.mode, 'multi-case');
  assertDeepEq(r.expectedLines, ['a']);
});

test('多组答案：候选可以是 include / regex 对象', () => {
  assertEq(gradeOutput(['x\ny'], ['zzz', { mode: 'include', lines: ['y'] }]).passed, true);
  assertEq(gradeOutput(['x\ny'], [{ mode: 'regex', pattern: '^x$' }]).passed, true);
});

test('实际输出是多段流式片段时按先后顺序规范化', () => {
  assertEq(gradeOutput(['1\n', '\n', '2'], '1\n2').passed, true);
  assertDeepEq(normalizeLines(['1\n', '\n', '2']), ['1', '2']);
});
