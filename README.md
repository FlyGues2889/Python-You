<center>

# Python You <br> 轻量级 Python IDE & 交互学习平台

</center>

![屏幕截图1](/web/public/screenshoot1.png "屏幕截图")

- 基于 WebAssembly (Pyodide) ，下载安装就可拥有完整的 Python 运行环境。
- 也可以直接调用本机已安装的 Python，省去在 IDE 与终端之间来回切换。
- 为你省去配置环境的时间，同时快速实践 Python 课程内容。



### 在网页端尝试教程
在这里快速访问 **网页端（在线教程）**：[GitHub Pages](https://flygues2889.github.io/Python-You/web/)<br>

官网与使用文档在同站根目录：https://flygues2889.github.io/Python-You/

网页版与桌面端共用同一套 Vue 前端：教程、测验、问题面板、编辑器与输出终端保持一致；Pyodide 运行时随站点本地部署，不依赖 CDN。窄屏设备自动进入教程阅读模式。<br>

<center>

![网页端](/web/public/screenshoot2.png "网页端")

</center>

## 零门槛

- **📦 下载即用**：免于安装，点开软件既可马上开始使用。
- **⚙️ 无需下载 Python 和配置环境**：内置 Pyodide（CPython 编译为 WebAssembly），下载第三方包即可在本地运行，无需安装 CPython、pip 或配置系统环境变量。
- **🗂️ 版本与包管理器**：自动检测并选择本机 Python 解释器（支持手动添加解释器），扩展包页面可搜索、安装、卸载 pip 包，也能从本地 `.whl` / sdist 安装。
- **🧯 引擎自动选择**：本机 Python → Pyodide，都不可用时明确提示；演示模式需在设置中手动开启。
- **😎 快速入门**：打开即是学习首页，选一个系列就能开始读文章、做测验。

## 教程和 IDE 深度绑定

- **👩‍🎓 六个系列、18 个阶段、125 个主题**：Python 教程（6 阶段）与 Python 参考手册（4 阶段）之外，还有数据库、爬虫和数据分析、Web、自动化四个系列。

- **⏩ 代码一键导入 IDE**：教程中的代码片段可一键导入编辑器实时运行并检验效果。

<center>

![教程](/web/public/screenshoot3.png "教程")

</center>

- **🏅 课后测验 75 组（283 题）**：单选、多选、填空、排序、代码五种题型；页内作答即时判分并给出解析，代码题比对运行输出（支持严格行序列、多组可接受答案、包含匹配与正则匹配）。

## 应用内教程

| 系列 | 阶段 | 主题 | 内容 |
| :--- | :--- | :--- | :--- |
| **Python教程** | 6 | 65 | 基础语法、容器、控制流、函数与对象、标准库、数据可视化 |
| **Python 参考手册** | 4 | 17 | 语言速查、容器方法速查、标准库 API、命令行与工具 |
| **数据库** | 2 | 10 | SQLite 入门、建表与增删改查、参数化查询与事务、排序聚合、常用 SQL 速查 |
| **爬虫和数据分析** | 2 | 11 | pandas 的 Series/DataFrame、筛选与分组聚合、CSV 读写；HTTP 请求、HTML 解析、数据提取与爬虫合规 |
| **Web** | 2 | 11 | Web 与 HTTP 基础、URL 与状态码、请求头、JSON 与 REST API、用 Python 调用接口、HTTP 速查表 |
| **自动化** | 2 | 11 | pathlib 与文件批量处理、CSV 批处理、计时与定时任务、日志、文件复制移动、自动汇总脚本 |

## 编辑与运行

- **编辑器**：多标签、语法高亮、词法级代码补全、查找/替换、格式化（输入时自动补空格 + 工具栏一键格式化，`Shift+Alt+F`，仅 `.py`；格式化会按语法树重排缩进，多一个空格、少一个空格、错位的 `else` 都能修正）、括号/引号自动配对、中文标点与括号配对错误提示（仅 `.py`）、行号点选整行；支持左右/上下拆分编辑器组、标签拖拽、独立窗口和 `Ctrl+Shift+P` 命令面板。
- **问题面板**：编辑器实时语法检查，错误行有下划线、行号标记，状态栏显示问题数；输出终端的「问题」页按文件分组，点击可跳到对应行列。
- **输出终端**：脚本输出与程序输入都在这一个面板（本机引擎走子进程 stdin，Pyodide 通过输入行回传）；matplotlib 图表直接显示在终端里、可点开放大，中文不会变方框。
- **交互终端（REPL）**：持久会话、命令历史、可选中复制；支持括号/三引号/行尾冒号续行、切页保留输入与历史、`Ctrl+C` 停止、`Ctrl+L` 清屏和回到最新输出；画图同样会出图。
- **工作区**：文件树增删改查、拖拽移动文件与文件夹、外部改动同步、保存前冲突检测、导出到「下载」。

## 版本与更新

- 应用内置检查更新，有新版本会弹出说明并可直接下载替换。

## 扩展插件

应用支持通过插件扩展功能，类似于 VSCode 扩展。插件以文件夹形式放在与 `WorkSpace/` 同级的 `plugins/` 目录，可提供教程、题库、导航面板、主题、命令、代码片段、全局样式、状态栏/工具栏/右键菜单项，以及受权限约束的 Host API（编辑器、工作区、Python 等）。

### 安装与管理

1. 将插件文件夹放入与 `WorkSpace/` 同级的 `plugins/` 目录（首次创建工作区时会自动创建该目录）。
2. 打开 **设置 → 插件**，在「全部」分类点击「扫描插件」，读取 `plugins/` 下每个子文件夹中的 `plugin.json`。
3. 扫描到的新插件默认**禁用**。启用时会弹出权限确认，列出插件声明和推断出的能力；确认后才会执行插件脚本。
4. 插件列表按「全部 / 已激活 / 未激活」筛选；展开插件行可查看权限，以及插件自己贡献的主题和设置（以二级标题分组）。插件可启用/禁用、重载、打开目录或从列表移除（移除不删除文件夹）。
5. 修改 `plugin.json`、CSS 或脚本后应用会自动重扫并重新加载，无需重启；文件夹已删除的插件会在下次扫描时从列表移除。
6. 插件目录与 `WorkSpace/` 同级，切换工作区不会移动或清空插件；工作区 watcher 也会监测插件目录的增删改并自动重扫。
7. 插件扫描、激活、样式读取或权限调用失败时，诊断信息会进入状态栏的**通知中心**。
8. 命令面板快捷键为 `Ctrl+Shift+P`，也可点击底栏左侧的「命令面板」；插件通过 `host.commands.register` 注册的命令会出现在其中，`keybinding` 字段可绑定全局快捷键。

### 插件清单格式

插件是一个文件夹，根目录须包含 `plugin.json` 清单文件：

```json
{
  "id": "my-plugin",
  "name": "我的插件",
  "version": "1.0.0",
  "description": "插件描述",
  "author": "作者名称",
  "icon": "school",
  "apiVersion": 1,
  "runtime": "trusted",
  "permissions": ["ui:commands", "editor:read"],
  "tutorials": [],
  "contributes": {
    "panels": [],
    "themes": [],
    "snippets": [],
    "commands": [],
    "settings": [],
    "quizzes": [],
    "css": "",
    "cssFile": "",
    "scripts": []
  }
}
```

| 字段 | 必填 | 说明 |
| :--- | :---: | :--- |
| `id` | 是 | 插件唯一标识，重复导入会覆盖旧版本 |
| `name` | 是 | 插件显示名称 |
| `version` | 是 | 插件版本号 |
| `description` | 是 | 插件描述 |
| `author` | 否 | 作者 |
| `icon` | 否 | 图标名（Material Symbols），默认 `extension` |
| `apiVersion` | 否 | Host API 版本，当前为 `1`；缺省按 `1` 处理 |
| `runtime` | 否 | `trusted`（默认）或 `isolated`；`isolated` 目前仍按 `trusted` 加载并给出提示 |
| `permissions` | 否 | 权限声明，见下文「权限」 |
| `tutorials` | 否 | 教程系列数组，格式同内置 `TutorialSeries` |
| `contributes` | 否 | 扩展点声明，见下文 |

扫描时只把插件元数据写入本地存储（id、启用状态、目录、声明权限、已授权权限）。清单、脚本和资源每次都从插件目录读取；修改文件后自动重扫，删除目录后下次扫描会移除对应插件。清单新增权限时插件会自动停用，需要重新确认权限。

### 权限

新插件默认禁用。首次启用时应用会列出插件声明和由扩展点推断出的权限，用户确认后才执行脚本。权限是能力契约和误用防护，不是安全沙箱；`trusted` 插件仍运行在主窗口，请只安装可信来源的插件。

| 权限 | 对应能力 |
| :--- | :--- |
| `ui:toast` | 通知与确认对话框 |
| `ui:statusbar` / `ui:toolbar` / `ui:nav` / `ui:contextmenu` | 状态栏、工具栏、导航、右键菜单项 |
| `ui:commands` | 注册命令、加入命令面板和快捷键 |
| `ui:panel` | 注册导航面板 |
| `ui:settings` | 注册插件设置项 |
| `editor:read` | 读取编辑器内容、监听编辑与保存、注册代码片段 |
| `editor:write` | 修改编辑器内容或替换选区 |
| `workspace:read` / `workspace:write` | 读取或修改工作区文件 |
| `theme:apply` | 应用主题、写入 CSS 变量 |
| `tutorials:register` | 注册教程系列与测验 |
| `storage` | 读写插件私有存储 |
| `python:run` | 通过宿主执行 Python 代码 |

`contributes` 中声明面板、主题、命令、片段、设置或教程/测验时，会自动补充对应权限，避免清单漏写导致启用后功能失效。

### 扩展点

#### 教程系列（`tutorials`）

插件通过 `tutorials` 字段注入自定义教程，启用后会在学习首页与内置系列并列显示，并进入教程搜索。每个教程系列的结构与内置教程一致；插件教程的系列 id 与主题 id 会自动加 `<插件 id>:` 前缀，不会与内置教程或其它插件冲突：

```json
{
  "id": "ml-basics",
  "title": "机器学习入门",
  "icon": "model_training",
  "summary": "从零开始了解机器学习基础概念。",
  "stages": [
    {
      "id": "stage-1",
      "title": "基础概念",
      "topics": [
        {
          "id": "what-is-ml",
          "title": "什么是机器学习",
          "stage": "基础概念",
          "summary": "了解机器学习的定义与分类。",
          "content": {
            "overview": "机器学习是……",
            "sections": [
              {
                "heading": "监督学习",
                "text": "监督学习使用标注数据训练模型。",
                "code": "from sklearn import linear_model"
              }
            ],
            "takeaways": ["机器学习分为监督学习和无监督学习"]
          }
        }
      ]
    }
  ]
}
```

#### 导航栏面板（`contributes.panels`）

在左侧导航栏添加自定义面板，点击切换到插件提供的 HTML 内容页面：

```json
"contributes": {
  "panels": [
    {
      "id": "dashboard",
      "title": "仪表盘",
      "icon": "dashboard",
      "html": "<h1>我的仪表盘</h1><p>这里是自定义内容。</p>"
    }
  ]
}
```

| 字段 | 必填 | 说明 |
| :--- | :---: | :--- |
| `id` | 是 | 面板唯一标识 |
| `title` | 是 | 导航栏显示名称 |
| `icon` | 否 | Material Symbols 图标名，默认 `extension` |
| `html` | 否 | 面板内容（HTML 字符串，支持 h1/h2/h3/a/code/pre 等标签） |

#### 主题（`contributes.themes`）

提供自定义主题，通过覆盖 CSS 变量改变应用外观。用户可在 **设置 → 插件 → 主题** 中选择，选择结果跟随工作区配置保存：

```json
"contributes": {
  "themes": [
    {
      "id": "ocean",
      "name": "海洋蓝",
      "colors": {
        "--primary": "#006994",
        "--bg-color": "#0a1929",
        "--surface-color": "#102a43"
      }
    }
  ]
}
```

`colors` 中的键为 CSS 变量名，值为任意合法 CSS 颜色。可覆盖的常用变量包括：`--primary`、`--bg-color`、`--surface-color`、`--text-color`、`--text-secondary`、`--text-tertiary` 等。

#### 代码片段（`contributes.snippets`）

提供代码模板，插件启用后自动加入编辑器补全。`body` 支持 `${1:占位}` 形式的占位符，按 Tab 依次跳转：

```json
"contributes": {
  "snippets": [
    {
      "label": "for循环",
      "body": "for i in range(${1:n}):\n    ${2:pass}",
      "description": "标准 for 循环"
    }
  ]
}
```

#### 命令（`contributes.commands`）

声明命令元数据。命令会出现在命令面板（`Ctrl+Shift+P`）中，但清单只负责展示；需要在脚本里用 `host.commands.register` 注册同 `id` 的执行函数后才能运行。`keybinding` 支持 `Ctrl`、`Shift`、`Alt`、`Meta` 与单个按键组合，例如 `Ctrl+Alt+R`：

```json
"contributes": {
  "commands": [
    {
      "id": "run-analysis",
      "title": "运行分析",
      "icon": "analytics",
      "keybinding": "Ctrl+Alt+R"
    }
  ]
}
```

```js
export function activate(host) {
  host.commands.register({
    id: 'run-analysis',
    run: () => host.ui.toast('分析完成'),
  });
}
```

#### 插件设置（`contributes.settings`）

声明插件配置项，启用后显示在 **设置 → 插件 → 插件设置**。值通过 `host.config` 读写，按插件隔离保存：

```json
"contributes": {
  "settings": [
    {
      "key": "strictMode",
      "label": "严格模式",
      "description": "启用后对输出做额外校验",
      "type": "boolean",
      "default": false
    },
    {
      "key": "maxLines",
      "label": "最大行数",
      "type": "number",
      "default": 80,
      "min": 10,
      "max": 500,
      "step": 10
    },
    {
      "key": "mode",
      "label": "模式",
      "type": "select",
      "default": "fast",
      "options": [
        { "value": "fast", "label": "快速" },
        { "value": "safe", "label": "安全" }
      ]
    }
  ]
}
```

支持的类型为 `boolean`、`string`、`number`、`select`。

#### 插件测验（`contributes.quizzes`）

为插件教程或独立主题附带测验。`topicId` 会自动加上 `<插件 id>:` 前缀，避免与内置题库冲突：

```json
"contributes": {
  "quizzes": [
    {
      "topicId": "ml-basics",
      "questions": [
        {
          "id": "q1",
          "type": "choice",
          "question": "监督学习需要什么数据？",
          "options": ["标注数据", "无标注数据"],
          "answerIndex": 0,
          "explanation": "监督学习依赖带标签的样本。"
        }
      ]
    }
  ]
}
```

题目结构必须与 `src/types/quiz.ts` 的 `QuizQuestion` 一致，题型取值为：

| `type` | 必填字段 |
| :--- | :--- |
| `choice` | `options: string[]`、`answerIndex: number` |
| `multi` | `options: string[]`、`answerIndexes: number[]` |
| `blank` | `question` 中用 `____` 占位、`blanks: string[][]`（每个空的可接受答案） |
| `order` | `items: string[]`、`correctOrder: number[]`（`items` 的下标序列） |
| `code` | `starterCode: string`、`expectedOutput`（字符串，或含 `mode: 'include'` / `mode: 'regex'` 的对象） |

除 `code` 在编辑器里作答并运行判分外，其余题型都在测验页内作答。题型写错（例如 `"single"`、`"answer"`）不会被渲染，也不会报错——清单校验只要求 `id` 与 `type` 是字符串。

#### 全局样式注入（`contributes.css`）

注入全局 CSS，可自定义任意界面元素的外观：

```json
"contributes": {
  "css": "/* 把主标题改成红色 */\n.windows-title-bar { background-color: #d32f2f !important; }"
}
```

#### 外部样式文件（`contributes.cssFile`）

指定插件目录内的一个 CSS 文件，启动时读取其内容并注入全局样式（效果同 `css`，适合样式较多的插件）：

```json
"contributes": {
  "cssFile": "theme.css"
}
```

#### 插件脚本（`contributes.scripts`）

指定插件目录内的 JS 文件（ES Module），启用插件时动态加载并执行。脚本需导出 `activate(host)` 函数，`host.onCleanup(fn)` 用于注册插件停用/卸载时的清理逻辑；`activate` 返回函数时也会被当作清理函数：

```js
export function activate(host) {
  // 插件启动逻辑，例如创建 canvas、监听事件、注入样式
  host.onCleanup(() => {
    // 清理：移除监听、释放资源
  });
}
```

```json
"contributes": {
  "scripts": ["glass.js"]
}
```

脚本通过 Blob URL 加载，Tauri CSP 需允许 `blob:`（`script-src` 与 `worker-src`）；脚本内如需加载图片资源，`img-src` 需允许 `data:` / `blob:`。

#### Host API（`activate(host)`）

| 命名空间 | 方法 | 所需权限 |
| :--- | :--- | :--- |
| `host.commands` | `register({ id, title?, icon?, keybinding?, run })`、`execute(id)` | `ui:commands` |
| `host.editor` | `getActiveFile()`、`getText(path?)`、`openFile(path)`、`onDidChange(cb)`、`onDidSave(cb)` | `editor:read` |
| `host.editor` | `setText(text)`、`insertText(text)`、`replaceSelection(text)` | `editor:write` |
| `host.workspace` | `list(path?)`、`readFile(path)`、`getRoot()`、`onDidChange(cb)` | `workspace:read` |
| `host.workspace` | `writeFile`、`createFile`、`createDir`、`deletePath`、`rename` | `workspace:write` |
| `host.ui` | `toast`、`confirm` | `ui:toast` |
| `host.ui` | `addPanel` | `ui:panel` |
| `host.ui` | `addNavItem` / `addStatusBarItem` / `addToolbarButton` / `addContextMenuItem` | `ui:nav` / `ui:statusbar` / `ui:toolbar` / `ui:contextmenu` |
| `host.ui` | `addSettings(schema)` | `ui:settings` |
| `host.theme` | `register(theme)` | — |
| `host.theme` | `apply(themeId)`、`setCssVars(vars)` | `theme:apply` |
| `host.snippets` | `register(snippet)` | `editor:read` |
| `host.tutorials` | `registerSeries(series)`、`registerQuizzes(quizzes)` | `tutorials:register` |
| `host.config` | `get`、`getAll`、`set`、`onDidChange` | — |
| `host.storage` | `get`、`set`、`remove` | `storage` |
| `host.python` | `run(code)` | `python:run` |

未声明对应权限时调用会被拒绝，并在 **设置 → 插件 → 诊断** 中记录一条 `permission` 阶段错误。`host.onCleanup(fn)` 用于注册停用、卸载和重载时的清理逻辑；事件订阅方法返回的取消函数也会自动登记。

### 完整示例

```json
{
  "id": "super-pack",
  "name": "超级扩展包",
  "version": "1.0.0",
  "description": "教程 + 面板 + 主题 + 样式一站式扩展",
  "author": "Python You",
  "icon": "rocket_launch",
  "apiVersion": 1,
  "permissions": ["ui:commands", "ui:toast"],
  "tutorials": [],
  "contributes": {
    "panels": [
      {
        "id": "welcome",
        "title": "欢迎",
        "icon": "waving_hand",
        "html": "<h1>欢迎使用超级扩展包</h1><p>点击左侧导航继续学习。</p>"
      }
    ],
    "themes": [
      {
        "id": "forest",
        "name": "森林绿",
        "colors": {
          "--primary": "#2e7d32",
          "--bg-color": "#1b2818"
        }
      }
    ],
    "commands": [
      {
        "id": "hello",
        "title": "打个招呼",
        "icon": "waving_hand",
        "keybinding": "Ctrl+Alt+H"
      }
    ],
    "settings": [
      {
        "key": "showWelcome",
        "label": "显示欢迎面板",
        "type": "boolean",
        "default": true
      }
    ],
    "scripts": ["main.js"],
    "css": "/* 自定义样式 */\n.nav-rail-settings { font-weight: bold; }"
  }
}
```

`main.js` 负责把清单里的命令接到执行函数：

```js
export function activate(host) {
  host.commands.register({
    id: 'hello',
    run: () => host.ui.toast('你好，插件已生效'),
  });
}
```

---

## 本地开发与构建

项目采用 tauri2.0 + vite + vue 构建。

### 安装依赖

```bash
pnpm install
```

### 启动 vite 服务器并构建生产产物

```bash
pnpm run dev          # 桌面端前端调试（完整桌面壳用 pnpm tauri dev）

pnpm run build        # 桌面端产物，输出到 dist/

pnpm run build:site   # 文档站 + 网页端：docs/site + web → .site-build → 同步进 docs/
pnpm run dev:site     # 站点开发服务器（http://localhost:1422/docs/site/）
pnpm run preview:site # 按 /Python-You/ 子路径预览 docs/
```

文档站源码在 `docs/site/`（正文见 `content.ts`），网页端源码在 `web/`；`docs/` 同时是 GitHub Pages 发布目录，其中 `assets/`、`web/`、`index.html`、`pyodide/` 由构建生成，不要手改。

### 验证

```bash
pnpm typecheck                                           # TS 类型检查（不含 .vue）
node tests/run.mjs                                       # 前端用例（19 文件 / 184 断言）
node tests/invariants.mjs                                # 架构不变量
cargo test --manifest-path src-tauri/Cargo.toml           # Rust 单元测试
```

### 使用 Tauri 启动

```bash
pnpm run tauri dev
```

### 构建 Tauri 应用

```bash
pnpm run tauri build
```

---

## 开源许可
[MIT License](./LICENSE)
