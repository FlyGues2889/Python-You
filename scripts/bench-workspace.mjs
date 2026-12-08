// 工作区性能基准：浏览器/桌面端不好重复测量的东西，放到 Node 里按同一套代码跑。
//
// 覆盖五个指标（任务口径）：
//   首扫           —— wsbench（Rust 索引路径）
//   打开 100 行     —— 读盘 + 高亮 + 视口块
//   打开 5k 行      —— 同上，走大文件路径
//   重复打开同一文件 —— 预取命中 + 行块缓存命中
//   5k 文件增量检测 —— 整树重扫比对（旧）vs 索引增量（新）
//
// 产物只落在系统临时目录，跑完即删；仓库里不会留下工作区。
//
// 用法：
//   node scripts/bench-workspace.mjs                      # 1k / 5k / 20k，默认 7 轮
//   node scripts/bench-workspace.mjs --files 5000 --iterations 15
//   node scripts/bench-workspace.mjs --keep               # 保留临时目录便于排查
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const args = process.argv.slice(2);

const flag = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 && args[i + 1] && !args[i + 1].startsWith('--') ? args[i + 1] : fallback;
};
const has = (name) => args.includes(`--${name}`);

const sizes = flag('files', '1000,5000,20000').split(',').map((n) => Number(n.trim())).filter(Boolean);
const iterations = Number(flag('iterations', '7'));
const keep = has('keep');
const skipRust = has('js-only');

// ---------- 临时工作区 ----------

const pad = (n, width) => String(n).padStart(width, '0');

function makeLines(count) {
  const lines = [];
  for (let i = 0; i < count; i += 1) {
    switch (i % 6) {
      case 0:
        lines.push(`def func_${i}(value):`);
        break;
      case 1:
        lines.push(`    """第 ${i} 个函数的说明，中文注释占两列宽。"""`);
        break;
      case 2:
        lines.push(`    total = value * ${i} + len(str(value))`);
        break;
      case 3:
        lines.push(`    for item in range(${i % 50}):`);
        break;
      case 4:
        lines.push('        total += item  # 累加');
        break;
      default:
        lines.push('    return total');
    }
  }
  return lines.join('\n') + '\n';
}

function buildWorkspace(totalFiles) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'pystudio-bench-'));
  // 铺成 3 层目录，避免单目录 20k 项掩盖真实的目录遍历成本
  const perDir = 50;
  const dirs = Math.max(1, Math.ceil(totalFiles / perDir));
  for (let d = 0; d < dirs; d += 1) {
    const sub = path.join(dir, `pkg_${pad(Math.floor(d / 25), 3)}`, `mod_${pad(d, 4)}`);
    fs.mkdirSync(sub, { recursive: true });
    const count = Math.min(perDir, totalFiles - d * perDir);
    for (let f = 0; f < count; f += 1) {
      // 文件大小贴近真实源码：20~120 行
      const body = `# file ${d}/${f}\n` + makeLines(20 + (f % 100));
      fs.writeFileSync(path.join(sub, `unit_${pad(f, 3)}.py`), body, 'utf8');
    }
  }
  fs.writeFileSync(path.join(dir, 'small_100.py'), makeLines(100), 'utf8');
  fs.writeFileSync(path.join(dir, 'mid_1k.py'), makeLines(1000), 'utf8');
  fs.writeFileSync(path.join(dir, 'big_5k.py'), makeLines(5000), 'utf8');
  fs.writeFileSync(path.join(dir, 'big_10k.py'), makeLines(10000), 'utf8');
  return dir;
}

// ---------- 统计 ----------

const pct = (sorted, p) => {
  if (sorted.length === 0) return 0;
  const idx = Math.min(sorted.length - 1, Math.max(0, Math.ceil((p / 100) * sorted.length) - 1));
  return sorted[idx];
};

const stats = (samples) => {
  const sorted = [...samples].sort((a, b) => a - b);
  return { p50: pct(sorted, 50), p95: pct(sorted, 95), min: sorted[0] ?? 0, max: sorted[sorted.length - 1] ?? 0 };
};

const fmt = (n) => (n >= 100 ? n.toFixed(0) : n >= 10 ? n.toFixed(1) : n.toFixed(2));

// ---------- Rust 侧（wsbench） ----------

function findWsbench() {
  const exe = process.platform === 'win32' ? 'wsbench.exe' : 'wsbench';
  const candidate = path.join(root, 'src-tauri', 'target', 'release', exe);
  return fs.existsSync(candidate) ? candidate : null;
}

function runWsbench(bin, workspace, mode, iters = iterations) {
  const res = spawnSync(bin, [workspace, '--mode', mode, '--iterations', String(iters)], {
    encoding: 'utf8',
    windowsHide: true,
  });
  if (res.status !== 0) return null;
  const line = (res.stdout || '').trim().split('\n').pop();
  try {
    return JSON.parse(line);
  } catch {
    return null;
  }
}

// ---------- JS 侧（真实前端模块，经 esbuild 打包） ----------

function findEsbuildPkg() {
  const pnpm = path.join(root, 'node_modules', '.pnpm');
  if (!fs.existsSync(pnpm)) throw new Error('找不到 node_modules：请先 pnpm install');
  const pinned = path.join(pnpm, 'esbuild@0.25.12', 'node_modules', 'esbuild');
  if (fs.existsSync(path.join(pinned, 'bin', 'esbuild'))) return pinned;
  for (const name of fs.readdirSync(pnpm)) {
    if (!/^esbuild@/.test(name)) continue;
    const candidate = path.join(pnpm, name, 'node_modules', 'esbuild');
    if (fs.existsSync(path.join(candidate, 'bin', 'esbuild'))) return candidate;
  }
  throw new Error('找不到 esbuild');
}

const ENTRY_SOURCE = `
import fs from 'node:fs';
import { hljs } from './src/utils/highlightSetup';
import {
  buildHighlightedBlocks, buildPlainBlocks, joinBlockHtml, lineWindow, highlightBlockCache
} from './src/utils/lineHighlight';
import { prefetchCache } from './src/utils/filePrefetch';

const file = process.argv[2];
const iterations = Number(process.argv[3] || 7);
const language = 'python';

const now = () => Number(process.hrtime.bigint()) / 1e6;

// 基线：整段落 html（改造前的 highlightCode computed）
const fullHighlight = (content) => hljs.highlight(content, { language }).value;

const samples = { open: [], repeat: [], baseline: [], plain: [] };
for (let i = 0; i < iterations; i += 1) {
  highlightBlockCache.clear();
  prefetchCache.clear();

  // 打开：读盘 -> 整篇高亮 -> 切行 -> 取视口块
  let t = now();
  const content = fs.readFileSync(file, 'utf8');
  const stat = fs.statSync(file);
  const readMs = now() - t;

  t = now();
  fullHighlight(content);
  samples.baseline.push(readMs + (now() - t));

  t = now();
  buildPlainBlocks(content);
  samples.plain.push(readMs + (now() - t));

  t = now();
  const blocks = buildHighlightedBlocks(content, language);
  const win = lineWindow(0, 800, 22.5, blocks.lines.length);
  joinBlockHtml(blocks.lines, win.start, win.end);
  samples.open.push(readMs + (now() - t));

  // 预取落缓存，模拟 hover 已经读过
  prefetchCache.set(file, { content, mtime: stat.mtimeMs, size: stat.size, truncated: false, readOnly: false });
  highlightBlockCache.set(file + '|' + stat.mtimeMs + '|' + stat.size, blocks);

  // 重复打开：预取命中 + 行块缓存命中，不读盘、不高亮
  t = now();
  const hit = prefetchCache.take(file, { mtime: stat.mtimeMs, size: stat.size });
  const cached = highlightBlockCache.get(file + '|' + stat.mtimeMs + '|' + stat.size);
  const win2 = lineWindow(0, 800, 22.5, cached ? cached.lines.length : 0);
  if (cached) joinBlockHtml(cached.lines, win2.start, win2.end);
  samples.repeat.push(now() - t);
  if (!hit) throw new Error('预取未命中');
}

const NL = String.fromCharCode(10);
const text = fs.readFileSync(file, 'utf8');
const meta = { bytes: fs.statSync(file).size, lines: text.split(NL).length };
const out = { meta };
for (const [key, values] of Object.entries(samples)) {
  const sorted = [...values].sort((a, b) => a - b);
  const at = (p) => sorted[Math.min(sorted.length - 1, Math.max(0, Math.ceil((p / 100) * sorted.length) - 1))];
  out[key] = { p50: at(50), p95: at(95) };
}
console.log(JSON.stringify(out));
`;

async function runJsPipeline(workspace, fileName) {
  const esbuildPkg = findEsbuildPkg();
  const esbuild = (await import(pathToFileURL(path.join(esbuildPkg, 'lib', 'main.js')).href)).default;
  const outfile = path.join(workspace, '.bench-entry.mjs');
  await esbuild.build({
    stdin: { contents: ENTRY_SOURCE, resolveDir: root, loader: 'ts' },
    bundle: true,
    platform: 'node',
    format: 'esm',
    outfile,
    logLevel: 'silent',
    external: ['node:*'],
  });
  const res = spawnSync(process.execPath, [outfile, path.join(workspace, fileName), String(iterations)], {
    encoding: 'utf8',
    windowsHide: true,
  });
  fs.rmSync(outfile, { force: true });
  if (res.status !== 0) {
    throw new Error(`JS 基准失败: ${res.stderr || res.stdout}`);
  }
  return JSON.parse((res.stdout || '').trim().split('\n').pop());
}

// ---------- 主流程 ----------

const wsbench = skipRust ? null : findWsbench();
if (!skipRust && !wsbench) {
  console.error('未找到 src-tauri/target/release/wsbench：先跑 `cargo build --release --features bench --bin wsbench`，或加 --js-only 跳过 Rust 侧');
}

const report = [];
const created = [];

try {
  for (const total of sizes) {
    process.stdout.write(`生成 ${total} 个文件的工作区… `);
    const workspace = buildWorkspace(total);
    created.push(workspace);
    console.log(path.dirname(workspace));

    const row = { files: total, scan: null, scanParallel: null, rescanDiff: null, indexDiff: null, jsSmall: null, jsBig: null };

    // 先跑 JS 侧：wsbench 的增量模式会改写样本文件，跑在后面会把 5k 行样本变成 8 字节
    row.jsSmall = await runJsPipeline(workspace, 'small_100.py');
    row.jsMid = await runJsPipeline(workspace, 'mid_1k.py');
    row.jsBig = await runJsPipeline(workspace, 'big_5k.py');
    row.js10k = await runJsPipeline(workspace, 'big_10k.py');

    if (wsbench) {
      row.scan = runWsbench(wsbench, workspace, 'serial')?.samplesMs ?? [];
      row.scanParallel = runWsbench(wsbench, workspace, 'parallel')?.samplesMs ?? [];
      if (total === 5000) {
        row.rescanDiff = runWsbench(wsbench, workspace, 'rescan-diff', 5)?.samplesMs ?? [];
        row.indexDiff = runWsbench(wsbench, workspace, 'index-diff', 5)?.samplesMs ?? [];
      }
    }
    report.push(row);
  }
} finally {
  if (!keep) {
    for (const dir of created) fs.rmSync(dir, { recursive: true, force: true });
  } else if (created.length) {
    console.log(`\n保留的临时工作区：\n${created.join('\n')}`);
  }
}

// ---------- 输出 ----------

const line = (label, samples) => {
  if (!samples || samples.length === 0) return `  ${label.padEnd(28)} —`;
  const s = stats(samples);
  return `  ${label.padEnd(28)} P50 ${fmt(s.p50).padStart(8)}ms   P95 ${fmt(s.p95).padStart(8)}ms   min ${fmt(s.min)} / max ${fmt(s.max)}`;
};

console.log('\n=== 工作区基准（每项 P50/P95，单位 ms）===');
for (const row of report) {
  console.log(`\n[${row.files} 文件]`);
  console.log(line('首扫（索引：串行）', row.scan));
  console.log(line('首扫（索引：rayon 并行）', row.scanParallel));
  console.log(line('增量检测（整树重扫）', row.rescanDiff));
  console.log(line('增量检测（索引增量）', row.indexDiff));
}

// JS 侧按 P50/P95 直接打印，不做聚合
for (const row of report) {
  console.log(`\n[${row.files} 文件 · 打开链路]`);
  const pairs = [
    ['打开 100 行 · 整段高亮', row.jsSmall?.baseline],
    ['打开 100 行 · 纯文本首帧', row.jsSmall?.plain],
    ['打开 100 行 · 分块高亮', row.jsSmall?.open],
    ['重复打开 100 行（缓存）', row.jsSmall?.repeat],
    ['打开 1k 行 · 整段高亮', row.jsMid?.baseline],
    ['打开 1k 行 · 纯文本首帧', row.jsMid?.plain],
    ['打开 1k 行 · 分块高亮', row.jsMid?.open],
    ['重复打开 1k 行（缓存）', row.jsMid?.repeat],
    ['打开 5k 行 · 整段高亮', row.jsBig?.baseline],
    ['打开 5k 行 · 纯文本首帧', row.jsBig?.plain],
    ['打开 5k 行 · 分块高亮', row.jsBig?.open],
    ['重复打开 5k 行（缓存）', row.jsBig?.repeat],
    ['打开 10k 行 · 整段高亮', row.js10k?.baseline],
    ['打开 10k 行 · 纯文本首帧', row.js10k?.plain],
    ['打开 10k 行 · 分块高亮', row.js10k?.open],
    ['重复打开 10k 行（缓存）', row.js10k?.repeat],
  ];
  if (row.jsBig?.meta) {
    const m = (x) => (x?.meta ? `${x.meta.lines} 行/${x.meta.bytes}B` : '—');
    console.log(`  （样本：100 行 ${m(row.jsSmall)} · 1k 行 ${m(row.jsMid)} · 5k 行 ${m(row.jsBig)} · 10k 行 ${m(row.js10k)}）`);
  }
  for (const [label, value] of pairs) {
    if (!value || value.p50 === undefined) {
      console.log(`  ${label.padEnd(28)} —`);
      continue;
    }
    console.log(`  ${label.padEnd(28)} P50 ${fmt(value.p50).padStart(8)}ms   P95 ${fmt(value.p95).padStart(8)}ms`);
  }
}
console.log('');
