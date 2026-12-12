// consoleLines.ts：终端行模型（toDisplayLines 合并流式片段）与流式拼行器（createLineAssembler）的契约。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { toDisplayLines, createLineAssembler, IMG_MARKER_PREFIX } from '../src/utils/consoleLines';
import { test, note, assert, assertEq, assertDeepEq } from './harness.mjs';

const out = (id, type, text, extra = {}) => ({ id, type, text, timestamp: '', ...extra });

test('toDisplayLines：连续 partial 片段合并成同一行，key 取首段 id', () => {
  const lines = toDisplayLines([
    out('a', 'stdout', 'hel', { partial: true }),
    out('b', 'stdout', 'lo', { partial: true }),
  ]);
  assertEq(lines.length, 1);
  assertEq(lines[0].key, 'a');
  assertEq(lines[0].text, 'hello');
  assertEq(lines[0].open, true);
});

test('toDisplayLines：类型不同不合并', () => {
  const lines = toDisplayLines([
    out('a', 'stdout', 'hel', { partial: true }),
    out('b', 'stderr', 'lo', { partial: true }),
  ]);
  assertEq(lines.length, 2);
});

test('toDisplayLines：未结束的行被完整行就地闭合，不重复显示前缀', () => {
  const lines = toDisplayLines([
    out('a', 'stdout', 'prompt: ', { partial: true }),
    out('b', 'stdout', 'done\n', { partial: false }),
  ]);
  assertEq(lines.length, 1);
  assertEq(lines[0].open, false);
  assertEq(lines[0].text, 'prompt: done\n');
});

test('toDisplayLines：图片条目不参与合并（前后都不吸收）', () => {
  const lines = toDisplayLines([
    out('a', 'stdout', 'x', { partial: true }),
    out('b', 'stdout', '', { image: 'data:image/png;base64,AA', partial: true }),
    out('c', 'stdout', 'y', { partial: true }),
  ]);
  assertEq(lines.length, 3);
});

test('toDisplayLines：collapsible 条目不并入上一行，其后也不会被吸收', () => {
  const lines = toDisplayLines([
    out('a', 'stdout', 'x', { partial: true }),
    out('b', 'error', 'Traceback...', { collapsible: true }),
    out('c', 'stdout', 'y', { partial: true }),
  ]);
  assertEq(lines.length, 3);
  assertEq(lines[1].key, 'b');
});

test('toDisplayLines：空输入返回空', () => {
  assertDeepEq(toDisplayLines([]), []);
});

/* ---------- 拼行器 ---------- */

test('拼行器：partial 增量不重复——partialText 与 completeLines 拼起来等于原文', () => {
  const asm = createLineAssembler();
  const seen = [];
  const chunks = [
    ['hel', true],
    ['lo', true],
    ['\n', false],
    ['a', true],
    ['b\n', false],
  ];
  for (const [text, partial] of chunks) {
    const { completeLines, partialText } = asm.push(text, partial);
    seen.push(...completeLines, partialText);
  }
  assertEq(seen.join(''), 'hello\nab\n', '增量不重复、不丢失');
});

test('拼行器：空行收尾产生一个空完整行', () => {
  const asm = createLineAssembler();
  assertDeepEq(asm.push('', false), { completeLines: [''], partialText: '' });
});

test('拼行器：一次给出多行时前面的段全部完整送出，末段仍是待续行', () => {
  const asm = createLineAssembler();
  const r1 = asm.push('a\nb', true);
  assertDeepEq(r1.completeLines, ['a']);
  assertEq(r1.partialText, 'b');
  const r2 = asm.push('c', false);
  assertEq(r2.completeLines[0], 'bc', '待续行到齐后补全，已送出的 b 不重复');
});

test('拼行器：片段若自带终止符会多出一个空行（上游不得带终止符）', () => {
  note('行协议要求片段文本不含 \\n；自带终止符会多出一条空行（nativePython 逐条 line + \\n 输出时会显示成空行）');
  const asm = createLineAssembler();
  const r = asm.push('a\n', false);
  assertDeepEq(r.completeLines, ['a', '']);
});

test('拼行器：图片标记行不发 partial，整行到齐才一次交出（base64 太长）', () => {
  const asm = createLineAssembler();
  const r1 = asm.push(IMG_MARKER_PREFIX + 'AAAA', true);
  assertEq(r1.partialText, '', '图片标记行不发 partial 片段');
  const r2 = asm.push('BBBB', false);
  assertEq(r2.completeLines[0], IMG_MARKER_PREFIX + 'AAAABBBB', '整行到齐才一次交出');
});

test('拼行器：emitPartial=false 时不发未结束的行，但整行到齐时文本完整', () => {
  const asm = createLineAssembler({ emitPartial: false });
  const r1 = asm.push('abc', true);
  assertEq(r1.partialText, '');
  const r2 = asm.push('\n', false);
  assertDeepEq(r2.completeLines, ['abc']);
});

test('拼行器：CRLF 的段尾 \\r 由上游负责剥掉（这里按普通字符保留）', () => {
  note('consoleLines 不做 CRLF 清洗，依赖上游 drain_segments 剥段尾 \\r（Rust 侧 trim_end_matches）');
  const asm = createLineAssembler();
  const r = asm.push('a\r\n', false);
  assertEq(r.completeLines[0], 'a\r');
});

test('IMG_MARKER_PREFIX 与仓库内其它 PYSTUDIO 标记同值（行协议单一来源）', () => {
  const root = process.env.PYSTUDIO_ROOT || path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const files = ['src/utils/consoleLines.ts', 'src/utils/nativePython.ts'];
  const markers = new Set();
  for (const rel of files) {
    const text = fs.readFileSync(path.join(root, rel), 'utf8');
    for (const m of text.matchAll(/@@[A-Z_]+@@/g)) markers.add(m[0]);
  }
  for (const m of markers) {
    assertEq(m, IMG_MARKER_PREFIX, `标记 ${m} 与 IMG_MARKER_PREFIX 不一致`);
  }
  note(`源码中的图片标记出现 ${markers.size} 处，全部与 IMG_MARKER_PREFIX 一致`);
});
