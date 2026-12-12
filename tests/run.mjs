// 测试运行器：把 tests/*.case.mjs 用仓库自带的 esbuild 打成临时 mjs，再用 node 跑。
//
// 为什么要打包：被测模块里有「无扩展名相对导入」（如 errorSummary.ts 里的 './i18n'），
// node 原生类型剥离解析不了；esbuild 顺带把 @codemirror/* 等依赖也打进来，用例侧不用关心解析。
//
// 用法：node tests/run.mjs [文件名过滤串...]
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');

const findEsbuildPkg = () => {
  const pinned = path.join(root, 'node_modules', '.pnpm', 'esbuild@0.25.12', 'node_modules', 'esbuild');
  if (fs.existsSync(path.join(pinned, 'bin', 'esbuild'))) return pinned;
  for (const name of fs.readdirSync(path.join(root, 'node_modules', '.pnpm'))) {
    if (!/^esbuild@/.test(name)) continue;
    const candidate = path.join(root, 'node_modules', '.pnpm', name, 'node_modules', 'esbuild');
    if (fs.existsSync(path.join(candidate, 'bin', 'esbuild'))) return candidate;
  }
  throw new Error('找不到 esbuild：请先在仓库根目录执行 pnpm install');
};

/** 用仓库自带 esbuild 包的 JS API（bin/esbuild 只是同一实现的 CLI 外壳，构建报错时会多打一坨自己的栈） */
const esbuild = (await import(pathToFileURL(path.join(findEsbuildPkg(), 'lib', 'main.js')).href)).default;

// pyodideEngine 的资源 import（.ttf?url 字体）在 Node 下无意义，alias 到桩文件
const fontStubPlugin = {
  name: 'font-stub',
  setup(build) {
    build.onResolve({ filter: /^@pyodide-cjk-font$/ }, () => ({
      path: path.join(here, '_stub_font_url.mjs'),
    }));
    build.onResolve({ filter: /\.ttf\?url$/ }, (args) => ({
      path: path.join(here, '_stub_font_url.mjs'),
    }));
  },
};

const filters = process.argv.slice(2);
const caseFiles = fs
  .readdirSync(here)
  .filter((f) => f.endsWith('.case.mjs'))
  .filter((f) => filters.length === 0 || filters.some((x) => f.includes(x)))
  .sort();

if (caseFiles.length === 0) {
  console.error('没有匹配的用例文件（tests/*.case.mjs）');
  process.exit(1);
}

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'pystudio-tests-'));
const results = [];

try {
  for (const file of caseFiles) {
    const entry = path.join(here, file);
    const outfile = path.join(tmpDir, `${file.replace(/\.case\.mjs$/, '')}.mjs`);

    console.log(`\n=== ${file} ===`);
    try {
      // buildSync 不支持 plugins；fontStubPlugin 是 onResolve 插件 → 必须用 async build
      await esbuild.build({
        entryPoints: [entry],
        bundle: true,
        format: 'esm',
        platform: 'node',
        target: 'node18',
        sourcemap: 'inline',
        outfile,
        absWorkingDir: root,
        logLevel: 'warning',
        plugins: [fontStubPlugin],
      });
    } catch (err) {
      console.log(`构建失败：${err.message}`);
      results.push({ file, exit: 1, pass: 0, fail: 0, built: false });
      continue;
    }

    const run = spawnSync(process.execPath, ['--enable-source-maps', outfile], {
      cwd: root,
      encoding: 'utf8',
      env: { ...process.env, PYSTUDIO_ROOT: root },
    });
    process.stdout.write(run.stdout || '');
    process.stderr.write(run.stderr || '');

    const pass = Number(/# tests \d+ pass (\d+) fail \d+/.exec(run.stdout || '')?.[1] ?? 0);
    const fail = Number(/# tests \d+ pass \d+ fail (\d+)/.exec(run.stdout || '')?.[1] ?? 0);
    results.push({ file, exit: run.status ?? 1, pass, fail, built: true });
  }
} finally {
  fs.rmSync(tmpDir, { recursive: true, force: true });
}

console.log('\n================ 汇总 ================');
let totalPass = 0;
let totalFail = 0;
let badFiles = 0;
for (const r of results) {
  const ok = r.built && r.exit === 0 && r.fail === 0;
  if (!ok) badFiles++;
  totalPass += r.pass;
  totalFail += r.fail;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${r.file.padEnd(26)} 断言 ${r.pass} 通过 / ${r.fail} 失败${r.built ? '' : '（构建失败）'}`);
}
console.log(`用例文件 ${results.length} 个：通过 ${results.length - badFiles}，失败 ${badFiles}；断言 ${totalPass} 通过 / ${totalFail} 失败`);
process.exit(badFiles === 0 ? 0 : 1);
