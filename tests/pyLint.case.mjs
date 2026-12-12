// pyLint.ts：B-22 的内置词法规则子集 + 与引擎诊断的合并规则。
// 这些规则只在没有 ruff / 没有引擎时兜底，所以「跳过字符串与注释」「同位置不重复画线」是必须守住的边界。
import { lexicalDiagnostics, mergeDiagnostics, stringCommentRanges } from '../src/utils/pyLint';
import { parseLintPayload } from '../src/utils/diagnostics';
import { test, note, assertEq, assertDeepEq } from './harness.mjs';

const codes = (code, options) => lexicalDiagnostics(code, options).map((item) => `${item.line}:${item.col} ${item.code}`);
const severityOf = (code, options, codeId) =>
  lexicalDiagnostics(code, options).find((item) => item.code === codeId)?.severity;

note('字符串 / 注释区段');

test('三引号、单双引号与注释整段被跳过', () => {
  const code = [
    's = "中文，标点"',
    "t = '（括号）'",
    'doc = """第一行，',
    '第二行。"""',
    '# 注释里的，标点',
    'x = 1',
  ].join('\n');
  assertEq(stringCommentRanges(code).length, 4, '两个普通字符串 + 一个三引号串 + 一个注释');
  assertEq(codes(code).length, 0, '字符串与注释内的中文标点不算问题');
});

test('未闭合的单引号字符串在行尾结束，不吞掉后面的代码', () => {
  const code = ["s = 'oops", 'y = （1）'].join('\n');
  assertDeepEq(codes(code), ['2:5 fullwidth-punct', '2:7 fullwidth-punct'], '第二行的全角括号仍被检查到');
});

note('标点与括号');

test('字符串外的中文标点按 warning 报，位置是字符所在列', () => {
  assertDeepEq(codes('a = 1，2'), ['1:6 fullwidth-punct']);
  assertEq(severityOf('a = 1，2', {}, 'fullwidth-punct'), 'warning');
});

test('右括号多余 / 左括号未闭合都按 error 报', () => {
  assertDeepEq(codes('print(1))'), ['1:9 unmatched-bracket']);
  assertDeepEq(codes('f = (1 + 2'), ['1:5 unclosed-bracket']);
  assertEq(severityOf('print(1))', {}, 'unmatched-bracket'), 'error');
});

note('缩进与导入');

test('Tab 与空格混用的缩进按 warning 报，纯空格不报', () => {
  assertDeepEq(codes('def f():\n \treturn 1\n'), ['2:1 mixed-indent']);
  assertDeepEq(codes('def f():\n    return 1\n'), []);
});

test('未用导入只在严格度「完整」时出现，且已使用的名字不报', () => {
  const code = ['import os', 'import sys', 'print(sys.argv)'].join('\n');
  assertDeepEq(codes(code), [], '默认（仅语法错）不做跨行统计');
  assertDeepEq(codes(code, { unusedImports: true }), ['1:1 unused-import']);
});

test('from 导入按绑定名判断，as 别名与点号路径都取绑定到的名字', () => {
  const code = ['from pathlib import Path as P', 'import xml.etree.ElementTree', 'print(P("."))'].join('\n');
  assertDeepEq(codes(code, { unusedImports: true }), ['2:1 unused-import'], '只用到了别名 P，模块 xml 未使用');
});

note('与引擎诊断合并');

test('同一行已有引擎诊断时不补词法条目，干净行仍保留词法提示', () => {
  const engine = [
    { line: 1, col: 9, endLine: 1, endCol: 10, message: 'unexpected )', severity: 'error', source: 'syntax' },
    { line: 3, col: 5, endLine: 3, endCol: 6, message: 'invalid character', severity: 'error', source: 'syntax' },
  ];
  const lexical = lexicalDiagnostics(['print(1))', '', 'x = （1', 'y = 1，2'].join('\n'));
  const merged = mergeDiagnostics(engine, lexical);
  assertEq(merged.filter((item) => item.source === 'syntax').length, 2, '引擎那两条原样保留');
  assertEq(merged.filter((item) => item.line === 1 || item.line === 3).length, 2, '第 1 / 3 行的词法条目让位给引擎结论');
  assertDeepEq(
    merged.filter((item) => item.line === 4).map((item) => item.code),
    ['fullwidth-punct'],
    '引擎没提到的行照样标出中文标点'
  );
});

note('python_lint 载荷（与 Rust 侧的字段契约）');

test('ruff 结果是 error/warning 混排，engine 标记原样透出', () => {
  const raw = JSON.stringify({
    engine: 'ruff',
    items: [
      { line: 1, col: 8, endLine: 1, endCol: 10, message: '`os` imported but unused', severity: 'warning', code: 'F401' },
      { line: 4, col: 1, endLine: 4, endCol: 2, message: 'unexpected EOF', severity: 'error', code: 'invalid-syntax' },
    ],
  });
  const parsed = parseLintPayload(raw);
  assertEq(parsed.engine, 'ruff');
  assertDeepEq(parsed.items.map((item) => `${item.line}:${item.col} ${item.severity} ${item.source}`), [
    '1:8 warning lint',
    '4:1 error syntax',
  ]);
});

test('没有 ruff / 载荷损坏时按「无结果」处理，不抛错也不伪造诊断', () => {
  assertDeepEq(parseLintPayload('{"engine":"none","items":[]}'), { engine: 'none', items: [] });
  assertDeepEq(parseLintPayload('<html>'), { engine: 'none', items: [] });
  // 结束列不大于起始列时撑开一格，否则前端画不出下划线
  assertEq(parseLintPayload(JSON.stringify({ engine: 'ruff', items: [{ line: 2, col: 5, endLine: 2, endCol: 5, message: 'x' }] })).items[0].endCol, 6);
});
