// pythonIndent.ts：基于 Lezer 语法树的缩进查询 + 行级缩进增删（headless，不挂编辑器视图）
import {
  backspaceIndent,
  indentForNewLine,
  indentLines,
  isInsideStringAt,
  outdentLines,
  reindentText,
  stringAndCommentRanges,
} from '../src/utils/pythonIndent';
import { test, note, assertEq, assertDeepEq } from './harness.mjs';

const T4 = 4;
const T2 = 2;

/* ---------- indentForNewLine：换行前查询 ---------- */

test('换行缩进：块体内部加一级', () => {
  assertEq(indentForNewLine('if x:', 5, T4), 4);
  assertEq(indentForNewLine('if x:', 5, T2), 2, '缩进单元跟随 tabSize');
  assertEq(indentForNewLine('def f():\n    ', 13, T4), 4);
  assertEq(indentForNewLine('class A:\n    def f(self):\n        ', 30, T4), 8);
});

test('换行缩进：块结束后回到上一级', () => {
  assertEq(indentForNewLine('if x:\n    pass\n', 17, T4), 0);
  assertEq(indentForNewLine('if x:\n    pass\ny = 2', 21, T4), 0);
  assertEq(indentForNewLine('for i in range(3):\n    print(i)\nelse:', 33, T4), 0);
});

test('换行缩进：括号续行对齐到开括号之后', () => {
  assertEq(indentForNewLine('x = (1 +\n', 10, T4), 5);
  assertEq(indentForNewLine('a = [1,\n', 9, T4), 5);
});

test('换行缩进：多行字符串内部沿用本行缩进', () => {
  assertEq(indentForNewLine('s = """abc', 9, T4), 0);
  assertEq(indentForNewLine('s = """abc\n    def', 18, T4), 4);
});

/* ---------- isInsideStringAt ---------- */

test('字符串判定：字面量内部为真，闭合之后为假', () => {
  assertEq(isInsideStringAt('x = "abc"', 5, T4), true);
  assertEq(isInsideStringAt('x = "abc"', 10, T4), false);
  assertEq(isInsideStringAt('x = "abc"', 0, T4), false, '位置 0 直接为假');
  assertEq(isInsideStringAt("# don't", 7, T4), false, '注释里的撇号不算字符串');
  assertEq(isInsideStringAt('s = """a\nb"""\nx = 1', 8, T4), true, '多行字符串内部');
});

test('字符串判定：已知边界——光标停在文档末尾的已闭合字符串之后仍算字符串内', () => {
  assertEq(isInsideStringAt('x = "abc"', 9, T4), true);
  note('isInsideStringAt 的文档化边界：文档末尾已闭合字符串之后仍返回 true');
});

/* ---------- stringAndCommentRanges ---------- */

test('字符串/注释区段：升序、互不重叠', () => {
  assertDeepEq(stringAndCommentRanges('x = "a"\n# c\n', T4), [
    { from: 4, to: 7 },
    { from: 8, to: 11 },
  ]);
  assertDeepEq(stringAndCommentRanges('# 只有注释\n', T4), [{ from: 0, to: 6 }]);
});

/* ---------- indentLines / outdentLines ---------- */

test('缩进：整行选区每行加一级，端点跟着右移', () => {
  assertDeepEq(indentLines('a\nb', 0, 3, T4), { content: '    a\n    b', start: 4, end: 11 });
  assertDeepEq(indentLines('a\nb\n', 0, 4, T4), { content: '    a\n    b\n', start: 4, end: 12 }, '末行不算被选中');
});

test('缩进：空行只在光标所在行补，块选时不制造行尾空白', () => {
  assertDeepEq(indentLines('a\n\nb', 0, 4, T4), { content: '    a\n\n    b', start: 4, end: 12 });
  assertDeepEq(indentLines('a\n\nb', 2, 2, T4), { content: 'a\n    \nb', start: 6, end: 6 }, '折叠光标在空行上补缩进');
});

test('反缩进：每行去掉一级，不足一级清掉行首空白', () => {
  assertDeepEq(outdentLines('    a\n  b', 0, 9, T4), { content: 'a\nb', start: 0, end: 3 });
  assertDeepEq(outdentLines('\ta', 0, 2, T4), { content: 'a', start: 0, end: 1 });
  assertDeepEq(outdentLines('a\nb', 0, 3, T4), { content: 'a\nb', start: 0, end: 3 }, '没有缩进时不变');
});

/* ---------- backspaceIndent ---------- */

test('退格：光标在行首空白里时删掉一整级缩进', () => {
  assertDeepEq(backspaceIndent('    abc', 4, 4, T4), { content: 'abc', start: 0, end: 0 });
  assertDeepEq(backspaceIndent('        abc', 8, 8, T4), { content: '    abc', start: 4, end: 4 });
  assertDeepEq(backspaceIndent('      abc', 6, 6, T4), { content: '    abc', start: 4, end: 4 }, '不足一级时对齐到倍数');
  assertDeepEq(backspaceIndent('    abc', 3, 3, T4), { content: ' abc', start: 0, end: 0 }, '光标在空白中间');
});

test('退格：不满足接管条件时返回 null', () => {
  assertEq(backspaceIndent('    abc', 4, 5, T4), null, '有选区不接管');
  assertEq(backspaceIndent('abc', 0, 0, T4), null, '行首无空白不接管');
  assertEq(backspaceIndent('a    bc', 5, 5, T4), null, '光标前不是纯空白不接管');
});

/* ---------- reindentText ---------- */

test('整篇重排：按语法树修正缩进，空行归零', () => {
  assertEq(reindentText('if x:\nprint(1)\n\n  y=2\n', T4), 'if x:\n    print(1)\n\ny=2\n');
});

test('整篇重排：纯 CRLF 文档保留 CRLF', () => {
  assertEq(reindentText('if x:\r\nprint(1)\r\n', T4), 'if x:\r\n    print(1)\r\n');
});

test('整篇重排：纯 LF 文档保持 LF', () => {
  assertEq(reindentText('if x:\nprint(1)\n', T4), 'if x:\n    print(1)\n');
});

test('整篇重排：反斜杠续行的对齐不被拍到列首', () => {
  assertEq(reindentText('x = 1 + \\\n      2\n', T4), 'x = 1 + \\\n      2\n');
});

test('整篇重排：混合行尾会被统一成 LF（已知边界）', () => {
  assertEq(reindentText('if x:\r\nprint(1)\n', T4), 'if x:\n    print(1)\n');
  note('reindentText 只在「整篇纯 CRLF」时还原行尾；混合行尾会丢失 \\r');
});
