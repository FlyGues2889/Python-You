# Python You 网页版

静态站点（GitHub Pages / `docs` 目录）：与桌面端共用同一套 Vue 前端，包含完整教程、测验、代码编辑器、输出终端与问题面板，Python 由浏览器内的 Pyodide 运行。

## 构建与预览

```bash
pnpm build:web     # 构建到 docs/（GitHub Pages 的 /docs 目录）
pnpm dev:web       # 本地开发，http://localhost:1421
```

构建产物按仓库名部署到子路径 `/<repo>/`；仓库改名或使用自定义域名时用 `VITE_BASE` 覆盖：

```bash
VITE_BASE=/ npx vite build --config vite.config.web.ts
```

本地预览用 Vite 的 preview（会按 `/Python-You/` 子路径提供 `docs/`，与 GitHub Pages 一致）：

```bash
pnpm preview:web
```

不能直接双击 `file://` 打开；用其它静态服务器时，需要把 `docs/` 挂在 `/<repo>/` 路径下。

## 与桌面端的关系

- 页面与交互来自 `src/`（`App.vue`、`CodeEditor.vue`、教程与测验组件等），网页端只新增了入口 `web/main.ts` 和构建配置 `vite.config.web.ts`；桌面端改动会在下次构建时自动带到网页版。
- 教程与测验数据直接来自 `src/components/tutor/`，不再生成 `tutorial-data.js`。
- Pyodide 运行时在构建时复制到 `docs/pyodide/`，不依赖 CDN；版本跟随 `package.json` 的 `pyodide` 依赖。
- 网页端没有本机 Python、pip、插件目录、独立窗口与自动更新。工作区固定为浏览器内的虚拟工作区，代码保存在 `localStorage`，可在「文件」菜单下载。
- 字体：不加载任何品牌字体，中文使用系统字体，代码与终端使用 Consolas；Pyodide 绘图所需的中文字体为按教程字符集裁剪的子集（`web/assets/PyodideCJK.ttf`，新增大量汉字后运行 `python web/tools/build-cjk-font.py` 重新生成）。
- 网页端不提供 REPL 交互终端与包管理页，导航只保留代码编辑、学习与设置。
- 手机等窄屏（≤900px）只开放教程阅读，并隐藏测验入口；目录改为覆盖式抽屉，页面只保留「回到顶部」一个悬浮按钮。

## 文件结构

| 文件 | 说明 |
|---|---|
| `web/index.html` / `web/main.ts` | 网页端入口 |
| `src/assets/index.web.css` | 网页端样式入口（无自定义字体） |
| `web/public/` | 站点图标、截图、`.nojekyll`、本说明 |
| `vite.config.web.ts` | 网页端构建配置（root=web，产物写入 docs） |
| `docs/` | 构建产物，提交到仓库供 GitHub Pages 分支部署 |

## 部署（GitHub Pages）

1. 运行 `pnpm build:web` 并提交 `docs/`。
2. 仓库 **Settings → Pages** → Source 选择 `Deploy from a branch` → 分支 `main` → 目录 `/docs`。
3. 访问 `https://<user>.github.io/<repo>/`。
