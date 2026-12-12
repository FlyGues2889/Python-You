// 站点构建冒烟（B-21）：构建同步完成后校验产物与源目录的完整性。
// 只依赖 node 内置模块；任何缺失都以非零码退出，并打印具体文件名。
import { readdir, readFile, stat } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const docsDir = join(rootDir, 'docs');
const assetsDir = join(docsDir, 'assets');

const SITE_DIR = join(docsDir, 'site');
const PUBLIC_DIR = join(docsDir, 'public');
const SITE_REQUIRED = ['index.html', 'main.ts', 'App.vue'];
const ENTRIES = [
  { label: 'docs/index.html', file: join(docsDir, 'index.html') },
  { label: 'docs/web/index.html', file: join(docsDir, 'web', 'index.html') },
];

const failures = [];
const report = [];

const exists = async (path) => {
  try {
    await stat(path);
    return true;
  } catch {
    return false;
  }
};

const countFiles = async (dir) => {
  const entries = await readdir(dir, { withFileTypes: true });
  return entries.filter((entry) => entry.isFile()).length;
};

// 1) 源目录未被 sync 清理
const checkSourceDir = async (dir, label, required) => {
  if (!(await exists(dir))) {
    failures.push(`${label} 不存在（被清理或未检出）`);
    return;
  }
  let files = 0;
  try {
    files = await countFiles(dir);
  } catch (error) {
    failures.push(`${label} 无法读取：${error.message}`);
    return;
  }
  if (files === 0) {
    failures.push(`${label} 是空目录`);
    return;
  }
  const missing = [];
  for (const name of required) {
    if (!(await exists(join(dir, name)))) missing.push(name);
  }
  for (const name of missing) failures.push(`${label}${name} 缺失`);
  if (missing.length === 0) {
    report.push(required.length
      ? `${label} ${files} 个文件，关键源文件齐全`
      : `${label} ${files} 个文件，未被清理`);
  }
};

// 2) 入口 HTML 引用的 assets/ 资源逐个落盘校验
const collectAssetRefs = async (entry) => {
  let html = '';
  try {
    html = await readFile(entry.file, 'utf8');
  } catch {
    failures.push(`${entry.label} 不存在（构建未产出入口 HTML）`);
    return [];
  }
  const refs = new Set();
  for (const match of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
    const value = match[1];
    const cut = value.indexOf('assets/');
    if (cut === -1) continue;
    const name = value.slice(cut + 'assets/'.length).split(/[?#]/)[0];
    if (name) refs.add(name);
  }
  return [...refs];
};

const checkEntries = async () => {
  let total = 0;
  for (const entry of ENTRIES) {
    const refs = await collectAssetRefs(entry);
    if (!(await exists(entry.file))) continue;
    if (refs.length === 0) {
      failures.push(`${entry.label} 没有引用任何 assets/ 资源（构建异常）`);
      continue;
    }
    const missing = [];
    for (const name of refs) {
      total += 1;
      if (!(await exists(join(assetsDir, name)))) missing.push(name);
    }
    if (missing.length) {
      for (const name of missing) failures.push(`${entry.label} 引用的 assets/${name} 不存在`);
    } else {
      report.push(`${entry.label} 引用 ${refs.length} 个资源，全部存在`);
    }
  }
  return total;
};

await checkSourceDir(SITE_DIR, 'docs/site/', SITE_REQUIRED);
await checkSourceDir(PUBLIC_DIR, 'docs/public/', []);
const total = await checkEntries();

if (failures.length) {
  console.error(`站点构建校验失败：${failures.length} 项`);
  for (const line of failures) console.error(`  - ${line}`);
  process.exit(1);
}

console.log(`站点构建校验通过（${total} 个资源引用）`);
for (const line of report) console.log(`  ${line}`);
