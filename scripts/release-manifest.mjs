// 生成站点托管的版本清单 docs/update/latest.json。
//
// 两种输入：
//   1) 发布构建：TAG + EXE_PATH（release.yml 在资产上传、正文写入之后调用）
//   2) 引导/补录：--from-api <tag>，从 GitHub Release API 取正文、资产大小与发布时间
// 公共镜像前缀来自 .github/release-notes/mirrors.json，URL 规则为「前缀 + GitHub 原始地址」。
import { readFileSync, writeFileSync, statSync, mkdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { basename, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const argOf = (name) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
};

const repo = process.env.GITHUB_REPOSITORY || 'FlyGues2889/Python-You';
const fromApiTag = argOf('--from-api');
const tag = (fromApiTag || argOf('--tag') || process.env.TAG || '').trim();
const exePath = argOf('--exe') || process.env.EXE_PATH || '';
const outPath = resolve(rootDir, argOf('--out') || 'docs/update/latest.json');

if (!tag) {
  console.error('tag is required: pass --tag <vX.Y.Z> / --from-api <tag> or set TAG');
  process.exit(1);
}

const version = tag.replace(/^v/, '');
const assetPattern = /^Python-You-green-(.+)-windows-x64\.exe$/;
const mirrorList = JSON.parse(readFileSync(resolve(rootDir, '.github/release-notes/mirrors.json'), 'utf8'));

const buildSources = (githubUrl) => {
  const list = [{ id: 'github', label: 'GitHub Releases', url: githubUrl }];
  for (const m of mirrorList) {
    if (!m || !m.id || !m.prefix || !/^https:\/\//.test(m.prefix)) {
      console.error(`invalid mirror entry: ${JSON.stringify(m)}`);
      process.exit(1);
    }
    const prefix = m.prefix.endsWith('/') ? m.prefix : `${m.prefix}/`;
    list.push({ id: m.id, label: m.label || m.id, url: `${prefix}${githubUrl}` });
  }
  return list;
};

const fail = (message) => {
  console.error(message);
  process.exit(1);
};

// 发布说明首行只给更新器校验用（`sha256: ...` 或 `<!-- sha256: ... -->`），清单与展示层都不需要
const stripShaHeader = (text) => {
  const lines = text.split('\n');
  if (/^\s*(?:<!--\s*)?sha256:/i.test(lines[0] || '')) lines.shift();
  return lines.join('\n').trimStart();
};

let manifest;

if (fromApiTag) {
  const api = `https://api.github.com/repos/${repo}/releases/tags/${tag}`;
  const resp = await fetch(api, {
    headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'Python-You-release-manifest' },
  });
  if (!resp.ok) fail(`GitHub API ${api} returned ${resp.status}`);
  const release = await resp.json();
  const asset = (release.assets || []).find((a) => assetPattern.test(a.name));
  if (!asset) fail(`release ${tag} has no asset matching ${assetPattern}`);
  const body = (release.body || '').replace(/\r\n/g, '\n');
  const shaMatch = body.split('\n')[0].match(/sha256:\s*([0-9a-f]{64})/i);
  if (!shaMatch) fail(`release ${tag} body first line has no sha256`);
  if (!release.published_at) fail(`release ${tag} has no published_at`);
  manifest = {
    schema: 1,
    version,
    tag,
    publishedAt: release.published_at,
    repoUrl: `https://github.com/${repo}`,
    notes: stripShaHeader(body),
    asset: { name: asset.name, size: asset.size, sha256: shaMatch[1].toLowerCase() },
    sources: buildSources(asset.browser_download_url),
  };
} else {
  if (!exePath || !existsSync(exePath)) fail(`exe not found: ${exePath || '(empty EXE_PATH)'}`);
  const name = basename(exePath);
  const nameMatch = name.match(assetPattern);
  if (!nameMatch) fail(`asset name does not follow convention: ${name}`);
  if (nameMatch[1] !== version) fail(`asset version ${nameMatch[1]} does not match tag ${tag}`);
  const sha256 = createHash('sha256').update(readFileSync(exePath)).digest('hex');
  const size = statSync(exePath).size;
  const notesPath = resolve(rootDir, 'release-notes.md');
  if (!existsSync(notesPath)) fail('release-notes.md not found (run .github/release-notes/build.mjs first)');
  const rawNotes = readFileSync(notesPath, 'utf8').replace(/\r\n/g, '\n');
  const firstLine = rawNotes.split('\n')[0] || '';
  const shaMatch = firstLine.match(/sha256:\s*([0-9a-f]{64})/i);
  if (!shaMatch) fail('release-notes.md first line has no sha256');
  if (shaMatch[1].toLowerCase() !== sha256) {
    fail(`sha256 mismatch: release-notes has ${shaMatch[1].slice(0, 12)}…, exe is ${sha256.slice(0, 12)}…`);
  }
  let publishedAt = process.env.PUBLISHED_AT || '';
  if (!publishedAt) {
    try {
      publishedAt = execFileSync('gh', ['release', 'view', tag, '--json', 'publishedAt', '-q', '.publishedAt'], {
        encoding: 'utf8',
        cwd: rootDir,
      }).trim();
    } catch (error) {
      fail(`cannot read publishedAt via gh (set PUBLISHED_AT to override): ${error.message}`);
    }
  }
  const published = Date.parse(publishedAt);
  if (Number.isNaN(published)) fail(`invalid publishedAt: ${publishedAt}`);
  const githubUrl = `https://github.com/${repo}/releases/download/${tag}/${encodeURIComponent(name)}`;
  manifest = {
    schema: 1,
    version,
    tag,
    publishedAt: new Date(published).toISOString().replace(/\.\d{3}Z$/, 'Z'),
    repoUrl: `https://github.com/${repo}`,
    notes: stripShaHeader(rawNotes),
    asset: { name, size, sha256 },
    sources: buildSources(githubUrl),
  };
}

const text = `${JSON.stringify(manifest, null, 2)}\n`;
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, text, 'utf8');
console.log(`manifest written: ${outPath}`);
console.log(`version=${manifest.version} sha=${manifest.asset.sha256.slice(0, 12)} size=${manifest.asset.size} sources=${manifest.sources.map((s) => s.id).join(',')}`);
