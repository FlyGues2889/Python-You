// replInput：多行续行判定（真实 REPL 语义：括号/三引号/反斜杠未闭合继续，语块等空行结束）
import { needsMoreInput, opensSuite } from '../src/utils/replInput';
import { test, assertEq } from './harness.mjs';

test('单行完整语句可直接执行', () => {
  assertEq(needsMoreInput('print(1)', false), false);
  assertEq(needsMoreInput('x = 1 + 2', false), false);
  assertEq(needsMoreInput('d = {"a": 1}', false), false);
  assertEq(needsMoreInput('if x: print(1)', false), false);
  assertEq(needsMoreInput('items = [1, 2]', false), false);
});

test('括号、三引号、反斜杠未闭合时继续', () => {
  assertEq(needsMoreInput('items = [1,', false), true);
  assertEq(needsMoreInput('items = [1,\n2]', false), false);
  assertEq(needsMoreInput('text = """abc', false), true);
  assertEq(needsMoreInput('text = """abc\nend"""', false), false);
  assertEq(needsMoreInput('total = 1 + \\', false), true);
  assertEq(needsMoreInput('total = 1 + \\\n2', false), false);
});

test('行尾冒号开启语块，只有空行才结束', () => {
  assertEq(opensSuite('if x:'), true);
  assertEq(opensSuite('    def f():'), true);
  assertEq(opensSuite('if x: pass'), false);
  assertEq(opensSuite('# note:'), false);
  assertEq(opensSuite('d = {"a": 1}'), false);
  assertEq(opensSuite('x = 1  # ratio:'), false);
  assertEq(opensSuite('if x:  # note'), true);
  assertEq(opensSuite("s = '# not a comment:'"), false);
  // 语块开启后即使当前行括号都已闭合，也要等空行
  assertEq(needsMoreInput('if x:\n    print(1)', true), true);
  assertEq(needsMoreInput('if x:\n    print(1)', false), false);
});

test('引号与注释里的括号冒号不误导判定', () => {
  assertEq(needsMoreInput('s = "([{"', false), false);
  assertEq(needsMoreInput("s = '# ('", false), false);
  assertEq(opensSuite('x = "not a block:"'), false);
});
