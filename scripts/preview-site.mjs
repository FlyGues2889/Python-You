// 本地预览 docs/：按站点根目录提供文件，让 /web/ 与文档站在同一服务器下可用。
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { dirname, extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'docs');
const port = Number(process.env.PORT) || 4174;
// 与 GitHub Pages 的项目子路径保持一致：/Python-You/ 下的地址映射到 docs/ 根
const base = (process.env.VITE_BASE || '/Python-You/').replace(/\/?$/, '/');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.ttf': 'font/ttf',
  '.woff2': 'font/woff2',
  '.wasm': 'application/wasm',
  '.whl': 'application/octet-stream',
  '.zip': 'application/zip',
  '.txt': 'text/plain; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
};

const send = (res, status, headers, body) => {
  if (res.destroyed || res.writableEnded) return;
  try {
    res.writeHead(status, headers);
    res.end(body);
  } catch {}
};

const server = createServer(async (req, res) => {
  // 浏览器取消请求、预览页刷新都会断开连接；监听错误避免整进程退出
  req.on('error', () => {});
  res.on('error', () => {});

  try {
    const url = new URL(req.url || '/', 'http://localhost');
    let pathname = decodeURIComponent(url.pathname);
    if (base !== '/' && pathname.startsWith(base)) pathname = `/${pathname.slice(base.length)}`;
    if (pathname.endsWith('/')) pathname += 'index.html';
    const file = normalize(join(rootDir, pathname));
    if (!file.startsWith(rootDir)) {
      send(res, 403, { 'content-type': 'text/plain; charset=utf-8' }, 'Forbidden');
      return;
    }
    const body = await readFile(file);
    send(
      res,
      200,
      { 'content-type': MIME[extname(file)] || 'application/octet-stream', 'cache-control': 'no-cache' },
      req.method === 'HEAD' ? undefined : body,
    );
  } catch {
    send(res, 404, { 'content-type': 'text/plain; charset=utf-8' }, '404 Not Found');
  }
});

server.on('error', (error) => {
  console.error(`预览服务启动失败：${error.message}`);
  process.exit(1);
});

// 单个请求里的意外异常不带走整个预览服务
process.on('uncaughtException', (error) => {
  console.error(`[preview] ${error?.stack || error}`);
});

process.on('unhandledRejection', (reason) => {
  console.error(`[preview] ${reason?.stack || reason}`);
});

server.listen(port, () => {
  console.log(`文档站：http://localhost:${port}${base}`);
  console.log(`网页端：http://localhost:${port}${base}web/`);
});
