# Python You 教程 · 网页版

GitHub Pages 静态教程站点：内置 6 个教程系列 / 18 个阶段 / 125 个主题 / 75 组 283 道测验题，以及网页版代码编辑器和 Pyodide 运行环境。

## 部署（GitHub Pages）

1. 推送本目录到仓库的 `main` 分支。
2. 仓库 **Settings → Pages** → Source 选择 `Deploy from a branch` → 分支 `main` → 目录 `/docs`。
3. 保存后等待构建，访问 `https://<user>.github.io/<repo>/`。

## 本地预览

Pyodide 运行引擎通过 CDN 加载，需要 http/https，不能直接双击 `file://` 打开：

```bash
# 任意静态服务器均可，例如：
npx serve docs
# 或
python -m http.server 8080 -d docs
```

## 文件结构

| 文件 | 说明 |
|---|---|
| `index.html` | 页面骨架（顶栏 / 目录 / 正文 / 编辑器面板，m3e 组件） |
| `style.css` | 样式（亮暗主题、教程正文、代码块、测验、搜索、callout） |
| `app.js` | 核心逻辑（目录树、主题/API 搜索、内容渲染、编辑器、Pyodide、测验） |
| `tutorial-data.js` | 教程与题库数据（自动生成，勿手改） |
| `build-tutorial-data.mjs` | 从桌面端 `src/components/tutor/` 生成教程与题库数据 |
| `vendor/` | 本地资源：`m3e/all.bundle.js`（@m3e/web 组件库）、`material-symbols/`（图标字体） |
| `appIcon.ico` / `screenshoot*.png` | 站点图标与截图 |

> `all.bundle.js` 由 `all.min.js` 剥离 `export{...}` 并包 IIFE 生成——原生 ESM 在 `file://` 下被 CORS 阻止、且顶层变量会与页面脚本全局冲突，剥离后可用普通 `<script>` 直接加载。组件与图标字体都在本地，不依赖外部 CDN。

## 说明

- **组件与图标**：使用与桌面版相同的 `@m3e/web` 组件库（m3e-content-pane / m3e-button / m3e-search-bar / m3e-tree / m3e-split-pane 等）与 Material Symbols 图标字体。
- **主题**：亮/暗双主题，颜色 token 提取自桌面版 `theme.css`。
- **解释器**：仅使用 Pyodide（WebAssembly），首次运行需联网下载，之后走浏览器缓存；`numpy` 等第三方包按需懒加载。
- **教程内容**：支持系列 / 阶段 / 子分类、参考手册、表格、代码块、备注、callout 提示框、要点和贴士；打开主题后会记住位置，下次进入自动恢复。
- **搜索**：主题按标题与摘要匹配；函数 / 方法 / API 条目从教程表格派生，点击结果会打开对应主题并定位到具体小节或表格行。
- **测验**：单选、多选、填空、排序、代码五种题型；选择题与代码题结果保存在 `localStorage`，无需账号。
- **数据源**：教程内容与测验数据来自桌面版 `src/components/tutor/`，更新内容后运行 `node docs/build-tutorial-data.mjs` 重新生成；不要手改 `tutorial-data.js`。
- **双代码库**：`docs/` 是独立的前端实现，桌面端教程 UI 的改动不会自动同步到网页版；数据由生成脚本保持同步，交互与样式需要手动维护。
