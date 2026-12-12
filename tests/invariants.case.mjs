// 不变量脚本的负向自检：在临时目录里种入三类违规，确认 tests/invariants.mjs 真的能报出来。
// 没有这组用例的话，①–③ 的 PASS 可能只是检查逻辑失效后的假绿。
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { test, assert, assertEq } from './harness.mjs';

// here 不能取自 import.meta.url：本文件被 run.mjs 打包进临时目录后，import.meta.url 指向的是
// bundle 所在目录（与 bundle 同名），spawn 会递归执行自己。统一从 PYSTUDIO_ROOT（run.mjs 注入）
// 定位真实的 tests/ 目录。
const here = path.join(process.env.PYSTUDIO_ROOT || path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), 'tests');
const repo = process.env.PYSTUDIO_ROOT || path.resolve(here, '..');
const script = path.join(here, 'invariants.mjs');

const write = (root, rel, content) => {
  const p = path.join(root, rel);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, content, 'utf8');
};

const run = (root) =>
  spawnSync(process.execPath, [script], {
    encoding: 'utf8',
    cwd: os.tmpdir(),
    env: { ...process.env, PYSTUDIO_INVARIANTS_ROOT: root },
  });

test('不变量脚本：干净的最小目录树应全部通过', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'pystudio-inv-ok-'));
  try {
    write(root, 'src/utils/native.ts', "import { invoke } from '@tauri-apps/api/core';\nexport const x = invoke;\n");
    write(root, 'src/utils/pure.ts', "export const y = 1;\n");
    write(root, 'src/components/Widget.vue', '<script setup lang="ts">\nconst z = 1;\n</script>\n');
    const r = run(root);
    fs.rmSync(root, { recursive: true, force: true });
    assert(r.stdout.includes('PASS  ①'), `应通过①，实际输出：\n${r.stdout}`);
    assert(r.stdout.includes('PASS  ②'), `应通过②，实际输出：\n${r.stdout}`);
    assert(r.stdout.includes('PASS  ③'), `应通过③，实际输出：\n${r.stdout}`);
    assertEq(r.status, 0);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test('不变量脚本：三类违规都能被抓到并返回非零退出码', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'pystudio-inv-bad-'));
  try {
    write(root, 'src/utils/native.ts', "import { invoke } from '@tauri-apps/api/core';\nexport const x = invoke;\n");
    // ① 桥被绕过
    write(root, 'src/components/Widget.vue', "<script>\nimport { app } from '@tauri-apps/api/app';\n</script>\n");
    // ② utils 反向依赖组件层
    write(root, 'src/utils/badLayer.ts', "import Widget from '../components/Widget.vue';\nexport const w = Widget;\n");
    // ③ 组件层直接摸 Rust 侧
    write(root, 'src/components/Deep.vue', "<script>\nimport meta from '../../src-tauri/gen/meta';\n</script>\n");
    const r = run(root);
    fs.rmSync(root, { recursive: true, force: true });
    assertEq(r.status, 1, '有违规时退出码必须非零');
    assert(r.stdout.includes('src/components/Widget.vue:2 → @tauri-apps/api/app'), `①未报出：\n${r.stdout}`);
    assert(r.stdout.includes('src/utils/badLayer.ts:1 → ../components/Widget.vue'), `②未报出：\n${r.stdout}`);
    assert(r.stdout.includes('src/components/Deep.vue:2 → ../../src-tauri/gen/meta'), `③未报出：\n${r.stdout}`);
    assert(r.stdout.includes('①–③ 共 3 处违规'), `违规计数不对：\n${r.stdout}`);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test('不变量脚本：④ 统计只报告不参与退出码', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'pystudio-inv-count-'));
  try {
    write(
      root,
      'src/components/Big.vue',
      `<script setup lang="ts">
import { ref } from 'vue';
const childRef = ref<any>(null);
const a = 1;
defineExpose({ a, b: () => 1, c: () => 2 });
</script>
`
    );
    const r = run(root);
    fs.rmSync(root, { recursive: true, force: true });
    assert(r.stdout.includes('src/components/Big.vue'), `应列出 .vue 统计：\n${r.stdout}`);
    assert(r.stdout.includes('3 项'), `defineExpose 项数应为 3：\n${r.stdout}`);
    assert(r.stdout.includes('childRef'), `应列出 ref<any> 变量名：\n${r.stdout}`);
    assertEq(r.status, 0, '④ 超标不影响退出码');
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});
