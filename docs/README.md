# Python You 文档站

本目录同时是 GitHub Pages 的发布目录和文档站源码目录。

## 结构

| 路径 | 说明 |
|---|---|
| `site/` | 文档站源码：`index.html`、`main.ts`、`App.vue`、`DocTree.vue`、`content.ts` |
| `public/` | 站点根静态资源（`appIcon.ico`、`.nojekyll`） |
| `index.html`、`assets/`、`pyodide/`、`web/`、`appIcon.ico`、`.nojekyll` | 构建产物（由 `pnpm build:site` 生成，不要手改） |
| `web/` | 网页端页面与截图、说明 |

## 构建

```bash
pnpm dev:site      # 开发服务器，http://localhost:1422/docs/site/ 与 /web/
pnpm build:site    # 一次多页构建：先写 .site-build/，再同步进本目录
pnpm preview:site  # 按 /Python-You/ 子路径预览本目录，http://localhost:4174/
```

`scripts/sync-site.mjs` 只清理并覆盖 `assets/`、`web/`、`pyodide/`、`index.html`、`appIcon.ico`、`.nojekyll`，不会动 `site/` 与 `public/`。

## 内容

文档正文在 `site/content.ts`：`PAGES` 里的 `body` 是 HTML 片段，标题会自动补 `id` 供 `m3e-toc` 定位；分组由 `GROUPS` 定义，侧栏按文件树展示。

站点与网页端共用同一个 Vite 构建，`assets/` 里只有一份 `@m3e/web`、Material Symbols 字体与 Pyodide 运行时。
