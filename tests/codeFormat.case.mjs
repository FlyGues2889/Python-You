// codeFormat.ts：轻量格式化（运算符两侧补空格）的核心契约与已知边界（P0-1..P0-7 回归）
import { formatCodeText } from '../src/utils/codeFormat';
import { test, note, assertEq } from './harness.mjs';

test('赋值两侧补空格', () => {
  assertEq(formatCodeText('x=1'), 'x = 1');
});

test('算术运算符', () => {
  assertEq(formatCodeText('a+b'), 'a + b');
  assertEq(formatCodeText('a*b'), 'a * b');
  assertEq(formatCodeText('a/b'), 'a / b');
});

test('比较运算符', () => {
  assertEq(formatCodeText('a<b'), 'a < b');
  assertEq(formatCodeText('a==b'), 'a == b');
});

test('分号后补空格', () => {
  assertEq(formatCodeText('a=1;b=2'), 'a = 1; b = 2');
});

test('逗号后补空格', () => {
  assertEq(formatCodeText('f(a,b)'), 'f(a, b)');
});

test('lambda 冒号后补空格', () => {
  assertEq(formatCodeText('f=lambda x:x+1'), 'f = lambda x: x + 1');
});

test('空文档', () => {
  assertEq(formatCodeText(''), '');
});

test('只有空行', () => {
  assertEq(formatCodeText('\n\n'), '\n\n');
});

test('行首空格缩进保留', () => {
  assertEq(formatCodeText('  x=1'), '  x = 1');
});

test('Tab 缩进保留', () => {
  assertEq(formatCodeText('\tx=1'), '\tx = 1');
});

test('多行文档各行独立排版', () => {
  assertEq(formatCodeText('a=1\nb=2'), 'a = 1\nb = 2');
});

test('续行缩进原样保留', () => {
  assertEq(formatCodeText('if x:\n    y=1'), 'if x:\n    y = 1');
});

test('单行字符串内容一个字不动', () => {
  assertEq(formatCodeText("s='a + b'"), "s = 'a + b'");
});

test('字符串里的 # 不是注释', () => {
  assertEq(formatCodeText("s='a#b'"), "s = 'a#b'");
});

test('整行注释保留', () => {
  assertEq(formatCodeText('# note'), '# note');
});

test('行内注释前空两格、内容不动', () => {
  assertEq(formatCodeText('x=1 # note'), 'x = 1  # note');
});

test('行内注释已空两格时保持', () => {
  assertEq(formatCodeText('x=1  # note'), 'x = 1  # note');
});

test('多行字符串内部不动', () => {
  assertEq(formatCodeText('s="""a = b\nc = d"""'), 's = """a = b\nc = d"""');
});

test('多行字符串未闭合时后续行原样保留', () => {
  assertEq(formatCodeText('s="""abc\nx = 1'), 's = """abc\nx = 1');
});

test('箭头 -> 不被拆成 - >', () => {
  assertEq(formatCodeText('def f() -> int: return 1'), 'def f() -> int: return 1');
});

test('海象 := 不被拆成 : =', () => {
  assertEq(formatCodeText('if (n := 1): pass'), 'if (n := 1): pass');
});

test('幂运算符两侧补空格', () => {
  assertEq(formatCodeText('a**b'), 'a ** b');
});

test('一元负号贴住操作数', () => {
  assertEq(formatCodeText('a=-1'), 'a = -1');
});

test('**kwargs 不被当二元运算', () => {
  assertEq(formatCodeText('def f(**kw): pass'), 'def f(**kw): pass');
});

test('*args 不被当二元运算', () => {
  assertEq(formatCodeText('def f(*args): pass'), 'def f(*args): pass');
});

test('关键字后的一元运算符仍留空格', () => {
  assertEq(formatCodeText('return -1'), 'return -1');
  assertEq(formatCodeText('else: x=-c'), 'else: x = -c');
});

test('科学计数法的指数不被拆开', () => {
  assertEq(formatCodeText('x=1e-6'), 'x = 1e-6');
});

test('进制字面量不被拆开', () => {
  assertEq(formatCodeText('x=0x1f'), 'x = 0x1f');
});

test('下划线数字字面量不被拆开', () => {
  assertEq(formatCodeText('x=1_000'), 'x = 1_000');
});

test('整数后的点保留必需的空格（1 .real 合法、1.real 非法）', () => {
  assertEq(formatCodeText('x = 1 .real'), 'x = 1 .real');
});

test('浮点数字面量后的属性访问不拆开', () => {
  assertEq(formatCodeText('x = 1.5.real'), 'x = 1.5.real');
});

test('带下划线的浮点字面量整体识别', () => {
  assertEq(formatCodeText('x=1_0.5'), 'x = 1_0.5');
});

test('整数后直接跟点（1.real）本身不是合法 Python，排成 1. real 只记录现状', () => {
  note("formatCodeText('1.real') -> \"1. real\"（输入非法，不作契约）");
  assertEq(formatCodeText('1.real'), '1. real');
});

test('调用里的关键字参数不加空格', () => {
  assertEq(formatCodeText('f(a=1)'), 'f(a=1)');
});

test('带注解的默认值仍按赋值排版', () => {
  assertEq(formatCodeText('def f(a: int = 1): pass'), 'def f(a: int = 1): pass');
});

test('切片冒号两侧不加空格', () => {
  assertEq(formatCodeText('a[1:2]'), 'a[1:2]');
});

test('字典冒号后补空格', () => {
  assertEq(formatCodeText('d={"a":1}'), 'd = {"a": 1}');
});

test('下标赋值', () => {
  assertEq(formatCodeText('a[0]=1'), 'a[0] = 1');
});

test('中文标识符不被拆成运算符', () => {
  assertEq(formatCodeText('变量 in 列表'), '变量 in 列表');
});

test('中文标识符作为右操作数', () => {
  assertEq(formatCodeText('x=变量'), 'x = 变量');
});

test('中文标识符与关键字之间的空格保留', () => {
  assertEq(formatCodeText('for 变量 in 列表:'), 'for 变量 in 列表:');
});

test('CRLF 行尾原样保留', () => {
  assertEq(formatCodeText('x=1\r\ny=2\r\n'), 'x = 1\r\ny = 2\r\n');
});

test('CRLF 文档整篇格式化后仍是 CRLF', () => {
  assertEq(formatCodeText('def f():\r\n    a=1\r\n    return a\r\n'), 'def f():\r\n    a = 1\r\n    return a\r\n');
});

test('只有 \\r 的末行不改变行尾', () => {
  assertEq(formatCodeText('x=1\r'), 'x = 1\r');
});

test('f-string 内部不动', () => {
  assertEq(formatCodeText('print(f"a{b}c")'), 'print(f"a{b}c")');
});

test('PEP 701 嵌套同种引号不被截断', () => {
  assertEq(formatCodeText('print(f"{"a" + "b"}")'), 'print(f"{"a" + "b"}")');
});

test('f-string 调试写法内的 = 不动', () => {
  assertEq(formatCodeText('print(f"{x=}")'), 'print(f"{x=}")');
});

test('f-string 双花括号转义不误判', () => {
  assertEq(formatCodeText('print(f"{{a}}")'), 'print(f"{{a}}")');
});
