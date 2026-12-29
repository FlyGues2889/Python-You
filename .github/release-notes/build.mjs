import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const tag = process.env.TAG;
if (!tag) {
  console.error('TAG is required');
  process.exit(1);
}

const exePath = process.env.EXE_PATH;
let sha = process.env.SHA256 || '';
if (!sha && exePath) {
  sha = createHash('sha256').update(readFileSync(exePath)).digest('hex');
}

const md = readFileSync('CHANGELOG.md', 'utf8').replace(/\r\n/g, '\n');
const lines = md.split('\n');
const head = new RegExp(`^##\\s+${tag.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?=\\s|$)`);
const start = lines.findIndex((line) => head.test(line));
if (start < 0) {
  console.error(`CHANGELOG.md has no section for ${tag}`);
  process.exit(1);
}
let end = lines.findIndex((line, index) => index > start && /^##\s/.test(line));
if (end < 0) end = lines.length;
const section = lines.slice(start, end).join('\n').trim();
if (!section) {
  console.error(`empty section for ${tag}`);
  process.exit(1);
}

const intro = readFileSync('.github/release-notes/intro.md', 'utf8').replace(/\r\n/g, '\n');
let body = intro.replace('{{SECTION}}', section);
// 首行用 HTML 注释携带校验值：GitHub 渲染时不显示，updater 仍从首行正则提取
if (sha) body = `<!-- sha256: ${sha} -->\n\n${body}`;

writeFileSync('release-notes.md', body, 'utf8');
console.log(`body=${body.length} section=${section.length} sha=${sha ? sha.slice(0, 12) : 'none'}`);
