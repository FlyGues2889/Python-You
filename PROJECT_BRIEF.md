# 要遵守的内容（AI 协作规则）

> 以下为仓库内现有 AI 提示词/规则文件的规则原文。任何会话在修改本项目前必须先遵守；本文件其余部分是项目认知，不能覆盖这些规则。
> 已检查的位置：根目录 `AGENTS.MD`、`.codeartsdoer/AGENTS.md`、`.claude/settings.local.json`、`.codeartsdoer/{mcp,mem-exp-config,package}.json`。后三处为空配置、关闭的记忆功能或工具配置，不含提示词规则，故只列入口不入正文。
> 标题层级按本文档调整以便阅读，规则文字未改。

## 来源 1：根目录 `AGENTS.MD`（完整规则）

### 沟通

- 面向用户的叙述默认使用简体中文； 代码、命令和技术标识保持英文。
- 先给影响与结论，再给行动、待决策和必要证据； 没有对应内容就省略。
- 使用简洁、连贯的段落； 只有确实适合并列比较或按步骤执行时才使用列表。
- 使用具体、简单的词，避免无意义术语、套话、重复总结和未经请求的对比。
- 技术细节只保留对理解结论、判断风险或复现结果有帮助的部分。

### 指令优先级

- 遵守系统、平台和安全约束。
- 用户当前明确指令优先于 Skill、历史记忆和默认偏好。
- 项目目录中的 `AGENTS.md` 只在该项目范围内补充或覆盖全局规则。

### 执行方式

- 用户表示要开始新工作或修复现有问题时，持续推进，直到用户的目标完成，在目标方向上自主推进。
- 向用户提问之前，先完成上下文里已经授权、并且能把下一步变成可审查结果的工作。 用户批准的应该是具体、可检查的结果。
- 用户建议不适合目标时直接说，不要迎合。
- 不要因为假想风险，主动加警告、免责声明、审批流程或安全/合规清单。
- 对于不必要的解释和功能添加和非对模块的解释说明不要生成代码注释。

### 测试与验证

- 不要为影响小、只是复述实现的改动写测试。
- 跑与本次改动相称的测试，并完成必要检查。 这些通过之后，只有出现新改动、新失败或尚未解决的疑点时，才扩大或重复测试； 否则继续把任务做完。
- 收尾删掉本次产生、之后用不上的临时文件。

### 工具与并行

- 搜索文件或文本优先使用 `rg`、`rg --files`； 独立的读取和查询尽量批量执行。
- 网页控制台无 CLI/API 时用已登录的Chrome浏览器。
- 只有存在真正独立的工作流，且委派能节省时间或提升质量时才使用子 Agent。
- 共享状态、连续决策和简单任务由当前 Agent 直接完成； 委派任务必须有明确输入、输出和完成判据，最终结论由主 Agent 汇总并验证。

### 规则来源

- 全局规则维护在当前生效的 canonical `AGENTS.md` 只作兼容入口，不复制规则正文。
- 项目事实、生产状态、历史决策和对外契约以项目级 `AGENTS.md` , `REQUIREMENTS.md` 及其指定的脚本、探针、决策记录和合同文件为准。

## 来源 2：`.codeartsdoer/AGENTS.md`（工程上下文）

### Engineering Context

```json
{
  "Language Context": [
    "TS",
    "TS_Strict",
    "TS_ESM"
  ],
  "Architecture Stack": [
    "Vue"
  ]
}
```

## 来源 3：其它 AI 工具文件（已检查，无提示词规则）

- `.claude/settings.local.json`：只有 `permissions.allow` 命令白名单（`cargo check`、`pnpm build`、`npx tsc`、`echo`、`grep`、读取 `/tmp`），不含行为规则。
- `.codeartsdoer/mcp/mcp_settings.json`：`{"mcpServers": {}}`，空。
- `.codeartsdoer/mem-exp-config.json`：经验检索/收集/反思全部关闭，仅保留运行时间段。
- `.codeartsdoer/package.json`：只依赖 `@opencode-ai/plugin`。
- `.arts/extensions.json`、`.vscode/extensions.json`：编辑器扩展推荐，不是提示词。

---

# Python You 项目交接简报

> 基线：`main` / v0.4.11 / 2026-12-08（本轮站点 / 演示引擎 / 触摸交互 / 教程改动已分类提交，尚未推送）。
> 本文是**当前仓库的实测认知**，供主规划会话与各分对话直接复用；不是需求文档，也不替代 `REQUIREMENTS.md`。
> 文中所有数字、文件位置、行为都以本仓库当前代码为准；改动前请先复核对应文件。

---

## 0. 30 秒结论

- 这是一个 **Windows 桌面端 Python 学习 IDE**：Tauri 2 + Vue 3 + TypeScript + Vite 6 + `@m3e/web`，单窗口 1360×768，无系统标题栏。
- 执行引擎：**本机 Python 子进程 → Pyodide（WASM Worker）**；演示模式只在设置中显式开启，**不再作为引擎不可用时的自动回退**。选择、并发闸门、stdin 分流、失败归类统一在 `src/engine/orchestrator.ts`。
- 内容侧内置 **6 个教程系列 / 18 个阶段 / 125 个主题** 和 **75 组 / 283 道测验题**；教程数据同时供桌面端与网页版使用。
- 网页版与桌面端**共用同一套 Vue 前端**（入口 `web/main.ts`），产物在 `docs/web/`；`docs/` 根目录是**文档站**（源码 `docs/site/`，同样是 Vue + m3e），与网页端由同一次构建产出、共用 `assets/` 与 `pyodide/`。窄屏（≤900px）只开放教程阅读。
- v0.3.8 新增**插件系统**（与 WorkSpace 同级的 `plugins/` 目录、`plugin.json`、教程注入、导航面板、主题、CSS、Blob 模块脚本）。
- v0.4.1 新增**全局底部状态栏**、设置页分类导航与对比度、本地数据总览；插件支持移除与文件变化自动重扫；教程内容整体重写。
- v0.4.5 新增**多编辑器分组 / 独立窗口 / 教程分栏 / 命令面板**，并把插件系统升级为**权限确认 + Host API + 插件设置与诊断**。
- v0.4.11 新增**网页版共享前端 / 移动端教程阅读 / 语法检查与问题面板 / 测验代码题分栏与草稿 / 文件拖拽移动 / REPL 续行与状态保留**。
- 当前未发布改动：演示引擎改为手写表达式求值（不再依赖 `eval`）、文档站迁移到 `docs/site/`（源码与发布同目录，构建产物由 `scripts/sync-site.mjs` 同步）、触摸/移动端交互与教程内容修正；版本号仍为 `0.4.11`。
- 当前健康度：`pnpm typecheck` / `pnpm build` / `pnpm build:site` / `cargo test` 通过；本地测试 **184 通过 / 0 失败**（19 个用例文件，含 `demoEvaluator` / `engineUnavailable`）；架构不变量检查 **13 处违规**（全部是 `@tauri-apps` 桥接）；`docs/` 共 **35 MB**（含文档站源码、共享 assets 与 Pyodide 运行时）。
- 本轮改动按站点构建 / 演示引擎 / 触摸交互 / 教程内容分类提交，尚未推送；版本号保持 `0.4.11`。

---

## 1. 产品定位与运行形态

- 面向 Python 初学者的“开箱即用”学习工具：不要求本机装 Python，也能用内置 WASM 引擎读教程、跑示例、做测验。
- 核心页面（左侧 nav rail）：代码编辑（explorer）、学习（tutorial）、交互终端（console）、扩展包（packages）、设置（settings），以及插件贡献的导航面板；窗口底部是全局状态栏（任务、通知、光标、引擎、更新）。
- 桌面端负责真实文件系统、本机解释器、pip、进程管理、自更新；网页版复用同一套 Vue 前端（入口 `web/main.ts`），提供教程、测验、编辑器、输出终端与问题面板，没有本机 Python、pip、插件、独立窗口和自更新；窄屏（≤900px）只开放教程阅读。文档站是同一仓库的第二套入口 `docs/site/`，与网页端一次构建、共用前端资源。
- Windows 特性明显：单文件绿色版 exe、`python.exe`/`py` 启动器探测、Windows 保留文件名校验、批处理替换自身完成更新。

窗口与安全配置（`src-tauri/tauri.conf.json`）：

| 项 | 值 |
|---|---|
| productName / identifier | `python-you` / `com.lvifly.python-you` |
| 窗口 | 1360×768，最小 1200×720，居中，`decorations: false`，`transparent: true` |
| 生产 CSP | `script-src 'self' blob:`（**没有** `unsafe-eval`）、`style-src 'self' 'unsafe-inline'`、`connect-src` 仅 GitHub 相关域名 + IPC |
| 开发 CSP | 额外允许 `'unsafe-eval'`、`localhost:1420`、`ws://localhost:1420` |
| bundle | `active: true`，`targets: []`，图标 `icons/appIcon.ico` |

---

## 2. 技术栈与版本

- 前端：Vue `^3.5.13`、TypeScript `^7.0.2`、Vite `^6.0.3`、`@m3e/web ^2.13.8`（原生 Web Components，shadow DOM；2026-12-04 由 2.10.0 升级）、`highlight.js ^11.11.1`、`pinia ^3.0.4` 已装但主链路基本用模块级 `ref` 单例。
- 编辑器：**自研 textarea + 高亮 `<pre>` 叠层**，不是 CodeMirror/Monaco；只借用 `@lezer/python`、`@codemirror/lang-python` 做缩进解析。
- 执行：本机 CPython 子进程；浏览器内 `pyodide ^314.0.3`，运行时文件由 Vite 复制到 `/pyodide/`。
- 站点构建：`docs/site/main.ts` 与 `web/main.ts` 两个入口，`vite.config.site.ts` 以仓库根为 root、base 为 `/<repo>/`，先构建到 `.site-build/`，再由 `scripts/sync-site.mjs` 同步进 `docs/`（源码 `docs/site/`、`docs/public/` 保留）。
- 共用资源：两个入口共享同一份 `@m3e/web`、Material Symbols 字体、`vendor-vue` 与 Pyodide 运行时（`docs/assets/` + `docs/pyodide/`）。
- 文档站布局：`docs/site/App.vue` 复用教程页结构（264px 文件树侧栏 + `m3e-content-pane` + `m3e-toc`）。
- 桌面：Tauri 2 + Rust；`reqwest`、`sha2`、`regex`、`chrono` 用于自更新。
- 包管理：pnpm（lockfile 在仓库根）。CI 使用 Node 22 + pnpm 11.8.0。
- 语言：界面文案目前只有 `zh` 一套（`src/utils/i18n.ts` 的 `translations.zh`），设置页的“语言”目前没有实际多语言分支。

### 2.1 组件文档 MCP（`@m3e/mcp`，2026-12-04 加入）

- 作用：把 `@m3e/web` 的 Custom Elements Manifest 通过 MCP 暴露给 AI 助手，只读查询组件 API（属性、properties、方法、slot、事件、CSS parts/CSS 变量、用法示例），不执行代码、不改项目。
- 安装：`pnpm add -D @m3e/mcp`，当前 `2.13.8`（2.13.9 已被 pnpm 供应链策略拦下）。**它是开发期工具，不要放回 `dependencies`。**
- 工具（6 个）：`list_components`、`get_component`、`search_components`、`get_usage_example`、`get_react_wrapper`、`list_css_properties`。
- 启动：默认 stdio，`npx -y @m3e/mcp`；HTTP 模式 `npx -y @m3e/mcp --http`，默认 `127.0.0.1:3333/mcp`，无鉴权，只绑回环。
- 已注册到 OpenCode 全局配置 `C:\Users\LviFly\.config\opencode\opencode.json`：

  ```json
  "mcp": {
    "servers": {
      "m3e": { "type": "local", "command": ["npx", "-y", "@m3e/mcp"] }
    }
  }
  ```

  已实测生效：`m3e` 工具组出现在会话里，`list_components` 返回 145 个组件。`npx` 优先用仓库内本地 bin，离线可用。
- 版本注意：该 MCP 自带 `@m3e/web ^2.13.8`，文档按 2.13.8 的 manifest 生成（145 个组件）；应用已同步到 `@m3e/web 2.13.8`，两者一致。若以后只升级其中一边，以应用实际安装版本为准。

---

## 3. 目录地图

```
pystudio/
├─ web/                         网页端入口（main.ts / index.html / public / Pyodide CJK 子集字体）
├─ docs/                         GitHub Pages 发布目录：文档站入口/产物 + 源码（site/、public/）+ 网页端（web/）
├─ docs/site/                    文档站源码（index.html / main.ts / App.vue / DocTree.vue / content.ts）
├─ docs/public/                  站点根静态资源（appIcon.ico / .nojekyll）
├─ scripts/                      site 构建同步与本地预览脚本
├─ vite.config.site.ts           站点构建配置：docs/site 与 web/ 两个入口，共享 m3e/字体/Pyodide
├─ src/                         共享前端（126 个源文件，不含字体）
│  ├─ App.vue                   总装配：导航、对话框、工作区、插件宿主桥接、启动流程
│  ├─ main.ts                   createApp(App).mount
│  ├─ types.ts                  FSItem / EditorTab / ConsoleOutput / RunResult / AppConfig
│  ├─ types/tutorial.ts         教程数据类型（组件与 utils 共用）
│  ├─ types/plugin.ts           插件清单、权限、扩展点与诊断契约
│  ├─ types/quiz.ts             测验题型与判分期望
│  ├─ types/palette.ts          命令面板条目
│  ├─ composables/
│  │  ├─ useEditorTabs.ts       标签会话、未保存确认、mtime 冲突、会话恢复
│  │  ├─ useLearningSession.ts  教程/测验会话、判分、返回教程/测验
│  │  ├─ useSplitLayout.ts      分栏比例持久化
│  │  └─ useEditorCommands.ts   编辑器命令总线（撤销态、光标、复制结果）
│  ├─ engine/
│  │  ├─ orchestrator.ts        选引擎、并发闸门、stdin、依赖预装、失败归类
│  │  ├─ types.ts               ExecutionBackend / BackendCapabilities 契约
│  │  └─ backends/{native,pyodide,demo}.ts
│  ├─ components/
│  │  ├─ CodeEditor.vue         2170 行 / 77 KB：编辑器全部交互
│  │  ├─ TerminalPanel.vue      输出终端 + stdin 输入行 + 图片放大
│  │  ├─ REPLConsole.vue        交互终端页
│  │  ├─ FileTree.vue / FileTreeNode.vue
│  │  ├─ PackageManager.vue     pip / Pyodide 包管理
│  │  ├─ SettingsView.vue       设置页（插件页接入 PluginSettingsView）
│  │  ├─ StatusBar.vue          底部状态栏：任务、通知中心、行列、引擎、更新
│  │  ├─ PluginSettingsView.vue 插件概览/已安装/扩展能力/主题/设置/权限/诊断
│  │  ├─ PluginPermissionDialog.vue / PluginPanel.vue
│  │  ├─ CommandPalette.vue     命令面板（Ctrl+Shift+P）
│  │  ├─ CodeUsageTooltip.vue
│  │  ├─ ContextMenu.vue / PageHeader.vue / EditorPreview.vue
│  │  ├─ selfComponents/{iconButton,loadingModal}.vue
│  │  └─ tutor/                 教程/测验 UI、数据、搜索
│  ├─ utils/                    桥接层、引擎适配、存储、i18n、插件、格式化等
│  └─ assets/                   theme.css / base.css / index.css / index.web.css / font.css / fonts
├─ src-tauri/
│  ├─ src/lib.rs                命令注册 + 退出清理
│  ├─ src/fs.rs                 工作区白名单、CRUD、默认工作区、临时工作区
│  ├─ src/python.rs             解释器探测、子进程流式执行、REPL、pip
│  ├─ src/updater.rs            GitHub Release 检查、下载、校验、替换重启
│  ├─ src/download.rs           Python 安装包下载
│  ├─ build.rs                  从 git remote 推导 repo slug + 写入构建时间
│  └─ tauri.conf.json
├─ docs/                        GitHub Pages 发布目录：文档站（根）+ 网页端（web/）
├─ tests/                       本地测试运行器与 19 个用例文件（被 gitignore）
├─ plugins/                     本地插件模板（被 gitignore；含 liquid-glass、example-plugin、permission-demo）
├─ dist/                        前端构建产物（被 gitignore）
├─ REQUIREMENTS.md              需求基线（被 gitignore，当前内容停在 v0.3.72）
├─ problem.md                   历史问题清单（被 gitignore）
└─ README.md                    产品说明（教程数字已过期）
```

---

## 4. 启动链路与持久化

`App.vue` 的 `onMounted` 顺序（约 580–717 行）：

1. Tauri 环境下登记 `detect-python` 后台任务并异步 `nativePython.detect()`。
2. 挂 `pythonRunner.onEngineLoading`（标题栏 Pyodide 加载指示）。
3. 非演示模式时 `pythonRunner.warmUpPyodide()`：本机 Python 可用则跳过，否则后台拉起 Worker/WASM。
4. 恢复工作区：
   - 有保存的 `python_you_workspace_root` → `set_workspace_root` → 读一层目录 → 启动 watcher。
   - 失败或首次 → `ensure_default_workspace()`（应用数据目录下的 `WorkSpace`）→ 再读目录。
   - 纯浏览器 → 从 `python_you_workspace` 恢复虚拟树，否则用 `DEFAULT_WORKSPACE_ITEMS`。
5. 读 `python_you_config` 合并默认配置；字号钳制到 12–24；网页端强制 `interpreter = 'pyodide'`。
6. 打开 `/main.py`（若存在），再 `restoreSession()` 恢复标签与光标。
7. `updateTheme()` + 监听系统暗色变化；`beforeunload` 时 `saveSession()`。
8. 首次启动欢迎弹窗（`python_you_welcome_shown` 只写一次）。
9. `nativePython.applyInterpreter(config.interpreter)`。
10. 未关闭自动更新时 `checkUpdateOnStartup()`（静默、失败不打扰）。

关键 localStorage 键（统一经 `safeStorage`，不可用时退化为内存存储）：

| 键 | 内容 |
|---|---|
| `python_you_config` | `AppConfig` |
| `python_you_workspace` | 纯浏览器虚拟工作区树 |
| `python_you_workspace_root` | 最近打开的原生工作区根目录 |
| `python_you_session` | 打开的标签、活动标签、光标 |
| `python_you_welcome_shown` | 首次引导标记 |
| `python_you_plugins` | 插件元数据：id/name/version/enabled/dir/声明权限/已授权权限 |
| `python_you_plugin_config_<id>` / `python_you_plugin_storage_<id>` | 插件设置 / 插件私有存储 |
| `python_you_quiz_answers` / `python_you_quiz_results` | 测验作答 / 判分结果 |
| `python_you_completed_topics` | 教程完成态 |
| `python_you_last_tutorial_topic` + 每系列 `python_you_last_series_topic_<id>` | 教程断点 |
| `python_you_installed_packages` / `python_you_recent_packages` | 应用侧包记录 |

---

## 5. 执行引擎

### 5.1 契约

`src/engine/types.ts` 定义 `ExecutionBackend`：`available / runScript / runStatement / requestInput? / loadPackage / uninstall / listInstalled / stop`。后端只负责执行与产出 `ConsoleOutput`；选引擎、并发闸门、REPL 回显、stdin 分流、失败归类都在编排层。

能力矩阵：

| 能力 | native | pyodide | demo |
|---|---|---|---|
| streaming | ✅ | ✅ | ❌（攒完一次输出） |
| images | ✅ | ✅ | ❌ |
| stdin | ✅ | ✅ | ❌ |
| replStdin | ✅ | ❌（明示不支持） | ❌ |
| interrupt | `process`（杀子进程） | `worker-reset`（终止 Worker，会话重置） | `none` |
| valueEcho | `repr` | `string` | `string` |

> 注意：`src/types.ts` 里还留着一份旧的 `BackendCapabilities`（boolean 字段），当前无人引用，属于死类型；真正生效的是 `src/engine/types.ts`。

### 5.2 选引擎

`ExecutionOrchestrator.pick(forceDemo)`：

1. `forceDemo` → demo。
2. 本机可用（`nativePython.supported && enabled && detect`）→ native。
3. Pyodide 已就绪 → pyodide。
4. 都不满足 → `null`。

`resolveBackend` 在非演示模式下按需 `initPyodide()`；仍不可用则返回 `null`，`runCode` 输出 `engineUnavailable` 失败并说明原因，**不自动降级到演示引擎**。

### 5.3 并发与 stdin

- **单执行槽**：`isRunning` 为真时 `runCode` 直接返回 `{ success:false, busy:true, failureKind:'interrupted' }` 并提示“已有程序在运行”；`runREPL` 返回 `undefined`。
- `awaitingInput = stdinWaiting || native.runActive`，用于 UI 判断“程序正在等输入”。
- stdin 分流 `submitRunInput(line)`：Pyodide 等输入 → 回传 Worker；否则写本机子进程 stdin。
- `stop()` 同时杀本机进程和终止 Pyodide Worker；`stopRequested` 让失败归类变成 `canceled`。

### 5.4 本机后端（native）

前端 `src/utils/nativePython.ts` 适配 `src-tauri/src/python.rs`：

- 解释器探测：`python` / `python3` / `py` / `py -x.y`，并扫描已安装版本；支持用户手动添加解释器（Rust 探测版本与真实路径，持久化在应用数据目录）。
- 运行脚本：代码写临时 `.py`，子进程 cwd 为当前工作区根；stdout/stderr 通过 Tauri 事件流式回传（`py-output`，字段 `kind/text/session/partial`）。
- `drain_segments`（`python.rs`）按行切分并标记 `partial`：最后一段没有换行时 `partial=true`，用于 `input("提示：")` 这种“提示先出现、光标停在同一行”的行为；还处理 `\r` 进度条覆盖。
- matplotlib：只有代码或工作区 `.py` 文本里出现绘图迹象时才注入钩子（避免无图脚本多付约 670ms 的 import 成本）；`atexit` 兜底把图以 base64 data URL 输出，终端用 `@@PYSTUDIO_IMG@@` 标记识别。
- REPL：常驻子进程；脚本运行与 REPL 共用执行槽。
- pip：`python -m pip`，支持安装/卸载、进度行解析、从本地 wheel/sdist 安装。
- 退出：`lib.rs` 在 `RunEvent::Exit` 调 `python::shutdown` 杀所有子进程，并清理临时工作区。

### 5.5 Pyodide 后端

- `pyodideWorker.ts` 是 Worker 外壳，`pyodideEngine.ts` 是引擎实现；运行时从 `/pyodide/` 本地加载（`vite-plugin-static-copy` 复制 `pyodide.js/.mjs/.wasm/python_stdlib.zip/pyodide-lock.json`）。
- `input()` 用异常标记中断执行，宿主弹输入行，记录输入后**从头重放**代码；最多 20 次，防 `while True: input()`。重放时抑制已显示过的输出前缀。
- 中文字体：启动时把 `HarmonyOS_Sans_SC_Regular.ttf` 写入 Pyodide FS，并给 `matplotlib` 注入 CJK 字体与 `axes.unicode_minus=False`。
- REPL **不支持 input()**，会输出明确提示；停止会 terminate Worker，变量与已装包全部丢失。
- 图片采集与 native 不同：执行结束（含异常）都尝试 `captureFigures()`。

### 5.6 演示后端

- 只在设置中显式开启「演示模式」时使用，**不作为引擎不可用时的自动回退**。
- 求值不依赖 `eval` / `new Function`（生产 CSP 禁止），由 `demoExpr.ts` 的手写词法 + 递归下降解析器执行明确支持的表达式子集。
- 支持赋值、算术/比较/布尔、常用内建与 `math/json/random/sys` 的一小部分；不支持的结构或运行错误分别以 `unsupportedSyntax` / `exception` 如实报告。
- 包操作只写应用记录（`demoPkgRegistered` / `pkgUninstalledListOnly`），不产生真实环境变化。

### 5.7 失败分类与判分

- `FailureKind = 'exitCode' | 'exception' | 'unsupportedSyntax' | 'canceled' | 'interrupted' | 'engineUnavailable'`。
- 编排层兜底：被停止/取消 → `canceled`；后端没归类 → `exception`。
- 代码题判分 `src/utils/quizGrader.ts`：把输出拆行、去空行、逐行 `trim` 后比较，支持 `exact`、多组答案（`string[]`）、`{mode:'include'}`、`{mode:'regex'}`。
- `tests/gradingParity.case.mjs` 校验三种引擎在判分链路上的行为一致（不要求输出格式完全一致，按行序列规范化）。

---

## 6. 编辑器（`src/components/CodeEditor.vue`）

- 结构：透明 `textarea` 负责输入/选择/输入法，下面（或上面）是 `highlight.js` 渲染的 `<pre>`，行号列独立，滚动位置手动同步；自绘横竖滚动条。
- 高亮：`highlightedCode` computed，**每次击键全量重跑** `hljs.highlight`（P-4）。非 Python 文件按扩展名选语言，未知语言走 `highlightAuto`。
- 补全：`src/utils/pythonCompletions.ts` 提供候选；弹层支持 ↑↓、Enter/Tab 确认、Esc 关闭；输入法组合期间不接管按键。
- 缩进：`pythonIndent.ts` 基于 `@lezer/python`；回车时按语法树计算缩进（P-5：整文档解析）。
- 格式化：`codeFormat.ts` 词法级补空格 + `reindentText` 语法树重排；只对 `.py` 生效，非 Python 文件提示后不改写。
- 诊断：`src/utils/diagnostics.ts` 按 tabId 保存问题；`python_check`（本机）或 Pyodide 检查脚本输出 JSON，编辑器画错误下划线/行号标记，状态栏与终端「问题」页共用。
- 编辑器组：`EditorGroupPane.vue` / `EditorLayoutNode.vue` 负责分组、拆分与独立窗口，标签拖拽与布局状态在 `useEditorTabs.ts`。
- 其它：撤销/重做栈、查找/替换、复制/剪切、光标行列、Tab 缩进、Ctrl+滚轮字号、保存/另存、未保存确认。
- 非法中文标点 / 多余括号用覆盖层画红色细下划线（任务 8）。
- `CodeUsageTooltip.vue`：编辑器与教程代码块共用的语法提示卡，Teleport 到 body，避免被滚动容器裁剪。
- `CodeEditor` 对外 `defineExpose` 6 项；`App.vue` 用 `ref<any>` 持有 `fileTreeRef`，`EditorGroupPane.vue` 用 `ref<any>` 持有 `editorRef`（目标态 0 处，见 §14）。

---

## 7. 工作区与文件系统

### 前端

- 原生模式：磁盘是唯一真相；树只在展开时懒加载子目录，文件内容按需读取，不在 `localStorage` 里存整棵树。
- 纯浏览器：整棵树写入 `python_you_workspace`。
- 路径约定：树内使用工作区相对路径（如 `/main.py`），`absPath(root, rel)` 拼绝对路径；Rust 侧再做白名单校验。
- 标签：`useEditorTabs` 管理 `openTabs`、活动标签、dirty、`savedContent`、会话恢复；保存前比对 `mtime`，外部改动弹冲突对话框（覆盖/取消）。
- 外部变更：`workspaceWatcher` 每 5 秒 `fs_scan_workspace` 对比快照；应用自己写盘后调 `prime()` 重建基线，避免把自己的改动报成外部变更。
- 导入/导出：打开文件、打开文件夹、拖入、导出单文件；导入目录时由 Rust `fs_materialize_workspace` 落到临时工作区。
- 拖动移动：`FileTree` 支持把文件/文件夹拖到目标文件夹；Rust `fs_move` 校验白名单、重名与“移动到自身子目录”。

### Rust（`src-tauri/src/fs.rs`）

- `WORKSPACE_ROOT` 全局保存根目录；除 `ensure_default_workspace` / `set_workspace_root` 外，所有文件命令先 `ensure_within_root`，拒绝 `..` 逃逸。
- 文件名校验：Windows 保留字符、控制字符、`..`、保留设备名。
- `SKIP_DIRS`：`.git`、`node_modules`、`__pycache__`、`.venv`、`venv`、`env`、`.env`、`.idea`、`.vscode`、`.pnpm-store`、`dist`、`target`、`build`。
- `fs_scan_workspace` 上限 5000 条，防大目录拖垮轮询。
- `ensure_default_workspace`：首次在应用数据目录创建 `WorkSpace`，内容来自前端内置示例；已存在则不覆盖。
- `cleanup_temp_workspaces`：退出时清理 `temp/python_you_ws_*`。

---

## 8. 终端与 REPL

- `ConsoleOutput` 支持 `stdout/stderr/system/info/error/input/warning`，以及 `partial`、`collapsible`、`image`。
- 行模型 `src/utils/consoleLines.ts`：
  - 连续 `partial` 片段合并为同一显示行；
  - 未结束行保持 `open`，光标停在行尾；
  - 完整行到达后闭合；
  - 图片标记行走整行识别，不按片段渲染。
- stderr 统一进 `createStderrSink`：先提取“错误类型 + 消息 + 最近文件/行号”摘要置顶，完整 traceback 作为可折叠详情；Pyodide 与 native 共用 `errorSummary.ts`。
- 终端顶部有「输出 / 问题」两个标签页；问题页按文件分组展示诊断，点击跳到编辑器对应行列。
- 终端底部输入行：`TerminalPanel` 把输入交给 `pythonRunner.submitRunInput`；Pyodide 等输入时也可取消（取消即中止本次执行）。
- REPL 页 `REPLConsole.vue`：日志提升到 `App.vue` 的 `replLogs`，切页不丢，重启清空；`replInput.ts` 支持括号/三引号/反斜杠续行、行尾冒号语块等待空行、切页保留输入与历史、`Ctrl+C` 停止、`Ctrl+L` 清屏、回到最新输出。
- 输出没有行数上限（P-6）：长时间 `print` 会持续增长 DOM。

---

## 9. 教程与测验

### 数据规模（实测，2026-12-01）

| 系列 id | 标题 | 阶段 | 主题 |
|---|---|---:|---:|
| `python` | Python教程 | 6 | 65 |
| `reference` | Python 参考手册 | 4 | 17 |
| `database` | 数据库 | 2 | 10 |
| `scraping` | 爬虫和数据分析 | 2 | 11 |
| `web` | Web | 2 | 11 |
| `automation` | 自动化 | 2 | 11 |
| **合计** | | **18** | **125** |

- 题库：**75 组 / 283 题**；题型分布 `choice 145 / multi 23 / blank 22 / order 22 / code 71`。
- 文件：`src/components/tutor/data/<系列>/{index,stageN}.ts`；题库 `src/components/tutor/quiz/<系列>Quizzes.ts`，统一在 `quizData.ts` 注册。
- 教程结构：`TutorialSeries → TutorialStage → topics[]` 或 `subcategories[].topics[]`；主题含 `overview / sections[] / codeExample / takeaways / tips`，section 可带 `table / code / notes / callouts`。
- `kind: 'reference'` 的主题只渲染正文与表格，不显示小节标题、代码和贴士。
- 插件教程通过 `getTutorialSeries()` 与内置系列合并；`TutorialView` 的所有入口都应走这个函数。

### 测验

- 五种题型：`choice`、`multi`、`blank`、`order`、`code`。
- `code` 题把代码放进编辑器（`tutorial_demo.py` 缓冲），运行后由 `gradeOutput` 比对期望输出；编辑器右侧的 `QuizTaskPanel.vue` 展示题干、起始代码与期望输出，三种引擎的判分链路要一致。
- 代码题草稿按「主题 + 题目」保存在 `python_you_quiz_code_drafts`（`quizDrafts.ts`），切换题目不会互相覆盖。
- 通过态、作答、判分结果分别落 `python_you_completed_topics`、`python_you_quiz_answers`、`python_you_quiz_results`；测验页支持进度、整组提交、重置与逐题重试。
- 教程滚动位置按主题单独存 key（`scrollKeyOf`）；阅读页显示预计阅读时间。
- 搜索 `searchIndex.ts`：主题按标题 + 摘要，正文小节也能命中；API 条目**从各主题表格派生**（按表头判断 function/method/module/keyword/exception/command/api），点击跳到对应小节或表格行。

### 网页版

- 网页版直接复用 `src/` 的教程、测验、编辑器与诊断组件，不再生成 `tutorial-data.js`；`pnpm build:site` 输出 `docs/`，网页端在 `docs/web/`。
- 窄屏（≤900px）只开放教程阅读与目录抽屉；桌面端与网页端是同一套交互，差异只在能力（无本机 Python / pip / 插件 / 独立窗口）。
- 文档站在 `docs/site/`：独立入口但复用 `src/assets` 的主题色、m3e 组件与 Material Symbols；布局照桌面端工作区，264px 文件树侧栏（分组可折叠、带搜索）+ 正文面板 + 右侧 `m3e-toc`；外观默认跟随系统，侧栏底部可手动切换。首页是文档树第一页（概览），正文顶部给「打开网页端 / 下载桌面端」两个按钮。

---

## 10. 插件系统

### 清单

`plugins/<文件夹>/plugin.json`：

```json
{
  "id": "liquid-glass",
  "name": "Liquid Glass",
  "version": "3.0.0",
  "description": "...",
  "author": "...",
  "icon": "blur_on",
  "apiVersion": 1,
  "runtime": "trusted",
  "permissions": ["ui:panel", "theme:apply", "editor:read"],
  "tutorials": [],
  "contributes": {
    "panels": [{ "id": "home", "title": "...", "icon": "...", "html": "<div>...</div>" }],
    "themes": [{ "id": "glass", "name": "...", "colors": { "--primary": "#..." } }],
    "css": "....",
    "cssFile": "liquid-glass.css",
    "scripts": ["glass.js"],
    "snippets": [],
    "commands": [],
    "settings": [],
    "quizzes": []
  }
}
```

### 运行时

- 插件目录与默认 `WorkSpace/` 同级（`<WorkSpace 的父目录>/plugins`），由 Rust `app_base_dir` 统一计算（exe 同级优先，不可写回退应用数据目录）；首次创建工作区时 `ensure_default_workspace` 一并创建，启动时 `ensure_plugins_dir` 再确保并返回。插件是应用级扩展，切换打开的工作区不会移动插件目录。目录扫描走 Rust `fs_list_plugin_folders`，不受工作区 `SKIP_DIRS`（`dist/build/target` 等）影响。
- 扫描只读一层子文件夹、解析 `plugin.json` 并做字段归一化；无效插件计入 `skipped` 并提示；文件夹被删除或改 id 的插件会从列表移除，同 id 保留启用态。
- 新插件默认禁用。首次启用前 `PluginPermissionDialog.vue` 列出声明与由扩展点推断出的权限，`grantPluginPermissions()` 记录确认结果后才允许 `togglePlugin(id, true)`。
- 持久化只写元数据（id/name/version/enabled/dir/permissions/grantedPermissions/installedAt）到 `python_you_plugins`；清单、脚本、CSS 每次从磁盘读取。清单新增权限时扫描会把已启用插件停用并写诊断，等待重新授权。
- 文件树/工作区 watcher 的 `fs_scan_workspace` 会额外返回带 `@plugins/` 前缀的插件目录清单；`App.vue` 把这些条目从工作区树过滤掉，只触发插件重扫（`pluginRevision` 递增），主题、CSS、脚本、教程、命令与搜索索引随之刷新，无需重启。
- 主题：`Settings → 插件 → 主题` 选择 `pluginId:themeId`，`App.vue` 监听后把 `colors` 写进 `document.documentElement.style`；切换时记录并 `removeProperty` 清除旧变量，只接受 `--` 开头的键。
- CSS：`contributes.css` 与 `cssFile` 由 `resolvePluginsCss()` 读取并注入全局 `<style>`；`cssFile` / `scripts` 只允许插件目录内的相对路径，拒绝绝对路径与 `..`。
- 脚本：`activatePluginScripts()` 把每个 JS 文件包成 Blob URL 动态 `import()`，调用 `export function activate(host)`；`host.onCleanup(fn)` 与 `activate` 返回的函数都会在停用/刷新时执行。
- Host API v1（`pluginHost.ts`）：`commands` / `editor` / `workspace` / `ui` / `theme` / `snippets` / `tutorials` / `config` / `storage` / `python`，每个命名空间按权限校验，未声明时抛错并写 `permission` 阶段诊断。
- 命令：清单 `contributes.commands` 只提供元数据；脚本通过 `host.commands.register` 注册执行函数后进入命令面板（底栏左侧「命令面板」或 `Ctrl+Shift+P`），`keybinding` 绑定全局快捷键。
- 面板与导航：`PluginPanel.vue` 用 `v-html` 渲染 `html`；导航项、工具栏按钮、状态栏项、右键菜单项均由运行时注册表驱动；当前面板所属插件被禁用/移除时自动回到代码编辑页。
- 教程与测验：启用后与内置数据合并，系列 id、主题 id、测验 `topicId` 自动加 `<插件 id>:` 前缀，并进入教程搜索。
- 设置页：`PluginSettingsView.vue` 用「全部 / 已激活 / 未激活」筛选插件，列表行使用 `m3e-list` + `m3e-list-item`；插件贡献的主题与设置以二级标题显示在插件行展开区。诊断不再单独成页，`reportPluginDiagnostic` 会同步推送一条通知到状态栏通知中心。`SettingsView.vue` 不再内联旧插件管理弹窗。
- 移除：`uninstallPlugin()` 从列表移除（保留文件夹），同时清理主题变量、插件配置、插件存储和该插件诊断。

### 已知缺口

- 插件 HTML/脚本按本地可信代码处理（无沙箱）；`runtime: "isolated"` 目前只告警并按 `trusted` 加载。这是产品取舍，文档已明确。
- 插件教程、面板、主题、设置都依赖工作区根；纯浏览器环境没有插件能力。
- `apiVersion` 目前只做记录，没有版本兼容分支。

---

## 11. 设置、主题、通知、更新

- `AppConfig`：`themeMode / contrastLevel / fontSize / tabSize / wordWrap / autoSave / showLineNumbers / codeTheme / enableWheelZoom / autoPairQuotes / demoMode / disableUpdateCheck / interpreter / pluginThemeId`。
- 设置页采用左侧分类导航：编辑器 / Python 引擎 / 插件 / 关于 / 数据；数据页统计本地存储分类占用并可清除。
- 对比度：`contrastLevel` 写 `documentElement.dataset.contrast`，`theme.css` 用 `[data-contrast="medium|high"]` 覆盖 surface / outline / on-surface-variant 等 token。
- 主题：`theme.ts` 的 `resolveCodeTheme` 把 `system` 映射为 `github-dark/github-light`；外观模式写 `data-theme` / CSS 变量（`updateTheme`）。
- i18n：`useI18n()` 提供 `t` / `tf`，当前只有中文词典；新增文案直接加在 `translations.zh`。
- 通知：`notifications.ts` 队列式 snackbar，最多 50 条历史，单条展示 4 秒；带 action 的通知不自动消失；`unreadNotifications` 供状态栏角标，通知中心可清空。
- 后台任务：`backendTasks.ts` 单例，底部状态栏任务面板展示；`finishBackendTask` 写 `settledAt`，`pruneSettledBackendTasks` 定期清理已结束任务。
- 更新：`appUpdate.ts` 启动静默检查；`nativeUpdater` 调 Rust；设置页显示“有新版/立即更新”，下载可取消；更新弹窗展示发布说明，并可通过 `openUrl` 打开仓库（capability `opener:allow-open-url` 只放行 `https://github.com/*`）。

---

## 12. Rust 后端

命令注册（`src-tauri/src/lib.rs`）：

- `fs`：`fs_read_directory`、`fs_read_file`、`fs_write_file`、`fs_stat_mtime`、`fs_scan_workspace`、`fs_export_file`、`fs_create_file`、`fs_create_dir`、`fs_rename`、`fs_delete`、`fs_materialize_workspace`、`ensure_default_workspace`、`set_workspace_root`。
- `python`：`python_detect`、`python_select`、`python_run`、`python_stop`、`python_repl_start`、`python_repl_input`、`python_run_input`、`python_repl_stop`、`python_pip_install`、`python_pip_uninstall`、`python_add_interpreter`、`python_pip_list`、`python_pip_install_file`、`download_python_installer`、`list_python_installers`、`run_python_installer`。
- `updater`：`check_update`、`download_update`、`cancel_update_download`、`replace_and_restart`。

### 自更新契约（很重要）

- `build.rs` 在构建期从 `git remote get-url origin` 解析 `owner/repo`，写进 `PYTHON_YOU_REPO`；解析失败回退 `FlyGues2889/Python-You`。同时写 `PYTHON_YOU_BUILD_TIME`（epoch 秒）。
- 查 `https://api.github.com/repos/<repo>/releases/latest`，找以 `-windows-x64.exe` 结尾的资产，用正则 `Python-You-green-(.+)-windows-x64\.exe` 取版本。
- **新旧判定**：`latest_version != CURRENT_VERSION && published_at > build_time`。不看版本号大小，所以本地构建时间必须真实；取不到构建时间直接报错。
- **完整性**：Release 说明**首行**写 `sha256: <hex>`；缺失时跳过校验并打 warning。
- 下载到临时目录 `python-you-new.exe`，校验后由 `replace_and_restart` 启动 `python-you-update.bat` 替换并重启。
- 构建资产名必须由 CI 产出：workflow 在 tag `v*` 时构建 `x86_64-pc-windows-msvc`，把 `target/.../release/python-you.exe` 复制为 `Python-You-green-<tag去掉v>-windows-x64.exe` 上传；**发布说明的 sha256 目前需要人工补**。

### 测试

- `src-tauri/src` 内共 **17 个 `#[test]`**：`updater.rs` 3 个（Release 解析等），`python.rs` 14 个（`drain_segments`、分段、行尾等）。本轮没有重跑 `cargo test`，改动 Rust 后必须跑。

---

## 13. 构建、发布、网页版

### 常用命令

```bash
pnpm install
pnpm dev              # 桌面端 Vite，端口 1420
pnpm dev:site         # 站点 Vite（/docs/site/ 与 /web/），端口 1422
pnpm typecheck        # tsc --noEmit（含 web/ 与 docs/site/）
pnpm build            # 桌面端构建到 dist/
pnpm build:site       # 文档站 + 网页端，一次构建到 docs/
pnpm preview:site     # 按 /<repo>/ 子路径预览整个 docs/（端口 4174）
pnpm tauri dev
pnpm tauri build      # 产物在 src-tauri/target/.../release/
```

### 版本号同步点

`package.json`、`src-tauri/Cargo.toml`、`src-tauri/tauri.conf.json` 三处必须一致；`Cargo.lock` / `pnpm-lock.yaml` 会随安装/构建更新。当前三处已统一为 `0.4.11`（`Cargo.lock` 的 `python-you` 条目同步）。

### 字体体积

桌面端 `src/assets/fonts` 约 **95.7 MiB**（HarmonyOS Sans SC ×2、Maple Mono NF CN ×4、Nunito），`dist` 中约 **100.8 MB**。这是安装包体积的主要来源；优化方向是子集化或按需加载（P-3）。网页端不加载品牌字体，中文用系统字体、代码用 Consolas；Pyodide 绘图字体为按教程字符集裁剪的 `web/assets/PyodideCJK.ttf`（约 332 KB）。

### 站点 `docs/`（源码 `docs/site/` + `web/`）

- 一次多页构建：`vite.config.site.ts` 的 `rollupOptions.input` 是 `docs/site/index.html` 与 `web/index.html`，产物先写到 `.site-build/`（gitignore），再由 `scripts/sync-site.mjs` 同步进 `docs/`。
- 同步范围：`assets/`、`web/`、`pyodide/`、入口 `index.html`、`appIcon.ico`、`.nojekyll`；源码 `docs/site/` 与 `docs/public/` 保持不动，避免构建清空源码。
- 共用资源：`docs/assets/` 里只有一份 `vendor-m3e`、`vendor-vue`、`material-symbols` 字体与 `PyodideCJK`；`docs/pyodide/` 在站点根，`BASE_URL + pyodide/` 对两个页面都成立。
- 静态资源：`docs/public/`（`appIcon.ico`、`.nojekyll`）进站点根；`web/public/`（图标、截图、`README.md`）进 `docs/web/`。
- 网页端产物：`docs/web/index.html` + 图片/说明，页面逻辑在 `docs/assets/web-*.js` 与 `web-*.css`。
- 文档站：`docs/site/index.html` + `main.ts` + `App.vue`，`content.ts` 存文档正文与分组，`DocTree.vue` 是侧栏文件树；组件用 `m3e-search-bar` / `m3e-action-list` / `m3e-expandable-list-item` / `m3e-list-action` / `m3e-content-pane` / `m3e-toc` / `m3e-callout` / `m3e-card` / `m3e-button` / `m3e-icon-button`，图标统一 Material Symbols，不手绘 SVG。
- 移动端：≤900px 只开放教程阅读与目录抽屉，隐藏测验、编辑器与终端入口。
- 部署：仓库 Settings → Pages → `main` / `/docs`；站点根 `/` 是文档首页，`/web/` 是网页端。
- 本地预览：`pnpm preview:site` 按 `/<repo>/` 子路径提供 `docs/`（端口 4174）。
- L-13（双代码库）已解决：网页端与文档站都复用 `src/` 与同一份构建资源，仅入口不同。

---

## 14. 当前验证状态（2026-12-06）

| 检查 | 结果 | 说明 |
|---|---|---|
| `pnpm typecheck` | ✅ 0 错误 | `tsc --noEmit`，含 `web/**/*.ts` 与 `docs/site/**` |
| `pnpm build` | ✅ 通过 | 230 模块；vendor-m3e 1.54 MB（体积警告） |
| `pnpm build:site` | ✅ 通过 | 文档站 + 网页端一次构建；先写 `.site-build/` 再同步 `docs/` |
| `node tests\run.mjs` | ✅ 184 通过 / 0 失败 | 19 个用例文件；新增 `demoEvaluator` / `engineUnavailable` 等 |
| `node tests\invariants.mjs` | ❌ 13 处违规 | ① 13 处；②③ 通过；④ 只报告 |
| `cargo test` | ✅ 17 通过 / 0 失败 | `fs_move` / `python_check` 等命令已注册 |
| git 工作区 | ✅ 干净 | 本轮分类提交，尚未推送；版本号保持 `0.4.11` |

> 桌面端测试已全部通过；`docs/` 共 35 MB。演示模式已改为手写表达式求值，不再依赖 `eval` / `new Function`。

### 架构不变量违规

- ① `@tauri-apps/*` 只允许出现在 `src/utils/native.ts`，实际 13 处：`App.vue`（plugin-opener）、`SettingsView.vue`（api/app）、`editorWindowBus.ts`（event ×2）、`editorWindows.ts`（webviewWindow）、`nativeUpdater.ts`（core/event）、`tauriWindow.ts`（window ×6）。
- ② 已通过：`pluginManager.ts` 从 `src/types/tutorial.ts` 引用类型，`src/utils/**` 不再依赖 `src/components/**`。
- ④ 报告：`defineExpose` 共 10 项；`ref<any>` 2 处（`App.vue` 的 `fileTreeRef`、`EditorGroupPane.vue` 的 `editorRef`）。

---

## 15. 已知问题与风险

| 编号 | 问题 | 证据/位置 | 影响 | 建议方向 |
|---|---|---|---|---|
| P-3 | 字体约 96 MiB | `src/assets/fonts`、`dist` 100.8 MB | 安装包大、启动/首屏慢 | 子集化、woff2、按需加载 |
| P-4 | 每次击键全量高亮 | `CodeEditor.vue` 的 `highlightedCode` | 大文件输入卡顿 | 增量高亮/防抖/可视区高亮 |
| P-5 | 回车整文档 lezer 解析 | `pythonIndent.ts` 调用点 | 大文件回车延迟 | 局部解析/缓存 |
| P-6 | 终端输出无上限 | `TerminalPanel.vue` / `consoleOutputs` | 长输出内存与 DOM 压力 | 环形缓冲/上限提示 |
| W-1 | `docs/` 约 35 MB | `docs/assets` + `docs/pyodide` + 文档站 m3e/字体 | 仓库体积增长 | 可接受；需要时改 CI 构建或按需清理 |
| W-2 | `docs/` 同时承载源码与产物 | `docs/site/`、`docs/public/` 与生成文件同目录 | 构建脚本若扩大清理范围会误删源码 | `sync-site.mjs` 只清理白名单中的生成项 |
| L-12 | `.vue` 不参与 `tsc` 类型检查 | `typecheck` 只跑 `tsc` | 模板/ Props 错误漏检 | 加 `vue-tsc --noEmit`（依赖已装） |
| D-2 | REQUIREMENTS 停在 v0.3.72 | 缺插件、搜索、通知、状态栏、对比度、编辑器分组、网页版等 | 需求追溯失真 | 补 v0.3.8–v0.4.11 变更 |
| A-1 | `src/types.ts` 的 `BackendCapabilities` 死类型 | 无引用 | 契约漂移隐患 | 删除或统一 |
| A-2 | 文档/注释与实际不一致 | `REQUIREMENTS` 等旧描述 | 误导后续会话 | 随代码修正 |

> `problem.md` 里还有更早的历史问题与修复记录，可作为回归清单；`REQUIREMENTS.md` 的 FR/NFR 编号仍是需求追溯的主要依据（虽然版本落后）。

---

## 16. 验证命令与操作约束

```bash
pnpm typecheck
node tests\run.mjs                 # 全部
node tests\run.mjs consoleLines    # 按文件名过滤
node tests\invariants.mjs          # 架构不变量，违规时退出码非零
cargo test --manifest-path src-tauri/Cargo.toml
pnpm build
pnpm build:site                    # 文档站 + 网页版一次构建到 docs/
```

约束：

- 版本号统一为 `0.4.11`，本轮改动已分类提交但尚未推送；后续会话不要回退网页版共享前端、问题面板、测验代码题分栏、文件拖拽移动与 REPL 续行等行为。
- 站点改动后跑 `pnpm build:site` 并提交 `docs/`（源码在 `docs/site/`、`docs/public/`，生成项由 `scripts/sync-site.mjs` 白名单清理并覆盖）。
- `tests/**/*.mjs` 被 `.gitignore` 的 `*.mjs` 规则忽略（`docs/*.mjs` 与 `scripts/*.mjs` 有例外）；新增测试默认不会进 git，这是现状，不要擅自改 `.gitignore`。
- `plugins/`、`promo/`、`REQUIREMENTS.md`、`problem.md`、`*.txt`、`*.ps1`、`*.cjs` 都被忽略；不要以为 `git status` 干净就代表这些文件没改。
- `dist/`、`src-tauri/target/`、`node_modules/` 都是生成物。
- 本机 PowerShell 环境里 `rg` 不在 PATH（执行会报“无法识别”）；用 `Select-String` 或本工具的 grep。
- 改动 Rust 后跑 `cargo test`；改动执行链/终端/教程后至少跑 `pnpm typecheck` + 相关 `node tests\run.mjs`。
- 涉及版本号时三处同步，并注意自更新按“发布时间 vs 构建时间”判断。
- 写 `m3e-*` 组件前先用 `m3e` MCP 查 API（`get_component` / `search_components`，见 §2.1），不要凭记忆写属性、事件和 slot 名。
- 不要为了让检查通过而删除 v0.3.8 的行为（尤其演示模式诚实性、partial 行模型、失败分类）。

---

## 17. 分会话协作建议（主规划用）

### 建议工作流

每个分对话只领一个工作流，输入/输出/验收写清楚；主会话负责合并、复核、跑全量检查。

| 工作流 | 范围 | 输入 | 输出/验收 |
|---|---|---|---|
| A. 文档校准 | `README.md`、`REQUIREMENTS.md`、`problem.md` | 本文 §9/§10/§14 | README 教程数字与文档已更新；剩余 REQUIREMENTS |
| B. 测试对齐 | `tests/*.case.mjs` | 本文 §13/§14 | 已完成：19 个用例文件、184 断言全绿；新增 `demoEvaluator` / `engineUnavailable` 等 |
| C. 插件系统收口 | `PluginSettingsView.vue`、`pluginManager.ts`、`pluginHost.ts`、`App.vue`、README 插件章节 | 本文 §10 | 已完成：Host API、权限确认、命令面板、设置页分区、教程/测验、移除清理、文档同步；剩余 `apiVersion` 兼容分支 |
| D. 性能与编辑器 | `CodeEditor.vue`、`consoleLines`/`TerminalPanel`、`pythonIndent.ts` | P-4/P-5/P-6 | 有可量化对比（大文件输入、长输出、回车延迟） |
| E. 架构收敛 | `native.ts` 桥接、`pluginManager` 分层、`ref<any>`/`defineExpose` | `tests/invariants.mjs` | ①–③ 归零；④ 数字下降；typecheck/tests 不退化 |
| F. 网页端与站点 | `web/`、`docs/site/`、`docs/public/`、`vite.config.site.ts`、`scripts/`、`src/assets/index.web.css` | 本文 §13 | `build:site` 通过；窄屏阅读模式；`docs/` 产物与源码同步 |

### 分会话交付格式

1. 改了哪些文件（绝对或仓库相对路径）。
2. 每个改动的理由与行为差异（不是复述 diff）。
3. 跑了哪些命令、结果如何；未跑的说明原因。
4. 仍存在的风险/待决策点。
5. 不要顺手改本工作流之外的文件；不要提交（除非主会话明确要求）。

### 推荐首批

优先级从高到低：

1. **站点**：`docs/site/` 源码已恢复，`pnpm build:site` 可复现 `docs/`；后续改动记得重新构建并提交产物。
2. **A（文档校准）**：README 与 `REQUIREMENTS` 仍有过期描述；`docs/` 以最新构建为准。
3. **D/E**：性能与架构目标需要先定；插件收口与测试已基本完成。

---

## 18. 关键不变量（改代码前先看）

1. `@tauri-apps/*` 只从 `src/utils/native.ts`（含 `nativeUpdater`/`tauriWindow` 的例外目前是违规，正在收敛）。
2. 执行后端不自己拼帧；REPL 回显、并发闸门、stdin 分流、失败归类只在编排层。
3. 演示模式不得伪造成功；不支持就 `unsupportedSyntax`。
4. 终端“正在写的行”用 `partial` 表达；`input()` 提示必须先于输入出现。
5. 教程/测验数据只有一份源（`src/components/tutor`），网页端与文档站直接读取，不再生成 `tutorial-data.js`。
6. 原生文件命令必须经过工作区根白名单；不要绕过 `ensure_within_root`。
7. 自更新资产名、Release 首行 sha256、构建时间三者是发布契约。
8. 用户当前未提交的编辑器/终端颜色改动不要覆盖。
