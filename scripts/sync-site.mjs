// 把 .site-build 的构建产物同步进 docs/：源码（docs/site、docs/public）保持不动。
import { cp, rm } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const buildDir = join(rootDir, '.site-build');
const docsDir = join(rootDir, 'docs');

const generated = ['assets', 'web', 'pyodide', 'index.html', 'appIcon.ico', '.nojekyll'];

const sync = async () => {
  for (const name of generated) {
    await rm(join(docsDir, name), { recursive: true, force: true });
  }

  await cp(join(buildDir, 'assets'), join(docsDir, 'assets'), { recursive: true });
  await cp(join(buildDir, 'web'), join(docsDir, 'web'), { recursive: true });
  await cp(join(buildDir, 'pyodide'), join(docsDir, 'pyodide'), { recursive: true });
  // 文档站入口在 docs/site/index.html，构建后放到站点根
  await cp(join(buildDir, 'docs/site/index.html'), join(docsDir, 'index.html'));
  await cp(join(buildDir, 'appIcon.ico'), join(docsDir, 'appIcon.ico'));
  await cp(join(buildDir, '.nojekyll'), join(docsDir, '.nojekyll'));

  await rm(buildDir, { recursive: true, force: true });
  console.log('docs/ 已更新（文档站 + 网页端，共用 assets/ 与 pyodide/）');
};

await sync();
