# Python You 网页版

静态站点（GitHub Pages / `docs` 目录）：与桌面端共用同一套 Vue 前端，包含完整教程、测验、代码编辑器、输出终端与问题面板，Python 由浏览器内的 Pyodide 运行。

## 构建与预览

```bash
pnpm build:site    # 官网/文档 + 网页端，一次构建到 docs/
pnpm dev:site      # 站点开发服务器，http://localhost:1422/docs/site/ 与 /web/
pnpm preview:site  # 按 /<repo>/ 子路径预览 docs/，http://localhost:4174/
```

站点按仓库名部署到子路径 `/<repo>/`；仓库改名或使用自定义域名时用 `VITE_BASE` 覆盖：

```bash
VITE_BASE=/ pnpm build:site
```

不能直接双击 `file://` 打开；用其它静态服务器时，需要把 `docs/` 挂在 `/<repo>/` 路径下。

## 与桌面端、文档站共用资源

- 页面与交互来自 `src/`（`App.vue`、`CodeEditor.vue`、教程与测验组件等）；网页端入口是 `web/main.ts`，文档站入口是 `docs/site/main.ts`，两者由 `vite.config.site.ts` 一次构建。
- `docs/assets/` 里只有一份 `@m3e/web`、`vendor-vue`、Material Symbols 字体与 `PyodideCJK` 子集字体，网页端与文档站共用。
- Pyodide 运行时在构建时复制到站点根的 `docs/pyodide/`（`BASE_URL + pyodide/`），不依赖 CDN；版本跟随 `package.json` 的 `pyodide` 依赖。
- 教程与测验数据直接来自 `src/components/tutor/`，不再生成 `tutorial-data.js`。
- 网页端没有本机 Python、pip、插件目录、独立窗口与自动更新。工作区固定为浏览器内的虚拟工作区，代码保存在 `localStorage`，可在「文件」菜单下载。
- 字体：不加载任何品牌字体，中文使用系统字体，代码与终端使用 Consolas；Pyodide 绘图所需的中文字体为按教程字符集裁剪的子集（`web/assets/PyodideCJK.ttf`，新增大量汉字后运行 `python web/tools/build-cjk-font.py` 重新生成）。
- 网页端不提供 REPL 交互终端与包管理页，导航只保留代码编辑、学习与设置。
- 手机等窄屏（≤900px）只开放教程阅读，并隐藏测验入口；目录改为覆盖式抽屉，页面只保留「回到顶部」一个悬浮按钮。

## 文件结构

| 文件 | 说明 |
|---|---|
| `web/index.html` / `web/main.ts` | 网页端入口 |
| `web/public/` | 站点图标、截图、本说明（构建后到 `docs/web/`） |
| `docs/site/` | 官网与使用文档源码（`docs/site/index.html` 驱动，构建后入口到 `docs/index.html`） |
| `vite.config.site.ts` | 一次多页构建配置（文档站 + web，产物先到 `.site-build/` 再同步进 `docs/`） |
| `docs/assets/` | 两端共用的 JS/CSS/字体与各自页面的 chunk |
| `docs/pyodide/` | 两端共用的 Pyodide 运行时 |

## 部署（GitHub Pages）

1. 运行 `pnpm build:site` 并提交 `docs/`。
2. 仓库 **Settings → Pages** → Source 选择 `Deploy from a branch` → 分支 `main` → 目录 `/docs`。
3. 访问 `https://<user>.github.io/<repo>/` 进入官网，`/web/` 是网页端。
