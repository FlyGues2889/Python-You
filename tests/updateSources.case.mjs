// 更新下载源候选计算：auto 按序全试、固定源只走该源、缺校验值时过滤非 GitHub 源。
import {
  AUTO_UPDATE_SOURCE,
  isGithubSource,
  resolveUpdateSourceMode,
  selectDownloadUrls,
  sourceAllowed,
} from '../src/utils/updateSources';
import { test, assert, assertEq, assertDeepEq } from './harness.mjs';

const SHA = 'a'.repeat(64);
const SOURCES = [
  { id: 'github', label: 'GitHub Releases', url: 'https://github.com/o/r/releases/download/v1/x.exe', latencyMs: 220 },
  { id: 'ghfast', label: 'ghfast', url: 'https://ghfast.top/https://github.com/o/r/x.exe', latencyMs: 90 },
  { id: 'gh-proxy', label: 'gh-proxy', url: 'https://gh-proxy.com/https://github.com/o/r/x.exe', latencyMs: null },
];

test('主机判定：只认 https 的 github.com', () => {
  assert(isGithubSource(SOURCES[0]));
  assert(!isGithubSource(SOURCES[1]));
  assert(!isGithubSource('http://github.com/o/r/x.exe'));
});

test('有校验值时所有源可用；缺校验值时仅 GitHub 源可用', () => {
  for (const source of SOURCES) assert(sourceAllowed(source, true));
  assert(sourceAllowed(SOURCES[0], false));
  assert(!sourceAllowed(SOURCES[1], false));
  assert(!sourceAllowed(SOURCES[2], false));
});

test('auto 返回全部可用源且保持后端顺序（含测速不可用项，由下载阶段回退）', () => {
  assertDeepEq(selectDownloadUrls(SOURCES, undefined, true), SOURCES.map((s) => s.url));
  assertDeepEq(selectDownloadUrls(SOURCES, AUTO_UPDATE_SOURCE, true), SOURCES.map((s) => s.url));
});

test('固定某个源只返回该源', () => {
  assertDeepEq(selectDownloadUrls(SOURCES, 'ghfast', true), [SOURCES[1].url]);
});

test('缺校验值时非 GitHub 源被过滤，固定到镜像源返回空列表', () => {
  assertDeepEq(selectDownloadUrls(SOURCES, AUTO_UPDATE_SOURCE, false), [SOURCES[0].url]);
  assertDeepEq(selectDownloadUrls(SOURCES, 'ghfast', false), []);
  assertDeepEq(selectDownloadUrls(SOURCES, 'github', false), [SOURCES[0].url]);
});

test('配置的源不在清单中时按 auto 处理', () => {
  assertEq(resolveUpdateSourceMode(SOURCES, 'removed-mirror', true), AUTO_UPDATE_SOURCE);
  assertEq(resolveUpdateSourceMode(SOURCES, 'ghfast', true), 'ghfast');
  assertEq(resolveUpdateSourceMode(SOURCES, AUTO_UPDATE_SOURCE, true), AUTO_UPDATE_SOURCE);
  // 缺校验值时固定到镜像源也回落到 auto
  assertEq(resolveUpdateSourceMode(SOURCES, 'ghfast', false), AUTO_UPDATE_SOURCE);
  assertEq(resolveUpdateSourceMode(SOURCES, 'github', false), 'github');
});

test('输入为空或非法时不抛错', () => {
  assertDeepEq(selectDownloadUrls(undefined, 'auto', true), []);
  assertDeepEq(selectDownloadUrls([null, { id: 'x', label: 'x', url: '' }], 'auto', true), []);
  assertEq(resolveUpdateSourceMode(null, 'ghfast', true), AUTO_UPDATE_SOURCE);
  assertEq(selectDownloadUrls([], 'github', true).length, 0);
});
