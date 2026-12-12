// 架构不变量检查（ARCHITECTURE.md §2.1 / §5 阶段 1）：
//   ① src/ 内 import @tauri-apps/* 的文件只能是 src/utils/native.ts（桥唯一性）
//   ② src/utils/** 不得 import src/components/** 或 App.vue（层间单向）
//   ③ src/components/** 不得 import src-tauri/**
//   ④ 统计每个 .vue 的 defineExpose 项数与 ref<any> 出现处（目标态 ≤5 / 0，当前超标，只报告不失败）
// ①–③ 违规时退出码非零；④ 只打印。
//
// 用法：node tests/invariants.mjs
// 环境变量 PYSTUDIO_INVARIANTS_ROOT 可指定被检查的仓库根（默认本仓库；负向自检用）
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = process.env.PYSTUDIO_INVARIANTS_ROOT
  ? path.resolve(process.env.PYSTUDIO_INVARIANTS_ROOT)
  : path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(root, 'src');

const IMPORT_PATTERNS = [
  /(?:^|[\s;])import\s+(?:type\s+)?(?:[\w*{},\s$]+\s+from\s+)?['"]([^'"]+)['"]/gm, // import ... from 'x' / import 'x'
  /(?:^|[\s;])export\s+(?:type\s+)?(?:\*|\{[^}]*\})\s+from\s+['"]([^'"]+)['"]/gm, // export ... from 'x'
  /\bimport\(\s*['"]([^'"]+)['"]\s*\)/gm, // 动态 import('x')
];

const listFiles = (dir, out = []) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) listFiles(p, out);
    else if (/\.(ts|vue|js|mts)$/.test(e.name)) out.push(p);
  }
  return out;
};

const rel = (p) => path.relative(root, p).split(path.sep).join('/');
const files = listFiles(SRC).sort();

const problems = { bridge: [], layers: [], tauri: [] };

const importsOf = (file) => {
  const text = fs.readFileSync(file, 'utf8');
  const found = [];
  for (const re of IMPORT_PATTERNS) {
    re.lastIndex = 0;
    for (const m of text.matchAll(re)) {
      // 行号取 import/export 关键字所在行：正则的 (?:^|[\s;]) 前缀会把行首空白/换行吞进匹配，
      // 直接按 m.index 算会指到上一行
      const kw = Math.max(m[0].lastIndexOf('import'), m[0].lastIndexOf('export'));
      const line = text.slice(0, m.index + (kw >= 0 ? kw : 0)).split('\n').length;
      found.push({ spec: m[1], line });
    }
  }
  return found;
};

const resolveSpec = (file, spec) => {
  if (!spec.startsWith('.')) return null;
  const base = path.resolve(path.dirname(file), spec);
  for (const cand of [base, `${base}.ts`, `${base}.vue`, `${base}/index.ts`, `${base}.js`]) {
    if (fs.existsSync(cand) && fs.statSync(cand).isFile()) return rel(cand);
  }
  return rel(base);
};

for (const file of files) {
  const r = rel(file);
  for (const { spec, line } of importsOf(file)) {
    const target = resolveSpec(file, spec);
    const at = `${r}:${line}`;
    if (spec.startsWith('@tauri-apps') && r !== 'src/utils/native.ts') {
      problems.bridge.push(`${at} → ${spec}`);
    }
    if (r.startsWith('src/utils/') && target && (target === 'src/App.vue' || target.startsWith('src/components/'))) {
      problems.layers.push(`${at} → ${spec}`);
    }
    if (r.startsWith('src/components/') && (spec.includes('src-tauri') || (target ?? '').includes('src-tauri'))) {
      problems.tauri.push(`${at} → ${spec}`);
    }
  }
}

/* ---------- ④ defineExpose 项数与 ref<any> ---------- */

const stripComments = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/[^\n]*/g, '');

const countExposeEntries = (argSlice) => {
  const text = stripComments(argSlice).trim();
  if (!text) return 0;
  let depth = 0;
  let commas = 0;
  let hasContent = false;
  for (const ch of text) {
    if ('([{'.includes(ch)) { depth++; hasContent = true; continue; }
    if (')]}'.includes(ch)) { depth--; continue; }
    if (ch === ',' && depth === 0) { commas++; continue; }
    if (!/\s/.test(ch)) hasContent = true;
  }
  return hasContent ? commas + 1 : 0;
};

const exposeOf = (text) => {
  const results = [];
  const re = /defineExpose\s*\(/g;
  for (const m of text.matchAll(re)) {
    let i = m.index + m[0].length;
    let depth = 1;
    const start = i;
    while (i < text.length && depth > 0) {
      if ('([{'.includes(text[i])) depth++;
      else if (')]}'.includes(text[i])) depth--;
      i++;
    }
    const arg = text.slice(start, i - 1);
    const inner = arg.trim().replace(/^\{/, '').replace(/\}$/, '');
    results.push({ line: text.slice(0, m.index).split('\n').length, count: countExposeEntries(inner) });
  }
  return results;
};

const refAnyOf = (text) => {
  const out = [];
  for (const m of text.matchAll(/(?:const|let|var)\s+(\w+)\s*=\s*(?:shallow)?ref\s*<\s*any\s*>/g)) {
    const name = m[1];
    // 模板里 Vue 会自动解包 ref，所以调用点大多写作 `name?.xxx`（没有 .value），
    // 这里统计「除声明之外的全部引用点」，并单独给出 .value 形式的数量
    const total = [...text.matchAll(new RegExp(`\\b${name}\\b`, 'g'))].length - 1;
    const calls = [...text.matchAll(new RegExp(`\\b${name}\\.value\\b`, 'g'))].length;
    out.push({ line: text.slice(0, m.index).split('\n').length, name, total, calls });
  }
  return out;
};

/* ---------- 输出 ---------- */

const line = '─'.repeat(64);
console.log(`架构不变量检查（根目录 ${root}，源目录 ${rel(SRC)}/，共 ${files.length} 个源文件）`);
console.log(line);

const report = (num, name, list) => {
  if (list.length === 0) console.log(`PASS  ${num} ${name}：无违规`);
  else {
    console.log(`FAIL  ${num} ${name}：${list.length} 处违规`);
    for (const x of list) console.log(`        ${x}`);
  }
};

report('①', '桥唯一性：@tauri-apps 只允许出现在 src/utils/native.ts', problems.bridge);
report('②', '层间单向：src/utils/** 不依赖 src/components/** 或 App.vue', problems.layers);
report('③', '组件层不依赖 src-tauri/**', problems.tauri);

console.log(line);
console.log('④ defineExpose 项数 / ref<any> 出现处（目标：≤5 项、0 处 ref<any>；当前只报告不判定）');
const vues = files.filter((f) => f.endsWith('.vue')).sort();
let totalExpose = 0;
let totalRefAny = 0;
let totalCalls = 0;
const rows = [];
for (const f of vues) {
  const text = fs.readFileSync(f, 'utf8');
  const expose = exposeOf(text);
  const refAny = refAnyOf(text);
  if (expose.length === 0 && refAny.length === 0) continue;
  totalExpose += expose.reduce((a, b) => a + b.count, 0);
  totalRefAny += refAny.length;
  totalCalls += refAny.reduce((a, b) => a + b.total, 0);
  const exposeText = expose.length ? expose.map((e) => `${e.count} 项（第 ${e.line} 行）`).join(' + ') : '无';
  const refText = refAny.length
    ? refAny.map((r) => `${r.name}（第 ${r.line} 行，引用点 ${r.total} 处、其中 .value ${r.calls} 处）`).join(' + ')
    : '无';
  rows.push([rel(f), exposeText, refText]);
}
const widths = [0, 1].map((i) => Math.max(...rows.map((r) => r[i].length), 12));
console.log(`${'文件'.padEnd(widths[0])}  ${'defineExpose'.padEnd(widths[1])}  ref<any>`);
for (const r of rows) console.log(`${r[0].padEnd(widths[0])}  ${r[1].padEnd(widths[1])}  ${r[2]}`);
console.log(
  `合计：defineExpose ${totalExpose} 项、ref<any> ${totalRefAny} 处（经这些 ref 的子组件引用点 ${totalCalls} 处）；目标态 0 处，阶段 5 拆分前只报告`
);

const failed = problems.bridge.length + problems.layers.length + problems.tauri.length;
console.log(line);
console.log(failed === 0 ? '①–③ 全部通过；④ 见上表（不参与退出码）' : `①–③ 共 ${failed} 处违规`);
process.exit(failed === 0 ? 0 : 1);
