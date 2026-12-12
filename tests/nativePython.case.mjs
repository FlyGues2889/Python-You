// nativePython.ts 的 REPL 提示符过滤（B4）回归：仅由 >、. 与空白组成的 stderr 片段
// 一定是 REPL 子进程的提示符碎片，进汇流之前就要丢掉；真实输出不得被误杀。
// nativePython.ts 在 Node 下可加载（@tauri-apps 的调用全部运行时才发生），直接 import。
import { REPL_PROMPT_FRAGMENT, cleanReplLine } from '../src/utils/nativePython';
import { test, assert } from './harness.mjs';

const filtered = (text) => REPL_PROMPT_FRAGMENT.test(text);

test('提示符碎片：纯提示符与纯空白被过滤（不产出任何条目）', () => {
  assert(filtered('>'), "'>' 应被过滤");
  assert(filtered('>> '), "'>> ' 应被过滤");
  assert(filtered('... '), "'... ' 应被过滤");
  assert(filtered('   '), '纯空白应被过滤');
  assert(filtered('.> .'), '点与 > 混排的碎片应被过滤');
  assert(filtered('\t>\t'), '带制表符的碎片应被过滤');
});

test('提示符碎片：空片段与真实输出不被过滤', () => {
  assert(!filtered(''), '空片段是「行结束」信号，不得过滤');
  assert(!filtered('Traceback (most recent call last):'), 'traceback 首行不得被过滤');
  assert(!filtered('  File "main.py", line 3, in <module>'), 'traceback 帧不得被过滤');
  assert(!filtered('>>> print(1)'), 'doctest 文本不得被过滤');
  assert(!filtered('warning: x'), '普通 stderr 不得被过滤');
  assert(!filtered('ZeroDivisionError: division by zero'), '异常行不得被过滤');
});

test('cleanReplLine：REPL 回显里的提示符被剥掉，内容保留', () => {
  assert(cleanReplLine('>>> print(1)') === 'print(1)', 'stdout 侧的 >>> 提示符应被剥掉');
  assert(cleanReplLine('...     x = 1') === 'x = 1', '续行提示符应被剥掉');
  assert(cleanReplLine('>>>') === '', '裸提示符整行清空');
  assert(cleanReplLine('   ') === '', '纯空白整行清空');
  assert(cleanReplLine('hello') === 'hello', '无提示符的文本原样保留');
});
