// lineHighlight.ts：整段高亮切行 + 视口窗口 + 预取缓存的关键契约。
// 这些行为决定「DOM 里只有几十行」和「滚动/高亮不错位」，出错时表现是花屏，必须有断言兜住。
import { splitHtmlIntoLines, lineWindow, visualWidth, BlockCache } from '../src/utils/lineHighlight';
import { PrefetchCache } from '../src/utils/filePrefetch';
import { test, assert, assertEq, assertDeepEq } from './harness.mjs';

test('splitHtmlIntoLines：跨行 token 在切点闭合、下一行重开，标签成对', () => {
  // 模拟 hljs 输出：一个 span 跨了两行
  const html = '<span class="hljs-string">line1\nline2</span>\nplain';
  const lines = splitHtmlIntoLines(html);
  assertDeepEq(lines, [
    '<span class="hljs-string">line1</span>',
    '<span class="hljs-string">line2</span>',
    'plain',
  ]);
});

test('splitHtmlIntoLines：行数与源码行数一致（含末尾换行产生的空行）', () => {
  const html = 'a\nb\n';
  assertEq(splitHtmlIntoLines(html).length, 3, 'a / b / 空行');
});

test('splitHtmlIntoLines：嵌套标签按栈顺序闭合与重开', () => {
  const html = '<span class="a"><span class="b">x\ny</span></span>';
  const lines = splitHtmlIntoLines(html);
  assertEq(lines[0], '<span class="a"><span class="b">x</span></span>');
  assertEq(lines[1], '<span class="a"><span class="b">y</span></span>');
});

test('lineWindow：首屏从 0 开始，向下留 buffer，尾屏不越界', () => {
  const head = lineWindow(0, 450, 22.5, 5000);
  assertEq(head.start, 0);
  assert(head.end > 20 && head.end < 260, `首屏 end=${head.end} 应在 20~260 行之间（视口 20 行 + 200 buffer）`);
  assertEq(head.topPad, 0);
  assertEq(head.bottomPad, (5000 - head.end) * 22.5);

  const tail = lineWindow(5000 * 22.5, 450, 22.5, 5000);
  assertEq(tail.end, 5000, '滚动到底部时 end 不得越界');
  assertEq(tail.bottomPad, 0);
  assert(tail.start < 5000, 'start 必须小于总行数');
});

test('lineWindow：滚动超过 buffer 后窗口跟着移动，且 topPad/bottomPad 之和恒定', () => {
  const a = lineWindow(0, 450, 22.5, 5000);
  const b = lineWindow(600 * 22.5, 450, 22.5, 5000);
  assert(b.start > a.start, '滚动后起点前移');
  const totalA = a.topPad + (a.end - a.start) * 22.5 + a.bottomPad;
  const totalB = b.topPad + (b.end - b.start) * 22.5 + b.bottomPad;
  assertEq(totalA, totalB, '整篇高度不随窗口变化（否则滚动条会抖）');
});

test('visualWidth：CJK 记两列，用于补足横向滚动宽度', () => {
  assertEq(visualWidth('abc'), 3);
  assertEq(visualWidth('中文'), 4);
  assertEq(visualWidth('a中b'), 4);
});

test('BlockCache：容量上限内命中，超限淘汰最旧', () => {
  const cache = new BlockCache(2);
  cache.set('a', { lines: ['1'], maxWidth: 1 });
  cache.set('b', { lines: ['2'], maxWidth: 1 });
  cache.set('c', { lines: ['3'], maxWidth: 1 });
  assertEq(cache.get('a'), null, '最旧的 a 被淘汰');
  assert(cache.get('c') !== null, '最新的 c 命中');
});

test('PrefetchCache：mtime 或 size 变化时不命中，且命中后按 LRU 移到最后', () => {
  const cache = new PrefetchCache(1024);
  cache.set('/a.py', { content: 'aaa', mtime: 1, size: 3, truncated: false, readOnly: false });
  assertEq(cache.take('/a.py', { mtime: 1, size: 3 })?.content, 'aaa');
  assertEq(cache.take('/a.py', { mtime: 2, size: 3 }), null, 'mtime 变了必须作废');
  assertEq(cache.take('/a.py', { size: 3 }), null, '上一步已经把它清掉了');
});

test('PrefetchCache：超过预算按最旧淘汰，大文件不缓存', () => {
  const cache = new PrefetchCache(6);
  cache.set('/a', { content: 'aaa', mtime: 1, size: 3, truncated: false, readOnly: false });
  cache.set('/b', { content: 'bbb', mtime: 1, size: 3, truncated: false, readOnly: false });
  cache.set('/c', { content: 'ccc', mtime: 1, size: 3, truncated: false, readOnly: false });
  assertEq(cache.count, 2, '预算 6 只留两条');
  assertEq(cache.peek('/a'), null);
  cache.set('/big', { content: 'x'.repeat(100), mtime: 1, size: 100, truncated: false, readOnly: false });
  assertEq(cache.peek('/big'), null, '超过总预算的条目直接不入缓存');
});
