const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/webviewWindow-B3Tfsw3g.js","assets/window-B1PbBNC4.js","assets/index.web-D_LJN8s9.js","assets/index-yEpFKv-j.css","assets/vendor-vue-Cn1SzmX_.js","assets/vendor-highlight-BmE_BPZP.js","assets/vendor-highlight-BEHUn5zE.css","assets/vendor-python-indent-DLzq97ir.js","assets/vendor-m3e-Ael20cWA.js"])))=>i.map(i=>d[i]);
var du=Object.defineProperty;var pu=(e,t,n)=>t in e?du(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var We=(e,t,n)=>pu(e,typeof t!="symbol"?t+"":t,n);import{_ as gt,w as Mi,p as sn,a as xl}from"./index.web-D_LJN8s9.js";import{g as $,q as mu,r as Oi,h as W,d as vt,w as qe,s as wl,o as f,c as g,x as st,n as $e,a as i,t as d,b as zt,v as on,u as l,y as Jt,z as nn,e as H,F as he,f as Le,A as ot,j as Kt,k as yn,T as ps,B as wi,C as fu,D as hu,i as dt,m as Ue,E as hn,G as Ni,l as ge,H as kl,I as Oa,J as Di,K as Tl,L as gu,M as vu,p as yu}from"./vendor-vue-Cn1SzmX_.js";import{H as gn,p as bu,j as _u,t as xu,a as wu,x as ku,c as Tu,m as Eu}from"./vendor-highlight-BmE_BPZP.js";import{s as El,i as Iu,E as Su,p as Pu,a as Cu,g as $u,I as qu}from"./vendor-python-indent-DLzq97ir.js";import"./vendor-m3e-Ael20cWA.js";const Ru=[{id:"f-main",name:"main.py",path:"/main.py",isFolder:!1,parentId:null,content:`# Python You Python IDE - Main Entry Point
import sys
import time
from utils import greet_user, calculate_stats
from calculator import Calculator

def main():
    print("=" * 45)
    print("🚀 Welcome to Python You Local Python IDE!")
    print(f"🐍 Python Executable: {sys.executable}")
    print(f"⏰ Current Time: {time.strftime('%Y-%m-%d %H:%M:%S')}")
    print("=" * 45)

    # 1. Test Module Import & Function Call
    user = "Developer"
    message = greet_user(user)
    print(f"\\n[Utils]: {message}")

    # 2. Test Data Processing
    numbers = [12, 45, 67, 89, 23, 56, 91, 34, 78]
    stats = calculate_stats(numbers)
    print("\\n[Data Analysis Results]:")
    for key, val in stats.items():
        print(f"  • {key.capitalize()}: {val}")

    # 3. Test Class Instance
    calc = Calculator()
    calc.add(10).multiply(5).subtract(4)
    print(f"\\n[Calculator]: 10 * 5 - 4 = {calc.get_result()}")

if __name__ == "__main__":
    main()
`},{id:"f-utils",name:"utils.py",path:"/utils.py",isFolder:!1,parentId:null,content:`# Helper utility functions module
import math

def greet_user(name: str) -> str:
    """Returns a warm greeting string."""
    return f"Hello, {name}! Python You Python IDE is running locally."

def calculate_stats(numbers: list[float]) -> dict:
    """Calculates basic mathematical statistics for a list of numbers."""
    if not numbers:
        return {"count": 0, "sum": 0, "mean": 0, "max": 0, "min": 0, "std_dev": 0}

    n = len(numbers)
    total = sum(numbers)
    mean = total / n
    variance = sum((x - mean) ** 2 for x in numbers) / n
    std_dev = math.sqrt(variance)

    return {
        "count": n,
        "sum": round(total, 2),
        "mean": round(mean, 2),
        "max": max(numbers),
        "min": min(numbers),
        "std_dev": round(std_dev, 2)
    }
`},{id:"f-calculator",name:"calculator.py",path:"/calculator.py",isFolder:!1,parentId:null,content:`# Fluent Calculator Class Implementation

class Calculator:
    """A simple chained calculator class for demonstration."""
    def __init__(self, initial_value: float = 0.0):
        self.value = float(initial_value)

    def add(self, n: float) -> 'Calculator':
        self.value += n
        return self

    def subtract(self, n: float) -> 'Calculator':
        self.value -= n
        return self

    def multiply(self, n: float) -> 'Calculator':
        self.value *= n
        return self

    def divide(self, n: float) -> 'Calculator':
        if n == 0:
            raise ValueError("Cannot divide by zero!")
        self.value /= n
        return self

    def reset(self) -> 'Calculator':
        self.value = 0.0
        return self

    def get_result(self) -> float:
        return self.value

if __name__ == '__main__':
    c = Calculator(5)
    result = c.add(15).divide(4).multiply(10).get_result()
    print(f"Calculator Demo Result: {result}")
`},{id:"f-data-analysis",name:"data_analysis.py",path:"/data_analysis.py",isFolder:!1,parentId:null,content:`# Data processing and JSON manipulation example
import json
import random

def generate_sales_data():
    categories = ["Electronics", "Books", "Clothing", "Home & Garden"]
    data = []
    for i in range(1, 11):
        item = {
            "id": f"ORD-{1000 + i}",
            "category": random.choice(categories),
            "amount": round(random.uniform(15.0, 450.0), 2),
            "status": random.choice(["Completed", "Pending", "Shipped"])
        }
        data.append(item)
    return data

def main():
    print("📊 Generating Sample Sales Report...")
    sales = generate_sales_data()
    json_str = json.dumps(sales, indent=2)
    print(json_str)
    
    total_revenue = sum(item["amount"] for item in sales)
    print(f"\\n💰 Total Revenue: \${total_revenue:.2f}")

if __name__ == "__main__":
    main()
`},{id:"folder-data",name:"data",path:"/data",isFolder:!0,parentId:null,isOpen:!0,children:[{id:"f-sample-json",name:"sample_data.json",path:"/data/sample_data.json",isFolder:!1,parentId:"folder-data",content:`{
  "project": "Python You Local Python IDE",
  "version": "0.3.7",
  "features": [
    "File Tree Explorer",
    "Pyodide Python 3.11 Execution",
    "Interactive REPL Console",
    "Tutorial & Quiz System"
  ]
}`}]},{id:"f-readme",name:"README.md",path:"/README.md",isFolder:!1,parentId:null,content:`# Python You Python IDE

Welcome to **Python You**, a full-featured local Python IDE running directly in your browser.

## Features
- **File Explorer**: Tree view attached directly next to sidebar. Create, edit, rename, and delete Python files and folders.
- **In-Browser Execution**: Runs Python 3.11 using Pyodide WebAssembly engine with zero server latency.
- **Interactive REPL**: Try Python statements line-by-line in the bottom terminal.
- **Package Manager**: Install Pyodide-supported packages like \`numpy\`, \`pandas\`, \`matplotlib\`, and more.
- **Tutorial & Quiz**: Built-in Python course with per-lesson quizzes and automatic output grading.
`}];function Lu(e,t,n,s){if(typeof t=="function"?e!==t||!s:!t.has(e))throw new TypeError("Cannot read private member from an object whose class did not declare it");return n==="m"?s:n==="a"?s.call(e):s?s.value:t.get(e)}function Au(e,t,n,s,o){if(typeof t=="function"?e!==t||!0:!t.has(e))throw new TypeError("Cannot write private member to an object whose class did not declare it");return t.set(e,n),n}var So;const aP="__TAURI_TO_IPC_KEY__";function zu(e,t=!1){return window.__TAURI_INTERNALS__.transformCallback(e,t)}async function Ze(e,t={},n){return window.__TAURI_INTERNALS__.invoke(e,t,n)}class rP{get rid(){return Lu(this,So,"f")}constructor(t){So.set(this,void 0),Au(this,So,t)}async close(){return Ze("plugin:resources|close",{rid:this.rid})}}So=new WeakMap;var ka;(function(e){e.WINDOW_RESIZED="tauri://resize",e.WINDOW_MOVED="tauri://move",e.WINDOW_CLOSE_REQUESTED="tauri://close-requested",e.WINDOW_DESTROYED="tauri://destroyed",e.WINDOW_FOCUS="tauri://focus",e.WINDOW_BLUR="tauri://blur",e.WINDOW_SCALE_FACTOR_CHANGED="tauri://scale-change",e.WINDOW_THEME_CHANGED="tauri://theme-changed",e.WINDOW_CREATED="tauri://window-created",e.WINDOW_SUSPENDED="tauri://suspended",e.WINDOW_RESUMED="tauri://resumed",e.WEBVIEW_CREATED="tauri://webview-created",e.DRAG_ENTER="tauri://drag-enter",e.DRAG_OVER="tauri://drag-over",e.DRAG_DROP="tauri://drag-drop",e.DRAG_LEAVE="tauri://drag-leave"})(ka||(ka={}));async function Il(e,t){window.__TAURI_EVENT_PLUGIN_INTERNALS__.unregisterListener(e,t),await Ze("plugin:event|unlisten",{event:e,eventId:t})}async function Gs(e,t,n){var s;const o=typeof(n==null?void 0:n.target)=="string"?{kind:"AnyLabel",label:n.target}:(s=n==null?void 0:n.target)!==null&&s!==void 0?s:{kind:"Any"};return Ze("plugin:event|listen",{event:e,target:o,handler:zu(t)}).then(a=>async()=>Il(e,a))}async function Ou(e,t,n){return Gs(e,s=>{Il(e,s.id),t(s)},n)}async function Nu(e,t){await Ze("plugin:event|emit",{event:e,payload:t})}async function Du(e,t,n){await Ze("plugin:event|emit_to",{target:typeof e=="string"?{kind:"AnyLabel",label:e}:e,event:t,payload:n})}const Sl=Object.freeze(Object.defineProperty({__proto__:null,get TauriEvent(){return ka},emit:Nu,emitTo:Du,listen:Gs,once:Ou},Symbol.toStringTag,{value:"Module"}));async function ur(e={}){return typeof e=="object"&&Object.freeze(e),await Ze("plugin:dialog|open",{options:e})}async function Mu(e,t){await Ze("plugin:opener|open_url",{url:e,with:t})}async function Ta(e,t){await Ze("plugin:opener|open_path",{path:e,with:t})}async function dr(e){return Ze("plugin:opener|reveal_item_in_dir",{paths:typeof e=="string"?[e]:e})}const _e={available(){return typeof window<"u"&&"__TAURI_INTERNALS__"in window},pickFolder(){return ur({directory:!0,multiple:!1})},pickFile(e){return ur({multiple:!1,filters:e})},openUrl(e){return this.available()?Mu(e):(window.open(e,"_blank","noopener,noreferrer"),Promise.resolve())},openPath(e){return this.available()?Ta(e):Promise.resolve()},readDirectory(e){return Ze("fs_read_directory",{path:e})},listPluginFolders(e){return Ze("fs_list_plugin_folders",{path:e})},readFile(e){return Ze("fs_read_file",{path:e})},writeFile(e,t){return Ze("fs_write_file",{path:e,content:t})},statMtime(e){return Ze("fs_stat_mtime",{path:e})},scanWorkspace(){return Ze("fs_scan_workspace")},createDir(e,t){return Ze("fs_create_dir",{parentPath:e,name:t})},renamePath(e,t){return Ze("fs_rename",{path:e,newName:t})},movePath(e,t){return Ze("fs_move",{path:e,targetDir:t})},deletePath(e){return Ze("fs_delete",{path:e})},materializeWorkspace(e){return Ze("fs_materialize_workspace",{items:e})},exportFile(e,t){return Ze("fs_export_file",{name:e,content:t})},ensureDefaultWorkspace(){return Ze("ensure_default_workspace")},setWorkspaceRoot(e){return Ze("set_workspace_root",{path:e})},ensurePluginsDir(){return Ze("ensure_plugins_dir")},detectPython(){return Ze("python_detect")},selectPython(e){return Ze("python_select",{id:e})},runPython(e,t){return Ze("python_run",{code:e,cwd:t||null})},checkPython(e){return Ze("python_check",{code:e})},stopPython(){return Ze("python_stop")},replStart(e,t){return Ze("python_repl_start",{cwd:e||null,hook:t||null})},replInput(e){return Ze("python_repl_input",{line:e})},runPythonInput(e){return Ze("python_run_input",{line:e})},pipInstall(e){return Ze("python_pip_install",{pkg:e})},pipUninstall(e){return Ze("python_pip_uninstall",{pkg:e})},pipList(){return Ze("python_pip_list")},pipInstallFile(e){return Ze("python_pip_install_file",{path:e})},addInterpreter(e){return Ze("python_add_interpreter",{path:e})},listPythonInstallers(){return Ze("list_python_installers")},downloadPythonInstaller(e){return Ze("download_python_installer",{version:e})},runPythonInstaller(e){return Ze("run_python_installer",{path:e})},onPythonDownloadProgress(e){return Gs("python-download-progress",t=>e(t.payload))},onPythonEvent(e){return Gs("py-output",t=>e(t.payload))}};function Ei(e,t=null,n=""){return e.map(s=>{const o=`${n}/${s.name}`,a=Pl(o);return s.isFolder?{id:a,name:s.name,path:o,isFolder:!0,parentId:t,isOpen:!1,children:s.children?Ei(s.children,a,o):void 0}:{id:a,name:s.name,path:o,isFolder:!1,content:s.content??"",parentId:t}})}function Pl(e){return`n:${e}`}function Tt(e,t){return e.replace(/[\\/]+$/,"")+t}const Na={navTutorial:"学习",navConsole:"交互终端",navPackages:"扩展包",navSettings:"设置",explorer:"代码编辑",minimize:"最小化",maximize:"最大化",restoreWindow:"还原",close:"关闭",fileMenu:"文件",editMenu:"编辑",layoutMenu:"布局",newFile:"新建文件",newFolder:"新建文件夹",openFile:"打开文件",openFolder:"打开文件夹",save:"保存",downloadFile:"导出文件",copy:"复制",copyTerminalInfo:"复制终端信息",cut:"剪切",paste:"粘贴",find:"查找",replace:"替换",settingsNavEditor:"编辑器",settingsNavApplication:"应用程序",settingsNavRuntime:"Python 引擎",settingsNavPlugins:"插件",settingsNavAbout:"关于",settingsNavData:"数据",settingsPageEditorSubtitle:"字号、缩放与缩进",settingsPageApplicationSubtitle:"外观主题、界面对比度与分离窗口",settingsPageApplicationSubtitleWeb:"外观主题与界面对比度",settingsPageRuntimeSubtitle:"管理解释器与演示模式",settingsPagePluginsSubtitle:"管理插件",settingsPageAboutSubtitle:"版本信息与更新",settingsPageAboutSubtitleWeb:"版本信息",settingsPageDataSubtitle:"清除保存在本机保存的所有数据",contrastLevel:"对比度",contrastLevelSubtitle:"调整文字与边框的对比度",contrastLow:"低",contrastMedium:"中",contrastHigh:"高",settingsGroupDataUsage:"数据存储占比",dataUsageTotal:"本地数据",dataUsageTotalDesc:"共 {count} 项记录",dataUsageTutorial:"教程进度",dataUsageTutorialDesc:"完成记录与阅读位置",dataUsageQuiz:"测验记录",dataUsageQuizDesc:"作答与判分",dataUsageWorkspace:"工作区数据",dataUsageWorkspaceDesc:"浏览器内的虚拟工作区",dataUsageSession:"编辑器会话",dataUsageSessionDesc:"打开的标签与光标位置",dataUsageConfig:"应用配置",dataUsageConfigDesc:"外观、编辑器与偏好",dataUsagePackages:"扩展包记录",dataUsagePackagesDesc:"已安装与最近使用的包",dataUsagePlugins:"插件记录",dataUsagePluginsDesc:"已安装插件、启用状态、设置与存储",dataUsageOther:"其他数据",dataUsageOtherDesc:"未归类的数据",settingsGroupAppearance:"外观与配色",settingsGroupCodeTheme:"代码主题",settingsGroupDetachedWindow:"分离窗口",settingsGroupEditor:"字体与缩进",settingsGroupInterpreter:"解释器",settingsGroupRuntime:"运行模式",settingsGroupAppInfo:"关于应用",settingsGroupUpdate:"更新",settingsGroupLocalData:"本地数据",themeMode:"外观",themeModeSubtitle:"切换深色或浅色外观",themeSystem:"跟随系统",themeLight:"浅色",themeDark:"深色",codeTheme:"代码颜色风格",codeThemeSubtitle:"选择配色主题",followSystemTheme:"跟随系统主题",fontSize:"字体大小",fontSizeSubtitle:"调整编辑器中的文字大小",enableWheelZoom:"启用缩放",enableWheelZoomSubtitle:"开启后可在代码编辑器中按住 Ctrl 键滚动鼠标滚轮调整字号",detachedKeepLayout:"分离窗口保留布局",detachedKeepLayoutSubtitle:"开启后编辑器组分离到新窗口时，主窗口仍保留该组的位置布局",tabSize:"Tab 缩进空格数",tabSizeSubtitle:"按 Tab 键自动插入的空格数",interpreter:"Python 解释器",interpreterSubtitle:"选择用于运行代码的 Python 解释器",interpreterCurrent:"当前：",interpreterAuto:"自动选择",interpreterPyodide:"Pyodide (WASM)",interpreterLocal:"本机 Python 解释器",interpreterWebOnly:" WASM 引擎",interpreterWasmFixed:"内置 WASM 引擎（Pyodide）",interpreterAdd:"添加自定义解释器",pythonGuideTitle:"未检测到本机 Python 解释器",pythonGuideDesc:"没有本地安装的 Python 解释器可能会使 IDE 部分区域无法正常工作，点击下载 Python 解释器。",pythonGuideDownload:"下载并安装",pythonGuideDownloading:"正在下载安装包…",pythonGuideDownloadingPercent:"正在下载安装包… {percent}%",pythonGuideInstalling:"安装程序已启动。请按提示完成后请点击「重新检测」。",pythonGuideRescan:"重新检测",pythonGuideDownloadedToast:"安装包下载完成，正在启动安装程序",pythonGuideFailedToast:"安装包下载失败：",pythonGuideStillMissing:"未检测到本机 Python 解释器，请检查并重试操作。",pythonGuideDetected:"检测到 {count} 个本机 Python 解释器",interpreterAdded:"已添加解释器：{label}",interpreterAddFailed:"添加解释器失败：",statusAddingInterpreter:"正在检测解释器…",aboutApp:"Python You",aboutAppDesc:"基于浏览器 WASM 与 Pyodide 的本地 Python 集成开发环境",demoMode:"演示模式",demoModeSubtitle:"开启后使用轻量演示引擎",checkUpdate:"检查更新",updateCurrentVersion:"当前版本 v{version}",updateChecking:"正在检查更新…",updateLatest:"已是最新版本",updateAvailable:"发现新版本 v{version}",updateAvailableShort:"有更新可用",updateReleaseNotes:"更新说明",updateNoNotes:"暂无更新说明",updateRepoLabel:"访问更新仓库",updateDownloading:"正在下载… {percent}%",updateDownloadingPlain:"正在下载，请稍候…",statusDownloadingUpdate:"正在下载更新…",updatePreparing:"下载完成，即将重启以完成更新…",updateNow:"立即更新",updateLater:"稍后",updateConfirm:"确定",updateCancelDownload:"取消下载",updateFailed:"检查更新失败，请检查网络",updateUnsupported:"当前环境不支持自动更新，请手动下载新版本",disableUpdateCheck:"不检查更新",disableUpdateCheckSubtitle:"启动时不再自动检查新版本",welcomeTitle:"工作区为空",welcomeSubtitle:"请 选择一个 Python 文件 或 点击“新建文件” 开始编码",runCode:"执行",stopCode:"停止",clearTerminal:"清空终端记录",findPlaceholder:"查找内容...",replacePlaceholder:"替换为...",replaceBtn:"替换",replaceAllBtn:"全部替换",noMatches:"无匹配",workspace:"WorkSpace",explorerLabel:"资源管理器",refreshWorkspace:"刷新工作区",workspaceRefreshVirtual:"当前是浏览器虚拟工作区，没有外部磁盘更改可检测",newFileTooltip:"新建文件",newFolderTooltip:"新建文件夹",folderNamePlaceholder:"文件夹名称...",fileNamePlaceholder:"文件名.py",noMatchingFiles:"暂无匹配文件",rename:"重命名",openInExplorer:"在文件资源管理器中打开",delete:"删除",run:"运行",replTitle:"交互式 REPL 终端",clearTerminalTooltip:"清空控制台记录",replRunning:"运行中",replRunningPlaceholder:"程序运行中，Ctrl+C 可停止…",replContinuationPlaceholder:"继续输入，空行结束并执行",replFeedingPlaceholder:"输入给正在运行的程序…",replBusyKeepInput:"[INFO] 程序正在运行，按 Ctrl+C 停止，或等待结束后再提交。",replStopping:"[INFO] 正在停止当前执行…",scrollToLatest:"回到最新输出",pkgTitle:"Python 拓展包管理",pkgSubtitle:"搜索并安装 Python 扩展或 Pyodide 包",pkgSearchPlaceholder:"输入包名称...",installPkg:"安装",installing:"正在安装...",loadPkg:"安装",uninstall:"卸载",pkgTabRecent:"最近安装",pkgTabRecommended:"推荐安装",pkgTabInstalled:"已安装",pkgInstalledAt:"安装于 {time}",pkgRecentEmpty:"还没有通过本应用安装过扩展包",pkgShowBuiltin:"显示环境自带的包",pkgListLoading:"正在读取扩展包列表…",pkgHideBuiltin:"隐藏环境自带的包",pkgInstalledAllHidden:"无通过应用程序已安装的包，可点右上角“显示环境自带的包”查看",pkgCountText:"{count} 个",pkgNoInstalled:"暂无已安装的扩展包",pkgNoAvailable:"暂无可载入的拓展包",pkgUninstalledListOnly:"[包管理] 已将 {name} 移出已安装列表",pipUninstalledOk:"[Pip] 已卸载 {name}",pipUninstallFailed:"[Pip] 卸载 {name} 失败（退出码 {code}）",statusUninstallingPkg:"正在卸载 {name}…",pkgUninstalledReal:"已卸载 {name}",pkgUninstalledListOnlyToast:"已将 {name} 移出列表",pkgUninstallFailedMsg:"卸载 {name} 失败，详情见终端输出",pkgConfirmTitle:"确认安装扩展包",pkgConfirmTargetLocal:"即将通过本机 pip 安装“{name}”（来源:PyPI）。",pkgConfirmTargetWasm:"即将通过 Pyodide（WASM）安装“{name}”：内置包来自 Pyodide 仓库，纯 Python 包来自 PyPI。",pkgConfirmTargetPypi:"即将通过 Pyodide 的 micropip 从 PyPI 安装“{name}”（仅支持纯 Python 包）。",pkgSourceBuiltin:"内置",pkgSourcePypi:"PyPI",pkgSourceUnsupported:"不支持",pkgUnsupportedHint:"该包依赖 WASM 无法提供的系统能力（C 扩展 / 原生库），请在本机 Python 下安装。",pkgSearchHint:"在全量目录中搜索（含 Pyodide 内置 {count} 个包）",pkgSearchTruncated:"只显示前 {count} 个匹配结果，请输入更具体的关键词。",pkgBuiltinDescription:"Pyodide 内置包，版本 {version}，可离线使用。",pkgBuiltinDescriptionNoVersion:"Pyodide 内置包，可离线使用。",pkgConfirmRisk:"安装会联网下载并执行该包提供的安装代码，请在下载前确认包名无误。",pkgConfirmInstall:"确认安装",importPkgTooltip:"从本地文件安装扩展包（.whl / .tar.gz）",pythonInstallerFilter:"Python 安装包",refreshPackagesTooltip:"扫描本机已安装的扩展包",statusScanningPackages:"正在扫描已安装的扩展包…",scanPackagesDone:"已扫描到 {count} 个已安装的扩展包",scanPackagesUnsupported:"当前引擎不支持扫描本机已安装的扩展包，请切换到本机 Python 解释器。",importPkgInstalled:"已从本地文件安装：{name}",importPkgUnsupported:"[INFO] 该引擎不支持从本地文件安装，请切换到本机 Python 解释器。",depsConfirmTitle:"运行前需要安装依赖",depsConfirmMsg:"代码引用了尚未安装的包：{packages}",depsConfirmInstall:"安装并运行",depsUnsupportedTitle:"当前引擎无法安装外部库",depsUnsupportedMsg:"代码引用了尚未安装的包：{packages}",depsUnsupportedHint:"Pyodide 引擎只能使用内置的常用库，安装本机 Python 解释器后即可用 pip 安装。",depsUnsupportedHintWeb:"受限于 Pyodide 引擎限制，当前网页端只能使用自带的常用库。若需要使用更多第三方包，请改用桌面版。",depsInstallPython:"安装本机 Python 解释器",pkgReferencedHint:"代码中已引用",confirmDeleteTitle:"确认删除",confirmDeleteMsg:"确定要删除 {name} 吗？此操作无法撤销。",confirmDeleteFolderMsg:"确定要删除文件夹 {name} 及其全部内容吗？此操作无法撤销。",unsavedChangesTitle:"未保存的更改",conflictTitle:"文件已被外部修改",conflictMsg:"“{name}”在磁盘上已被其他程序修改。继续保存将覆盖这些修改。",conflictOverwrite:"覆盖保存",unsavedChangesMsg:"文件 {name} 存在未保存的更改。是否在关闭前保存？",dontSave:"不保存",cancel:"取消",toastFileSaved:"已保存文件 {name}",toastExportedPath:"{name} 已导出",toastExportedBrowser:"已导出到下载文件夹",toastExportFailed:"导出失败：",tempWorkspaceSaved:"运行用的临时工作区已保存到：{path}",toastImported:"已成功打开文件",loadingStart:"正在启动应用程序",loadingScanningWorkspace:"扫描工作区…",loadingCreatingWorkspace:"创建本地工作区文件夹…",loadingCreatingVirtualWorkspace:"创建虚拟工作区…",loadingEnsuringPluginDir:"创建插件目录…",loadingRestoringSession:"恢复上次会话…",toastSelectTutorialText:"请先选中要复制的文本",toastCopiedSelection:"已复制选中文本",toastCopiedToClipboard:"已复制到剪贴板",toastNoTerminalOutput:"终端暂无输出",toastCopiedTerminalInfo:"已复制终端信息",toastCopyFailed:"复制失败，请重试",toastSelectEditorText:"请先选中要复制的文本",toastOpenWorkspaceFirst:"请先打开一个本地工作区",toastRevealFailed:"无法打开资源管理器: ",toastImportFailed:"导入失败: ",toastWorkspaceOpened:"已打开本地工作区",toastWorkspaceOpenFailed:"打开工作区失败: ",toastTutorialCodeLoaded:"已加载教程代码至编辑器",toastTutorialCodeKept:"已保留编辑器中的作答内容",toastNotQuizCode:"当前不是测验代码，无法检查",toastOpenQuizCode:"请先打开测验代码",toastRunError:"运行出错，请查看终端中的错误信息",toastRunnerBusy:"已有程序在运行，请先停止再试",toastDemoUnsupported:"演示模式无法执行这段代码，请查看终端中的提示",toastQuizPassed:"测验通过，输出完全正确！",toastQuizFailed:"输出与预期不符，请查看对比详情",correspondingTutorial:"对应教程",quizSuffix:"（测验）",kindKeyword:"关键字",kindBuiltin:"内置",kindModule:"模块",kindSnippet:"片段",kindIdentifier:"标识符",completionDetailIfMain:"程序入口",completionDetailDef:"定义函数",completionDetailClass:"定义类",completionDetailFor:"for 循环",completionDetailIf:"if 分支",completionDetailReadFile:"读取文件",completionDetailTry:"异常处理",completionDetailCallable:"函数/类",completionDetailVariable:"变量",completionDetailKeyword:"关键字",completionDetailBuiltin:"内置函数",completionDetailModule:"标准库模块",completionDetailPluginSnippet:"插件片段",toastCopiedAll:"已复制全部内容",toastSelectToCut:"请先选中要剪切的内容",toastClipboardUnavailable:"无法读取剪贴板，请使用 Ctrl+V 粘贴",tabUnsavedTitle:"未保存修改",tabCloseTitle:"关闭标签页",tabScrollLeft:"向左滚动标签列表",tabScrollRight:"向右滚动标签列表",undoTitle:"撤销",redoTitle:"重做",splitEditorRight:"左右拆分编辑器",splitEditorDown:"上下拆分编辑器",split:"拆分",resetLayout:"恢复默认布局",resetPaneSizes:"重置分栏比例",detachGroup:"将标签组分离为窗口",detachGroupFromLayout:"将标签组分离为窗口",openTutorialPane:"打开教程分栏",openQuizPane:"打开测验分栏",collapseTutorialPane:"折叠教程分栏",tutorialEditorPaneEmptyTitle:"教程分栏",tutorialEditorPaneEmptyText:"在教程中选择一篇文章后，这里会显示正文。",groupDetachedTitle:"编辑器组已分离",groupDetachedText:"这个编辑器组正在独立窗口中编辑，主窗口保留布局位置。",reattachGroup:"停靠",detachedWindowTitle:"独立编辑器",detachedConnecting:"正在连接主窗口…",detachedConnectFailed:"无法连接主窗口，请从主窗口重新分离。",detachedCloseUnsaved:"该文件有未保存修改，仍要关闭吗？",toastDetachedWindow:"已在新窗口中打开编辑器组",toastDetachWindowFailed:"无法创建窗口，已恢复原布局",toastReattachedWindow:"编辑器组已重新停靠",closeEditorGroup:"关闭当前编辑组",cursorPositionText:"第 {line} 行，第 {col} 列",engineLabelDefault:"Pyodide",findPrevTitle:"上一个",findNextTitle:"下一个",closeTitle:"关闭",chartPreviewTitle:"图表预览",completionConfirm:"补全",completionInvoke:"唤起",quizAnswerCorrectDesc:"已通过，返回测验",checkAnswer:"检查答案",outputTerminalTitle:"输出",fontSizeIncrease:"增大编辑器字体",fontSizeDecrease:"减小编辑器字体",tracebackExpand:"展开完整错误信息",tracebackCollapse:"收起完整错误信息",diagnosticsProblems:"问题",diagnosticsNoProblems:"没有发现问题",diagnosticsLine:"行 {line}:{col}",diagnosticsErrorsTitle:"代码检查：{count} 个错误",diagnosticsWarningsTitle:"代码检查：{count} 个警告",diagnosticsErrorsHint:"代码检查：{count} 个错误，点击查看问题",diagnosticsWarningsHint:"代码检查：{count} 个警告，点击查看问题",editorGroupUnavailable:"编辑器组不可用",tutorialBrand:"教程",chartPreviewOpen:"点击查看大图",infoExtractingFile:"[INFO] 提取文件树中的文件：{name}",helpTitle:"使用帮助",helpGotIt:"确定",helpBasicsTitle:"基础操作",helpBasicsText:`通过左侧文件树或工具栏“新建文件 / 新建文件夹”创建项目文件；右键文件可重命名、删除、运行或导出。
打开文件后在编辑区编写代码，点击工具栏“执行”按钮运行当前脚本，输出显示在下方终端面板。`,helpShortcutsTitle:"常用快捷键",helpShortcutsText:`Ctrl+S 保存当前文件
Ctrl+Z / Ctrl+Y 撤销与重做
Shift+Alt+F 格式化当前文档（补空格 + 按语法重排缩进）
Tab / Shift+Tab 缩进 / 反缩进当前行或选中行
回车按语法结构自动缩进，退格一次删掉一级缩进
工具栏查找 / 替换按钮可搜索与批量替换文本
Ctrl+滚轮 调节编辑器字号（需在设置中开启）`,helpConsoleTitle:"交互式终端",helpConsoleText:"侧边栏“交互终端”进入 REPL：直接在显示区输入 Python 语句并按回车执行；↑ / ↓ 翻阅历史命令；输出可选中复制，右上角按钮清空记录。",helpPackagesTitle:"扩展包管理",helpPackagesText:"“扩展包”页面搜索 PyPI / Pyodide 包名，一键安装纯 Python 扩展包，安装后即可在代码中 import 使用。",helpTutorialTitle:"教程与测验",helpTutorialText:"“教程”页面内置 Python 入门课程与课后测验；测验代码通过“检查答案”按钮自动校验输出。",helpSettingsTitle:"偏好设置",helpSettingsText:"“设置”页面可调整外观主题、代码配色、字号、Tab 宽度等，所有修改即时生效并自动保存。",backToLearnHome:"返回学习首页",backToPrevious:"返回上一步",confirmLeaveQuiz:"当前测验还没做完，确定离开吗？已作答的进度会保留。",confirmOverwriteDemo:"编辑器中的 tutorial_demo.py 已有内容，载入新示例会覆盖它。是否继续？",progressQuizPassed:"测验已通过 {done}/{total}",quizAfterClass:"课后测验",quizScoreText:"答对 {correct} / {total}",quizEmpty:"该章节暂无测验题目。",questionIndexText:"第 {n} 题",questionTypeChoice:"选择题",questionTypeMulti:"多选题",questionTypeBlank:"填空题",questionTypeOrder:"排序题",questionTypeCode:"代码题",blankLabel:"第 {n} 空",blankPlaceholder:"填写答案",moveUp:"上移",moveDown:"下移",answerCorrect:"回答正确",answerWrong:"回答错误",codePassed:"已通过",codeFailed:"未通过",notAnswered:"未作答",putInEditor:"放入编辑器作答",codeActionHint:"在编辑器窗口中修改代码，点击右侧代码题栏底部的“检查答案”校验输出",choiceSubmitted:"选择题已全部通过",submitQuizText:"提交测验",quizNeedAllAnswers:"先把每道题都答完再提交",quizResubmit:"重新提交",quizQuestionRetry:"改好答案后重新提交，不需要整组重做",quizProgressAnswered:"进度： {answered}/{total}",quizProgressPassed:"已通过： {passed}/{total}",quizSubmitPassed:"测验已全部通过",quizSubmitScore:"测验已全部提交（答对 {correct} / {total}）",quizResetDone:"测验已重置，可重新作答；文章完成状态保留",retakeQuiz:"重新测验",nextSectionBtn:"下一节",breadcrumbQuizCatalog:"目录",quizDirectoryTitle:"测验目录",quizDirectorySubtitle:"每节课后完成测验，巩固所学知识",scoreNone:"暂无",quizDoneTitle:"测验已完成",toggleQuizCatalog:"切换测验目录",quizShort:"测验",noTutorialMatch:"未找到匹配的教程内容",locateCurrentTopic:"定位当前课程在目录中的位置",progressTopicsDone:"完成 {done}/{total}",progressTopicsTooltip:"已完成主题数 / 课程主题总数",progressQuizAverage:"测验均分 {score}%",progressNoQuiz:"暂未测验",progressQuizTooltip:"已作答测验的平均得分",tocTitle:"目录",tocOpen:"打开目录",readingTimeText:"{time} 分钟",keyTakeaways:"核心要点",markComplete:"标记为完成",markedComplete:"已完成",completeQuizTitle:"完成本节测验",quizBtn:"测验",quizTaskTitle:"代码题",quizTaskCode:"起始代码",quizTaskExpected:"期望输出",returnToQuiz:"返回测验",returnToQuizHint:"刚才的测验还没结束，可以继续作答。",backToTop:"回到顶部",tutorUrl:"学习 / ",tutorialSearchPlaceholder:"搜索主题、函数或方法…",learnSearchPlaceholder:"搜索主题、函数、方法或 API…",searchGroupSection:"正文（{count}）",searchGroupApi:"函数 / 方法 / API（{count}）",searchGroupTopic:"主题（{count}）",searchKindSection:"正文",searchNoResult:"没有找到匹配的内容",searchKindFunction:"函数",searchKindMethod:"方法",searchKindModule:"模块",searchKindKeyword:"关键字",searchKindException:"异常",searchKindCommand:"命令",searchKindApi:"API",tutorialClickToRun:"点击在编辑器中直接运行",tutorialTipsTitle:"学习小贴士",viewArticles:"文章",learnWelcomeTitle:"开始学习",learnWelcomeText:"选择一个系列开始阅读，并通过测验检验掌握程度",learnResumeLabel:"继续学习",learnResumeContinue:"继续",learnNextStepLabel:"建议文章",learnNextStepRead:"阅读",learnNextStepDone:"所有系列都已完成，可以挑一篇做测验巩固，或重读感兴趣的内容。",learnSeriesStageCount:"{count} 个阶段",learnSeriesProgress:"{done}/{total} 篇已完成",learnSeriesQuizAvg:"测验平均 {score}%",learnSeriesQuizNone:"暂无测验成绩",learnEnterSeries:"进入系列",learnSeriesPending:"内容整理中",tutorialExpandCatalog:"展开教程大纲",tutorialCollapseCatalog:"收起教程大纲",tutorialInteractiveExample:"交互式示例代码",tutorialCodeSnippet:"代码片段",tutorialImportAndRun:"导入运行",tutorialRunInIDE:"在 IDE 中运行代码",tutorialPrevious:"上一页",tutorialNext:"下一页",engineLocal:"Python {version}",enginePyodide:"Pyodide · Python {version}",runLocalPython:"调用本机解释器 {version} 执行...",processExited:"[INFO] 进程已结束，退出码 {code}，耗时 {duration}ms",replSessionEnded:"[INFO] REPL 会话已结束",replStartFailed:"无法启动本地 REPL: {err}",pipInstalledOk:"[Pip] 已通过 pip 安装 {name}",pipInstallFailed:"[Pip] 安装 {name} 失败（退出码 {code}）",pipError:"[Pip] {err}",pyodideLoading:"[INFO] 尝试加载本地 Pyodide WASM 引擎...",pyodideCdnUnavailable:"Pyodide 引擎加载失败",pyodideInitTimeout:"Pyodide WASM 引擎初始化超时，检查你的网络",pyodideNotInitialized:"Pyodide 未初始化",pyodideImageCaptureFailed:"[ERROR] 图片采集失败：",pyodideBackendPrepareFailed:"[ERROR] 绘图后端准备失败：",pyodideHelpHint:"帮助：使用 help(对象) 查看对象的文档。",missingCjkFontHint:"[提示] 系统里没有找到中文字体，图上的中文会显示成方框",pyodideStopped:"[INFO] 已停止 WASM 引擎执行，Python 会话已重置（变量与已加载的包需重新执行 / 加载）。",pyodideInputCanceled:"[INFO] 已取消输入，本次执行中止。",pyodideInputTooMany:"输入次数超过上限，已自动中止执行。",pyodideReplInputUnsupported:"[INFO] WASM 引擎的交互终端暂不支持 input()，请把代码放入编辑器运行。",runnerBusy:"[INFO] 已有程序在运行，请先停止当前运行再试。",demoModeRunning:"[演示模式] 正在以演示引擎执行（非真实 Python 运行）...",demoExecuted:"[演示模式] 演示引擎执行结束（非真实 Python 运行，结果仅供演示）。",demoUnsupportedWarning:"[演示模式] 警告：代码中有 {count} 处语句无法由演示引擎执行（第 {lines} 行），这些语句运行结果不完整。",replErrorMsg:"[REPL Error] {err}",pyodideInstallingPkg:"[INFO] 正在通过 Pyodide 安装包 '{name}'",pyodideInstalledPkg:"[INFO] 成功安装包 '{name}'",pyodideInstalledVersion:"[INFO] {name} 当前版本 {version}",pyodideInstallFail:"[ERROR] 安装包 '{name}'失败。错误: {err}",pyodideVersionPinned:"[INFO] {name} 使用 Pyodide 锁定版本 {version}，已忽略指定的其他版本。",pyodideInstallNoWheel:"没有可用的安装包：该包可能不是纯 Python 包，或没有 wasm 版本。",pyodideInstallNetwork:"下载失败：请检查网络，或稍后重试。",pyodideInvalidPackage:"无法识别的包名或路径。",pyodideInstallVerifyFail:"安装后自检失败：包没有真正进入当前运行环境。",pyodideHttpPatched:"[INFO] 已启用 Pyodide 网络兼容层（pyodide-http），requests / urllib3 现在可以联网。",demoPkgRegistered:"[演示模式] 包 '{name}' 仅登记记录，未真实安装；代码中 import 该包仍会失败。",demoUnsupportedDetail:"[演示模式] 无法执行：{details}",demoLineReason:"第 {line} 行（{reason}）",demoRuntimeError:"[演示模式] 第 {line} 行执行出错：{err}",demoReplUnsupported:"[演示模式] 无法执行这条语句：{reason}",engineUnavailable:"[ERROR] 没有可用的 Python 引擎：本机未检测到 Python，内置 WASM 引擎加载失败。请检查网络后重试、安装 Python，或在设置中开启演示模式。",engineUnavailableDetail:"（WASM 引擎：{err}）",pkgInstallBusy:"[INFO] 引擎正在执行代码，无法同时安装扩展包，请等运行结束后重试。",pkgInstallNoEngine:"[ERROR] 没有可用的 Python 引擎，无法安装扩展包。请检查网络后重试，或安装本机 Python。",errorSummaryPrefix:"错误摘要：",syntaxError:"语法错误",errorLocation:"（{file} 第 {line} 行）",processFinishedCode:"[INFO] 进程已完成并退出，代码 0 ，完成时间 {duration}ms",invalidFileName:'文件名不能包含 \\ / : * ? " < > | 或 .. 等字符',moveNameConflict:"目标文件夹中已存在同名文件或文件夹",pkgInstallFailedMsg:"安装 {name} 失败，详情见终端输出",replWelcomeDemo:`[演示模式] Python 3.11 演示引擎
Type "help" for more information.`,replWelcomePyodide:`Python (Pyodide WASM Runtime)
Type "help", "copyright", "credits" or "license" for more information.`,replWelcomePyodideVersioned:`Python {version} (Pyodide WASM Runtime)
Type "help", "copyright", "credits" or "license" for more information.`,replWelcomeLocal:'{label} — Type "help", "copyright", "credits" or "license" for more information.',quizCompareTitle:"输出对比",quizExpectedTitle:"期望输出",quizActualTitle:"目前输出",welcomeDialogTitle:"欢迎使用 Python You",welcomeDialogText:`无需安装 Python 即可开始学习与运行代码。

同时，教程板块内置 7 大阶段系统课程与课后测验，方便一键导入编辑器运行。`,enterWorkspace:"进入工作区",startLearning:"转到教程",webEnvBanner:"网页模式：代码与学习进度将保存在本地。",mobileTutorialOnly:"手机端仅支持阅读教程，编辑与运行请使用桌面端浏览器。",detachUnsupportedWeb:"网页端不支持独立窗口。",clearData:"清除本地数据",clearDataSubtitle:"删除工作区、设置、会话与教程进度等所有本地数据，并重置为首次启动状态",clearDataConfirmTitle:"确认清除本地数据",clearDataConfirmMsg:`将删除工作区、配置、会话与教程进度等所有本地数据，并重置为首次启动状态。
此操作无法撤销。`,clearDataConfirm:"确认清除",statusIdle:"就绪",statusDetectingPython:"检测本机 Python 解释器…",statusLoadingPyodide:"加载 Pyodide 引擎…",statusApplyingInterpreter:"正在应用解释器设置…",statusInstallingPkg:"正在安装 {name}…",backendTasksTitle:"后台任务",backendTasksEmpty:"无任务",backendTaskRunning:"进行中",backendTaskDone:"完成",backendTaskFailed:"失败",notificationsEmpty:"暂无通知",notificationSectionTitle:"通知",clearNotifications:"清除通知",otherFilesMatches:"其他文件：{count} 处匹配",jump:"跳转",formatDoc:"格式化文档",formattedDoc:"已格式化文档",formatDocPythonOnly:"格式化仅支持 Python 文件（.py）",pluginSearchPlaceholder:"搜索插件...",pluginScanned:"已扫描到 {count} 个插件",pluginScannedWithSkipped:"已扫描到 {count} 个插件，跳过 {skipped} 个无效插件",pluginScanFailed:"扫描插件失败：{error}",pluginUninstalled:"已移除插件：{name}",pluginRemove:"移除",pluginRemoveTitle:"移除插件",pluginRemoveConfirm:"从列表中移除「{name}」？插件文件夹会保留，可再次扫描添加。",pluginEmptyHint:"暂无已安装的插件，请将插件文件夹放入与 WorkSpace 同级的 plugins/ 目录后点击「扫描插件」",pluginSettings:"插件管理",pluginSettingsSubtitle:"管理已安装的插件，扩展应用功能",pluginPanelSubtitle:"由插件提供的自定义面板",pluginSectionThemes:"主题",pluginSectionSettings:"插件设置",pluginActionScan:"扫描插件",pluginActionOpenFolder:"打开插件目录",pluginActionRemove:"移除",pluginActionDetails:"详情",pluginActionCollapse:"收起",pluginActionReloadOne:"重载",pluginActionReveal:"打开目录",pluginActionRegrant:"重新授权",pluginStatusActive:"运行中",pluginStatusDisabled:"已禁用",pluginStatusError:"有错误",pluginStatusPending:"待启用",pluginPermissionsCount:"{count} 项权限",pluginNoPermissions:"该插件未声明额外权限",pluginEnableTitle:"启用插件",pluginEnableMessage:"「{name}」正在请求以下能力：",pluginEnableConfirm:"启用并授权",pluginEnabledToast:"已启用插件：{name}",pluginDisabledToast:"已禁用插件：{name}",pluginReloadedToast:"已重新加载插件",pluginTrustedWarning:"插件脚本运行在主窗口中，可访问页面与本地能力。请确认只启用你信任的插件。",pluginTrustedWarningTitle:"请确认插件来源",pluginIsolatedNote:"isolated 运行时尚不可用，当前按 trusted 加载。",pluginEmptyPluginList:"没有匹配的插件",pluginFilterAll:"全部",pluginFilterActive:"已激活",pluginFilterInactive:"未激活",pluginFolderUnavailable:"当前没有打开本地工作区，无法定位插件目录",pluginSourceDir:"目录",pluginSettingReset:"恢复默认",pluginDiagnosticMissingId:"清单缺少 id / name",pluginDiagnosticInvalidManifest:"插件清单无效，已跳过",pluginDiagnosticDuplicateId:"id「{id}」重复，已忽略 {folder}",pluginDiagnosticIsolatedFallback:"isolated 运行时尚不可用，本次按 trusted 加载",pluginDiagnosticPermissionAdded:"清单新增权限 {permissions}，插件已停用，需要重新启用并确认",pluginDiagnosticScanName:"插件扫描",pluginDiagnosticScanFailed:"扫描插件失败",pluginDiagnosticCssReadFailed:"样式文件读取失败：{file}",pluginDiagnosticScriptPathInvalid:"脚本路径不合法：{file}",pluginDiagnosticScriptReadFailed:"脚本读取失败：{file}",pluginDiagnosticScriptActivateFailed:"脚本激活失败：{file}",pluginDiagnosticScriptInitFailed:"插件脚本初始化失败",pluginHostNotReady:"插件宿主尚未就绪",pluginHostRunCommand:"执行命令「{name}」",pluginHostPermissionUndeclared:"未声明权限 {permission}，调用已被拒绝",pluginHostPermissionDenied:"插件「{name}」没有 {permission} 权限",pluginActivityShortcut:"快捷键执行「{name}」",pluginActivityNav:"运行导航项「{name}」",pluginActivityToolbar:"运行工具栏按钮「{name}」",pluginActivityStatusBar:"运行状态栏项「{id}」",pluginActivityContextMenu:"运行右键菜单项「{name}」",pluginPerm_ui_toast:"显示通知与确认框",pluginPerm_ui_statusbar:"添加状态栏项",pluginPerm_ui_toolbar:"添加工具栏按钮",pluginPerm_ui_nav:"添加导航项",pluginPerm_ui_commands:"注册命令与快捷键",pluginPerm_ui_contextmenu:"添加右键菜单项",pluginPerm_ui_panel:"注册导航面板",pluginPerm_ui_settings:"注册插件设置",pluginPerm_editor_read:"读取当前编辑器内容",pluginPerm_editor_write:"修改编辑器内容",pluginPerm_workspace_read:"读取工作区文件",pluginPerm_workspace_write:"写入、删除或重命名工作区文件",pluginPerm_theme_apply:"切换主题或设置 CSS 变量",pluginPerm_tutorials_register:"注册教程与测验",pluginPerm_storage:"保存插件私有数据",pluginPerm_python_run:"运行 Python 代码",commandPaletteTitle:"命令面板",commandPalettePlaceholder:"搜索命令…",commandPaletteEmpty:"没有匹配的命令",commandPaletteNavigate:"选择",commandPaletteRun:"执行",commandGroupView:"导航",commandGroupFile:"文件",commandGroupEditor:"编辑器",commandGroupRun:"运行",commandGroupPlugin:"插件",commandReloadPlugins:"重新扫描插件"},pr={zh:Na},Cl="zh",Go=$(Cl),Fu=["zh"];function $l(){return pr[Go.value]||pr[Cl]}function Wu(){return Go.value}function Uu(e){Fu.includes(e)&&(Go.value=e,typeof document<"u"&&(document.documentElement.lang=e==="zh"?"zh-CN":e))}function Ne(e){return $l()[e]||Na[e]||e}function pt(e,t){let n=$l()[e]||Na[e]||e;for(const[s,o]of Object.entries(t))n=n.split(`{${s}}`).join(String(o));return n}function It(){return{t:Ne,tf:pt,locale:mu(Go),setLocale:Uu,getLocale:Wu}}const ql=/(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)\s*(kB|MB|GB)/i,Rl=/(\d{1,3})\s*%/,ju=/eta\s+\d+:\d{2}/;function Bu(e){return e?e.includes("━")||e.includes("╸")||ql.test(e)||ju.test(e)?!0:Rl.test(e)&&e.trim().length<=24:!1}function Hu(e){const t=e.match(ql);if(t){const s=parseFloat(t[1]),o=parseFloat(t[2]);if(o>0)return Math.max(0,Math.min(100,Math.round(s/o*100)))}const n=e.match(Rl);if(n){const s=parseInt(n[1],10);if(s>=0&&s<=100)return s}return null}const Be=()=>Math.random().toString(36).substring(2),Gu=/^([A-Za-z_][A-Za-z0-9_.]*)\s*:\s*(.+)$/,Vu=/^([A-Za-z_][A-Za-z0-9_.]*)$/;function Ll(e){const t=e.split(/\r?\n/).map(n=>n.trimEnd());for(let n=t.length-1;n>=0;n--){const s=t[n].match(Gu),o=s?null:t[n].match(Vu);if(!s&&!o)continue;let a="";for(let u=n-1;u>=0;u--){const m=t[u].match(/File "([^"]+)".*line (\d+)/);if(m){const y=m[1].split(/[\\/]/).pop()||m[1];a=pt("errorLocation",{file:y,line:m[2]});break}}return o&&!a?null:`${(s||o)[1]}${s?`：${s[2]}`:""}${a}`}return null}function Oo(e,t){const n=Ll(t);e({id:Be(),type:"error",text:n?`${Ne("errorSummaryPrefix")}${n}`:t,timestamp:new Date().toLocaleTimeString()}),n&&n!==t&&e({id:Be(),type:"error",text:t,collapsible:!0,timestamp:new Date().toLocaleTimeString()})}const mr=e=>{let t="";const n=()=>{t&&(Oo(e,t.replace(/\n$/,"")),t="")},s=/^(Traceback \(most recent call last\):|\s+File ")/,o=p=>{const u=/^(?:>>>|\.\.\.)[ \t]+/.exec(p);return u&&s.test(p.slice(u[0].length))?p.slice(u[0].length):p};return{push:(p,u=!1)=>{const m=o(p);if(!t&&!s.test(m)){e({id:Be(),type:"stderr",text:u?m:m+`
`,partial:u||void 0,timestamp:new Date().toLocaleTimeString()});return}t+=u?m:m+`
`,!u&&Ll(t)&&n()},flush:n}},Ku="@@PYSTUDIO_IMG@@",Al=e=>{const t=[];for(const n of e){const s=t[t.length-1],o=(s==null?void 0:s.open)&&s.out.type===n.type&&!s.out.image&&!n.image&&!n.collapsible;if(o&&n.partial){s.text+=n.text;continue}if(o&&!n.partial){s.text+=n.text,s.open=!1;continue}t.push({key:n.id,out:n,text:n.text,open:!!n.partial})}return t},Qu=e=>{const t=[[]];let n=0,s=0,o=0;const a=e.length;for(;o<a;){const p=e[o];if(p==="\x1B"){const u=e[o+1];if(u==="["){let m=o+2;for(;m<a&&!(e.charCodeAt(m)>=64&&e.charCodeAt(m)<=126);)m++;o=m<a?m+1:a}else if(u==="]"){let m=o+2;for(;m<a&&e[m]!=="\x07"&&!(e[m]==="\x1B"&&e[m+1]==="\\");)m++;o=m<a?e[m]==="\x07"?m+1:m+2:a}else o+=2;continue}if(p==="\r"){s=0,o++;continue}if(p==="\b"){s>0&&(t[n].splice(s-1,1),s--),o++;continue}if(p===`
`){t.push([]),n++,s=0,o++;continue}t[n][s]=p,s++,o++}return t.map(p=>p.join("")).join(`
`)},Po=e=>Qu(e.text),wo=(e={})=>{const t=e.emitPartial!==!1;let n="",s=0;return{push(o,a){const p=n+o,u=[];let m="";if(a){const y=p.split(`
`),k=y.pop()??"";y.forEach((z,L)=>u.push(L===0?z.slice(s):z)),n=k,y.length>0&&(s=0),t&&!n.startsWith(Ku)&&(m=n.slice(s),y.length===0&&(s=n.length))}else{if(n===""){const y=p.split(`
`),k=y.pop()??"";y.forEach((z,L)=>u.push(L===0?z.slice(s):z)),u.push(k.slice(s))}else if(s===0){let y=p;y.endsWith(`
`)&&(y=y.slice(0,-1)),u.push(y)}else u.push(p.slice(s));n="",s=0}return{completeLines:u,partialText:m}}}};class Yu{constructor(){We(this,"store",{})}get length(){return Object.keys(this.store).length}clear(){this.store={}}getItem(t){return Object.prototype.hasOwnProperty.call(this.store,t)?this.store[t]:null}key(t){return Object.keys(this.store)[t]||null}removeItem(t){delete this.store[t]}setItem(t,n){this.store[t]=String(n)}}function Ju(){try{if(typeof window<"u"&&window.localStorage){const e="__python_you_storage_test__";return window.localStorage.setItem(e,e),window.localStorage.removeItem(e),window.localStorage}}catch{}return new Yu}const Re=Ju(),zl="python_you_installed_packages";function Ol(e){return`${zl}:${e}`}const fr=new Set(["sys","os","math","random","time","datetime","json","re","string","collections","functools","itertools","typing","io","pathlib","copy","struct","enum","dataclasses","abc","ast","asyncio","base64","hashlib","unittest","logging","traceback","inspect","threading","queue","subprocess","csv","xml","urllib","http","socket","sqlite3","tempfile","shutil","glob","select","signal","errno","getpass","platform","types","weakref","gc"]),hr={sklearn:"scikit-learn",bs4:"beautifulsoup4",PIL:"pillow",cv2:"opencv-python",yaml:"pyyaml",requests_mock:"requests-mock"};function Da(e){if(!e)return[];const t=new Set,n=e.split(`
`);for(const s of n){const o=s.trim();if(!o||o.startsWith("#"))continue;let a=o.match(/^import\s+([a-zA-Z0-9_,\s.]+)/);if(a&&a[1]){const p=a[1].split(",");for(const u of p){const m=u.trim().split(".")[0].split(/\s+as\s+/)[0].trim();if(m&&!fr.has(m)){const y=hr[m]||m;t.add(y)}}continue}if(a=o.match(/^from\s+([a-zA-Z0-9_.]+)\s+import/),a&&a[1]){const p=a[1].split(".")[0].trim();if(p&&!fr.has(p)){const u=hr[p]||p;t.add(u)}}}return Array.from(t)}function Xu(e){const t=new Set;function n(s){for(const o of s)o.isFolder&&o.children?n(o.children):!o.isFolder&&o.name.endsWith(".py")&&o.content&&Da(o.content).forEach(p=>t.add(p))}return n(e),Array.from(t)}function Ys(e="native"){try{const t=Re.getItem(Ol(e));if(t){const n=JSON.parse(t);if(Array.isArray(n))return n}if(e==="native"){const n=Re.getItem(zl);if(n){const s=JSON.parse(n);if(Array.isArray(s))return s}}}catch{}return[]}function Ma(e,t="native"){try{Re.setItem(Ol(t),JSON.stringify(Array.from(new Set(e))))}catch{}}function Ea(e,t){const n=Array.from(new Set([...Ys(t),e]));return Ma(n,t),n}function Zu(e,t){const n=Ys(t).filter(s=>s!==e);return Ma(n,t),n}function ed(e){const t=new Set,n=s=>{for(const o of s)o.isFolder?o.children&&n(o.children):o.name.endsWith(".py")&&t.add(o.name.slice(0,-3))};return n(e),t}const Nl="python_you_recent_packages",td=20;function Fs(){try{const e=Re.getItem(Nl);if(e){const t=JSON.parse(e);if(Array.isArray(t))return t.filter(n=>n&&typeof n.name=="string"&&typeof n.at=="number")}}catch{}return[]}function gr(e){const t=e.trim().toLowerCase();if(!t)return;const n=Fs().filter(s=>s.name!==t);n.unshift({name:t,at:Date.now()});try{Re.setItem(Nl,JSON.stringify(n.slice(0,td)))}catch{}}function vr(e,t){const n=Xu(e),s=[];return Array.from(new Set([...n,...s]))}function Dl(e){const t=(e||"").trim();if(!t)return[];try{const n=JSON.parse(t),s=Math.max(1,Math.trunc(Number(n.line)||1)),o=Math.max(1,Math.trunc(Number(n.col)||1)),a=Math.max(s,Math.trunc(Number(n.endLine)||s));let p=Math.max(1,Math.trunc(Number(n.endCol)||o+1));return a===s&&p<=o&&(p=o+1),[{line:s,col:o,endLine:a,endCol:p,message:String(n.message||Ne("syntaxError")),severity:"error",source:"syntax"}]}catch{return[{line:1,col:1,endLine:1,endCol:2,message:t.slice(0,300),severity:"error",source:"syntax"}]}}const Ut=Oi({byTab:{},jumpSeq:0,jumpTabId:"",jumpLine:1,jumpCol:1,problemsSeq:0}),nd=W(()=>Object.values(Ut.byTab).filter(e=>e.list.length>0).sort((e,t)=>e.name.localeCompare(t.name))),oi=W(()=>{let e=0,t=0;for(const n of Object.values(Ut.byTab))for(const s of n.list)s.severity==="error"?e+=1:s.severity==="warning"&&(t+=1);return{errors:e,warnings:t,total:e+t}});function id(e,t,n,s){if(e){if(!n.length){delete Ut.byTab[e];return}Ut.byTab[e]={tabId:e,name:t,path:s,list:n}}}function $i(e){if(!e){Ut.byTab={};return}delete Ut.byTab[e]}function sd(e,t,n){e&&(Ut.jumpTabId=e,Ut.jumpLine=t,Ut.jumpCol=n,Ut.jumpSeq+=1)}function yr(){Ut.problemsSeq+=1}const tn=()=>new Date().toLocaleTimeString(),od=(e,t)=>{const n=/\.plot\(|plt\.|pyplot|savefig|\.bar\(|\.scatter\(|\.hist\(/,s=a=>n.test(a)||Da(a).some(p=>p==="matplotlib"||p==="pylab");if(s(e))return!0;const o=a=>a.some(p=>p.isFolder?!!p.children&&o(p.children):p.name.endsWith(".py")&&s(p.content||""));return o(t)},br=()=>`
import base64 as _py_b64, io as _py_io, atexit as _py_atexit
try:
    import matplotlib
    matplotlib.use('Agg')
    import matplotlib.pyplot as _py_plt

    def _py_emit_figures():
        # 把当前所有未关闭的图存成 PNG 逐行打印；close 掉避免重复出图
        try:
            for _n in _py_plt.get_fignums():
                _buf = _py_io.BytesIO()
                _py_plt.figure(_n).savefig(_buf, format='png', bbox_inches='tight', dpi=100)
                print('@@PYSTUDIO_IMG@@' + _py_b64.b64encode(_buf.getvalue()).decode())
        except Exception:
            pass
        finally:
            _py_plt.close('all')

    def _py_use_cjk_font():
        # matplotlib 默认字体（DejaVu）没有中文字形，图上中文会画成方框。
        # 从系统已装字体里按优先级挑一个中文字体接在最前面；一个都没有时如实提示。
        try:
            from matplotlib import font_manager as _py_fm
            _py_wanted = [
                'Microsoft YaHei', 'Microsoft YaHei UI', 'SimHei', 'DengXian', 'SimSun',
                'PingFang SC', 'Hiragino Sans GB', 'Heiti SC', 'STHeiti',
                'Source Han Sans SC', 'Noto Sans CJK SC', 'WenQuanYi Zen Hei', 'WenQuanYi Micro Hei'
            ]
            _py_have = {_f.name for _f in _py_fm.fontManager.ttflist}
            _py_picked = [_n for _n in _py_wanted if _n in _py_have]
            if _py_picked:
                _py_plt.rcParams['font.sans-serif'] = _py_picked + list(_py_plt.rcParams['font.sans-serif'])
            else:
                print(${JSON.stringify(Ne("missingCjkFontHint"))})
            # 负号跟着中文字体容易变方框，固定用 ASCII 负号
            _py_plt.rcParams['axes.unicode_minus'] = False
        except Exception:
            pass

    _py_use_cjk_font()

    def _py_show(*a, **k):
        _py_emit_figures()

    _py_plt.show = _py_show
    _py_atexit.register(_py_emit_figures)
except Exception:
    pass
`,_r="@@PYSTUDIO_IMG@@",xr=e=>e.startsWith(_r)?"data:image/png;base64,"+e.slice(_r.length):null,ad=/^[>.\s]+$/;function rd(e){const t=e.trim();return!t||t===">>>"||t==="..."?"":e.replace(/^\s*(>>>|\.\.\.)\s*/,"")}class ld{constructor(){We(this,"detected",null);We(this,"pythonAvailable",!1);We(this,"pythonVersion","");We(this,"listenerRegistered",!1);We(this,"listeners",{run:null,repl:null,pip:null});We(this,"replStarted",!1);We(this,"replStderr",null);We(this,"replStdout",wo({emitPartial:!1}));We(this,"runStdout",wo());We(this,"runOutput",null);We(this,"tempWorkspacePath",null);We(this,"runActive",$(!1));We(this,"capabilities",{streaming:!0,images:!0,stdin:!0,replStdin:!0,interrupt:"process",valueEcho:"repr"});We(this,"statusLabel",$(Ne("engineLabelDefault")));We(this,"versions",$([]));We(this,"enabled",!0);We(this,"onNotice");We(this,"pipListCache",null)}pushRunStdout(t,n){const s=this.runOutput;if(!s)return;const{completeLines:o,partialText:a}=this.runStdout.push(t,n);for(const p of o){const u=xr(p);s(u?{id:Be(),type:"stdout",text:"",image:u,timestamp:tn()}:{id:Be(),type:"stdout",text:p+`
`,timestamp:tn()})}a&&s({id:Be(),type:"stdout",text:a,partial:!0,timestamp:tn()})}resetReplBuffers(){var t;(t=this.replStderr)==null||t.sink.flush(),this.replStderr=null,this.replStdout=wo({emitPartial:!1})}get supported(){return _e.available()}shortVersion(t){const n=t.match(/(\d+\.\d+)/);return n?n[1]:t}async detect(){if(this.detected!==null)return{available:this.pythonAvailable,version:this.pythonVersion};try{const t=await _e.detectPython();this.pythonAvailable=!!t.available,this.pythonVersion=t.version||"",this.versions.value=t.versions||[]}catch{this.pythonAvailable=!1}return this.detected=!0,this.statusLabel.value=this.pythonAvailable?pt("engineLocal",{version:this.shortVersion(this.pythonVersion)}):Ne("engineLabelDefault"),{available:this.pythonAvailable,version:this.pythonVersion}}async applyInterpreter(t){if(this.enabled=t!=="pyodide",t&&t!=="auto")try{await _e.selectPython(t)}catch{}this.detected=null,await this.detect(),t==="pyodide"&&(this.statusLabel.value=Ne("engineLabelDefault"))}async ensureListener(){this.listenerRegistered||(await _e.onPythonEvent(t=>{const n=this.listeners[t.session];n&&n(t.kind,t.text,t.partial)}),this.listenerRegistered=!0)}async resolveCwd(t,n){var a;if(n)return n;if(this.tempWorkspacePath)return this.tempWorkspacePath;const s=t.map(p=>({path:p.path,content:p.content||"",isFolder:p.isFolder})),o=await _e.materializeWorkspace(s);return this.tempWorkspacePath=o,(a=this.onNotice)==null||a.call(this,pt("tempWorkspaceSaved",{path:o})),o}async runCode(t,n,s,o){if(this.listeners.run)return{success:!1,busy:!0,durationMs:0,failureKind:"interrupted"};const a=performance.now(),p="run";return await this.ensureListener(),s({id:Be(),type:"system",text:pt("runLocalPython",{version:this.pythonVersion||""}),timestamp:tn()}),new Promise(async u=>{this.runActive.value=!0;const m=mr(s);this.runOutput=s,this.runStdout=wo(),this.listeners[p]=(y,k,z=!1)=>{if(y==="stdout")this.pushRunStdout(k,z);else if(y==="stderr")m.push(k,z);else if(y==="done"){m.flush(),this.listeners[p]=null,this.runActive.value=!1;const L=Math.round(performance.now()-a);s({id:Be(),type:"system",text:pt("processExited",{code:k,duration:L}),timestamp:tn()}),u({success:k==="0",durationMs:L,failureKind:k==="0"?void 0:"exitCode"})}else y==="error"&&(m.flush(),this.listeners[p]=null,this.runActive.value=!1,Oo(s,k),u({success:!1,durationMs:Math.round(performance.now()-a),failureKind:"exception"}))};try{const y=await this.resolveCwd(n,o),k=od(t,n)?br()+`
`:"";await _e.runPython(k+t,y)}catch(y){this.listeners[p]=null,this.runActive.value=!1,s({id:Be(),type:"error",text:(y==null?void 0:y.message)||String(y),timestamp:tn()}),u({success:!1,durationMs:Math.round(performance.now()-a),failureKind:"exception"})}})}writeRunInput(t){return this.pushRunStdout(t+`
`,!1),_e.runPythonInput(t)}forwardRepl(t,n,s,o=!1){if(t==="stdout"){const{completeLines:a}=this.replStdout.push(n,o);for(const p of a){const u=xr(p);if(u){s({id:Be(),type:"stdout",text:"",image:u,timestamp:tn()});continue}const m=rd(p);m&&s({id:Be(),type:"stdout",text:m+`
`,timestamp:tn()})}}else if(t==="stderr"){if(ad.test(n))return;(!this.replStderr||this.replStderr.onOutput!==s)&&(this.replStderr={sink:mr(s),onOutput:s}),this.replStderr.sink.push(n,o)}else t==="done"&&(this.resetReplBuffers(),this.replStarted=!1,this.listeners.repl=null,s({id:Be(),type:"system",text:Ne("replSessionEnded"),timestamp:tn()}))}async runREPL(t,n,s){const o="repl";if(await this.ensureListener(),this.listeners[o]=(a,p,u)=>this.forwardRepl(a,p,n,u),!this.replStarted)try{await _e.replStart(s,br()),this.replStarted=!0}catch(a){this.replStarted=!1,this.listeners[o]=null,n({id:Be(),type:"error",text:pt("replStartFailed",{err:(a==null?void 0:a.message)||a}),timestamp:tn()});return}try{await _e.replInput(t)}catch(a){n({id:Be(),type:"error",text:String((a==null?void 0:a.message)||a),timestamp:tn()})}}runPipSession(t,n,s,o,a="install"){return new Promise(u=>{this.listeners.pip=(m,y)=>{if(m==="stdout"||m==="stderr"){if(Bu(y)){o==null||o(Hu(y));return}/Installing collected packages/i.test(y)&&(o==null||o(null)),s({id:Be(),type:m==="stdout"?"stdout":"stderr",text:y+`
`,timestamp:tn()})}else if(m==="done"){this.listeners.pip=null;const k=y==="0",z=a==="uninstall"?k?pt("pipUninstalledOk",{name:n}):pt("pipUninstallFailed",{name:n,code:y}):k?pt("pipInstalledOk",{name:n}):pt("pipInstallFailed",{name:n,code:y});s({id:Be(),type:"system",text:z,timestamp:tn()}),this.pipListCache=null,u(k)}},t().catch(m=>{this.listeners.pip=null,s({id:Be(),type:"error",text:pt("pipError",{err:(m==null?void 0:m.message)||m}),timestamp:tn()}),u(!1)})})}async uninstallPackage(t,n,s){return await this.ensureListener(),this.runPipSession(()=>_e.pipUninstall(t),t,n,s,"uninstall")}async check(t){return Dl(await _e.checkPython(t))}async loadPackage(t,n,s){return await this.ensureListener(),this.runPipSession(()=>_e.pipInstall(t),t,n,s)}async installFromFile(t,n,s,o){return await this.ensureListener(),this.runPipSession(()=>_e.pipInstallFile(t),n,s,o)}async installedPackages(t=!1){if(!t&&this.pipListCache)return this.pipListCache;try{const n=await _e.pipList();return this.pipListCache=new Set(n.map(s=>s.toLowerCase())),this.pipListCache}catch{return null}}async addInterpreter(t){const n=await _e.addInterpreter(t);return this.versions.value.some(s=>s.id===n.id)||(this.versions.value=[...this.versions.value,n]),n}async stop(){try{await _e.stopPython()}catch{}this.resetReplBuffers(),this.replStarted=!1,this.runActive.value=!1}}const ft=new ld,cd={streaming:!0,images:!0,stdin:!0,replStdin:!0,interrupt:"process",valueEcho:"repr"};class ud{constructor(){We(this,"id","native");We(this,"capabilities",cd);We(this,"workspaceRootProvider",()=>null)}get runActive(){return ft.runActive.value}async available(){return!ft.supported||!ft.enabled?!1:(await ft.detect()).available}runScript(t,n,s){return ft.runCode(t,n,s,this.workspaceRootProvider())}check(t){return ft.check(t)}runStatement(t,n){return ft.runREPL(t,n,this.workspaceRootProvider())}requestInput(t){t!==null&&ft.writeRunInput(t).catch(()=>{})}loadPackage(t,n,s){return n?ft.loadPackage(t,n,s):Promise.resolve(!1)}uninstall(t,n,s){return n?ft.uninstallPackage(t,n,s).then(o=>o?"done":"failed"):Promise.resolve("failed")}listInstalled(t=!1){return ft.installedPackages(t)}installFromFile(t,n,s,o){return ft.installFromFile(t,n,s,o)}stop(){return ft.supported?ft.stop():Promise.resolve()}}function wr(e){const t=[],n=s=>{for(const o of s)o.isFolder?o.children&&n(o.children):t.push({path:o.path,content:o.content||""})};return n(e),t}const dd="python_you_pyodide_base",An=()=>new Date().toLocaleTimeString(),pd={streaming:!0,images:!0,stdin:!0,replStdin:!1,interrupt:"worker-reset",valueEcho:"string"},Ho=class Ho{constructor(t,n){We(this,"id","pyodide");We(this,"capabilities",pd);We(this,"worker",null);We(this,"workerReady",!1);We(this,"workerLoading",!1);We(this,"initResolve",null);We(this,"initTimer",null);We(this,"lastInitError","");We(this,"checkResolve",null);We(this,"runtimePythonVersion","");We(this,"currentOp",null);this.stdinWaiting=t,this.stdinPrompt=n}get ready(){return this.workerReady}get loading(){return this.workerLoading}get lastError(){return this.lastInitError}get pythonVersion(){return this.runtimePythonVersion}available(){return Promise.resolve(this.workerReady)}ensureWorker(){if(this.worker)return this.worker;const t=new Worker(new URL("/Python-You/assets/pyodideWorker-DN5sIetd.js",import.meta.url),{type:"module"});return t.onmessage=n=>this.handleWorkerMessage(n.data),t.onerror=n=>{const s=n.message||Ne("pyodideCdnUnavailable"),o=this.currentOp;this.currentOp=null,o&&(Oo(o.onOutput,s),o.resolve({success:!1})),this.failInit(s)},this.worker=t,t}terminateWorker(){var t;(t=this.worker)==null||t.terminate(),this.worker=null,this.workerReady=!1,this.workerLoading=!1,this.runtimePythonVersion=""}clearInitTimer(){this.initTimer!==null&&(clearTimeout(this.initTimer),this.initTimer=null)}failInit(t){var n;this.lastInitError=t,this.clearInitTimer(),this.workerLoading=!1,(n=this.initResolve)==null||n.call(this,!1),this.initResolve=null,this.terminateWorker()}handleWorkerMessage(t){var n,s,o,a,p;switch(t.type){case"ready":this.workerReady=!0,this.workerLoading=!1,this.runtimePythonVersion=t.pythonVersion||"",this.clearInitTimer(),(n=this.initResolve)==null||n.call(this,!0),this.initResolve=null;break;case"init-error":this.failInit(t.text);break;case"stdout":case"stderr":case"system":(s=this.currentOp)==null||s.onOutput({id:Be(),type:t.type,text:t.text,partial:t.partial,timestamp:An()});break;case"error":this.currentOp&&Oo(this.currentOp.onOutput,t.text);break;case"image":(o=this.currentOp)==null||o.onOutput({id:Be(),type:"stdout",text:"",image:t.dataUrl,timestamp:An()});break;case"need-input":{this.stdinWaiting.value=!0,this.stdinPrompt.value=t.prompt||"";break}case"check-result":(a=this.checkResolve)==null||a.call(this,t.result),this.checkResolve=null;break;case"done":(p=this.currentOp)==null||p.resolve({success:t.success,value:t.value??null}),this.currentOp=null;break}}runInWorker(t,n){return new Promise(s=>{if(!this.worker){s({success:!1});return}if(this.currentOp){s({success:!1});return}this.currentOp={onOutput:n,resolve:s},this.worker.postMessage(t)})}init(t){if(this.workerReady)return Promise.resolve(!0);if(this.workerLoading)return Promise.resolve(!1);this.workerLoading=!0,this.lastInitError="",t==null||t({id:Be(),type:"system",text:Ne("pyodideLoading"),timestamp:An()});const n=this.ensureWorker();return new Promise(s=>{this.initResolve=s,this.initTimer=setTimeout(()=>this.failInit(Ne("pyodideInitTimeout")),Ho.PYODIDE_TIMEOUT_MS);let o="";try{o=Re.getItem(dd)||""}catch{}n.postMessage({type:"init",packageBaseUrl:o})})}syncFileSystem(t){!this.workerReady||!this.worker||this.worker.postMessage({type:"sync-fs",files:wr(t)})}check(t){if(!this.workerReady||!this.worker)return Promise.resolve([]);if(this.currentOp)return Promise.resolve([]);const n=this.worker;return new Promise(s=>{const o=setTimeout(()=>{this.checkResolve===a&&(this.checkResolve=null),s([])},4e3),a=p=>{clearTimeout(o),s(Dl(p))};this.checkResolve=a,n.postMessage({type:"check",code:t})})}async runScript(t,n,s){const o=performance.now();s({id:Be(),type:"stdout",text:`
`,timestamp:An()});const a=await this.runInWorker({type:"run",code:t,files:wr(n)},s),p=Math.round(performance.now()-o);return s({id:Be(),type:"stdout",text:`
`,timestamp:An()}),a.success&&s({id:Be(),type:"system",text:pt("processFinishedCode",{duration:p}),timestamp:An()}),{success:a.success,durationMs:p}}async runStatement(t,n){const s=await this.runInWorker({type:"repl",statement:t},n);return s.value&&n({id:Be(),type:"stdout",text:s.value,timestamp:An()}),s.value??void 0}requestInput(t){var n;(n=this.worker)==null||n.postMessage({type:"input",value:t})}async loadPackage(t,n,s){return this.currentOp?(n==null||n({id:Be(),type:"system",text:Ne("pkgInstallBusy"),timestamp:An()}),!1):(await this.runInWorker({type:"install",pkg:t},n??(()=>{}))).success}uninstall(t,n){return n==null||n({id:Be(),type:"system",text:pt("pkgUninstalledListOnly",{name:t}),timestamp:An()}),Promise.resolve("list-only")}listInstalled(){return Promise.resolve(null)}async stop(){if(this.initResolve){const t=this.initResolve;this.initResolve=null,this.clearInitTimer(),this.workerLoading=!1,this.lastInitError=Ne("pyodideStopped"),this.terminateWorker(),t(!1);return}if(this.worker&&this.currentOp){const t=this.currentOp;this.currentOp=null,this.terminateWorker(),t.onOutput({id:Be(),type:"system",text:Ne("pyodideStopped"),timestamp:An()}),t.resolve({success:!1})}}};We(Ho,"PYODIDE_TIMEOUT_MS",15e3);let Ia=Ho;class _t extends Error{constructor(t){super(t),this.name="DemoUnsupportedError"}}class mt extends Error{constructor(t){super(t),this.name="DemoRuntimeError"}}class Vt{constructor(t){this.value=t}}const En=e=>e instanceof Vt,Et=e=>typeof e=="number"||e instanceof Vt,$t=e=>typeof e=="number"?e:e.value,Ml=(e,t,n)=>En(e)||En(t)?new Vt(n):n,Kn=e=>typeof e=="object"&&e!==null&&!Array.isArray(e)&&!(e instanceof Vt),Co=e=>e==null?!1:typeof e=="boolean"?e:Et(e)?$t(e)!==0:typeof e=="string"||Array.isArray(e)?e.length>0:Kn(e)?Object.keys(e).length>0:!0,md=e=>{if(!Number.isFinite(e))return e>0?"inf":e<0?"-inf":"nan";const t=String(e);return Number.isInteger(e)?`${t}.0`:t},Vs=e=>`'${e.replace(/\\/g,"\\\\").replace(/'/g,"\\'").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/\t/g,"\\t")}'`,No=e=>typeof e=="string"?Vs(e):Rt(e),Rt=e=>e==null?"None":typeof e=="boolean"?e?"True":"False":typeof e=="number"?String(e):En(e)?md(e.value):typeof e=="string"?e:Array.isArray(e)?`[${e.map(No).join(", ")}]`:Kn(e)?`{${Object.entries(e).map(([n,s])=>`${Vs(n)}: ${No(s)}`).join(", ")}}`:String(e),Sa=e=>{if(e instanceof Vt)return e.value;if(Array.isArray(e))return e.map(Sa);if(Kn(e)){const t={};for(const[n,s]of Object.entries(e))t[n]=Sa(s);return t}return e},Fi=(e,t)=>{if(Et(e)&&Et(t))return $t(e)===$t(t);if(Array.isArray(e)&&Array.isArray(t))return e.length===t.length&&e.every((n,s)=>Fi(n,t[s]));if(Kn(e)&&Kn(t)){const n=Object.keys(e);return n.length===Object.keys(t).length&&n.every(s=>Object.prototype.hasOwnProperty.call(t,s)&&Fi(e[s],t[s]))}return e===t},Wt=(e,t)=>{if(!Et(e))throw new mt(`${t} 需要数字，实际是 ${Rt(e)}`);return $t(e)},Wn=(e,t)=>{if(typeof e!="string")throw new mt(`${t} 需要字符串，实际是 ${Rt(e)}`);return e},$o=(e,t)=>{if(!Array.isArray(e))throw new mt(`${t} 需要列表，实际是 ${Rt(e)}`);return e},ai=(e,t)=>{const n=Wt(e,t);if(!Number.isInteger(n))throw new mt(`${t} 需要整数，实际是 ${Rt(e)}`);return n},kr=(e,t)=>{if(Et(e)&&Et(t))return Ml(e,t,$t(e)+$t(t));if(typeof e=="string"&&typeof t=="string")return e+t;if(Array.isArray(e)&&Array.isArray(t))return[...e,...t];throw new mt(`不支持相加：${Rt(e)} + ${Rt(t)}`)},Fl=(e,t)=>{if(Et(e)&&Et(t))return Ml(e,t,$t(e)*$t(t));if(typeof e=="string"&&Et(t))return e.repeat(Math.max(0,Math.trunc($t(t))));if(typeof t=="string"&&Et(e))return t.repeat(Math.max(0,Math.trunc($t(e))));if(Array.isArray(e)&&Et(t)){const n=[];for(let s=0;s<Math.max(0,Math.trunc($t(t)));s++)n.push(...e);return n}if(Array.isArray(t)&&Et(e))return Fl(t,e);throw new mt(`不支持相乘：${Rt(e)} * ${Rt(t)}`)},fd=(e,t)=>{const n=Wt(t,"除法");if(n===0)throw new mt("division by zero");return new Vt(Wt(e,"除法")/n)},hd=(e,t)=>{const n=Wt(t,"整除");if(n===0)throw new mt("integer division or modulo by zero");const s=Math.floor(Wt(e,"整除")/n);return En(e)||En(t)?new Vt(s):s},gd=(e,t)=>{const n=Wt(e,"取模"),s=Wt(t,"取模");if(s===0)throw new mt("integer division or modulo by zero");const o=n-Math.floor(n/s)*s;return En(e)||En(t)?new Vt(o):o},vd=(e,t)=>{const n=Wt(e,"幂运算"),s=Wt(t,"幂运算"),o=Math.pow(n,s);return En(e)||En(t)||s<0?new Vt(o):o},Tr=e=>{const t=Wt(e,"一元负号");return En(e)?new Vt(-t):-t},yd=e=>{const t=Wt(e,"一元加号");return En(e)?new Vt(t):t},bd=(e,t,n)=>{if(Et(t)&&Et(n)){const s=$t(t),o=$t(n);switch(e){case"<":return s<o;case"<=":return s<=o;case">":return s>o;case">=":return s>=o}}if(typeof t=="string"&&typeof n=="string")switch(e){case"<":return t<n;case"<=":return t<=n;case">":return t>n;case">=":return t>=n}throw new mt(`不支持比较：${Rt(t)} ${e} ${Rt(n)}`)},Er=(e,t)=>{if(typeof e=="string"){if(typeof t!="string")throw new mt("'in <string>' requires string as left operand");return e.includes(t)}if(Array.isArray(e))return e.some(n=>Fi(n,t));if(Kn(e)){if(typeof t!="string")throw new _t("字典的 in 只支持字符串键");return Object.prototype.hasOwnProperty.call(e,t)}throw new mt(`不支持 in：${Rt(e)}`)},_d=(e,t)=>{const n=Wt(e,"round"),s=t===void 0?0:ai(t,"round"),o=Math.pow(10,s),a=n*o,p=Math.floor(a),u=a-p,y=(Math.abs(u-.5)<1e-9?p%2===0?p:p+1:Math.round(a))/o;return s>0?new Vt(y):y},xd=/^(?:\d[\d_]*(?:\.[\d_]*)?|\.\d[\d_]*)(?:[eE][+-]?\d+)?/,wd=/^[\p{L}_][\p{L}\p{N}_]*/u,kd=new Set(["**","//","==","!=","<=",">="]),Td=new Set(Array.from("+-*/%<>()[]{},.:=")),Wl=e=>{switch(e){case"n":return`
`;case"t":return"	";case"r":return"\r";case"0":return"\0";case"a":return"\x07";case"b":return"\b";case"f":return"\f";case"v":return"\v";case"\\":return"\\";case"'":return"'";case'"':return'"';default:return"\\"+e}};function Ul(e){const t=[];let n=0;for(;n<e.length;){const s=e[n];if(/\s/.test(s)){n++;continue}if((s==="f"||s==="F")&&(e[n+1]==='"'||e[n+1]==="'")){const p=e[n+1];let u=n+2,m="";for(;u<e.length;){if(e[u]==="\\"){m+=e[u]+(e[u+1]??""),u+=2;continue}if(e[u]===p)break;m+=e[u++]}if(u>=e.length)throw new _t("f-string 没有闭合");t.push({kind:"fstring",value:m}),n=u+1;continue}if(s==='"'||s==="'"){const p=e.startsWith(s.repeat(3),n),u=p?s.repeat(3):s;let m=n+u.length,y="";for(;m<e.length&&!(p&&e.startsWith(u,m)||!p&&e[m]===s);){if(e[m]==="\\"){y+=Wl(e[m+1]??""),m+=2;continue}y+=e[m++]}if(m>=e.length)throw new _t("字符串没有闭合");t.push({kind:"string",value:y}),n=m+u.length;continue}if(/[0-9]/.test(s)||s==="."&&/[0-9]/.test(e[n+1]??"")){const p=xd.exec(e.slice(n));if(!p)throw new _t("无法识别的数字");const u=p[0],m=u.replace(/_/g,"");t.push({kind:"number",value:/[.eE]/.test(m)?new Vt(Number(m)):Number(m)}),n+=u.length;continue}const o=wd.exec(e.slice(n));if(o){t.push({kind:"name",value:o[0]}),n+=o[0].length;continue}const a=e.slice(n,n+2);if(kd.has(a)){t.push({kind:"op",value:a}),n+=2;continue}if(Td.has(s)){t.push({kind:"op",value:s}),n++;continue}throw new _t(`无法识别的字符 ${s}`)}return t.push({kind:"eof"}),t}function Ed(e,t){const n=t.trim();if(!n)return Rt(e);let s=n,o=" ",a="";s.length>=2&&"<>^".includes(s[1])?(o=s[0],a=s[1],s=s.slice(2)):s&&"<>^".includes(s[0])&&(a=s[0],s=s.slice(1));const p=/^([+\- ])?(0)?(\d+)?(?:\.(\d+))?([dfeE%gG])?$/.exec(s);if(!p)throw new _t(`不支持的格式说明符 :${t}`);const[,u,m,y,k,z]=p,L=y?parseInt(y,10):0;let v;if(!z||z==="s")v=Rt(e);else if(Et(e)){const Y=$t(e);if(z==="d")v=String(Math.trunc(Y));else if(z==="f")v=Y.toFixed(k?parseInt(k,10):6);else if(z==="%")v=(Y*100).toFixed(k?parseInt(k,10):6)+"%";else if(z==="e"||z==="E"){const te=k?parseInt(k,10):6;v=Y.toExponential(te),z==="E"&&(v=v.toUpperCase())}else v=String(Y)}else throw new mt(`格式说明符 :${t} 只支持数字`);if(u==="+"&&Et(e)&&$t(e)>=0&&(v="+"+v),v.length>=L)return v;const G=L-v.length;if(a==="<")return v+o.repeat(G);if(a==="^"){const Y=Math.floor(G/2);return o.repeat(Y)+v+o.repeat(G-Y)}if(a===">"||!a&&Et(e)){if(m&&!a){const Y=v.startsWith("-")||v.startsWith("+")?v[0]:"";return Y+"0".repeat(G)+(Y?v.slice(1):v)}return o.repeat(G)+v}return v+o.repeat(G)}const Id=new Set(["lambda","for","if","elif","else","while","def","class","import","from","return","yield","with","as","try","except","finally","raise","assert","del","global","nonlocal","async","await","break","continue","pass"]);class Fa{constructor(t,n,s){We(this,"pos",0);this.tokens=t,this.scope=n,this.builtins=s}parse(){const t=this.parseOr(),n=this.peek();if(n.kind!=="eof")throw new _t(n.kind==="op"||n.kind==="name"?`不支持的运算符/语法 ${n.value}`:"表达式后还有多余内容");return t}parseFragment(t){return new Fa(Ul(t),this.scope,this.builtins).parse()}peek(){return this.tokens[this.pos]}eatOp(t){const n=this.peek();return n.kind==="op"&&n.value===t?(this.pos++,!0):!1}expectOp(t){if(!this.eatOp(t))throw new _t(`缺少 ${t}`)}eatName(t){const n=this.peek();return n.kind==="name"&&n.value===t?(this.pos++,!0):!1}parseOr(){let t=this.parseAnd();for(;this.eatName("or");){const n=this.parseAnd();t=Co(t)?t:n}return t}parseAnd(){let t=this.parseNot();for(;this.eatName("and");){const n=this.parseNot();t=Co(t)?n:t}return t}parseNot(){return this.eatName("not")?!Co(this.parseNot()):this.parseComparison()}parseComparison(){var s;const t=[this.parseAdditive()],n=[];for(;;){const o=this.peek();if(o.kind==="op"&&["==","!=","<","<=",">",">="].includes(o.value)){this.pos++,n.push(o.value),t.push(this.parseAdditive());continue}if(o.kind==="name"&&o.value==="in"){this.pos++,n.push("in"),t.push(this.parseAdditive());continue}if(o.kind==="name"&&o.value==="is"){this.pos++,n.push(this.eatName("not")?"is not":"is"),t.push(this.parseAdditive());continue}if(o.kind==="name"&&o.value==="not"&&((s=this.tokens[this.pos+1])==null?void 0:s.kind)==="name"&&this.tokens[this.pos+1].value==="in"){this.pos+=2,n.push("not in"),t.push(this.parseAdditive());continue}break}if(n.length===0)return t[0];for(let o=0;o<n.length;o++){const a=t[o],p=t[o+1];let u;switch(n[o]){case"==":u=Fi(a,p);break;case"!=":u=!Fi(a,p);break;case"<":case"<=":case">":case">=":u=bd(n[o],a,p);break;case"in":u=Er(p,a);break;case"not in":u=!Er(p,a);break;case"is":case"is not":{const m=Et(a)&&Et(p)?$t(a)===$t(p):a===p;u=n[o]==="is"?m:!m;break}default:u=!1}if(!u)return!1}return!0}parseAdditive(){let t=this.parseMultiplicative();for(;;)if(this.eatOp("+"))t=kr(t,this.parseMultiplicative());else if(this.eatOp("-")){const n=this.parseMultiplicative();t=kr(t,Tr(n))}else return t}parseMultiplicative(){let t=this.parseUnary();for(;;)if(this.eatOp("*"))t=Fl(t,this.parseUnary());else if(this.eatOp("/"))t=fd(t,this.parseUnary());else if(this.eatOp("//"))t=hd(t,this.parseUnary());else if(this.eatOp("%"))t=gd(t,this.parseUnary());else return t}parseUnary(){return this.eatOp("-")?Tr(this.parseUnary()):this.eatOp("+")?yd(this.parseUnary()):this.parsePower()}parsePower(){const t=this.parsePostfix();return this.eatOp("**")?vd(t,this.parseUnary()):t}parsePostfix(){let t=this.parsePrimary();for(;;){if(this.eatOp(".")){const n=this.peek();if(n.kind!=="name")throw new _t("属性名缺失");this.pos++;const s=this.getAttribute(t,n.value);this.eatOp("(")?t=this.callValue(s,this.parseArgs(")")):t=s;continue}if(this.eatOp("(")){t=this.callValue(t,this.parseArgs(")"));continue}if(this.eatOp("[")){t=this.parseIndex(t);continue}return t}}parsePrimary(){const t=this.peek();if(t.kind==="number"||t.kind==="string")return this.pos++,t.value;if(t.kind==="fstring")return this.pos++,this.evaluateFString(t.value);if(t.kind==="name"){if(this.pos++,t.value==="True")return!0;if(t.value==="False")return!1;if(t.value==="None")return null;if(Id.has(t.value))throw new _t(`暂不支持 ${t.value} 语法`);if(Object.prototype.hasOwnProperty.call(this.scope,t.value))return this.scope[t.value];if(Object.prototype.hasOwnProperty.call(this.builtins,t.value))return this.builtins[t.value];throw new mt(`name '${t.value}' is not defined`)}if(this.eatOp("(")){this.rejectComprehension(")");const n=this.parseOr();if(this.eatOp(","))throw new _t("不支持元组字面量");return this.expectOp(")"),n}if(this.eatOp("["))return this.rejectComprehension("]"),this.parseArgs("]");if(this.eatOp("{"))return this.rejectComprehension("}"),this.parseDict();throw t.kind==="op"?new _t(`不支持的语法 ${t.value}`):new _t("表达式不完整")}rejectComprehension(t){let n=0;for(let s=this.pos;s<this.tokens.length;s++){const o=this.tokens[s];if(o.kind==="op"){if(o.value==="("||o.value==="["||o.value==="{"){n++;continue}if(o.value===")"||o.value==="]"||o.value==="}"){if(n===0)return o.value===t,void 0;n--;continue}continue}if(o.kind==="name"&&n===0&&o.value==="for")throw new _t("推导式 / 生成器表达式暂不支持")}}parseArgs(t){var s;this.rejectComprehension(t);const n=[];if(this.eatOp(t))return n;for(;;){if(this.peek().kind==="name"&&((s=this.tokens[this.pos+1])==null?void 0:s.kind)==="op"&&this.tokens[this.pos+1].value==="=")throw new _t("不支持关键字参数");if(n.push(this.parseOr()),this.eatOp(",")){if(this.eatOp(t))return n;continue}return this.expectOp(t),n}}parseDict(){const t=Object.create(null);if(this.eatOp("}"))return t;for(;;){const n=this.parseOr();if(typeof n!="string")throw new _t("字典键只支持字符串");if(this.expectOp(":"),t[n]=this.parseOr(),this.eatOp(",")){if(this.eatOp("}"))return t;continue}return this.expectOp("}"),t}}parseIndex(t){const n=this.peek(),o=n.kind==="op"&&n.value===":"?void 0:this.parseOr();if(this.eatOp(":")){const a=this.peek(),u=a.kind==="op"&&(a.value==="]"||a.value===":")?void 0:this.parseOr();let m;return this.eatOp(":")&&(m=this.parseOr()),this.expectOp("]"),this.applySlice(t,o,u,m)}return this.expectOp("]"),this.applyIndex(t,o)}applyIndex(t,n){if(Array.isArray(t)||typeof t=="string"){const s=ai(n,"索引"),o=t.length,a=s<0?o+s:s;if(a<0||a>=o)throw new mt("index out of range");return t[a]}if(Kn(t)){if(typeof n!="string")throw new _t("字典只支持字符串键索引");if(!Object.prototype.hasOwnProperty.call(t,n))throw new mt(`KeyError: ${Vs(n)}`);return t[n]}throw new mt(`不支持索引：${Rt(t)}`)}applySlice(t,n,s,o){if(!Array.isArray(t)&&typeof t!="string")throw new mt(`不支持切片：${Rt(t)}`);if(o!==void 0&&ai(o,"切片步长")!==1)throw new _t("切片暂不支持非 1 的步长");const a=t.length,p=(y,k)=>{if(y===void 0)return k;const z=ai(y,"切片下标");return z<0?Math.max(a+z,0):Math.min(z,a)},u=p(n,0),m=p(s,a);return t.slice(u,m)}callValue(t,n){if(typeof t!="function")throw new mt(`${Rt(t)} object is not callable`);return t(...n)}getAttribute(t,n){if(typeof t=="string"){const s=Sd(t,n);if(s)return s}else if(Array.isArray(t)){const s=Pd(t,n);if(s)return s}else if(Kn(t)){if(Object.prototype.hasOwnProperty.call(t,n))return t[n];const s=Cd(t,n);if(s)return s}throw new _t(`不支持访问属性 .${n}`)}evaluateFString(t){let n="",s=0;for(;s<t.length;){const o=t[s];if(o==="{"){if(t[s+1]==="{"){n+="{",s+=2;continue}let a=1,p=s+1,u="";for(;p<t.length;p++){const Y=t[p];if(u){if(Y==="\\"){p++;continue}Y===u&&(u="");continue}if(Y==='"'||Y==="'"){u=Y;continue}if(Y==="{")a++;else if(Y==="}"&&(a--,a===0))break}if(p>=t.length)throw new _t("f-string 花括号没有闭合");const m=t.slice(s+1,p),y=this.topLevelColon(m);let k=y<0?m:m.slice(0,y);const z=y<0?"":m.slice(y+1);let L="";k.endsWith("!r")?(L="r",k=k.slice(0,-2)):k.endsWith("!s")&&(L="s",k=k.slice(0,-2));const v=this.parseFragment(k),G=L==="r"?No(v):L==="s"?Rt(v):v;n+=Ed(G,z),s=p+1;continue}if(o==="}"){if(t[s+1]==="}"){n+="}",s+=2;continue}throw new _t("f-string 出现单独的 }")}if(o==="\\"){n+=Wl(t[s+1]??""),s+=2;continue}n+=o,s++}return n}topLevelColon(t){let n=0,s="";for(let o=0;o<t.length;o++){const a=t[o];if(s){if(a==="\\"){o++;continue}a===s&&(s="");continue}if(a==='"'||a==="'"){s=a;continue}if(a==="("||a==="["||a==="{")n++;else if(a===")"||a==="]"||a==="}")n--;else if(a===":"&&n===0)return o}return-1}}function Sd(e,t){switch(t){case"upper":return()=>e.toUpperCase();case"lower":return()=>e.toLowerCase();case"strip":return()=>e.trim();case"lstrip":return()=>e.replace(/^\s+/,"");case"rstrip":return()=>e.replace(/\s+$/,"");case"capitalize":return()=>e?e[0].toUpperCase()+e.slice(1).toLowerCase():"";case"title":return()=>e.replace(new RegExp("\\p{L}[\\p{L}\\p{N}]*","gu"),n=>n[0].toUpperCase()+n.slice(1).toLowerCase());case"split":return(...n)=>{if(n.length===0){const o=e.trim();return o?o.split(/\s+/):[]}const s=Wn(n[0],"split");return s===""?[e]:e.split(s)};case"replace":return(...n)=>{const[s,o]=n;return e.split(Wn(s,"replace")).join(Wn(o,"replace"))};case"startswith":return(...n)=>e.startsWith(Wn(n[0],"startswith"));case"endswith":return(...n)=>e.endsWith(Wn(n[0],"endswith"));case"find":return(...n)=>{const s=Wn(n[0],"find"),o=n[1]===void 0?0:ai(n[1],"find");return e.indexOf(s,o)};case"count":return(...n)=>{const s=Wn(n[0],"count");if(!s)throw new mt("count 的子串不能为空");return e.split(s).length-1};case"join":return(...n)=>$o(n[0],"join").map(s=>Wn(s,"join")).join(e);default:return null}}function Pd(e,t){switch(t){case"append":return(...n)=>{if(n.length!==1)throw new mt("append 需要 1 个参数");return e.push(n[0]),null};case"pop":return(...n)=>{if(e.length===0)throw new mt("pop from empty list");const s=n[0]===void 0?e.length-1:ai(n[0],"pop"),o=s<0?e.length+s:s;if(o<0||o>=e.length)throw new mt("pop index out of range");return e.splice(o,1)[0]};case"reverse":return()=>(e.reverse(),null);case"sort":return()=>(e.sort((n,s)=>{if(Et(n)&&Et(s))return $t(n)-$t(s);if(typeof n=="string"&&typeof s=="string")return n<s?-1:n>s?1:0;throw new mt("list.sort 只支持全数字或全字符串")}),null);case"count":return(...n)=>e.filter(s=>Fi(s,n[0])).length;case"index":return(...n)=>{const s=e.findIndex(o=>Fi(o,n[0]));if(s<0)throw new mt(`${Rt(n[0])} is not in list`);return s};default:return null}}function Cd(e,t){switch(t){case"get":return(...n)=>{const s=Wn(n[0],"get");return Object.prototype.hasOwnProperty.call(e,s)?e[s]:n.length>1?n[1]:null};case"keys":return()=>Object.keys(e);case"values":return()=>Object.values(e);case"items":return()=>Object.entries(e);default:return null}}function Pa(e){return{print:(...n)=>(e==null||e.write(n.map(Rt).join(" ")),null),input:()=>{throw new _t("input()（演示引擎不支持交互输入）")},help:()=>(e==null||e.write("演示模式不支持 help；请使用真实 Python 引擎。"),null),len:n=>{if(typeof n=="string"||Array.isArray(n))return n.length;if(Kn(n))return Object.keys(n).length;throw new mt(`object of type ${typeof n} has no len()`)},abs:n=>Math.abs(Wt(n,"abs")),sum:(...n)=>{const s=$o(n[0],"sum");let o=n[1]===void 0?0:Wt(n[1],"sum");for(const a of s)o+=Wt(a,"sum");return o},min:(...n)=>Ir(n,-1),max:(...n)=>Ir(n,1),sorted:(...n)=>{const o=[...typeof n[0]=="string"?Array.from(n[0]):$o(n[0],"sorted")];return o.sort((a,p)=>{if(Et(a)&&Et(p))return $t(a)-$t(p);if(typeof a=="string"&&typeof p=="string")return a<p?-1:a>p?1:0;throw new mt("sorted 只支持全数字或全字符串")}),o},list:n=>typeof n=="string"?Array.from(n):[...$o(n,"list")],dict:()=>({}),int:(n,s)=>{if(typeof n=="boolean")return n?1:0;if(typeof n=="string"){const o=s===void 0?Number(n.trim()):parseInt(n.trim(),ai(s,"int"));if(!Number.isFinite(o))throw new mt(`invalid literal for int(): ${Vs(n)}`);return Math.trunc(o)}return Math.trunc(Wt(n,"int"))},float:n=>{if(typeof n=="boolean")return new Vt(n?1:0);if(typeof n=="string"){const s=Number(n.trim());if(!Number.isFinite(s))throw new mt(`could not convert string to float: ${Vs(n)}`);return new Vt(s)}return new Vt(Wt(n,"float"))},str:n=>Rt(n),repr:n=>No(n),bool:n=>Co(n),round:(n,s)=>_d(n,s),range:(...n)=>{if(n.length===0||n.length>3)throw new mt("range 需要 1 到 3 个参数");const s=n.map(m=>ai(m,"range")),[o,a,p]=s.length===1?[0,s[0],1]:[s[0],s[1],s[2]??1];if(p===0)throw new mt("range() arg 3 must not be zero");const u=[];if(p>0)for(let m=o;m<a;m+=p)u.push(m);else for(let m=o;m>a;m+=p)u.push(m);return u}}}function Ir(e,t){const n=e.length===1&&Array.isArray(e[0])?e[0]:e;if(n.length===0)throw new mt(`${t>0?"max":"min"}() arg is an empty sequence`);const s=(a,p)=>{if(Et(a)&&Et(p))return $t(a)-$t(p);if(typeof a=="string"&&typeof p=="string")return a<p?-1:a>p?1:0;throw new mt(`${t>0?"max":"min"} 不支持混合类型比较`)};let o=n[0];for(const a of n.slice(1)){const p=s(a,o);(t>0?p>0:p<0)&&(o=a)}return o}class Sr{constructor(t,n=Pa()){this.scope=t,this.builtins=n}evaluate(t){const n=t.trim();if(!n)throw new _t("空表达式");return new Fa(Ul(n),this.scope,this.builtins).parse()}}const mn=()=>new Date().toLocaleTimeString(),$d={streaming:!1,images:!1,stdin:!1,replStdin:!1,interrupt:"none",valueEcho:"string"},Pr=/^(?:import|from|def|class|for|while|if|elif|else|try|except|finally|with|return|yield|break|continue|pass|del|global|nonlocal|assert|lambda|raise|async|await)\b/,Cr=/^([\p{L}_][\p{L}\p{N}_]*)\s*=(?!=)(.*)$/u,qd=3,$r=()=>({math:{pi:Math.PI,e:Math.E,sqrt:Math.sqrt,sin:Math.sin,cos:Math.cos,floor:Math.floor,ceil:Math.ceil,pow:Math.pow,factorial:e=>{const t=Number(e);let n=1;for(let s=2;s<=t;s++)n*=s;return n},gcd:(e,t)=>{let n=Math.abs(Number(e)),s=Math.abs(Number(t));for(;s!==0;)[n,s]=[s,n%s];return n}},sys:{version:"3.11.0 (Demo Mode)",platform:"browser"},json:{dumps:(e,...t)=>JSON.stringify(Sa(e),null,2),loads:e=>JSON.parse(String(e))},random:{randint:(e,t)=>{const n=Math.ceil(Number(e)),s=Math.floor(Number(t));return Math.floor(Math.random()*(s-n+1))+n}}}),ma=(e,t)=>{e({id:Be(),type:"stdout",text:t,timestamp:mn()})};class Rd{constructor(){We(this,"id","demo");We(this,"capabilities",$d);We(this,"demoScope",$r())}available(){return Promise.resolve(!0)}async runScript(t,n,s){const o=performance.now();s({id:Be(),type:"info",text:Ne("demoModeRunning"),timestamp:mn()});const a=$r(),p=new Sr(a,Pa({write:y=>ma(s,y)})),u=[];for(const[y,k]of t.split(`
`).entries()){const z=k.trim();if(!(!z||z.startsWith("#")))try{const L=Pr.exec(z);if(L)throw new _t(`暂不支持 ${L[0]} 语句`);if(z.endsWith(":"))throw new _t("暂不支持代码块");const v=Cr.exec(z);if(v){a[v[1]]=p.evaluate(v[2]);continue}p.evaluate(z)}catch(L){if(L instanceof _t){u.push({line:y+1,reason:L.message});continue}if(L instanceof mt){const v=Math.round(performance.now()-o);return s({id:Be(),type:"error",text:pt("demoRuntimeError",{line:y+1,err:L.message}),timestamp:mn()}),{success:!1,durationMs:v,failureKind:"exception"}}if(L instanceof Error){const v=Math.round(performance.now()-o);return s({id:Be(),type:"error",text:pt("demoRuntimeError",{line:y+1,err:L.message}),timestamp:mn()}),{success:!1,durationMs:v,failureKind:"exception"}}throw L}}const m=Math.round(performance.now()-o);if(u.length>0){s({id:Be(),type:"warning",text:pt("demoUnsupportedWarning",{count:u.length,lines:u.map(k=>k.line).join(", ")}),timestamp:mn()});const y=u.slice(0,qd).map(k=>pt("demoLineReason",{line:k.line,reason:k.reason})).join("；");return s({id:Be(),type:"warning",text:pt("demoUnsupportedDetail",{details:y}),timestamp:mn()}),{success:!1,durationMs:m,failureKind:"unsupportedSyntax"}}return s({id:Be(),type:"system",text:Ne("demoExecuted"),timestamp:mn()}),{success:!0,durationMs:m}}async runStatement(t,n){const s=t.trim();if(!s)return;const o=new Sr(this.demoScope,Pa({write:a=>ma(n,a)}));try{const a=Pr.exec(s);if(a)throw new _t(`暂不支持 ${a[0]} 语句`);if(s.endsWith(":"))throw new _t("交互终端不支持代码块");const p=Cr.exec(s);if(p){const m=o.evaluate(p[2]);return this.demoScope[p[1]]=m,m}const u=o.evaluate(s);return u!=null&&ma(n,Rt(u)),u}catch(a){if(a instanceof _t){n({id:Be(),type:"error",text:pt("demoReplUnsupported",{reason:a.message}),timestamp:mn()});return}if(a instanceof mt){n({id:Be(),type:"error",text:pt("replErrorMsg",{err:a.message}),timestamp:mn()});return}if(a instanceof Error){n({id:Be(),type:"error",text:pt("replErrorMsg",{err:a.message}),timestamp:mn()});return}throw a}}loadPackage(t,n){return n==null||n({id:Be(),type:"system",text:pt("demoPkgRegistered",{name:t}),timestamp:mn()}),Promise.resolve(!0)}uninstall(t,n){return n==null||n({id:Be(),type:"system",text:pt("pkgUninstalledListOnly",{name:t}),timestamp:mn()}),Promise.resolve("list-only")}listInstalled(){return Promise.resolve(new Set(Ys("demo").map(t=>t.toLowerCase())))}stop(){return Promise.resolve()}}const zn=$(null);let Ws=null;function Ld(e,t=!0){return zn.value={packages:e,canInstall:t},new Promise(n=>{Ws=n})}function Os(e){zn.value=null,Ws==null||Ws(e),Ws=null}const On=$([]),fn=(e,t)=>{const n=On.value.find(s=>s.id===e);n?(n.status="running",n.label=t,n.settledAt=void 0):On.value.push({id:e,label:t,status:"running",progress:null})},js=(e,t)=>{const n=On.value.find(s=>s.id===e);n&&(t.label!==void 0&&(n.label=t.label),t.progress!==void 0&&(n.progress=t.progress))},Gt=(e,t="done")=>{const n=On.value.find(s=>s.id===e);n&&(n.status=t,n.settledAt=Date.now())},Ad=e=>{const t=Date.now(),n=On.value.filter(s=>s.status==="running"?!0:t-(s.settledAt??0)<e);n.length!==On.value.length&&(On.value=n)},ki=()=>new Date().toLocaleTimeString();class zd{constructor(t,n,s){We(this,"stdinWaiting",$(!1));We(this,"stdinPrompt",$(""));We(this,"isRunning",$(!1));We(this,"awaitingInput",W(()=>this.stdinWaiting.value||this.native.runActive));We(this,"stopRequested",!1);We(this,"capabilities");We(this,"workspaceRoot",null);We(this,"pyodideVersion",$(""));We(this,"onEngineLoading");We(this,"analysisQueue",Promise.resolve());this.native=t,this.pyodide=n,this.demo=s,this.capabilities=$(s.capabilities)}async pick(t=!1){return t?this.demo:await this.native.available()?this.native:this.pyodide.ready?this.pyodide:null}async resolveBackend(t,n){if(t)return this.demo;const s=await this.pick(!1);return s||(this.pyodide.loading?await this.waitForPyodide():await this.initPyodide(n),this.pick(!1))}reportUnavailable(t,n){if(!t)return;const s=this.pyodide.lastError?pt("engineUnavailableDetail",{err:this.pyodide.lastError}):"";t({id:Be(),type:"error",text:n+s,timestamp:ki()})}analyze(t){const n=()=>this.analyzeNow(t),s=this.analysisQueue.then(n,n);return this.analysisQueue=s.then(()=>{},()=>{}),s}async analyzeNow(t){if(this.isRunning.value||this.awaitingInput.value)return null;try{if(await this.native.available())try{return await this.native.check(t)}catch(n){console.warn("[diagnostics] 本机语法检查失败，尝试 Pyodide",n)}if(!this.pyodide.ready){if(this.pyodide.loading){if(!await this.waitForPyodide())return null}else if(!await this.initPyodide()&&!await this.waitForPyodide())return null}if(this.isRunning.value||this.awaitingInput.value)return null;if(this.pyodide.ready)return await this.pyodide.check(t)}catch(n){console.warn("[diagnostics] 分析失败",n)}return null}async waitForPyodide(t=2e4){const n=Date.now();for(;!this.pyodide.ready&&this.pyodide.loading&&Date.now()-n<t;)await new Promise(s=>setTimeout(s,200));return this.pyodide.ready}async runCode(t,n,s,o=!1){if(this.isRunning.value)return s({id:Be(),type:"system",text:Ne("runnerBusy"),timestamp:ki()}),{success:!1,busy:!0,durationMs:0,failureKind:"interrupted"};this.stopRequested=!1,this.isRunning.value=!0;try{o||await this.ensureImports(t,n,s);const a=await this.resolveBackend(o,s);if(!a)return this.reportUnavailable(s,Ne("engineUnavailable")),{success:!1,durationMs:0,failureKind:"engineUnavailable"};this.capabilities.value=a.capabilities;const p=await a.runScript(t,n,s);return!p.success&&(this.stopRequested||this.stdinWaiting.value)?p.failureKind="canceled":!p.success&&!p.failureKind&&(p.failureKind="exception"),p}finally{this.isRunning.value=!1}}async runREPL(t,n,s=!1,o){if(this.isRunning.value){n({id:Be(),type:"system",text:Ne("runnerBusy"),timestamp:ki()});return}(o==null?void 0:o.echo)!==!1&&n({id:Be(),type:"input",text:`>>> ${t}`,timestamp:ki()}),this.isRunning.value=!0;try{const a=await this.resolveBackend(s,n);if(!a){this.reportUnavailable(n,Ne("engineUnavailable"));return}return this.capabilities.value=a.capabilities,await a.runStatement(t,n)}finally{this.isRunning.value=!1}}warmUpPyodide(){this.pyodide.ready||this.pyodide.loading||this.native.available().then(t=>{t||this.initPyodide()})}async initPyodide(t){var n,s;(n=this.onEngineLoading)==null||n.call(this,!0);try{const o=await this.pyodide.init(t);return o&&(this.capabilities.value=this.pyodide.capabilities,this.pyodideVersion.value=this.pyodide.pythonVersion),o}finally{(s=this.onEngineLoading)==null||s.call(this,!1)}}syncFileSystem(t){this.pyodide.syncFileSystem(t)}submitRunInput(t){var n,s,o,a;this.stdinWaiting.value?(this.stdinWaiting.value=!1,this.stdinPrompt.value="",(s=(n=this.pyodide).requestInput)==null||s.call(n,t)):t!==null&&((a=(o=this.native).requestInput)==null||a.call(o,t))}async stop(){this.stopRequested=!0,this.stdinWaiting.value=!1,this.stdinPrompt.value="",await this.native.stop(),await this.pyodide.stop(),this.pyodideVersion.value=""}async loadPackage(t,n,s,o=!1){if(o)return this.demo.loadPackage(t,n);if(await this.native.available())return this.native.loadPackage(t,n,s);const a=await this.resolveBackend(!1,n);return!a||a.id!=="pyodide"?(n==null||n({id:Be(),type:"error",text:Ne("pkgInstallNoEngine"),timestamp:ki()}),!1):this.pyodide.loadPackage(t,n,s)}async packageStorageEngine(){return await this.native.available()?"native":"pyodide"}async installPackageFile(t,n,s,o){return await this.native.available()?this.native.installFromFile(t,n,s,o):(s({id:Be(),type:"system",text:Ne("importPkgUnsupported"),timestamp:ki()}),!1)}async scanInstalledPackages(){return await this.native.available()?this.native.listInstalled(!0):null}async uninstallPackage(t,n,s){return await this.native.available()?this.native.uninstall(t,n,s):(n({id:Be(),type:"system",text:pt("pkgUninstalledListOnly",{name:t}),timestamp:ki()}),"list-only")}async ensureImports(t,n,s){const o=Da(t);if(o.length===0)return;const a=ed(n),p=o.filter(z=>!a.has(z));if(p.length===0)return;const u=await this.installedPackages();if(!u)return;const m=p.filter(z=>!u.has(z.toLowerCase()));if(m.length===0)return;const y=await this.packageStorageEngine();if(await Ld(m,!0)){fn("run-deps",pt("statusInstallingPkg",{name:m.join(", ")}));try{for(const z of m)await this.loadPackage(z,s)&&y!=="native"&&Ea(z.trim().toLowerCase(),y)}finally{Gt("run-deps")}}}async installedPackages(){if(await this.native.available())return this.native.listInstalled(!1);const t=await this.packageStorageEngine();return new Set(Ys(t).map(n=>n.toLowerCase()))}}const Od=$(!1),Nd=$(""),jl=new ud,Dd=new Ia(Od,Nd),Md=new Rd,nt=new zd(jl,Dd,Md);jl.workspaceRootProvider=()=>nt.workspaceRoot;let Wa=0;const Bl=()=>{Wa++};document.addEventListener("pointerdown",Bl,!0);document.addEventListener("keydown",Bl,!0);const ri=e=>{e.__inlineEditSeqAtMount=Wa,e.focus(),e instanceof HTMLInputElement&&e.select()},Ks=e=>e.__inlineEditSeqAtMount===Wa,qo={mounted:e=>{ri(e),document.activeElement!==e&&setTimeout(()=>{document.activeElement!==e&&Ks(e)&&ri(e)},0)}},Fd=["data-fs-item-id","open"],Wd={slot:"leading",class:"material-symbols-rounded-fill"},Ud=["title"],jd={slot:"items",class:"tree-children"},Bd={key:0,class:"tree-inline-create"},Hd=["placeholder"],Gd=["data-fs-item-id"],Vd=["title"],Kd=vt({__name:"FileTreeNode",props:{item:{},activeFileId:{},editingItemId:{},creatingParentId:{},creatingIsFolder:{type:Boolean},dropTargetId:{},draggingItemId:{}},emits:["select-file","toggle-folder","start-create-file","start-create-folder","start-rename","confirm-create","confirm-rename","cancel-inline","delete-item","contextmenu-item"],setup(e,{emit:t}){const n=e,{t:s}=It(),o=t,a=$(n.item.name),p=$("");qe(()=>n.item.name,te=>{a.value=te}),qe(()=>n.editingItemId,te=>{te===n.item.id&&(a.value=n.item.name)});const u=(te,S)=>{const C=te.toLowerCase();return C.endsWith(".py")||C.endsWith(".js")||C.endsWith(".ts")||C.endsWith(".json")||C.endsWith(".html")||C.endsWith(".css")?"code_blocks":"text_snippet"},m=()=>{n.editingItemId!==n.item.id&&(n.item.isFolder?o("toggle-folder",n.item):o("select-file",n.item))},y=()=>{n.item.isOpen!==!0&&o("toggle-folder",n.item)},k=()=>{n.item.isOpen!==!1&&o("toggle-folder",n.item)},z=()=>{const te=a.value.trim();te&&te!==n.item.name?o("confirm-rename",n.item,te):o("cancel-inline")},L=te=>{const S=te.target;if(Ks(S)){ri(S);return}z()},v=()=>{const te=p.value.trim();te?(o("confirm-create",n.item.id,te,!!n.creatingIsFolder),p.value=""):o("cancel-inline")},G=te=>{const S=te.target;if(Ks(S)){ri(S);return}v()},Y=()=>{a.value=n.item.name,p.value="",o("cancel-inline")};return(te,S)=>{const C=wl("FileTreeNode",!0);return e.item.isFolder?(f(),g("m3e-expandable-list-item",{key:0,class:$e(["tree-item tree-folder-item",{"is-drop-target":e.dropTargetId===e.item.id,"is-fs-dragging":e.draggingItemId===e.item.id}]),"data-fs-item-id":e.item.id,open:e.item.isOpen,onOpening:y,onClosing:k,onContextmenu:S[18]||(S[18]=st(w=>o("contextmenu-item",w,e.item),["prevent","stop"]))},[i("span",Wd,d(e.item.isOpen?"folder_open":"folder"),1),e.editingItemId===e.item.id?zt((f(),g("input",{key:0,"onUpdate:modelValue":S[0]||(S[0]=w=>a.value=w),type:"text",class:"node-inline-input",onKeyup:[Jt(z,["enter"]),Jt(Y,["esc"])],onBlur:L,onClick:S[1]||(S[1]=st(()=>{},["stop"])),onMousedown:S[2]||(S[2]=st(()=>{},["stop"])),onKeydown:S[3]||(S[3]=st(()=>{},["stop"]))},null,544)),[[l(qo)],[on,a.value]]):(f(),g("span",{key:1,class:"node-name",title:e.item.path},d(e.item.name),9,Ud)),i("div",jd,[e.creatingParentId===e.item.id?(f(),g("m3e-list-item",Bd,[i("span",{slot:"leading",class:"material-symbols-rounded",style:nn({color:e.creatingIsFolder?"var(--accent-amber-text)":"var(--text-secondary)"})},d(e.creatingIsFolder?"folder":"code_blocks"),5),zt(i("input",{"onUpdate:modelValue":S[4]||(S[4]=w=>p.value=w),type:"text",class:"node-inline-input",placeholder:e.creatingIsFolder?l(s)("folderNamePlaceholder"):l(s)("fileNamePlaceholder"),onKeyup:[Jt(v,["enter"]),Jt(Y,["esc"])],onBlur:G,onClick:S[5]||(S[5]=st(()=>{},["stop"])),onMousedown:S[6]||(S[6]=st(()=>{},["stop"])),onKeydown:S[7]||(S[7]=st(()=>{},["stop"]))},null,40,Hd),[[l(qo)],[on,p.value]])])):H("",!0),(f(!0),g(he,null,Le(e.item.children,w=>(f(),ot(C,{key:w.id,item:w,"active-file-id":e.activeFileId,"editing-item-id":e.editingItemId,"creating-parent-id":e.creatingParentId,"creating-is-folder":e.creatingIsFolder,"drop-target-id":e.dropTargetId,"dragging-item-id":e.draggingItemId,onSelectFile:S[8]||(S[8]=E=>o("select-file",E)),onToggleFolder:S[9]||(S[9]=E=>o("toggle-folder",E)),onStartCreateFile:S[10]||(S[10]=E=>o("start-create-file",E)),onStartCreateFolder:S[11]||(S[11]=E=>o("start-create-folder",E)),onStartRename:S[12]||(S[12]=E=>o("start-rename",E)),onConfirmCreate:S[13]||(S[13]=(E,ae,ee)=>o("confirm-create",E,ae,ee)),onConfirmRename:S[14]||(S[14]=(E,ae)=>o("confirm-rename",E,ae)),onCancelInline:S[15]||(S[15]=E=>o("cancel-inline")),onDeleteItem:S[16]||(S[16]=E=>o("delete-item",E)),onContextmenuItem:S[17]||(S[17]=(E,ae)=>o("contextmenu-item",E,ae))},null,8,["item","active-file-id","editing-item-id","creating-parent-id","creating-is-folder","drop-target-id","dragging-item-id"]))),128))])],42,Fd)):(f(),g("m3e-list-action",{key:1,class:$e(["tree-item tree-file-item",{"is-active":e.activeFileId===e.item.id,"is-fs-dragging":e.draggingItemId===e.item.id}]),"data-fs-item-id":e.item.id,onClick:m,onContextmenu:S[23]||(S[23]=st(w=>o("contextmenu-item",w,e.item),["prevent","stop"]))},[i("span",{slot:"leading",class:$e(e.activeFileId===e.item.id?"material-symbols-rounded-fill":"material-symbols-rounded")},d(u(e.item.name)),3),e.editingItemId===e.item.id?zt((f(),g("input",{key:0,"onUpdate:modelValue":S[19]||(S[19]=w=>a.value=w),type:"text",class:"node-inline-input",onKeyup:[Jt(z,["enter"]),Jt(Y,["esc"])],onBlur:L,onClick:S[20]||(S[20]=st(()=>{},["stop"])),onMousedown:S[21]||(S[21]=st(()=>{},["stop"])),onKeydown:S[22]||(S[22]=st(()=>{},["stop"]))},null,544)),[[l(qo)],[on,a.value]]):(f(),g("span",{key:1,class:"node-name",title:e.item.path},d(e.item.name),9,Vd))],42,Gd))}}}),Qd=gt(Kd,[["__scopeId","data-v-7c5869e9"]]);function Hl(e,t){const n=()=>{const o=e.value;o&&o.style.setProperty(t,`${Math.max(0,o.offsetWidth-o.clientWidth)}px`)};let s=null;Kt(()=>{n();const o=e.value;o&&(s=new ResizeObserver(n),s.observe(o)),window.addEventListener("resize",n)}),yn(()=>{s==null||s.disconnect(),s=null,window.removeEventListener("resize",n)})}const Yd={class:"attached-file-tree"},Jd={class:"tree-content"},Xd={class:"tree-header-item"},Zd={slot:"overline",class:"tree-root-overline"},ep={class:"tree-root-name"},tp=["title"],np={class:"search-box"},ip={class:"tree-action-list"},sp={key:0,class:"tree-inline-create"},op=["placeholder"],ap={key:1,class:"empty-tree-state"},rp={class:"material-symbols-rounded"},lp={class:"fs-drag-ghost-name"},cp=vt({__name:"FileTree",props:{workspaceItems:{},activeFileId:{},workspaceRoot:{}},emits:["select-file","toggle-folder","create-file","create-folder","rename-item","delete-item","move-item","refresh-workspace","contextmenu-filetree","show-toast"],setup(e,{expose:t,emit:n}){const s=e,o=n,{t:a}=It(),p=$(""),u=$(null);Hl(u,"--tree-scrollbar-width");const m=Oi({active:!1,item:null,x:0,y:0,overRoot:!1}),y=$(null),k=$(null),z=$(!1);let L=null,v=null;const G=W(()=>{const K=new Map,U=se=>{for(const ke of se)K.set(ke.id,ke),ke.children&&U(ke.children)};return U(s.workspaceItems),K}),Y=(K,U)=>K.children?K.children.some(se=>se.id===U||Y(se,U)):!1,te=()=>{window.removeEventListener("pointermove",w),window.removeEventListener("pointerup",E),window.removeEventListener("pointercancel",ae)},S=()=>{L=null,te(),document.body.classList.remove("is-fs-dragging"),m.active=!1,m.item=null,m.x=0,m.y=0,m.overRoot=!1,y.value=null,k.value=null},C=(K,U)=>{m.x=K,m.y=U;const se=m.item,ke=u.value;if(!se||!ke){y.value=null,k.value=null,m.overRoot=!1;return}const Ae=document.elementFromPoint(K,U);if(!Ae||!ke.contains(Ae)){y.value=null,k.value=null,m.overRoot=!1;return}const et=Ae.closest("[data-fs-item-id]");if(et){const lt=G.value.get(et.dataset.fsItemId||"")||null,ct=!!lt&&lt.isFolder&&lt.id!==se.id&&se.parentId!==lt.id&&!(se.isFolder&&Y(se,lt.id));if(y.value=ct?lt.id:null,m.overRoot=!1,ct){const P=ke.getBoundingClientRect(),D=et.getBoundingClientRect();k.value={left:D.left-P.left+ke.scrollLeft+24,top:D.top-P.top+ke.scrollTop+32,width:Math.max(0,D.width-24-12)}}else k.value=null;return}y.value=null,k.value=null,m.overRoot=se.parentId!==null},w=K=>{if(L){if(!L.dragging){if(Math.hypot(K.clientX-L.startX,K.clientY-L.startY)<5)return;const U=G.value.get(L.itemId);if(!U){S();return}L.dragging=!0,m.active=!0,m.item=U,document.body.classList.add("is-fs-dragging")}K.preventDefault(),C(K.clientX,K.clientY)}},E=()=>{const K=L,U=m.item,se=y.value,ke=m.overRoot,Ae=!!(K!=null&&K.dragging);S(),!(!Ae||!U)&&(z.value=!0,v&&clearTimeout(v),v=setTimeout(()=>{z.value=!1,v=null},0),se?o("move-item",U,se):ke&&o("move-item",U,null))},ae=()=>S(),ee=K=>{K.key==="Escape"&&L&&(K.preventDefault(),S())},ce=K=>{if(K.button!==0)return;const U=K.target;if(!U||U.closest(".node-actions, input, button, .node-inline-input"))return;const se=U.closest("[data-fs-item-id]"),ke=(se==null?void 0:se.dataset.fsItemId)||"";!ke||!G.value.has(ke)||(L={itemId:ke,startX:K.clientX,startY:K.clientY,dragging:!1},window.addEventListener("pointermove",w),window.addEventListener("pointerup",E),window.addEventListener("pointercancel",ae))},we=K=>{z.value&&(K.preventDefault(),K.stopPropagation(),z.value=!1)},me=W(()=>{if(!s.workspaceRoot)return null;const K=s.workspaceRoot.split(/[\\/]/).filter(Boolean);return K[K.length-1]||s.workspaceRoot}),ie=$(null),pe=$(null),He=$(""),je=K=>{const U=se=>{for(const ke of se){if(ke.id===K&&ke.isFolder)return ke.isOpen||o("toggle-folder",ke),!0;if(ke.children&&U(ke.children))return!0}return!1};U(s.workspaceItems)},Je=(K=null)=>{pe.value=null,ie.value={parentId:K,isFolder:!1},He.value="",K&&je(K)},Ke=(K=null)=>{pe.value=null,ie.value={parentId:K,isFolder:!0},He.value="",K&&je(K)},Te=K=>{ie.value=null,pe.value=K.id},Z=/[/\\:*?"<>|]/,V=K=>[...K].some(U=>U.charCodeAt(0)<32),Q=K=>{const U=K.trim();return U!==""&&U!=="."&&U!==".."&&!U.includes("..")&&!V(U)&&!Z.test(U)},le=(K,U,se)=>{let ke=U.trim();if(!ke){Me();return}if(!se&&!ke.includes(".")&&(ke+=".py"),!Q(ke)){o("show-toast",a("invalidFileName"));return}o(se?"create-folder":"create-file",K,ke),Me()},N=()=>{ie.value&&le(ie.value.parentId,He.value,ie.value.isFolder)},B=K=>{const U=K.target;if(Ks(U)){ri(U);return}N()},oe=(K,U)=>{const se=U.trim();if(se===K.name){pe.value=null;return}if(!se){pe.value=null;return}if(!Q(se)){o("show-toast",a("invalidFileName"));return}o("rename-item",K,se),pe.value=null},Me=()=>{ie.value=null,pe.value=null,He.value=""},de=K=>{if(!ie.value)return;const U=K.target;if(U!=null&&U.closest(".tree-inline-create"))return;const se=document.activeElement;se instanceof HTMLInputElement&&se.classList.contains("node-inline-input")?(se.blur(),setTimeout(()=>{ie.value&&Me()},0)):Me()};Kt(()=>{document.addEventListener("pointerdown",de,!0),window.addEventListener("keydown",ee)}),yn(()=>{document.removeEventListener("pointerdown",de,!0),window.removeEventListener("keydown",ee),S(),v&&clearTimeout(v),document.body.classList.remove("is-fs-dragging")}),t({startRename:Te,startCreateFile:Je,startCreateFolder:Ke});const re=W(()=>{if(!p.value.trim())return s.workspaceItems;const K=p.value.toLowerCase().trim(),U=se=>se.reduce((ke,Ae)=>{if(Ae.isFolder&&Ae.children){const et=U(Ae.children);(et.length>0||Ae.name.toLowerCase().includes(K))&&ke.push({...Ae,isOpen:!0,children:et})}else Ae.name.toLowerCase().includes(K)&&ke.push(Ae);return ke},[]);return U(s.workspaceItems)});return(K,U)=>(f(),g("div",Yd,[i("div",Jd,[i("m3e-list-item",Xd,[i("span",Zd,d(l(a)("explorerLabel")),1),i("span",ep,d(me.value||l(a)("workspace")),1),i("m3e-icon-button",{slot:"trailing",class:"tree-refresh-btn",size:"extra-small",title:l(a)("refreshWorkspace"),onClick:U[0]||(U[0]=se=>o("refresh-workspace"))},[...U[17]||(U[17]=[i("span",{class:"material-symbols-rounded"},"refresh",-1)])],8,tp)]),i("div",np,[i("m3e-search-bar",{class:"tree-search-bar",clearable:"",onClear:U[2]||(U[2]=se=>p.value="")},[U[18]||(U[18]=i("span",{slot:"leading",class:"material-symbols-rounded"},"search",-1)),zt(i("input",{slot:"input","onUpdate:modelValue":U[1]||(U[1]=se=>p.value=se)},null,512),[[on,p.value]])],32)]),i("div",{ref_key:"listRef",ref:u,class:$e(["tree-node-list",{"is-drop-root":m.overRoot}]),onPointerdown:ce,onClickCapture:we,onContextmenu:U[16]||(U[16]=st(se=>o("contextmenu-filetree",se,null),["prevent"]))},[i("m3e-action-list",ip,[ie.value&&ie.value.parentId===null?(f(),g("m3e-list-item",sp,[i("span",{slot:"leading",class:"material-symbols-rounded-fill",style:nn({color:ie.value.isFolder?"var(--accent-amber-text)":"var(--text-secondary)"})},d(ie.value.isFolder?"folder":"code_blocks"),5),zt(i("input",{"onUpdate:modelValue":U[3]||(U[3]=se=>He.value=se),type:"text",class:"node-inline-input",placeholder:ie.value.isFolder?l(a)("folderNamePlaceholder"):l(a)("fileNamePlaceholder"),onKeyup:[Jt(N,["enter"]),Jt(Me,["esc"])],onBlur:B,onClick:U[4]||(U[4]=st(()=>{},["stop"])),onMousedown:U[5]||(U[5]=st(()=>{},["stop"])),onKeydown:U[6]||(U[6]=st(()=>{},["stop"]))},null,40,op),[[l(qo)],[on,He.value]])])):H("",!0),re.value.length===0&&(!ie.value||ie.value.parentId!==null)?(f(),g("div",ap,[U[19]||(U[19]=i("span",{class:"material-symbols-rounded empty-icon"},"folder_off",-1)),i("p",null,d(l(a)("noMatchingFiles")),1)])):H("",!0),(f(!0),g(he,null,Le(re.value,se=>{var ke;return f(),ot(Qd,{key:se.id,item:se,"active-file-id":e.activeFileId,"editing-item-id":pe.value,"creating-parent-id":ie.value?ie.value.parentId:null,"creating-is-folder":ie.value?ie.value.isFolder:!1,"drop-target-id":y.value,"dragging-item-id":m.active&&((ke=m.item)==null?void 0:ke.id)||null,onSelectFile:U[7]||(U[7]=Ae=>o("select-file",Ae)),onToggleFolder:U[8]||(U[8]=Ae=>o("toggle-folder",Ae)),onStartCreateFile:U[9]||(U[9]=Ae=>Je(Ae)),onStartCreateFolder:U[10]||(U[10]=Ae=>Ke(Ae)),onStartRename:U[11]||(U[11]=Ae=>Te(Ae)),onConfirmCreate:U[12]||(U[12]=(Ae,et,lt)=>le(Ae,et,lt)),onConfirmRename:U[13]||(U[13]=(Ae,et)=>oe(Ae,et)),onCancelInline:Me,onDeleteItem:U[14]||(U[14]=Ae=>o("delete-item",Ae)),onContextmenuItem:U[15]||(U[15]=(Ae,et)=>o("contextmenu-filetree",Ae,et))},null,8,["item","active-file-id","editing-item-id","creating-parent-id","creating-is-folder","drop-target-id","dragging-item-id"])}),128))]),k.value?(f(),g("div",{key:0,class:"tree-drop-line","aria-hidden":"true",style:nn({left:`${k.value.left}px`,top:`${k.value.top}px`,width:`${k.value.width}px`})},null,4)):H("",!0)],34)]),(f(),ot(ps,{to:"body"},[m.active&&m.item?(f(),g("div",{key:0,class:"fs-drag-ghost",style:nn({left:`${m.x+14}px`,top:`${m.y+14}px`})},[i("span",rp,d(m.item.isFolder?"folder":"description"),1),i("span",lp,d(m.item.name),1)],4)):H("",!0)]))]))}}),up=gt(cp,[["__scopeId","data-v-65e80e36"]]),dp=vt({name:"ResizablePane",props:{orientation:{type:String,default:"horizontal"},value:{type:Number,required:!0},min:{type:Number,default:0},max:{type:Number,default:100},collapseThreshold:{type:Number,default:6},endMinPx:{type:Number,default:0},startMinPx:{type:Number,default:0},animated:{type:Boolean,default:!1}},emits:{"update:value":e=>!0,collapse:(e,t)=>!0,expand:e=>!0},setup(e,{emit:t,slots:n}){const s=$(null),o=$(!1);let a=null;const p=.2,u=Z=>Math.min(e.max,Math.max(e.min,Z)),m=W(()=>e.orientation==="horizontal"),y=4,k=8,z=()=>{const Z=s.value;return Z?m.value?Z.clientWidth:Z.clientHeight:0},L=(Z,V=z())=>{if(V<=0)return Number.POSITIVE_INFINITY;const Q=Math.max(0,Z/100*V-y);return V-Q-k},v=Z=>{const V=z();if(V<=0)return e.max;const Q=(V-k-Z+y)/V*100;return Math.min(e.max,Math.max(e.min,Q))},G=()=>e.endMinPx>0?v(e.endMinPx+.5):e.max,Y=(Z,V=z())=>V<=0?0:Math.max(0,Z/100*V-y),te=Z=>{const V=z();if(V<=0)return e.min;const Q=(Z+y)/V*100;return Math.min(e.max,Math.max(e.min,Q))},S=()=>e.startMinPx>0?te(e.startMinPx+.5):e.min,C=Z=>{var Q,le;if(Z.button!==0)return;const V=s.value;if(V){if(a={start:m.value?Z.clientX:Z.clientY,startValue:e.value,size:m.value?V.clientWidth:V.clientHeight,lastValue:e.value,lastValidValue:e.value,lastDelta:0},a.size<=0){a=null;return}o.value=!0;try{(le=(Q=Z.currentTarget).setPointerCapture)==null||le.call(Q,Z.pointerId)}catch{}window.addEventListener("pointermove",w),window.addEventListener("pointerup",ae),window.addEventListener("pointercancel",ae),Z.preventDefault()}},w=Z=>{if(!a)return;const Q=((m.value?Z.clientX:Z.clientY)-a.start)/a.size*100,le=u(a.startValue+Q);Math.abs(le-a.lastValue)>1e-6&&(a.lastDelta=le-a.lastValue),a.lastValue=le,e.startMinPx>0&&Y(le,a.size)>=e.startMinPx&&(a.lastValidValue=le),t("update:value",le)},E=()=>{a=null,o.value=!1,window.removeEventListener("pointermove",w),window.removeEventListener("pointerup",ae),window.removeEventListener("pointercancel",ae)},ae=()=>{const Z=a;if(Z&&Z.size>0){const V=Y(Z.lastValue,Z.size),Q=L(Z.lastValue,Z.size),le=Z.lastDelta>0,N=Z.lastDelta<0;if(e.startMinPx>0&&Z.lastValue>0&&V<e.startMinPx){const B=V/e.startMinPx;if(le&&B>=p){E(),t("expand","start");return}t("update:value",0),t("collapse","start",Math.max(Z.lastValidValue,S()))}else if(e.endMinPx>0&&Z.lastValue<100&&Q<e.endMinPx){const B=Q/e.endMinPx;if(N&&B>=p){E(),t("expand","end");return}t("update:value",100),t("collapse","end")}else Z.lastValue<=e.collapseThreshold?(t("update:value",0),t("collapse","start",Z.lastValue)):Z.lastValue>=100-e.collapseThreshold&&(t("update:value",100),t("collapse","end"))}E()},ee=Z=>{const V=Z.shiftKey?10:2,Q=m.value?"ArrowLeft":"ArrowUp",le=m.value?"ArrowRight":"ArrowDown";if(Z.key===Q){if(e.endMinPx>0&&e.value>=100){t("update:value",G()),Z.preventDefault();return}const N=u(e.value-V);e.startMinPx>0&&N>0&&Y(N)<e.startMinPx?(t("update:value",0),t("collapse","start",Math.max(e.value,S()))):t("update:value",N),Z.preventDefault()}else if(Z.key===le){if(e.startMinPx>0&&e.value<=0){t("update:value",S()),Z.preventDefault();return}const N=u(e.value+V);e.endMinPx>0&&e.value<100&&L(N)<e.endMinPx?(t("update:value",100),t("collapse","end")):t("update:value",N),Z.preventDefault()}else if(Z.key==="Home"){const N=u(e.min);t("update:value",N),N<=e.collapseThreshold&&t("collapse","start",e.value),Z.preventDefault()}else if(Z.key==="End"){const N=u(e.max);t("update:value",N),N>=100-e.collapseThreshold&&t("collapse","end"),Z.preventDefault()}},ce=()=>t("update:value",u(50));let we=null,me=null;const ie=()=>{if(!e.endMinPx||o.value||e.value>=100||z()<=0||L(e.value)>=e.endMinPx)return;const Z=G();L(Z)>=e.endMinPx?t("update:value",Z):(t("update:value",100),t("collapse","end"))},pe=()=>{!e.startMinPx||o.value||e.value<=0||z()<=0||Y(e.value)>=e.startMinPx||(t("update:value",0),t("collapse","start",S()))},He=()=>{me!==null&&clearTimeout(me),me=setTimeout(()=>{me=null,pe(),ie()},200)},je=()=>{we||!e.endMinPx&&!e.startMinPx||!s.value||(we=new ResizeObserver(()=>{He()}),we.observe(s.value))};Kt(()=>{je(),He()}),qe(()=>e.endMinPx,Z=>{if(!Z&&!e.startMinPx){we==null||we.disconnect(),we=null;return}je(),He()}),qe(()=>e.startMinPx,Z=>{if(!Z&&!e.endMinPx){we==null||we.disconnect(),we=null;return}je(),He()}),qe(()=>e.value,()=>{He()}),yn(()=>{E(),we==null||we.disconnect(),we=null,me!==null&&(clearTimeout(me),me=null)});const Je=()=>{var Z;return(((Z=n.default)==null?void 0:Z.call(n))??[]).filter(V=>V.type!==fu&&V.type!==hu)},Ke=W(()=>{if(!o.value)return null;const Z=(a==null?void 0:a.size)??z();return e.startMinPx>0&&e.value>0&&Y(e.value,Z)<e.startMinPx?"start":e.endMinPx>0&&e.value<100&&L(e.value,Z)<e.endMinPx?"end":null}),Te=W(()=>{const Z=Ke.value;if(!Z)return 0;const V=(a==null?void 0:a.size)??z();return Z==="start"?e.startMinPx>0?Math.min(1,Math.max(0,Y(e.value,V)/e.startMinPx)):0:e.endMinPx>0?Math.min(1,Math.max(0,L(e.value,V)/e.endMinPx)):0});return()=>{const Z=Je(),V=Ke.value,Q=V&&a?V==="start"?a.lastDelta>0?"open":"close":a.lastDelta<0?"open":"close":"close",le=V==="start"?Q==="open"?"left_panel_open":"left_panel_close":Q==="open"?"right_panel_open":"right_panel_close",N=Te.value;return wi("div",{ref:s,class:["resizable-pane",`is-${e.orientation}`,{"is-animated":e.animated,"is-dragging":o.value}],style:{"--pane-value":`${e.value}%`}},[wi("div",{class:["pane-start",{"is-collapse-preview":V==="start"}]},Z[0]?[Z[0]]:[]),wi("div",{class:"pane-handle",role:"separator",tabindex:0,"aria-orientation":m.value?"vertical":"horizontal","aria-valuemin":e.min,"aria-valuemax":e.max,"aria-valuenow":Math.round(e.value),"aria-label":"Resize panes",onPointerdown:C,onKeydown:ee,onDblclick:ce},[wi("span",{class:"handle-line"})]),wi("div",{class:["pane-end",{"is-collapse-preview":V==="end"}]},Z[1]?[Z[1]]:[]),V?wi("div",{class:["pane-collapse-hint",`is-${V}`],style:{"--collapse-progress":String(N)},"aria-hidden":"true"},[wi("span",{class:"material-symbols-rounded"},le)]):null])}}}),Ro=gt(dp,[["__scopeId","data-v-d689b5c5"]]);async function ds(e){if(!e)return!1;try{if(navigator.clipboard&&window.isSecureContext)return await navigator.clipboard.writeText(e),!0}catch{}try{const t=document.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.position="fixed",t.style.top="0",t.style.left="0",t.style.opacity="0",document.body.appendChild(t),t.focus(),t.select();const n=document.execCommand("copy");return document.body.removeChild(t),n}catch{return!1}}async function pp(){try{if(navigator.clipboard&&window.isSecureContext)return await navigator.clipboard.readText()}catch{}return null}const mp=["ui:toast","ui:statusbar","ui:toolbar","ui:nav","ui:commands","ui:contextmenu","ui:panel","ui:settings","editor:read","editor:write","workspace:read","workspace:write","theme:apply","tutorials:register","storage","python:run"];function Gl(e){return mp.includes(e)}const qr=50,fp=4e3,Bn=$([]),Un=$(null),qi=$(0);let hp=1,li=null;const Do=[],Ua=()=>{if(Do.length===0){Un.value=null;return}const e=Do.shift();Un.value=e,!e.action&&(li=setTimeout(()=>{li=null,Ua()},fp))},Vo=(e,t,n)=>{const s={id:hp++,message:e,timestamp:Date.now(),action:t||void 0,actionCallback:n||null};Bn.value.unshift(s),qi.value+=1,Bn.value.length>qr&&(Bn.value=Bn.value.slice(0,qr)),Do.push(s),Un.value===null&&Ua()},Rr=()=>{li!==null&&(clearTimeout(li),li=null),Ua()},Lr=()=>{qi.value=0},Ar=()=>{Bn.value=[],qi.value=0,Do.length=0,li!==null&&(clearTimeout(li),li=null),Un.value=null},zr=e=>{e.actionCallback&&e.actionCallback()},gp=200,Wi=$([]),vp=W(()=>{const e={};for(const t of Wi.value)t.level==="error"&&(e[t.pluginId]=(e[t.pluginId]||0)+1);return e});function cn(e,t){const n=t instanceof Error?t.message:t?String(t):"",s=n&&!e.message.includes(n)?`${e.message}：${n}`:e.message,o={id:Be(),pluginId:e.pluginId,pluginName:e.pluginName||e.pluginId,level:e.level||"error",phase:e.phase,message:s,timestamp:Date.now()},a=Wi.value.filter(p=>!(p.pluginId===o.pluginId&&p.phase===o.phase&&p.message===s));if(a.unshift(o),Wi.value=a.slice(0,gp),typeof window<"u"&&o.level!=="info"){const p=`[${o.pluginName}] ${o.message}`;Bn.value.some(u=>u.message===p)||Vo(p)}return o}function yp(e){Wi.value=e?Wi.value.filter(t=>t.pluginId!==e):[]}function bp(e){Wi.value=Wi.value.filter(t=>t.phase!==e)}let Ca=null;function Or(e){Ca=e}function At(){if(!Ca)throw new Error(Ne("pluginHostNotReady"));return Ca}const rs=$([]),ls=$([]),cs=$([]),Hn=$([]),Ri=$([]),Li=$([]),Ai=$([]),zi=$([]),Mo=$([]),Fo=$([]),us=$([]),Wo=new Map,Bs=new Map,Uo=new Set;function _p(e){for(const t of Uo)try{t(e)}catch(n){console.warn("[plugin] workspace listener failed",n)}}function xp(){rs.value=[],ls.value=[],cs.value=[],Hn.value=[],Ri.value=[],Li.value=[],Ai.value=[],zi.value=[],Mo.value=[],Fo.value=[],us.value=[],Wo.clear(),Uo.clear();for(const[e,t]of Bs.entries()){for(const n of t)document.documentElement.style.removeProperty(n);Bs.delete(e)}}function os(e,t,n){try{const s=n();if(s instanceof Promise)return s.catch(o=>{cn({pluginId:e.pluginId,pluginName:e.pluginName,phase:"runtime",message:t},o)})}catch(s){cn({pluginId:e.pluginId,pluginName:e.pluginName,phase:"runtime",message:t},s)}}function Nr(e){const t=Hn.value.find(n=>n.id===e||`${n.pluginId}:${n.id}`===e);return t?(os(t,pt("pluginHostRunCommand",{name:t.title}),t.run),!0):!1}const ja="python_you_plugin_config_",Ba="python_you_plugin_storage_",Gn=$({});function Ha(e){if(Gn.value[e])return Gn.value[e];let t={};try{const n=Re.getItem(ja+e);if(n){const s=JSON.parse(n);s&&typeof s=="object"&&!Array.isArray(s)&&(t=s)}}catch{}return Gn.value={...Gn.value,[e]:t},t}function wp(e){return Ha(e)}function Vl(e,t,n){const s=Ha(e)[t];return s===void 0?n:s}function $a(e,t,n){const s={...Ha(e),[t]:n};Gn.value={...Gn.value,[e]:s},Re.setItem(ja+e,JSON.stringify(s));for(const o of Wo.get(e)||[])try{o(t,n)}catch{}}function fa(e){try{const t=Re.getItem(Ba+e);if(!t)return{};const n=JSON.parse(t);return n&&typeof n=="object"&&!Array.isArray(n)?n:{}}catch{return{}}}function Dr(e,t){Re.setItem(Ba+e,JSON.stringify(t))}function kp(e){if(Re.removeItem(ja+e),Gn.value[e]){const t={...Gn.value};delete t[e],Gn.value=t}}function Tp(e){Re.removeItem(Ba+e)}function Ep(e,t){var n;return!!((n=e.manifest.permissions)!=null&&n.includes(t))}function ut(e,t){if(!Ep(e,t))throw cn({pluginId:e.manifest.id,pluginName:e.manifest.name,phase:"permission",message:pt("pluginHostPermissionUndeclared",{permission:t})}),new Error(pt("pluginHostPermissionDenied",{name:e.manifest.name,permission:t}))}const Ip=/^[a-zA-Z0-9_-]+:/;function Sp(e,t){const n=e.manifest.id,s=e.manifest.name,o=u=>Ip.test(u)?u:`${n}:${u}`,a=u=>t.push(u);return{id:n,onCleanup:u=>a(u),commands:{register(u){var k,z;ut(e,"ui:commands");const m=(z=(k=e.manifest.contributes)==null?void 0:k.commands)==null?void 0:z.find(L=>L.id===u.id),y=o(u.id);Hn.value=[...Hn.value.filter(L=>L.id!==y),{pluginId:n,pluginName:s,id:y,title:u.title||(m==null?void 0:m.title)||u.id,icon:u.icon||(m==null?void 0:m.icon),keybinding:u.keybinding||(m==null?void 0:m.keybinding),run:u.run}],a(()=>{Hn.value=Hn.value.filter(L=>L.id!==y)})},async execute(u){var m,y;return ut(e,"ui:commands"),Nr(u)||Nr(o(u))?!0:await((y=(m=At()).executeAppCommand)==null?void 0:y.call(m,u))||!1}},editor:{getActiveFile(){return ut(e,"editor:read"),At().editor.getActiveFile()},getText(u){return ut(e,"editor:read"),At().editor.getText(u)},setText(u){ut(e,"editor:write"),At().editor.setText(u)},insertText(u){ut(e,"editor:write"),At().editor.insertText(u)},replaceSelection(u){ut(e,"editor:write"),At().editor.replaceSelection(u)},openFile(u){return ut(e,"editor:read"),At().editor.openFile(u)},onDidChange(u){ut(e,"editor:read");const m=At().editor.onDidChange(u);return a(m),m},onDidSave(u){ut(e,"editor:read");const m=At().editor.onDidSave(u);return a(m),m}},workspace:{list(u){return ut(e,"workspace:read"),At().workspace.list(u)},readFile(u){return ut(e,"workspace:read"),At().workspace.readFile(u)},writeFile(u,m){return ut(e,"workspace:write"),At().workspace.writeFile(u,m)},createFile(u,m){return ut(e,"workspace:write"),At().workspace.createFile(u,m)},createDir(u){return ut(e,"workspace:write"),At().workspace.createDir(u)},deletePath(u){return ut(e,"workspace:write"),At().workspace.deletePath(u)},rename(u,m){return ut(e,"workspace:write"),At().workspace.renamePath(u,m)},getRoot(){return ut(e,"workspace:read"),At().workspace.getRoot()},onDidChange(u){ut(e,"workspace:read"),Uo.add(u);const m=()=>Uo.delete(u);return a(m),m}},ui:{toast(u,m){ut(e,"ui:toast"),At().toast(u,m)},confirm(u,m){return ut(e,"ui:toast"),At().confirm(u,m)},addPanel(u){ut(e,"ui:panel"),rs.value=[...rs.value,{pluginId:n,pluginName:s,...u}],a(()=>{rs.value=rs.value.filter(m=>!(m.pluginId===n&&m.id===u.id))})},addNavItem(u){ut(e,"ui:nav");const m=`${n}:${u.id}`;Ri.value=[...Ri.value,{pluginId:n,pluginName:s,...u,id:m}],a(()=>{Ri.value=Ri.value.filter(y=>y.id!==m)})},addStatusBarItem(u){ut(e,"ui:statusbar");const m=`${n}:${u.id}`;Li.value=[...Li.value,{pluginId:n,pluginName:s,alignment:"right",...u,id:m}],a(()=>{Li.value=Li.value.filter(y=>y.id!==m)})},addToolbarButton(u){ut(e,"ui:toolbar");const m=`${n}:${u.id}`;Ai.value=[...Ai.value,{pluginId:n,pluginName:s,...u,id:m}],a(()=>{Ai.value=Ai.value.filter(y=>y.id!==m)})},addContextMenuItem(u){ut(e,"ui:contextmenu");const m=`${n}:${u.id}`;zi.value=[...zi.value,{pluginId:n,pluginName:s,...u,id:m}],a(()=>{zi.value=zi.value.filter(y=>y.id!==m)})},addSettings(u){ut(e,"ui:settings"),us.value=[...us.value.filter(m=>m.pluginId!==n),{pluginId:n,schema:u}],a(()=>{us.value=us.value.filter(m=>m.pluginId!==n)})}},theme:{register(u){ls.value=[...ls.value.filter(m=>!(m.pluginId===n&&m.theme.id===u.id)),{pluginId:n,pluginName:s,theme:u}],a(()=>{ls.value=ls.value.filter(m=>!(m.pluginId===n&&m.theme.id===u.id))})},apply(u){ut(e,"theme:apply"),At().applyTheme(u?`${n}:${u}`:null)},setCssVars(u){ut(e,"theme:apply");const m=Bs.get(n)||new Set;for(const[y,k]of Object.entries(u))!y.startsWith("--")||typeof k!="string"||(document.documentElement.style.setProperty(y,k),m.add(y));Bs.set(n,m),a(()=>{for(const y of m)document.documentElement.style.removeProperty(y);Bs.delete(n)})}},snippets:{register(u){ut(e,"editor:read"),cs.value=[...cs.value,{pluginId:n,pluginName:s,...u}],a(()=>{cs.value=cs.value.filter(m=>!(m.pluginId===n&&m.label===u.label))})}},tutorials:{registerSeries(u){ut(e,"tutorials:register"),Mo.value=[...Mo.value.filter(m=>!(m.pluginId===n&&m.series.id===u.id)),{pluginId:n,series:u}]},registerQuizzes(u){ut(e,"tutorials:register");for(const m of u)Fo.value=[...Fo.value.filter(y=>!(y.pluginId===n&&y.quiz.topicId===m.topicId)),{pluginId:n,quiz:m}]}},config:{get(u,m){return Vl(n,u,m)},getAll(){return{...wp(n)}},set(u,m){$a(n,u,m)},onDidChange(u){const m=Wo.get(n)||new Set;m.add(u),Wo.set(n,m),a(()=>m.delete(u))}},storage:{get(u,m){ut(e,"storage");const y=fa(n)[u];return y===void 0?m:y},set(u,m){ut(e,"storage"),Dr(n,{...fa(n),[u]:m})},remove(u){ut(e,"storage");const m={...fa(n)};delete m[u],Dr(n,m)}},python:{run(u){return ut(e,"python:run"),At().python.run(u)}},log(...u){console.log(`[plugin:${n}]`,...u)}}}const Kl="python_you_plugins";let Hs=null;function Pp(e){Hs=e}function Ql(){return Hs}function Cp(){return Ql()}function Ot(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}function ht(e){return typeof e=="string"&&e.trim()?e.trim():void 0}function $p(e){if(!Ot(e))return null;const t=ht(e.id),n=ht(e.title);return!t||!n?null:{id:t,title:n,icon:ht(e.icon),html:typeof e.html=="string"?e.html:void 0}}function qp(e){if(!Ot(e)||!Ot(e.colors))return null;const t=ht(e.id),n=ht(e.name);if(!t||!n)return null;const s={};for(const[o,a]of Object.entries(e.colors))typeof a=="string"&&(s[o]=a);return{id:t,name:n,colors:s}}function Rp(e){if(!Ot(e))return null;const t=ht(e.label);return!t||typeof e.body!="string"?null:{label:t,body:e.body,description:typeof e.description=="string"?e.description:void 0}}function Lp(e){if(!Ot(e))return null;const t=ht(e.id),n=ht(e.title);return!t||!n?null:{id:t,title:n,icon:ht(e.icon),keybinding:ht(e.keybinding)}}const Ap=["boolean","string","number","select"];function zp(e){if(!Ot(e))return null;const t=ht(e.key),n=ht(e.label),s=Ap.includes(e.type)?e.type:void 0;if(!t||!n||!s)return null;const o=Array.isArray(e.options)?e.options.filter(Ot).map(a=>({value:String(a.value??""),label:ht(a.label)||String(a.value??"")})).filter(a=>a.value!==""):void 0;return{key:t,label:n,description:typeof e.description=="string"?e.description:void 0,type:s,default:typeof e.default=="string"||typeof e.default=="number"||typeof e.default=="boolean"?e.default:void 0,options:o,min:typeof e.min=="number"?e.min:void 0,max:typeof e.max=="number"?e.max:void 0,step:typeof e.step=="number"?e.step:void 0,placeholder:typeof e.placeholder=="string"?e.placeholder:void 0}}function Op(e){if(!Ot(e))return null;const t=ht(e.topicId);if(!t||!Array.isArray(e.questions))return null;const n=e.questions.filter(s=>Ot(s)&&ht(s.id)&&ht(s.type));return{topicId:t,questions:n}}function Np(e){if(!Ot(e)||!Array.isArray(e.headers)||!Array.isArray(e.rows))return;const t=n=>typeof n=="string"?n:String(n??"");return{headers:e.headers.map(t),rows:e.rows.filter(n=>Array.isArray(n)).map(n=>n.map(t))}}function Dp(e){return!Ot(e)||typeof e.content!="string"?null:{variant:e.variant==="secondary"||e.variant==="tertiary"||e.variant==="error"?e.variant:"primary",label:typeof e.label=="string"?e.label:void 0,content:e.content}}function Mp(e){if(!Ot(e)||typeof e.text!="string")return null;const t=Array.isArray(e.callouts)?e.callouts.map(Dp).filter(n=>!!n):void 0;return{heading:typeof e.heading=="string"?e.heading:void 0,text:e.text,table:Np(e.table),code:typeof e.code=="string"?e.code:void 0,notes:typeof e.notes=="string"?e.notes:void 0,callouts:t!=null&&t.length?t:void 0}}function Mr(e){if(!Array.isArray(e))return;const t=e.filter(n=>typeof n=="string");return t.length?t:void 0}function Fr(e){if(!Ot(e))return null;const t=ht(e.id),n=ht(e.title);if(!t||!n||!Ot(e.content)||!Array.isArray(e.content.sections))return null;const s=e.content.sections.map(Mp).filter(o=>!!o);return{id:t,title:n,stage:typeof e.stage=="string"?e.stage:"",kind:e.kind==="reference"?"reference":void 0,summary:typeof e.summary=="string"?e.summary:"",content:{overview:typeof e.content.overview=="string"?e.content.overview:"",sections:s,codeExample:typeof e.content.codeExample=="string"?e.content.codeExample:void 0,takeaways:Mr(e.content.takeaways),tips:Mr(e.content.tips)}}}function Fp(e){if(!Ot(e))return null;const t=ht(e.id),n=ht(e.title);if(!t||!n)return null;const s=Array.isArray(e.topics)?e.topics.map(Fr).filter(a=>!!a):void 0,o=Array.isArray(e.subcategories)?e.subcategories.filter(Ot).map(a=>({id:ht(a.id)||"",title:ht(a.title)||"",topics:Array.isArray(a.topics)?a.topics.map(Fr).filter(p=>!!p):[]})).filter(a=>a.id&&a.title):void 0;return{id:t,title:n,icon:ht(e.icon),topics:s,subcategories:o}}function Wp(e){if(!Ot(e))return null;const t=ht(e.id);return!t||!Array.isArray(e.stages)?null:{id:t,title:ht(e.title)||t,icon:ht(e.icon)||"menu_book",summary:typeof e.summary=="string"?e.summary:"",stages:e.stages.map(Fp).filter(n=>!!n)}}function Up(e){if(!Ot(e))return;const t={},n=[["panels",Array.isArray(e.panels)?e.panels:[],$p],["themes",Array.isArray(e.themes)?e.themes:[],qp],["snippets",Array.isArray(e.snippets)?e.snippets:[],Rp],["commands",Array.isArray(e.commands)?e.commands:[],Lp],["settings",Array.isArray(e.settings)?e.settings:[],zp],["quizzes",Array.isArray(e.quizzes)?e.quizzes:[],Op]];for(const[o,a,p]of n){const u=a.map(p).filter(m=>!!m);u.length&&(t[o]=u)}typeof e.css=="string"&&e.css.trim()&&(t.css=e.css);const s=ht(e.cssFile);if(s&&(t.cssFile=s),Array.isArray(e.scripts)){const o=e.scripts.map(a=>ht(a)).filter(a=>!!a);o.length&&(t.scripts=o)}return Object.keys(t).length?t:void 0}function Yl(e){var p,u,m,y,k,z;if(!Ot(e))return null;const t=ht(e.id),n=ht(e.name);if(!t||!n)return null;const s=Array.isArray(e.tutorials)?e.tutorials.map(Wp).filter(L=>!!L):[],o=new Set(Array.isArray(e.permissions)?e.permissions.filter(L=>typeof L=="string"&&Gl(L)):[]),a=Up(e.contributes);return(p=a==null?void 0:a.panels)!=null&&p.length&&o.add("ui:panel"),(u=a==null?void 0:a.themes)!=null&&u.length&&o.add("theme:apply"),(m=a==null?void 0:a.commands)!=null&&m.length&&o.add("ui:commands"),(y=a==null?void 0:a.snippets)!=null&&y.length&&o.add("editor:read"),(k=a==null?void 0:a.settings)!=null&&k.length&&o.add("ui:settings"),((z=a==null?void 0:a.quizzes)!=null&&z.length||s.length)&&o.add("tutorials:register"),{id:t,name:n,version:ht(e.version)||"0.0.0",description:typeof e.description=="string"?e.description:"",author:ht(e.author),icon:ht(e.icon),apiVersion:typeof e.apiVersion=="number"?e.apiVersion:void 0,runtime:e.runtime==="isolated"?"isolated":"trusted",permissions:[...o],tutorials:s.length?s:void 0,contributes:a}}function jp(e){if(!Ot(e))return null;const t=e,n=Ot(t.manifest)?t.manifest:t,s=Yl(n);if(!s)return null;const o=s.permissions||[],a=Array.isArray(t.grantedPermissions)?t.grantedPermissions.filter(p=>typeof p=="string"&&Gl(p)):o;return{manifest:s,enabled:t.enabled!==!1,installedAt:typeof t.installedAt=="number"?t.installedAt:Date.now(),dir:typeof t.dir=="string"?t.dir:void 0,grantedPermissions:a}}const Js=$(0);function Qs(){Js.value+=1}const Xt=$(Bp());function Bp(){try{const e=Re.getItem(Kl);if(!e)return[];const t=JSON.parse(e);return Array.isArray(t)?t.map(jp).filter(n=>!!n):[]}catch{return[]}}function Ko(){const e=Xt.value.map(t=>({id:t.manifest.id,name:t.manifest.name,version:t.manifest.version,description:t.manifest.description,author:t.manifest.author,icon:t.manifest.icon,enabled:t.enabled,dir:t.dir,permissions:t.manifest.permissions||[],grantedPermissions:t.grantedPermissions,installedAt:t.installedAt}));Re.setItem(Kl,JSON.stringify(e))}const Hp=W(()=>Xt.value);function Gp(e){return Xt.value.find(t=>t.manifest.id===e)}function ms(e){return Xt.value.some(t=>t.manifest.id===e&&t.enabled)}function Wr(e){return e.replace(/\\/g,"/").replace(/\/+$/,"").toLowerCase()}function Vp(e,t){return!!e&&!!t&&Wr(e)===Wr(t)}function Lo(e){return(e.manifest.permissions||[]).filter(n=>!e.grantedPermissions.includes(n))}async function Ao(){const e=Ql();if(!e)return{ok:!1,count:0,skipped:0,error:"no-workspace"};try{bp("scan");const t=await _e.listPluginFolders(e),n=[],s=new Set;let o=0,a=0;for(const m of t){const y=Tt(e,`/${m}`),k=Xt.value.find(Y=>Vp(Y.dir,y));let z;try{z=await _e.readFile(Tt(y,"/plugin.json"))}catch{k&&n.push(k);continue}let L=null;try{if(L=Yl(JSON.parse(z)),!L)throw new Error(Ne("pluginDiagnosticMissingId"))}catch(Y){a++,cn({pluginId:(k==null?void 0:k.manifest.id)||`folder:${m}`,pluginName:(k==null?void 0:k.manifest.name)||m,phase:"scan",message:Ne("pluginDiagnosticInvalidManifest")},Y),k&&n.push(k);continue}if(s.has(L.id)){cn({pluginId:L.id,pluginName:L.name,level:"warning",phase:"scan",message:pt("pluginDiagnosticDuplicateId",{id:L.id,folder:m})});continue}s.add(L.id);const v=Xt.value.find(Y=>Y.manifest.id===L.id)||k,G=L.permissions||[];if(L.runtime==="isolated"&&cn({pluginId:L.id,pluginName:L.name,level:"warning",phase:"scan",message:Ne("pluginDiagnosticIsolatedFallback")}),v){const Y=G.filter(te=>!v.grantedPermissions.includes(te));v.enabled&&Y.length>0&&(v.enabled=!1,cn({pluginId:L.id,pluginName:L.name,level:"warning",phase:"scan",message:pt("pluginDiagnosticPermissionAdded",{permissions:Y.join(", ")})})),v.manifest=L,v.dir=y,n.push(v)}else n.push({manifest:L,enabled:!1,installedAt:Date.now(),dir:y,grantedPermissions:[]});o++}const p=[],u=new Set;for(const m of n)u.has(m.manifest.id)||(u.add(m.manifest.id),p.push(m));return Xt.value=p,Ko(),Qs(),{ok:!0,count:o,skipped:a}}catch(t){return cn({pluginId:"__scan__",pluginName:Ne("pluginDiagnosticScanName"),phase:"scan",message:Ne("pluginDiagnosticScanFailed")},t),Qs(),{ok:!1,count:0,skipped:0,error:String((t==null?void 0:t.message)||t)}}}async function ha(){if(!_e.available()){Hs=null;return}try{Hs=await _e.ensurePluginsDir()}catch{Hs=null}}function Kp(e){const t=Xt.value.findIndex(n=>n.manifest.id===e);return t<0?!1:(Xt.value.splice(t,1),Ko(),kp(e),Tp(e),yp(e),Qs(),!0)}function ga(e,t){const n=Xt.value.find(s=>s.manifest.id===e);return!n||t&&Lo(n).length>0?!1:(n.enabled===t||(n.enabled=t,Ko(),Qs()),!0)}function Ur(e){const t=Xt.value.find(n=>n.manifest.id===e);return t?(t.grantedPermissions=[...t.manifest.permissions||[]],Ko(),Qs(),!0):!1}function fs(){return Xt.value.filter(e=>e.enabled)}function jo(e,t){const n=`${e}:`;return t.startsWith(n)?t:n+t}function jr(e,t){const n=s=>({...s,id:jo(e,s.id)});return{...t,id:jo(e,t.id),stages:t.stages.map(s=>{var o,a;return{...s,topics:(o=s.topics)==null?void 0:o.map(n),subcategories:(a=s.subcategories)==null?void 0:a.map(p=>({...p,topics:p.topics.map(n)}))}})}}function Qp(){const e=Xt.value.filter(n=>n.enabled&&n.manifest.tutorials).flatMap(n=>(n.manifest.tutorials||[]).map(s=>jr(n.manifest.id,s))),t=Mo.value.filter(n=>ms(n.pluginId)).map(n=>jr(n.pluginId,n.series));return[...e,...t]}function Yp(){const e=Xt.value.filter(n=>{var s;return n.enabled&&((s=n.manifest.contributes)==null?void 0:s.quizzes)}).flatMap(n=>{var s;return(((s=n.manifest.contributes)==null?void 0:s.quizzes)||[]).map(o=>({...o,topicId:jo(n.manifest.id,o.topicId)}))}),t=Fo.value.filter(n=>ms(n.pluginId)).map(n=>({...n.quiz,topicId:jo(n.pluginId,n.quiz.topicId)}));return[...e,...t]}function Jl(){var t;const e=new Map;for(const n of fs())for(const s of((t=n.manifest.contributes)==null?void 0:t.panels)||[])e.set(`${n.manifest.id}:${s.id}`,{pluginId:n.manifest.id,panel:s});for(const n of rs.value)ms(n.pluginId)&&e.set(`${n.pluginId}:${n.id}`,{pluginId:n.pluginId,panel:{id:n.id,title:n.title,icon:n.icon,html:n.html}});return[...e.values()]}function Xl(){var t;const e=new Map;for(const n of fs())for(const s of((t=n.manifest.contributes)==null?void 0:t.themes)||[])e.set(`${n.manifest.id}:${s.id}`,{pluginId:n.manifest.id,theme:s});for(const n of ls.value)ms(n.pluginId)&&e.set(`${n.pluginId}:${n.theme.id}`,{pluginId:n.pluginId,theme:n.theme});return[...e.values()]}function Jp(){const e=Xt.value.filter(n=>{var s;return n.enabled&&((s=n.manifest.contributes)==null?void 0:s.snippets)}).flatMap(n=>{var s;return((s=n.manifest.contributes)==null?void 0:s.snippets)||[]}),t=cs.value.filter(n=>ms(n.pluginId)).map(n=>({label:n.label,body:n.body,description:n.description}));return[...e,...t]}function Xp(){return fs().filter(e=>{var t;return(t=e.manifest.contributes)==null?void 0:t.commands}).flatMap(e=>(e.manifest.contributes.commands||[]).map(t=>({pluginId:e.manifest.id,command:t})))}function Zp(){var t;const e=new Map;for(const n of fs()){const s=((t=n.manifest.contributes)==null?void 0:t.settings)||[];s.length&&e.set(n.manifest.id,{pluginId:n.manifest.id,schema:s})}for(const n of us.value){if(!ms(n.pluginId))continue;const s=e.get(n.pluginId);e.set(n.pluginId,{pluginId:n.pluginId,schema:[...(s==null?void 0:s.schema)||[],...n.schema]})}return[...e.values()]}function Zl(e,t){const n=t.replace(/\\/g,"/").trim();return!n||n.includes("\0")||/^[A-Za-z]:/.test(n)||n.split("/").includes("..")?null:Tt(e,n.startsWith("/")?n:`/${n}`)}async function em(){const e=[];for(const t of fs()){const n=t.manifest.contributes;if(n&&(n.css&&e.push(`/* plugin: ${t.manifest.id} */
${n.css}`),n.cssFile&&t.dir)){const s=Zl(t.dir,n.cssFile);if(!s)continue;try{const o=await _e.readFile(s);e.push(`/* plugin: ${t.manifest.id} */
${o}`)}catch(o){cn({pluginId:t.manifest.id,pluginName:t.manifest.name,level:"warning",phase:"css",message:pt("pluginDiagnosticCssReadFailed",{file:n.cssFile||""})},o)}}}return e.join(`
`)}let qa=[];function tm(){for(const e of qa)try{e.dispose()}catch{}qa=[],xp()}async function nm(){var e,t;if(tm(),!!_e.available())for(const n of fs()){const s=(e=n.manifest.contributes)==null?void 0:e.scripts;if(!(s!=null&&s.length)||!n.dir)continue;const o=[],a=Sp(n,o);try{for(const p of s){const u=Zl(n.dir,p);if(!u){cn({pluginId:n.manifest.id,pluginName:n.manifest.name,level:"warning",phase:"activation",message:pt("pluginDiagnosticScriptPathInvalid",{file:p})});continue}let m;try{m=await _e.readFile(u)}catch(k){cn({pluginId:n.manifest.id,pluginName:n.manifest.name,phase:"activation",message:pt("pluginDiagnosticScriptReadFailed",{file:p})},k);continue}const y=URL.createObjectURL(new Blob([m],{type:"text/javascript"}));try{const k=await import(y),z=await((t=k.activate)==null?void 0:t.call(k,a));typeof z=="function"&&o.push(z)}catch(k){cn({pluginId:n.manifest.id,pluginName:n.manifest.name,phase:"activation",message:pt("pluginDiagnosticScriptActivateFailed",{file:p})},k)}finally{URL.revokeObjectURL(y)}}qa.push({id:n.manifest.id,dispose:()=>{for(const p of o.reverse())try{p()}catch{}}})}catch(p){cn({pluginId:n.manifest.id,pluginName:n.manifest.name,phase:"activation",message:Ne("pluginDiagnosticScriptInitFailed")},p)}}}function im(e,t){var n;return(n=Jl().find(s=>s.pluginId===e&&s.panel.id===t))==null?void 0:n.panel.html}function sm(e){const t=/\$\{(\d+):([^}]*)\}|\$(\d+)/g;let n="",s=0,o=-1,a;for(;a=t.exec(e);)n+=e.slice(s,a.index),Number(a[1]??a[3])===1&&o<0&&(o=n.length),n+=a[2]??"",s=t.lastIndex;return n+=e.slice(s),{insertText:n,caretOffset:o>=0?o:n.length}}function om(){return Jp().map(e=>{const t=sm(e.body);return{label:e.label,insertText:t.insertText,kind:"snippet",detail:e.description||Ne("completionDetailPluginSnippet"),usage:e.description||e.body,caretOffset:t.caretOffset}})}const ec={abs:`abs(数字)
取绝对值，例如 abs(-5) 得到 5`,all:`all(序列)
序列里所有值都为真（非 0/非空）时返回 True`,any:`any(序列)
序列里只要有一个值为真就返回 True`,bool:`bool(值)
把任意值转成 True 或 False`,chr:`chr(数字)
把数字转成对应的字符，例如 chr(65) 得到 A`,dict:`dict()
创建字典（键值对集合）`,enumerate:`enumerate(序列, start=0)
遍历时同时得到序号和值`,float:`float(值)
转成小数，例如 float("3.14") 得到 3.14`,format:`format(值, 格式)
按指定格式输出，例如 format(3.14159, ".2f")`,getattr:`getattr(对象, 属性名)
获取对象的属性值`,hasattr:`hasattr(对象, 属性名)
判断对象有没有这个属性`,help:`help(对象)
查看对象的使用帮助文档`,hex:`hex(数字)
转成十六进制字符串，例如 hex(255) 得到 0xff`,id:`id(对象)
查看对象在内存中的编号`,input:`input(提示文字)
让用户输入内容（返回字符串）`,int:`int(值)
转成整数，例如 int("5") 得到 5`,isinstance:`isinstance(对象, 类型)
判断对象是不是某类型，如 isinstance(3, int)`,issubclass:`issubclass(子类, 父类)
判断是不是父类的子类`,iter:`iter(序列)
把序列变成迭代器（配合 next 使用）`,len:`len(对象)
获取长度，例如 len("abc") 得到 3`,list:`list(序列)
转成列表，例如 list("ab") 得到 ['a', 'b']`,map:`map(函数, 序列)
把序列每个元素依次传给函数处理`,max:`max(序列)
取最大值，例如 max([3, 7, 2]) 得到 7`,min:`min(序列)
取最小值`,next:`next(迭代器)
取迭代器的下一个元素`,open:`open(文件名, 模式)
打开文件，模式 "r" 读 / "w" 写`,ord:`ord(字符)
把字符转成数字，例如 ord("A") 得到 65`,pow:`pow(底数, 指数)
幂运算，例如 pow(2, 3) 得到 8`,print:`print(值1, 值2, ...)
把内容输出到屏幕，多个值用逗号隔开`,range:`range(结束) / range(开始, 结束, 步长)
生成一串数字，常用在 for 循环里`,repr:`repr(对象)
对象的官方表示（字符串形式）`,reversed:`reversed(序列)
反转序列，例如 reversed([1, 2, 3]) 得到 [3, 2, 1]`,round:`round(数字, 保留位数)
四舍五入，例如 round(3.14159, 2) 得到 3.14`,set:`set(序列)
转成集合（自动去重、无序）`,slice:`slice(开始, 结束)
切片（取一段），如 seq[slice(1, 3)]`,sorted:`sorted(序列)
排序并返回新列表，不改动原序列`,str:`str(值)
转成字符串，例如 str(123) 得到 "123"`,sum:`sum(序列)
求和，例如 sum([1, 2, 3]) 得到 6`,super:`super()
在子类中调用父类的方法`,tuple:`tuple(序列)
转成元组（不可修改的列表）`,type:`type(对象)
查看对象的类型，例如 type(3) 得到 int`,vars:`vars(对象)
查看对象的所有属性和值（字典形式）`,zip:`zip(序列1, 序列2)
把多个序列按位置配对`},tc={assert:`assert 条件
条件不成立时程序报错，用于检查代码`,class:`class 类名:
定义一个类（模板）`,def:`def 函数名(参数):
定义一个函数（一段可重复用的代码）`,del:`del 变量
删除变量或列表中的元素`,elif:`elif 条件:
否则如果（配合 if 使用）`,else:`else:
否则（if 条件不成立时执行这里）`,except:`except 异常类型:
捕获并处理异常（出错时不崩溃）`,finally:`finally:
无论是否出错都会执行这里`,for:`for 变量 in 序列:
循环：把序列每个元素依次取出`,from:`from 模块 import 名字
从模块中导入指定内容`,global:`global 变量
在函数里声明使用全局变量`,if:`if 条件:
条件成立时执行下面的代码`,import:`import 模块
导入模块（工具包）`,in:`值 in 序列
判断值是否在序列里，例如 3 in [1, 2, 3]`,is:`a is b
判断两个对象是不是同一个`,lambda:`lambda 参数: 表达式
一行写的小函数，例如 lambda x: x * 2`,nonlocal:`nonlocal 变量
在嵌套函数里声明使用外层函数的变量`,not:`not 值
取反：True 变 False`,raise:`raise 异常类型("提示")
主动制造一个错误`,return:`return 值
把函数的结果返回给调用处`,try:`try:
尝试执行，出错会跳到 except（配合使用）`,while:`while 条件:
条件成立时反复循环执行`,with:`with open(文件名) as 变量:
打开文件等资源，用完自动关闭`,yield:`yield 值
生成器：每调用一次产出一个值`},nc={collections:`collections.Counter(序列)
统计每个元素出现的次数`,csv:`csv.reader(文件)
读取 CSV 表格文件`,datetime:`datetime.datetime.now()
获取当前日期和时间`,functools:`functools.reduce(函数, 序列)
把序列从头到尾累积计算`,glob:`glob.glob("*.py")
按通配符查找文件名`,itertools:`itertools.chain(序列1, 序列2)
把多个序列拼接成一个`,json:`json.loads(字符串) / json.dumps(对象)
解析 JSON / 生成 JSON`,math:`math.sqrt(数字)
求平方根，如 math.sqrt(16) 得到 4.0`,os:`os.path.join(路径1, 路径2)
拼接文件路径（自动处理分隔符）`,pandas:`pandas.DataFrame()
创建数据表（数据分析）`,pathlib:`Path("文件夹/文件")
用对象方式操作文件路径`,random:`random.randint(最小, 最大)
生成范围内的随机整数`,re:`re.findall(规则, 文本)
按正则规则查找所有匹配`,scipy:`scipy.optimize.xxx()
科学计算（优化、积分、统计等）`,string:`string.ascii_lowercase
所有小写字母 a-z`,sympy:`sympy.symbols("x")
定义数学符号，做符号计算`,sys:`sys.argv
获取命令行参数列表`,time:`time.sleep(秒)
让程序暂停指定秒数`,typing:`typing.List[int]
类型标注：说明列表里的元素类型`,numpy:`numpy.array([1, 2, 3])
创建数组（科学计算核心库）`,matplotlib:`matplotlib.pyplot.plot(x, y)
画折线图`},am=["False","None","True","and","as","assert","async","await","break","class","continue","def","del","elif","else","except","finally","for","from","global","if","import","in","is","lambda","nonlocal","not","or","pass","raise","return","try","while","with","yield"],rm=["abs","all","any","bin","bool","bytearray","bytes","callable","chr","classmethod","compile","complex","delattr","dict","dir","divmod","enumerate","eval","exec","filter","float","format","frozenset","getattr","globals","hasattr","hash","help","hex","id","input","int","isinstance","issubclass","iter","len","list","locals","map","max","memoryview","min","next","object","oct","open","ord","pow","print","property","range","repr","reversed","round","set","setattr","slice","sorted","staticmethod","str","sum","super","tuple","type","vars","zip"],lm=["math","random","json","datetime","time","os","sys","re","string","collections","functools","itertools","typing","io","pathlib","copy","struct","enum","dataclasses","abc","ast","base64","hashlib","unittest","logging","traceback","inspect","threading","queue","subprocess","csv","xml","urllib","http","socket","sqlite3","tempfile","shutil","glob","signal","errno","getpass","platform","types","weakref","gc","matplotlib","numpy","pandas","scipy","sympy"],ic=[{label:"ifmain",insertText:`if __name__ == "__main__":
    pass`,kind:"snippet",detail:Ne("completionDetailIfMain"),usage:`if __name__ == "__main__":
程序主入口：只有直接运行本文件时才执行`},{label:"def",insertText:`def name():
    pass`,kind:"snippet",detail:Ne("completionDetailDef"),usage:`def 函数名(参数):
函数模板：定义一段可重复用的代码`},{label:"class",insertText:`class Name:
    def __init__(self):
        pass`,kind:"snippet",detail:Ne("completionDetailClass"),usage:`class 类名:
类模板：定义对象蓝图`},{label:"for",insertText:`for item in items:
    `,kind:"snippet",detail:Ne("completionDetailFor"),usage:`for 变量 in 序列:
循环模板：遍历每个元素`},{label:"if",insertText:`if condition:
    `,kind:"snippet",detail:Ne("completionDetailIf"),usage:`if 条件:
条件模板：成立时执行`},{label:"withopen",insertText:`with open("file.txt", "r", encoding="utf-8") as f:
    content = f.read()`,kind:"snippet",detail:Ne("completionDetailReadFile"),usage:`with open(文件名, "r") as 变量:
读文件模板：用完全自动关闭文件`},{label:"try",insertText:`try:
    pass
except Exception as e:
    print(e)`,kind:"snippet",detail:Ne("completionDetailTry"),usage:`try: ... except 异常类型:
异常处理模板：出错时不崩溃`}],cm={...tc,...ec,...nc,...Object.fromEntries(ic.filter(e=>e.usage).map(e=>[e.label,e.usage]))};function sc(e){return cm[e]||null}function um(e){const t=new Set,n=new Set,s=a=>{if(!a)return;const p=/(?:def|class)\s+([A-Za-z_]\w*)/g;let u;for(;u=p.exec(a);)n.add(u[1]);const m=/(?:import|from)\s+([A-Za-z_]\w*)|^([A-Za-z_]\w*)\s*=/gm;for(;u=m.exec(a);)u[1]&&t.add(u[1]),u[2]&&t.add(u[2])},o=a=>{for(const p of a)p.isFolder&&p.children?o(p.children):!p.isFolder&&p.name.endsWith(".py")&&s(p.content||"")};return o(e),{names:Array.from(t),callables:Array.from(n)}}function Bo(e,t){let n=t;for(;n>0&&/[A-Za-z0-9_.]/.test(e[n-1]);)n--;let s=t;for(;s<e.length&&/[A-Za-z0-9_.]/.test(e[s]);)s++;return{word:e.slice(n,s),start:n,end:s}}function dm(e,t,n){const{word:s}=Bo(e,t),o=s.toLowerCase(),a=new Set(n.callables),u=Array.from(new Set([...n.names,...n.callables])).map(v=>{const G=a.has(v);return{label:v,insertText:G?`${v}()`:v,kind:"identifier",detail:Ne(G?"completionDetailCallable":"completionDetailVariable"),caretOffset:G?v.length+1:v.length}}),m=[...ic,...om(),...am.map(v=>({label:v,insertText:v,kind:"keyword",detail:Ne("completionDetailKeyword"),usage:tc[v],caretOffset:v.length})),...rm.map(v=>({label:v,insertText:`${v}()`,kind:"builtin",detail:Ne("completionDetailBuiltin"),usage:ec[v],caretOffset:v.length+1})),...lm.map(v=>({label:v,insertText:v,kind:"module",detail:Ne("completionDetailModule"),usage:nc[v],caretOffset:v.length})),...u],y=new Set,k=[];for(const v of m)y.has(v.label)||(y.add(v.label),k.push(v));if(!o)return k;const z=k.filter(v=>v.label.toLowerCase().startsWith(o)),L=k.filter(v=>!v.label.toLowerCase().startsWith(o)&&v.label.toLowerCase().includes(o));return[...z,...L]}gn.registerLanguage("python",bu);gn.registerLanguage("javascript",_u);gn.registerLanguage("typescript",xu);gn.registerLanguage("json",wu);gn.registerLanguage("xml",ku);gn.registerLanguage("css",Tu);gn.registerLanguage("markdown",Eu);const pm=e=>{var t;return((t=e.match(/^[ \t]*/))==null?void 0:t[0])??""},mm=new Set(["and","as","assert","async","await","break","class","continue","def","del","elif","else","except","finally","for","from","global","if","import","in","is","lambda","nonlocal","not","or","pass","raise","return","try","while","with","yield"]),fm=["**=","//=",">>=","<<=","->","**","//","<<",">>","<=",">=","==","!=","+=","-=","*=","/=","%=","@=","&=","|=","^=","+","-","*","/","%","@","&","|","^","~","<",">","="],Br=e=>e>="0"&&e<="9",hm=/[\p{ID_Start}_]/u,gm=/[\p{ID_Continue}]/u,vm=e=>hm.test(e),ym=e=>gm.test(e),bm=(e,t)=>{var o;const n=e.slice(t),s=/^0[xX][0-9a-fA-F_]+|^0[oO][0-7_]+|^0[bB][01_]+/.exec(n);return s?s[0]:((o=/^(?:\d[\d_]*(?:\.[\d_]*)?|\.[\d_]+)(?:[eE][+-]?\d[\d_]*)?[jJ]?/.exec(n))==null?void 0:o[0])??n[0]},_m=(e,t)=>{let n=1,s=t;for(;s<e.length&&n>0;){const o=e[s];if(o==="{"){n++,s++;continue}if(o==="}"){n--,s++;continue}const a=oc(e,s);if(a){s+=a.text.length;continue}s++}return s},oc=(e,t)=>{let n=t;for(;n<e.length&&/[rRbBuUfF]/.test(e[n]);)n++;const s=e[n];if(s!=='"'&&s!=="'")return null;const o=/[fF]/.test(e.slice(t,n));if(e.startsWith(s.repeat(3),n)){const p=e.indexOf(s.repeat(3),n+3);return p===-1?{text:e.slice(t),openTriple:s}:{text:e.slice(t,p+3),openTriple:null}}let a=n+1;for(;a<e.length;){const p=e[a];if(p==="\\"){a+=2;continue}if(p===s)return{text:e.slice(t,a+1),openTriple:null};if(o&&p==="{"){if(e[a+1]==="{"){a+=2;continue}a=_m(e,a+1);continue}if(o&&p==="}"&&e[a+1]==="}"){a+=2;continue}a++}return{text:e.slice(t),openTriple:null}},xm=e=>{const t=[];let n=null,s=0;for(;s<e.length;){const o=e[s];if(o===" "||o==="	"||o==="\r"){s++;continue}if(o==="#"){t.push({kind:"comment",text:e.slice(s)});break}const a=oc(e,s);if(a){t.push({kind:"string",text:a.text}),a.openTriple&&(n=a.openTriple),s+=a.text.length;continue}if(e.startsWith("...",s)){t.push({kind:"name",text:"..."}),s+=3;continue}if(Br(o)||o==="."&&Br(e[s+1]??"")){const u=bm(e,s);t.push({kind:"number",text:u}),s+=u.length;continue}if(vm(o)){let u=s;for(;u<e.length&&ym(e[u]);)u++;t.push({kind:"name",text:e.slice(s,u)}),s=u;continue}if(o==="("||o==="["||o==="{"){t.push({kind:"open",text:o}),s++;continue}if(o===")"||o==="]"||o==="}"){t.push({kind:"close",text:o}),s++;continue}if(o===","||o===";"){t.push({kind:"sep",text:o}),s++;continue}if(o===":"){if(e[s+1]==="="){t.push({kind:"op",text:":="}),s+=2;continue}t.push({kind:"colon",text:":"}),s++;continue}if(o==="."){t.push({kind:"dot",text:"."}),s++;continue}const p=fm.find(u=>e.startsWith(u,s));t.push({kind:"op",text:p??o}),s+=(p??o).length}return{tokens:t,openTriple:n}},Hr=e=>!!e&&(e.kind==="number"||e.kind==="string"||e.kind==="close"||e.kind==="name"&&!mm.has(e.text)),wm=e=>!!e&&(e.kind==="name"||e.kind==="number"||e.kind==="string"||e.kind==="close"),km=(e,t=!1)=>{let n="",s=null,o=!1,a=!1;const p=[];for(const u of e){if(u.kind==="comment"){n+=(n?"  ":"")+u.text;break}let m=!1,y=!1;u.kind==="op"?(y=!Hr(s)&&!(t&&!s),m=y?a||(s==null?void 0:s.kind)==="name":!0):u.kind==="open"?m=a||!Hr(s)&&!!s&&s.kind!=="open"&&s.kind!=="dot"&&!o:u.kind==="name"||u.kind==="number"||u.kind==="string"?m=a||wm(s)&&!o:u.kind==="dot"&&(m=(s==null?void 0:s.kind)==="number"&&/^\d[\d_]*$/.test(s.text));const k=p[p.length-1],z=u.kind==="op"&&u.text==="="&&!!k&&!k.sawColon&&(k.bracket==="("||k.bracket==="[");if(z&&(m=!1),m&&n&&(n+=" "),n+=u.text,u.kind==="sep")a=!0;else if(u.kind==="colon"){const L=(k==null?void 0:k.bracket)==="[";k&&(k.sawColon=!0),a=!L}else u.kind==="open"?(p.push({bracket:u.text,sawColon:!1}),a=!1):u.kind==="close"?(p.pop(),a=!1):u.kind==="op"?a=!y&&!z:a=!1;s=u,o=u.kind==="op"&&y}return n},Gr=(e,t=!1)=>{const n=xm(e);return{text:km(n.tokens,t),openTriple:n.openTriple}},Tm=e=>{let t=null,n=!1;return e.split(`
`).map(s=>{const o=s.endsWith("\r")?"\r":"",a=o?s.slice(0,-1):s;if(t){n=!1;const m=t.repeat(3),y=a.indexOf(m);if(y===-1)return s;const k=a.slice(0,y+m.length),z=Gr(a.slice(y+m.length));return t=z.openTriple,(z.text?k+" "+z.text:k)+o}const p=pm(a),u=Gr(a.slice(p.length),n);return n=/\\$/.test(a.trimEnd()),t=u.openTriple,p+u.text+o}).join(`
`)};let Ns=null;const Qo=(e,t)=>{if(Ns&&Ns.doc===e&&Ns.tabSize===t)return Ns.state;const n=Su.create({doc:e,extensions:[Pu,Cu.of(" ".repeat(t))]});return Ns={doc:e,tabSize:t,state:n},n},Em=(e,t,n)=>$u(new qu(Qo(e,n)),Math.max(0,Math.min(t,e.length))),Vr=(e,t,n)=>{if(t<=0)return!1;const o=El(Qo(e,n)).resolveInner(Math.min(t,e.length)-1,1);for(let a=o;a;a=a.parent)if(a.name==="String"||a.name==="FormatString")return a.to>=t;return!1},Im=(e,t,n)=>{var a;const s=Em(e,t,n);if(s!==null)return s;const o=e.slice(e.lastIndexOf(`
`,t-1)+1,t);return((a=/^ */.exec(o))==null?void 0:a[0].length)??0},Sm=(e,t)=>{const n=[];return El(Qo(e,t)).iterate({enter:s=>{if(s.name==="String"||s.name==="FormatString"||s.name==="Comment")return n.push({from:s.from,to:s.to}),!1}}),n.sort((s,o)=>s.from-o.from)},Pm=(e,t)=>{const n=e.includes(`\r
`)&&!e.replace(/\r\n/g,"").includes(`
`),s=n?e.replace(/\r\n/g,`
`):e,o=Qo(s,t),a=[];Iu(o,0,o.doc.length).iterChanges((m,y,k,z,L)=>{a.push({from:m,to:y,insert:L.toString()})});const p=a.filter(m=>s[m.from-2]!=="\\"),u=o.update({changes:o.changes(p)}).state.doc.toString();return n?u.replace(/\n/g,`\r
`):u},ac=(e,t,n)=>{let s=e.lastIndexOf(`
`,t-1)+1;const o=n>t&&e[n-1]===`
`?n-1:n,a=[];for(;;){a.push(s);const p=e.indexOf(`
`,s);if(p===-1||p>=o)break;s=p+1}return a},Kr=(e,t)=>{let n=0;for(const s of t)if(s.at<e){if(s.remove>0&&e<s.at+s.remove)return s.at+n;n+=s.insert.length-s.remove}else if(s.at===e&&s.remove===0)n+=s.insert.length;else break;return e+n},rc=(e,t,n,s)=>{let o="",a=0;for(const p of t)o+=e.slice(a,p.at)+p.insert,a=p.at+p.remove;return{content:o+e.slice(a),start:Kr(n,t),end:Kr(s,t)}},Cm=(e,t,n,s)=>{const o=" ".repeat(s),a=t===n,p=e.lastIndexOf(`
`,t-1)+1,u=ac(e,t,n).filter(m=>{const y=e.indexOf(`
`,m);return e.slice(m,y===-1?e.length:y).trim()!==""||a&&m===p}).map(m=>({at:m,remove:0,insert:o}));return rc(e,u,t,n)},$m=(e,t,n,s)=>{const o=ac(e,t,n).flatMap(a=>{var m;const p=e.slice(a);if(p.startsWith("	"))return[{at:a,remove:1,insert:""}];const u=((m=/^ */.exec(p))==null?void 0:m[0].length)??0;return u?[{at:a,remove:Math.min(u,s),insert:""}]:[]});return rc(e,o,t,n)},qm=(e,t,n,s)=>{if(t!==n)return null;const o=e.lastIndexOf(`
`,t-1)+1,a=e.slice(o,t);if(!a||!/^ +$/.test(a))return null;const p=a.length%s||s,u=t-p;return{content:e.slice(0,u)+e.slice(t),start:u,end:u}},Rm={class:"hover-syntax"},Lm={key:0,class:"hover-desc"},Am=vt({__name:"CodeUsageTooltip",props:{visible:{type:Boolean},syntax:{},description:{},x:{},y:{},fontSize:{}},setup(e){const t=e,n=W(()=>{const s=t.fontSize||14,o=s/15;return{fontSize:`${s}px`,left:`${t.x+12*o}px`,top:t.y>44*o?`${t.y-34*o}px`:`${t.y+16*o}px`}});return(s,o)=>(f(),ot(ps,{to:"body"},[e.visible?(f(),g("div",{key:0,class:"code-hover-tooltip",style:nn(n.value)},[i("div",Rm,d(e.syntax),1),e.description?(f(),g("div",Lm,d(e.description),1)):H("",!0)],4)):H("",!0)]))}}),lc=gt(Am,[["__scopeId","data-v-25d67de1"]]),yt=Oi({active:!1,tabId:"",fromGroupId:"",label:"",x:0,y:0,target:null}),zm=()=>{yt.active=!1,yt.tabId="",yt.fromGroupId="",yt.label="",yt.x=0,yt.y=0,yt.target=null},Om=["data-editor-group-id"],Nm=["disabled","title"],Dm=["data-group-id"],Mm={key:0,class:"tab-drop-line","aria-hidden":"true"},Fm=["onClick","onPointerdown","onContextmenu","onKeydown"],Wm={class:"material-symbols-rounded tab-icon"},Um={class:"tab-name"},jm={class:"tab-action-slot"},Bm=["title"],Hm=["title","onClick"],Gm={key:0,class:"tab-drop-line","aria-hidden":"true"},Vm=["disabled","title"],Km=["title"],Qm={class:"empty-editor-content"},Ym={key:2,class:"active-editor-view"},Jm={key:0,class:"find-replace-widget"},Xm={class:"find-row"},Zm={class:"find-search-bar"},ef=["placeholder","onKeydown"],tf={key:0,size:"medium",class:"find-badge"},nf=["title"],sf=["title"],of=["title"],af={key:0,class:"replace-row"},rf={class:"find-search-bar"},lf=["placeholder","onKeydown"],cf=["disabled","title"],uf={slot:"icon",class:"material-symbols-rounded"},df=["disabled","title"],pf={slot:"icon",class:"material-symbols-rounded"},mf={key:1,class:"other-files-row"},ff={class:"other-files-label"},hf=["disabled"],gf=["title","onMousedown"],vf={class:"code-area-wrapper"},yf=["innerHTML"],bf=["innerHTML"],_f=["value"],xf=["onMouseenter","onMousedown","title"],wf={class:"completion-kind"},kf={class:"completion-label"},Tf={class:"completion-detail"},Ef={class:"completion-footer"},ko=.25,If=vt({__name:"CodeEditor",props:{tabs:{},activeTabId:{},groupId:{},focused:{type:Boolean},showSplit:{type:Boolean,default:!0},tabDragEnabled:{type:Boolean,default:!0},splitHorizontal:{},splitVertical:{},config:{},workspaceFiles:{},codeTheme:{},initialCursors:{},command:{},commandActive:{type:Boolean}},emits:["select-tab","close-tab","split-group","contextmenu-tab","contextmenu-tabbar","tab-drop","content-change","save-tab","add-console-output","contextmenu-editor","cursor-change","show-toast","jump-to-file","undo-state","copy-result"],setup(e,{expose:t,emit:n}){var vi;const{t:s,tf:o}=It(),a=e,p=n,u=$(null),m=$(null),y=$(null),k=W(()=>nt.isRunning.value),z=$(1),L=$(1),v=W(()=>a.tabs.find(h=>h.id===a.activeTabId)||null),G=$(!1),Y=W(()=>a.showSplit&&a.workspaceFiles.length>0),te=W(()=>G.value?{orientation:"vertical",position:a.splitVertical||"after",title:s("splitEditorDown"),icon:a.splitVertical==="before"?"splitscreen_top":"splitscreen_bottom"}:{orientation:"horizontal",position:a.splitHorizontal||"after",title:s("splitEditorRight"),icon:a.splitHorizontal==="before"?"splitscreen_left":"splitscreen_right"}),S=h=>!h||h.endsWith(".py")?"python":h.endsWith(".js")?"javascript":h.endsWith(".ts")?"typescript":h.endsWith(".json")?"json":h.endsWith(".html")||h.endsWith(".htm")?"xml":h.endsWith(".css")?"css":h.endsWith(".md")?"markdown":"python",C=h=>{if(!h)return"code_blocks";const b=h.toLowerCase();return b.endsWith(".py")||b.endsWith(".js")||b.endsWith(".ts")||b.endsWith(".json")||b.endsWith(".html")||b.endsWith(".css")?"code_blocks":"text_snippet"},w=W(()=>{if(!v.value)return"";const h=S(v.value.name),b=v.value.content||"";try{return h&&gn.getLanguage(h)?gn.highlight(b,{language:h}).value+`
`:gn.highlightAuto(b).value+`
`}catch{return b.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")+`
`}}),E=W(()=>v.value&&v.value.content.split(`
`).length||1),ae=W(()=>{const h=Math.max(2,String(E.value).length),b=(a.config.fontSize||15)*.6;return`${Math.max(48,Math.ceil(h*b)+14)}px`}),ee=W(()=>{const h=new Set;if(!In.value||!St.value||!v.value)return h;const b=v.value.content.split(`
`),O=St.value.toLowerCase();return b.forEach((A,ne)=>{A.toLowerCase().includes(O)&&h.add(ne+1)}),h}),ce=$(null),we=$(null),me=$(null),ie=$(null);let pe=null;const He=()=>{const h=u.value;if(!h)return;const b=ce.value,O=we.value;if(b&&O){const fe=h.scrollHeight>h.clientHeight;if(b.style.visibility=fe?"visible":"hidden",fe){const ve=b.clientHeight,Pe=Math.max(32,h.clientHeight/h.scrollHeight*ve),Oe=h.scrollHeight-h.clientHeight;O.style.height=`${Pe}px`,O.style.top=`${h.scrollTop/Oe*(ve-Pe)}px`}}const A=me.value,ne=ie.value;if(A&&ne){const fe=h.scrollWidth>h.clientWidth;if(A.style.visibility=fe?"visible":"hidden",fe){const ve=A.clientWidth,Pe=Math.max(32,h.clientWidth/h.scrollWidth*ve),Oe=h.scrollWidth-h.clientWidth;ne.style.width=`${Pe}px`,ne.style.left=`${h.scrollLeft/Oe*(ve-Pe)}px`}}},je=()=>{var h,b;(h=ce.value)==null||h.classList.add("is-visible"),(b=me.value)==null||b.classList.add("is-visible"),clearTimeout(pe),pe=setTimeout(()=>{var O,A;(O=ce.value)==null||O.classList.remove("is-visible"),(A=me.value)==null||A.classList.remove("is-visible")},800)},Je=(h,b)=>{const O=u.value,A=b==="vertical"?ce.value:me.value,ne=b==="vertical"?we.value:ie.value;if(!O||!A||!ne)return;h.preventDefault();const fe=Oe=>{const it=A.getBoundingClientRect();if(b==="vertical"){const De=ne.offsetHeight,bt=O.scrollHeight-O.clientHeight,Ct=bt>0?(Oe.clientY-it.top-De/2)/(it.height-De):0;O.scrollTop=Math.max(0,Math.min(1,Ct))*bt}else{const De=ne.offsetWidth,bt=O.scrollWidth-O.clientWidth,Ct=bt>0?(Oe.clientX-it.left-De/2)/(it.width-De):0;O.scrollLeft=Math.max(0,Math.min(1,Ct))*bt}};fe(h);const ve=Oe=>fe(Oe),Pe=()=>{A.classList.remove("is-dragging"),window.removeEventListener("pointermove",ve),window.removeEventListener("pointerup",Pe)};A.classList.add("is-dragging"),window.addEventListener("pointermove",ve),window.addEventListener("pointerup",Pe)},Ke=()=>{Ee(),X.value&&u.value&&(_.value=Lt(u.value.selectionStart)),u.value&&(m.value&&(m.value.scrollTop=u.value.scrollTop),y.value&&(y.value.scrollTop=u.value.scrollTop,y.value.scrollLeft=u.value.scrollLeft),mi.value&&(mi.value.scrollTop=u.value.scrollTop,mi.value.scrollLeft=u.value.scrollLeft),He(),je())};qe(()=>{var h,b,O,A;return[(h=a.config)==null?void 0:h.fontSize,(b=a.config)==null?void 0:b.tabSize,a.codeTheme||((O=a.config)==null?void 0:O.codeTheme),(A=v.value)==null?void 0:A.content]},()=>dt(He));const Te=()=>{if(!u.value)return;const h=u.value.value,b=u.value.selectionStart,O=h.substring(0,b).split(`
`);z.value=O.length,L.value=O[O.length-1].length+1;const A=v.value;A&&(se.value[A.path]={line:z.value,col:L.value},Ae(A.path,z.value,L.value)),X.value&&!Ie()&&Fe()},Z=(h,b,O,A=O)=>{const ne=u.value;if(ne){const fe=ne.scrollTop;ne.value=b,ne.setSelectionRange(O,A),ne.scrollTop=fe,Te()}p("content-change",h,b)},V=(h,b)=>{const O=Math.min(h.length,b.length);let A=0;for(;A<O&&h[A]===b[A];)A++;let ne=0;for(;ne<O-A&&h[h.length-1-ne]===b[b.length-1-ne];)ne++;return b.length-ne},Q=(h,b,O)=>{const A=h.substring(0,O),ne=A.split(`
`).length-1,fe=O-(A.lastIndexOf(`
`)+1),ve=oe(b),Pe=ve[Math.min(ne,ve.length-1)],Oe=ne+1<ve.length?ve[ne+1]-1:b.length;return Math.min(Pe+fe,Oe)};let le=0,N=!1;const B=()=>(a.config.fontSize||15)*1.5,oe=h=>{const b=[0];for(let O=0;O<h.length;O++)h[O]===`
`&&b.push(O+1);return b},Me=(h,b)=>{const O=u.value;if(!O)return;const A=O.value,ne=oe(A),fe=ne.length,ve=Math.min(Math.max(1,Math.min(h,b)),fe),Pe=Math.min(Math.max(1,Math.max(h,b)),fe),Oe=ne[ve-1],it=Pe<fe?ne[Pe]:A.length;O.focus(),O.setSelectionRange(Oe,it),Te()},de=h=>{const b=m.value;if(!b)return 1;const O=b.getBoundingClientRect(),A=parseFloat(getComputedStyle(b).paddingTop)||0,ne=h-O.top-A+b.scrollTop,fe=Math.floor(ne/B())+1;return Math.min(Math.max(1,fe),E.value)},re=h=>{N&&(h.preventDefault(),Me(le,de(h.clientY)))},K=()=>{N=!1,document.removeEventListener("mousemove",re),document.removeEventListener("mouseup",K)},U=(h,b)=>{if(h.button===0){if(h.preventDefault(),h.shiftKey){le=z.value,Me(le,b);return}le=b,N=!0,Me(b,b),document.addEventListener("mousemove",re),document.addEventListener("mouseup",K)}},se=$({});let ke=null;qe(()=>a.initialCursors,h=>{h&&Object.assign(se.value,h)},{deep:!0,immediate:!0});const Ae=(h,b,O)=>{clearTimeout(ke),ke=setTimeout(()=>{p("cursor-change",{path:h,line:b,col:O})},400)},et=(h,b)=>{var Ct,Bt;const O=u.value;if(!O)return;const A=O.value.split(`
`),ne=Math.max(1,Math.min(h,A.length));let fe=0;for(let Ht=0;Ht<ne-1;Ht++)fe+=(((Ct=A[Ht])==null?void 0:Ct.length)??0)+1;const ve=Math.max(1,b),Pe=Math.min(ve-1,((Bt=A[ne-1])==null?void 0:Bt.length)??0);fe+=Pe,O.setSelectionRange(fe,fe);const Oe=getComputedStyle(O),it=parseFloat(Oe.fontSize)||15,De=parseFloat(Oe.paddingLeft)||12,bt=De+Ge((A[ne-1]??"").slice(0,Pe),Oe.font);bt-O.scrollLeft<De?O.scrollLeft=Math.max(0,bt-De):bt-O.scrollLeft>O.clientWidth-De&&(O.scrollLeft=Math.max(0,bt-O.clientWidth+De)),O.scrollTop=Math.max(0,(ne-3)*it*1.5),Te()},lt=h=>{const b=se.value[h];dt(()=>et((b==null?void 0:b.line)??1,(b==null?void 0:b.col)??1))};qe(()=>a.activeTabId,()=>{const h=v.value;h&&lt(h.path)},{immediate:!0});const ct=h=>{if(!v.value||!u.value||h.isComposing)return;if(X.value){const fe=!h.shiftKey&&!h.ctrlKey&&!h.metaKey&&!h.altKey;if(D.value.length===0||!Ie())Fe();else if(fe&&(h.key==="ArrowDown"||h.key==="ArrowUp")){h.preventDefault();const Pe=D.value.length,Oe=h.key==="ArrowDown"?1:-1;be.value=(be.value+Oe+Pe)%Pe;return}else if(fe&&(h.key==="Enter"||h.key==="Tab")){h.preventDefault(),M();return}else if(h.key==="Escape"){h.preventDefault(),Fe();return}}if((h.ctrlKey||h.metaKey)&&!h.altKey){const fe=h.key.toLowerCase();if(fe==="z"){h.preventDefault(),h.shiftKey?vs():to();return}if(fe==="y"){h.preventDefault(),vs();return}}if((h.ctrlKey||h.metaKey)&&h.code==="Space"){h.preventDefault(),I(!0);return}if(Qe.has(h.key)||wt.has(h.key)){h.preventDefault(),bn(h.key);return}if((h.ctrlKey||h.metaKey)&&h.key==="s"){h.preventDefault(),p("save-tab",v.value.id);return}if((h.ctrlKey||h.metaKey)&&h.key.toLowerCase()==="f"){h.preventDefault(),io();return}if((h.ctrlKey||h.metaKey)&&h.key.toLowerCase()==="h"){h.preventDefault(),so();return}if((h.ctrlKey||h.metaKey)&&h.key==="Enter"){h.preventDefault(),Dn();return}if(h.shiftKey&&h.altKey&&!h.ctrlKey&&!h.metaKey&&h.key.toLowerCase()==="f"){h.preventDefault(),xs();return}const b=u.value,O=b.selectionStart,A=b.selectionEnd,ne=b.value;if(!(!h.shiftKey&&Nt.has(h.key)&&O===A&&!Vr(ne,O,$n())&&Zs(h,ne,O))){if(h.key==="Backspace"){const fe=qm(ne,O,A,$n());if(fe){h.preventDefault(),Z(v.value.id,fe.content,fe.start);return}}if(h.key==="Tab"){h.preventDefault();const fe=h.shiftKey?$m(ne,O,A,$n()):Cm(ne,O,A,$n());Z(v.value.id,fe.content,fe.start,fe.end);return}if(h.key==="Enter"){h.preventDefault();const fe=O===A?ne:ne.substring(0,O)+ne.substring(A),ve=" ".repeat(Im(fe,O,$n())),Pe=ne.substring(0,O)+`
`+ve+ne.substring(A);Z(v.value.id,Pe,O+1+ve.length);return}}},P=h=>{if(!v.value)return;const b=h.target;p("content-change",v.value.id,b.value),Te(),I(!1)},D=$([]),be=$(0),X=$(!1),_=$({left:0,top:0}),T=$({start:0,end:0}),R=$(null),F=$(null),Ie=()=>{const h=u.value;return!!h&&h.selectionStart===T.value.end&&h.selectionEnd===T.value.end},Ce=(h,b)=>{h&&b===be.value&&(F.value=h)},Se=()=>{const h=R.value,b=F.value;if(!h||!b)return;const O=h.scrollTop,A=b.offsetTop,ne=A+b.offsetHeight;A<O?h.scrollTop=A:ne>O+h.clientHeight&&(h.scrollTop=ne-h.clientHeight)};qe(be,()=>{dt(Se)});const Fe=()=>{X.value=!1,D.value=[]};qe(()=>{var h;return(h=a.config)==null?void 0:h.fontSize},()=>{X.value&&Fe()});let ze=null;const Ge=(h,b)=>{if(!h)return 0;if(typeof document>"u")return h.length*9;ze||(ze=document.createElement("canvas"));const O=ze.getContext("2d");return O?(O.font=b,O.measureText(h).width):h.length*9},Lt=h=>{const b=u.value,O=b==null?void 0:b.parentElement;if(!b||!O)return{left:12,top:12};const fe=b.value.slice(0,h).split(`
`),ve=fe.length-1,Pe=fe[ve].length,Oe=getComputedStyle(b),De=(parseFloat(Oe.fontSize)||15)*1.5,bt=Oe.font,Ct=parseFloat(Oe.paddingTop)||12,Ht=(parseFloat(Oe.paddingLeft)||12)+Ge(fe[ve].slice(0,Pe),bt)-b.scrollLeft,kn=Ct+ve*De-b.scrollTop,Tn=O.clientHeight,yi=O.clientWidth,dn=300,Rn=Math.min(Math.max(D.value.length,1),8)*30+10;let ni=kn+De+4;return ni+Rn>Tn-8&&(ni=Math.max(4,kn-Rn-4)),{left:Math.max(4,Math.min(Ht,yi-dn-4)),top:ni}},I=(h=!1)=>{const b=u.value;if(!b||!v.value)return;const O=b.selectionStart,{word:A,start:ne,end:fe}=Bo(b.value,O);if(!h&&!A){Fe();return}if(!h&&Vr(b.value,O,$n())){Fe();return}const ve=um(a.workspaceFiles),Pe=dm(b.value,O,ve);if(Pe.length===0){Fe();return}D.value=Pe,be.value=0,X.value=!0,T.value={start:ne,end:fe},dt(()=>{_.value=Lt(O),Se()})},M=()=>{const h=u.value,b=D.value[be.value],O=Ie();if(Fe(),!h||!b||!v.value||!O)return;const{start:A,end:ne}=T.value,fe=h.value.slice(0,A)+b.insertText+h.value.slice(ne);h.focus(),Z(v.value.id,fe,A+(b.caretOffset??b.insertText.length))},j=$({visible:!1,syntax:"",description:"",x:0,y:0});let ue=0;const Ee=()=>{j.value.visible&&(j.value.visible=!1)},Ve=h=>{cancelAnimationFrame(ue),ue=requestAnimationFrame(()=>rt(h))},rt=h=>{const b=u.value,O=b==null?void 0:b.parentElement;if(!b||!O||!v.value){Ee();return}if(X.value){Ee();return}const A=getComputedStyle(b),fe=(parseFloat(A.fontSize)||15)*1.5,ve=parseFloat(A.paddingTop)||12,Pe=parseFloat(A.paddingLeft)||12,Oe=O.getBoundingClientRect(),it=h.clientY-Oe.top-ve+b.scrollTop,De=h.clientX-Oe.left-Pe+b.scrollLeft,bt=Math.floor(it/fe),Ct=b.value.split(`
`);if(bt<0||bt>=Ct.length){Ee();return}const Bt=Ct[bt];if(!Bt){Ee();return}ze||(ze=document.createElement("canvas"));const Ht=ze.getContext("2d");if(!Ht){Ee();return}Ht.font=A.font;const kn=Ht.measureText(" ").width*(a.config.tabSize||4);let Tn=0,yi=0;for(let Mn=0;Mn<Bt.length;Mn++){const po=Bt[Mn]==="	"?kn:Ht.measureText(Bt[Mn]).width;if(De<yi+po/2){Tn=Mn;break}yi+=po,Tn=Mn+1}if(Tn>=Bt.length){Ee();return}const{word:dn}=Bo(Bt,Tn),Rn=dn?sc(dn):null;if(!Rn){Ee();return}const ni=Rn.split(`
`);j.value={visible:!0,syntax:ni[0],description:ni.slice(1).join(`
`),x:h.clientX,y:h.clientY}},Qe=new Set(["(","[","{",'"',"'","`"]),wt=new Set([")","]","}"]),Qt={"(":")","[":"]","{":"}",'"':'"',"'":"'","`":"`"},kt={")":"(","]":"[","}":"{"},bn=h=>{Fe();const b=u.value;if(!b||!v.value)return;const O=b.value,A=b.selectionStart,ne=b.selectionEnd;if(A!==ne){const Pe=Qt[h]??h,Oe=O.slice(A,ne),it=O.slice(0,A)+h+Oe+Pe+O.slice(ne);b.focus(),Z(v.value.id,it,ne+h.length+Pe.length);return}if(kt[h]&&O[A]===h){b.setSelectionRange(A+1,A+1),Te();return}if((h==='"'||h==="'"||h==="`")&&O[A]===h){b.setSelectionRange(A+1,A+1),Te();return}const fe=Qt[h]??h,ve=O.slice(0,A)+h+fe+O.slice(ne);b.focus(),Z(v.value.id,ve,A+1)},Nt=new Set(["=","+","-","*","/","%","<",">","!","&","|","^",",",":"]),Nn=new Set(["=","+","-","*","/","%","<",">","!","&","|","^"]),Zs=(h,b,O)=>{const A=u.value;if(!A||!v.value)return!1;const ne=h.key,fe=b[O-1]||"",ve=b[O]||"";let Pe="",Oe="";if(ne===",")ve&&!/[\s)\]}]/.test(ve)&&(Oe=" ");else if(ne===":")ve&&!/[\s)\]}#]/.test(ve)&&(Oe=" ");else{const bt=!fe||fe===`
`||fe===" "||fe==="	"||fe==="("||fe==="["||fe==="{"||fe===","||fe===":"||Nn.has(fe),Ct=!ve||ve===`
`||ve===" "||ve==="	"||ve===")"||ve==="]"||ve==="}"||ve===","||ve===";";bt||(Pe=" "),Ct||(Oe=" ")}if(!Pe&&!Oe)return!1;h.preventDefault();const it=Pe+ne+Oe,De=b.slice(0,O)+it+b.slice(O);return A.focus(),Z(v.value.id,De,O+Pe.length+1),!0},eo=h=>{switch(h){case"keyword":return s("kindKeyword");case"builtin":return s("kindBuiltin");case"module":return s("kindModule");case"snippet":return s("kindSnippet");default:return s("kindIdentifier")}};qe(()=>a.activeTabId,Fe);const Dn=async()=>{var b;if(!v.value||k.value)return;p("add-console-output",{id:Be(),type:"system",text:o("infoExtractingFile",{name:`${v.value.name}...`}),timestamp:new Date().toLocaleTimeString()});const h=v.value.content;await nt.runCode(h,a.workspaceFiles,O=>{p("add-console-output",O)},(b=a.config)==null?void 0:b.demoMode)},gs=async()=>{await nt.stop()},Dt=$({});let di=null;const Qn=W(()=>{if(!a.activeTabId)return!1;const h=Dt.value[a.activeTabId];return!!h&&h.index>0}),Yo=W(()=>{if(!a.activeTabId)return!1;const h=Dt.value[a.activeTabId];return!!h&&h.index<h.stack.length-1}),to=()=>{var b;if(!v.value)return;ji();const h=Dt.value[v.value.id];h&&h.index>0&&(h.index--,(b=u.value)==null||b.focus(),Z(v.value.id,h.stack[h.index],V(v.value.content,h.stack[h.index])))},vs=()=>{var b;if(!v.value)return;ji();const h=Dt.value[v.value.id];h&&h.index<h.stack.length-1&&(h.index++,(b=u.value)==null||b.focus(),Z(v.value.id,h.stack[h.index],V(v.value.content,h.stack[h.index])))},ji=()=>{var ne;clearTimeout(di),di=null;const h=a.activeTabId,b=(ne=v.value)==null?void 0:ne.content;if(!h||b===void 0)return;const O=Dt.value[h];if(!O){Dt.value[h]={stack:[b],index:0};return}if(b===O.stack[O.index])return;const A=O.stack.slice(0,O.index+1);A.push(b),A.length>50&&A.shift(),Dt.value[h]={stack:A,index:A.length-1}};qe(()=>{var h;return[a.activeTabId,(h=v.value)==null?void 0:h.content]},([h,b])=>{if(!h||b===void 0)return;const O=h,A=b;if(!Dt.value[O]){Dt.value[O]={stack:[A],index:0};return}A!==Dt.value[O].stack[Dt.value[O].index]&&(clearTimeout(di),di=setTimeout(ji,250))},{immediate:!0});const Mt=h=>{if(a.config.enableWheelZoom!==!1&&(h.ctrlKey||h.metaKey)){h.preventDefault();const b=a.config.fontSize||15;h.deltaY<0?a.config.fontSize=Math.min(24,b+1):h.deltaY>0&&(a.config.fontSize=Math.max(12,b-1))}},In=$(!1),jt=$(!1),St=$(""),Sn=$(""),Pn=$(null),_n=$(0),Ft=W(()=>{if(!St.value||!v.value)return[];const h=v.value.content,b=St.value.toLowerCase(),O=[];let A=0;for(;(A=h.toLowerCase().indexOf(b,A))!==-1;)O.push(A),A+=Math.max(1,b.length);return O}),Jo=W(()=>Ft.value.length===0?0:_n.value+1),no=W(()=>{if(!In.value||!St.value||Ft.value.length===0)return null;const h=Ft.value[_n.value];return h===void 0||!v.value?null:v.value.content.substring(0,h).split(`
`).length});qe([St,()=>{var h;return(h=v.value)==null?void 0:h.id}],()=>{_n.value=0,Ft.value.length>0&&pi(0,!1)});const pi=(h,b=!1)=>{if(!u.value||Ft.value.length===0)return;const O=Ft.value.length,A=(h%O+O)%O;_n.value=A;const ne=Ft.value[A],fe=St.value.length;b&&u.value.focus(),u.value.setSelectionRange(ne,ne+fe),Te();const Pe=u.value.value.substring(0,ne).split(`
`).length,it=(a.config.fontSize||15)*1.5,De=Math.max(0,(Pe-4)*it);u.value.scrollTop=De,Ke()},ys=h=>{const b=h.target;Ks(b)&&ri(b)},io=()=>{In.value=!0,jt.value=!1,dt(()=>{Pn.value&&ri(Pn.value),Ft.value.length>0&&pi(_n.value)})},so=()=>{In.value=!0,jt.value=!0,dt(()=>{Pn.value&&ri(Pn.value),Ft.value.length>0&&pi(_n.value)})},an=()=>{In.value=!1,jt.value=!1},Cn=async()=>{if(!u.value||!v.value)return;const h=u.value,b=h.selectionStart,O=h.selectionEnd,A=h.value.substring(b,O),ne=await ds(A||h.value);p("show-toast",s(ne?A?"toastCopiedSelection":"toastCopiedAll":"toastCopyFailed"))},oo=async()=>{if(!u.value)return!1;const h=u.value,b=h.selectionStart,O=h.selectionEnd;return b===O?!1:ds(h.value.substring(b,O))},Ya=async()=>{if(!u.value||!v.value)return;const h=u.value,b=h.selectionStart,O=h.selectionEnd;if(b!==O){const A=h.value;if(!await ds(A.substring(b,O))){p("show-toast",s("toastCopyFailed"));return}const fe=A.substring(0,b)+A.substring(O);Z(v.value.id,fe,b)}else p("show-toast",s("toastSelectToCut"))},rn=async()=>{if(!u.value||!v.value)return;const h=u.value,b=await pp();if(b!==null){if(b.length===0)return;const O=h.selectionStart,A=h.selectionEnd,ne=h.value,fe=ne.substring(0,O)+b+ne.substring(A);Z(v.value.id,fe,O+b.length);return}try{h.focus(),document.execCommand("paste")||p("show-toast",s("toastClipboardUnavailable"))}catch{p("show-toast",s("toastClipboardUnavailable"))}},Yn=()=>{Ft.value.length!==0&&pi(_n.value+1)},bs=()=>{Ft.value.length!==0&&pi(_n.value-1)},Bi=()=>{if(!u.value||!v.value||!St.value)return;const h=u.value,b=h.selectionStart,O=h.selectionEnd;if(h.value.substring(b,O).toLowerCase()===St.value.toLowerCase()){const ne=h.value.substring(0,b)+Sn.value+h.value.substring(O);Z(v.value.id,ne,b+Sn.value.length),Yn()}else Yn()},_s=()=>{if(!v.value||!St.value)return;const h=new RegExp(St.value.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),"gi"),b=v.value.content,O=b.replace(h,Sn.value),A=u.value;Z(v.value.id,O,A?Q(b,O,A.selectionStart):0)},Xo=[".py",".txt",".md",".json",".js",".ts"],Hi=W(()=>{const h={count:0,first:null};if(!St.value||!In.value||!v.value)return h;const b=St.value.toLowerCase(),O=v.value.path;let A=0,ne=null;const fe=ve=>{for(const Pe of ve){if(Pe.isFolder){Pe.children&&fe(Pe.children);continue}if(Pe.path===O)continue;const Oe=Pe.name.toLowerCase();if(!Xo.some(De=>Oe.endsWith(De)))continue;(Pe.content||"").split(`
`).forEach((De,bt)=>{De.toLowerCase().includes(b)&&(A++,ne||(ne={file:Pe,line:bt+1}))})}};return fe(a.workspaceFiles),{count:A,first:ne}}),Zo=()=>{const{first:h}=Hi.value;h&&p("jump-to-file",{file:h.file,line:h.line})},Gi=h=>{const b=u.value;b&&dt(()=>{var ve;const O=b.value.split(`
`),A=Math.max(1,Math.min(h,O.length));let ne=0;for(let Pe=0;Pe<A-1;Pe++)ne+=(((ve=O[Pe])==null?void 0:ve.length)??0)+1;b.focus(),b.setSelectionRange(ne,ne);const fe=a.config.fontSize||15;b.scrollTop=Math.max(0,(A-4)*fe*1.5),Te(),Ke()})},$n=()=>a.config.tabSize||4,xs=()=>{if(!v.value)return;if(!v.value.name.endsWith(".py")){p("show-toast",s("formatDocPythonOnly"));return}const h=v.value.content,b=Pm(Tm(h),$n());if(b!==h){const O=u.value;Z(v.value.id,b,O?Q(h,b,O.selectionStart):0)}p("show-toast",s("formattedDoc"))},ao=new Set(["“","”","‘","’","（","）","【","】","《","》","〈","〉","，","。","；","：","！","？","、","…","·"]),Vi=W(()=>{var b;const h=a.activeTabId;return h?((b=Ut.byTab[h])==null?void 0:b.list)??[]:[]});let qn=null;const ws=new Map,Ki=new Map,ks=new Map,Yt=async h=>{if(!h.id)return;if(!h.name.endsWith(".py")){ws.delete(h.id),$i(h.id);return}if(ws.get(h.id)===h.content||Ki.get(h.id)===h.content)return;const b=(ks.get(h.id)??0)+1;ks.set(h.id,b),Ki.set(h.id,h.content);const O=await nt.analyze(h.content);Ki.get(h.id)===h.content&&Ki.delete(h.id),ks.get(h.id)===b&&O&&(ws.set(h.id,h.content),id(h.id,h.name,O,h.path))},xn=()=>{for(const h of a.tabs)Yt(h)},Ts=()=>{qn!==null&&(clearTimeout(qn),qn=null);const h=v.value;if(h){if(!h.name.endsWith(".py")){$i(h.id);return}qn=setTimeout(()=>{qn=null,Yt(h)},480)}},Es=(h,b)=>{dt(()=>{var A;et(h,b),(A=u.value)==null||A.focus();const O=v.value;O&&p("cursor-change",{path:O.path,line:h,col:b})})},Qi=W(()=>{const h=new Map;for(const b of Vi.value)b.severity==="error"?h.set(b.line,"error"):h.has(b.line)||h.set(b.line,b.severity);return h}),ea=h=>Vi.value.filter(O=>O.line===h).map(O=>O.message).join(`
`),Yi=W(()=>{var fe;const h=((fe=v.value)==null?void 0:fe.content)||"",b=new Uint8Array(h.length);if(!Vi.value.length||!h)return b;const O=[0];for(let ve=0;ve<h.length;ve+=1)h[ve]===`
`&&O.push(ve+1);const A=(ve,Pe)=>{const Oe=O[Math.min(Math.max(ve-1,0),O.length-1)]??h.length;return Math.min(h.length,Oe+Math.max(0,Pe-1))},ne=ve=>{const Pe=O[ve];if(Pe===void 0)return h.length;let Oe=Pe-1;return Oe>0&&h[Oe-1]==="\r"&&(Oe-=1),Math.max(0,Oe)};for(const ve of Vi.value){const Pe=ve.severity==="error"?2:1,Oe=A(ve.line,ve.col);if(ve.endLine<=ve.line){const De=Math.min(Math.max(Oe+1,A(ve.line,ve.endCol)),ne(ve.line));b.fill(Pe,Oe,De);continue}b.fill(Pe,Oe,ne(ve.line));const it=Math.min(ve.endLine,ve.line+2);for(let De=ve.line+1;De<=it;De+=1){const bt=A(De,1),Ct=De===ve.endLine?Math.min(A(De,ve.endCol),ne(De)):ne(De);Ct>bt&&b.fill(Pe,bt,Ct)}}return b});qe(()=>a.tabs.map(h=>h.id).join("|"),()=>xn(),{immediate:!0}),qe(()=>a.activeTabId,()=>{const h=v.value;h&&Yt(h)},{immediate:!0}),qe(()=>{var h;return(h=v.value)==null?void 0:h.content},()=>Ts());const mi=$(null),Is=W(()=>{var ne,fe;const h=((ne=v.value)==null?void 0:ne.content)||"",b=new Set;if((fe=v.value)!=null&&fe.name.endsWith(".py")){const ve=Sm(h,$n()),Pe=[];let Oe=0,it=0;for(;it<h.length;){for(;Oe<ve.length&&ve[Oe].to<=it;)Oe++;if(Oe<ve.length&&ve[Oe].from<=it){it=ve[Oe].to;continue}const De=h[it];if(De==="("||De==="["||De==="{"){Pe.push({ch:De,pos:it}),it++;continue}if(De===")"||De==="]"||De==="}"){const bt={")":"(","]":"[","}":"{"}[De],Ct=Pe.pop();(!Ct||Ct.ch!==bt)&&b.add(it),it++;continue}if(ao.has(De)){b.add(it),it++;continue}it++}for(const De of Pe)b.add(De.pos)}const O=Yi.value;let A="";for(let ve=0;ve<h.length;ve++){let Pe=h[ve];Pe==="&"?Pe="&amp;":Pe==="<"?Pe="&lt;":Pe===">"&&(Pe="&gt;"),O[ve]===2?A+=`<span class="diag-mark diag-error">${Pe}</span>`:O[ve]===1?A+=`<span class="diag-mark diag-warning">${Pe}</span>`:b.has(ve)?A+=`<span class="warn-underline">${Pe}</span>`:A+=Pe}return A+`
`}),ro=(h,b)=>{var O;switch(h){case"find":io();break;case"replace":so();break;case"copy":Cn();break;case"cut":Ya();break;case"paste":rn();break;case"copySelection":oo().then(A=>p("copy-result",A));break;case"focus":(O=u.value)==null||O.focus();break;case"reveal":typeof b=="number"&&Gi(b);break;case"pluginInsertText":case"pluginReplaceSelection":{if(typeof b!="string"||!v.value)break;const A=u.value,ne=v.value.content,fe=A?A.selectionStart:ne.length,ve=A?A.selectionEnd:ne.length,Pe=ne.slice(0,fe)+b+ne.slice(ve);Z(v.value.id,Pe,fe+b.length);break}}};let lo=((vi=a.command)==null?void 0:vi.seq)??0;qe(()=>{var h;return(h=a.command)==null?void 0:h.seq},h=>{!h||h===lo||!a.command||(lo=h,a.commandActive!==!1&&ro(a.command.cmd,a.command.arg))}),qe([Qn,Yo],([h,b])=>p("undo-state",{canUndo:h,canRedo:b}),{immediate:!0}),t({runCode:Dn,stopCode:gs,undo:to,redo:vs,formatDocument:xs,jumpTo:Es});const Jn=$(null),Xn=$(!1),tt=$(!1),Ji=$(!1),Pt=()=>{const h=Jn.value;h&&(Ji.value=h.scrollWidth>h.clientWidth+1,Xn.value=h.scrollLeft>1,tt.value=h.scrollLeft<h.scrollWidth-h.clientWidth-1)},fi=h=>{var b;(b=Jn.value)==null||b.scrollBy({left:h*240,behavior:"smooth"})},co=h=>{if(h.ctrlKey||h.metaKey)return;const b=Jn.value;if(!b)return;const O=Math.abs(h.deltaY)>=Math.abs(h.deltaX)?h.deltaY:h.deltaX;if(!O)return;h.preventDefault();const A=h.deltaMode===1?16:h.deltaMode===2?b.clientWidth:1;b.scrollLeft+=O*A,Pt()},un=(h,b)=>{h.target===h.currentTarget&&(h.key!=="Enter"&&h.key!==" "||(h.preventDefault(),p("select-tab",b)))};let Zt=null;const Ss=$(!1),ta=(h,b)=>{for(const Oe of document.querySelectorAll(".editor-tabs-wrap")){const it=Oe.getBoundingClientRect();if(h<it.left||h>it.right||b<it.top||b>it.bottom)continue;const De=Oe.querySelector(".editor-tabs-bar"),bt=(De==null?void 0:De.dataset.groupId)||"";if(!De||!bt)continue;const Ct=De.getBoundingClientRect(),Bt=[...De.querySelectorAll(".editor-tab-item")];let Ht=Bt.length;for(let kn=0;kn<Bt.length;kn++){const Tn=Bt[kn].getBoundingClientRect();if(h<Tn.left+Tn.width/2){Ht=kn;break}}return h<Ct.left-8&&(Ht=0),{kind:"tab",groupId:bt,index:Ht}}const O=document.elementFromPoint(h,b),A=O==null?void 0:O.closest("[data-editor-group-id]"),ne=(A==null?void 0:A.dataset.editorGroupId)||"";if(!A||!ne)return null;if(ne===a.groupId&&a.tabs.length<=1)return{kind:"group",groupId:ne,edge:"center"};const fe=A.getBoundingClientRect(),ve=(h-fe.left)/Math.max(1,fe.width),Pe=(b-fe.top)/Math.max(1,fe.height);return ve<ko?{kind:"group",groupId:ne,edge:"left"}:ve>1-ko?{kind:"group",groupId:ne,edge:"right"}:Pe<ko?{kind:"group",groupId:ne,edge:"top"}:Pe>1-ko?{kind:"group",groupId:ne,edge:"bottom"}:{kind:"group",groupId:ne,edge:"center"}},Xi=()=>{window.removeEventListener("pointermove",Zn),window.removeEventListener("pointerup",gi),window.removeEventListener("pointercancel",gi)},hi=h=>{const b=Zt,O=yt.target,A=yt.fromGroupId;Zt=null,Xi(),document.body.classList.remove("is-tab-dragging");const ne=!!(b!=null&&b.dragging);zm(),!(!ne||h||!b||!O)&&(Ss.value=!0,setTimeout(()=>{Ss.value=!1},0),p("tab-drop",{tabId:b.tabId,fromGroupId:A,target:O}))},Zn=h=>{if(!Zt)return;const b=h.clientX-Zt.startX,O=h.clientY-Zt.startY;if(!Zt.dragging){if(Math.hypot(b,O)<5)return;Zt.dragging=!0,yt.active=!0,yt.tabId=Zt.tabId,yt.fromGroupId=a.groupId,yt.label=Zt.label,document.body.classList.add("is-tab-dragging")}yt.x=h.clientX,yt.y=h.clientY,yt.target=ta(h.clientX,h.clientY),h.preventDefault()},gi=()=>hi(!1),na=(h,b)=>{a.tabDragEnabled!==!1&&h.button===0&&(h.target.closest(".tab-close-btn")||(Zt={tabId:b.id,label:b.name,startX:h.clientX,startY:h.clientY,dragging:!1},window.addEventListener("pointermove",Zn),window.addEventListener("pointerup",gi),window.addEventListener("pointercancel",gi)))},ia=h=>{Ss.value||p("select-tab",h)},en=h=>{var b;return yt.active&&((b=yt.target)==null?void 0:b.kind)==="tab"&&yt.target.groupId===a.groupId&&yt.target.index===h},Zi=W(()=>{var h;return yt.active&&((h=yt.target)==null?void 0:h.kind)==="group"&&yt.target.groupId===a.groupId?yt.target.edge:null}),ei=W(()=>{switch(Zi.value){case"left":return{left:"0%",top:"0%",width:"50%",height:"100%"};case"right":return{left:"50%",top:"0%",width:"50%",height:"100%"};case"top":return{left:"0%",top:"0%",width:"100%",height:"50%"};case"bottom":return{left:"0%",top:"50%",width:"100%",height:"50%"};case"center":return{left:"0%",top:"0%",width:"100%",height:"100%"};default:return null}});qe(()=>[a.tabs.length,a.activeTabId],()=>{dt(Pt)},{deep:!0}),qe(()=>a.tabs.map(h=>`${h.id}:${h.name}`).join("|"),()=>dt(Pt));let ti=null,wn=null;const uo=h=>{h.key==="Alt"&&(G.value=!0)},es=h=>{h.key==="Alt"&&(G.value=!1)},ts=()=>{G.value=!1};return Kt(()=>{Pt(),window.addEventListener("keydown",uo),window.addEventListener("keyup",es),window.addEventListener("blur",ts);const h=Jn.value;h&&(ti=new ResizeObserver(Pt),ti.observe(h)),dt(()=>{He(),u.value&&!wn&&(wn=new ResizeObserver(He),wn.observe(u.value))})}),yn(()=>{qn!==null&&(clearTimeout(qn),qn=null);for(const h of a.tabs)$i(h.id);window.removeEventListener("keydown",uo),window.removeEventListener("keyup",es),window.removeEventListener("blur",ts),ti==null||ti.disconnect(),ti=null,wn==null||wn.disconnect(),wn=null,clearTimeout(pe),K(),Xi(),document.body.classList.remove("is-tab-dragging")}),(h,b)=>{var O;return f(),g("div",{class:"code-editor-container","data-editor-group-id":e.groupId},[e.tabs.length>0?(f(),g("div",{key:0,class:"editor-tabs-wrap",onContextmenu:b[3]||(b[3]=st(A=>p("contextmenu-tabbar",{event:A,groupId:e.groupId}),["prevent","stop"])),onWheel:co},[Ji.value?(f(),g("m3e-icon-button",{key:0,class:"tabs-scroll-btn",variant:"standard",width:"narrow",size:"extra-small",disabled:!Xn.value,title:l(s)("tabScrollLeft"),onClick:b[0]||(b[0]=A=>fi(-1))},[...b[11]||(b[11]=[i("span",{class:"material-symbols-rounded"},"keyboard_double_arrow_left",-1)])],8,Nm)):H("",!0),i("div",{ref_key:"tabsBarRef",ref:Jn,class:"editor-tabs-bar","data-group-id":e.groupId,onScroll:Pt},[(f(!0),g(he,null,Le(e.tabs,(A,ne)=>(f(),g(he,{key:A.id},[en(ne)?(f(),g("span",Mm)):H("",!0),i("div",{class:$e(["editor-tab-item",{"is-active":A.id===e.activeTabId,"is-dragging":l(yt).active&&l(yt).tabId===A.id}]),role:"button",tabindex:"0",onClick:fe=>ia(A.id),onPointerdown:fe=>na(fe,A),onContextmenu:st(fe=>p("contextmenu-tab",{event:fe,tabId:A.id,groupId:e.groupId}),["prevent","stop"]),onKeydown:fe=>un(fe,A.id)},[i("span",Wm,d(C(A.name)),1),i("span",Um,d(A.name),1),i("span",jm,[A.isDirty?(f(),g("span",{key:0,class:"dirty-dot",title:l(s)("tabUnsavedTitle")},null,8,Bm)):H("",!0),i("m3e-icon-button",{class:"tab-close-btn",variant:"standard",width:"narrow",size:"extra-small",title:l(s)("tabCloseTitle"),onClick:st(fe=>p("close-tab",A.id),["stop"])},[...b[12]||(b[12]=[i("span",{class:"material-symbols-rounded"},"close",-1)])],8,Hm)])],42,Fm)],64))),128)),en(e.tabs.length)?(f(),g("span",Gm)):H("",!0)],40,Dm),Ji.value?(f(),g("m3e-icon-button",{key:1,class:"tabs-scroll-btn",variant:"standard",width:"narrow",size:"extra-small",disabled:!tt.value,title:l(s)("tabScrollRight"),onClick:b[1]||(b[1]=A=>fi(1))},[...b[13]||(b[13]=[i("span",{class:"material-symbols-rounded"},"keyboard_double_arrow_right",-1)])],8,Vm)):H("",!0),Y.value?(f(),g("m3e-icon-button",{key:2,class:$e(["group-split-btn",{"is-unfocused":!e.focused}]),variant:"standard",width:"narrow",size:"extra-small",title:te.value.title,onClick:b[2]||(b[2]=A=>p("split-group",te.value.orientation,te.value.position))},[(f(),g("span",{key:te.value.icon,class:"material-symbols-rounded split-icon"},d(te.value.icon),1))],10,Km)):H("",!0)],32)):H("",!0),Ue(Ni,{name:"drop-preview"},{default:hn(()=>[Zi.value?(f(),g("div",{key:0,class:$e(["tab-drop-edge",`edge-${Zi.value}`]),style:nn(ei.value),"aria-hidden":"true"},null,6)):H("",!0)]),_:1}),(f(),ot(ps,{to:"body"},[l(yt).active&&l(yt).fromGroupId===e.groupId?(f(),g("div",{key:0,class:"tab-drag-ghost",style:nn({left:`${l(yt).x+14}px`,top:`${l(yt).y+14}px`})},d(l(yt).label),5)):H("",!0)])),v.value?(f(),g("div",Ym,[i("div",{class:$e(["editor-focus-ring",{"is-visible":e.focused}]),"aria-hidden":"true"},null,2),In.value?(f(),g("div",Jm,[i("div",Xm,[i("m3e-search-bar",Zm,[b[15]||(b[15]=i("span",{slot:"leading",class:"material-symbols-rounded"},"search",-1)),zt(i("input",{slot:"input",ref_key:"findInputRef",ref:Pn,"onUpdate:modelValue":b[5]||(b[5]=A=>St.value=A),placeholder:l(s)("findPlaceholder"),onKeydown:[Jt(st(Yn,["prevent"]),["enter"]),Jt(an,["esc"])],onBlur:ys},null,40,ef),[[on,St.value]])]),St.value?(f(),g("m3e-badge",tf,d(Ft.value.length>0?Jo.value+"/"+Ft.value.length:l(s)("noMatches")),1)):H("",!0),i("m3e-icon-button",{size:"extra-small",title:l(s)("findPrevTitle"),onClick:bs},[...b[16]||(b[16]=[i("span",{class:"material-symbols-rounded"},"keyboard_arrow_up",-1)])],8,nf),i("m3e-icon-button",{size:"extra-small",title:l(s)("findNextTitle"),onClick:Yn},[...b[17]||(b[17]=[i("span",{class:"material-symbols-rounded"},"keyboard_arrow_down",-1)])],8,sf),i("m3e-icon-button",{size:"extra-small",title:l(s)("closeTitle"),onClick:an},[...b[18]||(b[18]=[i("span",{class:"material-symbols-rounded"},"close",-1)])],8,of)]),jt.value?(f(),g("div",af,[i("m3e-search-bar",rf,[b[19]||(b[19]=i("span",{slot:"leading",class:"material-symbols-rounded"},"find_replace",-1)),zt(i("input",{slot:"input","onUpdate:modelValue":b[6]||(b[6]=A=>Sn.value=A),placeholder:l(s)("replacePlaceholder"),onKeydown:[Jt(st(Bi,["prevent"]),["enter"]),Jt(an,["esc"])],onBlur:ys},null,40,lf),[[on,Sn.value]])]),i("m3e-button",{class:"replace-btn",variant:"tonal",size:"extra-small",disabled:k.value,title:`${l(s)("runCode")} (Ctrl+Enter)`,onClick:Bi},[i("span",uf,d(k.value?"sync":"check"),1),ge(" "+d(l(s)("replaceBtn")),1)],8,cf),i("m3e-button",{class:"replace-btn",variant:"text",size:"extra-small",disabled:k.value,title:`${l(s)("runCode")} (Ctrl+Enter)`,onClick:_s},[i("span",pf,d(k.value?"sync":"done_all"),1),ge(" "+d(l(s)("replaceAllBtn")),1)],8,df)])):H("",!0),St.value&&Hi.value.count>0?(f(),g("div",mf,[i("span",ff,d(l(o)("otherFilesMatches",{count:Hi.value.count})),1),i("m3e-button",{size:"extra-small",variant:"text",disabled:!Hi.value.first,onClick:Zo},[b[20]||(b[20]=i("span",{slot:"icon",class:"material-symbols-rounded"},"arrow_forward",-1)),ge(" "+d(l(s)("jump")),1)],8,hf)])):H("",!0)])):H("",!0),i("div",{class:$e(["editor-workspace-body",`theme-${e.codeTheme||e.config.codeTheme||"github-dark"}`]),onContextmenu:b[10]||(b[10]=st(A=>p("contextmenu-editor",A),["prevent"]))},[i("div",{ref_key:"lineNumbersRef",ref:m,class:$e(["line-numbers-column",`theme-${e.codeTheme||e.config.codeTheme||"github-dark"}`]),style:nn({fontSize:`${e.config.fontSize||15}px`,width:ae.value})},[(f(!0),g(he,null,Le(E.value,A=>(f(),g("div",{key:A,class:$e(["line-num",{"active-line-num":A===z.value,"matched-line-num":ee.value.has(A)&&A!==no.value,"current-matched-line-num":A===no.value,"line-has-error":Qi.value.get(A)==="error","line-has-warning":Qi.value.get(A)==="warning"}]),title:ea(A)||void 0,onMousedown:ne=>U(ne,A)},d(A),43,gf))),128))],6),i("div",vf,[i("pre",{ref_key:"codeHighlightRef",ref:y,class:"code-highlight-overlay","aria-hidden":"true",style:nn({fontSize:`${e.config.fontSize||15}px`,tabSize:e.config.tabSize||4})},[i("code",{class:"hljs",innerHTML:w.value},null,8,yf)],4),i("pre",{ref_key:"warningRef",ref:mi,class:"warning-overlay","aria-hidden":"true",style:nn({fontSize:`${e.config.fontSize||15}px`,tabSize:e.config.tabSize||4})},[i("code",{innerHTML:Is.value},null,8,bf)],4),i("textarea",{ref_key:"textareaRef",ref:u,value:v.value.content,wrap:"off",class:"code-textarea",style:nn({fontSize:`${e.config.fontSize||15}px`,tabSize:e.config.tabSize||4}),spellcheck:"false",autocomplete:"off",autocorrect:"off",autocapitalize:"off",onInput:P,onKeydown:ct,onScroll:Ke,onWheel:Mt,onClick:Te,onKeyup:Te,onBlur:Fe,onMousemove:Ve,onMouseleave:Ee},null,44,_f),Ue(lc,{visible:j.value.visible,syntax:j.value.syntax,description:j.value.description,x:j.value.x,y:j.value.y,"font-size":((O=e.config)==null?void 0:O.fontSize)||15},null,8,["visible","syntax","description","x","y","font-size"]),X.value&&D.value.length>0?(f(),g("div",{key:0,class:"completion-popup",style:nn({left:`${_.value.left}px`,top:`${_.value.top}px`}),onMousedown:b[7]||(b[7]=st(()=>{},["prevent"]))},[i("div",{ref_key:"completionListRef",ref:R,class:"completion-list"},[(f(!0),g(he,null,Le(D.value,(A,ne)=>(f(),g("div",{key:A.label+ne,class:$e(["completion-item",{"is-active":ne===be.value}]),ref_for:!0,ref:fe=>Ce(fe,ne),onMouseenter:fe=>be.value=ne,onMousedown:st(fe=>{be.value=ne,M()},["prevent","stop"]),title:A.usage||A.detail},[i("span",wf,d(eo(A.kind)),1),i("span",kf,d(A.label),1),i("span",Tf,d(A.detail),1)],42,xf))),128))],512),i("div",Ef,[b[21]||(b[21]=i("kbd",null,"Enter",-1)),i("span",null,d(l(s)("completionConfirm")),1),b[22]||(b[22]=i("span",{class:"footer-sep"},"·",-1)),b[23]||(b[23]=i("kbd",null,"Ctrl+Space",-1)),i("span",null,d(l(s)("completionInvoke")),1)])],36)):H("",!0),i("div",{ref_key:"vScrollbarRef",ref:ce,class:"custom-scrollbar vertical",onPointerdown:b[8]||(b[8]=A=>Je(A,"vertical"))},[i("div",{ref_key:"vScrollThumbRef",ref:we,class:"custom-scrollbar-thumb"},null,512)],544),i("div",{ref_key:"hScrollbarRef",ref:me,class:"custom-scrollbar horizontal",onPointerdown:b[9]||(b[9]=A=>Je(A,"horizontal"))},[i("div",{ref_key:"hScrollThumbRef",ref:ie,class:"custom-scrollbar-thumb"},null,512)],544)])],34)])):(f(),g("div",{key:1,class:"empty-editor-view",onContextmenu:b[4]||(b[4]=st(A=>p("contextmenu-editor",A),["prevent"]))},[i("div",Qm,[b[14]||(b[14]=i("span",{class:"material-symbols-rounded empty-editor-icon"},"code",-1)),i("h2",null,d(l(s)("welcomeTitle")),1),i("p",null,d(l(s)("welcomeSubtitle")),1)])],32))],8,Om)}}}),Sf=gt(If,[["__scopeId","data-v-988c70a8"]]),Pf={class:"editor-group-surface"},Cf={key:0,class:"detached-group-empty"},$f={key:1,class:"detached-group-placeholder"},qf=vt({__name:"EditorGroupPane",props:{group:{}},setup(e){const t=e,{t:n}=It(),s=kl("editorCtx"),o=$(null),a=$(null),p=$({horizontal:"after",vertical:"after"}),u=W(()=>t.group.tabIds.map(S=>s.openTabs.find(C=>C.id===S)).filter(Boolean)),m=W(()=>t.group.activeTabId),y=W(()=>s.focusedArea==="editor"&&s.activeGroupId===t.group.id),k=W(()=>{var S;return((S=s.groups[s.groups.length-1])==null?void 0:S.id)===t.group.id}),z=W(()=>s.detachedGroupIds.includes(t.group.id)),L=W(()=>!z.value||s.config.detachedKeepLayout?!1:s.groups.every(S=>S.id===t.group.id||s.detachedGroupIds.includes(S.id)));let v=null;const G=S=>{v&&v!==t.group.id&&(s.actions.unregisterEditor(v),v=null),S&&(s.actions.registerEditor(t.group.id,S),v=t.group.id)};qe([o,()=>t.group.id],([S])=>G(S),{immediate:!0}),yn(()=>s.actions.unregisterEditor(v||t.group.id));const Y=()=>{y.value||s.actions.setActiveGroup(t.group.id)},te=()=>{const S=a.value;if(!S)return;let C="after",w="after",E=!1,ae=!1,ee=S.parentElement;for(;ee&&!(E&&ae);){if(ee.classList.contains("editor-layout-split")){const ce=ee.classList.contains("is-vertical"),we=ee.querySelector(":scope > .pane-end"),me=!!we&&we.contains(S);ce&&!ae?(w=me?"before":"after",ae=!0):!ce&&!E&&(C=me?"before":"after",E=!0)}ee=ee.parentElement}p.value={horizontal:C,vertical:w}};return Kt(()=>dt(te)),qe(()=>s.layout,()=>dt(te),{deep:!0}),(S,C)=>(f(),g("div",{ref_key:"wrapRef",ref:a,class:"editor-group-wrap",onPointerdownCapture:Y,onFocusin:Y},[i("m3e-content-pane",Pf,[L.value?(f(),g("div",Cf,[C[16]||(C[16]=i("span",{class:"material-symbols-rounded empty-group-icon"},"code",-1)),i("h2",null,d(l(n)("welcomeTitle")),1),i("p",null,d(l(n)("welcomeSubtitle")),1)])):z.value?(f(),g("div",$f,[C[17]||(C[17]=i("span",{class:"material-symbols-rounded detached-group-icon"},"open_in_new",-1)),i("h2",null,d(l(n)("groupDetachedTitle")),1),i("p",null,d(l(n)("groupDetachedText")),1),i("m3e-button",{variant:"tonal",size:"small",onClick:C[0]||(C[0]=w=>l(s).actions.reattachGroup(e.group.id))},d(l(n)("reattachGroup")),1)])):(f(),ot(Sf,{key:2,ref_key:"editorRef",ref:o,"group-id":e.group.id,tabs:u.value,"active-tab-id":m.value,focused:y.value,onFocusin:Y,"show-split":k.value,"split-horizontal":p.value.horizontal,"split-vertical":p.value.vertical,config:l(s).config,"workspace-files":l(s).workspaceItems,"code-theme":l(s).codeTheme,"initial-cursors":l(s).sessionCursors,command:l(s).editorCommand,"command-active":l(s).activeGroupId===e.group.id,onSelectTab:C[1]||(C[1]=w=>l(s).actions.selectTab(e.group.id,w)),onCloseTab:C[2]||(C[2]=w=>l(s).actions.closeTab(w,e.group.id)),onSplitGroup:C[3]||(C[3]=(w,E)=>l(s).actions.splitGroupAt(e.group.id,w,E)),onContextmenuTab:C[4]||(C[4]=w=>l(s).actions.contextmenuTab(w)),onContextmenuTabbar:C[5]||(C[5]=w=>l(s).actions.contextmenuTabBar(w)),onTabDrop:C[6]||(C[6]=w=>l(s).actions.dropTab(w)),onContentChange:C[7]||(C[7]=(w,E)=>l(s).actions.contentChange(w,E)),onSaveTab:C[8]||(C[8]=w=>l(s).actions.saveTab(w)),onCursorChange:C[9]||(C[9]=w=>l(s).actions.cursorChange(w)),onAddConsoleOutput:C[10]||(C[10]=w=>l(s).actions.addConsoleOutput(w)),onContextmenuEditor:C[11]||(C[11]=w=>l(s).actions.contextmenuEditor(w)),onJumpToFile:C[12]||(C[12]=w=>l(s).actions.jumpToFile(w)),onShowToast:C[13]||(C[13]=w=>l(s).actions.showToast(w)),onUndoState:C[14]||(C[14]=w=>l(s).actions.undoState(e.group.id,w)),onCopyResult:C[15]||(C[15]=w=>l(s).actions.copyResult(w))},null,8,["group-id","tabs","active-tab-id","focused","show-split","split-horizontal","split-vertical","config","workspace-files","code-theme","initial-cursors","command","command-active"]))])],544))}}),Rf=gt(qf,[["__scopeId","data-v-b03ce886"]]),Lf={key:1,class:"editor-layout-leaf"},Af={key:1,class:"editor-layout-missing"},zf=vt({name:"EditorLayoutNode",__name:"EditorLayoutNode",props:{node:{}},setup(e){const t=e,{t:n}=It(),s=kl("editorCtx"),o=W(()=>t.node.type==="leaf"?s.groups.find(a=>a.id===t.node.groupId):null);return(a,p)=>{const u=wl("EditorLayoutNode",!0);return e.node.type==="split"?(f(),ot(Ro,{key:0,class:"editor-layout-split",orientation:e.node.orientation,value:e.node.ratio,min:0,max:100,"onUpdate:value":p[0]||(p[0]=m=>l(s).actions.setRatio(e.node.id,m)),onCollapse:p[1]||(p[1]=m=>l(s).actions.collapseSplit(e.node.id,m))},{default:hn(()=>[Ue(u,{node:e.node.first},null,8,["node"]),Ue(u,{node:e.node.second},null,8,["node"])]),_:1},8,["orientation","value"])):(f(),g("div",Lf,[o.value?(f(),ot(Rf,{key:0,group:o.value},null,8,["group"])):(f(),g("div",Af,d(l(n)("editorGroupUnavailable")),1))]))}}}),Of=gt(zf,[["__scopeId","data-v-49c26035"]]),Ra=e=>{const t=e.text||"";return e.type==="error"||e.type==="stderr"||t.includes("[ERROR]")||t.includes("Error:")||t.includes("Traceback")?"log-error":e.type==="warning"||t.includes("[WARN]")||t.includes("Warning:")?"log-warning":e.type==="system"||e.type==="info"||t.includes("[INFO]")||t.startsWith("▶")?"log-system":e.type==="input"?"log-input":"log-stdout"},La=e=>!!e.collapsible,cc=e=>!!e.image,Qr=new Map,Yr=()=>({input:$(""),history:$([]),historyIndex:$(-1),pendingLines:$([]),suiteOpen:$(!1)}),Nf=e=>{if(!e)return Yr();const t=Qr.get(e);if(t)return t;const n=Yr();return Qr.set(e,n),n},Df=e=>{let t=0,n=null,s=null;for(let o=0;o<e.length;o++){const a=e[o];if(n){e.startsWith(n,o)&&(o+=n.length-1,n=null);continue}if(s){a==="\\"?o++:a===s&&(s=null);continue}if(a==="#"){const p=e.indexOf(`
`,o);if(p===-1)break;o=p;continue}if(a==='"'||a==="'"){const p=a.repeat(3);if(e.startsWith(p,o)){n=p,o+=2;continue}s=a;continue}a==="("||a==="["||a==="{"?t++:(a===")"||a==="]"||a==="}")&&(t=Math.max(0,t-1))}return{depth:t,tripleQuote:n}},Mf=e=>/\\\s*$/.test(e),Ff=e=>{let t=null,n=e;for(let s=0;s<e.length;s++){const o=e[s];if(t){o==="\\"?s++:o===t&&(t=null);continue}if(o==='"'||o==="'"){t=o;continue}if(o==="#"){n=e.slice(0,s);break}}return n.trim().endsWith(":")},Jr=(e,t)=>{const{depth:n,tripleQuote:s}=Df(e);return n>0||!!s||Mf(e)||t},Wf=()=>{const e=document.activeElement;if((e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement)&&(e.selectionStart??0)!==(e.selectionEnd??0))return!0;const t=window.getSelection();return!!t&&t.rangeCount>0&&!t.isCollapsed},uc=e=>{const{input:t,history:n,historyIndex:s,pendingLines:o,suiteOpen:a}=Nf(e.stateKey),p=W(()=>o.value.length>0),u=W(()=>p.value?"...":">>>"),m=W(()=>nt.isRunning.value),y=C=>{n.value.push(C),s.value=n.value.length},k=()=>{o.value=[],a.value=!1},z=async(C,w=!0)=>{var E;await nt.runREPL(C,e.onOutput,(E=e.demoMode)==null?void 0:E.call(e),{echo:w})},L=async()=>{const C=o.value.join(`
`);k(),t.value="",y(C),await z(C,!1)},v=async()=>{var w;const C=t.value;if((w=e.onIntercept)!=null&&w.call(e,C)){t.value="",C&&y(C);return}if(o.value.length===0&&!C.trim()){t.value="";return}if(nt.isRunning.value){e.onLog("system",Ne("replBusyKeepInput"));return}if(o.value.length>0){if(!C.trim()){await L();return}o.value.push(C),t.value="";const E=o.value.join(`
`);if(e.onLog("input",`... ${C}`),Jr(E,a.value))return;k(),y(E),await z(E,!1);return}if(t.value="",C.includes(`
`)){y(C),await z(C);return}if(a.value=Ff(C),a.value||Jr(C,!1)){o.value=[C],e.onLog("input",`>>> ${C}`);return}y(C),await z(C)};return{input:t,prompt:u,isContinuation:p,running:m,submit:v,handleEnter:C=>{C.isComposing||v()},handleKeyDown:C=>{var E;if(C.isComposing)return;const w=C.ctrlKey&&!C.altKey&&!C.metaKey;if(w&&(C.key==="c"||C.key==="C")){if(Wf())return;C.preventDefault(),t.value="",k(),e.onLog("input","^C"),nt.isRunning.value&&nt.capabilities.value.interrupt!=="none"&&(e.onLog("system",Ne("replStopping")),nt.stop());return}if(w&&(C.key==="l"||C.key==="L")){C.preventDefault(),(E=e.onClear)==null||E.call(e);return}if(C.key==="Escape"){if(o.value.length>0)k();else if(t.value)t.value="";else return;C.preventDefault();return}C.key==="ArrowUp"?(C.preventDefault(),s.value>0&&(s.value--,t.value=n.value[s.value]||"")):C.key==="ArrowDown"&&(C.preventDefault(),s.value<n.value.length-1?(s.value++,t.value=n.value[s.value]||""):(s.value=n.value.length,t.value=""))},handleInput:()=>{s.value=n.value.length},handlePaste:C=>{var E;const w=(E=C.clipboardData)==null?void 0:E.getData("text");w&&w.includes(`
`)&&(C.preventDefault(),t.value=w.replace(/\r\n/g,`
`),v())}}},Uf={class:"terminal-header"},jf={class:"terminal-tabs",role:"tablist"},Bf=["aria-selected"],Hf={key:0,class:"logs-count"},Gf=["aria-selected"],Vf={key:0,class:"logs-count"},Kf={class:"terminal-actions"},Qf=["title"],Yf=["onClick"],Jf={slot:"icon",class:"material-symbols-rounded"},Xf={key:0,class:"log-text"},Zf=["src","title","onClick"],eh={key:0,class:"terminal-input-tail"},th={key:1,class:"terminal-input-prompt"},nh=["placeholder"],ih=["title"],sh={key:0,class:"problems-body"},oh={key:0,class:"problems-list problems-empty-list"},ah={class:"problem-empty-item"},rh={key:1,class:"problems-list"},lh={class:"problem-group-title"},ch=["title"],uh={class:"problem-group-count"},dh={slot:"items",class:"problem-items"},ph=["title","onClick"],mh={class:"problem-msg"},fh={slot:"trailing",class:"problem-loc"},hh=["open"],gh={slot:"header",class:"m3e-dialog-title-row"},vh={class:"m3e-dialog-title"},yh={key:0,class:"chart-preview-stage"},bh=["src"],_h={slot:"actions",class:"chart-preview-actions"},xh=vt({__name:"TerminalPanel",props:{outputs:{},codeTheme:{},demoMode:{type:Boolean}},emits:["clear","contextmenu-terminal","add-console-output","add-log"],setup(e,{emit:t}){const n=e,s=t,{t:o,tf:a}=It(),p=$("output");qe(()=>Ut.problemsSeq,()=>{p.value="problems"});const u=W(()=>nd.value.map(N=>({...N,items:N.list.filter(B=>B.severity==="error"||B.severity==="warning")})).filter(N=>N.items.length>0)),m=$(null),y=$(null),k=$(null),z=()=>nt.awaitingInput.value&&nt.capabilities.value.stdin,L=W(()=>nt.capabilities.value.images),v=(N,B)=>{const oe={id:Be(),type:N,text:B,timestamp:new Date().toLocaleTimeString()};s("add-console-output",oe),s("add-log",oe)},{input:G,prompt:Y,handleEnter:te,handleKeyDown:S,handleInput:C,handlePaste:w}=uc({onLog:v,onOutput:N=>s("add-console-output",N),onIntercept:N=>z()?(nt.submitRunInput(N),!0):!1,onClear:()=>{He.value=!1,s("clear")},demoMode:()=>n.demoMode,stateKey:"output-terminal"}),E=W(()=>Al(n.outputs)),ae=W(()=>{const N=E.value[E.value.length-1];return N!=null&&N.open&&z()?N:null}),ee=W(()=>ae.value?E.value.slice(0,-1):E.value),ce=W(()=>E.value.length),we=W(()=>ae.value?o("replFeedingPlaceholder"):nt.isRunning.value?o("replRunningPlaceholder"):""),me=$(null),ie=$(new Set),pe=N=>{ie.value.has(N)?ie.value.delete(N):ie.value.add(N)},He=$(!1),je=()=>{const N=sn(me.value);N&&(He.value=N.scrollHeight-N.scrollTop-N.clientHeight>=40)},Je=()=>{if(He.value)return;const N=sn(me.value);N&&(N.scrollTop=N.scrollHeight)},Ke=()=>{var B;He.value=!1;const N=sn(me.value);N&&(N.scrollTop=N.scrollHeight),(B=y.value)==null||B.focus({preventScroll:!0})},Te=()=>{dt(()=>{const N=sn(me.value),B=k.value;if(!N||!B)return;const oe=B.getBoundingClientRect().bottom-N.getBoundingClientRect().bottom;oe<=0||(N.scrollTop+=oe,He.value=!1)})},Z=()=>{C(),Te()},V=N=>{var oe;if(N.button!==0)return;const B=N.target;B!=null&&B.closest("button, a, input, pre, img, .log-text, .terminal-img, .log-toggle")||(oe=y.value)==null||oe.focus({preventScroll:!0})};qe(()=>n.outputs.length,()=>{dt(Je)});let Q=null,le=null;return Kt(()=>{le=Mi(me.value,N=>{Q=xl(me.value,je),N.scrollTop=N.scrollHeight})}),Oa(()=>{le==null||le(),le=null,Q==null||Q(),Q=null}),(N,B)=>(f(),g("div",{class:"terminal-panel",onContextmenu:B[10]||(B[10]=st(oe=>s("contextmenu-terminal",oe),["prevent"])),onClick:V},[i("div",Uf,[i("div",jf,[i("button",{type:"button",class:$e(["terminal-tab",{"is-active":p.value==="output"}]),role:"tab","aria-selected":p.value==="output",onClick:B[0]||(B[0]=oe=>p.value="output")},[B[11]||(B[11]=i("span",{class:"material-symbols-rounded tab-icon"},"terminal",-1)),i("span",null,d(l(o)("outputTerminalTitle")),1),ce.value>0?(f(),g("span",Hf,d(ce.value),1)):H("",!0)],10,Bf),i("button",{type:"button",class:$e(["terminal-tab",{"is-active":p.value==="problems"}]),role:"tab","aria-selected":p.value==="problems",onClick:B[1]||(B[1]=oe=>p.value="problems")},[B[12]||(B[12]=i("span",{class:"material-symbols-rounded tab-icon"},"error",-1)),i("span",null,d(l(o)("diagnosticsProblems")),1),l(oi).total>0?(f(),g("span",Vf,d(l(oi).total),1)):H("",!0)],10,Gf)]),i("div",Kf,[p.value==="output"?(f(),g("m3e-icon-button",{key:0,size:"extra-small",title:l(o)("clearTerminal"),onClick:B[2]||(B[2]=oe=>s("clear"))},[...B[13]||(B[13]=[i("span",{class:"material-symbols-rounded"},"clear_all",-1)])],8,Qf)):H("",!0)])]),zt(i("div",{class:$e(["terminal-card",`theme-${n.codeTheme||"github-dark"}`])},[i("m3e-content-pane",{ref_key:"terminalContainerRef",ref:me,class:$e(["terminal-logs-body",`theme-${n.codeTheme||"github-dark"}`])},[(f(!0),g(he,null,Le(ee.value,oe=>(f(),g(he,{key:oe.key},[l(La)(oe.out)?(f(),g("div",{key:0,class:$e(["log-line log-collapsible",l(Ra)(oe.out)])},[i("m3e-button",{class:"log-toggle",variant:"text",size:"extra-small",onClick:Me=>pe(oe.out.id)},[i("span",Jf,d(ie.value.has(oe.out.id)?"expand_less":"expand_more"),1),ge(" "+d(ie.value.has(oe.out.id)?l(o)("tracebackCollapse"):l(o)("tracebackExpand")),1)],8,Yf),zt(i("pre",{class:"log-text"},d(l(Po)(oe)),513),[[Di,ie.value.has(oe.out.id)]])],2)):(f(),g("div",{key:1,class:$e(["log-line",l(Ra)(oe.out)])},[!l(cc)(oe.out)||!L.value?(f(),g("pre",Xf,d(l(Po)(oe)),1)):(f(),g("img",{key:1,class:"terminal-img",src:oe.out.image,alt:"matplotlib chart",title:l(o)("chartPreviewOpen"),onClick:Me=>m.value=oe.out.image},null,8,Zf))],2))],64))),128)),i("div",{ref_key:"inputRowRef",ref:k,class:"log-line terminal-input-line"},[ae.value?(f(),g("span",eh,d(l(Po)(ae.value)),1)):(f(),g("span",th,d(l(Y)),1)),zt(i("input",{ref_key:"inputRef",ref:y,"onUpdate:modelValue":B[3]||(B[3]=oe=>Tl(G)?G.value=oe:null),class:"terminal-input",type:"text",placeholder:we.value,autocomplete:"off",autocapitalize:"off",spellcheck:"false",onKeydown:[B[4]||(B[4]=Jt(st((...oe)=>l(te)&&l(te)(...oe),["prevent"]),["enter"])),B[5]||(B[5]=(...oe)=>l(S)&&l(S)(...oe))],onFocus:Te,onInput:Z,onPaste:B[6]||(B[6]=(...oe)=>l(w)&&l(w)(...oe))},null,40,nh),[[on,l(G)]])],512)],2),He.value?(f(),g("button",{key:0,type:"button",class:"terminal-jump-latest",title:l(o)("scrollToLatest"),onClick:Ke},[...B[14]||(B[14]=[i("span",{class:"material-symbols-rounded"},"arrow_downward",-1)])],8,ih)):H("",!0)],2),[[Di,p.value==="output"]]),p.value==="problems"?(f(),g("div",sh,[u.value.length===0?(f(),g("m3e-action-list",oh,[i("m3e-list-item",ah,[B[15]||(B[15]=i("span",{slot:"leading",class:"material-symbols-rounded"},"check_circle",-1)),i("span",null,d(l(o)("diagnosticsNoProblems")),1)])])):(f(),g("m3e-action-list",rh,[(f(!0),g(he,null,Le(u.value,oe=>(f(),g("m3e-expandable-list-item",{key:oe.tabId,class:"problem-file-group",open:""},[B[16]||(B[16]=i("span",{slot:"leading",class:"material-symbols-rounded"},"description",-1)),i("div",lh,[i("span",{class:"problem-group-name",title:oe.path||oe.name},d(oe.name),9,ch),i("span",uh,d(oe.items.length),1)]),i("div",dh,[(f(!0),g(he,null,Le(oe.items,(Me,de)=>(f(),g("m3e-list-action",{key:`${oe.tabId}-${Me.line}-${Me.col}-${de}`,class:"problem-row",title:Me.message,onClick:re=>l(sd)(oe.tabId,Me.line,Me.col)},[i("span",{slot:"leading",class:$e(["material-symbols-rounded problem-sev",`is-${Me.severity}`])},d(Me.severity==="error"?"error":"warning"),3),i("span",mh,d(Me.message),1),i("span",fh,d(l(a)("diagnosticsLine",{line:Me.line,col:Me.col})),1)],8,ph))),128))])]))),128))]))])):H("",!0),i("m3e-dialog",{class:"chart-preview-dialog",open:!!m.value,onCancel:B[8]||(B[8]=oe=>m.value=null),onClosed:B[9]||(B[9]=oe=>m.value=null)},[i("span",gh,[i("span",vh,d(l(o)("chartPreviewTitle")),1)]),m.value?(f(),g("div",yh,[i("img",{class:"chart-preview",src:m.value,alt:"matplotlib chart"},null,8,bh)])):H("",!0),i("div",_h,[i("m3e-button",{variant:"filled",size:"small",onClick:B[7]||(B[7]=oe=>m.value=null)},d(l(o)("closeTitle")),1)])],40,hh)],32))}}),wh=gt(xh,[["__scopeId","data-v-811abad4"]]),kh={class:"repl-header"},Th={class:"repl-title"},Eh={class:"repl-actions"},Ih={key:0,class:"repl-running"},Sh=["title"],Ph=["title"],Ch={class:"repl-console-main"},$h={key:0,class:"repl-welcome"},qh=["onClick"],Rh={class:"material-symbols-rounded"},Lh=["src","title","onClick"],Ah={class:"prompt-symbol"},zh=["placeholder"],Oh=["title"],Nh=["open"],Dh={slot:"header",class:"m3e-dialog-title-row"},Mh={class:"m3e-dialog-title"},Fh={key:0,class:"chart-preview-stage"},Wh=["src"],Uh={slot:"actions",class:"chart-preview-actions"},jh=vt({__name:"REPLConsole",props:{config:{},logs:{},codeTheme:{}},emits:["add-log","clear-logs","add-console-output","contextmenu-terminal"],setup(e,{emit:t}){const n=e,s=t,{t:o,tf:a}=It(),p=W(()=>{var B;if((B=n.config)!=null&&B.demoMode)return o("replWelcomeDemo");const le=ft.statusLabel.value;if(le&&le!=="Pyodide")return a("replWelcomeLocal",{label:le});const N=nt.pyodideVersion.value;return N?a("replWelcomePyodideVersioned",{version:N}):o("replWelcomePyodide")}),u=$(null),m=$(null),y=$(null),k=$(null),z=W(()=>n.logs||[]),L=$(new Set),v=le=>{L.value.has(le)?L.value.delete(le):L.value.add(le)},G=$(!1),Y=()=>{const le=sn(u.value);le&&(G.value=le.scrollHeight-le.scrollTop-le.clientHeight>=40)},te=()=>{if(G.value)return;const le=sn(u.value);le&&(le.scrollTop=le.scrollHeight)},S=()=>{dt(()=>{const le=sn(u.value),N=y.value;!le||!N||(le.scrollTop+=N.getBoundingClientRect().bottom-le.getBoundingClientRect().bottom)})},C=(le,N)=>{const B={id:Be(),type:le,text:N,timestamp:new Date().toLocaleTimeString()};s("add-log",B),s("add-console-output",B)},w=W(()=>Al(z.value)),{input:E,isContinuation:ae,handleEnter:ee,handleKeyDown:ce,handleInput:we,handlePaste:me}=uc({onLog:C,onOutput:le=>{s("add-log",le),s("add-console-output",le)},onClear:()=>{s("clear-logs"),G.value=!1},demoMode:()=>{var le;return(le=n.config)==null?void 0:le.demoMode},stateKey:"repl"}),ie=W(()=>nt.isRunning.value),pe=W(()=>ie.value&&nt.capabilities.value.interrupt!=="none"),He=W(()=>ie.value?o("replRunningPlaceholder"):ae.value?o("replContinuationPlaceholder"):""),je=()=>{we(),S()},Je=()=>{pe.value&&(C("system",o("replStopping")),nt.stop())},Ke=()=>{var N;G.value=!1;const le=sn(u.value);le&&(le.scrollTop=le.scrollHeight),(N=m.value)==null||N.focus()},Te=le=>{var B,oe;le.target.closest(".repl-log-line")||(((B=window.getSelection())==null?void 0:B.isCollapsed)??!0)&&((oe=m.value)==null||oe.focus())};qe(()=>z.value.length,()=>dt(te));let Z=null,V=null;Kt(()=>{var le;V=Mi(u.value,N=>{Z=xl(u.value,Y),N.scrollTop=N.scrollHeight}),(le=m.value)==null||le.focus()}),Oa(()=>{V==null||V(),V=null,Z==null||Z(),Z=null});const Q=()=>{s("clear-logs"),G.value=!1};return(le,N)=>{var B;return f(),g("div",{class:"repl-console-container",onContextmenu:N[7]||(N[7]=st(oe=>s("contextmenu-terminal",oe),["prevent"]))},[i("div",kh,[i("div",Th,[N[8]||(N[8]=i("span",{class:"material-symbols-rounded"},"terminal",-1)),i("span",null,d(l(o)("replTitle")),1)]),i("div",Eh,[ie.value?(f(),g("span",Ih,[N[9]||(N[9]=i("span",{class:"material-symbols-rounded repl-spinner"},"progress_activity",-1)),ge(" "+d(l(o)("replRunning")),1)])):H("",!0),pe.value?(f(),g("m3e-button",{key:1,variant:"filled",size:"extra-small",title:l(o)("stopCode"),onClick:Je},[N[10]||(N[10]=i("span",{slot:"icon",class:"material-symbols-rounded-fill"},"stop",-1)),ge(" "+d(l(o)("stopCode")),1)],8,Sh)):H("",!0),i("m3e-button",{variant:"tonal",size:"extra-small",title:l(o)("clearTerminalTooltip"),onClick:Q},[N[11]||(N[11]=i("span",{slot:"icon",class:"material-symbols-rounded"},"clear_all",-1)),ge(" "+d(l(o)("clearTerminal")),1)],8,Ph)])]),i("div",Ch,[i("m3e-content-pane",{ref_key:"consoleContainerRef",ref:u,class:$e(["repl-body",`theme-${e.codeTheme||((B=e.config)==null?void 0:B.codeTheme)||"github-dark"}`]),onClick:Te},[z.value.length===0?(f(),g("div",$h,[i("pre",null,d(p.value),1)])):H("",!0),(f(!0),g(he,null,Le(w.value,oe=>(f(),g("div",{key:oe.key,class:$e(["repl-log-line",l(Ra)(oe.out)])},[l(La)(oe.out)?(f(),g("button",{key:0,class:"repl-detail-toggle",type:"button",onClick:Me=>v(oe.out.id)},[i("span",Rh,d(L.value.has(oe.out.id)?"expand_less":"expand_more"),1),i("span",null,d(L.value.has(oe.out.id)?l(o)("tracebackCollapse"):l(o)("tracebackExpand")),1)],8,qh)):H("",!0),l(cc)(oe.out)?(f(),g("img",{key:2,class:"repl-img",src:oe.out.image,title:l(o)("chartPreviewTitle"),alt:"matplotlib chart",onClick:Me=>k.value=oe.out.image??null},null,8,Lh)):zt((f(),g("pre",{key:1},d(l(Po)(oe)),513)),[[Di,!l(La)(oe.out)||L.value.has(oe.out.id)]])],2))),128)),i("div",{ref_key:"promptRowRef",ref:y,class:"repl-inline-prompt"},[i("span",Ah,d(l(ae)?"...":">>>"),1),zt(i("input",{ref_key:"replInputRef",ref:m,"onUpdate:modelValue":N[0]||(N[0]=oe=>Tl(E)?E.value=oe:null),class:"repl-inline-input",type:"text",placeholder:He.value,autocomplete:"off",autocapitalize:"off",spellcheck:"false",onKeydown:[N[1]||(N[1]=Jt(st((...oe)=>l(ee)&&l(ee)(...oe),["prevent"]),["enter"])),N[2]||(N[2]=(...oe)=>l(ce)&&l(ce)(...oe))],onFocus:S,onInput:je,onPaste:N[3]||(N[3]=(...oe)=>l(me)&&l(me)(...oe))},null,40,zh),[[on,l(E)]])],512)],2),G.value?(f(),g("button",{key:0,type:"button",class:"repl-jump-latest",title:l(o)("scrollToLatest"),onClick:Ke},[...N[12]||(N[12]=[i("span",{class:"material-symbols-rounded"},"arrow_downward",-1)])],8,Oh)):H("",!0)]),i("m3e-dialog",{class:"chart-preview-dialog",open:!!k.value,onCancel:N[5]||(N[5]=oe=>k.value=null),onClosed:N[6]||(N[6]=oe=>k.value=null)},[i("span",Dh,[i("span",Mh,d(l(o)("chartPreviewTitle")),1)]),k.value?(f(),g("div",Fh,[i("img",{class:"chart-preview",src:k.value,alt:"matplotlib chart"},null,8,Wh)])):H("",!0),i("div",Uh,[i("m3e-button",{variant:"filled",size:"small",onClick:N[4]||(N[4]=oe=>k.value=null)},d(l(o)("closeTitle")),1)])],40,Nh)],32)}}}),Bh=gt(jh,[["__scopeId","data-v-121c108a"]]),Hh={class:"page-header"},Gh={class:"header-inner"},Vh={class:"header-text-group"},Kh={class:"header-title-text"},Qh={key:0,class:"header-subtitle-text"},Yh=vt({__name:"PageHeader",props:{title:{},subtitle:{}},setup(e){return(t,n)=>(f(),g("header",Hh,[i("div",Gh,[i("div",Vh,[i("h2",Kh,d(e.title),1),e.subtitle?(f(),g("p",Qh,d(e.subtitle),1)):H("",!0)])])]))}}),Ga=gt(Yh,[["__scopeId","data-v-597a1337"]]),Jh={class:"empty-state"},Xh={class:"material-symbols-rounded empty-state-icon"},Zh={class:"empty-state-text"},eg={key:0,class:"empty-state-hint"},tg=vt({__name:"emptyState",props:{icon:{default:"inbox"},text:{},hint:{}},setup(e){return(t,n)=>(f(),g("div",Jh,[i("span",Xh,d(e.icon),1),i("p",Zh,d(e.text),1),e.hint?(f(),g("p",eg,d(e.hint),1)):H("",!0)]))}}),vn=gt(tg,[["__scopeId","data-v-8aa74171"]]),ng={class:"package-manager-container"},ig={class:"install-section"},sg={class:"install-bar-card"},og={class:"input-flex-grow"},ag=["placeholder"],rg=["disabled"],lg=["title"],cg=["title"],ug={key:0,class:"install-error"},dg={class:"pkg-tabs density-3",variant:"primary"},pg={id:"pkg-recent"},mg={key:0,class:"pkg-tab-body"},fg={class:"pkg-tab-summary"},hg={class:"count-tag"},gg={key:0,class:"pkg-loading"},vg={key:0,variant:"segmented"},yg={slot:"supporting-text"},bg={slot:"trailing",class:"item-actions"},_g=["onClick"],xg={id:"pkg-recommended"},wg={key:0,class:"pkg-tab-body"},kg={class:"pkg-tab-summary"},Tg={class:"count-tag"},Eg={key:0,class:"pkg-catalog-hint"},Ig={key:0,class:"pkg-loading"},Sg={key:0,variant:"segmented"},Pg={class:"pkg-name-line"},Cg={key:0,class:"pkg-version"},$g={slot:"supporting-text"},qg={slot:"trailing",class:"item-actions"},Rg={key:0,class:"pkg-ref-tag"},Lg=["disabled","onClick"],Ag=["title"],zg={key:2,class:"pkg-catalog-hint pkg-search-truncated"},Og={id:"pkg-installed"},Ng={key:0,class:"pkg-tab-body"},Dg={class:"pkg-tab-summary"},Mg={slot:"icon",class:"material-symbols-rounded"},Fg={class:"count-tag"},Wg={key:0,class:"pkg-loading"},Ug={key:0,variant:"segmented"},jg={class:"pkg-name-line"},Bg={key:0,class:"pkg-version"},Hg={key:1,class:"pkg-source is-pypi"},Gg={slot:"supporting-text"},Vg={slot:"trailing",class:"item-actions"},Kg=["onClick"],Qg=["open"],Yg={slot:"header",class:"pkg-dialog-title-row"},Jg={class:"pkg-dialog-title"},Xg={class:"pkg-dialog-desc"},Zg={class:"pkg-dialog-desc is-risk"},ev={slot:"actions",class:"pkg-dialog-actions"},va=120,tv=1e3,nv=vt({__name:"PackageManager",props:{workspaceFiles:{}},emits:["add-console-output","show-toast"],setup(e,{emit:t}){const n=e,s=t,{t:o,tf:a,locale:p}=It(),u=$(""),m=$(""),y=$(new Set),k=T=>T.trim().toLowerCase().replace(/[_\s.]+/g,"-"),z=$("pyodide"),L=$(new Set),v=$(new Set),G=async()=>{z.value=await nt.packageStorageEngine(),L.value=new Set(Ys(z.value).map(k))},Y=async()=>{await G(),v.value=new Set(vr(n.workspaceFiles||[]).map(k)),C.value=Fs()},te=$("recent"),S=$(new Set(["recent"]));qe(te,T=>{S.value.add(T)});const C=$(Fs()),w=W(()=>{const T=m.value.trim().toLowerCase();return C.value.filter(R=>!T||R.name.toLowerCase().includes(T)).map(R=>({name:R.name,time:new Date(R.at).toLocaleString()}))});Kt(()=>{Y(),me()}),qe(()=>n.workspaceFiles,()=>{v.value=new Set(vr(n.workspaceFiles||[]).map(k))},{deep:!0});const E={numpy:{zh:"用于多维数组科学计算的基础库。",en:"Fundamental package for scientific computing with multi-dimensional arrays.",category:"数据处理"},pandas:{zh:"用于高性能数据分析和操作的结构（数据框）。",en:"High-performance data analysis and manipulation structures (DataFrames).",category:"数据处理"},polars:{zh:"基于 Rust 的高性能数据框库。",en:"Fast DataFrame library backed by Rust.",category:"数据处理"},pyarrow:{zh:"Apache Arrow 的 Python 绑定。",en:"Python bindings for Apache Arrow.",category:"数据处理"},openpyxl:{zh:"读写 Excel .xlsx 文件。",en:"Read and write Excel .xlsx files.",category:"数据处理"},matplotlib:{zh:"用于创建静态、动画和交互式可视化的综合库。",en:"Comprehensive library for creating static, animated, and interactive visualizations.",category:"绘图"},seaborn:{zh:"基于 matplotlib 的统计绘图库。",en:"Statistical data visualization built on matplotlib.",category:"绘图"},plotly:{zh:"交互式图表库，可导出 HTML。",en:"Interactive graphing library.",category:"绘图"},bokeh:{zh:"浏览器端交互式可视化库。",en:"Interactive visualization for modern browsers.",category:"绘图"},altair:{zh:"声明式统计可视化库。",en:"Declarative statistical visualization.",category:"绘图"},pillow:{zh:"图像处理库（PIL 分支）。",en:"Imaging library (Pillow fork of PIL).",category:"绘图"},imageio:{zh:"读写图像与视频数据。",en:"Read and write image and video data.",category:"绘图"},scipy:{zh:"用于优化、积分、插值、线性代数和统计的算法库。",en:"Algorithms for optimization, integration, interpolation, linear algebra, and statistics.",category:"科学计算"},sympy:{zh:"用于符号数学和计算机代数系统的 Python 库。",en:"Python library for symbolic mathematics and computer algebra systems.",category:"科学计算"},"scikit-learn":{zh:"用于预测数据分析和机器学习的简单高效工具。",en:"Simple and efficient tools for predictive data analysis and machine learning.",category:"科学计算"},statsmodels:{zh:"统计建模与计量经济学工具。",en:"Statistical modeling and econometrics.",category:"科学计算"},networkx:{zh:"图与网络分析。",en:"Graph and network analysis.",category:"科学计算"},"opencv-python":{zh:"计算机视觉库 OpenCV。",en:"OpenCV computer vision bindings.",category:"科学计算"},geopandas:{zh:"地理空间数据框。",en:"Geospatial DataFrame library.",category:"科学计算"},shapely:{zh:"平面几何运算。",en:"Planar geometry operations.",category:"科学计算"},requests:{zh:"常用 HTTP 客户端。",en:"Popular HTTP client.",category:"网络"},httpx:{zh:"支持同步/异步的 HTTP 客户端。",en:"Sync and async HTTP client.",category:"网络"},aiohttp:{zh:"异步 HTTP 客户端与服务端。",en:"Async HTTP client and server.",category:"网络"},fastapi:{zh:"高性能 Web API 框架。",en:"High-performance API framework.",category:"网络"},pydantic:{zh:"数据校验与设置管理。",en:"Data validation and settings management.",category:"网络"},flask:{zh:"轻量 Web 框架。",en:"Lightweight web framework.",category:"网络"},"requests-mock":{zh:"requests 的测试替身，可在离线环境模拟 HTTP 响应。",en:"Mock transport for requests; simulate HTTP responses offline.",category:"网络"},"pyodide-http":{zh:"让 urllib3 / requests 在 Pyodide 里联网的兼容层。",en:"HTTP compatibility layer for urllib3 and requests in Pyodide.",category:"网络"},beautifulsoup4:{zh:"HTML / XML 解析。",en:"HTML and XML parsing.",category:"文本"},lxml:{zh:"高性能 XML / HTML 处理。",en:"High-performance XML and HTML processing.",category:"文本"},nltk:{zh:"自然语言处理工具包。",en:"Natural language toolkit.",category:"文本"},rich:{zh:"终端富文本与表格。",en:"Rich text and tables in the terminal.",category:"文本"},sqlalchemy:{zh:"SQL 工具包与 ORM。",en:"SQL toolkit and ORM.",category:"数据库"},pymongo:{zh:"MongoDB 客户端。",en:"MongoDB driver.",category:"数据库"},pytest:{zh:"测试框架。",en:"Testing framework.",category:"工具"},ipython:{zh:"增强的交互式 Python。",en:"Enhanced interactive Python.",category:"工具"},tqdm:{zh:"进度条。",en:"Progress bars.",category:"工具"}},ae={torch:{zh:"PyTorch 深度学习框架（需要原生库）。",en:"PyTorch deep learning framework (requires native libraries)."},tensorflow:{zh:"TensorFlow 深度学习框架（需要原生库）。",en:"TensorFlow deep learning framework (requires native libraries)."},jax:{zh:"JAX 数值计算框架（需要原生库）。",en:"JAX numerical computing framework (requires native libraries)."},pygame:{zh:"游戏与多媒体库（依赖 SDL 与窗口系统）。",en:"Games and multimedia (requires SDL and a window system)."},psycopg2:{zh:"PostgreSQL 驱动（C 扩展 + 原生 socket）。",en:"PostgreSQL driver (C extension and raw sockets)."},redis:{zh:"Redis 客户端（需要原生 socket）。",en:"Redis client (requires raw sockets)."},numba:{zh:"JIT 编译器（依赖 LLVM）。",en:"JIT compiler (requires LLVM)."},cython:{zh:"C 扩展编译工具链。",en:"C extension build toolchain."},tkinter:{zh:"Tk 图形界面（WASM 里没有窗口系统）。",en:"Tk GUI (no window system in WASM)."},onnxruntime:{zh:"ONNX 推理引擎（需要原生库）。",en:"ONNX inference engine (requires native libraries)."},gdal:{zh:"地理空间数据处理（需要原生库）。",en:"Geospatial data processing (requires native libraries)."},pymysql:{zh:"MySQL 客户端（需要原生 socket）。",en:"MySQL client (requires raw sockets)."}},ee=["numpy","pandas","matplotlib","seaborn","scipy","scikit-learn","sympy","statsmodels","networkx","polars","pyarrow","openpyxl","pillow","plotly","bokeh","altair","imageio","opencv-python","geopandas","requests","httpx","aiohttp","beautifulsoup4","lxml","nltk","sqlalchemy","pymongo","fastapi","pydantic","rich","tqdm","pytest","ipython","requests-mock","flask"],ce=$({}),we=$(!1),me=async()=>{try{const T=await fetch("/Python-You/pyodide/pyodide-lock.json",{cache:"no-cache"});if(T.ok){const R=await T.json();R!=null&&R.packages&&typeof R.packages=="object"&&(ce.value=R.packages)}}catch{}finally{we.value=!0}},ie=W(()=>{const T=new Map,R=F=>{const Ie=k(F.name),Ce=T.get(Ie);Ce&&Ce.name.toLowerCase()===Ie||T.set(Ie,F)};for(const[F,Ie]of Object.entries(ce.value)){const Ce=E[F.toLowerCase()];R({name:F,version:Ie.version,descZh:(Ce==null?void 0:Ce.zh)||a("pkgBuiltinDescription",{version:Ie.version||""}),descEn:(Ce==null?void 0:Ce.en)||o("pkgBuiltinDescriptionNoVersion"),source:"builtin",category:(Ce==null?void 0:Ce.category)||"其他",depends:Ie.depends||[]})}for(const[F,Ie]of Object.entries(E))T.has(k(F))||R({name:F,descZh:Ie.zh,descEn:Ie.en,source:"pypi",category:Ie.category,depends:[]});for(const[F,Ie]of Object.entries(ae))R({name:F,descZh:Ie.zh,descEn:Ie.en,source:"unsupported",category:"不支持",depends:[]});return T}),pe=T=>ie.value.get(k(T)),He=W(()=>ee.map(T=>pe(T)).filter(T=>!!T)),je=T=>L.value.has(k(T));function Je(T){return p.value==="zh"?T.descZh:T.descEn}function Ke(T){const R=m.value.trim().toLowerCase();return R?T.name.toLowerCase().includes(R)||T.descZh.toLowerCase().includes(R)||T.descEn.toLowerCase().includes(R)||(T.category||"").toLowerCase().includes(R):!0}function Te(T){return o(T.source==="builtin"?"pkgSourceBuiltin":T.source==="pypi"?"pkgSourcePypi":"pkgSourceUnsupported")}function Z(T){return T.version?`v${T.version}`:""}const V=$(!1),Q=W(()=>{const T=new Set(C.value.map(R=>k(R.name)));for(const R of v.value)T.add(k(R));return T}),le=T=>Q.value.has(k(T)),N=W(()=>Array.from(L.value).map(T=>pe(T)||{name:T,descZh:`已安装扩展包 '${T}'`,descEn:`Installed extension package '${T}'`,source:"builtin",category:"",depends:[]})),B=W(()=>N.value.filter(T=>Ke(T)&&(V.value||le(T.name)))),oe=W(()=>N.value.filter(T=>Ke(T)&&!le(T.name)).length),Me=W(()=>(m.value.trim()?Array.from(ie.value.values()).filter(Ke).sort((F,Ie)=>F.name.localeCompare(Ie.name)).slice(0,va):He.value).filter(F=>!je(F.name))),de=W(()=>m.value.trim()?Array.from(ie.value.values()).filter(T=>Ke(T)&&!je(T.name)).length>va:!1),re=$(""),K=$(null),U=T=>{var Ie;const R=T.trim(),F=k(R);if(!(!F||y.value.has(F))){if(((Ie=pe(F))==null?void 0:Ie.source)==="unsupported"){s("show-toast",o("pkgUnsupportedHint"));return}K.value=R}},se=W(()=>{var R;const T=K.value||"";return ft.supported&&ft.enabled&&ft.versions.value.length>0?a("pkgConfirmTargetLocal",{name:T}):((R=pe(T))==null?void 0:R.source)==="pypi"?a("pkgConfirmTargetPypi",{name:T}):a("pkgConfirmTargetWasm",{name:T})}),ke=async()=>{const T=K.value;K.value=null,T&&await Ae(T)},Ae=async T=>{var Se;const R=T.trim(),F=k(R);if(!F||y.value.has(F))return;if(((Se=pe(F))==null?void 0:Se.source)==="unsupported"){s("show-toast",o("pkgUnsupportedHint"));return}re.value="",y.value.add(F);const Ie=`install-pkg-${F}`;fn(Ie,a("statusInstallingPkg",{name:R}));const Ce=await nt.loadPackage(R,Fe=>{s("add-console-output",Fe)},Fe=>{js(Ie,{progress:Fe})});if(Gt(Ie,Ce?"done":"failed"),Ce)z.value=await nt.packageStorageEngine(),L.value=new Set(Ea(F,z.value).map(k)),gr(F),C.value=Fs(),u.value="";else{const Fe=a("pkgInstallFailedMsg",{name:F});re.value=Fe,s("show-toast",Fe),u.value=""}y.value.delete(F)},et=$(!1);let lt=0,ct=null;const P=()=>{ct!==null&&(clearTimeout(ct),ct=null),lt=Date.now(),et.value=!0},D=()=>{const T=Math.max(0,tv-(Date.now()-lt));if(T===0){et.value=!1;return}ct!==null&&clearTimeout(ct),ct=setTimeout(()=>{et.value=!1,ct=null},T)},be=async()=>{const T="scan-packages";fn(T,o("statusScanningPackages")),P();try{const R=await nt.scanInstalledPackages();if(!R){s("show-toast",o("scanPackagesUnsupported"));return}z.value="native",L.value=new Set([...L.value,...Array.from(R).map(k)]),Ma(Array.from(L.value),z.value),s("show-toast",a("scanPackagesDone",{count:String(R.size)}))}finally{D(),Gt(T)}},X=async()=>{const T=await _e.pickFile([{name:o("pythonInstallerFilter"),extensions:["whl","gz","zip","tar"]}]);if(!T)return;const R=T.split(/[\\/]/).pop()||T,F=`install-file-${R}`;fn(F,a("statusInstallingPkg",{name:R}));const Ie=await nt.installPackageFile(T,R,Ce=>{s("add-console-output",Ce)},Ce=>{js(F,{progress:Ce})});if(Gt(F,Ie?"done":"failed"),Ie){const Ce=k(R.replace(/\.(whl|tar\.gz|zip)$/i,"").split("-")[0]);Ce&&(z.value=await nt.packageStorageEngine(),L.value=new Set(Ea(Ce,z.value).map(k)),gr(Ce),C.value=Fs()),s("show-toast",a("importPkgInstalled",{name:R}))}else s("show-toast",a("pkgInstallFailedMsg",{name:R}))},_=async T=>{const R=T.trim();if(!R)return;z.value=await nt.packageStorageEngine();const F=`uninstall-pkg-${R}`;fn(F,a("statusUninstallingPkg",{name:R}));const Ie=await nt.uninstallPackage(R,Ce=>{s("add-console-output",Ce)},Ce=>{js(F,{progress:Ce})});if(Gt(F,Ie==="failed"?"failed":"done"),Ie==="failed"){s("show-toast",a("pkgUninstallFailedMsg",{name:R}));return}L.value=new Set(Zu(k(R),z.value).map(k)),s("show-toast",Ie==="done"?a("pkgUninstalledReal",{name:R}):a("pkgUninstalledListOnlyToast",{name:R}))};return(T,R)=>(f(),g("m3e-content-pane",ng,[Ue(Ga,{title:l(o)("pkgTitle"),subtitle:l(o)("pkgSubtitle")},null,8,["title","subtitle"]),i("div",ig,[i("div",sg,[i("div",og,[i("m3e-search-bar",{clearable:"",onClear:R[3]||(R[3]=F=>{u.value="",m.value=""})},[R[12]||(R[12]=i("span",{slot:"leading",class:"material-symbols-rounded"},"search",-1)),zt(i("input",{slot:"input","onUpdate:modelValue":R[0]||(R[0]=F=>u.value=F),placeholder:l(o)("pkgSearchPlaceholder"),onInput:R[1]||(R[1]=F=>m.value=u.value),onKeydown:R[2]||(R[2]=Jt(st(F=>U(u.value),["prevent"]),["enter"]))},null,40,ag),[[on,u.value]])],32)]),i("m3e-button",{variant:"filled",size:"small",disabled:y.value.has(u.value.trim().toLowerCase())||!u.value.trim(),onClick:R[4]||(R[4]=F=>U(u.value))},[R[13]||(R[13]=i("span",{slot:"icon",class:"material-symbols-rounded"},"download",-1)),ge(" "+d(y.value.has(u.value.trim().toLowerCase())?l(o)("installing"):l(o)("installPkg")),1)],8,rg),i("m3e-icon-button",{class:"pkg-icon-btn",size:"extra-small",title:l(o)("refreshPackagesTooltip"),onClick:be},[...R[14]||(R[14]=[i("span",{class:"material-symbols-rounded"},"refresh",-1)])],8,lg),l(_e).available()?(f(),g("m3e-icon-button",{key:0,class:"pkg-icon-btn",size:"extra-small",title:l(o)("importPkgTooltip"),onClick:X},[...R[15]||(R[15]=[i("span",{class:"material-symbols-rounded"},"upload_file",-1)])],8,cg)):H("",!0)]),re.value?(f(),g("p",ug,d(re.value),1)):H("",!0)]),i("m3e-tabs",dg,[i("m3e-tab",{selected:"",for:"pkg-recent",onClick:R[5]||(R[5]=F=>te.value="recent")},d(l(o)("pkgTabRecent")),1),i("m3e-tab",{for:"pkg-recommended",onClick:R[6]||(R[6]=F=>te.value="recommended")},d(l(o)("pkgTabRecommended")),1),i("m3e-tab",{for:"pkg-installed",onClick:R[7]||(R[7]=F=>te.value="installed")},d(l(o)("pkgTabInstalled")),1),i("m3e-tab-panel",pg,[S.value.has("recent")?zt((f(),g("div",mg,[i("div",fg,[i("span",hg,d(l(a)("pkgCountText",{count:w.value.length})),1)]),et.value?(f(),g("div",gg,[R[16]||(R[16]=i("m3e-loading-indicator",null,null,-1)),i("span",null,d(l(o)("pkgListLoading")),1)])):(f(),g(he,{key:1},[w.value.length>0?(f(),g("m3e-list",vg,[(f(!0),g(he,null,Le(w.value,F=>(f(),g("m3e-list-item",{key:F.name},[R[18]||(R[18]=i("span",{slot:"leading",class:"material-symbols-rounded"},"extension",-1)),ge(" "+d(F.name)+" ",1),i("span",yg,d(l(a)("pkgInstalledAt",{time:F.time})),1),i("div",bg,[je(F.name)?H("",!0):(f(),g("m3e-button",{key:0,variant:"filled",size:"extra-small",onClick:Ie=>U(F.name)},[R[17]||(R[17]=i("span",{slot:"icon",class:"material-symbols-rounded"},"download",-1)),ge(" "+d(l(o)("loadPkg")),1)],8,_g))])]))),128))])):(f(),ot(vn,{key:1,icon:"history",text:l(o)("pkgRecentEmpty")},null,8,["text"]))],64))],512)),[[Di,te.value==="recent"]]):H("",!0)]),i("m3e-tab-panel",xg,[S.value.has("recommended")?zt((f(),g("div",wg,[i("div",kg,[i("span",Tg,d(l(a)("pkgCountText",{count:Me.value.length})),1),m.value.trim()&&we.value&&Object.keys(ce.value).length>0?(f(),g("span",Eg,d(l(a)("pkgSearchHint",{count:String(Object.keys(ce.value).length)})),1)):H("",!0)]),et.value?(f(),g("div",Ig,[R[19]||(R[19]=i("m3e-loading-indicator",null,null,-1)),i("span",null,d(l(o)("pkgListLoading")),1)])):(f(),g(he,{key:1},[Me.value.length>0?(f(),g("m3e-list",Sg,[(f(!0),g(he,null,Le(Me.value,F=>(f(),g("m3e-list-item",{key:F.name},[R[21]||(R[21]=i("span",{slot:"leading",class:"material-symbols-rounded"},"extension",-1)),i("span",Pg,[ge(d(F.name)+" ",1),i("span",{class:$e(["pkg-source",`is-${F.source}`])},d(Te(F)),3),F.version?(f(),g("span",Cg,d(Z(F)),1)):H("",!0)]),i("span",$g,d(Je(F)),1),i("div",qg,[v.value.has(k(F.name))?(f(),g("span",Rg,d(l(o)("pkgReferencedHint")),1)):H("",!0),F.source!=="unsupported"?(f(),g("m3e-button",{key:1,variant:"filled",size:"extra-small",disabled:y.value.has(k(F.name)),onClick:Ie=>U(F.name)},[R[20]||(R[20]=i("span",{slot:"icon",class:"material-symbols-rounded"},"download",-1)),ge(" "+d(y.value.has(k(F.name))?l(o)("installing"):l(o)("loadPkg")),1)],8,Lg)):(f(),g("span",{key:2,class:"pkg-unsupported",title:l(o)("pkgUnsupportedHint")},d(l(o)("pkgSourceUnsupported")),9,Ag))])]))),128))])):(f(),ot(vn,{key:1,icon:"inventory_2",text:l(o)("pkgNoAvailable")},null,8,["text"])),de.value?(f(),g("p",zg,d(l(a)("pkgSearchTruncated",{count:String(va)})),1)):H("",!0)],64))],512)),[[Di,te.value==="recommended"]]):H("",!0)]),i("m3e-tab-panel",Og,[S.value.has("installed")?zt((f(),g("div",Ng,[i("div",Dg,[i("m3e-button",{variant:"text",size:"extra-small",onClick:R[8]||(R[8]=F=>V.value=!V.value)},[i("span",Mg,d(V.value?"visibility_off":"visibility"),1),ge(" "+d(V.value?l(o)("pkgHideBuiltin"):l(o)("pkgShowBuiltin")),1)]),i("span",Fg,d(l(a)("pkgCountText",{count:B.value.length})),1)]),et.value?(f(),g("div",Wg,[R[22]||(R[22]=i("m3e-loading-indicator",null,null,-1)),i("span",null,d(l(o)("pkgListLoading")),1)])):(f(),g(he,{key:1},[B.value.length>0?(f(),g("m3e-list",Ug,[(f(!0),g(he,null,Le(B.value,F=>(f(),g("m3e-list-item",{key:F.name},[R[24]||(R[24]=i("span",{slot:"leading",class:"material-symbols-rounded"},"extension",-1)),i("span",jg,[ge(d(F.name)+" ",1),F.version?(f(),g("span",Bg,d(Z(F)),1)):H("",!0),F.source==="pypi"?(f(),g("span",Hg,d(Te(F)),1)):H("",!0)]),i("span",Gg,d(Je(F)),1),i("div",Vg,[i("m3e-button",{variant:"outlined",size:"extra-small",onClick:Ie=>_(F.name)},[R[23]||(R[23]=i("span",{slot:"icon",class:"material-symbols-rounded"},"delete",-1)),ge(" "+d(l(o)("uninstall")),1)],8,Kg)])]))),128))])):(f(),ot(vn,{key:1,icon:"extension_off",text:oe.value>0?l(o)("pkgInstalledAllHidden"):l(o)("pkgNoInstalled")},null,8,["text"]))],64))],512)),[[Di,te.value==="installed"]]):H("",!0)])]),i("m3e-dialog",{open:!!K.value,onCancel:R[10]||(R[10]=F=>K.value=null),onClosed:R[11]||(R[11]=F=>K.value=null)},[i("span",Yg,[R[25]||(R[25]=i("span",{class:"material-symbols-rounded pkg-dialog-icon"},"download",-1)),i("span",Jg,d(l(o)("pkgConfirmTitle")),1)]),i("p",Xg,d(se.value),1),i("p",Zg,d(l(o)("pkgConfirmRisk")),1),i("div",ev,[i("m3e-button",{variant:"text",size:"small",onClick:R[9]||(R[9]=F=>K.value=null)},d(l(o)("cancel")),1),i("m3e-button",{variant:"filled",size:"small",onClick:ke},d(l(o)("pkgConfirmInstall")),1)])],40,Qg)]))}}),iv=gt(nv,[["__scopeId","data-v-0892bb28"]]),sv={id:"stage1",title:"Python 基础语法",icon:"auto_stories",topics:[{id:"p1_home",title:"教程导览",stage:"Python 基础语法",summary:"教程的阶段划分、学习顺序与示例运行方式。",content:{overview:"本教程以 Python 3 为基准，面向没有编程基础的读者，内容按语法、容器、控制流、函数与对象、标准库、数据可视化六个阶段组织。每一节包含概念说明、语法规则、可运行示例和常见错误，建议按顺序学习，并在编辑器中修改示例、观察输出变化。",sections:[{heading:"教程结构与学习路径",text:"六个阶段按知识依赖关系排列。前一阶段的内容会在后一阶段反复使用，跳过基础部分容易在后续示例中遇到无法理解的语法。",table:{headers:["阶段","主要内容","学习目标"],rows:[["阶段 1 基础语法","解释器、变量、数据类型、字符串、运算符","能读懂并编写简单的顺序执行程序"],["阶段 2 容器","列表、元组、集合、字典及常用操作","能组织、查找和批量处理数据"],["阶段 3 控制流","条件判断、循环、输入输出、格式化","能编写带分支和重复逻辑的完整脚本"],["阶段 4 函数与对象","函数、作用域、类、继承、迭代器","能封装代码并设计简单的对象模型"],["阶段 5 标准库","模块、文件、异常、日期、正则、JSON、pip","能使用官方模块解决实际问题"],["阶段 6 数据可视化","Matplotlib 与 Seaborn 基础","能把数据绘制成常见统计图表"]]}},{heading:"示例与运行方式",text:"教程中的代码块都可以载入编辑器运行。示例默认使用 Python 3 语法，包括 `print()` 函数、`f-string` 格式化和真正的除法。运行结果会显示在终端面板；出现报错时，先阅读异常类型和最后一行提示，再定位到对应代码行。\n\n阅读示例时建议先预测输出，再运行核对。修改参数、替换数据、故意制造错误，都是理解语法规则的有效方式。",code:`# 第一个可运行示例
language = "Python"
version = 3
print(f"{language} {version} 教程")
print("1 + 2 =", 1 + 2)`},{heading:"运行环境说明",text:"桌面端优先使用本机安装的 CPython 解释器；没有可用解释器时使用内置的 WebAssembly 版本。两种方式都执行真实的 Python 代码。",callouts:[{variant:"primary",label:"版本约定",content:"教程只讲解 Python 3。Python 2 已于 2020 年停止维护，旧教程中的 `print` 语句、`raw_input`、xrange 等写法不再适用。"}]}],codeExample:`import sys
import platform

print("解释器实现:", sys.implementation.name)
print("Python 版本:", sys.version.split()[0])
print("操作系统:", platform.system(), platform.machine())`,takeaways:["教程按六个阶段组织，后一阶段依赖前一阶段的知识","示例使用 Python 3 语法，可直接在编辑器中运行","报错信息中的异常类型和行号是定位问题的首要线索","修改示例并观察输出变化，比只阅读代码更容易形成记忆"],tips:["首次学习不必追求记住全部方法，先掌握语法结构和常用操作。","遇到不理解的输出，可以在代码中插入 `print()` 打印中间变量。"]}},{id:"p1_intro",title:"认识 Python",stage:"Python 基础语法",summary:"Python 的语言定位、设计原则、应用领域与版本差异。",content:{overview:"Python 是一种解释型、面向对象、动态类型的通用编程语言，由 Guido van Rossum 于 1989 年开始设计，1991 年首次发布。语言设计强调可读性和简洁性，语法接近自然语言，既适合作为编程入门语言，也广泛用于数据分析、人工智能、Web 开发、自动化运维等领域。",sections:[{heading:"语言定位与执行方式",text:"Python 源代码由解释器读取，先编译为字节码，再由虚拟机逐条执行。这个过程对使用者是透明的，修改代码后可以直接重新运行，不需要单独的执行编译步骤。与 C、C++ 等编译型语言相比，Python 的开发周期更短，跨平台性更好，但运行速度通常较慢；计算密集的场景可以把关键部分交给用 C 或 Rust 编写的扩展模块。",table:{headers:["对比项","解释型语言","编译型语言"],rows:[["执行方式","解释器逐条翻译并执行","一次性编译为机器码后执行"],["开发调试","修改后立即运行，反馈快","需要重新编译，周期较长"],["运行速度","相对较慢","通常更快"],["跨平台","同一份源码可在多个平台运行","通常需要针对平台分别编译"],["典型语言","Python、JavaScript","C、C++、Rust"]]}},{heading:"设计原则与 Pythonic 风格",text:"Python 的设计准则记录在 PEP 20《Python 之禅》中，执行 `import this` 可以查看完整条文。核心思想包括：优美优于丑陋，明确优于隐晦，简单优于复杂，可读性很重要。社区把符合这些原则的写法称为 Pythonic，例如用缩进表达代码块、用 `for` 遍历序列、用 `with` 管理资源，而不是手动模拟其他语言的写法。",code:"import this",callouts:[{variant:"primary",label:"PEP 20",content:"PEP 是 Python Enhancement Proposal 的缩写，即 Python 增强提案。PEP 20 是设计哲学，PEP 8 是代码风格指南，两者共同影响 Python 的日常写法。"}]},{heading:"主要应用领域",text:"Python 的第三方库生态覆盖了大多数常见开发需求。初学阶段不必同时接触所有方向，掌握语言基础后，再按兴趣选择一两个领域深入。",table:{headers:["领域","典型用途","常用库"],rows:[["数据分析","数据清洗、统计、可视化","NumPy、pandas、Matplotlib"],["人工智能","机器学习、深度学习、自然语言处理","PyTorch、TensorFlow、scikit-learn"],["Web 开发","网站后端、接口服务、管理系统","Django、Flask、FastAPI"],["自动化","文件处理、批量任务、系统脚本","pathlib、os、subprocess"],["网络爬虫","网页抓取、数据采集","requests、BeautifulSoup、Scrapy"],["科学计算","数值模拟、符号计算、工程计算","SciPy、SymPy、Numba"]]}},{heading:"版本与兼容性",text:"Python 2 与 Python 3 在字符串、整数除法、`print` 语句等方面存在不兼容的差异。Python 2 已于 2020 年 1 月 1 日停止官方维护，新项目应直接使用 Python 3。网络上仍有大量 Python 2 时代的教程，阅读时需要特别留意 `print` 语句、`raw_input`、xrange、`dict.has_key` 等旧写法，这些代码在现代解释器中无法运行或行为不同。",table:{headers:["主题","Python 2 写法","Python 3 写法"],rows:[["输出",'print "hello"','`print("hello")`'],["输入","`raw_input()`","`input()`"],["整数除法","5 / 2 结果为 2","5 / 2 结果为 2.5，整除用 5 // 2"],["范围对象","`xrange(10)`","`range(10)`"],["字符串","str 为字节串，unicode 单独存在","str 为 Unicode 文本，bytes 单独存在"]]},callouts:[{variant:"error",label:"注意",content:"旧教程中的示例不能直接复制运行。判断一段代码是否适用于 Python 3，可以先看是否使用 `print` 语句、`raw_input`、xrange 或 `has_key`。"}]}],codeExample:`import sys
import platform

print("解释器:", sys.implementation.name)
print("版本:", sys.version.split()[0])
print("平台:", platform.system(), platform.release())
print("整数除法 5 / 2 =", 5 / 2)
print("整除 5 // 2 =", 5 // 2)`,takeaways:["Python 是解释型、动态类型、面向对象的通用语言","语法强调可读性，适合入门，也适合数据分析、Web、自动化等领域","Python 2 已停止维护，新代码应使用 Python 3","旧教程中的 `print` 语句、`raw_input`、xrange 等写法需要转换"],tips:["执行 `import this` 可以阅读《Python 之禅》全文。","阅读第三方教程时先确认目标版本，避免照搬 Python 2 代码。"]}},{id:"p1_setup",title:"第一个程序",stage:"Python 基础语法",summary:"解释器执行流程、第一个程序与常见启动错误。",content:{overview:"编写 Python 程序需要一个解释器和一个保存代码的文件。Python You 已内置解释器，打开编辑器即可编写和运行代码，不需要单独安装环境。本节说明解释器如何执行代码、第一个程序的结构，以及交互式与脚本式两种运行方式的区别。",sections:[{heading:"解释器与执行流程",text:"Python 程序以 `.py` 文件保存，运行时由解释器读取源码，经过词法分析、语法分析生成抽象语法树，再编译为字节码，最后由 Python 虚拟机执行。字节码可能缓存为 `__pycache__` 目录下的 `.pyc` 文件，以加快后续加载。理解这条链路有助于解释两类常见现象：语法错误在运行前就会被发现，而名称错误、类型错误只有在执行到对应语句时才会出现。",table:{headers:["阶段","处理内容","典型错误"],rows:[["词法与语法分析","检查括号、引号、缩进、语句结构","SyntaxError、IndentationError"],["编译为字节码","生成虚拟机指令","通常不直接暴露给使用者"],["执行字节码","按顺序执行语句、创建对象、调用函数","NameError、TypeError、ValueError"],["输出结果","写入标准输出或标准错误","由终端面板显示"]]}},{heading:"第一个程序",text:"新建一个 `.py` 文件，写入下面三行代码并运行。`print()` 是输出函数，括号中的内容会显示在终端；以 # 开头的是注释，解释器会忽略。字符串可以用单引号或双引号包裹，两种写法等价。",code:`# 第一个 Python 程序
print("Hello, Python!")
print("1 + 2 =", 1 + 2)`,notes:'Python 3 中 `print` 是函数，必须写成 `print(...)`。写成 `print` "hello" 会触发 `SyntaxError`。'},{heading:"交互式与脚本式",text:"交互式模式逐条输入、逐条执行，适合验证语法和查看对象内容；脚本模式把代码保存在文件中，按顺序执行到文件结束，适合编写完整程序。Python You 的编辑器属于脚本模式，终端面板可以观察输出；交互终端页面则提供逐条执行的 REPL 环境。两种方式共享同一套语法，区别只在执行单元。",table:{headers:["方式","入口","适用场景","结束条件"],rows:[["交互式","终端提示符 >>>","试验表达式、查看变量、学习语法","输入 `exit()` 或关闭终端"],["脚本式","运行 .py 文件","完整程序、批量任务、项目代码","文件执行完毕或遇到未捕获异常"]]}},{heading:"常见启动错误",text:"程序无法运行时，错误信息通常已经指出原因。先看最后一行的异常类型，再向上找到文件名和行号。缩进错误、名称拼写错误和模块缺失是初学阶段最常见的三类问题。",table:{headers:["错误类型","常见原因","处理方式"],rows:[["SyntaxError","括号不匹配、缺少冒号、使用 Python 2 语法","检查报错行及其上一行"],["IndentationError","代码块缩进不一致或缺少缩进","统一使用 4 个空格"],["NameError","变量或函数名拼写错误、使用前未赋值","检查名称拼写和赋值顺序"],["ModuleNotFoundError","模块未安装或名称错误","确认模块名，必要时用 pip 安装"],["TypeError","对不兼容的类型执行操作","检查参与运算的对象类型"]]},callouts:[{variant:"tertiary",label:"调试建议",content:"报错行号指向的是解释器发现问题的位置，真正的原因有时在上一行，例如上一行缺少右括号或引号。"}]}],codeExample:`# 计算并输出直角三角形判断结果
a, b, c = 3, 4, 5
is_right = a ** 2 + b ** 2 == c ** 2
print(f"边长 {a}、{b}、{c} 是否构成直角三角形: {is_right}")`,takeaways:["Python 源码先编译为字节码，再由虚拟机执行","`print()` 是 Python 3 的输出函数，字符串可以用单引号或双引号","交互式适合试验，脚本式适合完整程序","`SyntaxError`、`IndentationError`、`NameError` 是最常见的入门错误"],tips:["运行前先保存文件，编辑器标题栏的圆点表示存在未保存修改。","错误信息从最后一行开始读，再结合行号定位。"]}},{id:"p1_syntax",title:"语法与缩进",stage:"Python 基础语法",summary:"标识符、关键字、缩进、续行与代码组规则。",content:{overview:"Python 的语法规则决定了代码如何被解释器解析。标识符用于命名，关键字有固定含义，缩进表示代码块，换行表示语句结束。掌握这些规则后，代码的可读性和排错效率都会明显提高。",sections:[{heading:"标识符与关键字",text:"标识符是变量、函数、类、模块等对象的名字，由字母、数字和下划线组成，不能以数字开头，区分大小写。以下划线开头的名字有约定含义：单下划线开头表示内部使用，双下划线开头表示名称改写，双下划线开头和结尾表示特殊方法。关键字是语言保留的单词，不能用作标识符。",table:{headers:["类别","示例","说明"],rows:[["合法标识符","user_name、_count、MAX_SIZE","字母、数字、下划线，不能以数字开头"],["非法标识符","2name、user-name、class","数字开头、包含减号、使用关键字"],["单下划线开头","_internal","约定为内部名称，from module import * 不会导入"],["双下划线开头","__private","在类中触发名称改写"],["双下划线包围","__init__、__str__","特殊方法或属性"]]},code:`# 合法与非法标识符示例
user_name = "Alice"
_user_id = 1001
MAX_SIZE = 100

print(user_name, _user_id, MAX_SIZE)`,notes:"Python 3 的完整关键字列表可以通过 `keyword.kwlist` 查看。软关键字（如 `match`、`case`、`type`）只在特定语法位置有特殊含义，仍可作为普通名字使用。"},{heading:"缩进与代码块",text:"Python 不使用大括号划分代码块，而是用行首缩进。同一代码块中的语句必须保持相同的缩进量；缩进增加表示进入子代码块，缩进减少表示退出。PEP 8 建议每级缩进使用 4 个空格，不要在同一文件中混用 Tab 和空格。缩进不一致会触发 `IndentationError`，而不是逻辑错误。",code:`score = 85

if score >= 60:
    print("及格")
    if score >= 90:
        print("优秀")
else:
    print("不及格")`,callouts:[{variant:"error",label:"常见错误",content:"`if`、`for`、`while`、`def`、`class` 等复合语句末尾必须有冒号，下一行必须缩进。缺少冒号或缩进都会导致程序无法运行。"}]},{heading:"多行语句与引号",text:"Python 通常以换行结束一条语句。表达式过长时，可以用圆括号、方括号或花括号包裹换行，解释器会自动把括号内的内容视为同一条语句。反斜杠也可以续行，但反斜杠后不能有空格或注释，可读性不如括号。字符串可以使用单引号、双引号或三引号；三引号保留换行，常用于多行文本和文档字符串。",code:`# 括号内换行
total = (
    1 + 2 + 3 +
    4 + 5 + 6
)
print("total =", total)

# 反斜杠续行
total2 = 1 + 2 + 3 + \\
         4 + 5 + 6
print("total2 =", total2)

# 三引号保留换行
text = """第一行
第二行"""
print(text)`,notes:"字符串的起始引号与结束引号必须一致。三引号本身是字符串字面量，不是注释语法。"},{heading:"空行、分号与代码组",text:"空行不是语法要求，但用于分隔函数、类和逻辑段落，能显著改善可读性。分号可以把多条简单语句写在同一行，但除了交互式输入和少数紧凑写法，不建议在正式代码中使用。由 `if`、`for`、`while`、`def`、`class` 等复合语句引导的代码块称为代码组，首行以关键字开始、以冒号结束，后续缩进部分构成子句。",code:`# 分号分隔多条语句（不推荐在正式代码中大量使用）
a = 1; b = 2; c = a + b
print(c)

# 代码组
if c > 2:
    print("c 大于 2")
else:
    print("c 不大于 2")`}],codeExample:`# 缩进决定代码归属
def classify(score):
    if score >= 90:
        return "优秀"
    elif score >= 60:
        return "及格"
    else:
        return "不及格"

for value in (95, 72, 40):
    print(value, classify(value))`,takeaways:["标识符由字母、数字、下划线组成，不能以数字开头，区分大小写","关键字不能用作变量名或函数名","缩进是 Python 的语法规则，同一代码块必须保持一致","长表达式优先用括号换行，三引号用于多行字符串"],tips:["把编辑器设置为 Tab 转 4 个空格，可以从源头避免大部分缩进错误。","复合语句的冒号容易遗漏，写完 `if`、`for`、`def` 后先补冒号再写代码块。"]}},{id:"p1_comments",title:"注释",stage:"Python 基础语法",summary:"单行注释、块注释、文档字符串与注释原则。",content:{overview:"注释是写给人看的说明，解释器会忽略其内容。注释用于说明设计意图、记录注意事项、临时屏蔽代码，也可以生成函数和类的文档。合理使用注释能降低维护成本，过多或重复代码的注释反而会增加阅读负担。",sections:[{heading:"单行注释与块注释",text:"单行注释以 # 开头，可以独占一行，也可以写在语句末尾。从 # 到行尾的内容都会被忽略。连续多行 # 可以组成块注释，用于说明一段代码的整体目的。注释应解释为什么这样做，而不是复述代码正在做什么。",code:`# 计算订单折扣
price = 199.0
is_member = True

# 会员且满 100 元减 20 元
discount = 20 if is_member and price >= 100 else 0
final_price = price - discount
print("应付金额:", final_price)`,notes:"行末注释与代码之间至少留两个空格，便于区分代码和说明。"},{heading:"文档字符串",text:"文档字符串（docstring）是写在模块、函数、类或方法第一条语句位置的字符串，通常使用三引号。它不是普通注释，而是会保存在对象的 `__doc__` 属性中，可以被 `help()`、IDE 和文档生成工具读取。PEP 257 建议首行写一句话摘要，空一行后补充参数、返回值和异常说明。",code:`def calculate_bmi(weight, height):
    """计算身体质量指数。

    参数:
        weight: 体重，单位为千克。
        height: 身高，单位为米。

    返回:
        体重除以身高平方的结果。
    """
    return weight / (height ** 2)

print(calculate_bmi.__doc__)
print("BMI =", round(calculate_bmi(70, 1.75), 2))`,callouts:[{variant:"primary",label:"约定",content:"模块、公开函数、类和方法的文档字符串会出现在 `help()` 输出中。内部辅助函数可以省略，但参数含义不直观时仍建议补充。"}]},{heading:"注释的使用原则",text:"注释的价值在于补充代码无法直接表达的信息：业务规则、边界条件、性能取舍、临时方案和已知缺陷。变量名和函数名已经能说明的内容不需要重复注释。修改代码时应同步修改注释，过时的注释比没有注释更容易误导。调试时可以用注释临时屏蔽代码，但提交前应删除或改为正式说明。",table:{headers:["场景","推荐做法","不推荐做法"],rows:[["解释业务规则","说明为什么采用该规则","重复描述 if 判断的字面含义"],["记录边界条件","注明特殊值的来源和影响","只写“特殊情况处理”"],["临时屏蔽代码","调试结束后删除或恢复","长期保留大段注释代码"],["函数接口","使用文档字符串说明参数和返回值","在函数内部逐行写注释"]]}}],codeExample:`# 用注释说明浮点数比较的容差来源
EPSILON = 1e-9

def is_close(a, b):
    """判断两个浮点数在给定容差内是否相等。"""
    return abs(a - b) < EPSILON

print(is_close(0.1 + 0.2, 0.3))`,takeaways:["# 开头的是单行注释，连续多行 # 可以组成块注释","文档字符串保存在 `__doc__` 中，可被 `help()` 读取","注释应解释原因和约束，而不是复述代码","修改代码时同步更新注释，避免文档与实现不一致"],tips:["公开函数优先写文档字符串，内部逻辑用少量行内注释补充关键决策。","注释中的代码示例也应保持可运行，避免复制后报错。"]}},{id:"p1_variables",title:"变量",stage:"Python 基础语法",summary:"变量绑定、命名规则、多重赋值与 `del` 语句。",content:{overview:"变量是绑定到对象的名称。Python 不需要提前声明变量，第一次赋值时创建名称与对象的绑定关系，后续赋值可以把同一个名称重新绑定到另一个对象。变量本身没有类型，类型属于它当前引用的对象。",sections:[{heading:"赋值与动态类型",text:"赋值语句使用等号，右侧表达式先求值，再把结果绑定到左侧名称。同一个名称可以先后引用不同类型的对象，这就是动态类型。`id()` 返回对象在内存中的标识，重新赋值后 `id` 变化，说明名称已经指向了另一个对象；如果两个名称引用同一个对象，修改可变对象时双方都会看到变化。",code:`value = 100
print("value =", value, "id =", id(value))

value = "Python"
print("value =", value, "id =", id(value))

# 两个名称引用同一个列表
a = [1, 2, 3]
b = a
b.append(4)
print("a =", a)
print("b =", b)`,callouts:[{variant:"primary",label:"核心概念",content:"变量是名称，不是装数据的盒子。赋值改变的是名称与对象的绑定关系，不会复制对象本身。"}]},{heading:"命名规则",text:"变量名由字母、数字和下划线组成，不能以数字开头，区分大小写，不能使用关键字。PEP 8 建议变量和函数使用小写加下划线的蛇形命名法，类名使用大驼峰命名法，常量使用全大写。名称应表达用途，避免 a、b、tmp 这类无法说明含义的短名，除非作用范围很小且上下文清晰。",table:{headers:["名称","是否合法","说明"],rows:[["user_name","合法","蛇形命名，含义清晰"],["_count","合法","单下划线开头，约定为内部使用"],["MAX_SIZE","合法","全大写，约定为常量"],["2name","非法","不能以数字开头"],["user-name","非法","不能包含减号"],["class","非法","属于关键字"]]}},{heading:"多重赋值与解包",text:"Python 支持链式赋值、元组解包、星号解包和交换赋值。链式赋值让多个名称指向同一个对象；元组解包要求左右两侧元素数量一致；星号解包用一个名称接收剩余元素；交换赋值依靠右侧先构造元组、再依次绑定，不需要临时变量。",code:`# 链式赋值
a = b = c = 100
print(a, b, c)

# 元组解包
x, y, z = 10, 20, 30
print(x, y, z)

# 星号解包
first, *middle, last = [1, 2, 3, 4, 5]
print(first, middle, last)

# 交换两个变量
x, y = y, x
print("交换后:", x, y)`,notes:"解包时左右数量不一致会触发 `ValueError`。星号名称只能出现一次，且接收结果始终是列表。"},{heading:"del 语句与对象生命周期",text:"`del` 语句删除名称与对象的绑定关系，而不是直接释放对象内存。对象没有任何名称引用时，由垃圾回收机制回收。删除后再次访问该名称会触发 `NameError`。对于列表等容器，`del` 还可以按索引或切片删除元素，这类操作会直接修改容器本身。",code:`book = "Python 入门"
print(book)

del book
try:
    print(book)
except NameError:
    print("book 已被删除")

numbers = [1, 2, 3, 4, 5]
del numbers[1:3]
print("删除切片后:", numbers)`}],codeExample:`# 观察名称重新绑定与可变对象的共享引用
items = [1, 2]
alias = items
alias.append(3)
print("items =", items)
print("alias =", alias)

items = [9, 9]
print("重新赋值后 items =", items)
print("alias 仍指向原对象 =", alias)`,takeaways:["变量是名称，赋值建立名称与对象的绑定","Python 是动态类型语言，变量可以先后引用不同类型的对象","命名应使用小写蛇形法，常量使用全大写","`del` 删除名称绑定，不保证立即释放对象内存"],tips:["需要复制列表时使用 `items.copy()` 或 `list(items)`，直接赋值只会得到同一个对象的另一个名称。","变量名尽量使用完整单词，缩写只在含义明确时使用。"]}},{id:"p1_input",title:"输入 input()",stage:"Python 基础语法",summary:"`input()` 的返回值、数字转换、多值读取与输入校验。",content:{overview:"`input()` 从标准输入读取一行文本，返回字符串类型。程序可以用它接收用户输入，再通过类型转换和校验把文本变成需要的数据。读取到的内容不包含行尾换行符，提示文字会先输出到终端。",sections:[{heading:"input() 的基本行为",text:"调用 `input()` 时，解释器暂停当前程序，等待用户输入一行并按下回车。括号中的字符串作为提示显示，返回值始终是 `str`。即使输入的是数字，得到的也是文本，参与算术运算前必须用 `int()` 或 `float()` 转换。输入结束时（例如标准输入被关闭）会触发 `EOFError`。",code:`# 在终端输入一行内容后继续执行
name = input("请输入姓名: ")
print("读取到的类型:", type(name).__name__)
print("读取到的内容:", name)`,notes:"Python You 的终端面板会在程序等待输入时显示输入行；交互终端页面不支持 `input()`。"},{heading:"读取数字",text:"把输入转换为数字使用 `int()` 或 `float()`。用户输入的内容不受程序控制，格式错误会触发 `ValueError`，因此实际程序通常配合 `try/except` 处理。转换前可以先去除首尾空白，避免多余空格导致转换失败。",code:`raw = input("请输入年龄: ")
age = int(raw.strip())
print("年龄:", age, "明年:", age + 1)

price = float(input("请输入价格: "))
print("两件总价:", price * 2)`,callouts:[{variant:"error",label:"常见错误",content:"`input()` 返回字符串，直接写 `input()` + 1 会触发 `TypeError`。必须先用 `int()` 或 `float()` 转换。"}]},{heading:"一次读取多个值",text:"需要在一行中输入多个值时，可以先用 `split()` 拆分，再用 `map()` 批量转换。`map()` 返回迭代器，通常用 `list()` 或元组解包接收。输入格式与拆分规则必须一致，否则会出现数量不匹配或转换失败。",code:`line = input("输入三个数字（空格分隔）: ")
parts = line.split()
numbers = list(map(int, parts))
print("拆分结果:", parts)
print("转换结果:", numbers)
print("总和:", sum(numbers))

# 固定数量时可以直接解包
a, b = map(int, input("输入两个数字: ").split())
print("a + b =", a + b)`},{heading:"输入校验与异常处理",text:"实际程序不能假设用户一定输入合法内容。常见的处理方式是循环读取，直到得到合法值；或者在转换失败时给出提示并允许重试。下面用 `input()` 循环读取，直到拿到整数。",code:`def read_int(prompt):
    while True:
        raw = input(prompt)
        try:
            return int(raw.strip())
        except ValueError:
            print(f"{raw!r} 不是合法整数，请重试")

age = read_int("请输入年龄: ")
print("年龄:", age)`}],codeExample:`raw = input("请输入成绩（空格分隔）: ")
scores = list(map(int, raw.split()))
average = sum(scores) / len(scores)
print("成绩:", scores)
print(f"平均分: {average:.1f}")`,takeaways:["`input()` 返回字符串，提示文字会先显示","数字输入必须用 `int()` 或 `float()` 转换","非法输入会触发 `ValueError`，应配合异常处理","一次读取多个值可以先用 `split()` 拆分再用 `map()` 转换"],tips:["读取数字前先用 `strip()` 去除首尾空白，可以减少格式问题。","交互终端页面不支持 `input()`，需要输入的程序请在编辑器或终端面板中运行。"]}},{id:"p1_datatypes",title:"数据类型",stage:"Python 基础语法",summary:"内置类型的分类、类型判断以及可变与不可变的区别。",content:{overview:"Python 中的每个值都有类型，类型决定了值支持哪些操作、能否修改、能否作为字典的键。常用内置类型包括整数、浮点数、复数、布尔值、字符串、列表、元组、字典、集合和 `None`。理解可变与不可变的区别，是后续学习函数传参和容器操作的基础。",sections:[{heading:"标准数据类型",text:"内置类型可以分为数值、序列、映射、集合和特殊值几类。序列支持索引和切片，映射以键值对组织数据，集合用于去重和成员判断。`None` 表示空值，类型为 `NoneType`，通常用作函数的默认返回值或占位符。",table:{headers:["类型","示例","可变性","典型用途"],rows:[["int","42、0b1010、0xFF","不可变","整数计数、索引、编号"],["float","3.14、1.5e3","不可变","小数、科学计算"],["complex","3 + 4j","不可变","复数运算"],["bool","True、False","不可变","条件判断"],["str",'"Python"',"不可变","文本处理"],["list","[1, 2, 3]","可变","有序可变序列"],["tuple","(1, 2, 3)","不可变","固定结构的数据"],["dict",'{"name": "Alice"}',"可变","键值映射"],["set","{1, 2, 3}","可变","去重、集合运算"],["NoneType","None","不可变","空值占位"]]}},{heading:"类型判断",text:"`type()` 返回对象的精确类型，`isinstance()` 判断对象是否属于某个类型或其子类。涉及继承时优先使用 `isinstance()`，因为它能正确处理子类。`bool` 是 `int` 的子类，`True` 和 `False` 分别等于 1 和 0，因此 `isinstance(True, int)` 返回 `True`。",code:`values = [42, 3.14, "text", [1, 2], {"k": 1}, True, None]
for value in values:
    print(f"{str(value):<12} {type(value).__name__}")

print("bool 是 int 的子类:", isinstance(True, int))
print("True == 1:", True == 1)`},{heading:"可变类型与不可变类型",text:"不可变对象创建后内容不能修改，任何看似修改的操作都会生成新对象；可变对象可以原位修改，`id` 保持不变。字符串拼接、整数加法都会产生新对象；列表的 `append`、字典的 update 则直接修改原对象。可变对象不能作为字典的键或集合的元素，因为内容变化会破坏哈希值。",code:`s = "hello"
print("修改前:", id(s))
s = s.upper()
print("修改后:", id(s))

items = [1, 2, 3]
print("修改前:", id(items))
items.append(4)
print("修改后:", id(items))

# 可变对象不能作为字典键
try:
    mapping = {[1, 2]: "value"}
except TypeError as exc:
    print("TypeError:", exc)`,callouts:[{variant:"primary",label:"核心区别",content:"不可变类型的修改会生成新对象，可变类型的修改在原对象上进行。函数传参时，修改可变参数会影响调用方看到的数据。"}]},{heading:"类型转换",text:"内置函数可以在常见类型之间转换：`int()`、`float()`、`str()`、`bool()` 用于标量转换，`list()`、`tuple()`、`set()`、`dict()` 用于容器转换。转换失败会抛出 `ValueError` 或 `TypeError`。类型转换的详细规则在下一节展开。",code:`print(int("42"), float("3.14"), str(100), bool(0))
print(list("abc"))
print(tuple([1, 2, 3]))
print(set([1, 2, 2, 3]))
print(dict([("a", 1), ("b", 2)]))`}],codeExample:`# 查看不同类型的基本信息
samples = [100, 3.14, 2 + 3j, "Python", [1, 2], (3, 4), {"k": "v"}, {5, 6}, True, None]
for item in samples:
    print(f"{repr(item):<16} -> {type(item).__name__}")`,takeaways:["每个值都有类型，类型决定支持的操作和是否可变","`type()` 返回精确类型，`isinstance()` 支持继承判断","不可变对象修改后生成新对象，可变对象原位修改","可变对象不能作为字典键或集合元素"],tips:["判断类型时优先使用 `isinstance()`，尤其是需要兼容子类的场景。","不确定对象是否可变时，可以观察修改前后 `id()` 是否变化。"]}},{id:"p1_numbers",title:"数字",stage:"Python 基础语法",summary:"整数、浮点数、复数、算术运算与浮点精度。",content:{overview:"Python 的数值类型包括整数、浮点数、复数和布尔值。整数精度只受内存限制，浮点数遵循 IEEE 754 双精度标准，复数由实部和虚部组成。数值类型支持加减乘除、整除、取余、幂运算以及丰富的数学函数。",sections:[{heading:"数值类型与字面量",text:"整数可以写成十进制、二进制、八进制或十六进制，使用下划线分隔数字可以提高可读性。浮点数支持小数点和科学计数法。复数的虚部以 j 结尾。布尔值是整数的子类，`True` 等于 1，`False` 等于 0，但布尔值主要用于条件判断。",code:`decimal = 1_000_000
binary = 0b1010
octal = 0o17
hexadecimal = 0xFF
float_value = 1.5e3
complex_value = 3 + 4j

print(decimal, binary, octal, hexadecimal)
print(float_value, complex_value)
print("实部:", complex_value.real, "虚部:", complex_value.imag)`},{heading:"算术运算",text:"除法运算符 / 始终返回浮点数，整除运算符 `//` 返回向下取整的结果，取余运算符 `%` 的结果符号与除数一致，幂运算符 `**` 表示乘方。`divmod()` 同时返回商和余数，适合分页、时间换算等场景。混合运算时，整数会自动提升为浮点数。",table:{headers:["运算符","含义","示例","结果"],rows:[["+","加法","7 + 3","10"],["-","减法","7 - 3","4"],["*","乘法","7 * 3","21"],["/","除法","7 / 3","2.3333333333333335"],["//","整除","7 // 3","2"],["%","取余","7 % 3","1"],["**","幂运算","2 ** 10","1024"],["`divmod()`","商和余数","`divmod(7, 3)`","(2, 1)"]]},code:`print("7 / 3 =", 7 / 3)
print("7 // 3 =", 7 // 3)
print("-7 // 3 =", -7 // 3)
print("7 % 3 =", 7 % 3)
print("2 ** 10 =", 2 ** 10)
print("divmod(7, 3) =", divmod(7, 3))`},{heading:"浮点精度与 Decimal",text:"二进制无法精确表示大多数十进制小数，因此 0.1 + 0.2 的结果不是 0.3，而是 0.30000000000000004。这是 IEEE 754 浮点标准的特性，不是 Python 的缺陷。比较浮点数时应判断差值是否小于容差，涉及金额计算时使用 `decimal.Decimal`。",code:`print("0.1 + 0.2 =", 0.1 + 0.2)
print("是否等于 0.3:", 0.1 + 0.2 == 0.3)
print("差值小于 1e-9:", abs((0.1 + 0.2) - 0.3) < 1e-9)

from decimal import Decimal
print("Decimal:", Decimal("0.1") + Decimal("0.2"))`,callouts:[{variant:"error",label:"注意",content:"不要用 `==` 直接比较两个浮点数。需要精确十进制运算时使用 `Decimal`，构造时传入字符串而不是浮点数。"}]},{heading:"常用数值函数",text:"内置函数 `abs()`、`round()`、`pow()`、`min()`、`max()`、`sum()` 可以直接使用。`math` 模块提供平方根、三角函数、对数、常量等函数，`random` 模块用于生成随机数和随机选择。`round()` 采用银行家舍入，遇到 .5 时向最近的偶数取整。",table:{headers:["函数","示例","结果","说明"],rows:[["`abs()`","`abs(-7.5)`","7.5","绝对值"],["`round()`","`round(3.14159, 2)`","3.14","保留两位小数"],["`round()`","`round(2.5)`","2","银行家舍入"],["`pow()`","`pow(2, 10)`","1024","幂运算"],["`pow()` 三参数","`pow(2, 10, 100)`","24","幂运算后取余"],["`math.sqrt()`","`math.sqrt(16)`","4.0","平方根"],["`math.floor()`","`math.floor(3.9)`","3","向下取整"],["`math.ceil()`","`math.ceil(3.1)`","4","向上取整"]]},code:`import math
import random

print(abs(-7.5))
print(round(3.14159, 2))
print(pow(2, 10))
print(math.sqrt(16))
print(math.floor(3.9), math.ceil(3.1))
print("圆周率:", math.pi)
print("随机整数:", random.randint(1, 10))`}],codeExample:`from decimal import Decimal

price = Decimal("19.90")
quantity = 3
total = price * quantity
print("单价:", price)
print("数量:", quantity)
print("总价:", total)`,takeaways:["整数精度只受内存限制，浮点数遵循 IEEE 754 标准","/ 返回浮点数，`//` 返回向下取整的商，`%` 的符号与除数一致","浮点数不能直接用 `==` 比较，金额计算使用 `Decimal`","`math` 模块提供数学函数和常量，`random` 模块用于随机数"],tips:["大整数可以用下划线分组，例如 1_000_000，不影响数值。","需要同时得到商和余数时使用 `divmod()`，比分别计算更清晰。"]}},{id:"p1_casting",title:"类型转换",stage:"Python 基础语法",summary:"标量转换、容器转换、进制转换与异常处理。",content:{overview:"类型转换是把一个值从一种类型变为另一种类型。Python 提供 `int()`、`float()`、`str()`、`bool()` 等标量转换函数，以及 `list()`、`tuple()`、`set()`、`dict()` 等容器转换函数。转换可以是显式的，也可以在混合运算中由解释器隐式完成。",sections:[{heading:"常用转换函数",text:"`int()` 可以把数字字符串或浮点数转换为整数，浮点数转换时直接截断小数部分；`float()` 把字符串或整数转换为浮点数；`str()` 把任意对象转换为文本表示；`bool()` 按真值规则转换。容器转换函数接收可迭代对象，返回新的列表、元组或集合。",table:{headers:["函数","输入","输出","说明"],rows:[["`int()`","数字、数字字符串","int","浮点数截断小数，字符串可指定进制"],["`float()`","数字、数字字符串","float","支持科学计数法"],["`str()`","任意对象","str","调用对象的 __str__ 方法"],["`bool()`","任意对象","bool","空值、零值为 False"],["`list()`","可迭代对象","list","字符串会被拆成字符"],["`tuple()`","可迭代对象","tuple","返回不可变序列"],["`set()`","可迭代对象","set","自动去重，顺序不保证"],["`dict()`","键值对序列或映射","dict","接收二元组序列或关键字参数"]]},code:`print(int("42"))
print(int(3.99))
print(float("3.14"))
print(str(100))
print(bool(0), bool(""), bool([1]))
print(list("abc"))
print(tuple([1, 2, 3]))
print(set([1, 2, 2, 3]))
print(dict([("a", 1), ("b", 2)]))`},{heading:"进制转换",text:"`int()` 的第二个参数指定字符串的进制，省略时按十进制解析。`bin()`、`oct()`、`hex()` 把整数转换为带前缀的二进制、八进制和十六进制字符串。格式化字符串也可以直接输出进制形式。",code:`print(int("1010", 2))
print(int("17", 8))
print(int("FF", 16))

number = 255
print(bin(number))
print(oct(number))
print(hex(number))
print(f"{number:b} {number:o} {number:x}")`},{heading:"隐式转换与显式转换",text:"整数与浮点数混合运算时，整数会隐式转换为浮点数，结果也是浮点数。字符串与数字之间不会隐式转换，必须显式调用转换函数。隐式转换只发生在数值类型之间，目的是保持精度；显式转换由程序员控制，可能丢失信息，例如浮点数转整数会截断小数。",code:`print(1 + 2.5)
print(type(1 + 2.5).__name__)

try:
    print("1" + 2)
except TypeError as exc:
    print("TypeError:", exc)

print(int(2.9))
print(round(2.9))`},{heading:"转换失败与安全处理",text:"不是所有值都能转换为目标类型。非数字字符串转 `int()` 或 `float()` 会触发 `ValueError`，对 `None` 调用 `int()` 会触发 `TypeError`。处理外部输入时，应捕获异常并给出明确提示，而不是让程序直接退出。",code:`def to_int(value):
    try:
        return int(value)
    except (ValueError, TypeError):
        return None

for value in ("42", "3.14", "abc", None):
    print(repr(value), "->", to_int(value))`,callouts:[{variant:"error",label:"常见错误",content:'`int("3.14")` 会触发 `ValueError`，因为字符串不是合法的整数格式。需要先转 `float()` 再转 `int()`，或者直接使用 `float()`。'}]}],codeExample:`raw_values = ["10", "3.5", "True"]
number = int(raw_values[0])
pi = float(raw_values[1])
flag = raw_values[2] == "True"
print(number + pi)
print(flag, type(flag).__name__)`,takeaways:["`int()` 转换浮点数时截断小数，不进行四舍五入","`int()` 的第二个参数可以指定字符串进制","数值混合运算会隐式提升为浮点数，字符串与数字不会隐式转换","外部输入转换应捕获 `ValueError` 和 `TypeError`"],tips:["需要四舍五入时使用 `round()`，不要依赖 `int()` 的截断行为。","容器转换会创建新对象，原对象不会被修改。"]}},{id:"p1_strings",title:"字符串",stage:"Python 基础语法",summary:"字符串的创建、切片、格式化、常用方法与编码。",content:{overview:"字符串是不可变的 Unicode 字符序列，用于表示文本。字符串支持索引、切片、拼接、重复、成员判断和大量查找替换方法。Python 3 中 `str` 表示文本，`bytes` 表示字节序列，两者在编码和解码时相互转换。",sections:[{heading:"创建字符串与转义字符",text:"字符串可以用单引号、双引号或三引号创建。单引号和双引号等价，内容包含引号时可以用另一种引号包裹，或使用反斜杠转义。三引号保留换行和缩进，常用于多行文本和文档字符串。字符串前加 r 表示原始字符串，反斜杠不再具有转义含义，适合表示路径和正则表达式。",table:{headers:["写法","含义","示例"],rows:[["\\n","换行",'"第一行\\n第二行"'],["\\t","制表符",'"姓名\\t年龄"'],["\\\\","反斜杠本身",'"C:\\\\Users"'],['\\"',"双引号",'"他说：\\"你好\\""'],["\\'","单引号","'It\\'s fine'"],['r"..."',"原始字符串",'r"C:\\Users\\name"']]},code:`single = 'Python'
double = "Python"
triple = """第一行
第二行"""
raw = r"C:\\Users\\name"

print(single, double)
print(triple)
print(raw)
print("制表符:\\t结束")`},{heading:"索引与切片",text:"字符串按字符编号，索引从 0 开始，负数索引从末尾计数，-1 表示最后一个字符。切片语法为 `sequence[start:stop:step]`，区间左闭右开，省略 `start` 表示从头开始，省略 `stop` 表示到末尾，`step` 为负数时从右向左取。切片不会修改原字符串，而是返回新字符串。",table:{headers:["写法","含义",'示例 s = "abcdef"',"结果"],rows:[["`s[0]`","第一个字符","`s[0]`","a"],["`s[-1]`","最后一个字符","`s[-1]`","f"],["`s[1:4]`","索引 1 到 3","`s[1:4]`","bcd"],["`s[:3]`","前三个字符","`s[:3]`","abc"],["`s[3:]`","从索引 3 到末尾","`s[3:]`","def"],["`s[::2]`","每隔一个取一个","`s[::2]`","ace"],["`s[::-1]`","反转字符串","`s[::-1]`","fedcba"]]},code:`s = "abcdef"
print(s[0], s[-1])
print(s[1:4])
print(s[:3], s[3:])
print(s[::2])
print(s[::-1])`},{heading:"字符串运算",text:"加号用于拼接两个字符串，星号用于重复字符串，`in` 用于判断子串是否存在，`len()` 返回字符数量。字符串是不可变对象，拼接和重复都会生成新字符串。大量拼接时使用 `join()` 比反复使用加号更高效。",code:`first = "Hello"
second = "Python"
print(first + ", " + second)
print("-" * 20)
print("Py" in second)
print(len(second))

words = ["Python", "is", "readable"]
print(" ".join(words))`},{heading:"格式化输出",text:"Python 3 支持三种主要格式化方式：`f-string`、`str.format()` 和 `%` 运算符。`f-string` 在字符串前加 f，用花括号嵌入表达式，可读性最好；`format()` 使用位置或关键字占位符；`%` 运算符沿用 C 语言风格，常见于旧代码。格式说明符可以控制小数位数、对齐、千分位和百分比。",table:{headers:["写法","示例","输出","用途"],rows:[["f-string",'f"{name} {age}"',"Alice 18","直接嵌入变量"],["`format()`",'"{} {}".format(name, age)',"Alice 18","位置占位"],["%",'"%s %d" % (name, age)',"Alice 18","旧式格式化"],["小数位",'f"{3.14159:.2f}"',"3.14","保留两位小数"],["千分位",'f"{1234567.89:,.2f}"',"1,234,567.89","金额显示"],["百分比",'f"{0.856:.1%}"',"85.6%","比例显示"],["对齐",'f"{text:>10}"',"    Python","右对齐宽度 10"]]},code:`name = "Alice"
age = 18
price = 1234567.89
rate = 0.856

print(f"{name} 今年 {age} 岁")
print("{} 今年 {} 岁".format(name, age))
print("%s 今年 %d 岁" % (name, age))
print(f"金额: {price:,.2f}")
print(f"比例: {rate:.1%}")
print(f"右对齐: [{name:>10}]")`},{heading:"常用字符串方法",text:"字符串方法按功能可以分为大小写转换、查找替换、拆分连接、空白清理、内容判断和编码转换几类。所有修改类方法都返回新字符串，原字符串保持不变。方法名可以通过 `dir(str)` 查看，具体签名和说明可以使用 `help(str.method)` 查询。",table:{headers:["方法","作用","示例"],rows:[["`upper()` / `lower()`","转大写 / 小写",'"Py".lower() -> "py"'],["`strip()`","去除首尾空白",'"  x  ".strip() -> "x"'],["`split(sep)`","按分隔符拆分",'"a,b".split(",") -> ["a", "b"]'],["`join(iterable)`","用字符串连接序列",'"-".join(["a", "b"]) -> "a-b"'],["`replace(old, new)`","替换子串",'"aba".replace("a", "c") -> "cbc"'],["`find(sub)`","查找子串，找不到返回 -1",'"abc".find("b") -> 1'],["`index(sub)`","查找子串，找不到抛异常",'"abc".index("b") -> 1'],["`startswith(prefix)`","判断前缀",'"abc".startswith("ab") -> True'],["`endswith(suffix)`","判断后缀",'"abc".endswith("bc") -> True'],["`isdigit()`","是否全部为数字",'"123".isdigit() -> True'],["`count(sub)`","统计子串出现次数",'"aba".count("a") -> 2']]},code:`text = "  Python You Python IDE  "
clean = text.strip()
print(clean)
print(clean.lower())
print(clean.replace("Python", "Java"))
print(clean.split())
print("-".join(clean.split()))
print(clean.startswith("Python"))
print(clean.count("Python"))`},{heading:"编码与字节串",text:"Python 3 的 `str` 是 Unicode 文本，`bytes` 是 0 到 255 的字节序列。文本写入文件或通过网络传输时，需要按指定编码转换为字节；读取时再解码为文本。UTF-8 是默认推荐编码，`encode()` 把 `str` 转为 `bytes`，`decode()` 把 `bytes` 转为 `str`。编码和解码使用的字符集必须一致，否则会出现乱码或 `UnicodeDecodeError`。",code:`text = "中文"
data = text.encode("utf-8")
print(data)
print(data.decode("utf-8"))
print(len(text), len(data))

print(ord("A"), chr(65))`,callouts:[{variant:"error",label:"注意",content:'Python 3 中 `str` 与 `bytes` 不能直接拼接或比较。文件读写时应在 `open()` 中明确 `encoding="utf-8"`，避免依赖系统默认编码。'}]}],codeExample:`title = "Python 字符串"
print("长度:", len(title))
print("前 6 个字符:", title[:6])
print("反转:", title[::-1])
print(f"格式化: {title!r}")`,takeaways:["字符串是不可变的 Unicode 序列，支持索引、切片和大量方法","切片区间左闭右开，负步长可以从右向左取","`f-string` 是 Python 3 推荐的格式化方式","`str` 与 `bytes` 通过 `encode()`、`decode()` 转换，编码必须一致"],tips:["修改类方法都返回新字符串，忘记接收返回值是常见错误。","大量字符串拼接优先使用 `join()`，避免在循环中反复使用加号。"]}},{id:"p1_booleans",title:"布尔值与真假",stage:"Python 基础语法",summary:"布尔值、真值判定、短路求值与身份比较。",content:{overview:"布尔类型只有 `True` 和 `False` 两个值，用于表示条件成立与否。`bool` 是 `int` 的子类，`True` 等于 1，`False` 等于 0。在条件语句中，任何对象都会被转换为布尔值，空值、零值和空容器判定为 `False`，其余判定为 `True`。",sections:[{heading:"布尔值与转换",text:"`bool()` 可以把任意对象转换为布尔值。数值 0、0.0、0j，空字符串、空列表、空元组、空字典、空集合，以及 `None`，都会转换为 `False`；非零数值、非空容器和其他对象转换为 `True`。布尔值参与算术运算时按 1 和 0 处理，但正式代码不应依赖这种写法。",code:`print(bool(0), bool(1), bool(-1))
print(bool(""), bool("0"))
print(bool([]), bool([0]))
print(bool(None))
print(True + 1, False + 1)`},{heading:"真值判定",text:"条件语句直接使用对象本身即可判断是否为空或非零，不需要写成 `len(x)` > 0 或 `x != 0`。这种写法更简洁，也更符合 Python 习惯。需要区分 `None` 与空容器时，应使用 `is None` 单独判断。",table:{headers:["对象","`bool()` 结果","说明"],rows:[["None","False","空值"],["0、0.0、0j","False","数值零"],['""',"False","空字符串"],["[]、()、{}、`set()`","False","空容器"],['"0"',"True","非空字符串"],["[0]","True","包含元素的列表"],["-1","True","非零数值"]]},code:`names = []
if names:
    print("列表非空")
else:
    print("列表为空")

value = None
if value is None:
    print("value 是 None")

if not names:
    print("not names 为 True")`},{heading:"逻辑运算与短路求值",text:"`and`、`or`、`not` 是逻辑运算符。`and` 要求两侧都为真，`or` 要求至少一侧为真，`not` 取反。`and` 和 `or` 具有短路特性：`and` 遇到第一个假值就停止，`or` 遇到第一个真值就停止，并返回决定结果的那个操作数，而不是强制返回布尔值。这一特性常用于设置默认值。",table:{headers:["表达式","结果","说明"],rows:[["0 and 100","0","左侧为假，直接返回 0"],['"hello" and "world"','"world"',"左侧为真，返回右侧"],['"" or "default"','"default"',"左侧为假，返回右侧"],["10 or 20","10","左侧为真，直接返回 10"],["not 0","True","取反"]]},code:`name = ""
active_name = name or "Anonymous"
print(active_name)

user = {"name": "Alice"}
display = user and user.get("name")
print(display)

print(0 and 100)
print("hello" and "world")
print(not 0)`},{heading:"比较运算与身份判断",text:"比较运算符返回布尔值，支持链式写法，例如 `0 <= score <= 100` 等价于两个比较同时成立。`==` 比较值是否相等，`is` 比较两个名称是否引用同一个对象。判断 `None`、`True`、`False` 时应使用 `is`，避免自定义类型重写 `__eq__` 导致意外结果。",code:`score = 85
print(0 <= score <= 100)

value = None
print(value is None)
print(value == None)

a = [1, 2]
b = [1, 2]
print("a == b:", a == b)
print("a is b:", a is b)`}],codeExample:`# 短路求值与默认值
username = ""
fallback = "guest"
print("显示名称:", username or fallback)

items = [0, 1, 2]
if items:
    print("元素个数:", len(items))`,takeaways:["`bool` 是 `int` 的子类，`True` 等于 1，`False` 等于 0","空值、零值和空容器判定为 `False`，其余为 `True`","`and` 和 `or` 返回操作数本身，并具有短路特性","判断 `None` 使用 `is`，比较值使用 `==`"],tips:["条件判断直接写 `if items:`，比 `if len(items) > 0:` 更简洁。","利用 `value or default` 设置默认值时，注意 0 和空字符串也会触发默认值。"]}},{id:"p1_operators",title:"运算符",stage:"Python 基础语法",summary:"算术、比较、逻辑、成员、身份、位运算与优先级。",content:{overview:"运算符是对数据进行计算的符号或关键字。Python 的运算符分为算术、比较、赋值、逻辑、成员、身份和位运算七类。不同运算符的优先级和结合性不同，表达式复杂时应使用括号明确计算顺序。",sections:[{heading:"算术运算符与赋值运算符",text:"算术运算符用于数值计算，包括加、减、乘、除、整除、取余和幂运算。赋值运算符把右侧结果绑定到左侧名称，复合赋值运算符（+=、-=、*= 等）在赋值的同时完成运算。海象运算符 `:=` 可以在表达式内部赋值，常用于循环条件。",table:{headers:["运算符","含义","示例","结果"],rows:[["+","加","7 + 3","10"],["-","减","7 - 3","4"],["*","乘","7 * 3","21"],["/","除","7 / 3","2.3333"],["//","整除","7 // 3","2"],["%","取余","7 % 3","1"],["**","幂","2 ** 10","1024"],["+=","加并赋值","x += 3","x = x + 3"]]},code:`x = 10
x += 5
print(x)
x *= 2
print(x)
print(divmod(17, 5))

if (n := 10) > 5:
    print("n =", n)`},{heading:"比较、逻辑、成员与身份运算符",text:"比较运算符返回布尔值，支持链式比较。逻辑运算符 `and`、`or`、`not` 具有短路特性。成员运算符 `in`、`not in` 判断元素是否存在于序列、集合或字典的键中。身份运算符 `is`、`is not` 判断两个名称是否引用同一个对象。`==` 比较值，`is` 比较身份，两者不能混用。",table:{headers:["类别","运算符","示例","说明"],rows:[["比较","==、!=、>、<、>=、<=","`5 >= 2`","返回布尔值"],["逻辑","and、or、not","True and False","短路求值"],["成员","in、not in",'"Py" in "Python"',"判断是否包含"],["身份","is、is not","a is b","判断是否同一对象"]]},code:`print(1 < 2 < 3)
print("Py" in "Python")
print(3 not in [1, 2])

a = [1, 2]
b = a
print(a is b)
print(a is not b)`},{heading:"位运算符",text:"位运算符直接操作整数的二进制位。& 按位与，| 按位或，^ 按位异或，~ 按位取反，<< 左移，>> 右移。位运算常用于权限标志、掩码、哈希和底层协议处理。负数在内存中以补码形式表示，位移和取反的结果需要结合补码理解。",table:{headers:["运算符","含义","示例","结果"],rows:[["&","按位与","6 & 3","2"],["|","按位或","6 | 3","7"],["^","按位异或","6 ^ 3","5"],["~","按位取反","~6","-7"],["<<","左移","3 << 1","6"],[">>","右移","6 >> 1","3"]]},code:`print(6 & 3)
print(6 | 3)
print(6 ^ 3)
print(~6)
print(3 << 1)
print(6 >> 1)
print(bin(6), bin(3))`},{heading:"优先级与结合性",text:"表达式按优先级从高到低计算：括号、幂、正负号、乘除取余、加减、位移、位运算、比较、身份与成员、逻辑、赋值。同一优先级的运算符按结合性计算，大多数从左到右，幂运算从右到左。优先级记不清时，直接加括号是最可靠的做法。",table:{headers:["优先级","运算符","结合性"],rows:[["1","()","从左到右"],["2","**","从右到左"],["3","+x、-x、~x","从右到左"],["4","*、/、//、%","从左到右"],["5","+、-","从左到右"],["6","<<、>>","从左到右"],["7","&","从左到右"],["8","^","从左到右"],["9","|","从左到右"],["10","比较、in、is","从左到右"],["11","not","从右到左"],["12","and","从左到右"],["13","or","从左到右"],["14","=、+=、-= 等","从右到左"]]},code:`print(2 + 3 * 4 ** 2)
print((2 + 3) * 4 ** 2)
print(2 ** 3 ** 2)
print((2 ** 3) ** 2)
print(not True or True)
print(not (True or True))`}],codeExample:`# 综合运算：计算购物总价并判断是否满减
unit_price = 19.9
quantity = 6
total = unit_price * quantity
discount = 20 if total >= 100 else 0
payable = total - discount
print(f"总价: {total:.2f}")
print(f"优惠: {discount:.2f}")
print(f"应付: {payable:.2f}")`,takeaways:["运算符分为算术、比较、赋值、逻辑、成员、身份和位运算","/ 返回浮点数，`//` 返回整除结果，`%` 的符号与除数一致","`and` 和 `or` 返回操作数本身，并具有短路特性","优先级不确定时使用括号，既安全又易读"],tips:["不要用 `is` 比较数值或字符串，`is` 只适合判断 `None` 和单例对象。","复合赋值运算符会先计算右侧，再与左侧当前值运算。"]}}]},ov={id:"stage2",title:"Python 容器",icon:"dataset",topics:[{id:"p2_list",title:"列表 list",stage:"Python 容器",summary:"列表的创建、切片、增删改查、排序与嵌套结构。",content:{overview:"列表是有序、可变的序列，用方括号创建，元素之间用逗号分隔。列表可以保存任意类型的对象，支持索引、切片、增删改查、排序和推导式，是 Python 中使用频率最高的容器。",sections:[{heading:"创建、索引与切片",text:"列表按位置编号，索引从 0 开始，负数索引从末尾计数。切片语法与字符串一致，区间左闭右开，返回一个新列表。切片可以读取子列表，也可以批量替换或删除元素；省略起止位置时分别表示从头和到尾。",table:{headers:["写法","含义","示例 nums = [10, 20, 30, 40]","结果"],rows:[["`nums[0]`","第一个元素","`nums[0]`","10"],["`nums[-1]`","最后一个元素","`nums[-1]`","40"],["`nums[1:3]`","索引 1 到 2","`nums[1:3]`","[20, 30]"],["`nums[:2]`","前两个元素","`nums[:2]`","[10, 20]"],["`nums[::2]`","隔一个取一个","`nums[::2]`","[10, 30]"],["`nums[::-1]`","反转列表","`nums[::-1]`","[40, 30, 20, 10]"]]},code:`nums = [10, 20, 30, 40]
print(nums[0], nums[-1])
print(nums[1:3])
print(nums[::2])
print(nums[::-1])

# 切片批量替换
nums[1:3] = [200, 300, 400]
print("替换后:", nums)

# 切片删除
del nums[1:3]
print("删除后:", nums)`},{heading:"增加、删除与修改元素",text:"列表提供多种增删方法。`append()` 在尾部追加一个元素，`extend()` 把另一个可迭代对象的元素逐个追加，`insert()` 在指定位置插入。`remove()` 按值删除第一个匹配项，`pop()` 按索引弹出并返回元素，`clear()` 清空列表。方法是否修改原列表、返回什么值，是使用时的关键区别。",table:{headers:["方法","作用","返回值","是否修改原列表"],rows:[["`append(x)`","尾部追加一个元素","None","是"],["`extend(iterable)`","尾部追加多个元素","None","是"],["`insert(i, x)`","在索引 i 处插入 x","None","是"],["`remove(x)`","删除第一个值为 x 的元素","None","是"],["`pop(i)`","删除并返回索引 i 的元素","被删除的元素","是"],["`clear()`","删除全部元素","None","是"],["`index(x)`","返回第一个 x 的索引","索引","否"],["`count(x)`","统计 x 出现次数","整数","否"]]},code:`items = ["apple", "banana"]
items.append("orange")
items.extend(["grape", "pear"])
items.insert(1, "peach")
print(items)

removed = items.pop(2)
print("弹出的元素:", removed)
items.remove("grape")
print("剩余元素:", items)
print("peach 的索引:", items.index("peach"))
print("元素个数:", items.count("pear"))`},{heading:"运算、排序与反转",text:"加号连接两个列表并生成新列表，星号重复列表，`in` 判断元素是否存在。`sort()` 原位排序，返回 `None`；`sorted()` 返回新列表，原列表不变。两者都支持 `key` 和 `reverse` 参数。`reverse()` 只反转顺序，不进行排序。",code:`a = [3, 1, 2]
b = [4, 5]
print(a + b)
print([0] * 3)
print(2 in a)

a.sort()
print("sort 后:", a)

result = sorted(a, reverse=True)
print("sorted 结果:", result)
print("原列表:", a)

a.reverse()
print("reverse 后:", a)`},{heading:"嵌套列表与常见操作",text:"列表可以嵌套，形成二维或多维结构。访问嵌套元素需要逐层索引。嵌套列表的浅拷贝只复制外层，内层列表仍共享引用；需要完全独立的副本时使用 `copy.deepcopy()`。遍历列表时不要同时增删元素，否则索引会错位，应改为遍历副本或使用列表推导式生成新列表。",code:`matrix = [[1, 2, 3], [4, 5, 6]]
print(matrix[1][2])

# 浅拷贝：内层列表仍共享
shallow = matrix[:]
shallow[0][0] = 99
print("原矩阵:", matrix)

# 遍历时删除元素会导致跳过
numbers = [1, 2, 3, 4, 5, 6]
kept = [n for n in numbers if n % 2 == 0]
print("保留偶数:", kept)`}],codeExample:`scores = [88, 92, 79, 95, 67]
scores.sort(reverse=True)
print("从高到低:", scores)
print("最高分:", scores[0])
print("平均分:", round(sum(scores) / len(scores), 1))
print("是否有人满分:", 100 in scores)`,takeaways:["列表是有序可变序列，支持索引、切片和原位修改","`append`、`extend`、`insert` 增加元素，`remove`、`pop`、`clear` 删除元素","`sort` 原位排序返回 `None`，`sorted` 返回新列表","嵌套列表的浅拷贝会共享内层对象，必要时使用 deepcopy"],tips:["把列表当栈使用时，`append` 和 `pop` 都在尾部操作，效率最高。","在循环中删除列表元素容易漏项，优先用推导式生成新列表。"]}},{id:"p2_tuple",title:"元组 tuple",stage:"Python 容器",summary:"元组的创建、不可变性、解包与使用场景。",content:{overview:"元组是有序、不可变的序列，用圆括号创建，元素之间用逗号分隔。元组适合保存固定结构的数据，例如坐标、日期和函数的多返回值。元素不可变意味着元组可以作为字典的键，但前提是元组中的所有元素都可哈希。",sections:[{heading:"创建与访问",text:"元组可以用圆括号创建，也可以省略括号，只写逗号分隔的值。单元素元组必须在元素后加逗号，否则会被当作普通表达式。元组支持索引、切片、`len()`、`in`、`count()` 和 `index()`，但不支持增删改。",code:`point = (10, 20)
same = 10, 20
single = (42,)
not_tuple = (42)

print(point, same)
print(type(single).__name__, type(not_tuple).__name__)
print(point[0], point[-1])
print(point[0:2])
print(10 in point)`},{heading:"不可变性与内容",text:"元组的不可变是指元组保存的引用不能替换。如果元组中包含列表等可变对象，列表的内容仍然可以修改，但元组本身仍然指向同一个列表。需要完全不可变的数据结构时，应确保所有元素都是不可变类型。",code:`t = (1, 2, [3, 4])
t[2].append(5)
print(t)

try:
    t[0] = 99
except TypeError as exc:
    print("TypeError:", exc)`},{heading:"运算与解包",text:"元组支持加号连接、星号重复和成员判断。解包把元组中的元素依次赋给多个名称，左右数量必须一致；星号名称接收剩余元素。函数返回多个值时，本质上是返回一个元组，调用方可以直接解包。",code:`a = (1, 2)
b = (3, 4)
print(a + b)
print(a * 2)

x, y = a
print(x, y)

first, *middle, last = (1, 2, 3, 4, 5)
print(first, middle, last)

def min_max(values):
    return min(values), max(values)

low, high = min_max([3, 1, 4, 1, 5])
print(low, high)`},{heading:"元组与列表的选择",text:"需要修改内容时使用列表，需要固定结构或作为字典键时使用元组。元组占用的内存通常更少，创建和访问速度也略快。函数返回多个值时使用元组，可以避免调用方修改返回值；配置项、坐标和数据库记录也适合用元组表示。",table:{headers:["对比项","列表","元组"],rows:[["可变性","可变","不可变"],["语法","[1, 2, 3]","(1, 2, 3)"],["能否作为字典键","不能","元素可哈希时可以"],["内存占用","较大","较小"],["典型场景","动态集合、频繁增删","固定记录、多返回值"]]}}],codeExample:`def divide(a, b):
    quotient = a // b
    remainder = a % b
    return quotient, remainder

q, r = divide(17, 5)
print(f"17 = 5 * {q} + {r}")`,takeaways:["元组是有序不可变序列，单元素元组必须带逗号","元组不可变指引用不可变，内部可变对象仍可修改","函数返回多个值时本质上是返回元组","需要固定结构或字典键时优先使用元组"],tips:["写单元素元组时不要漏掉逗号，(42) 是整数而不是元组。","元组解包可以让多返回值函数的调用代码更清晰。"]}},{id:"p2_set",title:"集合 set",stage:"Python 容器",summary:"集合的创建、增删、集合运算与去重场景。",content:{overview:"集合是无序、元素唯一的容器，用花括号或 `set()` 创建。集合要求元素可哈希，主要用于去重、成员判断和集合运算。空集合必须写成 `set()`，因为 `{}` 表示空字典。",sections:[{heading:"创建与特性",text:"集合会自动去除重复元素，元素的存储顺序不保证与插入顺序一致。集合不支持索引和切片，但支持 `in` 判断，平均时间复杂度为 `O(1)`。创建集合时传入可迭代对象，重复值只保留一个。",code:`numbers = {1, 2, 2, 3, 4}
print(numbers)
print(len(numbers))
print(2 in numbers)

empty = set()
print(type(empty).__name__, len(empty))

letters = set("hello")
print(letters)`},{heading:"增删与判断",text:"`add()` 添加一个元素，`update()` 添加多个元素，`remove()` 删除指定元素但元素不存在时抛 `KeyError`，`discard()` 删除元素且不存在时不报错，`pop()` 删除并返回任意一个元素，`clear()` 清空集合。集合没有顺序，因此不能按索引删除。",table:{headers:["方法","作用","元素不存在时"],rows:[["`add(x)`","添加一个元素","正常添加"],["`update(iterable)`","添加多个元素","正常添加"],["`remove(x)`","删除指定元素","抛出 KeyError"],["`discard(x)`","删除指定元素","静默忽略"],["`pop()`","删除并返回任意元素","集合为空时抛 KeyError"],["`clear()`","清空集合","无"]]},code:`s = {1, 2, 3}
s.add(4)
s.update([5, 6])
print(s)

s.remove(2)
s.discard(99)
print(s)

value = s.pop()
print("弹出的元素:", value, "剩余:", s)`},{heading:"集合运算",text:"集合支持并集、交集、差集和对称差集。运算符写法更简洁，方法写法可以接收任意可迭代对象。`issubset()`、`issuperset()`、`isdisjoint()` 用于判断集合之间的关系。集合运算不会修改原集合，除非使用 update 系列方法。",table:{headers:["运算","运算符","方法","结果"],rows:[["并集","a | b","`a.union(b)`","两个集合的全部元素"],["交集","a & b","`a.intersection(b)`","同时存在的元素"],["差集","a - b","`a.difference(b)`","在 a 中但不在 b 中"],["对称差集","a ^ b","`a.symmetric_difference(b)`","只在一个集合中的元素"]]},code:`a = {1, 2, 3, 4}
b = {3, 4, 5, 6}

print("并集:", a | b)
print("交集:", a & b)
print("差集:", a - b)
print("对称差集:", a ^ b)

print("子集:", {1, 2}.issubset(a))
print("超集:", a.issuperset({1, 2}))
print("无交集:", a.isdisjoint({7, 8}))`},{heading:"应用场景",text:"集合最常见的用途是去重和成员判断。把列表转换为集合可以快速去重，但会丢失顺序；需要保留顺序时可以使用 `dict.fromkeys()`。集合还适合做权限判断、标签匹配和数学集合运算。由于集合元素必须可哈希，列表和字典不能直接放入集合。",code:`words = ["python", "java", "python", "c", "java"]
unique = set(words)
print(unique)
print("保持顺序去重:", list(dict.fromkeys(words)))

required = {"read", "write"}
owned = {"read", "write", "delete"}
print("权限是否齐全:", required.issubset(owned))
print("缺少权限:", required - owned)`}],codeExample:`tags_a = {"python", "tutorial", "beginner"}
tags_b = {"python", "data", "beginner"}
print("共同标签:", tags_a & tags_b)
print("仅 A 有:", tags_a - tags_b)
print("全部标签:", tags_a | tags_b)`,takeaways:["集合无序、元素唯一，空集合写成 `set()`","add 添加元素，`remove` 不存在时报错，discard 不报错","集合支持并集、交集、差集和对称差集","集合适合去重和 `O(1)` 成员判断，但会丢失顺序"],tips:["需要保留原顺序去重时，使用 `list(dict.fromkeys(seq))`。","集合元素必须可哈希，列表和字典不能直接放入集合。"]}},{id:"p2_dict",title:"字典 dict",stage:"Python 容器",summary:"字典的创建、访问、增删、遍历与键的要求。",content:{overview:"字典是键值对映射，用花括号创建，键必须可哈希且唯一。字典在 Python 3.7 之后保持插入顺序，支持按键快速查找、修改和删除。字典适合表示结构化数据、配置项和计数表。",sections:[{heading:"创建与访问",text:"字典用 `{键: 值}` 创建，也可以用 `dict()` 构造函数或键值对序列创建。通过方括号按键访问，键不存在时抛出 `KeyError`；`get()` 在键不存在时返回 `None` 或指定的默认值，更适合处理可能缺失的字段。",code:`user = {"name": "Alice", "age": 18}
print(user["name"])
print(user.get("age"))
print(user.get("email"))
print(user.get("email", "未填写"))

empty = {}
print(type(empty).__name__)

pairs = dict([("a", 1), ("b", 2)])
print(pairs)`},{heading:"修改、添加与删除",text:"给已有键赋值会修改值，给不存在的键赋值会新增键值对。`update()` 可以批量合并另一个字典或键值对序列。`del` 按键删除，`pop()` 删除并返回值，`popitem()` 删除最后插入的键值对，`clear()` 清空字典。",table:{headers:["操作","写法","键不存在时"],rows:[["读取","`d[key]`","抛出 KeyError"],["安全读取","`d.get(key, default)`","返回默认值"],["新增或修改","`d[key] = value`","新增键值对"],["批量更新","`d.update(other)`","合并键值对"],["删除","`del d[key]`","抛出 KeyError"],["弹出","`d.pop(key, default)`","返回默认值"],["清空","`d.clear()`","无"]]},code:`user = {"name": "Alice", "age": 18}
user["age"] = 19
user["city"] = "Beijing"
print(user)

user.update({"age": 20, "email": "alice@example.com"})
print(user)

removed = user.pop("city")
print("删除的城市:", removed)
print("剩余字段:", user)`},{heading:"遍历字典",text:"`keys()`、`values()`、`items()` 分别返回键、值和键值对的视图。视图是动态的，字典修改后会反映最新内容。遍历时直接使用 `for key in d` 等价于遍历 `keys()`。需要同时取得键和值时使用 `items()`，并用元组解包。",code:`scores = {"Alice": 88, "Bob": 95, "Cara": 79}

for name in scores:
    print(name, scores[name])

for name, score in scores.items():
    print(f"{name}: {score}")

print("所有键:", list(scores.keys()))
print("所有值:", list(scores.values()))
print("键值对:", list(scores.items()))`},{heading:"键的要求与常用方法",text:"字典的键必须可哈希，字符串、数字、元组常用作键，列表和字典不能作为键。`setdefault()` 在键不存在时插入默认值并返回该值，适合分组和计数。`in` 判断的是键是否存在，不是值。字典的查找、插入和删除平均为 `O(1)`。",code:`groups = {}
for word in ["apple", "avocado", "banana", "blueberry"]:
    groups.setdefault(word[0], []).append(word)
print(groups)

counts = {}
for char in "hello":
    counts[char] = counts.get(char, 0) + 1
print(counts)

print("name" in {"name": "Alice"})
print("Alice" in {"name": "Alice"})`}],codeExample:`inventory = {"apple": 12, "banana": 5}
inventory["orange"] = 8
inventory["apple"] -= 3
for name, count in inventory.items():
    print(f"{name}: {count}")
print("总库存:", sum(inventory.values()))`,takeaways:["字典是键值映射，键必须可哈希且唯一","方括号访问缺失键会报错，`get()` 可以返回默认值","update 批量合并，`pop` 删除并返回值","`items()` 用于同时遍历键和值，查找平均为 `O(1)`"],tips:["读取可能不存在的字段时优先使用 `get()`，避免 `KeyError`。","统计计数可以用 `dict.get(key, 0)` + 1 或 `collections.Counter`。"]}},{id:"p2_list_deep",title:"列表进阶：负索引、切片步长与排序",stage:"Python 容器",summary:"自定义排序、深浅拷贝、列表推导式与复杂度取舍。",content:{overview:"列表的进阶用法集中在排序、复制、推导式和性能取舍上。排序可以按自定义键；复制分为浅拷贝和深拷贝；推导式用一行表达式生成列表；不同操作的复杂度差异决定了大数据量下的写法。",sections:[{heading:"自定义排序",text:"`sort()` 和 `sorted()` 的 `key` 参数接收一个函数，列表元素会先传给该函数，再按返回值排序。`key` 适合提取字典字段、字符串长度或大小写不敏感的键。`reverse=True` 表示降序。排序是稳定的，相等元素的相对顺序保持不变。",code:`students = [
    {"name": "Alice", "score": 88},
    {"name": "Bob", "score": 95},
    {"name": "Cara", "score": 79},
]

students.sort(key=lambda item: item["score"], reverse=True)
for student in students:
    print(student["name"], student["score"])

words = ["Python", "is", "readable"]
print(sorted(words, key=len))
print(sorted(words, key=str.lower))`},{heading:"浅拷贝与深拷贝",text:"赋值语句不会复制列表，只让两个名称指向同一个对象。切片、`list()`、`copy()` 产生浅拷贝：外层列表是新的，内层可变对象仍然共享。`copy.deepcopy()` 递归复制所有层级，适合嵌套结构。判断是否需要深拷贝，取决于修改内层对象时是否希望影响原数据。",code:`import copy

original = [[1, 2], [3, 4]]
alias = original
shallow = original[:]
deep = copy.deepcopy(original)

shallow[0].append(99)
print("original:", original)
print("shallow:", shallow)

deep[1].append(100)
print("deep:", deep)
print("original:", original)`},{heading:"列表推导式",text:"列表推导式的基本形式是 [表达式 `for` 变量 `in` 可迭代对象 `if` 条件]。它适合从现有序列生成新列表，比等价的 `for` 循环更紧凑。多层 `for` 可以展平嵌套结构，但超过两层后应改用普通循环，以免可读性下降。推导式会一次性生成完整列表，数据量很大时应考虑生成器表达式。",code:`squares = [x ** 2 for x in range(10)]
print(squares)

evens = [x for x in range(20) if x % 2 == 0]
print(evens)

matrix = [[1, 2, 3], [4, 5, 6]]
flat = [n for row in matrix for n in row]
print(flat)

pairs = [(x, y) for x in range(3) for y in range(3) if x != y]
print(pairs)`},{heading:"性能与数据结构选择",text:"列表尾部追加和弹出是 `O(1)`，按索引访问是 `O(1)`，在中间插入或删除是 `O(n)`，按值查找也是 `O(n)`。需要频繁在两端操作时使用 `collections.deque`；需要快速判断元素是否存在时使用 `set`；需要按键查找时使用 `dict`。选择合适的数据结构，比在列表上做微优化更有效。",table:{headers:["操作","列表","说明"],rows:[["按索引访问","`O(1)`","直接定位"],["尾部 append / pop","`O(1)`","适合栈"],["中间 insert / remove","`O(n)`","需要移动后续元素"],["按值查找 index / remove","`O(n)`","逐个比较"],["成员判断 in","`O(n)`","集合和字典为 `O(1)`"]]},code:`from collections import deque

queue = deque([1, 2, 3])
queue.append(4)
queue.appendleft(0)
print(queue)
print(queue.popleft(), queue.pop())
print(queue)`}],codeExample:`records = [
    ("Alice", 88),
    ("Bob", 95),
    ("Cara", 79),
]
ranked = sorted(records, key=lambda item: item[1], reverse=True)
for name, score in ranked:
    print(f"{name}: {score}")`,takeaways:["`key` 参数决定排序依据，`reverse` 控制升降序","切片和 `copy()` 是浅拷贝，`deepcopy()` 递归复制","推导式适合生成新列表，嵌套过深时改用普通循环","根据操作复杂度选择 `list`、`deque`、`set` 或 `dict`"],tips:["排序键需要多次计算时，可以先构造 `(key, value)` 元组再排序。","不要在推导式中执行有副作用的操作，推导式应保持表达式语义。"]}},{id:"p2_nested_unpack",title:"嵌套容器与多级索引",stage:"Python 容器",summary:"嵌套容器的逐层访问、解包与深浅拷贝。",content:{overview:"嵌套容器是把列表、元组、字典等结构组合在一起的数据形式，常见于 JSON、矩阵和配置数据。访问嵌套元素需要逐层索引，解包可以按结构拆分数据，浅拷贝与深拷贝决定了修改是否会影响原对象。",sections:[{heading:"嵌套结构与逐层访问",text:"嵌套列表用 `matrix[row][column]` 访问，嵌套字典用 `data[key][key]` 访问。混合结构可能同时包含列表和字典，访问时应按实际层级书写。层级过深时，可以先把中间结果赋给变量，避免一行中出现过多下标。",code:`matrix = [[1, 2, 3], [4, 5, 6]]
print(matrix[0][1])

data = {
    "users": [
        {"name": "Alice", "roles": ["admin", "editor"]},
        {"name": "Bob", "roles": ["viewer"]},
    ]
}
first = data["users"][0]
print(first["name"])
print(first["roles"][0])`},{heading:"嵌套解包",text:"解包可以嵌套，左侧的结构应与右侧一致。星号可以接收剩余元素。嵌套解包适合处理固定格式的返回值，但结构复杂时可读性会下降，此时应改用索引或命名元组。",code:`point = (3, 4)
x, y = point
print(x, y)

records = [("Alice", 88), ("Bob", 95)]
for name, score in records:
    print(name, score)

nested = (1, (2, 3), 4)
a, (b, c), d = nested
print(a, b, c, d)

first, *rest = [1, 2, 3, 4]
print(first, rest)`},{heading:"浅拷贝与深拷贝",text:"嵌套容器的赋值和切片只复制外层引用，内层对象仍然共享。修改内层列表或字典时，原数据也会变化。需要完全独立的副本时使用 `copy.deepcopy()`。浅拷贝适合内层对象不可变的场景，深拷贝适合嵌套可变结构。",code:`import copy

original = {"items": [1, 2, 3]}
shallow = original.copy()
shallow["items"].append(4)
print("original:", original)

deep = copy.deepcopy(original)
deep["items"].append(5)
print("original:", original)
print("deep:", deep)`},{heading:"常见错误",text:"嵌套访问最常见的错误是层级写错、键不存在和浅拷贝导致的数据污染。访问前应确认数据结构，必要时使用 `get()` 和类型判断。修改嵌套数据前，先确认当前对象是原数据的引用还是副本。",table:{headers:["错误","原因","处理方式"],rows:[["IndexError","下标超出范围","检查列表长度和索引"],["KeyError","字典中不存在该键","使用 `get()` 或先判断 in"],["TypeError","对不可下标对象使用 []","确认对象类型"],["数据被意外修改","浅拷贝共享内层对象","使用 deepcopy 或避免修改内层"]]},code:`data = {"user": {"name": "Alice"}}
print(data.get("user", {}).get("email", "未填写"))

try:
    print(data["user"]["email"])
except KeyError as exc:
    print("KeyError:", exc)`}],codeExample:`orders = [
    {"id": 1, "items": [{"name": "apple", "qty": 2}]},
    {"id": 2, "items": [{"name": "banana", "qty": 5}]},
]
for order in orders:
    total = sum(item["qty"] for item in order["items"])
    print(f"订单 {order['id']} 数量合计: {total}")`,takeaways:["嵌套容器按层级逐层索引，复杂结构可以先取中间变量","嵌套解包的左侧结构必须与右侧一致","浅拷贝只复制外层，深拷贝递归复制所有层级","嵌套访问要防范 `IndexError`、`KeyError` 和类型错误"],tips:["处理 JSON 风格数据时，先用 `type()` 或 `isinstance()` 确认当前层级类型。","修改嵌套数据前，确认对象是原数据的引用还是副本。"]}},{id:"p2_set_deep",title:"集合进阶：删除、子集与推导式",stage:"Python 容器",summary:"集合推导式、`frozenset`、哈希约束与查找性能。",content:{overview:"集合的进阶内容包括集合推导式、不可变集合 `frozenset`、哈希约束和运算性能。集合推导式用于从序列生成集合，`frozenset` 可以作为字典键或另一个集合的元素，哈希约束决定了哪些对象能放入集合。",sections:[{heading:"集合推导式",text:"集合推导式与列表推导式语法相同，只是使用花括号。结果会自动去重，顺序不保证。集合推导式适合从序列中提取满足条件的唯一值。",code:`numbers = [1, 2, 2, 3, 4, 4, 5]
squares = {n ** 2 for n in numbers}
print(squares)

words = ["Python", "python", "JAVA", "java"]
lower = {w.lower() for w in words}
print(lower)`},{heading:"frozenset",text:"`frozenset` 是不可变的集合，创建后不能增删元素。它可以作为字典的键，也可以放入另一个集合。普通集合是可变对象，不能作为字典键。需要集合语义又要求可哈希时，使用 `frozenset`。",code:`fs = frozenset([1, 2, 3])
print(fs)

mapping = {fs: "value"}
print(mapping[fs])

nested = {frozenset([1, 2]), frozenset([3, 4])}
print(nested)

try:
    bad = {{1, 2}: "value"}
except TypeError as exc:
    print("TypeError:", exc)`},{heading:"哈希约束与常见错误",text:"集合和字典依赖哈希值定位元素，因此元素必须可哈希。整数、浮点数、字符串、元组是可哈希的；列表、字典、集合不可哈希。元组只有在其所有元素都可哈希时才能放入集合。修改可变对象的内容会改变哈希值，因此可变对象不能作为集合元素。",code:`print(hash("python"))
print(hash((1, 2)))

for value in ([1, 2], {"a": 1}, {1, 2}):
    try:
        hash(value)
    except TypeError:
        print(type(value).__name__, "不可哈希")`},{heading:"运算性能与选择",text:"集合的成员判断平均为 `O(1)`，比列表的 `O(n)` 快得多。集合运算的时间复杂度与元素数量相关，但通常优于嵌套循环。集合不保存顺序，需要顺序或索引时使用列表；需要键值映射时使用字典。",table:{headers:["操作","列表","集合"],rows:[["成员判断 in","`O(n)`","平均 `O(1)`"],["去重","需要额外逻辑","直接转换"],["按索引访问","支持","不支持"],["保持插入顺序","支持","不支持"]]},code:`import time

data = list(range(10000))
target = 9999

start = time.perf_counter()
print(target in data)
print("列表查找耗时:", time.perf_counter() - start)

data_set = set(data)
start = time.perf_counter()
print(target in data_set)
print("集合查找耗时:", time.perf_counter() - start)`}],codeExample:`visited = {"home", "about", "home", "contact"}
print("去重后的页面:", visited)
print("是否访问过 about:", "about" in visited)
print("未访问页面:", {"home", "about", "contact"} - visited)`,takeaways:["集合推导式自动去重，顺序不保证","`frozenset` 不可变，可作为字典键或集合元素","集合元素必须可哈希，列表和字典不能直接放入","成员判断使用集合平均为 `O(1)`，优于列表"],tips:["需要可哈希的集合时使用 `frozenset`。","集合运算不会修改原集合，update 系列方法才会原位修改。"]}},{id:"p2_dict_deep",title:"字典进阶：setdefault、copy 与 in",stage:"Python 容器",summary:"字典推导式、合并、嵌套访问与 `defaultdict`。",content:{overview:"字典的进阶用法包括字典推导式、合并、嵌套结构和默认值处理。推导式可以从序列生成字典；| 运算符和 `update()` 可以合并字典；嵌套字典适合表示 JSON 风格的数据；`defaultdict` 和 `Counter` 可以简化分组与计数。",sections:[{heading:"字典推导式",text:"字典推导式的基本形式是 {键表达式: 值表达式 `for` 变量 `in` 可迭代对象 `if` 条件}。它适合把两个序列组合成映射，或对现有字典进行筛选和转换。键必须唯一，重复键会保留最后一次的值。",code:`names = ["Alice", "Bob", "Cara"]
scores = [88, 95, 79]

mapping = {name: score for name, score in zip(names, scores)}
print(mapping)

passed = {name: score for name, score in mapping.items() if score >= 80}
print(passed)

squares = {n: n ** 2 for n in range(1, 6)}
print(squares)`},{heading:"字典合并",text:"Python 3.9 起可以使用 | 运算符合并两个字典，右侧字典的同名键会覆盖左侧。|= 原位更新。`{**a, **b}` 是更早版本常用的写法，效果相同。`update()` 会直接修改原字典。合并时应注意键冲突的覆盖顺序。",code:`defaults = {"theme": "light", "font_size": 14}
user = {"font_size": 16, "lang": "zh"}

merged = defaults | user
print(merged)
print("defaults 未变:", defaults)

combined = {**defaults, **user}
print(combined)

copy = defaults.copy()
copy.update(user)
print(copy)`},{heading:"嵌套字典与安全访问",text:"嵌套字典用逐层索引访问，层级较深时容易触发 `KeyError`。可以使用 `get()` 逐层读取，或借助 `collections.defaultdict` 自动创建缺失层级。修改嵌套字典时要注意浅拷贝问题，`copy()` 只复制外层。",code:`data = {
    "user": {
        "name": "Alice",
        "address": {"city": "Beijing", "zip": "100000"},
    }
}
print(data["user"]["address"]["city"])
print(data.get("user", {}).get("phone", "未填写"))

from collections import defaultdict
tree = defaultdict(dict)
tree["user"]["name"] = "Bob"
print(dict(tree))`},{heading:"defaultdict 与 Counter",text:"`defaultdict` 在访问不存在的键时自动调用工厂函数创建默认值，适合分组。`Counter` 专门用于计数，支持 `most_common()`、`update()` 和算术运算。两者都位于 `collections` 模块，能减少手写判断。",code:`from collections import defaultdict, Counter

groups = defaultdict(list)
for word in ["apple", "avocado", "banana"]:
    groups[word[0]].append(word)
print(dict(groups))

counter = Counter("hello")
print(counter)
print(counter.most_common(2))

counter.update("world")
print(counter)`}],codeExample:`records = [
    {"name": "Alice", "score": 88},
    {"name": "Bob", "score": 95},
    {"name": "Cara", "score": 79},
]
by_name = {item["name"]: item["score"] for item in records}
print(by_name)
print("最高分:", max(by_name.values()))`,takeaways:["字典推导式适合组合序列、筛选和转换映射","| 和 |= 可以合并字典，右侧同名键覆盖左侧","嵌套字典访问应使用 `get()` 或 `defaultdict` 避免 `KeyError`","`Counter` 用于计数，`defaultdict` 用于分组"],tips:["合并配置时把默认值放在左侧、用户配置放在右侧。","嵌套字典的 `copy()` 是浅拷贝，修改内层会影响原数据。"]}},{id:"p2_tuple_deep",title:"元组进阶与类型互转",stage:"Python 容器",summary:"命名元组、字典键、参数解包与内存占用。",content:{overview:"元组的进阶用法包括命名元组、作为字典键、函数参数解包和性能取舍。命名元组让固定结构的元组拥有字段名，兼顾可读性和轻量性；可哈希元组可以作为字典的键；星号解包可以处理不定数量的返回值。",sections:[{heading:"命名元组",text:"`collections.namedtuple` 创建一个带字段名的元组子类。实例既可以用索引访问，也可以用属性访问，还支持 `_asdict()` 转换为字典。命名元组比普通类更轻量，适合表示坐标、配置项和简单的数据记录。",code:`from collections import namedtuple

Point = namedtuple("Point", ["x", "y"])
p = Point(3, 4)
print(p)
print(p.x, p.y)
print(p[0], p[1])
print(p._asdict())`},{heading:"元组作为字典键",text:"字典的键必须可哈希。元组本身可哈希，前提是其中的所有元素都可哈希。包含列表的元组不能作为键。利用这一特性，可以用元组表示多维坐标或复合主键。",code:`locations = {
    (39.9, 116.4): "北京",
    (31.2, 121.5): "上海",
}
print(locations[(39.9, 116.4)])

try:
    bad = {(1, [2, 3]): "value"}
except TypeError as exc:
    print("TypeError:", exc)`},{heading:"参数解包与返回值",text:"在函数调用中，星号可以把元组或列表解包为位置参数，双星号可以把字典解包为关键字参数。函数定义中的星号参数则用于收集多余的位置参数。理解这两个方向的解包，有助于阅读标准库和第三方库的接口。",code:`def distance(x1, y1, x2, y2):
    return ((x2 - x1) ** 2 + (y2 - y1) ** 2) ** 0.5

start = (0, 0)
end = (3, 4)
print(distance(*start, *end))

def collect(*args, **kwargs):
    print("位置参数:", args)
    print("关键字参数:", kwargs)

collect(1, 2, 3, name="Alice", age=18)`},{heading:"性能与内存",text:"元组比列表占用更少内存，创建速度也更快。元组没有预留扩容空间，长度固定；列表会预留额外容量以支持快速追加。数据量很大且不需要修改时，元组可以降低内存占用。需要频繁增删时仍应使用列表。",code:`import sys

t = (1, 2, 3, 4, 5)
l = [1, 2, 3, 4, 5]
print("tuple 字节数:", sys.getsizeof(t))
print("list 字节数:", sys.getsizeof(l))
print("tuple 长度固定:", len(t))`}],codeExample:`from collections import namedtuple

Record = namedtuple("Record", ["name", "score"])
records = [Record("Alice", 88), Record("Bob", 95)]
for record in records:
    print(f"{record.name}: {record.score}")`,takeaways:["`namedtuple` 让元组拥有字段名，适合轻量数据记录","元组作为字典键时，所有元素都必须可哈希","星号用于位置参数解包，双星号用于关键字参数解包","元组比列表更省内存，适合固定长度的数据"],tips:["命名元组适合字段固定、不需要方法的场景；需要行为时使用 `dataclass` 或普通类。","用元组表示复合键时，确保每个分量都是不可变且可哈希的。"]}},{id:"p2_del_truth",title:"del 语句与布尔真值",stage:"Python 容器",summary:"`del` 语句、引用关系与对象的真值判定。",content:{overview:"`del` 语句用于删除名称绑定或容器元素，真值判定决定对象在条件语句中被视为真还是假。两者都与对象的引用和内容有关：`del` 删除的是名称，不是对象本身；真值判定依据对象的长度、数值或自定义的 `__bool__` 方法。",sections:[{heading:"del 语句",text:"`del` 可以删除变量名、列表元素、字典键和切片。删除名称后，该名称不再存在，再次访问会触发 `NameError`；删除容器元素会直接修改容器。`del` 不会立即释放对象内存，对象没有任何引用后才由垃圾回收处理。",code:`value = 10
del value
try:
    print(value)
except NameError:
    print("value 已删除")

numbers = [1, 2, 3, 4, 5]
del numbers[1]
print(numbers)
del numbers[1:3]
print(numbers)

data = {"a": 1, "b": 2}
del data["a"]
print(data)`},{heading:"真值判定",text:"在 `if`、`while` 和逻辑运算中，对象会被转换为布尔值。`None`、`False`、数值零、空字符串、空列表、空元组、空字典和空集合都判定为 `False`，其余对象判定为 `True`。自定义类可以通过 `__bool__` 或 `__len__` 控制真值。",table:{headers:["对象","`bool()`","说明"],rows:[["None","False","空值"],["0、0.0","False","数值零"],['""',"False","空字符串"],["[]、()、{}、`set()`","False","空容器"],['"0"',"True","非空字符串"],["[0]","True","包含元素的列表"]]},code:`values = [None, 0, "", [], {}, set(), "0", [0], -1]
for value in values:
    print(f"{repr(value):<8} -> {bool(value)}")`},{heading:"del 与真值的常见组合",text:"删除字典键前先用 `in` 判断可以避免 `KeyError`；删除列表元素前确认索引范围可以避免 `IndexError`。条件判断中直接使用容器本身，比比较长度更简洁。需要区分 `None` 与空容器时，使用 `is None` 单独判断。",code:`data = {"name": "Alice"}
if "email" in data:
    del data["email"]
print(data)

items = []
if not items:
    print("列表为空")

value = None
if value is None:
    print("value 是 None")
elif not value:
    print("value 为假值但不是 None")`},{heading:"引用与对象生命周期",text:"多个名称可以引用同一个对象，删除其中一个名称不会影响其他名称。容器中的元素也是引用，删除容器元素只是移除该引用。理解引用关系可以避免误以为 `del` 会立即销毁对象。",code:`a = [1, 2, 3]
b = a
del a
print("b 仍然可用:", b)

items = [[1, 2], [3, 4]]
inner = items[0]
del items[0]
print("inner 仍然可用:", inner)
print("items:", items)`}],codeExample:`inventory = {"apple": 3, "banana": 0, "orange": 5}
for name in list(inventory):
    if not inventory[name]:
        del inventory[name]
print(inventory)`,takeaways:["`del` 删除名称绑定或容器元素，不保证立即释放对象","空值、零值和空容器判定为 `False`","条件判断直接使用容器本身，比比较长度更简洁","区分 `None` 与空容器时使用 `is None`"],tips:["遍历字典并删除键时，先复制键列表或使用字典推导式生成新字典。","`del` 列表切片会直接修改原列表，操作前确认是否需要保留原数据。"]}}]},av={id:"stage3",title:"Python 控制流",icon:"alt_route",topics:[{id:"p3_ifelse",title:"条件判断 if / else",stage:"Python 控制流",summary:"`if`、`elif`、`else` 的分支结构、条件表达式与模式匹配。",content:{overview:"条件判断让程序根据表达式的真假选择执行路径。`if` 语句检查一个条件，条件成立时执行对应代码块；`elif` 提供额外分支；`else` 处理所有条件都不成立的情况。多个分支互斥，只有第一个成立的分支会被执行。",sections:[{heading:"基本语法与执行顺序",text:"`if`、`elif`、`else` 后面必须写冒号，子代码块通过缩进划分。解释器自上而下依次判断条件，遇到第一个为真的分支就执行该分支，并跳过其余分支。`elif` 可以出现多次，`else` 最多一次且必须放在最后。条件表达式可以是比较运算、逻辑运算，也可以直接使用对象本身。",code:`score = 88

if score >= 90:
    grade = "A"
elif score >= 80:
    grade = "B"
elif score >= 70:
    grade = "C"
else:
    grade = "D"

print(f"分数 {score}，等级 {grade}")`,notes:"缩进不一致会触发 `IndentationError`。同一代码块内必须使用相同的缩进量，PEP 8 建议每级 4 个空格。"},{heading:"条件表达式与真值",text:"比较运算符返回布尔值，`and`、`or`、`not` 用于组合条件。条件位置可以直接放对象，解释器会按真值规则判断：`None`、数值零、空字符串和空容器为假，其余为真。判断对象是否为空时，直接写 `if items:` 比 `if len(items) > 0:` 更简洁。",table:{headers:["写法","含义","说明"],rows:[["`score >= 60`","比较运算","返回 True 或 False"],["`0 <= score <= 100`","链式比较","两个条件同时成立"],["is_member and `score >= 80`","逻辑与","两侧都为真才成立"],["not items","逻辑非","容器为空时为 True"],["`if value is None:`","身份判断","判断空值应使用 is"]]},code:`items = []
value = None

if not items:
    print("列表为空")

if value is None:
    print("value 是 None")

age = 25
if 18 <= age < 60:
    print("处于劳动年龄范围")`},{heading:"条件表达式（三元运算）",text:"简单的二选一赋值可以用条件表达式写成一行，语法为「值1 `if` 条件 `else` 值2」。条件成立返回前面的值，否则返回后面的值。嵌套条件表达式可以继续叠加，但超过两层后应改为 `if` 语句，避免阅读困难。",code:`score = 72
status = "及格" if score >= 60 else "不及格"
print(status)

level = "优秀" if score >= 90 else "及格" if score >= 60 else "不及格"
print(level)`},{heading:"match-case 模式匹配",text:"Python 3.10 引入 `match-case`，用于按结构或值匹配。`case` 后可以写字面量、多个用竖线分隔的选项、序列模式、映射模式和守卫条件。下划线 _ 是通配模式，匹配任何值。`match-case` 适合分支较多且需要解构数据的场景，普通范围判断仍以 `if-elif` 为主。",code:`command = ("move", 10, 20)

match command:
    case ("move", x, y):
        print(f"移动到 ({x}, {y})")
    case ("quit",):
        print("退出")
    case _:
        print("未知命令")`},{heading:"常见错误",text:"条件判断中最常见的错误包括把赋值号 `=` 当成比较号 `==`、用 `==` 直接比较浮点数、以及分支顺序不合理导致某些条件永远无法到达。浮点数受二进制表示限制，比较时应判断差值是否小于容差。范围判断应从范围小到范围大排列，或使用互不重叠的条件。",code:`a = 0.1 + 0.2
b = 0.3
print("直接比较:", a == b)
print("容差比较:", abs(a - b) < 1e-9)

# 下面这行把 == 写成 =，会触发 SyntaxError
# if value = 5:
#     print("无法运行")`,callouts:[{variant:"error",label:"注意",content:"`if` 语句的条件末尾必须写冒号。把 `==` 写成 `=` 不会得到布尔值，而是触发 `SyntaxError`。"}]}],codeExample:`def classify(number):
    if number > 0:
        return "正数"
    if number < 0:
        return "负数"
    return "零"

for value in (12, -5, 0):
    print(value, classify(value))`,takeaways:["`if`、`elif`、`else` 互斥，只执行第一个成立的分支","条件可以直接使用对象，空值和零值按假处理","简单二选一可以用条件表达式，复杂分支仍用 `if` 语句","`match-case` 适合结构化匹配，普通范围判断用 `if-elif`"],tips:["范围判断按从窄到宽排列，避免前面的条件覆盖后面的情况。","嵌套层级过深时，把不满足条件的情况提前返回，可以减少缩进。"]}},{id:"p3_while",title:"while 循环",stage:"Python 控制流",summary:"`while` 循环的语法、`break`、`continue`、`else` 与死循环防范。",content:{overview:"`while` 循环在条件为真时反复执行同一段代码，适合循环次数无法预先确定的场景。循环变量需要在进入循环前初始化，并在循环体内更新，否则条件永远成立，形成死循环。",sections:[{heading:"基本语法与执行流程",text:"`while` 后写条件表达式和冒号，缩进部分为循环体。每轮循环开始前重新判断条件，为真则执行循环体，为假则退出。循环体必须改变影响条件的变量，或者通过 `break` 主动结束。计数循环、状态循环和交互式读取都适合用 `while` 实现。",code:`count = 1
total = 0

while count <= 5:
    total += count
    print(f"第 {count} 轮，累计 {total}")
    count += 1

print("最终结果:", total)`},{heading:"break、continue 与 else",text:"`break` 立即结束整个循环，`continue` 跳过本轮剩余语句并进入下一轮条件判断。`while` 的 `else` 子句在循环因条件为假而自然结束时执行，被 `break` 中断时不会执行。这一结构适合「循环结束后判断是否找到目标」的场景。",code:`number = 1
while number <= 10:
    if number == 6:
        print("找到 6，提前结束")
        break
    number += 1
else:
    print("没有找到 6")

print("循环结束后的 number:", number)`,callouts:[{variant:"primary",label:"执行规则",content:"`else` 是否执行只取决于循环是否被 `break` 中断，与循环体内部是否出现异常无关。"}]},{heading:"死循环的识别与避免",text:"条件恒为真、循环体内没有 `break`，或者循环变量没有更新，都会导致死循环。编写时应确认三点：循环变量有初值，循环体内会改变该变量，条件最终会变为假。需要人为构造无限循环时，使用 `while True` 并在明确位置 `break`，便于阅读。",code:`# 安全的计数循环
count = 0
while count < 3:
    print("第", count + 1, "次")
    count += 1

# 有意为之的无限循环，由 break 退出
attempt = 0
while True:
    attempt += 1
    if attempt >= 3:
        print("达到最大尝试次数")
        break`},{heading:"常见应用",text:"`while` 常用于按位拆分数字、读取不定长输入、重试操作和状态机。与 `for` 相比，`while` 更关注「条件是否仍然成立」，不依赖可迭代对象。循环次数已知或需要遍历序列时，`for` 更清晰。",code:`number = 12345
digits = []

while number > 0:
    digits.append(number % 10)
    number //= 10

print("各位数字:", digits)
print("数字之和:", sum(digits))`}],codeExample:`balance = 1000
rate = 0.03
years = 0

while balance < 2000:
    balance *= 1 + rate
    years += 1

print(f"{years} 年后余额为 {balance:.2f}")`,takeaways:["`while` 在条件为真时重复执行，适合次数不确定的场景","循环变量必须有初值，并在循环体内更新","`break` 立即退出，`continue` 跳过本轮剩余语句","`while-else` 的 `else` 只在循环自然结束时执行"],tips:["循环次数已知时优先使用 `for`，减少死循环的可能。","写 `while True` 时，确保循环体内存在可达的 `break`。"]}},{id:"p3_for",title:"for 循环",stage:"Python 控制流",summary:"`for` 遍历、`range` 参数、嵌套循环与 `for-else`。",content:{overview:"`for` 循环遍历可迭代对象中的元素，按顺序取出每一项执行循环体。列表、元组、字符串、字典、集合、文件和 `range()` 都可以作为遍历对象。`for` 不需要手动维护索引，也不依赖循环条件。",sections:[{heading:"遍历可迭代对象",text:"`for` 语句由循环变量和可迭代对象组成，每轮取出一个元素绑定到循环变量。遍历字符串得到单个字符，遍历字典得到键，遍历文件得到行。循环次数由可迭代对象的长度决定，循环体不能直接改变遍历顺序。",code:`languages = ["Python", "Java", "C"]
for language in languages:
    print(language, len(language))

text = "abc"
for char in text:
    print(char)

user = {"name": "Alice", "age": 18}
for key in user:
    print(key, user[key])`},{heading:"range() 的三种形式",text:"`range()` 生成整数序列，不直接创建列表。`range(stop)` 从 0 开始，`range(start, stop)` 指定起点，`range(start, stop, step)` 指定步长。区间左闭右开，`stop` 本身不包含在内。`step` 为负数时从大到小生成。",table:{headers:["写法","生成范围","示例结果"],rows:[["`range(5)`","0 到 4","0, 1, 2, 3, 4"],["`range(2, 6)`","2 到 5","2, 3, 4, 5"],["`range(0, 10, 3)`","0 到 9，步长 3","0, 3, 6, 9"],["`range(5, 0, -1)`","5 到 1，步长 -1","5, 4, 3, 2, 1"],["list(range(3))","转换为列表","[0, 1, 2]"]]},code:`for i in range(5):
    print(i, end=" ")
print()

for i in range(2, 6):
    print(i, end=" ")
print()

for i in range(10, 0, -3):
    print(i, end=" ")
print()`},{heading:"嵌套循环",text:"`for` 可以嵌套，外层每执行一次，内层完整执行一轮。嵌套常用于处理二维数据、生成组合和打印图形。内外层循环变量应使用不同名称，避免相互覆盖。嵌套层数较多时，应把内层逻辑提取为函数。",code:`for row in range(1, 4):
    for col in range(1, 4):
        print(f"{row * col:3d}", end="")
    print()

matrix = [[1, 2], [3, 4]]
for row in matrix:
    for value in row:
        print(value, end=" ")
    print()`},{heading:"for-else 与提前退出",text:"`for` 循环同样支持 `else` 子句，循环自然结束才执行，被 `break` 中断则跳过。这个结构适合查找场景：找到目标时 `break`，`else` 中处理未找到的情况。也可以用标志变量或函数返回值替代，选择可读性更好的写法。",code:`target = 7
numbers = [1, 3, 5, 7, 9]

for number in numbers:
    if number == target:
        print("找到目标:", number)
        break
else:
    print("未找到目标")`}],codeExample:`scores = [88, 92, 79, 95, 67]
total = 0
for score in scores:
    total += score

print("总分:", total)
print("平均分:", round(total / len(scores), 1))`,takeaways:["`for` 遍历可迭代对象，不需要手动维护索引","`range()` 区间左闭右开，第三个参数控制步长","嵌套循环中外层执行一次，内层完整执行一轮","`for-else` 的 `else` 只在循环未被 `break` 中断时执行"],tips:["需要同时取得索引和元素时使用 `enumerate()`，不要手写计数器。","遍历字典需要键和值时使用 `items()`，直接遍历只得到键。"]}},{id:"p3_input",title:"交互输入 input()",stage:"Python 控制流",summary:"`input()` 的返回值、数字转换、多值读取与输入校验。",content:{overview:"`input()` 从标准输入读取一行文本，并把内容作为字符串返回。程序可以用它接收用户输入，再通过类型转换和校验得到需要的数据。读取过程中解释器会暂停，直到用户按下回车或输入流结束。",sections:[{heading:"返回值与提示文字",text:"`input()` 的参数会作为提示输出到终端，末尾不加换行。返回值始终是 `str`，不包含行尾换行符。即使输入的是数字，得到的也是文本，参与算术运算前必须转换。标准输入被关闭时，`input()` 会触发 `EOFError`。",code:`# 在终端中运行时可交互输入
name = input("请输入姓名: ")
print("类型:", type(name).__name__)
print("内容:", name)`,notes:"本项目的交互终端页面不支持 `input()`，需要输入的程序请在编辑器或终端面板中运行。"},{heading:"转换为数字",text:"整数使用 `int()`，小数使用 `float()`。转换前可以先调用 `strip()` 去除首尾空白，避免多余空格导致失败。用户输入的内容无法预知，格式错误会触发 `ValueError`，实际程序应捕获异常并提示重新输入。",code:`raw = input("请输入年龄: ")
age = int(raw.strip())
print("年龄:", age, "明年:", age + 1)

price = float(input("请输入价格: "))
print("两件总价:", price * 2)

try:
    int("abc")
except ValueError as exc:
    print("ValueError:", exc)`},{heading:"一次读取多个值",text:"一行中输入多个值时，先用 `split()` 按空白或指定分隔符拆分，再用 `map()` 批量转换。`map()` 返回迭代器，可以用 `list()` 接收，也可以直接解包。拆分后的数量必须与接收变量一致，否则触发 `ValueError`。",code:`line = input("输入三个数字（空格分隔）: ")
parts = line.split()
numbers = list(map(int, parts))
print("拆分:", parts)
print("转换:", numbers)
print("总和:", sum(numbers))

a, b = map(int, input("输入两个数字: ").split())
print("a + b =", a + b)`},{heading:"输入校验与重试",text:"需要确保输入合法时，通常使用循环反复读取，直到转换成功。把读取和校验封装成函数，可以让主流程更清晰。校验失败时给出具体原因，而不是只提示「输入错误」。",code:`def read_int(prompt):
    while True:
        raw = input(prompt)
        try:
            return int(raw)
        except ValueError:
            print("请输入整数")

age = read_int("请输入年龄: ")
print("读取成功:", age)`}],codeExample:`raw = input("请输入成绩（空格分隔）: ")
scores = list(map(int, raw.split()))
print("成绩:", scores)
print(f"平均分: {sum(scores) / len(scores):.1f}")`,takeaways:["`input()` 返回字符串，提示文字会先输出","数字输入必须用 `int()` 或 `float()` 转换","非法输入触发 `ValueError`，应捕获并提示重试","多个值先用 `split()` 拆分，再用 `map()` 转换"],tips:["读取数字前先 `strip()`，可以避免首尾空格导致的转换失败。","交互终端页面不支持 `input()`，需要输入的程序在编辑器或终端面板中运行。"]}},{id:"p3_formatting",title:"字符串格式化",stage:"Python 控制流",summary:"`f-string`、格式说明符、对齐、精度与 `str.format`。",content:{overview:"字符串格式化把变量和表达式嵌入文本，生成可读的输出。Python 3 提供 `f-string`、`str.format()` 和 `%` 运算符三种方式，其中 `f-string` 语法最直接，也是新代码的推荐写法。格式说明符可以控制宽度、对齐、精度、进制和千分位。",sections:[{heading:"f-string 基本用法",text:"`f-string` 在字符串前加 f 或 F，花括号中可以直接写变量、运算表达式、函数调用和属性访问。花括号内不能出现反斜杠，需要换行时使用三引号。输出字面量花括号时写成双花括号。",code:`name = "Alice"
age = 18
price = 19.9

print(f"{name} 今年 {age} 岁")
print(f"明年 {age + 1} 岁")
print(f"姓名长度: {len(name)}")
print(f"价格: {price:.2f}")
print(f"字面量花括号: {{name}}")`},{heading:"格式说明符",text:"格式说明符写在冒号之后，语法为 [[填充]对齐][符号][宽度][,][.精度][类型]。对齐字符 <、>、^ 分别表示左对齐、右对齐和居中。类型 d 表示整数，f 表示定点小数，e 表示科学计数法，`%` 表示百分比，b、o、x 表示二进制、八进制和十六进制。",table:{headers:["写法","含义","示例输出"],rows:[["{value:.2f}","保留两位小数","3.14"],["{value:>8}","右对齐，宽度 8","   Python"],["{value:<8}","左对齐，宽度 8","Python  "],["{value:^8}","居中，宽度 8"," Python "],["{value:08d}","补零，宽度 8","00000042"],["{value:,}","千分位分隔","1,234,567"],["{value:.1%}","百分比，一位小数","85.6%"],["{value:x}","十六进制小写","ff"],["{`value=}`","输出表达式和值","`value=42`"]]},code:`value = 42
ratio = 0.856
amount = 1234567.89

print(f"[{value:>8}]")
print(f"[{value:<8}]")
print(f"[{value:^8}]")
print(f"{value:08d}")
print(f"{amount:,.2f}")
print(f"{ratio:.1%}")
print(f"{value:x}")
print(f"{value=}")
print(f"{value:b}")`},{heading:"str.format() 与 % 运算符",text:"`str.format()` 使用花括号占位，可以按位置、关键字或属性访问。% 运算符沿用 C 语言风格，常见于旧代码和日志模块。三种方式都能完成格式化，同一项目中应保持统一，新代码优先使用 `f-string`。",code:`name = "Alice"
age = 18

print("{} 今年 {} 岁".format(name, age))
print("{0} {1} {0}".format("A", "B"))
print("{name} 今年 {age} 岁".format(name=name, age=age))
print("%s 今年 %d 岁" % (name, age))
print("%.2f" % 3.14159)`},{heading:"常见问题",text:"`f-string` 中花括号必须成对，缺少右花括号会触发 `SyntaxError`。格式说明符与值类型不匹配会触发 `ValueError`，例如对字符串使用 d。宽度设置过小时内容不会被截断，而是完整输出。需要输出百分号本身时写成 `%%`。",code:`value = 3.14159
print(f"{value:.2f}")
print(f"{value:10.2f}")
print(f"{value:<10.2f}")

print(f"完成度 {0.75:.0%}")
print("字面量百分号: 100%%")`}],codeExample:`items = [("apple", 3, 4.5), ("banana", 12, 2.0), ("orange", 5, 6.8)]

print(f"{'商品':<8}{'数量':>6}{'单价':>8}{'小计':>10}")
for name, count, price in items:
    print(f"{name:<8}{count:>6}{price:>8.2f}{count * price:>10.2f}")`,takeaways:["`f-string` 在字符串前加 f，花括号中嵌入表达式","格式说明符控制宽度、对齐、精度、进制和千分位","`str.format()` 和 `%` 运算符仍常见于旧代码","新代码优先使用 `f-string`，同一项目保持风格统一"],tips:['调试时使用 f"{`value=}"`，可以同时输出变量名和值。',"表格输出使用等宽字体，并给每列设置固定宽度，才能对齐。"]}},{id:"p3_pass",title:"pass 占位语句",stage:"Python 控制流",summary:"`pass` 的占位作用、与注释和省略号的区别。",content:{overview:"`pass` 是空语句，执行时不做任何操作。它用于满足语法对代码块非空的要求，常见于尚未实现的函数、类和分支，也用于临时占位。`pass` 与注释不同，它是真实语句，会被解释器执行。",sections:[{heading:"语法作用",text:"Python 要求复合语句的代码块至少包含一条语句。函数体、类体、`if` 分支、循环体暂时没有内容时，写入 `pass` 可以保持语法完整。`pass` 不改变程序状态，也不产生输出。",code:`def not_implemented():
    pass

class Empty:
    pass

if True:
    pass

for _ in range(3):
    pass

print("程序正常结束")`},{heading:"占位与后续实现",text:"开发初期可以先用 `pass` 搭出函数和类的结构，再逐步补充实现。占位处应配合 TODO 注释说明待完成的内容，避免长期遗留空实现。`pass` 只解决语法问题，不提供任何默认行为。",code:`def load_config(path):
    # TODO: 读取并解析配置文件
    pass

class Plugin:
    # TODO: 定义插件接口
    pass

print("占位结构创建完成")`},{heading:"pass、注释与省略号",text:"注释会被解释器忽略，不能充当代码块中的语句。省略号 ... 是 Ellipsis 对象，也是合法表达式，可以作为占位，但语义上更偏向「有意省略」。`pass` 明确表示「这里暂时什么都不做」，是最常用的占位写法。",table:{headers:["写法","是否为语句","典型用途"],rows:[["pass","是","空函数、空类、空分支占位"],["# 注释","否","说明文字，不能填充空代码块"],["...","是","类型存根、抽象接口中有意省略"],["return None","是","函数提前结束并返回空值"]]},code:`def with_pass():
    pass

def with_ellipsis():
    ...

print(with_pass())
print(with_ellipsis())
print(type(...).__name__)`},{heading:"常见误用",text:"`pass` 不应被用来吞掉异常或掩盖未完成的逻辑。在 `except` 块中只写 `pass` 会让错误静默消失，增加排查难度；在循环中写 `pass` 则可能让循环空转。需要忽略异常时，至少记录日志或注明原因。",code:`try:
    value = int("abc")
except ValueError:
    print("转换失败，已记录")

# 不推荐：异常被静默吞掉
# try:
#     value = int("abc")
# except ValueError:
#     pass`}],codeExample:`def process(items):
    for item in items:
        if item is None:
            pass
        else:
            print("处理:", item)

process([1, None, 3])`,takeaways:["`pass` 是空语句，执行时不产生任何操作","函数、类、分支暂时没有内容时用 `pass` 保持语法完整","注释不能填充空代码块，省略号是另一种合法占位","不要用 `pass` 静默吞掉异常"],tips:["占位处配合 TODO 注释，方便后续搜索和补充。","空实现较多的模块，应尽早补齐或删除，避免遗留死代码。"]}},{id:"p3_nested_break",title:"嵌套循环中的 break 与 continue",stage:"Python 控制流",summary:"嵌套循环中 `break` 与 `continue` 的作用范围和多层退出。",content:{overview:"`break` 和 `continue` 只作用于当前所在的最近一层循环。嵌套循环中，内层的 `break` 不会跳出外层，内层的 `continue` 也只跳过内层本轮。需要一次退出多层时，可以使用标志变量、函数返回或循环 `else` 结构。",sections:[{heading:"作用范围",text:"`break` 结束最近一层的循环，程序继续执行该循环之后的语句。`continue` 跳过最近一层循环的剩余部分，进入下一轮。外层循环不受内层控制语句影响，仍会按自己的条件继续执行。",code:`for i in range(1, 4):
    print("外层", i)
    for j in range(1, 4):
        if j == 2:
            break
        print("  内层", j)

print("循环结束")`},{heading:"用标志变量退出多层",text:"需要在内层满足条件时退出所有循环，可以设置一个布尔标志，每层循环都检查该标志。标志变量应在进入循环前初始化，退出后根据标志判断结果。这种写法直观，但层数多时判断语句会重复。",code:`found = False

for i in range(3):
    for j in range(3):
        if i * j == 2:
            found = True
            break
    if found:
        break

print("找到组合:", found)`},{heading:"封装为函数",text:"把嵌套循环放进函数，找到目标后直接 `return`，可以一次退出所有层级，是最清晰的写法。函数还能把查找逻辑与调用方分离，便于复用和测试。返回值可以携带找到的元素或索引。",code:`def find_pair(matrix, target):
    for row in range(len(matrix)):
        for col in range(len(matrix[row])):
            if matrix[row][col] == target:
                return row, col
    return None

matrix = [[1, 2], [3, 4]]
print(find_pair(matrix, 4))
print(find_pair(matrix, 9))`},{heading:"continue 与循环 else",text:"`continue` 适合跳过不满足条件的元素，让主逻辑保持在较浅的缩进层级。循环的 `else` 子句只在没有 `break` 时执行，可以与 `break` 配合表达「找到即停止，否则执行兜底逻辑」。",code:`numbers = [1, 2, 3, 4, 5, 6]

for number in numbers:
    if number % 2:
        continue
    print("偶数:", number)

for number in numbers:
    if number > 10:
        print("找到大于 10 的数")
        break
else:
    print("没有大于 10 的数")`}],codeExample:`target = 6

def find_product(target):
    for a in range(1, 10):
        for b in range(1, 10):
            if a * b == target:
                return a, b
    return None

result = find_product(target)
print("找到组合:", result)`,takeaways:["`break` 和 `continue` 只影响最近一层循环","标志变量可以让外层循环感知内层结果","封装为函数并用 `return` 退出，是多层退出的清晰写法","循环 `else` 适合表达「找到就停，否则兜底」"],tips:["嵌套超过两层时，优先考虑拆分函数或使用 `itertools.product`。","标志变量命名应表达含义，例如 found、matched，而不是 flag。"]}},{id:"p3_builtins",title:"内置函数 min、max、sum",stage:"Python 控制流",summary:"`min`、`max`、`sum` 的参数、`key` 与空序列处理。",content:{overview:"`min()`、`max()` 和 `sum()` 是对序列做聚合计算的常用内置函数。`min()` 和 `max()` 返回最小值和最大值，`sum()` 返回元素总和。三者都接受可迭代对象，`min()` 和 `max()` 还支持 `key` 参数，`sum()` 支持起始值。",sections:[{heading:"基本用法",text:"`min()` 和 `max()` 可以接收多个位置参数，也可以接收一个可迭代对象。`sum()` 只接收一个可迭代对象，第二个参数为起始值，默认为 0。传入空序列时，`min()` 和 `max()` 会触发 `ValueError`，`sum()` 返回起始值。",code:`numbers = [7, 3, 9, 1]
print(min(numbers))
print(max(numbers))
print(sum(numbers))
print(sum(numbers, 100))

print(min(7, 3, 9, 1))
print(max("apple", "banana", key=len))

print(sum([], 10))

try:
    min([])
except ValueError as exc:
    print("ValueError:", exc)`},{heading:"key 参数",text:"`min()` 和 `max()` 的 `key` 接收一个函数，元素先传给该函数，再按返回值比较。返回的是原元素，而不是 `key` 的结果。`key` 适合按字符串长度、字典字段或自定义规则比较。多个元素 `key` 相同时，返回最先出现的那个。",code:`words = ["Python", "C", "JavaScript", "Go"]
print(max(words, key=len))
print(min(words, key=len))

students = [
    {"name": "Alice", "score": 88},
    {"name": "Bob", "score": 95},
    {"name": "Cara", "score": 79},
]
best = max(students, key=lambda item: item["score"])
print(best)
print(best["name"])`},{heading:"default 与生成器",text:"`min()` 和 `max()` 支持 `default` 参数，序列为空时返回默认值而不是抛出异常。三者都可以接收生成器表达式，避免创建中间列表。`sum()` 对布尔序列求和可以得到 `True` 的个数。",code:`values = []
print(min(values, default=None))
print(max(values, default=0))

print(sum(x ** 2 for x in range(5)))

flags = [True, False, True, True]
print("True 的个数:", sum(flags))

print(min((x for x in range(10) if x % 3 == 0), default=-1))`},{heading:"常见错误",text:"对空序列调用 `min()` 或 `max()` 而不提供 `default` 会触发 `ValueError`。`sum()` 不能直接对字符串列表求和，字符串拼接应使用 `join()`。对字典直接调用 `sum()` 会累加键而不是值，需要明确遍历 `values()`。",code:`try:
    print(max([]))
except ValueError as exc:
    print("ValueError:", exc)

try:
    print(sum(["a", "b"]))
except TypeError as exc:
    print("TypeError:", exc)

scores = {1: 88, 2: 95}
print("键之和:", sum(scores))
print("值之和:", sum(scores.values()))`}],codeExample:`scores = [88, 92, 79, 95, 67]
print("最低分:", min(scores))
print("最高分:", max(scores))
print("总分:", sum(scores))
print("平均分:", round(sum(scores) / len(scores), 1))`,takeaways:["`min`、`max`、`sum` 接收可迭代对象，`min` 和 `max` 也接收多个位置参数","`key` 参数决定比较依据，返回的仍是原元素","空序列调用 `min` 或 `max` 时使用 `default` 避免异常","`sum` 用于数值求和，字符串拼接使用 `join`"],tips:["需要同时得到最小值和最大值时，分别调用 `min` 和 `max` 即可，数据量很大时再考虑单次遍历。","`sum` 的起始值可以用于累加非零初始值，例如 `sum(values, 100)`。"]}},{id:"p3_loop_else",title:"while-else 与 for-else 应用场景",stage:"Python 控制流",summary:"`for-else` 与 `while-else` 的执行规则和适用场景。",content:{overview:"`for` 和 `while` 都可以带 `else` 子句。`else` 在循环自然结束时执行，被 `break` 中断时跳过。这个结构适合表达「查找成功就停止，否则执行兜底逻辑」，但理解成本较高，团队代码中应谨慎使用。",sections:[{heading:"执行规则",text:"循环正常结束包括条件变为假、可迭代对象耗尽两种情况。只要循环体内执行了 `break`，`else` 就不会运行。`continue` 不影响 `else`，异常退出也不会执行 `else`。`else` 与循环体同级缩进，不属于循环体。",code:`for number in [1, 3, 5]:
    if number == 3:
        print("找到 3")
        break
else:
    print("没有找到 3")

for number in [1, 3, 5]:
    if number == 4:
        print("找到 4")
        break
else:
    print("没有找到 4")`},{heading:"查找场景",text:"循环 `else` 最常见的用途是查找：找到目标时 `break`，`else` 处理未找到。相比标志变量，这种写法少一个变量，但要求读者理解 `else` 的语义。返回值需要区分「找到」和「未找到」时，封装为函数通常更清晰。",code:`def find_index(items, target):
    for index, item in enumerate(items):
        if item == target:
            return index
    return -1

numbers = [10, 20, 30]
print(find_index(numbers, 20))
print(find_index(numbers, 99))

for index, item in enumerate(numbers):
    if item == 30:
        print("索引:", index)
        break
else:
    print("未找到")`},{heading:"while-else",text:"`while` 的 `else` 在条件变为假时执行，被 `break` 中断时跳过。它适合「循环直到满足某个条件，超时则兜底」的场景。循环条件本身已经表达了结束原因时，`else` 可能并不是最直观的写法。",code:`count = 0
while count < 3:
    print("尝试", count + 1)
    count += 1
else:
    print("尝试次数用尽")

count = 0
while count < 5:
    if count == 2:
        print("提前成功")
        break
    count += 1
else:
    print("未成功")`},{heading:"可读性取舍",text:"循环 `else` 不属于常见语法，阅读者容易误以为 `else` 在循环条件不成立时总会执行。团队代码中，如果 `else` 能让逻辑更短且团队成员熟悉该语法，可以使用；否则用标志变量或函数返回更稳妥。",table:{headers:["写法","优点","缺点"],rows:[["for-else","少一个标志变量","语义不直观，容易误解"],["标志变量","逻辑显式，容易调试","多一个变量和判断"],["函数返回","结构清晰，可复用","需要额外定义函数"],["`any()` / `all()`","表达力强，代码短","只适合布尔判断场景"]]},code:`numbers = [2, 4, 6]
has_odd = any(number % 2 for number in numbers)
print("是否存在奇数:", has_odd)

all_positive = all(number > 0 for number in numbers)
print("是否全部为正:", all_positive)`}],codeExample:`def is_prime(number):
    if number < 2:
        return False
    for divisor in range(2, int(number ** 0.5) + 1):
        if number % divisor == 0:
            return False
    return True

for value in (2, 9, 17):
    print(value, is_prime(value))`,takeaways:["循环 `else` 在自然结束时执行，被 `break` 中断时跳过","`for-else` 适合表达查找成功与未找到两种结果","`while-else` 适合条件驱动并需要兜底的场景","可读性优先，必要时改用标志变量或函数返回"],tips:["`else` 与循环体同级缩进，不要误写进循环体内部。","团队不熟悉该语法时，用函数封装查找逻辑更稳妥。"]}},{id:"p3_iter_tools",title:"enumerate 与 zip 正式教学",stage:"Python 控制流",summary:"`enumerate` 与 `zip` 的配对遍历、解压和长度处理。",content:{overview:"`enumerate()` 在遍历时同时提供索引和元素，`zip()` 把多个可迭代对象按位置配对。两者都返回迭代器，适合在 `for` 循环中直接使用，可以避免手写计数器或按下标访问多个序列。",sections:[{heading:"enumerate()",text:"`enumerate(iterable, start=0)` 返回 (索引, 元素) 二元组。`start` 指定索引起始值，默认为 0。索引由 `enumerate` 生成，不受元素内容影响。需要同时输出序号和内容时，比 `range(len(...))` 更直接。",code:`languages = ["Python", "Java", "C"]

for index, language in enumerate(languages):
    print(index, language)

for rank, language in enumerate(languages, start=1):
    print(f"第 {rank} 名: {language}")

pairs = list(enumerate(languages))
print(pairs)`},{heading:"zip()",text:"`zip(*iterables)` 从每个可迭代对象中依次取出一个元素，组成元组。结果长度等于最短的输入长度，多余元素被忽略。Python 3.10 起可以使用 `strict=True`，长度不一致时抛出 `ValueError`。`zip()` 返回迭代器，遍历一次后耗尽。",code:`names = ["Alice", "Bob", "Cara"]
scores = [88, 95, 79]

for name, score in zip(names, scores):
    print(name, score)

print(list(zip(names, scores)))

pairs = [("a", 1), ("b", 2)]
print(dict(pairs))
print(dict(zip(names, scores)))`},{heading:"解压与矩阵转置",text:"`zip(*matrix)` 可以把二维结构的行转成列，实现矩阵转置。星号把矩阵解包为多个参数传给 `zip`。转置结果是元组组成的迭代器，需要列表时再转换。输入行长度不一致时，结果按最短行截断。",code:`matrix = [
    [1, 2, 3],
    [4, 5, 6],
]

transposed = list(zip(*matrix))
print(transposed)

for column in zip(*matrix):
    print(column, sum(column))`},{heading:"常见问题",text:"`zip()` 默认按最短序列截断，数据长度不一致时可能静默丢失内容。需要严格校验时使用 `strict=True`。`enumerate()` 的索引是生成值，不能用来修改原序列；需要修改元素时通过索引赋值或生成新序列。",code:`names = ["Alice", "Bob", "Cara"]
scores = [88, 95]

print(list(zip(names, scores)))

try:
    print(list(zip(names, scores, strict=True)))
except ValueError as exc:
    print("ValueError:", exc)

for index, value in enumerate([10, 20]):
    print(index, value)`}],codeExample:`names = ["Alice", "Bob", "Cara"]
scores = [88, 95, 79]

for rank, (name, score) in enumerate(zip(names, scores), start=1):
    print(f"{rank}. {name}: {score}")`,takeaways:["`enumerate` 同时提供索引和元素，`start` 控制索引起点","`zip` 按位置配对多个序列，长度默认取最短","`zip(*matrix)` 可以实现矩阵转置","长度不一致时使用 `strict=True` 让错误显式暴露"],tips:["遍历多个序列时优先使用 `zip`，避免用同一个下标访问多个列表。","`zip` 返回迭代器，需要重复使用时先转换为列表。"]}},{id:"p3_func_tools",title:"map、filter 与 sorted",stage:"Python 控制流",summary:"`map`、`filter`、`sorted` 的用法及与推导式的取舍。",content:{overview:"`map()`、`filter()` 和 `sorted()` 是常用的函数式工具。`map()` 对每个元素应用函数并返回结果，`filter()` 保留使函数返回真的元素，`sorted()` 按指定键生成排序后的新列表。三者都可以与 `lambda` 表达式配合使用。",sections:[{heading:"map()",text:"`map(function, iterable, ...)` 把函数依次应用到每个元素，返回迭代器。传入多个可迭代对象时，函数接收对应位置的多个参数，结果长度取最短。`map()` 是惰性的，只有迭代时才计算。需要列表时用 `list()` 转换。",code:`numbers = ["1", "2", "3"]
converted = map(int, numbers)
print(list(converted))

values = [1, 2, 3]
squares = map(lambda x: x ** 2, values)
print(list(squares))

sums = map(lambda a, b: a + b, [1, 2], [10, 20])
print(list(sums))`},{heading:"filter()",text:"`filter(function, iterable)` 保留 function 返回真的元素。function 为 `None` 时，按元素本身的真值过滤，等价于筛选非空、非零值。`filter()` 同样返回迭代器。筛选条件复杂时，使用生成器表达式或列表推导式通常更易读。",code:`numbers = [0, 1, 2, 3, 4, 5]
evens = filter(lambda x: x % 2 == 0, numbers)
print(list(evens))

truthy = filter(None, [0, "", "a", [], [1], None])
print(list(truthy))

words = ["Python", "", "Java", ""]
print(list(filter(None, words)))`},{heading:"sorted()",text:"`sorted(iterable, key=None, reverse=False)` 返回新列表，不修改原对象。`key` 接收一个函数，按返回值排序；`reverse=True` 表示降序。排序是稳定的，相等元素的相对顺序保持不变。需要原位排序列表时使用 `list.sort()`。",code:`words = ["Python", "java", "C", "javascript"]
print(sorted(words))
print(sorted(words, key=str.lower))
print(sorted(words, key=len, reverse=True))

records = [("Alice", 88), ("Bob", 95), ("Cara", 79)]
print(sorted(records, key=lambda item: item[1], reverse=True))

print("原列表:", words)`},{heading:"与推导式的取舍",text:"`map()` 和 `filter()` 适合直接复用已有函数，例如 `int`、`str.strip`、`abs`。需要复杂表达式或条件分支时，列表推导式更直观。`sorted()` 没有直接替代品，排序场景优先使用它。Python 3 中 `map()` 和 `filter()` 返回迭代器，不再返回列表。",table:{headers:["需求","推荐写法","说明"],rows:[["批量转换类型","list(map(int, values))","直接复用内置函数"],["按条件筛选","`[x for x in values if x > 0]`","条件清晰"],["同时转换和筛选","`[f(x) for x in values if cond(x)]`","一次完成"],["排序","`sorted(values, key=...)`","返回新列表"]]},code:`values = [" 1 ", " 2 ", " 3 "]
print(list(map(int, values)))
print([int(value) for value in values])

numbers = range(-3, 4)
print(list(filter(lambda x: x > 0, numbers)))
print([x for x in numbers if x > 0])`}],codeExample:`records = [("Alice", 88), ("Bob", 95), ("Cara", 79)]
passed = filter(lambda item: item[1] >= 80, records)
ranked = sorted(passed, key=lambda item: item[1], reverse=True)
for name, score in ranked:
    print(f"{name}: {score}")`,takeaways:["`map` 对每个元素应用函数，返回惰性迭代器","`filter` 保留使函数返回真的元素，function 为 `None` 时按真值过滤","`sorted` 返回新列表，`key` 决定排序依据，`reverse` 控制升降序","复杂表达式优先使用列表推导式，可读性更好"],tips:["`map` 和 `filter` 返回迭代器，遍历一次后耗尽，需要重复使用时转成列表。","排序键需要多次计算时，先构造包含键的元组再排序。"]}},{id:"p3_percent_fmt",title:"% 格式化详细用法",stage:"Python 控制流",summary:"百分号格式化的占位符、宽度、精度与旧代码阅读。",content:{overview:"百分号格式化是 Python 早期的字符串格式化方式，语法沿用 C 语言的 printf。虽然新代码推荐 `f-string`，但标准库日志、旧项目和大量现有代码仍在使用这种写法，阅读和维护时需要掌握基本规则。",sections:[{heading:"常用占位符",text:"百分号后跟转换类型，常见的有 `%s` 字符串、`%d` 整数、`%f` 浮点数、`%r` `repr` 表示、`%x` 十六进制。右侧可以是单个值，也可以是元组；多个占位符必须用元组提供对应数量的值。类型不匹配会触发 `TypeError`。",table:{headers:["占位符","含义","示例"],rows:[["%s","字符串",'"%s" % "abc"'],["%d","十进制整数",'"%d" % 42'],["%f","浮点数，默认 6 位小数",'"%f" % 3.14'],["%.2f","保留两位小数",'"%.2f" % 3.14159'],["%r","repr 表示",'"%r" % "abc"'],["%x","十六进制小写",'"%x" % 255'],["%%","字面量百分号",'"100%%"']]},code:`name = "Alice"
age = 18
price = 19.9

print("%s 今年 %d 岁" % (name, age))
print("价格: %.2f" % price)
print("十六进制: %x" % 255)
print("repr: %r" % name)
print("完成度: %d%%" % 85)`},{heading:"宽度、精度与对齐",text:"百分号格式化支持宽度和精度，写法为 %[标志][宽度][.精度]类型。宽度不足时默认右对齐，减号表示左对齐，0 表示补零。精度对浮点数表示小数位数，对字符串表示最大长度。",code:`value = 42
ratio = 0.856

print("[%8d]" % value)
print("[%-8d]" % value)
print("[%08d]" % value)
print("[%8.2f]" % 3.14159)
print("[%-8.2f]" % 3.14159)
print("[%.1f%%]" % (ratio * 100))`},{heading:"映射占位符",text:"占位符可以写成 `%(name)s`，右侧传入字典，按名称取值。这种写法在旧代码的模板和日志中较常见。字典缺少对应键时触发 `KeyError`。映射写法可读性优于位置元组，但仍不如 `f-string` 直接。",code:`user = {"name": "Alice", "age": 18}
print("%(name)s 今年 %(age)d 岁" % user)

config = {"host": "localhost", "port": 8000}
print("服务地址: %(host)s:%(port)d" % config)`},{heading:"与 f-string 的对比",text:"百分号格式化的占位符与值分离，阅读时需要来回对照；`f-string` 把表达式直接写在文本中，更直观，也支持任意表达式和格式说明符。维护旧代码时保留原有风格即可，新增代码优先使用 `f-string`。日志模块使用惰性格式化，应继续使用 `%s` 占位符，把参数作为额外参数传入。",code:`import logging

logging.basicConfig(level=logging.INFO)
name = "Alice"
logging.info("用户 %s 登录", name)

print(f"用户 {name} 登录")
print("%s 的长度是 %d" % (name, len(name)))`}],codeExample:`items = [("apple", 3, 4.5), ("banana", 12, 2.0)]
for name, count, price in items:
    print("%-8s %6d %8.2f %10.2f" % (name, count, price, count * price))`,takeaways:["`%s`、`%d`、`%f` 是最常用的占位符，多个值必须用元组传入","宽度、精度和对齐标志写在百分号与类型之间","映射占位符 `%(name)s` 接收字典","新代码优先使用 `f-string`，日志模块保留惰性 `%s` 写法"],tips:["只有一个占位符时右侧可以省略元组，多个占位符必须使用元组。","输出字面量百分号要写成 `%%`，否则会被当作占位符。"]}},{id:"p3_float",title:"float() 类型转换",stage:"Python 控制流",summary:"`float()` 的转换规则、浮点精度、特殊值与取整区别。",content:{overview:"`float()` 把整数、数字字符串或支持 `__float__` 的对象转换为浮点数。浮点数遵循 IEEE 754 双精度标准，能表示小数和科学计数法，但无法精确表示大多数十进制小数。类型转换失败会触发 `ValueError` 或 `TypeError`。",sections:[{heading:"基本转换",text:"`float()` 接收整数、浮点数、数字字符串和实现了 `__float__` 的对象。字符串可以包含正负号、小数点、指数部分和首尾空白，但不能包含千分位逗号或单位。转换结果始终是 `float`，整数部分会补上 .0。",code:`print(float(3))
print(float("3.14"))
print(float("-2.5e3"))
print(float("  10  "))
print(float(True))

try:
    float("1,000")
except ValueError as exc:
    print("ValueError:", exc)

try:
    float(None)
except TypeError as exc:
    print("TypeError:", exc)`},{heading:"精度与比较",text:"二进制浮点数无法精确表示 0.1、0.2 等十进制小数，运算结果可能出现微小误差。判断两个浮点数是否相等时，应比较差值的绝对值是否小于容差。涉及金额等需要精确十进制的场景，使用 `decimal.Decimal`。",code:`a = 0.1 + 0.2
b = 0.3
print(a)
print(a == b)
print(abs(a - b) < 1e-9)

from decimal import Decimal
print(Decimal("0.1") + Decimal("0.2"))
print(Decimal("0.1") + Decimal("0.2") == Decimal("0.3"))`},{heading:"特殊值与边界",text:"`float()` 可以解析 inf、-inf 和 nan，分别表示正无穷、负无穷和非数字。nan 与任何值比较都为 `False`，包括自身，判断时应使用 `math.isnan()`。浮点数的取值范围很大，但超过上限会得到 inf，运算结果不合法时也会产生 nan。",code:`import math

positive = float("inf")
negative = float("-inf")
not_a_number = float("nan")

print(positive, negative)
print(math.isinf(positive))
print(math.isnan(not_a_number))
print(not_a_number == not_a_number)
print(positive > 1e308)`},{heading:"与 int、round 的区别",text:"`int()` 转换浮点数时直接截断小数部分，不进行四舍五入；`round()` 按银行家舍入返回整数或指定精度的小数。`float()` 只负责类型转换，不改变数值精度。需要格式化输出时使用 `f-string` 的格式说明符，而不是先转换再拼接。",table:{headers:["函数","输入 3.7","输入 2.5","说明"],rows:[["`int()`","3","2","截断小数部分"],["`round()`","4","2","银行家舍入"],["`float()`","3.7","2.5","保持原值，仅改变类型"],['f"{x:.0f}"',"4","2","格式化输出，同样采用银行家舍入"]]},code:`value = 3.7
print(int(value))
print(round(value))
print(float(value))
print(f"{value:.0f}")

print(int(2.5), round(2.5))
print(int(-2.5), round(-2.5))`}],codeExample:`raw_values = ["3.14", " 2.5 ", "1e3"]
total = 0.0
for raw in raw_values:
    value = float(raw)
    total += value
    print(f"{raw!r} -> {value}")
print("总和:", total)`,takeaways:["`float()` 接收整数、数字字符串和实现了 `__float__` 的对象","浮点数不能精确表示大多数十进制小数，比较时使用容差","inf 表示无穷，nan 表示非数字，判断 nan 使用 `math.isnan`","`int` 截断小数，`round` 使用银行家舍入，`float` 只转换类型"],tips:["金额计算使用 `Decimal`，并在构造时传入字符串。","格式化浮点数时直接使用 `f-string`，不要先 `round` 再拼接。"]}},{id:"p3_is_vs_eq",title:"is 与 == 的区别",stage:"Python 控制流",summary:"`==` 与 `is` 的区别、单例判断和自定义相等。",content:{overview:"`==` 比较两个对象的值是否相等，`is` 比较两个名称是否引用同一个对象。值相等的对象不一定是同一个对象，同一个对象的值一定相等。判断 `None`、`True`、`False` 等单例时应使用 `is`，其余比较使用 `==`。",sections:[{heading:"值相等与身份相同",text:"`==` 调用对象的 `__eq__` 方法，比较内容；`is` 比较对象的 `id`，判断是否为同一块内存。两个列表内容相同但分别创建时，`==` 为 `True`，`is` 为 `False`。同一个列表赋给两个名称时，两者都指向同一对象，`is` 为 `True`。",code:`a = [1, 2, 3]
b = [1, 2, 3]
c = a

print("a == b:", a == b)
print("a is b:", a is b)
print("a is c:", a is c)
print("id(a):", id(a))
print("id(b):", id(b))
print("id(c):", id(c))`},{heading:"None 与单例判断",text:"`None`、`True`、`False` 在程序中是单例对象，判断时应使用 `is` 或 `is not`。使用 `==` 判断 `None` 可能被自定义的 `__eq__` 方法干扰，产生意外结果。PEP 8 明确建议用 `is None` 而不是 `== None`。",code:`value = None
print(value is None)
print(value is not None)

flag = True
print(flag is True)

class AlwaysEqual:
    def __eq__(self, other):
        return True

item = AlwaysEqual()
print("item == None:", item == None)
print("item is None:", item is None)`},{heading:"小整数与字符串驻留",text:"CPython 会缓存一定范围内的小整数，并驻留部分字符串常量，因此某些用 `is` 比较的结果可能恰好为 `True`。这种行为属于实现细节，不应在代码中依赖。需要比较值时始终使用 `==`，需要判断同一对象时使用 `is`。",code:`x = int("256")
y = int("256")
print("256 is 256:", x is y)

a = int("257")
b = int("257")
print("257 is 257:", a is b)
print("257 == 257:", a == b)

s1 = "hello"
s2 = "hello"
print("字符串 is:", s1 is s2)
print("字符串 ==:", s1 == s2)`},{heading:"可变对象与自定义相等",text:"可变对象的内容变化后，`==` 的结果会随之变化，但 `is` 始终判断是否为同一对象。自定义类可以重写 `__eq__` 定义相等规则，此时应同时实现 `__hash__`，否则实例不能作为字典键或集合元素。",code:`class Point:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __eq__(self, other):
        return isinstance(other, Point) and (self.x, self.y) == (other.x, other.y)

    def __hash__(self):
        return hash((self.x, self.y))

p1 = Point(1, 2)
p2 = Point(1, 2)
print("p1 == p2:", p1 == p2)
print("p1 is p2:", p1 is p2)
print("集合去重:", len({p1, p2}))`}],codeExample:`a = [1, 2]
b = [1, 2]
c = a

print("a == b:", a == b)
print("a is b:", a is b)
print("a is c:", a is c)

value = None
print("value is None:", value is None)`,takeaways:["`==` 比较值，`is` 比较是否为同一个对象","判断 `None`、`True`、`False` 使用 `is`","小整数缓存和字符串驻留属于实现细节，不能依赖","重写 `__eq__` 时应同时考虑 `__hash__`"],tips:["不要用 `is` 比较数值或字符串，结果依赖解释器实现。","判断容器是否为空使用 `if not items:`，不要与 `None` 混用。"]}}]},rv={id:"stage4",title:"Python 函数与对象",icon:"code_off",topics:[{id:"p4_functions",title:"函数定义",stage:"Python 函数与对象",summary:"函数的定义、参数类型、参数传递、默认值与返回值。",content:{overview:"函数是把一段完成特定任务的代码封装起来的结构。定义一次后可以在不同位置反复调用，通过参数接收输入，通过返回值输出结果。函数让程序可以拆分、复用和单独测试，是组织代码的基本单位。",sections:[{heading:"定义与调用",text:"函数以 `def` 开头，后接函数名、圆括号和冒号，函数体缩进。函数名应使用小写加下划线的动词或动宾短语。函数第一行的字符串是文档字符串，可以通过 `__doc__` 或 `help()` 查看。`return` 结束函数并返回结果，没有 `return` 或 `return` 后没有表达式时返回 `None`。",code:`def greet(name):
    """返回带问候语的字符串。"""
    return f"Hello, {name}!"

message = greet("Alice")
print(message)
print(greet.__doc__)
print(greet("Bob"))

def log(message):
    print("[LOG]", message)

result = log("启动完成")
print("返回值:", result)`},{heading:"参数类型",text:"函数参数分为位置参数、关键字参数、默认参数、可变位置参数和可变关键字参数。调用时位置参数按顺序匹配，关键字参数按名称匹配。默认参数必须在非默认参数之后。星号参数收集多余的位置参数为元组，双星号参数收集多余的关键字参数为字典。",table:{headers:["形式","名称","调用方式","接收内容"],rows:[["def `f(a, b)`","位置参数","`f(1, 2)`","按顺序绑定"],["def `f(a, b=2)`","默认参数","`f(1)`","省略时使用默认值"],["def `f(*args)`","可变位置参数","`f(1, 2, 3)`","元组 (1, 2, 3)"],["def `f(**kwargs)`","可变关键字参数","`f(x=1, y=2)`",'字典 {"x": 1, "y": 2}'],["def `f(a, *, b)`","仅关键字参数","`f(1, b=2)`","b 必须用关键字传入"]]},code:`def describe(name, age=18, *hobbies, city="Beijing", **extra):
    print("姓名:", name)
    print("年龄:", age)
    print("爱好:", hobbies)
    print("城市:", city)
    print("其他:", extra)

describe("Alice", 20, "reading", "cycling", city="Shanghai", email="a@example.com")
describe("Bob")

def total(*numbers):
    return sum(numbers)

print(total(1, 2, 3))
print(total(*[4, 5, 6]))`},{heading:"参数传递与可变对象",text:"Python 的参数传递是对象引用的传递。函数内部重新赋值只是让局部名称指向新对象，不会影响调用方的名称；修改传入的可变对象则会直接影响调用方看到的数据。需要避免副作用时，在函数内部创建副本，或在文档中明确说明会修改参数。",code:`def rebind(value):
    value = 100

number = 1
rebind(number)
print("重新赋值后:", number)

def append_item(items):
    items.append(4)

values = [1, 2, 3]
append_item(values)
print("修改可变对象后:", values)

def append_safe(items):
    result = items.copy()
    result.append(4)
    return result

print("安全版本:", append_safe(values))
print("原列表:", values)`},{heading:"默认参数的陷阱",text:"默认参数在函数定义时求值一次，之后每次调用共享同一个对象。使用列表、字典等可变对象作为默认值，会在多次调用之间累积修改。正确做法是把默认值设为 `None`，在函数体内判断并创建新对象。",code:`def bad_append(item, items=[]):
    items.append(item)
    return items

print(bad_append(1))
print(bad_append(2))

def good_append(item, items=None):
    if items is None:
        items = []
    items.append(item)
    return items

print(good_append(1))
print(good_append(2))`},{heading:"返回值与文档",text:"函数可以返回单个值，也可以返回元组、列表或字典。返回多个值时通常写成 `return a, b`，调用方可以直接解包。文档字符串应说明参数含义、返回值类型和可能抛出的异常，公开函数尤其需要。",code:`def divide(a, b):
    """返回 a 除以 b 的商和余数。

    参数:
        a: 被除数。
        b: 除数，不能为 0。

    返回:
        (商, 余数) 元组。
    """
    if b == 0:
        raise ValueError("除数不能为 0")
    return a // b, a % b

q, r = divide(17, 5)
print(f"17 = 5 * {q} + {r}")

print(divide(10, 3))

try:
    divide(1, 0)
except ValueError as exc:
    print("ValueError:", exc)`}],codeExample:`def summarize(scores):
    """返回成绩的统计结果。"""
    if not scores:
        return {"count": 0, "average": None}
    return {
        "count": len(scores),
        "average": round(sum(scores) / len(scores), 1),
        "max": max(scores),
        "min": min(scores),
    }

print(summarize([88, 92, 79]))
print(summarize([]))`,takeaways:["函数用 `def` 定义，通过 `return` 返回结果，没有返回值时为 `None`","参数分为位置、关键字、默认、可变位置和可变关键字几类","重新赋值参数不影响调用方，修改可变参数会影响调用方","可变对象不能直接作为默认值，应使用 `None` 并在函数内创建"],tips:["函数只做一件事，名称使用动词短语，参数不宜过多。","公开函数写文档字符串，说明参数、返回值和异常。"]}},{id:"p4_first_class",title:"函数是一等对象",stage:"Python 函数与对象",summary:"函数作为对象、高阶函数、分发表与装饰器基础。",content:{overview:"Python 中的函数是一等对象，可以赋值给变量、存入容器、作为参数传递、作为返回值返回。这种特性让函数可以像普通数据一样被组合和传递，是回调、装饰器和高阶函数的基础。",sections:[{heading:"函数是对象",text:"定义函数后，函数名只是绑定到函数对象的名称。函数对象有类型、`id`、`__name__` 和 `__doc__` 等属性，也可以赋给其他名称。把函数赋给变量不会调用它，调用需要加圆括号。",code:`def greet(name):
    return f"Hello, {name}"

print(type(greet).__name__)
print(greet.__name__)
print(id(greet))

alias = greet
print(alias("Alice"))
print(alias is greet)

functions = {"greet": greet}
print(functions["greet"]("Bob"))`},{heading:"作为参数与返回值",text:"接收函数作为参数的函数称为高阶函数。`sorted()` 的 `key`、`map()` 的函数参数都是这种用法。函数也可以返回另一个函数，返回的是函数对象本身，调用返回结果时需要再加一对圆括号。",code:`def apply_twice(function, value):
    return function(function(value))

def double(x):
    return x * 2

print(apply_twice(double, 3))

words = ["Python", "C", "JavaScript"]
print(sorted(words, key=len))

from functools import partial

def power(base, exponent):
    return base ** exponent

square = partial(power, exponent=2)
print(square(5))
print(square(9))`},{heading:"函数作为数据结构",text:"函数可以存入列表、字典和元组，用来实现分发表或命令表。相比一长串 `if-elif`，用字典把名称映射到函数，新增命令时只需注册一项，结构更清晰。",code:`def add(a, b):
    return a + b

def subtract(a, b):
    return a - b

def multiply(a, b):
    return a * b

operations = {
    "add": add,
    "sub": subtract,
    "mul": multiply,
}

for name in ("add", "sub", "mul"):
    print(name, operations[name](6, 3))

unknown = operations.get("div")
print("未知操作:", unknown)`},{heading:"内省与装饰器基础",text:"函数对象保存了参数签名、注解和闭包信息，可以通过 inspect 模块查看。装饰器本质上是接收函数并返回新函数的高阶函数，调用时用 @ 语法把原函数替换为包装后的版本。理解函数是一等对象，是理解装饰器的前提。",code:`import inspect

def greet(name: str, times: int = 1) -> str:
    return f"Hello, {name}" * times

print(inspect.signature(greet))
print(greet.__annotations__)

def trace(function):
    def wrapper(*args, **kwargs):
        print("调用:", function.__name__, args, kwargs)
        return function(*args, **kwargs)
    return wrapper

@trace
def add(a, b):
    return a + b

print(add(1, 2))`}],codeExample:`def make_formatter(prefix):
    def formatter(text):
        return f"{prefix}: {text}"
    return formatter

info = make_formatter("INFO")
warning = make_formatter("WARN")

print(info("启动完成"))
print(warning("磁盘空间不足"))
print(type(info).__name__)`,takeaways:["函数是一等对象，可以赋值、传参、返回和存入容器","函数名只是绑定，调用需要加圆括号","高阶函数接收或返回函数，`sorted` 的 `key` 就是典型用法","装饰器建立在函数是一等对象的基础上"],tips:["回调函数尽量保持短小，复杂逻辑封装成具名函数。","用字典分发命令比长串 `if-elif` 更容易扩展。"]}},{id:"p4_lambda",title:"lambda 匿名函数",stage:"Python 函数与对象",summary:"`lambda` 的语法、排序筛选用法、延迟绑定与取舍。",content:{overview:"`lambda` 用于创建简短的匿名函数，语法为 `lambda` 参数: 表达式。它只能包含一个表达式，不能写语句或注解，适合作为排序键、过滤条件和简单的回调。复杂逻辑应使用 `def` 定义具名函数。",sections:[{heading:"语法与限制",text:"`lambda` 的参数规则与 `def` 类似，支持位置参数、默认参数和可变参数，但函数体只能是一个表达式，表达式的结果就是返回值。`lambda` 不能包含赋值语句、循环、`try` 或多个语句。给它命名并不会改变它是匿名函数的本质，反而降低可读性。",code:`add = lambda a, b: a + b
print(add(2, 3))

square = lambda x: x ** 2
print(square(5))

print((lambda x, y=10: x + y)(5))
print((lambda *args: sum(args))(1, 2, 3))

print(add.__name__)`},{heading:"排序与筛选",text:"`lambda` 最常见的用途是给 `sorted()`、`min()`、`max()` 提供 `key`，或给 `filter()` 提供判断条件。`key` 函数只负责返回比较依据，不改变原元素。条件简单时也可以使用 `operator` 模块中的 `itemgetter`、`attrgetter`，性能更好。",code:`records = [
    {"name": "Alice", "score": 88},
    {"name": "Bob", "score": 95},
    {"name": "Cara", "score": 79},
]

ranked = sorted(records, key=lambda item: item["score"], reverse=True)
for item in ranked:
    print(item["name"], item["score"])

from operator import itemgetter
print(sorted(records, key=itemgetter("score")))

numbers = [1, 2, 3, 4, 5, 6]
print(list(filter(lambda x: x % 2 == 0, numbers)))`},{heading:"闭包中的延迟绑定",text:"`lambda` 在定义时不会立即计算表达式，而是在调用时查找变量。在循环中创建多个 `lambda` 并引用循环变量，所有函数最终都会看到循环结束后的值。需要固定当前值时，可以通过默认参数在定义时绑定。",code:`functions = []
for i in range(3):
    functions.append(lambda: i)

print([f() for f in functions])

fixed = []
for i in range(3):
    fixed.append(lambda i=i: i)

print([f() for f in fixed])`},{heading:"使用建议",text:"`lambda` 适合一行能表达清楚的简单逻辑。赋值给变量、包含复杂条件或需要文档字符串时，应改用 `def`。团队代码中，`lambda` 主要用于调用点的 `key` 和回调，不宜嵌套过深。",table:{headers:["场景","推荐写法","原因"],rows:[["排序键","`key=lambda` x: `x[1]`","短小，调用点清晰"],["简单过滤","filter(lambda x: `x > 0`, xs)","条件只有一个表达式"],["复杂逻辑","def 定义函数","可读、可测试、可写文档"],["复用函数","def 定义函数","lambda 命名后失去匿名优势"]]},code:`numbers = [-3, 1, 4, -1, 5]

print(sorted(numbers, key=abs))
print(sorted(numbers, key=lambda x: (x < 0, abs(x))))

def is_positive(value):
    return value > 0

print(list(filter(is_positive, numbers)))`}],codeExample:`students = [("Alice", 88), ("Bob", 95), ("Cara", 79)]
ranked = sorted(students, key=lambda item: item[1], reverse=True)
for name, score in ranked:
    print(f"{name}: {score}")`,takeaways:["`lambda` 只能包含一个表达式，表达式结果就是返回值","`lambda` 适合排序键、简单过滤和短回调","循环中创建的 `lambda` 会延迟绑定，必要时用默认参数固定值","复杂逻辑使用 `def`，可读性和可维护性更好"],tips:["不要把 `lambda` 赋值给变量后到处复用，直接定义具名函数更清晰。","排序键只是取字段时，`operator.itemgetter` 比 `lambda` 更快。"]}},{id:"p4_closure",title:"闭包",stage:"Python 函数与对象",summary:"闭包的形成、`nonlocal`、循环绑定与常见用途。",content:{overview:"闭包是引用了外层函数变量的内层函数。外层函数返回后，内层函数仍然保留对这些变量的访问能力。闭包用于封装状态、生成配置化函数和实现装饰器，修改外层变量需要使用 `nonlocal`。",sections:[{heading:"闭包的形成",text:"内层函数引用外层函数的局部变量，并且外层函数把内层函数作为返回值返回时，就形成了闭包。外层函数的局部变量不会随函数返回而消失，而是保存在内层函数的 `__closure__` 属性中。每次调用外层函数都会创建一套独立的变量。",code:`def make_multiplier(factor):
    def multiply(value):
        return value * factor
    return multiply

double = make_multiplier(2)
triple = make_multiplier(3)

print(double(10))
print(triple(10))
print(double.__closure__)
print(double.__closure__[0].cell_contents)`},{heading:"nonlocal 与状态",text:"内层函数读取外层变量不需要声明；重新赋值时，Python 会把它当作内层局部变量，除非使用 `nonlocal` 声明。`nonlocal` 让内层函数修改最近一层外层函数中的变量。使用列表或字典等可变对象保存状态，可以避免 `nonlocal`，但语义不如显式声明清晰。",code:`def make_counter():
    count = 0

    def increment():
        nonlocal count
        count += 1
        return count

    return increment

counter = make_counter()
print(counter())
print(counter())
print(counter())

other = make_counter()
print(other())
print(counter())`},{heading:"循环中的闭包",text:"闭包捕获的是变量本身，不是变量在某一时刻的值。在循环中创建多个闭包并引用循环变量，所有闭包最终都会看到循环结束后的值。需要为每个闭包固定一个值时，可以通过默认参数传入，或再套一层工厂函数。",code:`functions = []
for i in range(3):
    functions.append(lambda: i)
print([f() for f in functions])

def make_function(value):
    return lambda: value

fixed = [make_function(i) for i in range(3)]
print([f() for f in fixed])`},{heading:"常见用途",text:"闭包常用于生成带配置的函数、实现计数器、缓存和装饰器。与类相比，闭包更轻量，适合只保存少量状态且不需要多个方法的场景。状态较多或需要继承时，使用类更合适。",code:`def make_logger(prefix):
    def log(message):
        print(f"[{prefix}] {message}")
    return log

info = make_logger("INFO")
error = make_logger("ERROR")
info("启动完成")
error("连接失败")

def cache(function):
    store = {}

    def wrapper(*args):
        if args not in store:
            store[args] = function(*args)
        return store[args]

    return wrapper

@cache
def slow_square(value):
    print("计算", value)
    return value ** 2

print(slow_square(4))
print(slow_square(4))`}],codeExample:`def make_account(balance):
    def deposit(amount):
        nonlocal balance
        balance += amount
        return balance
    return deposit

account = make_account(100)
print(account(50))
print(account(25))`,takeaways:["闭包是引用外层变量的内层函数，外层返回后变量仍然保留","修改外层变量需要 `nonlocal` 声明","闭包捕获变量本身，循环中创建闭包要固定当前值","闭包适合轻量状态，复杂状态使用类"],tips:["闭包状态过多时改用类，属性和方法更清晰。","调试闭包时可以查看 `__closure__` 中的 `cell_contents`。"]}},{id:"p4_array",title:"array 紧凑数组",stage:"Python 函数与对象",summary:"`array` 的类型码、常用操作、内存对比与适用场景。",content:{overview:"`array` 模块提供只能存放同一种数值类型的紧凑数组。与列表相比，`array` 按固定字节宽度存储元素，内存占用更小，适合保存大量数字。代价是元素类型受限，操作不如列表灵活。",sections:[{heading:"创建与类型码",text:"`array(typecode, initializer)` 的第一个参数是类型码，决定元素的存储格式和字节宽度。常用类型码包括 b 有符号字符、i 有符号整数、l 长整数、f 单精度浮点、d 双精度浮点。初始化时传入可迭代对象，元素必须能转换为对应类型。",table:{headers:["类型码","C 类型","字节数","取值范围或说明"],rows:[["b","signed char","1","-128 到 127"],["B","unsigned char","1","0 到 255"],["i","signed int","通常 4","平台相关"],["l","signed long","通常 8","平台相关"],["f","float","4","单精度浮点"],["d","double","8","双精度浮点"]]},code:`from array import array

numbers = array("i", [1, 2, 3, 4])
print(numbers)
print("类型码:", numbers.typecode)
print("元素字节数:", numbers.itemsize)
print("总字节数:", len(numbers) * numbers.itemsize)

floats = array("d", [1.5, 2.5, 3.5])
print(floats)`},{heading:"常用操作",text:"`array` 支持索引、切片、`append`、`extend`、`insert`、`remove`、`pop` 和反转，接口与列表相似。切片赋值要求右侧也是同类型的 `array`，不能直接赋普通列表。`array` 还提供 `frombytes()`、`tobytes()` 与二进制数据互转。",code:`from array import array

values = array("i", [10, 20, 30])
values.append(40)
values.extend([50, 60])
print(values)

print(values[0], values[-1])
print(values[1:4])

values[1:3] = array("i", [200, 300])
print(values)

print(values.tobytes()[:8])
print(len(values.tobytes()))`},{heading:"与列表的内存对比",text:"列表保存的是对象引用，每个整数都是独立的 Python 对象，内存开销较大。`array` 直接保存原始数值，同样数量的整数占用空间明显更小。数据量达到数十万以上时，差异会非常明显。需要频繁增删或保存混合类型时，仍应使用列表。",code:`import sys
from array import array

count = 10000
numbers_list = list(range(count))
numbers_array = array("i", range(count))

print("列表字节数:", sys.getsizeof(numbers_list))
print("array 字节数:", sys.getsizeof(numbers_array))
print("列表元素字节数:", sys.getsizeof(numbers_list[0]))
print("array 元素字节数:", numbers_array.itemsize)`},{heading:"适用场景",text:"`array` 适合保存传感器采样、音频样本、图像像素等大量同类型数值。需要向量化计算时，NumPy 的 ndarray 功能更完整；需要与 C 扩展或二进制文件交互时，`array` 和 `struct` 更直接。选择数据结构时先看元素类型和操作需求。",code:`from array import array

samples = array("f", [0.0, 0.5, 1.0, 0.5, 0.0])
print("采样数:", len(samples))
print("最大值:", max(samples))
print("平均值:", sum(samples) / len(samples))

normalized = array("f", (value / max(samples) for value in samples))
print(normalized)`}],codeExample:`from array import array

temperatures = array("d", [21.5, 22.0, 20.8, 23.1])
print("记录数:", len(temperatures))
print("最高:", max(temperatures))
print("最低:", min(temperatures))
print("平均:", round(sum(temperatures) / len(temperatures), 2))`,takeaways:["`array` 只保存同一种数值类型，按固定字节宽度存储","类型码决定元素格式和字节数，常用 i、f、d","`array` 支持索引、切片和增删，但切片赋值要求同类型","大量同类型数值用 `array` 省内存，复杂数据用列表或 NumPy"],tips:["跨平台传输二进制数据时，注意类型码的字节宽度可能不同。","需要高性能数值计算时使用 NumPy，`array` 更适合紧凑存储。"]}},{id:"p4_class",title:"类与对象",stage:"Python 函数与对象",summary:"类的定义、实例化、类属性、`property` 与 `dataclass`。",content:{overview:"类描述一类对象的属性和行为，对象是类的实例。类通过 `class` 定义，`__init__` 负责初始化实例属性，self 指向当前实例。类属性由所有实例共享，实例属性各自独立。",sections:[{heading:"定义类与创建实例",text:"类名使用大驼峰命名法，类体缩进。`__init__` 在创建实例时自动调用，第一个参数是 self，后续参数由调用方传入。实例化时不需要 new 关键字，直接调用类名并传入参数。方法定义在类中，第一个参数同样是 self。",code:`class Employee:
    """员工信息。"""

    company = "Example Inc."

    def __init__(self, name, salary):
        self.name = name
        self.salary = salary

    def describe(self):
        return f"{self.name} 的月薪为 {self.salary}"

alice = Employee("Alice", 12000)
bob = Employee("Bob", 15000)

print(alice.describe())
print(bob.describe())
print(alice.company)
print(Employee.company)
print(Employee.__doc__)`},{heading:"类属性与实例属性",text:"类属性定义在类体中、方法之外，所有实例共享同一份。实例属性在 `__init__` 或其他方法中通过 self 赋值，每个实例各自保存。通过实例读取属性时，先查找实例字典，再查找类字典。给实例属性赋值不会修改类属性，只有通过类名赋值才会改变共享值。",code:`class Counter:
    total = 0

    def __init__(self, name):
        self.name = name
        Counter.total += 1

    def show(self):
        return f"{self.name}, 总数 {Counter.total}"

a = Counter("A")
b = Counter("B")
print(a.show())
print(b.show())
print(Counter.total)

b.total = 99
print("实例属性:", b.total)
print("类属性:", Counter.total)`},{heading:"方法、属性与封装",text:"实例方法通过 self 访问实例数据。`@property` 把方法伪装成属性，读取时不需要加圆括号，适合做计算属性或校验。以下划线开头的属性表示内部使用，双下划线开头会触发名称改写。Python 没有强制的私有成员，封装依靠命名约定和文档。",code:`class Rectangle:
    def __init__(self, width, height):
        self.width = width
        self.height = height

    @property
    def area(self):
        return self.width * self.height

    @property
    def perimeter(self):
        return 2 * (self.width + self.height)

    def scale(self, factor):
        self.width *= factor
        self.height *= factor
        return self

rect = Rectangle(3, 4)
print("面积:", rect.area)
print("周长:", rect.perimeter)
rect.scale(2)
print("缩放后面积:", rect.area)`},{heading:"数据类",text:"`dataclass` 装饰器根据字段声明自动生成 `__init__`、`__repr__` 和 `__eq__`，适合主要用来保存数据的类。字段可以设置默认值，`field(default_factory=...)` 用于可变默认值。需要复杂行为或精细控制初始化过程时，仍使用普通类。",code:`from dataclasses import dataclass, field

@dataclass
class Student:
    name: str
    score: int = 0
    tags: list[str] = field(default_factory=list)

alice = Student("Alice", 88)
bob = Student("Bob", 95, ["math"])

print(alice)
print(bob)
print(alice == Student("Alice", 88))
print(alice.tags is bob.tags)`}],codeExample:`class BankAccount:
    def __init__(self, owner, balance=0):
        self.owner = owner
        self.balance = balance

    def deposit(self, amount):
        if amount <= 0:
            raise ValueError("金额必须为正")
        self.balance += amount
        return self.balance

    def withdraw(self, amount):
        if amount > self.balance:
            raise ValueError("余额不足")
        self.balance -= amount
        return self.balance

account = BankAccount("Alice", 100)
print(account.deposit(50))
print(account.withdraw(30))
print(account.balance)`,takeaways:["类是对象的模板，对象是类的实例","`__init__` 初始化实例属性，self 指向当前实例","类属性由所有实例共享，实例属性各自独立","`property` 提供计算属性，`dataclass` 适合数据容器"],tips:["实例属性在 `__init__` 中初始化，避免在不同方法中零散创建。","需要共享的常量放在类属性或模块常量中，不要在实例中重复。"]}},{id:"p4_magic_methods",title:"魔术方法",stage:"Python 函数与对象",summary:"字符串表示、比较哈希、容器协议与上下文管理。",content:{overview:"魔术方法是以双下划线开头和结尾的特殊方法，用于让自定义对象支持内置语法和函数。实现 `__str__`、`__len__`、`__eq__`、`__add__` 等方法后，对象可以像内置类型一样被打印、求长度、比较和运算。",sections:[{heading:"字符串表示",text:"`__str__` 返回面向用户的字符串，`print()` 和 `str()` 会调用它；`__repr__` 返回面向开发者的表示，通常应能重建对象，`repr()` 和交互式环境使用它。只实现 `__repr__` 时，`__str__` 会回退到 `__repr__`。调试输出优先实现 `__repr__`。",code:`class Point:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __repr__(self):
        return f"Point({self.x!r}, {self.y!r})"

    def __str__(self):
        return f"({self.x}, {self.y})"

point = Point(3, 4)
print(str(point))
print(repr(point))
print(point)
print([point])`},{heading:"比较与哈希",text:"`__eq__` 定义 `==` 的行为，`__hash__` 定义哈希值。重写 `__eq__` 后，Python 会把 `__hash__` 设为 `None`，实例不能再作为字典键或集合元素。需要可哈希时同时实现 `__hash__`，并保证相等对象的哈希值相同。",code:`class Point:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __eq__(self, other):
        if not isinstance(other, Point):
            return NotImplemented
        return (self.x, self.y) == (other.x, other.y)

    def __hash__(self):
        return hash((self.x, self.y))

a = Point(1, 2)
b = Point(1, 2)
print(a == b)
print(len({a, b}))
print({a: "value"}[b])`},{heading:"容器与运算",text:"`__len__` 让 `len()` 生效，`__getitem__` 支持下标访问，`__iter__` 支持 `for` 遍历，`__contains__` 定义 `in` 判断。`__add__` 定义加号运算，应返回新对象而不是修改自身。实现这些方法后，自定义对象可以融入 Python 的通用语法。",code:`class Vector:
    def __init__(self, values):
        self.values = list(values)

    def __len__(self):
        return len(self.values)

    def __getitem__(self, index):
        return self.values[index]

    def __add__(self, other):
        return Vector(a + b for a, b in zip(self.values, other.values))

    def __repr__(self):
        return f"Vector({self.values!r})"

v1 = Vector([1, 2, 3])
v2 = Vector([4, 5, 6])
print(len(v1))
print(v1[0])
print(v1 + v2)
print(list(v1))`},{heading:"上下文管理与调用",text:"`__enter__` 和 `__exit__` 让对象支持 `with` 语句，适合管理文件、锁和数据库连接。`__exit__` 返回 `True` 可以吞掉异常，通常不应这样做。`__call__` 让实例可以像函数一样调用，适合保存状态的可调用对象。",code:`class Timer:
    def __init__(self, name):
        self.name = name

    def __enter__(self):
        print(f"开始 {self.name}")
        return self

    def __exit__(self, exc_type, exc_value, traceback):
        print(f"结束 {self.name}")
        return False

    def __call__(self, value):
        return value * 2

with Timer("任务") as timer:
    print("处理中")
    print(timer(21))

print(timer(5))`}],codeExample:`class Money:
    def __init__(self, amount):
        self.amount = amount

    def __add__(self, other):
        return Money(self.amount + other.amount)

    def __eq__(self, other):
        return isinstance(other, Money) and self.amount == other.amount

    def __repr__(self):
        return f"Money({self.amount})"

print(Money(10) + Money(20))
print(Money(10) == Money(10))
print(Money(10) == 10)`,takeaways:["`__str__` 面向用户，`__repr__` 面向开发者，调试优先实现 `__repr__`","重写 `__eq__` 后需要同时实现 `__hash__` 才能作为字典键","`__len__`、`__getitem__`、`__iter__` 让对象支持容器语法","`__enter__` 和 `__exit__` 支持 `with`，`__call__` 让实例可调用"],tips:["魔术方法应返回新对象，不要在 `__add__` 中修改自身。","比较方法遇到不支持的类型时返回 `NotImplemented`，而不是 `False`。"]}},{id:"p4_inheritance",title:"继承",stage:"Python 函数与对象",summary:"继承、方法重写、`super`、MRO 与组合的选择。",content:{overview:"继承让子类获得父类的属性和方法，并可以重写或扩展。子类在类名后的圆括号中声明父类，`super()` 用于调用父类方法。继承表达「是一个」关系，组合表达「有一个」关系，选择前应先确认语义。",sections:[{heading:"基本继承与方法重写",text:"子类自动获得父类的属性和方法。子类定义同名方法会覆盖父类实现，称为方法重写。需要在父类行为基础上扩展时，用 `super()` 调用父类方法，再补充子类逻辑。`super()` 会自动处理多重继承的方法解析顺序。",code:`class Animal:
    def __init__(self, name):
        self.name = name

    def speak(self):
        return "..."

    def describe(self):
        return f"{self.name}: {self.speak()}"

class Dog(Animal):
    def speak(self):
        return "Woof"

class Cat(Animal):
    def __init__(self, name, indoor=True):
        super().__init__(name)
        self.indoor = indoor

    def speak(self):
        return "Meow"

dog = Dog("Rex")
cat = Cat("Mimi")
print(dog.describe())
print(cat.describe())
print(cat.indoor)`},{heading:"isinstance 与 issubclass",text:"`isinstance(obj, Class)` 判断对象是否为该类或其子类的实例，`issubclass(Sub, Base)` 判断类之间的继承关系。涉及继承时优先使用 `isinstance`，而不是 `type(obj)` `is` Class，因为前者能正确处理子类。",code:`class Animal:
    pass

class Dog(Animal):
    pass

rex = Dog()
print(isinstance(rex, Dog))
print(isinstance(rex, Animal))
print(type(rex) is Dog)
print(type(rex) is Animal)
print(issubclass(Dog, Animal))
print(issubclass(Animal, Dog))`},{heading:"多重继承与方法解析顺序",text:"Python 支持多重继承，一个类可以同时继承多个父类。方法查找按照 MRO（方法解析顺序）进行，可以通过 `Class.__mro__` 或 `Class.mro()` 查看。菱形继承中，共同祖先只会在 MRO 中出现一次。多重继承容易增加复杂度，优先使用组合或 Mixin。",code:`class A:
    def hello(self):
        return "A"

class B(A):
    def hello(self):
        return "B"

class C(A):
    def hello(self):
        return "C"

class D(B, C):
    pass

print(D().hello())
for cls in D.__mro__:
    print(cls.__name__)`},{heading:"继承与组合的选择",text:"继承适合子类确实是父类的一种特殊情形，例如狗是动物。组合适合一个对象包含另一个对象，例如汽车有发动机。滥用继承会把父类的实现细节暴露给子类，修改父类时容易影响所有子类。",table:{headers:["关系","实现方式","示例"],rows:[["是一个","继承","Dog 继承 Animal"],["有一个","组合","Car 包含 Engine"],["需要复用行为","Mixin 或组合","日志、序列化等横切功能"],["需要统一接口","抽象基类或协议","多种支付方式实现同一接口"]]},code:`class Engine:
    def start(self):
        return "发动机启动"

class Car:
    def __init__(self):
        self.engine = Engine()

    def start(self):
        return self.engine.start() + "，车辆准备行驶"

car = Car()
print(car.start())
print(isinstance(car, Engine))`}],codeExample:`class Shape:
    def area(self):
        raise NotImplementedError

class Rectangle(Shape):
    def __init__(self, width, height):
        self.width = width
        self.height = height

    def area(self):
        return self.width * self.height

class Circle(Shape):
    def __init__(self, radius):
        self.radius = radius

    def area(self):
        return 3.14159 * self.radius ** 2

for shape in (Rectangle(3, 4), Circle(2)):
    print(type(shape).__name__, round(shape.area(), 2))`,takeaways:["子类继承父类的属性和方法，可以重写或扩展","`super()` 调用父类方法，并遵循 MRO","`isinstance` 能正确处理子类，优于 `type` 比较","继承表达「是一个」，组合表达「有一个」"],tips:["重写方法时保持与父类相同的参数和返回语义。","多重继承优先使用 Mixin，避免复杂的菱形结构。"]}},{id:"p4_iterators",title:"迭代与生成器",stage:"Python 函数与对象",summary:"可迭代对象、迭代器协议、生成器与内存取舍。",content:{overview:"迭代是逐个访问容器元素的过程。可迭代对象实现 `__iter__`，迭代器同时实现 `__iter__` 和 `__next__`。生成器用 `yield` 暂停和恢复函数执行，按需产生值，适合处理大数据和无限序列。",sections:[{heading:"可迭代对象与迭代器",text:"可迭代对象能被 `for` 遍历，因为它实现了 `__iter__`，返回一个迭代器。迭代器实现 `__next__`，每次返回一个元素，元素耗尽时抛出 `StopIteration`。迭代器只能遍历一次，再次遍历需要重新创建。",code:`numbers = [1, 2, 3]
iterator = iter(numbers)

print(next(iterator))
print(next(iterator))
print(next(iterator))

try:
    next(iterator)
except StopIteration:
    print("迭代结束")

print(list(iterator))
print(list(numbers))`},{heading:"自定义迭代器",text:"自定义迭代器需要实现 `__iter__` 返回自身，以及 `__next__` 返回下一个值。内部用状态变量记录当前位置，耗尽后抛出 `StopIteration`。`for` 循环会自动处理 `StopIteration`，不需要手动捕获。",code:`class Countdown:
    def __init__(self, start):
        self.current = start

    def __iter__(self):
        return self

    def __next__(self):
        if self.current <= 0:
            raise StopIteration
        value = self.current
        self.current -= 1
        return value

for value in Countdown(3):
    print(value)

print(list(Countdown(5)))`},{heading:"生成器函数",text:"包含 `yield` 的函数是生成器函数，调用时不会立即执行函数体，而是返回生成器对象。每次 `next()` 执行到 `yield` 暂停并返回值，下次从暂停处继续。生成器自动实现迭代器协议，不需要手动维护 `__iter__` 和 `__next__`。",code:`def countdown(start):
    while start > 0:
        yield start
        start -= 1

for value in countdown(3):
    print(value)

generator = countdown(3)
print(next(generator))
print(next(generator))
print(list(generator))`},{heading:"生成器表达式与内存",text:"生成器表达式语法与列表推导式相似，但使用圆括号，按需计算，不一次性创建完整列表。处理大文件或无限序列时，生成器可以显著降低内存占用。生成器只能遍历一次，需要重复使用时转换为列表。",code:`squares_list = [x ** 2 for x in range(5)]
squares_gen = (x ** 2 for x in range(5))

print(squares_list)
print(squares_gen)
print(list(squares_gen))

import sys
print("列表字节数:", sys.getsizeof(squares_list))
print("生成器字节数:", sys.getsizeof(squares_gen))

print(sum(x ** 2 for x in range(1000000)))`}],codeExample:`def fibonacci(limit):
    a, b = 0, 1
    while a < limit:
        yield a
        a, b = b, a + b

for value in fibonacci(50):
    print(value, end=" ")
print()`,takeaways:["可迭代对象实现 `__iter__`，迭代器实现 `__iter__` 和 `__next__`","迭代器耗尽时抛出 `StopIteration`，只能遍历一次","生成器用 `yield` 暂停和恢复，自动实现迭代器协议","生成器表达式按需计算，适合大数据和无限序列"],tips:["处理大文件时逐行读取，不要一次性读入全部内容。","生成器调试时可以先用 `list()` 转成列表查看完整结果。"]}},{id:"p4_polymorphism",title:"多态与鸭子类型",stage:"Python 函数与对象",summary:"鸭子类型、方法重写、抽象基类与 `Protocol`。",content:{overview:"多态指同一接口在不同对象上表现出不同行为。Python 通过鸭子类型实现多态：只要对象提供了需要的方法，就可以被使用，不要求显式继承。继承和方法重写也能实现多态，抽象基类用于约束子类必须实现的接口。",sections:[{heading:"鸭子类型",text:"鸭子类型的核心是关注对象能做什么，而不是它是什么类型。函数接收对象后直接调用所需方法，只要传入的对象实现了这些方法就能正常工作。这种写法灵活，但调用前无法从类型上确认接口，需要文档和测试保障。",code:`class Duck:
    def speak(self):
        return "Quack"

class Person:
    def speak(self):
        return "Hello"

class Robot:
    def speak(self):
        return "Beep"

def make_sound(entity):
    print(entity.speak())

for entity in (Duck(), Person(), Robot()):
    make_sound(entity)`},{heading:"继承与方法重写",text:"父类定义统一接口，子类重写方法提供各自实现，调用方按父类接口使用对象。这种多态依赖继承关系，适合有明确层次结构的场景。父类方法可以给出默认实现，也可以抛出 `NotImplementedError` 强制子类实现。",code:`class Payment:
    def pay(self, amount):
        raise NotImplementedError

class Alipay(Payment):
    def pay(self, amount):
        return f"支付宝支付 {amount} 元"

class WechatPay(Payment):
    def pay(self, amount):
        return f"微信支付 {amount} 元"

for method in (Alipay(), WechatPay()):
    print(method.pay(100))`},{heading:"抽象基类",text:"`abc` 模块提供抽象基类，用 `@abstractmethod` 标记必须实现的方法。抽象类不能直接实例化，子类缺少抽象方法时也会在实例化时报错。抽象基类适合定义稳定的公共接口，比单纯抛出 `NotImplementedError` 更早发现问题。",code:`from abc import ABC, abstractmethod

class Shape(ABC):
    @abstractmethod
    def area(self):
        pass

    @abstractmethod
    def perimeter(self):
        pass

class Square(Shape):
    def __init__(self, side):
        self.side = side

    def area(self):
        return self.side ** 2

    def perimeter(self):
        return 4 * self.side

square = Square(3)
print(square.area(), square.perimeter())

try:
    Shape()
except TypeError as exc:
    print("TypeError:", exc)`},{heading:"协议与结构化类型",text:"`typing.Protocol` 用于声明结构化接口，实现类不需要显式继承，只要方法签名匹配即可。静态类型检查器会按协议验证，运行时仍遵循鸭子类型。协议适合描述第三方对象或无法修改的类。",code:`from typing import Protocol

class Speaker(Protocol):
    def speak(self) -> str:
        ...

class Dog:
    def speak(self) -> str:
        return "Woof"

def announce(speaker: Speaker) -> None:
    print(speaker.speak())

announce(Dog())`}],codeExample:`class TextFile:
    def read(self):
        return "文本内容"

class JsonFile:
    def read(self):
        return {"key": "value"}

def load(source):
    return source.read()

for source in (TextFile(), JsonFile()):
    print(load(source))`,takeaways:["多态让同一接口在不同对象上产生不同行为","鸭子类型关注对象能做什么，不要求显式继承","继承加方法重写适合有层次结构的场景","抽象基类约束接口，`Protocol` 支持结构化类型检查"],tips:["鸭子类型代码应通过文档和测试明确所需方法。","接口稳定、实现多样时使用抽象基类或 `Protocol`。"]}},{id:"p4_scope",title:"作用域 LEGB",stage:"Python 函数与对象",summary:"LEGB 查找顺序、`global`、`nonlocal` 与名称遮蔽。",content:{overview:"作用域决定名称在程序的哪些位置可见。Python 按 LEGB 顺序查找名称：局部作用域、外层函数作用域、全局作用域、内置作用域。函数内部赋值会创建局部名称，修改全局或外层变量需要 `global` 或 `nonlocal` 声明。",sections:[{heading:"LEGB 查找顺序",text:"读取名称时，解释器先查当前函数的局部变量，再查外层函数的闭包变量，然后查模块全局变量，最后查内置命名空间。找到即停止，找不到抛出 `NameError`。不同函数之间的局部变量互不可见。",code:`value = "global"

def outer():
    value = "outer"

    def inner():
        value = "inner"
        print(value)

    inner()
    print(value)

outer()
print(value)

print(len("abc"))`},{heading:"global 与 nonlocal",text:"函数内部给名称赋值会创建局部变量，即使同名全局变量已存在。需要修改全局变量时使用 `global` 声明；需要修改外层函数变量时使用 `nonlocal`。声明必须写在函数体内、使用变量之前。滥用 `global` 会让状态难以追踪。",code:`counter = 0

def increment():
    global counter
    counter += 1

increment()
increment()
print("全局计数:", counter)

def make_counter():
    count = 0

    def step():
        nonlocal count
        count += 1
        return count

    return step

step = make_counter()
print(step(), step(), step())`},{heading:"UnboundLocalError",text:"函数体内只要出现对某个名称的赋值，该名称在整个函数内都被视为局部变量。如果在赋值前读取它，会触发 UnboundLocalError，而不是读取同名的全局变量。把赋值移到读取之前，或改用不同的名称，可以避免这个问题。",code:`total = 100

def show():
    print(total)
    total = 200

try:
    show()
except UnboundLocalError as exc:
    print("UnboundLocalError:", exc)

def show_fixed():
    print(total)

show_fixed()`},{heading:"模块与内置作用域",text:"模块级名称在导入后可以通过模块名访问，是全局作用域。内置作用域包含 `print`、`len`、`range` 等名称，可以被同名全局变量遮蔽。遮蔽内置名称会导致后续代码无法使用原函数，应避免使用 `list`、`dict`、`sum` 等作为变量名。",code:`print = "被遮蔽的 print"

# 下面这行会触发 TypeError，因为 print 已不是函数
# print("hello")

import builtins
builtins.print(print)
builtins.print(len("abc"))

del print
print("恢复内置 print")`}],codeExample:`def outer():
    value = 10

    def inner():
        nonlocal value
        value += 5
        return value

    print(inner())
    print(inner())
    print("外层 value:", value)

outer()`,takeaways:["名称按 LEGB 顺序查找：局部、外层、全局、内置","函数内赋值创建局部名称，修改全局变量用 `global`","修改外层函数变量用 `nonlocal`","赋值前读取局部名称会触发 UnboundLocalError"],tips:["尽量避免使用 `global`，把状态封装进类或通过参数传递。","不要用内置函数名作为变量名，避免遮蔽后难以排查。"]}},{id:"p4_type_hints",title:"类型注解",stage:"Python 函数与对象",summary:"变量与函数注解、`Optional`、泛型与静态检查。",content:{overview:"类型注解用于在代码中标注变量、参数和返回值的预期类型。注解不会在运行时强制检查，但能被 IDE、类型检查器和文档工具读取，帮助发现错误并提升可读性。Python 3.9 起可以直接使用内置容器作为泛型。",sections:[{heading:"变量与函数注解",text:"变量注解写在名称后加冒号和类型，函数参数注解写在参数名后，返回值注解写在箭头之后。注解保存在 `__annotations__` 中，运行时不会验证。类型错误需要通过 mypy、pyright 等工具在开发阶段发现。",code:`name: str = "Alice"
age: int = 18
scores: list[int] = [88, 92]
mapping: dict[str, int] = {"Alice": 88}

def greet(name: str, times: int = 1) -> str:
    return f"Hello, {name}! " * times

print(greet("Bob", 2))
print(greet.__annotations__)`},{heading:"Optional、Union 与字面量",text:"`Optional[T]` 等价于 T | `None`，表示值可以为空。`Union[A, B]` 表示多种类型之一，Python 3.10 起可以写成 A | B。`Literal` 限定具体字面量，适合表示固定选项。类型收窄需要配合运行时判断，注解本身不会改变行为。",code:`from typing import Optional, Union, Literal

def find_user(user_id: int) -> Optional[str]:
    users = {1: "Alice", 2: "Bob"}
    return users.get(user_id)

print(find_user(1))
print(find_user(99))

def parse(value: Union[str, int]) -> int:
    return int(value)

print(parse("42"), parse(42))

Mode = Literal["read", "write"]

def open_file(mode: Mode) -> None:
    print("模式:", mode)

open_file("read")`},{heading:"容器、可调用与类型变量",text:"`list[int]`、`dict[str, int]`、`tuple[int, ...]` 用于标注容器元素类型。`Callable[[参数类型], 返回类型]` 标注函数。`TypeVar` 定义泛型类型变量，使函数在多个类型之间保持关联。复杂类型可以起别名，提升可读性。",code:`from typing import Callable, TypeVar

T = TypeVar("T")

def first(items: list[T]) -> T:
    return items[0]

print(first([1, 2, 3]))
print(first(["a", "b"]))

def apply(function: Callable[[int], int], value: int) -> int:
    return function(value)

print(apply(lambda x: x * 2, 10))

Coordinates = list[tuple[float, float]]
points: Coordinates = [(1.0, 2.0), (3.0, 4.0)]
print(points)`},{heading:"运行时行为与检查工具",text:"类型注解在运行时只是普通对象，函数不会因为传入错误类型而拒绝执行。`dataclass`、pydantic 等库会读取注解做校验或生成代码。项目中使用 mypy 或 pyright 做静态检查，并在 CI 中运行，才能真正发挥注解的作用。",code:`def add(a: int, b: int) -> int:
    return a + b

print(add(1, 2))
print(add("a", "b"))
print(add.__annotations__)

from dataclasses import dataclass

@dataclass
class User:
    name: str
    age: int

user = User("Alice", 18)
print(user)
print(User.__annotations__)`}],codeExample:`from typing import Optional

def average(values: list[float]) -> Optional[float]:
    if not values:
        return None
    return sum(values) / len(values)

print(average([88.0, 92.0, 79.0]))
print(average([]))`,takeaways:["类型注解标注预期类型，运行时不会强制检查","`Optional` 表示可为 `None`，`Union` 表示多种类型之一","`list[int]`、`dict[str, int]`、`Callable` 用于容器和函数","静态检查工具才能发现注解与实际使用不一致的问题"],tips:["公开函数优先标注参数和返回值，内部短函数可以酌情省略。","注解使用具体类型，避免大量 `Any` 让检查失去意义。"]}}]},lv={id:"stage5",title:"Python 标准库",icon:"folder_zip",topics:[{id:"p5_modules",title:"模块与 import",stage:"Python 标准库",summary:"模块与包的导入方式、`__name__`、搜索路径和常用标准库。",content:{overview:"模块是包含 Python 代码的 `.py` 文件，包是包含多个模块的目录。通过 `import` 语句可以把模块中的函数、类和变量引入当前命名空间，实现代码拆分和复用。标准库、第三方库和自己编写的文件都以模块的形式组织。",sections:[{heading:"import 的几种写法",text:"`import module` 导入整个模块，通过模块名访问其中的成员；`from module import name` 只导入指定成员，使用时不需要模块前缀；`as` 可以为模块或成员起别名，常用于缩短长名称或避免冲突。导入多个成员时用逗号分隔，不建议使用 `from module import *`，因为它会污染命名空间且难以追踪来源。",code:`import math
print(math.sqrt(16))
print(math.pi)

from math import sqrt, floor
print(sqrt(25))
print(floor(3.9))

import datetime as dt
print(dt.date.today())

from collections import Counter as C
print(C("hello"))`},{heading:"模块的执行与 __name__",text:'每个模块都有一个 `__name__` 属性。直接运行文件时，`__name__` 等于 "`__main__`"；被其他模块导入时，`__name__` 等于模块名。利用这一特性，可以把测试代码放在 `if __name__ == "__main__":` 块中，导入时不会执行。',code:`print("当前模块名:", __name__)

def main():
    print("执行主逻辑")

if __name__ == "__main__":
    main()`},{heading:"包与目录结构",text:"包是带层次结构的模块目录。传统包需要 `__init__.py` 标记，Python 3.3 起支持命名空间包，可以没有该文件。包内模块使用绝对导入或相对导入，相对导入以点号表示当前包和父包。运行入口文件时，相对导入可能失败，通常改为绝对导入或使用 -m 运行。",code:`# 假设目录结构如下：
# project/
#   app/
#     __init__.py
#     utils.py
#     models.py
#
# 在 models.py 中可以使用：
# from app.utils import helper
# from .utils import helper

print("包结构通过目录和 __init__.py 组织，导入路径与运行位置有关。")`},{heading:"模块搜索路径与常见错误",text:"导入模块时，解释器按 `sys.path` 中的目录顺序查找：脚本所在目录、PYTHONPATH、标准库目录、site-packages。找不到模块时抛出 `ModuleNotFoundError`；模块存在但内部导入失败时抛出 `ImportError`。循环导入通常由模块之间互相引用引起，可以把导入移到函数内部或拆分公共模块。",code:`import sys

for path in sys.path[:4]:
    print(path)

try:
    import not_exist_module
except ModuleNotFoundError as exc:
    print("ModuleNotFoundError:", exc)

import importlib
import json
print(json.dumps({"ok": True}))
importlib.reload(json)
print("重新加载完成")`},{heading:"常用标准库",text:"标准库随 Python 一起安装，不需要额外下载。下表列出入门阶段最常用的模块，后续章节会逐一展开。第三方库通过 `pip` 安装，使用方式与标准库一致。",table:{headers:["模块","用途","典型场景"],rows:[["math","数学函数与常量","开方、取整、三角函数"],["datetime","日期与时间","时间计算、格式化"],["json","JSON 编解码","配置文件、接口数据"],["re","正则表达式","文本匹配与替换"],["os / pathlib","文件系统与路径","目录遍历、路径拼接"],["collections","容器扩展","计数、默认字典、双端队列"],["random","随机数","抽样、打乱、模拟"],["sys","解释器信息","命令行参数、模块路径"]]}}],codeExample:`import math
import statistics

values = [88, 92, 79, 95, 67]
print("平方根:", math.sqrt(sum(values)))
print("平均值:", statistics.mean(values))
print("中位数:", statistics.median(values))
print("标准差:", round(statistics.pstdev(values), 2))`,takeaways:["模块是 `.py` 文件，包是包含模块的目录","`import` 导入整个模块，`from ... import` 导入指定成员",'`__name__` 为 "`__main__`" 表示文件被直接运行',"模块按 `sys.path` 顺序查找，找不到时抛出 `ModuleNotFoundError`"],tips:["避免 `from module import *`，明确导入的成员更容易追踪。",'入口文件使用 `if __name__ == "__main__":` 保护测试代码。']}},{id:"p5_datetime",title:"日期时间 datetime",stage:"Python 标准库",summary:"日期时间的创建、格式化、解析、时间差与时区处理。",content:{overview:"`datetime` 模块提供日期、时间、日期时间和时间间隔类型。`date` 表示年月日，`time` 表示时分秒，`datetime` 同时包含两者，`timedelta` 表示两个时间点之间的差值。日期时间可以格式化、解析、比较和做加减运算。",sections:[{heading:"创建与访问",text:"`date.today()` 返回当前日期，`datetime.now()` 返回当前本地日期时间。也可以手动构造 `date(year, month, day)` 和 `datetime(year, month, day, hour, minute, second)`。年、月、日、时、分、秒、微秒分别通过同名属性访问，`weekday()` 返回 0 到 6，其中 0 表示星期一。",code:`from datetime import date, datetime, time

today = date.today()
now = datetime.now()

print(today)
print(now)
print(today.year, today.month, today.day)
print(now.hour, now.minute, now.second)
print("星期:", today.weekday())

custom = datetime(2026, 1, 1, 9, 30, 0)
print(custom)
print(time(8, 0, 0))`},{heading:"格式化与解析",text:"`strftime(format)` 把日期时间转换为字符串，`strptime(text, format)` 按格式解析字符串。常用格式符包括 `%Y` 四位年、`%m` 月、`%d` 日、`%H` 时、`%M` 分、`%S` 秒、`%A` 星期全名。ISO 8601 格式可以直接使用 `isoformat()` 和 `fromisoformat()`，不需要手写格式字符串。",table:{headers:["格式符","含义","示例"],rows:[["%Y","四位年份","2026"],["%m","两位月份","01"],["%d","两位日期","05"],["%H:%M:%S","时分秒","09:30:00"],["%A","星期全名","Monday"],["%j","一年中的第几天","005"],["%s","Unix 时间戳","1767225000"]]},code:`from datetime import datetime

now = datetime(2026, 1, 5, 9, 30, 0)
print(now.strftime("%Y-%m-%d %H:%M:%S"))
print(now.strftime("%Y 年 %m 月 %d 日 %A"))
print(now.isoformat())

parsed = datetime.strptime("2026-01-05 09:30:00", "%Y-%m-%d %H:%M:%S")
print(parsed)
print(datetime.fromisoformat("2026-01-05T09:30:00"))

try:
    datetime.strptime("2026/01/05", "%Y-%m-%d")
except ValueError as exc:
    print("ValueError:", exc)`},{heading:"时间差与运算",text:"两个 `datetime` 相减得到 `timedelta`，`timedelta` 可以直接与 `datetime` 相加或相减。`timedelta` 支持 `days`、`seconds`、`microseconds` 参数，内部统一按天、秒、微秒存储。计算年龄、倒计时和任务耗时都使用这种差值。",code:`from datetime import datetime, timedelta

start = datetime(2026, 1, 1, 8, 0, 0)
end = datetime(2026, 1, 3, 10, 30, 0)
delta = end - start

print(delta)
print("天数:", delta.days)
print("总秒数:", delta.total_seconds())

print(start + timedelta(days=7))
print(end - timedelta(hours=2, minutes=15))

birthday = datetime(2000, 5, 20)
age_days = (datetime(2026, 1, 1) - birthday).days
print("天数:", age_days)`},{heading:"时区与时间戳",text:"不带时区信息的 `datetime` 称为 naive，带 `tzinfo` 的称为 aware。跨时区计算应使用 aware 时间，避免夏令时和时区偏移导致错误。`timezone.utc` 表示 UTC，`astimezone()` 可以转换时区。`timestamp()` 返回 Unix 时间戳，`fromtimestamp()` 按本地时区解析。",code:`from datetime import datetime, timezone, timedelta

utc_now = datetime.now(timezone.utc)
print(utc_now)
print(utc_now.tzinfo)

beijing = timezone(timedelta(hours=8))
local = utc_now.astimezone(beijing)
print(local)

stamp = utc_now.timestamp()
print("时间戳:", round(stamp))
print(datetime.fromtimestamp(stamp, tz=timezone.utc))

naive = datetime(2026, 1, 1, 0, 0, 0)
aware = naive.replace(tzinfo=timezone.utc)
print(aware)`}],codeExample:`from datetime import date, timedelta

today = date(2026, 1, 1)
for offset in range(0, 7):
    day = today + timedelta(days=offset)
    print(day.isoformat(), day.strftime("%A"))`,takeaways:["`date`、`time`、`datetime` 分别表示日期、时间和日期时间","`strftime` 格式化，`strptime` 解析，ISO 格式可直接转换","两个 `datetime` 相减得到 `timedelta`，可用于日期加减","跨时区计算使用 aware 时间，避免 naive 时间混用"],tips:["存储和传输时间优先使用 ISO 8601 字符串或 UTC 时间戳。","格式字符串必须与输入完全匹配，否则 `strptime` 会抛出 `ValueError`。"]}},{id:"p5_math",title:"数学 math",stage:"Python 标准库",summary:"`math` 的常量、取整、数论、对数、三角函数与浮点判断。",content:{overview:"`math` 模块提供常用数学函数和常量，包括开方、幂、对数、三角函数、取整和数论函数。它只处理实数，不支持复数；复数运算使用 `cmath`。需要数组级运算时使用 NumPy，单个数值计算使用 `math` 更轻量。",sections:[{heading:"常量与基础函数",text:"`math.pi`、`math.e`、`math.tau` 分别表示圆周率、自然常数和 2π。`sqrt()` 返回平方根，`pow()` 返回幂，`fabs()` 返回浮点绝对值，`hypot()` 返回直角三角形斜边。这些函数接收整数或浮点数，返回浮点数。",code:`import math

print("pi:", math.pi)
print("e:", math.e)
print("tau:", math.tau)

print(math.sqrt(16))
print(math.pow(2, 10))
print(math.fabs(-3.5))
print(math.hypot(3, 4))

print(2 ** 0.5)
print(abs(-3.5))`},{heading:"取整与数论函数",text:"`floor()` 向下取整，`ceil()` 向上取整，`trunc()` 向零截断，三者都返回整数。`factorial()` 返回阶乘，`gcd()` 返回最大公约数，`lcm()` 返回最小公倍数，`comb()` 和 `perm()` 计算组合数与排列数。参数必须是非负整数，否则触发 `ValueError`。",table:{headers:["函数","作用","示例","结果"],rows:[["`floor(x)`","向下取整","`math.floor(-3.2)`","-4"],["`ceil(x)`","向上取整","`math.ceil(-3.2)`","-3"],["`trunc(x)`","向零截断","`math.trunc(-3.8)`","-3"],["`factorial(n)`","阶乘","`math.factorial(5)`","120"],["`gcd(a, b)`","最大公约数","`math.gcd(12, 18)`","6"],["`lcm(a, b)`","最小公倍数","`math.lcm(4, 6)`","12"],["`comb(n, k)`","组合数","`math.comb(5, 2)`","10"],["`perm(n, k)`","排列数","`math.perm(5, 2)`","20"]]},code:`import math

print(math.floor(-3.2), math.ceil(-3.2), math.trunc(-3.8))
print(math.factorial(5))
print(math.gcd(12, 18))
print(math.lcm(4, 6))
print(math.comb(5, 2))
print(math.perm(5, 2))`},{heading:"对数、指数与三角函数",text:"`log(x)` 计算自然对数，`log(x, base)` 指定底数，`log10()` 和 `log2()` 是常用底数的快捷函数。`exp(x)` 返回 e 的 x 次方。三角函数使用弧度制，`sin()`、`cos()`、`tan()` 接收弧度，`degrees()` 和 `radians()` 用于角度与弧度互转。",code:`import math

print(math.log(math.e))
print(math.log(100, 10))
print(math.log10(1000))
print(math.log2(8))
print(math.exp(1))

angle = 30
radian = math.radians(angle)
print("sin 30 度:", math.sin(radian))
print("cos 60 度:", math.cos(math.radians(60)))
print("弧度转角度:", math.degrees(math.pi / 2))`},{heading:"浮点判断",text:"`isclose(a, b, rel_tol=1e-09, abs_tol=0.0)` 判断两个浮点数是否足够接近，比直接使用 `==` 可靠。`isfinite()`、`isinf()`、`isnan()` 用于判断特殊值。`math.nan` 与任何值比较都为 `False`，包括自身，必须使用 `isnan()` 判断。",code:`import math

print(0.1 + 0.2 == 0.3)
print(math.isclose(0.1 + 0.2, 0.3))
print(math.isclose(1.0, 1.0000001))

values = [1.0, float("inf"), float("-inf"), float("nan")]
for value in values:
    print(value, math.isfinite(value), math.isinf(value), math.isnan(value))

print(math.nan == math.nan)
print(math.isnan(math.nan))`}],codeExample:`import math

radius = 5
area = math.pi * radius ** 2
circumference = 2 * math.pi * radius
print("面积:", round(area, 2))
print("周长:", round(circumference, 2))
print("斜边:", math.hypot(3, 4))`,takeaways:["`math` 处理实数，复数使用 `cmath`，数组运算使用 NumPy","floor、ceil、trunc 的取整方向不同","三角函数使用弧度，degrees 和 radians 负责转换","浮点数比较使用 `math.isclose`，nan 使用 isnan 判断"],tips:["对数函数的参数必须为正数，否则触发 `ValueError`。","需要高精度小数时使用 `decimal`，不要依赖 `math` 的浮点结果。"]}},{id:"p5_json",title:"JSON 模块",stage:"Python 标准库",summary:"JSON 编解码、类型映射、文件读写和自定义对象。",content:{overview:"JSON 是一种轻量级数据交换格式，使用键值对和数组表示结构化数据。Python 的 `json` 模块负责在 Python 对象和 JSON 文本之间转换：`dumps()` 编码为字符串，`loads()` 解码为对象，`dump()` 和 `load()` 直接读写文件。",sections:[{heading:"编码与解码",text:"`json.dumps(obj)` 把对象转换为 JSON 字符串，`json.loads(text)` 把 JSON 字符串解析为 Python 对象。默认输出使用 ASCII 转义，中文会变成 \\uXXXX；设置 `ensure_ascii=False` 可以保留中文。indent 控制缩进，`sort_keys` 按键排序，便于阅读和比较。",code:`import json

data = {
    "name": "Alice",
    "age": 18,
    "tags": ["python", "tutorial"],
    "active": True,
    "score": None,
}

text = json.dumps(data)
print(text)

print(json.dumps(data, ensure_ascii=False))
print(json.dumps(data, ensure_ascii=False, indent=2, sort_keys=True))

parsed = json.loads(text)
print(parsed)
print(type(parsed).__name__)`},{heading:"类型映射",text:"JSON 支持对象、数组、字符串、数字、布尔值和 `null`，对应 Python 的 `dict`、`list`、`str`、`int/float`、`bool` 和 `None`。元组编码后会变成数组，解码后得到列表；字典的键必须是字符串、数字、布尔值或 `None`，其他类型会触发 `TypeError`。JSON 没有日期类型，日期通常转换为 ISO 字符串。",table:{headers:["Python 类型","JSON 类型","说明"],rows:[["dict","object","键必须是字符串或可转换的标量"],["list、tuple","array","元组解码后变为列表"],["str","string","使用双引号"],["int、float","number","不支持 nan 和 inf 的标准表示"],["bool","true / false","注意与数字区分"],["None","null","空值"],["datetime","无","需要手动转换为字符串"]]},code:`import json
from datetime import datetime

payload = {
    "ids": (1, 2, 3),
    "created": datetime(2026, 1, 1).isoformat(),
    "ratio": 0.75,
    "enabled": True,
}

text = json.dumps(payload, ensure_ascii=False)
print(text)

loaded = json.loads(text)
print(type(loaded["ids"]).__name__)
print(loaded["created"])

try:
    json.dumps({(1, 2): "tuple key"})
except TypeError as exc:
    print("TypeError:", exc)`},{heading:"读写 JSON 文件",text:"`json.dump(obj, file)` 把对象写入文件对象，`json.load(file)` 从文件对象读取。文件应以 UTF-8 编码打开。写入前确保对象只包含 JSON 支持的类型；读取时捕获 JSONDecodeError，处理空文件或格式错误。",code:`import io
import json

buffer = io.StringIO()
data = {"name": "Alice", "scores": [88, 92]}
json.dump(data, buffer, ensure_ascii=False)
print(buffer.getvalue())

buffer.seek(0)
loaded = json.load(buffer)
print(loaded)

for text in ("", "{bad json}", "[]"):
    try:
        value = json.loads(text)
    except json.JSONDecodeError as exc:
        print("JSONDecodeError:", exc.msg)
    else:
        print("解析结果:", value)`},{heading:"自定义对象与选项",text:"默认情况下 `json` 无法编码自定义对象。可以通过 `default` 参数提供转换函数，把对象转为可编码的字典；解码时使用 `object_hook` 把字典转回对象。`allow_nan=False` 可以禁止输出 `NaN` 和 `Infinity`，保证结果符合标准 JSON。",code:`import json

class Point:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __repr__(self):
        return f"Point({self.x}, {self.y})"

def encode_point(obj):
    if isinstance(obj, Point):
        return {"x": obj.x, "y": obj.y}
    raise TypeError(f"无法编码 {type(obj).__name__}")

point = Point(3, 4)
text = json.dumps(point, default=encode_point)
print(text)

try:
    json.dumps({"value": float("nan")}, allow_nan=False)
except ValueError as exc:
    print("ValueError:", exc)`}],codeExample:`import json

config = {
    "app": "demo",
    "version": "1.0",
    "features": ["search", "export"],
    "limits": {"users": 100, "storage": 512},
}

text = json.dumps(config, ensure_ascii=False, indent=2, sort_keys=True)
print(text)
print(json.loads(text)["features"])`,takeaways:["`dumps` 和 `loads` 在字符串与对象之间转换，`dump` 和 `load` 直接操作文件","`ensure_ascii=False` 保留中文，indent 和 `sort_keys` 改善可读性","元组编码为数组后解码为列表，JSON 键必须是字符串","自定义对象通过 `default` 编码，解码时可用 `object_hook`"],tips:["JSON 不允许注释和尾随逗号，手写配置文件时容易出错。","日期时间统一使用 ISO 8601 字符串，避免自定义格式。"]}},{id:"p5_regex",title:"正则表达式 re",stage:"Python 标准库",summary:"正则语法、常用函数、分组、贪婪匹配与标志。",content:{overview:"正则表达式是描述文本模式的字符串，用于查找、匹配、替换和拆分。Python 的 `re` 模块提供 search、`match`、findall、sub 等函数。正则语法紧凑但可读性差，复杂模式应配合注释和测试。",sections:[{heading:"基本语法",text:'普通字符匹配自身，元字符具有特殊含义。点号匹配除换行外的任意字符，字符类用方括号表示一组可选字符，量词控制重复次数，锚点匹配位置。反斜杠用于转义元字符或表示预定义字符类。正则字符串建议使用原始字符串 r""，避免反斜杠被 Python 转义。',table:{headers:["语法","含义","示例"],rows:[[".","任意单个字符（不含换行）","`a.c` 匹配 abc"],["\\d","数字","\\d+ 匹配 123"],["\\w","字母、数字、下划线","\\w+ 匹配 word_1"],["\\s","空白字符","a\\sb 匹配 a b"],["[abc]","字符集合","[abc] 匹配 a、b 或 c"],["[^abc]","排除字符","[^abc] 匹配其他字符"],["* + ?","0 次、1 次以上、0 或 1 次","ab*c"],["{m,n}","重复 m 到 n 次","\\d{3,5}"],["^ $","行首、行尾","^abc$"],["|","或","cat|dog"],["()","分组并捕获","(ab)+"]]},code:`import re

text = "订单 A123，金额 99 元，日期 2026-01-05"

print(re.search(r"\\d+", text).group())
print(re.findall(r"\\d+", text))
print(re.findall(r"[A-Z]\\d+", text))
print(re.search(r"\\d{4}-\\d{2}-\\d{2}", text).group())
print(re.sub(r"\\d+", "#", text))`},{heading:"常用函数",text:"`match()` 从字符串开头匹配，`search()` 扫描整个字符串返回第一个匹配，`fullmatch()` 要求整个字符串完全匹配，`findall()` 返回所有匹配的字符串列表，`finditer()` 返回匹配对象迭代器，`sub()` 替换匹配内容，`split()` 按模式拆分。`compile()` 预编译模式，重复使用时效率更高。",code:`import re

text = "cat bat rat"

print(re.match(r"cat", text))
print(re.match(r"bat", text))
print(re.search(r"bat", text).span())
print(re.fullmatch(r"cat", text))
print(re.findall(r"\\w+at", text))

for match in re.finditer(r"\\w+at", text):
    print(match.group(), match.start(), match.end())

print(re.sub(r"\\w+at", "pet", text))
print(re.split(r"\\s+", text))`},{heading:"分组与命名分组",text:'圆括号用于分组，匹配结果可以通过 `group(1)`、`group(2)` 访问。命名分组写作 `(?P<name>pattern)`，通过 `group("name")` 或 `groupdict()` 读取。非捕获分组 `(?:pattern)` 只分组不保存结果，适合仅用于量词作用域。替换字符串中可以用 \\1 或 \\g<name> 引用分组。',code:`import re

text = "2026-01-05"

match = re.match(r"(\\d{4})-(\\d{2})-(\\d{2})", text)
print(match.groups())
print(match.group(1), match.group(2), match.group(3))

named = re.match(r"(?P<year>\\d{4})-(?P<month>\\d{2})-(?P<day>\\d{2})", text)
print(named.groupdict())
print(named.group("year"))

print(re.sub(r"(\\d{4})-(\\d{2})-(\\d{2})", r"\\3/\\2/\\1", text))
print(re.match(r"(?:ab)+", "ababab").group())`},{heading:"贪婪、非贪婪与标志",text:"量词默认是贪婪的，会尽可能多地匹配；在量词后加问号变为非贪婪，尽可能少地匹配。`re.I` 忽略大小写，`re.M` 让 ^ 和 $ 匹配每行开头结尾，`re.S` 让点号匹配换行，`re.X` 允许在模式中写空白和注释。多个标志用竖线组合。",code:`import re

text = "<b>bold</b><i>italic</i>"
print(re.findall(r"<.+>", text))
print(re.findall(r"<.+?>", text))

print(re.findall(r"python", "Python PYTHON python", re.I))

multiline = "first\\nsecond\\nthird"
print(re.findall(r"^\\w+", multiline, re.M))
print(re.findall(r"^\\w+", multiline))

print(re.search(r"a.b", "a\\nb", re.S))`}],codeExample:`import re

text = "联系邮箱: alice@example.com, 备用: bob@test.org"
pattern = r"[\\w.+-]+@[\\w-]+\\.[\\w.]+"
for email in re.findall(pattern, text):
    print(email)

phone = "138-1234-5678"
match = re.fullmatch(r"(\\d{3})-(\\d{4})-(\\d{4})", phone)
print(match.groups() if match else "格式不匹配")`,takeaways:["正则用模式描述文本，原始字符串可以避免转义问题","`match` 从开头匹配，search 扫描全文，fullmatch 要求完全匹配","分组用圆括号，命名分组用 `(?P<name>)`，非捕获分组用 `(?:)`","量词默认贪婪，加问号变为非贪婪，标志控制大小写和换行"],tips:["复杂正则在 `re.X` 模式下分行书写并加注释，便于维护。","正则不是解析 HTML 或 JSON 的合适工具，结构化格式应使用专用解析器。"]}},{id:"p5_pip",title:"pip 与第三方库",stage:"Python 标准库",summary:"`pip` 命令、虚拟环境、依赖清单与镜像源配置。",content:{overview:"`pip` 是 Python 的包管理工具，从 PyPI 下载并安装第三方库。它负责解析依赖、下载安装包和记录版本。项目通常配合虚拟环境使用，把依赖锁定在 `requirements.txt` 中，保证不同机器上的环境一致。",sections:[{heading:"常用命令",text:"安装、升级、卸载和查看包是 `pip` 的基本操作。多版本 Python 共存时，使用 `python -m pip` 调用当前解释器对应的 `pip`，避免装到其他版本。安装指定版本使用 `==`，升级使用 `--upgrade`。",table:{headers:["命令","作用","示例"],rows:[["`pip install 包名`","安装最新版","`pip install requests`"],["`pip install 包==版本`","安装指定版本","`pip install requests==2.31.0`"],["`python -m pip install 包`","使用当前解释器的 pip","`python -m pip install pandas`"],["`pip install --upgrade 包`","升级包","`pip install --upgrade pip`"],["`pip uninstall 包`","卸载包","`pip uninstall requests`"],["`pip show 包`","查看包信息","`pip show requests`"],["`pip list`","列出已安装包","`pip list`"],["`pip freeze`","导出依赖清单","`pip freeze > requirements.txt`"],["`pip install -r 文件`","按清单安装","`pip install -r requirements.txt`"]]},code:`# 以下命令在终端执行，不在 Python 解释器中运行
# python -m pip install requests
# python -m pip show requests
# python -m pip list

import sys
print("当前解释器:", sys.executable)
print("Python 版本:", sys.version.split()[0])
print("已加载模块数:", len(sys.modules))`},{heading:"虚拟环境",text:"虚拟环境为每个项目创建独立的 site-packages，避免不同项目的依赖版本冲突。使用 `python -m venv .venv` 创建，激活后 `pip` 安装的包只进入该环境。退出使用 `deactivate`，删除环境只需删除目录。",code:`# 创建与激活虚拟环境（在终端执行）
# python -m venv .venv
# .venv\\Scripts\\activate        # Windows
# source .venv/bin/activate      # macOS / Linux
# python -m pip install requests
# deactivate

print("虚拟环境隔离的是解释器和第三方包，标准库仍然共享。")`},{heading:"依赖清单与版本约束",text:"`requirements.txt` 每行写一个包，可以附加版本约束。精确版本保证可复现，范围约束允许接收安全更新。`pip freeze` 会导出当前环境所有包的精确版本，适合部署；手动维护的清单可以只写直接依赖。",table:{headers:["写法","含义","适用场景"],rows:[["`requests==2.31.0`","精确版本","生产环境复现"],["`requests>=2.28`","最低版本","允许更新"],["`requests>=2.28,<3`","版本区间","限制大版本"],["`requests~=2.31`","兼容版本","允许补丁更新"],["`-r base.txt`","包含其他清单","拆分依赖"]]},code:`# requirements.txt 示例
# requests==2.31.0
# pandas>=2.0,<3.0
# pytest~=8.0

print("依赖清单用于记录和复现项目环境。")`},{heading:"镜像源与常见问题",text:"默认源在国外，网络不稳定时可以用 `-i` 临时指定镜像，或用 `pip config set` 永久配置。安装失败常见原因包括包名拼写错误、Python 版本不兼容、缺少编译工具和权限不足。优先在虚拟环境中安装，避免污染系统环境。",code:`# 临时使用镜像源
# python -m pip install pandas -i https://pypi.tuna.tsinghua.edu.cn/simple

# 永久配置
# python -m pip config set global.index-url https://pypi.tuna.tsinghua.edu.cn/simple
# python -m pip config list

print("镜像源配置在终端执行，不写在 Python 代码中。")`}],codeExample:`import sys
import platform

print("解释器:", sys.executable)
print("版本:", platform.python_version())
print("实现:", platform.python_implementation())
print("已安装模块数量:", len(sys.modules))`,takeaways:["`pip` 负责安装、升级、卸载和查看第三方包","多版本 Python 共存时使用 `python -m pip`","虚拟环境隔离项目依赖，`requirements.txt` 锁定版本","网络不稳定时配置国内镜像源"],tips:["项目根目录创建 `.venv` 并加入 `.gitignore`，不要提交虚拟环境。","生产环境使用精确版本，定期检查依赖的安全更新。"]}},{id:"p5_tryexcept",title:"异常处理 try / except",stage:"Python 标准库",summary:"`try/except/else/finally`、异常层次与自定义异常。",content:{overview:"异常是程序运行时的错误信号。`try/except` 捕获并处理异常，避免程序直接终止；`else` 在没有异常时执行，`finally` 无论是否异常都会执行。合理使用异常可以把错误处理与主逻辑分开。",sections:[{heading:"基本结构",text:"把可能出错的代码放在 `try` 中，`except` 指定要捕获的异常类型并处理。一个 `try` 可以有多个 `except`，按顺序匹配，子类异常应放在父类之前。`except` 后可以加 `as` 绑定异常对象，读取错误信息。",code:`def safe_divide(a, b):
    try:
        result = a / b
    except ZeroDivisionError as exc:
        print("除数不能为零:", exc)
        return None
    except TypeError as exc:
        print("参数类型错误:", exc)
        return None
    else:
        print("计算正常")
        return result
    finally:
        print("清理完成")

print(safe_divide(10, 2))
print(safe_divide(10, 0))
print(safe_divide("10", 2))`},{heading:"异常层次与捕获顺序",text:"所有内置异常都继承自 `BaseException`，常用业务异常继承自 `Exception`。捕获 `Exception` 可以处理大多数错误，但会连同编程错误一起吞掉。避免使用裸 `except`，它会捕获 KeyboardInterrupt 和 SystemExit 等不应处理的异常。",table:{headers:["异常","典型原因","处理方式"],rows:[["ValueError","类型正确但值不合法","校验输入或转换"],["TypeError","对不兼容类型执行操作","检查参数类型"],["KeyError","字典键不存在","使用 get 或先判断"],["IndexError","序列下标越界","检查长度和索引"],["FileNotFoundError","文件不存在","确认路径或创建文件"],["ZeroDivisionError","除数为零","运算前判断"],["Exception","大多数内置异常的基类","兜底处理并记录日志"]]},code:`def describe_error(exc):
    if isinstance(exc, ValueError):
        return "值不合法"
    if isinstance(exc, TypeError):
        return "类型不匹配"
    return "其他错误"

for operation in (lambda: int("abc"), lambda: 1 + "1", lambda: {}["key"]):
    try:
        operation()
    except Exception as exc:
        print(type(exc).__name__, describe_error(exc))`},{heading:"主动抛出与自定义异常",text:"`raise` 用于主动抛出异常，可以抛出内置异常或自定义异常类。自定义异常通常继承 `Exception`，并在类中保存额外信息。重新抛出时使用 `raise` 不带参数，保留原始 traceback；转换异常时使用 `raise NewError(...) from exc` 保留原因链。",code:`class ValidationError(Exception):
    """输入校验失败。"""

    def __init__(self, field, message):
        super().__init__(message)
        self.field = field

def validate_age(value):
    if not isinstance(value, int):
        raise TypeError("年龄必须是整数")
    if value < 0 or value > 150:
        raise ValidationError("age", "年龄超出范围")
    return value

for value in (18, -1, "18"):
    try:
        print("有效年龄:", validate_age(value))
    except ValidationError as exc:
        print("字段:", exc.field, "错误:", exc)
    except TypeError as exc:
        print("TypeError:", exc)`},{heading:"EAFP 与常见误区",text:"Python 社区倾向于 EAFP（先尝试，捕获异常），而不是 LBYL（先检查，再操作）。EAFP 在正常路径上更快，也避免检查与操作之间的竞态。常见误区包括捕获过宽、静默吞掉异常、在 `finally` 中 `return` 覆盖结果，以及用异常控制正常流程。",code:`data = {"name": "Alice"}

# EAFP
try:
    value = data["email"]
except KeyError:
    value = "未填写"
print(value)

# LBYL
if "email" in data:
    value = data["email"]
else:
    value = "未填写"
print(value)

def risky():
    try:
        return "try"
    finally:
        print("finally 执行")

print(risky())`}],codeExample:`def parse_scores(lines):
    scores = []
    for line in lines:
        try:
            scores.append(int(line))
        except ValueError:
            print(f"跳过非法值: {line!r}")
    return scores

print(parse_scores(["88", "abc", "92", " 79 "]))`,takeaways:["`try` 放可能出错的代码，`except` 捕获指定异常","`else` 在无异常时执行，`finally` 总会执行","子类异常放在父类之前，避免裸 `except`","主动抛出使用 `raise`，自定义异常继承 `Exception`"],tips:["捕获异常后至少记录日志或给出提示，不要静默 `pass`。","`finally` 中不要写 `return`，它会覆盖 `try` 中的返回值。"]}},{id:"p5_file",title:"文件读写 open",stage:"Python 标准库",summary:"文件打开模式、读写方法、编码与 `pathlib`。",content:{overview:"文件读写是程序持久化数据的基本方式。`open()` 打开文件并返回文件对象，`with` 语句确保文件在使用后自动关闭。文本模式处理字符串，二进制模式处理字节，编码决定文本与字节之间的转换。",sections:[{heading:"打开模式与编码",text:'`open(path, mode, encoding)` 的 `mode` 决定读写方式和是否截断文件。r 只读，w 写入并清空原内容，a 追加，x 独占创建，b 二进制，+ 读写。文本模式应显式指定 `encoding="utf-8"`，避免依赖系统默认编码。',table:{headers:["模式","含义","文件不存在时","是否清空原内容"],rows:[["r","只读","抛出 FileNotFoundError","否"],["w","只写","创建新文件","是"],["a","追加","创建新文件","否"],["x","独占创建","抛出 FileExistsError","不适用"],["r+","读写","抛出 FileNotFoundError","否"],["rb","二进制只读","抛出 FileNotFoundError","否"]]},code:`from pathlib import Path
import tempfile

with tempfile.TemporaryDirectory() as tmp:
    path = Path(tmp) / "demo.txt"
    path.write_text("第一行\\n第二行\\n", encoding="utf-8")

    with path.open("r", encoding="utf-8") as file:
        content = file.read()
    print(repr(content))

    with path.open("a", encoding="utf-8") as file:
        file.write("第三行\\n")

    print(path.read_text(encoding="utf-8"))`},{heading:"读取方法",text:"`read()` 读取全部内容，`read(size)` 读取指定字符数，`readline()` 读取一行，`readlines()` 读取所有行返回列表。文件对象本身可以迭代，逐行读取大文件时内存占用最低。行尾通常保留换行符，需要时用 `strip()` 去除。",code:`from pathlib import Path
import tempfile

with tempfile.TemporaryDirectory() as tmp:
    path = Path(tmp) / "lines.txt"
    path.write_text("alpha\\nbeta\\ngamma\\n", encoding="utf-8")

    with path.open(encoding="utf-8") as file:
        print(file.readline().strip())
        print(file.readline().strip())

    with path.open(encoding="utf-8") as file:
        for line in file:
            print("行:", line.rstrip())

    with path.open(encoding="utf-8") as file:
        print(file.readlines())`},{heading:"写入与定位",text:"`write(text)` 写入字符串并返回写入字符数，`writelines(iterable)` 写入多行但不自动添加换行符。`tell()` 返回当前位置，`seek(offset, whence)` 移动位置。文本模式的定位依赖编码和换行转换，复杂场景优先按行处理。",code:`from pathlib import Path
import tempfile

with tempfile.TemporaryDirectory() as tmp:
    path = Path(tmp) / "output.txt"

    with path.open("w", encoding="utf-8") as file:
        file.write("第一行\\n")
        file.writelines(["第二行\\n", "第三行\\n"])

    with path.open(encoding="utf-8") as file:
        print("位置:", file.tell())
        print(file.read(3))
        print("位置:", file.tell())
        file.seek(0)
        print(file.read())

    print("字节数:", path.stat().st_size)`},{heading:"pathlib 与异常处理",text:"`pathlib.Path` 提供面向对象的路径操作，`read_text()`、`write_text()`、`read_bytes()`、`write_bytes()` 可以一行完成读写。文件操作常见异常包括 `FileNotFoundError`、`PermissionError`、`IsADirectoryError` 和 `UnicodeDecodeError`。处理时应给出具体原因，而不是笼统提示失败。",code:`from pathlib import Path
import tempfile

with tempfile.TemporaryDirectory() as tmp:
    path = Path(tmp) / "data.txt"
    path.write_text("Python 文件读写", encoding="utf-8")
    print(path.read_text(encoding="utf-8"))

    try:
        (Path(tmp) / "missing.txt").read_text(encoding="utf-8")
    except FileNotFoundError as exc:
        print("FileNotFoundError:", exc.filename)

    try:
        (Path(tmp) / "data.txt").read_text(encoding="ascii")
    except UnicodeDecodeError as exc:
        print("UnicodeDecodeError:", exc.encoding)`}],codeExample:`from pathlib import Path
import tempfile

with tempfile.TemporaryDirectory() as tmp:
    path = Path(tmp) / "scores.txt"
    path.write_text("88\\n92\\n79\\n", encoding="utf-8")

    total = 0
    with path.open(encoding="utf-8") as file:
        for line in file:
            total += int(line.strip())

    print("总分:", total)`,takeaways:["`open` 的 `mode` 决定读写方式，w 会清空原文件",'文本模式显式指定 `encoding="utf-8"`',"`with` 语句保证文件自动关闭","`pathlib` 提供更简洁的路径和读写接口"],tips:["读取大文件时逐行迭代，不要一次性 `read()` 全部内容。","写入后需要立即读取时，先关闭文件或调用 `flush()`。"]}},{id:"p5_os",title:"路径处理 os.path",stage:"Python 标准库",summary:"路径拼接、目录遍历、文件操作、环境变量与子进程。",content:{overview:"`os` 模块提供与操作系统交互的接口，包括路径处理、目录操作、环境变量和进程管理。`pathlib` 以面向对象的方式封装路径操作，新代码优先使用 `pathlib`，需要与旧代码或底层接口交互时使用 `os.path`。",sections:[{heading:"路径拼接与拆分",text:"`os.path.join()` 按当前平台的分隔符拼接路径，避免手写斜杠。`basename()` 返回文件名，`dirname()` 返回目录，`splitext()` 分离扩展名，`abspath()` 转为绝对路径，`exists()`、`isfile()`、`isdir()` 判断路径状态。`pathlib` 使用 / 运算符拼接，属性 name、stem、suffix、parent 分别对应各部分。",table:{headers:["`os.path`","pathlib","作用"],rows:[["`os.path.join(a, b)`","`Path(a)` / b","拼接路径"],["`os.path.basename(p)`","`Path(p).name`","文件名"],["`os.path.dirname(p)`","`Path(p).parent`","所在目录"],["`os.path.splitext(p)`","`Path(p).suffix`","扩展名"],["`os.path.abspath(p)`","`Path(p).resolve()`","绝对路径"],["`os.path.exists(p)`","`Path(p).exists()`","是否存在"]]},code:`import os
from pathlib import Path

path = os.path.join("data", "reports", "2026", "summary.csv")
print(path)
print(os.path.basename(path))
print(os.path.dirname(path))
print(os.path.splitext(path))

p = Path(path)
print(p.name)
print(p.stem)
print(p.suffix)
print(p.parent)
print(Path.cwd())`},{heading:"目录遍历与创建",text:"`os.listdir()` 返回目录中的名称列表，`os.walk()` 递归遍历目录树，每次产生 (当前目录, 子目录列表, 文件列表)。`os.mkdir()` 创建单层目录，`os.makedirs()` 创建多层目录，`exist_ok=True` 可以忽略已存在的情况。`pathlib` 的 `iterdir()`、`glob()`、`rglob()` 提供更直观的遍历方式。",code:`import os
import tempfile
from pathlib import Path

with tempfile.TemporaryDirectory() as tmp:
    root = Path(tmp)
    (root / "sub").mkdir()
    (root / "a.txt").write_text("a", encoding="utf-8")
    (root / "sub" / "b.txt").write_text("b", encoding="utf-8")

    print("listdir:", os.listdir(root))

    for current, dirs, files in os.walk(root):
        print("目录:", current)
        print("子目录:", dirs)
        print("文件:", files)

    print("glob:", [p.name for p in root.rglob("*.txt")])`},{heading:"文件与目录操作",text:"`os.rename()` 重命名或移动文件，`os.remove()` 删除文件，`os.rmdir()` 删除空目录，`shutil.rmtree()` 递归删除目录。删除操作不可恢复，执行前应确认路径。`pathlib` 提供 `unlink()`、`rmdir()`、`rename()` 等方法，语义更清晰。",code:`import os
import shutil
import tempfile
from pathlib import Path

with tempfile.TemporaryDirectory() as tmp:
    root = Path(tmp)
    source = root / "old.txt"
    target = root / "new.txt"
    source.write_text("content", encoding="utf-8")

    os.rename(source, target)
    print("存在:", target.exists())

    os.remove(target)
    print("删除后:", target.exists())

    folder = root / "folder"
    folder.mkdir()
    (folder / "file.txt").write_text("x", encoding="utf-8")
    shutil.rmtree(folder)
    print("目录删除后:", folder.exists())`},{heading:"环境变量与进程",text:"`os.environ` 是环境变量映射，`get()` 读取时可以提供默认值。`os.getcwd()` 返回当前工作目录，`os.chdir()` 切换目录。`os.system()` 执行 shell 命令但难以控制输入输出，需要调用外部程序时使用 `subprocess.run()`，并显式设置 check、`capture_output` 等参数。",code:`import os
import subprocess
import sys

print("当前目录:", os.getcwd())
print("PATH 是否存在:", "PATH" in os.environ)
print("自定义变量:", os.environ.get("APP_MODE", "development"))
print("解释器路径:", sys.executable)

try:
    result = subprocess.run(
        [sys.executable, "-c", "print(1 + 2)"],
        capture_output=True,
        text=True,
        check=True,
    )
    print("子进程输出:", result.stdout.strip())
except OSError as exc:
    print("当前运行环境不能创建子进程:", exc)`}],codeExample:`from pathlib import Path
import tempfile

with tempfile.TemporaryDirectory() as tmp:
    root = Path(tmp)
    (root / "notes").mkdir()
    file = root / "notes" / "todo.txt"
    file.write_text("学习 pathlib\\n", encoding="utf-8")

    print("文件名:", file.name)
    print("后缀:", file.suffix)
    print("内容:", file.read_text(encoding="utf-8").strip())
    print("目录文件:", [p.name for p in root.rglob("*") if p.is_file()])`,takeaways:["`os.path.join` 按平台拼接路径，`pathlib` 使用 / 运算符","`os.walk` 递归遍历目录，`pathlib` 的 `rglob` 更简洁","删除操作不可恢复，执行前确认路径","调用外部程序使用 `subprocess`，而不是 `os.system`"],tips:["新代码优先使用 `pathlib`，路径拼接和状态判断更直观。","处理用户提供的路径时使用 `resolve()` 并校验是否在预期目录内。"]}}]},cv={id:"stage6",title:"Python 数据可视化",icon:"analytics",subcategories:[{id:"matplotlib_sub",title:"Python Matplotlib",topics:[{id:"p6_mpl_intro",title:"Matplotlib 概览",stage:"Python 数据可视化 > Python Matplotlib",summary:"Matplotlib 是 Python 最常用的绘图库，用函数调用把数据转换为折线图、柱状图等图表。",content:{overview:"Matplotlib 是 Python 最常用的绘图库，能把数据画成折线图、柱状图、饼图等。绘图过程不需要了解底层图形学，通过函数调用即可把数据转换为图形。",sections:[{heading:"Matplotlib 核心优势",text:`记录一周每天的气温后，折线图能直接呈现变化趋势：哪一天升温、哪一天降温。Matplotlib 负责把数据转换为图形。

1. 图表类型丰富：支持折线图、散点图、柱状图、饼图、直方图、等高线图、3D 图等几十种图表
2. 精细可控：可针对标题、坐标轴、图例、网格、颜色进行像素级微调
3. 生态兼容：天然适配 NumPy 数组与 Pandas \`DataFrame\` 数据源`,code:`# Figure 与 Axes 面向对象初始化
import matplotlib.pyplot as plt
fig, ax = plt.subplots()
print("创建 Figure 画布与 Axes 坐标系:", type(fig), type(ax))`,notes:"Matplotlib 图表会在输出终端里生成并显示；保存图片用 `plt.savefig()`。"},{heading:"四层架构模型",text:`Matplotlib 采用分层设计，从下到上依次为：
1. Figure：最外层画布，整个图片窗口
2. Axes：坐标系/子图，一个 Figure 可以有多个 Axes
3. Axis：坐标轴，控制刻度、标签、范围
4. Artist：所有可见元素，如线条、文字、图例`,table:{headers:["层级","名称","作用"],rows:[["Figure","画布","最顶层容器，承载所有子图"],["Axes","坐标系/子图","绘图区域，一个图对应一个 Axes"],["Axis","坐标轴","控制刻度、标签、范围"],["Artist","绘图元素","线条、文字、图例等所有可见元素"]]}},{heading:"两种绘图接口",text:"• `pyplot` 状态机接口：`plt.plot()` 这种写法，类似 MATLAB，简单易用，适合快速绘图\n• 面向对象接口：`fig, ax = plt.subplots()` 后用 ax 绘图，更灵活，适合复杂图表\n入门阶段推荐从 `pyplot` 开始，熟悉后转向面向对象接口。"}],codeExample:`import matplotlib.pyplot as plt

x = [1, 2, 3, 4]
y = [1, 4, 9, 16]
plt.plot(x, y, marker="o")
plt.title("平方数增长")
plt.xlabel("n")
plt.ylabel("n²")
print("已绘制 4 个数据点的折线图")`,tips:["掌握 Matplotlib 是进行数据科学与 AI 可视化分析的核心基础。","中文显示需要额外配置字体，否则会显示为方框。"]}},{id:"p6_mpl_start",title:"Matplotlib 绘图",stage:"Python 数据可视化 > Python Matplotlib",summary:"用 `pyplot` 一步步画图：准备数据、画图、加标注、显示。",content:{overview:"用 Matplotlib 画图通常按四步进行：准备数据、调用绘图函数、添加标题和坐标说明、显示或保存。常用图表都遵循这一流程。",sections:[{heading:"核心绘图 API",text:'画成绩对比：`x = ["语文", "数学", "英语"]`，`y = [85, 92, 78]`，`plt.bar(x, y)` 一根柱子一门课，再加 `plt.title("期末成绩")`，一张柱状图就完成了。\n\n• `plt.plot(x, y, label=...)`：绘制折线图\n• `plt.scatter(x, y, color=...)`：绘制散点图\n• `plt.title()`：设置图表标题\n• `plt.xlabel()` / `plt.ylabel()`：设置坐标轴标签\n• `plt.legend()`：显示图例\n• `plt.grid(True)`：显示网格\n• `plt.show()`：显示图表',code:`import matplotlib.pyplot as plt

x = [1, 2, 3, 4, 5, 6]
y1 = [2, 4, 9, 16, 25, 36]
y2 = [1, 3, 6, 10, 15, 21]

plt.plot(x, y1, label="平方")
plt.plot(x, y2, label="累加")
plt.title("两条序列对比")
plt.xlabel("x")
plt.ylabel("y")
plt.legend()
plt.grid(True)
print("已绘制折线、标题、坐标轴标签、图例与网格")`},{heading:"样式自定义",text:`折线图常用样式参数：
• color：颜色（英文名称或十六进制）
• linestyle：线型（- 实线、-- 虚线、: 点线）
• linewidth：线宽
• marker：数据点标记（o 圆点、s 方块、^ 三角）
• markersize：标记大小`,code:`import matplotlib.pyplot as plt

x = [1, 2, 3, 4, 5, 6]
y1 = [2, 4, 9, 16, 25, 36]
y2 = [1, 3, 6, 10, 15, 21]

plt.plot(x, y1, color="red", linestyle="--", marker="o", label="平方")
plt.plot(x, y2, color="blue", linestyle="-", marker="s", label="累加")
plt.legend()
plt.grid(True, alpha=0.3)
print("红色虚线圆点 = 平方，蓝色实线方块 = 累加")`},{heading:"完整绘图流程",text:`标准绘图步骤：
1. 准备数据（通常是列表或 NumPy 数组）
2. 创建画布与子图
3. 调用绘图函数绘制图形
4. 设置标题、标签、图例、网格等装饰
5. 显示或保存图表`}],codeExample:`import matplotlib.pyplot as plt

x_vals = [i for i in range(10)]
y_vals = [x ** 2 for x in x_vals]
plt.plot(x_vals, y_vals)
plt.title("y = x²")
print("已绘制", len(x_vals), "个点")`,tips:["可以在侧边栏【包管理器】中实时管理科学计算环境相关的各种扩展库。","保存图片推荐用 `plt.savefig()`，分辨率更高。"]}},{id:"p6_mpl_charts",title:"更多常用图表",stage:"Python 数据可视化 > Python Matplotlib",summary:"饼图看占比、直方图看分布、横向条形图和箱线图的画法。",content:{overview:"折线图和柱状图只是起点。分析数据时还常需要：看各部分占整体多少用饼图，看数据落在哪些区间用直方图，看类别排名用横向条形图，看数据离散程度和异常值用箱线图。这一节把这四种图一次讲清。",sections:[{heading:"plt.pie() 饼图：看占比",text:"饼图适合展示「各部分占整体的比例」，比如一个月开支里吃饭、交通、娱乐各占多少。传入一组数值，Matplotlib 会自动算出每块的百分比并画成扇形。常用参数：labels 给每块加名字，autopct 自动在扇形里显示百分比（`%1.1f%%` 表示保留一位小数），startangle 让饼图从指定角度开始画。\n\n注意：类别超过五六块时饼图会挤成一团，这时应改用柱状图。",code:`# 饼图示例：五类支出占比（运行后图形显示在下方输出终端）
import matplotlib.pyplot as plt
labels = ['吃饭', '交通', '娱乐', '学习', '其他']
sizes = [1200, 400, 600, 500, 300]
plt.pie(sizes, labels=labels, autopct='%1.1f%%', startangle=90)
plt.title('每月支出构成')
total = sum(sizes)
for name, amount in zip(labels, sizes):
    print(f'{name}: {amount} 元，占比 {amount / total * 100:.1f}%')`},{heading:"plt.hist() 直方图：看分布",text:"直方图和柱状图外观接近，但含义不同：柱状图比较几个类别各自的数值，直方图把一列连续数据按区间「分桶」，统计每个桶里落了多少个数据点，用来观察数据整体分布——集中在哪、有没有长尾。传入一个一维数组，再用 bins 指定分成几个区间即可。",code:`# 直方图示例：全班考试分数分布（运行后图形显示在下方输出终端）
import matplotlib.pyplot as plt
scores = [55, 62, 70, 72, 75, 78, 80, 82, 85, 88, 90, 92, 95, 98]
plt.hist(scores, bins=5, edgecolor='black')
plt.title('考试分数分布')
print('共', len(scores), '个分数；最低', min(scores), '最高', max(scores))
print('60 分以下:', sum(1 for s in scores if s < 60))
print('60 到 80 分:', sum(1 for s in scores if 60 <= s < 80))
print('80 分以上:', sum(1 for s in scores if s >= 80))`},{heading:"plt.barh() 横向条形图",text:"`plt.bar()` 画竖条，`plt.barh()` 画横条。当类别名字很长（比如课程全名、国家名）时，横条不会互相挤压，标签更好读。参数几乎和 bar 一样，只是 x 和 y 的方向对调。",code:`# 横向条形图：五门课平均分（运行后图形显示在下方输出终端）
import matplotlib.pyplot as plt
courses = ['Python', '数据结构', '线性代数', '大学英语', '体育']
scores = [88, 82, 75, 90, 95]
plt.barh(courses, scores)
plt.title('各科平均分')
for c, s in sorted(zip(courses, scores), key=lambda p: p[1]):
    print(f'{c}: {s}')`},{heading:"plt.boxplot() 箱线图：看离散与异常值",text:"箱线图用一条「箱子」加两根「须」概括一组数据：箱子中间的线是中位数，箱子上下沿是第 25 和第 75 百分位，须延伸到正常范围两端，须外单独画出来的点就是异常值（离群点）。对比多组数据的离散程度时特别有用，比如两个班的成绩分布。",code:`# 箱线图示例：两个班的成绩（运行后图形显示在下方输出终端）
import matplotlib.pyplot as plt
class_a = [70, 72, 75, 78, 80, 82, 85, 88, 90]
class_b = [55, 65, 78, 80, 82, 85, 88, 95, 100]
plt.boxplot([class_a, class_b])
plt.xticks([1, 2], ['A班', 'B班'])
plt.title('两个班成绩箱线图')
import statistics as st
for name, data in [('A班', class_a), ('B班', class_b)]:
    print(name, '中位数:', st.median(data), '总体标准差:', round(st.pstdev(data), 1))`}],codeExample:`# 四种图的调用形式汇总（每张图前先 plt.figure() 另起一张，运行后依次显示在输出终端）
import matplotlib.pyplot as plt
plt.figure()
plt.pie([3, 5, 2], labels=['甲', '乙', '丙'], autopct='%1.1f%%')
plt.figure()
plt.hist([1, 2, 2, 3, 3, 3, 4, 4, 5], bins=5)
plt.figure()
plt.barh(['A', 'B', 'C'], [10, 25, 15])
plt.figure()
plt.boxplot([[1, 2, 3, 4, 5], [2, 3, 4, 5, 20]])
print('占比用 pie，分布用 hist，长标签排名用 barh，比离散和异常值用 boxplot。')`,tips:["占比用 pie，分布用 hist，长标签排名用 barh，比离散和异常值用 boxplot。","类别太多时饼图会挤成一团，改用柱状图更清楚。"]}},{id:"p6_mpl_ticks",title:"刻度与坐标范围",stage:"Python 数据可视化 > Python Matplotlib",summary:"自己控制坐标轴上的刻度位置和显示范围。",content:{overview:"Matplotlib 会自动给坐标轴打刻度，但自动刻度不一定合心意：想在 x 轴每个整数处都标字、想让 y 轴从 0 开始、想放大某一段区间，都需要手动设置刻度和范围。",sections:[{heading:"plt.xticks() / plt.yticks() 改刻度",text:"`xticks(ticks, labels)` 接收两个参数：ticks 是刻度放在哪些位置，labels 是每个位置上显示的文字。只传一个参数时，只改位置不改文字。画柱状图时经常用它把横排标签旋转一下，避免名字互相压住，传 `rotation=45` 即可。",code:`# 控制 x 轴刻度（运行后图形显示在下方输出终端）
import matplotlib.pyplot as plt
years = [2019, 2020, 2021, 2022, 2023]
sales = [100, 130, 180, 160, 220]
plt.plot(years, sales, marker='o')
plt.xticks([2019, 2020, 2021, 2022, 2023], ['一九年', '二零年', '二一年', '二二年', '二三年'])
for y, s in zip(years, sales):
    print(y, '年销售额:', s)`},{heading:"plt.xlim() / plt.ylim() 改范围",text:"默认坐标范围贴着数据边缘，柱子底部被截断，长度比例会失真。用 `plt.ylim(0, 最大值)` 把纵轴下限设成 0，柱子长度才能真实反映数值差距。`plt.xlim(左, 右)` 同理控制横轴范围；只设一端可写 `plt.ylim(bottom=0)`。",code:`# 让纵轴从 0 开始，柱子高度才真实（运行后图形显示在下方输出终端）
import matplotlib.pyplot as plt
cats = ['甲', '乙', '丙']
vals = [90, 95, 93]
plt.bar(cats, vals)
plt.ylim(0, 100)
print('原始数据:', vals)
print('若纵轴从 80 开始，会夸大 90 和 95 的差距；从 0 开始才如实反映。')`}],codeExample:`import matplotlib.pyplot as plt

plt.plot([1, 2, 3, 4], [10, 20, 15, 30])
plt.xticks([1, 2, 3, 4], ["一", "二", "三", "四"])
plt.xlim(0.5, 4.5)
plt.ylim(0, 35)
print("xticks 改刻度文字，xlim / ylim 改坐标范围")`,tips:["比较柱子高低时，纵轴务必从 0 开始，否则会夸大数值差异。","类别名太长就用 `plt.xticks(rotation=45)` 把标签斜过来。"]}},{id:"p6_mpl_canvas",title:"画布与子图",stage:"Python 数据可视化 > Python Matplotlib",summary:"用 figure 控制画布大小，用 subplot 在一张图里摆多个小图。",content:{overview:"默认画布大小不一定合适：图太小字看不清，图太宽又留白太多。想把折线图和柱状图并排放在一张图里做对比，就需要 subplot。这一节讲怎么手动建画布、怎么用网格布局放子图。",sections:[{heading:"plt.figure(figsize=...) 建画布",text:"`figsize=(宽, 高)` 以英寸为单位，在绘图函数之前调用，决定整张图的宽高比。同时可以传 dpi 参数（每英寸像素数）控制清晰度。日常教学幻灯片使用 `figsize=(8, 5)` 左右即可。",code:`# 先建画布再画图（运行后图形显示在下方输出终端）
import matplotlib.pyplot as plt
plt.figure(figsize=(8, 5), dpi=100)
plt.plot([1, 2, 3], [1, 4, 9])
plt.title('自定义画布尺寸')
print('figsize=(8, 5) 表示宽 8 英寸、高 5 英寸；dpi 越大越清晰。')`},{heading:"plt.subplot() 单子图布局",text:"`subplot(行数, 列数, 序号)` 把画布切成一个网格，然后在指定格子里画图。序号从 1 开始、从左到右、从上到下数。比如 `subplot(2, 1, 1)` 表示两行一列、画在上面那格；紧接着再调用 `subplot(2, 1, 2)` 就在下面那格继续画。它和 `plt.subplots()` 的区别是：subplot 一次只拿到一个 Axes，适合顺序逐格画；subplots 一次把所有 Axes 都建好。",code:`# 上下两张子图（运行后图形显示在下方输出终端）
import matplotlib.pyplot as plt
plt.figure(figsize=(6, 6))
plt.subplot(2, 1, 1)
plt.plot([1, 2, 3], [1, 4, 9])
plt.title('上方折线')
plt.subplot(2, 1, 2)
plt.bar(['A', 'B', 'C'], [3, 7, 5])
plt.title('下方柱状')
print('2 行 1 列：先画第 1 格，再 subplot(2, 1, 2) 画第 2 格。')`},{heading:"plt.savefig() 保存图片",text:'用 savefig 把图存成文件。两个常用参数：`dpi=150` 让导出的图更清晰（论文、汇报用）；`bbox_inches="tight"` 自动裁掉图四周多余的白边，否则标题或标签常被切掉。注意：必须在 `plt.show()` 之前调用 savefig，否则存出来是空白图。',code:`import matplotlib.pyplot as plt
from pathlib import Path

plt.plot([1, 2, 3], [1, 2, 3])
plt.title("示例")
plt.savefig("chart.png", dpi=150, bbox_inches="tight")
print("已保存 chart.png，大小:", Path("chart.png").stat().st_size, "字节")`}],codeExample:`import matplotlib.pyplot as plt

plt.figure(figsize=(8, 6))
plt.subplot(1, 2, 1)
plt.plot([1, 2, 3], [1, 4, 9])
plt.title("折线")
plt.subplot(1, 2, 2)
plt.bar(["a", "b"], [3, 5])
plt.title("柱状")
plt.tight_layout()
print("1 行 2 列：左折线、右柱状")`,tips:["subplot 的序号从 1 开始，不是从 0 开始。","savefig 一定要放在 show 之前，否则保存到的是空图。"]}},{id:"p6_mpl_chinese",title:"中文乱码问题",stage:"Python 数据可视化 > Python Matplotlib",summary:"配置字体后解决标题和坐标标签的中文方框问题。",content:{overview:"初学 Matplotlib 时最常见的问题：标题、坐标标签里写中文，结果图上全变成一个个方框。这不是代码写错了，而是 Matplotlib 默认字体不支持中文。开头加两行 rcParams 配置即可解决。",sections:[{heading:"为什么会乱码",text:"Matplotlib 默认使用 DejaVu Sans 这类英文字体，字库里没有中文字形，遇到中文就画成方框。`axes.unicode_minus` 是另一个相关开关：负号在某些中文字体下会显示成方框，需要单独关掉。"},{heading:"两行配置",text:'在导入 `pyplot` 之后、画图之前，设置 `plt.rcParams["font.sans-serif"]` 与 `plt.rcParams["axes.unicode_minus"]` 两行配置即可。\n\n`font.sans-serif` 可以按优先级列出多个字体，Matplotlib 会依次查找当前系统里可用的那个。Windows 常用 "Microsoft YaHei"、"SimHei"，macOS 常用 "PingFang SC"，应用内置环境自带 "HarmonyOS Sans SC"。',code:`import matplotlib.pyplot as plt
from matplotlib import font_manager

names = {font.name for font in font_manager.fontManager.ttflist}
for candidate in ("Microsoft YaHei", "SimHei", "HarmonyOS Sans SC", "Noto Sans CJK SC", "PingFang SC"):
    if candidate in names:
        plt.rcParams["font.sans-serif"] = [candidate]
        print("使用中文字体:", candidate)
        break
else:
    print("没有找到可用中文字体")
plt.rcParams["axes.unicode_minus"] = False

plt.plot([1, 2, 3], [90, 85, 88])
plt.title("期末成绩")
plt.xlabel("科目")
print("标题与坐标标签里的中文会按上面的字体渲染")`}],codeExample:`import matplotlib.pyplot as plt

plt.rcParams["font.sans-serif"] = ["Microsoft YaHei", "SimHei", "HarmonyOS Sans SC", "PingFang SC"]
plt.rcParams["axes.unicode_minus"] = False

plt.plot([1, 2, 3], [-1, 0, 1])
plt.title("中文标题示例")
print("负号与中文标题都已正常设置")`,tips:["这两行要放在所有绘图调用之前，否则已经画好的图不会自动重绘。","负号变方框是 `axes.unicode_minus` 没关，和中文字体是两个独立问题。"]}},{id:"p6_seaborn",title:"Seaborn 概览",stage:"Python 数据可视化 > Python Matplotlib",summary:"基于 Matplotlib 的统计绘图库，提供更简洁的接口和默认样式。",content:{overview:"Seaborn 是基于 Matplotlib 的更高层绘图库，专门用于统计图表：一行代码即可画出带置信区间的回归线、分组箱线图、热力图，默认配色和样式比裸 Matplotlib 更精致。它不替代 Matplotlib，而是在其之上提供默认样式和快捷接口，画完仍然可以用 `plt.title()`、`plt.savefig()` 继续调整。",sections:[{heading:"什么时候用 Seaborn",text:"数据探索阶段需要快速看出分组差异或相关关系时，Seaborn 比手写 Matplotlib 省代码。它直接接收 Pandas `DataFrame`，把列名传给 x、y 参数就能画图。安装：`pip install seaborn`。",code:`import matplotlib.pyplot as plt
import seaborn as sns
import pandas as pd

df = pd.DataFrame({
    "科目": ["语文", "数学", "英语"] * 2,
    "分数": [85, 92, 78, 88, 95, 82],
    "班级": ["一班"] * 3 + ["二班"] * 3,
})

sns.barplot(x="科目", y="分数", hue="班级", data=df)
plt.title("分组柱状图")
print("Seaborn 已绘制分组柱状图")`}],codeExample:`import matplotlib.pyplot as plt
import seaborn as sns
import pandas as pd

df = pd.DataFrame({"科目": ["语文", "数学", "英语"], "分数": [85, 92, 78]})
sns.barplot(x="科目", y="分数", data=df)
plt.title("各科成绩")
print("seaborn 默认样式更简洁")`,tips:["Seaborn 依赖 Matplotlib，掌握本节的 plt 写法后再使用 Seaborn 更顺畅。"]}}]}]},uv=[sv,ov,av,rv,lv,cv],dv={id:"ref_stage1",title:"语言速查",icon:"menu_book",topics:[{id:"ref_operators",title:"运算符与优先级",stage:"Python 参考手册 > 运算符",kind:"reference",summary:"算术、比较、逻辑、位运算一表查全，附优先级高到低。",content:{overview:"运算符按功能分几类：算数、比较、逻辑、位运算与赋值。查用法看下表，表达式里分不清先算哪个就看优先级（同一行内从左到右，括号优先）。",sections:[{text:"算术与赋值运算符：",table:{headers:["运算符","写法示例","说明"],rows:[["+ - * /","a + b","加、减、乘、除（结果是浮点数）"],["//","7 // 2 → 3","整除，向下取整"],["%","7 % 2 → 1","取余数"],["**","2 ** 10 → 1024","幂运算"],["+= -= *= /=","a += 1","运算后赋值；另有 //= %= **="],[":=","`if (n := len(a)) > 2:`","海象运算符：赋值并返回该值（3.8+）"]]}},{text:"比较与逻辑运算符（结果都是 `True` / `False`）：",table:{headers:["运算符","写法示例","说明"],rows:[["== !=","`a == b`","相等 / 不相等（比较值）"],["> < >= <=","`a >= b`","大小比较（可用于字符串、列表按字典序）"],["is / is not","a is None","是否是同一个对象（判断 None 一律用 is）"],["in / not in","x in [1, 2]","成员检测：元素在容器 / 字符串里"],["and or not","a and b","逻辑与 / 或 / 非，支持短路求值"]]}},{text:"位运算符（把整数当二进制处理）：",table:{headers:["运算符","说明"],rows:[["&","按位与：同为 1 才是 1"],["|","按位或：有一个 1 就是 1"],["^","按位异或：不同为 1"],["~","按位取反：~x 等于 -x - 1"],["<< >>","左移 / 右移，x << 1 相当于 x * 2"]]}},{text:"优先级从高到低（只列常用）：括号 `()` → 幂 `**` → 一元 `~ + -` → 乘除 `* / // %` → 加减 `+ -` → 移位 `<< >>` → 位与 `&` → 位异或 `^` → 位或 `|` → 比较 `== != < > <= >= in is` → 逻辑非 `not` → 逻辑与 `and` → 逻辑或 `or` → 赋值 `= += …`。记不住就加括号，可读性也更好。"}]}},{id:"cmd_keywords",title:"关键字速查",stage:"Python 参考手册 > 保留关键字",kind:"reference",summary:"关键字是 Python 的「规定动作」，37 个词先混个眼熟。",content:{overview:"关键字（Keywords）是 Python 预留的特殊单词，比如 `if`、`for`、`while`、`def`。它们有固定的语法含义，不能拿来当变量名或函数名。按下方分类合计共有 37 个。",sections:[{text:"通过 `import keyword; print(keyword.kwlist)` 可实时获取完整列表，按功能分类如下：",table:{headers:["功能分类","包含关键字","功能简述"],rows:[["逻辑与单例","False, True, None","布尔真值与空对象单例"],["条件控制","if, elif, else","多分支流程控制"],["循环控制","for, while, break, continue, pass","循环、跳出与空占位"],["函数与类","def, return, lambda, class","定义函数、匿名函数与类"],["异常处理","try, except, finally, raise, assert","捕获异常、抛出错误、断言"],["模块导入","import, from, as","导入模块、提取符号与别名"],["作用域","global, nonlocal, del","声明作用域与删除引用"],["逻辑运算","and, or, not, in, is","布尔运算、成员与身份检测"],["上下文管理","with","自动资源清理释放"],["协程生成","async, await, yield","异步协程、生成器产出"],["模式匹配","match, case","结构模式匹配（3.10+）"]]}},{text:"关键字是 Python 保留词，不能当变量名；常用关键字：`if`、`for`、`while`、`def`、`return`、`import`、`class`；用 `keyword.kwlist` 可以查看全部 37 个。"}]}},{id:"cmd_builtins",title:"内建函数速查",stage:"Python 参考手册 > 内置函数全集",kind:"reference",summary:"内建函数是 Python 自带的「常用工具」，开箱即用。",content:{overview:"内置函数（Built-in Functions）是 Python 启动时就准备好的工具函数，不用 `import` 直接用，比如 `print()`、`len()`、`int()`、`max()`。",sections:[{text:"按功能领域分类整理最常用的内置函数：",table:{headers:["分类","内置函数","功能说明"],rows:[["数值计算","abs, divmod, pow, round, sum, max, min","绝对值、商余、乘方、四舍五入、求和、极值"],["类型转换","int, float, str, bool, list, tuple, set, dict, bytes, chr, ord, hex, oct, bin","标量与容器类型转换、进制转换"],["对象反射","type, isinstance, issubclass, id, hash, getattr, setattr, hasattr, dir, vars, callable, repr","类型检测、内存地址、动态属性访问"],["迭代容器","len, range, enumerate, zip, map, filter, iter, next, sorted, reversed, all, any, slice","容器长度、索引配对、迭代器创建与取下一个、映射过滤、排序"],["输入输出","print, input, open, help, format","控制台打印、输入、文件、格式化"],["代码执行","eval, exec, compile, globals, locals, super, breakpoint","动态执行、作用域、继承调用"],["类与描述符","property, classmethod, staticmethod","把方法当属性访问、定义类方法与静态方法"]]}},{text:"易混淆函数对比：`sorted()` 返回新列表、不修改原数据，`list.sort()` 原位修改；`map()` 与列表推导式相比后者可读性更好，多数场景推荐推导式；类型判断优先用 `isinstance()`，它会考虑继承关系。"},{text:"安全警告：`eval()` 和 `exec()` 会把字符串当作 Python 代码直接执行。不要对不可信输入使用，有代码注入风险——只要字符串来自用户、文件或网络，攻击者就可以借它执行任意代码。学习调试时只在自己写死的字符串上使用。"},{text:"`print()` 输出、`len()` 长度、`type()` 查类型、`int()` / `str()` 转换、`max()` / `min()` 求最值；全部内置函数用 `dir(builtins)` 或 `help()` 查看。"}]}},{id:"ref_exceptions",title:"内建异常速查",stage:"Python 参考手册 > 异常类型",kind:"reference",summary:"报错信息里的异常名在这里查：是什么错、通常由什么引起。",content:{overview:"程序报错时，最后一行给出异常类型和说明。所有内建异常都继承自 `BaseException`，平时捕获用的是它的子类 `Exception`。下表按出现频率列出常见异常。",sections:[{text:"最常遇到的异常：",table:{headers:["异常类型","典型触发","处理建议"],rows:[["SyntaxError","代码写法不合法，如括号没闭合、缺冒号","按提示行号改语法，无法被 try 捕获"],["IndentationError","缩进不一致或多/少空格","统一用 4 个空格，检查报错行的上一行"],["NameError","用了未定义的变量或函数名","检查拼写、是否忘记赋值或 import"],["TypeError",'类型不匹配，如 "1" + 1','先转换类型：`int("1")` + 1'],["ValueError",'类型对但值不对，如 `int("abc")`',"校验输入内容，或改用带默认值的转换"],["KeyError","字典取了不存在的键","用 `dict.get(key, 默认值)` 或先 in 判断"],["IndexError","列表下标越界","检查长度，或用切片 / 负索引"],["AttributeError","对象没有这个属性或方法","检查对象类型与方法名拼写"],["ZeroDivisionError","除以 0 或取余 0","计算前判断分母是否为 0"],["FileNotFoundError","打开不存在的文件","先检查路径，或用 `os.path.exists` 判断"],["ModuleNotFoundError","import 了未安装的模块","pip install 对应包，或检查模块名"],["ImportError","模块存在但导入的成员不存在","检查 from … import 的成员名"],["PermissionError","没有权限读写目标文件","换路径、以管理员运行或检查文件占用"],["UnicodeDecodeError","解码文本时编码不符",'`open(..., encoding="utf-8")` 明确指定编码'],["`json.JSONDecodeError`","JSON 字符串解析失败（ValueError 子类）","先校验字符串，或用 try 包住解析"],["KeyboardInterrupt","用户按 Ctrl+C 中断程序","一般不必捕获，交给程序退出"]]}},{text:"异常层级（常用部分）：`BaseException` → `Exception` → （`ArithmeticError` → `ZeroDivisionError`、`LookupError` → `IndexError` / `KeyError`、`OSError` → `FileNotFoundError` / `PermissionError`、`ValueError` → `UnicodeError`）。捕获时优先写具体异常名，最后才用 `except Exception` 兜底。"}]}}]},pv={id:"ref_stage2",title:"容器方法速查",icon:"category",topics:[{id:"ref_str_methods",title:"字符串方法",stage:"Python 参考手册 > 字符串方法",kind:"reference",summary:"`str` 的查找、切分、拼接、大小写与格式方法一表查全。",content:{overview:"字符串一旦创建就不能改，所有「修改」方法都返回新字符串（原字符串不动）。下表按用途分组，示例里的 s 是任意字符串。",sections:[{text:"查找与判断：",table:{headers:["方法","示例","说明"],rows:[["`s.find(sub)`",'"abc".find("b") → 1',"返回首次出现的下标，找不到返回 -1"],["`s.index(sub)`",'"abc".index("b") → 1',"同 find，但找不到会抛 ValueError"],["`s.count(sub)`",'"aab".count("a") → 2',"统计子串出现次数"],["`s.startswith(x)`",'"abc".startswith("ab") → True',"是否以 x 开头（可传元组匹配多个）"],["`s.endswith(x)`",'"a.py".endswith(".py") → True',"是否以 x 结尾"],["`s.isdigit()`",'"123".isdigit() → True',"是否全是数字字符（还有 isalpha / isalnum / isspace）"]]}},{text:"切分、拼接与清理：",table:{headers:["方法","示例","说明"],rows:[["`s.split(sep)`",'"a,b".split(",") → ["a", "b"]',"按分隔符切分成列表；不传参数按任意空白切"],["`s.rsplit(sep, n)`",'"a,b,c".rsplit(",", 1) → ["a,b", "c"]',"从右侧切分，最多切 n 次"],["`s.splitlines()`",'"a\\nb".splitlines() → ["a", "b"]',"按行切分，不保留换行符"],["`sep.join(iter)`",'",".join(["a","b"]) → "a,b"',"用 sep 把字符串序列拼成一个字符串（元素必须都是字符串）"],["`s.strip()`",'" x ".strip() → "x"',"去掉两端空白；还有 lstrip / rstrip"],["`s.strip(chars)`",'"xxaxx".strip("x") → "a"',"去掉两端出现的指定字符集合"],["`s.replace(a, b)`",'"aXa".replace("X", "-") → "a-a"',"替换全部；第三参数可限制次数"]]}},{text:"大小写与对齐：",table:{headers:["方法","示例","说明"],rows:[["`s.upper()` / `s.lower()`",'"aB".upper() → "AB"',"转大写 / 转小写"],["`s.title()`",'"hello world".title() → "Hello World"',"每个单词首字母大写"],["`s.capitalize()`",'"hello".capitalize() → "Hello"',"仅首字母大写，其余变小写"],["`s.casefold()`",'"STRASSE".casefold()',"更彻底的小写（比较时用，可配 ==）"],["`s.zfill(n)`",'"7".zfill(3) → "007"',"左侧补 0 到总长 n"],["`s.center(n)` / ljust / rjust",'"x".center(3, "-") → "-x-"',"居中 / 左对齐 / 右对齐填充"],["`s.removeprefix(x)` / `removesuffix(x)`",'"a.py".removesuffix(".py") → "a"',"去前缀 / 去后缀（3.9+）"]]}},{text:'格式化：`f-string` 里 `{值:格式}` 冒号后可跟格式符 —— 保留小数 `f"{3.14159:.2f}" → "3.14"`、百分比 `f"{0.256:.1%}" → "25.6%"`、千分位 `f"{1234567:,}" → "1,234,567"`、补零对齐 `f"{7:03d}" → "007"`、进制 `f"{255:x}" → "ff"`。旧的 `%` 格式化和 `str.format()` 写法在旧代码里常见，新代码统一用 `f-string`。'}]}},{id:"ref_list_methods",title:"列表与元组方法",stage:"Python 参考手册 > 列表 / 元组方法",kind:"reference",summary:"列表增删改查与排序、元组的两个方法，附切片写法。",content:{overview:"列表（`list`）可增删改，方法都是「原位修改」不返回新列表（返回 `None`）；元组（`tuple`）不可变，只有 `count` 与 `index` 两个方法。下表里的 lst 指任意列表。",sections:[{text:"增删改：",table:{headers:["方法","示例","说明"],rows:[["`lst.append(x)`","`lst.append(4)`","在末尾追加一个元素"],["`lst.extend(it)`","`lst.extend([4, 5])`","把另一个可迭代对象的元素逐个追加"],["`lst.insert(i, x)`",'`lst.insert(0, "a")`',"在下标 i 处插入 x"],["`lst.remove(x)`","`lst.remove(3)`","删除第一个等于 x 的元素，没有则报 ValueError"],["`lst.pop(i)`","`lst.pop()` / `lst.pop(0)`","弹出并返回下标 i 的元素（默认最后一个）"],["`lst.clear()`","`lst.clear()`","清空列表"],["`del lst[i]`","`del lst[1:3]`","按切片删除（del 语句，不是方法）"]]}},{text:"查找、统计与排序：",table:{headers:["方法 / 函数","示例","说明"],rows:[["`lst.index(x)`","`lst.index(3)`","返回 x 的下标，找不到抛 ValueError"],["`lst.count(x)`","`lst.count(3)`","统计出现次数"],["x in lst","3 in lst → True","成员判断（比 index 更适合只判断有无）"],["`lst.sort()`","`lst.sort(reverse=True)`","原位排序；key= 指定比较依据，如 `key=len`"],["`sorted(lst)`","`sorted(lst, key=str.lower)`","返回排序后的新列表，原列表不动"],["`lst.reverse()`","`lst.reverse()`","原地反转；重新排序用 `lst[::-1]` 拿新列表"],["`lst.copy()`","`b = lst.copy()`","浅拷贝（b 与 lst 是两份独立列表）"],["len / sum / min / max","`sum(lst)`, `max(lst)`","内置函数：长度、求和、极值（数值序列）"]]}},{text:"元组的方法只有两个：`t.count(x)` 统计出现次数、`t.index(x)` 返回下标。元组不可变，但可以整体解包 `a, b = t`、用 `tuple(lst)` / `list(t)` 与列表互转；单元素元组要写 `(x,)`（逗号不能省）。"},{text:"切片写法 `seq[start:stop:step]`：`lst[1:3]` 取下标 1、2；`lst[:3]` 前三个；`lst[-2:]` 最后两个；`lst[::2]` 隔一个取一个；`lst[::-1]` 反转。切片返回新序列，越界不报错（自动截断）。"}]}},{id:"ref_dict_methods",title:"字典方法",stage:"Python 参考手册 > 字典方法",kind:"reference",summary:"字典取值、遍历、合并与删除的常用方法与安全写法。",content:{overview:"字典（`dict`）是键值对集合，键必须可哈希（数字、字符串、元组；列表不行）。取不存在的键会抛 `KeyError`，遍历时的顺序与插入顺序一致（3.7+）。下表里的 d 指任意字典。",sections:[{text:"取值与安全访问：",table:{headers:["方法 / 写法","示例","说明"],rows:[["`d[key]`",'`d["name"]`',"按键取值，键不存在抛 KeyError"],["`d.get(key)`",'`d.get("age", 0)`',"取值，不存在返回 None（或指定的默认值）"],["key in d",'"age" in d → True',"判断键是否存在"],["`d.setdefault(k, v)`",'`d.setdefault("tags", [])`',"键存在就返回其值；不存在先写入 v 再返回"],["`d.keys()`","list(d.keys())","所有键的视图（可直接遍历，也能转列表）"],["`d.values()`","sum(d.values())","所有值的视图"],["`d.items()`","`for k, v in d.items():`","键值对视图，遍历字典的标准写法"]]}},{text:"增删改与合并：",table:{headers:["方法 / 写法","示例","说明"],rows:[["`d[k]` = v",'`d["age"]` = 18',"新增或覆盖键值"],["`d.update(other)`",'`d.update({"a": 1})`',"把另一个字典（或键值对序列）并入，同键覆盖"],["`d.pop(key)`",'`d.pop("age", None)`',"弹出并返回该键的值；给默认值可避免 KeyError"],["`d.popitem()`","`d.popitem()`","弹出最后一个插入的键值对（3.7+ 后进先出）"],["`del d[key]`",'`del d["age"]`',"按键删除，不存在抛 KeyError"],["`d.clear()`","`d.clear()`","清空字典"],["`d.copy()`","`b = d.copy()`","浅拷贝（内层对象仍是同一个）"],["`{**d1, **d2}`","`merged = {**d1, **d2}`","合并成新字典（不修改原字典）；3.9+ 也可写 `d1 | d2`"],["`dict.fromkeys(it, v)`",'`dict.fromkeys("ab", 0)`',"用序列做键批量建字典，值默认为 None"]]}},{text:'嵌套取值链：`data.get("user", {}).get("name", "")` —— 对可能缺字段的接口数据，逐层 `get` 比层层判断更简洁。需要修改嵌套结构时要先取出再改，直接对 `d.get(k)` 的结果赋值不会写回字典。'}]}},{id:"ref_set_methods",title:"集合方法",stage:"Python 参考手册 > 集合方法",kind:"reference",summary:"去重、交并差与子集判断：集合方法和对应的运算符写法。",content:{overview:"集合（`set`）是一组无序、不重复的元素，适合去重和集合运算；要判断「有没有」比列表快得多。元素必须可哈希。表里的 s 指任意集合，每个方法都有对应的运算符写法。",sections:[{text:"增删：",table:{headers:["方法","示例","说明"],rows:[["`s.add(x)`","`s.add(3)`","添加一个元素"],["`s.update(it)`","`s.update([4, 5])`","批量添加可迭代对象里的元素"],["`s.discard(x)`","`s.discard(3)`","删除元素，不存在也不报错（推荐）"],["`s.remove(x)`","`s.remove(3)`","删除元素，不存在抛 KeyError"],["`s.pop()`","`s.pop()`","随机弹出一个元素（集合无序，别依赖具体是哪个）"],["`s.clear()`","`s.clear()`","清空集合"]]}},{text:"集合运算（方法与运算符等价）：",table:{headers:["方法","运算符","说明"],rows:[["`s.union(t)`","s | t","并集：两边的元素合在一起"],["`s.intersection(t)`","s & t","交集：两边都有的元素"],["`s.difference(t)`","s - t","差集：在 s 里但不在 t 里"],["`s.symmetric_difference(t)`","s ^ t","对称差：只在其中一边出现的元素"],["`s.issubset(t)`","`s <= t`","s 是不是 t 的子集"],["`s.issuperset(t)`","`s >= t`","s 是不是 t 的超集（包含 t 全部元素）"],["`s.isdisjoint(t)`","—","两边有没有交集（无交集为 True）"],["`s.update(t)` / intersection_update 等","s |= t 等","带 _update 后缀的是「原位更新」版本，直接改 s"]]}},{text:"常见用法：去重 `set(lst)`（顺序会变，要保序用 `dict.fromkeys(lst)`）；快速判断交集 `if set(a) & set(b):`；集合推导式 `{x * 2 for x in range(5)}`。不可变版本是 `frozenset`，可以当字典的键。"}]}}]},mv={id:"ref_stage3",title:"标准库 API",icon:"library_books",topics:[{id:"ref_file_io",title:"文件与路径",stage:"Python 参考手册 > 文件与路径",kind:"reference",summary:"`open` 模式、文件对象方法、`os.path` 与 `pathlib` 常用接口。",content:{overview:"文件操作三步：`open` 打开 → 读或写 → 关闭。用 `with` 语句可以自动关闭，出错也不漏。路径用 `pathlib` 或 `os.path` 处理，别手拼斜杠。",sections:[{text:'`open` 的常用模式（`open(路径, 模式, encoding="utf-8")`，读写文本一律显式写 `utf-8`）：',table:{headers:["模式","含义","文件不存在时"],rows:[['"r"',"只读文本（默认）","抛 FileNotFoundError"],['"w"',"只写文本，清空原内容","新建文件"],['"a"',"追加文本，写到末尾","新建文件"],['"x"',"独占创建，已存在则报错","新建文件"],['"rb" / "wb"',"二进制读 / 写（图片、压缩包等）","同 r / w"],['"r+"',"读写，不清空（谨慎用，写入位置与长度都会影响原文件）","抛 FileNotFoundError"]]}},{text:"文件对象的方法：",table:{headers:["方法","说明"],rows:[["`f.read()`","读入全部内容返回字符串（大文件慎用）"],["`f.read(n)`","读入最多 n 个字符"],["`f.readline()`","读一行（含换行符），到末尾返回空字符串"],["`f.readlines()`","读入所有行，返回列表（每行含换行符）"],["`for line in f:`","逐行迭代 —— 处理大文件的标准写法，内存友好"],["`f.write(s)`","写入字符串，返回写入的字符数"],["`f.writelines(lines)`","把字符串序列依次写入（不自动加换行）"],["`f.seek(pos)` / `f.tell()`","移动读写位置 / 返回当前位置（按字节计）"],["`f.flush()`","立刻把缓冲区写入磁盘"],["`f.closed` / `f.name`","是否已关闭 / 文件名"]]}},{text:"`os.path` 常用（返回字符串路径）：",table:{headers:["接口","说明"],rows:[["`os.path.join(a, b)`","按当前系统拼接路径，自动处理分隔符"],["`os.path.exists(p)`","路径（文件或目录）是否存在"],["`os.path.isfile(p)` / `isdir(p)`","是不是文件 / 是不是目录"],["`os.path.basename(p)` / `dirname(p)`","取文件名 / 取所在目录"],["`os.path.splitext(p)`",'拆扩展名：("a.py" → ("a", ".py"))'],["`os.path.abspath(p)`","转成绝对路径"],["`os.path.getsize(p)` / `getmtime(p)`","文件大小（字节）/ 最后修改时间戳"]]}},{text:"`pathlib` 常用（面向对象的 `Path`，推荐新代码使用）：",table:{headers:["写法","说明"],rows:[['`Path("data")` / "a.txt"',"用 / 拼路径，跨平台"],["`p.exists()` / `is_file()` / `is_dir()`","判断存在与类型"],['`p.read_text(encoding="utf-8")`',"一次读入全文（同理 write_text）"],["`p.read_bytes()` / `write_bytes(b)`","二进制读写"],["`p.name` / `p.stem` / `p.suffix`","文件名 / 去扩展名 / 扩展名"],["`p.parent`","上级目录（Path 对象）"],["`p.iterdir()`","遍历目录内容（文件与子目录）"],['`p.glob("*.csv")`',"按通配符找文件（rglob 递归）"],["`p.mkdir(parents=True, exist_ok=True)`","建目录，父目录一并建、已存在不报错"],["`p.unlink()` / `p.rename(new)`","删除文件 / 重命名或移动"]]}}]}},{id:"ref_data_formats",title:"JSON 与日期时间",stage:"Python 参考手册 > 数据格式",kind:"reference",summary:"`json` 编解码接口与 `datetime` 常用方法。",content:{overview:"`json` 模块负责在「JSON 文本」和「Python 字典/列表」之间转换；`datetime` 模块处理日期时间。两个模块都要先 `import`。",sections:[{text:"`json` 模块（`json` 与 Python 类型对应：对象↔`dict`、数组↔`list`、字符串↔`str`、数字↔`int/float`、`true/false`↔`True/False`、`null`↔`None`）：",table:{headers:["接口","说明"],rows:[["`json.loads(s)`","把 JSON 字符串解析成 Python 对象"],["`json.dumps(obj)`","把 Python 对象序列化成 JSON 字符串"],["`json.dumps(obj, ensure_ascii=False)`","保留中文原文（默认会把中文转成 \\uXXXX）"],["`json.dumps(obj, indent=2)`","缩进美化，便于阅读与调试"],["`json.load(f)` / `json.dump(obj, f)`","直接读写文件对象（配合 open 使用）"],["`json.dumps(obj, sort_keys=True)`","键排序输出，方便对比两次结果"]]}},{text:"`datetime` 常用（`from datetime import datetime, date, timedelta`）：",table:{headers:["接口","说明"],rows:[["`datetime.now()`","当前本地日期时间"],["`datetime(2026, 10, 8, 9, 30)`","按年月日时分秒构造"],["`datetime.strptime(s, fmt)`","按格式解析字符串 → 时间对象"],['`dt.strftime("%Y-%m-%d %H:%M")`',"时间对象 → 格式化字符串"],["`dt.year` / month / day / hour / minute / second","取各字段；`dt.weekday()` 周几（周一 0）"],["`dt.date()` / `dt.time()`","取出日期部分 / 时间部分"],["`timedelta(days=3, hours=2)`","时间差对象；dt ± timedelta 直接算前后时间"],["dt2 - dt1","两个时间相减得到 timedelta（.days / .total_seconds()）"],["`dt.isoformat()`","转成 ISO 8601 字符串（接口常用）"],["`date.today()`","只要日期时用 date"]]}},{text:"常用格式符：`%Y` 四位年、`%m` 月、`%d` 日、`%H` 时（24 制）、`%M` 分、`%S` 秒、`%A` 星期全名、`%j` 一年第几天。解析用户输入或接口时间时先 `strptime`，输出给人看再 `strftime`；只要时间的先后比较，直接比较 `datetime` 对象即可，不要比字符串。"}]}},{id:"ref_re_module",title:"正则表达式 re",stage:"Python 参考手册 > 正则表达式",kind:"reference",summary:"`re` 的匹配接口与常用元字符速查。",content:{overview:'`re` 模块按「模式字符串」在文本里查找、替换。接口分两类：模块级函数（`re.match` 等，缓存编译结果）与预编译对象（`re.compile` 后复用，循环里更快）。模式串建议一律写 r"..." 原始字符串，避免反斜杠被转义。',sections:[{text:"匹配接口：",table:{headers:["接口","说明"],rows:[["`re.match(p, s)`","只从开头匹配，返回 Match 或 None"],["`re.search(p, s)`","扫描全文，返回第一个匹配"],["`re.findall(p, s)`","返回所有匹配（无分组时是字符串列表）"],["`re.finditer(p, s)`","返回匹配对象的迭代器（要取位置信息时用）"],["`re.sub(p, repl, s)`","替换全部匹配；repl 可以是字符串或函数"],["`re.split(p, s)`","按模式切分字符串"],["`re.compile(p)`","预编译：`pat = re.compile(p)` 后 `pat.search(s)` / `pat.findall(s)`"],["`m.group(n)` / `m.groups()`","取第 n 个分组 / 全部组；`m.group(0)` 是整个匹配"],["`m.start()` / `m.end()` / `m.span()`","匹配在原串中的起止下标"]]}},{text:"常用元字符与语法（模式串里写这些）：",table:{headers:["写法","含义"],rows:[[".","任意字符（默认不含换行）"],["^ / $","行首 / 行尾（配合 `re.M` 可匹配每行）"],["* + ?","前一项 0 次或多次 / 1 次或多次 / 0 或 1 次"],["{n} {n,} {n,m}","恰好 n 次 / 至少 n 次 / n 到 m 次"],["[]","字符集合：[abc]、[a-z0-9]、[^0-9]（取反）"],["|","或：cat|dog"],["()","分组，也是捕获（?:...) 只分组不捕获"],["\\d \\D","数字 / 非数字"],["\\w \\W","字母数字下划线 / 其反集"],["\\s \\S","空白（空格、制表、换行）/ 非空白"],["\\b","单词边界（\\bword\\b 精确匹配单词）"],["\\. \\\\","转义：匹配字面量 . 与 \\"]]}},{text:"常用修饰符（写成 `re.search(p, s, re.I | re.M)` 或在模式开头 `(?i)(?m)`）：`re.I` 忽略大小写、`re.M` 多行（^ $ 匹配每行）、`re.S` 让 . 匹配换行、`re.X` 允许模式串里写注释。重复使用的模式记得先 `re.compile` 一次。"}]}},{id:"ref_math_random",title:"数学、随机与统计",stage:"Python 参考手册 > 数学与统计",kind:"reference",summary:"`math` 计算、`random` 随机数与 `statistics` 统计接口。",content:{overview:"`math` 处理常规数学计算，`random` 生成随机数与随机选择，`statistics` 做均值方差这类统计（小数据量够用，大规模统计交给第三方库）。",sections:[{text:"`math` 常用（`import math`）：",table:{headers:["接口","说明"],rows:[["`math.sqrt(x)` / `math.pow(x, y)`","开平方 / 乘方（返回浮点）"],["`math.ceil(x)` / `math.floor(x)`","向上取整 / 向下取整（返回整数）"],["`math.trunc(x)` / `round(x, n)`","去掉小数部分 / 四舍五入到 n 位"],["`math.fabs(x)`","绝对值（返回浮点；整数用内置 abs）"],["`math.factorial(n)`","阶乘"],["`math.gcd(a, b)` / `math.lcm(a, b)`","最大公约数 / 最小公倍数"],["`math.pi` / `math.e`","圆周率 / 自然常数"],["`math.sin()` / `math.cos()` / `math.tan()`","三角函数，参数为弧度；用 `math.radians(角度)` 转换"],["`math.log(x, base)` / `math.log10(x)` / `math.exp(x)`","对数与指数"],["`math.isclose(a, b)`","浮点近似相等（别直接 == 比浮点）"]]}},{text:"`random` 常用（`import random`，涉及安全场景请改用 `secrets` 模块）：",table:{headers:["接口","说明"],rows:[["`random.random()`","0 ≤ `x < 1` 的随机浮点数"],["`random.randint(a, b)`","闭区间 [a, b] 的随机整数"],["`random.randrange(a, b, step)`","类似 range 取随机数（含 a 不含 b）"],["`random.uniform(a, b)`","区间内的随机浮点数"],["`random.choice(seq)` / `random.choices(seq, k=n)`","随机取一个 / 取 n 个（可重复、可带权重 weights=）"],["`random.sample(seq, k)`","不重复地取 k 个（seq 需可迭代）"],["`random.shuffle(lst)`","原地打乱列表"],["`random.seed(n)`","固定随机种子，让结果可复现（测试用）"]]}},{text:"`statistics` 常用（`import statistics`）：`mean` 平均值、`median` 中位数、`mode` 众数、`stdev` 样本标准差、`pstdev` 总体标准差、`variance` 方差、`quantiles` 分位数。数据量特别大或需要 `DataFrame` 运算时用 NumPy / `pandas`。"}]}},{id:"ref_sys_os",title:"系统与进程 sys / os",stage:"Python 参考手册 > 系统接口",kind:"reference",summary:"`sys` 解释器信息与 `os` 系统交互的常用接口。",content:{overview:"`sys` 提供解释器自身的信息（版本、参数、标准流），`os` 提供与操作系统打交道的能力（目录、环境变量、命令）。平台相关代码建议加判断（`sys.platform`）。",sections:[{text:"`sys` 常用：",table:{headers:["接口","说明"],rows:[["`sys.version`","解释器版本字符串；`sys.version_info` 可比较（如 >= (3, 11)）"],["`sys.executable`","当前解释器的可执行文件路径"],["`sys.platform`",'"win32" / "darwin" / "linux" 平台判断'],["`sys.argv`","命令行参数列表：`argv[0]` 是脚本名"],["`sys.path`","模块搜索路径列表（可临时插入目录）"],["`sys.stdout` / `sys.stderr`","标准输出 / 错误流（可重定向输出）"],["`sys.exit(code)`","结束程序，code 为 0 表示成功"],["`sys.setrecursionlimit(n)`","调整递归深度上限（默认 1000）"]]}},{text:"`os` 常用：",table:{headers:["接口","说明"],rows:[["`os.getcwd()`","当前工作目录"],["`os.chdir(path)`","切换工作目录"],["`os.listdir(path)`","列出目录内容（只返回名字）"],["`os.makedirs(path, exist_ok=True)`","递归建目录，已存在不报错"],["`os.remove(f)` / `os.rmdir(d)`","删除文件 / 删除空目录"],["`os.rename(a, b)` / `os.replace(a, b)`","重命名 / 移动（replace 覆盖已存在的目标）"],['`os.environ.get("PATH")`',"读环境变量（`os.environ` 是类似字典的映射）"],["`os.system(cmd)`","执行系统命令（简单场景；复杂场景用 subprocess）"],["`os.cpu_count()`","CPU 核心数"]]}},{text:'执行外部命令推荐 `subprocess.run(["git", "status"], capture_output=True, text=True)` —— 列表传参不经过 shell，避免拼接注入；结果取 `result.stdout` / `result.returncode`。要按文件通配批量操作时用 `glob.glob("data/*.csv")` 或 `pathlib` 的 `glob`。'}]}}]},fv={id:"ref_stage4",title:"命令行与工具",icon:"terminal",topics:[{id:"cmd_cli_flags",title:"命令行用法",stage:"Python 参考手册 > CLI 参数",kind:"reference",summary:"在终端里给 `python` 命令加「开关」，控制它怎么运行。",content:{overview:"在终端里输入 `python` 命令时，可以加一些「开关」来控制行为：直接运行一段代码、运行某个文件、或者运行完不退出。",sections:[{text:"以下是 CPython 原生支持的标准命令行选项：",table:{headers:["命令开关","示例","核心功能说明"],rows:[["-c cmd",'python -c "import sys; `print(sys.version)`"',"将字符串作为 Python 代码直接执行"],["-m mod","python -m `http.server` 8000","以主脚本方式运行指定模块"],["-i","python -i `script.py`","脚本运行完不退出，进入交互模式"],["-v","python -v `script.py`","详细模式，打印模块导入全过程"],["-O","python -O `script.py`","基础优化，移除 assert 语句"],["-OO","python -OO `script.py`","深度优化，移除 assert 和文档字符串"],["-B","python -B `script.py`","禁止生成 .pyc 字节码缓存文件"],["-s","python -s `script.py`","不添加用户 site-packages 到检索路径"],["-E","python -E `script.py`","忽略所有 Python 环境变量"],["-q","python -q","静默启动，不打印版权信息"],["-W arg","python -W ignore `script.py`","设置警告处理策略"],["-u","python -u `script.py`","标准输出采用无缓冲模式"],["-V / --version","python -V","打印 Python 版本号"],["-h / --help","python -h","输出完整命令行帮助"]]}},{text:'`python 文件名.py` 运行文件；`python -c "代码"` 直接执行一行代码；`python -m 模块名` 运行模块；`python -i` 运行完进入交互模式，方便调试。'}]}},{id:"cmd_m_modules",title:"-m 运行模块",stage:"Python 参考手册 > 内置模块 CLI",kind:"reference",summary:"`python -m` 能运行内置小工具，比如开个网页服务器。",content:{overview:"Python 自带了很多能直接命令行运行的工具模块，用 `python -m 模块名` 就能启动，不用安装任何东西。比如 `python -m` `http.server` 就能开一个本地网页服务器。",sections:[{text:"最常用的内置命令行工具模块：",table:{headers:["模块","启动命令","功能说明"],rows:[["`http.server`","python -m `http.server` 8000","快速启动静态 HTTP 文件服务器"],["`json.tool`","python -m `json.tool` `data.json`","格式化、校验 JSON 文件"],["venv","python -m venv .venv","创建虚拟环境"],["pip","python -m `pip install pkg`","官方包管理器"],["timeit",'python -m timeit "代码"',"代码性能基准测试"],["cProfile","python -m cProfile `script.py`","性能剖析，统计函数耗时"],["pydoc","python -m pydoc -p 8080","启动本地 API 文档服务器"],["unittest","python -m unittest discover","自动运行单元测试"],["doctest","python -m doctest -v `script.py`","运行文档字符串中的测试"],["zipfile","python -m zipfile -c `a.zip` f1 f2","命令行创建/解压 ZIP"],["dis","python -m dis `script.py`","反汇编查看字节码指令"],["ast","python -m ast `script.py`","查看抽象语法树结构"]]}},{text:"`python -m` `http.server` 开网页服务器；`python -m pip` 管理第三方包；`python -m` `json.tool` 格式化 JSON；`python -m venv` 创建虚拟环境。"}]}},{id:"cmd_pip",title:"pip 命令速查",stage:"Python 参考手册 > 包管理",kind:"reference",summary:"用 `pip` 安装、卸载、查看第三方包。",content:{overview:"`pip` 是 Python 自带的包管理器，用来从网上下载别人写好的第三方库，比如 `pip install requests` 就能装上 `requests` 库。用法是 `pip` 后面跟一个子命令，再跟上包名。",sections:[{text:"最常用的 `pip` 子命令：",table:{headers:["子命令","示例","功能说明"],rows:[["install","`pip install requests`","安装第三方包；加 `==版本号` 可指定版本"],["uninstall","`pip uninstall requests`","卸载已安装的包"],["list","`pip list`","列出当前环境里已安装的所有包"],["show","`pip show requests`","查看某个包的详情：版本、安装位置、依赖"],["freeze","`pip freeze > requirements.txt`","把当前环境已装的包导出成依赖清单文件"],["install -r","`pip install -r requirements.txt`","按依赖清单批量安装，换电脑时还原环境用"],["install -U","`pip install -U requests`","把已装的包升级到最新版"]]}},{text:"日常流程：`pip install` 装包、`pip list` 看装了啥、`pip show` 查详情、`pip freeze` 导出清单，换环境时用 `pip install -r` 还原。"}]}},{id:"cmd_repl",title:"REPL 交互模式",stage:"Python 参考手册 > 交互模式",kind:"reference",summary:"直接敲 `python` 进入 >>>，一行一行试代码。",content:{overview:"在终端里直接输入 `python`（不带文件名）回车，就进入 REPL 交互模式：屏幕上出现 >>> 提示符，输入一行代码后立即执行，适合临时验证语法或查看函数用法。",sections:[{text:"REPL 常用操作：",table:{headers:["操作","做法","说明"],rows:[["进入交互模式","终端输入 python 回车","出现 >>> 提示符，等待输入"],["执行一行","在 >>> 后输入表达式回车","立刻打印结果，比如输入 1+2 回车显示 3"],["退出交互模式","输入 `exit()` 回车","Windows / Mac / Linux 通用"],["快捷键退出","Windows 按 Ctrl+Z 再回车；Mac/Linux 按 Ctrl+D","不想敲 `exit()` 时用快捷键"],["多行代码","输完以冒号结尾后自动出现 ...","for、if、def 等块语句续行，空行结束"]]}},{text:"记住：终端里只敲 `python` 就是交互模式；用 `exit()` 或 Ctrl+Z（Windows）退出。写正式程序请保存成 `.py` 文件再运行。"}]}}]},hv=[dv,pv,mv,fv],gv={id:"db_stage1",title:"入门与 SQLite",icon:"database",topics:[{id:"db_what",title:"什么是数据库",stage:"数据库 > 入门与 SQLite",summary:"数据库把数据长期保存到硬盘，支持按条件查询，比 Excel 和 Python 字典更适合管理结构化数据。",content:{overview:"列表和字典可以保存程序运行期间的数据，但程序结束后数据就消失。数据库（Database）把数据长期保存到硬盘，并能按条件快速查找。本节先建立概念：什么时候该用数据库，以及它和已有工具有什么区别。",sections:[{heading:"数据库和文件、字典的区别",text:`管理一个班级 50 名同学的姓名、年龄和成绩时，不同存储方式各有局限。Python 字典存在内存里，程序结束数据就消失；写到 Excel 里，程序自动读取和计算比较麻烦。数据库把数据存成表格长期保存，又能用 SQL 快速查询、统计。

常见存储方式的区别：
• Python 字典：数据只在内存里，程序一停就消失，适合临时计算。
• 文本文件 / CSV：能长期保存，但查找某条数据要从头读到尾，数据量大了很慢。
• 数据库：数据长期保存到硬盘，并且自带「索引」，能按条件毫秒级找到目标，还支持多人同时读写。`,table:{headers:["存储方式","数据是否长期保存","查找速度","适合数据量","典型场景"],rows:[["内存字典","否，关程序即消失","快（直接取值）","小","临时计算"],["CSV / 文本文件","是","慢，需逐行扫描","中小","少量数据交换"],["数据库","是","快，支持索引","中到大","账单、库存、用户数据"]]},callouts:[{variant:"primary",label:"核心概念",content:"数据需要长期保存且经常按条件查找时用数据库；只在单次运行中临时计算的用内存字典即可，不必过度设计。"}]},{heading:"关系型数据库长什么样",text:`最常见的一类叫「关系型数据库」，它把数据存成一张张二维表：每一行是一条记录（比如一个同学），每一列是一个字段（比如姓名、年龄）。表和表之间可以通过共同的字段关联起来，比如「成绩表」里存学号，就能关联到「学生表」里的姓名。
操作这种数据库用的语言叫 SQL（Structured Query Language，结构化查询语言），它不是用来写程序逻辑的，而是专门用来「增、删、改、查」表格数据。`,code:`# 先直观感受一下：用 Python 字典模拟一张内存表
students = [
    {"name": "小林", "age": 16, "score": 88},
    {"name": "小陈", "age": 17, "score": 92},
    {"name": "小王", "age": 16, "score": 75},
]

# 找出成绩大于 80 的同学
for s in students:
    if s["score"] > 80:
        print(s["name"], s["score"])`,notes:"这段代码只是感受「表格 + 条件筛选」的思路。真正的数据库会把这张表存到硬盘，并用专门的 SQL 语句完成同样的事。",callouts:[{variant:"secondary",label:"补充说明",content:"SQL 只负责增删改查数据，不写循环、分支等程序逻辑。复杂业务逻辑仍用 Python 处理，SQL 负责数据存取。"}]}],codeExample:`# 用字典做一次简单筛选，体会「表 + 查询」的思路
books = [
    {"title": "西游记", "price": 45},
    {"title": "三国演义", "price": 60},
    {"title": "水浒传", "price": 38},
]

expensive = [b["title"] for b in books if b["price"] >= 40]
print("40 元及以上的书:", expensive)`,takeaways:["数据库把数据长期存到硬盘，并支持按条件快速查找","关系型数据库用二维表（行=记录，列=字段）组织数据","SQL 是专门用来增删改查表格数据的语言","数据需要长期保存、经常按条件查找时，就该用数据库而不是字典"],tips:["本系列所有代码都用 Python 自带的 `sqlite3` 模块，无需联网、无需安装额外软件。","先不要纠结 SQL 的所有语法，跟着例子跑一遍，建立「表」和「查询」的直觉更重要。"]}},{id:"db_sqlite_what",title:"认识 SQLite",stage:"数据库 > 入门与 SQLite",summary:"SQLite 是一个零配置的轻量级数据库，整个数据库就是一个文件，Python 自带它。",content:{overview:"数据库有很多种，比如 MySQL、PostgreSQL、Oracle，它们都需要安装服务器、配置账号密码。但学习阶段用 SQLite 就够：它不需要安装服务器，整个数据库就是硬盘上的一个文件，Python 标准库直接带了 `sqlite3` 模块，打开就能用。",sections:[{heading:"为什么学习选 SQLite",text:`MySQL 功能完整、支持多用户并发，但需要安装服务器、配置账号和权限。SQLite 不需要独立服务，整个数据库就是一个文件，适合学习和单机小工具。

SQLite 有三个对初学阶段比较友好的特点：
1. 零配置：不用安装、不用启动服务、不用设账号密码。
2. 单文件：整个数据库就是一个 \`.db\` 文件，备份就是复制这个文件。
3. 标准库自带：Python 里 \`import sqlite3\` 就能用。
它和 MySQL、PostgreSQL 用的几乎是同一套 SQL 语句，学会 SQLite，以后换其他数据库只改连接方式即可。`,table:{headers:["数据库","是否需要安装服务器","数据库形态","典型用途"],rows:[["SQLite","不需要","一个文件","学习、桌面软件、手机 App"],["MySQL","需要，单独服务","服务端 + 数据目录","网站后端、业务系统"],["PostgreSQL","需要，单独服务","服务端 + 数据目录","复杂业务、地理数据"]]},callouts:[{variant:"primary",label:"核心概念",content:"SQLite 的 SQL 语法与 MySQL、PostgreSQL 几乎一致，学会后迁移只需改连接方式，学习投入不会浪费。"}]},{heading:"两种连接方式",text:'`sqlite3.connect(路径)` 用来连接数据库：\n• 传入一个文件名（如 `"school.db"`）：数据会保存到这个文件，下次打开还在。\n• 传入 `":memory:"`：在内存里建一个临时数据库，程序结束就清空，特别适合练习和测试。\n本系列的示例为了每次运行结果一致、不污染硬盘，统一用 `":memory:"`。',code:`import sqlite3

# :memory: 表示在内存中建一个临时数据库，不产生文件
conn = sqlite3.connect(":memory:")
print("数据库连接成功")

# 用完一定要关闭连接
conn.close()`,callouts:[{variant:"error",label:"常见错误",content:"connect 用完不 `close` 可能导致数据库文件被锁，其他程序无法访问。养成用完即关的习惯，或用 `with` 语句自动关闭。"}]}],codeExample:`import sqlite3

# 连接内存数据库，创建并关闭
conn = sqlite3.connect(":memory:")
cur = conn.cursor()
cur.execute("SELECT 1 + 1")
row = cur.fetchone()
print("查询结果:", row[0])
conn.close()`,takeaways:["SQLite 不需要安装服务器，整个数据库就是一个文件","Python 通过标准库 `sqlite3` 使用它，无需额外安装",'`connect("文件.db")` 永久保存数据；`connect(":memory:")` 是临时练习库',"学会的 SQL 语句可以直接迁移到 MySQL、PostgreSQL"],tips:['练习时优先用 `":memory:"`，避免在项目目录里留下一堆 `.db` 文件。',"连接用完要调用 `close()` 释放资源。"]}},{id:"db_connect",title:"连接与建表",stage:"数据库 > 入门与 SQLite",summary:"用 connect 连接数据库，用 CREATE TABLE 建一张带字段的空表。",content:{overview:"用数据库存数据的第一步是建表：先定义表名、字段和类型，再往里写入数据。本节学习连接数据库，以及用 CREATE TABLE 语句定义表结构。",sections:[{heading:"建表语句 CREATE TABLE",text:`新建表格时先在第一行写表头：姓名、年龄、成绩。建表就是用 SQL 把表头告诉数据库：这张表叫什么、有哪几列、每列存什么类型的数据。

基本格式是：
CREATE TABLE 表名 (
    字段名 类型,
    字段名 类型
);
SQLite 常用的数据类型：
• INTEGER：整数
• REAL：小数
• TEXT：文本
• 建表时加上 IF NOT EXISTS，表示「不存在才建」，重复运行不会报错。`,code:`import sqlite3

conn = sqlite3.connect(":memory:")
cur = conn.cursor()

# 建一张 students 表：id 为主键，name 为文本，age 为整数，score 为小数
cur.execute("""
    CREATE TABLE students (
        id INTEGER PRIMARY KEY,
        name TEXT,
        age INTEGER,
        score REAL
    )
""")

# 查看数据库里有哪些表
cur.execute("SELECT name FROM sqlite_master WHERE type='table'")
print("已建表:", cur.fetchall())
conn.close()`,notes:"SQL 语句里的三引号字符串可以换行写，让建表语句更像表格本身。",callouts:[{variant:"tertiary",label:"小技巧",content:"建表加 IF NOT EXISTS 后可重复执行不报错，调试时反复运行脚本不用先手动删表。"}]},{heading:"主键是什么",text:"上面的 `id` 字段标注了 PRIMARY KEY（主键）。主键给每一行一个不重复的编号：姓名可能重复，但主键不会重复。INTEGER PRIMARY KEY 还会自动递增，插入数据时不用手动指定 `id`。",table:{headers:["字段","类型","含义"],rows:[["id","INTEGER PRIMARY KEY","主键，自动编号，唯一"],["name","TEXT","姓名，文本"],["age","INTEGER","年龄，整数"],["score","REAL","成绩，小数"]]},callouts:[{variant:"primary",label:"核心概念",content:"主键给每行一个不重复编号，INTEGER PRIMARY KEY 还会自动递增，插入时不用手动指定，数据库自动分配。"}]}],codeExample:`import sqlite3

conn = sqlite3.connect(":memory:")
cur = conn.cursor()

cur.execute("""
    CREATE TABLE books (
        id INTEGER PRIMARY KEY,
        title TEXT,
        price REAL
    )
""")

cur.execute("SELECT name FROM sqlite_master WHERE type='table'")
print("表清单:", cur.fetchall())
conn.close()`,takeaways:["CREATE TABLE 表名(字段 类型, ...) 用来定义表结构","常用类型：INTEGER 整数、REAL 小数、TEXT 文本","INTEGER PRIMARY KEY 是自增主键，作为每行的唯一编号","IF NOT EXISTS 让建表语句可重复执行而不报错"],tips:["cursor（游标）用来执行 SQL 语句并取回结果，可理解成「执行器」。","字段名和表名建议用英文小写加下划线，如 `student_score`。"]}},{id:"db_insert",title:"插入数据",stage:"数据库 > 入门与 SQLite",summary:"用 INSERT INTO 往表里添加一行行记录，一次插多行用 executemany。",content:{overview:"表建好了，接下来往里填数据。SQL 用 INSERT INTO 语句插入一行记录。学会插一条、插多条，以及如何取回数据库自动生成的 `id`。",sections:[{heading:"插入一行 INSERT INTO",text:"建表相当于创建一张空白登记表，INSERT 在表里新增一行。学号由主键自动生成，只需填写姓名、年龄、成绩。\n\n基本格式：\n`INSERT INTO 表名 (字段1, 字段2) VALUES (值1, 值2);`\n字符串值要用单引号括起来，数字直接写。执行后要调用 `conn.commit()` 提交，数据才真正写进数据库。",code:`import sqlite3

conn = sqlite3.connect(":memory:")
cur = conn.cursor()
cur.execute("CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT, age INTEGER, score REAL)")

# 插入一行：id 不写，让它自动生成
cur.execute("INSERT INTO students (name, age, score) VALUES ('小林', 16, 88.5)")

# lastrowid 是刚插入那一行的主键 id
print("刚插入的 id:", cur.lastrowid)
conn.commit()
conn.close()`,callouts:[{variant:"error",label:"常见错误",content:"忘了 commit 是常见问题：数据看起来插进去了，但一关连接全没了，因为改动还在内存里没落盘。"}]},{heading:"一次插入多行",text:"如果要一次插入很多行，重复写 execute 会很慢。用 executemany 配合占位符 ?，把多行数据放在一个列表里一次提交。这也是后面「参数化查询」的基础。",code:`import sqlite3

conn = sqlite3.connect(":memory:")
cur = conn.cursor()
cur.execute("CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT, age INTEGER, score REAL)")

# 用 ? 做占位符，第二行传入数据列表
rows = [("小陈", 17, 92.0), ("小王", 16, 75.5), ("小赵", 18, 81.0)]
cur.executemany("INSERT INTO students (name, age, score) VALUES (?, ?, ?)", rows)

print("当前行数:", cur.execute("SELECT COUNT(*) FROM students").fetchone()[0])
conn.commit()
conn.close()`,notes:"问号 ? 是 `sqlite3` 的占位符，不要用字符串拼接把数值直接塞进 SQL，那样既慢又有安全隐患。",callouts:[{variant:"error",label:"注意事项",content:"字符串拼接 SQL 有注入风险：恶意输入可篡改 SQL 结构查到不该看的数据。永远用 ? 占位符传参。"}]}],codeExample:`import sqlite3

conn = sqlite3.connect(":memory:")
cur = conn.cursor()
cur.execute("CREATE TABLE fruits (id INTEGER PRIMARY KEY, name TEXT, price REAL)")

cur.executemany(
    "INSERT INTO fruits (name, price) VALUES (?, ?)",
    [("苹果", 5.5), ("香蕉", 3.0), ("橙子", 4.2)]
)

print("已录入水果种类:", cur.execute("SELECT COUNT(*) FROM fruits").fetchone()[0])
conn.commit()
conn.close()`,takeaways:["`INSERT INTO 表(字段) VALUES(值)` 插入一行记录","executemany 配合 ? 占位符可批量插入多行","lastrowid 能取回刚插入行的自增主键","插入后必须 `commit()` 才真正落盘"],tips:["占位符 ? 由 `sqlite3` 自动转义，能避免 SQL 注入，也省去自己加引号。","忘了 commit 是常见问题：数据看起来插进去了，一关连接全没了。"]}},{id:"db_select",title:"查询数据",stage:"数据库 > 入门与 SQLite",summary:"用 SELECT 读取数据，用 WHERE 按条件筛选，用 fetchone / fetchall 拿结果。",content:{overview:"数据库最常用的操作不是存，而是查。SELECT 语句用来从表里读取数据，配合 WHERE 就能「只要成绩大于 80 的同学」这种条件筛选。这是 SQL 里用得最多的操作。",sections:[{heading:"基本查询 SELECT",text:`SELECT 用于读取记录，WHERE 用于附加筛选条件。查询结果用 fetchone 取一条、fetchall 取全部。

读取所有列用 SELECT *，也可以只写要的字段名：
• SELECT * FROM students：拿全部列。
• SELECT name, score FROM students：只拿姓名和成绩两列。
查询返回的每一行是一个元组。`,code:`import sqlite3

conn = sqlite3.connect(":memory:")
cur = conn.cursor()
cur.execute("CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT, age INTEGER, score REAL)")
cur.executemany("INSERT INTO students (name, age, score) VALUES (?, ?, ?)",
                [("小林", 16, 88.5), ("小陈", 17, 92.0), ("小王", 16, 75.5)])

# 查全部行的全部列
for row in cur.execute("SELECT name, age, score FROM students"):
    print(row)
conn.close()`,callouts:[{variant:"error",label:"常见错误",content:"生产环境避免 SELECT *，明确列出所需字段：减少传输量，且表新增列时不会意外查出不需要的数据。"}]},{heading:"按条件筛选 WHERE",text:"WHERE 后面写条件，常用比较符：`=、>、<、>=、<=、!=`（不等于）。字符串条件要用单引号。\n还可以用 AND、OR 组合多个条件，用 LIKE 做模糊匹配（`%` 代表任意若干字符）。",code:`import sqlite3

conn = sqlite3.connect(":memory:")
cur = conn.cursor()
cur.execute("CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT, age INTEGER, score REAL)")
cur.executemany("INSERT INTO students (name, age, score) VALUES (?, ?, ?)",
                [("小林", 16, 88.5), ("小陈", 17, 92.0), ("小王", 16, 75.5)])

# 只要成绩大于 80 的同学
print("成绩 80 分以上：")
for row in cur.execute("SELECT name, score FROM students WHERE score > 80"):
    print(row[0], row[1])
conn.close()`,table:{headers:["条件写法","含义"],rows:[["WHERE age = 16","年龄等于 16"],["WHERE `score >= 80`","成绩大于等于 80"],["WHERE name != '小林'","姓名不是小林"],["WHERE `score > 80` AND `age < 18`","成绩高于 80 且年龄小于 18"],["WHERE name LIKE '小%'","姓名以「小」开头"]]},callouts:[{variant:"tertiary",label:"小技巧",content:"LIKE '小%' 匹配以「小」开头，% 代表任意若干字符、_ 代表单个字符；SQLite 的 LIKE 默认不区分大小写。"}]}],codeExample:`import sqlite3

conn = sqlite3.connect(":memory:")
cur = conn.cursor()
cur.execute("CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT, price REAL)")
cur.executemany("INSERT INTO products (name, price) VALUES (?, ?)",
                [("铅笔", 2.0), ("笔记本", 8.5), ("钢笔", 15.0), ("橡皮", 1.5)])

print("10 元以下的商品：")
for row in cur.execute("SELECT name, price FROM products WHERE price < 10"):
    print(row[0], row[1])
conn.close()`,takeaways:["SELECT 字段 FROM 表 读取数据，* 表示全部列","WHERE 后跟条件，支持 `= > < >= <= !=` 等比较","`fetchall()` 返回所有行的列表，`fetchone()` 返回一行","`AND/OR` 组合多条件，LIKE 配 `%` 做模糊匹配"],tips:["生产环境尽量避免 SELECT *，只查需要的字段，数据量大时能省很多时间。","查询返回的每一行是一个元组，用 `row[0]`、`row[1]` 按下标取值。"]}},{id:"db_update_delete",title:"更新与删除",stage:"数据库 > 入门与 SQLite",summary:"用 UPDATE 修改已有行，用 DELETE 删行；永远先加 WHERE，避免误改全表。",content:{overview:"数据存进去后难免要改：某个同学成绩录错了要改，某个同学退学了要删。SQL 用 UPDATE 修改行、用 DELETE 删除行。最重要的不是语法，而是安全习惯：改和删都要带 WHERE。",sections:[{heading:"UPDATE 修改数据",text:`UPDATE 修改已有记录，DELETE 删除记录。两者都必须配合 WHERE 指定目标行；如果不写 WHERE，就会影响整张表。

格式：\`UPDATE 表 SET 字段 = 新值 WHERE 条件;\`
• SET 后面写要改成什么。
• WHERE 指定改哪些行；忘了 WHERE 会把全表所有行都改掉。
修改完同样要 \`commit()\`。`,code:`import sqlite3

conn = sqlite3.connect(":memory:")
cur = conn.cursor()
cur.execute("CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT, score REAL)")
cur.executemany("INSERT INTO students (name, score) VALUES (?, ?)",
                [("小林", 88.5), ("小陈", 92.0)])

# 把小林的成绩改成 95
cur.execute("UPDATE students SET score = 95 WHERE name = '小林'")
conn.commit()

for row in cur.execute("SELECT name, score FROM students"):
    print(row[0], row[1])
conn.close()`,callouts:[{variant:"error",label:"常见错误",content:"UPDATE 忘写 WHERE 会把全表所有行改成同一个值，这是最危险的错误。建议先写 WHERE 再写 SET。"}]},{heading:"DELETE 删除数据",text:"格式：`DELETE FROM 表 WHERE 条件;`\n删除同样要带 WHERE。下面例子演示删除成绩低于 80 的行。删除是不可逆的，重要数据先备份。",code:`import sqlite3

conn = sqlite3.connect(":memory:")
cur = conn.cursor()
cur.execute("CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT, score REAL)")
cur.executemany("INSERT INTO students (name, score) VALUES (?, ?)",
                [("小林", 88.5), ("小陈", 92.0), ("小王", 75.5)])

# 删除成绩低于 80 的行
cur.execute("DELETE FROM students WHERE score < 80")
conn.commit()

print("删除后剩余：")
for row in cur.execute("SELECT name, score FROM students"):
    print(row[0], row[1])
conn.close()`,notes:"强烈建议：写 UPDATE / DELETE 时先写一句 SELECT 同样的 WHERE 看看会命中哪些行，确认无误再执行修改。",callouts:[{variant:"error",label:"注意事项",content:"DELETE 不可逆且无回收站，操作前先复制 `.db` 文件备份，或用同样的 WHERE 跑 SELECT 确认命中范围。"}]}],codeExample:`import sqlite3

conn = sqlite3.connect(":memory:")
cur = conn.cursor()
cur.execute("CREATE TABLE books (id INTEGER PRIMARY KEY, title TEXT, price REAL)")
cur.executemany("INSERT INTO books (title, price) VALUES (?, ?)",
                [("西游", 45), ("三国", 60), ("水浒", 38)])

# 把「水浒」涨价到 42 元，然后查看
cur.execute("UPDATE books SET price = 42 WHERE title = '水浒'")
conn.commit()

for row in cur.execute("SELECT title, price FROM books"):
    print(row[0], row[1])
conn.close()`,takeaways:["UPDATE 表 SET 字段=新值 WHERE 条件 修改符合条件的行","DELETE FROM 表 WHERE 条件 删除符合条件的行","UPDATE / DELETE 不写 WHERE 会影响全表，这是最危险的错误","修改和删除后都要 `commit()` 才生效"],tips:["执行删除前，先用同样的 WHERE 跑一次 SELECT 确认命中范围。","DELETE 删错无法恢复，重要数据库文件操作前先复制一份备份。"]}}]},vv={id:"db_stage2",title:"进阶查询",icon:"query_stats",topics:[{id:"db_sort_agg",title:"排序与聚合统计",stage:"数据库 > 进阶查询",summary:"用 ORDER BY 排序，用 COUNT / SUM / AVG 做统计，用 GROUP BY 分组汇总。",content:{overview:"存了数据之后，最常见的需求不是把数据全部列出来，而是统计平均分、最高分，或按班级分组统计人数。排序和聚合函数让数据库直接完成这些计算。",sections:[{heading:"排序 ORDER BY",text:`排序、聚合和分组是数据库最常用的统计操作。例如按分数从高到低排列、计算全班总分和平均分、按小组统计每组平均成绩。

查询结果默认按数据插入顺序返回。加 ORDER BY 可以排序：
• ORDER BY 字段 ASC：升序（从小到大，默认）。
• ORDER BY 字段 DESC：降序（从大到小）。
• 配合 LIMIT 取前 N 条，常用于「前三名」「最高的五条」。`,code:`import sqlite3

conn = sqlite3.connect(":memory:")
cur = conn.cursor()
cur.execute("CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT, score REAL)")
cur.executemany("INSERT INTO students (name, score) VALUES (?, ?)",
                [("小林", 88.5), ("小陈", 92.0), ("小王", 75.5), ("小赵", 81.0)])

# 按成绩从高到低排序，取前两名
for row in cur.execute("SELECT name, score FROM students ORDER BY score DESC LIMIT 2"):
    print(row[0], row[1])
conn.close()`,callouts:[{variant:"tertiary",label:"小技巧",content:"ORDER BY score DESC LIMIT 3 就是「取前三名」，排序配 LIMIT 是取 Top N 的标准写法。"}]},{heading:"聚合函数",text:"聚合函数把多行数据算成一个值：\n• `COUNT(*)`：行数。\n• `SUM(字段)`：求和。\n• `AVG(字段)`：平均值。\n• `MAX(字段)` / `MIN(字段)`：最大、最小值。",code:`import sqlite3

conn = sqlite3.connect(":memory:")
cur = conn.cursor()
cur.execute("CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT, score REAL)")
cur.executemany("INSERT INTO students (name, score) VALUES (?, ?)",
                [("小林", 88.5), ("小陈", 92.0), ("小王", 75.5)])

cur.execute("SELECT COUNT(*), SUM(score), AVG(score), MAX(score) FROM students")
count, total, avg, best = cur.fetchone()
print(f"人数={count} 总分={total} 平均分={avg:.2f} 最高分={best}")
conn.close()`,notes:"AVG 返回的是小数，打印时用 `f-string` 的 :.2f 保留两位，避免出现 85.3333333 这种长尾巴。",callouts:[{variant:"primary",label:"核心概念",content:"聚合函数把多行压缩成一个值：COUNT 数行数、SUM 求和、AVG 求平均，常和 GROUP BY 配合做分组统计。"}]},{heading:"分组 GROUP BY",text:"GROUP BY 把相同取值的行分成一组，再对每组分别聚合。比如表里有班级字段，GROUP BY `class` 就能算出每个班各自的平均分。",code:`import sqlite3

conn = sqlite3.connect(":memory:")
cur = conn.cursor()
cur.execute("CREATE TABLE scores (id INTEGER PRIMARY KEY, cls TEXT, score REAL)")
cur.executemany("INSERT INTO scores (cls, score) VALUES (?, ?)",
                [("一班", 80), ("一班", 90), ("二班", 70), ("二班", 85), ("二班", 90)])

# 按班级分组，统计每班人数和平均分
for row in cur.execute("SELECT cls, COUNT(*), AVG(score) FROM scores GROUP BY cls"):
    print(f"{row[0]} 人数={row[1]} 平均分={row[2]:.2f}")
conn.close()`,callouts:[{variant:"error",label:"常见错误",content:"SELECT 里出现的非聚合字段必须都在 GROUP BY 里，否则 SQLite 无法确定每组取哪一行的值，会报错或返回不确定结果。"}]}],codeExample:`import sqlite3

conn = sqlite3.connect(":memory:")
cur = conn.cursor()
cur.execute("CREATE TABLE sales (id INTEGER PRIMARY KEY, city TEXT, amount REAL)")
cur.executemany("INSERT INTO sales (city, amount) VALUES (?, ?)",
                [("上海", 300), ("上海", 500), ("北京", 200), ("北京", 400), ("北京", 600)])

for row in cur.execute("SELECT city, SUM(amount) FROM sales GROUP BY city"):
    print(f"{row[0]} 总销售额={row[1]}")
conn.close()`,takeaways:["ORDER BY 字段 DESC 降序，ASC 升序，LIMIT n 取前 n 条","COUNT / SUM / AVG / MAX / MIN 把多行聚合成一个值","GROUP BY 按字段分组，聚合函数对每组分别计算","AVG 等浮点结果打印时用 :.2f 控制小数位"],tips:["「全班前三名」就是 ORDER BY score DESC LIMIT 3。","GROUP BY 的字段要出现在 SELECT 里，否则不知道哪行对应哪组。"]}},{id:"db_param",title:"参数化查询",stage:"数据库 > 进阶查询",summary:"永远用 ? 占位符拼接查询参数，不要用字符串拼接，否则会有 SQL 注入风险。",content:{overview:"前面所有例子都用 ? 做占位符，这里专门讲为什么。如果把用户输入直接拼进 SQL 字符串，既会因为引号问题报错，还可能被恶意输入破坏数据库。参数化查询是必须养成的安全习惯。",sections:[{heading:"错误示范：字符串拼接",text:`假设登录时要查用户名为张三的记录。如果直接把用户名拼进 SQL，带引号的恶意输入会改变整句 SQL 的结构。

这种写法看起来能运行，但有两个问题：
1. 名字里带单引号（如 O'Neil）会直接让 SQL 语法报错。
2. 恶意输入可以改变 SQL 结构，这就是 SQL 注入。
注意：这段只是用来展示错误写法，不要照着用。`,code:`# 错误示范！不要这样写
name = "小林"
# 把字符串直接拼进 SQL，遇到引号或恶意输入就会出问题
sql = "SELECT * FROM students WHERE name = '" + name + "'"
print("拼接出的 SQL:", sql)`,callouts:[{variant:"error",label:"常见错误",content:"字符串拼接 SQL 是典型安全漏洞：恶意输入如 ' OR '1'='1 能绕过条件查到全表数据，这就是 SQL 注入。"}]},{heading:"正确写法：? 占位符",text:"正确做法是 SQL 里写 ?，再把参数作为元组传给 execute 的第二个参数。`sqlite3` 会自动处理引号和转义，既安全又不会报错。",code:`import sqlite3

conn = sqlite3.connect(":memory:")
cur = conn.cursor()
cur.execute("CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT, score REAL)")
cur.executemany("INSERT INTO students (name, score) VALUES (?, ?)",
                [("小林", 88.5), ("小陈", 92.0)])

# 正确：用 ? 占位符，参数作为元组传入
keyword = "小林"
cur.execute("SELECT name, score FROM students WHERE name = ?", (keyword,))
print(cur.fetchone())
conn.close()`,notes:"参数只有一个时也要写成元组 `(keyword,)`，末尾的逗号不能少，否则它只是个普通字符串而不是元组。",callouts:[{variant:"error",label:"注意事项",content:"单参数必须写成 `(value,)` 带尾逗号的元组，否则 `(value)` 只是被括号包裹的普通值，execute 会报错。"}]}],codeExample:`import sqlite3

conn = sqlite3.connect(":memory:")
cur = conn.cursor()
cur.execute("CREATE TABLE books (id INTEGER PRIMARY KEY, title TEXT, price REAL)")
cur.executemany("INSERT INTO books (title, price) VALUES (?, ?)",
                [("西游", 45), ("三国", 60)])

limit_price = 50
cur.execute("SELECT title, price FROM books WHERE price < ?", (limit_price,))
for row in cur.fetchall():
    print(row[0], row[1])
conn.close()`,takeaways:["禁止用字符串拼接或 `f-string` 把变量拼进 SQL","正确做法是 SQL 里写 ?，参数作为元组传给 execute 第二参数","单参数也要写成 `(value,)` 带尾逗号的元组","参数化查询同时解决引号报错和 SQL 注入风险"],tips:["只要 SQL 里出现了来自变量的值，就一律用占位符，不要为省事拼接。","executemany 也是同样的占位符写法，批量插入更安全。"]}},{id:"db_transaction",title:"事务与提交",stage:"数据库 > 进阶查询",summary:"事务把多条改动绑成一个整体：要么全部成功，要么全部回滚，避免数据改一半。",content:{overview:"银行转账时，从 A 扣钱和给 B 加钱必须同时成功或同时失败，不能出现「A 扣了钱、B 没收到」的中间状态。事务（Transaction）就是用来保证这种「要么全做、要么全不做」的机制。",sections:[{heading:"commit 与 rollback",text:"事务保证一组操作要么全部成功，要么全部撤销。例如转账时先扣款、再加款，如果中途失败，回滚后两边金额都保持原样。\n\n`sqlite3` 默认开启事务：执行的 INSERT / UPDATE / DELETE 都先存在内存里，直到调用 `commit()` 才真正写入。\n• `commit()`：确认全部修改，写入数据库。\n• `rollback()`：撤销本次事务里的所有修改。\n如果中途出错，就 rollback，避免数据停留在改了一半的状态。",code:`import sqlite3

conn = sqlite3.connect(":memory:")
cur = conn.cursor()
cur.execute("CREATE TABLE accounts (id INTEGER PRIMARY KEY, name TEXT, balance REAL)")
cur.executemany("INSERT INTO accounts (name, balance) VALUES (?, ?)",
                [("A", 100), ("B", 100)])

# 模拟转账：A 转出 30，B 收入 30
cur.execute("UPDATE accounts SET balance = balance - 30 WHERE name = 'A'")
cur.execute("UPDATE accounts SET balance = balance + 30 WHERE name = 'B'")
conn.commit()  # 两笔都成功才提交

for row in cur.execute("SELECT name, balance FROM accounts"):
    print(row[0], row[1])
conn.close()`,callouts:[{variant:"primary",label:"核心概念",content:"事务保证多条写操作要么全部生效要么全部撤销，转账、库存扣减等场景必须用事务，避免数据停在改了一半的中间状态。"}]},{heading:"出错时回滚",text:"用 `try` / `except` 包住多步修改：正常就 commit，异常就 rollback。下面故意让第二步出错，观察回滚后 A 的余额没有变化。",code:`import sqlite3

conn = sqlite3.connect(":memory:")
cur = conn.cursor()
cur.execute("CREATE TABLE accounts (id INTEGER PRIMARY KEY, name TEXT, balance REAL)")
cur.execute("INSERT INTO accounts (name, balance) VALUES ('A', 100)")
conn.commit()   # 先把初始数据提交

try:
    cur.execute("UPDATE accounts SET balance = balance - 30 WHERE name = 'A'")
    raise ValueError("模拟中途出错")   # 故意制造异常
    conn.commit()
except ValueError:
    conn.rollback()   # 撤销上面那步扣款，A 仍为 100
    print("出错，已回滚")

print("A 余额:", cur.execute("SELECT balance FROM accounts WHERE name='A'").fetchone()[0])
conn.close()`,notes:"这段代码里 `raise` 是故意写的，用来演示回滚；真实程序里异常来自网络错误、数据非法等不可预知的情况。",callouts:[{variant:"tertiary",label:"最佳实践",content:"多步写操作用 `try/except` 包裹：正常 commit、异常 rollback，这是事务的标准用法，能保证出错时数据不被污染。"}]}],codeExample:`import sqlite3

conn = sqlite3.connect(":memory:")
cur = conn.cursor()
cur.execute("CREATE TABLE wallet (id INTEGER PRIMARY KEY, owner TEXT, money REAL)")
cur.executemany("INSERT INTO wallet (owner, money) VALUES (?, ?)",
                [("甲", 200), ("乙", 50)])

# 甲给乙转 100，两步一起提交
cur.execute("UPDATE wallet SET money = money - 100 WHERE owner = '甲'")
cur.execute("UPDATE wallet SET money = money + 100 WHERE owner = '乙'")
conn.commit()

for row in cur.execute("SELECT owner, money FROM wallet"):
    print(row[0], row[1])
conn.close()`,takeaways:["事务把多条写操作绑成一个整体，要么全成功要么全撤销","`commit()` 提交生效，`rollback()` 撤销本次事务","多步修改用 `try/except` 包裹，异常时 rollback","银行转账这类场景必须用事务保证一致性"],tips:["一个连接默认一个事务，commit 之后下一条写操作会开启新事务。","练习时用 :memory: 库，rollback 后数据不会真的改动，放心试。"]}},{id:"db_reference",title:"SQL 常用语句速查",stage:"数据库 > 进阶查询 > 速查",kind:"reference",summary:"把最常用的 SQL 语句和聚合函数列成表，写代码时翻一翻。",content:{overview:"这一页是查阅手册，把前面学过的 SQL 语句按用途整理成表，写代码时忘了语法可以直接来查。不需要背，混个眼熟即可。",sections:[{text:"按用途分类的常用 SQL 语句：",table:{headers:["用途","语句模板","说明"],rows:[["建表","`CREATE TABLE 表 (id INTEGER PRIMARY KEY, 字段 TEXT)`","定义表结构，主键自增"],["插入","`INSERT INTO 表 (字段) VALUES (?, ?)`","? 为占位符，参数按元组传入"],["查全部","`SELECT * FROM 表`","读取所有列所有行"],["查指定列","`SELECT 字段1, 字段2 FROM 表`","只取需要的列"],["条件筛选","`SELECT * FROM 表 WHERE 字段 > 值`","支持 = > < >= <= != AND OR"],["模糊匹配","`SELECT * FROM 表 WHERE 字段 LIKE '张%'`","% 匹配任意若干字符"],["排序","`SELECT * FROM 表 ORDER BY 字段 DESC`","DESC 降序，ASC 升序"],["取前几条","`SELECT * FROM 表 ORDER BY 字段 DESC LIMIT 3`","常配排序取 Top N"],["改数据","`UPDATE 表 SET 字段 = 值 WHERE 条件`","务必带 WHERE"],["删数据","`DELETE FROM 表 WHERE 条件`","务必带 WHERE"],["计数","`SELECT COUNT(*) FROM 表`","统计行数"],["求和/平均","`SELECT SUM(字段), AVG(字段) FROM 表`","聚合函数"],["最值","`SELECT MAX(字段), MIN(字段) FROM 表`","最大、最小值"],["分组","`SELECT 字段, COUNT(*) FROM 表 GROUP BY 字段`","分组后聚合"],["提交","`conn.commit()`","写入才真正落盘"],["回滚","`conn.rollback()`","撤销本次事务"]]}},{text:'Python 侧常用操作：`sqlite3.connect(":memory:")` 建临时库；`conn.cursor()` 拿游标；`cur.execute(sql, 参数元组)` 执行；`cur.fetchone()` 取一行，`cur.fetchall()` 取全部。'}]}}]},yv=[gv,vv],bv={id:"sp_stage1",title:"用 pandas 处理数据",icon:"table_chart",topics:[{id:"sp_what",title:"什么是爬虫和数据分析",stage:"爬虫和数据分析 > pandas 入门",summary:"爬虫负责从网上收集数据，数据分析负责把一堆数字变成结论。先看全貌再动手。",content:{overview:"「爬虫和数据分析」其实是两件事：爬虫（Web Spider）自动从网页上收集数据，数据分析（Data Analysis）把收集来的杂乱数据清洗、统计，最后变成能看懂的图表和结论。先建立整体认识，知道数据是怎么从网页变成结论的。",sections:[{heading:"数据分析的完整流程",text:`以全市 20 家奶茶店的价格排名为例：手动逐家打开网页记录价格耗时且容易出错，爬虫可以自动抓取价格表格；数据分析则对抓取到的价格排序、求平均、绘制柱状图，从而看出哪家最贵。

一条典型的数据分析链路是：
1. 获取数据：从网页抓取、从 CSV 文件读取，或直接录入。
2. 清洗数据：去掉缺失值、统一格式、修正错误。
3. 分析统计：排序、筛选、分组、求平均与汇总。
4. 可视化：用图表呈现结果。
本系列先学第 3 步——用 \`pandas\` 做统计，这也是最核心的部分。`,callouts:[{variant:"primary",label:"核心概念",content:"清洗往往占数据分析 60% 以上的时间，别只盯着统计和画图；数据不干净，结论就是错的。"}],table:{headers:["环节","做什么","常用工具"],rows:[["获取数据","从网页或文件拿到原始数据","requests、BeautifulSoup、`pandas.read_csv`"],["清洗数据","处理缺失、错误、格式不一的数据","pandas"],["统计分析","筛选、分组、聚合、排序","pandas、numpy"],["可视化","把数据画成图","matplotlib"]]}},{heading:"为什么用 pandas",text:"`pandas` 是 Python 做数据分析最常用的库，它把数据组织成类似 Excel 的表格（`DataFrame`），「按城市分组算平均」这类操作不需要手写多层循环。`pandas` 是第三方库，首次运行会提示安装。",code:`import pandas as pd

# 用一个字典快速造一张小表，看看 pandas 长什么样
df = pd.DataFrame({
    "姓名": ["小林", "小陈", "小王"],
    "成绩": [88, 92, 75]
})
print(df)`,callouts:[{variant:"tertiary",label:"小技巧",content:'`DataFrame` 打印时最左列是索引（0,1,2…），不是数据；想用自己的列做索引可用 `df.set_index("列名")`。'}]}],codeExample:`import pandas as pd

df = pd.DataFrame({
    "水果": ["苹果", "香蕉", "橙子"],
    "价格": [5.5, 3.0, 4.2]
})
print(df)
print("平均价格:", df["价格"].mean())`,takeaways:["爬虫自动从网页收集数据，数据分析把数据变成结论","分析流程：获取 → 清洗 → 统计 → 可视化","`pandas` 用 `DataFrame` 表格组织数据，比手写循环简洁得多","`pandas` 是第三方库，首次运行会提示安装"],tips:["不要一上来就追求写爬虫，先把 `pandas` 统计练熟，哪怕数据是自己录入的也很有价值。","`pandas` 输出的表格默认带行号（最左侧的 0、1、2），那是索引，不是数据本身。"]}},{id:"sp_series",title:"Series：一维数据",stage:"爬虫和数据分析 > pandas 入门",summary:"`Series` 是带标签的一列数据，相当于 Excel 里的一列，能用平均值、求和等方法统计。",content:{overview:"`pandas` 有两个核心结构：`Series`（一列）和 `DataFrame`（一张表）。先从 `Series` 学起：它是一列带名称和索引的数据，结构类似 Excel 的单列，但自带统计方法。",sections:[{heading:"创建 Series",text:"Excel 里的一列「成绩」：88、92、75。`Series` 就是这一列，除了保存数值，还能直接计算平均分、最高分，或筛选大于 80 的值，不需要手写循环。\n\n用 `pd.Series(列表)` 创建一列数据，可用 name 参数给这一列起名。每个值左边会自动带上编号（索引），从 0 开始。",code:`import pandas as pd

scores = pd.Series([88, 92, 75, 81], name="成绩")
print(scores)`,callouts:[{variant:"primary",label:"核心概念",content:"`Series` 的索引不等于数据：它是每个值的标签，默认从 0 递增，也可以手动指定，用于按标签定位。"}]},{heading:"常用统计方法",text:"`Series` 自带很多统计方法，直接点出来用：\n• `.mean()` 平均值、`.sum()` 求和\n• `.max()` / `.min()` 最大最小值\n• `.count()` 个数、`.median()` 中位数",code:`import pandas as pd

scores = pd.Series([88, 92, 75, 81], name="成绩")
print("个数:", scores.count())
print("总分:", scores.sum())
print("平均分:", scores.mean())
print("最高分:", scores.max())`,callouts:[{variant:"tertiary",label:"小技巧",content:"`.describe()` 一行输出计数、均值、标准差、最小最大值和分位数，快速摸清一列数据的分布。"}]},{heading:"按条件筛选",text:"把一个判断条件放进方括号，就能筛出满足条件的值。比如 `scores[scores > 80]` 表示「只保留大于 80 的成绩」。",code:`import pandas as pd

scores = pd.Series([88, 92, 75, 81], name="成绩")
print("大于 80 的成绩：")
print(scores[scores > 80])`,callouts:[{variant:"error",label:"注意",content:"布尔筛选返回的是新 `Series`，不会修改原数据；要保存结果需赋值给变量。"}]}],codeExample:`import pandas as pd

prices = pd.Series([5.5, 3.0, 4.2, 6.8], name="价格")
print("平均价格:", prices.mean())
print("最贵:", prices.max())
print("4 元以上：")
print(prices[prices > 4])`,takeaways:["`Series` 是一维带标签的数据列，类似 Excel 的一列","`pd.Series(列表, name=)` 创建","`mean/sum/max/min/count/median` 等方法直接做统计","`series[series > 值]` 按条件筛选数据"],tips:["打印 `Series` 时最左侧的 0、1、2 是索引，不是数据。",'统计方法返回的是数字，直接放进 `print(f"...")` 里格式化即可。']}},{id:"sp_dataframe",title:"DataFrame：二维表格",stage:"爬虫和数据分析 > pandas 入门",summary:"`DataFrame` 是一张完整的表，由多列 `Series` 组成，是 `pandas` 最常用的数据结构。",content:{overview:"`Series` 是一列，`DataFrame` 就是一整张表：每列有名字，每行有索引。它对应 Excel 里的一个工作表，是 `pandas` 真正处理业务数据的主力。",sections:[{heading:"创建 DataFrame",text:"Excel 一张表：表头是姓名、年龄、成绩，下面三行数据。`DataFrame` 就是这张表，可以用代码按成绩排序，不需要手动拖动。\n\n用 `pd.DataFrame(字典)` 创建：字典的每个 `key` 是列名，对应的列表是这一列的数据。各列长度要一致。",code:`import pandas as pd

df = pd.DataFrame({
    "姓名": ["小林", "小陈", "小王"],
    "年龄": [16, 17, 16],
    "成绩": [88, 92, 75]
})
print(df)`,callouts:[{variant:"error",label:"常见错误",content:"各列长度必须一致，否则会报 `ValueError`；数据缺失时用 `None` 或 `numpy.nan` 占位，不要靠截断对齐。"}]},{heading:"查看基本信息",text:'拿到一张表先了解它：\n• `df.head(n)` 看前 n 行\n• `df.shape` 看几行几列（返回 (行数, 列数)）\n• `df.columns` 看所有列名\n• `df["列名"]` 取出某一列（得到一个 `Series`）',code:`import pandas as pd

df = pd.DataFrame({
    "姓名": ["小林", "小陈", "小王"],
    "年龄": [16, 17, 16],
    "成绩": [88, 92, 75]
})
print("表格尺寸(行,列):", df.shape)
print("列名:", list(df.columns))
print("成绩这一列的平均:", df["成绩"].mean())`,callouts:[{variant:"tertiary",label:"最佳实践",content:"拿到陌生数据先 `df.info()` 看每列类型和非空数量，能快速发现哪些列有缺失值、类型是否正确。"}]},{heading:"选择列与排序",text:'`df.sort_values("列名")` 按某列排序，默认升序，加 `ascending=False` 变降序。',code:`import pandas as pd

df = pd.DataFrame({
    "姓名": ["小林", "小陈", "小王"],
    "成绩": [88, 92, 75]
})
print("按成绩从高到低：")
print(df.sort_values("成绩", ascending=False))`,callouts:[{variant:"tertiary",label:"小技巧",content:"`sort_values` 默认返回新表不改原表；想原地排序加 `inplace=True`，或重新赋值 `df = df.sort_values(...)`。"}]}],codeExample:`import pandas as pd

df = pd.DataFrame({
    "城市": ["上海", "北京", "广州"],
    "销售额": [300, 450, 260]
})
print("共", df.shape[0], "个城市")
print("平均销售额:", df["销售额"].mean())
print(df.sort_values("销售额", ascending=False))`,takeaways:["`DataFrame` 是二维表格，对应 Excel 的一个工作表",'`pd.DataFrame({"列名": 列表})` 创建，各列长度一致','`df.shape` 查看行列数，`df["列名"]` 取出一列 `Series`','`df.sort_values("列", ascending=False)` 按列降序'],tips:["新拿到一张表，先用 `df.shape` 和 `df.head()` 看一眼结构，再动手分析。",'列名建议用英文或短中文，选择列时直接写 `df["列名"]`。']}},{id:"sp_filter",title:"筛选数据",stage:"爬虫和数据分析 > pandas 入门",summary:"用条件表达式筛选行，多条件用 & 和 | 组合，比写循环清晰得多。",content:{overview:"分析数据时经常只要一部分行：只要成绩大于 80 的、只要某城市的。`pandas` 用条件表达式直接筛行，不用写 `for` 循环和 `if` 判断。",sections:[{heading:"单条件筛选",text:'老师在成绩表里圈出所有 80 分以上的同学。`pandas` 的做法是给出一个条件「成绩 > 80」，它自动把符合的行挑出来。\n\n把条件写在方括号里：`df[df["成绩"] > 80]`。条件会逐行判断，只保留 `True` 的行。',code:`import pandas as pd

df = pd.DataFrame({
    "姓名": ["小林", "小陈", "小王", "小赵"],
    "成绩": [88, 92, 75, 81]
})
print(df[df["成绩"] > 80])`,callouts:[{variant:"primary",label:"核心概念",content:'`df["成绩"]` > 80 生成一列布尔值，`df[布尔列]` 只保留 `True` 的行；这就是布尔索引的原理。'}]},{heading:"多条件组合",text:`多个条件用 &（且）和 |（或）组合，每个条件要用圆括号包起来。
• & 表示同时满足
• | 表示满足其一`,code:`import pandas as pd

df = pd.DataFrame({
    "姓名": ["小林", "小陈", "小王", "小赵"],
    "城市": ["上海", "北京", "上海", "北京"],
    "成绩": [88, 92, 75, 81]
})
# 上海的、且成绩大于 80 的行
print(df[(df["城市"] == "上海") & (df["成绩"] > 80)])`,notes:"多条件时每个条件必须用圆括号 ( ) 包起来，否则会报错。",callouts:[{variant:"error",label:"常见错误",content:"用 `and/or` 代替 &/| 会报 `ValueError`；`pandas` 的布尔运算必须用 &、|、~，不能用 Python 的逻辑关键字。"}]}],codeExample:`import pandas as pd

df = pd.DataFrame({
    "商品": ["铅笔", "笔记本", "钢笔", "橡皮"],
    "价格": [2.0, 8.5, 15.0, 1.5]
})
print("10 元以下的商品：")
print(df[df["价格"] < 10])`,takeaways:['`df[df["列"] > 条件]` 直接筛选符合条件的行',"多条件用 &（且）、|（或），每个条件用圆括号包裹","筛选返回的还是一个 `DataFrame`，可以继续排序、统计","这比手写 `for` 循环加 `if` 判断清晰得多"],tips:["条件里判断相等用 `==`，不是 `=`。","筛选后想看结果就 `print` 整个 `DataFrame`，符合条件的行会显示出来。"]}},{id:"sp_groupby",title:"分组聚合",stage:"爬虫和数据分析 > pandas 入门",summary:"`groupby` 按某列分组，再对每组求平均、求和，一行完成「每个城市的平均销售额」。",content:{overview:"「每个城市的平均销售额是多少？」这种问题叫分组聚合：先按城市分组，再对每组的销售额求平均。`pandas` 的 `groupby` 一行代码就能完成，数据分析里用得最频繁的操作之一。",sections:[{heading:"groupby 基本用法",text:'全班同学按小组分成几堆，老师分别算每堆的平均分。`groupby("小组")` 就是先分组，再对每组应用 `mean()`。\n\n`df.groupby("列名")["统计列"].方法()` 的读法：先按某列分组，再对指定列做聚合。',code:`import pandas as pd

df = pd.DataFrame({
    "城市": ["上海", "上海", "北京", "北京", "北京"],
    "销售额": [300, 500, 200, 400, 600]
})
# 按城市分组，求每个城市的销售额总和
print(df.groupby("城市")["销售额"].sum())`,callouts:[{variant:"primary",label:"核心概念",content:"`groupby` 是「拆-算-合」三步：按键拆成若干组、每组独立聚合、再拼回一张表；理解这个模式，`pandas` 就算入门了。"}]},{heading:"分组求平均与计数",text:"同样的写法把方法换成 `mean()` 就是平均，换成 `count()` 就是每组有几行。",code:`import pandas as pd

df = pd.DataFrame({
    "城市": ["上海", "上海", "北京", "北京", "北京"],
    "销售额": [300, 500, 200, 400, 600]
})
print("每个城市平均销售额：")
print(df.groupby("城市")["销售额"].mean())
print("每个城市记录数：")
print(df.groupby("城市")["销售额"].count())`,callouts:[{variant:"tertiary",label:"小技巧",content:'想一次算多个指标用 `.agg(["mean", "sum", "count"])`，结果是一张多列汇总表，比逐个调用清晰。'}]}],codeExample:`import pandas as pd

df = pd.DataFrame({
    "班级": ["一班", "一班", "二班", "二班"],
    "成绩": [80, 90, 70, 85]
})
print("各班平均分：")
print(df.groupby("班级")["成绩"].mean())`,takeaways:['`groupby("列")` 先按该列把数据分成若干组',"再对目标列调用 `sum/mean/count/max` 做聚合","一行代码完成「每个城市/班级/类别的统计值」","这是数据分析里出现频率最高的操作之一"],tips:["`groupby` 的结果索引是分组列的值（城市名、班级名），最左侧那一列。",'想同时看好几个聚合指标，可换成 `.agg(["mean", "sum"])`。']}},{id:"sp_csv",title:"读取与保存 CSV",stage:"爬虫和数据分析 > pandas 入门",summary:"CSV 是最常见的表格交换格式，`pandas` 用 `read_csv` 和 `to_csv` 一行读写。",content:{overview:"CSV（逗号分隔值）是一种纯文本表格文件，Excel、网页导出的数据几乎都是它。`pandas` 能把 CSV 直接读成 `DataFrame`，也能把处理好的表存成 CSV。下面了解它的结构和读写方式。",sections:[{heading:"CSV 长什么样",text:`CSV 文件用纯文本存表格：第一行是表头，每行用逗号分隔各列。用记事本打开就能看到它长什么样，Excel 也能直接打开。

下面是一个 CSV 的内容，逗号分隔列，换行分隔行：`,code:`data = "姓名,年龄,成绩\\n小林,16,88\\n小陈,17,92\\n小王,16,75"
print(data)`,callouts:[{variant:"secondary",label:"补充说明",content:"CSV 的分隔符不一定是逗号，TSV 用制表符、有的用分号；`read_csv` 有 `sep` 参数可指定。"}]},{heading:"读取 CSV 文件",text:'`pandas` 用 `pd.read_csv("文件路径")` 把 CSV 读成 `DataFrame`。下面的例子把一份 CSV 写进临时文件，再读出来。',code:`import tempfile
from pathlib import Path
import pandas as pd

with tempfile.TemporaryDirectory() as tmp:
    path = Path(tmp) / "students.csv"
    path.write_text("姓名,年龄,成绩\\n小林,16,88\\n小陈,17,92\\n小王,16,75", encoding="utf-8")

    df = pd.read_csv(path)
    print(df)
    print("平均分:", df["成绩"].mean())`,callouts:[{variant:"error",label:"常见错误",content:'读取中文 CSV 报错时加 `encoding="utf-8"` 或 "gbk"；Windows 下 Excel 导出的文件常是 GBK 编码。'}]}],codeExample:`import tempfile
from pathlib import Path
import pandas as pd

with tempfile.TemporaryDirectory() as tmp:
    path = Path(tmp) / "sales.csv"
    path.write_text("城市,销售额\\n上海,300\\n北京,450\\n广州,260", encoding="utf-8")

    df = pd.read_csv(path)
    print(df)
    print("平均销售额:", df["销售额"].mean())`,takeaways:["CSV 是逗号分隔的纯文本表格，跨软件通用","`pd.read_csv(path)` 把 CSV 读成 `DataFrame`","`df.to_csv(path)` 把表格存成 CSV","读文件时注意编码，中文 CSV 常用 utf-8 或 gbk"],tips:["从网上下载的 CSV 常有表头缺失或编码问题，先用记事本打开看一眼内容。","保存时用 `index=False` 可以避免把行号写进 CSV。"]}}]},_v={id:"sp_stage2",title:"网络与网页基础",icon:"travel_explore",topics:[{id:"sp_http",title:"HTTP 请求与响应",stage:"爬虫和数据分析 > 网络与网页",summary:"浏览器和服务器之间一问一答：客户端发送请求，服务器返回响应。爬虫就是自动完成这件事。",content:{overview:"打开网页时，浏览器向服务器发送一个请求（Request），服务器处理后返回一个响应（Response）。爬虫的原理就在这个「一问一答」上：用程序代替浏览器自动发送请求、接收返回内容。",sections:[{heading:"请求里有什么",text:`HTTP 请求由请求方法、URL 和请求头等部分组成。

一个 HTTP 请求主要包含：
• 请求方法：GET（获取数据，最常见）、POST（提交数据）。
• 网址 URL：要访问哪个页面。
• 请求头（Headers）：声明客户端身份、可接受的响应格式等信息。
爬虫发出的请求和浏览器几乎一样，只是用代码自动完成。`,callouts:[{variant:"primary",label:"核心概念",content:"爬虫和浏览器发的是同一种请求，区别只在频率和目的；服务器分不清对方是人是程序，所以才需要反爬机制。"}],table:{headers:["组成部分","作用","示例"],rows:[["请求方法","告诉服务器要做什么","GET 获取页面，POST 提交表单"],["URL","要访问的地址","https://example.com/users"],["请求头","声明身份与格式","User-Agent 标识浏览器"],["响应状态码","表示成功与否","200 成功，404 页面不存在，403 被拒绝"]]}},{heading:"发起一次真实请求",text:"`requests.get(url)` 发出 GET 请求，返回的响应对象带状态码、响应头和正文。下面的例子请求 GitHub 的公开接口，返回一句纯文本。",code:`import requests

resp = requests.get("https://api.github.com/zen", timeout=10)
print("状态码:", resp.status_code)
print("内容类型:", resp.headers["Content-Type"])
print("响应内容:", resp.text)`,callouts:[{variant:"secondary",label:"补充说明",content:"真实响应远不止这些字段，还含响应头、编码、cookies 等；`requests` 把它们封装成 Response 对象，按属性读取。"}]},{heading:"常见状态码",text:`服务器返回的三位数字表示处理结果：
• 200：成功
• 404：要访问的页面不存在
• 403：没有权限（被网站拒绝）
• 500：服务器内部出错
爬虫遇到 403/404 就要处理，不能盲目继续抓。`,code:`import requests

for url in ("https://api.github.com/zen", "https://api.github.com/no-such-path"):
    resp = requests.get(url, timeout=10)
    print(resp.status_code, url)`,callouts:[{variant:"error",label:"常见错误",content:"遇到 403 多半是被反爬识别，试试加 User-Agent 伪装成浏览器；遇到 404 说明网址或路径变了，别重试。"}]}],codeExample:`import requests

resp = requests.get("https://api.github.com/zen", timeout=10)
print("状态:", resp.status_code)
print("内容:", resp.text)`,takeaways:["HTTP 是请求-响应模式：客户端发请求，服务器返回响应","请求含方法（`GET/POST`）、URL、请求头","响应含状态码和内容体","200 成功、404 页面不存在、403 无权限、500 服务器错误"],tips:["`requests` 需要联网，首次运行会提示安装。","写爬虫时先打印状态码，确认是 200 再解析内容。"]}},{id:"sp_html",title:"网页的 HTML 结构",stage:"爬虫和数据分析 > 网络与网页",summary:"网页内容写在 HTML 标签里，爬虫要做的就是从这些标签中把数据挑出来。",content:{overview:"浏览器显示的网页，本质是一份用 HTML 标签组织的纯文本。标题在 <h1> 标签里、表格在 <table> 里、链接在 <a> 里。爬虫的第二步，就是下载 HTML 后从中提取需要的数据。",sections:[{heading:"常用 HTML 标签",text:`HTML 用标签组织内容：标题在 <h1> 里、正文在 <p> 里、表格在 <table> 里。爬虫需要按标签定位并提取文字。

不需要记住所有标签，掌握几个高频标签即可：`,callouts:[{variant:"tertiary",label:"小技巧",content:"浏览器里按 F12 打开开发者工具，Elements 面板能直接在页面上点选元素并高亮对应标签，比看源代码快得多。"}],table:{headers:["标签","含义","示例内容"],rows:[["<h1>~<h6>","各级标题","<h1>奶茶价格榜</h1>"],["<p>","段落正文","<p>苹果 5 元</p>"],['`<a href="">`',"链接",'`<a href="/shop">进店</a>`'],["<table>","表格","内含 <tr> 行、<td> 单元格"],["<div>","区块容器","用来划分页面区域"],["<ul>/<li>","无序列表/列表项","<li>苹果</li>"]]}},{heading:"一段真实网页长这样",text:"下面是一段简化的 HTML，注意数据「苹果 5 元」就藏在 <td> 标签之间：",code:`html = """
<table>
  <tr><td>苹果</td><td>5</td></tr>
  <tr><td>香蕉</td><td>3</td></tr>
</table>
"""
# 数一下里面有几个 <tr>（即几行数据）
print("数据行数:", html.count("<tr>"))
print("文本内容预览:")
print(html.strip())`,callouts:[{variant:"secondary",label:"补充说明",content:"真实网页的标签会多层嵌套，还有 `class`、`id` 等属性；靠字符串 `count` 只能数最外层，复杂结构要用解析库。"}]}],codeExample:`html = "<ul><li>铅笔</li><li>笔记本</li><li>钢笔</li></ul>"
print("列表项数量:", html.count("<li>"))
print("HTML 原文:")
print(html)`,takeaways:["网页本质是 HTML 标签构成的纯文本","常见标签：h1 标题、p 段落、a 链接、`table/tr/td` 表格、li 列表项","爬虫下载 HTML 后要从中定位并提取目标数据","BeautifulSoup 是常用的 HTML 解析库"],tips:["在浏览器网页上右键选「查看网页源代码」就能看到原始 HTML。","不用背全部标签，认识高频的几个即可，解析时查文档。"]}},{id:"sp_requests",title:"用 requests 抓取网页",stage:"爬虫和数据分析 > 网络与网页",summary:"`requests` 是 Python 最常用的网页抓取库，三行代码就能拿到网页内容。",content:{overview:"上一节已经用 `requests` 发过真实请求。它把发请求、收响应简化成几行代码：`resp.status_code` 是状态码，`resp.text` 是正文，`resp.json()` 直接把 JSON 响应转成字典。",sections:[{heading:"基本用法",text:"`requests.get()` 向指定 URL 发送 GET 请求，并返回服务器响应。拿到 `resp.text` 后可以交给 BeautifulSoup 解析。",code:`import requests

resp = requests.get("https://api.github.com/zen", timeout=10)
print(resp.status_code)
print(resp.text[:200])`,callouts:[{variant:"error",label:"注意",content:'`resp.text` 的编码由 `requests` 自动猜测，中文网页可能乱码；遇到时手动设 `resp.encoding = "utf-8"` 再取 `text`。'}]},{heading:"常用参数",text:`实际抓取时常用：
• params：URL 后面的查询参数，如搜索关键词。
• headers：伪装请求头，带上浏览器标识。
• timeout：超时秒数，避免一直干等。
抓到内容后要判断状态码是 200 再继续。`,callouts:[{variant:"tertiary",label:"最佳实践",content:"不带 User-Agent 的请求很容易被拒，复制一段真实浏览器的 UA 字符串放进 headers 即可绕过基础反爬。"}],table:{headers:["操作","写法","作用"],rows:[["GET 请求","`requests.get(url)`","获取网页内容"],["带参数",'`requests.get(url, params={"q":"python"})`',"在 URL 后附加查询参数"],["请求头",'`requests.get(url, headers={"User-Agent":"..."})`',"标识客户端身份"],["超时","`requests.get(url, timeout=10)`","超过 10 秒报错，避免卡死"],["查看内容","`resp.text`","拿到 HTML 文本"],["JSON 接口","`resp.json()`","把返回的 JSON 转成字典"]]}}],codeExample:`import requests

resp = requests.get("https://api.github.com/zen", timeout=10)
print("状态码:", resp.status_code)
print("内容长度:", len(resp.text))`,takeaways:["`requests.get(url)` 发送 GET 请求并拿回响应","`resp.status_code` 判断成功与否，`resp.text` 是正文","`params/headers/timeout` 是常用参数","`resp.json()` 把 JSON 响应直接转成字典"],tips:["请求一定加 timeout，否则网络出问题时程序会无限等待。","公开接口通常不需要登录；需要令牌的接口加 `Authorization` 请求头。"]}},{id:"sp_parse",title:"从网页中提取数据",stage:"爬虫和数据分析 > 网络与网页",summary:"拿到 HTML 后用选择器定位标签、提取文字，常用 BeautifulSoup。",content:{overview:"抓到网页 HTML 后，下一步是从一大堆标签里挑出想要的数据。手工用字符串查找很麻烦，常用 BeautifulSoup 这类库定位元素。这一节用一段 HTML 字符串练习提取。",sections:[{heading:"提取思路",text:`面对一整页 HTML，提取数据通常分三步：定位目标标签、遍历标签取出文字、整理成结构化数据。

具体步骤：
1. 把 HTML 文本交给解析器（BeautifulSoup）。
2. 用选择器找到目标标签（如所有 <tr>）。
3. 遍历取出每个标签的文字，拼成列表或字典。`,code:`from bs4 import BeautifulSoup

html = "<tr><td>苹果</td><td>5</td></tr><tr><td>香蕉</td><td>3</td></tr>"
soup = BeautifulSoup(html, "html.parser")

for tr in soup.find_all("tr"):
    print([td.get_text() for td in tr.find_all("td")])`,callouts:[{variant:"primary",label:"核心概念",content:"提取三步走：解析 HTML → 定位目标标签 → 遍历取文字；换什么库思路都一样。"}]},{heading:"按 class 与 id 定位",text:'真实网页的标签会带 `class`、`id` 属性，按属性定位比按标签名精准。`find_all("div", class_="item")` 找同类元素，`find(id="main")` 找唯一元素。',code:`from bs4 import BeautifulSoup

html = """
<div class="item" id="first"><h2>苹果</h2><span class="price">5</span></div>
<div class="item"><h2>香蕉</h2><span class="price">3</span></div>
"""
soup = BeautifulSoup(html, "html.parser")

print("标题:", soup.find(id="first").h2.get_text())
for item in soup.find_all("div", class_="item"):
    print(item.h2.get_text(), item.span.get_text())`,callouts:[{variant:"tertiary",label:"小技巧",content:'按 `class` 定位用 `soup.find_all("div", class_="item")`；按 `id` 用 `soup.find(id="main")`，比纯标签名精准得多。'}]}],codeExample:`from bs4 import BeautifulSoup

html = "<li>铅笔</li><li>笔记本</li><li>钢笔</li>"
soup = BeautifulSoup(html, "html.parser")
items = [li.get_text() for li in soup.find_all("li")]

print("共", len(items), "项:")
for item in items:
    print(item)`,takeaways:["提取数据：解析 HTML → 定位目标标签 → 遍历取文字",'BeautifulSoup 的 `find_all("标签")` 找到所有指定标签',"每个标签的 `.get_text()` 取出其中的纯文字","按 `class` / `id` 定位比纯标签名更精准"],tips:["标签嵌套复杂时用 BeautifulSoup，不要用手写字符串切割。","提取后的数据往往还要清洗：去空格、转数字、处理缺失。"]}},{id:"sp_ethics",title:"爬虫礼貌与合规",stage:"爬虫和数据分析 > 网络与网页",summary:"爬虫不能想抓就抓：要尊重网站负担、遵守规则，否则可能违法或被封。",content:{overview:"写爬虫不只是技术问题。请求太频繁会把对方服务器搞垮，抓取受保护的数据可能违法。下面讲爬虫的底线，做一个「有礼貌」的爬虫。",sections:[{heading:"几条基本底线",text:`抓取公开数据也需要遵守基本规则：控制速度、遵守网站约定、不碰隐私数据。

1. 控制频率：两次请求之间 sleep 一会儿，别并发几十个请求把服务器压垮。
2. 遵守 robots 协议：网站根目录的 \`robots.txt\` 会说明哪些路径不允许抓取。
3. 不碰隐私数据：个人手机号、身份证、住址等不能抓。
4. 不绕过登录和付费：需要登录或付费才能看的内容，不要用技术手段绕过。
5. 注明来源：公开发布抓取的数据时说明出处。`,callouts:[{variant:"error",label:"注意事项",content:"抓取个人手机号、身份证、住址等可能触犯《个人信息保护法》；即便数据公开可见，批量抓取个人信息仍属违法。"}],table:{headers:["做法","是否合适","原因"],rows:[["每秒请求一次并加间隔","合适","不给服务器造成压力"],["一秒发 100 个请求","不合适","可能压垮对方服务"],["抓取公开商品价格做分析","一般合适","公开信息、非个人隐私"],["抓取用户手机号通讯录","违法","侵犯个人信息"],["绕过付费墙看文章","不合适","违反服务条款"]]}}],codeExample:`import time
import requests

urls = [
    "https://api.github.com/zen",
    "https://api.github.com/repos/python/cpython",
    "https://api.github.com/repos/python/cpython/languages",
]
for url in urls:
    resp = requests.get(url, timeout=10)
    print(resp.status_code, url)
    time.sleep(1)   # 每次请求后等 1 秒，减轻服务器压力`,takeaways:["控制请求频率，两次之间加延时，别压垮服务器","遵守网站 `robots.txt` 的抓取约定","不抓取个人隐私数据，不绕过登录和付费墙","公开发布数据时注明来源"],tips:["`time.sleep(1)` 是最简单的礼貌做法，实际可根据网站承受力调整。","拿不准能不能抓时，优先看网站的服务条款和 `robots.txt`。"]}}]},xv=[bv,_v],wv={id:"web_stage1",title:"Web 与 HTTP 基础",icon:"language",topics:[{id:"web_what",title:"什么是 Web",stage:"Web > Web 基础",summary:"Web 就是浏览器和服务器之间通过 HTTP 交换数据的系统，理解一次访问发生了什么。",content:{overview:"浏览器是客户端，服务器存着网页和数据，两者通过 HTTP 协议一问一答。先建立整体图景，后面写后端、调接口会更容易理解。",sections:[{heading:"客户端与服务器",text:`浏览器每次打开网页都要向服务器请求内容，服务器只负责把数据发回来。

Web 的两端：
• 客户端（Client）：浏览器、手机 App，负责发起请求、展示界面。
• 服务器（Server）：24 小时在线的计算机，存着网页和数据，负责响应请求。
两端通过 HTTP（超文本传输协议）通信，约定好用什么格式发请求、怎么回响应。`,callouts:[{variant:"primary",label:"核心概念",content:"Web 的本质是请求-响应循环：客户端主动发起，服务器被动响应，角色不能互换。"}],table:{headers:["角色","角色名","做什么"],rows:[["浏览器 / App","客户端","发请求、渲染界面、接收数据"],["远方服务器","服务端","存数据、处理业务、返回结果"],["HTTP","通信协议","规定请求和响应的格式"]]}},{heading:"一次访问发生了什么",text:`在地址栏输入网址回车后：
1. 浏览器把网址翻译成服务器地址。
2. 向服务器发出 HTTP 请求。
3. 服务器找到对应资源，返回响应（网页 HTML 或数据）。
4. 浏览器把 HTML 渲染成页面。
后面学的「接口」就是服务器返回结构化数据（而非整页 HTML）给程序用。`,code:`# 一次请求与响应用两行文本表示
browser = "请求: GET /index.html"
server = "响应: 200 OK, 返回首页网页内容"

print("浏览器发出:", browser)
print("服务器返回:", server)`,callouts:[{variant:"secondary",label:"补充说明",content:"接口（API）是这一流程的变体：服务器返回结构化 JSON 而非整页 HTML，供程序直接读取。"}]}],codeExample:`request = "GET /users/profile"
response = "200 OK, 用户资料数据"
print("客户端发送:", request)
print("服务器返回:", response)`,takeaways:["Web 由客户端（浏览器）和服务器组成，通过 HTTP 通信","客户端发起请求，服务器返回响应","一次网页访问就是一次请求-响应循环","接口是服务器返回结构化数据给程序用的方式"],tips:["不用急着学写后端，先理解请求和响应长什么样更重要。","浏览器按 F12 打开开发者工具，在 Network 标签能看到每次请求。"]}},{id:"web_url",title:"看懂 URL",stage:"Web > Web 基础",summary:"网址由协议、域名、路径、参数组成，看懂它就知道浏览器在请求什么。",content:{overview:"URL（统一资源定位符）就是网址，比如 https://example.com/users?id=1。它有固定结构：协议、域名、路径、查询参数。会拆解 URL，就看懂浏览器到底在请求什么。",sections:[{heading:"URL 的组成部分",text:`URL 由协议、域名、路径和查询参数组成，各部分组合后指向唯一资源。

以 https://example.com/users?id=1&sort=name 为例：
• https：协议（http 是明文，https 是加密）。
• \`example.com\`：域名，服务器的名字。
• /users：路径，请求服务器上的哪个资源。
• \`?id=1&sort=name\`：查询参数，传给服务器的附加条件。`,callouts:[{variant:"error",label:"注意",content:"http 是明文传输，密码等敏感数据会暴露在网络上；https 才是加密传输，生产环境一律用 https。"}],table:{headers:["部分","示例","含义"],rows:[["协议","https://","数据传输方式，https 加密"],["域名","`example.com`","服务器地址"],["路径","/users","请求哪个资源"],["查询参数","?id=1&sort=name","附加条件，键值对用 & 连接"]]}},{heading:"拆解一个 URL",text:"Python 标准库 `urllib.parse` 能自动拆解 URL。下面这段代码把一个 URL 拆成各部分。",code:`from urllib.parse import urlparse, parse_qs

url = "https://example.com/users?id=1&sort=name"
parts = urlparse(url)
print("协议:", parts.scheme)
print("域名:", parts.netloc)
print("路径:", parts.path)
print("参数:", parts.query)`,callouts:[{variant:"tertiary",label:"小技巧",content:'想进一步把查询串拆成字典，用 `parse_qs(parts.query)`，会得到 `{"id": ["1"], "sort": ["name"]}`。'}]}],codeExample:`from urllib.parse import urlparse

url = "https://shop.com/products?category=book&page=2"
p = urlparse(url)
print("域名:", p.netloc)
print("路径:", p.path)
print("查询串:", p.query)`,takeaways:["URL 由协议、域名、路径、查询参数四部分组成","查询参数以 ? 开头，多个键值对用 & 连接","https 是加密传输，http 是明文","`urllib.parse.urlparse` 可自动拆解 URL"],tips:["浏览器地址栏里的内容就是 URL，试着拆解一个常去网站的网址。","参数 ?`id`=1 表示要 `id` 为 1 的资源，是最常见的查询方式。"]}},{id:"web_status",title:"HTTP 状态码",stage:"Web > Web 基础",summary:"三位数字表示请求成功还是出错：2xx 成功、3xx 跳转、4xx 客户端错、5xx 服务器错。",content:{overview:"每次响应都带一个三位数字的状态码，它是服务器返回的处理结果：200 表示成功，404 表示页面不存在，500 表示服务器内部出错。看懂状态码，遇到问题就能判断原因。",sections:[{heading:"状态码按开头数字分类",text:`状态码的第一位数字表示大类：
• 2xx：成功（200 最常见）。
• 3xx：重定向，页面搬走了。
• 4xx：客户端错误，请求本身有问题（404 不存在、403 无权限）。
• 5xx：服务器错误，问题出在服务器端（500 内部错误）。`,callouts:[{variant:"primary",label:"重点",content:"拿到响应先看状态码：2xx 才能解析数据，4xx 查自己的请求，5xx 等对方修复。"},{variant:"error",label:"注意事项",content:"别一遇到非 200 就抛异常，3xx 重定向、304 缓存命中都是正常情况。"}],table:{headers:["状态码","含义","常见原因"],rows:[["200 OK","成功","正常返回内容"],["301/302","永久/临时跳转","网址换了"],["400 Bad Request","请求格式错误","参数写错"],["403 Forbidden","拒绝访问","没有权限"],["404 Not Found","资源不存在","网址路径错了"],["500 Internal Error","服务器内部错误","服务端代码出错"],["503","服务暂不可用","服务器忙或维护中"]]}}],codeExample:`# 根据状态码给出提示
status = 404
if status == 200:
    print("请求成功")
elif status == 404:
    print("页面不存在，请检查网址")
elif status >= 500:
    print("服务器出错，请稍后再试")
else:
    print("请求异常，状态码:", status)`,takeaways:["状态码是服务器返回的三位数字回执","2xx 成功、3xx 跳转、4xx 客户端错误、5xx 服务器错误","404 资源不存在，403 无权限，500 服务器内部错误","程序应先判断状态码，成功了再解析返回数据"],tips:["看到 4xx 先检查自己的请求（网址、参数、登录）；看到 5xx 才是对方服务器的问题。","浏览器 F12 的 Network 面板能看到每个请求的状态码。"]}},{id:"web_headers",title:"请求头与常见头",stage:"Web > Web 基础",summary:"请求头是请求附带的说明信息，告诉服务器我是谁、能接受什么格式。",content:{overview:"请求除了网址和参数，还会带一组「请求头」（Headers），它是附加的说明信息：我是什么浏览器、能接受什么语言、是否带登录凭证。理解常见请求头，才能正确调用接口。",sections:[{heading:"常见请求头",text:`请求头携带客户端身份、数据格式和认证信息，服务器据此决定如何响应。

几个高频请求头：
• User-Agent：客户端标识（什么浏览器）。
• Content-Type：发送数据的格式（通常是 application/json）。
• Accept：希望服务器返回什么格式。
• Authorization：登录凭证（令牌），证明已登录。`,callouts:[{variant:"error",label:"常见错误",content:"令牌、API Key 等凭证绝不能硬编码进代码或提交到 Git，应放环境变量或配置文件。"}],table:{headers:["请求头","作用","示例值"],rows:[["User-Agent","标识客户端","Mozilla/5.0 (浏览器)"],["Content-Type","发送数据格式","application/json"],["Accept","期望返回格式","application/json"],["Authorization","登录凭证","Bearer 令牌字符串"]]}},{heading:"用字典表示请求头",text:"在 Python 里，请求头就是一个字典。下面组成一个带登录凭证的请求头。",code:`headers = {
    "User-Agent": "Python-learning/1.0",
    "Content-Type": "application/json",
    "Authorization": "Bearer my-token-123"
}

print("请求头字段数:", len(headers))
print("内容类型:", headers["Content-Type"])
print("是否带凭证:", "Authorization" in headers)`,callouts:[{variant:"tertiary",label:"最佳实践",content:"发送 JSON 数据时 Content-Type 必须设为 application/json，否则服务器可能无法正确解析请求体。"}]}],codeExample:`headers = {
    "Accept": "application/json",
    "User-Agent": "Python-learning/1.0"
}
print("接受格式:", headers["Accept"])
print("客户端标识:", headers["User-Agent"])`,takeaways:["请求头是请求附带的元信息，告诉服务器客户端情况","常用头：User-Agent、Content-Type、Accept、Authorization","需要登录的接口要在 Authorization 头带令牌","Python 中请求头用字典表示"],tips:["调用别人的 API 时，文档会说明需要哪些请求头。","不要把真实的登录令牌硬编码到公开代码里。"]}},{id:"web_json",title:"JSON 数据格式",stage:"Web > Web 基础",summary:"JSON 是 Web 上最常用的数据交换格式，结构与 Python 字典接近。",content:{overview:"服务器返回给程序的数据，绝大多数是 JSON 格式。它的结构与 Python 字典接近：用花括号包键值对，用方括号包列表。学会 JSON，就掌握了 Web 数据的通用格式。",sections:[{heading:"JSON 长什么样",text:'HTML 是给人看的网页排版，JSON 是给程序看的数据表格：结构清晰、机器好解析。接口返回的数据基本都是 JSON。\n\nJSON 的规则：\n• 对象用 `{}`，键值对用 "键": 值。\n• 数组用 []。\n• 字符串用双引号，数字直接写，`true/false/null` 对应 Python 的 `True/False/None`。\n注意：JSON 的键和字符串必须用双引号，不能用单引号。',code:`# 一段典型的 JSON 文本（注意全是双引号）
json_text = '{"name": "小林", "age": 16, "scores": [88, 92, 75]}'
print("原始 JSON 文本:")
print(json_text)`,callouts:[{variant:"error",label:"常见错误",content:"JSON 字符串和键只能用双引号，写成单引号会解析失败；这是从 Python 字典转 JSON 时最常见的错误。"}]},{heading:"JSON 和 Python 类型对照",text:"JSON 和 Python 数据类型几乎一一对应：",callouts:[{variant:"primary",label:"核心概念",content:"记住三对易错映射：`true`→`True`、`false`→`False`、`null`→`None`，首字母和大小写都不一样。"}],table:{headers:["JSON","Python","示例"],rows:[["对象 {}","字典 dict",'{"name": "小林"}'],["数组 []","列表 list","[1, 2, 3]"],["字符串","str",'"hello"'],["数字","int / float","42、3.14"],["true / false","True / False","true"],["null","None","null"]]}}],codeExample:`json_text = '{"city": "上海", "temperature": 26, "rainy": false}'
print("服务器返回的 JSON:")
print(json_text)`,takeaways:["JSON 是 Web 上最常用的数据交换格式","对象用 `{}`、数组用 []，键和字符串用双引号","JSON 的 `true/false/null` 对应 Python 的 `True/False/None`","接口返回的数据基本都是 JSON"],tips:["JSON 文本里不能有单引号包字符串，这是常见错误。","下一课学 `json` 模块，把 JSON 文本转成 Python 字典来用。"]}},{id:"web_rest",title:"REST API 概念",stage:"Web > Web 基础",summary:"API 是服务器给程序用的接口，REST 是一套常见的设计风格：用 URL 表示资源，用方法表示操作。",content:{overview:"API（应用程序接口）是服务器开放给程序调用的接口：程序请求一个网址，服务器返回 JSON 数据。REST 是目前最流行的 API 设计风格，它约定用 URL 表示资源、用 HTTP 方法表示操作。",sections:[{heading:"URL 表示资源，方法表示操作",text:`REST 通过 URL 和 HTTP 方法表达操作意图。

REST 的核心约定：
• URL 指向资源，如 /users 表示用户集合、/users/1 表示 1 号用户。
• HTTP 方法表示操作：GET 查、POST 增、PUT 改、DELETE 删。`,callouts:[{variant:"primary",label:"核心概念",content:"REST 的精髓是「动词+名词」：方法（`GET/POST`…）是动词，URL（/users/1）是名词，两者组合表达操作意图。"}],table:{headers:["请求","操作","含义"],rows:[["GET /users","查询","获取用户列表"],["GET /users/1","查询","获取 1 号用户"],["POST /users","新增","创建一个用户"],["PUT /users/1","修改","更新 1 号用户"],["DELETE /users/1","删除","删除 1 号用户"]]}}],codeExample:`import requests

resp = requests.get("https://api.github.com/zen", timeout=10)
print("GET /zen →", resp.status_code)
print("返回内容:", resp.text)`,takeaways:["API 是服务器开放给程序调用的接口，返回 JSON","REST 用 URL 表示资源（/users/1）","用 HTTP 方法表示操作：GET 查、POST 增、PUT 改、DELETE 删","看懂这套约定就能读懂大多数 API 文档"],tips:["`requests` 首次运行会提示安装，接口需要联网。","接口文档通常列出每个端点的 URL、方法、参数和返回示例。"]}}]},kv={id:"web_stage2",title:"调用接口与数据",icon:"data_object",topics:[{id:"web_json_module",title:"json 编解码",stage:"Web > 处理 Web 数据",summary:"`json` 模块把 JSON 文本转成 Python 字典，也能把字典转回 JSON，是处理接口数据的必备工具。",content:{overview:"上一课知道 JSON 长什么样了，但 Python 不能直接用字符串。标准库 `json` 负责两件事：把 JSON 文本解析成 Python 字典（`loads`），把 Python 字典转成 JSON 文本（`dumps`）。处理 Web 数据几乎离不开它。",sections:[{heading:"解析 JSON：json.loads",text:"`json.loads` 把 JSON 文本解析为 Python 字典或列表，`json.dumps` 把 Python 对象编码为 JSON 文本。\n\n`json.loads(字符串)` 返回字典或列表，之后按普通容器的方式取值。",code:`import json

json_text = '{"name": "小林", "age": 16, "scores": [88, 92, 75]}'
data = json.loads(json_text)
print("姓名:", data["name"])
print("成绩列表:", data["scores"])
print("最高分:", max(data["scores"]))`,callouts:[{variant:"error",label:"常见错误",content:"`json.loads` 接收的是字符串，不能直接传字典或字节；忘记转字符串会报 `TypeError`。"}]},{heading:"生成 JSON：json.dumps",text:"`json.dumps(字典)` 把 Python 数据转成 JSON 字符串。加 `ensure_ascii=False` 可以保留中文，加 `indent=2` 让输出带缩进，便于阅读。",code:`import json

data = {"city": "上海", "temperature": 26, "rainy": False}
text = json.dumps(data, ensure_ascii=False, indent=2)
print("转成的 JSON 文本:")
print(text)`,callouts:[{variant:"tertiary",label:"小技巧",content:"不加 `ensure_ascii=False` 时中文会变成 \\uXXXX 转义码，调试时很难读；处理中文数据记得加上。"}]}],codeExample:`import json

raw = '{"city": "上海", "population": 2487}'
d = json.loads(raw)
print("城市:", d["city"])
print("人口:", d["population"])`,takeaways:["`json.loads(字符串)` 把 JSON 解析成 Python 字典/列表","`json.dumps(对象)` 把 Python 数据转成 JSON 字符串","`ensure_ascii=False` 保留中文，`indent=N` 美化缩进","处理接口返回数据时这两个函数用得最多"],tips:["`loads` 的 s 代表 string（字符串）；对应的 `load` 用于读文件。","解析后先打印一遍看结构，再按键取值。"]}},{id:"web_nested",title:"解析嵌套 JSON",stage:"Web > 处理 Web 数据",summary:"真实接口返回的 JSON 往往是多层嵌套的字典套列表，学会逐层取值。",content:{overview:"真实接口返回的数据往往不止一层字典：字典里套列表、列表里又套字典。从嵌套 JSON 里取出目标值，是处理 Web 数据的常见操作。",sections:[{heading:"逐层取值",text:`嵌套 JSON 需要按层级逐层访问：先取外层字典的键，再取列表下标，最后取内层字典的键。

方法就是连续使用 [键] 和 [下标]，直到取得目标值。`,code:`import json

raw = '{"class": "一班", "students": [{"name": "小林", "score": 88}, {"name": "小陈", "score": 92}]}'
data = json.loads(raw)

print("班级:", data["class"])
print("学生人数:", len(data["students"]))
# 取第二个学生的姓名
print("第二个学生:", data["students"][1]["name"])`,callouts:[{variant:"error",label:"常见错误",content:"路径写错会抛 `KeyError` 或 `IndexError`，取值前先 `print` 中间层确认结构，别一口气写到底。"}]},{heading:"遍历列表里的字典",text:"如果要处理所有学生，就遍历列表，每个元素都是一个字典。",code:`import json

raw = '[{"name": "小林", "score": 88}, {"name": "小陈", "score": 92}, {"name": "小王", "score": 75}]'
students = json.loads(raw)

total = 0
for s in students:
    total += s["score"]
print(f"共 {len(students)} 人，总分 {total}，平均 {total/len(students):.1f}")`,callouts:[{variant:"tertiary",label:"最佳实践",content:'不确定键是否存在时用 `s.get("score", 0)` 代替 `s["score"]`，缺失值不会报错而是返回默认值。'}]}],codeExample:`import json

raw = '{"books": [{"title": "西游", "price": 45}, {"title": "三国", "price": 60}]}'
data = json.loads(raw)
for b in data["books"]:
    print(b["title"], b["price"])`,takeaways:["嵌套 JSON 通过连续的 [键] 和 [下标] 逐层取值","列表元素是字典时用 `for` 循环遍历","先 `print` 整个数据看清结构，再按路径取值","这是处理真实接口返回数据的日常操作"],tips:["取嵌套值时报 `KeyError`，多半是路径写错了，先 `print` 中间层确认。",'不确定某个键是否存在时，用 `d.get("键", 默认值)` 避免报错。']}},{id:"web_api_call",title:"调用 API 取数据",stage:"Web > 处理 Web 数据",summary:"把请求和解析串起来：发 GET 请求拿到 JSON，用 `json` 解析后取值。",content:{overview:"前面分别学了请求、状态码、JSON 解析。现在把它们串成完整流程：用 `requests` 发请求，判断状态码，再用 `resp.json()` 解析返回数据。",sections:[{heading:"完整调用流程",text:"一次完整的 API 调用包含四步：发送请求、检查状态码、解析响应体、按键取值。\n\n1. `requests.get(URL, timeout=10)` 发请求。\n2. 判断 `resp.status_code == 200`。\n3. 用 `resp.json()` 把返回体解析成字典。\n4. 按键取出需要的数据。",code:`import requests

url = "https://api.github.com/repos/python/cpython"
resp = requests.get(url, timeout=10)

if resp.status_code == 200:
    data = resp.json()
    print("仓库:", data["full_name"])
    print("星标数:", data["stargazers_count"])
    print("主语言:", data["language"])
else:
    print("请求失败，状态码:", resp.status_code)`,callouts:[{variant:"error",label:"注意",content:"网络请求必须加 timeout 参数，否则服务器无响应时程序会无限阻塞，不会自己退出。"}]},{heading:"resp.json() 与 json.loads",text:"`resp.json()` 等价于 `json.loads(resp.text)`，只是少写一步。下面的例子对同一个响应分别用两种方式取值，结果相同。",code:`import json
import requests

resp = requests.get("https://api.github.com/repos/python/cpython", timeout=10)

print("用 resp.json():", resp.json()["language"])
print("用 json.loads():", json.loads(resp.text)["language"])`,callouts:[{variant:"secondary",label:"补充说明",content:"很多接口返回外层套一层 `{code, data}` 结构，真正的数据在 data 字段里，取值时别漏了这一层。"}]}],codeExample:`import requests

resp = requests.get("https://api.github.com/repos/python/cpython", timeout=10)
data = resp.json()
print("仓库:", data["name"], "| 许可证:", data["license"]["spdx_id"])`,takeaways:["调用 API 四步：发请求、判断状态码、解析 JSON、取值","`resp.json()` 把返回体直接解析成字典","必须先判断状态码是 200 再解析","`resp.json()` 与 `json.loads(resp.text)` 等价"],tips:["`resp.json()` 比手写 `json.loads(resp.text)` 更方便。","网络请求一定加 timeout，避免程序无限等待。"]}},{id:"web_post",title:"POST 提交数据",stage:"Web > 处理 Web 数据",summary:"GET 是取数据，POST 是把数据提交给服务器，比如登录、提交表单。",content:{overview:"前面都是 GET 请求（拿数据）。还有一种 POST 请求，用来把数据交给服务器：登录账号、发表留言、提交订单。它把数据放在请求体里，而不是 URL 上。",sections:[{heading:"GET 与 POST 的区别",text:`GET 用于读取数据，参数放在 URL 里；POST 用于提交数据，内容放在请求体里。登录、发帖、下单都用 POST。

• GET：数据放在 URL 参数里，用于查询，参数会显示在地址栏。
• POST：数据放在请求体里，用于提交，适合敏感或大量数据。`,callouts:[{variant:"primary",label:"重点",content:"选择依据：取数据用 GET，提交/修改数据用 POST；密码、令牌等敏感信息绝不要放 GET 的 URL 参数里。"}],table:{headers:["对比项","GET","POST"],rows:[["数据位置","URL 参数 ?id=1","请求体"],["用途","查询获取","提交新增"],["是否敏感","参数可见","密码等不适合放 URL"],["典型场景","浏览列表","登录、发帖、下单"]]}},{heading:"发起一次真实 POST",text:"`requests.post(url, data=..., headers=...)` 把内容放进请求体提交。下面的例子把一段 Markdown 提交给 GitHub 的接口，服务器把它转成 HTML 返回。",code:`import requests

resp = requests.post(
    "https://api.github.com/markdown/raw",
    data="**你好，Web**",
    headers={"Content-Type": "text/plain"},
    timeout=10,
)
print("状态码:", resp.status_code)
print("返回的 HTML:", resp.text)`,callouts:[{variant:"tertiary",label:"小技巧",content:"提交 JSON 用 `json=payload`，`requests` 会自动设置 Content-Type 并序列化；提交纯文本用 `data=` 加对应 Content-Type。"}]}],codeExample:`import requests

payload = "# 今天的笔记\\n\\n- 学习 POST\\n- 提交请求体"
resp = requests.post(
    "https://api.github.com/markdown/raw",
    data=payload,
    headers={"Content-Type": "text/plain"},
    timeout=10,
)
print("状态码:", resp.status_code)
print(resp.text)`,takeaways:["GET 用于查询，POST 用于提交数据","POST 数据放在请求体，不在 URL 上","登录、发帖、下单都用 POST","`requests.post(url, json=字典)` 提交 JSON 数据"],tips:["密码、身份证等敏感信息绝不要放在 URL 参数里。","提交 JSON 时 Content-Type 会自动设为 application/json。"]}},{id:"web_reference",title:"HTTP 速查表",stage:"Web > 处理 Web 数据 > 速查",kind:"reference",summary:"把 HTTP 方法、状态码、请求头和 JSON 操作整理成一张表，写 Web 代码时查阅。",content:{overview:"这一页是查阅手册，把 Web 基础里出现过的方法、状态码、请求头和 Python `json` 操作汇总成表，写代码忘了就来翻。",sections:[{text:"REST 常用 HTTP 方法：",callouts:[{variant:"tertiary",label:"小技巧",content:"PUT 是整体替换，PATCH 是部分更新；实际接口里 PATCH 比 PUT 更常见，注意区分。"}],table:{headers:["方法","操作","示例"],rows:[["GET","查询资源","GET /users 获取用户列表"],["POST","新建资源","POST /users 创建用户"],["PUT","更新资源","PUT /users/1 更新 1 号用户"],["DELETE","删除资源","DELETE /users/1 删除 1 号用户"]]}},{text:"常见状态码：",table:{headers:["状态码","含义"],rows:[["200","成功"],["301/302","重定向跳转"],["400","请求参数错误"],["403","无权限"],["404","资源不存在"],["500","服务器内部错误"],["503","服务暂不可用"]]}},{text:"Python `json` 模块常用操作：",callouts:[{variant:"tertiary",label:"小技巧",content:"`loads/dumps` 处理字符串，`load/dump` 处理文件对象；带 s 的版本多一步字符串转换。"}],table:{headers:["操作","写法","作用"],rows:[["解析 JSON","`json.loads(字符串)`","JSON 文本 → Python 字典"],["生成 JSON","`json.dumps(对象, ensure_ascii=False)`","字典 → JSON 文本"],["美化输出","`json.dumps(d, indent=2)`","带缩进的易读格式"],["请求解析","`resp.json()`","requests 响应直接转字典"]]}}]}}]},Tv=[wv,kv],Ev={id:"auto_stage1",title:"文件与文件夹",icon:"folder",topics:[{id:"auto_what",title:"什么是自动化",stage:"自动化 > 文件与文件夹",summary:"自动化让程序完成重复、有规律的工作：批量改名、整理文件、定时汇总。",content:{overview:"下载文件夹里堆了几百张图，手动逐张改名耗时；每天下班前还要把日报汇总成一张表。这类重复、有规律的工作，可以写一次脚本交给电脑完成。",sections:[{heading:"自动化适合做什么",text:`自动化适合处理重复、规则明确、数量多的任务。脚本按固定流程批量处理文件和数据，不需要人工逐项操作。

典型场景包括：
• 批量重命名文件、整理到不同文件夹。
• 批量读取几十个 \`Excel/CSV\` 并汇总。
• 定时备份、定时生成报表。
• 把重复的键盘鼠标操作写成脚本。`,table:{headers:["任务","手工耗时","脚本一次写好后"],rows:[["给 200 张照片按日期改名","约 1 小时","几秒"],["汇总 30 个日报为一个表","约 40 分钟","几秒"],["每天备份指定文件夹","每天手动复制","定时自动完成"]]},callouts:[{variant:"primary",label:"核心概念",content:"判断是否适合自动化看三点：重复做、规则明确、数量大。只做一两次的事手动反而更快，不必强行写脚本。"}]}],codeExample:`# 批量给一组文件名加序号
files = ["照片.jpg", "报告.pdf", "笔记.txt"]
for i, name in enumerate(files, start=1):
    print(f"{i:02d}_{name}")`,takeaways:["自动化解决重复、有规律、数量大的工作","典型场景：批量改名、整理文件、汇总数据、定时任务","Python 标准库 `os/pathlib/shutil` 已足够","写一次脚本，以后重复运行即可"],tips:["先从一个真实的小需求开始，比如整理下载文件夹。","自动化脚本第一次先在副本上试运行，确认无误再动真实文件。"]}},{id:"auto_path",title:"用 pathlib 处理路径",stage:"自动化 > 文件与文件夹",summary:"`pathlib` 用面向对象的方式拼接和处理文件路径，比手写斜杠更可靠。",content:{overview:'任何文件操作第一步都是定位文件路径。手写 `"folder/sub/file.txt"` 容易在 Windows 和 Mac 之间出错。Python 3.4+ 内置的 `pathlib` 用面向对象方式处理路径，自动适配不同系统。',sections:[{heading:"Path 对象的基本用法",text:"`pathlib` 会根据操作系统自动选择路径分隔符：Windows 用反斜杠，macOS 用正斜杠，因此不需要手动拼接字符串。\n\n`from pathlib import Path` 用于导入路径类，再用 `/` 运算符拼接路径：",code:`from pathlib import Path

p = Path("documents") / "report.txt"
print("完整路径:", p)
print("文件名:", p.name)
print("后缀:", p.suffix)`,callouts:[{variant:"error",label:"常见错误",content:'不要手写 `"folder/sub/file.txt"` 拼接路径，Windows 和 Mac 斜杠方向不同，用 `pathlib` 的 / 运算符可自动适配操作系统。'}]},{heading:"常用路径属性",text:"`Path` 对象自带很多方便的属性：\n• `.name`：完整文件名\n• `.stem`：不带后缀的文件名\n• `.suffix`：扩展名\n• `.parent`：所在文件夹",code:`from pathlib import Path

p = Path("photos/2026/trip.jpg")
print("文件名:", p.name)
print("不含后缀:", p.stem)
print("扩展名:", p.suffix)
print("上级目录:", p.parent)`,callouts:[{variant:"tertiary",label:"小技巧",content:'`.stem` 取不带后缀的文件名（如 "trip"），`.suffix` 取后缀（如 `".jpg"`），改名时常用 stem 拼新后缀。'}]}],codeExample:`from pathlib import Path

p = Path("downloads") / "music" / "song.mp3"
print("路径:", p)
print("文件名:", p.name)
print("类型:", p.suffix)`,takeaways:["`pathlib.Path` 是处理文件路径的现代方式","用 / 运算符拼接路径，自动适配操作系统","`.name` 文件名、`.stem` 不含后缀名、`.suffix` 扩展名、`.parent` 父目录","比手写字符串拼接更可靠"],tips:["新项目优先用 `pathlib` 而不是 `os.path`。","路径里不要手写硬编码的斜杠，交给 / 运算符。"]}},{id:"auto_listdir",title:"列出文件夹内容",stage:"自动化 > 文件与文件夹",summary:"用 `iterdir` 遍历文件夹，区分文件和子文件夹，是批量处理的第一步。",content:{overview:"要批量处理文件，先得能列出文件夹里有什么。`pathlib` 的 `iterdir()` 能遍历文件夹下的每一项，并用 `is_file()` / `is_dir()` 判断它是文件还是文件夹。",sections:[{heading:"遍历一个文件夹",text:"遍历目录时，需要判断每一项是文件还是文件夹，再决定处理方式。下面的例子在临时目录里建几个文件，然后逐个判断，真实项目里换成自己的目录路径即可。",code:`import tempfile
from pathlib import Path

with tempfile.TemporaryDirectory() as tmp:
    folder = Path(tmp)
    (folder / "notes").mkdir()
    (folder / "report.txt").write_text("周报", encoding="utf-8")
    (folder / "photo.jpg").write_bytes(b"")

    for item in folder.iterdir():
        kind = "文件夹" if item.is_dir() else "文件"
        print(kind, item.name)`,callouts:[{variant:"tertiary",label:"小技巧",content:"真实目录遍历前先 `print` 每一项确认内容，避免因隐藏文件或子目录导致处理逻辑出错。"}]},{heading:"筛选特定类型文件",text:'`Path.glob("*.后缀")` 能按扩展名筛选文件，比如只找 `.txt` 文件。下面在临时目录里建几个不同后缀的文件，再用 `glob` 筛出文本文件。',code:`import tempfile
from pathlib import Path

with tempfile.TemporaryDirectory() as tmp:
    folder = Path(tmp)
    for name in ["note.txt", "photo.jpg", "data.txt", "song.mp3"]:
        (folder / name).touch()

    print("文本文件:")
    for path in folder.glob("*.txt"):
        print(" ", path.name)`,callouts:[{variant:"primary",label:"核心概念",content:'`Path.glob("*.txt")` 按扩展名筛选文件，递归匹配用 `"**/*.txt"`，比手动 `endswith` 更灵活且能跨子目录查找。'}]}],codeExample:`import tempfile
from pathlib import Path

with tempfile.TemporaryDirectory() as tmp:
    folder = Path(tmp)
    for name in ["报告.pdf", "笔记.txt", "图片.png", "账单.txt"]:
        (folder / name).touch()

    print("TXT 文件:")
    for path in folder.glob("*.txt"):
        print(" ", path.name)`,takeaways:["`Path.iterdir()` 遍历文件夹下每一项","`is_file()` 和 `is_dir()` 区分文件与文件夹",'`glob("*.后缀")` 按扩展名批量筛选',"这是批量整理文件的第一步"],tips:["真实目录遍历时先 `print` 一遍确认内容，再写处理逻辑。",'`glob("*.txt")` 直接按后缀筛选，比手动判断字符串后缀更可靠。']}},{id:"auto_rename",title:"批量重命名",stage:"自动化 > 文件与文件夹",summary:"遍历文件后按规则改名，是自动化最经典的用途。先在副本上试。",content:{overview:"「把这 200 张照片按日期改名」是自动化最常见的需求。思路是：遍历每个文件、按规则生成新名字、用 rename 改名。这一课在临时目录里真实改名，规则可以直接套到自己的文件上。",sections:[{heading:"生成新文件名并改名",text:"批量改名先按规则生成新文件名，再调用 `rename()` 替换。\n\n常见规则：加序号、统一前缀、改后缀。下面的示例用 `enumerate` 加两位序号，并在临时目录里真正执行改名。",code:`import tempfile
from pathlib import Path

with tempfile.TemporaryDirectory() as tmp:
    folder = Path(tmp)
    for name in ["首页.jpg", "详情.jpg", "支付.jpg"]:
        (folder / name).touch()

    for i, path in enumerate(sorted(folder.iterdir()), start=1):
        new_path = path.with_name(f"page_{i:02d}_{path.stem}{path.suffix}")
        path.rename(new_path)
        print(f"{path.name}  →  {new_path.name}")`,callouts:[{variant:"tertiary",label:"小技巧",content:"`enumerate(files, start=1)` 的 `start` 控制起始序号，格式 `{i:02d}` 补零让文件名长度一致，排序时不会乱序。"}]},{heading:"批量执行前先核对",text:"把生成新名字和真正改名分成两步：先 `print` 新旧名字核对规则，确认无误再调用 `rename()`。rename 不可逆，批量操作前先复制一份目录做备份。"}],codeExample:`import tempfile
from pathlib import Path

with tempfile.TemporaryDirectory() as tmp:
    folder = Path(tmp)
    for name in ["草稿.txt", "终稿.txt", "备份.txt"]:
        (folder / name).touch()

    for i, path in enumerate(sorted(folder.iterdir()), start=1):
        new_path = path.with_name(f"第{i}版_{path.name}")
        path.rename(new_path)
        print(new_path.name)`,takeaways:["批量改名三步：遍历、生成新名、rename","`enumerate(files, start=1)` 适合加序号","`Path.rename(新名)` 执行真实改名","第一次一定在副本上试，避免改错真实文件"],tips:["先 `print(old → new)` 预览，不要直接 rename。","改名前可先复制一份目录做试验田。"]}},{id:"auto_readwrite",title:"读写文本文件",stage:"自动化 > 文件与文件夹",summary:"`open` 函数打开文件，`read` 读取、`write` 写入，`with` 语句自动关闭文件。",content:{overview:"自动化经常要读写文本：把数据存成 `.txt`、把日志写进文件。Python 用 `open()` 打开文件，配合 `with` 语句用完自动关闭，是最基础的文件操作。",sections:[{heading:"写入文件",text:'`with` 语句保证文件在读写完成后自动关闭，不需要手动调用 `close()`。读用 `read()`，写用 `write()`。\n\n`open("文件名", "w", encoding="utf-8")` 以写入模式打开，`write()` 写入内容。\n务必指定 `encoding="utf-8"`，避免中文乱码。',code:`content = "第一行笔记\\n第二行笔记"

# with 块结束后文件自动关闭
with open("note.txt", "w", encoding="utf-8") as f:
    f.write(content)

print("已写入", len(content), "个字符")`,callouts:[{variant:"error",label:"常见错误",content:'`open` 不指定 `encoding` 时 Windows 默认用 GBK，写中文换台机器读取会乱码。永远显式写 `encoding="utf-8"`。'}]},{heading:"读取文件",text:'`open("文件名", "r", encoding="utf-8")` 读取：`read()` 读全部，`readlines()` 按行读成列表。',code:`lines = ["苹果", "香蕉", "橙子"]

with open("fruits.txt", "w", encoding="utf-8") as f:
    for fruit in lines:
        f.write(fruit + "\\n")

# 再读回来
with open("fruits.txt", "r", encoding="utf-8") as f:
    print(f.read())`,callouts:[{variant:"error",label:"常见错误",content:'"w" 模式会清空原文件再写入，想保留原内容追加用 "a" 模式，误用 "w" 会丢失已有数据。'}]}],codeExample:`with open("todo.txt", "w", encoding="utf-8") as f:
    f.write("买牛奶\\n")
    f.write("取快递\\n")

with open("todo.txt", "r", encoding="utf-8") as f:
    print("待办清单:")
    print(f.read())`,takeaways:["`open()` 打开文件，`with` 语句用完自动关闭",'"w" 写入（覆盖）、"r" 读取、"a" 追加','读写中文文件必须指定 `encoding="utf-8"`',"`write()` 写入字符串，`read()` 读取全部内容"],tips:['永远显式写 `encoding="utf-8"`，否则 Windows 默认编码可能乱码。','"w" 模式会覆盖原文件，追加内容用 "a"。']}},{id:"auto_csv",title:"批量处理 CSV",stage:"自动化 > 文件与文件夹",summary:"多个 CSV 报表可以用 `pandas` 批量读取、合并、汇总，是自动化数据分析的常见动作。",content:{overview:"公司里每周都会导出一堆 CSV 报表，手动复制粘贴汇总很痛苦。`pandas` 能批量读取多个 CSV、合并成一张大表、再做统计。这一课练习这个典型流程。",sections:[{heading:"读取并合并多个 CSV",text:"多个结构相同的 CSV 可以用 `pandas` 读取后合并，再统一统计。\n\n下面的例子把两份 CSV 写进临时目录，再用 `pd.read_csv` 读入，最后用 `pd.concat` 合并。",code:`import tempfile
from pathlib import Path
import pandas as pd

with tempfile.TemporaryDirectory() as tmp:
    folder = Path(tmp)
    (folder / "week1.csv").write_text("城市,销售额\\n上海,300\\n北京,200", encoding="utf-8")
    (folder / "week2.csv").write_text("城市,销售额\\n上海,500\\n北京,400", encoding="utf-8")

    df1 = pd.read_csv(folder / "week1.csv")
    df2 = pd.read_csv(folder / "week2.csv")
    all_data = pd.concat([df1, df2], ignore_index=True)

    print("合并后总行数:", len(all_data))
    print("总销售额:", all_data["销售额"].sum())`,callouts:[{variant:"tertiary",label:"小技巧",content:"`pd.concat` 时加 `ignore_index=True` 让合并后行号重新连续，避免出现重复索引影响后续按位置定位。"}]},{heading:"按城市汇总",text:"合并后用 `groupby` 按城市汇总，就得到每个城市两周的总业绩。",code:`import tempfile
from pathlib import Path
import pandas as pd

with tempfile.TemporaryDirectory() as tmp:
    folder = Path(tmp)
    (folder / "week1.csv").write_text("城市,销售额\\n上海,300\\n北京,200", encoding="utf-8")
    (folder / "week2.csv").write_text("城市,销售额\\n上海,500\\n北京,400", encoding="utf-8")

    df = pd.concat([pd.read_csv(folder / "week1.csv"), pd.read_csv(folder / "week2.csv")])

    print("各城市总销售额:")
    print(df.groupby("城市")["销售额"].sum())`,callouts:[{variant:"primary",label:"核心概念",content:"`groupby` 是分组汇总的核心：先按某列分组，再对每组应用聚合函数（`sum/mean/count`），类似 Excel 的数据透视表。"}]}],codeExample:`import tempfile
from pathlib import Path
import pandas as pd

with tempfile.TemporaryDirectory() as tmp:
    folder = Path(tmp)
    (folder / "a.csv").write_text("商品,数量\\n笔,10\\n本,5", encoding="utf-8")
    (folder / "b.csv").write_text("商品,数量\\n笔,7\\n本,9", encoding="utf-8")

    df = pd.concat([pd.read_csv(folder / "a.csv"), pd.read_csv(folder / "b.csv")])
    print("总销量:", df["数量"].sum())`,takeaways:["`pd.concat([df1, df2])` 合并多张表","批量报表读取后先合并再 `groupby` 汇总","`pd.read_csv(path)` 直接读取磁盘上的 CSV 文件","结果可以用 `df.to_csv(path)` 存回文件"],tips:["合并时 `ignore_index=True` 让行号重新连续。","文件很多时用 `glob` 找出所有 CSV 路径再循环读取。"]}}]},Iv={id:"auto_stage2",title:"定时与任务自动化",icon:"schedule",topics:[{id:"auto_datetime",title:"时间计算与定时",stage:"自动化 > 定时任务",summary:"`datetime` 获取当前时间，`timedelta` 做时间推算，是定时脚本的基础。",content:{overview:"自动化脚本经常要和时间打交道：今天日期是多少、七天后是几号、程序运行了多久。标准库 `datetime` 提供日期时间的表示和计算，是定时任务的基础。",sections:[{heading:"获取当前日期",text:"`datetime` 可以获取当前日期，也能通过 `timedelta` 推算未来或过去的日期。\n\n`datetime.date.today()` 拿到今天的日期；`datetime.datetime.now()` 拿到日期加时间。下面的输出会随运行当天变化。",code:`from datetime import date, timedelta

today = date.today()
print("今天:", today)
print("7 天后:", today + timedelta(days=7))
print("3 天前:", today - timedelta(days=3))`,callouts:[{variant:"tertiary",label:"小技巧",content:'`strftime("%Y-%m-%d")` 把日期转成字符串，常用于生成带日期的文件名，如 `backup_2026-09-26.zip`。'}]},{heading:"timedelta 时间推算",text:"`timedelta(days=n)` 表示一段时间，和日期相加减就能推算未来或过去的日期。",code:`from datetime import date, timedelta

today = date.today()
for i in range(5):
    day = today + timedelta(days=i)
    print(f"第{i+1}天: {day.strftime('%Y-%m-%d')}")`,callouts:[{variant:"error",label:"常见错误",content:"`timedelta` 只能和 `date/datetime` 对象相加减，不能直接和字符串日期运算，需先用 `strptime` 把字符串转成日期。"}]}],codeExample:`from datetime import date, timedelta

d = date.today()
print("30 天后:", d + timedelta(days=30))
print("格式化:", d.strftime("%Y 年 %m 月 %d 日"))`,takeaways:["`datetime.date.today()` 获取当前日期","`timedelta(days=n)` 表示时间差，可与日期加减",'`strftime("%Y-%m-%d")` 把日期格式化为字符串',"定时脚本常用它生成带日期的文件名"],tips:["输出随运行日期变化，写脚本时直接用 `date.today()`，不要写死日期。","定时备份可把日期拼进文件名，如 `backup_2026-09-26.zip`。"]}},{id:"auto_shutil",title:"文件复制与移动",stage:"自动化 > 定时任务",summary:"`shutil` 模块提供复制、移动、打包文件的高级操作，备份脚本常用。",content:{overview:"`os` 负责路径，而真正「复制文件、移动文件夹、打包压缩」要靠 `shutil`（shell 工具）。它是写备份脚本的核心模块：一行代码就能复制或打包整个目录。",sections:[{heading:"常用操作",text:'`shutil` 提供文件和目录级的复制、移动与打包操作。\n\n• `shutil.copy(源, 目标)`：复制单个文件。\n• `shutil.move(源, 目标)`：移动或重命名。\n• `shutil.make_archive(名字, "zip", 目录)`：把目录打包成 `zip`。\n下面的例子建一个临时目录，写入两个文件后真实打包。',code:`import shutil
import tempfile
from pathlib import Path

with tempfile.TemporaryDirectory() as tmp:
    folder = Path(tmp)
    src = folder / "documents"
    src.mkdir()
    (src / "report.txt").write_text("季度报告", encoding="utf-8")
    (src / "notes.txt").write_text("会议记录", encoding="utf-8")

    archive = shutil.make_archive(str(folder / "backup_2026"), "zip", root_dir=src)
    print("源目录:", src)
    print("打包产物:", Path(archive).name)
    print("压缩包大小:", Path(archive).stat().st_size, "字节")`,callouts:[{variant:"error",label:"注意事项",content:"`shutil.move` 到的目标路径若已有同名文件会被覆盖，移动前先确认目标无重名，避免误删原有文件。"}]}],codeExample:`import shutil
import tempfile
from pathlib import Path

with tempfile.TemporaryDirectory() as tmp:
    folder = Path(tmp)
    src = folder / "data.csv"
    src.write_text("城市,销售额\\n上海,300", encoding="utf-8")

    backup = folder / "backup"
    backup.mkdir()
    shutil.copy(src, backup)
    print("复制完成:", [p.name for p in backup.iterdir()])`,takeaways:["`shutil.copy` 复制单个文件","`shutil.move` 移动或重命名","`shutil.make_archive` 把目录打包成 `zip`","备份脚本常用它完成复制与打包"],tips:["打包压缩是定时备份的常见产物。","备份前先确认目标路径和文件名，避免覆盖已有备份。"]}},{id:"auto_logging",title:"记录日志",stage:"自动化 > 定时任务",summary:"脚本跑完后要留下记录，`logging` 模块能把运行时间和信息写进日志文件。",content:{overview:"自动化脚本常在后台无人值守地跑，出问题时只能靠日志还原现场：程序运行时把关键信息记下来。标准库 `logging` 能自动加上时间戳写进文件。",sections:[{heading:"用 print 还是 logging",text:"日志记录程序运行过程：什么时间执行了哪一步、在哪里出错，事后可以据此排查。\n\n简单脚本用 `print` 就够；需要长期后台运行时用 `logging`，它会自动记录时间、支持分级和写入文件。",code:`import logging

logging.basicConfig(level=logging.INFO, format="%(message)s")

logging.info("脚本开始运行")
logging.info("处理了 3 个文件")
logging.info("脚本结束")`,callouts:[{variant:"primary",label:"核心概念",content:"临时脚本用 `print` 即可；长期后台运行、需事后排查的脚本必须用 `logging`，它自带时间戳且能写进文件。"}]},{heading:"日志级别",text:"常见级别从低到高：DEBUG（调试）、INFO（普通信息）、WARNING（警告）、ERROR（错误）。设为 INFO 后，DEBUG 就不显示。",code:`import logging

logging.basicConfig(level=logging.WARNING, format="%(levelname)s: %(message)s")
logging.debug("这条不显示")
logging.info("这条也不显示")
logging.warning("磁盘空间快满了")
logging.error("备份失败")`,callouts:[{variant:"tertiary",label:"小技巧",content:"level 是阈值而非开关：设为 WARNING 后 DEBUG 和 INFO 都不输出，生产环境常设 INFO 或 WARNING 控制日志量。"}]}],codeExample:`import logging

logging.basicConfig(level=logging.INFO, format="%(message)s")
logging.info("开始汇总报表")
logging.info("汇总完成，共 12 行数据")`,takeaways:["`logging` 把运行信息带时间写下来，便于事后排查","级别：DEBUG < INFO < WARNING < ERROR","basicConfig 设置级别和格式","后台无人值守脚本应写日志"],tips:["简单临时脚本用 `print` 即可，不必强行上 `logging`。","真实项目里用 FileHandler 把日志同时写进文件。"]}},{id:"auto_summary",title:"一个自动汇总脚本",stage:"自动化 > 定时任务",summary:"把前面学的组合起来：读数据、统计、打印结果，就是一个实用的自动化脚本。",content:{overview:"这一课把文件操作、`pandas` 统计、日志串成一个完整的小脚本：自动汇总一组销售数据并打印结果。按同样的结构替换数据源，即可改造成实际工具。",sections:[{heading:"完整脚本示例",text:"这个脚本完成三件事：读取 CSV、按城市分组汇总、打印结果和日志。",code:`import logging
import tempfile
from pathlib import Path
import pandas as pd

logging.basicConfig(level=logging.INFO, format="%(message)s")

with tempfile.TemporaryDirectory() as tmp:
    csv_path = Path(tmp) / "sales.csv"
    csv_path.write_text("城市,销售额\\n上海,300\\n上海,500\\n北京,200\\n北京,400", encoding="utf-8")
    df = pd.read_csv(csv_path)

    logging.info("开始汇总，共 %d 条记录", len(df))
    summary = df.groupby("城市")["销售额"].sum()
    for city, amount in summary.items():
        print(f"{city}: {amount}")
    logging.info("汇总完成")`,callouts:[{variant:"primary",label:"核心概念",content:"实用自动化脚本常是三段式：读取数据 → 统计处理 → 输出结果。把每步封装成函数，便于复用和单独测试。"}]},{heading:"怎么改成自己的脚本",text:"改造思路：\n1. 把 `csv_path` 换成实际数据文件路径。\n2. 把 `groupby` 的列换成需要统计的维度。\n3. 把结果用 `to_csv` 保存，或用 `logging` 记录。\n改完就是一个真实可用的自动化报表脚本。",callouts:[{variant:"tertiary",label:"小技巧",content:"先用小数据文件跑通，再换成真实大文件，逐步替换降低排错难度。"}]}],codeExample:`import tempfile
from pathlib import Path
import pandas as pd

with tempfile.TemporaryDirectory() as tmp:
    csv_path = Path(tmp) / "goods.csv"
    csv_path.write_text("商品,数量\\n笔,10\\n笔,7\\n本,5\\n本,9", encoding="utf-8")
    df = pd.read_csv(csv_path)

    print("各商品总销量:")
    print(df.groupby("商品")["数量"].sum())`,takeaways:["完整自动化脚本：读取 → 统计 → 输出","可把示例改成读取自己的 CSV 文件","`groupby` 按维度汇总，再打印或保存","配 `logging` 记录运行过程，便于排查"],tips:["替换数据源和统计维度后，即可得到可用的自动化报表脚本。","先在小数据上跑通，再接到真实文件上。"]}},{id:"auto_reference",title:"自动化常用操作速查",stage:"自动化 > 定时任务 > 速查",kind:"reference",summary:"把 `pathlib`、文件读写、`shutil`、`datetime`、`logging` 的常用操作列成表备查。",content:{overview:"这一页是查阅手册，把自动化系列用到的模块和常用操作整理成表，写脚本时忘了语法直接来查。",sections:[{text:"路径与文件遍历：",table:{headers:["操作","写法","作用"],rows:[["拼接路径",'`Path("a")` / "b.txt"',"用 / 拼接路径，自动适配系统"],["文件名","`p.name` / `p.stem` / `p.suffix`","完整名 / 不含后缀 / 扩展名"],["父目录","`p.parent`","所在文件夹"],["遍历目录",'`Path("dir").iterdir()`',"列出文件夹下每一项"],["按后缀筛选",'`p.glob("*.txt")`',"找出所有 txt 文件"]]}},{text:"文件读写与系统操作：",table:{headers:["操作","写法","作用"],rows:[["写文件",'`open(f, "w", encoding="utf-8")`',"覆盖写入文本"],["读文件",'`open(f, "r", encoding="utf-8")`',"读取文本"],["追加",'`open(f, "a", encoding="utf-8")`',"在末尾追加"],["复制文件","`shutil.copy(源, 目标)`","复制单个文件"],["移动文件","`shutil.move(源, 目标)`","移动或重命名"],["打包",'`shutil.make_archive(名, "zip", 目录)`',"目录打成 zip"]]}},{text:"时间与日志：",table:{headers:["操作","写法","作用"],rows:[["今天日期","`date.today()`","获取当前日期"],["时间差","`timedelta(days=7)`","表示 7 天，可加减"],["格式化",'`d.strftime("%Y-%m-%d")`',"日期转字符串"],["记日志",'`logging.info("...")`',"记录普通信息"],["日志配置","`logging.basicConfig(level=...)`","设置输出级别与格式"]]}}]}}]},Sv=[Ev,Iv],Pv=uv,Cv=[{id:"python",title:"Python教程",icon:"code",summary:"Python 从零到进阶：语法、容器、控制流、函数与对象、标准库、数据可视化。",stages:Pv},{id:"reference",title:"Python 参考手册",icon:"menu_book",summary:"写法速查：关键字、内建函数与异常、容器方法、标准库 API、命令行工具，按用途分类随查随用。",stages:hv},{id:"database",title:"数据库",icon:"database",summary:"SQL 基础、常见数据库与 Python 连接方式。",stages:yv},{id:"scraping",title:"爬虫和数据分析",icon:"travel_explore",summary:"网络请求、网页解析、数据清洗与可视化分析。",stages:xv},{id:"web",title:"Web",icon:"language",summary:"HTTP 基础、接口与前后端协作。",stages:Tv},{id:"automation",title:"自动化",icon:"smart_toy",summary:"用脚本处理重复工作：文件、表格、定时任务。",stages:Sv}];let ya=null,Xr=-1;function hs(){const e=Js.value;return(!ya||Xr!==e)&&(ya=[...Cv,...Qp()],Xr=e),ya}function as(e){if(e)return hs().find(t=>t.id===e)}function zo(e){return hs().find(t=>t.stages.some(n=>{var s,o;return((s=n.topics)==null?void 0:s.some(a=>a.id===e))||((o=n.subcategories)==null?void 0:o.some(a=>a.topics.some(p=>p.id===e)))}))}const $v=[{topicId:"p1_syntax",questions:[{id:"p1_syntax_q1",type:"choice",question:"Python 中靠什么表示代码块的层级关系？",options:["花括号 {}","缩进","分号 ;","中括号 []"],answerIndex:1,explanation:"Python 用缩进表示代码块，同一层级的代码缩进必须一致。"},{id:"p1_syntax_q2",type:"choice",question:"下面哪一行是合法的 Python 注释？",options:["// 这是注释","# 这是注释","<!-- 这是注释 -->","/* 这是注释 */"],answerIndex:1,explanation:"Python 用 # 开头写注释，这一行的内容不会被执行。"},{id:"p1_syntax_q3",type:"multi",question:"下面哪些是合法的 Python 变量名？（多选，少选或多选都算错）",options:["name","2name","my_var","class"],answerIndexes:[0,2],explanation:"变量名不能以数字开头（2name 不合法），也不能用关键字（class 不合法）。"},{id:"p1_syntax_q4",type:"blank",question:"补全：给变量 x 赋值 1 的写法是 ____ = 1；把它打印出来要用 ____(x)。",blanks:[["x"],["print"]],explanation:"赋值用 变量名 = 值；打印用内置函数 print()。"},{id:"p1_syntax_q5",type:"order",question:"把下面三行按「定义函数并调用」的正确顺序排列。",items:['    print("hi")',"greet()","def greet():"],correctOrder:[2,0,1],explanation:"先 def 定义函数，再写函数体（缩进），最后调用。"},{id:"p1_syntax_q6",type:"code",question:"用 print() 输出两行文本：第一行 Python，第二行 真好学。",starterCode:"# 任务：输出两行文本，第一行 Python，第二行 真好学",expectedOutput:`Python
真好学`},{id:"p1_syntax_q7",type:"order",question:"把下面「使用一个变量」的步骤按正确顺序排列。",items:["先起一个合法的变量名","用等号给变量赋值","print 打印变量查看结果","在代码里使用这个变量做计算"],correctOrder:[0,1,3,2],explanation:"先命名，再赋值，之后才能在计算里使用，最后打印查看。"}]},{topicId:"p1_comments",questions:[{id:"p1_comments_q1",type:"choice",question:"注释的主要作用是？",options:["让程序运行更快","给读代码的人做解释","不加注释程序会报错","把内容打印到屏幕"],answerIndex:1,explanation:"注释是写给人类看的说明，方便自己和别人理解代码。"},{id:"p1_comments_q2",type:"choice",question:"被 # 注释掉的代码会怎样？",options:["照常运行","不会执行","导致报错","变成字符串"],answerIndex:1,explanation:"被注释的内容不会被执行，常用来临时停用某段代码。"},{id:"p1_comments_q3",type:"code",question:"用注释停用一行代码，只输出文本：你好。",starterCode:`# 任务：用 # 注释掉一行代码，让程序只输出：你好
print("再见")
print("你好")`,expectedOutput:"你好"}]},{topicId:"p1_variables",questions:[{id:"p1_variables_q1",type:"choice",question:"age = 18 这句话的意思是？",options:["age 和 18 相等","把 18 存进变量 age 里","打印 age","删除变量 age"],answerIndex:1,explanation:"等号把右边的值放进左边的变量中，之后可以用 age 取到 18。"},{id:"p1_variables_q2",type:"choice",question:"下面哪个是合法的变量名？",options:["2age","my age","my_age","age!"],answerIndex:2,explanation:"变量名不能以数字开头、不能含空格和特殊符号，可以用下划线。"},{id:"p1_variables_q3",type:"code",question:"定义一个变量 name 存放文本 小派，再把它打印出来。",starterCode:"# 任务：定义一个变量 name 存放文本 小派，再把它打印出来",expectedOutput:"小派"},{id:"p1_variables_q4",type:"multi",question:"下面哪些是合法的 Python 赋值语句？（多选，少选或多选都算错）",options:["x = 1","x == 1","x, y = 1, 2","1 = x"],answerIndexes:[0,2],explanation:"= 是赋值，把右边的值放进左边变量；x, y = 1, 2 是同时给两个变量赋值；== 是比较，1 = x 语法错误。"}]},{topicId:"p1_datatypes",questions:[{id:"p1_datatypes_q1",type:"choice",question:'"123" 是什么数据类型？',options:["整数 int","字符串 str","浮点数 float","列表 list"],answerIndex:1,explanation:"用引号包起来的都是字符串，哪怕里面是数字。"},{id:"p1_datatypes_q2",type:"choice",question:"3.14 是什么数据类型？",options:["int","float","str","bool"],answerIndex:1,explanation:"带小数点的数字是浮点数 float。"},{id:"p1_datatypes_q3",type:"code",question:"用 type() 查看两个变量的类型并打印。",starterCode:`# 任务：用 type() 打印下面两个变量的类型
a = 10
b = 3.14`,expectedOutput:`<class 'int'>
<class 'float'>`}]},{topicId:"p1_numbers",questions:[{id:"p1_numbers_q1",type:"choice",question:"7 // 2 的结果是？",options:["3.5","3","4","1"],answerIndex:1,explanation:"// 是整除，只保留整数部分。"},{id:"p1_numbers_q2",type:"choice",question:"2 ** 3 等于多少？",options:["6","8","9","5"],answerIndex:1,explanation:"** 是乘方，2 的 3 次方等于 8。"},{id:"p1_numbers_q3",type:"code",question:"打印 10 除以 3 的余数（用 % 运算符）。",starterCode:`# 任务：打印 10 除以 3 的余数
# 提示：用 % 取余运算符`,expectedOutput:"1"},{id:"p1_numbers_q4",type:"blank",question:"补全：求 10 除以 3 的余数要用运算符 ____ ，余数结果是 ____ 。",blanks:[["%"],["1"]],explanation:"% 是取余运算符，10 = 3×3 + 1，所以余数是 1。"}]},{topicId:"p1_casting",questions:[{id:"p1_casting_q1",type:"choice",question:'int("42") 的结果是？',options:['"42"（字符串）',"42（整数）","程序报错","42.0（浮点数）"],answerIndex:1,explanation:"int() 把字符串形式的 42 转换成整数 42。"},{id:"p1_casting_q2",type:"choice",question:"float(3) 的结果是？",options:["3","3.0",'"3"',"报错"],answerIndex:1,explanation:"float() 把整数 3 转换成浮点数 3.0。"},{id:"p1_casting_q3",type:"code",question:'把字符串 "7" 转成整数，再打印它的两倍。',starterCode:`# 任务：把字符串 "7" 转成整数，再打印它的两倍
# 提示：先用 int() 转换，再乘以 2`,expectedOutput:"14"}]},{topicId:"p1_strings",questions:[{id:"p1_strings_q1",type:"choice",question:'"Python"[1] 的结果是？',options:["P","y","t","报错"],answerIndex:1,explanation:"字符串下标从 0 开始，[1] 取的是第 2 个字符 y。"},{id:"p1_strings_q2",type:"choice",question:'"a" + "b" 的结果是？',options:["ab","a b","报错",'"a"+"b"'],answerIndex:0,explanation:"+ 可以把两个字符串拼接在一起。"},{id:"p1_strings_q3",type:"code",question:'把 "学" 和 "Python" 拼接后打印。',starterCode:`# 任务：把 学 和 Python 拼在一起输出
# 提示：字符串可以用 + 拼接`,expectedOutput:"学Python"},{id:"p1_strings_q4",type:"blank",question:'补全：取字符串 "Python" 的第 1 个字符用下标 [____]；把两个字符串拼接用运算符 ____ 。',blanks:[["0"],["+"]],explanation:"字符串下标从 0 开始，第 1 个字符是 [0]；+ 号可以把两个字符串首尾相接。"}]},{topicId:"p1_booleans",questions:[{id:"p1_booleans_q1",type:"choice",question:"5 > 3 的结果是？",options:["True","False","5",'"True"'],answerIndex:0,explanation:"比较成立返回 True（真），不成立返回 False（假）。"},{id:"p1_booleans_q2",type:"choice",question:"bool(0) 的结果是？",options:["True","False","报错","0"],answerIndex:1,explanation:"数字 0 在布尔判断中表示假，所以是 False。"},{id:"p1_booleans_q3",type:"code",question:"打印 10 是否大于 5 的结果。",starterCode:"# 任务：打印 10 是否大于 5 的判断结果",expectedOutput:"True"}]},{topicId:"p1_operators",questions:[{id:"p1_operators_q1",type:"choice",question:"5 == 5 的结果是？",options:["True","False","报错",'"=="'],answerIndex:0,explanation:"== 是比较是否相等，5 等于 5，所以是 True。"},{id:"p1_operators_q2",type:"choice",question:"not True 的结果是？",options:["True","False","报错","None"],answerIndex:1,explanation:"not 表示取反，not True 就是 False。"},{id:"p1_operators_q3",type:"code",question:"分别打印 True and False 和 True or False 的结果。",starterCode:"# 任务：分别打印 True and False 和 True or False 的结果",expectedOutput:`False
True`}]},{topicId:"p2_list",questions:[{id:"p2_list_q1",type:"choice",question:"列表用什么符号定义？",options:["圆括号 ()","方括号 []","花括号 {}","尖括号 <>"],answerIndex:1,explanation:"列表用 [] 定义，例如 [1, 2, 3]。"},{id:"p2_list_q2",type:"choice",question:'["a", "b", "c"][1] 的结果是？',options:["a","b","c","报错"],answerIndex:1,explanation:"下标从 0 开始，[1] 是第二个元素 b。"},{id:"p2_list_q3",type:"code",question:"用 append() 在列表末尾添加一个元素并打印列表。",starterCode:`# 任务：在 fruits 末尾添加 "cherry"，再打印整个列表
fruits = ["apple", "banana"]`,expectedOutput:"['apple', 'banana', 'cherry']"},{id:"p2_list_q4",type:"multi",question:"关于列表（list），下面哪些说法正确？（多选）",options:["列表用方括号 [] 定义","列表创建后可以增删元素","列表里只能放数字","列表支持用下标访问元素"],answerIndexes:[0,1,3],explanation:"列表用 [] 定义、可变、支持下标；列表里什么类型都能放，不局限于数字。"},{id:"p2_list_q5",type:"order",question:"把下面「遍历列表并打印」的步骤按正确顺序排列。",items:['准备好一个列表，如 names = ["小明", "小红"]',"写 for 循环头：for name in names:","在缩进的循环体里 print(name)","运行程序逐个看到打印结果"],correctOrder:[0,1,2,3],explanation:"先准备数据，再写 for 循环头，循环体缩进打印，最后运行查看。"}]},{topicId:"p2_tuple",questions:[{id:"p2_tuple_q1",type:"choice",question:"元组和列表最大的区别是？",options:["元组一旦创建就不能修改","元组的运行速度更慢","元组不能打印","元组必须是空的"],answerIndex:0,explanation:"元组内容固定不可变，适合存不会变化的数据。"},{id:"p2_tuple_q2",type:"choice",question:"元组用什么符号定义？",options:["方括号 []","圆括号 ()","花括号 {}","尖括号 <>"],answerIndex:1,explanation:"元组用 () 定义，例如 (1, 2, 3)。"},{id:"p2_tuple_q3",type:"code",question:"创建一个元组并打印它。",starterCode:"# 任务：创建一个元组 (1, 2, 3) 并打印",expectedOutput:"(1, 2, 3)"}]},{topicId:"p2_set",questions:[{id:"p2_set_q1",type:"choice",question:"集合（set）最大的特点是？",options:["元素有顺序","元素不重复","允许重复元素","只能放数字"],answerIndex:1,explanation:"集合里的元素不会重复，常用来去重和做集合运算。"},{id:"p2_set_q2",type:"choice",question:"集合用什么符号定义？",options:["方括号 []","圆括号 ()","花括号 {}","尖括号 <>"],answerIndex:2,explanation:"集合用 {} 定义，例如 {1, 2, 3}。"},{id:"p2_set_q3",type:"code",question:"用 & 求两个集合的交集并打印。",starterCode:`# 任务：求集合 a 和 b 的交集并打印
# 提示：交集用 & 运算符
a = {1, 2, 3}
b = {2, 3, 4}`,expectedOutput:"{2, 3}"}]},{topicId:"p2_dict",questions:[{id:"p2_dict_q1",type:"choice",question:"字典用什么符号定义？",options:["方括号 []","圆括号 ()","花括号 {}","尖括号 <>"],answerIndex:2,explanation:'字典用 {} 定义键值对，例如 {"name": "小明"}。'},{id:"p2_dict_q2",type:"choice",question:'d = {"a": 1}，那么 d["a"] 的结果是？',options:["a","1","报错",'{"a": 1}'],answerIndex:1,explanation:'用键取值，d["a"] 返回对应的值 1。'},{id:"p2_dict_q3",type:"code",question:"从字典中取出姓名和年龄并打印。",starterCode:`# 任务：从 student 字典里取出姓名和年龄并打印
student = {"name": "小明", "age": 10}`,expectedOutput:`小明
10`},{id:"p2_dict_q4",type:"blank",question:'补全：字典 d = {"a": 1}，用 d[____] 取出值 1；再新增一个键 b 并赋值 2，写成 d[____] = 2。',blanks:[['"a"',"'a'","a"],['"b"',"'b'","b"]],explanation:"字典用 字典名[键] 取值；给新键赋值就直接 字典名[新键] = 值。"}]},{topicId:"p3_ifelse",questions:[{id:"p3_ifelse_q1",type:"choice",question:"if 后面的条件为 True 时，会执行哪部分代码？",options:["冒号后面缩进的代码块","else 后面的代码","整份文件的代码","什么都不执行"],answerIndex:0,explanation:"条件成立就执行 if 块中缩进的代码，否则执行 else。"},{id:"p3_ifelse_q2",type:"choice",question:"要依次判断多个条件，应该用哪个关键字？",options:["while","elif","def","import"],answerIndex:1,explanation:"elif 可以在 if 后面追加多个条件分支。"},{id:"p3_ifelse_q3",type:"code",question:"判断 age 是否成年（大于等于 18），成年输出文本：成年，否则输出文本：未成年。",starterCode:`# 任务：判断 age 是否成年（大于等于 18）
# 成年输出文本：成年，否则输出文本：未成年
age = 20`,expectedOutput:"成年"},{id:"p3_ifelse_q4",type:"multi",question:"关于 if / elif / else 条件判断，下面哪些说法正确？（多选）",options:["if 那一行末尾要写冒号 :","条件成立时执行缩进的代码块","elif 可以写多个，依次判断","else 后面必须跟一个条件"],answerIndexes:[0,1,2],explanation:"if/elif 后都要加冒号，缩进表示代码块，elif 可多个；else 是兜底分支，后面不再写条件。"}]},{topicId:"p3_while",questions:[{id:"p3_while_q1",type:"choice",question:"while 循环什么时候会停止？",options:["条件变为 False 时","永远不会停止","数到 10 时","条件为 True 时"],answerIndex:0,explanation:"只要条件为 True 就继续循环，条件为 False 时停止。"},{id:"p3_while_q2",type:"choice",question:"下面哪个语句可以立刻跳出循环？",options:["break","pass","continue","return"],answerIndex:0,explanation:"break 会立即结束当前循环；continue 是跳过本次继续下一次。"},{id:"p3_while_q3",type:"code",question:"用 while 循环打印 1 到 3。",starterCode:`# 任务：用 while 循环打印 1 到 3
# 提示：循环体里记得让 count 增加
count = 1`,expectedOutput:`1
2
3`}]},{topicId:"p3_for",questions:[{id:"p3_for_q1",type:"choice",question:"for x in [1, 2, 3] 会循环几次？",options:["1 次","2 次","3 次","4 次"],answerIndex:2,explanation:"列表里有 3 个元素，循环体就执行 3 次。"},{id:"p3_for_q2",type:"choice",question:"range(3) 生成的内容是？",options:["[0, 1, 2]","[1, 2, 3]","[3]","报错"],answerIndex:0,explanation:"range(3) 从 0 开始，生成 0、1、2 三个数。"},{id:"p3_for_q3",type:"code",question:"用 for 循环把名单里的名字逐个打印出来。",starterCode:`# 任务：用 for 循环把 names 里的名字逐个打印
names = ["小明", "小红", "小刚"]`,expectedOutput:`小明
小红
小刚`},{id:"p3_for_q4",type:"blank",question:"补全：for i in range(____) 会循环 5 次；range 默认从数字 ____ 开始。",blanks:[["5"],["0"]],explanation:"range(n) 生成 0 到 n-1 共 n 个数，所以 range(5) 循环 5 次，从 0 开始。"}]},{topicId:"p3_input",questions:[{id:"p3_input_q1",type:"choice",question:"input() 输入的内容是什么类型？",options:["整数","字符串","列表","布尔值"],answerIndex:1,explanation:"input() 一律返回字符串，需要数字时要用 int() 转换。"},{id:"p3_input_q2",type:"choice",question:"想把输入内容当数字用，应该怎么做？",options:["input() 会自动转换","用 int() 转换","用 str() 转换","无法转换"],answerIndex:1,explanation:'例如 age = int(input("年龄："))，先把字符串转成整数。'},{id:"p3_input_q3",type:"code",question:'把字符串数字 "12" 转成整数，再打印它加 1 的结果。',starterCode:'# 任务：把字符串 "12" 转成整数，打印它加 1 的结果',expectedOutput:"13"}]},{topicId:"p3_formatting",questions:[{id:"p3_formatting_q1",type:"choice",question:"下面哪个是 f-string 的正确写法？",options:['f"我的年龄是{age}"','f"我的年龄是age"','"f{age}"',"f'age'"],answerIndex:0,explanation:"f 开头、花括号里放变量，就能把变量插入字符串。"},{id:"p3_formatting_q2",type:"choice",question:'f"{3 + 2}" 的结果是？',options:["5",'"3 + 2"',"报错","3+2"],answerIndex:0,explanation:"花括号里可以是表达式，会先算出结果再插入。"},{id:"p3_formatting_q3",type:"code",question:"用 f-string 打印文本：我叫小派，今年10岁。",starterCode:`# 任务：用 f-string 打印：我叫小派，今年10岁
name = "小派"
age = 10`,expectedOutput:"我叫小派，今年10岁"}]},{topicId:"p4_functions",questions:[{id:"p4_functions_q1",type:"choice",question:"定义函数使用哪个关键字？",options:["function","def","func","lambda"],answerIndex:1,explanation:"用 def 关键字定义函数，例如 def greet():。"},{id:"p4_functions_q2",type:"choice",question:"函数把结果交还给调用方，使用哪个语句？",options:["print","return","break","exit"],answerIndex:1,explanation:"return 会返回结果并结束函数，调用方可以拿到这个值。"},{id:"p4_functions_q3",type:"code",question:"定义一个 greet 函数，传入名字并输出问候语。",starterCode:`# 任务：定义函数 greet(name)，让它打印文本：你好，名字
# 然后调用 greet("小明")`,expectedOutput:"你好，小明"},{id:"p4_functions_q4",type:"multi",question:"关于函数，下面哪些说法正确？（多选）",options:["用 def 关键字定义函数","用 return 把结果交还给调用方","函数可以没有参数","函数定义后必须立刻调用，否则会报错"],answerIndexes:[0,1,2],explanation:"def 定义、return 返回、可以无参；函数定义后不调用不会报错，只是不执行。"},{id:"p4_functions_q5",type:"order",question:"把下面「定义并调用一个函数」的步骤按正确顺序排列。",items:["用 def 写出函数名和参数","缩进写函数体里的代码","用 return 返回结果","在函数外面调用它并接收结果"],correctOrder:[0,1,2,3],explanation:"先 def 定义，再写缩进的函数体，用 return 返回，最后在外部调用。"}]},{topicId:"p4_lambda",questions:[{id:"p4_lambda_q1",type:"choice",question:"lambda 是什么？",options:["一种循环结构","匿名小函数","一种数据类型","注释写法"],answerIndex:1,explanation:"lambda 用来定义一行就能写完的匿名小函数。"},{id:"p4_lambda_q2",type:"choice",question:"(lambda x: x * 2)(3) 的结果是？",options:["6","9","3","报错"],answerIndex:0,explanation:"把 3 传给 x，返回 3 * 2 = 6。"},{id:"p4_lambda_q3",type:"code",question:"用 lambda 定义求平方的小函数，计算 4 的平方。",starterCode:"# 任务：用 lambda 定义一个求平方的小函数，打印 4 的平方",expectedOutput:"16"}]},{topicId:"p4_array",questions:[{id:"p4_array_q1",type:"choice",question:"array 和普通列表的主要区别是？",options:["array 只能放同类型数据，更紧凑高效","两者完全一样","array 容量更大","array 不能遍历"],answerIndex:0,explanation:"array 要求元素类型一致，内存更紧凑；日常用列表就够。"},{id:"p4_array_q2",type:"choice",question:"Python 内置的可变序列类型叫什么？",options:["array","list","listarray","arr"],answerIndex:1,explanation:"list 是 Python 内置的列表类型，[1, 2, 3] 就是列表。"},{id:"p4_array_q3",type:"code",question:"用 sum() 对列表求和并打印。",starterCode:`# 任务：用 sum() 计算列表的和并打印
nums = [1, 2, 3, 4]`,expectedOutput:"10"}]},{topicId:"p4_class",questions:[{id:"p4_class_q1",type:"choice",question:"定义类使用哪个关键字？",options:["class","object","def","struct"],answerIndex:0,explanation:"用 class 关键字定义类，例如 class Dog:。"},{id:"p4_class_q2",type:"choice",question:"创建类的一个对象（实例化）用哪种写法？",options:["Dog.new()","Dog()","new Dog()","class Dog"],answerIndex:1,explanation:"像调用函数一样 Dog() 就能创建对象。"},{id:"p4_class_q3",type:"code",question:"定义一个 Dog 类，创建对象并调用它的 bark 方法。",starterCode:`# 任务：定义一个 Dog 类，bark 方法打印文本：汪汪
# 然后创建对象并调用 bark()`,expectedOutput:"汪汪"}]},{topicId:"p4_inheritance",questions:[{id:"p4_inheritance_q1",type:"choice",question:"子类继承父类后，会怎样？",options:["自动拥有父类的方法和属性","失去所有功能","必须重写所有方法","无法创建对象"],answerIndex:0,explanation:"继承让子类直接复用父类的代码，只需写自己特有的部分。"},{id:"p4_inheritance_q2",type:"choice",question:"让 Dog 继承 Animal，正确写法是？",options:["class Dog(Animal):","class Dog extends Animal:","class Dog -> Animal:","class Dog inherit Animal:"],answerIndex:0,explanation:"类名后加圆括号写上父类即可继承。"},{id:"p4_inheritance_q3",type:"code",question:"让 Dog 继承 Animal，并调用父类的 speak 方法。",starterCode:`# 任务：让 Dog 继承 Animal，创建 Dog 对象并调用 speak()
class Animal:
    def speak(self):
        print("动物叫")`,expectedOutput:"动物叫"}]},{topicId:"p4_iterators",questions:[{id:"p4_iterators_q1",type:"choice",question:"迭代器每次取一个元素，使用哪个函数？",options:["next()","push()","pop()","shift()"],answerIndex:0,explanation:"next() 每次返回迭代器的下一个元素。"},{id:"p4_iterators_q2",type:"choice",question:"for 循环遍历可迭代对象时，背后调用的是？",options:["迭代器协议","递归","多线程","指针运算"],answerIndex:0,explanation:"for 循环本质上就是不断调用迭代器的 next 直到取完。"},{id:"p4_iterators_q3",type:"code",question:"把列表转成迭代器，用 next() 取前两个元素。",starterCode:`# 任务：用 next() 从迭代器里取前两个元素并打印
it = iter([10, 20, 30])`,expectedOutput:`10
20`}]},{topicId:"p4_polymorphism",questions:[{id:"p4_polymorphism_q1",type:"choice",question:"多态带来的好处是？",options:["不同类型对象可以用同一套代码统一调用","代码运行更快","不需要定义类","减少内存占用"],answerIndex:0,explanation:"只要对象都有同名方法，就能用循环统一调用，互不干扰。"},{id:"p4_polymorphism_q2",type:"choice",question:"两个类有同名方法，调用时会发生什么？",options:["各自执行自己的方法","程序报错","只执行第一个类的","随机执行一个"],answerIndex:0,explanation:"多态让每个对象调用自己的同名方法，互不影响。"},{id:"p4_polymorphism_q3",type:"code",question:"猫和狗都有 make_sound 方法，用循环统一调用。",starterCode:`# 任务：猫和狗都有 make_sound 方法，用 for 循环统一调用
class Cat:
    def make_sound(self):
        print("喵喵")

class Dog:
    def make_sound(self):
        print("汪汪")`,expectedOutput:`喵喵
汪汪`}]},{topicId:"p4_scope",questions:[{id:"p4_scope_q1",type:"choice",question:"函数内部定义的变量属于？",options:["局部变量","全局变量","常量","静态变量"],answerIndex:0,explanation:"函数内定义的变量是局部的，离开函数就不能访问。"},{id:"p4_scope_q2",type:"choice",question:"想在函数内修改全局变量，需要先做什么？",options:["用 global 声明","直接修改即可","用 local 声明","无法修改"],answerIndex:0,explanation:"用 global 声明后，函数内才能修改全局变量。"},{id:"p4_scope_q3",type:"code",question:"在函数内读取全局变量并打印。",starterCode:`# 任务：在函数 show() 里读取全局变量 message 并打印
# 然后调用 show()
message = "你好"`,expectedOutput:"你好"}]},{topicId:"p5_modules",questions:[{id:"p5_modules_q1",type:"choice",question:"导入模块使用哪个关键字？",options:["include","import","using","require"],answerIndex:1,explanation:"用 import 导入模块，例如 import math。"},{id:"p5_modules_q2",type:"choice",question:"import math 之后，求 9 的平方根怎么写？",options:["math.sqrt(9)","sqrt(9)","math->sqrt(9)","sqrt.math(9)"],answerIndex:0,explanation:"用 模块名.函数名 的方式调用模块里的函数。"},{id:"p5_modules_q3",type:"code",question:"导入 math，计算 16 的平方根并打印。",starterCode:"# 任务：导入 math，打印 16 的平方根",expectedOutput:"4.0"},{id:"p5_modules_q4",type:"order",question:"把下面「使用一个第三方库」的步骤按正确顺序排列。",items:["用 pip install 安装这个库","在代码顶部用 import 导入","查看文档了解有哪些函数","用 模块名.函数名() 调用"],correctOrder:[0,2,1,3],explanation:"先安装，再了解用法，然后 import 导入，最后在代码里调用。"}]},{topicId:"p5_datetime",questions:[{id:"p5_datetime_q1",type:"choice",question:"处理日期时间，应该用哪个模块？",options:["time","datetime","date","clock"],answerIndex:1,explanation:"datetime 模块提供了日期、时间、时间差等常用功能。"},{id:"p5_datetime_q2",type:"choice",question:"datetime.date(2026, 1, 1) 表示什么？",options:["2026年1月1日这个日期","一个时间戳","一个字符串","程序报错"],answerIndex:0,explanation:"date(年, 月, 日) 创建对应的日期对象。"},{id:"p5_datetime_q3",type:"code",question:"计算 1 月 5 日比 1 月 1 日晚几天。",starterCode:`# 任务：计算 1 月 5 日比 1 月 1 日晚几天
# 提示：两个日期相减后取 .days
from datetime import date
d1 = date(2026, 1, 1)
d2 = date(2026, 1, 5)`,expectedOutput:"4"}]},{topicId:"p5_math",questions:[{id:"p5_math_q1",type:"choice",question:"圆周率 π 在 math 模块中的写法是？",options:["math.pi","math.π","math.PI","pi()"],answerIndex:0,explanation:"math.pi 就是圆周率常量，约等于 3.14159。"},{id:"p5_math_q2",type:"choice",question:"向下取整（去掉小数部分）用哪个函数？",options:["math.floor","math.ceil","math.round","math.abs"],answerIndex:0,explanation:"floor 向下取整，ceil 向上取整。"},{id:"p5_math_q3",type:"code",question:"计算半径 5 的圆面积（π * r * r），保留 2 位小数。",starterCode:`# 任务：计算半径 5 的圆的面积（π * r * r），保留 2 位小数
import math
r = 5`,expectedOutput:"78.54"}]},{topicId:"p5_json",questions:[{id:"p5_json_q1",type:"choice",question:"把 Python 对象转成 JSON 字符串用哪个函数？",options:["json.loads","json.dumps","json.parse","json.stringify"],answerIndex:1,explanation:"dumps 把 Python 对象打包成 JSON 字符串。"},{id:"p5_json_q2",type:"choice",question:"把 JSON 字符串转回 Python 对象用哪个函数？",options:["json.loads","json.dumps","json.read","json.open"],answerIndex:0,explanation:"loads 把 JSON 字符串解析成 Python 对象。"},{id:"p5_json_q3",type:"code",question:"把字典转成 JSON 字符串并打印（保留中文）。",starterCode:`# 任务：把 data 字典转成 JSON 字符串并打印（保留中文）
import json
data = {"name": "小明", "age": 10}`,expectedOutput:'{"name": "小明", "age": 10}'},{id:"p5_json_q4",type:"multi",question:"关于 JSON 格式，下面哪些说法正确？（多选）",options:["JSON 的字符串必须用双引号","JSON 里的 null 对应 Python 的 None","JSON 里可以写 // 注释","JSON 数组用方括号 [] 表示"],answerIndexes:[0,1,3],explanation:"JSON 用双引号、null 对应 None、数组用 []；JSON 不支持注释。"}]},{topicId:"p5_regex",questions:[{id:"p5_regex_q1",type:"choice",question:"Python 的正则表达式模块叫什么？",options:["re","regex","reg","pattern"],answerIndex:0,explanation:"正则模块名是 re，例如 import re。"},{id:"p5_regex_q2",type:"choice",question:"re.findall 的作用是？",options:["找出所有匹配的内容","替换匹配内容","删除匹配内容","编译正则"],answerIndex:0,explanation:"findall 会返回一个列表，包含所有匹配的结果。"},{id:"p5_regex_q3",type:"code",question:"用正则找出字符串里的所有数字。",starterCode:`# 任务：用正则找出 "a1b22c333" 里的所有数字
import re`,expectedOutput:"['1', '22', '333']"}]},{topicId:"p5_pip",questions:[{id:"p5_pip_q1",type:"choice",question:"安装第三方库使用哪个命令？",options:["pip install 库名","pip download 库名","import 库名","install 库名"],answerIndex:0,explanation:"pip install 是安装第三方库的标准命令。"},{id:"p5_pip_q2",type:"choice",question:"查看当前安装了哪些库，用哪个命令？",options:["pip list","pip show all","pip info","pip view"],answerIndex:0,explanation:"pip list 会列出所有已安装的库和版本。"},{id:"p5_pip_q3",type:"choice",question:"导入一个库之前，首先要做什么？",options:["确保它已安装，再 import","先写注释","先运行 print","先保存文件"],answerIndex:0,explanation:"第三方库要先安装成功，import 才能找到它。"}]},{topicId:"p5_tryexcept",questions:[{id:"p5_tryexcept_q1",type:"choice",question:"捕获异常使用什么结构？",options:["try / except","if / else","for / break","while / continue"],answerIndex:0,explanation:"把可能出错的代码放在 try 里，出错时执行 except 分支。"},{id:"p5_tryexcept_q2",type:"choice",question:"程序发生异常且被 except 捕获后，会发生什么？",options:["程序崩溃退出","继续执行 except 里的代码","自动修复错误","跳过整个文件"],answerIndex:1,explanation:"捕获后程序不会崩溃，会执行 except 分支的代码。"},{id:"p5_tryexcept_q3",type:"code",question:"捕获除以 0 的异常，输出友好提示。",starterCode:`# 任务：捕获除以 0 的异常，输出文本：不能除以 0
# 提示：用 try / except ZeroDivisionError`,expectedOutput:"不能除以 0"},{id:"p5_tryexcept_q4",type:"order",question:"把下面「try / except 异常处理」的执行顺序排正确。",items:["try 里的正常代码开始执行","某一行代码抛出异常","跳到对应的 except 分支处理","处理完后继续执行后面的代码"],correctOrder:[0,1,2,3],explanation:"先执行 try 里的代码，出错时跳到 except，处理完再继续往后走。"}]},{topicId:"p5_file",questions:[{id:"p5_file_q1",type:"choice",question:"打开文件使用哪个函数？",options:["open()","read()","file()","load()"],answerIndex:0,explanation:"open() 打开文件并返回文件对象，read/write 都是它提供的方法。"},{id:"p5_file_q2",type:"choice",question:"以写入模式打开文件用哪个模式符？",options:['"w"','"r"','"a"','"x"'],answerIndex:0,explanation:'"w" 是写入模式（会覆盖原内容），"r" 是只读模式。'},{id:"p5_file_q3",type:"code",question:"把文本 你好 写入 test.txt，再读出来打印。",starterCode:`# 任务：把文本 你好 写入 test.txt，再读出来打印
# 提示：可以用 with open(...) 打开文件`,expectedOutput:"你好"},{id:"p5_file_q4",type:"blank",question:"补全：打开文件用内置函数 ____()；用 ____ 语句打开文件，结束后会自动关闭。",blanks:[["open"],["with"]],explanation:"open() 打开文件；with open(...) 会在缩进块结束后自动关闭文件，最省心。"}]},{topicId:"p6_mpl_start",questions:[{id:"p6_mpl_start_q1",type:"choice",question:"画折线图使用哪个函数？",options:["plt.plot()","plt.bar()","plt.scatter()","plt.pie()"],answerIndex:0,explanation:"plot 把点连成线，是画折线图的基础函数。"},{id:"p6_mpl_start_q2",type:"choice",question:"画柱状图使用哪个函数？",options:["plt.plot()","plt.bar()","plt.line()","plt.hist()"],answerIndex:1,explanation:"bar 用柱子高度表示数值大小，适合对比分类数据。"},{id:"p6_mpl_start_q3",type:"code",question:"用非交互后端画一张折线图，输出提示文字。",starterCode:`# 任务：用非交互后端（Agg）画一条折线图，并输出文本：绘图完成
# 提示：import matplotlib 后先 matplotlib.use("Agg")，再导入 pyplot`,expectedOutput:"绘图完成"}]}],qv=[{topicId:"db_what",questions:[{id:"db_what_q1",type:"choice",question:"和 Python 字典相比，数据库最主要的优势是？",options:["语法更简单","数据长期保存且能按条件快速查找","不需要写代码","只能存数字"],answerIndex:1,explanation:"字典里的数据一关程序就消失；数据库能把数据存到硬盘，并支持索引快速查询。"},{id:"db_what_q2",type:"choice",question:"关系型数据库里，一行记录通常对应？",options:["一个字段","一条完整的数据（如一个同学）","一张表","一个程序"],answerIndex:1,explanation:"表中每一行是一条记录，每一列是一个字段（如姓名、年龄）。"},{id:"db_what_q3",type:"code",question:"给定书目列表，用列表推导式挑出价格大于等于 40 元的书名并逐行打印。",starterCode:`# 任务：打印价格 >= 40 的书名，每行一个
books = [
    {"title": "西游", "price": 45},
    {"title": "三国", "price": 60},
    {"title": "水浒", "price": 38},
]`,expectedOutput:`西游
三国`},{id:"db_what_q4",type:"multi",question:"关于关系型数据库的表，下面哪些说法正确？（多选）",options:["一行就是一条完整记录","一列就是一个字段（如姓名、年龄）","主键用来唯一标识每一行","表里所有列的数据类型必须相同"],answerIndexes:[0,1,2],explanation:"行是记录、列是字段、主键唯一；不同列可以有不同类型，比如姓名是文本、年龄是整数。"}]},{topicId:"db_sqlite_what",questions:[{id:"db_sqlite_what_q1",type:"choice",question:"关于 SQLite，下列说法正确的是？",options:["需要单独安装数据库服务器","整个数据库就是一个文件，Python 自带支持","只能在 Linux 上运行","必须设置账号密码"],answerIndex:1,explanation:"SQLite 零配置、单文件，通过 Python 标准库 sqlite3 直接使用。"},{id:"db_sqlite_what_q2",type:"choice",question:'sqlite3.connect(":memory:") 的作用是？',options:["连接硬盘上的永久文件","在内存中建一个临时数据库","清空数据库","删除所有表"],answerIndex:1,explanation:":memory: 表示内存临时库，程序结束即清空，适合练习测试。"},{id:"db_sqlite_what_q3",type:"code",question:"连接内存数据库，执行 SELECT 1 + 1 并把结果打印出来。",starterCode:`# 任务：连接 :memory: 数据库，查询 1+1 并打印结果
import sqlite3`,expectedOutput:"2"},{id:"db_sqlite_what_q4",type:"blank",question:"补全：SQLite 整个数据库就是一个 ____ ；连接临时内存数据库时，地址写 ____ 。",blanks:[["文件"],[":memory:"]],explanation:'SQLite 零配置，一个文件就是一个库；":memory:" 在内存里建临时库，程序结束即清空。'}]},{topicId:"db_connect",questions:[{id:"db_connect_q1",type:"choice",question:"建表语句用哪个关键字？",options:["NEW TABLE","CREATE TABLE","MAKE TABLE","NEW DB"],answerIndex:1,explanation:"CREATE TABLE 表名(字段 类型, ...) 用来创建表。"},{id:"db_connect_q2",type:"choice",question:"INTEGER PRIMARY KEY 字段的作用是？",options:["存储文本","作为自增的唯一编号","限制取值范围","建立索引但不唯一"],answerIndex:1,explanation:"主键是每行的唯一标识，INTEGER PRIMARY KEY 还会自动递增。"},{id:"db_connect_q3",type:"blank",question:"建一张商品表：id 整数主键，name 文本类型，price 小数类型。填出 price 的类型：price ____ 。",blanks:[["REAL"]],explanation:"SQLite 里整数用 INTEGER，小数用 REAL，文本用 TEXT。"},{id:"db_connect_q4",type:"blank",question:"补全：建表语句是 CREATE ____ 表名(...)；整数类型写 ____ ，文本类型写 TEXT。",blanks:[["TABLE"],["INTEGER"]],explanation:"CREATE TABLE 表名(字段 类型) 用来建表；整数用 INTEGER，文本用 TEXT。"},{id:"db_connect_q5",type:"order",question:"把下面「连接数据库并建表」的步骤排正确。",items:["用 sqlite3.connect 连接数据库文件","创建 cursor 游标","执行 CREATE TABLE 语句","调用 commit() 提交"],correctOrder:[0,1,2,3],explanation:"先 connect 连接，再建游标，用游标执行建表语句，最后 commit 保存。"}]},{topicId:"db_insert",questions:[{id:"db_insert_q1",type:"choice",question:"往表里插入一行数据用哪条语句？",options:["ADD ROW","INSERT INTO","PUT INTO","ADD TO"],answerIndex:1,explanation:"INSERT INTO 表(字段) VALUES(值) 插入记录。"},{id:"db_insert_q2",type:"multi",question:"关于 executemany 和占位符 ?，下列哪些说法正确？（多选）",options:["? 由 sqlite3 自动转义，避免引号问题","一次可以插入多行数据","插入后必须调用 commit() 才生效","占位符只能用于查询，不能用于插入"],answerIndexes:[0,1,2],explanation:"占位符既用于插入也用于查询；executemany 批量插入，改完必须 commit。"},{id:"db_insert_q3",type:"code",question:"建 fruits 表并插入三种水果（苹果 5.5、香蕉 3.0、橙子 4.2），最后用 COUNT(*) 打印水果种类数。",starterCode:`# 任务：插入三种水果后，打印种类数
import sqlite3`,expectedOutput:"3"},{id:"db_insert_q4",type:"blank",question:"补全：插入一行数据用 INSERT ____ 表名(...)；插入或修改数据后，必须调用 ____() 才真正写入数据库。",blanks:[["INTO"],["commit"]],explanation:"INSERT INTO 表(字段) VALUES(值) 插入记录；改完一定要 commit 才生效。"},{id:"db_insert_q5",type:"order",question:"把下面「插入数据并查询」的步骤排正确。",items:["用 cursor.execute 执行 INSERT 语句","调用 commit() 提交事务","用 cursor.execute 执行 SELECT 查询","用 fetchall() 取出所有结果行"],correctOrder:[0,1,2,3],explanation:"先插入并提交，再执行 SELECT，最后 fetchall 取结果。"}]},{topicId:"db_select",questions:[{id:"db_select_q1",type:"choice",question:"要筛选「成绩大于 80」的行，应在 SELECT 后加？",options:["IF score > 80","WHERE score > 80","HAVE score > 80","WHEN score > 80"],answerIndex:1,explanation:"WHERE 子句后跟筛选条件。"},{id:"db_select_q2",type:"choice",question:"fetchall() 的作用是？",options:["取一行结果","取全部结果行","删除结果","统计行数"],answerIndex:1,explanation:"fetchall() 返回所有行的列表，fetchone() 只返回一行。"},{id:"db_select_q3",type:"code",question:"建 products 表（铅笔 2.0、笔记本 8.5、钢笔 15.0、橡皮 1.5），打印价格小于 10 的商品名和价格。",starterCode:`# 任务：打印价格 < 10 的商品，每行：名称 价格
import sqlite3`,expectedOutput:`铅笔 2.0
笔记本 8.5
橡皮 1.5`},{id:"db_select_q4",type:"multi",question:"关于 SELECT 查询，下面哪些说法正确？（多选）",options:["WHERE 用来筛选符合条件的行","ORDER BY 用来排序","LIMIT 用来限制返回的行数","SELECT * 表示只查第一列"],answerIndexes:[0,1,2],explanation:"WHERE 筛行、ORDER BY 排序、LIMIT 限量；SELECT * 是查所有列，不是第一列。"},{id:"db_select_q5",type:"order",question:"把下面「查询并打印数据」的步骤排正确。",items:["写好 SELECT ... WHERE ... 语句","用 cursor.execute 执行这条 SQL","用 fetchall() 拿到所有结果行","用 for 循环逐行打印"],correctOrder:[0,1,2,3],explanation:"先写 SQL，再 execute 执行，然后 fetchall 取结果，最后循环打印。"}]},{topicId:"db_update_delete",questions:[{id:"db_update_delete_q1",type:"choice",question:"修改某一行成绩的正确语句是？",options:["CHANGE students SET score=90","UPDATE students SET score=90 WHERE name='小林'","SET score=90 FROM students","MODIFY students score=90"],answerIndex:1,explanation:"UPDATE 表 SET 字段=值 WHERE 条件，务必带 WHERE。"},{id:"db_update_delete_q2",type:"choice",question:"忘记写 WHERE 的 UPDATE 语句会怎样？",options:["只改第一行","报错","把表里所有行的该字段都改掉","什么都不做"],answerIndex:2,explanation:"不带 WHERE 的 UPDATE/DELETE 会影响全表，是最危险的新手错误。"},{id:"db_update_delete_q3",type:"code",question:"建 books 表（西游 45、三国 60、水浒 38），把水浒价格改成 42，再按插入顺序打印所有书名和价格。",starterCode:`# 任务：更新水浒价格为 42，然后打印全部书
import sqlite3`,expectedOutput:`西游 45.0
三国 60.0
水浒 42.0`},{id:"db_update_delete_q4",type:"blank",question:"补全：修改数据用 UPDATE 表名 SET 字段=值 ____ 条件；删除整行用 ____ FROM 表名。",blanks:[["WHERE"],["DELETE"]],explanation:"UPDATE ... WHERE ... 修改符合条件的行；DELETE FROM 表名 WHERE ... 删除行；一定要带 WHERE。"}]},{topicId:"db_sort_agg",questions:[{id:"db_sort_agg_q1",type:"choice",question:"要按成绩从高到低排列并取前 3 名，正确写法是？",options:["ORDER BY score LIMIT 3","ORDER BY score DESC LIMIT 3","SCORE TOP 3","SORT score FIRST 3"],answerIndex:1,explanation:"DESC 降序，LIMIT 3 取前三行。"},{id:"db_sort_agg_q2",type:"choice",question:"统计某列平均值用哪个函数？",options:["TOTAL()","AVG()","MEAN()","AVERAGE()"],answerIndex:1,explanation:"SQLite 用 AVG() 求平均，另有 COUNT/SUM/MAX/MIN。"},{id:"db_sort_agg_q3",type:"code",question:"建 sales 表（上海 300、上海 500、北京 200、北京 400、北京 600），按城市分组打印总销售额。",starterCode:`# 任务：按城市分组打印总销售额，格式：城市 总销售额=金额
import sqlite3`,expectedOutput:`上海 总销售额=800.0
北京 总销售额=1200.0`},{id:"db_sort_agg_q4",type:"multi",question:"下面哪些是 SQLite 里的聚合函数？（多选）",options:["COUNT(*)","SUM(列)","AVG(列)","PRINT(列)"],answerIndexes:[0,1,2],explanation:"COUNT 计数、SUM 求和、AVG 平均，另有 MAX/MIN；没有 PRINT 这个 SQL 函数。"}]},{topicId:"db_param",questions:[{id:"db_param_q1",type:"choice",question:"在 sqlite3 中，查询参数推荐怎么传？",options:["用 f-string 拼进 SQL","用 + 拼接字符串","SQL 里写 ?，参数作为元组传给 execute","直接写在 SQL 字符串里"],answerIndex:2,explanation:"占位符 ? 配合参数元组，自动转义，安全且不会因引号报错。"},{id:"db_param_q2",type:"choice",question:"只有一个参数时，参数元组应该写成？",options:["(keyword)","(keyword,)","[keyword]","keyword"],answerIndex:1,explanation:"单元素元组必须带尾逗号 (keyword,)，否则只是普通值。"},{id:"db_param_q3",type:"code",question:"建 books 表（西游 45、三国 60），用占位符 ? 查询价格小于 50 的书，打印书名和价格。",starterCode:`# 任务：用 ? 占位符查询 price < 50 的书
import sqlite3`,expectedOutput:"西游 45.0"},{id:"db_param_q4",type:"multi",question:"关于 sqlite3 的 ? 占位符参数化查询，下面哪些说法正确？（多选）",options:["能防止 SQL 注入，更安全","参数作为元组传给 execute","引号会被自动处理，不会报错","占位符只能用于查询，不能用于插入"],answerIndexes:[0,1,2],explanation:"占位符既用于查询也用于插入；它自动转义引号，安全且不会因引号出错。"}]},{topicId:"db_transaction",questions:[{id:"db_transaction_q1",type:"choice",question:"事务中撤销所有未提交修改用哪个方法？",options:["cancel()","rollback()","undo()","reset()"],answerIndex:1,explanation:"rollback() 回滚本次事务，commit() 才是提交生效。"},{id:"db_transaction_q2",type:"order",question:"把银行转账的正确步骤排序：A 给 B 加钱、A 扣钱、出错时回滚、全部成功后提交。",items:["给 B 的账户加上对应金额","从 A 的账户扣除对应金额","若中途异常则 rollback","两笔都成功后 commit"],correctOrder:[1,0,2,3],explanation:"先扣后加，包在 try/except 里，异常回滚，正常才提交。"},{id:"db_transaction_q3",type:"code",question:"建 wallet 表（甲 200、乙 50），让甲给乙转 100，提交后打印两人余额。",starterCode:`# 任务：甲给乙转 100，提交后打印 owner 和 money
import sqlite3`,expectedOutput:`甲 100.0
乙 150.0`},{id:"db_transaction_q4",type:"order",question:"把下面「使用 SQLite 连接」的完整生命周期排正确。",items:["用 sqlite3.connect 连接数据库","用 cursor.execute 执行 SQL 语句","一切正常时调用 commit() 提交","用完后调用 close() 关闭连接"],correctOrder:[0,1,2,3],explanation:"先连接，再执行 SQL，正常就 commit，最后 close 关闭；出错时改用 rollback。"}]}],Rv=[{topicId:"sp_what",questions:[{id:"sp_what_q1",type:"choice",question:"在数据分析流程里，爬虫的主要作用是？",options:["画图表","自动从网页收集数据","设计网页布局","编译程序"],answerIndex:1,explanation:"爬虫负责获取数据，pandas 负责清洗和统计，matplotlib 负责画图。"},{id:"sp_what_q2",type:"choice",question:"pandas 中一整张表叫什么？",options:["Series","DataFrame","List","Dict"],answerIndex:1,explanation:"DataFrame 是二维表格；Series 只是其中一列。"},{id:"sp_what_q3",type:"code",question:"用 pandas 建一张水果价格表（苹果 5.5、香蕉 3.0、橙子 4.2），打印平均价格。",starterCode:`# 任务：建表后打印 价格 列的平均值
import pandas as pd`,expectedOutput:"平均价格: 4.233333333333333"}]},{topicId:"sp_series",questions:[{id:"sp_series_q1",type:"choice",question:"Series 是什么？",options:["一张二维表","带标签的一列数据","一个字典","一段代码"],answerIndex:1,explanation:"Series 是一维数据列，DataFrame 由多个 Series 组成。"},{id:"sp_series_q2",type:"choice",question:"求一列数据的平均值用哪个方法？",options:[".average()",".mean()",".avg()",".middle()"],answerIndex:1,explanation:"pandas 用 .mean() 求平均，另有 sum/max/min/count。"},{id:"sp_series_q3",type:"code",question:"用 Series 存价格 [5.5, 3.0, 4.2, 6.8]，打印平均价格和最高价。",starterCode:`# 任务：创建 prices 后打印 mean 和 max
import pandas as pd`,expectedOutput:`平均价格: 4.875
最贵: 6.8`},{id:"sp_series_q4",type:"blank",question:"补全：pandas 里单独一列带标签的数据叫 ____ ；求这列的平均值用 ____() 方法。",blanks:[["Series"],["mean"]],explanation:"Series 是一维带标签的一列；求平均用 .mean()，另有 sum/max/min/count。"}]},{topicId:"sp_dataframe",questions:[{id:"sp_dataframe_q1",type:"choice",question:"创建 DataFrame 用哪个函数？",options:["pd.DataFrame()","pd.Table()","pd.Series()","pd.Frame()"],answerIndex:0,explanation:"pd.DataFrame(字典) 创建二维表，key 是列名。"},{id:"sp_dataframe_q2",type:"choice",question:"df.shape 返回 (3, 3) 表示？",options:["3 行 3 列","3 列 3 行的值相同","文件大小","3 个索引"],answerIndex:0,explanation:"shape 返回 (行数, 列数)。"},{id:"sp_dataframe_q3",type:"code",question:"建表（上海 300、北京 450、广州 260），打印城市个数和平均销售额。",starterCode:`# 任务：打印城市个数与销售额平均值
import pandas as pd`,expectedOutput:`共 3 个城市
平均销售额: 336.6666666666667`},{id:"sp_dataframe_q4",type:"multi",question:"关于 DataFrame，下面哪些说法正确？（多选）",options:["它是一张二维表格（行和列）","可以用字典创建，字典的键就是列名","用 df.shape 可以看有几行几列","DataFrame 里只能存放数字"],answerIndexes:[0,1,2],explanation:"DataFrame 是二维表，字典建表、shape 看行列；它可以同时存文字和数字。"}]},{topicId:"sp_filter",questions:[{id:"sp_filter_q1",type:"choice",question:"筛选「价格小于 10」的行，正确写法是？",options:['df[df["价格"] < 10]',"df.where(价格<10)","df.filter(价格)","df[价格 < 10]"],answerIndex:0,explanation:'把条件表达式放进方括号，列名用 df["列名"]。'},{id:"sp_filter_q2",type:"choice",question:"多条件「上海 且 成绩大于 80」用什么连接？",options:["and","&","+","&&"],answerIndex:1,explanation:"pandas 用 & 表示且、| 表示或，每个条件要加圆括号。"},{id:"sp_filter_q3",type:"code",question:"建商品表（铅笔 2.0、笔记本 8.5、钢笔 15.0、橡皮 1.5），筛选价格小于 10 的商品，打印数量。",starterCode:`# 任务：筛选后打印符合条件的行数
import pandas as pd`,expectedOutput:"10 元以下商品数量: 3"},{id:"sp_filter_q4",type:"multi",question:"关于 pandas 多条件筛选，下面哪些说法正确？（多选）",options:["多个条件之间用 & 表示且、| 表示或","每个条件要用圆括号包起来",'列名写成 df["列名"]',"多个条件直接用英文 and 连接"],answerIndexes:[0,1,2],explanation:"pandas 用 & 和 |，条件加圆括号；这里不能用 and，会报错。"}]},{topicId:"sp_groupby",questions:[{id:"sp_groupby_q1",type:"choice",question:"按城市分组求平均销售额，正确写法是？",options:['df.groupby("城市")["销售额"].mean()','df.mean("城市")','df.group("销售额")','df.pivot("城市")'],answerIndex:0,explanation:"groupby(分组列)[目标列].聚合方法()。"},{id:"sp_groupby_q2",type:"choice",question:"groupby 后调用 .count() 是统计什么？",options:["每组的行数","每组的平均值","每组最大值","缺失值数量"],answerIndex:0,explanation:"count 统计每组有多少行记录。"},{id:"sp_groupby_q3",type:"code",question:"建成绩表（一班 80、一班 90、二班 70、二班 85），按班级分组打印平均分。",starterCode:`# 任务：按班级分组求成绩平均分，打印平均值即可
import pandas as pd`,expectedOutput:{mode:"regex",pattern:"一班\\s+85\\.0\\s*二班\\s+77\\.5",flags:"s"}},{id:"sp_groupby_q4",type:"order",question:"把下面「用 groupby 做分组统计」的步骤排正确。",items:['用 df.groupby("城市") 按城市分组','选中要统计的列，如 ["销售额"]',"调用 .sum() 或 .mean() 做聚合","print 打印统计结果"],correctOrder:[0,1,2,3],explanation:"先按列分组，再选目标列，接着调用聚合函数，最后打印结果。"}]},{topicId:"sp_csv",questions:[{id:"sp_csv_q1",type:"choice",question:"读取 CSV 文件用哪个函数？",options:["pd.read_csv()","pd.open_csv()","pd.load()","pd.csv_read()"],answerIndex:0,explanation:'pd.read_csv("文件路径") 读成 DataFrame。'},{id:"sp_csv_q2",type:"choice",question:"CSV 文件用什么分隔列？",options:["分号","逗号（或制表符）","竖线","空格"],answerIndex:1,explanation:"CSV 即逗号分隔值，每行内各列用逗号分隔。"},{id:"sp_csv_q3",type:"code",question:"把 sales.csv 读入后打印平均销售额（上海 300、北京 450、广州 260）。",starterCode:`import tempfile
from pathlib import Path
import pandas as pd

with tempfile.TemporaryDirectory() as tmp:
    path = Path(tmp) / "sales.csv"
    path.write_text("城市,销售额\\n上海,300\\n北京,450\\n广州,260", encoding="utf-8")`,expectedOutput:"平均销售额: 336.6666666666667"},{id:"sp_csv_q4",type:"blank",question:"补全：把 CSV 文件读成 DataFrame 用 pd.____()；把 DataFrame 存成 CSV 文件用 df.____()。",blanks:[["read_csv"],["to_csv"]],explanation:"pd.read_csv 读文件成表，df.to_csv 把表写回文件。"}]},{topicId:"sp_http",questions:[{id:"sp_http_q1",type:"choice",question:"HTTP 请求中最常见的获取数据方法是？",options:["POST","GET","DELETE","PUT"],answerIndex:1,explanation:"GET 用于获取页面/数据，POST 用于提交数据。"},{id:"sp_http_q2",type:"choice",question:"状态码 404 表示？",options:["成功","页面不存在","无权限","服务器错误"],answerIndex:1,explanation:"200 成功、404 不存在、403 无权限、500 服务器错误。"},{id:"sp_http_q3",type:"choice",question:"用 requests 拿到响应后，读取状态码和正文分别用？",options:["resp.status_code 和 resp.text","resp.code 和 resp.body","resp.status 和 resp.content","resp.header 和 resp.data"],answerIndex:0,explanation:"status_code 是状态码，text 是正文；json() 把 JSON 正文转成字典。"},{id:"sp_http_q4",type:"multi",question:"关于 HTTP 状态码，下面哪些说法正确？（多选）",options:["200 表示请求成功","404 表示页面不存在","500 表示服务器内部出错","301 表示客户端自己写错了"],answerIndexes:[0,1,2],explanation:"2xx 成功、4xx 客户端错误、5xx 服务器错误；301 是重定向，不是请求写错。"}]},{topicId:"sp_html",questions:[{id:"sp_html_q1",type:"choice",question:"HTML 中表格的行用哪个标签？",options:["<td>","<tr>","<table>","<row>"],answerIndex:1,explanation:"<tr> 是表格行，<td> 是行内单元格。"},{id:"sp_html_q2",type:"choice",question:"网页标题通常包在哪个标签里？",options:["<p>","<h1>（或标题标签）","<div>","<li>"],answerIndex:1,explanation:"<h1>~<h6> 是各级标题，<p> 是段落。"},{id:"sp_html_q3",type:"code",question:"给定 HTML：<ul><li>铅笔</li><li>笔记本</li><li>钢笔</li></ul>，打印其中列表项 <li> 的数量。",starterCode:`# 任务：用 str.count 统计 <li> 出现次数
html = "<ul><li>铅笔</li><li>笔记本</li><li>钢笔</li></ul>"`,expectedOutput:"列表项数量: 3"},{id:"sp_html_q4",type:"blank",question:"补全：HTML 表格里，一行用 <____> 标签；行里的一个单元格用 <____> 标签。",blanks:[["tr"],["td"]],explanation:"<tr> 是表格行，<td> 是行内单元格；<table> 才是整张表。"}]},{topicId:"sp_requests",questions:[{id:"sp_requests_q1",type:"choice",question:"用 requests 获取网页内容的正确写法是？",options:["requests.get(url)","requests.fetch(url)","requests.html(url)","requests.open(url)"],answerIndex:0,explanation:"requests.get(url) 发送 GET 请求，resp.text 取内容。"},{id:"sp_requests_q2",type:"choice",question:"用 requests 抓取网页前，需要具备什么条件？",options:["安装 requests 库并联网","必须安装浏览器插件","只能在 Windows 上运行","必须使用 HTTPS 代理"],answerIndex:0,explanation:"requests 是第三方库，首次运行会提示安装；抓取还需要网络可访问目标地址。"},{id:"sp_requests_q3",type:"blank",question:"requests.get 拿到响应后，用 resp.____ 查看状态码，用 resp.____ 查看网页 HTML 文本。",blanks:[["status_code"],["text"]],explanation:"resp.status_code 判断成功，resp.text 是返回的 HTML 文本。"},{id:"sp_requests_q4",type:"order",question:"把下面「用 requests 抓取一个网页」的步骤排正确。",items:["准备好目标网址 URL","用 requests.get(url) 发送请求","检查 resp.status_code 是否为 200","用 resp.text 取出网页 HTML 文本"],correctOrder:[0,1,2,3],explanation:"先有 URL，再发请求，确认状态码 200，最后取 HTML 文本。"}]},{topicId:"sp_parse",questions:[{id:"sp_parse_q1",type:"choice",question:"用 BeautifulSoup 找到所有 <tr> 标签的方法是？",options:['soup.find("tr")','soup.find_all("tr")','soup.search("tr")','soup.all("tr")'],answerIndex:1,explanation:"find_all 找到全部匹配标签，find 只找第一个。"},{id:"sp_parse_q2",type:"choice",question:"取出标签内纯文字用哪个属性？",options:[".content",".text",".value",".html"],answerIndex:1,explanation:"tag.text 返回标签内的纯文本内容。"},{id:"sp_parse_q3",type:"code",question:"给定 HTML <li>铅笔</li><li>笔记本</li><li>钢笔</li>，用 re.findall 提取所有列表项并每行打印。",starterCode:`# 任务：用 re.findall 提取 <li> 内容并逐行打印
import re
html = "<li>铅笔</li><li>笔记本</li><li>钢笔</li>"`,expectedOutput:`铅笔
笔记本
钢笔`},{id:"sp_parse_q4",type:"order",question:"把下面「用 BeautifulSoup 解析网页」的步骤排正确。",items:["先拿到 resp.text 网页 HTML 文本","传给 BeautifulSoup 做解析","用 find_all 找到目标标签","用 .text 取出标签里的纯文字"],correctOrder:[0,1,2,3],explanation:"先有 HTML 文本，再交给 BeautifulSoup 解析，find_all 找标签，最后 .text 取文字。"}]},{topicId:"sp_ethics",questions:[{id:"sp_ethics_q1",type:"multi",question:"下面哪些是礼貌、合规的爬虫做法？（多选）",options:["请求之间加延时，不给服务器造成压力","遵守网站 robots.txt 的约定","抓取并公开用户手机号、身份证号","不绕过付费墙和登录限制"],answerIndexes:[0,1,3],explanation:"个人隐私数据不能抓取；控制频率、遵守协议、不绕过付费是底线。"},{id:"sp_ethics_q2",type:"choice",question:"用 time.sleep(1) 的目的是？",options:["让程序睡一觉","降低请求频率，减轻服务器压力","加快网速","隐藏爬虫身份"],answerIndex:1,explanation:"两次请求之间等待，避免高频访问压垮对方服务器。"},{id:"sp_ethics_q3",type:"code",question:"遍历 3 个地址，逐行打印「准备请求: 地址」，最后打印总数。",starterCode:`# 任务：遍历 urls 打印进度
urls = [
    "https://api.github.com/zen",
    "https://api.github.com/repos/python/cpython",
    "https://api.github.com/rate_limit",
]`,expectedOutput:`准备请求: https://api.github.com/zen
准备请求: https://api.github.com/repos/python/cpython
准备请求: https://api.github.com/rate_limit
共 3 个地址`}]}],Lv=[{topicId:"web_what",questions:[{id:"web_what_q1",type:"choice",question:"在 Web 架构中，浏览器属于？",options:["客户端","服务器","数据库","路由器"],answerIndex:0,explanation:"浏览器是客户端，负责发请求和渲染；远方服务器存数据、回响应。"},{id:"web_what_q2",type:"choice",question:"客户端和服务器之间通过什么协议通信？",options:["FTP","HTTP","SMTP","SSH"],answerIndex:1,explanation:"Web 基于 HTTP（超文本传输协议）交换数据。"},{id:"web_what_q3",type:"code",question:'模拟一次请求响应：请求 "GET /users/profile"，响应 "200 OK, 用户资料数据"，分两行打印。',starterCode:"# 任务：打印客户端发送与服务器返回两行",expectedOutput:`客户端发送: GET /users/profile
服务器返回: 200 OK, 用户资料数据`},{id:"web_what_q4",type:"multi",question:"关于 Web 的客户端/服务器架构，下面哪些说法正确？（多选）",options:["浏览器是客户端","服务器负责存放数据并返回响应","两者之间用 HTTP 协议通信","服务器会主动给浏览器发请求"],answerIndexes:[0,1,2],explanation:"浏览器是客户端，服务器存数据，用 HTTP 通信；通常是客户端先发请求，服务器再响应。"}]},{topicId:"web_url",questions:[{id:"web_url_q1",type:"choice",question:"URL 中查询参数以哪个符号开头？",options:["#","?","@","&"],answerIndex:1,explanation:"? 后是键值对参数，多个参数用 & 连接。"},{id:"web_url_q2",type:"choice",question:"网址 https://shop.com/products?page=2 中，路径是？",options:["https","shop.com","/products","page=2"],answerIndex:2,explanation:"域名是 shop.com，路径是 /products，? 后是参数。"},{id:"web_url_q3",type:"code",question:"用 urllib.parse.urlparse 拆解 https://shop.com/products?category=book&page=2，打印域名和路径。",starterCode:`# 任务：urlparse 后打印 netloc 和 path
from urllib.parse import urlparse`,expectedOutput:`域名: shop.com
路径: /products`},{id:"web_url_q4",type:"blank",question:"补全：URL 里查询参数以符号 ____ 开头；多个参数之间用符号 ____ 连接。",blanks:[["?"],["&"]],explanation:"? 后是键值对参数，例如 ?page=2；多个参数用 & 连接，如 ?page=2&size=10。"}]},{topicId:"web_status",questions:[{id:"web_status_q1",type:"choice",question:"状态码 200 表示？",options:["页面不存在","请求成功","服务器错误","重定向"],answerIndex:1,explanation:"2xx 表示成功，200 是最常见的成功状态码。"},{id:"web_status_q2",type:"choice",question:"看到状态码 500，应该判断为？",options:["自己的请求写错了","服务器内部出错","页面不存在","网络断了"],answerIndex:1,explanation:"5xx 是服务器端错误；4xx 才是客户端请求的问题。"},{id:"web_status_q3",type:"code",question:"给定状态码 404，按规则打印「页面不存在，请检查网址」。",starterCode:`# 任务：status=404 时打印对应提示
status = 404`,expectedOutput:"页面不存在，请检查网址"},{id:"web_status_q4",type:"multi",question:"关于 HTTP 状态码的含义，下面哪些说法正确？（多选）",options:["2xx 开头表示请求成功","3xx 开头表示重定向","4xx 开头表示客户端请求有问题","5xx 开头表示服务器内部出错"],answerIndexes:[0,1,2,3],explanation:"按首位数字分类：2 成功、3 重定向、4 客户端错误、5 服务器错误。"}]},{topicId:"web_headers",questions:[{id:"web_headers_q1",type:"choice",question:"需要登录的接口通常在哪个请求头里带令牌？",options:["User-Agent","Authorization","Accept","Host"],answerIndex:1,explanation:"Authorization 头携带登录凭证（如 Bearer 令牌）。"},{id:"web_headers_q2",type:"choice",question:"在 Python 中，请求头通常用什么表示？",options:["列表","字典","元组","集合"],answerIndex:1,explanation:"请求头是键值对，用字典表示。"},{id:"web_headers_q3",type:"code",question:"构造请求头字典 {Accept: application/json, User-Agent: Python-learning/1.0}，打印这两个字段的值。",starterCode:"# 任务：构造 headers 并打印 Accept 和 User-Agent",expectedOutput:`接受格式: application/json
客户端标识: Python-learning/1.0`},{id:"web_headers_q4",type:"blank",question:"补全：请求头是键值对，在 Python 里用 ____ 这种结构表示；登录令牌通常放在 ____ 这个请求头里。",blanks:[["字典"],["Authorization"]],explanation:"请求头用字典表示；Authorization 头携带登录凭证（如 Bearer 令牌）。"},{id:"web_headers_q5",type:"order",question:"把下面「发一个带登录令牌的请求」的步骤排正确。",items:["准备好要访问的 URL","构造 headers 字典，放入 Authorization 令牌","用 requests.get(url, headers=headers) 发请求","检查状态码并处理返回数据"],correctOrder:[0,1,2,3],explanation:"先有 URL，再把令牌放进 headers，带着 headers 发请求，最后处理响应。"}]},{topicId:"web_json",questions:[{id:"web_json_q1",type:"choice",question:"JSON 中字符串必须使用哪种引号？",options:["单引号","双引号","反引号","中文引号"],answerIndex:1,explanation:"JSON 的键和字符串必须用双引号，单引号是错误的。"},{id:"web_json_q2",type:"choice",question:"JSON 里的 true/false/null 对应 Python 的？",options:["True/False/None","yes/no/nothing","1/0/空","true/false/null（不变）"],answerIndex:0,explanation:"JSON 大小写敏感，解析后对应 Python 的 True/False/None。"},{id:"web_json_q3",type:"code",question:"打印一段 JSON 文本：城市上海、气温 26、不下雨。",starterCode:`# 任务：定义 json_text 并打印
json_text = '{"city": "上海", "temperature": 26, "rainy": false}'`,expectedOutput:`服务器返回的 JSON:
{"city": "上海", "temperature": 26, "rainy": false}`},{id:"web_json_q4",type:"blank",question:"补全：JSON 里的字符串必须用 ____ 引号（填中文「单」或「双」）；JSON 的 true 解析到 Python 后变成 ____ 。",blanks:[["双"],["True"]],explanation:"JSON 规范要求双引号；true/false/null 解析后对应 Python 的 True/False/None。"}]},{topicId:"web_rest",questions:[{id:"web_rest_q1",type:"choice",question:"REST 风格中，删除 1 号用户用哪个请求？",options:["GET /users/1","POST /users/1","DELETE /users/1","PUT /users/1"],answerIndex:2,explanation:"DELETE 表示删除资源，URL 指向具体资源 /users/1。"},{id:"web_rest_q2",type:"choice",question:"POST /users 通常表示？",options:["查询用户列表","创建新用户","删除用户","修改用户"],answerIndex:1,explanation:"POST 到集合路径 /users 表示新建一个资源。"},{id:"web_rest_q3",type:"code",question:"模拟 REST 请求：方法 GET、端点 /users/1，打印「请求 GET /users/1 → 返回该用户的 JSON 数据」。",starterCode:"# 任务：按指定格式打印请求行",expectedOutput:"请求 GET /users/1 → 返回该用户的 JSON 数据"},{id:"web_rest_q4",type:"order",question:"把下面 REST 操作和对应请求排正确（按 查列表 → 新建 → 修改 → 删除 的顺序）。",items:["GET /users 查询用户列表","POST /users 创建一个新用户","PUT /users/1 修改 1 号用户","DELETE /users/1 删除 1 号用户"],correctOrder:[0,1,2,3],explanation:"GET 查、POST 增、PUT 改、DELETE 删，URL 指向要操作的资源。"}]},{topicId:"web_json_module",questions:[{id:"web_json_module_q1",type:"choice",question:"把 JSON 字符串解析成 Python 字典用哪个函数？",options:["json.dumps()","json.loads()","json.parse()","json.decode()"],answerIndex:1,explanation:"loads 加载字符串为对象；dumps 把对象转成字符串。"},{id:"web_json_module_q2",type:"choice",question:"json.dumps 时保留中文应加哪个参数？",options:["ensure_ascii=False",'encoding="utf-8"',"unicode=True","cn=True"],answerIndex:0,explanation:"ensure_ascii=False 让中文原样输出，否则会转义成 \\uXXXX。"},{id:"web_json_module_q3",type:"code",question:'用 json.loads 解析 {"city": "上海", "population": 2487}，打印城市和人口。',starterCode:`# 任务：loads 后打印 city 与 population
import json`,expectedOutput:`城市: 上海
人口: 2487`},{id:"web_json_module_q4",type:"order",question:"把下面「处理接口返回的 JSON」的步骤排正确。",items:["拿到接口返回的 JSON 字符串","用 json.loads 解析成 Python 字典","按键取出需要的数据","改完后用 json.dumps 转回字符串"],correctOrder:[0,1,2,3],explanation:"先有字符串，loads 解析成字典，按键取值；要发回去时再 dumps 转回字符串。"}]},{topicId:"web_nested",questions:[{id:"web_nested_q1",type:"choice",question:'data["students"][1]["name"] 表示？',options:["students 的第一个学生姓名","students 的第二个学生姓名","学生总数","name 这个键"],answerIndex:1,explanation:"下标从 0 开始，[1] 是第二个元素；连续按键和下标逐层取值。"},{id:"web_nested_q2",type:"choice",question:"取嵌套字典里可能不存在的键，更安全的做法是？",options:['直接 d["x"]','d.get("x", 默认值)',"d.x",'d.find("x")'],answerIndex:1,explanation:"get 取不到时返回默认值，避免 KeyError。"},{id:"web_nested_q3",type:"code",question:'解析 {"books": [{"title": "西游", "price": 45}, {"title": "三国", "price": 60}]}，逐行打印书名和价格。',starterCode:`# 任务：遍历 books 打印每个书名和价格
import json`,expectedOutput:`西游 45
三国 60`}]},{topicId:"web_api_call",questions:[{id:"web_api_call_q1",type:"choice",question:"用 requests 发请求后，正确的处理顺序是？",options:["直接取数据 → 判断状态码","判断状态码 200 → 解析数据","先关闭连接","先打印 URL"],answerIndex:1,explanation:"必须先确认 status_code 为 200，再解析返回数据。"},{id:"web_api_call_q2",type:"choice",question:"resp.json() 的作用是？",options:["把响应转成 JSON 文件","把返回体解析成 Python 字典","打印响应","检查状态码"],answerIndex:1,explanation:"resp.json() 等价于 json.loads(resp.text)，直接得到字典。"},{id:"web_api_call_q3",type:"code",question:'模拟响应 status_code=200、text 为 {"temp": 26, "weather": "晴"}，判断成功后打印气温和天气。',starterCode:`# 任务：mock 为字典，判断 200 后 loads 并打印
import json`,expectedOutput:`气温: 26
天气: 晴`},{id:"web_api_call_q4",type:"order",question:"把下面「调用 API 并取数据」的步骤排正确。",items:["用 requests.get(url) 发出请求","先判断 status_code 是否为 200","用 resp.json() 把返回体解析成字典","从字典里取出需要的字段使用"],correctOrder:[0,1,2,3],explanation:"先发请求，确认 200 成功，再解析 JSON，最后取字段；不能跳过状态码直接取数据。"}]},{topicId:"web_post",questions:[{id:"web_post_q1",type:"choice",question:"登录、发表留言这类提交数据的操作通常用？",options:["GET","POST","HEAD","OPTIONS"],answerIndex:1,explanation:"POST 用于提交数据；GET 只用于查询。"},{id:"web_post_q2",type:"choice",question:"关于 GET 和 POST，正确的是？",options:["POST 数据放在 URL 参数里","GET 适合提交密码","POST 数据放在请求体里，密码不应放 URL","两者完全一样"],answerIndex:2,explanation:"POST 数据在请求体，敏感信息不暴露在 URL。"},{id:"web_post_q3",type:"code",question:'模拟提交笔记后返回 {"id": 101, "ok": true}，解析并打印发布是否成功和新笔记编号。',starterCode:`# 任务：loads 返回文本后打印 ok 和 id
import json`,expectedOutput:`发布成功: True
新笔记编号: 101`},{id:"web_post_q4",type:"multi",question:"关于 GET 和 POST 的区别，下面哪些说法正确？（多选）",options:["GET 的参数放在 URL 里","POST 的数据放在请求体里","提交密码应该用 POST，不要放 URL","GET 和 POST 完全一样，随便用"],answerIndexes:[0,1,2],explanation:"GET 参数在 URL、POST 数据在请求体；敏感信息（如密码）不能暴露在 URL。"}]}],Av=[{topicId:"auto_what",questions:[{id:"auto_what_q1",type:"choice",question:"下面哪项最适合用自动化脚本完成？",options:["写一篇作文","给 200 个文件按规则批量改名","画一幅画","和朋友聊天"],answerIndex:1,explanation:"重复、有规律、数量大的工作最适合自动化。"},{id:"auto_what_q2",type:"multi",question:"自动化常见的应用场景包括？（多选）",options:["批量重命名和整理文件","汇总多个 CSV 报表","定时备份文件夹","手动逐字输入文档"],answerIndexes:[0,1,2],explanation:"前三项都是重复规律的任务；手动输入不在其列。"},{id:"auto_what_q3",type:"code",question:'给定文件列表 ["照片.jpg","报告.pdf","笔记.txt"]，用 enumerate 从 1 开始加两位序号，逐行打印。',starterCode:`# 任务：输出 01_照片.jpg 这种格式
files = ["照片.jpg", "报告.pdf", "笔记.txt"]`,expectedOutput:`01_照片.jpg
02_报告.pdf
03_笔记.txt`}]},{topicId:"auto_path",questions:[{id:"auto_path_q1",type:"choice",question:"在 pathlib 中，拼接路径用哪个运算符？",options:["+","/","\\","&"],answerIndex:1,explanation:'Path("文件夹") / "文件" 用斜杠运算符，自动适配操作系统。'},{id:"auto_path_q2",type:"choice",question:'Path("trip.jpg").stem 的值是？',options:["trip.jpg","trip",".jpg","jpg"],answerIndex:1,explanation:".stem 是不含扩展名的文件名；.name 是完整名，.suffix 是扩展名。"},{id:"auto_path_q3",type:"code",question:"用 Path 构造 documents/report.txt，打印它的文件名（name）和后缀（suffix）。",starterCode:`# 任务：打印 p.name 和 p.suffix
from pathlib import Path`,expectedOutput:`文件名: report.txt
后缀: .txt`},{id:"auto_path_q4",type:"multi",question:"关于 pathlib 的 Path，下面哪些说法正确？（多选）",options:["可以用 / 运算符拼接路径",".stem 是不含扩展名的文件名",".suffix 是文件扩展名","Path 只能在 Windows 上用"],answerIndexes:[0,1,2],explanation:"Path 用 / 拼路径、stem 取主名、suffix 取后缀；它跨平台，Windows 和 Mac/Linux 都能用。"}]},{topicId:"auto_listdir",questions:[{id:"auto_listdir_q1",type:"choice",question:"判断一个路径是文件还是文件夹用？",options:["is_file() / is_dir()","exists()","is_path()","has_file()"],answerIndex:0,explanation:"iterdir() 遍历时用 is_file()/is_dir() 区分类型。"},{id:"auto_listdir_q2",type:"choice",question:'从 ["note.txt","photo.jpg"] 中筛出 txt 文件，简单写法是？',options:['f.endswith(".txt")',"f.is_txt()",'f == "txt"','f.has("txt")'],answerIndex:0,explanation:"字符串 endswith 是最简单的按后缀筛选方法。"},{id:"auto_listdir_q3",type:"code",question:'给定文件列表 ["报告.pdf","笔记.txt","图片.png","账单.txt"]，逐行打印其中的 .txt 文件。',starterCode:`# 任务：筛选并逐行打印 txt 文件
files = ["报告.pdf", "笔记.txt", "图片.png", "账单.txt"]`,expectedOutput:`笔记.txt
账单.txt`},{id:"auto_listdir_q4",type:"blank",question:"补全：遍历一个文件夹里的内容用 Path 对象的 ____() 方法；判断某个路径是否真的存在用 ____() 方法。",blanks:[["iterdir"],["exists"]],explanation:"iterdir() 列出文件夹里的每一项；exists() 判断路径是否存在。"}]},{topicId:"auto_rename",questions:[{id:"auto_rename_q1",type:"choice",question:"批量重命名前，最重要的安全习惯是？",options:["直接全部 rename","先在副本上预览新旧文件名再执行","关掉电脑","一次只改一个"],answerIndex:1,explanation:"先 print 预览 old → new，确认无误再 rename，避免改错真实文件。"},{id:"auto_rename_q2",type:"order",question:"批量改名的正确步骤排序：生成新文件名、执行 rename、遍历每个文件、先预览对比。",items:["遍历每个文件","按规则生成新名","先预览对比新旧名","执行 rename 改名"],correctOrder:[0,1,2,3],explanation:"遍历 → 生成新名 → 预览确认 → 执行改名。"},{id:"auto_rename_q3",type:"code",question:'给 ["草稿.txt","终稿.txt","备份.txt"] 加前缀，输出「第1版_草稿.txt」这种格式，每行一个。',starterCode:`# 任务：enumerate 从 1 开始拼前缀
files = ["草稿.txt", "终稿.txt", "备份.txt"]`,expectedOutput:`第1版_草稿.txt
第2版_终稿.txt
第3版_备份.txt`}]},{topicId:"auto_readwrite",questions:[{id:"auto_readwrite_q1",type:"choice",question:"打开文件读写中文时，应指定的编码是？",options:['encoding="utf-8"','charset="gbk"','encode="ascii"',"不用指定"],answerIndex:0,explanation:'显式指定 encoding="utf-8" 避免 Windows 下中文乱码。'},{id:"auto_readwrite_q2",type:"choice",question:"with open(...) 语句的好处是？",options:["文件自动关闭","自动加密","自动备份","自动压缩"],answerIndex:0,explanation:"with 块结束后文件自动关闭，不会遗忘。"},{id:"auto_readwrite_q3",type:"blank",question:'以写入模式打开文件用 open("a.txt", ____, encoding="utf-8")；在末尾追加内容用模式 ____。',blanks:[['"w"',"'w'","w"],['"a"',"'a'","a"]],explanation:"w 覆盖写入，a 在末尾追加，r 读取。"},{id:"auto_readwrite_q4",type:"multi",question:"关于用 Python 读写文件，下面哪些说法正确？（多选）",options:["推荐用 with open(...)，结束后自动关闭文件",'读写中文时显式写 encoding="utf-8"','"w" 写入模式会覆盖文件原有内容','"r" 模式是用来往文件里写内容的'],answerIndexes:[0,1,2],explanation:"with 自动关文件、utf-8 防乱码、w 覆盖写；r 是读取模式，不是写入。"},{id:"auto_readwrite_q5",type:"order",question:"把下面「读取并处理一个文本文件」的步骤排正确。",items:["用 with open(...) 打开文件","调用 read() 把内容读进字符串","在内存里处理这段文字","with 块结束，文件自动关闭"],correctOrder:[0,1,2,3],explanation:"先打开，再读内容，处理完后 with 块结束自动关闭文件。"}]},{topicId:"auto_csv",questions:[{id:"auto_csv_q1",type:"choice",question:"把多个 DataFrame 合并成一张用？",options:["pd.merge()","pd.concat()","pd.join()","pd.combine()"],answerIndex:1,explanation:"pd.concat([df1, df2]) 纵向合并多张表。"},{id:"auto_csv_q2",type:"choice",question:"把 DataFrame 保存成 CSV 文件用哪个方法？",options:["df.to_csv()","df.write_csv()","df.save()","df.export()"],answerIndex:0,explanation:"df.to_csv(path, index=False) 把表格写成 CSV 文件。"},{id:"auto_csv_q3",type:"code",question:"合并两份商品数据（笔 10、本 5 与 笔 7、本 9），打印总销量。",starterCode:`# 任务：concat 后打印 数量 列的总和
import pandas as pd

a = pd.DataFrame({"商品": ["笔", "本"], "数量": [10, 5]})
b = pd.DataFrame({"商品": ["笔", "本"], "数量": [7, 9]})`,expectedOutput:"总销量: 31"},{id:"auto_csv_q4",type:"order",question:"把下面「汇总多个 CSV 报表」的步骤排正确。",items:["用 pd.read_csv 逐个读入每个 CSV 文件","用 pd.concat 把它们合并成一张表","用 groupby 做汇总统计","用 to_csv 把结果保存成新文件"],correctOrder:[0,1,2,3],explanation:"先读入每个文件，再合并成一张表，接着分组统计，最后保存结果。"}]},{topicId:"auto_datetime",questions:[{id:"auto_datetime_q1",type:"choice",question:"表示「7 天后」用哪个？",options:["timedelta(days=7)","date(7)","days(7)","after(7)"],answerIndex:0,explanation:"timedelta(days=n) 表示时间差，与日期相加减即可推算。"},{id:"auto_datetime_q2",type:"choice",question:"把日期格式化成 2026-09-26 这种字符串用？",options:["d.format()",'d.strftime("%Y-%m-%d")',"d.text()",'d.str("%Y-%m-%d")'],answerIndex:1,explanation:"strftime 按格式把日期转成字符串。"},{id:"auto_datetime_q3",type:"code",question:"给定 2026-01-01，打印 30 天后的日期（用 YYYY-MM-DD 格式）。",starterCode:`# 任务：date(2026,1,1) 加 timedelta(days=30) 后打印
from datetime import date, timedelta`,expectedOutput:"2026-01-31"},{id:"auto_datetime_q4",type:"blank",question:"补全：表示「7 天之后」用 timedelta(days=____)；把日期对象格式化成字符串用 ____() 方法。",blanks:[["7"],["strftime"]],explanation:"timedelta(days=n) 表示时间差；strftime 按格式把日期转成字符串。"}]},{topicId:"auto_shutil",questions:[{id:"auto_shutil_q1",type:"choice",question:"复制单个文件用哪个函数？",options:["shutil.copy()","shutil.move()","shutil.cp()","shutil.copyfile_only()"],answerIndex:0,explanation:"shutil.copy 复制文件，move 移动，make_archive 打包。"},{id:"auto_shutil_q2",type:"choice",question:"把整个文件夹打包成 zip 用？",options:["shutil.zip()",'shutil.make_archive(名, "zip", 目录)',"shutil.pack()","zip.folder()"],answerIndex:1,explanation:"make_archive 指定压缩格式和要打包的目录。"},{id:"auto_shutil_q3",type:"code",question:"把 src 目录打包成 tmp 下的 backup.zip，打印「打包完成: backup.zip」。",starterCode:`import shutil
import tempfile
from pathlib import Path

with tempfile.TemporaryDirectory() as tmp:
    src = Path(tmp) / "documents"
    src.mkdir()
    (src / "note.txt").write_text("hello", encoding="utf-8")`,expectedOutput:"打包完成: backup.zip"},{id:"auto_shutil_q4",type:"blank",question:"补全：复制一个文件用 shutil.____()；把一个文件搬到别处用 shutil.____()。",blanks:[["copy"],["move"]],explanation:"shutil.copy 复制文件，shutil.move 移动（或重命名）文件。"}]},{topicId:"auto_logging",questions:[{id:"auto_logging_q1",type:"choice",question:"日志级别从低到高，排在最前面的是？",options:["ERROR","DEBUG","WARNING","CRITICAL"],answerIndex:1,explanation:"DEBUG < INFO < WARNING < ERROR < CRITICAL。"},{id:"auto_logging_q2",type:"choice",question:"把日志级别设为 WARNING 后，下面哪条不会显示？",options:['logging.warning("磁盘满")','logging.error("失败")','logging.info("开始")',"以上都会显示"],answerIndex:2,explanation:"INFO 低于 WARNING，不显示；WARNING/ERROR 显示。"},{id:"auto_logging_q3",type:"code",question:"配置 INFO 级别后，用 logging.info 打印两行：开始汇总报表、汇总完成共 12 行数据。",starterCode:`# 任务：basicConfig 后输出两条 info 日志
import logging`,expectedOutput:`开始汇总报表
汇总完成，共 12 行数据`},{id:"auto_logging_q4",type:"multi",question:"关于 Python 日志级别，下面哪些说法正确？（多选）",options:["DEBUG 是最详细的级别","CRITICAL 是最严重的级别","INFO 用来记录一般的运行流程","WARNING 比 ERROR 更严重"],answerIndexes:[0,1,2],explanation:"级别从低到高：DEBUG < INFO < WARNING < ERROR < CRITICAL；ERROR 比 WARNING 更严重。"},{id:"auto_logging_q5",type:"order",question:"把下面「配置并使用日志」的步骤排正确。",items:["import logging 导入模块","用 basicConfig 配置日志级别","在代码里写 logging.info 记录进度","运行程序查看日志输出"],correctOrder:[0,1,2,3],explanation:"先导入模块，再配置级别，然后在代码里打日志，最后运行查看。"}]},{topicId:"auto_summary",questions:[{id:"auto_summary_q1",type:"choice",question:"一个实用自动化脚本的典型流程是？",options:["写界面 → 美化 → 发布","读取数据 → 统计处理 → 输出结果","连接网络 → 下载 → 关闭","新建文件 → 删除 → 备份"],answerIndex:1,explanation:"读取 → 处理 → 输出是数据自动化脚本的主线。"},{id:"auto_summary_q2",type:"multi",question:"把示例脚本改成自己的报表工具，可以做哪些改动？（多选）",options:["把 csv_path 换成自己的 CSV 文件路径","把 groupby 的列换成自己要统计的维度","把结果用 to_csv 保存","删除所有数据直接运行"],answerIndexes:[0,1,2],explanation:"前三项都是合理改造；空数据无法统计。"},{id:"auto_summary_q3",type:"code",question:"按商品分组统计销量并打印（笔 10、笔 7、本 5、本 9）。",starterCode:`import pandas as pd
df = pd.DataFrame({"商品": ["笔", "笔", "本", "本"], "数量": [10, 7, 5, 9]})`,expectedOutput:{mode:"regex",pattern:"本\\s+14\\s*笔\\s+17",flags:"s"}}]}],Zr=new Map;function zv(e){const t=Zr.get(e.id);if(t)return[...t];const n=e.items.map((s,o)=>o);for(let s=0;s<8;s++){for(let o=n.length-1;o>0;o--){const a=Math.floor(Math.random()*(o+1));[n[o],n[a]]=[n[a],n[o]]}if(n.some((o,a)=>o!==e.correctOrder[a]))break}return Zr.set(e.id,n),[...n]}const dc="python_you_quiz_answers";let Ii=null;function Va(){if(Ii)return Ii;try{const e=localStorage.getItem(dc);if(e){const t=JSON.parse(e);if(t&&typeof t=="object")return Ii=t,Ii}}catch{}return Ii={},Ii}function pc(e){Ii=e;try{localStorage.setItem(dc,JSON.stringify(e))}catch{}}function Ov(e){return{...Va()[e]||{}}}function Nv(e,t,n){const s=Va();s[e]||(s[e]={}),s[e][t]=n,pc(s)}function Dv(e){const t=Va();t[e]&&(delete t[e],pc(t))}const mc="python_you_quiz_results";let Si=null;function Xs(){if(Si)return Si;try{const e=localStorage.getItem(mc);if(e){const t=JSON.parse(e);if(t&&typeof t=="object")return Si=t,Si}}catch{}return Si={},Si}function Ka(e){Si=e;try{localStorage.setItem(mc,JSON.stringify(e))}catch{}}function fc(e,t,n){const s=Xs();s[e]||(s[e]={}),s[e][t]=n,Ka(s)}function Pi(e,t){var s;return((s=Xs()[e])==null?void 0:s[t])??null}function Mv(e,t){var s;const n=Xs();(s=n[e])!=null&&s[t]&&(delete n[e][t],Object.keys(n[e]).length===0&&delete n[e],Ka(n))}function Ui(e){const t=ci(e);if(!t)return{correct:0,total:0,answered:0};const s=Xs()[e]||{};let o=0,a=0;for(const p of t.questions){const u=s[p.id];u&&(a++,u==="pass"&&o++)}return{correct:o,total:t.questions.length,answered:a}}let Ds=null,el=-1;const Fv=()=>{const e=Js.value;if(!Ds||e!==el){Ds=new Map;for(const t of jv)Ds.set(t.topicId,t);for(const t of Yp())Ds.set(t.topicId,t);el=e}return Ds};function ci(e){return Fv().get(e)||null}function Wv(e,t){if(t===void 0)return!1;switch(e.type){case"choice":return t===e.answerIndex;case"multi":{if(!Array.isArray(t))return!1;const n=[...t].sort((o,a)=>o-a),s=[...e.answerIndexes].sort((o,a)=>o-a);return n.length===s.length&&n.every((o,a)=>o===s[a])}case"blank":{if(!Array.isArray(t))return!1;const n=t;return n.length!==e.blanks.length?!1:e.blanks.every((s,o)=>{const a=String(n[o]??"").trim().toLowerCase();return a.length>0&&s.some(p=>p.trim().toLowerCase()===a)})}case"order":{if(!Array.isArray(t))return!1;const n=t;return n.length===e.correctOrder.length&&n.every((s,o)=>s===e.correctOrder[o])}default:return!1}}function hc(e){const t=Ui(e);return t.total>0&&t.correct===t.total}const tl="python_you_completed_topics";function Uv(e){try{const t=localStorage.getItem(tl);let n=[];if(t){const s=JSON.parse(t);Array.isArray(s)&&(n=s)}n.includes(e)||(n.push(e),localStorage.setItem(tl,JSON.stringify(n)))}catch{}}function Aa(e){return hc(e)?(Uv(e),!0):!1}const jv=[...$v,...qv,...Rv,...Lv,...Av],Bv=e=>e.includes("方法")?"method":e.includes("函数")?"function":e.includes("关键字")?"keyword":e.includes("异常")?"exception":e.includes("模块")?"module":e.includes("命令")||e.includes("子命令")||e.includes("开关")?"command":"api",Us=e=>e.replace(/`/g,"").trim(),Hv=/^[\w.[\](){}'"<>=+\-*/%:,!?|&^~@ ]{1,42}$/,Gv=e=>Hv.test(e)&&/[A-Za-z_]/.test(e)&&!/[一-鿿]/.test(e),Vv=/^[A-Za-z_][\w.]*$/,Kv=e=>{const t=e.split(",").map(n=>n.trim()).filter(Boolean);return t.length<2?[]:t.every(n=>Vv.test(n))?t:[]},nl=e=>Us(e).replace(/\s+/g," ").trim(),Qv=()=>{const e=[],t=[],n=[],s=new Set,o=(a,p,u,m,y,k)=>{const z=m.topicId+"|"+a.toLowerCase();s.has(z)||(s.add(z),e.push({name:a,kind:p,detail:u,topicId:m.topicId,topicTitle:m.title,seriesTitle:m.seriesTitle,sectionIndex:y,rowIndex:k}))};for(const a of hs())for(const p of a.stages){const u=[...p.topics||[]];for(const m of p.subcategories||[])u.push(...m.topics);for(const m of u){const y={topicId:m.id,title:m.title,summary:m.summary,seriesTitle:a.title,stageTitle:p.title};t.push(y);const k=nl([m.content.overview||"",...m.content.tips||[],...m.content.takeaways||[]].join(`
`));k&&n.push({topicId:y.topicId,topicTitle:y.title,seriesTitle:y.seriesTitle,stageTitle:y.stageTitle,heading:"",text:k}),m.content.sections.forEach((z,L)=>{const v=[],G=z.table;G&&v.push(...G.headers,...G.rows.flat());const Y=nl([z.heading||"",z.text||"",z.notes||"",...(z.callouts||[]).flatMap(S=>[S.label||"",S.content]),...v,z.code||""].join(`
`));if(Y&&n.push({topicId:y.topicId,topicTitle:y.title,seriesTitle:y.seriesTitle,stageTitle:y.stageTitle,sectionIndex:L,heading:Us(z.heading||""),text:Y}),!G||G.rows.length===0)return;const te=Bv(G.headers[0]||"");G.rows.forEach((S,C)=>{const w=Us(S[0]||""),E=Us(S[S.length-1]||"");if(Gv(w)){o(w,te,E,y,L,C);return}const ae=Kv(Us(S[1]||""));for(const ee of ae)o(ee,te,E,y,L,C)})})}}return{apis:e,topics:t,sections:n}};let ba=null,il=-1;const Yv=()=>{const e=Js.value;return(!ba||il!==e)&&(ba=Qv(),il=e),ba},Jv=(e,t)=>{const n=e.toLowerCase();return n===t?0:n.startsWith(t)?1:n.includes(t)?2:-1},Xv=(e,t,n=46)=>{const s=e.toLowerCase().indexOf(t);if(s<0)return e.slice(0,n*2);const o=Math.max(0,s-n),a=Math.min(e.length,s+t.length+n);return`${o>0?"…":""}${e.slice(o,a)}${a<e.length?"…":""}`},Zv=(e,t=80)=>{const n=e.trim(),s=n.toLowerCase();if(!s)return{topics:[],apis:[],sections:[],total:0};const o=Yv(),a=o.apis.map(m=>({e:m,score:Jv(m.name,s)})).filter(m=>m.score>=0).sort((m,y)=>m.score-y.score||m.e.name.length-y.e.name.length).slice(0,t).map(m=>m.e),p=o.topics.map(m=>{const y=m.title.toLowerCase();let k=y.includes(s)?y.startsWith(s)?0:1:-1;return k<0&&m.summary.toLowerCase().includes(s)&&(k=2),k<0&&(m.seriesTitle.toLowerCase().includes(s)||m.stageTitle.toLowerCase().includes(s))&&(k=3),{t:m,score:k}}).filter(m=>m.score>=0).sort((m,y)=>m.score-y.score||m.t.title.length-y.t.title.length).slice(0,t).map(m=>m.t),u=o.sections.map(m=>{const y=!!m.heading&&m.heading.toLowerCase().includes(s),k=m.text.toLowerCase().includes(s);if(!y&&!k)return null;const z=y?0:m.sectionIndex===void 0?3:1;return{entry:m,score:z,snippet:Xv(m.heading?`${m.heading} · ${m.text}`:m.text,s)}}).filter(m=>!!m).sort((m,y)=>m.score-y.score||m.entry.text.length-y.entry.text.length).slice(0,t).map(({entry:m,snippet:y})=>({topicId:m.topicId,topicTitle:m.topicTitle,seriesTitle:m.seriesTitle,stageTitle:m.stageTitle,sectionIndex:m.sectionIndex,heading:m.heading,snippet:y,term:n}));return{topics:p,apis:a,sections:u,total:a.length+p.length+u.length}},ey=vt({__name:"TutorialFormattedText",props:{text:{default:""},tag:{default:"span"},variant:{default:"surface"}},setup(e){const t=e,n=W(()=>{if(!t.text)return[];const o=t.text.replace(/```[a-z]*\n?/gi,"").replace(/```/g,"").split("`"),a=[];for(let p=0;p<o.length;p++){const u=o[p];u&&(p%2===1?a.push({type:"code",content:u}):a.push({type:"text",content:u}))}return a});return(s,o)=>(f(),ot(gu(e.tag),{class:"formatted-tutorial-text"},{default:hn(()=>[(f(!0),g(he,null,Le(n.value,(a,p)=>(f(),g(he,{key:p},[a.type==="code"?(f(),g("code",{key:0,class:$e(["inline-code-badge",`code-${e.variant}`])},d(a.content),3)):(f(),g(he,{key:1},[ge(d(a.content),1)],64))],64))),128))]),_:1}))}}),xt=gt(ey,[["__scopeId","data-v-b1e6f946"]]),ty={class:"tutor-search"},ny={key:0,class:"search-empty"},iy={key:0,class:"result-group"},sy={class:"group-title"},oy=["onClick"],ay={class:"row-main"},ry={class:"kind-chip chip-section"},ly={class:"row-name is-topic"},cy={class:"row-snippet"},uy={key:0},dy={class:"row-where"},py={key:1,class:"result-group"},my={class:"group-title"},fy=["onClick"],hy={class:"row-main"},gy={class:"kind-chip"},vy={class:"row-name"},yy={class:"row-detail"},by={class:"row-where"},_y={key:2,class:"result-group"},xy={class:"group-title"},wy=["onClick"],ky={class:"row-main"},Ty={class:"row-name is-topic"},Ey={class:"row-detail"},Iy={class:"row-where"},Sy=vt({__name:"TutorSearchResults",props:{query:{}},emits:["open-topic","close"],setup(e,{emit:t}){const n=e,s=t,{t:o,tf:a}=It(),p=W(()=>Zv(n.query)),u={function:"searchKindFunction",method:"searchKindMethod",module:"searchKindModule",keyword:"searchKindKeyword",exception:"searchKindException",command:"searchKindCommand",api:"searchKindApi"},m=E=>o(u[E]),y=E=>E.replace(/`/g,""),k=E=>`s|${E.topicId}|${E.sectionIndex??"article"}|${E.heading}`,z=E=>`a|${E.topicId}|${E.name}`,L=E=>`t|${E.topicId}`,v=W(()=>[...p.value.sections.map(E=>({topicId:E.topicId,sectionIndex:E.sectionIndex,term:E.term})),...p.value.apis.map(E=>({topicId:E.topicId,sectionIndex:E.sectionIndex,rowIndex:E.rowIndex})),...p.value.topics.map(E=>({topicId:E.topicId}))]),G=$(-1),Y=W(()=>{const E=G.value;if(E<0)return"";const ae=p.value.sections;if(E<ae.length)return k(ae[E]);const ee=E-ae.length;if(ee<p.value.apis.length)return z(p.value.apis[ee]);const ce=ee-p.value.apis.length;return p.value.topics[ce]?L(p.value.topics[ce]):""}),te=E=>{const ae=v.value[E];ae&&s("open-topic",ae)},S=E=>{if(E.key==="Escape"){E.preventDefault(),s("close");return}const ae=v.value.length;ae!==0&&(E.key==="ArrowDown"?(E.preventDefault(),G.value=(G.value+1)%ae,C()):E.key==="ArrowUp"?(E.preventDefault(),G.value=G.value<=0?ae-1:G.value-1,C()):E.key==="Enter"&&(E.preventDefault(),te(G.value<0?0:G.value)))},C=async()=>{await dt();const E=document.querySelector(".result-row.is-keyboard-active");E==null||E.scrollIntoView({block:"nearest"})};qe(()=>n.query,()=>{G.value=-1}),Kt(()=>window.addEventListener("keydown",S,!0)),yn(()=>window.removeEventListener("keydown",S,!0));const w=(E,ae)=>{const ee=ae.trim().toLowerCase();if(!ee)return[{text:E,hit:!1}];const ce=E.toLowerCase(),we=[];let me=0,ie=ce.indexOf(ee);for(;ie>=0;)ie>me&&we.push({text:E.slice(me,ie),hit:!1}),we.push({text:E.slice(ie,ie+ee.length),hit:!0}),me=ie+ee.length,ie=ce.indexOf(ee,me);return me<E.length&&we.push({text:E.slice(me),hit:!1}),we};return(E,ae)=>(f(),g("div",ty,[p.value.total===0?(f(),g("div",ny,[ae[0]||(ae[0]=i("span",{class:"material-symbols-rounded empty-icon"},"search_off",-1)),i("p",null,d(l(o)("searchNoResult")),1)])):(f(),g(he,{key:1},[p.value.sections.length?(f(),g("div",iy,[i("div",sy,d(l(a)("searchGroupSection",{count:p.value.sections.length})),1),(f(!0),g(he,null,Le(p.value.sections,ee=>(f(),g("button",{key:k(ee),type:"button",class:$e(["result-row",{"is-keyboard-active":Y.value===k(ee)}]),onClick:ce=>s("open-topic",{topicId:ee.topicId,sectionIndex:ee.sectionIndex,term:ee.term})},[i("span",ay,[i("span",ry,d(l(o)("searchKindSection")),1),i("span",ly,[Ue(xt,{text:ee.heading||y(ee.topicTitle)},null,8,["text"])])]),i("span",cy,[(f(!0),g(he,null,Le(w(ee.snippet,ee.term),(ce,we)=>(f(),g(he,{key:we},[ce.hit?(f(),g("mark",uy,d(ce.text),1)):(f(),g(he,{key:1},[ge(d(ce.text),1)],64))],64))),128))]),i("span",dy,d(ee.seriesTitle)+" · "+d(y(ee.topicTitle)),1)],10,oy))),128))])):H("",!0),p.value.apis.length?(f(),g("div",py,[i("div",my,d(l(a)("searchGroupApi",{count:p.value.apis.length})),1),(f(!0),g(he,null,Le(p.value.apis,ee=>(f(),g("button",{key:ee.topicId+"|"+ee.name,type:"button",class:$e(["result-row",{"is-keyboard-active":Y.value===z(ee)}]),onClick:ce=>s("open-topic",{topicId:ee.topicId,sectionIndex:ee.sectionIndex,rowIndex:ee.rowIndex})},[i("span",hy,[i("span",gy,d(m(ee.kind)),1),i("span",vy,d(ee.name),1)]),i("span",yy,d(ee.detail),1),i("span",by,d(ee.seriesTitle)+" · "+d(y(ee.topicTitle)),1)],10,fy))),128))])):H("",!0),p.value.topics.length?(f(),g("div",_y,[i("div",xy,d(l(a)("searchGroupTopic",{count:p.value.topics.length})),1),(f(!0),g(he,null,Le(p.value.topics,ee=>(f(),g("button",{key:ee.topicId,type:"button",class:$e(["result-row",{"is-keyboard-active":Y.value===L(ee)}]),onClick:ce=>s("open-topic",{topicId:ee.topicId})},[i("span",ky,[i("span",Ty,[Ue(xt,{text:ee.title},null,8,["text"])])]),i("span",Ey,[Ue(xt,{text:ee.summary},null,8,["text"])]),i("span",Iy,d(ee.seriesTitle)+" · "+d(y(ee.stageTitle)),1)],10,wy))),128))])):H("",!0)],64))]))}}),gc=gt(Sy,[["__scopeId","data-v-7f20fa6f"]]),Py=["title"],Cy={class:"material-symbols-rounded-fill"},$y={key:0,class:"tree-content"},qy={class:"tree-header"},Ry=["value"],Ly=["value","selected"],Ay={class:"search-box"},zy=["placeholder"],Oy={key:0,variant:"connected",size:"small",class:"view-switch density-2"},Ny=["selected"],Dy=["selected","disabled"],My={key:1,class:"tree-action-list"},Fy=["open","onOpening","onClosing"],Wy={class:"stage-title-text"},Uy={slot:"items",class:"topic-items"},jy=["disabled","onClick"],By={class:"topic-title-text"},Hy={key:0,class:"material-symbols-rounded chip-icon"},Gy=["open","onOpening","onClosing"],Vy={class:"stage-title-text"},Ky={slot:"items",class:"topic-items"},Qy=["onClick"],Yy={class:"topic-title-text"},Jy={key:0,slot:"trailing",class:"topic-trailing"},Xy={key:0,class:"material-symbols-rounded completed-check"},Zy=["title","aria-label","onClick"],eb=["open","onOpening","onClosing"],tb={class:"subcat-title-text"},nb={slot:"items",class:"topic-items"},ib=["onClick"],sb={class:"topic-title-text"},ob={key:0,slot:"trailing",class:"topic-trailing"},ab={key:0,class:"material-symbols-rounded completed-check"},rb=["title","aria-label","onClick"],lb={class:"material-symbols-rounded"},cb={key:1,class:"progress-summary"},ub=["title"],db=["title"],pb=["title"],mb=["title"],fb=vt({__name:"TutorialTree",props:{activeTopicId:{},collapsed:{type:Boolean},completedTopics:{},quizStats:{},stages:{},seriesId:{},mode:{},mobile:{type:Boolean}},emits:["select-topic","open-topic","open-quiz","open-quiz-directory","select-series","toggle-collapse","back-to-tutorial"],setup(e,{emit:t}){const{t:n,tf:s}=It(),o=$(null);Hl(o,"--tree-scrollbar-width");const a=e,p=t,u=W(()=>a.mode==="quiz"),m=de=>{var K;const re=(K=a.quizStats)==null?void 0:K[de];return!!re&&re.total>0&&re.correct===re.total},y=W(()=>a.stages||[]),k=W(()=>hs().filter(de=>de.stages.length>0)),z=de=>{const re=de.target.value;!re||re===a.seriesId||p("select-series",re)},L=W(()=>{var re,K;const de=[];for(const U of y.value)(re=U.topics)==null||re.forEach(se=>de.push(se.id)),(K=U.subcategories)==null||K.forEach(se=>{var ke;return(ke=se.topics)==null?void 0:ke.forEach(Ae=>de.push(Ae.id))});return de}),v=W(()=>L.value.filter(de=>{var re;return(re=a.completedTopics)==null?void 0:re.has(de)}).length),G=W(()=>{const de=Object.values(a.quizStats||{}).filter(K=>K.total>0);if(de.length===0)return null;const re=de.reduce((K,U)=>K+U.correct/U.total,0);return Math.round(re/de.length*100)}),Y=de=>(a.quizStats,Ui(de)),te=W(()=>y.value.map(de=>{var U;const re=se=>(se||[]).filter(ke=>ke.kind!=="reference"),K=re(de.topics);return(U=de.subcategories)==null||U.forEach(se=>K.push(...re(se.topics))),{stage:de,rows:K}}).filter(de=>de.rows.length>0)),S=W(()=>te.value.reduce((de,{rows:re})=>de+re.filter(K=>{const U=Y(K.id);return U.total>0&&U.correct===U.total}).length,0)),C=W(()=>te.value.reduce((de,{rows:re})=>de+re.length,0)),w=W(()=>{const de=new Set;for(const re of y.value){for(const K of re.topics||[])ci(K.id)&&de.add(K.id);for(const K of re.subcategories||[])for(const U of K.topics)ci(U.id)&&de.add(U.id)}return de}),E=W(()=>w.value.size>0),ae=de=>{de==="quiz"&&pe.value||(de==="article"&&u.value?p("back-to-tutorial"):de==="quiz"&&!u.value&&p("open-quiz-directory"))},ee=de=>{const re=de.target,K=re.dataset.view;if(K){if(!re.selected){re.selected=K==="quiz"?u.value:!u.value;return}ae(K)}},ce=W(()=>y.value.some(de=>Ke(de).some(re=>re.kind!=="reference"))),we=de=>{Y(de).total!==0&&p("open-quiz",de)},me=$(""),ie=$(null);Kt(()=>{dt(()=>{var de;return(de=ie.value)==null?void 0:de.focus()})});const pe=W(()=>me.value.trim().length>0),He=de=>{me.value="",p("open-topic",de)},je=$({}),Je=$({}),Ke=de=>{const re=[...de.topics||[]];for(const K of de.subcategories||[])re.push(...K.topics);return re},Te=de=>{const re=y.value.findIndex(U=>U.id===de);if(re<0)return!1;if(re<2)return!0;const K=Ke(y.value[re]);return K.length>0&&K.every(U=>U.kind==="reference")},Z=de=>{if(me.value)return!0;const re=je.value[de];return re===void 0?Te(de):!re},V=de=>!!me.value||!Je.value[de],Q=de=>{pe.value||Z(de)||(je.value[de]=!1)},le=de=>{pe.value||Z(de)&&(je.value[de]=!0)},N=de=>{pe.value||V(de)||(Je.value[de]=!1)},B=de=>{pe.value||V(de)&&(Je.value[de]=!0)},oe=()=>{var de,re;if(a.activeTopicId){for(const K of y.value)if((de=K.topics)!=null&&de.some(U=>U.id===a.activeTopicId)&&(je.value[K.id]=!1),K.subcategories)for(const U of K.subcategories)(re=U.topics)!=null&&re.some(se=>se.id===a.activeTopicId)&&(je.value[K.id]=!1,Je.value[U.id]=!1);dt(()=>{setTimeout(()=>{const K=o.value,U=K==null?void 0:K.querySelector(".topic-item.is-active");if(!U||!K)return;const se=U.getBoundingClientRect().top-K.getBoundingClientRect().top;K.scrollTo({top:K.scrollTop+se-(K.clientHeight-U.clientHeight)/2,behavior:"smooth"})},80)})}};qe(()=>a.activeTopicId,de=>{de&&oe()},{immediate:!0}),qe(()=>a.collapsed,de=>{de||oe()});const Me=W(()=>{if(!me.value.trim())return y.value;const de=me.value.toLowerCase().trim();return y.value.map(re=>{let K=[];re.topics&&(K=re.topics.filter(ke=>ke.title.toLowerCase().includes(de)||ke.summary.toLowerCase().includes(de)));let U=[];re.subcategories&&(U=re.subcategories.map(ke=>({...ke,topics:ke.topics.filter(Ae=>Ae.title.toLowerCase().includes(de)||Ae.summary.toLowerCase().includes(de))})).filter(ke=>ke.topics.length>0||ke.title.toLowerCase().includes(de)));const se=re.title.toLowerCase().includes(de);return se||K.length>0||U.length>0?{...re,topics:se?re.topics:K,subcategories:se?re.subcategories:U}:null}).filter(Boolean)});return(de,re)=>(f(),g("div",{class:$e(["tutorial-tree-container",{"is-collapsed":e.collapsed}])},[i("div",{class:"tree-collapse-toggle",title:e.collapsed?l(n)("tutorialExpandCatalog"):l(n)("tutorialCollapseCatalog")},[i("m3e-icon-button",{size:"extra-small",onClick:re[0]||(re[0]=K=>p("toggle-collapse")),width:"narrow"},[i("span",Cy,d(e.collapsed?"chevron_right":"chevron_left"),1)])],8,Py),e.collapsed?H("",!0):(f(),g("div",$y,[i("div",qy,[ge(d(l(n)("tutorUrl"))+" ",1),i("m3e-select",{class:"series-select density-3",value:e.seriesId||"",onChange:z},[(f(!0),g(he,null,Le(k.value,K=>(f(),g("m3e-option",{key:K.id,value:K.id,selected:K.id===e.seriesId},d(K.title),9,Ly))),128))],40,Ry)]),i("div",Ay,[i("m3e-search-bar",{class:"tree-search-bar",clearable:"",onClear:re[2]||(re[2]=K=>me.value="")},[re[6]||(re[6]=i("span",{slot:"leading",class:"material-symbols-rounded"},"search",-1)),zt(i("input",{ref_key:"searchInputRef",ref:ie,slot:"input","onUpdate:modelValue":re[1]||(re[1]=K=>me.value=K),placeholder:l(n)("tutorialSearchPlaceholder")},null,8,zy),[[on,me.value]])],32)]),E.value&&!e.mobile?(f(),g("m3e-button-group",Oy,[i("m3e-button",{toggle:"",variant:"tonal",shape:"square",size:"small","data-view":"article",selected:!u.value,onChange:ee},[re[7]||(re[7]=i("span",{class:"material-symbols-rounded",slot:"icon"},"article",-1)),ge(" "+d(l(n)("viewArticles")),1)],40,Ny),i("m3e-button",{toggle:"",variant:"tonal",shape:"square",size:"small","data-view":"quiz",selected:u.value,disabled:pe.value,onChange:ee},[re[8]||(re[8]=i("span",{class:"material-symbols-rounded",slot:"icon"},"fact_check",-1)),ge(" "+d(l(n)("quizShort")),1)],40,Dy)])):H("",!0),i("div",{ref_key:"treeListRef",ref:o,class:"tree-nodes-scroll"},[me.value.trim()?(f(),ot(gc,{key:0,query:me.value,onOpenTopic:He,onClose:re[3]||(re[3]=K=>me.value="")},null,8,["query"])):(f(),g("m3e-action-list",My,[u.value?(f(),g(he,{key:0},[(f(!0),g(he,null,Le(te.value,({stage:K,rows:U})=>(f(),g("m3e-expandable-list-item",{key:K.id,class:"stage-item",open:Z(K.id),onOpening:se=>Q(K.id),onClosing:se=>le(K.id)},[re[10]||(re[10]=i("span",{slot:"leading",class:"material-symbols-rounded-fill"},"folder",-1)),i("span",Wy,d(K.title),1),i("div",Uy,[(f(!0),g(he,null,Le(U,se=>(f(),g("m3e-list-action",{key:se.id,class:$e(["topic-item",{"is-active":e.activeTopicId===se.id}]),disabled:Y(se.id).total===0,onClick:ke=>we(se.id)},[re[9]||(re[9]=i("span",{slot:"leading",class:"material-symbols-rounded"},"fact_check",-1)),i("span",By,d(se.title),1),i("span",{slot:"trailing",class:$e(["quiz-score-chip",{"chip-none":Y(se.id).total===0,"chip-done":Y(se.id).total>0&&Y(se.id).correct===Y(se.id).total}])},[Y(se.id).total===0?(f(),g(he,{key:0},[ge(d(l(n)("scoreNone")),1)],64)):(f(),g(he,{key:1},[Y(se.id).correct===Y(se.id).total?(f(),g("span",Hy,"check_circle")):H("",!0),ge(" "+d(Y(se.id).correct)+"/"+d(Y(se.id).total),1)],64))],2)],10,jy))),128))])],40,Fy))),128)),te.value.length===0?(f(),ot(vn,{key:0,icon:"search_off",text:l(n)("noTutorialMatch")},null,8,["text"])):H("",!0)],64)):(f(),g(he,{key:1},[(f(!0),g(he,null,Le(Me.value,K=>(f(),g("m3e-expandable-list-item",{key:K.id,class:"stage-item",open:Z(K.id),onOpening:U=>Q(K.id),onClosing:U=>le(K.id)},[re[12]||(re[12]=i("span",{slot:"leading",class:"material-symbols-rounded-fill"},"folder",-1)),i("span",Vy,d(K.title),1),i("div",Ky,[(f(!0),g(he,null,Le(K.topics,U=>{var se,ke;return f(),g("m3e-list-action",{key:U.id,class:$e(["topic-item",{"is-active":e.activeTopicId===U.id}]),onClick:Ae=>p("select-topic",U.id)},[i("span",{slot:"leading",class:$e(e.activeTopicId===U.id?"material-symbols-rounded-fill":"material-symbols-rounded")},"article",2),i("span",Yy,d(U.title),1),(se=e.completedTopics)!=null&&se.has(U.id)||w.value.has(U.id)&&!e.mobile?(f(),g("div",Jy,[(ke=e.completedTopics)!=null&&ke.has(U.id)?(f(),g("span",Xy,"check_circle")):H("",!0),w.value.has(U.id)&&!e.mobile?(f(),g("button",{key:1,type:"button",class:$e(["quiz-entry-btn",{"is-done":m(U.id)}]),title:m(U.id)?l(n)("quizDoneTitle"):l(n)("completeQuizTitle"),"aria-label":m(U.id)?l(n)("quizDoneTitle"):l(n)("completeQuizTitle"),onClick:st(Ae=>we(U.id),["stop","prevent"]),onKeydown:re[4]||(re[4]=st(()=>{},["stop"]))},[i("span",{class:$e(m(U.id)?"material-symbols-rounded-fill":"material-symbols-rounded")},d(m(U.id)?"done_all":"quiz"),3)],42,Zy)):H("",!0)])):H("",!0)],10,Qy)}),128)),(f(!0),g(he,null,Le(K.subcategories,U=>(f(),g("m3e-expandable-list-item",{key:U.id,class:"subcat-item",open:V(U.id),onOpening:se=>N(U.id),onClosing:se=>B(U.id)},[re[11]||(re[11]=i("span",{slot:"leading",class:"material-symbols-rounded-fill"},"folder_special",-1)),i("span",tb,d(U.title),1),i("div",nb,[(f(!0),g(he,null,Le(U.topics,se=>{var ke,Ae;return f(),g("m3e-list-action",{key:se.id,class:$e(["topic-item",{"is-active":e.activeTopicId===se.id}]),onClick:et=>p("select-topic",se.id)},[i("span",{slot:"leading",class:$e(e.activeTopicId===se.id?"material-symbols-rounded-fill":"material-symbols-rounded")},"article",2),i("span",sb,d(se.title),1),(ke=e.completedTopics)!=null&&ke.has(se.id)||w.value.has(se.id)&&!e.mobile?(f(),g("div",ob,[(Ae=e.completedTopics)!=null&&Ae.has(se.id)?(f(),g("span",ab,"check_circle")):H("",!0),w.value.has(se.id)&&!e.mobile?(f(),g("button",{key:1,type:"button",class:$e(["quiz-entry-btn",{"is-done":m(se.id)}]),title:m(se.id)?l(n)("quizDoneTitle"):l(n)("completeQuizTitle"),"aria-label":m(se.id)?l(n)("quizDoneTitle"):l(n)("completeQuizTitle"),onClick:st(et=>we(se.id),["stop","prevent"]),onKeydown:re[5]||(re[5]=st(()=>{},["stop"]))},[i("span",lb,d(m(se.id)?"done_all":"quiz"),1)],42,rb)):H("",!0)])):H("",!0)],10,ib)}),128))])],40,eb))),128))])],40,Gy))),128)),Me.value.length===0?(f(),ot(vn,{key:0,icon:"search_off",text:l(n)("noTutorialMatch")},null,8,["text"])):H("",!0)],64))]))],512),u.value||ce.value||E.value?(f(),g("div",cb,[u.value?(f(),g("span",{key:0,class:"progress-chip is-score",title:l(n)("progressQuizTooltip")},[re[13]||(re[13]=i("span",{class:"material-symbols-rounded"},"scoreboard",-1)),i("span",null,d(l(s)("progressQuizPassed",{done:S.value,total:C.value})),1)],8,ub)):(f(),g(he,{key:1},[ce.value?(f(),g("span",{key:0,class:"progress-chip",title:l(n)("progressTopicsTooltip")},[re[14]||(re[14]=i("span",{class:"material-symbols-rounded"},"task_alt",-1)),i("span",null,d(l(s)("progressTopicsDone",{done:v.value,total:L.value.length})),1)],8,db)):H("",!0),E.value&&!e.mobile?(f(),g("span",{key:1,class:$e(["progress-chip is-score",{"is-empty":G.value===null}]),title:l(n)("progressQuizTooltip")},[re[15]||(re[15]=i("span",{class:"material-symbols-rounded"},"scoreboard",-1)),i("span",null,d(G.value===null?l(n)("progressNoQuiz"):l(s)("progressQuizAverage",{score:G.value})),1)],10,pb)):H("",!0)],64))])):H("",!0),i("m3e-fab",{class:"locate-fab",size:"small",title:l(n)("locateCurrentTopic"),onClick:oe},[...re[16]||(re[16]=[i("span",{class:"material-symbols-rounded"},"my_location",-1)])],8,mb)]))],2))}}),hb=gt(fb,[["__scopeId","data-v-21d38b04"]]),gb={class:"content-wrapper"},vb={class:"main-content"},yb={key:0,class:"article-header"},bb=["title"],_b={class:"material-symbols-rounded"},xb={class:"article-breadcrumb density-3"},wb={disabled:""},kb={key:1,class:"quiz-return-bar"},Tb={class:"quiz-return-text"},Eb={class:"meta-info-bar"},Ib={class:"meta-item"},Sb={class:"meta-item"},Pb={class:"article-title","m3e-toc-ignore":""},Cb={class:"article-summary"},$b={key:2,variant:"surface",class:"tutorial-callout overview-callout"},qb={key:3,class:"code-example-card"},Rb={class:"card-header"},Lb={class:"header-left"},Ab={class:"code-title"},zb={class:"header-actions"},Ob={class:"material-symbols-rounded"},Nb=["title"],Db=["innerHTML"],Mb=["id"],Fb={key:0,class:"section-heading"},Wb={class:"section-text"},Ub={key:1,class:"md3-table-wrapper"},jb={class:"md3-tutorial-table"},Bb=["id"],Hb={key:2,class:"code-example-card sub-card"},Gb={class:"card-header"},Vb={class:"code-title"},Kb={class:"header-actions"},Qb=["onClick"],Yb={class:"material-symbols-rounded"},Jb=["onClick"],Xb=["innerHTML"],Zb={key:3,variant:"secondary",class:"tutorial-callout"},e1=["variant"],t1={slot:"icon",class:"material-symbols-rounded"},n1={key:0,slot:"label"},i1={key:4,variant:"surface",class:"tutorial-callout"},s1={slot:"label"},o1={class:"callout-list"},a1={key:5,variant:"primary",class:"tutorial-callout"},r1={slot:"label"},l1={class:"callout-list"},c1={key:6,class:"completed-bar"},u1=["selected"],d1={slot:"icon",class:"material-symbols-rounded"},p1=["title"],m1={class:"tutorial-nav-footer"},f1={class:"nav-text-group"},h1={class:"nav-direction"},g1={class:"nav-title"},v1={key:1,class:"nav-placeholder"},y1={class:"nav-text-group right-align"},b1={class:"nav-direction"},_1={class:"nav-title"},x1=["title"],w1=["title"],k1={key:0,class:"toc-sidebar"},T1={for:"tutorial-article","max-depth":"2",class:"toc-nav"},E1={slot:"overline"},I1={slot:"title"},S1={class:"toc-drawer"},P1={class:"toc-drawer-head"},C1={class:"toc-drawer-title"},$1=["title"],q1={for:"tutorial-article","max-depth":"2",class:"toc-nav"},R1={slot:"overline"},L1={slot:"title"},A1=232,sl="tutorial-search",z1=vt({__name:"TutorialContent",props:{topic:{},isCompleted:{type:Boolean},stages:{},seriesTitle:{},codeTheme:{},searchTarget:{},returnToQuizTopicId:{},backMode:{default:"home"},showTocDrawer:{type:Boolean,default:!0},embedded:{type:Boolean,default:!1},mobile:{type:Boolean,default:!1}},emits:["select-topic","back","back-to-home","load-code-to-editor","toggle-completed","open-quiz","return-to-quiz","contextmenu-tutorial"],setup(e,{emit:t}){const n=e,s=W(()=>`theme-${n.codeTheme||"github-dark"}`),o=_=>{switch(_){case"primary":return"psychology";case"secondary":return"info";case"tertiary":return"lightbulb";case"error":return"warning"}},a=t,p=$(null),u=$(""),m=$(!1),{t:y}=It(),k=W(()=>!!ci(n.topic.id)),z=()=>a("toggle-completed"),L=()=>a("open-quiz"),v=()=>{n.backMode==="previous"?a("back"):a("back-to-home")},G=()=>{m.value=!0},Y=()=>{m.value=!1},te=$(!1),S=$(!1),C=650+A1,w=C-60;let E=null;const ae=()=>{const _=p.value;if(!_)return;const T=_.clientWidth-64;S.value?T<w&&(S.value=!1):T>=C&&(S.value=!0)},ee=_=>_.split(`
`).filter(T=>T.trim()).length,ce=W(()=>{const _=n.topic.content;let T=(n.topic.summary||"").length+(_.overview||"").length,R=0,F=0,Ie=0;for(const Se of _.sections){T+=(Se.heading||"").length+(Se.text||"").length+(Se.notes||"").length;for(const Fe of Se.callouts||[])T+=(Fe.label||"").length+Fe.content.length;Se.table&&(T+=Se.table.headers.join("").length+Se.table.rows.flat().join("").length,F+=Se.table.rows.length),Se.code&&(R+=ee(Se.code)),Se.heading&&Ie++}T+=(_.takeaways||[]).join("").length+(_.tips||[]).join("").length,_.codeExample&&(R+=ee(_.codeExample));const Ce=T/300+(R+F+Ie)*5/60;return Math.max(1,Math.ceil(Ce))}),we=W(()=>n.topic.kind==="reference"),me=W(()=>!we.value&&n.topic.content.sections.some(_=>_.heading)),ie=W(()=>{const _=U.value.length,T=se.value+1;return _>0?`${T} / ${_}`:""}),pe=()=>{var _;(_=sn(p.value))==null||_.scrollTo({top:0,behavior:"smooth"})},He=_=>`python_you_tutorial_scroll_${_}`,je=_=>{var F;const T=_||((F=n.topic)==null?void 0:F.id);if(!T)return;const R=sn(p.value);R&&Re.setItem(He(T),R.scrollTop.toString())},Je=()=>{var T;D();const _=sn(p.value);!_||!((T=n.topic)!=null&&T.id)||(Re.setItem(He(n.topic.id),_.scrollTop.toString()),te.value=_.scrollTop>400)},Ke=_=>{Mi(p.value,T=>{if(n.searchTarget&&n.searchTarget.topicId===n.topic.id){B();return}if(_){T.scrollTop=0;return}const R=Re.getItem(He(n.topic.id));T.scrollTop=R===null?0:parseFloat(R)||0})};let Te=0,Z=null,V=null;const Q=_=>_.sectionIndex===void 0?null:_.rowIndex!==void 0?`api-${n.topic.id}-${_.sectionIndex}-${_.rowIndex}`:`section-${n.topic.id}-${_.sectionIndex}`,le=()=>{var T;(T=CSS.highlights)==null||T.delete(sl),V!==null&&(window.clearTimeout(V),V=null)},N=(_,T)=>{le();const R=(T||"").trim();if(!_||!R)return;const F=window.Highlight,Ie=CSS;if(!F||!Ie.highlights)return;const Ce=R.toLowerCase(),Se=document.createTreeWalker(_,NodeFilter.SHOW_TEXT,{acceptNode(ze){const Ge=ze.parentElement;return!Ge||Ge.closest("script, style")?NodeFilter.FILTER_REJECT:(ze.nodeValue||"").toLowerCase().includes(Ce)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}}),Fe=[];for(;Se.nextNode()&&Fe.length<30;){const ze=Se.currentNode,Lt=(ze.nodeValue||"").toLowerCase();let I=0,M=Lt.indexOf(Ce);for(;M>=0&&Fe.length<30;){const j=document.createRange();j.setStart(ze,M),j.setEnd(ze,M+R.length),Fe.push(j),I=M+R.length,M=Lt.indexOf(Ce,I)}}Fe.length>0&&(Ie.highlights.set(sl,new F(...Fe)),V=window.setTimeout(le,5e3))},B=()=>{const _=n.searchTarget;if(!_||_.topicId!==n.topic.id)return;const T=++Te,R=Q(_),F=R?`#${CSS.escape(R)}`:".main-content";if(!R&&!_.term)return;const Ie=Ce=>{var ze;if(T!==Te)return;const Se=(ze=p.value)==null?void 0:ze.querySelector(F),Fe=sn(p.value);if(Se&&Fe&&Se.getBoundingClientRect().height>0){const Ge=Se.getBoundingClientRect().top-Fe.getBoundingClientRect().top-24;Math.abs(Ge)>1&&(Fe.scrollTop=Math.max(0,Fe.scrollTop+Ge)),R&&(document.querySelectorAll(".is-search-target").forEach(Lt=>Lt.classList.remove("is-search-target")),Se.offsetWidth,Se.classList.add("is-search-target"),Z!==null&&window.clearTimeout(Z),Z=window.setTimeout(()=>{Se.classList.remove("is-search-target"),Z=null},2400)),N(Se,_.term);return}Ce>0&&requestAnimationFrame(()=>Ie(Ce-1))};Ie(120)},oe=_=>{const T=p.value;T&&(Object.defineProperty(T,"scrollTop",{configurable:!0,get:()=>_.scrollTop,set:R=>{_.scrollTop=R}}),_.addEventListener("scroll",()=>T.dispatchEvent(new Event("scroll"))))};let Me=null,de=null;Kt(()=>{de=Mi(p.value,_=>{_.addEventListener("scroll",Je),Me=()=>_.removeEventListener("scroll",Je),oe(_)}),Ke(!1),ae(),E=new ResizeObserver(ae),p.value&&E.observe(p.value)}),yn(()=>{je()}),Oa(()=>{de==null||de(),de=null,Me==null||Me(),Me=null,E==null||E.disconnect(),E=null,Te++,le(),Z!==null&&(window.clearTimeout(Z),Z=null)}),qe(()=>{var _;return(_=n.topic)==null?void 0:_.id},(_,T)=>{_!==T&&(T&&je(T),le(),m.value=!1,Ke(!0))}),qe(()=>{var _;return(_=n.searchTarget)==null?void 0:_.nonce},()=>{n.searchTarget&&n.searchTarget.topicId===n.topic.id&&B()});const re=_=>{if(!_)return"";try{return gn.highlight(_,{language:"python"}).value}catch{return _.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}},K=W(()=>n.stages||[]),U=W(()=>{const _=[];for(const T of K.value)if(T.topics&&_.push(...T.topics),T.subcategories)for(const R of T.subcategories)R.topics&&_.push(...R.topics);return _}),se=W(()=>U.value.findIndex(_=>_.id===n.topic.id)),ke=W(()=>se.value>0?U.value[se.value-1]:null),Ae=W(()=>se.value>=0&&se.value<U.value.length-1?U.value[se.value+1]:null),et=async(_,T)=>{await ds(_)&&(u.value=T,setTimeout(()=>{u.value===T&&(u.value="")},2e3))},lt=_=>{a("load-code-to-editor",{code:_,topicId:n.topic.id,topicTitle:n.topic.title})},ct=$({visible:!1,syntax:"",description:"",x:0,y:0});let P=0;const D=()=>{ct.value.visible&&(ct.value.visible=!1)},be=(_,T,R)=>{var Se;const F=document,Ie=(Se=F.caretRangeFromPoint)==null?void 0:Se.call(F,_,T);if(!Ie||Ie.startContainer.nodeType!==Node.TEXT_NODE||!R.contains(Ie.startContainer))return null;const Ce=document.createRange();return Ce.setStart(R,0),Ce.setEnd(Ie.startContainer,Ie.startOffset),Ce.toString().length},X=_=>{const T=_.currentTarget;cancelAnimationFrame(P),P=requestAnimationFrame(()=>{const R=be(_.clientX,_.clientY,T);if(R===null){D();return}const{word:F}=Bo(T.textContent||"",R),Ie=F?sc(F):null;if(!Ie){D();return}const Ce=Ie.split(`
`);ct.value={visible:!0,syntax:Ce[0],description:Ce.slice(1).join(`
`),x:_.clientX,y:_.clientY}})};return(_,T)=>(f(),g("m3e-content-pane",{ref_key:"contentViewRef",ref:p,id:"tutorial-article",class:"tutorial-content-view",onContextmenu:T[6]||(T[6]=st(R=>a("contextmenu-tutorial",R),["prevent"]))},[i("div",gb,[Ue(lc,{visible:ct.value.visible,syntax:ct.value.syntax,description:ct.value.description,x:ct.value.x,y:ct.value.y},null,8,["visible","syntax","description","x","y"]),i("div",vb,[e.embedded?H("",!0):(f(),g("div",yb,[i("m3e-icon-button",{class:"article-back-btn",variant:"outlined",title:e.backMode==="previous"?l(y)("backToPrevious"):l(y)("backToLearnHome"),onClick:v},[i("span",_b,d(e.backMode==="previous"?"arrow_back":"home"),1)],8,bb),i("m3e-breadcrumb",xb,[i("m3e-breadcrumb-item",{onClick:T[0]||(T[0]=R=>a("back-to-home"))},d(l(y)("navTutorial")),1),i("m3e-breadcrumb-item",wb,d(e.seriesTitle||e.topic.stage),1),i("m3e-breadcrumb-item",null,d(e.topic.title),1)])])),e.returnToQuizTopicId?(f(),g("div",kb,[T[8]||(T[8]=i("span",{class:"material-symbols-rounded quiz-return-icon"},"fact_check",-1)),i("span",Tb,d(l(y)("returnToQuizHint")),1),i("m3e-button",{variant:"tonal",size:"small",onClick:T[1]||(T[1]=R=>a("return-to-quiz"))},[T[7]||(T[7]=i("span",{slot:"icon",class:"material-symbols-rounded"},"arrow_back",-1)),ge(" "+d(l(y)("returnToQuiz")),1)])])):H("",!0),i("div",Eb,[i("span",Ib,[T[9]||(T[9]=i("span",{class:"material-symbols-rounded",style:{"font-size":"16px"}},"schedule",-1)),i("span",null,d(l(y)("readingTimeText").replace("{time}",String(ce.value))),1)]),T[11]||(T[11]=i("span",{class:"meta-separator"},"·",-1)),i("span",Sb,[T[10]||(T[10]=i("span",{class:"material-symbols-rounded",style:{"font-size":"16px"}},"format_list_numbered",-1)),i("span",null,d(ie.value),1)])]),i("h1",Pb,[Ue(xt,{text:e.topic.title},null,8,["text"])]),i("p",Cb,[Ue(xt,{text:e.topic.summary},null,8,["text"])]),e.topic.content.overview?(f(),g("m3e-callout",$b,[Ue(xt,{text:e.topic.content.overview,tag:"p",variant:"tertiary"},null,8,["text"])])):H("",!0),e.topic.content.codeExample?(f(),g("div",qb,[i("div",Rb,[i("div",Lb,[T[12]||(T[12]=i("span",{class:"material-symbols-rounded"},"terminal",-1)),i("span",Ab,d(l(y)("tutorialInteractiveExample")),1)]),i("div",zb,[i("m3e-icon-button",{variant:"tonal",size:"extra-small",onClick:T[2]||(T[2]=R=>et(e.topic.content.codeExample,"main"))},[i("span",Ob,d(u.value==="main"?"check":"content_copy"),1)]),i("m3e-button",{class:"tutorial-run-btn",variant:"filled",size:"extra-small",title:l(y)("tutorialClickToRun"),onClick:T[3]||(T[3]=R=>lt(e.topic.content.codeExample))},[T[13]||(T[13]=i("span",{slot:"icon",class:"material-symbols-rounded"},"play_arrow",-1)),ge(" "+d(l(y)("tutorialRunInIDE")),1)],8,Nb)])]),i("pre",{class:$e(["code-block",s.value])},[i("code",{class:"hljs",innerHTML:re(e.topic.content.codeExample),onMousemove:X,onMouseleave:D},null,40,Db)],2)])):H("",!0),(f(!0),g(he,null,Le(e.topic.content.sections,(R,F)=>(f(),g("div",{key:F,id:`section-${e.topic.id}-${F}`,class:"section-block"},[R.heading&&!we.value?(f(),g("h2",Fb,[Ue(xt,{text:R.heading},null,8,["text"])])):H("",!0),i("p",Wb,[Ue(xt,{text:R.text},null,8,["text"])]),R.table?(f(),g("div",Ub,[i("table",jb,[i("thead",null,[i("tr",null,[(f(!0),g(he,null,Le(R.table.headers,(Ie,Ce)=>(f(),g("th",{key:Ce},[Ue(xt,{text:Ie},null,8,["text"])]))),128))])]),i("tbody",null,[(f(!0),g(he,null,Le(R.table.rows,(Ie,Ce)=>(f(),g("tr",{key:Ce,id:`api-${e.topic.id}-${F}-${Ce}`},[(f(!0),g(he,null,Le(Ie,(Se,Fe)=>(f(),g("td",{key:Fe},[Ue(xt,{text:Se},null,8,["text"])]))),128))],8,Bb))),128))])])])):H("",!0),R.code?(f(),g("div",Hb,[i("div",Gb,[i("span",Vb,d(l(y)("tutorialCodeSnippet")),1),i("div",Kb,[i("m3e-icon-button",{variant:"tonal",size:"extra-small",onClick:Ie=>et(R.code,`section-${F}`)},[i("span",Yb,d(u.value===`section-${F}`?"check":"content_copy"),1)],8,Qb),i("m3e-button",{class:"tutorial-run-btn",variant:"filled",size:"extra-small",onClick:Ie=>lt(R.code)},[T[14]||(T[14]=i("span",{slot:"icon",class:"material-symbols-rounded"},"play_arrow",-1)),ge(" "+d(l(y)("tutorialImportAndRun")),1)],8,Jb)])]),i("pre",{class:$e(["code-block",s.value])},[i("code",{class:"hljs",innerHTML:re(R.code),onMousemove:X,onMouseleave:D},null,40,Xb)],2)])):H("",!0),R.notes?(f(),g("m3e-callout",Zb,[T[15]||(T[15]=i("span",{slot:"icon",class:"material-symbols-rounded"},"info",-1)),Ue(xt,{text:R.notes,variant:"secondary"},null,8,["text"])])):H("",!0),(f(!0),g(he,null,Le(R.callouts,(Ie,Ce)=>(f(),g("m3e-callout",{key:`callout-${Ce}`,variant:Ie.variant,class:"tutorial-callout"},[i("span",t1,d(o(Ie.variant)),1),Ie.label?(f(),g("span",n1,d(Ie.label),1)):H("",!0),Ue(xt,{text:Ie.content,variant:Ie.variant},null,8,["text","variant"])],8,e1))),128))],8,Mb))),128)),e.topic.content.tips&&e.topic.content.tips.length>0?(f(),g("m3e-callout",i1,[T[16]||(T[16]=i("span",{slot:"icon",class:"material-symbols-rounded"},"lightbulb",-1)),i("span",s1,d(l(y)("tutorialTipsTitle")),1),i("ul",o1,[(f(!0),g(he,null,Le(e.topic.content.tips,(R,F)=>(f(),g("li",{key:F},[Ue(xt,{text:R,variant:"surface"},null,8,["text"])]))),128))])])):H("",!0),e.topic.content.takeaways&&e.topic.content.takeaways.length>0?(f(),g("m3e-callout",a1,[T[17]||(T[17]=i("span",{slot:"icon",class:"material-symbols-rounded"},"psychology",-1)),i("span",r1,d(l(y)("keyTakeaways")),1),i("ul",l1,[(f(!0),g(he,null,Le(e.topic.content.takeaways,(R,F)=>(f(),g("li",{key:F},[Ue(xt,{text:R,variant:"primary"},null,8,["text"])]))),128))])])):H("",!0),we.value?H("",!0):(f(),g("div",c1,[i("m3e-button",{toggle:"",variant:"filled",size:"medium",selected:!!e.isCompleted,onChange:z},[i("span",d1,d(e.isCompleted?"check_circle":"radio_button_unchecked"),1),ge(" "+d(e.isCompleted?l(y)("markedComplete"):l(y)("markComplete")),1)],40,u1),k.value&&!e.mobile?(f(),g("m3e-button",{key:0,variant:"filled",size:"medium",title:l(y)("completeQuizTitle"),onClick:L},[T[18]||(T[18]=i("span",{slot:"icon",class:"material-symbols-rounded"},"fact_check",-1)),ge(" "+d(l(y)("quizBtn")),1)],8,p1)):H("",!0)])),i("div",m1,[ke.value?(f(),g("m3e-button",{key:0,class:"nav-page-btn prev-btn",onClick:T[4]||(T[4]=R=>a("select-topic",ke.value.id)),variant:"text",size:"medium"},[T[19]||(T[19]=i("span",{slot:"icon",class:"material-symbols-rounded"},"arrow_back",-1)),i("div",f1,[i("span",h1,d(l(y)("tutorialPrevious")),1),i("span",g1,d(ke.value.title),1)])])):(f(),g("div",v1)),Ae.value?(f(),g("m3e-button",{key:2,class:"nav-page-btn next-btn",onClick:T[5]||(T[5]=R=>a("select-topic",Ae.value.id)),variant:"text",size:"medium"},[i("div",y1,[i("span",b1,d(l(y)("tutorialNext")),1),i("span",_1,d(Ae.value.title),1)]),T[20]||(T[20]=i("span",{slot:"trailing-icon",class:"material-symbols-rounded"},"arrow_forward",-1))])):H("",!0)]),zt(i("m3e-fab",{class:"tutorial-back-to-top",size:"small",variant:"secondary",title:l(y)("backToTop"),onClick:pe},[...T[21]||(T[21]=[i("span",{class:"material-symbols-rounded"},"arrow_upward",-1)])],8,x1),[[Di,te.value]]),me.value&&!S.value&&e.showTocDrawer!==!1&&!e.mobile?(f(),g("m3e-fab",{key:7,class:"tutorial-toc-fab",size:"small",variant:"tonal",title:l(y)("tocOpen"),onClick:G},[...T[22]||(T[22]=[i("span",{class:"material-symbols-rounded"},"toc",-1)])],8,w1)):H("",!0)]),Ue(Ni,{name:"toc-slide"},{default:hn(()=>[me.value&&S.value?(f(),g("aside",k1,[i("m3e-toc",T1,[i("span",E1,[Ue(xt,{text:e.topic.stage},null,8,["text"])]),i("span",I1,d(l(y)("tocTitle")),1)])])):H("",!0)]),_:1})]),(f(),ot(ps,{to:"body"},[Ue(Ni,{name:"toc-drawer"},{default:hn(()=>[m.value?(f(),g("div",{key:0,class:"toc-drawer-layer",onClick:st(Y,["self"])},[i("aside",S1,[i("div",P1,[i("span",C1,d(l(y)("tocTitle")),1),i("m3e-icon-button",{size:"extra-small",title:l(y)("close"),onClick:Y},[...T[23]||(T[23]=[i("span",{class:"material-symbols-rounded"},"close",-1)])],8,$1)]),i("m3e-toc",q1,[i("span",R1,[Ue(xt,{text:e.topic.stage},null,8,["text"])]),i("span",L1,d(l(y)("tocTitle")),1)])])])):H("",!0)]),_:1})]))],544))}}),vc=gt(z1,[["__scopeId","data-v-4a6cf7df"]]),O1={class:"quiz-dir-wrapper"},N1={class:"dir-breadcrumb density-3"},D1={class:"quiz-dir-header"},M1=["title"],F1={class:"dir-title"},W1={class:"dir-subtitle"},U1={class:"dir-stages"},j1={class:"dir-stage-header"},B1={class:"dir-stage-title"},H1=["onClick","onKeydown"],G1={class:"dir-topic-title"},V1={key:0,class:"dir-score-chip chip-none"},K1={key:1,class:"dir-score-chip chip-done"},Q1={key:2,class:"dir-score-chip"},Y1=vt({__name:"QuizDirectory",props:{stages:{},seriesTitle:{},seriesId:{},activeTopicId:{}},emits:["open-quiz","back","back-to-tutorial","back-to-home"],setup(e,{emit:t}){const{t:n}=It(),s=e,o=t,a=W(()=>s.stages||[]),p=$(0);qe(()=>s.activeTopicId,()=>{p.value++},{immediate:!0});const u=te=>(p.value,Ui(te)),m=(te,S)=>{te.key!=="Enter"&&te.key!==" "||(te.preventDefault(),u(S).total>0&&o("open-quiz",S))},y=te=>{const S=w=>(w||[]).filter(E=>E.kind!=="reference"),C=S(te.topics);if(te.subcategories)for(const w of te.subcategories)C.push(...S(w.topics));return C},k=W(()=>a.value.map(te=>({stage:te,rows:y(te)})).filter(te=>te.rows.length>0)),z=$(null),L=te=>`python_you_quizdir_scroll_${te||"default"}`,v=te=>{const S=sn(z.value);S&&Re.setItem(L(te),S.scrollTop.toString())},G=te=>{Mi(z.value,S=>{const C=Re.getItem(L(te)),w=C?Number(C):0;S.scrollTop=Number.isFinite(w)?Math.max(0,w):0})};let Y=s.seriesId||"";return qe(()=>s.seriesId,te=>{const S=te||"";Y&&v(Y),Y=S,dt(()=>G(S))}),Kt(()=>G(Y)),yn(()=>v(Y)),(te,S)=>(f(),g("m3e-content-pane",{ref_key:"viewRef",ref:z,class:"quiz-directory"},[i("div",O1,[i("m3e-breadcrumb",N1,[i("m3e-breadcrumb-item",{onClick:S[0]||(S[0]=C=>o("back-to-home"))},d(l(n)("navTutorial")),1),i("m3e-breadcrumb-item",{onClick:S[1]||(S[1]=C=>o("back-to-tutorial"))},d(e.seriesTitle),1),i("m3e-breadcrumb-item",null,d(l(n)("breadcrumbQuizCatalog")),1)]),i("div",D1,[i("m3e-icon-button",{class:"dir-back-btn",variant:"outlined",title:l(n)("backToPrevious"),onClick:S[2]||(S[2]=C=>o("back"))},[...S[3]||(S[3]=[i("span",{class:"material-symbols-rounded"},"arrow_back",-1)])],8,M1),i("div",null,[i("div",F1,d(l(n)("quizDirectoryTitle")),1),i("div",W1,d(l(n)("quizDirectorySubtitle")),1)])]),i("div",U1,[(f(!0),g(he,null,Le(k.value,({stage:C,rows:w})=>(f(),g("div",{key:C.id,class:"dir-stage-block"},[i("div",j1,[S[4]||(S[4]=i("span",{class:"material-symbols-rounded-fill dir-stage-icon"},"folder",-1)),i("span",B1,d(C.title),1)]),(f(!0),g(he,null,Le(w,E=>(f(),g("div",{key:E.id,class:$e(["dir-topic-row",{"is-active":e.activeTopicId===E.id,"is-disabled":u(E.id).total===0}]),role:"button",tabindex:"0",onClick:ae=>u(E.id).total>0&&o("open-quiz",E.id),onKeydown:ae=>m(ae,E.id)},[S[6]||(S[6]=i("span",{class:"material-symbols-rounded dir-topic-icon"},"fact_check",-1)),i("span",G1,[Ue(xt,{text:E.title},null,8,["text"])]),u(E.id).total===0?(f(),g("span",V1,d(l(n)("scoreNone")),1)):u(E.id).correct===u(E.id).total&&u(E.id).total>0?(f(),g("span",K1,[S[5]||(S[5]=i("span",{class:"material-symbols-rounded"},"check_circle",-1)),ge(" "+d(u(E.id).correct)+"/"+d(u(E.id).total),1)])):(f(),g("span",Q1,d(u(E.id).correct)+"/"+d(u(E.id).total),1)),S[7]||(S[7]=i("span",{class:"material-symbols-rounded dir-arrow"},"chevron_right",-1))],42,H1))),128))]))),128))])])],512))}}),J1=gt(Y1,[["__scopeId","data-v-291b2c13"]]),yc="python_you_quiz_code_drafts",Qa=()=>{try{const e=Re.getItem(yc);if(e){const t=JSON.parse(e);if(t&&typeof t=="object")return t}}catch{}return{}},bc=e=>{try{Re.setItem(yc,JSON.stringify(e))}catch{}};function X1(e,t){var n;return!e||!t?"":((n=Qa()[e])==null?void 0:n[t])||""}function _a(e,t,n){if(!e||!t)return;const s=Qa();s[e]||(s[e]={}),n?s[e][t]=n:delete s[e][t],Object.keys(s[e]).length===0&&delete s[e],bc(s)}function Z1(e){const t=Qa();t[e]&&(delete t[e],bc(t))}const e_={class:"quiz-wrapper"},t_={class:"quiz-breadcrumb density-3"},n_={class:"quiz-header"},i_=["title"],s_={class:"quiz-title-group"},o_={class:"quiz-title"},a_={class:"quiz-topic-title"},r_={key:0,class:"quiz-progress"},l_={class:"quiz-progress-text"},c_=["value"],u_=["id"],d_={slot:"header",class:"quiz-card-header"},p_={class:"quiz-card-title"},m_={class:"q-index"},f_={slot:"content",class:"quiz-card-content"},h_={class:"question-text"},g_={key:0,class:"option-list"},v_=["checked","disabled","data-qid","data-oi"],y_={class:"option-text"},b_={key:1,class:"option-list"},__=["checked","disabled","data-qid","data-oi"],x_={class:"option-text"},w_={key:2,class:"blank-list"},k_={class:"blank-label"},T_=["disabled","placeholder","value","onInput"],E_={key:3,class:"order-list"},I_={class:"order-pos"},S_={class:"order-text"},P_={class:"order-actions"},C_=["disabled","title","onClick"],$_=["disabled","title","onClick"],q_={key:4,class:"explanation-box"},R_={key:5,class:"question-retry-hint"},L_=["id"],A_={slot:"header",class:"quiz-card-header"},z_={class:"quiz-card-title"},O_={class:"q-index"},N_={class:"q-type-chip chip-code"},D_={key:1,class:"q-result-chip chip-pending"},M_={slot:"content",class:"quiz-card-content"},F_={class:"question-text"},W_={key:0,class:"code-question-hint"},U_={class:"code-question-block"},j_={class:"code-preview"},B_={class:"code-question-actions"},H_=["onClick"],G_={class:"code-action-hint"},V_={class:"quiz-actions"},K_=["disabled","title"],Q_={key:1,class:"submit-hint"},ol="python_you_quiz_focus_topic",Y_=vt({__name:"QuizView",props:{topicId:{},stages:{},seriesTitle:{}},emits:["back","back-to-tutorial","back-to-home","load-code-to-editor","results-changed","next-topic"],setup(e,{emit:t}){const{t:n,tf:s}=It(),o=e,a=t,p=W(()=>{var D,be;const P=[];for(const X of o.stages||[])(D=X.topics)==null||D.forEach(_=>P.push(_)),(be=X.subcategories)==null||be.forEach(_=>_.topics.forEach(T=>P.push(T)));return P}),u=W(()=>p.value.find(P=>P.id===o.topicId)),m=W(()=>ci(o.topicId)),y=W(()=>{var P;return((P=m.value)==null?void 0:P.questions.filter(D=>D.type!=="code"))||[]}),k=W(()=>{var P;return((P=m.value)==null?void 0:P.questions.filter(D=>D.type==="code"))||[]}),z=$({}),L=$(!1),v=$(0),G=()=>{L.value=y.value.some(P=>Pi(o.topicId,P.id))};qe(()=>o.topicId,()=>{z.value=Ov(o.topicId),v.value++,G(),Aa(o.topicId)},{immediate:!0});const Y=$(null),te=P=>`python_you_quiz_scroll_${P}`,S=P=>{const D=sn(Y.value);D&&P&&Re.setItem(te(P),D.scrollTop.toString())},C=P=>{Mi(Y.value,D=>{const be=Re.getItem(te(P)),X=be?Number(be):0;D.scrollTop=Number.isFinite(X)?Math.max(0,X):0})},w=P=>{Mi(Y.value,D=>{const be=k.value.find(T=>Pi(P,T.id)!=="pass")||[...y.value,...k.value].find(T=>Pi(P,T.id)!=="pass");if(!be)return;let X=60;const _=()=>{var R;const T=(R=Y.value)==null?void 0:R.querySelector(`#quiz-q-${CSS.escape(be.id)}`);if(T&&T.getBoundingClientRect().height>0){const F=T.getBoundingClientRect().top-D.getBoundingClientRect().top-24;Math.abs(F)>1&&(D.scrollTop=Math.max(0,D.scrollTop+F));return}X-- >0&&requestAnimationFrame(_)};_()})};let E=o.topicId;qe(()=>o.topicId,(P,D)=>{D&&S(D),E=P,dt(()=>C(P))});const ae=()=>{v.value++,G()};Kt(()=>{Re.getItem(ol)===o.topicId?(Re.removeItem(ol),dt(()=>w(o.topicId))):C(o.topicId),window.addEventListener("focus",ae)}),yn(()=>{S(E),window.removeEventListener("focus",ae)});const ee=W(()=>(v.value,Ui(o.topicId))),ce=W(()=>(v.value,hc(o.topicId))),we=W(()=>y.value.length+k.value.length),me=W(()=>(v.value,[...y.value,...k.value].filter(P=>Pi(o.topicId,P.id)==="pass").length)),ie=W(()=>{const P=p.value,D=P.findIndex(be=>be.id===o.topicId);return D>=0&&D<P.length-1?P[D+1]:null}),pe=P=>{const D=z.value[P.id];switch(P.type){case"choice":return typeof D=="number";case"multi":return Array.isArray(D)&&D.length>0;case"blank":return Array.isArray(D)&&D.some(be=>String(be??"").trim().length>0);case"order":return!0}},He=W(()=>y.value.filter(pe).length),je=W(()=>y.value.length===0?0:Math.round(He.value/y.value.length*100)),Je=W(()=>y.value.length>0&&y.value.every(pe)),Ke=P=>{switch(P.type){case"choice":return n("questionTypeChoice");case"multi":return n("questionTypeMulti");case"blank":return n("questionTypeBlank");default:return n("questionTypeOrder")}},Te=P=>(v.value,Pi(o.topicId,P.id)),Z=P=>Te(P)==="pass",V=(P,D)=>{z.value[P.id]=D,Nv(o.topicId,P.id,D),Pi(o.topicId,P.id)==="fail"&&Mv(o.topicId,P.id),v.value++,G()},Q=(P,D)=>{Z(P)||V(P,D)},le=(P,D)=>{const be=z.value[P.id];return Array.isArray(be)&&be.includes(D)},N=P=>{const D=P.currentTarget,be=y.value.find(_=>_.id===D.dataset.qid),X=Number(D.dataset.oi);!be||Number.isNaN(X)||(be.type==="choice"?Q(be,X):be.type==="multi"&&B(be,X))},B=(P,D)=>{if(Z(P))return;const be=Array.isArray(z.value[P.id])?[...z.value[P.id]]:[],X=be.indexOf(D);X>=0?be.splice(X,1):be.push(D),V(P,be.sort((_,T)=>_-T))},oe=P=>{const D=z.value[P.id];return Array.isArray(D)?[...D]:[]},Me=(P,D,be)=>{if(Z(P))return;const X=oe(P);X[D]=be,V(P,X)},de=P=>{const D=z.value[P.id];return Array.isArray(D)?[...D]:zv(P)},re=(P,D,be)=>{if(Z(P))return;const X=de(P),_=D+be;_<0||_>=X.length||([X[D],X[_]]=[X[_],X[D]],V(P,X))},K=P=>{Vo(P)},U=()=>{if(!Je.value)return;let P=0;const D=y.value.length;for(const be of y.value){const X=Wv(be,z.value[be.id]);X&&P++,fc(o.topicId,be.id,X?"pass":"fail")}G(),Aa(o.topicId),v.value++,a("results-changed"),K(P===D?n("quizSubmitPassed"):s("quizSubmitScore",{correct:P,total:D}))},se=()=>{const P=Xs();delete P[o.topicId],Ka(P),Dv(o.topicId),Z1(o.topicId),z.value={},L.value=!1,v.value++,a("results-changed"),K(n("quizResetDone"))},ke=P=>typeof P=="string"?P:Array.isArray(P)?P.join(`
`):P.mode==="include"?P.lines.join(`
`):P.pattern,Ae=P=>{var D;P.type==="code"&&a("load-code-to-editor",{code:P.starterCode,topicId:o.topicId,topicTitle:((D=u.value)==null?void 0:D.title)||"",isQuiz:!0,questionId:P.id,expectedOutput:ke(P.expectedOutput),question:P.question,hint:P.hint})},et=P=>Te(P),lt=P=>Te(P)==="pass",ct=W(()=>y.value.filter(P=>Te(P)!=="pass").length);return(P,D)=>{var be,X;return f(),g("m3e-content-pane",{ref_key:"viewRef",ref:Y,class:"quiz-view"},[i("div",e_,[i("m3e-breadcrumb",t_,[i("m3e-breadcrumb-item",{onClick:D[0]||(D[0]=_=>a("back-to-home"))},d(l(n)("navTutorial")),1),i("m3e-breadcrumb-item",{onClick:D[1]||(D[1]=_=>a("back-to-tutorial"))},d(e.seriesTitle),1),i("m3e-breadcrumb-item",null,d(((be=u.value)==null?void 0:be.title)||e.topicId),1)]),i("div",n_,[i("m3e-icon-button",{class:"quiz-back-btn",variant:"tonal",title:l(n)("backToPrevious"),onClick:D[2]||(D[2]=_=>a("back"))},[...D[4]||(D[4]=[i("span",{class:"material-symbols-rounded"},"arrow_back",-1)])],8,i_),i("div",s_,[i("div",null,[i("div",o_,d(l(n)("quizAfterClass")),1),i("div",a_,[Ue(xt,{text:((X=u.value)==null?void 0:X.title)||e.topicId},null,8,["text"])])])]),i("div",{class:$e(["quiz-score-badge",{"is-done":ee.value.correct>0&&ee.value.correct===ee.value.total}])},[D[5]||(D[5]=i("span",{class:"material-symbols-rounded"},"scoreboard",-1)),i("span",null,d(l(n)("quizScoreText").replace("{correct}",String(ee.value.correct)).replace("{total}",String(ee.value.total))),1)],2)]),m.value&&m.value.questions.length>0?(f(),g("div",r_,[i("div",l_,[i("span",null,d(l(s)("quizProgressAnswered",{answered:He.value,total:y.value.length})),1),D[6]||(D[6]=i("span",{class:"quiz-progress-sep"},"·",-1)),i("span",null,d(l(s)("quizProgressPassed",{passed:me.value,total:we.value})),1)]),i("m3e-linear-progress-indicator",{class:"quiz-progress-bar",value:je.value},null,8,c_)])):H("",!0),!m.value||m.value.questions.length===0?(f(),ot(vn,{key:1,icon:"quiz",text:l(n)("quizEmpty")},null,8,["text"])):(f(),g(he,{key:2},[(f(!0),g(he,null,Le(y.value,(_,T)=>(f(),g("m3e-card",{id:`quiz-q-${_.id}`,key:_.id,variant:"outlined",class:$e(["quiz-question-card",{"is-passed":lt(_),"is-failed":Te(_)==="fail"}])},[i("div",d_,[i("h4",p_,[i("span",m_,d(l(n)("questionIndexText").replace("{n}",String(T+1))),1),i("span",{class:$e(["q-type-chip",`chip-${_.type}`])},d(Ke(_)),3)]),Te(_)?(f(),g("span",{key:0,class:$e(["q-result-chip",lt(_)?"chip-pass":"chip-fail"])},d(lt(_)?l(n)("answerCorrect"):l(n)("answerWrong")),3)):H("",!0)]),i("div",f_,[i("p",h_,[Ue(xt,{text:_.question},null,8,["text"])]),_.type==="choice"?(f(),g("div",g_,[(f(!0),g(he,null,Le(_.options,(R,F)=>(f(),g("label",{key:F,class:$e(["option-item",{"is-selected":z.value[_.id]===F,"is-correct":Te(_)==="pass"&&F===_.answerIndex,"is-wrong":Te(_)==="fail"&&z.value[_.id]===F&&F!==_.answerIndex,"is-locked":Z(_)}])},[i("m3e-radio",{class:"option-control",checked:z.value[_.id]===F,disabled:Z(_),"data-qid":_.id,"data-oi":F,onChange:N},null,40,v_),i("span",y_,[Ue(xt,{text:R},null,8,["text"])])],2))),128))])):_.type==="multi"?(f(),g("div",b_,[(f(!0),g(he,null,Le(_.options,(R,F)=>(f(),g("label",{key:F,class:$e(["option-item",{"is-selected":le(_,F),"is-correct":Te(_)==="pass"&&_.answerIndexes.includes(F),"is-wrong":Te(_)==="fail"&&le(_,F)&&!_.answerIndexes.includes(F),"is-locked":Z(_)}])},[i("m3e-checkbox",{class:"option-control",checked:le(_,F),disabled:Z(_),"data-qid":_.id,"data-oi":F,onChange:N},null,40,__),i("span",x_,[Ue(xt,{text:R},null,8,["text"])])],2))),128))])):_.type==="blank"?(f(),g("div",w_,[(f(!0),g(he,null,Le(_.blanks,(R,F)=>(f(),g("label",{key:F,class:"blank-row"},[i("span",k_,d(l(s)("blankLabel",{n:F+1})),1),i("input",{class:"blank-input",type:"text",spellcheck:"false",autocomplete:"off",disabled:Z(_),placeholder:l(n)("blankPlaceholder"),value:oe(_)[F]||"",onInput:Ie=>Me(_,F,Ie.target.value)},null,40,T_)]))),128))])):(f(),g("div",E_,[(f(!0),g(he,null,Le(de(_),(R,F)=>(f(),g("div",{key:R,class:"order-item"},[i("span",I_,d(F+1),1),i("code",S_,d(_.items[R]),1),i("span",P_,[i("m3e-icon-button",{size:"extra-small",disabled:Z(_)||F===0,title:l(n)("moveUp"),onClick:Ie=>re(_,F,-1)},[...D[7]||(D[7]=[i("span",{class:"material-symbols-rounded"},"keyboard_arrow_up",-1)])],8,C_),i("m3e-icon-button",{size:"extra-small",disabled:Z(_)||F===de(_).length-1,title:l(n)("moveDown"),onClick:Ie=>re(_,F,1)},[...D[8]||(D[8]=[i("span",{class:"material-symbols-rounded"},"keyboard_arrow_down",-1)])],8,$_)])]))),128))])),Te(_)&&_.explanation?(f(),g("div",q_,[D[9]||(D[9]=i("span",{class:"material-symbols-rounded"},"lightbulb",-1)),i("span",null,[Ue(xt,{text:_.explanation},null,8,["text"])])])):H("",!0),Te(_)==="fail"?(f(),g("div",R_,[D[10]||(D[10]=i("span",{class:"material-symbols-rounded"},"edit",-1)),i("span",null,d(l(n)("quizQuestionRetry")),1)])):H("",!0)])],10,u_))),128)),(f(!0),g(he,null,Le(k.value,(_,T)=>(f(),g("m3e-card",{id:`quiz-q-${_.id}`,key:_.id,variant:"outlined",class:$e(["quiz-question-card",{"is-passed":et(_)==="pass"}])},[i("div",A_,[i("h4",z_,[i("span",O_,d(l(n)("questionIndexText").replace("{n}",String(y.value.length+T+1))),1),i("span",N_,d(l(n)("questionTypeCode")),1)]),et(_)?(f(),g("span",{key:0,class:$e(["q-result-chip",et(_)==="pass"?"chip-pass":"chip-fail"])},d(et(_)==="pass"?l(n)("codePassed"):l(n)("codeFailed")),3)):(f(),g("span",D_,d(l(n)("notAnswered")),1))]),i("div",M_,[i("p",F_,[Ue(xt,{text:_.question},null,8,["text"])]),_.hint?(f(),g("p",W_,[Ue(xt,{text:_.hint},null,8,["text"])])):H("",!0),i("div",U_,[i("pre",j_,[i("code",null,d(_.starterCode),1)]),i("div",B_,[i("m3e-button",{class:"quiz-run-btn",variant:"filled",size:"extra-small",onClick:R=>Ae(_)},[D[11]||(D[11]=i("span",{slot:"icon",class:"material-symbols-rounded"},"open_in_new",-1)),ge(" "+d(l(n)("putInEditor")),1)],8,H_),i("span",G_,d(l(n)("codeActionHint")),1)])])])],10,L_))),128)),i("div",V_,[y.value.length>0?(f(),g("m3e-button",{key:0,variant:"filled",size:"medium",disabled:!Je.value||L.value&&ct.value===0,title:Je.value?"":l(n)("quizNeedAllAnswers"),onClick:U},[D[12]||(D[12]=i("span",{slot:"icon",class:"material-symbols-rounded"},"task_alt",-1)),ge(" "+d(L.value?ct.value===0?l(n)("choiceSubmitted"):l(s)("quizResubmit",{remaining:ct.value}):l(n)("submitQuizText").replace("{answered}",String(He.value)).replace("{total}",String(y.value.length))),1)],8,K_)):H("",!0),!L.value&&!Je.value?(f(),g("span",Q_,d(l(n)("quizNeedAllAnswers")),1)):H("",!0),i("m3e-button",{variant:"tonal",size:"medium",onClick:se},[D[13]||(D[13]=i("span",{slot:"icon",class:"material-symbols-rounded"},"restart_alt",-1)),ge(" "+d(l(n)("retakeQuiz")),1)]),ce.value&&ie.value?(f(),g("m3e-button",{key:2,variant:"filled",size:"medium",onClick:D[3]||(D[3]=_=>a("next-topic",ie.value.id))},[D[14]||(D[14]=i("span",{slot:"icon",class:"material-symbols-rounded"},"arrow_forward",-1)),ge(" "+d(l(n)("nextSectionBtn")),1)])):H("",!0)])],64))])],512)}}}),J_=gt(Y_,[["__scopeId","data-v-fcaa19c7"]]),X_={class:"learn-home"},Z_={class:"home-wrapper"},ex={class:"home-hero"},tx={class:"home-hero-title"},nx={class:"home-hero-text"},ix={class:"home-search"},sx=["placeholder"],ox={class:"home-resume-list",variant:"segmented"},ax={slot:"overline",class:"next-label"},rx={slot:"supporting-text"},lx={key:1},cx={slot:"overline",class:"next-label"},ux={slot:"supporting-text"},dx={key:2},px={slot:"overline",class:"next-label"},mx={key:1,class:"series-grid"},fx={slot:"header",class:"card-head"},hx={class:"material-symbols-rounded-fill card-icon"},gx={class:"card-head-text"},vx={class:"card-title"},yx={class:"card-meta"},bx={slot:"content",class:"card-body"},_x={class:"card-summary"},xx={key:0,class:"card-progress"},wx=["value"],kx={class:"progress-text"},Tx={slot:"actions",end:"",class:"card-actions"},Ex={key:0,class:"card-chip chip-pending"},Ix={key:0,class:"quiz-avg"},Sx=["title","onClick"],Px=["title","onClick"],al="python_you_last_series",Cx=vt({__name:"LearningHome",props:{completedTopics:{},mobile:{type:Boolean}},emits:["open-series","open-quiz-directory","open-topic"],setup(e,{emit:t}){const n=e,s=t,{t:o,tf:a}=It(),p=W(()=>hs()),u=C=>{var E,ae;const w=[];for(const ee of C.stages)(E=ee.topics)==null||E.forEach(ce=>w.push(ce)),(ae=ee.subcategories)==null||ae.forEach(ce=>ce.topics.forEach(we=>w.push(we)));return w},m=C=>u(C).map(w=>w.id),y=C=>{const w=m(C),E=w.filter(ce=>{var we;return(we=n.completedTopics)==null?void 0:we.has(ce)}).length,ae=w.map(ce=>Ui(ce)).filter(ce=>ce.answered>0),ee=ae.reduce((ce,we)=>ce+we.correct/we.total,0);return{total:w.length,done:E,percent:w.length===0?0:Math.round(E/w.length*100),quizAverage:ae.length===0?null:Math.round(ee/ae.length*100)}},k=W(()=>{const C={};for(const w of p.value)C[w.id]=y(w);return C}),z=C=>{const w=k.value[C.id].quizAverage;return w===null?o("learnSeriesQuizNone"):a("learnSeriesQuizAvg",{score:w})},L=C=>m(C).some(w=>!!ci(w)),v=W(()=>{const C=Re.getItem(al);if(!C)return null;const w=as(C);if(!w||w.stages.length===0)return null;const E=u(w),ae=Re.getItem(`python_you_last_series_topic_${C}`)||Re.getItem("python_you_last_tutorial_topic")||"",ee=E.find(ce=>ce.id===ae)||E[0];return ee?{seriesId:C,seriesTitle:w.title,topicTitle:ee.title}:null}),G=C=>u(C).some(w=>w.kind!=="reference"),Y=W(()=>{const C=Re.getItem(al),w=[...p.value].sort((E,ae)=>E.id===C?-1:ae.id===C?1:0);for(const E of w){const ae=u(E).find(ee=>{var ce;return ee.kind!=="reference"&&!((ce=n.completedTopics)!=null&&ce.has(ee.id))});if(ae)return{seriesId:E.id,seriesTitle:E.title,topicId:ae.id,topicTitle:ae.title,hasQuiz:!!ci(ae.id)}}for(const E of w){const ae=u(E).find(ee=>{const ce=Ui(ee.id);return ce.total>0&&ce.answered>0&&ce.correct<ce.total});if(ae)return{seriesId:E.id,seriesTitle:E.title,topicId:ae.id,topicTitle:ae.title,hasQuiz:!0}}return null}),te=$(""),S=C=>{te.value="",s("open-topic",C)};return(C,w)=>(f(),g("m3e-content-pane",X_,[i("div",Z_,[i("header",ex,[w[7]||(w[7]=i("span",{class:"material-symbols-rounded-fill home-hero-icon"},"school",-1)),i("h2",tx,d(l(o)("learnWelcomeTitle")),1),i("p",nx,d(l(o)("learnWelcomeText")),1)]),i("div",ix,[i("m3e-search-bar",{class:"home-search-bar",clearable:"",onClear:w[1]||(w[1]=E=>te.value="")},[w[8]||(w[8]=i("span",{slot:"leading",class:"material-symbols-rounded"},"search",-1)),zt(i("input",{slot:"input","onUpdate:modelValue":w[0]||(w[0]=E=>te.value=E),placeholder:l(o)("learnSearchPlaceholder")},null,8,sx),[[on,te.value]])],32)]),i("m3e-list",ox,[v.value?(f(),g("m3e-list-item",{key:0,onClick:w[3]||(w[3]=E=>s("open-series",v.value.seriesId))},[w[10]||(w[10]=i("span",{slot:"leading",class:"material-symbols-rounded"},"history",-1)),i("span",ax,d(l(o)("learnResumeLabel")),1),Ue(xt,{text:v.value.topicTitle},null,8,["text"]),i("span",rx,d(v.value.seriesTitle),1),i("m3e-button",{slot:"trailing",variant:"filled",size:"small",onClick:w[2]||(w[2]=st(E=>s("open-series",v.value.seriesId),["stop"]))},[ge(d(l(o)("learnResumeContinue"))+" ",1),w[9]||(w[9]=i("span",{slot:"trailing-icon",class:"material-symbols-rounded"},"arrow_forward",-1))])])):H("",!0),Y.value?(f(),g("m3e-list-item",lx,[w[13]||(w[13]=i("span",{slot:"leading",class:"material-symbols-rounded"},"route",-1)),i("span",cx,d(l(o)("learnNextStepLabel")),1),Ue(xt,{text:Y.value.topicTitle},null,8,["text"]),i("span",ux,d(Y.value.seriesTitle),1),Y.value.hasQuiz&&!e.mobile?(f(),g("m3e-icon-button",{key:0,slot:"trailing",variant:"outlined",size:"small",style:{"margin-right":"8px"},onClick:w[4]||(w[4]=E=>s("open-quiz-directory",Y.value.seriesId))},[...w[11]||(w[11]=[i("span",{class:"material-symbols-rounded"},"fact_check",-1)])])):H("",!0),i("m3e-button",{slot:"trailing",variant:"filled",size:"small",onClick:w[5]||(w[5]=E=>s("open-topic",{topicId:Y.value.topicId}))},[ge(d(l(o)("learnNextStepRead"))+" ",1),w[12]||(w[12]=i("span",{slot:"trailing-icon",class:"material-symbols-rounded"},"arrow_forward",-1))])])):(f(),g("m3e-list-item",dx,[w[14]||(w[14]=i("span",{slot:"leading",class:"material-symbols-rounded"},"verified",-1)),i("span",px,d(l(o)("learnNextStepLabel")),1),ge(" "+d(l(o)("learnNextStepDone")),1)]))]),te.value.trim()?(f(),ot(gc,{key:0,class:"home-search-results",query:te.value,onOpenTopic:S,onClose:w[6]||(w[6]=E=>te.value="")},null,8,["query"])):(f(),g("div",mx,[(f(!0),g(he,null,Le(p.value,E=>(f(),g("m3e-card",{key:E.id,variant:"outlined",class:$e(["series-card",{"is-pending":E.stages.length===0}])},[i("div",fx,[i("span",hx,d(E.icon),1),i("div",gx,[i("div",vx,d(E.title),1),i("div",yx,d(l(a)("learnSeriesStageCount",{count:E.stages.length})),1)])]),i("div",bx,[i("p",_x,d(E.summary),1),G(E)?(f(),g("div",xx,[i("m3e-linear-progress-indicator",{class:"progress-bar",value:k.value[E.id].percent},null,8,wx),i("span",kx,d(l(a)("learnSeriesProgress",{done:k.value[E.id].done,total:k.value[E.id].total})),1)])):H("",!0)]),i("div",Tx,[E.stages.length===0?(f(),g("span",Ex,d(l(o)("learnSeriesPending")),1)):(f(),g(he,{key:1},[L(E)&&!e.mobile?(f(),g("span",Ix,d(z(E)),1)):H("",!0),L(E)&&!e.mobile?(f(),g("m3e-button",{key:1,variant:"outlined",size:"small",title:l(o)("toggleQuizCatalog"),onClick:ae=>s("open-quiz-directory",E.id)},[w[15]||(w[15]=i("span",{slot:"icon",class:"material-symbols-rounded"},"fact_check",-1)),ge(" "+d(l(o)("quizShort")),1)],8,Sx)):H("",!0),i("m3e-icon-button",{variant:"tonal",title:l(o)("learnEnterSeries"),onClick:ae=>s("open-series",E.id)},[...w[16]||(w[16]=[i("span",{class:"material-symbols-rounded"},"arrow_forward",-1)])],8,Px)],64))])],2))),128))]))])]))}}),$x=gt(Cx,[["__scopeId","data-v-4be0c622"]]),qx={key:0,class:"tutorial-mobile-topbar"},Rx=["title"],Lx={class:"tutorial-mobile-brand"},Ax=["title"],zx={class:"material-symbols-rounded"},Ox={class:"tutorial-body"},Nx={key:3,class:"tutorial-open-split-fab-wrap"},Dx=["title"],Mx={slot:"label"},rl="python_you_tutorial_session",Fx="python_you_last_series",ll="python_you_completed_topics",Wx=vt({__name:"TutorialView",props:{activeTopicIdProp:{},codeTheme:{},mobile:{type:Boolean},dark:{type:Boolean}},emits:["load-code-to-editor","contextmenu-tutorial","update-active-topic","open-editor-pane","toggle-theme"],setup(e,{expose:t,emit:n}){const s=e,o=n,{t:a}=It(),p=P=>`python_you_last_series_topic_${P}`,u=P=>{var be,X;const D=[];for(const _ of P.stages)(be=_.topics)==null||be.forEach(T=>D.push(T.id)),(X=_.subcategories)==null||X.forEach(T=>T.topics.forEach(R=>D.push(R.id)));return D},m=P=>{var D,be,X;for(const _ of P.stages){const T=((D=_.topics)==null?void 0:D[0])||((X=(be=_.subcategories)==null?void 0:be[0])==null?void 0:X.topics[0]);if(T)return T.id}return null},y=P=>{const D=Re.getItem(p(P.id));return D&&u(P).includes(D)?D:m(P)},z=(()=>{try{const P=Re.getItem(rl);if(P){const D=JSON.parse(P),be=D.seriesId?as(D.seriesId):void 0;if(be&&be.stages.length>0)return{seriesId:be.id,mode:D.mode==="quiz-directory"||D.mode==="quiz"?D.mode:"article",topicId:D.topicId}}}catch{}return{seriesId:null,mode:"article",topicId:""}})(),L=z.seriesId?as(z.seriesId):void 0,v=s.activeTopicIdProp?zo(s.activeTopicIdProp):void 0,G=Re.getItem("python_you_last_tutorial_topic"),Y=$(s.activeTopicIdProp||(L&&u(L).includes(z.topicId)?z.topicId:"")||G||"p1_home"),te=$(!!s.mobile),S=$(null);let C=0;const w=$(""),E=$((v==null?void 0:v.id)??(L==null?void 0:L.id)??null),ae=W(()=>as(E.value)),ee=W(()=>{var P;return((P=ae.value)==null?void 0:P.stages)||[]}),ce=W(()=>{var P;return((P=ae.value)==null?void 0:P.title)||""}),we=P=>{const D=as(P);if(!D||D.stages.length===0)return;E.value=P,Q.value="article",S.value=null,w.value="";const be=y(D);be&&(Y.value=be,Re.setItem("python_you_last_tutorial_topic",be),o("update-active-topic",be))},me=()=>{E.value=null,Q.value="article",Me.value=[],S.value=null,w.value=""},ie=P=>{const D=zo(P.topicId);D&&(Q.value!=="article"&&le.value&&(w.value=le.value),E.value=D.id,ke(P.topicId),S.value=P.sectionIndex===void 0&&!P.term?null:{...P,nonce:++C})},pe=P=>{s.mobile||(E.value&&re(),we(P),E.value===P&&(le.value=Y.value,w.value="",Q.value="quiz-directory",oe()))},He=()=>{s.mobile||E.value&&pe(E.value)},je=$(new Set),Je=()=>{try{const P=Re.getItem(ll);if(P){const D=JSON.parse(P);Array.isArray(D)&&(je.value=new Set(D))}}catch{}};Je();const Ke=P=>{je.value.has(P)?je.value.delete(P):je.value.add(P),Re.setItem(ll,JSON.stringify(Array.from(je.value)))};qe(()=>s.activeTopicIdProp,P=>{if(!P)return;const D=zo(P);D&&D.id!==E.value&&(E.value=D.id,Q.value="article",le.value=""),Y.value=P}),t({openQuizExternally:P=>{s.mobile||Ae(P)}}),qe(E,P=>{P&&Re.setItem(Fx,P)},{immediate:!0}),qe(Y,P=>{P&&(Re.setItem("python_you_last_tutorial_topic",P),E.value&&Re.setItem(p(E.value),P))});const Z=W(()=>{const P=[];for(const D of ee.value)if(D.topics&&P.push(...D.topics),D.subcategories)for(const be of D.subcategories)be.topics&&P.push(...be.topics);return P}),V=W(()=>{const P=Z.value.find(D=>D.id===Y.value);return P||Z.value[0]}),Q=$(s.mobile?"article":z.mode),le=$(!s.mobile&&z.mode!=="article"?z.topicId:""),N=$(0);qe(Q,P=>{P!=="article"&&(S.value=null)}),qe([E,Q,()=>Y.value,le],()=>{const P={seriesId:E.value,mode:Q.value,topicId:Q.value==="article"?Y.value:le.value};Re.setItem(rl,JSON.stringify(P))},{immediate:!0});const B=W(()=>{N.value;const P={};for(const D of Z.value){const be=Ui(D.id);be.answered>0&&(P[D.id]={correct:be.correct,total:be.total})}return P}),oe=()=>{N.value++,Je()},Me=$([]),de=()=>({seriesId:E.value,mode:Q.value,topicId:Q.value==="article"?Y.value:le.value}),re=()=>{if(!E.value)return;const P=de(),D=Me.value[Me.value.length-1];D&&D.seriesId===P.seriesId&&D.mode===P.mode&&D.topicId===P.topicId||(Me.value.push(P),Me.value.length>50&&Me.value.shift())},K=P=>{const D=P.seriesId?as(P.seriesId):void 0;D&&(E.value=D.id),P.topicId&&(Y.value=P.topicId,Re.setItem("python_you_last_tutorial_topic",P.topicId),o("update-active-topic",P.topicId)),P.mode!=="article"&&(le.value=P.topicId),Q.value=P.mode,S.value=null,w.value="",oe()},U=()=>{const P=Me.value.pop();if(P){K(P);return}Q.value!=="article"?et():me()},se=P=>{!P||P===E.value||Q.value!=="article"&&!window.confirm(a("confirmLeaveQuiz"))||(re(),we(P))},ke=P=>{(P!==Y.value||Q.value!=="article")&&re(),S.value=null,Y.value=P,Q.value="article",te.value=!!s.mobile,Re.setItem("python_you_last_tutorial_topic",P),o("update-active-topic",P)},Ae=P=>{s.mobile||(re(),P&&(le.value=P,Y.value=P,Re.setItem("python_you_last_tutorial_topic",P),o("update-active-topic",P)),w.value="",Q.value="quiz",oe())},et=()=>{le.value&&(Y.value=le.value,Re.setItem("python_you_last_tutorial_topic",le.value),o("update-active-topic",le.value)),Q.value="article",oe()},lt=()=>{if(s.mobile)return;const P=w.value;P&&(w.value="",Ae(P))},ct=P=>{o("load-code-to-editor",P)};return(P,D)=>(f(),g("div",{class:$e(["tutorial-main-view",{"is-mobile":e.mobile}])},[e.mobile?(f(),g("header",qx,[i("m3e-icon-button",{size:"small",variant:"standard",title:te.value?l(a)("tutorialExpandCatalog"):l(a)("tutorialCollapseCatalog"),onClick:D[0]||(D[0]=be=>te.value=!te.value)},[...D[8]||(D[8]=[i("span",{class:"material-symbols-rounded"},"menu",-1)])],8,Rx),i("div",Lx,[D[9]||(D[9]=ge("Python You ",-1)),i("em",null,d(l(a)("tutorialBrand")),1)]),i("m3e-icon-button",{size:"small",variant:"standard",title:e.dark?l(a)("themeLight"):l(a)("themeDark"),onClick:D[1]||(D[1]=be=>o("toggle-theme"))},[i("span",zx,d(e.dark?"light_mode":"dark_mode"),1)],8,Ax)])):H("",!0),i("div",Ox,[E.value?(f(),g(he,{key:1},[Ue(hb,{"active-topic-id":Q.value==="article"?Y.value:le.value,collapsed:te.value,"completed-topics":je.value,"quiz-stats":B.value,stages:ee.value,"series-id":E.value||"",mode:Q.value==="article"?"article":"quiz",mobile:e.mobile,onSelectTopic:ke,onOpenTopic:ie,onOpenQuiz:Ae,onOpenQuizDirectory:He,onSelectSeries:se,onToggleCollapse:D[2]||(D[2]=be=>te.value=!te.value),onBackToTutorial:et},null,8,["active-topic-id","collapsed","completed-topics","quiz-stats","stages","series-id","mode","mobile"]),Q.value==="article"?(f(),ot(vc,{key:0,topic:V.value,"is-completed":je.value.has(Y.value),stages:ee.value,"series-title":ce.value,"code-theme":e.codeTheme,"search-target":S.value,"return-to-quiz-topic-id":w.value,mobile:e.mobile,"back-mode":"previous",onSelectTopic:ke,onLoadCodeToEditor:ct,onToggleCompleted:D[3]||(D[3]=be=>Ke(Y.value)),onOpenQuiz:D[4]||(D[4]=be=>Ae(Y.value)),onReturnToQuiz:lt,onContextmenuTutorial:D[5]||(D[5]=be=>o("contextmenu-tutorial",be)),onBackToHome:me,onBack:U},null,8,["topic","is-completed","stages","series-title","code-theme","search-target","return-to-quiz-topic-id","mobile"])):!e.mobile&&Q.value==="quiz-directory"?(f(),ot(J1,{key:1,stages:ee.value,"series-title":ce.value,"series-id":E.value||"","active-topic-id":le.value,onOpenQuiz:Ae,onBack:U,onBackToTutorial:et,onBackToHome:me},null,8,["stages","series-title","series-id","active-topic-id"])):e.mobile?H("",!0):(f(),ot(J_,{key:2,"topic-id":le.value,stages:ee.value,"series-title":ce.value,onBack:U,onBackToTutorial:et,onBackToHome:me,onLoadCodeToEditor:ct,onResultsChanged:oe,onNextTopic:ke},null,8,["topic-id","stages","series-title"]))],64)):(f(),ot($x,{key:0,"completed-topics":je.value,mobile:e.mobile,onOpenSeries:we,onOpenQuizDirectory:pe,onOpenTopic:ie},null,8,["completed-topics","mobile"])),e.mobile&&!te.value?(f(),g("div",{key:2,class:"tutorial-tree-backdrop",onClick:D[6]||(D[6]=be=>te.value=!0)})):H("",!0),e.mobile?H("",!0):(f(),g("div",Nx,[i("m3e-fab",{class:"tutorial-open-split-fab",size:"small",variant:"secondary-container",extended:"",title:Q.value==="article"?l(a)("openTutorialPane"):l(a)("openQuizPane"),onClick:D[7]||(D[7]=be=>o("open-editor-pane"))},[D[10]||(D[10]=i("span",{class:"material-symbols-rounded"},"open_in_new",-1)),i("span",Mx,d(Q.value==="article"?l(a)("openTutorialPane"):l(a)("openQuizPane")),1)],8,Dx)]))])],2))}}),Ux=gt(Wx,[["__scopeId","data-v-8b683bd1"]]),jx={class:"task-scroll"},Bx={class:"task-heading"},Hx={class:"task-number"},Gx={class:"task-type"},Vx={key:0,class:"task-status"},Kx={class:"task-question"},Qx={key:0,class:"task-hint"},Yx={key:1,class:"task-code-block"},Jx={class:"task-block-title"},Xx={class:"task-code"},Zx={key:2,class:"task-expected-block"},ew={class:"task-block-title"},tw={class:"task-expected"},nw={class:"task-footer"},iw={class:"task-actions"},sw={slot:"icon",class:"material-symbols-rounded"},ow=vt({__name:"QuizTaskPanel",props:{topicId:{},topicTitle:{},questionId:{},questionNumber:{},question:{},hint:{},starterCode:{},expectedOutput:{},passed:{type:Boolean}},emits:["return-to-quiz","check-answer"],setup(e,{emit:t}){const n=t,{t:s,tf:o}=It();return(a,p)=>(f(),g("section",{class:$e(["quiz-task-pane",{"is-passed":e.passed}])},[i("div",jx,[i("div",Bx,[i("span",Hx,d(e.questionNumber?l(o)("questionIndexText",{n:e.questionNumber}):l(s)("quizTaskTitle")),1),i("span",Gx,d(l(s)("questionTypeCode")),1),e.passed?(f(),g("span",Vx,[p[2]||(p[2]=i("span",{class:"material-symbols-rounded"},"check_circle",-1)),ge(" "+d(l(s)("codePassed")),1)])):H("",!0)]),i("p",Kx,[Ue(xt,{text:e.question},null,8,["text"])]),e.hint?(f(),g("p",Qx,[Ue(xt,{text:e.hint},null,8,["text"])])):H("",!0),e.starterCode?(f(),g("div",Yx,[i("div",Jx,[p[3]||(p[3]=i("span",{class:"material-symbols-rounded"},"code",-1)),ge(" "+d(l(s)("quizTaskCode")),1)]),i("pre",Xx,[i("code",null,d(e.starterCode),1)])])):H("",!0),e.expectedOutput?(f(),g("div",Zx,[i("div",ew,[p[4]||(p[4]=i("span",{class:"material-symbols-rounded"},"output",-1)),ge(" "+d(l(s)("quizTaskExpected")),1)]),i("pre",tw,[i("code",null,d(e.expectedOutput),1)])])):H("",!0)]),i("footer",nw,[i("div",iw,[i("m3e-button",{variant:"text",size:"small",onClick:p[0]||(p[0]=u=>n("return-to-quiz"))},[p[5]||(p[5]=i("span",{slot:"icon",class:"material-symbols-rounded"},"arrow_back",-1)),ge(" "+d(l(s)("returnToQuiz")),1)]),p[6]||(p[6]=i("span",{class:"task-actions-spacer"},null,-1)),i("m3e-button",{variant:"filled",size:"small",class:$e(["task-check",{"is-passed":e.passed}]),onClick:p[1]||(p[1]=u=>n("check-answer"))},[i("span",sw,d(e.passed?"check_circle":"task_alt"),1),ge(" "+d(e.passed?l(s)("quizAnswerCorrectDesc"):l(s)("checkAnswer")),1)],2)])])],2))}}),aw=gt(ow,[["__scopeId","data-v-d4b0f1ac"]]),rw={class:"tutorial-editor-header"},lw={class:"tutorial-breadcrumb-series"},cw={class:"tutorial-breadcrumb-topic"},uw={key:1,class:"tutorial-task-heading"},dw={class:"tutorial-breadcrumb-series"},pw={class:"tutorial-breadcrumb-topic"},mw=["title"],fw={slot:"icon",class:"material-symbols-rounded"},hw=["for"],gw=["id"],vw=["onClick"],yw={key:2,class:"tutorial-editor-empty"},cl="python_you_completed_topics",bw=vt({__name:"TutorialReaderPane",props:{topicId:{},codeTheme:{},collapsed:{type:Boolean},quizTask:{}},emits:["collapse","return-to-quiz","check-answer","load-code-to-editor","open-quiz","select-topic","contextmenu-tutorial"],setup(e,{emit:t}){const n=e,s=t,{t:o}=It(),a=$(new Set),p=$(null),u=$(null),m=()=>{try{const C=Re.getItem(cl);if(!C)return;const w=JSON.parse(C);Array.isArray(w)&&(a.value=new Set(w))}catch{}},y=C=>{a.value.has(C)?a.value.delete(C):a.value.add(C),Re.setItem(cl,JSON.stringify(Array.from(a.value)))};m();const k=W(()=>n.topicId?zo(n.topicId):void 0),L=W(()=>{var C;if(!k.value||!n.topicId)return null;for(const w of k.value.stages){const E=(C=w.topics)==null?void 0:C.find(ae=>ae.id===n.topicId);if(E)return E;for(const ae of w.subcategories||[]){const ee=ae.topics.find(ce=>ce.id===n.topicId);if(ee)return ee}}return null}),v=W(()=>!!n.topicId&&a.value.has(n.topicId)),G=C=>{var E,ae;const w=[];for(const ee of C.stages)(E=ee.topics)==null||E.forEach(ce=>w.push(ce)),(ae=ee.subcategories)==null||ae.forEach(ce=>ce.topics.forEach(we=>w.push(we)));return w},Y=W(()=>hs().filter(C=>G(C).length>0)),te=()=>{var E;const C=u.value,w=p.value;if(!(!C||!w||!C.show)){if(C.isOpen){(E=C.hide)==null||E.call(C);return}window.setTimeout(()=>{var ae;(ae=C.show)==null||ae.call(C,w)},0)}},S=C=>{var w,E;(E=(w=u.value)==null?void 0:w.hideAll)==null||E.call(w,!0),s("select-topic",C)};return(C,w)=>{var E,ae,ee;return f(),g("div",{class:$e(["tutorial-editor-pane",{"is-collapsed":e.collapsed}])},[i("div",rw,[e.quizTask?(f(),g("div",uw,[w[10]||(w[10]=i("span",{class:"material-symbols-rounded tutorial-task-icon"},"fact_check",-1)),i("span",dw,d(l(o)("quizTaskTitle")),1),w[11]||(w[11]=i("span",{class:"tutorial-breadcrumb-sep"},"/",-1)),i("span",pw,d(e.quizTask.topicTitle),1)])):(f(),g("button",{key:0,ref_key:"breadcrumbRef",ref:p,class:"tutorial-breadcrumb",type:"button",onClick:st(te,["stop"])},[w[9]||(w[9]=i("span",{class:"material-symbols-rounded tutorial-breadcrumb-arrow"},"menu",-1)),i("span",lw,d(((E=k.value)==null?void 0:E.title)||l(o)("tutorialEditorPaneEmptyTitle")),1),L.value?(f(),g(he,{key:0},[w[8]||(w[8]=i("span",{class:"tutorial-breadcrumb-sep"},"/",-1)),i("span",cw,d(L.value.title),1)],64)):H("",!0)],512)),i("m3e-icon-button",{class:"tutorial-collapse-btn",size:"extra-small",title:l(o)("collapseTutorialPane"),onClick:w[0]||(w[0]=ce=>s("collapse"))},[...w[12]||(w[12]=[i("span",{class:"material-symbols-rounded-fill"},"right_panel_close",-1)])],8,mw)]),i("m3e-menu",{ref_key:"pickerMenuRef",ref:u,id:"tutorialPickerMenu",class:"tutorial-picker-menu","position-x":"after","position-y":"below"},[(f(!0),g(he,null,Le(Y.value,ce=>(f(),g("m3e-menu-item",{key:ce.id},[i("span",fw,d(ce.icon||"school"),1),i("m3e-menu-trigger",{for:`tutorial-picker-${ce.id}`},d(ce.title),9,hw)]))),128))],512),(f(!0),g(he,null,Le(Y.value,ce=>(f(),g("m3e-menu",{key:`sub-${ce.id}`,id:`tutorial-picker-${ce.id}`,class:"tutorial-picker-menu","position-x":"after","position-y":"below"},[(f(!0),g(he,null,Le(G(ce),we=>(f(),g("m3e-menu-item",{key:we.id,onClick:me=>S(we.id)},[i("span",null,d(we.title),1)],8,vw))),128))],8,gw))),128)),e.quizTask?(f(),ot(aw,{key:0,"topic-id":e.quizTask.topicId,"topic-title":e.quizTask.topicTitle,"question-id":e.quizTask.questionId,"question-number":e.quizTask.questionNumber,question:e.quizTask.question,hint:e.quizTask.hint,"starter-code":e.quizTask.starterCode,"expected-output":e.quizTask.expectedOutput,passed:e.quizTask.passed,onReturnToQuiz:w[1]||(w[1]=ce=>s("return-to-quiz")),onCheckAnswer:w[2]||(w[2]=ce=>s("check-answer"))},null,8,["topic-id","topic-title","question-id","question-number","question","hint","starter-code","expected-output","passed"])):L.value?(f(),ot(vc,{key:1,topic:L.value,"is-completed":v.value,stages:((ae=k.value)==null?void 0:ae.stages)||[],"series-title":((ee=k.value)==null?void 0:ee.title)||"","code-theme":e.codeTheme,"search-target":null,"return-to-quiz-topic-id":"","show-toc-drawer":!1,embedded:"",onSelectTopic:w[3]||(w[3]=ce=>s("select-topic",ce)),onLoadCodeToEditor:w[4]||(w[4]=ce=>s("load-code-to-editor",ce)),onToggleCompleted:w[5]||(w[5]=ce=>n.topicId&&y(n.topicId)),onOpenQuiz:w[6]||(w[6]=ce=>s("open-quiz",ce)),onReturnToQuiz:()=>{},onContextmenuTutorial:w[7]||(w[7]=ce=>s("contextmenu-tutorial",ce)),onBackToHome:()=>{}},null,8,["topic","is-completed","stages","series-title","code-theme"])):(f(),g("div",yw,[w[13]||(w[13]=i("span",{class:"material-symbols-rounded tutorial-editor-empty-icon"},"menu_book",-1)),i("h3",null,d(l(o)("tutorialEditorPaneEmptyTitle")),1),i("p",null,d(l(o)("tutorialEditorPaneEmptyText")),1)]))],2)}}}),_w=gt(bw,[["__scopeId","data-v-a8fad195"]]),_c=window.matchMedia("(prefers-color-scheme: dark)"),xc=$(_c.matches);_c.addEventListener("change",e=>{xc.value=e.matches});function wc(e,t){return e==="system"?t==="dark"||t==="system"&&xc.value?"github-dark":"github-light":e||"github-dark"}const Ci={available(){return _e.available()},check(){return Ze("check_update")},download(e,t){return Ze("download_update",{url:e,expectedSha256:t})},cancelDownload(){return Ze("cancel_update_download")},replaceAndRestart(){return Ze("replace_and_restart")},onProgress(e){return Gs("download-progress",t=>e(t.payload))}},Vn=Oi({checking:!1,info:null});async function xw(){if(!(!Ci.available()||Vn.checking)){Vn.checking=!0;try{Vn.info=await Ci.check()}catch{}finally{Vn.checking=!1}}}var ul;(function(e){e.Nsis="nsis",e.Msi="msi",e.Deb="deb",e.Rpm="rpm",e.AppImage="appimage",e.App="app"})(ul||(ul={}));async function ww(){return Ze("plugin:app|version")}const kw={class:"editor-preview-container"},Tw={key:0,class:"preview-line-numbers"},Ew={class:"preview-code-area"},Iw=["innerHTML"],dl=`# Python You 实时编辑器配置预览
def calculate_factorial(n: int) -> int:
    """计算非负整数的阶乘示例"""
    if n <= 1:
        return 1
    return n * calculate_factorial(n - 1)

result = calculate_factorial(5)
print(f"5! = {result}")`,Sw=vt({__name:"EditorPreview",props:{config:{},codeTheme:{}},setup(e){const t=e,n=W(()=>{try{return gn.highlight(dl,{language:"python"}).value}catch{return dl}}),s=W(()=>`theme-${t.codeTheme||t.config.codeTheme||"github-dark"}`);return(o,a)=>(f(),g("div",kw,[i("div",{class:$e(["preview-editor-body",s.value])},[e.config.showLineNumbers!==!1?(f(),g("div",Tw)):H("",!0),i("div",Ew,[i("pre",{class:"preview-code-pre",style:nn({fontSize:`${e.config.fontSize||14}px`,tabSize:e.config.tabSize||4})},[i("code",{class:"hljs",innerHTML:n.value},null,8,Iw)],4)])],2)]))}}),Pw=gt(Sw,[["__scopeId","data-v-752a7bfd"]]),Cw=["open"],$w={slot:"header",class:"permission-title-row"},qw={class:"permission-title"},Rw={class:"permission-body"},Lw={class:"permission-lead"},Aw={key:0,variant:"segmented",class:"permission-list"},zw={slot:"leading",class:"material-symbols-rounded permission-item-icon"},Ow={slot:"supporting-text"},Nw={variant:"error",class:"permission-warning"},Dw={slot:"label"},Mw={slot:"actions",class:"permission-actions"},Fw=vt({__name:"PluginPermissionDialog",props:{open:{type:Boolean},plugin:{}},emits:["confirm","cancel"],setup(e,{emit:t}){const n=e,s=t,{t:o}=It(),a=W(()=>{var m;return((m=n.plugin)==null?void 0:m.manifest.permissions)||[]}),p=m=>o(`pluginPerm_${m.replace(":","_")}`),u=m=>m.startsWith("workspace:")?"folder":m.startsWith("editor:")?"edit_note":m.startsWith("ui:")?"widgets":m.startsWith("theme:")?"palette":m.startsWith("tutorials:")?"school":m==="python:run"?"play_circle":m==="storage"?"database":"extension";return(m,y)=>{var k;return f(),g("m3e-dialog",{class:"permission-dialog",open:e.open,onCancel:y[2]||(y[2]=z=>s("cancel")),onClosed:y[3]||(y[3]=z=>s("cancel"))},[i("span",$w,[y[4]||(y[4]=i("span",{class:"material-symbols-rounded permission-title-icon"},"shield_person",-1)),i("span",qw,d(l(o)("pluginEnableTitle")),1)]),i("div",Rw,[i("p",Lw,d(l(o)("pluginEnableMessage").replace("{name}",((k=e.plugin)==null?void 0:k.manifest.name)||"")),1),a.value.length>0?(f(),g("m3e-list",Aw,[(f(!0),g(he,null,Le(a.value,z=>(f(),g("m3e-list-item",{key:z},[i("span",zw,d(u(z)),1),i("span",null,d(p(z)),1),i("span",Ow,d(z),1)]))),128))])):(f(),ot(vn,{key:1,icon:"lock_open",text:l(o)("pluginNoPermissions")},null,8,["text"])),i("m3e-callout",Nw,[y[5]||(y[5]=i("span",{slot:"icon",class:"material-symbols-rounded"},"warning",-1)),i("span",Dw,d(l(o)("pluginTrustedWarningTitle")),1),ge(" "+d(l(o)("pluginTrustedWarning")),1)])]),i("div",Mw,[i("m3e-button",{variant:"text",size:"small",onClick:y[0]||(y[0]=z=>s("cancel"))},d(l(o)("cancel")),1),i("m3e-button",{variant:"filled",size:"small",onClick:y[1]||(y[1]=z=>s("confirm"))},d(l(o)("pluginEnableConfirm")),1)])],40,Cw)}}}),Ww=gt(Fw,[["__scopeId","data-v-6ca2afd8"]]),Uw={class:"plugin-settings"},jw={class:"plugin-header"},Bw={class:"plugin-title"},Hw={class:"plugin-subtitle"},Gw={class:"plugin-header-actions"},Vw=["disabled"],Kw={slot:"icon",class:"material-symbols-rounded"},Qw={class:"plugin-tabs density-3",variant:"primary"},Yw=["selected","onClick"],Jw=["placeholder"],Xw={key:1,class:"plugin-list"},Zw={slot:"leading",class:"material-symbols-rounded plugin-row-icon"},e0={class:"plugin-row-title-line"},t0={class:"plugin-row-title"},n0={class:"plugin-version"},i0={class:"plugin-row-desc"},s0={slot:"supporting-text",class:"plugin-row-support"},o0={class:"plugin-row-meta"},a0={key:0},r0={class:"plugin-perm-count"},l0={key:0,class:"plugin-row-details"},c0={class:"plugin-detail-line"},u0={key:0,class:"plugin-detail-line"},d0={class:"plugin-detail-key"},p0={key:1,class:"plugin-perm-chips"},m0={key:2,class:"plugin-muted"},f0={key:3,class:"plugin-note"},h0={key:4,class:"plugin-detail-actions"},g0=["onClick"],v0={class:"plugin-subheading"},y0={variant:"outlined",class:"plugin-theme-field"},b0=["selected"],_0=["value","selected"],x0={class:"plugin-subheading"},w0={class:"plugin-setting-list"},k0={key:0,slot:"supporting-text",class:"plugin-setting-hint"},T0={slot:"trailing",class:"plugin-setting-control"},E0=["checked","onChange"],I0=["onChange"],S0=["value","selected"],P0={key:2,variant:"outlined",class:"plugin-setting-field"},C0=["value","aria-label","min","max","step","onChange"],$0={key:3,variant:"outlined",class:"plugin-setting-field"},q0=["value","placeholder","aria-label","onChange"],R0=["title","onClick"],L0={slot:"trailing",class:"plugin-row-actions"},A0=["checked","onChange"],z0=["title","onClick"],O0=["title","onClick"],N0=["title","onClick"],D0=["title","onClick"],M0={class:"material-symbols-rounded"},F0=["open"],W0={slot:"header",class:"plugin-dialog-title-row"},U0={class:"plugin-dialog-title"},j0={class:"plugin-dialog-text"},B0={slot:"actions",class:"plugin-dialog-actions"},H0=vt({__name:"PluginSettingsView",props:{config:{}},setup(e){const t=e,{t:n,tf:s}=It(),o=$("all"),a=$(""),p=$(new Set),u=$(!1),m=$(null),y=$(null),k=V=>Vo(V),z=W(()=>Hp.value),L=W(()=>z.value.filter(V=>V.enabled).length),v=W(()=>Xl()),G=W(()=>Zp()),Y=W(()=>[{id:"all",label:`${n("pluginFilterAll")} ${z.value.length}`},{id:"active",label:`${n("pluginFilterActive")} ${L.value}`},{id:"inactive",label:`${n("pluginFilterInactive")} ${z.value.length-L.value}`}]),te=W(()=>{const V=a.value.trim().toLowerCase();return z.value.filter(Q=>o.value==="active"&&!Q.enabled||o.value==="inactive"&&Q.enabled?!1:V?Q.manifest.name.toLowerCase().includes(V)||Q.manifest.description.toLowerCase().includes(V)||Q.manifest.id.toLowerCase().includes(V):!0)}),S=V=>v.value.filter(Q=>Q.pluginId===V),C=V=>{var Q;return((Q=G.value.find(le=>le.pluginId===V))==null?void 0:Q.schema)||[]},w=V=>(vp.value[V.manifest.id]||0)>0?"error":V.enabled?"active":Lo(V).length>0?"pending":"disabled",E=V=>n(V==="active"?"pluginStatusActive":V==="error"?"pluginStatusError":V==="pending"?"pluginStatusPending":"pluginStatusDisabled"),ae=V=>{const Q=new Set(p.value);Q.has(V)?Q.delete(V):Q.add(V),p.value=Q},ee=async()=>{if(!u.value){u.value=!0;try{const V=await Ao();k(V.ok?V.skipped>0?s("pluginScannedWithSkipped",{count:V.count,skipped:V.skipped}):s("pluginScanned",{count:V.count}):s("pluginScanFailed",{error:V.error||""}))}finally{u.value=!1}}},ce=(V,Q)=>{if(!Q){ga(V.manifest.id,!1),k(s("pluginDisabledToast",{name:V.manifest.name}));return}if(Lo(V).length>0){m.value=V;return}ga(V.manifest.id,!0)&&k(s("pluginEnabledToast",{name:V.manifest.name}))},we=()=>{const V=m.value;V&&(Ur(V.manifest.id),ga(V.manifest.id,!0)&&k(s("pluginEnabledToast",{name:V.manifest.name})),m.value=null)},me=()=>{const V=y.value;V&&(Kp(V.manifest.id)&&k(s("pluginUninstalled",{name:V.manifest.name})),y.value=null)},ie=async V=>{await ee(),k(`${n("pluginReloadedToast")} · ${V.manifest.name}`)},pe=async V=>{const Q=(V==null?void 0:V.dir)||Cp();if(!Q){k(n("pluginFolderUnavailable"));return}try{await _e.openPath(Q)}catch{k(n("pluginFolderUnavailable"))}},He=V=>{const Q=String(V.target.value||"");t.config.pluginThemeId=!Q||Q==="__system__"?void 0:Q},je=(V,Q)=>Vl(V,Q.key,Q.default),Je=(V,Q,le)=>{const N=le.target;let B=N.checked;Q.type==="number"?B=Number(N.value):(Q.type==="select"||Q.type==="string")&&(B=N.value),$a(V,Q.key,B)},Ke=(V,Q)=>{$a(V,Q.key,Q.default)},Te=V=>n(`pluginPerm_${V.replace(":","_")}`),Z=V=>{Ur(V.manifest.id),k(s("pluginEnabledToast",{name:V.manifest.name}))};return(V,Q)=>{var le;return f(),g("div",Uw,[i("header",jw,[i("div",null,[i("h2",Bw,d(l(n)("pluginSettings")),1),i("p",Hw,d(l(n)("pluginSettingsSubtitle")),1)]),i("div",Gw,[i("m3e-button",{variant:"outlined",size:"small",disabled:u.value,onClick:ee},[i("span",Kw,d(u.value?"progress_activity":"refresh"),1),ge(" "+d(l(n)("pluginActionScan")),1)],8,Vw),i("m3e-button",{variant:"outlined",size:"small",onClick:Q[0]||(Q[0]=N=>pe())},[Q[7]||(Q[7]=i("span",{slot:"icon",class:"material-symbols-rounded"},"folder_open",-1)),ge(" "+d(l(n)("pluginActionOpenFolder")),1)])])]),i("m3e-tabs",Qw,[(f(!0),g(he,null,Le(Y.value,N=>(f(),g("m3e-tab",{key:N.id,selected:o.value===N.id,onClick:B=>o.value=N.id},d(N.label),9,Yw))),128))]),i("m3e-search-bar",{class:"plugin-search",clearable:"",onClear:Q[2]||(Q[2]=N=>a.value="")},[Q[8]||(Q[8]=i("span",{slot:"leading",class:"material-symbols-rounded"},"search",-1)),zt(i("input",{slot:"input","onUpdate:modelValue":Q[1]||(Q[1]=N=>a.value=N),placeholder:l(n)("pluginSearchPlaceholder")},null,8,Jw),[[on,a.value]])],32),te.value.length===0?(f(),ot(vn,{key:0,icon:z.value.length===0?"extension_off":"search_off",text:z.value.length===0?l(n)("pluginEmptyHint"):l(n)("pluginEmptyPluginList")},null,8,["icon","text"])):(f(),g("m3e-list",Xw,[(f(!0),g(he,null,Le(te.value,N=>(f(),g("m3e-list-item",{key:N.manifest.id,class:$e(["plugin-row",{"is-disabled":!N.enabled}])},[i("span",Zw,d(N.manifest.icon||"extension"),1),i("div",e0,[i("span",t0,d(N.manifest.name),1),i("span",n0,"v"+d(N.manifest.version),1),i("span",{class:$e(["plugin-status",`is-${w(N)}`])},d(E(w(N))),3)]),i("div",i0,d(N.manifest.description||"—"),1),i("div",s0,[i("div",o0,[N.manifest.author?(f(),g("span",a0,d(N.manifest.author),1)):H("",!0),i("span",r0,d(l(s)("pluginPermissionsCount",{count:(N.manifest.permissions||[]).length})),1)]),p.value.has(N.manifest.id)?(f(),g("div",l0,[i("div",c0,[Q[9]||(Q[9]=i("span",{class:"plugin-detail-key"},"id",-1)),i("code",null,d(N.manifest.id),1)]),N.dir?(f(),g("div",u0,[i("span",d0,d(l(n)("pluginSourceDir")),1),i("code",null,d(N.dir),1)])):H("",!0),(N.manifest.permissions||[]).length>0?(f(),g("m3e-chip-set",p0,[(f(!0),g(he,null,Le(N.manifest.permissions||[],B=>(f(),g("m3e-chip",{key:B,class:$e({"is-missing":!N.grantedPermissions.includes(B)})},d(Te(B)),3))),128))])):(f(),g("span",m0,d(l(n)("pluginNoPermissions")),1)),N.manifest.runtime==="isolated"?(f(),g("div",f0,d(l(n)("pluginIsolatedNote")),1)):H("",!0),l(Lo)(N).length>0?(f(),g("div",h0,[i("m3e-button",{variant:"tonal",size:"small",onClick:B=>Z(N)},d(l(n)("pluginActionRegrant")),9,g0)])):H("",!0),S(N.manifest.id).length>0?(f(),g(he,{key:5},[i("div",v0,d(l(n)("pluginSectionThemes")),1),i("m3e-form-field",y0,[i("m3e-select",{"panel-class":"theme-select-panel",onChange:He},[i("m3e-option",{value:"__system__",selected:!e.config.pluginThemeId},d(l(n)("themeSystem")),9,b0),(f(!0),g(he,null,Le(S(N.manifest.id),B=>(f(),g("m3e-option",{key:B.theme.id,value:`${B.pluginId}:${B.theme.id}`,selected:e.config.pluginThemeId===`${B.pluginId}:${B.theme.id}`},d(B.theme.name),9,_0))),128))],32)])],64)):H("",!0),C(N.manifest.id).length>0?(f(),g(he,{key:6},[i("div",x0,d(l(n)("pluginSectionSettings")),1),i("m3e-list",w0,[(f(!0),g(he,null,Le(C(N.manifest.id),B=>(f(),g("m3e-list-item",{key:B.key,class:"plugin-setting-row"},[i("div",null,d(B.label),1),B.description?(f(),g("div",k0,d(B.description),1)):H("",!0),i("span",T0,[B.type==="boolean"?(f(),g("m3e-switch",{key:0,checked:!!je(N.manifest.id,B),onChange:oe=>Je(N.manifest.id,B,oe)},null,40,E0)):B.type==="select"?(f(),g("m3e-select",{key:1,onChange:oe=>Je(N.manifest.id,B,oe)},[(f(!0),g(he,null,Le(B.options||[],oe=>(f(),g("m3e-option",{key:oe.value,value:oe.value,selected:je(N.manifest.id,B)===oe.value},d(oe.label),9,S0))),128))],40,I0)):B.type==="number"?(f(),g("m3e-form-field",P0,[i("input",{type:"number",value:je(N.manifest.id,B),"aria-label":B.label,min:B.min,max:B.max,step:B.step,onChange:oe=>Je(N.manifest.id,B,oe)},null,40,C0)])):(f(),g("m3e-form-field",$0,[i("input",{type:"text",value:je(N.manifest.id,B),placeholder:B.placeholder,"aria-label":B.label,onChange:oe=>Je(N.manifest.id,B,oe)},null,40,q0)])),i("m3e-icon-button",{size:"extra-small",title:l(n)("pluginSettingReset"),onClick:oe=>Ke(N.manifest.id,B)},[...Q[10]||(Q[10]=[i("span",{class:"material-symbols-rounded"},"restart_alt",-1)])],8,R0)])]))),128))])],64)):H("",!0)])):H("",!0)]),i("span",L0,[i("m3e-switch",{checked:N.enabled,onChange:B=>ce(N,!!B.target.checked)},null,40,A0),p.value.has(N.manifest.id)?H("",!0):(f(),g("m3e-icon-button",{key:0,size:"extra-small",title:l(n)("pluginActionReloadOne"),onClick:B=>ie(N)},[...Q[11]||(Q[11]=[i("span",{class:"material-symbols-rounded"},"refresh",-1)])],8,z0)),p.value.has(N.manifest.id)?H("",!0):(f(),g("m3e-icon-button",{key:1,size:"extra-small",title:l(n)("pluginActionReveal"),onClick:B=>pe(N)},[...Q[12]||(Q[12]=[i("span",{class:"material-symbols-rounded"},"folder_open",-1)])],8,O0)),p.value.has(N.manifest.id)?H("",!0):(f(),g("m3e-icon-button",{key:2,size:"extra-small",title:l(n)("pluginActionRemove"),onClick:B=>y.value=N},[...Q[13]||(Q[13]=[i("span",{class:"material-symbols-rounded"},"delete",-1)])],8,N0)),i("m3e-icon-button",{size:"extra-small",title:p.value.has(N.manifest.id)?l(n)("pluginActionCollapse"):l(n)("pluginActionDetails"),onClick:B=>ae(N.manifest.id)},[i("span",M0,d(p.value.has(N.manifest.id)?"expand_less":"expand_more"),1)],8,D0)])],2))),128))])),Ue(Ww,{open:!!m.value,plugin:m.value,onConfirm:we,onCancel:Q[3]||(Q[3]=N=>m.value=null)},null,8,["open","plugin"]),i("m3e-dialog",{open:!!y.value,onCancel:Q[5]||(Q[5]=N=>y.value=null),onClosed:Q[6]||(Q[6]=N=>y.value=null)},[i("span",W0,[Q[14]||(Q[14]=i("span",{class:"material-symbols-rounded plugin-dialog-icon"},"extension_off",-1)),i("span",U0,d(l(n)("pluginRemoveTitle")),1)]),i("p",j0,d(l(s)("pluginRemoveConfirm",{name:((le=y.value)==null?void 0:le.manifest.name)||""})),1),i("div",B0,[i("m3e-button",{variant:"text",size:"small",onClick:Q[4]||(Q[4]=N=>y.value=null)},d(l(n)("cancel")),1),i("m3e-button",{variant:"filled",size:"small",onClick:me},d(l(n)("pluginRemove")),1)])],40,F0)])}}}),G0=gt(H0,[["__scopeId","data-v-ce8c0e56"]]),V0={class:"settings-shell"},K0={class:"settings-main-view"},Q0={class:"settings-nav"},Y0={class:"settings-nav-header"},J0={class:"settings-nav-scroll"},X0={class:"settings-action-list"},Z0=["onClick"],ek={class:"settings-nav-label"},tk={class:"settings-content-pane"},nk={class:"settings-content-wrapper"},ik={key:0,class:"settings-page settings-page--editor"},sk={class:"settings-group"},ok={class:"settings-group-title"},ak={variant:"segmented"},rk={slot:"supporting-text"},lk={slot:"trailing",class:"settings-trailing font-size-trailing"},ck={min:12,max:24,step:1,discrete:"",labelled:""},uk=["value"],dk={slot:"supporting-text"},pk={slot:"trailing",class:"settings-trailing"},mk=["checked"],fk={slot:"supporting-text"},hk={slot:"trailing",class:"settings-trailing"},gk={variant:"connected",size:"small",class:"settings-btn-group"},vk=["selected"],yk=["selected"],bk={class:"settings-group"},_k={class:"settings-group-title"},xk={variant:"segmented"},wk={slot:"supporting-text"},kk={slot:"trailing",class:"settings-trailing"},Tk=["selected"],Ek={slot:"label"},Ik=["selected"],Sk=["selected"],Pk=["selected"],Ck=["selected"],$k={slot:"label"},qk=["selected"],Rk=["selected"],Lk=["selected"],Ak=["selected"],zk={key:1,class:"settings-page settings-page--application"},Ok={class:"settings-group"},Nk={class:"settings-group-title"},Dk={variant:"segmented"},Mk={slot:"supporting-text"},Fk={slot:"trailing",class:"settings-trailing"},Wk={variant:"connected",size:"small",class:"settings-btn-group"},Uk=["selected"],jk=["selected"],Bk=["selected"],Hk={slot:"supporting-text"},Gk={slot:"trailing",class:"settings-trailing"},Vk={variant:"connected",size:"small",class:"settings-btn-group"},Kk=["selected"],Qk=["selected"],Yk=["selected"],Jk={key:0,class:"settings-group"},Xk={class:"settings-group-title"},Zk={variant:"segmented"},eT={slot:"supporting-text"},tT={slot:"trailing",class:"settings-trailing"},nT=["checked"],iT={key:2,class:"settings-page settings-page--runtime"},sT={class:"settings-group"},oT={class:"settings-group-title"},aT={variant:"segmented"},rT={slot:"supporting-text"},lT={slot:"trailing",class:"settings-trailing interpreter-trailing"},cT=["selected"],uT=["selected"],dT={slot:"label"},pT=["value","selected"],mT={class:"interp-option"},fT={key:0,class:"interp-path"},hT=["title"],gT={key:1,class:"interpreter-fixed"},vT={class:"settings-group"},yT={class:"settings-group-title"},bT={variant:"segmented"},_T={slot:"supporting-text"},xT={slot:"trailing",class:"settings-trailing"},wT=["checked"],kT={key:3,class:"settings-page settings-page--plugins"},TT={key:4,class:"settings-page settings-page--about"},ET={class:"settings-group"},IT={class:"settings-group-title"},ST={variant:"segmented"},PT={slot:"supporting-text"},CT={slot:"trailing",class:"settings-trailing"},$T={key:0,class:"settings-group"},qT={class:"settings-group-title"},RT={variant:"segmented"},LT={slot:"supporting-text"},AT={slot:"trailing",class:"settings-trailing"},zT=["variant","disabled"],OT={slot:"icon",class:"material-symbols-rounded"},NT={slot:"supporting-text"},DT={slot:"trailing",class:"settings-trailing"},MT=["checked"],FT={key:5,class:"settings-page settings-page--data"},WT={class:"settings-group"},UT={class:"settings-group-title"},jT={variant:"segmented"},BT=["open"],HT={slot:"overline",class:"data-usage-overline"},GT={slot:"supporting-text"},VT={slot:"items",class:"data-usage-categories"},KT={class:"data-usage-row-head"},QT={class:"material-symbols-rounded data-usage-row-icon"},YT={class:"data-usage-row-label"},JT={class:"data-usage-row-meta"},XT=["value"],ZT={class:"settings-group"},eE={class:"settings-group-title"},tE={variant:"segmented"},nE={slot:"supporting-text"},iE={slot:"trailing",class:"settings-trailing"},sE=["open"],oE={slot:"header",class:"settings-dialog-title-row"},aE={class:"settings-dialog-title"},rE={class:"settings-dialog-desc"},lE={slot:"actions",class:"settings-dialog-actions"},cE=["open","aria-label"],uE={class:"update-dialog-body"},dE={class:"update-dialog-status"},pE={class:"update-dialog-title"},mE={class:"settings-dialog-desc"},fE={class:"update-dialog-bottom"},hE={key:0,class:"update-progress"},gE={class:"update-progress-text"},vE=["value"],yE={key:1,class:"update-progress-bar",mode:"indeterminate"},bE={class:"density-3 update-repo-list",variant:"segmented"},_E={slot:"supporting-text"},xE={class:"update-notes"},wE={class:"update-notes-title"},kE={key:0,class:"update-notes-body"},TE={slot:"actions",class:"settings-dialog-actions"},EE={key:1,variant:"text",size:"small",disabled:""},pl="python_you_settings_page",si="app-update",IE=vt({__name:"SettingsView",props:{config:{},updateDialogTrigger:{}},setup(e){var be;const t=e,{t:n}=It(),o=$((()=>{const X=Re.getItem(pl);return X==="theme"||X==="plugins"&&!_e.available()?"editor":X&&["editor","application","runtime","plugins","about","data"].includes(X)?X:"application"})()),a=W(()=>[{id:"application",icon:"apps",label:n("settingsNavApplication"),subtitle:_e.available()?n("settingsPageApplicationSubtitle"):n("settingsPageApplicationSubtitleWeb")},{id:"editor",icon:"edit_note",label:n("settingsNavEditor"),subtitle:n("settingsPageEditorSubtitle")},{id:"runtime",icon:"terminal",label:n("settingsNavRuntime"),subtitle:n("settingsPageRuntimeSubtitle")},..._e.available()?[{id:"plugins",icon:"extension",label:n("settingsNavPlugins"),subtitle:n("settingsPagePluginsSubtitle")}]:[],{id:"about",icon:"info",label:n("settingsNavAbout"),subtitle:_e.available()?n("settingsPageAboutSubtitle"):n("settingsPageAboutSubtitleWeb")},{id:"data",icon:"database",label:n("settingsNavData"),subtitle:n("settingsPageDataSubtitle")}]),p=W(()=>a.value.find(X=>X.id===o.value)||a.value[0]),u=$(0);qe(o,X=>{Re.setItem(pl,X),X==="data"&&u.value++});const m=X=>{const _=X.target;if(!_.selected){_.selected=!0;return}t.config.themeMode=_.dataset.mode},y=X=>{const _=X.target;if(!_.selected){_.selected=!0;return}t.config.contrastLevel=_.dataset.contrast},k=X=>{const _=X.target;if(!_.selected){_.selected=!0;return}t.config.tabSize=Number(_.dataset.size)},z=X=>{t.config.codeTheme=X.target.value},L=X=>{const _=X.target.value;typeof _=="number"&&!Number.isNaN(_)&&(t.config.fontSize=_)},v=W(()=>wc(t.config.codeTheme,t.config.themeMode)),G=W(()=>{var _;const X=t.config.interpreter||"auto";return X==="auto"?n("interpreterAuto"):X==="pyodide"?n("interpreterPyodide"):((_=ft.versions.value.find(T=>T.id===X))==null?void 0:_.label)||X}),Y=async X=>{const _=X.target.value;t.config.interpreter=_,await ft.applyInterpreter(_)},te=(X,_)=>{t.config[_]=!!X.target.checked},S=X=>te(X,"enableWheelZoom"),C=X=>te(X,"demoMode"),w=X=>te(X,"disableUpdateCheck"),E=X=>te(X,"detachedKeepLayout"),ae=W(()=>{u.value;const X=[];try{const Ce=new TextEncoder;for(let Se=0;Se<localStorage.length;Se++){const Fe=localStorage.key(Se);if(!Fe||!Fe.startsWith("python_you_"))continue;const ze=localStorage.getItem(Fe)??"";X.push({key:Fe,bytes:Ce.encode(Fe+ze).length})}}catch{}const _=[{id:"tutorial",icon:"school",label:n("dataUsageTutorial"),description:n("dataUsageTutorialDesc"),prefixes:["python_you_completed_topics","python_you_last_tutorial_topic","python_you_last_series","python_you_tutorial_scroll_","python_you_tutorial_session"]},{id:"quiz",icon:"fact_check",label:n("dataUsageQuiz"),description:n("dataUsageQuizDesc"),prefixes:["python_you_quiz_answers","python_you_quiz_results"]},{id:"workspace",icon:"folder",label:n("dataUsageWorkspace"),description:n("dataUsageWorkspaceDesc"),prefixes:["python_you_workspace"]},{id:"session",icon:"edit_note",label:n("dataUsageSession"),description:n("dataUsageSessionDesc"),prefixes:["python_you_session"]},{id:"config",icon:"tune",label:n("dataUsageConfig"),description:n("dataUsageConfigDesc"),prefixes:["python_you_config","python_you_settings_page","python_you_welcome_shown"]},{id:"packages",icon:"package_2",label:n("dataUsagePackages"),description:n("dataUsagePackagesDesc"),prefixes:["python_you_installed_packages","python_you_recent_packages"]},{id:"plugins",icon:"extension",label:n("dataUsagePlugins"),description:n("dataUsagePluginsDesc"),prefixes:["python_you_plugins","python_you_plugin_config_","python_you_plugin_storage_"]}],T=new Set,R=_.map(Ce=>{const Se=X.filter(Fe=>!T.has(Fe.key)&&Ce.prefixes.some(ze=>Fe.key.startsWith(ze)));return Se.forEach(Fe=>T.add(Fe.key)),{id:Ce.id,icon:Ce.icon,label:Ce.label,description:Ce.description,bytes:Se.reduce((Fe,ze)=>Fe+ze.bytes,0),percent:0}}),F=X.filter(Ce=>!T.has(Ce.key));F.length>0&&R.push({id:"other",icon:"more_horiz",label:n("dataUsageOther"),description:n("dataUsageOtherDesc"),bytes:F.reduce((Ce,Se)=>Ce+Se.bytes,0),percent:0});const Ie=X.reduce((Ce,Se)=>Ce+Se.bytes,0);for(const Ce of R)Ce.percent=Ie>0?Ce.bytes/Ie*100:0;return{rows:R,total:Ie,count:X.length}}),ee=$(!1),ce=()=>{ee.value=!0},we=()=>{ee.value=!1},me=X=>{if(X<1024)return`${X} B`;const _=["KB","MB","GB"];let T=X/1024,R=0;for(;T>=1024&&R<_.length-1;)T/=1024,R++;return`${T>=10?Math.round(T):T.toFixed(1)} ${_[R]}`},ie=X=>X===0?"0%":X<1?"<1%":`${Math.round(X)}%`,pe=$(""),He=async()=>{pe.value="";const X=await _e.pickFile();if(X)try{const _=await ft.addInterpreter(X);t.config.interpreter=_.id,await ft.applyInterpreter(_.id)}catch(_){pe.value=n("interpreterAddFailed")+((_==null?void 0:_.message)||_)}},je=_e.available(),Je=$("0.4.11"),Ke=$(!1),Te=$((be=Vn.info)!=null&&be.hasUpdate?"available":"idle"),Z=$(Vn.info),V=$(""),Q=$(null);let le=0,N=!1,B=null;je&&ww().then(X=>{Je.value=X}).catch(()=>{});const oe=W(()=>{var _;const X=(((_=Z.value)==null?void 0:_.downloadUrl)||"").match(/^https:\/\/github\.com\/([^/]+)\/([^/]+)/);return X?`https://github.com/${X[1]}/${X[2]}`:"https://github.com/FlyGues2889/Python-You"}),Me=async()=>{try{await _e.openUrl(oe.value)}catch{}},de=W(()=>{var _;const X=(((_=Z.value)==null?void 0:_.notes)||"").split(`
`);return/^\s*sha256:/i.test(X[0]||"")&&X.shift(),X.join(`
`).trim()}),re=W(()=>{if(Te.value==="checking")return n("updateChecking");if(Te.value==="latest")return n("updateLatest");if(Te.value==="preparing")return n("updatePreparing");if(Te.value==="error")return V.value;const X=Z.value;return X?n("updateAvailable").replace("{version}",X.latestVersion):""}),K=W(()=>{var X;return je?Te.value==="checking"?n("updateChecking"):Te.value==="latest"?n("updateLatest"):Te.value==="downloading"?Q.value===null?n("updateDownloadingPlain"):n("updateDownloading").replace("{percent}",String(Q.value)):Te.value==="preparing"?n("updatePreparing"):(X=Z.value)!=null&&X.hasUpdate?n("updateAvailable").replace("{version}",Z.value.latestVersion):n("updateCurrentVersion").replace("{version}",Je.value):n("updateUnsupported")}),U=()=>{B==null||B(),B=null},se=()=>{Te.value==="downloading"||Te.value==="preparing"||(Ke.value=!1,U())},ke=async()=>{if(!je){Te.value="error",V.value=n("updateUnsupported"),Ke.value=!0;return}V.value="",Q.value=null,Te.value="checking",Ke.value=!0,fn(si,n("updateChecking"));try{const X=await Ci.check();Z.value=X,Vn.info=X,Te.value=X.hasUpdate?"available":"latest",Gt(si,"done")}catch(X){Te.value="error",V.value=String((X==null?void 0:X.message)||X||n("updateFailed")),Gt(si,"failed")}},Ae=async()=>{const X=Z.value;if(!X)return;const _=++le;N=!1,Te.value="downloading",Q.value=null,U(),fn(si,n("statusDownloadingUpdate"));try{if(B=await Ci.onProgress(T=>{if(_!==le)return;const R=Math.min(100,Math.max(0,Math.round(T)));Q.value!==null&&R<Q.value||(Q.value=R,js(si,{progress:R}))}),await Ci.download(X.downloadUrl,X.expectedSha256),_!==le)return;U(),Gt(si,"done"),Te.value="preparing",await Ci.replaceAndRestart()}catch(T){if(U(),_!==le)return;if(N){N=!1,Q.value=null,Te.value="available",Gt(si,"done");return}Gt(si,"failed"),Te.value="error",V.value=String((T==null?void 0:T.message)||T||n("updateFailed"))}},et=async()=>{if(Te.value==="downloading"){N=!0;try{await Ci.cancelDownload()}catch{}}},lt=W(()=>{var X;return Te.value==="available"&&!!((X=Z.value)!=null&&X.hasUpdate)});qe(()=>Vn.info,X=>{!X||Te.value!=="idle"||(Z.value=X,X.hasUpdate&&(Te.value="available"))});const ct=()=>{lt.value?(Ke.value=!0,Ae()):ke()};qe(()=>t.updateDialogTrigger,X=>{X&&X>0&&ct()}),yn(()=>{U(),le++});const P=$(!1),D=()=>{for(const X of Object.keys(localStorage))X.startsWith("python_you_")&&localStorage.removeItem(X);P.value=!1,window.location.reload()};return(X,_)=>(f(),g("div",V0,[i("div",K0,[i("aside",Q0,[i("div",Y0,[i("span",null,d(l(n)("navSettings")),1)]),i("div",J0,[i("m3e-action-list",X0,[(f(!0),g(he,null,Le(a.value,T=>(f(),g("m3e-list-action",{key:T.id,class:$e(["settings-nav-item",{"is-active":o.value===T.id}]),onClick:R=>o.value=T.id},[i("span",{slot:"leading",class:$e(o.value===T.id?"material-symbols-rounded-fill":"material-symbols-rounded")},d(T.icon),3),i("span",ek,d(T.label),1)],10,Z0))),128))])])]),i("m3e-content-pane",tk,[i("div",nk,[Ue(Ga,{title:p.value.label,subtitle:p.value.subtitle},null,8,["title","subtitle"]),o.value==="editor"?(f(),g("div",ik,[i("section",sk,[Ue(Pw,{config:e.config,"code-theme":v.value},null,8,["config","code-theme"]),i("h3",ok,d(l(n)("settingsGroupEditor")),1),i("m3e-list",ak,[i("m3e-list-item",null,[_[4]||(_[4]=i("span",{slot:"leading",class:"material-symbols-rounded"},"format_size",-1)),ge(" "+d(l(n)("fontSize"))+": "+d(e.config.fontSize)+"px ",1),i("span",rk,d(l(n)("fontSizeSubtitle")),1),i("div",lk,[i("m3e-slider",ck,[i("m3e-slider-thumb",{value:e.config.fontSize,onInput:L},null,40,uk)])])]),i("m3e-list-item",null,[_[5]||(_[5]=i("span",{slot:"leading",class:"material-symbols-rounded"},"zoom_in",-1)),ge(" "+d(l(n)("enableWheelZoom"))+" ",1),i("span",dk,d(l(n)("enableWheelZoomSubtitle")),1),i("div",pk,[i("m3e-switch",{checked:e.config.enableWheelZoom,onChange:S},null,40,mk)])]),i("m3e-list-item",null,[_[6]||(_[6]=i("span",{slot:"leading",class:"material-symbols-rounded"},"keyboard_tab",-1)),ge(" "+d(l(n)("tabSize"))+" ",1),i("span",fk,d(l(n)("tabSizeSubtitle")),1),i("div",hk,[i("m3e-button-group",gk,[i("m3e-button",{toggle:"",variant:"tonal",shape:"square",size:"small","data-size":"2",selected:e.config.tabSize===2,onChange:k},"2 Spaces",40,vk),i("m3e-button",{toggle:"",variant:"tonal",shape:"square",size:"small","data-size":"4",selected:e.config.tabSize===4,onChange:k},"4 Spaces",40,yk)])])])])]),i("section",bk,[i("h3",_k,d(l(n)("settingsGroupCodeTheme")),1),i("m3e-list",xk,[i("m3e-list-item",null,[_[7]||(_[7]=i("span",{slot:"leading",class:"material-symbols-rounded"},"palette",-1)),ge(" "+d(l(n)("codeTheme"))+" ",1),i("span",wk,d(l(n)("codeThemeSubtitle")),1),i("div",kk,[i("m3e-select",{class:"theme-select","panel-class":"theme-select-panel",onChange:z},[i("m3e-option",{value:"system",selected:e.config.codeTheme==="system"},d(l(n)("followSystemTheme")),9,Tk),i("m3e-optgroup",null,[i("span",Ek,d(l(n)("themeDark")),1),i("m3e-option",{value:"github-dark",selected:e.config.codeTheme==="github-dark"},"GitHub Dark",8,Ik),i("m3e-option",{value:"monokai",selected:e.config.codeTheme==="monokai"},"Monokai",8,Sk),i("m3e-option",{value:"one-dark",selected:e.config.codeTheme==="one-dark"},"One Dark",8,Pk),i("m3e-option",{value:"vs-code",selected:e.config.codeTheme==="vs-code"},"VS Code",8,Ck)]),i("m3e-optgroup",null,[i("span",$k,d(l(n)("themeLight")),1),i("m3e-option",{value:"github-light",selected:e.config.codeTheme==="github-light"},"GitHub Light",8,qk),i("m3e-option",{value:"one-light",selected:e.config.codeTheme==="one-light"},"One Light",8,Rk),i("m3e-option",{value:"vs-code-light",selected:e.config.codeTheme==="vs-code-light"},"VS Code Light",8,Lk),i("m3e-option",{value:"solarized-light",selected:e.config.codeTheme==="solarized-light"},"Solarized Light",8,Ak)])],32)])])])])])):o.value==="application"?(f(),g("div",zk,[i("section",Ok,[i("h3",Nk,d(l(n)("settingsGroupAppearance")),1),i("m3e-list",Dk,[i("m3e-list-item",null,[_[8]||(_[8]=i("span",{slot:"leading",class:"material-symbols-rounded"},"contrast",-1)),ge(" "+d(l(n)("themeMode"))+" ",1),i("span",Mk,d(l(n)("themeModeSubtitle")),1),i("div",Fk,[i("m3e-button-group",Wk,[i("m3e-button",{toggle:"",variant:"tonal",shape:"square",size:"small","data-mode":"system",selected:e.config.themeMode==="system",onChange:m},d(l(n)("themeSystem")),41,Uk),i("m3e-button",{toggle:"",variant:"tonal",shape:"square",size:"small","data-mode":"light",selected:e.config.themeMode==="light",onChange:m},d(l(n)("themeLight")),41,jk),i("m3e-button",{toggle:"",variant:"tonal",shape:"square",size:"small","data-mode":"dark",selected:e.config.themeMode==="dark",onChange:m},d(l(n)("themeDark")),41,Bk)])])]),i("m3e-list-item",null,[_[9]||(_[9]=i("span",{slot:"leading",class:"material-symbols-rounded"},"tonality",-1)),ge(" "+d(l(n)("contrastLevel"))+" ",1),i("span",Hk,d(l(n)("contrastLevelSubtitle")),1),i("div",Gk,[i("m3e-button-group",Vk,[i("m3e-button",{toggle:"",variant:"tonal",shape:"square",size:"small","data-contrast":"low",selected:(e.config.contrastLevel||"low")==="low",onChange:y},d(l(n)("contrastLow")),41,Kk),i("m3e-button",{toggle:"",variant:"tonal",shape:"square",size:"small","data-contrast":"medium",selected:e.config.contrastLevel==="medium",onChange:y},d(l(n)("contrastMedium")),41,Qk),i("m3e-button",{toggle:"",variant:"tonal",shape:"square",size:"small","data-contrast":"high",selected:e.config.contrastLevel==="high",onChange:y},d(l(n)("contrastHigh")),41,Yk)])])])])]),l(je)?(f(),g("section",Jk,[i("h3",Xk,d(l(n)("settingsGroupDetachedWindow")),1),i("m3e-list",Zk,[i("m3e-list-item",null,[_[10]||(_[10]=i("span",{slot:"leading",class:"material-symbols-rounded"},"open_in_new",-1)),ge(" "+d(l(n)("detachedKeepLayout"))+" ",1),i("span",eT,d(l(n)("detachedKeepLayoutSubtitle")),1),i("div",tT,[i("m3e-switch",{checked:!!e.config.detachedKeepLayout,onChange:E},null,40,nT)])])])])):H("",!0)])):o.value==="runtime"?(f(),g("div",iT,[i("section",sT,[i("h3",oT,d(l(n)("settingsGroupInterpreter")),1),i("m3e-list",aT,[i("m3e-list-item",null,[_[12]||(_[12]=i("span",{slot:"leading",class:"material-symbols-rounded"},"terminal",-1)),ge(" "+d(l(n)("interpreter"))+" ",1),i("span",rT,[ge(d(pe.value||(l(je)?l(n)("interpreterSubtitle"):l(n)("interpreterWebOnly")))+" ",1),pe.value?H("",!0):(f(),g(he,{key:0},[ge(" · "+d(l(n)("interpreterCurrent"))+d(G.value),1)],64))]),i("div",lT,[l(je)?(f(),g(he,{key:0},[i("m3e-select",{class:"theme-select interpreter-select",onChange:Y},[i("m3e-option",{value:"auto",selected:!e.config.interpreter||e.config.interpreter==="auto"},d(l(n)("interpreterAuto")),9,cT),i("m3e-option",{value:"pyodide",selected:e.config.interpreter==="pyodide"},d(l(n)("interpreterPyodide")),9,uT),i("m3e-optgroup",null,[i("span",dT,d(l(n)("interpreterLocal")),1),(f(!0),g(he,null,Le(l(ft).versions.value,T=>(f(),g("m3e-option",{key:T.id,value:T.id,selected:e.config.interpreter===T.id},[i("span",mT,[i("span",null,d(T.label),1),T.path?(f(),g("span",fT,d(T.path),1)):H("",!0)])],8,pT))),128))])],32),i("m3e-icon-button",{width:"narrow",title:l(n)("interpreterAdd"),onClick:He},[..._[11]||(_[11]=[i("span",{class:"material-symbols-rounded"},"add",-1)])],8,hT)],64)):(f(),g("span",gT,d(l(n)("interpreterWasmFixed")),1))])])])]),i("section",vT,[i("h3",yT,d(l(n)("settingsGroupRuntime")),1),i("m3e-list",bT,[i("m3e-list-item",null,[_[13]||(_[13]=i("span",{slot:"leading",class:"material-symbols-rounded"},"play_circle",-1)),ge(" "+d(l(n)("demoMode"))+" ",1),i("span",_T,d(l(n)("demoModeSubtitle")),1),i("div",xT,[i("m3e-switch",{checked:e.config.demoMode,onChange:C},null,40,wT)])])])])])):o.value==="plugins"?(f(),g("div",kT,[Ue(G0,{config:e.config},null,8,["config"])])):o.value==="about"?(f(),g("div",TT,[i("section",ET,[i("h3",IT,d(l(n)("settingsGroupAppInfo")),1),i("m3e-list",ST,[i("m3e-list-item",null,[_[14]||(_[14]=i("span",{slot:"leading",class:"material-symbols-rounded"},"info",-1)),ge(" "+d(l(n)("aboutApp"))+" ",1),i("span",PT,d(l(n)("aboutAppDesc")),1),i("div",CT," v"+d(Je.value),1)])])]),l(je)?(f(),g("section",$T,[i("h3",qT,d(l(n)("settingsGroupUpdate")),1),i("m3e-list",RT,[i("m3e-list-item",null,[_[15]||(_[15]=i("span",{slot:"leading",class:"material-symbols-rounded"},"system_update_alt",-1)),ge(" "+d(l(n)("checkUpdate"))+" ",1),i("span",LT,d(K.value),1),i("div",AT,[i("m3e-button",{variant:lt.value?"filled":"outlined",size:"small",disabled:Te.value==="checking"||Te.value==="downloading"||Te.value==="preparing",onClick:ct},[i("span",OT,d(lt.value?"system_update_alt":"refresh"),1),ge(" "+d(lt.value?l(n)("updateNow"):l(n)("checkUpdate")),1)],8,zT)])]),i("m3e-list-item",null,[_[16]||(_[16]=i("span",{slot:"leading",class:"material-symbols-rounded"},"update_disabled",-1)),ge(" "+d(l(n)("disableUpdateCheck"))+" ",1),i("span",NT,d(l(n)("disableUpdateCheckSubtitle")),1),i("div",DT,[i("m3e-switch",{checked:!!e.config.disableUpdateCheck,onChange:w},null,40,MT)])])])])):H("",!0)])):(f(),g("div",FT,[i("section",WT,[i("h3",UT,d(l(n)("settingsGroupDataUsage")),1),i("m3e-list",jT,[i("m3e-expandable-list-item",{class:"data-usage-accordion",open:ee.value,onOpening:ce,onClosing:we},[_[17]||(_[17]=i("span",{slot:"leading",class:"material-symbols-rounded"},"storage",-1)),i("span",HT,d(me(ae.value.total)),1),ge(" "+d(l(n)("dataUsageTotal"))+" ",1),i("span",GT,d(l(n)("dataUsageTotalDesc").replace("{count}",String(ae.value.count))),1),i("div",VT,[(f(!0),g(he,null,Le(ae.value.rows,T=>(f(),g("div",{key:T.id,class:"data-usage-row"},[i("div",KT,[i("span",QT,d(T.icon),1),i("span",YT,d(T.label),1),i("span",JT,d(me(T.bytes))+" · "+d(ie(T.percent)),1)]),i("m3e-linear-progress-indicator",{class:"data-usage-bar",value:T.percent,"aria-hidden":"true"},null,8,XT)]))),128))])],40,BT)])]),i("section",ZT,[i("h3",eE,d(l(n)("settingsGroupLocalData")),1),i("m3e-list",tE,[i("m3e-list-item",null,[_[19]||(_[19]=i("span",{slot:"leading",class:"material-symbols-rounded"},"delete_forever",-1)),ge(" "+d(l(n)("clearData"))+" ",1),i("span",nE,d(l(n)("clearDataSubtitle")),1),i("div",iE,[i("m3e-button",{variant:"outlined",size:"small",onClick:_[0]||(_[0]=T=>P.value=!0)},[_[18]||(_[18]=i("span",{slot:"icon",class:"material-symbols-rounded"},"delete",-1)),ge(" "+d(l(n)("clearData")),1)])])])])])]))])])]),i("m3e-dialog",{open:P.value,onCancel:_[2]||(_[2]=T=>P.value=!1),onClosed:_[3]||(_[3]=T=>P.value=!1)},[i("span",oE,[_[20]||(_[20]=i("span",{class:"material-symbols-rounded settings-dialog-icon is-danger"},"delete_forever",-1)),i("span",aE,d(l(n)("clearDataConfirmTitle")),1)]),i("p",rE,d(l(n)("clearDataConfirmMsg")),1),i("div",lE,[i("m3e-button",{variant:"text",size:"small",onClick:_[1]||(_[1]=T=>P.value=!1)},d(l(n)("cancel")),1),i("m3e-button",{class:"settings-danger-btn",variant:"filled",size:"small",onClick:D},d(l(n)("clearDataConfirm")),1)])],40,sE),i("m3e-dialog",{class:"update-dialog",open:Ke.value,"aria-label":l(n)("checkUpdate"),onCancel:se,onClosed:se},[i("div",uE,[i("div",dE,[i("h2",pE,d(l(n)("checkUpdate")),1),i("p",mE,d(re.value),1),i("div",fE,[Te.value==="downloading"?(f(),g("div",hE,[i("span",gE,d(K.value),1),Q.value!==null?(f(),g("m3e-linear-progress-indicator",{key:0,class:"update-progress-bar",value:Q.value},null,8,vE)):(f(),g("m3e-linear-progress-indicator",yE))])):H("",!0),i("m3e-list",bE,[i("m3e-list-action",{onClick:Me},[_[21]||(_[21]=i("span",{slot:"leading",class:"material-symbols-rounded"},"code",-1)),ge(" "+d(l(n)("updateRepoLabel"))+" ",1),i("span",_E,d(oe.value),1),_[22]||(_[22]=i("span",{slot:"trailing",class:"material-symbols-rounded"},"open_in_new",-1))])])])]),i("div",xE,[i("div",wE,d(l(n)("updateReleaseNotes")),1),de.value?(f(),g("pre",kE,d(de.value),1)):(f(),ot(vn,{key:1,icon:"notes",text:l(n)("updateNoNotes")},null,8,["text"]))])]),i("div",TE,[Te.value==="downloading"?(f(),g("m3e-button",{key:0,variant:"text",size:"small",onClick:et},d(l(n)("updateCancelDownload")),1)):Te.value==="preparing"?(f(),g("m3e-button",EE,d(l(n)("updatePreparing")),1)):lt.value?(f(),g(he,{key:2},[i("m3e-button",{variant:"text",size:"small",onClick:se},d(l(n)("updateLater")),1),i("m3e-button",{variant:"filled",size:"small",onClick:Ae},d(l(n)("updateNow")),1)],64)):(f(),g("m3e-button",{key:3,variant:"filled",size:"small",onClick:se},d(l(n)("updateConfirm")),1))])],40,cE)]))}}),SE=gt(IE,[["__scopeId","data-v-9cab8b56"]]),PE={class:"plugin-panel-container"},CE=["innerHTML"],$E=vt({__name:"PluginPanel",props:{pluginId:{},panelId:{},title:{},icon:{}},setup(e){const t=e,{t:n}=It(),s=W(()=>im(t.pluginId,t.panelId)||"");return(o,a)=>(f(),g("m3e-content-pane",PE,[Ue(Ga,{title:e.title,subtitle:l(n)("pluginPanelSubtitle")},null,8,["title","subtitle"]),i("div",{class:"plugin-panel-content",innerHTML:s.value},null,8,CE)]))}}),qE=gt($E,[["__scopeId","data-v-b294b8a2"]]),RE={class:"status-left"},LE=["title"],AE={class:"status-text"},zE=["title","aria-expanded"],OE={key:0,class:"status-spinner"},NE={key:1,class:"material-symbols-rounded status-icon"},DE={class:"status-text"},ME=["title"],FE={class:"status-text"},WE=["title"],UE={class:"status-text"},jE=["title","onClick"],BE={key:0,class:"material-symbols-rounded status-icon"},HE={key:1,class:"status-text"},GE={class:"status-right"},VE=["title"],KE=["title","onClick"],QE={key:0,class:"material-symbols-rounded status-icon"},YE={key:1,class:"status-text"},JE=["title"],XE={class:"status-text status-engine"},ZE=["title"],e2={class:"status-text"},t2=["title","aria-expanded"],n2={class:"status-icon-wrap"},i2={key:0,class:"status-badge"},s2=["aria-label"],o2={class:"status-panel-header"},a2={class:"status-panel-title"},r2={class:"status-panel-body"},l2={class:"task-main"},c2={class:"task-line"},u2={class:"task-label"},d2={class:"task-status"},p2=["value"],m2=["aria-label"],f2={class:"status-panel-header"},h2={class:"status-panel-title"},g2=["disabled","title","aria-label"],v2={class:"status-panel-body"},y2=["disabled","title","onClick"],b2={class:"notify-content"},_2={class:"notify-text"},x2={class:"notify-time"},w2={key:0,class:"notify-action"},k2={class:"status-toast-text"},T2=vt({__name:"StatusBar",props:{engineLabel:{},hasUpdate:{type:Boolean},cursorLine:{},cursorCol:{},showCursor:{type:Boolean},pluginItems:{}},emits:["open-interpreter","navigate-to-update","open-command-palette","plugin-item-click"],setup(e,{emit:t}){const n=e,s=t,{t:o,tf:a}=It(),p=$(null),u=$(null),m=W(()=>On.value.filter(me=>me.status==="running")),y=W(()=>m.value[0]??null),k=W(()=>(n.pluginItems||[]).filter(me=>me.alignment==="left")),z=W(()=>(n.pluginItems||[]).filter(me=>me.alignment!=="left")),L=W(()=>a("diagnosticsErrorsHint",{count:oi.value.errors})),v=W(()=>a("diagnosticsWarningsHint",{count:oi.value.warnings})),G=W(()=>{const me=y.value;if(!me)return o("statusIdle");const ie=typeof me.progress=="number"?` ${me.progress}%`:"",pe=m.value.length>1?` +${m.value.length-1}`:"";return`${me.label}${ie}${pe}`}),Y=W(()=>o("cursorPositionText").replace("{line}",String(n.cursorLine)).replace("{col}",String(n.cursorCol))),te=me=>me.status==="running"?o("backendTaskRunning"):me.status==="done"?o("backendTaskDone"):o("backendTaskFailed"),S=me=>{if(u.value===me){u.value=null;return}u.value=me,me==="notifications"&&Lr()},C=()=>{u.value=null};qe(qi,()=>{u.value==="notifications"&&Lr()});const w=me=>{me.action&&(zr(me),C())},E=me=>{zr(me),Rr()},ae=me=>new Date(me).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"}),ee=me=>{var ie;u.value&&((ie=p.value)!=null&&ie.contains(me.target)||C())},ce=me=>{me.key==="Escape"&&C()};let we=null;return Kt(()=>{document.addEventListener("mousedown",ee,!0),document.addEventListener("keydown",ce),we=setInterval(()=>Ad(12e3),4e3)}),yn(()=>{document.removeEventListener("mousedown",ee,!0),document.removeEventListener("keydown",ce),we!==null&&clearInterval(we)}),(me,ie)=>(f(),g("footer",{ref_key:"rootEl",ref:p,class:"status-bar"},[i("div",RE,[i("button",{class:"status-item status-command",title:l(o)("commandPaletteTitle"),onClick:ie[0]||(ie[0]=pe=>s("open-command-palette"))},[ie[10]||(ie[10]=i("span",{class:"material-symbols-rounded status-icon"},"keyboard_command_key",-1)),i("span",AE,d(l(o)("commandPaletteTitle")),1)],8,LE),i("button",{class:$e(["status-item status-task",{"is-active":u.value==="tasks"}]),title:m.value.length>0?G.value:l(o)("backendTasksTitle"),"aria-expanded":u.value==="tasks",onClick:ie[1]||(ie[1]=pe=>S("tasks"))},[m.value.length>0?(f(),g("m3e-loading-indicator",OE)):(f(),g("span",NE,"sync")),i("span",DE,d(G.value),1)],10,zE),i("button",{class:$e(["status-item status-problems status-problems-errors",{"is-zero":l(oi).errors===0}]),title:L.value,onClick:ie[2]||(ie[2]=pe=>l(yr)())},[ie[11]||(ie[11]=i("span",{class:"material-symbols-rounded status-icon"},"error",-1)),i("span",FE,d(l(oi).errors),1)],10,ME),i("button",{class:$e(["status-item status-problems status-problems-warnings",{"is-zero":l(oi).warnings===0}]),title:v.value,onClick:ie[3]||(ie[3]=pe=>l(yr)())},[ie[12]||(ie[12]=i("span",{class:"material-symbols-rounded status-icon"},"warning",-1)),i("span",UE,d(l(oi).warnings),1)],10,WE),(f(!0),g(he,null,Le(k.value,pe=>(f(),g("button",{key:pe.id,class:"status-item",title:pe.tooltip||pe.text,onClick:He=>s("plugin-item-click",pe.id)},[pe.icon?(f(),g("span",BE,d(pe.icon),1)):H("",!0),pe.text?(f(),g("span",HE,d(pe.text),1)):H("",!0)],8,jE))),128))]),i("div",GE,[e.showCursor?(f(),g("span",{key:0,class:"status-item status-cursor",title:Y.value},d(Y.value),9,VE)):H("",!0),(f(!0),g(he,null,Le(z.value,pe=>(f(),g("button",{key:pe.id,class:"status-item",title:pe.tooltip||pe.text,onClick:He=>s("plugin-item-click",pe.id)},[pe.icon?(f(),g("span",QE,d(pe.icon),1)):H("",!0),pe.text?(f(),g("span",YE,d(pe.text),1)):H("",!0)],8,KE))),128)),i("button",{class:"status-item",title:l(o)("interpreterSubtitle"),onClick:ie[4]||(ie[4]=pe=>s("open-interpreter"))},[ie[13]||(ie[13]=i("span",{class:"material-symbols-rounded status-icon"},"terminal",-1)),i("span",XE,d(e.engineLabel||l(o)("engineLabelDefault")),1),ie[14]||(ie[14]=i("span",{class:"material-symbols-rounded status-caret"},"keyboard_arrow_up",-1))],8,JE),e.hasUpdate?(f(),g("button",{key:1,class:"status-item is-update",title:l(o)("updateAvailableShort"),onClick:ie[5]||(ie[5]=pe=>s("navigate-to-update"))},[ie[15]||(ie[15]=i("span",{class:"material-symbols-rounded status-icon"},"install_desktop",-1)),i("span",e2,d(l(o)("updateAvailableShort")),1)],8,ZE)):H("",!0),i("button",{class:$e(["status-item status-bell",{"is-active":u.value==="notifications"}]),title:l(o)("notificationSectionTitle"),"aria-expanded":u.value==="notifications",onClick:ie[6]||(ie[6]=pe=>S("notifications"))},[i("span",n2,[ie[16]||(ie[16]=i("span",{class:"material-symbols-rounded status-icon"},"notifications",-1)),l(qi)>0?(f(),g("span",i2,d(l(qi)>99?"99+":l(qi)),1)):H("",!0)])],10,t2)]),Ue(Ni,{name:"panel-pop"},{default:hn(()=>[u.value==="tasks"?(f(),g("section",{key:0,class:"status-panel status-panel-left",role:"region","aria-label":l(o)("backendTasksTitle")},[i("m3e-list-item",o2,[ie[17]||(ie[17]=i("span",{slot:"leading",class:"material-symbols-rounded"},"sync",-1)),i("span",a2,d(l(o)("backendTasksTitle")),1)]),ie[18]||(ie[18]=i("m3e-divider",null,null,-1)),i("div",r2,[l(On).length===0?(f(),ot(vn,{key:0,icon:"task_alt",text:l(o)("backendTasksEmpty")},null,8,["text"])):H("",!0),(f(!0),g(he,null,Le(l(On),pe=>(f(),g("div",{key:`task-${pe.id}`,class:"task-row"},[i("span",{class:$e(["task-dot",`is-${pe.status}`])},null,2),i("div",l2,[i("div",c2,[i("span",u2,d(pe.label),1),i("span",d2,d(pe.status==="running"&&typeof pe.progress=="number"?`${pe.progress}%`:te(pe)),1)]),pe.status==="running"&&typeof pe.progress=="number"?(f(),g("m3e-linear-progress-indicator",{key:0,class:"task-progress",value:pe.progress},null,8,p2)):H("",!0)])]))),128))])],8,s2)):H("",!0)]),_:1}),Ue(Ni,{name:"panel-pop"},{default:hn(()=>[u.value==="notifications"?(f(),g("section",{key:0,class:"status-panel status-panel-right",role:"region","aria-label":l(o)("notificationSectionTitle")},[i("m3e-list-item",f2,[ie[20]||(ie[20]=i("span",{slot:"leading",class:"material-symbols-rounded"},"notifications",-1)),i("span",h2,d(l(o)("notificationSectionTitle")),1),i("button",{slot:"trailing",class:"panel-clear-btn",disabled:l(Bn).length===0,title:l(o)("clearNotifications"),"aria-label":l(o)("clearNotifications"),onClick:ie[7]||(ie[7]=(...pe)=>l(Ar)&&l(Ar)(...pe))},[...ie[19]||(ie[19]=[i("span",{class:"material-symbols-rounded"},"delete_sweep",-1)])],8,g2)]),ie[22]||(ie[22]=i("m3e-divider",null,null,-1)),i("div",v2,[l(Bn).length===0?(f(),ot(vn,{key:0,icon:"notifications_off",text:l(o)("notificationsEmpty")},null,8,["text"])):H("",!0),(f(!0),g(he,null,Le(l(Bn).slice(0,20),pe=>(f(),g("button",{key:`notif-${pe.id}`,class:$e(["notify-row",{"has-action":pe.action}]),disabled:!pe.action,title:pe.message,onClick:He=>w(pe)},[ie[21]||(ie[21]=i("span",{class:"material-symbols-rounded notify-icon"},"notifications",-1)),i("span",b2,[i("span",_2,d(pe.message),1),i("span",x2,d(ae(pe.timestamp)),1)]),pe.action?(f(),g("span",w2,d(pe.action),1)):H("",!0)],10,y2))),128))])],8,m2)):H("",!0)]),_:1}),Ue(Ni,{name:"toast-fade"},{default:hn(()=>[l(Un)?(f(),g("div",{key:0,class:"status-toast",role:"status",onClick:ie[9]||(ie[9]=pe=>l(Rr)())},[i("span",k2,d(l(Un).message),1),l(Un).action?(f(),g("button",{key:0,class:"status-toast-action",onClick:ie[8]||(ie[8]=st(pe=>E(l(Un)),["stop"]))},d(l(Un).action),1)):H("",!0)])):H("",!0)]),_:1})],512))}}),E2=gt(T2,[["__scopeId","data-v-f13fd23b"]]),I2=["open","inert"],S2={slot:"header",class:"palette-title"},P2={class:"palette-body"},C2={class:"palette-search"},$2=["placeholder"],q2={class:"palette-list-inner"},R2=["data-palette-index","onMouseenter","onClick"],L2={slot:"leading",class:"material-symbols-rounded palette-item-icon"},A2={class:"palette-item-title"},z2={slot:"supporting-text",class:"palette-item-sub"},O2={slot:"trailing",class:"palette-item-trailing"},N2={variant:"outlined",class:"palette-item-group"},D2={key:0,variant:"outlined",class:"palette-item-key"},M2={class:"palette-footer"},F2=vt({__name:"CommandPalette",props:{open:{type:Boolean},commands:{}},emits:["close"],setup(e,{emit:t}){const n=e,s=t,{t:o}=It(),a=$(""),p=$(0),u=$(null),m=$(null),y=W(()=>{const G=a.value.trim().toLowerCase();return G?n.commands.filter(te=>te.title.toLowerCase().includes(G)||te.group.toLowerCase().includes(G)||(te.subtitle||"").toLowerCase().includes(G)):n.commands});qe(()=>n.open,async G=>{G&&(a.value="",p.value=0,await dt(),requestAnimationFrame(()=>requestAnimationFrame(()=>{var Y;return(Y=u.value)==null?void 0:Y.focus()})))}),qe(y,()=>{p.value>=y.value.length&&(p.value=Math.max(0,y.value.length-1))});const k=()=>{dt(()=>{var Y;const G=(Y=m.value)==null?void 0:Y.querySelector(`[data-palette-index="${p.value}"]`);G==null||G.scrollIntoView({block:"nearest"})})},z=G=>{y.value.length!==0&&(p.value=(p.value+G+y.value.length)%y.value.length,k())},L=G=>{G&&(s("close"),G.run())},v=G=>{G.key==="ArrowDown"?(G.preventDefault(),z(1)):G.key==="ArrowUp"?(G.preventDefault(),z(-1)):G.key==="Enter"?(G.preventDefault(),L(y.value[p.value])):G.key==="Escape"&&(G.preventDefault(),s("close"))};return(G,Y)=>(f(),ot(ps,{to:"body"},[i("m3e-bottom-sheet",{class:"palette-sheet",open:e.open,inert:!e.open,modal:"",hideable:"",detents:"fit full",detent:"0",onClosed:Y[1]||(Y[1]=te=>s("close"))},[i("span",S2,d(l(o)("commandPaletteTitle")),1),i("div",P2,[i("div",C2,[Y[2]||(Y[2]=i("span",{class:"material-symbols-rounded palette-search-icon"},"search",-1)),zt(i("input",{ref_key:"inputRef",ref:u,"onUpdate:modelValue":Y[0]||(Y[0]=te=>a.value=te),class:"palette-input",placeholder:l(o)("commandPalettePlaceholder"),onKeydown:v},null,40,$2),[[on,a.value]]),Y[3]||(Y[3]=i("kbd",{class:"palette-kbd"},"Esc",-1))]),i("div",{ref_key:"listRef",ref:m,class:"palette-list"},[i("m3e-list",q2,[(f(!0),g(he,null,Le(y.value,(te,S)=>(f(),g("m3e-list-item-button",{key:te.id,class:$e(["palette-item",{"is-selected":S===p.value}]),"data-palette-index":S,onMouseenter:C=>p.value=S,onClick:C=>L(te)},[i("span",L2,d(te.icon||"chevron_right"),1),i("span",A2,d(te.title),1),i("span",z2,d(te.subtitle||te.group),1),i("span",O2,[i("m3e-chip",N2,d(te.group),1),te.keybinding?(f(),g("m3e-chip",D2,d(te.keybinding),1)):H("",!0)])],42,R2))),128))]),y.value.length===0?(f(),ot(vn,{key:0,icon:"search_off",text:l(o)("commandPaletteEmpty")},null,8,["text"])):H("",!0)],512),i("footer",M2,[i("span",null,[Y[4]||(Y[4]=i("kbd",{class:"palette-kbd"},"↑",-1)),Y[5]||(Y[5]=i("kbd",{class:"palette-kbd"},"↓",-1)),ge(" "+d(l(o)("commandPaletteNavigate")),1)]),i("span",null,[Y[6]||(Y[6]=i("kbd",{class:"palette-kbd"},"Enter",-1)),ge(" "+d(l(o)("commandPaletteRun")),1)])])])],40,I2)]))}}),W2=gt(F2,[["__scopeId","data-v-8390c78a"]]);function U2(e,t){const n=t.toLowerCase().split("+").map(p=>p.trim()).filter(Boolean);if(n.length===0)return!1;const s=n[n.length-1],o=new Set(n.slice(0,-1).map(p=>p==="control"?"ctrl":p==="cmd"||p==="command"?"meta":p));if(e.ctrlKey!==o.has("ctrl")||e.altKey!==o.has("alt")||e.shiftKey!==o.has("shift")||e.metaKey!==o.has("meta"))return!1;const a=e.key.toLowerCase();return s==="space"?e.code==="Space":s==="escape"||s==="esc"?a==="escape":s==="enter"||s==="return"?a==="enter":s==="tab"?a==="tab":(s.startsWith("f")&&/^f\d{1,2}$/.test(s),a===s)}const j2={key:0,class:"m3-loading-modal-overlay",role:"dialog","aria-modal":"true"},B2={class:"m3-loading-content"},H2={key:0,class:"m3-loading-status"},G2=vt({__name:"loadingModal",props:{show:{type:Boolean},status:{}},setup(e){return(t,n)=>(f(),ot(Ni,{name:"fade"},{default:hn(()=>[e.show?(f(),g("div",j2,[i("div",B2,[n[0]||(n[0]=i("m3e-loading-indicator",{variant:"contained"},null,-1)),e.status?(f(),g("p",H2,d(e.status),1)):H("",!0)])])):H("",!0)]),_:1}))}}),V2=gt(G2,[["__scopeId","data-v-cba976b5"]]),K2="modulepreload",Q2=function(e){return"/Python-You/"+e},ml={},ui=function(t,n,s){let o=Promise.resolve();if(n&&n.length>0){let p=function(y){return Promise.all(y.map(k=>Promise.resolve(k).then(z=>({status:"fulfilled",value:z}),z=>({status:"rejected",reason:z}))))};document.getElementsByTagName("link");const u=document.querySelector("meta[property=csp-nonce]"),m=(u==null?void 0:u.nonce)||(u==null?void 0:u.getAttribute("nonce"));o=p(n.map(y=>{if(y=Q2(y),y in ml)return;ml[y]=!0;const k=y.endsWith(".css"),z=k?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${y}"]${z}`))return;const L=document.createElement("link");if(L.rel=k?"stylesheet":K2,k||(L.as="script"),L.crossOrigin="",L.href=y,m&&L.setAttribute("nonce",m),document.head.appendChild(L),k)return new Promise((v,G)=>{L.addEventListener("load",v),L.addEventListener("error",()=>G(new Error(`Unable to preload CSS for ${y}`)))})}))}function a(p){const u=new Event("vite:preloadError",{cancelable:!0});if(u.payload=p,window.dispatchEvent(u),!u.defaultPrevented)throw p}return o.then(p=>{for(const u of p||[])u.status==="rejected"&&a(u.reason);return t().catch(a)})};async function fl(){if(typeof window<"u"&&window.__TAURI__)try{const e=window.__TAURI__.window;if(e!=null&&e.getCurrentWindow){await e.getCurrentWindow().minimize();return}else if(e!=null&&e.appWindow){await e.appWindow.minimize();return}}catch(e){console.error("Tauri minimize error:",e)}try{const e=await ui(()=>import("./window-B1PbBNC4.js").then(n=>n.w),[]),t=e.getCurrentWindow?e.getCurrentWindow():e.appWindow;if(t!=null&&t.minimize){await t.minimize();return}}catch{}console.log("Window minimize triggered (Web fallback)")}async function Y2(){if(typeof window<"u"&&window.__TAURI__)try{const e=window.__TAURI__.window,t=e!=null&&e.getCurrentWindow?e.getCurrentWindow():e==null?void 0:e.appWindow;if(t){t.toggleMaximize?await t.toggleMaximize():t.isMaximized&&(await t.isMaximized()?await t.unmaximize():await t.maximize());return}}catch(e){console.error("Tauri maximize error:",e)}try{const e=await ui(()=>import("./window-B1PbBNC4.js").then(n=>n.w),[]),t=e.getCurrentWindow?e.getCurrentWindow():e.appWindow;if(t){if(t.toggleMaximize){await t.toggleMaximize();return}else if(t.isMaximized){await t.isMaximized()?await t.unmaximize():await t.maximize();return}}}catch{}document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.documentElement.requestFullscreen().catch(()=>{})}async function kc(){if(typeof document<"u"&&document.fullscreenElement)return!0;if(typeof window<"u"&&window.__TAURI__)try{const e=window.__TAURI__.window,t=e!=null&&e.getCurrentWindow?e.getCurrentWindow():e==null?void 0:e.appWindow;if(t!=null&&t.isMaximized)return await t.isMaximized()}catch(e){console.error("Tauri isMaximized error:",e)}try{const e=await ui(()=>import("./window-B1PbBNC4.js").then(n=>n.w),[]),t=e.getCurrentWindow?e.getCurrentWindow():e.appWindow;if(t!=null&&t.isMaximized)return await t.isMaximized()}catch{}return!1}async function J2(e){const t=()=>{kc().then(e)};if(typeof window<"u"&&window.__TAURI__)try{const s=window.__TAURI__.window,o=s!=null&&s.getCurrentWindow?s.getCurrentWindow():s==null?void 0:s.appWindow;if(typeof(o==null?void 0:o.onResized)=="function"){const a=await o.onResized(t);return typeof a=="function"?a:()=>{}}if(typeof(o==null?void 0:o.listen)=="function"){const a=await o.listen("tauri://resize",t);return typeof a=="function"?a:()=>{}}}catch(s){console.error("Tauri window resize listener error:",s)}try{const s=await ui(()=>import("./window-B1PbBNC4.js").then(a=>a.w),[]),o=s.getCurrentWindow?s.getCurrentWindow():s.appWindow;if(typeof(o==null?void 0:o.onResized)=="function"){const a=await o.onResized(t);return typeof a=="function"?a:()=>{}}}catch{}const n=()=>t();return window.addEventListener("resize",n),document.addEventListener("fullscreenchange",n),()=>{window.removeEventListener("resize",n),document.removeEventListener("fullscreenchange",n)}}async function hl(){if(typeof window<"u"&&window.__TAURI__)try{const e=window.__TAURI__.window,t=e!=null&&e.getCurrentWindow?e.getCurrentWindow():e==null?void 0:e.appWindow;if(t!=null&&t.close){await t.close();return}}catch(e){console.error("Tauri close error:",e)}try{const e=await ui(()=>import("./window-B1PbBNC4.js").then(n=>n.w),[]),t=e.getCurrentWindow?e.getCurrentWindow():e.appWindow;if(t!=null&&t.close){await t.close();return}}catch{}console.log("Window close triggered (Web fallback)")}const X2=["disabled"],Z2={class:"ctx-item"},e3={for:"tabSplitMenu"},t3={key:2},n3=["onClick"],i3={slot:"icon",class:"material-symbols-rounded"},s3={id:"tabSplitMenu",class:"context-menu context-submenu"},o3=vt({__name:"ContextMenu",props:{visible:{type:Boolean},x:{},y:{},type:{},targetItem:{},tabTarget:{},tabGroupId:{},formatDisabled:{type:Boolean},pluginItems:{},webMode:{type:Boolean}},emits:["close","copy","cut","paste","find","replace","format","command-palette","new-file","new-folder","rename","reveal-in-explorer","delete","run","tab-save","tab-close","tab-detach","tab-split","group-detach","group-split","group-close","plugin-action"],setup(e,{emit:t}){const n=e,s=t,{t:o}=It(),a=$(null),p=$(null),u=$({left:0,top:0}),m=async()=>{u.value={left:n.x,top:n.y},await dt();const L=a.value;L!=null&&L.show&&p.value&&await L.show(p.value)};qe(()=>n.visible,L=>{L&&m()},{immediate:!0});const y=L=>{L.newState==="closed"&&s("close")},k=L=>{L==="copy"?s("copy"):L==="cut"?s("cut"):L==="paste"?s("paste"):L==="find"?s("find"):L==="replace"?s("replace"):L==="format"?s("format"):L==="command-palette"?s("command-palette"):L==="new-file"?s("new-file"):L==="new-folder"?s("new-folder"):L==="tab-save"?s("tab-save"):L==="tab-close"?s("tab-close"):L==="tab-detach"?s("tab-detach"):L==="tab-split-horizontal"?s("tab-split","horizontal"):L==="tab-split-vertical"?s("tab-split","vertical"):L==="group-detach"?s("group-detach"):L==="group-split-horizontal"?s("group-split","horizontal"):L==="group-split-vertical"?s("group-split","vertical"):L==="group-close"?s("group-close"):L==="rename"&&n.targetItem?s("rename",n.targetItem):L==="reveal-in-explorer"&&n.targetItem?s("reveal-in-explorer",n.targetItem):L==="delete"&&n.targetItem?s("delete",n.targetItem):L==="run"&&n.targetItem&&s("run",n.targetItem),s("close")},z=L=>{s("plugin-action",L),s("close")};return(L,v)=>(f(),ot(ps,{to:"body"},[e.visible?(f(),g("div",{key:0,ref_key:"anchorRef",ref:p,class:"context-menu-anchor",style:nn({left:u.value.left+"px",top:u.value.top+"px"})},null,4)):H("",!0),i("m3e-menu",{ref_key:"menuRef",ref:a,class:"context-menu","position-x":"after","position-y":"below",onToggle:y},[e.type==="terminal"?(f(),g("m3e-menu-item",{key:0,class:"ctx-item",onClick:v[0]||(v[0]=G=>k("copy"))},[v[28]||(v[28]=i("span",{slot:"icon",class:"material-symbols-rounded"},"content_copy",-1)),i("span",null,d(l(o)("copyTerminalInfo")),1)])):e.type==="tutorial"?(f(),g("m3e-menu-item",{key:1,class:"ctx-item",onClick:v[1]||(v[1]=G=>k("copy"))},[v[29]||(v[29]=i("span",{slot:"icon",class:"material-symbols-rounded"},"content_copy",-1)),i("span",null,d(l(o)("copy")),1)])):e.type==="editor"?(f(),g(he,{key:2},[i("m3e-menu-item",{class:"ctx-item",disabled:e.formatDisabled,onClick:v[2]||(v[2]=G=>k("format"))},[v[30]||(v[30]=i("span",{slot:"icon",class:"material-symbols-rounded"},"bolt_boost",-1)),i("span",null,d(l(o)("formatDoc")),1)],8,X2),v[37]||(v[37]=i("m3e-divider",null,null,-1)),i("m3e-menu-item",{class:"ctx-item",onClick:v[3]||(v[3]=G=>k("cut"))},[v[31]||(v[31]=i("span",{slot:"icon",class:"material-symbols-rounded"},"content_cut",-1)),i("span",null,d(l(o)("cut")),1)]),i("m3e-menu-item",{class:"ctx-item",onClick:v[4]||(v[4]=G=>k("copy"))},[v[32]||(v[32]=i("span",{slot:"icon",class:"material-symbols-rounded"},"content_copy",-1)),i("span",null,d(l(o)("copy")),1)]),i("m3e-menu-item",{class:"ctx-item",onClick:v[5]||(v[5]=G=>k("paste"))},[v[33]||(v[33]=i("span",{slot:"icon",class:"material-symbols-rounded"},"content_paste",-1)),i("span",null,d(l(o)("paste")),1)]),v[38]||(v[38]=i("m3e-divider",null,null,-1)),i("m3e-menu-item",{class:"ctx-item",onClick:v[6]||(v[6]=G=>k("find"))},[v[34]||(v[34]=i("span",{slot:"icon",class:"material-symbols-rounded"},"search",-1)),i("span",null,d(l(o)("find")),1)]),i("m3e-menu-item",{class:"ctx-item",onClick:v[7]||(v[7]=G=>k("replace"))},[v[35]||(v[35]=i("span",{slot:"icon",class:"material-symbols-rounded"},"find_replace",-1)),i("span",null,d(l(o)("replace")),1)]),v[39]||(v[39]=i("m3e-divider",null,null,-1)),i("m3e-menu-item",{class:"ctx-item",onClick:v[8]||(v[8]=G=>k("command-palette"))},[v[36]||(v[36]=i("span",{slot:"icon",class:"material-symbols-rounded"},"keyboard_command_key",-1)),i("span",null,d(l(o)("commandPaletteTitle")),1)])],64)):e.type==="tabbar"&&e.tabGroupId?(f(),g(he,{key:3},[e.webMode?H("",!0):(f(),g(he,{key:0},[i("m3e-menu-item",{class:"ctx-item",onClick:v[9]||(v[9]=G=>k("group-detach"))},[v[40]||(v[40]=i("span",{slot:"icon",class:"material-symbols-rounded"},"open_in_new",-1)),i("span",null,d(l(o)("detachGroup")),1)]),v[41]||(v[41]=i("m3e-divider",null,null,-1))],64)),i("m3e-menu-item",{class:"ctx-item",onClick:v[10]||(v[10]=G=>k("group-split-horizontal"))},[v[42]||(v[42]=i("span",{slot:"icon",class:"material-symbols-rounded"},"splitscreen_right",-1)),i("span",null,d(l(o)("splitEditorRight")),1)]),i("m3e-menu-item",{class:"ctx-item",onClick:v[11]||(v[11]=G=>k("group-split-vertical"))},[v[43]||(v[43]=i("span",{slot:"icon",class:"material-symbols-rounded"},"splitscreen_bottom",-1)),i("span",null,d(l(o)("splitEditorDown")),1)]),v[45]||(v[45]=i("m3e-divider",null,null,-1)),i("m3e-menu-item",{class:"ctx-item",onClick:v[12]||(v[12]=G=>k("group-close"))},[v[44]||(v[44]=i("span",{slot:"icon",class:"material-symbols-rounded"},"close",-1)),i("span",null,d(l(o)("closeEditorGroup")),1)])],64)):e.type==="tab"&&e.tabTarget?(f(),g(he,{key:4},[e.tabTarget.isDirty?(f(),g("m3e-menu-item",{key:0,class:"ctx-item",onClick:v[13]||(v[13]=G=>k("tab-save"))},[v[46]||(v[46]=i("span",{slot:"icon",class:"material-symbols-rounded"},"save",-1)),i("span",null,d(l(o)("save")),1)])):H("",!0),i("m3e-menu-item",{class:"ctx-item",onClick:v[14]||(v[14]=G=>k("tab-close"))},[v[47]||(v[47]=i("span",{slot:"icon",class:"material-symbols-rounded"},"close",-1)),i("span",null,d(l(o)("close")),1)]),v[55]||(v[55]=i("m3e-divider",null,null,-1)),i("m3e-menu-item",Z2,[v[48]||(v[48]=i("span",{slot:"icon",class:"material-symbols-rounded"},"splitscreen_right",-1)),i("m3e-menu-trigger",e3,d(l(o)("split")),1)]),e.webMode?H("",!0):(f(),g("m3e-menu-item",{key:1,class:"ctx-item",onClick:v[15]||(v[15]=G=>k("tab-detach"))},[v[49]||(v[49]=i("span",{slot:"icon",class:"material-symbols-rounded"},"open_in_new",-1)),i("span",null,d(l(o)("detachGroup")),1)])),e.webMode?H("",!0):(f(),g("m3e-divider",t3)),e.webMode?H("",!0):(f(),g("m3e-menu-item",{key:3,class:"ctx-item",onClick:v[16]||(v[16]=G=>k("reveal-in-explorer"))},[v[50]||(v[50]=i("span",{slot:"icon",class:"material-symbols-rounded"},"folder_open",-1)),i("span",null,d(l(o)("openInExplorer")),1)])),i("m3e-menu-item",{class:"ctx-item",onClick:v[17]||(v[17]=G=>k("rename"))},[v[51]||(v[51]=i("span",{slot:"icon",class:"material-symbols-rounded"},"edit",-1)),i("span",null,d(l(o)("rename")),1)]),i("m3e-menu-item",{class:"ctx-item delete-item",onClick:v[18]||(v[18]=G=>k("delete"))},[v[52]||(v[52]=i("span",{slot:"icon",class:"material-symbols-rounded"},"delete",-1)),i("span",null,d(l(o)("delete")),1)]),e.tabTarget.isPython?(f(),g(he,{key:4},[v[54]||(v[54]=i("m3e-divider",null,null,-1)),i("m3e-menu-item",{class:"ctx-item run-item",onClick:v[19]||(v[19]=G=>k("run"))},[v[53]||(v[53]=i("span",{slot:"icon",class:"material-symbols-rounded"},"play_arrow",-1)),i("span",null,d(l(o)("run")),1)])],64)):H("",!0)],64)):e.type==="filetree"?(f(),g(he,{key:5},[e.targetItem?(f(),g(he,{key:0},[!e.targetItem.isFolder&&e.targetItem.name.endsWith(".py")?(f(),g("m3e-menu-item",{key:0,class:"ctx-item run-item",onClick:v[20]||(v[20]=G=>k("run"))},[v[56]||(v[56]=i("span",{slot:"icon",class:"material-symbols-rounded"},"play_arrow",-1)),i("span",null,d(l(o)("run")),1)])):H("",!0),i("m3e-menu-item",{class:"ctx-item",onClick:v[21]||(v[21]=G=>k("rename"))},[v[57]||(v[57]=i("span",{slot:"icon",class:"material-symbols-rounded"},"edit",-1)),i("span",null,d(l(o)("rename")),1)]),e.webMode?H("",!0):(f(),g("m3e-menu-item",{key:1,class:"ctx-item",onClick:v[22]||(v[22]=G=>k("reveal-in-explorer"))},[v[58]||(v[58]=i("span",{slot:"icon",class:"material-symbols-rounded"},"folder_open",-1)),i("span",null,d(l(o)("openInExplorer")),1)])),i("m3e-menu-item",{class:"ctx-item delete-item",onClick:v[23]||(v[23]=G=>k("delete"))},[v[59]||(v[59]=i("span",{slot:"icon",class:"material-symbols-rounded"},"delete",-1)),i("span",null,d(l(o)("delete")),1)]),v[60]||(v[60]=i("m3e-divider",null,null,-1))],64)):H("",!0),i("m3e-menu-item",{class:"ctx-item",onClick:v[24]||(v[24]=G=>k("new-file"))},[v[61]||(v[61]=i("span",{slot:"icon",class:"material-symbols-rounded"},"note_add",-1)),i("span",null,d(l(o)("newFile")),1)]),i("m3e-menu-item",{class:"ctx-item",onClick:v[25]||(v[25]=G=>k("new-folder"))},[v[62]||(v[62]=i("span",{slot:"icon",class:"material-symbols-rounded"},"create_new_folder",-1)),i("span",null,d(l(o)("newFolder")),1)])],64)):H("",!0),e.pluginItems&&e.pluginItems.length>0?(f(),g(he,{key:6},[v[63]||(v[63]=i("m3e-divider",null,null,-1)),(f(!0),g(he,null,Le(e.pluginItems,G=>(f(),g("m3e-menu-item",{key:G.id,class:"ctx-item",onClick:Y=>z(G.id)},[i("span",i3,d(G.icon||"extension"),1),i("span",null,d(G.title),1)],8,n3))),128))],64)):H("",!0)],544),i("m3e-menu",s3,[i("m3e-menu-item",{class:"ctx-item",onClick:v[26]||(v[26]=G=>k("tab-split-horizontal"))},[v[64]||(v[64]=i("span",{slot:"icon",class:"material-symbols-rounded"},"splitscreen_right",-1)),i("span",null,d(l(o)("splitEditorRight")),1)]),i("m3e-menu-item",{class:"ctx-item",onClick:v[27]||(v[27]=G=>k("tab-split-vertical"))},[v[65]||(v[65]=i("span",{slot:"icon",class:"material-symbols-rounded"},"splitscreen_bottom",-1)),i("span",null,d(l(o)("splitEditorDown")),1)])])]))}}),a3=gt(o3,[["__scopeId","data-v-c0e32bdb"]]),r3=5e3;class l3{constructor(t){We(this,"timer",null);We(this,"snapshot",new Map);We(this,"ticking",!1);We(this,"primed",!1);We(this,"onChange");this.onChange=t}async prime(){try{const t=await _e.scanWorkspace();this.snapshot=new Map(t.map(n=>[n.path,n])),this.primed=!0}catch{}}async checkNow(){if(!this.primed){await this.prime();return}await this.tick(!0)}start(){this.stop(),this.timer=setInterval(()=>void this.tick(),r3)}stop(){this.timer!==null&&clearInterval(this.timer),this.timer=null}async tick(t=!1){if(!(this.ticking||!t&&document.visibilityState!=="visible")){this.ticking=!0;try{const n=await _e.scanWorkspace(),s=new Map(n.map(a=>[a.path,a])),o={added:[],removed:[],modified:[]};for(const[a,p]of s){const u=this.snapshot.get(a);u?!p.isFolder&&(u.mtime!==p.mtime||u.size!==p.size)&&o.modified.push(a):o.added.push(p)}for(const a of this.snapshot.keys())s.has(a)||o.removed.push(a);this.snapshot=s,(o.added.length||o.removed.length||o.modified.length)&&this.onChange(o)}catch{}finally{this.ticking=!1}}}}const c3="python-you-editor-windows",za="__python_you_editor_window_bus__",Tc="python-you:editor-window";let jn=null;if(typeof BroadcastChannel<"u")try{jn=new BroadcastChannel(c3)}catch{jn=null}async function To(e){let t;try{t=JSON.parse(JSON.stringify(e))}catch{t=e}if(_e.available())try{const{emit:n}=await ui(async()=>{const{emit:s}=await Promise.resolve().then(()=>Sl);return{emit:s}},void 0);await n(Tc,t);return}catch{}if(jn){jn.postMessage(t);return}try{const n=`${Date.now()}-${Math.random().toString(36).slice(2)}`;window.localStorage.setItem(za,JSON.stringify({...t,nonce:n})),window.localStorage.removeItem(za)}catch{}}async function u3(e){if(_e.available())try{const{listen:n}=await ui(async()=>{const{listen:s}=await Promise.resolve().then(()=>Sl);return{listen:s}},void 0);return await n(Tc,s=>e(s.payload))}catch{}if(jn){const n=s=>e(s.data);return jn.addEventListener("message",n),()=>jn==null?void 0:jn.removeEventListener("message",n)}const t=n=>{if(!(n.key!==za||!n.newValue))try{const s=JSON.parse(n.newValue);e(s)}catch{}};return window.addEventListener("storage",t),()=>window.removeEventListener("storage",t)}const d3=e=>`index.html?detachedGroup=${encodeURIComponent(e)}`;function p3(e,t){const n=`${window.location.pathname}?detachedGroup=${encodeURIComponent(e)}`;return!!window.open(n,`editor-${e}`,`popup,width=1000,height=720,title=${encodeURIComponent(t)}`)}async function m3(e,t){if(_e.available())try{const{WebviewWindow:n}=await ui(async()=>{const{WebviewWindow:a}=await import("./webviewWindow-B3Tfsw3g.js");return{WebviewWindow:a}},__vite__mapDeps([0,1,2,3,4,5,6,7,8])),s=`editor-${e}-${Date.now().toString(36)}`,o=new n(s,{url:d3(e),title:t,width:1e3,height:720,minWidth:480,minHeight:360,center:!0,decorations:!1,transparent:!0});return await new Promise((a,p)=>{const u=o.once("tauri://created",()=>a()),m=o.once("tauri://error",y=>p(y))}),!0}catch(n){console.error("Failed to create detached editor window:",n)}return p3(e,t)}const gl="python_you_session";function f3(e){const t=$([]),n=$(null),s=$({}),o=$({isOpen:!1,tabId:null,tabName:"",groupId:null}),a=$(null),p=$([{id:"group-1",tabIds:[],activeTabId:null}]),u=$({type:"leaf",groupId:"group-1"}),m=$("group-1");let y=2,k=1;const z=W(()=>t.value.find(I=>I.id===n.value)||null),L=W(()=>p.value.find(I=>I.id===m.value)||p.value[0]||null),v=I=>p.value.find(M=>M.tabIds.includes(I))||null,G=()=>`group-${y++}`,Y=(I,M,j)=>{const ue=p.value.find(Ee=>Ee.id===M)||p.value[0];if(ue){if(!ue.tabIds.includes(I)){const Ee=j===void 0?ue.tabIds.length:Math.max(0,Math.min(j,ue.tabIds.length));ue.tabIds.splice(Ee,0,I)}ue.activeTabId=I,m.value=ue.id,n.value=I}},te=(I,M)=>{const j=p.value.find(ue=>ue.id===M);j&&(j.tabIds.includes(I)||j.tabIds.push(I),j.activeTabId=I,m.value=j.id,n.value=I)},S=I=>{const M=p.value.find(j=>j.id===I);M&&(m.value=M.id,n.value=M.activeTabId)},C=(I,M)=>{I.activeTabId=I.tabIds.length>0?I.tabIds[Math.max(0,Math.min(M,I.tabIds.length-1))]:null},w=I=>I.type==="leaf"?[I.groupId]:[...w(I.first),...w(I.second)],E=(I,M,j)=>I.type==="leaf"?I.groupId===M?j:I:{...I,first:E(I.first,M,j),second:E(I.second,M,j)},ae=(I,M,j)=>I.type==="leaf"?I:I.id===M?j:{...I,first:ae(I.first,M,j),second:ae(I.second,M,j)},ee=(I,M)=>I.type==="leaf"?null:I.id===M?I:ee(I.first,M)||ee(I.second,M),ce=(I,M)=>I.type==="leaf"?null:I.first.type==="leaf"&&I.first.groupId===M?{parent:I,side:"first"}:I.second.type==="leaf"&&I.second.groupId===M?{parent:I,side:"second"}:ce(I.first,M)||ce(I.second,M),we=(I,M)=>I.length===M.length&&I.every((j,ue)=>j===M[ue]),me=(I,M)=>we(w(I),M)?I:I.type==="leaf"?null:me(I.first,M)||me(I.second,M),ie=(I,M)=>I.type==="leaf"?I.groupId===M?I:null:ie(I.first,M)||ie(I.second,M),pe=(I,M,j)=>we(w(I),M)?j:I.type==="leaf"?I:{...I,first:pe(I.first,M,j),second:pe(I.second,M,j)},He=I=>{const M=ce(u.value,I);if(!M)return null;const j=M.side==="first"?M.parent.second:M.parent.first,ue={groupId:I,siblingLeafIds:w(j),orientation:M.parent.orientation,ratio:M.parent.ratio,position:M.side==="first"?"before":"after"};return u.value=ae(u.value,M.parent.id,j),ue},je=I=>{if(ie(u.value,I.groupId))return;const M={type:"leaf",groupId:I.groupId};let j=me(u.value,I.siblingLeafIds);if(!j&&I.siblingLeafIds.length>0&&(j=ie(u.value,I.siblingLeafIds[0])),!j){const Ve={type:"split",id:`split-${k++}`,orientation:I.orientation,ratio:50,first:u.value,second:M};u.value=Ve;return}const ue=w(j),Ee={type:"split",id:`split-${k++}`,orientation:I.orientation,ratio:I.ratio,first:I.position==="before"?M:j,second:I.position==="before"?j:M};u.value=pe(u.value,ue,Ee)},Je=(I,M)=>{if(I.type==="leaf")return I.groupId===M?null:I;const j=Je(I.first,M),ue=Je(I.second,M);return j?ue?{...I,first:j,second:ue}:j:ue},Ke=(I,M,j)=>I.type==="leaf"?I:I.id===M?{...I,ratio:Math.max(0,Math.min(100,j))}:{...I,first:Ke(I.first,M,j),second:Ke(I.second,M,j)},Te=()=>{let I={type:"leaf",groupId:p.value[0].id};for(let M=1;M<p.value.length;M++)I={type:"split",id:`split-${k++}`,orientation:"horizontal",ratio:50,first:I,second:{type:"leaf",groupId:p.value[M].id}};return I},Z=I=>{if(p.value.length<=1)return;const M=p.value.findIndex(Ve=>Ve.id===I);if(M===-1)return;const j=p.value[M],ue=p.value[M-1]||p.value[M+1];if(ue){for(const Ve of j.tabIds)!p.value.some(Qe=>Qe.id!==I&&Qe.tabIds.includes(Ve))&&!ue.tabIds.includes(Ve)&&ue.tabIds.push(Ve);ue.activeTabId||(ue.activeTabId=ue.tabIds[0]??null)}p.value=p.value.filter(Ve=>Ve.id!==I);const Ee=Je(u.value,I);if(Ee&&(u.value=Ee),m.value===I){const Ve=ue||p.value[0];m.value=Ve.id,n.value=Ve.activeTabId}},V=()=>{if(p.value.length<=1)return;let I=0;for(;p.value.length>1&&I++<20;){const M=p.value.find(j=>j.tabIds.length===0);if(!M)break;Z(M.id)}},Q=()=>{var I;try{const M=j=>{var ue;return((ue=t.value.find(Ee=>Ee.id===j))==null?void 0:ue.path)||""};Re.setItem(gl,JSON.stringify({version:2,tabs:t.value.map(j=>j.path),active:((I=z.value)==null?void 0:I.path)||null,cursors:s.value,groups:p.value.map(j=>({id:j.id,tabs:j.tabIds.map(M).filter(Boolean),active:j.activeTabId&&M(j.activeTabId)||null})),layout:u.value,activeGroupId:m.value}))}catch{}},le=I=>{I!=null&&I.path&&(s.value[I.path]={line:I.line,col:I.col},Q())},N=()=>{y=p.value.reduce((M,j)=>{const ue=Number(j.id.split("-").pop());return Number.isFinite(ue)?Math.max(M,ue):M},1)+1},B=(I,M)=>{if(I.type==="leaf")return M.has(I.groupId)?I:null;const j=B(I.first,M),ue=B(I.second,M);return j?ue?{...I,first:j,second:ue}:j:ue},oe=async()=>{var I;try{const M=Re.getItem(gl);if(!M)return;const j=JSON.parse(M);if(j.cursors&&(s.value=j.cursors),p.value=[{id:"group-1",tabIds:[],activeTabId:null}],u.value={type:"leaf",groupId:"group-1"},m.value="group-1",n.value=null,Array.isArray(j.tabs)&&j.tabs.length>0){const ue=e.getWorkspaceRoot(),Ee=[];for(const Ve of j.tabs){const rt=ue?await e.findOrLoadFileByPath(e.getWorkspaceItems(),Ve,ue):e.findFileByPath(e.getWorkspaceItems(),Ve);rt&&Ee.push(rt)}t.value=[],await Promise.all(Ee.map(Ve=>e.ensureFileContent(Ve)));for(const Ve of Ee)Me(Ve)}if(Array.isArray(j.groups)&&j.groups.length>0){const ue=new Map(t.value.map(Ve=>[Ve.path,Ve.id])),Ee=[];for(const Ve of j.groups){const rt=new Set,Qe=[];for(const Qt of Array.isArray(Ve.tabs)?Ve.tabs:[]){if(typeof Qt!="string")continue;const kt=ue.get(Qt);kt&&!rt.has(kt)&&(rt.add(kt),Qe.push(kt))}const wt=typeof Ve.active=="string"&&ue.get(Ve.active)||null;Ee.push({id:typeof Ve.id=="string"&&Ve.id?Ve.id:G(),tabIds:Qe,activeTabId:wt||Qe[0]||null})}if(Ee.length>0){const Ve=new Set;p.value=Ee.map(Nt=>(Ve.has(Nt.id)&&(Nt.id=G()),Ve.add(Nt.id),Nt)),N();const rt=new Set(p.value.map(Nt=>Nt.id)),Qe=j.layout&&typeof j.layout=="object"?B(j.layout,rt):null,wt=Qe?w(Qe):[],Qt=wt.length===p.value.length&&p.value.every(Nt=>wt.includes(Nt.id));u.value=Qe&&Qt?Qe:Te();const kt=typeof j.activeGroupId=="string"?j.activeGroupId:"",bn=p.value.find(Nt=>Nt.id===kt)||p.value[0];m.value=bn.id,n.value=bn.activeTabId}}else{const ue=p.value[0];ue.tabIds=t.value.map(Ee=>Ee.id),ue.activeTabId=j.active?((I=t.value.find(Ee=>Ee.path===j.active))==null?void 0:I.id)||ue.tabIds[0]||null:ue.tabIds[0]||null,n.value=ue.activeTabId,u.value={type:"leaf",groupId:ue.id}}}catch{}};function Me(I){const M=t.value.find(j=>j.fileId===I.id||j.path===I.path);if(M){const j=p.value.find(ue=>ue.id===m.value&&ue.tabIds.includes(M.id))||v(M.id);j?te(M.id,j.id):Y(M.id,m.value)}else{const j={id:`tab-${I.id}`,fileId:I.id,name:I.name,path:I.path,content:I.content||"",savedContent:I.content||"",isDirty:!1,language:I.name.endsWith(".py")?"python":"plaintext"};t.value.push(j),Y(j.id,m.value)}e.setActiveNavTab("explorer")}const de=(I,M)=>{if(M){te(I,M);return}const j=v(I);j?te(I,j.id):n.value=I},re=(I,M)=>{const j=p.value.find(Ee=>Ee.id===I);if(!j)return!1;const ue=j.tabIds.indexOf(M);return ue===-1?!1:(j.tabIds.splice(ue,1),j.activeTabId===M&&C(j,ue),!0)},K=(I,M)=>{const j=t.value.find(ue=>ue.id===I);j&&(j.isDirty?o.value={isOpen:!0,tabId:j.id,tabName:j.name,groupId:M||null}:U(I,M))},U=(I,M)=>{if(M){if(re(M,I),p.value.some(Ee=>Ee.tabIds.includes(I))||(t.value=t.value.filter(Ee=>Ee.id!==I),$i(I)),m.value===M){const Ee=p.value.find(Ve=>Ve.id===M);n.value=(Ee==null?void 0:Ee.activeTabId)??null}V();return}let j=null;for(const ue of p.value){const Ee=ue.tabIds.indexOf(I);Ee!==-1&&(ue.tabIds.splice(Ee,1),ue.activeTabId===I&&C(ue,Ee),!j&&ue.activeTabId&&(j=ue.activeTabId))}t.value=t.value.filter(ue=>ue.id!==I),$i(I),n.value===I&&(n.value=j),V()},se=async()=>{const I=o.value.tabId,M=o.value.groupId;o.value.isOpen=!1,I&&(await ct(I),a.value||U(I,M))},ke=()=>{o.value.tabId&&U(o.value.tabId,o.value.groupId),o.value.isOpen=!1},Ae=()=>{o.value.isOpen=!1},et=(I,M)=>{const j=t.value.find(ue=>ue.id===I);j&&(j.content=M,j.isDirty=j.content!==j.savedContent)},lt=async I=>{var j;I.savedContent=I.content,I.isDirty=!1;const M=e.findItemById(e.getWorkspaceItems(),I.fileId);if(M&&(M.content=I.content),e.getWorkspaceRoot()){const ue=Tt(e.getWorkspaceRoot(),I.path);M?await e.writeDiskFile(M,ue,I.content):_e.writeFile(ue,I.content).catch(()=>{})}e.showToast(Ne("toastFileSaved").replace("{name}",I.name)),(j=e.onDidSave)==null||j.call(e,I.path,I.content)},ct=async I=>{const M=t.value.find(ue=>ue.id===I);if(!M)return;const j=e.findItemById(e.getWorkspaceItems(),M.fileId);if(e.getWorkspaceRoot()&&(j==null?void 0:j.mtime)!==void 0){const ue=Tt(e.getWorkspaceRoot(),M.path);try{if(await _e.statMtime(ue)!==j.mtime){a.value={tabId:I,name:M.name};return}}catch{}}await lt(M)},P=async()=>{const I=a.value;if(a.value=null,!I)return;const M=t.value.find(j=>j.id===I.tabId);M&&await lt(M)},D=()=>{a.value=null},be=(I,M,j,ue=!1,Ee="after",Ve)=>{var bn;if(!p.value.find(Nt=>Nt.id===I))return;const Qe={id:G(),tabIds:[],activeTabId:null};p.value=[...p.value,Qe];let wt;if(j){if(ue){const Nt=Ve||((bn=p.value.find(Nn=>Nn.id!==Qe.id&&Nn.tabIds.includes(j)))==null?void 0:bn.id);wt=Nt?p.value.find(Nn=>Nn.id===Nt):void 0,wt&&re(wt.id,j)}Qe.tabIds=[j],Qe.activeTabId=j}const Qt={type:"leaf",groupId:I},kt={type:"leaf",groupId:Qe.id};u.value=E(u.value,I,{type:"split",id:`split-${k++}`,orientation:M,ratio:50,first:Ee==="before"?kt:Qt,second:Ee==="before"?Qt:kt}),m.value=Qe.id,n.value=Qe.activeTabId,ue&&wt&&wt.id!==Qe.id&&wt.tabIds.length===0&&p.value.length>1&&Z(wt.id)},X=I=>{var M;be(m.value,I,((M=z.value)==null?void 0:M.id)||null,!1)},_=(I,M,j,ue)=>{const Ee=p.value.find(Qe=>Qe.id===M);if(!Ee)return;if(ue===M||!ue&&Ee.tabIds.includes(I)){const Qe=Ee.tabIds.indexOf(I);if(Qe===-1)return;Ee.tabIds.splice(Qe,1);const wt=j===void 0?Ee.tabIds.length:Math.max(0,Math.min(j,Ee.tabIds.length));Ee.tabIds.splice(wt,0,I),Ee.activeTabId=I,m.value=Ee.id,n.value=I;return}const rt=(ue?p.value.find(Qe=>Qe.id===ue&&Qe.tabIds.includes(I)):void 0)||p.value.find(Qe=>Qe.id!==M&&Qe.tabIds.includes(I));if(rt&&re(rt.id,I),Ee.tabIds.includes(I)){if(j!==void 0){const Qe=Ee.tabIds.indexOf(I);Ee.tabIds.splice(Qe,1);const wt=Math.max(0,Math.min(j,Ee.tabIds.length));Ee.tabIds.splice(wt,0,I)}Ee.activeTabId=I,m.value=Ee.id,n.value=I,V();return}Y(I,M,j),V()},T=(I,M,j)=>{_(M,I,j,I)},R=I=>{Z(I)},F=(I,M)=>{const j=ee(u.value,I);if(!j)return;const ue=M==="start"?j.first:j.second,Ee=M==="start"?j.second:j.first,Ve=w(ue),rt=w(Ee);if(rt.length===0)return;const Qe=p.value.find(wt=>wt.id===rt[0]);if(Qe){for(const wt of Ve){const Qt=p.value.find(kt=>kt.id===wt);if(Qt)for(const kt of Qt.tabIds)Qe.tabIds.includes(kt)||Qe.tabIds.push(kt)}Qe.activeTabId||(Qe.activeTabId=Qe.tabIds[0]??null),p.value=p.value.filter(wt=>!Ve.includes(wt.id)),u.value=ae(u.value,I,Ee),Ve.includes(m.value)&&(m.value=Qe.id,n.value=Qe.activeTabId)}},Ie=()=>{const I=p.value[0];if(!I)return;const M=new Set,j=[];for(const Ee of p.value)for(const Ve of Ee.tabIds)M.has(Ve)||(M.add(Ve),j.push(Ve));const ue=n.value&&M.has(n.value)?n.value:j[0]??null;p.value=[{id:I.id,tabIds:j,activeTabId:ue}],u.value={type:"leaf",groupId:I.id},m.value=I.id,n.value=ue},Ce=I=>I.type==="leaf"?I:{...I,ratio:50,first:Ce(I.first),second:Ce(I.second)},Se=()=>{u.value=Ce(u.value)},Fe=I=>{var j;const M=t.value.find(ue=>ue.fileId===I);if(M){for(const ue of p.value){const Ee=ue.tabIds.indexOf(M.id);Ee!==-1&&(ue.tabIds.splice(Ee,1),ue.activeTabId===M.id&&C(ue,Ee))}t.value=t.value.filter(ue=>ue.id!==M.id),$i(M.id),n.value===M.id&&(n.value=((j=L.value)==null?void 0:j.activeTabId)??null),V()}},ze=()=>{t.value=[],$i(),n.value=null,p.value=[{id:"group-1",tabIds:[],activeTabId:null}],u.value={type:"leaf",groupId:"group-1"},m.value="group-1",y=2,k=1},Ge=(I,M)=>{const j=t.value.find(ue=>ue.fileId===I.id);j&&(j.name=M,j.path=I.path)},Lt=(I,M,j=!1)=>{const ue=t.value.find(Ee=>Ee.fileId===I.id||Ee.path===I.path);ue&&(!ue.isDirty||j)&&(ue.content=M,ue.savedContent=M,j&&(ue.isDirty=!1))};return qe(m,I=>{const M=p.value.find(j=>j.id===I);M&&(n.value=M.activeTabId)}),qe(t,Q,{deep:!0}),qe(p,Q,{deep:!0}),qe(u,Q,{deep:!0}),qe(m,Q),qe(n,Q),{openTabs:t,activeEditorTabId:n,sessionCursors:s,unsavedDialogState:o,conflictState:a,activeTabObject:z,groups:p,layout:u,activeGroupId:m,activeGroup:L,saveSession:Q,handleCursorChange:le,restoreSession:oe,openFileInTab:Me,handleSelectTab:de,handleCloseTab:K,forceCloseTab:U,handleUnsavedSave:se,handleUnsavedDontSave:ke,handleUnsavedCancel:Ae,handleContentChange:et,commitSave:lt,handleSaveTab:ct,handleConflictOverwrite:P,handleConflictCancel:D,closeTabForFileId:Fe,resetTabs:ze,renameTabForFile:Ge,refreshTabContent:Lt,findGroupOfTab:v,setActiveGroup:S,splitGroup:be,splitActiveGroup:X,moveTab:_,reorderTab:T,closeGroup:R,collapseSplit:F,detachGroupFromLayout:He,reattachGroupToLayout:je,resetLayout:Ie,resetSplitRatios:Se,setSplitRatio:(I,M)=>{u.value=Ke(u.value,I,M)}}}function xa(e){const t=[];for(const n of e){const s=n.replace(/\r\n/g,`
`).split(`
`);for(const o of s){const a=o.trim();a.length>0&&t.push(a)}}return t}function Ec(e,t){const n=xa(e);if(Array.isArray(t)){let a=[];for(const p of t){const u=Ec(e,p);if(u.passed)return{...u,mode:"multi-case"};a.length===0&&(a=u.expectedLines)}return{passed:!1,mode:"multi-case",expectedLines:a,actualLines:n}}if(typeof t=="object"){if(t.mode==="regex"){let u=!1;try{u=new RegExp(t.pattern,t.flags??"m").test(n.join(`
`))}catch{u=!1}return{passed:u,mode:"regex",expectedLines:[`/${t.pattern}/`],actualLines:n}}const a=xa([t.lines.join(`
`)]);let p=0;for(const u of n)p<a.length&&u===a[p]&&p++;return{passed:p===a.length,mode:"include",expectedLines:a,actualLines:n}}const s=xa([String(t)]);return{passed:n.length===s.length&&n.every((a,p)=>a===s[p]),mode:"exact",expectedLines:s,actualLines:n}}const wa="python_you_last_tutorial_topic",h3="python_you_quiz_focus_topic";function g3(e){const t=$(null),n=$(Re.getItem(wa)||"p1_home"),s=$(!1),o=$(null),a=$({isOpen:!1,expected:"",actual:""}),p=W(()=>{const S=a.value,C=S.expected.split(`
`),w=S.actual.split(`
`),E=Math.max(C.length,w.length);return Array.from({length:E},(ae,ee)=>({i:ee,expected:C[ee]||"",actual:w[ee]||"",diff:(C[ee]||"")!==(w[ee]||"")}))}),u=W(()=>{var S;return!!(t.value&&((S=e.getActiveTab())==null?void 0:S.name)==="tutorial_demo.py")}),m=W(()=>{var S;return u.value&&!((S=t.value)!=null&&S.isQuiz)}),y=S=>{n.value=S,Re.setItem(wa,S)},k=()=>{t.value=null},z=S=>{let C="",w="",E="",ae=!1,ee="",ce="",we="",me="";typeof S=="string"?C=S:S&&typeof S=="object"&&(C=S.code||"",w=S.topicId||"",E=S.topicTitle||"",ae=!!S.isQuiz,ee=S.questionId||"",ce=S.expectedOutput||"",we=S.question||"",me=S.hint||""),w&&(t.value={id:w,title:(E||Ne("correspondingTutorial"))+(ae?Ne("quizSuffix"):""),isQuiz:ae||void 0,questionId:ee||void 0,expectedOutput:ce||void 0,question:we||void 0,hint:me||void 0},n.value=w),ae&&ee?s.value=e.quizData.getResult(w,ee)==="pass":s.value=!1;const ie=ae&&ee?`${w}#${ee}`:`topic:${w}`,pe=o.value;return o.value=ie,{code:C,topicId:w,isQuiz:ae,questionId:ee,bufferKey:ie,prevBufferKey:pe}},L=S=>{e.setActiveNavTab("tutorial"),S?n.value=S:n.value=Re.getItem(wa)||"p1_home"},v=S=>{e.setActiveNavTab("tutorial"),S&&(n.value=S),dt(()=>{e.openQuizExternally(n.value)})},G=async()=>{const S=t.value;if(!(S!=null&&S.isQuiz)){e.showToast(Ne("toastNotQuizCode"));return}const C=e.getActiveTab();if(!C){e.showToast(Ne("toastOpenQuizCode"));return}const w=C.content||"",E=[],ae=await e.runCode(w,e.getWorkspaceItems(),ie=>{e.pushConsole(ie),ie.type==="stdout"&&E.push(ie.text)},e.getDemoMode());if(ae.busy){e.showToast(Ne("toastRunnerBusy"));return}if(!ae.success){if(ae.failureKind==="unsupportedSyntax"){e.showToast(Ne("toastDemoUnsupported"));return}e.showToast(Ne("toastRunError"));return}const{passed:ee,expectedLines:ce,actualLines:we}=Ec(E,S.expectedOutput||"");s.value=ee;const me=e.quizData.getResult(S.id,S.questionId||"")==="pass";e.quizData.setResult(S.id,S.questionId||"",ee||me?"pass":"fail"),ee?(e.quizData.syncCompletion(S.id),e.showToast(Ne("toastQuizPassed")),S.isQuiz&&S.questionId&&(Re.setItem(h3,S.id),window.setTimeout(()=>{t.value===S&&v(S.id)},1200))):(a.value={isOpen:!0,expected:ce.join(`
`),actual:we.join(`
`)},e.showToast(Ne("toastQuizFailed")))};return{activeTutorialSource:t,activeTutorialTopicId:n,activeQuizPassed:s,demoBufferKey:o,quizCompareDialog:a,quizCompareRows:p,isTutorialQuizMode:u,canReturnToTutorial:m,setTutorialTopicId:y,clearTutorialSource:k,beginTutorialLoad:z,handleReturnToTutorial:L,handleReturnToQuiz:v,handleQuizSubmit:G,handleCheckAnswerClick:()=>{const S=t.value;if(!S||!u.value)return;const C=S.questionId?e.quizData.getResult(S.id,S.questionId)==="pass":!1;s.value=C,C?(e.showToast(Ne("toastQuizPassed")),v(S.id)):G()},handleTutorialBtnClick:()=>{const S=t.value;!S||!m.value||L(S.id)}}}function v3(e){const t=$(null),n=(u,m)=>{var y;t.value={cmd:u,arg:m,seq:(((y=t.value)==null?void 0:y.seq)??0)+1}},s=$({canUndo:!1,canRedo:!1}),o=$({line:1,col:1});return{editorCommand:t,sendEditorCommand:n,editorUndoState:s,editorCursor:o,onEditorCursorChange:u=>{o.value={line:u.line,col:u.col},e.onCursorChange(u)},handleEditorCopyResult:u=>{e.showToast(Ne(u?"toastCopiedToClipboard":"toastSelectEditorText"))}}}const y3={key:0,id:"nav-rail"},b3=["selected"],_3=["selected"],x3=["selected"],w3=["selected"],k3=["data-tab","selected","onClick"],T3={slot:"icon",class:"material-symbols-rounded"},E3={slot:"selected-icon",class:"material-symbols-rounded-fill"},I3=["data-tab","onClick"],S3={slot:"icon",class:"material-symbols-rounded"},P3=["selected"],C3={key:0,class:"windows-title-bar","data-tauri-drag-region":""},$3={id:"fileMenu"},q3={id:"editMenu"},R3={id:"layoutMenu"},L3=["disabled"],A3=["disabled"],z3={size:"extra-small"},O3={for:"fileMenu"},N3={size:"extra-small"},D3={for:"editMenu"},M3={size:"extra-small"},F3={for:"layoutMenu"},W3={key:1,class:"title-bar-brand"},U3={class:"windows-controls"},j3=["title"],B3=["title"],H3={class:"material-symbols-rounded"},G3=["title"],V3={class:"app-layout-wrapper"},K3={key:0,class:"web-env-banner"},Q3={key:1,class:"editor-toolbar"},Y3={class:"toolbar-group"},J3=["title"],X3=["title"],Z3=["disabled","title"],eI=["disabled","title"],tI=["disabled","title"],nI={class:"toolbar-group"},iI=["disabled","title"],sI=["disabled","title"],oI=["disabled","title"],aI=["disabled","title"],rI=["disabled","title"],lI={key:0,class:"toolbar-group"},cI=["title","onClick"],uI={class:"material-symbols-rounded"},dI={class:"run-group"},pI=["title"],mI=["disabled","title"],fI={class:"toolbar-group toolbar-group-end"},hI=["disabled","title"],gI=["title"],vI={key:3,class:"main-workspace"},yI=["open"],bI={slot:"header",class:"m3e-dialog-title-row"},_I={class:"m3e-dialog-title"},xI={class:"m3e-dialog-desc"},wI={slot:"actions",class:"m3e-dialog-actions"},kI=["open"],TI={slot:"header",class:"m3e-dialog-title-row"},EI={class:"m3e-dialog-title"},II={class:"m3e-dialog-desc"},SI={slot:"actions",class:"m3e-dialog-actions"},PI=["open"],CI={slot:"header",class:"m3e-dialog-title-row"},$I={class:"m3e-dialog-title"},qI={class:"m3e-dialog-desc"},RI={slot:"actions",class:"m3e-dialog-actions"},LI=["open"],AI={slot:"header",class:"m3e-dialog-title-row"},zI={class:"material-symbols-rounded m3e-dialog-icon"},OI={class:"m3e-dialog-title"},NI={class:"m3e-dialog-desc"},DI={class:"m3e-dialog-desc"},MI={class:"m3e-dialog-desc"},FI={class:"m3e-dialog-desc"},WI={slot:"actions",class:"m3e-dialog-actions"},UI=["open"],jI={slot:"header",class:"m3e-dialog-title-row"},BI={class:"m3e-dialog-title"},HI={class:"interpreter-dialog-body"},GI={class:"interpreter-current-status"},VI={key:0,class:"interpreter-current-status"},KI=["selected"],QI=["selected"],YI={slot:"label"},JI=["value","selected"],XI={class:"interp-option"},ZI={key:0,class:"interp-path"},eS={key:2,class:"python-guide-card"},tS={class:"python-guide"},nS={slot:"supporting-text"},iS={class:"python-guide-actions"},sS=["disabled"],oS=["value","selected"],aS=["disabled"],rS={key:2,class:"python-guide-status"},lS={slot:"actions",class:"m3e-dialog-actions"},cS=["open"],uS={slot:"header",class:"m3e-dialog-title-row"},dS={class:"m3e-dialog-title"},pS={class:"quiz-compare-body"},mS={class:"quiz-compare-col"},fS={class:"quiz-compare-col-title"},hS={class:"quiz-compare-lines"},gS={class:"quiz-compare-ln"},vS={class:"quiz-compare-txt"},yS={class:"quiz-compare-col"},bS={class:"quiz-compare-col-title"},_S={class:"quiz-compare-lines"},xS={class:"quiz-compare-ln"},wS={class:"quiz-compare-txt"},kS={slot:"actions",class:"m3e-dialog-actions"},TS=["open"],ES={slot:"header",class:"m3e-dialog-title-row"},IS={class:"m3e-dialog-title"},SS={class:"help-dialog-body"},PS={class:"help-dialog-inner"},CS={class:"m3e-dialog-desc"},$S={slot:"actions",class:"m3e-dialog-actions"},qS=["open"],RS={slot:"header",class:"m3e-dialog-title-row"},LS={class:"m3e-dialog-title"},AS={class:"help-dialog-body"},zS={class:"help-dialog-inner"},OS={class:"help-section-title"},NS={class:"help-section-text"},DS={class:"help-section-title"},MS={class:"help-section-text"},FS={key:0},WS={class:"help-section-title"},US={class:"help-section-text"},jS={key:1},BS={class:"help-section-title"},HS={class:"help-section-text"},GS={class:"help-section-title"},VS={class:"help-section-text"},KS={class:"help-section-title"},QS={class:"help-section-text"},YS={slot:"actions",class:"m3e-dialog-actions"},Eo=170,Ti=18,vl="python_you_editor_tree_ratio",yl="python_you_editor_tutorial_ratio",Ms=400,bl="python_you_detached_groups",_l="python_you_detached_placements",Io="python-install",JS=vt({__name:"App",setup(e){const{t,tf:n}=It(),s=Oi({}),{editorCommand:o,sendEditorCommand:a,editorUndoState:p,editorCursor:u,onEditorCursorChange:m,handleEditorCopyResult:y}=v3({onCursorChange:c=>wt(c),showToast:ze}),k=$(null),z=$(null),L=$(null),v=$(!1);let G=null;const Y=async()=>{v.value=await kc()},te=async()=>{await Y2(),await Y()},S=()=>{const c=Re.getItem(vl);if(c===null||c==="")return Ti;const r=Number(c);return Number.isFinite(r)?Math.min(55,Math.max(0,r)):Ti},C=$(null),w=$(S()),E=$(w.value>0?w.value:Ti),ae=W(()=>w.value<=0),ee=()=>{Re.setItem(vl,String(w.value))},ce=c=>{var q;const r=(q=C.value)==null?void 0:q.closest(".resizable-pane"),x=(r==null?void 0:r.clientWidth)??0;return x>0?Math.max(0,c/100*x-4):0},we=c=>{w.value=c,c>0&&ce(c)>=Eo&&(E.value=c),ee()},me=(c,r)=>{c==="start"&&(r&&r>0&&r<=55&&(E.value=r),w.value=0,ee())},ie=()=>{var x;const c=(x=C.value)==null?void 0:x.closest(".resizable-pane"),r=(c==null?void 0:c.clientWidth)??0;return r>0?Math.min(55,(Eo+4.5)/r*100):Ti},pe=()=>{const c=E.value>0?E.value:Ti;w.value=ce(c)>=Eo?c:ie(),ee()},He=c=>{c==="start"&&pe()},je=()=>{ae.value&&pe(),dt(()=>{var c;return(c=k.value)==null?void 0:c.startCreateFile(null)})},Je=()=>{ae.value&&pe(),dt(()=>{var c;return(c=k.value)==null?void 0:c.startCreateFolder(null)})},Ke=$(75),Te=$(null);let Z=null,V=null;const Q=()=>{const c=Te.value;if(!c)return;const r=c.clientHeight;if(r<=0)return;const x=Math.max(0,r-8);Z===null&&(Z=Math.max(28,(100-Ke.value)/100*x));const q=Math.min(Z,x);Ke.value=Math.max(0,Math.min(100,(x-q)/r*100))},le=c=>{var x;Ke.value=c;const r=((x=Te.value)==null?void 0:x.clientHeight)||0;r>0&&(Z=Math.max(0,(100-c)/100*Math.max(0,r-8)))},N=()=>{const c=Te.value;c&&(V||(V=new ResizeObserver(Q)),V.disconnect(),V.observe(c),Q())},B=$({visible:!1,x:0,y:0,type:"editor",targetItem:null,tabTarget:null,tabGroupId:null,source:null}),oe=(c,r,x=null,q=null)=>{c.preventDefault(),c.stopPropagation(),lt(),B.value={visible:!0,x:c.clientX,y:c.clientY,type:r,targetItem:x,tabTarget:null,tabGroupId:null,source:q}},Me=c=>{const r=M.value.find(q=>q.id===c.tabId);if(!r)return;const x=_i(Ge.value,r.fileId);oe(c.event,"tab",x),B.value.tabTarget={tabId:r.id,groupId:c.groupId,name:r.name,path:r.path,isDirty:r.isDirty,isPython:r.name.endsWith(".py")}},de=c=>{Mt.value.some(r=>r.id===c.groupId)&&(oe(c.event,"tabbar"),B.value.tabGroupId=c.groupId)},re=async()=>{var r;const c=B.value.type;if(c==="terminal"){const q=(B.value.source==="repl"?Xn.value:Lt.value).map(xe=>xe.text).join(`
`).trim();if(!q){ze(t("toastNoTerminalOutput"));return}const ye=await ds(q);ze(t(ye?"toastCopiedTerminalInfo":"toastCopyFailed"));return}if(c==="tutorial"){const x=(((r=window.getSelection())==null?void 0:r.toString())||"").trim();if(!x){ze(t("toastSelectTutorialText"));return}const q=await ds(x);ze(t(q?"toastCopiedSelection":"toastCopyFailed"));return}a("copySelection")},K=()=>{B.value.visible=!1},U=async c=>{if(!tt.value){ze(t("toastOpenWorkspaceFirst"));return}const r=Tt(tt.value,c.path);try{c.isFolder?await Ta(r):await dr(r)}catch(x){ze(t("toastRevealFailed")+((x==null?void 0:x.message)||x))}},se=$(!1),ke=$(null),Ae=W(()=>{const c=ke.value;return c?c.isFolder?n("confirmDeleteFolderMsg",{name:c.name}):n("confirmDeleteMsg",{name:c.name}):""}),et=c=>{ke.value=c,se.value=!0},lt=()=>{let c=!1;return document.querySelectorAll("m3e-menu").forEach(r=>{var q;const x=r;x.matches(":popover-open")&&(c=!0,(q=x.hide)==null||q.call(x))}),c},ct=()=>{lt()&&setTimeout(()=>{const c=document.activeElement;c!=null&&c.closest(".terminal-pane")||(!c||c.tagName!=="INPUT"&&c.tagName!=="TEXTAREA")&&a("focus")},60)},P=c=>{const r=c.target;r&&(r.closest("m3e-menu, m3e-menu-trigger")||lt())},D=async()=>{var c;if(_e.available()){const r=await _e.pickFile();if(r)try{const x=await _e.readFile(r),q=r.split(/[\\/]/).pop()||"imported.py",ye={id:`file-${Date.now()}-${Math.random().toString(36).substring(2,7)}`,name:q,path:`/${q}`,isFolder:!1,content:x,parentId:null};Ge.value.push(ye),ze(t("toastImported")),kt(ye)}catch(x){ze(t("toastImportFailed")+((x==null?void 0:x.message)||x))}return}(c=z.value)==null||c.click()},be=async()=>{var c;if(_e.available()){const r=await _e.pickFolder();r&&await X(r);return}(c=L.value)==null||c.click()},X=async c=>{try{await _e.setWorkspaceRoot(c);const r=await _e.readDirectory(c);tt.value=c,nt.workspaceRoot=c,Ge.value=Ei(r),to(),Re.setItem("python_you_workspace_root",c),await ho();const x=qs(Ge.value,"/main.py");x&&(await bi(x),kt(x)),ze(t("toastWorkspaceOpened"))}catch(r){ze(t("toastWorkspaceOpenFailed")+((r==null?void 0:r.message)||r))}},_=c=>{const r=c.target.files;!r||r.length===0||Hc(r)},T=$(!0),R=$("loadingStart"),F=$("explorer"),Ie=$(0),Ce=W(()=>!_e.available());qe(()=>F.value,async c=>{c==="explorer"&&(await dt(),N())});const Se=$({themeMode:"dark",fontSize:15,tabSize:4,wordWrap:!0,autoSave:!0,showLineNumbers:!0,codeTheme:"github-dark",contrastLevel:"low",enableWheelZoom:!0,autoPairQuotes:!0,demoMode:!1,disableUpdateCheck:!1,detachedKeepLayout:!1,interpreter:"auto"}),Fe=W(()=>wc(Se.value.codeTheme,Se.value.themeMode));function ze(c,r,x){Vo(c,r,x)}const Ge=$([]),Lt=$([]),I=f3({getWorkspaceItems:()=>Ge.value,getWorkspaceRoot:()=>tt.value,findItemById:(c,r)=>_i(c,r),findFileByPath:(c,r)=>qs(c,r),findOrLoadFileByPath:(c,r,x)=>sa(c,r,x),ensureFileContent:(c,r)=>bi(c,r),writeDiskFile:(c,r,x)=>aa(c,r,x),showToast:c=>ze(c),setActiveNavTab:c=>{F.value=c},onDidSave:(c,r)=>{const x=M.value.find(q=>q.path===c);b(ts,{path:c,name:(x==null?void 0:x.name)||c.split("/").filter(Boolean).pop()||c,content:r,isDirty:!1})}}),{openTabs:M,activeEditorTabId:j,sessionCursors:ue,unsavedDialogState:Ee,conflictState:Ve,activeTabObject:rt,saveSession:Qe,handleCursorChange:wt,restoreSession:Qt,openFileInTab:kt,handleSelectTab:bn,handleCloseTab:Nt,forceCloseTab:Nn,handleUnsavedSave:Zs,handleUnsavedDontSave:eo,handleUnsavedCancel:Dn,handleContentChange:gs,handleSaveTab:Dt,handleConflictOverwrite:di,handleConflictCancel:Qn,closeTabForFileId:Yo,resetTabs:to,renameTabForFile:vs,refreshTabContent:ji,groups:Mt,layout:In,activeGroupId:jt,setActiveGroup:St,splitActiveGroup:Sn,splitGroup:Pn,moveTab:_n,closeGroup:Ft,setSplitRatio:Jo,collapseSplit:no,detachGroupFromLayout:pi,reattachGroupToLayout:ys,resetLayout:io,resetSplitRatios:so}=I,an=W(()=>s[jt.value]||null);qe(()=>Ut.jumpSeq,async()=>{var x,q;const c=Ut.jumpTabId;if(!c)return;const r=Mt.value.find(ye=>ye.tabIds.includes(c));r&&(r.id!==jt.value&&St(r.id),j.value!==c&&bn(c,r.id),await dt(),(q=(x=s[r.id])==null?void 0:x.jumpTo)==null||q.call(x,Ut.jumpLine,Ut.jumpCol))});const Cn=$("editor"),oo=()=>{Cn.value="terminal"},rn=$((()=>{const c=Re.getItem(yl);if(c===null||c==="")return 68;const r=Number(c);return Number.isFinite(r)?Math.min(100,Math.max(45,r)):68})()),Yn=$(rn.value>=100?68:rn.value),bs=W(()=>rn.value>=100),Bi=()=>{Re.setItem(yl,String(rn.value))},_s=c=>{var ye;const r=(ye=Te.value)==null?void 0:ye.closest(".resizable-pane"),x=(r==null?void 0:r.clientWidth)??0;if(x<=0)return Number.POSITIVE_INFINITY;const q=Math.max(0,c/100*x-4);return x-q-8},Xo=()=>{var x;const c=(x=Te.value)==null?void 0:x.closest(".resizable-pane"),r=(c==null?void 0:c.clientWidth)??0;return r>0?Math.min(99,Math.max(45,(r-Ms-8+4.5)/r*100)):68},Hi=c=>{rn.value=c,c<100&&_s(c)>=Ms&&(Yn.value=c),Bi()},Zo=()=>{rn.value<100&&_s(rn.value)>=Ms&&(Yn.value=rn.value),rn.value=100,Bi(),dt(()=>{N(),Q()})},Gi=()=>{if(un.value){ze(t("mobileTutorialOnly"));return}const c=Yn.value;rn.value=_s(c)>=Ms?c:Xo(),Bi(),F.value="explorer",dt(()=>{N(),Q()})},$n=c=>{c==="end"&&Gi()},xs=c=>{da(c),F.value="tutorial",dt(()=>{var r;return(r=pa.value)==null?void 0:r.openQuizExternally(c)})},ao=()=>{w.value=Ti,E.value=Ti,ee(),Ke.value=75,Z=null,dt(Q)},Vi=()=>{io(),ao()},qn=()=>{so(),ao()},ws=Be(),Ki=()=>{try{const c=window.sessionStorage.getItem(bl);return c?JSON.parse(c):[]}catch{return[]}},ks=()=>{try{const c=window.sessionStorage.getItem(_l);return c?JSON.parse(c):{}}catch{return{}}},Yt=$(Ki()),xn=$(ks()),Ts=()=>{try{window.sessionStorage.setItem(bl,JSON.stringify(Yt.value))}catch{}},Es=()=>{try{window.sessionStorage.setItem(_l,JSON.stringify(xn.value))}catch{}},Qi=c=>Yt.value.includes(c),ea=c=>{const r=Mt.value.find(q=>q.id===c);if(!r)return null;const x=r.tabIds.map(q=>M.value.find(ye=>ye.id===q)).filter(Boolean).map(q=>({...q}));return{groupId:c,tabs:x,activeTabId:r.activeTabId,cursors:{...ue.value}}},Yi=async c=>{if(!_e.available()){ze(t("detachUnsupportedWeb"));return}const r=Mt.value.find(at=>at.id===c);if(!r||Qi(c))return;Yt.value=Yt.value.filter(at=>Mt.value.some(qt=>qt.id===at)).concat(c),Ts();const x=Se.value.detachedKeepLayout===!0,q={...xn.value};if(x)delete q[c];else{const at=pi(c);at?q[c]=at:delete q[c]}if(xn.value=q,Es(),jt.value===c){const at=Mt.value.find(qt=>qt.id!==c);at&&(Cn.value="editor",St(at.id))}const ye=M.value.find(at=>at.id===r.activeTabId),xe=(ye==null?void 0:ye.name)||"Python You";if(!await m3(c,xe)){Yt.value=Yt.value.filter(qt=>qt!==c),Ts();const at=xn.value[c];if(at){ys(at);const qt={...xn.value};delete qt[c],xn.value=qt,Es()}ze(t("toastDetachWindowFailed"));return}ze(t("toastDetachedWindow"))},mi=(c,r=!0)=>{if(!Qi(c))return;const x=xn.value[c];if(x){ys(x);const q={...xn.value};delete q[c],xn.value=q,Es()}Yt.value=Yt.value.filter(q=>q!==c),Ts(),r&&To({type:"main:reattach",payload:{groupId:c}}),Cn.value="editor",St(c),ze(t("toastReattachedWindow"))},Is=new Set,ro=new Map,lo=c=>{var r,x,q,ye;if(!(!c||!c.type)){if(c.type==="detached:request"){const xe=(r=c.payload)==null?void 0:r.groupId;if(!xe||!c.source)return;const Xe=ea(xe);Xe&&To({type:"main:snapshot",target:c.source,payload:Xe});return}if(c.type==="detached:content"){const{groupId:xe,tabId:Xe,content:at}=c.payload||{};if(typeof xe!="string"||typeof Xe!="string"||typeof at!="string")return;const qt=Mt.value.find(J=>J.id===xe),xi=M.value.find(J=>J.id===Xe);if(!qt||!xi||!qt.tabIds.includes(Xe)||xi.content===at)return;Is.add(Xe),gs(Xe,at),window.setTimeout(()=>Is.delete(Xe),0);return}if(c.type==="detached:cursor"){(x=c.payload)!=null&&x.path&&wt(c.payload);return}if(c.type==="detached:select-tab"){const{groupId:xe,tabId:Xe}=c.payload||{},at=Mt.value.find(qt=>qt.id===xe);if(!at||!at.tabIds.includes(Xe))return;at.activeTabId=Xe,jt.value===xe&&(j.value=Xe);return}if(c.type==="detached:save-tab"){const xe=(q=c.payload)==null?void 0:q.tabId;typeof xe=="string"&&Dt(xe);return}if(c.type==="detached:close-tab"){const{groupId:xe,tabId:Xe}=c.payload||{};typeof xe=="string"&&typeof Xe=="string"&&Nn(Xe,xe);return}if(c.type==="detached:reattach"){const xe=(ye=c.payload)==null?void 0:ye.groupId;typeof xe=="string"&&mi(xe,!1)}}};qe(M,()=>{if(Yt.value.length!==0)for(const c of Yt.value){const r=Mt.value.find(x=>x.id===c);if(r)for(const x of r.tabIds){if(Is.has(x))continue;const q=M.value.find(xe=>xe.id===x);if(!q)continue;const ye=ro.get(x);ye&&ye.content===q.content&&ye.savedContent===q.savedContent&&ye.isDirty===q.isDirty||(ro.set(x,{content:q.content,savedContent:q.savedContent,isDirty:q.isDirty}),To({type:"main:content",payload:{groupId:c,tabId:x,content:q.content,savedContent:q.savedContent,isDirty:q.isDirty}}))}}},{deep:!0});const Jn=Oi({});qe(jt,c=>{p.value=Jn[c]||{canUndo:!1,canRedo:!1}});const Xn=$([]),tt=$(null),Ji=W(()=>{const c=ft.statusLabel.value;if(c&&c!=="Pyodide")return c;const r=nt.pyodideVersion.value;return r?n("enginePyodide",{version:r}):c}),Pt=W(()=>!_e.available()),fi=window.matchMedia("(max-width: 900px)"),co=$(fi.matches),un=W(()=>Pt.value&&co.value),Zt=()=>{co.value=fi.matches};qe(un,c=>{c&&(F.value="tutorial")},{immediate:!0}),qe(F,c=>{if(un.value&&c!=="tutorial"){F.value="tutorial";return}Pt.value&&(c==="console"||c==="packages")&&(F.value="explorer")});const Ss=W(()=>{var c;return!!((c=Vn.info)!=null&&c.hasUpdate)}),ta=()=>{F.value="settings",Ie.value++},Xi=W(()=>Jl()),hi=W(()=>{const c=F.value;if(!c.startsWith("plugin:"))return;const r=c.slice(6);return Xi.value.find(x=>`${x.pluginId}:${x.panel.id}`===r)});let Zn=null,gi;const na=async()=>{Zn||(Zn=document.createElement("style"),Zn.id="plugin-css",document.head.appendChild(Zn)),Zn.textContent=await em(),await nm()},ia=()=>{window.clearTimeout(gi),gi=window.setTimeout(()=>{na()},300)},en=c=>{const r=c.replace(/\\/g,"/").toLowerCase();return r==="@plugins"||r.startsWith("@plugins/")};let Zi;const ei=()=>{tt.value&&(window.clearTimeout(Zi),Zi=window.setTimeout(()=>{Ao()},500))};qe(Js,ia),qe(tt,async c=>{if(!c){Pp(null);return}await ha(),await Ao()},{immediate:!0}),qe(Xi,c=>{const r=F.value;if(!r.startsWith("plugin:"))return;const x=r.slice(6);c.some(q=>`${q.pluginId}:${q.panel.id}`===x)||(F.value="explorer")});const ti=W(()=>Xl()),wn=new Set,uo=()=>{const c=document.documentElement;for(const r of wn)c.style.removeProperty(r);wn.clear()};qe(()=>[Se.value.pluginThemeId,ti.value],([c,r])=>{if(uo(),!c)return;const x=r.find(ye=>`${ye.pluginId}:${ye.theme.id}`===c);if(!x)return;const q=document.documentElement;for(const[ye,xe]of Object.entries(x.theme.colors))!ye.startsWith("--")||typeof xe!="string"||(q.style.setProperty(ye,xe),wn.add(ye))},{immediate:!0,flush:"post"});const es=new Set,ts=new Set,vi=new Map,h=()=>{const c=rt.value;return c?{path:c.path,name:c.name,content:c.content,isDirty:c.isDirty}:null},b=(c,r)=>{for(const x of c)try{x(r)}catch(q){console.warn("[plugin] editor listener failed",q)}},O=()=>{if(!tt.value)throw new Error(t("toastOpenWorkspaceFirst"));return tt.value},A=c=>c.startsWith("/")?c:`/${c}`;Or({toast:(c,r)=>ze(c,r),confirm:async(c,r)=>window.confirm(r?`${r}

${c}`:c),executeAppCommand:async c=>{const r=fe.value.find(x=>x.id===c);return r?(await r.run(),!0):!1},editor:{getActiveFile:h,getText(c){var r,x;return c?((x=M.value.find(q=>q.path===c))==null?void 0:x.content)??null:((r=h())==null?void 0:r.content)??null},setText(c){j.value&&gs(j.value,c)},insertText(c){a("pluginInsertText",c)},replaceSelection(c){a("pluginReplaceSelection",c)},async openFile(c){if(!tt.value)return!1;const r=await sa(Ge.value,A(c),tt.value);return r?(kt(r),!0):!1},onDidChange:c=>(es.add(c),()=>es.delete(c)),onDidSave:c=>(ts.add(c),()=>ts.delete(c))},workspace:{async list(c){return(await _e.readDirectory(Tt(O(),A(c||"/")))).map(x=>({name:x.name,isFolder:x.isFolder}))},readFile(c){return _e.readFile(Tt(O(),A(c)))},writeFile(c,r){return _e.writeFile(Tt(O(),A(c)),r)},createFile(c,r){return _e.writeFile(Tt(O(),A(c)),r??"")},createDir(c){const r=A(c),x=r.slice(0,r.lastIndexOf("/"))||"/",q=r.split("/").filter(Boolean).pop()||"plugin-folder";return _e.createDir(Tt(O(),x),q).then(()=>{})},deletePath(c){return _e.deletePath(Tt(O(),A(c)))},renamePath(c,r){return _e.renamePath(Tt(O(),A(c)),r)},getRoot:()=>tt.value},applyTheme:c=>{Se.value.pluginThemeId=c||void 0},python:{async run(c){const r=[];return{success:(await nt.runCode(c,Ge.value,q=>{r.push({type:q.type,text:q.text}),Lt.value.push(q)},!!Se.value.demoMode)).success,outputs:r}}}}),qe(M,c=>{const r=new Set;for(const x of c){r.add(x.id);const q=vi.get(x.id);q!==void 0&&q!==x.content&&b(es,{path:x.path,name:x.name,content:x.content,isDirty:x.isDirty}),vi.set(x.id,x.content)}for(const x of vi.keys())r.has(x)||vi.delete(x)},{deep:!0});const ne=$(!1),fe=W(()=>[{id:"view.explorer",title:t("explorer"),group:t("commandGroupView"),icon:"code",run:()=>{F.value="explorer"}},{id:"view.tutorial",title:t("navTutorial"),group:t("commandGroupView"),icon:"school",run:()=>{F.value="tutorial"}},{id:"view.console",title:t("navConsole"),group:t("commandGroupView"),icon:"terminal",run:()=>{F.value="console"}},{id:"view.packages",title:t("navPackages"),group:t("commandGroupView"),icon:"package_2",run:()=>{F.value="packages"}},{id:"view.settings",title:t("navSettings"),group:t("commandGroupView"),icon:"settings",run:()=>{F.value="settings"}},{id:"file.new",title:t("newFile"),group:t("commandGroupFile"),icon:"note_add",keybinding:"Ctrl+N",run:()=>vo(null,"untitled.py")},{id:"file.newFolder",title:t("newFolder"),group:t("commandGroupFile"),icon:"create_new_folder",run:()=>yo(null,"new_folder")},{id:"file.open",title:t("openFile"),group:t("commandGroupFile"),icon:"file_open",run:()=>D()},{id:"file.openFolder",title:t("openFolder"),group:t("commandGroupFile"),icon:"folder_open",run:()=>be()},{id:"file.save",title:t("save"),group:t("commandGroupFile"),icon:"save",keybinding:"Ctrl+S",run:()=>{if(j.value)return Dt(j.value)}},{id:"editor.find",title:t("find"),group:t("commandGroupEditor"),icon:"search",keybinding:"Ctrl+F",run:()=>a("find")},{id:"editor.replace",title:t("replace"),group:t("commandGroupEditor"),icon:"find_replace",keybinding:"Ctrl+H",run:()=>a("replace")},{id:"editor.format",title:t("formatDoc"),group:t("commandGroupEditor"),icon:"bolt_boost",run:()=>{var c;return(c=an.value)==null?void 0:c.formatDocument()}},{id:"run.start",title:t("runCode"),group:t("commandGroupRun"),icon:"play_arrow",keybinding:"F5",run:()=>{var c;return(c=an.value)==null?void 0:c.runCode()}},{id:"run.stop",title:t("stopCode"),group:t("commandGroupRun"),icon:"stop",run:()=>{var c;return(c=an.value)==null?void 0:c.stopCode()}},..._e.available()?[{id:"plugin.reload",title:t("commandReloadPlugins"),group:t("commandGroupPlugin"),icon:"refresh",run:async()=>{const c=await Ao();ze(c.ok?c.skipped>0?n("pluginScannedWithSkipped",{count:c.count,skipped:c.skipped}):n("pluginScanned",{count:c.count}):n("pluginScanFailed",{error:c.error||""}))}}]:[]]),ve=W(()=>{var r;const c=new Map;for(const x of Xp()){const q=Hn.value.find(ye=>ye.pluginId===x.pluginId&&(ye.id===x.command.id||ye.id===`${x.pluginId}:${x.command.id}`));q&&c.set(q.id,{id:q.id,title:q.title,group:((r=Gp(x.pluginId))==null?void 0:r.manifest.name)||x.pluginId,icon:q.icon,keybinding:q.keybinding,run:q.run})}for(const x of Hn.value)c.has(x.id)||c.set(x.id,{id:x.id,title:x.title,group:x.pluginName,icon:x.icon,keybinding:x.keybinding,run:x.run});return[...c.values()]}),Pe=W(()=>{const c=[...fe.value,...ve.value];return Pt.value?c.filter(r=>r.id!=="view.console"&&r.id!=="view.packages"):c}),Oe=c=>{if((c.ctrlKey||c.metaKey)&&c.shiftKey&&c.key.toLowerCase()==="p"){c.preventDefault(),ne.value=!ne.value;return}if(!ne.value){if(F.value==="explorer"&&(c.ctrlKey||c.metaKey)&&c.code==="Backslash"){c.preventDefault(),Sn(c.shiftKey?"vertical":"horizontal");return}if(F.value==="explorer"&&c.altKey&&!c.ctrlKey&&!c.metaKey&&/^[1-9]$/.test(c.key)){const r=Mt.value[Number(c.key)-1];r&&(c.preventDefault(),St(r.id));return}for(const r of Hn.value)if(!(!r.keybinding||!U2(c,r.keybinding))){c.preventDefault(),os(r,n("pluginActivityShortcut",{name:r.title}),r.run);return}}},it=W(()=>Ri.value),De=W(()=>Ai.value),bt=W(()=>Li.value.map(({id:c,text:r,icon:x,tooltip:q,alignment:ye})=>({id:c,text:r,icon:x,tooltip:q,alignment:ye}))),Ct=W(()=>zi.value.filter(c=>c.types.includes(B.value.type)).map(c=>({id:c.id,title:c.title,icon:c.icon}))),Bt=c=>{const r=Ri.value.find(x=>x.id===c);r&&os(r,n("pluginActivityNav",{name:r.title}),r.run)},Ht=c=>{const r=Ai.value.find(x=>x.id===c);r&&os(r,n("pluginActivityToolbar",{name:r.title}),r.run)},kn=c=>{const r=Li.value.find(x=>x.id===c);r!=null&&r.run&&os(r,n("pluginActivityStatusBar",{id:c}),r.run)},Tn=c=>{const r=zi.value.find(x=>x.id===c);r&&os(r,n("pluginActivityContextMenu",{name:r.title}),()=>{var x;return r.run({type:B.value.type,path:(x=B.value.targetItem)==null?void 0:x.path})}),B.value.visible=!1},yi=async c=>{Se.value.interpreter=c,fn("apply-interpreter",t("statusApplyingInterpreter"));try{await ft.applyInterpreter(c)}finally{Gt("apply-interpreter")}},dn=$(!1),Rn=$(""),ni=async()=>{Rn.value="";const c=await _e.pickFile();if(c){fn("add-interpreter",t("statusAddingInterpreter"));try{const r=await ft.addInterpreter(c);await yi(r.id),ze(n("interpreterAdded",{label:r.label}))}catch(r){Rn.value=t("interpreterAddFailed")+((r==null?void 0:r.message)||r),ze(Rn.value)}finally{Gt("add-interpreter")}}},Mn=async c=>{await yi(c.target.value)},po=()=>{Os(!1),dn.value=!0},Ln=$("idle"),ii=$(null),Ja=$("");let Ps=null;const Ic=W(()=>_e.available()&&ft.versions.value.length===0),mo=$([]),Cs=$(""),Sc=async()=>{if(!(mo.value.length>0))try{mo.value=await _e.listPythonInstallers(),Cs.value=mo.value[0]||""}catch{}},Pc=c=>{Cs.value=String(c.target.value||"")};qe(dn,c=>{c&&Sc()});const Cc=W(()=>Ln.value==="downloading"?ii.value===null?t("pythonGuideDownloading"):n("pythonGuideDownloadingPercent",{percent:ii.value}):Ln.value==="installing"?t("pythonGuideInstalling"):t("pythonGuideDesc")),$c=async()=>{try{await _e.runPythonInstaller(Ja.value),Ln.value="installing"}catch(c){Ln.value="idle",ze(String((c==null?void 0:c.message)||c))}},qc=async()=>{if(Ln.value==="idle"){Ln.value="downloading",ii.value=null,fn(Io,t("pythonGuideDownloading"));try{Ps=await _e.onPythonDownloadProgress(c=>{const r=Math.min(100,Math.max(0,Math.round(c)));ii.value!==null&&r<ii.value||(ii.value=r,js(Io,{progress:r}))}),Ja.value=await _e.downloadPythonInstaller(Cs.value),Gt(Io,"done"),ze(t("pythonGuideDownloadedToast")),await $c()}catch(c){Gt(Io,"failed"),Ln.value="idle",ze(t("pythonGuideFailedToast")+((c==null?void 0:c.message)||c))}finally{Ps==null||Ps(),Ps=null}}},Rc=async()=>{await ft.applyInterpreter(Se.value.interpreter);const c=ft.versions.value.length;ze(c>0?n("pythonGuideDetected",{count:c}):t("pythonGuideStillMissing"))},sa=async(c,r,x)=>{for(const q of c){if(q.path===r&&!q.isFolder)return q;if(q.isFolder&&(r.startsWith(q.path+"/")||r.startsWith(q.path+"\\"))){if(q.children===void 0)try{const xe=await _e.readDirectory(Tt(x,q.path));q.children=Ei(xe,q.id,q.path)}catch{q.children=[]}const ye=await sa(q.children||[],r,x);if(ye)return ye}}return null};Kt(async()=>{_e.available()&&(fn("detect-python",t("statusDetectingPython")),ft.detect().finally(()=>{Gt("detect-python")})),nt.onEngineLoading=xe=>{xe?fn("load-pyodide",t("statusLoadingPyodide")):Gt("load-pyodide")},Se.value.demoMode||nt.warmUpPyodide(),ft.onNotice=xe=>ze(xe);const c=()=>{const xe=Re.getItem("python_you_workspace");if(xe)try{Ge.value=JSON.parse(xe);return}catch{}Ge.value=Ru},r=Re.getItem("python_you_workspace_root");if(_e.available()){let xe=!1;if(r)try{await _e.setWorkspaceRoot(r),R.value="loadingEnsuringPluginDir",await ha(),R.value="loadingScanningWorkspace";const Xe=await _e.readDirectory(r);tt.value=r,nt.workspaceRoot=r,Ge.value=Ei(Xe),Re.setItem("python_you_workspace_root",r),await ho(),xe=!0}catch{}if(!xe)try{R.value="loadingCreatingWorkspace";const Xe=await _e.ensureDefaultWorkspace();await _e.setWorkspaceRoot(Xe),R.value="loadingEnsuringPluginDir",await ha(),R.value="loadingScanningWorkspace";const at=await _e.readDirectory(Xe);tt.value=Xe,nt.workspaceRoot=Xe,Ge.value=Ei(at),Re.setItem("python_you_workspace_root",Xe),await ho()}catch{c()}}else R.value="loadingCreatingVirtualWorkspace",c(),await new Promise(xe=>setTimeout(xe,16));const x=Re.getItem("python_you_config");if(x)try{Se.value={...Se.value,...JSON.parse(x)}}catch{}Se.value.fontSize=Math.min(24,Math.max(12,Number(Se.value.fontSize)||15)),!_e.available()&&Se.value.interpreter!=="pyodide"&&(Se.value.interpreter="pyodide");const q=qs(Ge.value,"/main.py");q&&(await bi(q),kt(q)),R.value="loadingRestoringSession",await Qt(),fo(),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",fo),Zt(),fi.addEventListener("change",Zt),window.addEventListener("beforeunload",Qe),T.value=!1,To({type:"main:ready",source:ws}),Re.getItem("python_you_welcome_shown")||(ns.value=!0,Re.setItem("python_you_welcome_shown","1")),ft.applyInterpreter(Se.value.interpreter),_e.available()&&!Se.value.disableUpdateCheck&&xw()}),qe(Ge,c=>{tt.value||Re.setItem("python_you_workspace",JSON.stringify(c))},{deep:!0}),qe(Se,c=>{Re.setItem("python_you_config",JSON.stringify(c)),fo()},{deep:!0});const Xa=c=>{const r=Se.value.fontSize||15;Se.value.fontSize=Math.min(24,Math.max(12,r+c))},Lc=async c=>{await tr(c.file),window.setTimeout(()=>a("reveal",c.line),60)},ns=$(!1),Ac=()=>{ns.value=!1,F.value="tutorial"},$s=$(!1),oa=$(!1),fo=()=>{const c=window.document.documentElement,r=Se.value.themeMode==="dark"||Se.value.themeMode==="system"&&window.matchMedia("(prefers-color-scheme: dark)").matches;oa.value=r,r?c.classList.add("dark"):c.classList.remove("dark"),c.dataset.contrast=Se.value.contrastLevel||"low"},zc=()=>{Se.value.themeMode=oa.value?"light":"dark",fo()};function qs(c,r){for(const x of c){if(x.path===r&&!x.isFolder)return x;if(x.isFolder&&x.children){const q=qs(x.children,r);if(q)return q}}return null}const aa=async(c,r,x)=>{try{await _e.writeFile(r,x),c.mtime=await _e.statMtime(r),Rs(),en(c.path)&&ei()}catch{}},bi=async(c,r=!1)=>{if(!(!tt.value||c.isFolder)&&!(!r&&c.content&&c.content.length>0))try{const x=Tt(tt.value,c.path),q=await _e.readFile(x);c.content=q;try{c.mtime=await _e.statMtime(x)}catch{}ji(c,q)}catch{}};let pn=null,ra=!1;const Oc=()=>{pn==null||pn.stop(),pn=null},ho=async()=>{if(Oc(),!tt.value)return;const c=new l3(r=>{Mc(r)});pn=c,await c.prime(),c.start()},Rs=()=>{pn==null||pn.prime()},Nc=async()=>{if(!tt.value){ze(t("workspaceRefreshVirtual"));return}pn||await ho(),await(pn==null?void 0:pn.checkNow())},go=c=>{c.sort((r,x)=>r.isFolder!==x.isFolder?r.isFolder?-1:1:r.name.toLowerCase().localeCompare(x.name.toLowerCase()))},Za=(c,r)=>{for(const x of c)if(x.isFolder){if(x.path===r)return x;if(x.children){const q=Za(x.children,r);if(q)return q}}return null},er=(c,r)=>{const x=c.findIndex(q=>q.path===r);if(x>=0)return c.splice(x,1),!0;for(const q of c)if(q.isFolder&&q.children&&er(q.children,r))return!0;return!1},Dc=c=>{const r=c.path.split("/").filter(Boolean).pop()||c.path,x=c.path.slice(0,c.path.lastIndexOf("/")),q={id:Pl(c.path),name:r,path:c.path,isFolder:c.isFolder,parentId:null,isOpen:!1};if(c.isFolder?q.children=[]:q.mtime=c.mtime,!x||x==="/"){Ge.value.push(q),go(Ge.value);return}const ye=Za(Ge.value,x);!ye||!Array.isArray(ye.children)||(q.parentId=ye.id,ye.children.push(q),go(ye.children))},Mc=async c=>{if(!ra){ra=!0;try{[...c.added.map(xe=>xe.path),...c.removed,...c.modified].some(en)&&ei();const x=c.added.filter(xe=>!en(xe.path)),q=c.removed.filter(xe=>!en(xe)),ye=c.modified.filter(xe=>!en(xe));_p({added:x.map(xe=>xe.path),removed:q,modified:ye});for(const xe of q)er(Ge.value,xe);for(const xe of x)Dc(xe);for(const xe of q){const Xe=M.value.find(at=>at.path===xe);Xe&&!Xe.isDirty&&Nn(Xe.id)}for(const xe of ye){const Xe=qs(Ge.value,xe);Xe&&M.value.some(at=>at.fileId===Xe.id)&&await bi(Xe,!0)}}finally{ra=!1}}},tr=async c=>{Qc(),await bi(c,!0),kt(c)},Fc=async c=>{if(c.isFolder&&!c.isOpen&&tt.value&&c.children===void 0)try{const r=await _e.readDirectory(Tt(tt.value,c.path));c.children=Ei(r,c.id,c.path)}catch{c.children=[]}c.isOpen=!c.isOpen},vo=(c,r)=>{const x={id:`file-${Date.now()}-${Math.random().toString(36).substring(2,7)}`,name:r,path:c?`${Ls(c)}/${r}`:`/${r}`,isFolder:!1,content:`# ${r}

def main():
    print("Hello from ${r}!")

if __name__ == "__main__":
    main()
`,parentId:c};if(c){const q=_i(Ge.value,c);q&&q.isFolder&&(q.children||(q.children=[]),q.children.push(x),q.isOpen=!0)}else Ge.value.push(x);if(tt.value){const q=c?Tt(tt.value,Ls(c)):tt.value;aa(x,Tt(q,`/${r}`),x.content||"")}kt(x)},yo=(c,r)=>{const x={id:`folder-${Date.now()}-${Math.random().toString(36).substring(2,7)}`,name:r,path:c?`${Ls(c)}/${r}`:`/${r}`,isFolder:!0,parentId:c,isOpen:!0,children:[]};if(c){const q=_i(Ge.value,c);q&&q.isFolder&&(q.children||(q.children=[]),q.children.push(x),q.isOpen=!0)}else Ge.value.push(x);if(tt.value){const q=c?Tt(tt.value,Ls(c)):tt.value;_e.createDir(q,r).then(()=>{Rs(),en(x.path)&&ei()}).catch(()=>{})}},Wc=(c,r)=>{const x=c.path;c.name=r,c.path=c.parentId?`${Ls(c.parentId)}/${r}`:`/${r}`,c.isFolder&&c.children&&ca(c,x,c.path),vs(c,r),tt.value&&_e.renamePath(Tt(tt.value,x),r).then(()=>{Rs(),(en(x)||en(c.path))&&ei()}).catch(()=>{})},Uc=()=>{if(ke.value){const c=ke.value;if(tt.value){const r=c.path;_e.deletePath(Tt(tt.value,r)).then(()=>{Rs(),en(r)&&ei()}).catch(()=>{})}la(Ge.value,c.id),Yo(c.id),nt.syncFileSystem(Ge.value)}se.value=!1,ke.value=null},jc=async c=>{await bi(c,!0),kt(c),F.value="explorer",Lt.value.push({id:Be(),type:"system",text:n("infoExtractingFile",{name:c.name}),timestamp:new Date().toLocaleTimeString()}),(await nt.runCode(c.content||"",Ge.value,x=>{Lt.value.push(x)},Se.value.demoMode)).busy&&ze(t("toastRunnerBusy"))},Bc=async c=>{await bi(c,!0);const r=c.content||"";if(_e.available())try{const xe=await _e.exportFile(c.name,r);ze(n("toastExportedPath",{name:c.name,path:xe}),t("openFolder"),()=>{dr(xe).catch(()=>Ta(xe.substring(0,Math.max(xe.lastIndexOf("/"),xe.lastIndexOf("\\")))))});return}catch(xe){ze(t("toastExportFailed")+((xe==null?void 0:xe.message)||xe))}const x=new Blob([r],{type:"text/plain;charset=utf-8"}),q=URL.createObjectURL(x),ye=document.createElement("a");ye.href=q,ye.download=c.name,document.body.appendChild(ye),ye.click(),document.body.removeChild(ye),URL.revokeObjectURL(q),ze(t("toastExportedBrowser"))},Hc=async c=>{for(let r=0;r<c.length;r++){const x=c[r],q=await x.text(),ye={id:`file-${Date.now()}-${r}`,name:x.name,path:`/${x.name}`,isFolder:!1,content:q,parentId:null};Ge.value.push(ye)}ze(t("toastImported"))};function _i(c,r){for(const x of c){if(x.id===r)return x;if(x.isFolder&&x.children){const q=_i(x.children,r);if(q)return q}}return null}function Ls(c){const r=_i(Ge.value,c);return r?r.path:""}function la(c,r){const x=c.findIndex(q=>q.id===r);if(x!==-1)return c.splice(x,1),!0;for(const q of c)if(q.isFolder&&q.children&&la(q.children,r))return!0;return!1}function ca(c,r,x){if(c.children)for(const q of c.children)q.path=q.path.replace(r,x),q.isFolder&&ca(q,r,x)}function nr(c,r){return c.children?c.children.some(x=>x.id===r||nr(x,r)):!1}function ir(c){var x;const r=M.value.find(q=>q.fileId===c.id);r&&(r.path=c.path,r.name=c.name),(x=c.children)==null||x.forEach(ir)}const Gc=async(c,r)=>{if(c.parentId===r)return;const x=r?_i(Ge.value,r):null;if(r&&(!x||!x.isFolder)||x&&(x.id===c.id||c.isFolder&&nr(c,x.id)))return;if(x&&x.children===void 0&&(x.children=[],tt.value))try{const xe=await _e.readDirectory(Tt(tt.value,x.path));x.children=Ei(xe,x.id,x.path)}catch{}if((x?x.children??[]:Ge.value).some(xe=>xe.id!==c.id&&xe.name.toLowerCase()===c.name.toLowerCase())){ze(t("moveNameConflict"));return}const ye=c.path;if(la(Ge.value,c.id)){if(c.parentId=x?x.id:null,c.path=x?`${x.path}/${c.name}`:`/${c.name}`,ca(c,ye,c.path),x?(x.children||(x.children=[]),x.children.push(c),x.isOpen=!0,go(x.children)):(Ge.value.push(c),go(Ge.value)),ir(c),tt.value){const xe=x?Tt(tt.value,x.path):tt.value;_e.movePath(Tt(tt.value,ye),xe).then(()=>{Rs(),(en(ye)||en(c.path))&&ei()}).catch(()=>{})}nt.syncFileSystem(Ge.value)}},Vc=g3({getActiveTab:()=>rt.value,runCode:(c,r,x,q)=>nt.runCode(c,r,x,q),getWorkspaceItems:()=>Ge.value,getDemoMode:()=>Se.value.demoMode,pushConsole:c=>{Lt.value.push(c)},showToast:ze,setActiveNavTab:c=>{F.value=c},openQuizExternally:c=>{var r;(r=pa.value)==null||r.openQuizExternally(c)},quizData:{getResult:(c,r)=>Pi(c,r),setResult:(c,r,x)=>fc(c,r,x),syncCompletion:c=>Aa(c)}}),{activeTutorialTopicId:sr,activeTutorialSource:ua,activeQuizPassed:Kc,quizCompareDialog:bo,quizCompareRows:or,setTutorialTopicId:da,clearTutorialSource:Qc,beginTutorialLoad:Yc,handleCheckAnswerClick:Jc}=Vc,ar=()=>{const c=ua.value,r=rt.value;!(c!=null&&c.isQuiz)||!c.questionId||!r||r.name!=="tutorial_demo.py"||_a(c.id,c.questionId,r.content||"")};let _o=null;qe(()=>{var c;return(c=rt.value)==null?void 0:c.content},c=>{var x;const r=ua.value;!(r!=null&&r.isQuiz)||!r.questionId||((x=rt.value)==null?void 0:x.name)!=="tutorial_demo.py"||(_o!==null&&window.clearTimeout(_o),_o=window.setTimeout(()=>{_a(r.id,r.questionId||"",c||""),_o=null},400))});const xo=W(()=>{var xe,Xe;const c=ua.value;if(!(c!=null&&c.isQuiz)||!c.question||!c.questionId||((xe=rt.value)==null?void 0:xe.name)!=="tutorial_demo.py")return null;const r=((Xe=ci(c.id))==null?void 0:Xe.questions)||[],x=r.filter(at=>at.type==="code"),q=x.findIndex(at=>at.id===c.questionId),ye=q>=0?x[q]:null;return{topicId:c.id,topicTitle:c.title.replace(t("quizSuffix"),""),questionId:c.questionId,questionNumber:q>=0?r.length-x.length+q+1:void 0,question:c.question,hint:c.hint,starterCode:(ye==null?void 0:ye.type)==="code"?ye.starterCode:void 0,expectedOutput:c.expectedOutput,passed:Kc.value}}),Xc=()=>{ar(),Jc()},Zc=()=>{xo.value&&(Re.setItem("python_you_quiz_focus_topic",xo.value.topicId),xs(xo.value.topicId))},rr=c=>{if(un.value){ze(t("mobileTutorialOnly"));return}const r=typeof c=="string"?null:c,x=!!(r!=null&&r.isQuiz);ar();let q=Ge.value.find(ln=>ln.name==="tutorial_demo.py");const ye=M.value.find(ln=>q&&(ln.fileId===q.id||ln.path===q.path)||ln.path==="/tutorial_demo.py");if(!x){const ln=((ye==null?void 0:ye.content)??(q==null?void 0:q.content)??"").trim(),ss=(typeof c=="string"?c:c.code).trim();if(ln&&ln!==ss&&!window.confirm(t("confirmOverwriteDemo")))return}const{code:xe,topicId:Xe,isQuiz:at,questionId:qt,bufferKey:xi,prevBufferKey:J}=Yc(c);let Ye=null;if(ye){const ln=Mt.value.find(ss=>ss.id===jt.value);if(ln!=null&&ln.tabIds.includes(ye.id))Ye={tabId:ye.id,groupId:ln.id};else{const ss=Mt.value.find(uu=>uu.activeTabId===ye.id);if(!ss)return;Ye={tabId:ye.id,groupId:ss.id}}}const zs=at&&!!qt&&!!ye&&J===xi,is=(at&&qt?X1(Xe,qt):"")||xe;q||(q={id:"tutorial_demo_"+Date.now(),name:"tutorial_demo.py",path:"/tutorial_demo.py",isFolder:!1,content:is},Ge.value.push(q)),zs||(q.content=is,tt.value&&aa(q,Tt(tt.value,"/tutorial_demo.py"),is),ye&&ji(q,is,!0)),at&&qt&&_a(Xe,qt,zs&&(ye==null?void 0:ye.content)||is),F.value="explorer",Ye?bn(Ye.tabId,Ye.groupId):kt(q),x&&bs.value&&Gi(),ze(t(zs?"toastTutorialCodeKept":"toastTutorialCodeLoaded"))},pa=$(null),lr=W(()=>{var c;return!!((c=rt.value)!=null&&c.name.endsWith(".py"))});let Fn=null;const eu=c=>{for(const r of c)if(r instanceof HTMLElement){const x=getComputedStyle(r);if((x.overflowY==="auto"||x.overflowY==="scroll")&&(r.scrollHeight>r.clientHeight+1||r.scrollWidth>r.clientWidth+1)){const ye=r.getRootNode();return ye instanceof ShadowRoot&&ye.host instanceof HTMLElement?ye.host:r}}return null},tu=c=>{const r=eu(c.composedPath());r!==Fn&&(Fn==null||Fn.classList.remove("scroll-hover"),Fn=r,r==null||r.classList.add("scroll-hover"))},nu=()=>{Fn==null||Fn.classList.remove("scroll-hover"),Fn=null},iu=(c,r)=>{r&&(s[c]=r)},su=c=>{delete s[c]},ou=(c,r)=>{Jn[c]=r,c===jt.value&&(p.value=r)},au=c=>{const{tabId:r,fromGroupId:x,target:q}=c;if(q.kind==="tab"){_n(r,q.groupId,q.index,x);return}if(q.edge==="center"){x!==q.groupId&&_n(r,q.groupId,void 0,x);return}const ye=q.edge==="left"||q.edge==="right"?"horizontal":"vertical",xe=q.edge==="left"||q.edge==="top"?"before":"after";Pn(q.groupId,ye,r,!0,xe,x)},ru=c=>{const r=B.value.tabTarget;r&&Pn(r.groupId,c,r.tabId,!1,"after")},lu=c=>{const r=B.value.tabGroupId;if(!r)return;const x=Mt.value.find(q=>q.id===r);Pn(r,c,(x==null?void 0:x.activeTabId)||null,!1,"after")},cu=Oi({openTabs:M,groups:Mt,layout:In,activeGroupId:jt,detachedGroupIds:Yt,focusedArea:Cn,config:Se,codeTheme:Fe,workspaceItems:Ge,sessionCursors:ue,editorCommand:o,actions:{registerEditor:iu,unregisterEditor:su,setActiveGroup:c=>{Cn.value="editor",St(c)},selectTab:(c,r)=>bn(r,c),closeTab:(c,r)=>Nt(c,r),contentChange:gs,saveTab:Dt,cursorChange:m,addConsoleOutput:c=>Lt.value.push(c),contextmenuEditor:c=>oe(c,"editor"),contextmenuTab:Me,contextmenuTabBar:de,jumpToFile:Lc,showToast:ze,undoState:ou,copyResult:y,dropTab:au,setRatio:Jo,collapseSplit:no,splitActive:Sn,splitGroupAt:(c,r,x="after")=>{const q=Mt.value.find(ye=>ye.id===c);Pn(c,r,(q==null?void 0:q.activeTabId)||null,!1,x)},detachGroup:Yi,reattachGroup:mi,closeGroup:Ft}});vu("editorCtx",cu);const cr=c=>{const r=c.target;r!=null&&r.closest(".terminal-pane")?Cn.value="terminal":r!=null&&r.closest(".editor-group-wrap")&&(Cn.value="editor")};let As=null;return Kt(async()=>{document.addEventListener("contextmenu",c=>{c.preventDefault()}),document.addEventListener("focusin",cr,!0),document.addEventListener("mousedown",P,!0),document.addEventListener("mouseover",tu),document.addEventListener("mouseleave",nu),document.addEventListener("keydown",Oe),As=await u3(lo),await Y(),G=await J2(c=>{v.value=c}),F.value==="explorer"&&dt(N)}),yn(()=>{As==null||As(),As=null,G==null||G(),G=null,fi.removeEventListener("change",Zt),document.removeEventListener("focusin",cr,!0),document.removeEventListener("keydown",Oe),V==null||V.disconnect(),V=null,Or(null)}),(c,r)=>{var x,q,ye,xe,Xe,at,qt,xi;return f(),g("div",{class:$e(["app-container",{"is-mobile-tutorial":un.value}])},[un.value?H("",!0):(f(),g("m3e-nav-rail",y3,[i("m3e-nav-item",{"data-tab":"explorer",selected:F.value==="explorer",onClick:r[0]||(r[0]=J=>F.value="explorer")},[r[92]||(r[92]=i("span",{slot:"icon",class:"material-symbols-rounded"},"code",-1)),r[93]||(r[93]=i("span",{slot:"selected-icon",class:"material-symbols-rounded-fill"},"code",-1)),ge(" "+d(l(t)("explorer")),1)],8,b3),i("m3e-nav-item",{"data-tab":"tutorial",selected:F.value==="tutorial",onClick:r[1]||(r[1]=J=>F.value="tutorial")},[r[94]||(r[94]=i("span",{slot:"icon",class:"material-symbols-rounded"},"school",-1)),r[95]||(r[95]=i("span",{slot:"selected-icon",class:"material-symbols-rounded-fill"},"school",-1)),ge(" "+d(l(t)("navTutorial")),1)],8,_3),Pt.value?H("",!0):(f(),g("m3e-nav-item",{key:0,"data-tab":"console",selected:F.value==="console",onClick:r[2]||(r[2]=J=>F.value="console")},[r[96]||(r[96]=i("span",{slot:"icon",class:"material-symbols-rounded"},"terminal",-1)),r[97]||(r[97]=i("span",{slot:"selected-icon",class:"material-symbols-rounded-fill"},"terminal",-1)),ge(" "+d(l(t)("navConsole")),1)],8,x3)),Pt.value?H("",!0):(f(),g("m3e-nav-item",{key:1,"data-tab":"packages",selected:F.value==="packages",onClick:r[3]||(r[3]=J=>F.value="packages")},[r[98]||(r[98]=i("span",{slot:"icon",class:"material-symbols-rounded"},"package_2",-1)),r[99]||(r[99]=i("span",{slot:"selected-icon",class:"material-symbols-rounded-fill"},"package_2",-1)),ge(" "+d(l(t)("navPackages")),1)],8,w3)),(f(!0),g(he,null,Le(Xi.value,J=>(f(),g("m3e-nav-item",{key:`plugin-nav-${J.pluginId}-${J.panel.id}`,"data-tab":`plugin:${J.pluginId}:${J.panel.id}`,selected:F.value===`plugin:${J.pluginId}:${J.panel.id}`,onClick:Ye=>F.value=`plugin:${J.pluginId}:${J.panel.id}`},[i("span",T3,d(J.panel.icon||"extension"),1),i("span",E3,d(J.panel.icon||"extension"),1),ge(" "+d(J.panel.title),1)],8,k3))),128)),(f(!0),g(he,null,Le(it.value,J=>(f(),g("m3e-nav-item",{key:`plugin-action-nav-${J.id}`,"data-tab":J.id,onClick:Ye=>Bt(J.id)},[i("span",S3,d(J.icon||"extension"),1),ge(" "+d(J.title),1)],8,I3))),128)),i("m3e-nav-item",{class:"nav-rail-settings","data-tab":"settings",selected:F.value==="settings",onClick:r[4]||(r[4]=J=>F.value="settings")},[r[100]||(r[100]=i("span",{slot:"icon",class:"material-symbols-rounded"},"settings",-1)),r[101]||(r[101]=i("span",{slot:"selected-icon",class:"material-symbols-rounded-fill"},"settings",-1)),ge(" "+d(l(t)("navSettings")),1)],8,P3)])),i("div",{class:"app-main-column",onClick:ct},[un.value?H("",!0):(f(),g("div",C3,[F.value==="explorer"?(f(),g("div",{key:0,class:"app-top-menu-bar",onClick:r[18]||(r[18]=st(()=>{},["stop"]))},[i("m3e-menu",$3,[i("m3e-menu-item",{onClick:r[5]||(r[5]=J=>vo(null,"untitled.py"))},[r[102]||(r[102]=i("span",{slot:"icon",class:"material-symbols-rounded"},"note_add",-1)),ge(" "+d(l(t)("newFile")),1)]),i("m3e-menu-item",{onClick:r[6]||(r[6]=J=>yo(null,"new_folder"))},[r[103]||(r[103]=i("span",{slot:"icon",class:"material-symbols-rounded"},"create_new_folder",-1)),ge(" "+d(l(t)("newFolder")),1)]),r[108]||(r[108]=i("m3e-divider",null,null,-1)),i("m3e-menu-item",{onClick:D},[r[104]||(r[104]=i("span",{slot:"icon",class:"material-symbols-rounded"},"file_open",-1)),ge(" "+d(l(t)("openFile")),1)]),i("m3e-menu-item",{onClick:be},[r[105]||(r[105]=i("span",{slot:"icon",class:"material-symbols-rounded"},"folder_open",-1)),ge(" "+d(l(t)("openFolder")),1)]),r[109]||(r[109]=i("m3e-divider",null,null,-1)),i("m3e-menu-item",{onClick:r[7]||(r[7]=J=>l(j)&&l(Dt)(l(j)))},[r[106]||(r[106]=i("span",{slot:"icon",class:"material-symbols-rounded"},"save",-1)),ge(" "+d(l(t)("save")),1)]),Ce.value?(f(),g("m3e-menu-item",{key:0,onClick:r[8]||(r[8]=J=>l(rt)&&Bc(l(rt)))},[r[107]||(r[107]=i("span",{slot:"icon",class:"material-symbols-rounded"},"download",-1)),ge(" "+d(l(t)("downloadFile")),1)])):H("",!0)]),i("m3e-menu",q3,[i("m3e-menu-item",{onClick:r[9]||(r[9]=J=>l(a)("copy"))},[r[110]||(r[110]=i("span",{slot:"icon",class:"material-symbols-rounded"},"content_copy",-1)),ge(" "+d(l(t)("copy")),1)]),i("m3e-menu-item",{onClick:r[10]||(r[10]=J=>l(a)("cut"))},[r[111]||(r[111]=i("span",{slot:"icon",class:"material-symbols-rounded"},"content_cut",-1)),ge(" "+d(l(t)("cut")),1)]),i("m3e-menu-item",{onClick:r[11]||(r[11]=J=>l(a)("paste"))},[r[112]||(r[112]=i("span",{slot:"icon",class:"material-symbols-rounded"},"content_paste",-1)),ge(" "+d(l(t)("paste")),1)]),r[115]||(r[115]=i("m3e-divider",null,null,-1)),i("m3e-menu-item",{onClick:r[12]||(r[12]=J=>l(a)("find"))},[r[113]||(r[113]=i("span",{slot:"icon",class:"material-symbols-rounded"},"search",-1)),ge(" "+d(l(t)("find")),1)]),i("m3e-menu-item",{onClick:r[13]||(r[13]=J=>l(a)("replace"))},[r[114]||(r[114]=i("span",{slot:"icon",class:"material-symbols-rounded"},"find_replace",-1)),ge(" "+d(l(t)("replace")),1)])]),i("m3e-menu",R3,[i("m3e-menu-item",{onClick:Vi},[r[116]||(r[116]=i("span",{slot:"icon",class:"material-symbols-rounded"},"restart_alt",-1)),ge(" "+d(l(t)("resetLayout")),1)]),r[122]||(r[122]=i("m3e-divider",null,null,-1)),i("m3e-menu-item",{onClick:r[14]||(r[14]=J=>l(Sn)("horizontal"))},[r[117]||(r[117]=i("span",{slot:"icon",class:"material-symbols-rounded"},"splitscreen_right",-1)),ge(" "+d(l(t)("splitEditorRight")),1)]),i("m3e-menu-item",{onClick:r[15]||(r[15]=J=>l(Sn)("vertical"))},[r[118]||(r[118]=i("span",{slot:"icon",class:"material-symbols-rounded"},"splitscreen_bottom",-1)),ge(" "+d(l(t)("splitEditorDown")),1)]),Pt.value?H("",!0):(f(),g("m3e-menu-item",{key:0,disabled:Qi(l(jt)),onClick:r[16]||(r[16]=J=>Yi(l(jt)))},[r[119]||(r[119]=i("span",{slot:"icon",class:"material-symbols-rounded"},"open_in_new",-1)),ge(" "+d(l(t)("detachGroupFromLayout")),1)],8,L3)),r[123]||(r[123]=i("m3e-divider",null,null,-1)),i("m3e-menu-item",{disabled:l(Mt).length<=1,onClick:r[17]||(r[17]=J=>l(Ft)(l(jt)))},[r[120]||(r[120]=i("span",{slot:"icon",class:"material-symbols-rounded"},"close",-1)),ge(" "+d(l(t)("closeEditorGroup")),1)],8,A3),i("m3e-menu-item",{onClick:qn},[r[121]||(r[121]=i("span",{slot:"icon",class:"material-symbols-rounded"},"grid_view",-1)),ge(" "+d(l(t)("resetPaneSizes")),1)])]),i("m3e-button",z3,[i("m3e-menu-trigger",O3,d(l(t)("fileMenu")),1)]),i("m3e-button",N3,[i("m3e-menu-trigger",D3,d(l(t)("editMenu")),1)]),i("m3e-button",M3,[i("m3e-menu-trigger",F3,d(l(t)("layoutMenu")),1)])])):(f(),g("div",W3,[...r[124]||(r[124]=[i("span",null,"Python You",-1)])])),i("div",U3,[Pt.value?H("",!0):(f(),g("m3e-icon-button",{key:0,id:"titlebar-minimize",size:"extra-small",title:l(t)("minimize"),onClick:r[19]||(r[19]=(...J)=>l(fl)&&l(fl)(...J))},[...r[125]||(r[125]=[i("span",{class:"material-symbols-rounded"},"minimize",-1)])],8,j3)),Pt.value?H("",!0):(f(),g("m3e-icon-button",{key:1,id:"titlebar-maximize",size:"extra-small",title:v.value?l(t)("restoreWindow"):l(t)("maximize"),onClick:te},[i("span",H3,d(v.value?"select_window":"crop_7_5"),1)],8,B3)),Pt.value?H("",!0):(f(),g("m3e-icon-button",{key:2,id:"titlebar-close",size:"extra-small",title:l(t)("close"),onClick:r[20]||(r[20]=(...J)=>l(hl)&&l(hl)(...J))},[...r[126]||(r[126]=[i("span",{class:"material-symbols-rounded"},"close",-1)])],8,G3))])])),i("div",V3,[Pt.value&&!un.value?(f(),g("div",K3,[r[127]||(r[127]=i("span",{class:"material-symbols-rounded web-env-icon"},"info",-1)),i("span",null,d(l(t)("webEnvBanner")),1)])):H("",!0),F.value==="explorer"?(f(),g("div",Q3,[i("div",Y3,[i("m3e-icon-button",{variant:"standard",size:"extra-small",title:l(t)("newFileTooltip"),onClick:je},[...r[128]||(r[128]=[i("span",{class:"material-symbols-rounded"},"note_add",-1)])],8,J3),i("m3e-icon-button",{variant:"standard",size:"extra-small",title:l(t)("newFolderTooltip"),onClick:Je},[...r[129]||(r[129]=[i("span",{class:"material-symbols-rounded"},"create_new_folder",-1)])],8,X3),i("m3e-icon-button",{size:"extra-small",disabled:!((x=l(rt))!=null&&x.isDirty),title:`${l(t)("save")} (Ctrl+S)`,onClick:r[21]||(r[21]=J=>l(rt)&&l(Dt)(l(rt).id))},[...r[130]||(r[130]=[i("span",{class:"material-symbols-rounded"},"save",-1)])],8,Z3),i("m3e-icon-button",{size:"extra-small",class:"marginBtn",disabled:!l(p).canUndo,title:l(t)("undoTitle"),onClick:r[22]||(r[22]=J=>{var Ye;return(Ye=an.value)==null?void 0:Ye.undo()})},[...r[131]||(r[131]=[i("span",{class:"material-symbols-rounded"},"undo",-1)])],8,eI),i("m3e-icon-button",{size:"extra-small",disabled:!l(p).canRedo,title:l(t)("redoTitle"),onClick:r[23]||(r[23]=J=>{var Ye;return(Ye=an.value)==null?void 0:Ye.redo()})},[...r[132]||(r[132]=[i("span",{class:"material-symbols-rounded"},"redo",-1)])],8,tI)]),i("div",nI,[i("m3e-icon-button",{size:"extra-small",disabled:!l(rt),title:l(t)("fontSizeIncrease"),onClick:r[24]||(r[24]=J=>Xa(1))},[...r[133]||(r[133]=[i("span",{class:"material-symbols-rounded"},"text_increase",-1)])],8,iI),i("m3e-icon-button",{size:"extra-small",disabled:!l(rt),title:l(t)("fontSizeDecrease"),onClick:r[25]||(r[25]=J=>Xa(-1))},[...r[134]||(r[134]=[i("span",{class:"material-symbols-rounded"},"text_decrease",-1)])],8,sI),i("m3e-icon-button",{class:"marginBtn",size:"extra-small",disabled:!l(rt),title:l(t)("find"),onClick:r[26]||(r[26]=J=>l(a)("find"))},[...r[135]||(r[135]=[i("span",{class:"material-symbols-rounded"},"search",-1)])],8,oI),i("m3e-icon-button",{size:"extra-small",disabled:!l(rt),title:l(t)("replace"),onClick:r[27]||(r[27]=J=>l(a)("replace"))},[...r[136]||(r[136]=[i("span",{class:"material-symbols-rounded"},"find_replace",-1)])],8,aI),i("m3e-icon-button",{size:"extra-small",disabled:!lr.value,title:l(t)("formatDoc"),onClick:r[28]||(r[28]=J=>{var Ye;return(Ye=an.value)==null?void 0:Ye.formatDocument()})},[...r[137]||(r[137]=[i("span",{class:"material-symbols-rounded"},"bolt_boost",-1)])],8,rI)]),De.value.length?(f(),g("div",lI,[(f(!0),g(he,null,Le(De.value,J=>(f(),g("m3e-icon-button",{key:J.id,size:"extra-small",title:J.title,onClick:Ye=>Ht(J.id)},[i("span",uI,d(J.icon),1)],8,cI))),128))])):H("",!0),i("div",dI,[l(nt).isRunning.value&&l(nt).capabilities.value.interrupt!=="none"?(f(),g("m3e-button",{key:0,variant:"outlined",size:"extra-small",class:"stopBtn",width:"wide",title:l(t)("stopCode"),onClick:r[29]||(r[29]=J=>{var Ye;return(Ye=an.value)==null?void 0:Ye.stopCode()})},[r[138]||(r[138]=i("span",{slot:"icon",class:"material-symbols-rounded-fill"},"stop",-1)),ge(" "+d(l(t)("stopCode")),1)],8,pI)):(f(),g("m3e-button",{key:1,variant:"filled",size:"extra-small",class:"runBtn",width:"wide",disabled:!l(rt),title:l(t)("runCode"),onClick:r[30]||(r[30]=J=>{var Ye;return(Ye=an.value)==null?void 0:Ye.runCode()})},[r[139]||(r[139]=i("span",{slot:"icon",class:"material-symbols-rounded-fill"},"play_arrow",-1)),ge(" "+d(l(t)("runCode")),1)],8,mI))]),i("div",fI,[i("m3e-icon-button",{size:"extra-small",disabled:!bs.value,title:l(t)("openTutorialPane"),onClick:Gi},[...r[140]||(r[140]=[i("span",{class:"material-symbols-rounded"},"school",-1)])],8,hI),i("m3e-icon-button",{size:"extra-small",class:"marginBtn",title:l(t)("helpTitle"),onClick:r[31]||(r[31]=J=>$s.value=!0)},[...r[141]||(r[141]=[i("span",{class:"material-symbols-rounded"},"help",-1)])],8,gI)])])):H("",!0),F.value==="explorer"?(f(),ot(Ro,{key:2,class:"workspace-split-pane",value:w.value,min:0,max:55,"start-min-px":Eo,animated:"","onUpdate:value":we,onCollapse:me,onExpand:He},{default:hn(()=>{var J;return[i("div",{ref_key:"treePaneRef",ref:C,class:$e(["tree-pane",{"is-collapsed":ae.value}])},[Ue(up,{ref_key:"fileTreeRef",ref:k,"workspace-items":Ge.value,"active-file-id":((J=l(rt))==null?void 0:J.fileId)||null,"workspace-root":tt.value,onSelectFile:tr,onToggleFolder:Fc,onCreateFile:vo,onCreateFolder:yo,onRenameItem:Wc,onDeleteItem:et,onMoveItem:Gc,onRefreshWorkspace:Nc,onShowToast:ze,onContextmenuFiletree:r[32]||(r[32]=(Ye,zs)=>oe(Ye,"filetree",zs))},null,8,["workspace-items","active-file-id","workspace-root"])],2),Ue(Ro,{class:"workbench-tutorial-split",orientation:"horizontal",value:rn.value,min:45,max:100,"end-min-px":Ms,animated:"","onUpdate:value":Hi,onExpand:$n},{default:hn(()=>[i("div",{ref_key:"workbenchSplitRef",ref:Te,class:"workbench-split-host"},[Ue(Ro,{orientation:"vertical",value:Ke.value,max:100,"onUpdate:value":le},{default:hn(()=>[Ue(Of,{node:l(In)},null,8,["node"]),i("div",{class:$e(["terminal-pane",{"is-focused":Cn.value==="terminal"}]),onPointerdownCapture:oo,onFocusin:oo},[Ue(wh,{outputs:Lt.value,"code-theme":Fe.value,"demo-mode":!!Se.value.demoMode,onClear:r[33]||(r[33]=Ye=>Lt.value=[]),onAddConsoleOutput:r[34]||(r[34]=Ye=>Lt.value.push(Ye)),onAddLog:r[35]||(r[35]=Ye=>Xn.value.push(Ye)),onContextmenuTerminal:r[36]||(r[36]=Ye=>oe(Ye,"terminal",null,"run"))},null,8,["outputs","code-theme","demo-mode"]),r[142]||(r[142]=i("div",{class:"terminal-focus-ring","aria-hidden":"true"},null,-1))],34)]),_:1},8,["value"])],512),Ue(_w,{"topic-id":l(sr),"code-theme":Fe.value,"quiz-task":xo.value,collapsed:bs.value,onCollapse:Zo,onReturnToQuiz:Zc,onCheckAnswer:Xc,onLoadCodeToEditor:rr,onOpenQuiz:xs,onSelectTopic:l(da),onContextmenuTutorial:r[37]||(r[37]=Ye=>oe(Ye,"tutorial"))},null,8,["topic-id","code-theme","quiz-task","collapsed","onSelectTopic"])]),_:1},8,["value"])]}),_:1},8,["value"])):(f(),g("main",vI,[F.value==="tutorial"?(f(),ot(Ux,{key:0,ref_key:"tutorialViewRef",ref:pa,"active-topic-id-prop":l(sr),"code-theme":Fe.value,mobile:un.value,dark:oa.value,onToggleTheme:zc,onUpdateActiveTopic:l(da),onLoadCodeToEditor:rr,onOpenEditorPane:Gi,onContextmenuTutorial:r[38]||(r[38]=J=>oe(J,"tutorial"))},null,8,["active-topic-id-prop","code-theme","mobile","dark","onUpdateActiveTopic"])):F.value==="console"?(f(),ot(Bh,{key:1,config:Se.value,logs:Xn.value,"code-theme":Fe.value,onAddLog:r[39]||(r[39]=J=>Xn.value.push(J)),onClearLogs:r[40]||(r[40]=J=>Xn.value=[]),onAddConsoleOutput:r[41]||(r[41]=J=>Lt.value.push(J)),onContextmenuTerminal:r[42]||(r[42]=J=>oe(J,"terminal",null,"repl"))},null,8,["config","logs","code-theme"])):F.value==="packages"?(f(),ot(iv,{key:2,"workspace-files":Ge.value,onAddConsoleOutput:r[43]||(r[43]=J=>Lt.value.push(J)),onShowToast:ze},null,8,["workspace-files"])):F.value==="settings"?(f(),ot(SE,{key:3,config:Se.value,"update-dialog-trigger":Ie.value},null,8,["config","update-dialog-trigger"])):hi.value?(f(),ot(qE,{key:4,"plugin-id":hi.value.pluginId,"panel-id":hi.value.panel.id,title:hi.value.panel.title,icon:hi.value.panel.icon},null,8,["plugin-id","panel-id","title","icon"])):H("",!0)]))]),un.value?H("",!0):(f(),ot(E2,{key:1,"engine-label":Ji.value,"has-update":Ss.value,"cursor-line":l(u).line,"cursor-col":l(u).col,"show-cursor":F.value==="explorer"&&!!l(rt),"plugin-items":bt.value,onOpenInterpreter:r[44]||(r[44]=J=>dn.value=!0),onNavigateToUpdate:ta,onOpenCommandPalette:r[45]||(r[45]=J=>ne.value=!0),onPluginItemClick:kn,onClick:r[46]||(r[46]=st(()=>{},["stop"]))},null,8,["engine-label","has-update","cursor-line","cursor-col","show-cursor","plugin-items"]))]),Ue(V2,{show:T.value,status:l(t)(R.value)},null,8,["show","status"]),i("m3e-dialog",{open:se.value,onCancel:r[48]||(r[48]=J=>se.value=!1),onClosed:r[49]||(r[49]=J=>se.value=!1)},[i("span",bI,[r[143]||(r[143]=i("span",{class:"material-symbols-rounded m3e-dialog-icon is-danger"},"warning",-1)),i("span",_I,d(l(t)("confirmDeleteTitle")),1)]),i("p",xI,d(Ae.value),1),i("div",wI,[i("m3e-button",{variant:"text",size:"small",onClick:r[47]||(r[47]=J=>se.value=!1)},d(l(t)("cancel")),1),i("m3e-button",{class:"dialog-danger-btn",variant:"filled",size:"small",onClick:Uc},d(l(t)("delete")),1)])],40,yI),i("m3e-dialog",{open:l(Ee).isOpen,onCancel:r[53]||(r[53]=(...J)=>l(Dn)&&l(Dn)(...J)),onClosed:r[54]||(r[54]=(...J)=>l(Dn)&&l(Dn)(...J))},[i("span",TI,[r[144]||(r[144]=i("span",{class:"material-symbols-rounded m3e-dialog-icon"},"save",-1)),i("span",EI,d(l(t)("unsavedChangesTitle")),1)]),i("p",II,d(l(t)("unsavedChangesMsg").replace("{name}",l(Ee).tabName)),1),i("div",SI,[i("m3e-button",{variant:"text",size:"small",onClick:r[50]||(r[50]=(...J)=>l(Dn)&&l(Dn)(...J))},d(l(t)("cancel")),1),i("m3e-button",{variant:"outlined",size:"small",onClick:r[51]||(r[51]=(...J)=>l(eo)&&l(eo)(...J))},d(l(t)("dontSave")),1),i("m3e-button",{variant:"filled",size:"small",onClick:r[52]||(r[52]=(...J)=>l(Zs)&&l(Zs)(...J))},d(l(t)("save")),1)])],40,kI),i("m3e-dialog",{open:!!l(Ve),onCancel:r[57]||(r[57]=(...J)=>l(Qn)&&l(Qn)(...J)),onClosed:r[58]||(r[58]=(...J)=>l(Qn)&&l(Qn)(...J))},[i("span",CI,[r[145]||(r[145]=i("span",{class:"material-symbols-rounded m3e-dialog-icon is-danger"},"sync_problem",-1)),i("span",$I,d(l(t)("conflictTitle")),1)]),i("p",qI,d(l(n)("conflictMsg",{name:((q=l(Ve))==null?void 0:q.name)||""})),1),i("div",RI,[i("m3e-button",{variant:"text",size:"small",onClick:r[55]||(r[55]=(...J)=>l(Qn)&&l(Qn)(...J))},d(l(t)("cancel")),1),i("m3e-button",{variant:"filled",size:"small",onClick:r[56]||(r[56]=(...J)=>l(di)&&l(di)(...J))},d(l(t)("conflictOverwrite")),1)])],40,PI),i("m3e-dialog",{open:!!l(zn),onCancel:r[61]||(r[61]=J=>l(Os)(!1)),onClosed:r[62]||(r[62]=J=>l(Os)(!1))},[i("span",AI,[i("span",zI,d((ye=l(zn))!=null&&ye.canInstall?"download":"block"),1),i("span",OI,d((xe=l(zn))!=null&&xe.canInstall?l(t)("depsConfirmTitle"):l(t)("depsUnsupportedTitle")),1)]),(Xe=l(zn))!=null&&Xe.canInstall?(f(),g(he,{key:0},[i("p",NI,d(l(n)("depsConfirmMsg",{packages:l(zn).packages.join("、")})),1),i("p",DI,d(l(t)("pkgConfirmRisk")),1)],64)):(f(),g(he,{key:1},[i("p",MI,d(l(t)("depsUnsupportedMsg").replace("{packages}",((at=l(zn))==null?void 0:at.packages.join("、"))||"")),1),i("p",FI,d(Pt.value?l(t)("depsUnsupportedHintWeb"):l(t)("depsUnsupportedHint")),1)],64)),i("div",WI,[i("m3e-button",{variant:"text",size:"small",onClick:r[59]||(r[59]=J=>l(Os)(!1))},d((qt=l(zn))!=null&&qt.canInstall?l(t)("cancel"):l(t)("helpGotIt")),1),(xi=l(zn))!=null&&xi.canInstall?(f(),g("m3e-button",{key:0,variant:"filled",size:"small",onClick:r[60]||(r[60]=J=>l(Os)(!0))},d(l(t)("depsConfirmInstall")),1)):l(_e).available()?(f(),g("m3e-button",{key:1,variant:"outlined",size:"small",onClick:po},[r[146]||(r[146]=i("span",{slot:"icon",class:"material-symbols-rounded"},"download",-1)),ge(" "+d(l(t)("depsInstallPython")),1)])):H("",!0)])],40,LI),i("m3e-dialog",{class:"interpreter-dialog",open:dn.value,onCancel:r[64]||(r[64]=J=>dn.value=!1),onClosed:r[65]||(r[65]=J=>dn.value=!1)},[i("span",jI,[r[147]||(r[147]=i("span",{class:"material-symbols-rounded m3e-dialog-icon"},"terminal",-1)),i("span",BI,d(l(t)("interpreter")),1)]),i("div",HI,[i("p",GI,d(Rn.value||Ji.value||l(t)("engineLabelDefault")),1),Pt.value?(f(),g("p",VI,d(l(t)("interpreterWebOnly")),1)):H("",!0),Pt.value?H("",!0):(f(),g("m3e-select",{key:1,class:"theme-select",onChange:Mn},[i("m3e-option",{value:"auto",selected:!Se.value.interpreter||Se.value.interpreter==="auto"},d(l(t)("interpreterAuto")),9,KI),i("m3e-option",{value:"pyodide",selected:Se.value.interpreter==="pyodide"},d(l(t)("interpreterPyodide")),9,QI),i("m3e-optgroup",null,[i("span",YI,d(l(t)("interpreterLocal")),1),(f(!0),g(he,null,Le(l(ft).versions.value,J=>(f(),g("m3e-option",{key:J.id,value:J.id,selected:Se.value.interpreter===J.id},[i("span",XI,[i("span",null,d(J.label),1),J.path?(f(),g("span",ZI,d(J.path),1)):H("",!0)])],8,JI))),128))])],32)),Ic.value?(f(),g("div",eS,[i("m3e-list",tS,[i("m3e-list-item",null,[r[148]||(r[148]=i("span",{slot:"leading",class:"material-symbols-rounded"},"warning",-1)),ge(" "+d(l(t)("pythonGuideTitle"))+" ",1),i("span",nS,d(Cc.value),1)]),i("div",iS,[i("m3e-select",{class:"python-guide-select",disabled:Ln.value!=="idle",onChange:Pc},[(f(!0),g(he,null,Le(mo.value,J=>(f(),g("m3e-option",{key:J,value:J,selected:Cs.value===J}," Python "+d(J),9,oS))),128))],40,sS),Ln.value==="idle"?(f(),g("m3e-button",{key:0,class:"python-guide-primary",variant:"filled",size:"small",disabled:!Cs.value,onClick:qc},[r[149]||(r[149]=i("span",{slot:"icon",class:"material-symbols-rounded"},"download",-1)),ge(" "+d(l(t)("pythonGuideDownload")),1)],8,aS)):Ln.value==="installing"?(f(),g("m3e-button",{key:1,class:"python-guide-secondary",variant:"outlined",size:"small",onClick:Rc},d(l(t)("pythonGuideRescan")),1)):(f(),g("span",rS,d(ii.value===null?l(t)("pythonGuideDownloading"):ii.value+"%"),1))])])])):H("",!0)]),i("div",lS,[l(_e).available()?(f(),g("m3e-button",{key:0,variant:"outlined",size:"small",onClick:ni},[r[150]||(r[150]=i("span",{slot:"icon",class:"material-symbols-rounded"},"add",-1)),ge(" "+d(l(t)("interpreterAdd")),1)])):H("",!0),i("m3e-button",{variant:"filled",size:"small",onClick:r[63]||(r[63]=J=>dn.value=!1)},d(l(t)("helpGotIt")),1)])],40,UI),i("m3e-dialog",{open:l(bo).isOpen,onCancel:r[67]||(r[67]=J=>l(bo).isOpen=!1),onClosed:r[68]||(r[68]=J=>l(bo).isOpen=!1)},[i("span",uS,[r[151]||(r[151]=i("span",{class:"material-symbols-rounded m3e-dialog-icon"},"task_alt",-1)),i("span",dS,d(l(t)("quizCompareTitle")),1)]),i("div",pS,[i("div",mS,[i("p",fS,d(l(t)("quizExpectedTitle")),1),i("div",hS,[(f(!0),g(he,null,Le(l(or),J=>(f(),g("div",{key:J.i,class:$e(["quiz-compare-line",{diff:J.diff}])},[i("span",gS,d(J.i+1),1),i("span",vS,d(J.expected),1)],2))),128))])]),i("div",yS,[i("p",bS,d(l(t)("quizActualTitle")),1),i("div",_S,[(f(!0),g(he,null,Le(l(or),J=>(f(),g("div",{key:J.i,class:$e(["quiz-compare-line",{diff:J.diff}])},[i("span",xS,d(J.i+1),1),i("span",wS,d(J.actual),1)],2))),128))])])]),i("div",kS,[i("m3e-button",{variant:"filled",size:"small",onClick:r[66]||(r[66]=J=>l(bo).isOpen=!1)},d(l(t)("helpGotIt")),1)])],40,cS),i("m3e-dialog",{open:ns.value,onCancel:r[70]||(r[70]=J=>ns.value=!1),onClosed:r[71]||(r[71]=J=>ns.value=!1)},[i("span",ES,[r[152]||(r[152]=i("span",{class:"material-symbols-rounded m3e-dialog-icon"},"school",-1)),i("span",IS,d(l(t)("welcomeDialogTitle")),1)]),i("m3e-content-pane",SS,[i("div",PS,[i("p",CS,d(l(t)("welcomeDialogText")),1)])]),i("div",$S,[i("m3e-button",{variant:"text",size:"small",onClick:r[69]||(r[69]=J=>ns.value=!1)},d(l(t)("enterWorkspace")),1),i("m3e-button",{variant:"filled",size:"small",onClick:Ac},d(l(t)("startLearning")),1)])],40,TS),i("m3e-dialog",{open:$s.value,onCancel:r[73]||(r[73]=J=>$s.value=!1),onClosed:r[74]||(r[74]=J=>$s.value=!1)},[i("span",RS,[r[153]||(r[153]=i("span",{class:"material-symbols-rounded m3e-dialog-icon"},"help",-1)),i("span",LS,d(l(t)("helpTitle")),1)]),i("m3e-content-pane",AS,[i("div",zS,[i("section",null,[i("h4",OS,d(l(t)("helpBasicsTitle")),1),i("p",NS,d(l(t)("helpBasicsText")),1)]),i("section",null,[i("h4",DS,d(l(t)("helpShortcutsTitle")),1),i("p",MS,d(l(t)("helpShortcutsText")),1)]),Pt.value?H("",!0):(f(),g("section",FS,[i("h4",WS,d(l(t)("helpConsoleTitle")),1),i("p",US,d(l(t)("helpConsoleText")),1)])),Pt.value?H("",!0):(f(),g("section",jS,[i("h4",BS,d(l(t)("helpPackagesTitle")),1),i("p",HS,d(l(t)("helpPackagesText")),1)])),i("section",null,[i("h4",GS,d(l(t)("helpTutorialTitle")),1),i("p",VS,d(l(t)("helpTutorialText")),1)]),i("section",null,[i("h4",KS,d(l(t)("helpSettingsTitle")),1),i("p",QS,d(l(t)("helpSettingsText")),1)])])]),i("div",YS,[i("m3e-button",{variant:"filled",size:"small",onClick:r[72]||(r[72]=J=>$s.value=!1)},d(l(t)("helpGotIt")),1)])],40,qS),Ue(a3,{visible:B.value.visible,x:B.value.x,y:B.value.y,type:B.value.type,"target-item":B.value.targetItem,"tab-target":B.value.tabTarget,"tab-group-id":B.value.tabGroupId,"format-disabled":!lr.value,"web-mode":Pt.value,"plugin-items":Ct.value,onClose:K,onCopy:re,onCut:r[75]||(r[75]=J=>l(a)("cut")),onPaste:r[76]||(r[76]=J=>l(a)("paste")),onFind:r[77]||(r[77]=J=>l(a)("find")),onReplace:r[78]||(r[78]=J=>l(a)("replace")),onFormat:r[79]||(r[79]=J=>{var Ye;return(Ye=an.value)==null?void 0:Ye.formatDocument()}),onCommandPalette:r[80]||(r[80]=J=>ne.value=!0),onTabSave:r[81]||(r[81]=J=>B.value.tabTarget&&l(Dt)(B.value.tabTarget.tabId)),onTabClose:r[82]||(r[82]=J=>B.value.tabTarget&&l(Nt)(B.value.tabTarget.tabId,B.value.tabTarget.groupId)),onTabDetach:r[83]||(r[83]=J=>B.value.tabTarget&&Yi(B.value.tabTarget.groupId)),onTabSplit:ru,onGroupDetach:r[84]||(r[84]=J=>B.value.tabGroupId&&Yi(B.value.tabGroupId)),onGroupSplit:lu,onGroupClose:r[85]||(r[85]=J=>B.value.tabGroupId&&l(Ft)(B.value.tabGroupId)),onNewFile:r[86]||(r[86]=J=>{var Ye;return vo((Ye=B.value.targetItem)!=null&&Ye.isFolder?B.value.targetItem.id:null,"untitled.py")}),onNewFolder:r[87]||(r[87]=J=>{var Ye;return yo((Ye=B.value.targetItem)!=null&&Ye.isFolder?B.value.targetItem.id:null,"new_folder")}),onRename:r[88]||(r[88]=J=>{var Ye;return(Ye=k.value)==null?void 0:Ye.startRename(J)}),onDelete:r[89]||(r[89]=J=>et(J)),onRun:r[90]||(r[90]=J=>jc(J)),onRevealInExplorer:U,onPluginAction:Tn},null,8,["visible","x","y","type","target-item","tab-target","tab-group-id","format-disabled","web-mode","plugin-items"]),Ue(W2,{open:ne.value,commands:Pe.value,onClose:r[91]||(r[91]=J=>ne.value=!1)},null,8,["open","commands"]),i("input",{ref_key:"openFileInputRef",ref:z,type:"file",accept:".py,.txt,.json,.md",style:{display:"none"},onChange:_},null,544),i("input",{ref_key:"openFolderInputRef",ref:L,type:"file",style:{display:"none"},webkitdirectory:"",directory:"",onChange:_},null,544)],2)}}}),XS=gt(JS,[["__scopeId","data-v-985157ef"]]);yu(XS).mount("#root");export{rP as R,aP as S,ka as T,Du as a,Nu as e,Ze as i,Gs as l,Ou as o};
