const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/webviewWindow-BJ3Pc18b.js","assets/window-CsVqRj6z.js","assets/vendor-vue-CVIvK5ub.js","assets/vendor-highlight-BmE_BPZP.js","assets/vendor-highlight-BEHUn5zE.css","assets/vendor-python-indent-DLzq97ir.js","assets/vendor-m3e-Ael20cWA.js"])))=>i.map(i=>d[i]);
var Lc=Object.defineProperty;var Ac=(e,t,n)=>t in e?Lc(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var Ue=(e,t,n)=>Ac(e,typeof t!="symbol"?t+"":t,n);import{r as $,a as zc,b as Ts,c as W,d as ft,w as qe,e as Vr,o as m,f as h,g as it,n as $e,h as s,t as d,i as $t,v as Jt,u as r,j as Ht,k as Yt,l as H,F as ge,m as Le,p as ot,q as Ut,s as dn,T as Zs,x as us,C as Oc,y as Nc,z as ut,A as Fe,B as rn,D as Es,E as he,G as Kr,H as va,I as Is,J as Qr,K as Dc,L as Mc,M as Fc}from"./vendor-vue-CVIvK5ub.js";import{H as ln,p as Wc,j as Uc,t as jc,a as Bc,x as Hc,c as Gc,m as Vc}from"./vendor-highlight-BmE_BPZP.js";import{s as Yr,i as Kc,E as Qc,p as Yc,a as Jc,g as Xc,I as Zc}from"./vendor-python-indent-DLzq97ir.js";import"./vendor-m3e-Ael20cWA.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))i(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const p of l.addedNodes)p.tagName==="LINK"&&p.rel==="modulepreload"&&i(p)}).observe(document,{childList:!0,subtree:!0});function n(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function i(o){if(o.ep)return;o.ep=!0;const l=n(o);fetch(o.href,l)}})();const ed=[{id:"f-main",name:"main.py",path:"/main.py",isFolder:!1,parentId:null,content:`# Python You Python IDE - Main Entry Point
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
`}];function td(e,t,n,i){if(typeof t=="function"?e!==t||!i:!t.has(e))throw new TypeError("Cannot read private member from an object whose class did not declare it");return n==="m"?i:n==="a"?i.call(e):i?i.value:t.get(e)}function nd(e,t,n,i,o){if(typeof t=="function"?e!==t||!0:!t.has(e))throw new TypeError("Cannot write private member to an object whose class did not declare it");return t.set(e,n),n}var go;const cS="__TAURI_TO_IPC_KEY__";function sd(e,t=!1){return window.__TAURI_INTERNALS__.transformCallback(e,t)}async function Ze(e,t={},n){return window.__TAURI_INTERNALS__.invoke(e,t,n)}class dS{get rid(){return td(this,go,"f")}constructor(t){go.set(this,void 0),nd(this,go,t)}async close(){return Ze("plugin:resources|close",{rid:this.rid})}}go=new WeakMap;var aa;(function(e){e.WINDOW_RESIZED="tauri://resize",e.WINDOW_MOVED="tauri://move",e.WINDOW_CLOSE_REQUESTED="tauri://close-requested",e.WINDOW_DESTROYED="tauri://destroyed",e.WINDOW_FOCUS="tauri://focus",e.WINDOW_BLUR="tauri://blur",e.WINDOW_SCALE_FACTOR_CHANGED="tauri://scale-change",e.WINDOW_THEME_CHANGED="tauri://theme-changed",e.WINDOW_CREATED="tauri://window-created",e.WINDOW_SUSPENDED="tauri://suspended",e.WINDOW_RESUMED="tauri://resumed",e.WEBVIEW_CREATED="tauri://webview-created",e.DRAG_ENTER="tauri://drag-enter",e.DRAG_OVER="tauri://drag-over",e.DRAG_DROP="tauri://drag-drop",e.DRAG_LEAVE="tauri://drag-leave"})(aa||(aa={}));async function Jr(e,t){window.__TAURI_EVENT_PLUGIN_INTERNALS__.unregisterListener(e,t),await Ze("plugin:event|unlisten",{event:e,eventId:t})}async function Ai(e,t,n){var i;const o=typeof(n==null?void 0:n.target)=="string"?{kind:"AnyLabel",label:n.target}:(i=n==null?void 0:n.target)!==null&&i!==void 0?i:{kind:"Any"};return Ze("plugin:event|listen",{event:e,target:o,handler:sd(t)}).then(l=>async()=>Jr(e,l))}async function id(e,t,n){return Ai(e,i=>{Jr(e,i.id),t(i)},n)}async function od(e,t){await Ze("plugin:event|emit",{event:e,payload:t})}async function ad(e,t,n){await Ze("plugin:event|emit_to",{target:typeof e=="string"?{kind:"AnyLabel",label:e}:e,event:t,payload:n})}const Xr=Object.freeze(Object.defineProperty({__proto__:null,get TauriEvent(){return aa},emit:od,emitTo:ad,listen:Ai,once:id},Symbol.toStringTag,{value:"Module"}));async function Ba(e={}){return typeof e=="object"&&Object.freeze(e),await Ze("plugin:dialog|open",{options:e})}async function rd(e,t){await Ze("plugin:opener|open_url",{url:e,with:t})}async function ra(e,t){await Ze("plugin:opener|open_path",{path:e,with:t})}async function Ha(e){return Ze("plugin:opener|reveal_item_in_dir",{paths:typeof e=="string"?[e]:e})}const _e={available(){return typeof window<"u"&&"__TAURI_INTERNALS__"in window},pickFolder(){return Ba({directory:!0,multiple:!1})},pickFile(e){return Ba({multiple:!1,filters:e})},openUrl(e){return this.available()?rd(e):(window.open(e,"_blank","noopener,noreferrer"),Promise.resolve())},openPath(e){return this.available()?ra(e):Promise.resolve()},readDirectory(e){return Ze("fs_read_directory",{path:e})},listPluginFolders(e){return Ze("fs_list_plugin_folders",{path:e})},readFile(e){return Ze("fs_read_file",{path:e})},writeFile(e,t){return Ze("fs_write_file",{path:e,content:t})},statMtime(e){return Ze("fs_stat_mtime",{path:e})},scanWorkspace(){return Ze("fs_scan_workspace")},createDir(e,t){return Ze("fs_create_dir",{parentPath:e,name:t})},renamePath(e,t){return Ze("fs_rename",{path:e,newName:t})},movePath(e,t){return Ze("fs_move",{path:e,targetDir:t})},deletePath(e){return Ze("fs_delete",{path:e})},materializeWorkspace(e){return Ze("fs_materialize_workspace",{items:e})},exportFile(e,t){return Ze("fs_export_file",{name:e,content:t})},ensureDefaultWorkspace(){return Ze("ensure_default_workspace")},setWorkspaceRoot(e){return Ze("set_workspace_root",{path:e})},ensurePluginsDir(){return Ze("ensure_plugins_dir")},detectPython(){return Ze("python_detect")},selectPython(e){return Ze("python_select",{id:e})},runPython(e,t){return Ze("python_run",{code:e,cwd:t||null})},checkPython(e){return Ze("python_check",{code:e})},stopPython(){return Ze("python_stop")},replStart(e,t){return Ze("python_repl_start",{cwd:e||null,hook:t||null})},replInput(e){return Ze("python_repl_input",{line:e})},runPythonInput(e){return Ze("python_run_input",{line:e})},pipInstall(e){return Ze("python_pip_install",{pkg:e})},pipUninstall(e){return Ze("python_pip_uninstall",{pkg:e})},pipList(){return Ze("python_pip_list")},pipInstallFile(e){return Ze("python_pip_install_file",{path:e})},addInterpreter(e){return Ze("python_add_interpreter",{path:e})},listPythonInstallers(){return Ze("list_python_installers")},downloadPythonInstaller(e){return Ze("download_python_installer",{version:e})},runPythonInstaller(e){return Ze("run_python_installer",{path:e})},onPythonDownloadProgress(e){return Ai("python-download-progress",t=>e(t.payload))},onPythonEvent(e){return Ai("py-output",t=>e(t.payload))}};function ms(e,t=null,n=""){return e.map(i=>{const o=`${n}/${i.name}`,l=Zr(o);return i.isFolder?{id:l,name:i.name,path:o,isFolder:!0,parentId:t,isOpen:!1,children:i.children?ms(i.children,l,o):void 0}:{id:l,name:i.name,path:o,isFolder:!1,content:i.content??"",parentId:t}})}function Zr(e){return`n:${e}`}function wt(e,t){return e.replace(/[\\/]+$/,"")+t}const ya={navTutorial:"学习",navConsole:"交互终端",navPackages:"扩展包",navSettings:"设置",explorer:"代码编辑",minimize:"最小化",maximize:"最大化",restoreWindow:"还原",close:"关闭",fileMenu:"文件",editMenu:"编辑",layoutMenu:"布局",newFile:"新建文件",newFolder:"新建文件夹",openFile:"打开文件",openFolder:"打开文件夹",save:"保存",downloadFile:"导出文件",copy:"复制",copyTerminalInfo:"复制终端信息",cut:"剪切",paste:"粘贴",find:"查找",replace:"替换",settingsNavEditor:"编辑器",settingsNavApplication:"应用程序",settingsNavRuntime:"Python 引擎",settingsNavPlugins:"插件",settingsNavAbout:"关于",settingsNavData:"数据",settingsPageEditorSubtitle:"字号、缩放与缩进",settingsPageApplicationSubtitle:"外观主题、界面对比度与分离窗口",settingsPageApplicationSubtitleWeb:"外观主题与界面对比度",settingsPageRuntimeSubtitle:"管理解释器与演示模式",settingsPagePluginsSubtitle:"管理插件",settingsPageAboutSubtitle:"版本信息与更新",settingsPageAboutSubtitleWeb:"版本信息",settingsPageDataSubtitle:"清除保存在本机保存的所有数据",contrastLevel:"对比度",contrastLevelSubtitle:"调整文字与边框的对比度",contrastLow:"低",contrastMedium:"中",contrastHigh:"高",settingsGroupDataUsage:"数据存储占比",dataUsageTotal:"本地数据",dataUsageTotalDesc:"共 {count} 项记录",dataUsageTutorial:"教程进度",dataUsageTutorialDesc:"完成记录与阅读位置",dataUsageQuiz:"测验记录",dataUsageQuizDesc:"作答与判分",dataUsageWorkspace:"工作区数据",dataUsageWorkspaceDesc:"浏览器内的虚拟工作区",dataUsageSession:"编辑器会话",dataUsageSessionDesc:"打开的标签与光标位置",dataUsageConfig:"应用配置",dataUsageConfigDesc:"外观、编辑器与偏好",dataUsagePackages:"扩展包记录",dataUsagePackagesDesc:"已安装与最近使用的包",dataUsagePlugins:"插件记录",dataUsagePluginsDesc:"已安装插件、启用状态、设置与存储",dataUsageOther:"其他数据",dataUsageOtherDesc:"未归类的数据",settingsGroupAppearance:"外观与配色",settingsGroupCodeTheme:"代码主题",settingsGroupDetachedWindow:"分离窗口",settingsGroupEditor:"字体与缩进",settingsGroupInterpreter:"解释器",settingsGroupRuntime:"运行模式",settingsGroupAppInfo:"关于应用",settingsGroupUpdate:"更新",settingsGroupLocalData:"本地数据",themeMode:"外观",themeModeSubtitle:"切换深色或浅色外观",themeSystem:"跟随系统",themeLight:"浅色",themeDark:"深色",codeTheme:"代码颜色风格",codeThemeSubtitle:"选择配色主题",followSystemTheme:"跟随系统主题",fontSize:"字体大小",fontSizeSubtitle:"调整编辑器中的文字大小",enableWheelZoom:"启用缩放",enableWheelZoomSubtitle:"开启后可在代码编辑器中按住 Ctrl 键滚动鼠标滚轮调整字号",detachedKeepLayout:"分离窗口保留布局",detachedKeepLayoutSubtitle:"开启后编辑器组分离到新窗口时，主窗口仍保留该组的位置布局",tabSize:"Tab 缩进空格数",tabSizeSubtitle:"按 Tab 键自动插入的空格数",interpreter:"Python 解释器",interpreterSubtitle:"选择用于运行代码的 Python 解释器",interpreterCurrent:"当前：",interpreterAuto:"自动选择",interpreterPyodide:"Pyodide (WASM)",interpreterLocal:"本机 Python 解释器",interpreterWebOnly:" WASM 引擎",interpreterWasmFixed:"内置 WASM 引擎（Pyodide）",interpreterAdd:"添加自定义解释器",pythonGuideTitle:"未检测到本机 Python 解释器",pythonGuideDesc:"没有本地安装的 Python 解释器可能会使 IDE 部分区域无法正常工作，点击下载 Python 解释器。",pythonGuideDownload:"下载并安装",pythonGuideDownloading:"正在下载安装包…",pythonGuideDownloadingPercent:"正在下载安装包… {percent}%",pythonGuideInstalling:"安装程序已启动。请按提示完成后请点击「重新检测」。",pythonGuideRescan:"重新检测",pythonGuideDownloadedToast:"安装包下载完成，正在启动安装程序",pythonGuideFailedToast:"安装包下载失败：",pythonGuideStillMissing:"未检测到本机 Python 解释器，请检查并重试操作。",pythonGuideDetected:"检测到 {count} 个本机 Python 解释器",interpreterAdded:"已添加解释器：{label}",interpreterAddFailed:"添加解释器失败：",statusAddingInterpreter:"正在检测解释器…",aboutApp:"Python You",aboutAppDesc:"基于浏览器 WASM 与 Pyodide 的本地 Python 集成开发环境",demoMode:"演示模式",demoModeSubtitle:"开启后使用轻量演示引擎",checkUpdate:"检查更新",updateCurrentVersion:"当前版本 v{version}",updateChecking:"正在检查更新…",updateLatest:"已是最新版本",updateAvailable:"发现新版本 v{version}",updateAvailableShort:"有更新可用",updateReleaseNotes:"更新说明",updateNoNotes:"暂无更新说明",updateRepoLabel:"访问更新仓库",updateDownloading:"正在下载… {percent}%",updateDownloadingPlain:"正在下载，请稍候…",statusDownloadingUpdate:"正在下载更新…",updatePreparing:"下载完成，即将重启以完成更新…",updateNow:"立即更新",updateLater:"稍后",updateConfirm:"确定",updateCancelDownload:"取消下载",updateFailed:"检查更新失败，请检查网络",updateUnsupported:"当前环境不支持自动更新，请手动下载新版本",disableUpdateCheck:"不检查更新",disableUpdateCheckSubtitle:"启动时不再自动检查新版本",welcomeTitle:"工作区为空",welcomeSubtitle:"请 选择一个 Python 文件 或 点击“新建文件” 开始编码",runCode:"执行",stopCode:"停止",clearTerminal:"清空终端记录",findPlaceholder:"查找内容...",replacePlaceholder:"替换为...",replaceBtn:"替换",replaceAllBtn:"全部替换",noMatches:"无匹配",workspace:"WorkSpace",explorerLabel:"资源管理器",refreshWorkspace:"刷新工作区",workspaceRefreshVirtual:"当前是浏览器虚拟工作区，没有外部磁盘更改可检测",newFileTooltip:"新建文件",newFolderTooltip:"新建文件夹",folderNamePlaceholder:"文件夹名称...",fileNamePlaceholder:"文件名.py",noMatchingFiles:"暂无匹配文件",rename:"重命名",openInExplorer:"在文件资源管理器中打开",delete:"删除",run:"运行",replTitle:"交互式 REPL 终端",clearTerminalTooltip:"清空控制台记录",replRunning:"运行中",replRunningPlaceholder:"程序运行中，Ctrl+C 可停止…",replContinuationPlaceholder:"继续输入，空行结束并执行",replFeedingPlaceholder:"输入给正在运行的程序…",replBusyKeepInput:"[INFO] 程序正在运行，按 Ctrl+C 停止，或等待结束后再提交。",replStopping:"[INFO] 正在停止当前执行…",scrollToLatest:"回到最新输出",pkgTitle:"Python 拓展包管理",pkgSubtitle:"搜索并安装 Python 扩展或 Pyodide 包",pkgSearchPlaceholder:"输入包名称...",installPkg:"安装",installing:"正在安装...",loadPkg:"安装",uninstall:"卸载",pkgTabRecent:"最近安装",pkgTabRecommended:"推荐安装",pkgTabInstalled:"已安装",pkgInstalledAt:"安装于 {time}",pkgRecentEmpty:"还没有通过本应用安装过扩展包",pkgShowBuiltin:"显示环境自带的包",pkgListLoading:"正在读取扩展包列表…",pkgHideBuiltin:"隐藏环境自带的包",pkgInstalledAllHidden:"无通过应用程序已安装的包，可点右上角“显示环境自带的包”查看",pkgCountText:"{count} 个",pkgNoInstalled:"暂无已安装的扩展包",pkgNoAvailable:"暂无可载入的拓展包",pkgUninstalledListOnly:"[包管理] 已将 {name} 移出已安装列表",pipUninstalledOk:"[Pip] 已卸载 {name}",pipUninstallFailed:"[Pip] 卸载 {name} 失败（退出码 {code}）",statusUninstallingPkg:"正在卸载 {name}…",pkgUninstalledReal:"已卸载 {name}",pkgUninstalledListOnlyToast:"已将 {name} 移出列表",pkgUninstallFailedMsg:"卸载 {name} 失败，详情见终端输出",pkgConfirmTitle:"确认安装扩展包",pkgConfirmTargetLocal:"即将通过本机 pip 安装“{name}”（来源:PyPI）。",pkgConfirmTargetWasm:"即将通过 Pyodide（WASM）安装“{name}”：内置包来自 Pyodide 仓库，纯 Python 包来自 PyPI。",pkgConfirmTargetPypi:"即将通过 Pyodide 的 micropip 从 PyPI 安装“{name}”（仅支持纯 Python 包）。",pkgSourceBuiltin:"内置",pkgSourcePypi:"PyPI",pkgSourceUnsupported:"不支持",pkgUnsupportedHint:"该包依赖 WASM 无法提供的系统能力（C 扩展 / 原生库），请在本机 Python 下安装。",pkgSearchHint:"在全量目录中搜索（含 Pyodide 内置 {count} 个包）",pkgSearchTruncated:"只显示前 {count} 个匹配结果，请输入更具体的关键词。",pkgBuiltinDescription:"Pyodide 内置包，版本 {version}，可离线使用。",pkgBuiltinDescriptionNoVersion:"Pyodide 内置包，可离线使用。",pkgConfirmRisk:"安装会联网下载并执行该包提供的安装代码，请在下载前确认包名无误。",pkgConfirmInstall:"确认安装",importPkgTooltip:"从本地文件安装扩展包（.whl / .tar.gz）",pythonInstallerFilter:"Python 安装包",refreshPackagesTooltip:"扫描本机已安装的扩展包",statusScanningPackages:"正在扫描已安装的扩展包…",scanPackagesDone:"已扫描到 {count} 个已安装的扩展包",scanPackagesUnsupported:"当前引擎不支持扫描本机已安装的扩展包，请切换到本机 Python 解释器。",importPkgInstalled:"已从本地文件安装：{name}",importPkgUnsupported:"[INFO] 该引擎不支持从本地文件安装，请切换到本机 Python 解释器。",depsConfirmTitle:"运行前需要安装依赖",depsConfirmMsg:"代码引用了尚未安装的包：{packages}",depsConfirmInstall:"安装并运行",depsUnsupportedTitle:"当前引擎无法安装外部库",depsUnsupportedMsg:"代码引用了尚未安装的包：{packages}",depsUnsupportedHint:"Pyodide 引擎只能使用内置的常用库，安装本机 Python 解释器后即可用 pip 安装。",depsUnsupportedHintWeb:"受限于 Pyodide 引擎限制，当前网页端只能使用自带的常用库。若需要使用更多第三方包，请改用桌面版。",depsInstallPython:"安装本机 Python 解释器",pkgReferencedHint:"代码中已引用",confirmDeleteTitle:"确认删除",confirmDeleteMsg:"确定要删除 {name} 吗？此操作无法撤销。",confirmDeleteFolderMsg:"确定要删除文件夹 {name} 及其全部内容吗？此操作无法撤销。",unsavedChangesTitle:"未保存的更改",conflictTitle:"文件已被外部修改",conflictMsg:"“{name}”在磁盘上已被其他程序修改。继续保存将覆盖这些修改。",conflictOverwrite:"覆盖保存",unsavedChangesMsg:"文件 {name} 存在未保存的更改。是否在关闭前保存？",dontSave:"不保存",cancel:"取消",toastFileSaved:"已保存文件 {name}",toastExportedPath:"{name} 已导出",toastExportedBrowser:"已导出到下载文件夹",toastExportFailed:"导出失败：",tempWorkspaceSaved:"运行用的临时工作区已保存到：{path}",toastImported:"已成功打开文件",loadingStart:"正在启动应用程序",loadingScanningWorkspace:"扫描工作区…",loadingCreatingWorkspace:"创建本地工作区文件夹…",loadingCreatingVirtualWorkspace:"创建虚拟工作区…",loadingEnsuringPluginDir:"创建插件目录…",loadingRestoringSession:"恢复上次会话…",toastSelectTutorialText:"请先选中要复制的文本",toastCopiedSelection:"已复制选中文本",toastCopiedToClipboard:"已复制到剪贴板",toastNoTerminalOutput:"终端暂无输出",toastCopiedTerminalInfo:"已复制终端信息",toastCopyFailed:"复制失败，请重试",toastSelectEditorText:"请先选中要复制的文本",toastOpenWorkspaceFirst:"请先打开一个本地工作区",toastRevealFailed:"无法打开资源管理器: ",toastImportFailed:"导入失败: ",toastWorkspaceOpened:"已打开本地工作区",toastWorkspaceOpenFailed:"打开工作区失败: ",toastTutorialCodeLoaded:"已加载教程代码至编辑器",toastTutorialCodeKept:"已保留编辑器中的作答内容",toastNotQuizCode:"当前不是测验代码，无法检查",toastOpenQuizCode:"请先打开测验代码",toastRunError:"运行出错，请查看终端中的错误信息",toastRunnerBusy:"已有程序在运行，请先停止再试",toastDemoUnsupported:"演示模式无法执行这段代码，请查看终端中的提示",toastQuizPassed:"测验通过，输出完全正确！",toastQuizFailed:"输出与预期不符，请查看对比详情",correspondingTutorial:"对应教程",quizSuffix:"（测验）",kindKeyword:"关键字",kindBuiltin:"内置",kindModule:"模块",kindSnippet:"片段",kindIdentifier:"标识符",completionDetailIfMain:"程序入口",completionDetailDef:"定义函数",completionDetailClass:"定义类",completionDetailFor:"for 循环",completionDetailIf:"if 分支",completionDetailReadFile:"读取文件",completionDetailTry:"异常处理",completionDetailCallable:"函数/类",completionDetailVariable:"变量",completionDetailKeyword:"关键字",completionDetailBuiltin:"内置函数",completionDetailModule:"标准库模块",completionDetailPluginSnippet:"插件片段",toastCopiedAll:"已复制全部内容",toastSelectToCut:"请先选中要剪切的内容",toastClipboardUnavailable:"无法读取剪贴板，请使用 Ctrl+V 粘贴",tabUnsavedTitle:"未保存修改",tabCloseTitle:"关闭标签页",tabScrollLeft:"向左滚动标签列表",tabScrollRight:"向右滚动标签列表",undoTitle:"撤销",redoTitle:"重做",splitEditorRight:"左右拆分编辑器",splitEditorDown:"上下拆分编辑器",split:"拆分",resetLayout:"恢复默认布局",resetPaneSizes:"重置分栏比例",detachGroup:"将标签组分离为窗口",detachGroupFromLayout:"将标签组分离为窗口",openTutorialPane:"打开教程分栏",openQuizPane:"打开测验分栏",collapseTutorialPane:"折叠教程分栏",tutorialEditorPaneEmptyTitle:"教程分栏",tutorialEditorPaneEmptyText:"在教程中选择一篇文章后，这里会显示正文。",groupDetachedTitle:"编辑器组已分离",groupDetachedText:"这个编辑器组正在独立窗口中编辑，主窗口保留布局位置。",reattachGroup:"停靠",detachedWindowTitle:"独立编辑器",detachedConnecting:"正在连接主窗口…",detachedConnectFailed:"无法连接主窗口，请从主窗口重新分离。",detachedCloseUnsaved:"该文件有未保存修改，仍要关闭吗？",toastDetachedWindow:"已在新窗口中打开编辑器组",toastDetachWindowFailed:"无法创建窗口，已恢复原布局",toastReattachedWindow:"编辑器组已重新停靠",closeEditorGroup:"关闭当前编辑组",cursorPositionText:"第 {line} 行，第 {col} 列",engineLabelDefault:"Pyodide",findPrevTitle:"上一个",findNextTitle:"下一个",closeTitle:"关闭",chartPreviewTitle:"图表预览",completionConfirm:"补全",completionInvoke:"唤起",quizAnswerCorrectDesc:"已通过，返回测验",checkAnswer:"检查答案",outputTerminalTitle:"输出",fontSizeIncrease:"增大编辑器字体",fontSizeDecrease:"减小编辑器字体",tracebackExpand:"展开完整错误信息",tracebackCollapse:"收起完整错误信息",diagnosticsProblems:"问题",diagnosticsNoProblems:"没有发现问题",diagnosticsLine:"行 {line}:{col}",diagnosticsErrorsTitle:"代码检查：{count} 个错误",diagnosticsWarningsTitle:"代码检查：{count} 个警告",diagnosticsErrorsHint:"代码检查：{count} 个错误，点击查看问题",diagnosticsWarningsHint:"代码检查：{count} 个警告，点击查看问题",editorGroupUnavailable:"编辑器组不可用",tutorialBrand:"教程",chartPreviewOpen:"点击查看大图",infoExtractingFile:"[INFO] 提取文件树中的文件：{name}",helpTitle:"使用帮助",helpGotIt:"确定",helpBasicsTitle:"基础操作",helpBasicsText:`通过左侧文件树或工具栏“新建文件 / 新建文件夹”创建项目文件；右键文件可重命名、删除、运行或导出。
打开文件后在编辑区编写代码，点击工具栏“执行”按钮运行当前脚本，输出显示在下方终端面板。`,helpShortcutsTitle:"常用快捷键",helpShortcutsText:`Ctrl+S 保存当前文件
Ctrl+Z / Ctrl+Y 撤销与重做
Shift+Alt+F 格式化当前文档（补空格 + 按语法重排缩进）
Tab / Shift+Tab 缩进 / 反缩进当前行或选中行
回车按语法结构自动缩进，退格一次删掉一级缩进
工具栏查找 / 替换按钮可搜索与批量替换文本
Ctrl+滚轮 调节编辑器字号（需在设置中开启）`,helpConsoleTitle:"交互式终端",helpConsoleText:"侧边栏“交互终端”进入 REPL：直接在显示区输入 Python 语句并按回车执行；↑ / ↓ 翻阅历史命令；输出可选中复制，右上角按钮清空记录。",helpPackagesTitle:"扩展包管理",helpPackagesText:"“扩展包”页面搜索 PyPI / Pyodide 包名，一键安装纯 Python 扩展包，安装后即可在代码中 import 使用。",helpTutorialTitle:"教程与测验",helpTutorialText:"“教程”页面内置 Python 入门课程与课后测验；测验代码通过“检查答案”按钮自动校验输出。",helpSettingsTitle:"偏好设置",helpSettingsText:"“设置”页面可调整外观主题、代码配色、字号、Tab 宽度等，所有修改即时生效并自动保存。",backToLearnHome:"返回学习首页",backToPrevious:"返回上一步",confirmLeaveQuiz:"当前测验还没做完，确定离开吗？已作答的进度会保留。",confirmOverwriteDemo:"编辑器中的 tutorial_demo.py 已有内容，载入新示例会覆盖它。是否继续？",progressQuizPassed:"测验已通过 {done}/{total}",quizAfterClass:"课后测验",quizScoreText:"答对 {correct} / {total}",quizEmpty:"该章节暂无测验题目。",questionIndexText:"第 {n} 题",questionTypeChoice:"选择题",questionTypeMulti:"多选题",questionTypeBlank:"填空题",questionTypeOrder:"排序题",questionTypeCode:"代码题",blankLabel:"第 {n} 空",blankPlaceholder:"填写答案",moveUp:"上移",moveDown:"下移",answerCorrect:"回答正确",answerWrong:"回答错误",codePassed:"已通过",codeFailed:"未通过",notAnswered:"未作答",putInEditor:"放入编辑器作答",codeActionHint:"在编辑器窗口中修改代码，点击右侧代码题栏底部的“检查答案”校验输出",choiceSubmitted:"选择题已全部通过",submitQuizText:"提交测验",quizNeedAllAnswers:"先把每道题都答完再提交",quizResubmit:"重新提交",quizQuestionRetry:"改好答案后重新提交，不需要整组重做",quizProgressAnswered:"进度： {answered}/{total}",quizProgressPassed:"已通过： {passed}/{total}",quizSubmitPassed:"测验已全部通过",quizSubmitScore:"测验已全部提交（答对 {correct} / {total}）",quizResetDone:"测验已重置，可重新作答；文章完成状态保留",retakeQuiz:"重新测验",nextSectionBtn:"下一节",breadcrumbQuizCatalog:"目录",quizDirectoryTitle:"测验目录",quizDirectorySubtitle:"每节课后完成测验，巩固所学知识",scoreNone:"暂无",quizDoneTitle:"测验已完成",toggleQuizCatalog:"切换测验目录",quizShort:"测验",noTutorialMatch:"未找到匹配的教程内容",locateCurrentTopic:"定位当前课程在目录中的位置",progressTopicsDone:"完成 {done}/{total}",progressTopicsTooltip:"已完成主题数 / 课程主题总数",progressQuizAverage:"测验均分 {score}%",progressNoQuiz:"暂未测验",progressQuizTooltip:"已作答测验的平均得分",tocTitle:"目录",tocOpen:"打开目录",readingTimeText:"{time} 分钟",keyTakeaways:"核心要点",markComplete:"标记为完成",markedComplete:"已完成",completeQuizTitle:"完成本节测验",quizBtn:"测验",quizTaskTitle:"代码题",quizTaskCode:"起始代码",quizTaskExpected:"期望输出",returnToQuiz:"返回测验",returnToQuizHint:"刚才的测验还没结束，可以继续作答。",backToTop:"回到顶部",tutorUrl:"学习 / ",tutorialSearchPlaceholder:"搜索主题、函数或方法…",learnSearchPlaceholder:"搜索主题、函数、方法或 API…",searchGroupSection:"正文（{count}）",searchGroupApi:"函数 / 方法 / API（{count}）",searchGroupTopic:"主题（{count}）",searchKindSection:"正文",searchNoResult:"没有找到匹配的内容",searchKindFunction:"函数",searchKindMethod:"方法",searchKindModule:"模块",searchKindKeyword:"关键字",searchKindException:"异常",searchKindCommand:"命令",searchKindApi:"API",tutorialClickToRun:"点击在编辑器中直接运行",tutorialTipsTitle:"学习小贴士",viewArticles:"文章",learnWelcomeTitle:"开始学习",learnWelcomeText:"选择一个系列开始阅读，并通过测验检验掌握程度",learnResumeLabel:"继续学习",learnResumeContinue:"继续",learnNextStepLabel:"建议文章",learnNextStepRead:"阅读",learnNextStepDone:"所有系列都已完成，可以挑一篇做测验巩固，或重读感兴趣的内容。",learnSeriesStageCount:"{count} 个阶段",learnSeriesProgress:"{done}/{total} 篇已完成",learnSeriesQuizAvg:"测验平均 {score}%",learnSeriesQuizNone:"暂无测验成绩",learnEnterSeries:"进入系列",learnSeriesPending:"内容整理中",tutorialExpandCatalog:"展开教程大纲",tutorialCollapseCatalog:"收起教程大纲",tutorialInteractiveExample:"交互式示例代码",tutorialCodeSnippet:"代码片段",tutorialImportAndRun:"导入运行",tutorialRunInIDE:"在 IDE 中运行代码",tutorialPrevious:"上一页",tutorialNext:"下一页",engineLocal:"Python {version}",enginePyodide:"Pyodide · Python {version}",runLocalPython:"调用本机解释器 {version} 执行...",processExited:"[INFO] 进程已结束，退出码 {code}，耗时 {duration}ms",replSessionEnded:"[INFO] REPL 会话已结束",replStartFailed:"无法启动本地 REPL: {err}",pipInstalledOk:"[Pip] 已通过 pip 安装 {name}",pipInstallFailed:"[Pip] 安装 {name} 失败（退出码 {code}）",pipError:"[Pip] {err}",pyodideLoading:"[INFO] 尝试加载本地 Pyodide WASM 引擎...",pyodideCdnUnavailable:"Pyodide 引擎加载失败",pyodideInitTimeout:"Pyodide WASM 引擎初始化超时，检查你的网络",pyodideNotInitialized:"Pyodide 未初始化",pyodideImageCaptureFailed:"[ERROR] 图片采集失败：",pyodideBackendPrepareFailed:"[ERROR] 绘图后端准备失败：",pyodideHelpHint:"帮助：使用 help(对象) 查看对象的文档。",missingCjkFontHint:"[提示] 系统里没有找到中文字体，图上的中文会显示成方框",pyodideStopped:"[INFO] 已停止 WASM 引擎执行，Python 会话已重置（变量与已加载的包需重新执行 / 加载）。",pyodideInputCanceled:"[INFO] 已取消输入，本次执行中止。",pyodideInputTooMany:"输入次数超过上限，已自动中止执行。",pyodideReplInputUnsupported:"[INFO] WASM 引擎的交互终端暂不支持 input()，请把代码放入编辑器运行。",runnerBusy:"[INFO] 已有程序在运行，请先停止当前运行再试。",demoModeRunning:"[演示模式] 正在以演示引擎执行（非真实 Python 运行）...",demoExecuted:"[演示模式] 演示引擎执行结束（非真实 Python 运行，结果仅供演示）。",demoUnsupportedWarning:"[演示模式] 警告：代码中有 {count} 处语句无法由演示引擎执行（第 {lines} 行），这些语句运行结果不完整。",replErrorMsg:"[REPL Error] {err}",pyodideInstallingPkg:"[INFO] 正在通过 Pyodide 安装包 '{name}'",pyodideInstalledPkg:"[INFO] 成功安装包 '{name}'",pyodideInstalledVersion:"[INFO] {name} 当前版本 {version}",pyodideInstallFail:"[ERROR] 安装包 '{name}'失败。错误: {err}",pyodideVersionPinned:"[INFO] {name} 使用 Pyodide 锁定版本 {version}，已忽略指定的其他版本。",pyodideInstallNoWheel:"没有可用的安装包：该包可能不是纯 Python 包，或没有 wasm 版本。",pyodideInstallNetwork:"下载失败：请检查网络，或稍后重试。",pyodideInvalidPackage:"无法识别的包名或路径。",pyodideInstallVerifyFail:"安装后自检失败：包没有真正进入当前运行环境。",pyodideHttpPatched:"[INFO] 已启用 Pyodide 网络兼容层（pyodide-http），requests / urllib3 现在可以联网。",demoPkgRegistered:"[演示模式] 包 '{name}' 仅登记记录，未真实安装；代码中 import 该包仍会失败。",errorSummaryPrefix:"错误摘要：",syntaxError:"语法错误",errorLocation:"（{file} 第 {line} 行）",processFinishedCode:"[INFO] 进程已完成并退出，代码 0 ，完成时间 {duration}ms",invalidFileName:'文件名不能包含 \\ / : * ? " < > | 或 .. 等字符',moveNameConflict:"目标文件夹中已存在同名文件或文件夹",pkgInstallFailedMsg:"安装 {name} 失败，详情见终端输出",replWelcomeDemo:`[演示模式] Python 3.11 演示引擎
Type "help" for more information.`,replWelcomePyodide:`Python (Pyodide WASM Runtime)
Type "help", "copyright", "credits" or "license" for more information.`,replWelcomePyodideVersioned:`Python {version} (Pyodide WASM Runtime)
Type "help", "copyright", "credits" or "license" for more information.`,replWelcomeLocal:'{label} — Type "help", "copyright", "credits" or "license" for more information.',quizCompareTitle:"输出对比",quizExpectedTitle:"期望输出",quizActualTitle:"目前输出",welcomeDialogTitle:"欢迎使用 Python You",welcomeDialogText:`无需安装 Python 即可开始学习与运行代码。

同时，教程板块内置 7 大阶段系统课程与课后测验，方便一键导入编辑器运行。`,enterWorkspace:"进入工作区",startLearning:"转到教程",webEnvBanner:"网页模式：代码与学习进度将保存在本地。",mobileTutorialOnly:"手机端仅支持阅读教程，编辑与运行请使用桌面端浏览器。",detachUnsupportedWeb:"网页端不支持独立窗口。",clearData:"清除本地数据",clearDataSubtitle:"删除工作区、设置、会话与教程进度等所有本地数据，并重置为首次启动状态",clearDataConfirmTitle:"确认清除本地数据",clearDataConfirmMsg:`将删除工作区、配置、会话与教程进度等所有本地数据，并重置为首次启动状态。
此操作无法撤销。`,clearDataConfirm:"确认清除",statusIdle:"就绪",statusDetectingPython:"检测本机 Python 解释器…",statusLoadingPyodide:"加载 Pyodide 引擎…",statusApplyingInterpreter:"正在应用解释器设置…",statusInstallingPkg:"正在安装 {name}…",backendTasksTitle:"后台任务",backendTasksEmpty:"无任务",backendTaskRunning:"进行中",backendTaskDone:"完成",backendTaskFailed:"失败",notificationsEmpty:"暂无通知",notificationSectionTitle:"通知",clearNotifications:"清除通知",otherFilesMatches:"其他文件：{count} 处匹配",jump:"跳转",formatDoc:"格式化文档",formattedDoc:"已格式化文档",formatDocPythonOnly:"格式化仅支持 Python 文件（.py）",pluginSearchPlaceholder:"搜索插件...",pluginScanned:"已扫描到 {count} 个插件",pluginScannedWithSkipped:"已扫描到 {count} 个插件，跳过 {skipped} 个无效插件",pluginScanFailed:"扫描插件失败：{error}",pluginUninstalled:"已移除插件：{name}",pluginRemove:"移除",pluginRemoveTitle:"移除插件",pluginRemoveConfirm:"从列表中移除「{name}」？插件文件夹会保留，可再次扫描添加。",pluginEmptyHint:"暂无已安装的插件，请将插件文件夹放入与 WorkSpace 同级的 plugins/ 目录后点击「扫描插件」",pluginSettings:"插件管理",pluginSettingsSubtitle:"管理已安装的插件，扩展应用功能",pluginPanelSubtitle:"由插件提供的自定义面板",pluginSectionThemes:"主题",pluginSectionSettings:"插件设置",pluginActionScan:"扫描插件",pluginActionOpenFolder:"打开插件目录",pluginActionRemove:"移除",pluginActionDetails:"详情",pluginActionCollapse:"收起",pluginActionReloadOne:"重载",pluginActionReveal:"打开目录",pluginActionRegrant:"重新授权",pluginStatusActive:"运行中",pluginStatusDisabled:"已禁用",pluginStatusError:"有错误",pluginStatusPending:"待启用",pluginPermissionsCount:"{count} 项权限",pluginNoPermissions:"该插件未声明额外权限",pluginEnableTitle:"启用插件",pluginEnableMessage:"「{name}」正在请求以下能力：",pluginEnableConfirm:"启用并授权",pluginEnabledToast:"已启用插件：{name}",pluginDisabledToast:"已禁用插件：{name}",pluginReloadedToast:"已重新加载插件",pluginTrustedWarning:"插件脚本运行在主窗口中，可访问页面与本地能力。请确认只启用你信任的插件。",pluginTrustedWarningTitle:"请确认插件来源",pluginIsolatedNote:"isolated 运行时尚不可用，当前按 trusted 加载。",pluginEmptyPluginList:"没有匹配的插件",pluginFilterAll:"全部",pluginFilterActive:"已激活",pluginFilterInactive:"未激活",pluginFolderUnavailable:"当前没有打开本地工作区，无法定位插件目录",pluginSourceDir:"目录",pluginSettingReset:"恢复默认",pluginDiagnosticMissingId:"清单缺少 id / name",pluginDiagnosticInvalidManifest:"插件清单无效，已跳过",pluginDiagnosticDuplicateId:"id「{id}」重复，已忽略 {folder}",pluginDiagnosticIsolatedFallback:"isolated 运行时尚不可用，本次按 trusted 加载",pluginDiagnosticPermissionAdded:"清单新增权限 {permissions}，插件已停用，需要重新启用并确认",pluginDiagnosticScanName:"插件扫描",pluginDiagnosticScanFailed:"扫描插件失败",pluginDiagnosticCssReadFailed:"样式文件读取失败：{file}",pluginDiagnosticScriptPathInvalid:"脚本路径不合法：{file}",pluginDiagnosticScriptReadFailed:"脚本读取失败：{file}",pluginDiagnosticScriptActivateFailed:"脚本激活失败：{file}",pluginDiagnosticScriptInitFailed:"插件脚本初始化失败",pluginHostNotReady:"插件宿主尚未就绪",pluginHostRunCommand:"执行命令「{name}」",pluginHostPermissionUndeclared:"未声明权限 {permission}，调用已被拒绝",pluginHostPermissionDenied:"插件「{name}」没有 {permission} 权限",pluginActivityShortcut:"快捷键执行「{name}」",pluginActivityNav:"运行导航项「{name}」",pluginActivityToolbar:"运行工具栏按钮「{name}」",pluginActivityStatusBar:"运行状态栏项「{id}」",pluginActivityContextMenu:"运行右键菜单项「{name}」",pluginPerm_ui_toast:"显示通知与确认框",pluginPerm_ui_statusbar:"添加状态栏项",pluginPerm_ui_toolbar:"添加工具栏按钮",pluginPerm_ui_nav:"添加导航项",pluginPerm_ui_commands:"注册命令与快捷键",pluginPerm_ui_contextmenu:"添加右键菜单项",pluginPerm_ui_panel:"注册导航面板",pluginPerm_ui_settings:"注册插件设置",pluginPerm_editor_read:"读取当前编辑器内容",pluginPerm_editor_write:"修改编辑器内容",pluginPerm_workspace_read:"读取工作区文件",pluginPerm_workspace_write:"写入、删除或重命名工作区文件",pluginPerm_theme_apply:"切换主题或设置 CSS 变量",pluginPerm_tutorials_register:"注册教程与测验",pluginPerm_storage:"保存插件私有数据",pluginPerm_python_run:"运行 Python 代码",commandPaletteTitle:"命令面板",commandPalettePlaceholder:"搜索命令…",commandPaletteEmpty:"没有匹配的命令",commandPaletteNavigate:"选择",commandPaletteRun:"执行",commandGroupView:"导航",commandGroupFile:"文件",commandGroupEditor:"编辑器",commandGroupRun:"运行",commandGroupPlugin:"插件",commandReloadPlugins:"重新扫描插件"},Ga={zh:ya},el="zh",$o=$(el),ld=["zh"];function tl(){return Ga[$o.value]||Ga[el]}function cd(){return $o.value}function dd(e){ld.includes(e)&&($o.value=e,typeof document<"u"&&(document.documentElement.lang=e==="zh"?"zh-CN":e))}function je(e){return tl()[e]||ya[e]||e}function yt(e,t){let n=tl()[e]||ya[e]||e;for(const[i,o]of Object.entries(t))n=n.split(`{${i}}`).join(String(o));return n}function kt(){return{t:je,tf:yt,locale:zc($o),setLocale:dd,getLocale:cd}}const nl=/(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)\s*(kB|MB|GB)/i,sl=/(\d{1,3})\s*%/,ud=/eta\s+\d+:\d{2}/;function pd(e){return e?e.includes("━")||e.includes("╸")||nl.test(e)||ud.test(e)?!0:sl.test(e)&&e.trim().length<=24:!1}function md(e){const t=e.match(nl);if(t){const i=parseFloat(t[1]),o=parseFloat(t[2]);if(o>0)return Math.max(0,Math.min(100,Math.round(i/o*100)))}const n=e.match(sl);if(n){const i=parseInt(n[1],10);if(i>=0&&i<=100)return i}return null}const Ve=()=>Math.random().toString(36).substring(2),fd=/^([A-Za-z_][A-Za-z0-9_.]*)\s*:\s*(.+)$/,gd=/^([A-Za-z_][A-Za-z0-9_.]*)$/;function il(e){const t=e.split(/\r?\n/).map(n=>n.trimEnd());for(let n=t.length-1;n>=0;n--){const i=t[n].match(fd),o=i?null:t[n].match(gd);if(!i&&!o)continue;let l="";for(let u=n-1;u>=0;u--){const f=t[u].match(/File "([^"]+)".*line (\d+)/);if(f){const y=f[1].split(/[\\/]/).pop()||f[1];l=yt("errorLocation",{file:y,line:f[2]});break}}return o&&!l?null:`${(i||o)[1]}${i?`：${i[2]}`:""}${l}`}return null}function zi(e,t){const n=il(t);e({id:Ve(),type:"error",text:n?`${je("errorSummaryPrefix")}${n}`:t,timestamp:new Date().toLocaleTimeString()}),n&&n!==t&&e({id:Ve(),type:"error",text:t,collapsible:!0,timestamp:new Date().toLocaleTimeString()})}const Va=e=>{let t="";const n=()=>{t&&(zi(e,t.replace(/\n$/,"")),t="")},i=/^(Traceback \(most recent call last\):|\s+File ")/,o=p=>{const u=/^(?:>>>|\.\.\.)[ \t]+/.exec(p);return u&&i.test(p.slice(u[0].length))?p.slice(u[0].length):p};return{push:(p,u=!1)=>{const f=o(p);if(!t&&!i.test(f)){e({id:Ve(),type:"stderr",text:u?f:f+`
`,partial:u||void 0,timestamp:new Date().toLocaleTimeString()});return}t+=u?f:f+`
`,!u&&il(t)&&n()},flush:n}},hd="@@PYSTUDIO_IMG@@",ol=e=>{const t=[];for(const n of e){const i=t[t.length-1],o=(i==null?void 0:i.open)&&i.out.type===n.type&&!i.out.image&&!n.image&&!n.collapsible;if(o&&n.partial){i.text+=n.text;continue}if(o&&!n.partial){i.text+=n.text,i.open=!1;continue}t.push({key:n.id,out:n,text:n.text,open:!!n.partial})}return t},vd=e=>{const t=[[]];let n=0,i=0,o=0;const l=e.length;for(;o<l;){const p=e[o];if(p==="\x1B"){const u=e[o+1];if(u==="["){let f=o+2;for(;f<l&&!(e.charCodeAt(f)>=64&&e.charCodeAt(f)<=126);)f++;o=f<l?f+1:l}else if(u==="]"){let f=o+2;for(;f<l&&e[f]!=="\x07"&&!(e[f]==="\x1B"&&e[f+1]==="\\");)f++;o=f<l?e[f]==="\x07"?f+1:f+2:l}else o+=2;continue}if(p==="\r"){i=0,o++;continue}if(p==="\b"){i>0&&(t[n].splice(i-1,1),i--),o++;continue}if(p===`
`){t.push([]),n++,i=0,o++;continue}t[n][i]=p,i++,o++}return t.map(p=>p.join("")).join(`
`)},ho=e=>vd(e.text),co=(e={})=>{const t=e.emitPartial!==!1;let n="",i=0;return{push(o,l){const p=n+o,u=[];let f="";if(l){const y=p.split(`
`),I=y.pop()??"";y.forEach((O,N)=>u.push(N===0?O.slice(i):O)),n=I,y.length>0&&(i=0),t&&!n.startsWith(hd)&&(f=n.slice(i),y.length===0&&(i=n.length))}else{if(n===""){const y=p.split(`
`),I=y.pop()??"";y.forEach((O,N)=>u.push(N===0?O.slice(i):O)),u.push(I.slice(i))}else if(i===0){let y=p;y.endsWith(`
`)&&(y=y.slice(0,-1)),u.push(y)}else u.push(p.slice(i));n="",i=0}return{completeLines:u,partialText:f}}}};class yd{constructor(){Ue(this,"store",{})}get length(){return Object.keys(this.store).length}clear(){this.store={}}getItem(t){return Object.prototype.hasOwnProperty.call(this.store,t)?this.store[t]:null}key(t){return Object.keys(this.store)[t]||null}removeItem(t){delete this.store[t]}setItem(t,n){this.store[t]=String(n)}}function bd(){try{if(typeof window<"u"&&window.localStorage){const e="__python_you_storage_test__";return window.localStorage.setItem(e,e),window.localStorage.removeItem(e),window.localStorage}}catch{}return new yd}const Re=bd(),al="python_you_installed_packages";function rl(e){return`${al}:${e}`}const Ka=new Set(["sys","os","math","random","time","datetime","json","re","string","collections","functools","itertools","typing","io","pathlib","copy","struct","enum","dataclasses","abc","ast","asyncio","base64","hashlib","unittest","logging","traceback","inspect","threading","queue","subprocess","csv","xml","urllib","http","socket","sqlite3","tempfile","shutil","glob","select","signal","errno","getpass","platform","types","weakref","gc"]),Qa={sklearn:"scikit-learn",bs4:"beautifulsoup4",PIL:"pillow",cv2:"opencv-python",yaml:"pyyaml",requests_mock:"requests-mock"};function ba(e){if(!e)return[];const t=new Set,n=e.split(`
`);for(const i of n){const o=i.trim();if(!o||o.startsWith("#"))continue;let l=o.match(/^import\s+([a-zA-Z0-9_,\s.]+)/);if(l&&l[1]){const p=l[1].split(",");for(const u of p){const f=u.trim().split(".")[0].split(/\s+as\s+/)[0].trim();if(f&&!Ka.has(f)){const y=Qa[f]||f;t.add(y)}}continue}if(l=o.match(/^from\s+([a-zA-Z0-9_.]+)\s+import/),l&&l[1]){const p=l[1].split(".")[0].trim();if(p&&!Ka.has(p)){const u=Qa[p]||p;t.add(u)}}}return Array.from(t)}function _d(e){const t=new Set;function n(i){for(const o of i)o.isFolder&&o.children?n(o.children):!o.isFolder&&o.name.endsWith(".py")&&o.content&&ba(o.content).forEach(p=>t.add(p))}return n(e),Array.from(t)}function Di(e="native"){try{const t=Re.getItem(rl(e));if(t){const n=JSON.parse(t);if(Array.isArray(n))return n}if(e==="native"){const n=Re.getItem(al);if(n){const i=JSON.parse(n);if(Array.isArray(i))return i}}}catch{}return[]}function _a(e,t="native"){try{Re.setItem(rl(t),JSON.stringify(Array.from(new Set(e))))}catch{}}function la(e,t){const n=Array.from(new Set([...Di(t),e]));return _a(n,t),n}function xd(e,t){const n=Di(t).filter(i=>i!==e);return _a(n,t),n}function wd(e){const t=new Set,n=i=>{for(const o of i)o.isFolder?o.children&&n(o.children):o.name.endsWith(".py")&&t.add(o.name.slice(0,-3))};return n(e),t}const ll="python_you_recent_packages",kd=20;function Pi(){try{const e=Re.getItem(ll);if(e){const t=JSON.parse(e);if(Array.isArray(t))return t.filter(n=>n&&typeof n.name=="string"&&typeof n.at=="number")}}catch{}return[]}function Ya(e){const t=e.trim().toLowerCase();if(!t)return;const n=Pi().filter(i=>i.name!==t);n.unshift({name:t,at:Date.now()});try{Re.setItem(ll,JSON.stringify(n.slice(0,kd)))}catch{}}function Ja(e,t){const n=_d(e),i=[];return Array.from(new Set([...n,...i]))}function cl(e){const t=(e||"").trim();if(!t)return[];try{const n=JSON.parse(t),i=Math.max(1,Math.trunc(Number(n.line)||1)),o=Math.max(1,Math.trunc(Number(n.col)||1)),l=Math.max(i,Math.trunc(Number(n.endLine)||i));let p=Math.max(1,Math.trunc(Number(n.endCol)||o+1));return l===i&&p<=o&&(p=o+1),[{line:i,col:o,endLine:l,endCol:p,message:String(n.message||je("syntaxError")),severity:"error",source:"syntax"}]}catch{return[{line:1,col:1,endLine:1,endCol:2,message:t.slice(0,300),severity:"error",source:"syntax"}]}}const Ot=Ts({byTab:{},jumpSeq:0,jumpTabId:"",jumpLine:1,jumpCol:1,problemsSeq:0}),Td=W(()=>Object.values(Ot.byTab).filter(e=>e.list.length>0).sort((e,t)=>e.name.localeCompare(t.name))),Qn=W(()=>{let e=0,t=0;for(const n of Object.values(Ot.byTab))for(const i of n.list)i.severity==="error"?e+=1:i.severity==="warning"&&(t+=1);return{errors:e,warnings:t,total:e+t}});function Ed(e,t,n,i){if(e){if(!n.length){delete Ot.byTab[e];return}Ot.byTab[e]={tabId:e,name:t,path:i,list:n}}}function ys(e){if(!e){Ot.byTab={};return}delete Ot.byTab[e]}function Id(e,t,n){e&&(Ot.jumpTabId=e,Ot.jumpLine=t,Ot.jumpCol=n,Ot.jumpSeq+=1)}function Xa(){Ot.problemsSeq+=1}const Qt=()=>new Date().toLocaleTimeString(),Sd=(e,t)=>{const n=/\.plot\(|plt\.|pyplot|savefig|\.bar\(|\.scatter\(|\.hist\(/,i=l=>n.test(l)||ba(l).some(p=>p==="matplotlib"||p==="pylab");if(i(e))return!0;const o=l=>l.some(p=>p.isFolder?!!p.children&&o(p.children):p.name.endsWith(".py")&&i(p.content||""));return o(t)},Za=()=>`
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
                print(${JSON.stringify(je("missingCjkFontHint"))})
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
`,er="@@PYSTUDIO_IMG@@",tr=e=>e.startsWith(er)?"data:image/png;base64,"+e.slice(er.length):null,Pd=/^[>.\s]+$/;function Cd(e){const t=e.trim();return!t||t===">>>"||t==="..."?"":e.replace(/^\s*(>>>|\.\.\.)\s*/,"")}class $d{constructor(){Ue(this,"detected",null);Ue(this,"pythonAvailable",!1);Ue(this,"pythonVersion","");Ue(this,"listenerRegistered",!1);Ue(this,"listeners",{run:null,repl:null,pip:null});Ue(this,"replStarted",!1);Ue(this,"replStderr",null);Ue(this,"replStdout",co({emitPartial:!1}));Ue(this,"runStdout",co());Ue(this,"runOutput",null);Ue(this,"tempWorkspacePath",null);Ue(this,"runActive",$(!1));Ue(this,"capabilities",{streaming:!0,images:!0,stdin:!0,replStdin:!0,interrupt:"process",valueEcho:"repr"});Ue(this,"statusLabel",$(je("engineLabelDefault")));Ue(this,"versions",$([]));Ue(this,"enabled",!0);Ue(this,"onNotice");Ue(this,"pipListCache",null)}pushRunStdout(t,n){const i=this.runOutput;if(!i)return;const{completeLines:o,partialText:l}=this.runStdout.push(t,n);for(const p of o){const u=tr(p);i(u?{id:Ve(),type:"stdout",text:"",image:u,timestamp:Qt()}:{id:Ve(),type:"stdout",text:p+`
`,timestamp:Qt()})}l&&i({id:Ve(),type:"stdout",text:l,partial:!0,timestamp:Qt()})}resetReplBuffers(){var t;(t=this.replStderr)==null||t.sink.flush(),this.replStderr=null,this.replStdout=co({emitPartial:!1})}get supported(){return _e.available()}shortVersion(t){const n=t.match(/(\d+\.\d+)/);return n?n[1]:t}async detect(){if(this.detected!==null)return{available:this.pythonAvailable,version:this.pythonVersion};try{const t=await _e.detectPython();this.pythonAvailable=!!t.available,this.pythonVersion=t.version||"",this.versions.value=t.versions||[]}catch{this.pythonAvailable=!1}return this.detected=!0,this.statusLabel.value=this.pythonAvailable?yt("engineLocal",{version:this.shortVersion(this.pythonVersion)}):je("engineLabelDefault"),{available:this.pythonAvailable,version:this.pythonVersion}}async applyInterpreter(t){if(this.enabled=t!=="pyodide",t&&t!=="auto")try{await _e.selectPython(t)}catch{}this.detected=null,await this.detect(),t==="pyodide"&&(this.statusLabel.value=je("engineLabelDefault"))}async ensureListener(){this.listenerRegistered||(await _e.onPythonEvent(t=>{const n=this.listeners[t.session];n&&n(t.kind,t.text,t.partial)}),this.listenerRegistered=!0)}async resolveCwd(t,n){var l;if(n)return n;if(this.tempWorkspacePath)return this.tempWorkspacePath;const i=t.map(p=>({path:p.path,content:p.content||"",isFolder:p.isFolder})),o=await _e.materializeWorkspace(i);return this.tempWorkspacePath=o,(l=this.onNotice)==null||l.call(this,yt("tempWorkspaceSaved",{path:o})),o}async runCode(t,n,i,o){if(this.listeners.run)return{success:!1,busy:!0,durationMs:0,failureKind:"interrupted"};const l=performance.now(),p="run";return await this.ensureListener(),i({id:Ve(),type:"system",text:yt("runLocalPython",{version:this.pythonVersion||""}),timestamp:Qt()}),new Promise(async u=>{this.runActive.value=!0;const f=Va(i);this.runOutput=i,this.runStdout=co(),this.listeners[p]=(y,I,O=!1)=>{if(y==="stdout")this.pushRunStdout(I,O);else if(y==="stderr")f.push(I,O);else if(y==="done"){f.flush(),this.listeners[p]=null,this.runActive.value=!1;const N=Math.round(performance.now()-l);i({id:Ve(),type:"system",text:yt("processExited",{code:I,duration:N}),timestamp:Qt()}),u({success:I==="0",durationMs:N,failureKind:I==="0"?void 0:"exitCode"})}else y==="error"&&(f.flush(),this.listeners[p]=null,this.runActive.value=!1,zi(i,I),u({success:!1,durationMs:Math.round(performance.now()-l),failureKind:"exception"}))};try{const y=await this.resolveCwd(n,o),I=Sd(t,n)?Za()+`
`:"";await _e.runPython(I+t,y)}catch(y){this.listeners[p]=null,this.runActive.value=!1,i({id:Ve(),type:"error",text:(y==null?void 0:y.message)||String(y),timestamp:Qt()}),u({success:!1,durationMs:Math.round(performance.now()-l),failureKind:"exception"})}})}writeRunInput(t){return this.pushRunStdout(t+`
`,!1),_e.runPythonInput(t)}forwardRepl(t,n,i,o=!1){if(t==="stdout"){const{completeLines:l}=this.replStdout.push(n,o);for(const p of l){const u=tr(p);if(u){i({id:Ve(),type:"stdout",text:"",image:u,timestamp:Qt()});continue}const f=Cd(p);f&&i({id:Ve(),type:"stdout",text:f+`
`,timestamp:Qt()})}}else if(t==="stderr"){if(Pd.test(n))return;(!this.replStderr||this.replStderr.onOutput!==i)&&(this.replStderr={sink:Va(i),onOutput:i}),this.replStderr.sink.push(n,o)}else t==="done"&&(this.resetReplBuffers(),this.replStarted=!1,this.listeners.repl=null,i({id:Ve(),type:"system",text:je("replSessionEnded"),timestamp:Qt()}))}async runREPL(t,n,i){const o="repl";if(await this.ensureListener(),this.listeners[o]=(l,p,u)=>this.forwardRepl(l,p,n,u),!this.replStarted)try{await _e.replStart(i,Za()),this.replStarted=!0}catch(l){this.replStarted=!1,this.listeners[o]=null,n({id:Ve(),type:"error",text:yt("replStartFailed",{err:(l==null?void 0:l.message)||l}),timestamp:Qt()});return}try{await _e.replInput(t)}catch(l){n({id:Ve(),type:"error",text:String((l==null?void 0:l.message)||l),timestamp:Qt()})}}runPipSession(t,n,i,o,l="install"){return new Promise(u=>{this.listeners.pip=(f,y)=>{if(f==="stdout"||f==="stderr"){if(pd(y)){o==null||o(md(y));return}/Installing collected packages/i.test(y)&&(o==null||o(null)),i({id:Ve(),type:f==="stdout"?"stdout":"stderr",text:y+`
`,timestamp:Qt()})}else if(f==="done"){this.listeners.pip=null;const I=y==="0",O=l==="uninstall"?I?yt("pipUninstalledOk",{name:n}):yt("pipUninstallFailed",{name:n,code:y}):I?yt("pipInstalledOk",{name:n}):yt("pipInstallFailed",{name:n,code:y});i({id:Ve(),type:"system",text:O,timestamp:Qt()}),this.pipListCache=null,u(I)}},t().catch(f=>{this.listeners.pip=null,i({id:Ve(),type:"error",text:yt("pipError",{err:(f==null?void 0:f.message)||f}),timestamp:Qt()}),u(!1)})})}async uninstallPackage(t,n,i){return await this.ensureListener(),this.runPipSession(()=>_e.pipUninstall(t),t,n,i,"uninstall")}async check(t){return cl(await _e.checkPython(t))}async loadPackage(t,n,i){return await this.ensureListener(),this.runPipSession(()=>_e.pipInstall(t),t,n,i)}async installFromFile(t,n,i,o){return await this.ensureListener(),this.runPipSession(()=>_e.pipInstallFile(t),n,i,o)}async installedPackages(t=!1){if(!t&&this.pipListCache)return this.pipListCache;try{const n=await _e.pipList();return this.pipListCache=new Set(n.map(i=>i.toLowerCase())),this.pipListCache}catch{return null}}async addInterpreter(t){const n=await _e.addInterpreter(t);return this.versions.value.some(i=>i.id===n.id)||(this.versions.value=[...this.versions.value,n]),n}async stop(){try{await _e.stopPython()}catch{}this.resetReplBuffers(),this.replStarted=!1,this.runActive.value=!1}}const pt=new $d,qd={streaming:!0,images:!0,stdin:!0,replStdin:!0,interrupt:"process",valueEcho:"repr"};class Rd{constructor(){Ue(this,"id","native");Ue(this,"capabilities",qd);Ue(this,"workspaceRootProvider",()=>null)}get runActive(){return pt.runActive.value}async available(){return!pt.supported||!pt.enabled?!1:(await pt.detect()).available}runScript(t,n,i){return pt.runCode(t,n,i,this.workspaceRootProvider())}check(t){return pt.check(t)}runStatement(t,n){return pt.runREPL(t,n,this.workspaceRootProvider())}requestInput(t){t!==null&&pt.writeRunInput(t).catch(()=>{})}loadPackage(t,n,i){return n?pt.loadPackage(t,n,i):Promise.resolve(!1)}uninstall(t,n,i){return n?pt.uninstallPackage(t,n,i).then(o=>o?"done":"failed"):Promise.resolve("failed")}listInstalled(t=!1){return pt.installedPackages(t)}installFromFile(t,n,i,o){return pt.installFromFile(t,n,i,o)}stop(){return pt.supported?pt.stop():Promise.resolve()}}function nr(e){const t=[],n=i=>{for(const o of i)o.isFolder?o.children&&n(o.children):t.push({path:o.path,content:o.content||""})};return n(e),t}const Ld="python_you_pyodide_base",Rn=()=>new Date().toLocaleTimeString(),Ad={streaming:!0,images:!0,stdin:!0,replStdin:!1,interrupt:"worker-reset",valueEcho:"string"},Co=class Co{constructor(t,n){Ue(this,"id","pyodide");Ue(this,"capabilities",Ad);Ue(this,"worker",null);Ue(this,"workerReady",!1);Ue(this,"workerLoading",!1);Ue(this,"initResolve",null);Ue(this,"initTimer",null);Ue(this,"lastInitError","");Ue(this,"checkResolve",null);Ue(this,"runtimePythonVersion","");Ue(this,"currentOp",null);this.stdinWaiting=t,this.stdinPrompt=n}get ready(){return this.workerReady}get loading(){return this.workerLoading}get lastError(){return this.lastInitError}get pythonVersion(){return this.runtimePythonVersion}available(){return Promise.resolve(this.workerReady)}ensureWorker(){if(this.worker)return this.worker;const t=new Worker(new URL("/Python-You/assets/pyodideWorker-Bo8PUo4I.js",import.meta.url),{type:"module"});return t.onmessage=n=>this.handleWorkerMessage(n.data),t.onerror=n=>{const i=n.message||je("pyodideCdnUnavailable");this.currentOp&&(zi(this.currentOp.onOutput,i),this.currentOp.resolve({success:!1}),this.currentOp=null),this.lastInitError=i,this.terminateWorker()},this.worker=t,t}terminateWorker(){var t;(t=this.worker)==null||t.terminate(),this.worker=null,this.workerReady=!1,this.workerLoading=!1,this.runtimePythonVersion=""}clearInitTimer(){this.initTimer!==null&&(clearTimeout(this.initTimer),this.initTimer=null)}failInit(t){var n;this.lastInitError=t,this.clearInitTimer(),this.workerLoading=!1,(n=this.initResolve)==null||n.call(this,!1),this.initResolve=null,this.terminateWorker()}handleWorkerMessage(t){var n,i,o,l,p;switch(t.type){case"ready":this.workerReady=!0,this.workerLoading=!1,this.runtimePythonVersion=t.pythonVersion||"",this.clearInitTimer(),(n=this.initResolve)==null||n.call(this,!0),this.initResolve=null;break;case"init-error":this.failInit(t.text);break;case"stdout":case"stderr":case"system":(i=this.currentOp)==null||i.onOutput({id:Ve(),type:t.type,text:t.text,partial:t.partial,timestamp:Rn()});break;case"error":this.currentOp&&zi(this.currentOp.onOutput,t.text);break;case"image":(o=this.currentOp)==null||o.onOutput({id:Ve(),type:"stdout",text:"",image:t.dataUrl,timestamp:Rn()});break;case"need-input":{this.stdinWaiting.value=!0,this.stdinPrompt.value=t.prompt||"";break}case"check-result":(l=this.checkResolve)==null||l.call(this,t.result),this.checkResolve=null;break;case"done":(p=this.currentOp)==null||p.resolve({success:t.success,value:t.value??null}),this.currentOp=null;break}}runInWorker(t,n){return new Promise(i=>{if(!this.worker){i({success:!1});return}this.currentOp={onOutput:n,resolve:i},this.worker.postMessage(t)})}init(t){if(this.workerReady)return Promise.resolve(!0);if(this.workerLoading)return Promise.resolve(!1);this.workerLoading=!0,this.lastInitError="",t==null||t({id:Ve(),type:"system",text:je("pyodideLoading"),timestamp:Rn()});const n=this.ensureWorker();return new Promise(i=>{this.initResolve=i,this.initTimer=setTimeout(()=>this.failInit(je("pyodideInitTimeout")),Co.PYODIDE_TIMEOUT_MS);let o="";try{o=Re.getItem(Ld)||""}catch{}n.postMessage({type:"init",packageBaseUrl:o})})}syncFileSystem(t){!this.workerReady||!this.worker||this.worker.postMessage({type:"sync-fs",files:nr(t)})}check(t){if(!this.workerReady||!this.worker)return Promise.resolve([]);const n=this.worker;return new Promise(i=>{const o=setTimeout(()=>{this.checkResolve===l&&(this.checkResolve=null),i([])},4e3),l=p=>{clearTimeout(o),i(cl(p))};this.checkResolve=l,n.postMessage({type:"check",code:t})})}async runScript(t,n,i){const o=performance.now();i({id:Ve(),type:"stdout",text:`
`,timestamp:Rn()});const l=await this.runInWorker({type:"run",code:t,files:nr(n)},i),p=Math.round(performance.now()-o);return i({id:Ve(),type:"stdout",text:`
`,timestamp:Rn()}),l.success&&i({id:Ve(),type:"system",text:yt("processFinishedCode",{duration:p}),timestamp:Rn()}),{success:l.success,durationMs:p}}async runStatement(t,n){const i=await this.runInWorker({type:"repl",statement:t},n);return i.value&&n({id:Ve(),type:"stdout",text:i.value,timestamp:Rn()}),i.value??void 0}requestInput(t){var n;(n=this.worker)==null||n.postMessage({type:"input",value:t})}async loadPackage(t,n,i){return(await this.runInWorker({type:"install",pkg:t},n??(()=>{}))).success}uninstall(t,n){return n==null||n({id:Ve(),type:"system",text:yt("pkgUninstalledListOnly",{name:t}),timestamp:Rn()}),Promise.resolve("list-only")}listInstalled(){return Promise.resolve(null)}async stop(){if(this.worker&&this.currentOp){const t=this.currentOp;this.currentOp=null,this.terminateWorker(),t.onOutput({id:Ve(),type:"system",text:je("pyodideStopped"),timestamp:Rn()}),t.resolve({success:!1})}}};Ue(Co,"PYODIDE_TIMEOUT_MS",15e3);let ca=Co;const vn=()=>new Date().toLocaleTimeString(),zd={streaming:!1,images:!1,stdin:!1,replStdin:!1,interrupt:"none",valueEcho:"string"};class Od{constructor(){Ue(this,"id","demo");Ue(this,"capabilities",zd);Ue(this,"demoScope",{})}available(){return Promise.resolve(!0)}async runScript(t,n,i){const o=performance.now();i({id:Ve(),type:"info",text:je("demoModeRunning"),timestamp:vn()});const l=[],p=[],u={math:{pi:Math.PI,e:Math.E,sqrt:Math.sqrt,sin:Math.sin,cos:Math.cos,factorial:f=>{let y=1;for(let I=2;I<=f;I++)y*=I;return y},gcd:(f,y)=>y===0?f:u.math.gcd(y,f%y)},sys:{version:"3.11.0 (Demo Mode)",platform:"browser"},json:{dumps:f=>JSON.stringify(f,null,2),loads:f=>JSON.parse(f)},random:{randint:(f,y)=>Math.floor(Math.random()*(y-f+1))+f},len:f=>f?f.length??Object.keys(f).length:0,sum:f=>Array.isArray(f)?f.reduce((y,I)=>y+I,0):0,max:(...f)=>Math.max(...Array.isArray(f[0])?f[0]:f),min:(...f)=>Math.min(...Array.isArray(f[0])?f[0]:f),abs:f=>Math.abs(f),range:(f,y,I=1)=>{const O=y===void 0?0:f,N=y===void 0?f:y,v=[];for(let V=O;V<N;V+=I)v.push(V);return v}};try{const f=t.split(`
`);for(let I=0;I<f.length;I++){const O=f[I].trim();if(!(!O||O.startsWith("#"))){if(O.startsWith("print(")&&O.endsWith(")")){const N=O.substring(6,O.length-1).trim(),v=this.evaluatePythonExpression(N,u);l.push(String(v));continue}if(O.includes("=")&&!O.startsWith("if")&&!O.startsWith("while")&&!O.includes("==")){const N=O.indexOf("="),v=O.substring(0,N).trim(),V=O.substring(N+1).trim();if(/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(v)){u[v]=this.evaluatePythonExpression(V,u);continue}}p.push(I+1)}}i({id:Ve(),type:"stdout",text:`
`,timestamp:vn()}),l.length>0&&l.forEach(I=>{i({id:Ve(),type:"stdout",text:I,timestamp:vn()})});const y=Math.round(performance.now()-o);return p.length>0?(i({id:Ve(),type:"warning",text:yt("demoUnsupportedWarning",{count:p.length,lines:p.join(", ")}),timestamp:vn()}),{success:!1,durationMs:y,failureKind:"unsupportedSyntax"}):(i({id:Ve(),type:"stdout",text:`
`,timestamp:vn()}),i({id:Ve(),type:"system",text:je("demoExecuted"),timestamp:vn()}),{success:!0,durationMs:y})}catch(f){const y=Math.round(performance.now()-o);return zi(i,(f==null?void 0:f.message)||String(f)),{success:!1,durationMs:y,failureKind:"exception"}}}async runStatement(t,n){try{const i=t.trim();if(i.startsWith("print(")&&i.endsWith(")")){const l=i.substring(6,i.length-1).trim(),p=this.evaluatePythonExpression(l,this.demoScope);return n({id:Ve(),type:"stdout",text:String(p),timestamp:vn()}),p}if(i.includes("=")&&!i.includes("==")){const l=i.indexOf("="),p=i.substring(0,l).trim(),u=i.substring(l+1).trim();if(/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(p)){const f=this.evaluatePythonExpression(u,this.demoScope);return this.demoScope[p]=f,f}}const o=this.evaluatePythonExpression(i,this.demoScope);return o!==void 0&&n({id:Ve(),type:"stdout",text:typeof o=="object"?JSON.stringify(o):String(o),timestamp:vn()}),o}catch(i){n({id:Ve(),type:"error",text:yt("replErrorMsg",{err:(i==null?void 0:i.message)||i}),timestamp:vn()})}}loadPackage(t,n){return n==null||n({id:Ve(),type:"system",text:yt("demoPkgRegistered",{name:t}),timestamp:vn()}),Promise.resolve(!0)}uninstall(t,n){return n==null||n({id:Ve(),type:"system",text:yt("pkgUninstalledListOnly",{name:t}),timestamp:vn()}),Promise.resolve("list-only")}listInstalled(){return Promise.resolve(new Set(Di("demo").map(t=>t.toLowerCase())))}stop(){return Promise.resolve()}evaluatePythonExpression(t,n){if(t=t.trim(),!t)return"";if(t.startsWith('"')&&t.endsWith('"')||t.startsWith("'")&&t.endsWith("'"))return t.substring(1,t.length-1).replace(/\\(['"\\\\nrt])/g,(i,o)=>{switch(o){case"n":return`
`;case"t":return"	";case"r":return"\r";default:return o}});if(t.startsWith('f"')&&t.endsWith('"')||t.startsWith("f'")&&t.endsWith("'"))return t.substring(2,t.length-1).replace(/\{([^}]+)\}/g,(l,p)=>String(this.evaluatePythonExpression(p,n))).replace(/\\(['"\\\\nrt])/g,(l,p)=>{switch(p){case"n":return`
`;case"t":return"	";case"r":return"\r";default:return p}});if(!isNaN(Number(t)))return Number(t);if(t==="True")return!0;if(t==="False")return!1;if(t==="None")return null;if(n[t]!==void 0)return n[t];try{let i=t.replace(/\/\//g,"Math.floor/").replace(/and/g,"&&").replace(/or/g,"||").replace(/not/g,"!");const o=Object.keys(n),l=o.map(u=>n[u]);return new Function(...o,`return ${i};`)(...l)}catch{return t}}}const In=$(null);let Ci=null;function Nd(e,t=!0){return In.value={packages:e,canInstall:t},new Promise(n=>{Ci=n})}function ki(e){In.value=null,Ci==null||Ci(e),Ci=null}const Sn=$([]),an=(e,t)=>{const n=Sn.value.find(i=>i.id===e);n?(n.status="running",n.label=t,n.settledAt=void 0):Sn.value.push({id:e,label:t,status:"running",progress:null})},qi=(e,t)=>{const n=Sn.value.find(i=>i.id===e);n&&(t.label!==void 0&&(n.label=t.label),t.progress!==void 0&&(n.progress=t.progress))},Ft=(e,t="done")=>{const n=Sn.value.find(i=>i.id===e);n&&(n.status=t,n.settledAt=Date.now())},Dd=e=>{const t=Date.now(),n=Sn.value.filter(i=>i.status==="running"?!0:t-(i.settledAt??0)<e);n.length!==Sn.value.length&&(Sn.value=n)},Ti=()=>new Date().toLocaleTimeString();class Md{constructor(t,n,i){Ue(this,"stdinWaiting",$(!1));Ue(this,"stdinPrompt",$(""));Ue(this,"isRunning",$(!1));Ue(this,"awaitingInput",W(()=>this.stdinWaiting.value||this.native.runActive));Ue(this,"stopRequested",!1);Ue(this,"capabilities");Ue(this,"workspaceRoot",null);Ue(this,"pyodideVersion",$(""));Ue(this,"onEngineLoading");Ue(this,"analysisQueue",Promise.resolve());this.native=t,this.pyodide=n,this.demo=i,this.capabilities=$(i.capabilities)}async pick(t=!1){return!t&&await this.native.available()?this.native:!t&&this.pyodide.ready?this.pyodide:this.demo}analyze(t){const n=()=>this.analyzeNow(t),i=this.analysisQueue.then(n,n);return this.analysisQueue=i.then(()=>{},()=>{}),i}async analyzeNow(t){if(this.isRunning.value||this.awaitingInput.value)return null;try{if(await this.native.available())try{return await this.native.check(t)}catch(n){console.warn("[diagnostics] 本机语法检查失败，尝试 Pyodide",n)}if(!this.pyodide.ready){if(this.pyodide.loading){if(!await this.waitForPyodide())return null}else if(!await this.initPyodide()&&!await this.waitForPyodide())return null}if(this.isRunning.value||this.awaitingInput.value)return null;if(this.pyodide.ready)return await this.pyodide.check(t)}catch(n){console.warn("[diagnostics] 分析失败",n)}return null}async waitForPyodide(t=2e4){const n=Date.now();for(;!this.pyodide.ready&&this.pyodide.loading&&Date.now()-n<t;)await new Promise(i=>setTimeout(i,200));return this.pyodide.ready}async runCode(t,n,i,o=!1){if(this.isRunning.value)return i({id:Ve(),type:"system",text:je("runnerBusy"),timestamp:Ti()}),{success:!1,busy:!0,durationMs:0,failureKind:"interrupted"};this.stopRequested=!1,this.isRunning.value=!0;try{o||await this.ensureImports(t,n,i);let l=await this.pick(o);!o&&l.id==="demo"&&(!this.pyodide.ready&&!this.pyodide.loading&&await this.initPyodide(i),l=await this.pick(!1)),this.capabilities.value=l.capabilities;const p=await l.runScript(t,n,i);return!p.success&&(this.stopRequested||this.stdinWaiting.value)?p.failureKind="canceled":!p.success&&!p.failureKind&&(p.failureKind="exception"),p}finally{this.isRunning.value=!1}}async runREPL(t,n,i=!1,o){if(this.isRunning.value){n({id:Ve(),type:"system",text:je("runnerBusy"),timestamp:Ti()});return}(o==null?void 0:o.echo)!==!1&&n({id:Ve(),type:"input",text:`>>> ${t}`,timestamp:Ti()}),this.isRunning.value=!0;try{let l=await this.pick(i);return!i&&l.id==="demo"&&(!this.pyodide.ready&&!this.pyodide.loading&&await this.initPyodide(n),l=await this.pick(!1)),this.capabilities.value=l.capabilities,await l.runStatement(t,n)}finally{this.isRunning.value=!1}}warmUpPyodide(){this.pyodide.ready||this.pyodide.loading||this.native.available().then(t=>{t||this.initPyodide()})}async initPyodide(t){var n,i;(n=this.onEngineLoading)==null||n.call(this,!0);try{const o=await this.pyodide.init(t);return o&&(this.capabilities.value=this.pyodide.capabilities,this.pyodideVersion.value=this.pyodide.pythonVersion),o}finally{(i=this.onEngineLoading)==null||i.call(this,!1)}}syncFileSystem(t){this.pyodide.syncFileSystem(t)}submitRunInput(t){var n,i,o,l;this.stdinWaiting.value?(this.stdinWaiting.value=!1,this.stdinPrompt.value="",(i=(n=this.pyodide).requestInput)==null||i.call(n,t)):t!==null&&((l=(o=this.native).requestInput)==null||l.call(o,t))}async stop(){this.stopRequested=!0,this.stdinWaiting.value=!1,this.stdinPrompt.value="",await this.native.stop(),await this.pyodide.stop(),this.pyodideVersion.value=""}async loadPackage(t,n,i,o=!1){return!o&&n&&await this.native.available()?this.native.loadPackage(t,n,i):(!o&&!this.pyodide.ready&&!this.pyodide.loading&&await this.initPyodide(n),!o&&this.pyodide.ready?this.pyodide.loadPackage(t,n,i):this.demo.loadPackage(t,n))}async packageStorageEngine(){return await this.native.available()?"native":"pyodide"}async installPackageFile(t,n,i,o){return await this.native.available()?this.native.installFromFile(t,n,i,o):(i({id:Ve(),type:"system",text:je("importPkgUnsupported"),timestamp:Ti()}),!1)}async scanInstalledPackages(){return await this.native.available()?this.native.listInstalled(!0):null}async uninstallPackage(t,n,i){return await this.native.available()?this.native.uninstall(t,n,i):(n({id:Ve(),type:"system",text:yt("pkgUninstalledListOnly",{name:t}),timestamp:Ti()}),"list-only")}async ensureImports(t,n,i){const o=ba(t);if(o.length===0)return;const l=wd(n),p=o.filter(O=>!l.has(O));if(p.length===0)return;const u=await this.installedPackages();if(!u)return;const f=p.filter(O=>!u.has(O.toLowerCase()));if(f.length===0)return;const y=await this.packageStorageEngine();if(await Nd(f,!0)){an("run-deps",yt("statusInstallingPkg",{name:f.join(", ")}));try{for(const O of f)await this.loadPackage(O,i)&&y!=="native"&&la(O.trim().toLowerCase(),y)}finally{Ft("run-deps")}}}async installedPackages(){if(await this.native.available())return this.native.listInstalled(!1);const t=await this.packageStorageEngine();return new Set(Di(t).map(n=>n.toLowerCase()))}}const Fd=$(!1),Wd=$(""),dl=new Rd,Ud=new ca(Fd,Wd),jd=new Od,nt=new Md(dl,Ud,jd);dl.workspaceRootProvider=()=>nt.workspaceRoot;let xa=0;const ul=()=>{xa++};document.addEventListener("pointerdown",ul,!0);document.addEventListener("keydown",ul,!0);const Yn=e=>{e.__inlineEditSeqAtMount=xa,e.focus(),e instanceof HTMLInputElement&&e.select()},Oi=e=>e.__inlineEditSeqAtMount===xa,vo={mounted:e=>{Yn(e),document.activeElement!==e&&setTimeout(()=>{document.activeElement!==e&&Oi(e)&&Yn(e)},0)}},Bd=["data-fs-item-id","open"],Hd={slot:"leading",class:"material-symbols-rounded-fill"},Gd=["title"],Vd={slot:"items",class:"tree-children"},Kd={key:0,class:"tree-inline-create"},Qd=["placeholder"],Yd=["data-fs-item-id"],Jd=["title"],Xd=ft({__name:"FileTreeNode",props:{item:{},activeFileId:{},editingItemId:{},creatingParentId:{},creatingIsFolder:{type:Boolean},dropTargetId:{},draggingItemId:{}},emits:["select-file","toggle-folder","start-create-file","start-create-folder","start-rename","confirm-create","confirm-rename","cancel-inline","delete-item","contextmenu-item"],setup(e,{emit:t}){const n=e,{t:i}=kt(),o=t,l=$(n.item.name),p=$("");qe(()=>n.item.name,ee=>{l.value=ee}),qe(()=>n.editingItemId,ee=>{ee===n.item.id&&(l.value=n.item.name)});const u=(ee,S)=>{const C=ee.toLowerCase();return C.endsWith(".py")||C.endsWith(".js")||C.endsWith(".ts")||C.endsWith(".json")||C.endsWith(".html")||C.endsWith(".css")?"code_blocks":"text_snippet"},f=()=>{n.editingItemId!==n.item.id&&(n.item.isFolder?o("toggle-folder",n.item):o("select-file",n.item))},y=()=>{n.item.isOpen!==!0&&o("toggle-folder",n.item)},I=()=>{n.item.isOpen!==!1&&o("toggle-folder",n.item)},O=()=>{const ee=l.value.trim();ee&&ee!==n.item.name?o("confirm-rename",n.item,ee):o("cancel-inline")},N=ee=>{const S=ee.target;if(Oi(S)){Yn(S);return}O()},v=()=>{const ee=p.value.trim();ee?(o("confirm-create",n.item.id,ee,!!n.creatingIsFolder),p.value=""):o("cancel-inline")},V=ee=>{const S=ee.target;if(Oi(S)){Yn(S);return}v()},te=()=>{l.value=n.item.name,p.value="",o("cancel-inline")};return(ee,S)=>{const C=Vr("FileTreeNode",!0);return e.item.isFolder?(m(),h("m3e-expandable-list-item",{key:0,class:$e(["tree-item tree-folder-item",{"is-drop-target":e.dropTargetId===e.item.id,"is-fs-dragging":e.draggingItemId===e.item.id}]),"data-fs-item-id":e.item.id,open:e.item.isOpen,onOpening:y,onClosing:I,onContextmenu:S[18]||(S[18]=it(w=>o("contextmenu-item",w,e.item),["prevent","stop"]))},[s("span",Hd,d(e.item.isOpen?"folder_open":"folder"),1),e.editingItemId===e.item.id?$t((m(),h("input",{key:0,"onUpdate:modelValue":S[0]||(S[0]=w=>l.value=w),type:"text",class:"node-inline-input",onKeyup:[Ht(O,["enter"]),Ht(te,["esc"])],onBlur:N,onClick:S[1]||(S[1]=it(()=>{},["stop"])),onMousedown:S[2]||(S[2]=it(()=>{},["stop"])),onKeydown:S[3]||(S[3]=it(()=>{},["stop"]))},null,544)),[[r(vo)],[Jt,l.value]]):(m(),h("span",{key:1,class:"node-name",title:e.item.path},d(e.item.name),9,Gd)),s("div",Vd,[e.creatingParentId===e.item.id?(m(),h("m3e-list-item",Kd,[s("span",{slot:"leading",class:"material-symbols-rounded",style:Yt({color:e.creatingIsFolder?"var(--accent-amber-text)":"var(--text-secondary)"})},d(e.creatingIsFolder?"folder":"code_blocks"),5),$t(s("input",{"onUpdate:modelValue":S[4]||(S[4]=w=>p.value=w),type:"text",class:"node-inline-input",placeholder:e.creatingIsFolder?r(i)("folderNamePlaceholder"):r(i)("fileNamePlaceholder"),onKeyup:[Ht(v,["enter"]),Ht(te,["esc"])],onBlur:V,onClick:S[5]||(S[5]=it(()=>{},["stop"])),onMousedown:S[6]||(S[6]=it(()=>{},["stop"])),onKeydown:S[7]||(S[7]=it(()=>{},["stop"]))},null,40,Qd),[[r(vo)],[Jt,p.value]])])):H("",!0),(m(!0),h(ge,null,Le(e.item.children,w=>(m(),ot(C,{key:w.id,item:w,"active-file-id":e.activeFileId,"editing-item-id":e.editingItemId,"creating-parent-id":e.creatingParentId,"creating-is-folder":e.creatingIsFolder,"drop-target-id":e.dropTargetId,"dragging-item-id":e.draggingItemId,onSelectFile:S[8]||(S[8]=T=>o("select-file",T)),onToggleFolder:S[9]||(S[9]=T=>o("toggle-folder",T)),onStartCreateFile:S[10]||(S[10]=T=>o("start-create-file",T)),onStartCreateFolder:S[11]||(S[11]=T=>o("start-create-folder",T)),onStartRename:S[12]||(S[12]=T=>o("start-rename",T)),onConfirmCreate:S[13]||(S[13]=(T,ae,Z)=>o("confirm-create",T,ae,Z)),onConfirmRename:S[14]||(S[14]=(T,ae)=>o("confirm-rename",T,ae)),onCancelInline:S[15]||(S[15]=T=>o("cancel-inline")),onDeleteItem:S[16]||(S[16]=T=>o("delete-item",T)),onContextmenuItem:S[17]||(S[17]=(T,ae)=>o("contextmenu-item",T,ae))},null,8,["item","active-file-id","editing-item-id","creating-parent-id","creating-is-folder","drop-target-id","dragging-item-id"]))),128))])],42,Bd)):(m(),h("m3e-list-action",{key:1,class:$e(["tree-item tree-file-item",{"is-active":e.activeFileId===e.item.id,"is-fs-dragging":e.draggingItemId===e.item.id}]),"data-fs-item-id":e.item.id,onClick:f,onContextmenu:S[23]||(S[23]=it(w=>o("contextmenu-item",w,e.item),["prevent","stop"]))},[s("span",{slot:"leading",class:$e(e.activeFileId===e.item.id?"material-symbols-rounded-fill":"material-symbols-rounded")},d(u(e.item.name)),3),e.editingItemId===e.item.id?$t((m(),h("input",{key:0,"onUpdate:modelValue":S[19]||(S[19]=w=>l.value=w),type:"text",class:"node-inline-input",onKeyup:[Ht(O,["enter"]),Ht(te,["esc"])],onBlur:N,onClick:S[20]||(S[20]=it(()=>{},["stop"])),onMousedown:S[21]||(S[21]=it(()=>{},["stop"])),onKeydown:S[22]||(S[22]=it(()=>{},["stop"]))},null,544)),[[r(vo)],[Jt,l.value]]):(m(),h("span",{key:1,class:"node-name",title:e.item.path},d(e.item.name),9,Jd))],42,Yd))}}}),gt=(e,t)=>{const n=e.__vccOpts||e;for(const[i,o]of t)n[i]=o;return n},Zd=gt(Xd,[["__scopeId","data-v-4c93de12"]]);function pl(e,t){const n=()=>{const o=e.value;o&&o.style.setProperty(t,`${Math.max(0,o.offsetWidth-o.clientWidth)}px`)};let i=null;Ut(()=>{n();const o=e.value;o&&(i=new ResizeObserver(n),i.observe(o)),window.addEventListener("resize",n)}),dn(()=>{i==null||i.disconnect(),i=null,window.removeEventListener("resize",n)})}const eu={class:"attached-file-tree"},tu={class:"tree-content"},nu={class:"tree-header-item"},su={slot:"overline",class:"tree-root-overline"},iu={class:"tree-root-name"},ou=["title"],au={class:"search-box"},ru={class:"tree-action-list"},lu={key:0,class:"tree-inline-create"},cu=["placeholder"],du={key:1,class:"empty-tree-state"},uu={class:"material-symbols-rounded"},pu={class:"fs-drag-ghost-name"},mu=ft({__name:"FileTree",props:{workspaceItems:{},activeFileId:{},workspaceRoot:{}},emits:["select-file","toggle-folder","create-file","create-folder","rename-item","delete-item","move-item","refresh-workspace","contextmenu-filetree","show-toast"],setup(e,{expose:t,emit:n}){const i=e,o=n,{t:l}=kt(),p=$(""),u=$(null);pl(u,"--tree-scrollbar-width");const f=Ts({active:!1,item:null,x:0,y:0,overRoot:!1}),y=$(null),I=$(null),O=$(!1);let N=null,v=null;const V=W(()=>{const K=new Map,U=ie=>{for(const ke of ie)K.set(ke.id,ke),ke.children&&U(ke.children)};return U(i.workspaceItems),K}),te=(K,U)=>K.children?K.children.some(ie=>ie.id===U||te(ie,U)):!1,ee=()=>{window.removeEventListener("pointermove",w),window.removeEventListener("pointerup",T),window.removeEventListener("pointercancel",ae)},S=()=>{N=null,ee(),document.body.classList.remove("is-fs-dragging"),f.active=!1,f.item=null,f.x=0,f.y=0,f.overRoot=!1,y.value=null,I.value=null},C=(K,U)=>{f.x=K,f.y=U;const ie=f.item,ke=u.value;if(!ie||!ke){y.value=null,I.value=null,f.overRoot=!1;return}const Ae=document.elementFromPoint(K,U);if(!Ae||!ke.contains(Ae)){y.value=null,I.value=null,f.overRoot=!1;return}const et=Ae.closest("[data-fs-item-id]");if(et){const lt=V.value.get(et.dataset.fsItemId||"")||null,ct=!!lt&&lt.isFolder&&lt.id!==ie.id&&ie.parentId!==lt.id&&!(ie.isFolder&&te(ie,lt.id));if(y.value=ct?lt.id:null,f.overRoot=!1,ct){const P=ke.getBoundingClientRect(),D=et.getBoundingClientRect();I.value={left:D.left-P.left+ke.scrollLeft+24,top:D.top-P.top+ke.scrollTop+32,width:Math.max(0,D.width-24-12)}}else I.value=null;return}y.value=null,I.value=null,f.overRoot=ie.parentId!==null},w=K=>{if(N){if(!N.dragging){if(Math.hypot(K.clientX-N.startX,K.clientY-N.startY)<5)return;const U=V.value.get(N.itemId);if(!U){S();return}N.dragging=!0,f.active=!0,f.item=U,document.body.classList.add("is-fs-dragging")}K.preventDefault(),C(K.clientX,K.clientY)}},T=()=>{const K=N,U=f.item,ie=y.value,ke=f.overRoot,Ae=!!(K!=null&&K.dragging);S(),!(!Ae||!U)&&(O.value=!0,v&&clearTimeout(v),v=setTimeout(()=>{O.value=!1,v=null},0),ie?o("move-item",U,ie):ke&&o("move-item",U,null))},ae=()=>S(),Z=K=>{K.key==="Escape"&&N&&(K.preventDefault(),S())},ce=K=>{if(K.button!==0)return;const U=K.target;if(!U||U.closest(".node-actions, input, button, .node-inline-input"))return;const ie=U.closest("[data-fs-item-id]"),ke=(ie==null?void 0:ie.dataset.fsItemId)||"";!ke||!V.value.has(ke)||(N={itemId:ke,startX:K.clientX,startY:K.clientY,dragging:!1},window.addEventListener("pointermove",w),window.addEventListener("pointerup",T),window.addEventListener("pointercancel",ae))},we=K=>{O.value&&(K.preventDefault(),K.stopPropagation(),O.value=!1)},me=W(()=>{if(!i.workspaceRoot)return null;const K=i.workspaceRoot.split(/[\\/]/).filter(Boolean);return K[K.length-1]||i.workspaceRoot}),se=$(null),pe=$(null),Be=$(""),We=K=>{const U=ie=>{for(const ke of ie){if(ke.id===K&&ke.isFolder)return ke.isOpen||o("toggle-folder",ke),!0;if(ke.children&&U(ke.children))return!0}return!1};U(i.workspaceItems)},Je=(K=null)=>{pe.value=null,se.value={parentId:K,isFolder:!1},Be.value="",K&&We(K)},Ke=(K=null)=>{pe.value=null,se.value={parentId:K,isFolder:!0},Be.value="",K&&We(K)},Te=K=>{se.value=null,pe.value=K.id},X=/[/\\:*?"<>|]/,G=K=>[...K].some(U=>U.charCodeAt(0)<32),Q=K=>{const U=K.trim();return U!==""&&U!=="."&&U!==".."&&!U.includes("..")&&!G(U)&&!X.test(U)},le=(K,U,ie)=>{let ke=U.trim();if(!ke){De();return}if(!ie&&!ke.includes(".")&&(ke+=".py"),!Q(ke)){o("show-toast",l("invalidFileName"));return}o(ie?"create-folder":"create-file",K,ke),De()},z=()=>{se.value&&le(se.value.parentId,Be.value,se.value.isFolder)},B=K=>{const U=K.target;if(Oi(U)){Yn(U);return}z()},oe=(K,U)=>{const ie=U.trim();if(ie===K.name){pe.value=null;return}if(!ie){pe.value=null;return}if(!Q(ie)){o("show-toast",l("invalidFileName"));return}o("rename-item",K,ie),pe.value=null},De=()=>{se.value=null,pe.value=null,Be.value=""},ue=K=>{if(!se.value)return;const U=K.target;if(U!=null&&U.closest(".tree-inline-create"))return;const ie=document.activeElement;ie instanceof HTMLInputElement&&ie.classList.contains("node-inline-input")?(ie.blur(),setTimeout(()=>{se.value&&De()},0)):De()};Ut(()=>{document.addEventListener("pointerdown",ue,!0),window.addEventListener("keydown",Z)}),dn(()=>{document.removeEventListener("pointerdown",ue,!0),window.removeEventListener("keydown",Z),S(),v&&clearTimeout(v),document.body.classList.remove("is-fs-dragging")}),t({startRename:Te,startCreateFile:Je,startCreateFolder:Ke});const re=W(()=>{if(!p.value.trim())return i.workspaceItems;const K=p.value.toLowerCase().trim(),U=ie=>ie.reduce((ke,Ae)=>{if(Ae.isFolder&&Ae.children){const et=U(Ae.children);(et.length>0||Ae.name.toLowerCase().includes(K))&&ke.push({...Ae,isOpen:!0,children:et})}else Ae.name.toLowerCase().includes(K)&&ke.push(Ae);return ke},[]);return U(i.workspaceItems)});return(K,U)=>(m(),h("div",eu,[s("div",tu,[s("m3e-list-item",nu,[s("span",su,d(r(l)("explorerLabel")),1),s("span",iu,d(me.value||r(l)("workspace")),1),s("m3e-icon-button",{slot:"trailing",class:"tree-refresh-btn",size:"extra-small",title:r(l)("refreshWorkspace"),onClick:U[0]||(U[0]=ie=>o("refresh-workspace"))},[...U[17]||(U[17]=[s("span",{class:"material-symbols-rounded"},"refresh",-1)])],8,ou)]),s("div",au,[s("m3e-search-bar",{class:"tree-search-bar",clearable:"",onClear:U[2]||(U[2]=ie=>p.value="")},[U[18]||(U[18]=s("span",{slot:"leading",class:"material-symbols-rounded"},"search",-1)),$t(s("input",{slot:"input","onUpdate:modelValue":U[1]||(U[1]=ie=>p.value=ie)},null,512),[[Jt,p.value]])],32)]),s("div",{ref_key:"listRef",ref:u,class:$e(["tree-node-list",{"is-drop-root":f.overRoot}]),onPointerdown:ce,onClickCapture:we,onContextmenu:U[16]||(U[16]=it(ie=>o("contextmenu-filetree",ie,null),["prevent"]))},[s("m3e-action-list",ru,[se.value&&se.value.parentId===null?(m(),h("m3e-list-item",lu,[s("span",{slot:"leading",class:"material-symbols-rounded-fill",style:Yt({color:se.value.isFolder?"var(--accent-amber-text)":"var(--text-secondary)"})},d(se.value.isFolder?"folder":"code_blocks"),5),$t(s("input",{"onUpdate:modelValue":U[3]||(U[3]=ie=>Be.value=ie),type:"text",class:"node-inline-input",placeholder:se.value.isFolder?r(l)("folderNamePlaceholder"):r(l)("fileNamePlaceholder"),onKeyup:[Ht(z,["enter"]),Ht(De,["esc"])],onBlur:B,onClick:U[4]||(U[4]=it(()=>{},["stop"])),onMousedown:U[5]||(U[5]=it(()=>{},["stop"])),onKeydown:U[6]||(U[6]=it(()=>{},["stop"]))},null,40,cu),[[r(vo)],[Jt,Be.value]])])):H("",!0),re.value.length===0&&(!se.value||se.value.parentId!==null)?(m(),h("div",du,[U[19]||(U[19]=s("span",{class:"material-symbols-rounded empty-icon"},"folder_off",-1)),s("p",null,d(r(l)("noMatchingFiles")),1)])):H("",!0),(m(!0),h(ge,null,Le(re.value,ie=>{var ke;return m(),ot(Zd,{key:ie.id,item:ie,"active-file-id":e.activeFileId,"editing-item-id":pe.value,"creating-parent-id":se.value?se.value.parentId:null,"creating-is-folder":se.value?se.value.isFolder:!1,"drop-target-id":y.value,"dragging-item-id":f.active&&((ke=f.item)==null?void 0:ke.id)||null,onSelectFile:U[7]||(U[7]=Ae=>o("select-file",Ae)),onToggleFolder:U[8]||(U[8]=Ae=>o("toggle-folder",Ae)),onStartCreateFile:U[9]||(U[9]=Ae=>Je(Ae)),onStartCreateFolder:U[10]||(U[10]=Ae=>Ke(Ae)),onStartRename:U[11]||(U[11]=Ae=>Te(Ae)),onConfirmCreate:U[12]||(U[12]=(Ae,et,lt)=>le(Ae,et,lt)),onConfirmRename:U[13]||(U[13]=(Ae,et)=>oe(Ae,et)),onCancelInline:De,onDeleteItem:U[14]||(U[14]=Ae=>o("delete-item",Ae)),onContextmenuItem:U[15]||(U[15]=(Ae,et)=>o("contextmenu-filetree",Ae,et))},null,8,["item","active-file-id","editing-item-id","creating-parent-id","creating-is-folder","drop-target-id","dragging-item-id"])}),128))]),I.value?(m(),h("div",{key:0,class:"tree-drop-line","aria-hidden":"true",style:Yt({left:`${I.value.left}px`,top:`${I.value.top}px`,width:`${I.value.width}px`})},null,4)):H("",!0)],34)]),(m(),ot(Zs,{to:"body"},[f.active&&f.item?(m(),h("div",{key:0,class:"fs-drag-ghost",style:Yt({left:`${f.x+14}px`,top:`${f.y+14}px`})},[s("span",uu,d(f.item.isFolder?"folder":"description"),1),s("span",pu,d(f.item.name),1)],4)):H("",!0)]))]))}}),fu=gt(mu,[["__scopeId","data-v-36768763"]]),gu=ft({name:"ResizablePane",props:{orientation:{type:String,default:"horizontal"},value:{type:Number,required:!0},min:{type:Number,default:0},max:{type:Number,default:100},collapseThreshold:{type:Number,default:6},endMinPx:{type:Number,default:0},startMinPx:{type:Number,default:0},animated:{type:Boolean,default:!1}},emits:{"update:value":e=>!0,collapse:(e,t)=>!0,expand:e=>!0},setup(e,{emit:t,slots:n}){const i=$(null),o=$(!1);let l=null;const p=.2,u=X=>Math.min(e.max,Math.max(e.min,X)),f=W(()=>e.orientation==="horizontal"),y=4,I=8,O=()=>{const X=i.value;return X?f.value?X.clientWidth:X.clientHeight:0},N=(X,G=O())=>{if(G<=0)return Number.POSITIVE_INFINITY;const Q=Math.max(0,X/100*G-y);return G-Q-I},v=X=>{const G=O();if(G<=0)return e.max;const Q=(G-I-X+y)/G*100;return Math.min(e.max,Math.max(e.min,Q))},V=()=>e.endMinPx>0?v(e.endMinPx+.5):e.max,te=(X,G=O())=>G<=0?0:Math.max(0,X/100*G-y),ee=X=>{const G=O();if(G<=0)return e.min;const Q=(X+y)/G*100;return Math.min(e.max,Math.max(e.min,Q))},S=()=>e.startMinPx>0?ee(e.startMinPx+.5):e.min,C=X=>{var Q,le;if(X.button!==0)return;const G=i.value;if(G){if(l={start:f.value?X.clientX:X.clientY,startValue:e.value,size:f.value?G.clientWidth:G.clientHeight,lastValue:e.value,lastValidValue:e.value,lastDelta:0},l.size<=0){l=null;return}o.value=!0;try{(le=(Q=X.currentTarget).setPointerCapture)==null||le.call(Q,X.pointerId)}catch{}window.addEventListener("pointermove",w),window.addEventListener("pointerup",ae),window.addEventListener("pointercancel",ae),X.preventDefault()}},w=X=>{if(!l)return;const Q=((f.value?X.clientX:X.clientY)-l.start)/l.size*100,le=u(l.startValue+Q);Math.abs(le-l.lastValue)>1e-6&&(l.lastDelta=le-l.lastValue),l.lastValue=le,e.startMinPx>0&&te(le,l.size)>=e.startMinPx&&(l.lastValidValue=le),t("update:value",le)},T=()=>{l=null,o.value=!1,window.removeEventListener("pointermove",w),window.removeEventListener("pointerup",ae),window.removeEventListener("pointercancel",ae)},ae=()=>{const X=l;if(X&&X.size>0){const G=te(X.lastValue,X.size),Q=N(X.lastValue,X.size),le=X.lastDelta>0,z=X.lastDelta<0;if(e.startMinPx>0&&X.lastValue>0&&G<e.startMinPx){const B=G/e.startMinPx;if(le&&B>=p){T(),t("expand","start");return}t("update:value",0),t("collapse","start",Math.max(X.lastValidValue,S()))}else if(e.endMinPx>0&&X.lastValue<100&&Q<e.endMinPx){const B=Q/e.endMinPx;if(z&&B>=p){T(),t("expand","end");return}t("update:value",100),t("collapse","end")}else X.lastValue<=e.collapseThreshold?(t("update:value",0),t("collapse","start",X.lastValue)):X.lastValue>=100-e.collapseThreshold&&(t("update:value",100),t("collapse","end"))}T()},Z=X=>{const G=X.shiftKey?10:2,Q=f.value?"ArrowLeft":"ArrowUp",le=f.value?"ArrowRight":"ArrowDown";if(X.key===Q){if(e.endMinPx>0&&e.value>=100){t("update:value",V()),X.preventDefault();return}const z=u(e.value-G);e.startMinPx>0&&z>0&&te(z)<e.startMinPx?(t("update:value",0),t("collapse","start",Math.max(e.value,S()))):t("update:value",z),X.preventDefault()}else if(X.key===le){if(e.startMinPx>0&&e.value<=0){t("update:value",S()),X.preventDefault();return}const z=u(e.value+G);e.endMinPx>0&&e.value<100&&N(z)<e.endMinPx?(t("update:value",100),t("collapse","end")):t("update:value",z),X.preventDefault()}else if(X.key==="Home"){const z=u(e.min);t("update:value",z),z<=e.collapseThreshold&&t("collapse","start",e.value),X.preventDefault()}else if(X.key==="End"){const z=u(e.max);t("update:value",z),z>=100-e.collapseThreshold&&t("collapse","end"),X.preventDefault()}},ce=()=>t("update:value",u(50));let we=null,me=null;const se=()=>{if(!e.endMinPx||o.value||e.value>=100||O()<=0||N(e.value)>=e.endMinPx)return;const X=V();N(X)>=e.endMinPx?t("update:value",X):(t("update:value",100),t("collapse","end"))},pe=()=>{!e.startMinPx||o.value||e.value<=0||O()<=0||te(e.value)>=e.startMinPx||(t("update:value",0),t("collapse","start",S()))},Be=()=>{me!==null&&clearTimeout(me),me=setTimeout(()=>{me=null,pe(),se()},200)},We=()=>{we||!e.endMinPx&&!e.startMinPx||!i.value||(we=new ResizeObserver(()=>{Be()}),we.observe(i.value))};Ut(()=>{We(),Be()}),qe(()=>e.endMinPx,X=>{if(!X&&!e.startMinPx){we==null||we.disconnect(),we=null;return}We(),Be()}),qe(()=>e.startMinPx,X=>{if(!X&&!e.endMinPx){we==null||we.disconnect(),we=null;return}We(),Be()}),qe(()=>e.value,()=>{Be()}),dn(()=>{T(),we==null||we.disconnect(),we=null,me!==null&&(clearTimeout(me),me=null)});const Je=()=>{var X;return(((X=n.default)==null?void 0:X.call(n))??[]).filter(G=>G.type!==Oc&&G.type!==Nc)},Ke=W(()=>{if(!o.value)return null;const X=(l==null?void 0:l.size)??O();return e.startMinPx>0&&e.value>0&&te(e.value,X)<e.startMinPx?"start":e.endMinPx>0&&e.value<100&&N(e.value,X)<e.endMinPx?"end":null}),Te=W(()=>{const X=Ke.value;if(!X)return 0;const G=(l==null?void 0:l.size)??O();return X==="start"?e.startMinPx>0?Math.min(1,Math.max(0,te(e.value,G)/e.startMinPx)):0:e.endMinPx>0?Math.min(1,Math.max(0,N(e.value,G)/e.endMinPx)):0});return()=>{const X=Je(),G=Ke.value,Q=G&&l?G==="start"?l.lastDelta>0?"open":"close":l.lastDelta<0?"open":"close":"close",le=G==="start"?Q==="open"?"left_panel_open":"left_panel_close":Q==="open"?"right_panel_open":"right_panel_close",z=Te.value;return us("div",{ref:i,class:["resizable-pane",`is-${e.orientation}`,{"is-animated":e.animated,"is-dragging":o.value}],style:{"--pane-value":`${e.value}%`}},[us("div",{class:["pane-start",{"is-collapse-preview":G==="start"}]},X[0]?[X[0]]:[]),us("div",{class:"pane-handle",role:"separator",tabindex:0,"aria-orientation":f.value?"vertical":"horizontal","aria-valuemin":e.min,"aria-valuemax":e.max,"aria-valuenow":Math.round(e.value),"aria-label":"Resize panes",onPointerdown:C,onKeydown:Z,onDblclick:ce},[us("span",{class:"handle-line"})]),us("div",{class:["pane-end",{"is-collapse-preview":G==="end"}]},X[1]?[X[1]]:[]),G?us("div",{class:["pane-collapse-hint",`is-${G}`],style:{"--collapse-progress":String(z)},"aria-hidden":"true"},[us("span",{class:"material-symbols-rounded"},le)]):null])}}}),yo=gt(gu,[["__scopeId","data-v-a0b9b411"]]);async function Xs(e){if(!e)return!1;try{if(navigator.clipboard&&window.isSecureContext)return await navigator.clipboard.writeText(e),!0}catch{}try{const t=document.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.position="fixed",t.style.top="0",t.style.left="0",t.style.opacity="0",document.body.appendChild(t),t.focus(),t.select();const n=document.execCommand("copy");return document.body.removeChild(t),n}catch{return!1}}async function hu(){try{if(navigator.clipboard&&window.isSecureContext)return await navigator.clipboard.readText()}catch{}return null}const vu=["ui:toast","ui:statusbar","ui:toolbar","ui:nav","ui:commands","ui:contextmenu","ui:panel","ui:settings","editor:read","editor:write","workspace:read","workspace:write","theme:apply","tutorials:register","storage","python:run"];function ml(e){return vu.includes(e)}const sr=50,yu=4e3,zn=$([]),Ln=$(null),bs=$(0);let bu=1,Jn=null;const wo=[],wa=()=>{if(wo.length===0){Ln.value=null;return}const e=wo.shift();Ln.value=e,!e.action&&(Jn=setTimeout(()=>{Jn=null,wa()},yu))},qo=(e,t,n)=>{const i={id:bu++,message:e,timestamp:Date.now(),action:t||void 0,actionCallback:n||null};zn.value.unshift(i),bs.value+=1,zn.value.length>sr&&(zn.value=zn.value.slice(0,sr)),wo.push(i),Ln.value===null&&wa()},ir=()=>{Jn!==null&&(clearTimeout(Jn),Jn=null),wa()},or=()=>{bs.value=0},ar=()=>{zn.value=[],bs.value=0,wo.length=0,Jn!==null&&(clearTimeout(Jn),Jn=null),Ln.value=null},rr=e=>{e.actionCallback&&e.actionCallback()},_u=200,Ss=$([]),xu=W(()=>{const e={};for(const t of Ss.value)t.level==="error"&&(e[t.pluginId]=(e[t.pluginId]||0)+1);return e});function tn(e,t){const n=t instanceof Error?t.message:t?String(t):"",i=n&&!e.message.includes(n)?`${e.message}：${n}`:e.message,o={id:Ve(),pluginId:e.pluginId,pluginName:e.pluginName||e.pluginId,level:e.level||"error",phase:e.phase,message:i,timestamp:Date.now()},l=Ss.value.filter(p=>!(p.pluginId===o.pluginId&&p.phase===o.phase&&p.message===i));if(l.unshift(o),Ss.value=l.slice(0,_u),typeof window<"u"&&o.level!=="info"){const p=`[${o.pluginName}] ${o.message}`;zn.value.some(u=>u.message===p)||qo(p)}return o}function wu(e){Ss.value=e?Ss.value.filter(t=>t.pluginId!==e):[]}function ku(e){Ss.value=Ss.value.filter(t=>t.phase!==e)}let da=null;function lr(e){da=e}function Ct(){if(!da)throw new Error(je("pluginHostNotReady"));return da}const Ks=$([]),Qs=$([]),Ys=$([]),On=$([]),_s=$([]),xs=$([]),ws=$([]),ks=$([]),ko=$([]),To=$([]),Js=$([]),Eo=new Map,Ri=new Map,Io=new Set;function Tu(e){for(const t of Io)try{t(e)}catch(n){console.warn("[plugin] workspace listener failed",n)}}function Eu(){Ks.value=[],Qs.value=[],Ys.value=[],On.value=[],_s.value=[],xs.value=[],ws.value=[],ks.value=[],ko.value=[],To.value=[],Js.value=[],Eo.clear(),Io.clear();for(const[e,t]of Ri.entries()){for(const n of t)document.documentElement.style.removeProperty(n);Ri.delete(e)}}function Gs(e,t,n){try{const i=n();if(i instanceof Promise)return i.catch(o=>{tn({pluginId:e.pluginId,pluginName:e.pluginName,phase:"runtime",message:t},o)})}catch(i){tn({pluginId:e.pluginId,pluginName:e.pluginName,phase:"runtime",message:t},i)}}function cr(e){const t=On.value.find(n=>n.id===e||`${n.pluginId}:${n.id}`===e);return t?(Gs(t,yt("pluginHostRunCommand",{name:t.title}),t.run),!0):!1}const ka="python_you_plugin_config_",Ta="python_you_plugin_storage_",Nn=$({});function Ea(e){if(Nn.value[e])return Nn.value[e];let t={};try{const n=Re.getItem(ka+e);if(n){const i=JSON.parse(n);i&&typeof i=="object"&&!Array.isArray(i)&&(t=i)}}catch{}return Nn.value={...Nn.value,[e]:t},t}function Iu(e){return Ea(e)}function fl(e,t,n){const i=Ea(e)[t];return i===void 0?n:i}function ua(e,t,n){const i={...Ea(e),[t]:n};Nn.value={...Nn.value,[e]:i},Re.setItem(ka+e,JSON.stringify(i));for(const o of Eo.get(e)||[])try{o(t,n)}catch{}}function Jo(e){try{const t=Re.getItem(Ta+e);if(!t)return{};const n=JSON.parse(t);return n&&typeof n=="object"&&!Array.isArray(n)?n:{}}catch{return{}}}function dr(e,t){Re.setItem(Ta+e,JSON.stringify(t))}function Su(e){if(Re.removeItem(ka+e),Nn.value[e]){const t={...Nn.value};delete t[e],Nn.value=t}}function Pu(e){Re.removeItem(Ta+e)}function Cu(e,t){var n;return!!((n=e.manifest.permissions)!=null&&n.includes(t))}function dt(e,t){if(!Cu(e,t))throw tn({pluginId:e.manifest.id,pluginName:e.manifest.name,phase:"permission",message:yt("pluginHostPermissionUndeclared",{permission:t})}),new Error(yt("pluginHostPermissionDenied",{name:e.manifest.name,permission:t}))}const $u=/^[a-zA-Z0-9_-]+:/;function qu(e,t){const n=e.manifest.id,i=e.manifest.name,o=u=>$u.test(u)?u:`${n}:${u}`,l=u=>t.push(u);return{id:n,onCleanup:u=>l(u),commands:{register(u){var I,O;dt(e,"ui:commands");const f=(O=(I=e.manifest.contributes)==null?void 0:I.commands)==null?void 0:O.find(N=>N.id===u.id),y=o(u.id);On.value=[...On.value.filter(N=>N.id!==y),{pluginId:n,pluginName:i,id:y,title:u.title||(f==null?void 0:f.title)||u.id,icon:u.icon||(f==null?void 0:f.icon),keybinding:u.keybinding||(f==null?void 0:f.keybinding),run:u.run}],l(()=>{On.value=On.value.filter(N=>N.id!==y)})},async execute(u){var f,y;return dt(e,"ui:commands"),cr(u)||cr(o(u))?!0:await((y=(f=Ct()).executeAppCommand)==null?void 0:y.call(f,u))||!1}},editor:{getActiveFile(){return dt(e,"editor:read"),Ct().editor.getActiveFile()},getText(u){return dt(e,"editor:read"),Ct().editor.getText(u)},setText(u){dt(e,"editor:write"),Ct().editor.setText(u)},insertText(u){dt(e,"editor:write"),Ct().editor.insertText(u)},replaceSelection(u){dt(e,"editor:write"),Ct().editor.replaceSelection(u)},openFile(u){return dt(e,"editor:read"),Ct().editor.openFile(u)},onDidChange(u){dt(e,"editor:read");const f=Ct().editor.onDidChange(u);return l(f),f},onDidSave(u){dt(e,"editor:read");const f=Ct().editor.onDidSave(u);return l(f),f}},workspace:{list(u){return dt(e,"workspace:read"),Ct().workspace.list(u)},readFile(u){return dt(e,"workspace:read"),Ct().workspace.readFile(u)},writeFile(u,f){return dt(e,"workspace:write"),Ct().workspace.writeFile(u,f)},createFile(u,f){return dt(e,"workspace:write"),Ct().workspace.createFile(u,f)},createDir(u){return dt(e,"workspace:write"),Ct().workspace.createDir(u)},deletePath(u){return dt(e,"workspace:write"),Ct().workspace.deletePath(u)},rename(u,f){return dt(e,"workspace:write"),Ct().workspace.renamePath(u,f)},getRoot(){return dt(e,"workspace:read"),Ct().workspace.getRoot()},onDidChange(u){dt(e,"workspace:read"),Io.add(u);const f=()=>Io.delete(u);return l(f),f}},ui:{toast(u,f){dt(e,"ui:toast"),Ct().toast(u,f)},confirm(u,f){return dt(e,"ui:toast"),Ct().confirm(u,f)},addPanel(u){dt(e,"ui:panel"),Ks.value=[...Ks.value,{pluginId:n,pluginName:i,...u}],l(()=>{Ks.value=Ks.value.filter(f=>!(f.pluginId===n&&f.id===u.id))})},addNavItem(u){dt(e,"ui:nav");const f=`${n}:${u.id}`;_s.value=[..._s.value,{pluginId:n,pluginName:i,...u,id:f}],l(()=>{_s.value=_s.value.filter(y=>y.id!==f)})},addStatusBarItem(u){dt(e,"ui:statusbar");const f=`${n}:${u.id}`;xs.value=[...xs.value,{pluginId:n,pluginName:i,alignment:"right",...u,id:f}],l(()=>{xs.value=xs.value.filter(y=>y.id!==f)})},addToolbarButton(u){dt(e,"ui:toolbar");const f=`${n}:${u.id}`;ws.value=[...ws.value,{pluginId:n,pluginName:i,...u,id:f}],l(()=>{ws.value=ws.value.filter(y=>y.id!==f)})},addContextMenuItem(u){dt(e,"ui:contextmenu");const f=`${n}:${u.id}`;ks.value=[...ks.value,{pluginId:n,pluginName:i,...u,id:f}],l(()=>{ks.value=ks.value.filter(y=>y.id!==f)})},addSettings(u){dt(e,"ui:settings"),Js.value=[...Js.value.filter(f=>f.pluginId!==n),{pluginId:n,schema:u}],l(()=>{Js.value=Js.value.filter(f=>f.pluginId!==n)})}},theme:{register(u){Qs.value=[...Qs.value.filter(f=>!(f.pluginId===n&&f.theme.id===u.id)),{pluginId:n,pluginName:i,theme:u}],l(()=>{Qs.value=Qs.value.filter(f=>!(f.pluginId===n&&f.theme.id===u.id))})},apply(u){dt(e,"theme:apply"),Ct().applyTheme(u?`${n}:${u}`:null)},setCssVars(u){dt(e,"theme:apply");const f=Ri.get(n)||new Set;for(const[y,I]of Object.entries(u))!y.startsWith("--")||typeof I!="string"||(document.documentElement.style.setProperty(y,I),f.add(y));Ri.set(n,f),l(()=>{for(const y of f)document.documentElement.style.removeProperty(y);Ri.delete(n)})}},snippets:{register(u){dt(e,"editor:read"),Ys.value=[...Ys.value,{pluginId:n,pluginName:i,...u}],l(()=>{Ys.value=Ys.value.filter(f=>!(f.pluginId===n&&f.label===u.label))})}},tutorials:{registerSeries(u){dt(e,"tutorials:register"),ko.value=[...ko.value.filter(f=>!(f.pluginId===n&&f.series.id===u.id)),{pluginId:n,series:u}]},registerQuizzes(u){dt(e,"tutorials:register");for(const f of u)To.value=[...To.value.filter(y=>!(y.pluginId===n&&y.quiz.topicId===f.topicId)),{pluginId:n,quiz:f}]}},config:{get(u,f){return fl(n,u,f)},getAll(){return{...Iu(n)}},set(u,f){ua(n,u,f)},onDidChange(u){const f=Eo.get(n)||new Set;f.add(u),Eo.set(n,f),l(()=>f.delete(u))}},storage:{get(u,f){dt(e,"storage");const y=Jo(n)[u];return y===void 0?f:y},set(u,f){dt(e,"storage"),dr(n,{...Jo(n),[u]:f})},remove(u){dt(e,"storage");const f={...Jo(n)};delete f[u],dr(n,f)}},python:{run(u){return dt(e,"python:run"),Ct().python.run(u)}},log(...u){console.log(`[plugin:${n}]`,...u)}}}const gl="python_you_plugins";let Li=null;function Ru(e){Li=e}function hl(){return Li}function Lu(){return hl()}function qt(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}function mt(e){return typeof e=="string"&&e.trim()?e.trim():void 0}function Au(e){if(!qt(e))return null;const t=mt(e.id),n=mt(e.title);return!t||!n?null:{id:t,title:n,icon:mt(e.icon),html:typeof e.html=="string"?e.html:void 0}}function zu(e){if(!qt(e)||!qt(e.colors))return null;const t=mt(e.id),n=mt(e.name);if(!t||!n)return null;const i={};for(const[o,l]of Object.entries(e.colors))typeof l=="string"&&(i[o]=l);return{id:t,name:n,colors:i}}function Ou(e){if(!qt(e))return null;const t=mt(e.label);return!t||typeof e.body!="string"?null:{label:t,body:e.body,description:typeof e.description=="string"?e.description:void 0}}function Nu(e){if(!qt(e))return null;const t=mt(e.id),n=mt(e.title);return!t||!n?null:{id:t,title:n,icon:mt(e.icon),keybinding:mt(e.keybinding)}}const Du=["boolean","string","number","select"];function Mu(e){if(!qt(e))return null;const t=mt(e.key),n=mt(e.label),i=Du.includes(e.type)?e.type:void 0;if(!t||!n||!i)return null;const o=Array.isArray(e.options)?e.options.filter(qt).map(l=>({value:String(l.value??""),label:mt(l.label)||String(l.value??"")})).filter(l=>l.value!==""):void 0;return{key:t,label:n,description:typeof e.description=="string"?e.description:void 0,type:i,default:typeof e.default=="string"||typeof e.default=="number"||typeof e.default=="boolean"?e.default:void 0,options:o,min:typeof e.min=="number"?e.min:void 0,max:typeof e.max=="number"?e.max:void 0,step:typeof e.step=="number"?e.step:void 0,placeholder:typeof e.placeholder=="string"?e.placeholder:void 0}}function Fu(e){if(!qt(e))return null;const t=mt(e.topicId);if(!t||!Array.isArray(e.questions))return null;const n=e.questions.filter(i=>qt(i)&&mt(i.id)&&mt(i.type));return{topicId:t,questions:n}}function Wu(e){if(!qt(e)||!Array.isArray(e.headers)||!Array.isArray(e.rows))return;const t=n=>typeof n=="string"?n:String(n??"");return{headers:e.headers.map(t),rows:e.rows.filter(n=>Array.isArray(n)).map(n=>n.map(t))}}function Uu(e){return!qt(e)||typeof e.content!="string"?null:{variant:e.variant==="secondary"||e.variant==="tertiary"||e.variant==="error"?e.variant:"primary",label:typeof e.label=="string"?e.label:void 0,content:e.content}}function ju(e){if(!qt(e)||typeof e.text!="string")return null;const t=Array.isArray(e.callouts)?e.callouts.map(Uu).filter(n=>!!n):void 0;return{heading:typeof e.heading=="string"?e.heading:void 0,text:e.text,table:Wu(e.table),code:typeof e.code=="string"?e.code:void 0,notes:typeof e.notes=="string"?e.notes:void 0,callouts:t!=null&&t.length?t:void 0}}function ur(e){if(!Array.isArray(e))return;const t=e.filter(n=>typeof n=="string");return t.length?t:void 0}function pr(e){if(!qt(e))return null;const t=mt(e.id),n=mt(e.title);if(!t||!n||!qt(e.content)||!Array.isArray(e.content.sections))return null;const i=e.content.sections.map(ju).filter(o=>!!o);return{id:t,title:n,stage:typeof e.stage=="string"?e.stage:"",kind:e.kind==="reference"?"reference":void 0,summary:typeof e.summary=="string"?e.summary:"",content:{overview:typeof e.content.overview=="string"?e.content.overview:"",sections:i,codeExample:typeof e.content.codeExample=="string"?e.content.codeExample:void 0,takeaways:ur(e.content.takeaways),tips:ur(e.content.tips)}}}function Bu(e){if(!qt(e))return null;const t=mt(e.id),n=mt(e.title);if(!t||!n)return null;const i=Array.isArray(e.topics)?e.topics.map(pr).filter(l=>!!l):void 0,o=Array.isArray(e.subcategories)?e.subcategories.filter(qt).map(l=>({id:mt(l.id)||"",title:mt(l.title)||"",topics:Array.isArray(l.topics)?l.topics.map(pr).filter(p=>!!p):[]})).filter(l=>l.id&&l.title):void 0;return{id:t,title:n,icon:mt(e.icon),topics:i,subcategories:o}}function Hu(e){if(!qt(e))return null;const t=mt(e.id);return!t||!Array.isArray(e.stages)?null:{id:t,title:mt(e.title)||t,icon:mt(e.icon)||"menu_book",summary:typeof e.summary=="string"?e.summary:"",stages:e.stages.map(Bu).filter(n=>!!n)}}function Gu(e){if(!qt(e))return;const t={},n=[["panels",Array.isArray(e.panels)?e.panels:[],Au],["themes",Array.isArray(e.themes)?e.themes:[],zu],["snippets",Array.isArray(e.snippets)?e.snippets:[],Ou],["commands",Array.isArray(e.commands)?e.commands:[],Nu],["settings",Array.isArray(e.settings)?e.settings:[],Mu],["quizzes",Array.isArray(e.quizzes)?e.quizzes:[],Fu]];for(const[o,l,p]of n){const u=l.map(p).filter(f=>!!f);u.length&&(t[o]=u)}typeof e.css=="string"&&e.css.trim()&&(t.css=e.css);const i=mt(e.cssFile);if(i&&(t.cssFile=i),Array.isArray(e.scripts)){const o=e.scripts.map(l=>mt(l)).filter(l=>!!l);o.length&&(t.scripts=o)}return Object.keys(t).length?t:void 0}function vl(e){var p,u,f,y,I,O;if(!qt(e))return null;const t=mt(e.id),n=mt(e.name);if(!t||!n)return null;const i=Array.isArray(e.tutorials)?e.tutorials.map(Hu).filter(N=>!!N):[],o=new Set(Array.isArray(e.permissions)?e.permissions.filter(N=>typeof N=="string"&&ml(N)):[]),l=Gu(e.contributes);return(p=l==null?void 0:l.panels)!=null&&p.length&&o.add("ui:panel"),(u=l==null?void 0:l.themes)!=null&&u.length&&o.add("theme:apply"),(f=l==null?void 0:l.commands)!=null&&f.length&&o.add("ui:commands"),(y=l==null?void 0:l.snippets)!=null&&y.length&&o.add("editor:read"),(I=l==null?void 0:l.settings)!=null&&I.length&&o.add("ui:settings"),((O=l==null?void 0:l.quizzes)!=null&&O.length||i.length)&&o.add("tutorials:register"),{id:t,name:n,version:mt(e.version)||"0.0.0",description:typeof e.description=="string"?e.description:"",author:mt(e.author),icon:mt(e.icon),apiVersion:typeof e.apiVersion=="number"?e.apiVersion:void 0,runtime:e.runtime==="isolated"?"isolated":"trusted",permissions:[...o],tutorials:i.length?i:void 0,contributes:l}}function Vu(e){if(!qt(e))return null;const t=e,n=qt(t.manifest)?t.manifest:t,i=vl(n);if(!i)return null;const o=i.permissions||[],l=Array.isArray(t.grantedPermissions)?t.grantedPermissions.filter(p=>typeof p=="string"&&ml(p)):o;return{manifest:i,enabled:t.enabled!==!1,installedAt:typeof t.installedAt=="number"?t.installedAt:Date.now(),dir:typeof t.dir=="string"?t.dir:void 0,grantedPermissions:l}}const Mi=$(0);function Ni(){Mi.value+=1}const Gt=$(Ku());function Ku(){try{const e=Re.getItem(gl);if(!e)return[];const t=JSON.parse(e);return Array.isArray(t)?t.map(Vu).filter(n=>!!n):[]}catch{return[]}}function Ro(){const e=Gt.value.map(t=>({id:t.manifest.id,name:t.manifest.name,version:t.manifest.version,description:t.manifest.description,author:t.manifest.author,icon:t.manifest.icon,enabled:t.enabled,dir:t.dir,permissions:t.manifest.permissions||[],grantedPermissions:t.grantedPermissions,installedAt:t.installedAt}));Re.setItem(gl,JSON.stringify(e))}const Qu=W(()=>Gt.value);function Yu(e){return Gt.value.find(t=>t.manifest.id===e)}function ei(e){return Gt.value.some(t=>t.manifest.id===e&&t.enabled)}function mr(e){return e.replace(/\\/g,"/").replace(/\/+$/,"").toLowerCase()}function Ju(e,t){return!!e&&!!t&&mr(e)===mr(t)}function bo(e){return(e.manifest.permissions||[]).filter(n=>!e.grantedPermissions.includes(n))}async function _o(){const e=hl();if(!e)return{ok:!1,count:0,skipped:0,error:"no-workspace"};try{ku("scan");const t=await _e.listPluginFolders(e),n=[],i=new Set;let o=0,l=0;for(const f of t){const y=wt(e,`/${f}`),I=Gt.value.find(te=>Ju(te.dir,y));let O;try{O=await _e.readFile(wt(y,"/plugin.json"))}catch{I&&n.push(I);continue}let N=null;try{if(N=vl(JSON.parse(O)),!N)throw new Error(je("pluginDiagnosticMissingId"))}catch(te){l++,tn({pluginId:(I==null?void 0:I.manifest.id)||`folder:${f}`,pluginName:(I==null?void 0:I.manifest.name)||f,phase:"scan",message:je("pluginDiagnosticInvalidManifest")},te),I&&n.push(I);continue}if(i.has(N.id)){tn({pluginId:N.id,pluginName:N.name,level:"warning",phase:"scan",message:yt("pluginDiagnosticDuplicateId",{id:N.id,folder:f})});continue}i.add(N.id);const v=Gt.value.find(te=>te.manifest.id===N.id)||I,V=N.permissions||[];if(N.runtime==="isolated"&&tn({pluginId:N.id,pluginName:N.name,level:"warning",phase:"scan",message:je("pluginDiagnosticIsolatedFallback")}),v){const te=V.filter(ee=>!v.grantedPermissions.includes(ee));v.enabled&&te.length>0&&(v.enabled=!1,tn({pluginId:N.id,pluginName:N.name,level:"warning",phase:"scan",message:yt("pluginDiagnosticPermissionAdded",{permissions:te.join(", ")})})),v.manifest=N,v.dir=y,n.push(v)}else n.push({manifest:N,enabled:!1,installedAt:Date.now(),dir:y,grantedPermissions:[]});o++}const p=[],u=new Set;for(const f of n)u.has(f.manifest.id)||(u.add(f.manifest.id),p.push(f));return Gt.value=p,Ro(),Ni(),{ok:!0,count:o,skipped:l}}catch(t){return tn({pluginId:"__scan__",pluginName:je("pluginDiagnosticScanName"),phase:"scan",message:je("pluginDiagnosticScanFailed")},t),Ni(),{ok:!1,count:0,skipped:0,error:String((t==null?void 0:t.message)||t)}}}async function Xo(){if(!_e.available()){Li=null;return}try{Li=await _e.ensurePluginsDir()}catch{Li=null}}function Xu(e){const t=Gt.value.findIndex(n=>n.manifest.id===e);return t<0?!1:(Gt.value.splice(t,1),Ro(),Su(e),Pu(e),wu(e),Ni(),!0)}function Zo(e,t){const n=Gt.value.find(i=>i.manifest.id===e);return!n||t&&bo(n).length>0?!1:(n.enabled===t||(n.enabled=t,Ro(),Ni()),!0)}function fr(e){const t=Gt.value.find(n=>n.manifest.id===e);return t?(t.grantedPermissions=[...t.manifest.permissions||[]],Ro(),Ni(),!0):!1}function ti(){return Gt.value.filter(e=>e.enabled)}function So(e,t){const n=`${e}:`;return t.startsWith(n)?t:n+t}function gr(e,t){const n=i=>({...i,id:So(e,i.id)});return{...t,id:So(e,t.id),stages:t.stages.map(i=>{var o,l;return{...i,topics:(o=i.topics)==null?void 0:o.map(n),subcategories:(l=i.subcategories)==null?void 0:l.map(p=>({...p,topics:p.topics.map(n)}))}})}}function Zu(){const e=Gt.value.filter(n=>n.enabled&&n.manifest.tutorials).flatMap(n=>(n.manifest.tutorials||[]).map(i=>gr(n.manifest.id,i))),t=ko.value.filter(n=>ei(n.pluginId)).map(n=>gr(n.pluginId,n.series));return[...e,...t]}function ep(){const e=Gt.value.filter(n=>{var i;return n.enabled&&((i=n.manifest.contributes)==null?void 0:i.quizzes)}).flatMap(n=>{var i;return(((i=n.manifest.contributes)==null?void 0:i.quizzes)||[]).map(o=>({...o,topicId:So(n.manifest.id,o.topicId)}))}),t=To.value.filter(n=>ei(n.pluginId)).map(n=>({...n.quiz,topicId:So(n.pluginId,n.quiz.topicId)}));return[...e,...t]}function yl(){var t;const e=new Map;for(const n of ti())for(const i of((t=n.manifest.contributes)==null?void 0:t.panels)||[])e.set(`${n.manifest.id}:${i.id}`,{pluginId:n.manifest.id,panel:i});for(const n of Ks.value)ei(n.pluginId)&&e.set(`${n.pluginId}:${n.id}`,{pluginId:n.pluginId,panel:{id:n.id,title:n.title,icon:n.icon,html:n.html}});return[...e.values()]}function bl(){var t;const e=new Map;for(const n of ti())for(const i of((t=n.manifest.contributes)==null?void 0:t.themes)||[])e.set(`${n.manifest.id}:${i.id}`,{pluginId:n.manifest.id,theme:i});for(const n of Qs.value)ei(n.pluginId)&&e.set(`${n.pluginId}:${n.theme.id}`,{pluginId:n.pluginId,theme:n.theme});return[...e.values()]}function tp(){const e=Gt.value.filter(n=>{var i;return n.enabled&&((i=n.manifest.contributes)==null?void 0:i.snippets)}).flatMap(n=>{var i;return((i=n.manifest.contributes)==null?void 0:i.snippets)||[]}),t=Ys.value.filter(n=>ei(n.pluginId)).map(n=>({label:n.label,body:n.body,description:n.description}));return[...e,...t]}function np(){return ti().filter(e=>{var t;return(t=e.manifest.contributes)==null?void 0:t.commands}).flatMap(e=>(e.manifest.contributes.commands||[]).map(t=>({pluginId:e.manifest.id,command:t})))}function sp(){var t;const e=new Map;for(const n of ti()){const i=((t=n.manifest.contributes)==null?void 0:t.settings)||[];i.length&&e.set(n.manifest.id,{pluginId:n.manifest.id,schema:i})}for(const n of Js.value){if(!ei(n.pluginId))continue;const i=e.get(n.pluginId);e.set(n.pluginId,{pluginId:n.pluginId,schema:[...(i==null?void 0:i.schema)||[],...n.schema]})}return[...e.values()]}function _l(e,t){const n=t.replace(/\\/g,"/").trim();return!n||n.includes("\0")||/^[A-Za-z]:/.test(n)||n.split("/").includes("..")?null:wt(e,n.startsWith("/")?n:`/${n}`)}async function ip(){const e=[];for(const t of ti()){const n=t.manifest.contributes;if(n&&(n.css&&e.push(`/* plugin: ${t.manifest.id} */
${n.css}`),n.cssFile&&t.dir)){const i=_l(t.dir,n.cssFile);if(!i)continue;try{const o=await _e.readFile(i);e.push(`/* plugin: ${t.manifest.id} */
${o}`)}catch(o){tn({pluginId:t.manifest.id,pluginName:t.manifest.name,level:"warning",phase:"css",message:yt("pluginDiagnosticCssReadFailed",{file:n.cssFile||""})},o)}}}return e.join(`
`)}let pa=[];function op(){for(const e of pa)try{e.dispose()}catch{}pa=[],Eu()}async function ap(){var e,t;if(op(),!!_e.available())for(const n of ti()){const i=(e=n.manifest.contributes)==null?void 0:e.scripts;if(!(i!=null&&i.length)||!n.dir)continue;const o=[],l=qu(n,o);try{for(const p of i){const u=_l(n.dir,p);if(!u){tn({pluginId:n.manifest.id,pluginName:n.manifest.name,level:"warning",phase:"activation",message:yt("pluginDiagnosticScriptPathInvalid",{file:p})});continue}let f;try{f=await _e.readFile(u)}catch(I){tn({pluginId:n.manifest.id,pluginName:n.manifest.name,phase:"activation",message:yt("pluginDiagnosticScriptReadFailed",{file:p})},I);continue}const y=URL.createObjectURL(new Blob([f],{type:"text/javascript"}));try{const I=await import(y),O=await((t=I.activate)==null?void 0:t.call(I,l));typeof O=="function"&&o.push(O)}catch(I){tn({pluginId:n.manifest.id,pluginName:n.manifest.name,phase:"activation",message:yt("pluginDiagnosticScriptActivateFailed",{file:p})},I)}finally{URL.revokeObjectURL(y)}}pa.push({id:n.manifest.id,dispose:()=>{for(const p of o.reverse())try{p()}catch{}}})}catch(p){tn({pluginId:n.manifest.id,pluginName:n.manifest.name,phase:"activation",message:je("pluginDiagnosticScriptInitFailed")},p)}}}function rp(e,t){var n;return(n=yl().find(i=>i.pluginId===e&&i.panel.id===t))==null?void 0:n.panel.html}function lp(e){const t=/\$\{(\d+):([^}]*)\}|\$(\d+)/g;let n="",i=0,o=-1,l;for(;l=t.exec(e);)n+=e.slice(i,l.index),Number(l[1]??l[3])===1&&o<0&&(o=n.length),n+=l[2]??"",i=t.lastIndex;return n+=e.slice(i),{insertText:n,caretOffset:o>=0?o:n.length}}function cp(){return tp().map(e=>{const t=lp(e.body);return{label:e.label,insertText:t.insertText,kind:"snippet",detail:e.description||je("completionDetailPluginSnippet"),usage:e.description||e.body,caretOffset:t.caretOffset}})}const xl={abs:`abs(数字)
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
把多个序列按位置配对`},wl={assert:`assert 条件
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
生成器：每调用一次产出一个值`},kl={collections:`collections.Counter(序列)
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
画折线图`},dp=["False","None","True","and","as","assert","async","await","break","class","continue","def","del","elif","else","except","finally","for","from","global","if","import","in","is","lambda","nonlocal","not","or","pass","raise","return","try","while","with","yield"],up=["abs","all","any","bin","bool","bytearray","bytes","callable","chr","classmethod","compile","complex","delattr","dict","dir","divmod","enumerate","eval","exec","filter","float","format","frozenset","getattr","globals","hasattr","hash","help","hex","id","input","int","isinstance","issubclass","iter","len","list","locals","map","max","memoryview","min","next","object","oct","open","ord","pow","print","property","range","repr","reversed","round","set","setattr","slice","sorted","staticmethod","str","sum","super","tuple","type","vars","zip"],pp=["math","random","json","datetime","time","os","sys","re","string","collections","functools","itertools","typing","io","pathlib","copy","struct","enum","dataclasses","abc","ast","base64","hashlib","unittest","logging","traceback","inspect","threading","queue","subprocess","csv","xml","urllib","http","socket","sqlite3","tempfile","shutil","glob","signal","errno","getpass","platform","types","weakref","gc","matplotlib","numpy","pandas","scipy","sympy"],Tl=[{label:"ifmain",insertText:`if __name__ == "__main__":
    pass`,kind:"snippet",detail:je("completionDetailIfMain"),usage:`if __name__ == "__main__":
程序主入口：只有直接运行本文件时才执行`},{label:"def",insertText:`def name():
    pass`,kind:"snippet",detail:je("completionDetailDef"),usage:`def 函数名(参数):
函数模板：定义一段可重复用的代码`},{label:"class",insertText:`class Name:
    def __init__(self):
        pass`,kind:"snippet",detail:je("completionDetailClass"),usage:`class 类名:
类模板：定义对象蓝图`},{label:"for",insertText:`for item in items:
    `,kind:"snippet",detail:je("completionDetailFor"),usage:`for 变量 in 序列:
循环模板：遍历每个元素`},{label:"if",insertText:`if condition:
    `,kind:"snippet",detail:je("completionDetailIf"),usage:`if 条件:
条件模板：成立时执行`},{label:"withopen",insertText:`with open("file.txt", "r", encoding="utf-8") as f:
    content = f.read()`,kind:"snippet",detail:je("completionDetailReadFile"),usage:`with open(文件名, "r") as 变量:
读文件模板：用完全自动关闭文件`},{label:"try",insertText:`try:
    pass
except Exception as e:
    print(e)`,kind:"snippet",detail:je("completionDetailTry"),usage:`try: ... except 异常类型:
异常处理模板：出错时不崩溃`}],mp={...wl,...xl,...kl,...Object.fromEntries(Tl.filter(e=>e.usage).map(e=>[e.label,e.usage]))};function El(e){return mp[e]||null}function fp(e){const t=new Set,n=new Set,i=l=>{if(!l)return;const p=/(?:def|class)\s+([A-Za-z_]\w*)/g;let u;for(;u=p.exec(l);)n.add(u[1]);const f=/(?:import|from)\s+([A-Za-z_]\w*)|^([A-Za-z_]\w*)\s*=/gm;for(;u=f.exec(l);)u[1]&&t.add(u[1]),u[2]&&t.add(u[2])},o=l=>{for(const p of l)p.isFolder&&p.children?o(p.children):!p.isFolder&&p.name.endsWith(".py")&&i(p.content||"")};return o(e),{names:Array.from(t),callables:Array.from(n)}}function Po(e,t){let n=t;for(;n>0&&/[A-Za-z0-9_.]/.test(e[n-1]);)n--;let i=t;for(;i<e.length&&/[A-Za-z0-9_.]/.test(e[i]);)i++;return{word:e.slice(n,i),start:n,end:i}}function gp(e,t,n){const{word:i}=Po(e,t),o=i.toLowerCase(),l=new Set(n.callables),u=Array.from(new Set([...n.names,...n.callables])).map(v=>{const V=l.has(v);return{label:v,insertText:V?`${v}()`:v,kind:"identifier",detail:je(V?"completionDetailCallable":"completionDetailVariable"),caretOffset:V?v.length+1:v.length}}),f=[...Tl,...cp(),...dp.map(v=>({label:v,insertText:v,kind:"keyword",detail:je("completionDetailKeyword"),usage:wl[v],caretOffset:v.length})),...up.map(v=>({label:v,insertText:`${v}()`,kind:"builtin",detail:je("completionDetailBuiltin"),usage:xl[v],caretOffset:v.length+1})),...pp.map(v=>({label:v,insertText:v,kind:"module",detail:je("completionDetailModule"),usage:kl[v],caretOffset:v.length})),...u],y=new Set,I=[];for(const v of f)y.has(v.label)||(y.add(v.label),I.push(v));if(!o)return I;const O=I.filter(v=>v.label.toLowerCase().startsWith(o)),N=I.filter(v=>!v.label.toLowerCase().startsWith(o)&&v.label.toLowerCase().includes(o));return[...O,...N]}ln.registerLanguage("python",Wc);ln.registerLanguage("javascript",Uc);ln.registerLanguage("typescript",jc);ln.registerLanguage("json",Bc);ln.registerLanguage("xml",Hc);ln.registerLanguage("css",Gc);ln.registerLanguage("markdown",Vc);const hp=e=>{var t;return((t=e.match(/^[ \t]*/))==null?void 0:t[0])??""},vp=new Set(["and","as","assert","async","await","break","class","continue","def","del","elif","else","except","finally","for","from","global","if","import","in","is","lambda","nonlocal","not","or","pass","raise","return","try","while","with","yield"]),yp=["**=","//=",">>=","<<=","->","**","//","<<",">>","<=",">=","==","!=","+=","-=","*=","/=","%=","@=","&=","|=","^=","+","-","*","/","%","@","&","|","^","~","<",">","="],hr=e=>e>="0"&&e<="9",bp=/[\p{ID_Start}_]/u,_p=/[\p{ID_Continue}]/u,xp=e=>bp.test(e),wp=e=>_p.test(e),kp=(e,t)=>{var o;const n=e.slice(t),i=/^0[xX][0-9a-fA-F_]+|^0[oO][0-7_]+|^0[bB][01_]+/.exec(n);return i?i[0]:((o=/^(?:\d[\d_]*(?:\.[\d_]*)?|\.[\d_]+)(?:[eE][+-]?\d[\d_]*)?[jJ]?/.exec(n))==null?void 0:o[0])??n[0]},Tp=(e,t)=>{let n=1,i=t;for(;i<e.length&&n>0;){const o=e[i];if(o==="{"){n++,i++;continue}if(o==="}"){n--,i++;continue}const l=Il(e,i);if(l){i+=l.text.length;continue}i++}return i},Il=(e,t)=>{let n=t;for(;n<e.length&&/[rRbBuUfF]/.test(e[n]);)n++;const i=e[n];if(i!=='"'&&i!=="'")return null;const o=/[fF]/.test(e.slice(t,n));if(e.startsWith(i.repeat(3),n)){const p=e.indexOf(i.repeat(3),n+3);return p===-1?{text:e.slice(t),openTriple:i}:{text:e.slice(t,p+3),openTriple:null}}let l=n+1;for(;l<e.length;){const p=e[l];if(p==="\\"){l+=2;continue}if(p===i)return{text:e.slice(t,l+1),openTriple:null};if(o&&p==="{"){if(e[l+1]==="{"){l+=2;continue}l=Tp(e,l+1);continue}if(o&&p==="}"&&e[l+1]==="}"){l+=2;continue}l++}return{text:e.slice(t),openTriple:null}},Ep=e=>{const t=[];let n=null,i=0;for(;i<e.length;){const o=e[i];if(o===" "||o==="	"||o==="\r"){i++;continue}if(o==="#"){t.push({kind:"comment",text:e.slice(i)});break}const l=Il(e,i);if(l){t.push({kind:"string",text:l.text}),l.openTriple&&(n=l.openTriple),i+=l.text.length;continue}if(e.startsWith("...",i)){t.push({kind:"name",text:"..."}),i+=3;continue}if(hr(o)||o==="."&&hr(e[i+1]??"")){const u=kp(e,i);t.push({kind:"number",text:u}),i+=u.length;continue}if(xp(o)){let u=i;for(;u<e.length&&wp(e[u]);)u++;t.push({kind:"name",text:e.slice(i,u)}),i=u;continue}if(o==="("||o==="["||o==="{"){t.push({kind:"open",text:o}),i++;continue}if(o===")"||o==="]"||o==="}"){t.push({kind:"close",text:o}),i++;continue}if(o===","||o===";"){t.push({kind:"sep",text:o}),i++;continue}if(o===":"){if(e[i+1]==="="){t.push({kind:"op",text:":="}),i+=2;continue}t.push({kind:"colon",text:":"}),i++;continue}if(o==="."){t.push({kind:"dot",text:"."}),i++;continue}const p=yp.find(u=>e.startsWith(u,i));t.push({kind:"op",text:p??o}),i+=(p??o).length}return{tokens:t,openTriple:n}},vr=e=>!!e&&(e.kind==="number"||e.kind==="string"||e.kind==="close"||e.kind==="name"&&!vp.has(e.text)),Ip=e=>!!e&&(e.kind==="name"||e.kind==="number"||e.kind==="string"||e.kind==="close"),Sp=(e,t=!1)=>{let n="",i=null,o=!1,l=!1;const p=[];for(const u of e){if(u.kind==="comment"){n+=(n?"  ":"")+u.text;break}let f=!1,y=!1;u.kind==="op"?(y=!vr(i)&&!(t&&!i),f=y?l||(i==null?void 0:i.kind)==="name":!0):u.kind==="open"?f=l||!vr(i)&&!!i&&i.kind!=="open"&&i.kind!=="dot"&&!o:u.kind==="name"||u.kind==="number"||u.kind==="string"?f=l||Ip(i)&&!o:u.kind==="dot"&&(f=(i==null?void 0:i.kind)==="number"&&/^\d[\d_]*$/.test(i.text));const I=p[p.length-1],O=u.kind==="op"&&u.text==="="&&!!I&&!I.sawColon&&(I.bracket==="("||I.bracket==="[");if(O&&(f=!1),f&&n&&(n+=" "),n+=u.text,u.kind==="sep")l=!0;else if(u.kind==="colon"){const N=(I==null?void 0:I.bracket)==="[";I&&(I.sawColon=!0),l=!N}else u.kind==="open"?(p.push({bracket:u.text,sawColon:!1}),l=!1):u.kind==="close"?(p.pop(),l=!1):u.kind==="op"?l=!y&&!O:l=!1;i=u,o=u.kind==="op"&&y}return n},yr=(e,t=!1)=>{const n=Ep(e);return{text:Sp(n.tokens,t),openTriple:n.openTriple}},Pp=e=>{let t=null,n=!1;return e.split(`
`).map(i=>{const o=i.endsWith("\r")?"\r":"",l=o?i.slice(0,-1):i;if(t){n=!1;const f=t.repeat(3),y=l.indexOf(f);if(y===-1)return i;const I=l.slice(0,y+f.length),O=yr(l.slice(y+f.length));return t=O.openTriple,(O.text?I+" "+O.text:I)+o}const p=hp(l),u=yr(l.slice(p.length),n);return n=/\\$/.test(l.trimEnd()),t=u.openTriple,p+u.text+o}).join(`
`)};let Ei=null;const Lo=(e,t)=>{if(Ei&&Ei.doc===e&&Ei.tabSize===t)return Ei.state;const n=Qc.create({doc:e,extensions:[Yc,Jc.of(" ".repeat(t))]});return Ei={doc:e,tabSize:t,state:n},n},Cp=(e,t,n)=>Xc(new Zc(Lo(e,n)),Math.max(0,Math.min(t,e.length))),br=(e,t,n)=>{if(t<=0)return!1;const o=Yr(Lo(e,n)).resolveInner(Math.min(t,e.length)-1,1);for(let l=o;l;l=l.parent)if(l.name==="String"||l.name==="FormatString")return l.to>=t;return!1},$p=(e,t,n)=>{var l;const i=Cp(e,t,n);if(i!==null)return i;const o=e.slice(e.lastIndexOf(`
`,t-1)+1,t);return((l=/^ */.exec(o))==null?void 0:l[0].length)??0},qp=(e,t)=>{const n=[];return Yr(Lo(e,t)).iterate({enter:i=>{if(i.name==="String"||i.name==="FormatString"||i.name==="Comment")return n.push({from:i.from,to:i.to}),!1}}),n.sort((i,o)=>i.from-o.from)},Rp=(e,t)=>{const n=e.includes(`\r
`)&&!e.replace(/\r\n/g,"").includes(`
`),i=n?e.replace(/\r\n/g,`
`):e,o=Lo(i,t),l=[];Kc(o,0,o.doc.length).iterChanges((f,y,I,O,N)=>{l.push({from:f,to:y,insert:N.toString()})});const p=l.filter(f=>i[f.from-2]!=="\\"),u=o.update({changes:o.changes(p)}).state.doc.toString();return n?u.replace(/\n/g,`\r
`):u},Sl=(e,t,n)=>{let i=e.lastIndexOf(`
`,t-1)+1;const o=n>t&&e[n-1]===`
`?n-1:n,l=[];for(;;){l.push(i);const p=e.indexOf(`
`,i);if(p===-1||p>=o)break;i=p+1}return l},_r=(e,t)=>{let n=0;for(const i of t)if(i.at<e){if(i.remove>0&&e<i.at+i.remove)return i.at+n;n+=i.insert.length-i.remove}else if(i.at===e&&i.remove===0)n+=i.insert.length;else break;return e+n},Pl=(e,t,n,i)=>{let o="",l=0;for(const p of t)o+=e.slice(l,p.at)+p.insert,l=p.at+p.remove;return{content:o+e.slice(l),start:_r(n,t),end:_r(i,t)}},Lp=(e,t,n,i)=>{const o=" ".repeat(i),l=t===n,p=e.lastIndexOf(`
`,t-1)+1,u=Sl(e,t,n).filter(f=>{const y=e.indexOf(`
`,f);return e.slice(f,y===-1?e.length:y).trim()!==""||l&&f===p}).map(f=>({at:f,remove:0,insert:o}));return Pl(e,u,t,n)},Ap=(e,t,n,i)=>{const o=Sl(e,t,n).flatMap(l=>{var f;const p=e.slice(l);if(p.startsWith("	"))return[{at:l,remove:1,insert:""}];const u=((f=/^ */.exec(p))==null?void 0:f[0].length)??0;return u?[{at:l,remove:Math.min(u,i),insert:""}]:[]});return Pl(e,o,t,n)},zp=(e,t,n,i)=>{if(t!==n)return null;const o=e.lastIndexOf(`
`,t-1)+1,l=e.slice(o,t);if(!l||!/^ +$/.test(l))return null;const p=l.length%i||i,u=t-p;return{content:e.slice(0,u)+e.slice(t),start:u,end:u}},Op={class:"hover-syntax"},Np={key:0,class:"hover-desc"},Dp=ft({__name:"CodeUsageTooltip",props:{visible:{type:Boolean},syntax:{},description:{},x:{},y:{},fontSize:{}},setup(e){const t=e,n=W(()=>{const i=t.fontSize||14,o=i/15;return{fontSize:`${i}px`,left:`${t.x+12*o}px`,top:t.y>44*o?`${t.y-34*o}px`:`${t.y+16*o}px`}});return(i,o)=>(m(),ot(Zs,{to:"body"},[e.visible?(m(),h("div",{key:0,class:"code-hover-tooltip",style:Yt(n.value)},[s("div",Op,d(e.syntax),1),e.description?(m(),h("div",Np,d(e.description),1)):H("",!0)],4)):H("",!0)]))}}),Cl=gt(Dp,[["__scopeId","data-v-9fab537e"]]),ht=Ts({active:!1,tabId:"",fromGroupId:"",label:"",x:0,y:0,target:null}),Mp=()=>{ht.active=!1,ht.tabId="",ht.fromGroupId="",ht.label="",ht.x=0,ht.y=0,ht.target=null},Fp=["data-editor-group-id"],Wp=["disabled","title"],Up=["data-group-id"],jp={key:0,class:"tab-drop-line","aria-hidden":"true"},Bp=["onClick","onPointerdown","onContextmenu","onKeydown"],Hp={class:"material-symbols-rounded tab-icon"},Gp={class:"tab-name"},Vp={class:"tab-action-slot"},Kp=["title"],Qp=["title","onClick"],Yp={key:0,class:"tab-drop-line","aria-hidden":"true"},Jp=["disabled","title"],Xp=["title"],Zp={class:"empty-editor-content"},em={key:2,class:"active-editor-view"},tm={key:0,class:"find-replace-widget"},nm={class:"find-row"},sm={class:"find-search-bar"},im=["placeholder","onKeydown"],om={key:0,size:"medium",class:"find-badge"},am=["title"],rm=["title"],lm=["title"],cm={key:0,class:"replace-row"},dm={class:"find-search-bar"},um=["placeholder","onKeydown"],pm=["disabled","title"],mm={slot:"icon",class:"material-symbols-rounded"},fm=["disabled","title"],gm={slot:"icon",class:"material-symbols-rounded"},hm={key:1,class:"other-files-row"},vm={class:"other-files-label"},ym=["disabled"],bm=["title","onMousedown"],_m={class:"code-area-wrapper"},xm=["innerHTML"],wm=["innerHTML"],km=["value"],Tm=["onMouseenter","onMousedown","title"],Em={class:"completion-kind"},Im={class:"completion-label"},Sm={class:"completion-detail"},Pm={class:"completion-footer"},uo=.25,Cm=ft({__name:"CodeEditor",props:{tabs:{},activeTabId:{},groupId:{},focused:{type:Boolean},showSplit:{type:Boolean,default:!0},tabDragEnabled:{type:Boolean,default:!0},splitHorizontal:{},splitVertical:{},config:{},workspaceFiles:{},codeTheme:{},initialCursors:{},command:{},commandActive:{type:Boolean}},emits:["select-tab","close-tab","split-group","contextmenu-tab","contextmenu-tabbar","tab-drop","content-change","save-tab","add-console-output","contextmenu-editor","cursor-change","show-toast","jump-to-file","undo-state","copy-result"],setup(e,{expose:t,emit:n}){var as;const{t:i,tf:o}=kt(),l=e,p=n,u=$(null),f=$(null),y=$(null),I=W(()=>nt.isRunning.value),O=$(1),N=$(1),v=W(()=>l.tabs.find(g=>g.id===l.activeTabId)||null),V=$(!1),te=W(()=>l.showSplit&&l.workspaceFiles.length>0),ee=W(()=>V.value?{orientation:"vertical",position:l.splitVertical||"after",title:i("splitEditorDown"),icon:l.splitVertical==="before"?"splitscreen_top":"splitscreen_bottom"}:{orientation:"horizontal",position:l.splitHorizontal||"after",title:i("splitEditorRight"),icon:l.splitHorizontal==="before"?"splitscreen_left":"splitscreen_right"}),S=g=>!g||g.endsWith(".py")?"python":g.endsWith(".js")?"javascript":g.endsWith(".ts")?"typescript":g.endsWith(".json")?"json":g.endsWith(".html")||g.endsWith(".htm")?"xml":g.endsWith(".css")?"css":g.endsWith(".md")?"markdown":"python",C=g=>{if(!g)return"code_blocks";const b=g.toLowerCase();return b.endsWith(".py")||b.endsWith(".js")||b.endsWith(".ts")||b.endsWith(".json")||b.endsWith(".html")||b.endsWith(".css")?"code_blocks":"text_snippet"},w=W(()=>{if(!v.value)return"";const g=S(v.value.name),b=v.value.content||"";try{return g&&ln.getLanguage(g)?ln.highlight(b,{language:g}).value+`
`:ln.highlightAuto(b).value+`
`}catch{return b.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")+`
`}}),T=W(()=>v.value&&v.value.content.split(`
`).length||1),ae=W(()=>{const g=Math.max(2,String(T.value).length),b=(l.config.fontSize||15)*.6;return`${Math.max(48,Math.ceil(g*b)+14)}px`}),Z=W(()=>{const g=new Set;if(!yn.value||!Tt.value||!v.value)return g;const b=v.value.content.split(`
`),A=Tt.value.toLowerCase();return b.forEach((L,ne)=>{L.toLowerCase().includes(A)&&g.add(ne+1)}),g}),ce=$(null),we=$(null),me=$(null),se=$(null);let pe=null;const Be=()=>{const g=u.value;if(!g)return;const b=ce.value,A=we.value;if(b&&A){const fe=g.scrollHeight>g.clientHeight;if(b.style.visibility=fe?"visible":"hidden",fe){const ve=b.clientHeight,Pe=Math.max(32,g.clientHeight/g.scrollHeight*ve),Oe=g.scrollHeight-g.clientHeight;A.style.height=`${Pe}px`,A.style.top=`${g.scrollTop/Oe*(ve-Pe)}px`}}const L=me.value,ne=se.value;if(L&&ne){const fe=g.scrollWidth>g.clientWidth;if(L.style.visibility=fe?"visible":"hidden",fe){const ve=L.clientWidth,Pe=Math.max(32,g.clientWidth/g.scrollWidth*ve),Oe=g.scrollWidth-g.clientWidth;ne.style.width=`${Pe}px`,ne.style.left=`${g.scrollLeft/Oe*(ve-Pe)}px`}}},We=()=>{var g,b;(g=ce.value)==null||g.classList.add("is-visible"),(b=me.value)==null||b.classList.add("is-visible"),clearTimeout(pe),pe=setTimeout(()=>{var A,L;(A=ce.value)==null||A.classList.remove("is-visible"),(L=me.value)==null||L.classList.remove("is-visible")},800)},Je=(g,b)=>{const A=u.value,L=b==="vertical"?ce.value:me.value,ne=b==="vertical"?we.value:se.value;if(!A||!L||!ne)return;g.preventDefault();const fe=Oe=>{const st=L.getBoundingClientRect();if(b==="vertical"){const Ne=ne.offsetHeight,vt=A.scrollHeight-A.clientHeight,It=vt>0?(Oe.clientY-st.top-Ne/2)/(st.height-Ne):0;A.scrollTop=Math.max(0,Math.min(1,It))*vt}else{const Ne=ne.offsetWidth,vt=A.scrollWidth-A.clientWidth,It=vt>0?(Oe.clientX-st.left-Ne/2)/(st.width-Ne):0;A.scrollLeft=Math.max(0,Math.min(1,It))*vt}};fe(g);const ve=Oe=>fe(Oe),Pe=()=>{L.classList.remove("is-dragging"),window.removeEventListener("pointermove",ve),window.removeEventListener("pointerup",Pe)};L.classList.add("is-dragging"),window.addEventListener("pointermove",ve),window.addEventListener("pointerup",Pe)},Ke=()=>{Ee(),J.value&&u.value&&(_.value=Pt(u.value.selectionStart)),u.value&&(f.value&&(f.value.scrollTop=u.value.scrollTop),y.value&&(y.value.scrollTop=u.value.scrollTop,y.value.scrollLeft=u.value.scrollLeft),ns.value&&(ns.value.scrollTop=u.value.scrollTop,ns.value.scrollLeft=u.value.scrollLeft),Be(),We())};qe(()=>{var g,b,A,L;return[(g=l.config)==null?void 0:g.fontSize,(b=l.config)==null?void 0:b.tabSize,l.codeTheme||((A=l.config)==null?void 0:A.codeTheme),(L=v.value)==null?void 0:L.content]},()=>ut(Be));const Te=()=>{if(!u.value)return;const g=u.value.value,b=u.value.selectionStart,A=g.substring(0,b).split(`
`);O.value=A.length,N.value=A[A.length-1].length+1;const L=v.value;L&&(ie.value[L.path]={line:O.value,col:N.value},Ae(L.path,O.value,N.value)),J.value&&!Ie()&&Me()},X=(g,b,A,L=A)=>{const ne=u.value;if(ne){const fe=ne.scrollTop;ne.value=b,ne.setSelectionRange(A,L),ne.scrollTop=fe,Te()}p("content-change",g,b)},G=(g,b)=>{const A=Math.min(g.length,b.length);let L=0;for(;L<A&&g[L]===b[L];)L++;let ne=0;for(;ne<A-L&&g[g.length-1-ne]===b[b.length-1-ne];)ne++;return b.length-ne},Q=(g,b,A)=>{const L=g.substring(0,A),ne=L.split(`
`).length-1,fe=A-(L.lastIndexOf(`
`)+1),ve=oe(b),Pe=ve[Math.min(ne,ve.length-1)],Oe=ne+1<ve.length?ve[ne+1]-1:b.length;return Math.min(Pe+fe,Oe)};let le=0,z=!1;const B=()=>(l.config.fontSize||15)*1.5,oe=g=>{const b=[0];for(let A=0;A<g.length;A++)g[A]===`
`&&b.push(A+1);return b},De=(g,b)=>{const A=u.value;if(!A)return;const L=A.value,ne=oe(L),fe=ne.length,ve=Math.min(Math.max(1,Math.min(g,b)),fe),Pe=Math.min(Math.max(1,Math.max(g,b)),fe),Oe=ne[ve-1],st=Pe<fe?ne[Pe]:L.length;A.focus(),A.setSelectionRange(Oe,st),Te()},ue=g=>{const b=f.value;if(!b)return 1;const A=b.getBoundingClientRect(),L=parseFloat(getComputedStyle(b).paddingTop)||0,ne=g-A.top-L+b.scrollTop,fe=Math.floor(ne/B())+1;return Math.min(Math.max(1,fe),T.value)},re=g=>{z&&(g.preventDefault(),De(le,ue(g.clientY)))},K=()=>{z=!1,document.removeEventListener("mousemove",re),document.removeEventListener("mouseup",K)},U=(g,b)=>{if(g.button===0){if(g.preventDefault(),g.shiftKey){le=O.value,De(le,b);return}le=b,z=!0,De(b,b),document.addEventListener("mousemove",re),document.addEventListener("mouseup",K)}},ie=$({});let ke=null;qe(()=>l.initialCursors,g=>{g&&Object.assign(ie.value,g)},{deep:!0,immediate:!0});const Ae=(g,b,A)=>{clearTimeout(ke),ke=setTimeout(()=>{p("cursor-change",{path:g,line:b,col:A})},400)},et=(g,b)=>{var It,Dt;const A=u.value;if(!A)return;const L=A.value.split(`
`),ne=Math.max(1,Math.min(g,L.length));let fe=0;for(let Mt=0;Mt<ne-1;Mt++)fe+=(((It=L[Mt])==null?void 0:It.length)??0)+1;const ve=Math.max(1,b),Pe=Math.min(ve-1,((Dt=L[ne-1])==null?void 0:Dt.length)??0);fe+=Pe,A.setSelectionRange(fe,fe);const Oe=getComputedStyle(A),st=parseFloat(Oe.fontSize)||15,Ne=parseFloat(Oe.paddingLeft)||12,vt=Ne+He((L[ne-1]??"").slice(0,Pe),Oe.font);vt-A.scrollLeft<Ne?A.scrollLeft=Math.max(0,vt-Ne):vt-A.scrollLeft>A.clientWidth-Ne&&(A.scrollLeft=Math.max(0,vt-A.clientWidth+Ne)),A.scrollTop=Math.max(0,(ne-3)*st*1.5),Te()},lt=g=>{const b=ie.value[g];ut(()=>et((b==null?void 0:b.line)??1,(b==null?void 0:b.col)??1))};qe(()=>l.activeTabId,()=>{const g=v.value;g&&lt(g.path)},{immediate:!0});const ct=g=>{if(!v.value||!u.value||g.isComposing)return;if(J.value){const fe=!g.shiftKey&&!g.ctrlKey&&!g.metaKey&&!g.altKey;if(D.value.length===0||!Ie())Me();else if(fe&&(g.key==="ArrowDown"||g.key==="ArrowUp")){g.preventDefault();const Pe=D.value.length,Oe=g.key==="ArrowDown"?1:-1;be.value=(be.value+Oe+Pe)%Pe;return}else if(fe&&(g.key==="Enter"||g.key==="Tab")){g.preventDefault(),M();return}else if(g.key==="Escape"){g.preventDefault(),Me();return}}if((g.ctrlKey||g.metaKey)&&!g.altKey){const fe=g.key.toLowerCase();if(fe==="z"){g.preventDefault(),g.shiftKey?ii():ji();return}if(fe==="y"){g.preventDefault(),ii();return}}if((g.ctrlKey||g.metaKey)&&g.code==="Space"){g.preventDefault(),E(!0);return}if(Qe.has(g.key)||_t.has(g.key)){g.preventDefault(),un(g.key);return}if((g.ctrlKey||g.metaKey)&&g.key==="s"){g.preventDefault(),p("save-tab",v.value.id);return}if((g.ctrlKey||g.metaKey)&&g.key.toLowerCase()==="f"){g.preventDefault(),Hi();return}if((g.ctrlKey||g.metaKey)&&g.key.toLowerCase()==="h"){g.preventDefault(),Gi();return}if((g.ctrlKey||g.metaKey)&&g.key==="Enter"){g.preventDefault(),Cn();return}if(g.shiftKey&&g.altKey&&!g.ctrlKey&&!g.metaKey&&g.key.toLowerCase()==="f"){g.preventDefault(),li();return}const b=u.value,A=b.selectionStart,L=b.selectionEnd,ne=b.value;if(!(!g.shiftKey&&Rt.has(g.key)&&A===L&&!br(ne,A,wn())&&Wi(g,ne,A))){if(g.key==="Backspace"){const fe=zp(ne,A,L,wn());if(fe){g.preventDefault(),X(v.value.id,fe.content,fe.start);return}}if(g.key==="Tab"){g.preventDefault();const fe=g.shiftKey?Ap(ne,A,L,wn()):Lp(ne,A,L,wn());X(v.value.id,fe.content,fe.start,fe.end);return}if(g.key==="Enter"){g.preventDefault();const fe=A===L?ne:ne.substring(0,A)+ne.substring(L),ve=" ".repeat($p(fe,A,wn())),Pe=ne.substring(0,A)+`
`+ve+ne.substring(L);X(v.value.id,Pe,A+1+ve.length);return}}},P=g=>{if(!v.value)return;const b=g.target;p("content-change",v.value.id,b.value),Te(),E(!1)},D=$([]),be=$(0),J=$(!1),_=$({left:0,top:0}),k=$({start:0,end:0}),R=$(null),F=$(null),Ie=()=>{const g=u.value;return!!g&&g.selectionStart===k.value.end&&g.selectionEnd===k.value.end},Ce=(g,b)=>{g&&b===be.value&&(F.value=g)},Se=()=>{const g=R.value,b=F.value;if(!g||!b)return;const A=g.scrollTop,L=b.offsetTop,ne=L+b.offsetHeight;L<A?g.scrollTop=L:ne>A+g.clientHeight&&(g.scrollTop=ne-g.clientHeight)};qe(be,()=>{ut(Se)});const Me=()=>{J.value=!1,D.value=[]};qe(()=>{var g;return(g=l.config)==null?void 0:g.fontSize},()=>{J.value&&Me()});let ze=null;const He=(g,b)=>{if(!g)return 0;if(typeof document>"u")return g.length*9;ze||(ze=document.createElement("canvas"));const A=ze.getContext("2d");return A?(A.font=b,A.measureText(g).width):g.length*9},Pt=g=>{const b=u.value,A=b==null?void 0:b.parentElement;if(!b||!A)return{left:12,top:12};const fe=b.value.slice(0,g).split(`
`),ve=fe.length-1,Pe=fe[ve].length,Oe=getComputedStyle(b),Ne=(parseFloat(Oe.fontSize)||15)*1.5,vt=Oe.font,It=parseFloat(Oe.paddingTop)||12,Mt=(parseFloat(Oe.paddingLeft)||12)+He(fe[ve].slice(0,Pe),vt)-b.scrollLeft,gn=It+ve*Ne-b.scrollTop,hn=A.clientHeight,rs=A.clientWidth,sn=300,Tn=Math.min(Math.max(D.value.length,1),8)*30+10;let Gn=gn+Ne+4;return Gn+Tn>hn-8&&(Gn=Math.max(4,gn-Tn-4)),{left:Math.max(4,Math.min(Mt,rs-sn-4)),top:Gn}},E=(g=!1)=>{const b=u.value;if(!b||!v.value)return;const A=b.selectionStart,{word:L,start:ne,end:fe}=Po(b.value,A);if(!g&&!L){Me();return}if(!g&&br(b.value,A,wn())){Me();return}const ve=fp(l.workspaceFiles),Pe=gp(b.value,A,ve);if(Pe.length===0){Me();return}D.value=Pe,be.value=0,J.value=!0,k.value={start:ne,end:fe},ut(()=>{_.value=Pt(A),Se()})},M=()=>{const g=u.value,b=D.value[be.value],A=Ie();if(Me(),!g||!b||!v.value||!A)return;const{start:L,end:ne}=k.value,fe=g.value.slice(0,L)+b.insertText+g.value.slice(ne);g.focus(),X(v.value.id,fe,L+(b.caretOffset??b.insertText.length))},j=$({visible:!1,syntax:"",description:"",x:0,y:0});let de=0;const Ee=()=>{j.value.visible&&(j.value.visible=!1)},Ge=g=>{cancelAnimationFrame(de),de=requestAnimationFrame(()=>rt(g))},rt=g=>{const b=u.value,A=b==null?void 0:b.parentElement;if(!b||!A||!v.value){Ee();return}if(J.value){Ee();return}const L=getComputedStyle(b),fe=(parseFloat(L.fontSize)||15)*1.5,ve=parseFloat(L.paddingTop)||12,Pe=parseFloat(L.paddingLeft)||12,Oe=A.getBoundingClientRect(),st=g.clientY-Oe.top-ve+b.scrollTop,Ne=g.clientX-Oe.left-Pe+b.scrollLeft,vt=Math.floor(st/fe),It=b.value.split(`
`);if(vt<0||vt>=It.length){Ee();return}const Dt=It[vt];if(!Dt){Ee();return}ze||(ze=document.createElement("canvas"));const Mt=ze.getContext("2d");if(!Mt){Ee();return}Mt.font=L.font;const gn=Mt.measureText(" ").width*(l.config.tabSize||4);let hn=0,rs=0;for(let $n=0;$n<Dt.length;$n++){const Zi=Dt[$n]==="	"?gn:Mt.measureText(Dt[$n]).width;if(Ne<rs+Zi/2){hn=$n;break}rs+=Zi,hn=$n+1}if(hn>=Dt.length){Ee();return}const{word:sn}=Po(Dt,hn),Tn=sn?El(sn):null;if(!Tn){Ee();return}const Gn=Tn.split(`
`);j.value={visible:!0,syntax:Gn[0],description:Gn.slice(1).join(`
`),x:g.clientX,y:g.clientY}},Qe=new Set(["(","[","{",'"',"'","`"]),_t=new Set([")","]","}"]),jt={"(":")","[":"]","{":"}",'"':'"',"'":"'","`":"`"},xt={")":"(","]":"[","}":"{"},un=g=>{Me();const b=u.value;if(!b||!v.value)return;const A=b.value,L=b.selectionStart,ne=b.selectionEnd;if(L!==ne){const Pe=jt[g]??g,Oe=A.slice(L,ne),st=A.slice(0,L)+g+Oe+Pe+A.slice(ne);b.focus(),X(v.value.id,st,ne+g.length+Pe.length);return}if(xt[g]&&A[L]===g){b.setSelectionRange(L+1,L+1),Te();return}if((g==='"'||g==="'"||g==="`")&&A[L]===g){b.setSelectionRange(L+1,L+1),Te();return}const fe=jt[g]??g,ve=A.slice(0,L)+g+fe+A.slice(ne);b.focus(),X(v.value.id,ve,L+1)},Rt=new Set(["=","+","-","*","/","%","<",">","!","&","|","^",",",":"]),Pn=new Set(["=","+","-","*","/","%","<",">","!","&","|","^"]),Wi=(g,b,A)=>{const L=u.value;if(!L||!v.value)return!1;const ne=g.key,fe=b[A-1]||"",ve=b[A]||"";let Pe="",Oe="";if(ne===",")ve&&!/[\s)\]}]/.test(ve)&&(Oe=" ");else if(ne===":")ve&&!/[\s)\]}#]/.test(ve)&&(Oe=" ");else{const vt=!fe||fe===`
`||fe===" "||fe==="	"||fe==="("||fe==="["||fe==="{"||fe===","||fe===":"||Pn.has(fe),It=!ve||ve===`
`||ve===" "||ve==="	"||ve===")"||ve==="]"||ve==="}"||ve===","||ve===";";vt||(Pe=" "),It||(Oe=" ")}if(!Pe&&!Oe)return!1;g.preventDefault();const st=Pe+ne+Oe,Ne=b.slice(0,A)+st+b.slice(A);return L.focus(),X(v.value.id,Ne,A+Pe.length+1),!0},Ui=g=>{switch(g){case"keyword":return i("kindKeyword");case"builtin":return i("kindBuiltin");case"module":return i("kindModule");case"snippet":return i("kindSnippet");default:return i("kindIdentifier")}};qe(()=>l.activeTabId,Me);const Cn=async()=>{var b;if(!v.value||I.value)return;p("add-console-output",{id:Ve(),type:"system",text:o("infoExtractingFile",{name:`${v.value.name}...`}),timestamp:new Date().toLocaleTimeString()});const g=v.value.content;await nt.runCode(g,l.workspaceFiles,A=>{p("add-console-output",A)},(b=l.config)==null?void 0:b.demoMode)},si=async()=>{await nt.stop()},Lt=$({});let es=null;const Mn=W(()=>{if(!l.activeTabId)return!1;const g=Lt.value[l.activeTabId];return!!g&&g.index>0}),Ao=W(()=>{if(!l.activeTabId)return!1;const g=Lt.value[l.activeTabId];return!!g&&g.index<g.stack.length-1}),ji=()=>{var b;if(!v.value)return;$s();const g=Lt.value[v.value.id];g&&g.index>0&&(g.index--,(b=u.value)==null||b.focus(),X(v.value.id,g.stack[g.index],G(v.value.content,g.stack[g.index])))},ii=()=>{var b;if(!v.value)return;$s();const g=Lt.value[v.value.id];g&&g.index<g.stack.length-1&&(g.index++,(b=u.value)==null||b.focus(),X(v.value.id,g.stack[g.index],G(v.value.content,g.stack[g.index])))},$s=()=>{var ne;clearTimeout(es),es=null;const g=l.activeTabId,b=(ne=v.value)==null?void 0:ne.content;if(!g||b===void 0)return;const A=Lt.value[g];if(!A){Lt.value[g]={stack:[b],index:0};return}if(b===A.stack[A.index])return;const L=A.stack.slice(0,A.index+1);L.push(b),L.length>50&&L.shift(),Lt.value[g]={stack:L,index:L.length-1}};qe(()=>{var g;return[l.activeTabId,(g=v.value)==null?void 0:g.content]},([g,b])=>{if(!g||b===void 0)return;const A=g,L=b;if(!Lt.value[A]){Lt.value[A]={stack:[L],index:0};return}L!==Lt.value[A].stack[Lt.value[A].index]&&(clearTimeout(es),es=setTimeout($s,250))},{immediate:!0});const At=g=>{if(l.config.enableWheelZoom!==!1&&(g.ctrlKey||g.metaKey)){g.preventDefault();const b=l.config.fontSize||15;g.deltaY<0?l.config.fontSize=Math.min(24,b+1):g.deltaY>0&&(l.config.fontSize=Math.max(12,b-1))}},yn=$(!1),Nt=$(!1),Tt=$(""),bn=$(""),_n=$(null),pn=$(0),zt=W(()=>{if(!Tt.value||!v.value)return[];const g=v.value.content,b=Tt.value.toLowerCase(),A=[];let L=0;for(;(L=g.toLowerCase().indexOf(b,L))!==-1;)A.push(L),L+=Math.max(1,b.length);return A}),zo=W(()=>zt.value.length===0?0:pn.value+1),Bi=W(()=>{if(!yn.value||!Tt.value||zt.value.length===0)return null;const g=zt.value[pn.value];return g===void 0||!v.value?null:v.value.content.substring(0,g).split(`
`).length});qe([Tt,()=>{var g;return(g=v.value)==null?void 0:g.id}],()=>{pn.value=0,zt.value.length>0&&ts(0,!1)});const ts=(g,b=!1)=>{if(!u.value||zt.value.length===0)return;const A=zt.value.length,L=(g%A+A)%A;pn.value=L;const ne=zt.value[L],fe=Tt.value.length;b&&u.value.focus(),u.value.setSelectionRange(ne,ne+fe),Te();const Pe=u.value.value.substring(0,ne).split(`
`).length,st=(l.config.fontSize||15)*1.5,Ne=Math.max(0,(Pe-4)*st);u.value.scrollTop=Ne,Ke()},oi=g=>{const b=g.target;Oi(b)&&Yn(b)},Hi=()=>{yn.value=!0,Nt.value=!1,ut(()=>{_n.value&&Yn(_n.value),zt.value.length>0&&ts(pn.value)})},Gi=()=>{yn.value=!0,Nt.value=!0,ut(()=>{_n.value&&Yn(_n.value),zt.value.length>0&&ts(pn.value)})},Xt=()=>{yn.value=!1,Nt.value=!1},xn=async()=>{if(!u.value||!v.value)return;const g=u.value,b=g.selectionStart,A=g.selectionEnd,L=g.value.substring(b,A),ne=await Xs(L||g.value);p("show-toast",i(ne?L?"toastCopiedSelection":"toastCopiedAll":"toastCopyFailed"))},Vi=async()=>{if(!u.value)return!1;const g=u.value,b=g.selectionStart,A=g.selectionEnd;return b===A?!1:Xs(g.value.substring(b,A))},$a=async()=>{if(!u.value||!v.value)return;const g=u.value,b=g.selectionStart,A=g.selectionEnd;if(b!==A){const L=g.value;if(!await Xs(L.substring(b,A))){p("show-toast",i("toastCopyFailed"));return}const fe=L.substring(0,b)+L.substring(A);X(v.value.id,fe,b)}else p("show-toast",i("toastSelectToCut"))},Zt=async()=>{if(!u.value||!v.value)return;const g=u.value,b=await hu();if(b!==null){if(b.length===0)return;const A=g.selectionStart,L=g.selectionEnd,ne=g.value,fe=ne.substring(0,A)+b+ne.substring(L);X(v.value.id,fe,A+b.length);return}try{g.focus(),document.execCommand("paste")||p("show-toast",i("toastClipboardUnavailable"))}catch{p("show-toast",i("toastClipboardUnavailable"))}},Fn=()=>{zt.value.length!==0&&ts(pn.value+1)},ai=()=>{zt.value.length!==0&&ts(pn.value-1)},qs=()=>{if(!u.value||!v.value||!Tt.value)return;const g=u.value,b=g.selectionStart,A=g.selectionEnd;if(g.value.substring(b,A).toLowerCase()===Tt.value.toLowerCase()){const ne=g.value.substring(0,b)+bn.value+g.value.substring(A);X(v.value.id,ne,b+bn.value.length),Fn()}else Fn()},ri=()=>{if(!v.value||!Tt.value)return;const g=new RegExp(Tt.value.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),"gi"),b=v.value.content,A=b.replace(g,bn.value),L=u.value;X(v.value.id,A,L?Q(b,A,L.selectionStart):0)},Oo=[".py",".txt",".md",".json",".js",".ts"],Rs=W(()=>{const g={count:0,first:null};if(!Tt.value||!yn.value||!v.value)return g;const b=Tt.value.toLowerCase(),A=v.value.path;let L=0,ne=null;const fe=ve=>{for(const Pe of ve){if(Pe.isFolder){Pe.children&&fe(Pe.children);continue}if(Pe.path===A)continue;const Oe=Pe.name.toLowerCase();if(!Oo.some(Ne=>Oe.endsWith(Ne)))continue;(Pe.content||"").split(`
`).forEach((Ne,vt)=>{Ne.toLowerCase().includes(b)&&(L++,ne||(ne={file:Pe,line:vt+1}))})}};return fe(l.workspaceFiles),{count:L,first:ne}}),No=()=>{const{first:g}=Rs.value;g&&p("jump-to-file",{file:g.file,line:g.line})},Ls=g=>{const b=u.value;b&&ut(()=>{var ve;const A=b.value.split(`
`),L=Math.max(1,Math.min(g,A.length));let ne=0;for(let Pe=0;Pe<L-1;Pe++)ne+=(((ve=A[Pe])==null?void 0:ve.length)??0)+1;b.focus(),b.setSelectionRange(ne,ne);const fe=l.config.fontSize||15;b.scrollTop=Math.max(0,(L-4)*fe*1.5),Te(),Ke()})},wn=()=>l.config.tabSize||4,li=()=>{if(!v.value)return;if(!v.value.name.endsWith(".py")){p("show-toast",i("formatDocPythonOnly"));return}const g=v.value.content,b=Rp(Pp(g),wn());if(b!==g){const A=u.value;X(v.value.id,b,A?Q(g,b,A.selectionStart):0)}p("show-toast",i("formattedDoc"))},Ki=new Set(["“","”","‘","’","（","）","【","】","《","》","〈","〉","，","。","；","：","！","？","、","…","·"]),As=W(()=>{var b;const g=l.activeTabId;return g?((b=Ot.byTab[g])==null?void 0:b.list)??[]:[]});let kn=null;const ci=new Map,zs=new Map,di=new Map,Bt=async g=>{if(!g.id)return;if(!g.name.endsWith(".py")){ci.delete(g.id),ys(g.id);return}if(ci.get(g.id)===g.content||zs.get(g.id)===g.content)return;const b=(di.get(g.id)??0)+1;di.set(g.id,b),zs.set(g.id,g.content);const A=await nt.analyze(g.content);zs.get(g.id)===g.content&&zs.delete(g.id),di.get(g.id)===b&&A&&(ci.set(g.id,g.content),Ed(g.id,g.name,A,g.path))},mn=()=>{for(const g of l.tabs)Bt(g)},ui=()=>{kn!==null&&(clearTimeout(kn),kn=null);const g=v.value;if(g){if(!g.name.endsWith(".py")){ys(g.id);return}kn=setTimeout(()=>{kn=null,Bt(g)},480)}},pi=(g,b)=>{ut(()=>{var L;et(g,b),(L=u.value)==null||L.focus();const A=v.value;A&&p("cursor-change",{path:A.path,line:g,col:b})})},Os=W(()=>{const g=new Map;for(const b of As.value)b.severity==="error"?g.set(b.line,"error"):g.has(b.line)||g.set(b.line,b.severity);return g}),Do=g=>As.value.filter(A=>A.line===g).map(A=>A.message).join(`
`),Ns=W(()=>{var fe;const g=((fe=v.value)==null?void 0:fe.content)||"",b=new Uint8Array(g.length);if(!As.value.length||!g)return b;const A=[0];for(let ve=0;ve<g.length;ve+=1)g[ve]===`
`&&A.push(ve+1);const L=(ve,Pe)=>{const Oe=A[Math.min(Math.max(ve-1,0),A.length-1)]??g.length;return Math.min(g.length,Oe+Math.max(0,Pe-1))},ne=ve=>{const Pe=A[ve];if(Pe===void 0)return g.length;let Oe=Pe-1;return Oe>0&&g[Oe-1]==="\r"&&(Oe-=1),Math.max(0,Oe)};for(const ve of As.value){const Pe=ve.severity==="error"?2:1,Oe=L(ve.line,ve.col);if(ve.endLine<=ve.line){const Ne=Math.min(Math.max(Oe+1,L(ve.line,ve.endCol)),ne(ve.line));b.fill(Pe,Oe,Ne);continue}b.fill(Pe,Oe,ne(ve.line));const st=Math.min(ve.endLine,ve.line+2);for(let Ne=ve.line+1;Ne<=st;Ne+=1){const vt=L(Ne,1),It=Ne===ve.endLine?Math.min(L(Ne,ve.endCol),ne(Ne)):ne(Ne);It>vt&&b.fill(Pe,vt,It)}}return b});qe(()=>l.tabs.map(g=>g.id).join("|"),()=>mn(),{immediate:!0}),qe(()=>l.activeTabId,()=>{const g=v.value;g&&Bt(g)},{immediate:!0}),qe(()=>{var g;return(g=v.value)==null?void 0:g.content},()=>ui());const ns=$(null),mi=W(()=>{var ne,fe;const g=((ne=v.value)==null?void 0:ne.content)||"",b=new Set;if((fe=v.value)!=null&&fe.name.endsWith(".py")){const ve=qp(g,wn()),Pe=[];let Oe=0,st=0;for(;st<g.length;){for(;Oe<ve.length&&ve[Oe].to<=st;)Oe++;if(Oe<ve.length&&ve[Oe].from<=st){st=ve[Oe].to;continue}const Ne=g[st];if(Ne==="("||Ne==="["||Ne==="{"){Pe.push({ch:Ne,pos:st}),st++;continue}if(Ne===")"||Ne==="]"||Ne==="}"){const vt={")":"(","]":"[","}":"{"}[Ne],It=Pe.pop();(!It||It.ch!==vt)&&b.add(st),st++;continue}if(Ki.has(Ne)){b.add(st),st++;continue}st++}for(const Ne of Pe)b.add(Ne.pos)}const A=Ns.value;let L="";for(let ve=0;ve<g.length;ve++){let Pe=g[ve];Pe==="&"?Pe="&amp;":Pe==="<"?Pe="&lt;":Pe===">"&&(Pe="&gt;"),A[ve]===2?L+=`<span class="diag-mark diag-error">${Pe}</span>`:A[ve]===1?L+=`<span class="diag-mark diag-warning">${Pe}</span>`:b.has(ve)?L+=`<span class="warn-underline">${Pe}</span>`:L+=Pe}return L+`
`}),Qi=(g,b)=>{var A;switch(g){case"find":Hi();break;case"replace":Gi();break;case"copy":xn();break;case"cut":$a();break;case"paste":Zt();break;case"copySelection":Vi().then(L=>p("copy-result",L));break;case"focus":(A=u.value)==null||A.focus();break;case"reveal":typeof b=="number"&&Ls(b);break;case"pluginInsertText":case"pluginReplaceSelection":{if(typeof b!="string"||!v.value)break;const L=u.value,ne=v.value.content,fe=L?L.selectionStart:ne.length,ve=L?L.selectionEnd:ne.length,Pe=ne.slice(0,fe)+b+ne.slice(ve);X(v.value.id,Pe,fe+b.length);break}}};let Yi=((as=l.command)==null?void 0:as.seq)??0;qe(()=>{var g;return(g=l.command)==null?void 0:g.seq},g=>{!g||g===Yi||!l.command||(Yi=g,l.commandActive!==!1&&Qi(l.command.cmd,l.command.arg))}),qe([Mn,Ao],([g,b])=>p("undo-state",{canUndo:g,canRedo:b}),{immediate:!0}),t({runCode:Cn,stopCode:si,undo:ji,redo:ii,formatDocument:li,jumpTo:pi});const Wn=$(null),Un=$(!1),tt=$(!1),Ds=$(!1),Et=()=>{const g=Wn.value;g&&(Ds.value=g.scrollWidth>g.clientWidth+1,Un.value=g.scrollLeft>1,tt.value=g.scrollLeft<g.scrollWidth-g.clientWidth-1)},ss=g=>{var b;(b=Wn.value)==null||b.scrollBy({left:g*240,behavior:"smooth"})},Ji=g=>{if(g.ctrlKey||g.metaKey)return;const b=Wn.value;if(!b)return;const A=Math.abs(g.deltaY)>=Math.abs(g.deltaX)?g.deltaY:g.deltaX;if(!A)return;g.preventDefault();const L=g.deltaMode===1?16:g.deltaMode===2?b.clientWidth:1;b.scrollLeft+=A*L,Et()},nn=(g,b)=>{g.target===g.currentTarget&&(g.key!=="Enter"&&g.key!==" "||(g.preventDefault(),p("select-tab",b)))};let Vt=null;const fi=$(!1),Mo=(g,b)=>{for(const Oe of document.querySelectorAll(".editor-tabs-wrap")){const st=Oe.getBoundingClientRect();if(g<st.left||g>st.right||b<st.top||b>st.bottom)continue;const Ne=Oe.querySelector(".editor-tabs-bar"),vt=(Ne==null?void 0:Ne.dataset.groupId)||"";if(!Ne||!vt)continue;const It=Ne.getBoundingClientRect(),Dt=[...Ne.querySelectorAll(".editor-tab-item")];let Mt=Dt.length;for(let gn=0;gn<Dt.length;gn++){const hn=Dt[gn].getBoundingClientRect();if(g<hn.left+hn.width/2){Mt=gn;break}}return g<It.left-8&&(Mt=0),{kind:"tab",groupId:vt,index:Mt}}const A=document.elementFromPoint(g,b),L=A==null?void 0:A.closest("[data-editor-group-id]"),ne=(L==null?void 0:L.dataset.editorGroupId)||"";if(!L||!ne)return null;if(ne===l.groupId&&l.tabs.length<=1)return{kind:"group",groupId:ne,edge:"center"};const fe=L.getBoundingClientRect(),ve=(g-fe.left)/Math.max(1,fe.width),Pe=(b-fe.top)/Math.max(1,fe.height);return ve<uo?{kind:"group",groupId:ne,edge:"left"}:ve>1-uo?{kind:"group",groupId:ne,edge:"right"}:Pe<uo?{kind:"group",groupId:ne,edge:"top"}:Pe>1-uo?{kind:"group",groupId:ne,edge:"bottom"}:{kind:"group",groupId:ne,edge:"center"}},Ms=()=>{window.removeEventListener("pointermove",jn),window.removeEventListener("pointerup",os),window.removeEventListener("pointercancel",os)},is=g=>{const b=Vt,A=ht.target,L=ht.fromGroupId;Vt=null,Ms(),document.body.classList.remove("is-tab-dragging");const ne=!!(b!=null&&b.dragging);Mp(),!(!ne||g||!b||!A)&&(fi.value=!0,setTimeout(()=>{fi.value=!1},0),p("tab-drop",{tabId:b.tabId,fromGroupId:L,target:A}))},jn=g=>{if(!Vt)return;const b=g.clientX-Vt.startX,A=g.clientY-Vt.startY;if(!Vt.dragging){if(Math.hypot(b,A)<5)return;Vt.dragging=!0,ht.active=!0,ht.tabId=Vt.tabId,ht.fromGroupId=l.groupId,ht.label=Vt.label,document.body.classList.add("is-tab-dragging")}ht.x=g.clientX,ht.y=g.clientY,ht.target=Mo(g.clientX,g.clientY),g.preventDefault()},os=()=>is(!1),Fo=(g,b)=>{l.tabDragEnabled!==!1&&g.button===0&&(g.target.closest(".tab-close-btn")||(Vt={tabId:b.id,label:b.name,startX:g.clientX,startY:g.clientY,dragging:!1},window.addEventListener("pointermove",jn),window.addEventListener("pointerup",os),window.addEventListener("pointercancel",os)))},Wo=g=>{fi.value||p("select-tab",g)},Kt=g=>{var b;return ht.active&&((b=ht.target)==null?void 0:b.kind)==="tab"&&ht.target.groupId===l.groupId&&ht.target.index===g},Fs=W(()=>{var g;return ht.active&&((g=ht.target)==null?void 0:g.kind)==="group"&&ht.target.groupId===l.groupId?ht.target.edge:null}),Bn=W(()=>{switch(Fs.value){case"left":return{left:"0%",top:"0%",width:"50%",height:"100%"};case"right":return{left:"50%",top:"0%",width:"50%",height:"100%"};case"top":return{left:"0%",top:"0%",width:"100%",height:"50%"};case"bottom":return{left:"0%",top:"50%",width:"100%",height:"50%"};case"center":return{left:"0%",top:"0%",width:"100%",height:"100%"};default:return null}});qe(()=>[l.tabs.length,l.activeTabId],()=>{ut(Et)},{deep:!0}),qe(()=>l.tabs.map(g=>`${g.id}:${g.name}`).join("|"),()=>ut(Et));let Hn=null,fn=null;const Xi=g=>{g.key==="Alt"&&(V.value=!0)},Ws=g=>{g.key==="Alt"&&(V.value=!1)},Us=()=>{V.value=!1};return Ut(()=>{Et(),window.addEventListener("keydown",Xi),window.addEventListener("keyup",Ws),window.addEventListener("blur",Us);const g=Wn.value;g&&(Hn=new ResizeObserver(Et),Hn.observe(g)),ut(()=>{Be(),u.value&&!fn&&(fn=new ResizeObserver(Be),fn.observe(u.value))})}),dn(()=>{kn!==null&&(clearTimeout(kn),kn=null);for(const g of l.tabs)ys(g.id);window.removeEventListener("keydown",Xi),window.removeEventListener("keyup",Ws),window.removeEventListener("blur",Us),Hn==null||Hn.disconnect(),Hn=null,fn==null||fn.disconnect(),fn=null,clearTimeout(pe),K(),Ms(),document.body.classList.remove("is-tab-dragging")}),(g,b)=>{var A;return m(),h("div",{class:"code-editor-container","data-editor-group-id":e.groupId},[e.tabs.length>0?(m(),h("div",{key:0,class:"editor-tabs-wrap",onContextmenu:b[3]||(b[3]=it(L=>p("contextmenu-tabbar",{event:L,groupId:e.groupId}),["prevent","stop"])),onWheel:Ji},[Ds.value?(m(),h("m3e-icon-button",{key:0,class:"tabs-scroll-btn",variant:"standard",width:"narrow",size:"extra-small",disabled:!Un.value,title:r(i)("tabScrollLeft"),onClick:b[0]||(b[0]=L=>ss(-1))},[...b[11]||(b[11]=[s("span",{class:"material-symbols-rounded"},"keyboard_double_arrow_left",-1)])],8,Wp)):H("",!0),s("div",{ref_key:"tabsBarRef",ref:Wn,class:"editor-tabs-bar","data-group-id":e.groupId,onScroll:Et},[(m(!0),h(ge,null,Le(e.tabs,(L,ne)=>(m(),h(ge,{key:L.id},[Kt(ne)?(m(),h("span",jp)):H("",!0),s("div",{class:$e(["editor-tab-item",{"is-active":L.id===e.activeTabId,"is-dragging":r(ht).active&&r(ht).tabId===L.id}]),role:"button",tabindex:"0",onClick:fe=>Wo(L.id),onPointerdown:fe=>Fo(fe,L),onContextmenu:it(fe=>p("contextmenu-tab",{event:fe,tabId:L.id,groupId:e.groupId}),["prevent","stop"]),onKeydown:fe=>nn(fe,L.id)},[s("span",Hp,d(C(L.name)),1),s("span",Gp,d(L.name),1),s("span",Vp,[L.isDirty?(m(),h("span",{key:0,class:"dirty-dot",title:r(i)("tabUnsavedTitle")},null,8,Kp)):H("",!0),s("m3e-icon-button",{class:"tab-close-btn",variant:"standard",width:"narrow",size:"extra-small",title:r(i)("tabCloseTitle"),onClick:it(fe=>p("close-tab",L.id),["stop"])},[...b[12]||(b[12]=[s("span",{class:"material-symbols-rounded"},"close",-1)])],8,Qp)])],42,Bp)],64))),128)),Kt(e.tabs.length)?(m(),h("span",Yp)):H("",!0)],40,Up),Ds.value?(m(),h("m3e-icon-button",{key:1,class:"tabs-scroll-btn",variant:"standard",width:"narrow",size:"extra-small",disabled:!tt.value,title:r(i)("tabScrollRight"),onClick:b[1]||(b[1]=L=>ss(1))},[...b[13]||(b[13]=[s("span",{class:"material-symbols-rounded"},"keyboard_double_arrow_right",-1)])],8,Jp)):H("",!0),te.value?(m(),h("m3e-icon-button",{key:2,class:$e(["group-split-btn",{"is-unfocused":!e.focused}]),variant:"standard",width:"narrow",size:"extra-small",title:ee.value.title,onClick:b[2]||(b[2]=L=>p("split-group",ee.value.orientation,ee.value.position))},[(m(),h("span",{key:ee.value.icon,class:"material-symbols-rounded split-icon"},d(ee.value.icon),1))],10,Xp)):H("",!0)],32)):H("",!0),Fe(Es,{name:"drop-preview"},{default:rn(()=>[Fs.value?(m(),h("div",{key:0,class:$e(["tab-drop-edge",`edge-${Fs.value}`]),style:Yt(Bn.value),"aria-hidden":"true"},null,6)):H("",!0)]),_:1}),(m(),ot(Zs,{to:"body"},[r(ht).active&&r(ht).fromGroupId===e.groupId?(m(),h("div",{key:0,class:"tab-drag-ghost",style:Yt({left:`${r(ht).x+14}px`,top:`${r(ht).y+14}px`})},d(r(ht).label),5)):H("",!0)])),v.value?(m(),h("div",em,[s("div",{class:$e(["editor-focus-ring",{"is-visible":e.focused}]),"aria-hidden":"true"},null,2),yn.value?(m(),h("div",tm,[s("div",nm,[s("m3e-search-bar",sm,[b[15]||(b[15]=s("span",{slot:"leading",class:"material-symbols-rounded"},"search",-1)),$t(s("input",{slot:"input",ref_key:"findInputRef",ref:_n,"onUpdate:modelValue":b[5]||(b[5]=L=>Tt.value=L),placeholder:r(i)("findPlaceholder"),onKeydown:[Ht(it(Fn,["prevent"]),["enter"]),Ht(Xt,["esc"])],onBlur:oi},null,40,im),[[Jt,Tt.value]])]),Tt.value?(m(),h("m3e-badge",om,d(zt.value.length>0?zo.value+"/"+zt.value.length:r(i)("noMatches")),1)):H("",!0),s("m3e-icon-button",{size:"extra-small",title:r(i)("findPrevTitle"),onClick:ai},[...b[16]||(b[16]=[s("span",{class:"material-symbols-rounded"},"keyboard_arrow_up",-1)])],8,am),s("m3e-icon-button",{size:"extra-small",title:r(i)("findNextTitle"),onClick:Fn},[...b[17]||(b[17]=[s("span",{class:"material-symbols-rounded"},"keyboard_arrow_down",-1)])],8,rm),s("m3e-icon-button",{size:"extra-small",title:r(i)("closeTitle"),onClick:Xt},[...b[18]||(b[18]=[s("span",{class:"material-symbols-rounded"},"close",-1)])],8,lm)]),Nt.value?(m(),h("div",cm,[s("m3e-search-bar",dm,[b[19]||(b[19]=s("span",{slot:"leading",class:"material-symbols-rounded"},"find_replace",-1)),$t(s("input",{slot:"input","onUpdate:modelValue":b[6]||(b[6]=L=>bn.value=L),placeholder:r(i)("replacePlaceholder"),onKeydown:[Ht(it(qs,["prevent"]),["enter"]),Ht(Xt,["esc"])],onBlur:oi},null,40,um),[[Jt,bn.value]])]),s("m3e-button",{class:"replace-btn",variant:"tonal",size:"extra-small",disabled:I.value,title:`${r(i)("runCode")} (Ctrl+Enter)`,onClick:qs},[s("span",mm,d(I.value?"sync":"check"),1),he(" "+d(r(i)("replaceBtn")),1)],8,pm),s("m3e-button",{class:"replace-btn",variant:"text",size:"extra-small",disabled:I.value,title:`${r(i)("runCode")} (Ctrl+Enter)`,onClick:ri},[s("span",gm,d(I.value?"sync":"done_all"),1),he(" "+d(r(i)("replaceAllBtn")),1)],8,fm)])):H("",!0),Tt.value&&Rs.value.count>0?(m(),h("div",hm,[s("span",vm,d(r(o)("otherFilesMatches",{count:Rs.value.count})),1),s("m3e-button",{size:"extra-small",variant:"text",disabled:!Rs.value.first,onClick:No},[b[20]||(b[20]=s("span",{slot:"icon",class:"material-symbols-rounded"},"arrow_forward",-1)),he(" "+d(r(i)("jump")),1)],8,ym)])):H("",!0)])):H("",!0),s("div",{class:$e(["editor-workspace-body",`theme-${e.codeTheme||e.config.codeTheme||"github-dark"}`]),onContextmenu:b[10]||(b[10]=it(L=>p("contextmenu-editor",L),["prevent"]))},[s("div",{ref_key:"lineNumbersRef",ref:f,class:$e(["line-numbers-column",`theme-${e.codeTheme||e.config.codeTheme||"github-dark"}`]),style:Yt({fontSize:`${e.config.fontSize||15}px`,width:ae.value})},[(m(!0),h(ge,null,Le(T.value,L=>(m(),h("div",{key:L,class:$e(["line-num",{"active-line-num":L===O.value,"matched-line-num":Z.value.has(L)&&L!==Bi.value,"current-matched-line-num":L===Bi.value,"line-has-error":Os.value.get(L)==="error","line-has-warning":Os.value.get(L)==="warning"}]),title:Do(L)||void 0,onMousedown:ne=>U(ne,L)},d(L),43,bm))),128))],6),s("div",_m,[s("pre",{ref_key:"codeHighlightRef",ref:y,class:"code-highlight-overlay","aria-hidden":"true",style:Yt({fontSize:`${e.config.fontSize||15}px`,tabSize:e.config.tabSize||4})},[s("code",{class:"hljs",innerHTML:w.value},null,8,xm)],4),s("pre",{ref_key:"warningRef",ref:ns,class:"warning-overlay","aria-hidden":"true",style:Yt({fontSize:`${e.config.fontSize||15}px`,tabSize:e.config.tabSize||4})},[s("code",{innerHTML:mi.value},null,8,wm)],4),s("textarea",{ref_key:"textareaRef",ref:u,value:v.value.content,wrap:"off",class:"code-textarea",style:Yt({fontSize:`${e.config.fontSize||15}px`,tabSize:e.config.tabSize||4}),spellcheck:"false",autocomplete:"off",autocorrect:"off",autocapitalize:"off",onInput:P,onKeydown:ct,onScroll:Ke,onWheel:At,onClick:Te,onKeyup:Te,onBlur:Me,onMousemove:Ge,onMouseleave:Ee},null,44,km),Fe(Cl,{visible:j.value.visible,syntax:j.value.syntax,description:j.value.description,x:j.value.x,y:j.value.y,"font-size":((A=e.config)==null?void 0:A.fontSize)||15},null,8,["visible","syntax","description","x","y","font-size"]),J.value&&D.value.length>0?(m(),h("div",{key:0,class:"completion-popup",style:Yt({left:`${_.value.left}px`,top:`${_.value.top}px`}),onMousedown:b[7]||(b[7]=it(()=>{},["prevent"]))},[s("div",{ref_key:"completionListRef",ref:R,class:"completion-list"},[(m(!0),h(ge,null,Le(D.value,(L,ne)=>(m(),h("div",{key:L.label+ne,class:$e(["completion-item",{"is-active":ne===be.value}]),ref_for:!0,ref:fe=>Ce(fe,ne),onMouseenter:fe=>be.value=ne,onMousedown:it(fe=>{be.value=ne,M()},["prevent","stop"]),title:L.usage||L.detail},[s("span",Em,d(Ui(L.kind)),1),s("span",Im,d(L.label),1),s("span",Sm,d(L.detail),1)],42,Tm))),128))],512),s("div",Pm,[b[21]||(b[21]=s("kbd",null,"Enter",-1)),s("span",null,d(r(i)("completionConfirm")),1),b[22]||(b[22]=s("span",{class:"footer-sep"},"·",-1)),b[23]||(b[23]=s("kbd",null,"Ctrl+Space",-1)),s("span",null,d(r(i)("completionInvoke")),1)])],36)):H("",!0),s("div",{ref_key:"vScrollbarRef",ref:ce,class:"custom-scrollbar vertical",onPointerdown:b[8]||(b[8]=L=>Je(L,"vertical"))},[s("div",{ref_key:"vScrollThumbRef",ref:we,class:"custom-scrollbar-thumb"},null,512)],544),s("div",{ref_key:"hScrollbarRef",ref:me,class:"custom-scrollbar horizontal",onPointerdown:b[9]||(b[9]=L=>Je(L,"horizontal"))},[s("div",{ref_key:"hScrollThumbRef",ref:se,class:"custom-scrollbar-thumb"},null,512)],544)])],34)])):(m(),h("div",{key:1,class:"empty-editor-view",onContextmenu:b[4]||(b[4]=it(L=>p("contextmenu-editor",L),["prevent"]))},[s("div",Zp,[b[14]||(b[14]=s("span",{class:"material-symbols-rounded empty-editor-icon"},"code",-1)),s("h2",null,d(r(i)("welcomeTitle")),1),s("p",null,d(r(i)("welcomeSubtitle")),1)])],32))],8,Fp)}}}),$m=gt(Cm,[["__scopeId","data-v-877001b4"]]),qm={class:"editor-group-surface"},Rm={key:0,class:"detached-group-empty"},Lm={key:1,class:"detached-group-placeholder"},Am=ft({__name:"EditorGroupPane",props:{group:{}},setup(e){const t=e,{t:n}=kt(),i=Kr("editorCtx"),o=$(null),l=$(null),p=$({horizontal:"after",vertical:"after"}),u=W(()=>t.group.tabIds.map(S=>i.openTabs.find(C=>C.id===S)).filter(Boolean)),f=W(()=>t.group.activeTabId),y=W(()=>i.focusedArea==="editor"&&i.activeGroupId===t.group.id),I=W(()=>{var S;return((S=i.groups[i.groups.length-1])==null?void 0:S.id)===t.group.id}),O=W(()=>i.detachedGroupIds.includes(t.group.id)),N=W(()=>!O.value||i.config.detachedKeepLayout?!1:i.groups.every(S=>S.id===t.group.id||i.detachedGroupIds.includes(S.id)));let v=null;const V=S=>{v&&v!==t.group.id&&(i.actions.unregisterEditor(v),v=null),S&&(i.actions.registerEditor(t.group.id,S),v=t.group.id)};qe([o,()=>t.group.id],([S])=>V(S),{immediate:!0}),dn(()=>i.actions.unregisterEditor(v||t.group.id));const te=()=>{y.value||i.actions.setActiveGroup(t.group.id)},ee=()=>{const S=l.value;if(!S)return;let C="after",w="after",T=!1,ae=!1,Z=S.parentElement;for(;Z&&!(T&&ae);){if(Z.classList.contains("editor-layout-split")){const ce=Z.classList.contains("is-vertical"),we=Z.querySelector(":scope > .pane-end"),me=!!we&&we.contains(S);ce&&!ae?(w=me?"before":"after",ae=!0):!ce&&!T&&(C=me?"before":"after",T=!0)}Z=Z.parentElement}p.value={horizontal:C,vertical:w}};return Ut(()=>ut(ee)),qe(()=>i.layout,()=>ut(ee),{deep:!0}),(S,C)=>(m(),h("div",{ref_key:"wrapRef",ref:l,class:"editor-group-wrap",onPointerdownCapture:te,onFocusin:te},[s("m3e-content-pane",qm,[N.value?(m(),h("div",Rm,[C[16]||(C[16]=s("span",{class:"material-symbols-rounded empty-group-icon"},"code",-1)),s("h2",null,d(r(n)("welcomeTitle")),1),s("p",null,d(r(n)("welcomeSubtitle")),1)])):O.value?(m(),h("div",Lm,[C[17]||(C[17]=s("span",{class:"material-symbols-rounded detached-group-icon"},"open_in_new",-1)),s("h2",null,d(r(n)("groupDetachedTitle")),1),s("p",null,d(r(n)("groupDetachedText")),1),s("m3e-button",{variant:"tonal",size:"small",onClick:C[0]||(C[0]=w=>r(i).actions.reattachGroup(e.group.id))},d(r(n)("reattachGroup")),1)])):(m(),ot($m,{key:2,ref_key:"editorRef",ref:o,"group-id":e.group.id,tabs:u.value,"active-tab-id":f.value,focused:y.value,onFocusin:te,"show-split":I.value,"split-horizontal":p.value.horizontal,"split-vertical":p.value.vertical,config:r(i).config,"workspace-files":r(i).workspaceItems,"code-theme":r(i).codeTheme,"initial-cursors":r(i).sessionCursors,command:r(i).editorCommand,"command-active":r(i).activeGroupId===e.group.id,onSelectTab:C[1]||(C[1]=w=>r(i).actions.selectTab(e.group.id,w)),onCloseTab:C[2]||(C[2]=w=>r(i).actions.closeTab(w,e.group.id)),onSplitGroup:C[3]||(C[3]=(w,T)=>r(i).actions.splitGroupAt(e.group.id,w,T)),onContextmenuTab:C[4]||(C[4]=w=>r(i).actions.contextmenuTab(w)),onContextmenuTabbar:C[5]||(C[5]=w=>r(i).actions.contextmenuTabBar(w)),onTabDrop:C[6]||(C[6]=w=>r(i).actions.dropTab(w)),onContentChange:C[7]||(C[7]=(w,T)=>r(i).actions.contentChange(w,T)),onSaveTab:C[8]||(C[8]=w=>r(i).actions.saveTab(w)),onCursorChange:C[9]||(C[9]=w=>r(i).actions.cursorChange(w)),onAddConsoleOutput:C[10]||(C[10]=w=>r(i).actions.addConsoleOutput(w)),onContextmenuEditor:C[11]||(C[11]=w=>r(i).actions.contextmenuEditor(w)),onJumpToFile:C[12]||(C[12]=w=>r(i).actions.jumpToFile(w)),onShowToast:C[13]||(C[13]=w=>r(i).actions.showToast(w)),onUndoState:C[14]||(C[14]=w=>r(i).actions.undoState(e.group.id,w)),onCopyResult:C[15]||(C[15]=w=>r(i).actions.copyResult(w))},null,8,["group-id","tabs","active-tab-id","focused","show-split","split-horizontal","split-vertical","config","workspace-files","code-theme","initial-cursors","command","command-active"]))])],544))}}),zm=gt(Am,[["__scopeId","data-v-9f42e245"]]),Om={key:1,class:"editor-layout-leaf"},Nm={key:1,class:"editor-layout-missing"},Dm=ft({name:"EditorLayoutNode",__name:"EditorLayoutNode",props:{node:{}},setup(e){const t=e,{t:n}=kt(),i=Kr("editorCtx"),o=W(()=>t.node.type==="leaf"?i.groups.find(l=>l.id===t.node.groupId):null);return(l,p)=>{const u=Vr("EditorLayoutNode",!0);return e.node.type==="split"?(m(),ot(yo,{key:0,class:"editor-layout-split",orientation:e.node.orientation,value:e.node.ratio,min:0,max:100,"onUpdate:value":p[0]||(p[0]=f=>r(i).actions.setRatio(e.node.id,f)),onCollapse:p[1]||(p[1]=f=>r(i).actions.collapseSplit(e.node.id,f))},{default:rn(()=>[Fe(u,{node:e.node.first},null,8,["node"]),Fe(u,{node:e.node.second},null,8,["node"])]),_:1},8,["orientation","value"])):(m(),h("div",Om,[o.value?(m(),ot(zm,{key:0,group:o.value},null,8,["group"])):(m(),h("div",Nm,d(r(n)("editorGroupUnavailable")),1))]))}}}),Mm=gt(Dm,[["__scopeId","data-v-0de2cbd2"]]);function Wt(e){return e?e.shadowRoot?e.shadowRoot.querySelector(".scroll-container"):e:null}function Ps(e,t,n=20){let o=!1,l=0;const p=()=>{if(o)return;const u=Wt(e);if(u){t(u);return}++l>n||(l<=12?queueMicrotask(p):requestAnimationFrame(p))};return p(),()=>{o=!0}}function $l(e,t){const n=Wt(e);return n?(n.addEventListener("scroll",t),()=>n.removeEventListener("scroll",t)):()=>{}}const ma=e=>{const t=e.text||"";return e.type==="error"||e.type==="stderr"||t.includes("[ERROR]")||t.includes("Error:")||t.includes("Traceback")?"log-error":e.type==="warning"||t.includes("[WARN]")||t.includes("Warning:")?"log-warning":e.type==="system"||e.type==="info"||t.includes("[INFO]")||t.startsWith("▶")?"log-system":e.type==="input"?"log-input":"log-stdout"},fa=e=>!!e.collapsible,ql=e=>!!e.image,xr=new Map,wr=()=>({input:$(""),history:$([]),historyIndex:$(-1),pendingLines:$([]),suiteOpen:$(!1)}),Fm=e=>{if(!e)return wr();const t=xr.get(e);if(t)return t;const n=wr();return xr.set(e,n),n},Wm=e=>{let t=0,n=null,i=null;for(let o=0;o<e.length;o++){const l=e[o];if(n){e.startsWith(n,o)&&(o+=n.length-1,n=null);continue}if(i){l==="\\"?o++:l===i&&(i=null);continue}if(l==="#"){const p=e.indexOf(`
`,o);if(p===-1)break;o=p;continue}if(l==='"'||l==="'"){const p=l.repeat(3);if(e.startsWith(p,o)){n=p,o+=2;continue}i=l;continue}l==="("||l==="["||l==="{"?t++:(l===")"||l==="]"||l==="}")&&(t=Math.max(0,t-1))}return{depth:t,tripleQuote:n}},Um=e=>/\\\s*$/.test(e),jm=e=>{let t=null,n=e;for(let i=0;i<e.length;i++){const o=e[i];if(t){o==="\\"?i++:o===t&&(t=null);continue}if(o==='"'||o==="'"){t=o;continue}if(o==="#"){n=e.slice(0,i);break}}return n.trim().endsWith(":")},kr=(e,t)=>{const{depth:n,tripleQuote:i}=Wm(e);return n>0||!!i||Um(e)||t},Bm=()=>{const e=document.activeElement;if((e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement)&&(e.selectionStart??0)!==(e.selectionEnd??0))return!0;const t=window.getSelection();return!!t&&t.rangeCount>0&&!t.isCollapsed},Rl=e=>{const{input:t,history:n,historyIndex:i,pendingLines:o,suiteOpen:l}=Fm(e.stateKey),p=W(()=>o.value.length>0),u=W(()=>p.value?"...":">>>"),f=W(()=>nt.isRunning.value),y=C=>{n.value.push(C),i.value=n.value.length},I=()=>{o.value=[],l.value=!1},O=async(C,w=!0)=>{var T;await nt.runREPL(C,e.onOutput,(T=e.demoMode)==null?void 0:T.call(e),{echo:w})},N=async()=>{const C=o.value.join(`
`);I(),t.value="",y(C),await O(C,!1)},v=async()=>{var w;const C=t.value;if((w=e.onIntercept)!=null&&w.call(e,C)){t.value="",C&&y(C);return}if(o.value.length===0&&!C.trim()){t.value="";return}if(nt.isRunning.value){e.onLog("system",je("replBusyKeepInput"));return}if(o.value.length>0){if(!C.trim()){await N();return}o.value.push(C),t.value="";const T=o.value.join(`
`);if(e.onLog("input",`... ${C}`),kr(T,l.value))return;I(),y(T),await O(T,!1);return}if(t.value="",C.includes(`
`)){y(C),await O(C);return}if(l.value=jm(C),l.value||kr(C,!1)){o.value=[C],e.onLog("input",`>>> ${C}`);return}y(C),await O(C)};return{input:t,prompt:u,isContinuation:p,running:f,submit:v,handleEnter:C=>{C.isComposing||v()},handleKeyDown:C=>{var T;if(C.isComposing)return;const w=C.ctrlKey&&!C.altKey&&!C.metaKey;if(w&&(C.key==="c"||C.key==="C")){if(Bm())return;C.preventDefault(),t.value="",I(),e.onLog("input","^C"),nt.isRunning.value&&nt.capabilities.value.interrupt!=="none"&&(e.onLog("system",je("replStopping")),nt.stop());return}if(w&&(C.key==="l"||C.key==="L")){C.preventDefault(),(T=e.onClear)==null||T.call(e);return}if(C.key==="Escape"){if(o.value.length>0)I();else if(t.value)t.value="";else return;C.preventDefault();return}C.key==="ArrowUp"?(C.preventDefault(),i.value>0&&(i.value--,t.value=n.value[i.value]||"")):C.key==="ArrowDown"&&(C.preventDefault(),i.value<n.value.length-1?(i.value++,t.value=n.value[i.value]||""):(i.value=n.value.length,t.value=""))},handleInput:()=>{i.value=n.value.length},handlePaste:C=>{var T;const w=(T=C.clipboardData)==null?void 0:T.getData("text");w&&w.includes(`
`)&&(C.preventDefault(),t.value=w.replace(/\r\n/g,`
`),v())}}},Hm={class:"terminal-header"},Gm={class:"terminal-tabs",role:"tablist"},Vm=["aria-selected"],Km={key:0,class:"logs-count"},Qm=["aria-selected"],Ym={key:0,class:"logs-count"},Jm={class:"terminal-actions"},Xm=["title"],Zm=["onClick"],ef={slot:"icon",class:"material-symbols-rounded"},tf={key:0,class:"log-text"},nf=["src","title","onClick"],sf={key:0,class:"terminal-input-tail"},of={key:1,class:"terminal-input-prompt"},af=["placeholder"],rf=["title"],lf={key:0,class:"problems-body"},cf={key:0,class:"problems-list problems-empty-list"},df={class:"problem-empty-item"},uf={key:1,class:"problems-list"},pf={class:"problem-group-title"},mf=["title"],ff={class:"problem-group-count"},gf={slot:"items",class:"problem-items"},hf=["title","onClick"],vf={class:"problem-msg"},yf={slot:"trailing",class:"problem-loc"},bf=["open"],_f={slot:"header",class:"m3e-dialog-title-row"},xf={class:"m3e-dialog-title"},wf={key:0,class:"chart-preview-stage"},kf=["src"],Tf={slot:"actions",class:"chart-preview-actions"},Ef=ft({__name:"TerminalPanel",props:{outputs:{},codeTheme:{},demoMode:{type:Boolean}},emits:["clear","contextmenu-terminal","add-console-output","add-log"],setup(e,{emit:t}){const n=e,i=t,{t:o,tf:l}=kt(),p=$("output");qe(()=>Ot.problemsSeq,()=>{p.value="problems"});const u=W(()=>Td.value.map(z=>({...z,items:z.list.filter(B=>B.severity==="error"||B.severity==="warning")})).filter(z=>z.items.length>0)),f=$(null),y=$(null),I=$(null),O=()=>nt.awaitingInput.value&&nt.capabilities.value.stdin,N=W(()=>nt.capabilities.value.images),v=(z,B)=>{const oe={id:Ve(),type:z,text:B,timestamp:new Date().toLocaleTimeString()};i("add-console-output",oe),i("add-log",oe)},{input:V,prompt:te,handleEnter:ee,handleKeyDown:S,handleInput:C,handlePaste:w}=Rl({onLog:v,onOutput:z=>i("add-console-output",z),onIntercept:z=>O()?(nt.submitRunInput(z),!0):!1,onClear:()=>{Be.value=!1,i("clear")},demoMode:()=>n.demoMode,stateKey:"output-terminal"}),T=W(()=>ol(n.outputs)),ae=W(()=>{const z=T.value[T.value.length-1];return z!=null&&z.open&&O()?z:null}),Z=W(()=>ae.value?T.value.slice(0,-1):T.value),ce=W(()=>T.value.length),we=W(()=>ae.value?o("replFeedingPlaceholder"):nt.isRunning.value?o("replRunningPlaceholder"):""),me=$(null),se=$(new Set),pe=z=>{se.value.has(z)?se.value.delete(z):se.value.add(z)},Be=$(!1),We=()=>{const z=Wt(me.value);z&&(Be.value=z.scrollHeight-z.scrollTop-z.clientHeight>=40)},Je=()=>{if(Be.value)return;const z=Wt(me.value);z&&(z.scrollTop=z.scrollHeight)},Ke=()=>{var B;Be.value=!1;const z=Wt(me.value);z&&(z.scrollTop=z.scrollHeight),(B=y.value)==null||B.focus({preventScroll:!0})},Te=()=>{ut(()=>{const z=Wt(me.value),B=I.value;if(!z||!B)return;const oe=B.getBoundingClientRect().bottom-z.getBoundingClientRect().bottom;oe<=0||(z.scrollTop+=oe,Be.value=!1)})},X=()=>{C(),Te()},G=z=>{var oe;if(z.button!==0)return;const B=z.target;B!=null&&B.closest("button, a, input, pre, img, .log-text, .terminal-img, .log-toggle")||(oe=y.value)==null||oe.focus({preventScroll:!0})};qe(()=>n.outputs.length,()=>{ut(Je)});let Q=null,le=null;return Ut(()=>{le=Ps(me.value,z=>{Q=$l(me.value,We),z.scrollTop=z.scrollHeight})}),va(()=>{le==null||le(),le=null,Q==null||Q(),Q=null}),(z,B)=>(m(),h("div",{class:"terminal-panel",onContextmenu:B[10]||(B[10]=it(oe=>i("contextmenu-terminal",oe),["prevent"])),onClick:G},[s("div",Hm,[s("div",Gm,[s("button",{type:"button",class:$e(["terminal-tab",{"is-active":p.value==="output"}]),role:"tab","aria-selected":p.value==="output",onClick:B[0]||(B[0]=oe=>p.value="output")},[B[11]||(B[11]=s("span",{class:"material-symbols-rounded tab-icon"},"terminal",-1)),s("span",null,d(r(o)("outputTerminalTitle")),1),ce.value>0?(m(),h("span",Km,d(ce.value),1)):H("",!0)],10,Vm),s("button",{type:"button",class:$e(["terminal-tab",{"is-active":p.value==="problems"}]),role:"tab","aria-selected":p.value==="problems",onClick:B[1]||(B[1]=oe=>p.value="problems")},[B[12]||(B[12]=s("span",{class:"material-symbols-rounded tab-icon"},"error",-1)),s("span",null,d(r(o)("diagnosticsProblems")),1),r(Qn).total>0?(m(),h("span",Ym,d(r(Qn).total),1)):H("",!0)],10,Qm)]),s("div",Jm,[p.value==="output"?(m(),h("m3e-icon-button",{key:0,size:"extra-small",title:r(o)("clearTerminal"),onClick:B[2]||(B[2]=oe=>i("clear"))},[...B[13]||(B[13]=[s("span",{class:"material-symbols-rounded"},"clear_all",-1)])],8,Xm)):H("",!0)])]),$t(s("div",{class:$e(["terminal-card",`theme-${n.codeTheme||"github-dark"}`])},[s("m3e-content-pane",{ref_key:"terminalContainerRef",ref:me,class:$e(["terminal-logs-body",`theme-${n.codeTheme||"github-dark"}`])},[(m(!0),h(ge,null,Le(Z.value,oe=>(m(),h(ge,{key:oe.key},[r(fa)(oe.out)?(m(),h("div",{key:0,class:$e(["log-line log-collapsible",r(ma)(oe.out)])},[s("m3e-button",{class:"log-toggle",variant:"text",size:"extra-small",onClick:De=>pe(oe.out.id)},[s("span",ef,d(se.value.has(oe.out.id)?"expand_less":"expand_more"),1),he(" "+d(se.value.has(oe.out.id)?r(o)("tracebackCollapse"):r(o)("tracebackExpand")),1)],8,Zm),$t(s("pre",{class:"log-text"},d(r(ho)(oe)),513),[[Is,se.value.has(oe.out.id)]])],2)):(m(),h("div",{key:1,class:$e(["log-line",r(ma)(oe.out)])},[!r(ql)(oe.out)||!N.value?(m(),h("pre",tf,d(r(ho)(oe)),1)):(m(),h("img",{key:1,class:"terminal-img",src:oe.out.image,alt:"matplotlib chart",title:r(o)("chartPreviewOpen"),onClick:De=>f.value=oe.out.image},null,8,nf))],2))],64))),128)),s("div",{ref_key:"inputRowRef",ref:I,class:"log-line terminal-input-line"},[ae.value?(m(),h("span",sf,d(r(ho)(ae.value)),1)):(m(),h("span",of,d(r(te)),1)),$t(s("input",{ref_key:"inputRef",ref:y,"onUpdate:modelValue":B[3]||(B[3]=oe=>Qr(V)?V.value=oe:null),class:"terminal-input",type:"text",placeholder:we.value,autocomplete:"off",autocapitalize:"off",spellcheck:"false",onKeydown:[B[4]||(B[4]=Ht(it((...oe)=>r(ee)&&r(ee)(...oe),["prevent"]),["enter"])),B[5]||(B[5]=(...oe)=>r(S)&&r(S)(...oe))],onFocus:Te,onInput:X,onPaste:B[6]||(B[6]=(...oe)=>r(w)&&r(w)(...oe))},null,40,af),[[Jt,r(V)]])],512)],2),Be.value?(m(),h("button",{key:0,type:"button",class:"terminal-jump-latest",title:r(o)("scrollToLatest"),onClick:Ke},[...B[14]||(B[14]=[s("span",{class:"material-symbols-rounded"},"arrow_downward",-1)])],8,rf)):H("",!0)],2),[[Is,p.value==="output"]]),p.value==="problems"?(m(),h("div",lf,[u.value.length===0?(m(),h("m3e-action-list",cf,[s("m3e-list-item",df,[B[15]||(B[15]=s("span",{slot:"leading",class:"material-symbols-rounded"},"check_circle",-1)),s("span",null,d(r(o)("diagnosticsNoProblems")),1)])])):(m(),h("m3e-action-list",uf,[(m(!0),h(ge,null,Le(u.value,oe=>(m(),h("m3e-expandable-list-item",{key:oe.tabId,class:"problem-file-group",open:""},[B[16]||(B[16]=s("span",{slot:"leading",class:"material-symbols-rounded"},"description",-1)),s("div",pf,[s("span",{class:"problem-group-name",title:oe.path||oe.name},d(oe.name),9,mf),s("span",ff,d(oe.items.length),1)]),s("div",gf,[(m(!0),h(ge,null,Le(oe.items,(De,ue)=>(m(),h("m3e-list-action",{key:`${oe.tabId}-${De.line}-${De.col}-${ue}`,class:"problem-row",title:De.message,onClick:re=>r(Id)(oe.tabId,De.line,De.col)},[s("span",{slot:"leading",class:$e(["material-symbols-rounded problem-sev",`is-${De.severity}`])},d(De.severity==="error"?"error":"warning"),3),s("span",vf,d(De.message),1),s("span",yf,d(r(l)("diagnosticsLine",{line:De.line,col:De.col})),1)],8,hf))),128))])]))),128))]))])):H("",!0),s("m3e-dialog",{class:"chart-preview-dialog",open:!!f.value,onCancel:B[8]||(B[8]=oe=>f.value=null),onClosed:B[9]||(B[9]=oe=>f.value=null)},[s("span",_f,[s("span",xf,d(r(o)("chartPreviewTitle")),1)]),f.value?(m(),h("div",wf,[s("img",{class:"chart-preview",src:f.value,alt:"matplotlib chart"},null,8,kf)])):H("",!0),s("div",Tf,[s("m3e-button",{variant:"filled",size:"small",onClick:B[7]||(B[7]=oe=>f.value=null)},d(r(o)("closeTitle")),1)])],40,bf)],32))}}),If=gt(Ef,[["__scopeId","data-v-eb032a6a"]]),Sf={class:"repl-header"},Pf={class:"repl-title"},Cf={class:"repl-actions"},$f={key:0,class:"repl-running"},qf=["title"],Rf=["title"],Lf={class:"repl-console-main"},Af={key:0,class:"repl-welcome"},zf=["onClick"],Of={class:"material-symbols-rounded"},Nf=["src","title","onClick"],Df={class:"prompt-symbol"},Mf=["placeholder"],Ff=["title"],Wf=["open"],Uf={slot:"header",class:"m3e-dialog-title-row"},jf={class:"m3e-dialog-title"},Bf={key:0,class:"chart-preview-stage"},Hf=["src"],Gf={slot:"actions",class:"chart-preview-actions"},Vf=ft({__name:"REPLConsole",props:{config:{},logs:{},codeTheme:{}},emits:["add-log","clear-logs","add-console-output","contextmenu-terminal"],setup(e,{emit:t}){const n=e,i=t,{t:o,tf:l}=kt(),p=W(()=>{var B;if((B=n.config)!=null&&B.demoMode)return o("replWelcomeDemo");const le=pt.statusLabel.value;if(le&&le!=="Pyodide")return l("replWelcomeLocal",{label:le});const z=nt.pyodideVersion.value;return z?l("replWelcomePyodideVersioned",{version:z}):o("replWelcomePyodide")}),u=$(null),f=$(null),y=$(null),I=$(null),O=W(()=>n.logs||[]),N=$(new Set),v=le=>{N.value.has(le)?N.value.delete(le):N.value.add(le)},V=$(!1),te=()=>{const le=Wt(u.value);le&&(V.value=le.scrollHeight-le.scrollTop-le.clientHeight>=40)},ee=()=>{if(V.value)return;const le=Wt(u.value);le&&(le.scrollTop=le.scrollHeight)},S=()=>{ut(()=>{const le=Wt(u.value),z=y.value;!le||!z||(le.scrollTop+=z.getBoundingClientRect().bottom-le.getBoundingClientRect().bottom)})},C=(le,z)=>{const B={id:Ve(),type:le,text:z,timestamp:new Date().toLocaleTimeString()};i("add-log",B),i("add-console-output",B)},w=W(()=>ol(O.value)),{input:T,isContinuation:ae,handleEnter:Z,handleKeyDown:ce,handleInput:we,handlePaste:me}=Rl({onLog:C,onOutput:le=>{i("add-log",le),i("add-console-output",le)},onClear:()=>{i("clear-logs"),V.value=!1},demoMode:()=>{var le;return(le=n.config)==null?void 0:le.demoMode},stateKey:"repl"}),se=W(()=>nt.isRunning.value),pe=W(()=>se.value&&nt.capabilities.value.interrupt!=="none"),Be=W(()=>se.value?o("replRunningPlaceholder"):ae.value?o("replContinuationPlaceholder"):""),We=()=>{we(),S()},Je=()=>{pe.value&&(C("system",o("replStopping")),nt.stop())},Ke=()=>{var z;V.value=!1;const le=Wt(u.value);le&&(le.scrollTop=le.scrollHeight),(z=f.value)==null||z.focus()},Te=le=>{var B,oe;le.target.closest(".repl-log-line")||(((B=window.getSelection())==null?void 0:B.isCollapsed)??!0)&&((oe=f.value)==null||oe.focus())};qe(()=>O.value.length,()=>ut(ee));let X=null,G=null;Ut(()=>{var le;G=Ps(u.value,z=>{X=$l(u.value,te),z.scrollTop=z.scrollHeight}),(le=f.value)==null||le.focus()}),va(()=>{G==null||G(),G=null,X==null||X(),X=null});const Q=()=>{i("clear-logs"),V.value=!1};return(le,z)=>{var B;return m(),h("div",{class:"repl-console-container",onContextmenu:z[7]||(z[7]=it(oe=>i("contextmenu-terminal",oe),["prevent"]))},[s("div",Sf,[s("div",Pf,[z[8]||(z[8]=s("span",{class:"material-symbols-rounded"},"terminal",-1)),s("span",null,d(r(o)("replTitle")),1)]),s("div",Cf,[se.value?(m(),h("span",$f,[z[9]||(z[9]=s("span",{class:"material-symbols-rounded repl-spinner"},"progress_activity",-1)),he(" "+d(r(o)("replRunning")),1)])):H("",!0),pe.value?(m(),h("m3e-button",{key:1,variant:"filled",size:"extra-small",title:r(o)("stopCode"),onClick:Je},[z[10]||(z[10]=s("span",{slot:"icon",class:"material-symbols-rounded-fill"},"stop",-1)),he(" "+d(r(o)("stopCode")),1)],8,qf)):H("",!0),s("m3e-button",{variant:"tonal",size:"extra-small",title:r(o)("clearTerminalTooltip"),onClick:Q},[z[11]||(z[11]=s("span",{slot:"icon",class:"material-symbols-rounded"},"clear_all",-1)),he(" "+d(r(o)("clearTerminal")),1)],8,Rf)])]),s("div",Lf,[s("m3e-content-pane",{ref_key:"consoleContainerRef",ref:u,class:$e(["repl-body",`theme-${e.codeTheme||((B=e.config)==null?void 0:B.codeTheme)||"github-dark"}`]),onClick:Te},[O.value.length===0?(m(),h("div",Af,[s("pre",null,d(p.value),1)])):H("",!0),(m(!0),h(ge,null,Le(w.value,oe=>(m(),h("div",{key:oe.key,class:$e(["repl-log-line",r(ma)(oe.out)])},[r(fa)(oe.out)?(m(),h("button",{key:0,class:"repl-detail-toggle",type:"button",onClick:De=>v(oe.out.id)},[s("span",Of,d(N.value.has(oe.out.id)?"expand_less":"expand_more"),1),s("span",null,d(N.value.has(oe.out.id)?r(o)("tracebackCollapse"):r(o)("tracebackExpand")),1)],8,zf)):H("",!0),r(ql)(oe.out)?(m(),h("img",{key:2,class:"repl-img",src:oe.out.image,title:r(o)("chartPreviewTitle"),alt:"matplotlib chart",onClick:De=>I.value=oe.out.image??null},null,8,Nf)):$t((m(),h("pre",{key:1},d(r(ho)(oe)),513)),[[Is,!r(fa)(oe.out)||N.value.has(oe.out.id)]])],2))),128)),s("div",{ref_key:"promptRowRef",ref:y,class:"repl-inline-prompt"},[s("span",Df,d(r(ae)?"...":">>>"),1),$t(s("input",{ref_key:"replInputRef",ref:f,"onUpdate:modelValue":z[0]||(z[0]=oe=>Qr(T)?T.value=oe:null),class:"repl-inline-input",type:"text",placeholder:Be.value,autocomplete:"off",autocapitalize:"off",spellcheck:"false",onKeydown:[z[1]||(z[1]=Ht(it((...oe)=>r(Z)&&r(Z)(...oe),["prevent"]),["enter"])),z[2]||(z[2]=(...oe)=>r(ce)&&r(ce)(...oe))],onFocus:S,onInput:We,onPaste:z[3]||(z[3]=(...oe)=>r(me)&&r(me)(...oe))},null,40,Mf),[[Jt,r(T)]])],512)],2),V.value?(m(),h("button",{key:0,type:"button",class:"repl-jump-latest",title:r(o)("scrollToLatest"),onClick:Ke},[...z[12]||(z[12]=[s("span",{class:"material-symbols-rounded"},"arrow_downward",-1)])],8,Ff)):H("",!0)]),s("m3e-dialog",{class:"chart-preview-dialog",open:!!I.value,onCancel:z[5]||(z[5]=oe=>I.value=null),onClosed:z[6]||(z[6]=oe=>I.value=null)},[s("span",Uf,[s("span",jf,d(r(o)("chartPreviewTitle")),1)]),I.value?(m(),h("div",Bf,[s("img",{class:"chart-preview",src:I.value,alt:"matplotlib chart"},null,8,Hf)])):H("",!0),s("div",Gf,[s("m3e-button",{variant:"filled",size:"small",onClick:z[4]||(z[4]=oe=>I.value=null)},d(r(o)("closeTitle")),1)])],40,Wf)],32)}}}),Kf=gt(Vf,[["__scopeId","data-v-74256fa0"]]),Qf={class:"page-header"},Yf={class:"header-inner"},Jf={class:"header-text-group"},Xf={class:"header-title-text"},Zf={key:0,class:"header-subtitle-text"},eg=ft({__name:"PageHeader",props:{title:{},subtitle:{}},setup(e){return(t,n)=>(m(),h("header",Qf,[s("div",Yf,[s("div",Jf,[s("h2",Xf,d(e.title),1),e.subtitle?(m(),h("p",Zf,d(e.subtitle),1)):H("",!0)])])]))}}),Ia=gt(eg,[["__scopeId","data-v-c91523a9"]]),tg={class:"empty-state"},ng={class:"material-symbols-rounded empty-state-icon"},sg={class:"empty-state-text"},ig={key:0,class:"empty-state-hint"},og=ft({__name:"emptyState",props:{icon:{default:"inbox"},text:{},hint:{}},setup(e){return(t,n)=>(m(),h("div",tg,[s("span",ng,d(e.icon),1),s("p",sg,d(e.text),1),e.hint?(m(),h("p",ig,d(e.hint),1)):H("",!0)]))}}),cn=gt(og,[["__scopeId","data-v-ede41e44"]]),ag={class:"package-manager-container"},rg={class:"install-section"},lg={class:"install-bar-card"},cg={class:"input-flex-grow"},dg=["placeholder"],ug=["disabled"],pg=["title"],mg=["title"],fg={key:0,class:"install-error"},gg={class:"pkg-tabs density-3",variant:"primary"},hg={id:"pkg-recent"},vg={key:0,class:"pkg-tab-body"},yg={class:"pkg-tab-summary"},bg={class:"count-tag"},_g={key:0,class:"pkg-loading"},xg={key:0,variant:"segmented"},wg={slot:"supporting-text"},kg={slot:"trailing",class:"item-actions"},Tg=["onClick"],Eg={id:"pkg-recommended"},Ig={key:0,class:"pkg-tab-body"},Sg={class:"pkg-tab-summary"},Pg={class:"count-tag"},Cg={key:0,class:"pkg-catalog-hint"},$g={key:0,class:"pkg-loading"},qg={key:0,variant:"segmented"},Rg={class:"pkg-name-line"},Lg={key:0,class:"pkg-version"},Ag={slot:"supporting-text"},zg={slot:"trailing",class:"item-actions"},Og={key:0,class:"pkg-ref-tag"},Ng=["disabled","onClick"],Dg=["title"],Mg={key:2,class:"pkg-catalog-hint pkg-search-truncated"},Fg={id:"pkg-installed"},Wg={key:0,class:"pkg-tab-body"},Ug={class:"pkg-tab-summary"},jg={slot:"icon",class:"material-symbols-rounded"},Bg={class:"count-tag"},Hg={key:0,class:"pkg-loading"},Gg={key:0,variant:"segmented"},Vg={class:"pkg-name-line"},Kg={key:0,class:"pkg-version"},Qg={key:1,class:"pkg-source is-pypi"},Yg={slot:"supporting-text"},Jg={slot:"trailing",class:"item-actions"},Xg=["onClick"],Zg=["open"],eh={slot:"header",class:"pkg-dialog-title-row"},th={class:"pkg-dialog-title"},nh={class:"pkg-dialog-desc"},sh={class:"pkg-dialog-desc is-risk"},ih={slot:"actions",class:"pkg-dialog-actions"},ea=120,oh=1e3,ah=ft({__name:"PackageManager",props:{workspaceFiles:{}},emits:["add-console-output","show-toast"],setup(e,{emit:t}){const n=e,i=t,{t:o,tf:l,locale:p}=kt(),u=$(""),f=$(""),y=$(new Set),I=k=>k.trim().toLowerCase().replace(/[_\s.]+/g,"-"),O=$("pyodide"),N=$(new Set),v=$(new Set),V=async()=>{O.value=await nt.packageStorageEngine(),N.value=new Set(Di(O.value).map(I))},te=async()=>{await V(),v.value=new Set(Ja(n.workspaceFiles||[]).map(I)),C.value=Pi()},ee=$("recent"),S=$(new Set(["recent"]));qe(ee,k=>{S.value.add(k)});const C=$(Pi()),w=W(()=>{const k=f.value.trim().toLowerCase();return C.value.filter(R=>!k||R.name.toLowerCase().includes(k)).map(R=>({name:R.name,time:new Date(R.at).toLocaleString()}))});Ut(()=>{te(),me()}),qe(()=>n.workspaceFiles,()=>{v.value=new Set(Ja(n.workspaceFiles||[]).map(I))},{deep:!0});const T={numpy:{zh:"用于多维数组科学计算的基础库。",en:"Fundamental package for scientific computing with multi-dimensional arrays.",category:"数据处理"},pandas:{zh:"用于高性能数据分析和操作的结构（数据框）。",en:"High-performance data analysis and manipulation structures (DataFrames).",category:"数据处理"},polars:{zh:"基于 Rust 的高性能数据框库。",en:"Fast DataFrame library backed by Rust.",category:"数据处理"},pyarrow:{zh:"Apache Arrow 的 Python 绑定。",en:"Python bindings for Apache Arrow.",category:"数据处理"},openpyxl:{zh:"读写 Excel .xlsx 文件。",en:"Read and write Excel .xlsx files.",category:"数据处理"},matplotlib:{zh:"用于创建静态、动画和交互式可视化的综合库。",en:"Comprehensive library for creating static, animated, and interactive visualizations.",category:"绘图"},seaborn:{zh:"基于 matplotlib 的统计绘图库。",en:"Statistical data visualization built on matplotlib.",category:"绘图"},plotly:{zh:"交互式图表库，可导出 HTML。",en:"Interactive graphing library.",category:"绘图"},bokeh:{zh:"浏览器端交互式可视化库。",en:"Interactive visualization for modern browsers.",category:"绘图"},altair:{zh:"声明式统计可视化库。",en:"Declarative statistical visualization.",category:"绘图"},pillow:{zh:"图像处理库（PIL 分支）。",en:"Imaging library (Pillow fork of PIL).",category:"绘图"},imageio:{zh:"读写图像与视频数据。",en:"Read and write image and video data.",category:"绘图"},scipy:{zh:"用于优化、积分、插值、线性代数和统计的算法库。",en:"Algorithms for optimization, integration, interpolation, linear algebra, and statistics.",category:"科学计算"},sympy:{zh:"用于符号数学和计算机代数系统的 Python 库。",en:"Python library for symbolic mathematics and computer algebra systems.",category:"科学计算"},"scikit-learn":{zh:"用于预测数据分析和机器学习的简单高效工具。",en:"Simple and efficient tools for predictive data analysis and machine learning.",category:"科学计算"},statsmodels:{zh:"统计建模与计量经济学工具。",en:"Statistical modeling and econometrics.",category:"科学计算"},networkx:{zh:"图与网络分析。",en:"Graph and network analysis.",category:"科学计算"},"opencv-python":{zh:"计算机视觉库 OpenCV。",en:"OpenCV computer vision bindings.",category:"科学计算"},geopandas:{zh:"地理空间数据框。",en:"Geospatial DataFrame library.",category:"科学计算"},shapely:{zh:"平面几何运算。",en:"Planar geometry operations.",category:"科学计算"},requests:{zh:"常用 HTTP 客户端。",en:"Popular HTTP client.",category:"网络"},httpx:{zh:"支持同步/异步的 HTTP 客户端。",en:"Sync and async HTTP client.",category:"网络"},aiohttp:{zh:"异步 HTTP 客户端与服务端。",en:"Async HTTP client and server.",category:"网络"},fastapi:{zh:"高性能 Web API 框架。",en:"High-performance API framework.",category:"网络"},pydantic:{zh:"数据校验与设置管理。",en:"Data validation and settings management.",category:"网络"},flask:{zh:"轻量 Web 框架。",en:"Lightweight web framework.",category:"网络"},"requests-mock":{zh:"requests 的测试替身，可在离线环境模拟 HTTP 响应。",en:"Mock transport for requests; simulate HTTP responses offline.",category:"网络"},"pyodide-http":{zh:"让 urllib3 / requests 在 Pyodide 里联网的兼容层。",en:"HTTP compatibility layer for urllib3 and requests in Pyodide.",category:"网络"},beautifulsoup4:{zh:"HTML / XML 解析。",en:"HTML and XML parsing.",category:"文本"},lxml:{zh:"高性能 XML / HTML 处理。",en:"High-performance XML and HTML processing.",category:"文本"},nltk:{zh:"自然语言处理工具包。",en:"Natural language toolkit.",category:"文本"},rich:{zh:"终端富文本与表格。",en:"Rich text and tables in the terminal.",category:"文本"},sqlalchemy:{zh:"SQL 工具包与 ORM。",en:"SQL toolkit and ORM.",category:"数据库"},pymongo:{zh:"MongoDB 客户端。",en:"MongoDB driver.",category:"数据库"},pytest:{zh:"测试框架。",en:"Testing framework.",category:"工具"},ipython:{zh:"增强的交互式 Python。",en:"Enhanced interactive Python.",category:"工具"},tqdm:{zh:"进度条。",en:"Progress bars.",category:"工具"}},ae={torch:{zh:"PyTorch 深度学习框架（需要原生库）。",en:"PyTorch deep learning framework (requires native libraries)."},tensorflow:{zh:"TensorFlow 深度学习框架（需要原生库）。",en:"TensorFlow deep learning framework (requires native libraries)."},jax:{zh:"JAX 数值计算框架（需要原生库）。",en:"JAX numerical computing framework (requires native libraries)."},pygame:{zh:"游戏与多媒体库（依赖 SDL 与窗口系统）。",en:"Games and multimedia (requires SDL and a window system)."},psycopg2:{zh:"PostgreSQL 驱动（C 扩展 + 原生 socket）。",en:"PostgreSQL driver (C extension and raw sockets)."},redis:{zh:"Redis 客户端（需要原生 socket）。",en:"Redis client (requires raw sockets)."},numba:{zh:"JIT 编译器（依赖 LLVM）。",en:"JIT compiler (requires LLVM)."},cython:{zh:"C 扩展编译工具链。",en:"C extension build toolchain."},tkinter:{zh:"Tk 图形界面（WASM 里没有窗口系统）。",en:"Tk GUI (no window system in WASM)."},onnxruntime:{zh:"ONNX 推理引擎（需要原生库）。",en:"ONNX inference engine (requires native libraries)."},gdal:{zh:"地理空间数据处理（需要原生库）。",en:"Geospatial data processing (requires native libraries)."},pymysql:{zh:"MySQL 客户端（需要原生 socket）。",en:"MySQL client (requires raw sockets)."}},Z=["numpy","pandas","matplotlib","seaborn","scipy","scikit-learn","sympy","statsmodels","networkx","polars","pyarrow","openpyxl","pillow","plotly","bokeh","altair","imageio","opencv-python","geopandas","requests","httpx","aiohttp","beautifulsoup4","lxml","nltk","sqlalchemy","pymongo","fastapi","pydantic","rich","tqdm","pytest","ipython","requests-mock","flask"],ce=$({}),we=$(!1),me=async()=>{try{const k=await fetch("/Python-You/pyodide/pyodide-lock.json",{cache:"no-cache"});if(k.ok){const R=await k.json();R!=null&&R.packages&&typeof R.packages=="object"&&(ce.value=R.packages)}}catch{}finally{we.value=!0}},se=W(()=>{const k=new Map,R=F=>{const Ie=I(F.name),Ce=k.get(Ie);Ce&&Ce.name.toLowerCase()===Ie||k.set(Ie,F)};for(const[F,Ie]of Object.entries(ce.value)){const Ce=T[F.toLowerCase()];R({name:F,version:Ie.version,descZh:(Ce==null?void 0:Ce.zh)||l("pkgBuiltinDescription",{version:Ie.version||""}),descEn:(Ce==null?void 0:Ce.en)||o("pkgBuiltinDescriptionNoVersion"),source:"builtin",category:(Ce==null?void 0:Ce.category)||"其他",depends:Ie.depends||[]})}for(const[F,Ie]of Object.entries(T))k.has(I(F))||R({name:F,descZh:Ie.zh,descEn:Ie.en,source:"pypi",category:Ie.category,depends:[]});for(const[F,Ie]of Object.entries(ae))R({name:F,descZh:Ie.zh,descEn:Ie.en,source:"unsupported",category:"不支持",depends:[]});return k}),pe=k=>se.value.get(I(k)),Be=W(()=>Z.map(k=>pe(k)).filter(k=>!!k)),We=k=>N.value.has(I(k));function Je(k){return p.value==="zh"?k.descZh:k.descEn}function Ke(k){const R=f.value.trim().toLowerCase();return R?k.name.toLowerCase().includes(R)||k.descZh.toLowerCase().includes(R)||k.descEn.toLowerCase().includes(R)||(k.category||"").toLowerCase().includes(R):!0}function Te(k){return o(k.source==="builtin"?"pkgSourceBuiltin":k.source==="pypi"?"pkgSourcePypi":"pkgSourceUnsupported")}function X(k){return k.version?`v${k.version}`:""}const G=$(!1),Q=W(()=>{const k=new Set(C.value.map(R=>I(R.name)));for(const R of v.value)k.add(I(R));return k}),le=k=>Q.value.has(I(k)),z=W(()=>Array.from(N.value).map(k=>pe(k)||{name:k,descZh:`已安装扩展包 '${k}'`,descEn:`Installed extension package '${k}'`,source:"builtin",category:"",depends:[]})),B=W(()=>z.value.filter(k=>Ke(k)&&(G.value||le(k.name)))),oe=W(()=>z.value.filter(k=>Ke(k)&&!le(k.name)).length),De=W(()=>(f.value.trim()?Array.from(se.value.values()).filter(Ke).sort((F,Ie)=>F.name.localeCompare(Ie.name)).slice(0,ea):Be.value).filter(F=>!We(F.name))),ue=W(()=>f.value.trim()?Array.from(se.value.values()).filter(k=>Ke(k)&&!We(k.name)).length>ea:!1),re=$(""),K=$(null),U=k=>{var Ie;const R=k.trim(),F=I(R);if(!(!F||y.value.has(F))){if(((Ie=pe(F))==null?void 0:Ie.source)==="unsupported"){i("show-toast",o("pkgUnsupportedHint"));return}K.value=R}},ie=W(()=>{var R;const k=K.value||"";return pt.supported&&pt.enabled&&pt.versions.value.length>0?l("pkgConfirmTargetLocal",{name:k}):((R=pe(k))==null?void 0:R.source)==="pypi"?l("pkgConfirmTargetPypi",{name:k}):l("pkgConfirmTargetWasm",{name:k})}),ke=async()=>{const k=K.value;K.value=null,k&&await Ae(k)},Ae=async k=>{var Se;const R=k.trim(),F=I(R);if(!F||y.value.has(F))return;if(((Se=pe(F))==null?void 0:Se.source)==="unsupported"){i("show-toast",o("pkgUnsupportedHint"));return}re.value="",y.value.add(F);const Ie=`install-pkg-${F}`;an(Ie,l("statusInstallingPkg",{name:R}));const Ce=await nt.loadPackage(R,Me=>{i("add-console-output",Me)},Me=>{qi(Ie,{progress:Me})});if(Ft(Ie,Ce?"done":"failed"),Ce)O.value=await nt.packageStorageEngine(),N.value=new Set(la(F,O.value).map(I)),Ya(F),C.value=Pi(),u.value="";else{const Me=l("pkgInstallFailedMsg",{name:F});re.value=Me,i("show-toast",Me),u.value=""}y.value.delete(F)},et=$(!1);let lt=0,ct=null;const P=()=>{ct!==null&&(clearTimeout(ct),ct=null),lt=Date.now(),et.value=!0},D=()=>{const k=Math.max(0,oh-(Date.now()-lt));if(k===0){et.value=!1;return}ct!==null&&clearTimeout(ct),ct=setTimeout(()=>{et.value=!1,ct=null},k)},be=async()=>{const k="scan-packages";an(k,o("statusScanningPackages")),P();try{const R=await nt.scanInstalledPackages();if(!R){i("show-toast",o("scanPackagesUnsupported"));return}O.value="native",N.value=new Set([...N.value,...Array.from(R).map(I)]),_a(Array.from(N.value),O.value),i("show-toast",l("scanPackagesDone",{count:String(R.size)}))}finally{D(),Ft(k)}},J=async()=>{const k=await _e.pickFile([{name:o("pythonInstallerFilter"),extensions:["whl","gz","zip","tar"]}]);if(!k)return;const R=k.split(/[\\/]/).pop()||k,F=`install-file-${R}`;an(F,l("statusInstallingPkg",{name:R}));const Ie=await nt.installPackageFile(k,R,Ce=>{i("add-console-output",Ce)},Ce=>{qi(F,{progress:Ce})});if(Ft(F,Ie?"done":"failed"),Ie){const Ce=I(R.replace(/\.(whl|tar\.gz|zip)$/i,"").split("-")[0]);Ce&&(O.value=await nt.packageStorageEngine(),N.value=new Set(la(Ce,O.value).map(I)),Ya(Ce),C.value=Pi()),i("show-toast",l("importPkgInstalled",{name:R}))}else i("show-toast",l("pkgInstallFailedMsg",{name:R}))},_=async k=>{const R=k.trim();if(!R)return;O.value=await nt.packageStorageEngine();const F=`uninstall-pkg-${R}`;an(F,l("statusUninstallingPkg",{name:R}));const Ie=await nt.uninstallPackage(R,Ce=>{i("add-console-output",Ce)},Ce=>{qi(F,{progress:Ce})});if(Ft(F,Ie==="failed"?"failed":"done"),Ie==="failed"){i("show-toast",l("pkgUninstallFailedMsg",{name:R}));return}N.value=new Set(xd(I(R),O.value).map(I)),i("show-toast",Ie==="done"?l("pkgUninstalledReal",{name:R}):l("pkgUninstalledListOnlyToast",{name:R}))};return(k,R)=>(m(),h("m3e-content-pane",ag,[Fe(Ia,{title:r(o)("pkgTitle"),subtitle:r(o)("pkgSubtitle")},null,8,["title","subtitle"]),s("div",rg,[s("div",lg,[s("div",cg,[s("m3e-search-bar",{clearable:"",onClear:R[3]||(R[3]=F=>{u.value="",f.value=""})},[R[12]||(R[12]=s("span",{slot:"leading",class:"material-symbols-rounded"},"search",-1)),$t(s("input",{slot:"input","onUpdate:modelValue":R[0]||(R[0]=F=>u.value=F),placeholder:r(o)("pkgSearchPlaceholder"),onInput:R[1]||(R[1]=F=>f.value=u.value),onKeydown:R[2]||(R[2]=Ht(it(F=>U(u.value),["prevent"]),["enter"]))},null,40,dg),[[Jt,u.value]])],32)]),s("m3e-button",{variant:"filled",size:"small",disabled:y.value.has(u.value.trim().toLowerCase())||!u.value.trim(),onClick:R[4]||(R[4]=F=>U(u.value))},[R[13]||(R[13]=s("span",{slot:"icon",class:"material-symbols-rounded"},"download",-1)),he(" "+d(y.value.has(u.value.trim().toLowerCase())?r(o)("installing"):r(o)("installPkg")),1)],8,ug),s("m3e-icon-button",{class:"pkg-icon-btn",size:"extra-small",title:r(o)("refreshPackagesTooltip"),onClick:be},[...R[14]||(R[14]=[s("span",{class:"material-symbols-rounded"},"refresh",-1)])],8,pg),r(_e).available()?(m(),h("m3e-icon-button",{key:0,class:"pkg-icon-btn",size:"extra-small",title:r(o)("importPkgTooltip"),onClick:J},[...R[15]||(R[15]=[s("span",{class:"material-symbols-rounded"},"upload_file",-1)])],8,mg)):H("",!0)]),re.value?(m(),h("p",fg,d(re.value),1)):H("",!0)]),s("m3e-tabs",gg,[s("m3e-tab",{selected:"",for:"pkg-recent",onClick:R[5]||(R[5]=F=>ee.value="recent")},d(r(o)("pkgTabRecent")),1),s("m3e-tab",{for:"pkg-recommended",onClick:R[6]||(R[6]=F=>ee.value="recommended")},d(r(o)("pkgTabRecommended")),1),s("m3e-tab",{for:"pkg-installed",onClick:R[7]||(R[7]=F=>ee.value="installed")},d(r(o)("pkgTabInstalled")),1),s("m3e-tab-panel",hg,[S.value.has("recent")?$t((m(),h("div",vg,[s("div",yg,[s("span",bg,d(r(l)("pkgCountText",{count:w.value.length})),1)]),et.value?(m(),h("div",_g,[R[16]||(R[16]=s("m3e-loading-indicator",null,null,-1)),s("span",null,d(r(o)("pkgListLoading")),1)])):(m(),h(ge,{key:1},[w.value.length>0?(m(),h("m3e-list",xg,[(m(!0),h(ge,null,Le(w.value,F=>(m(),h("m3e-list-item",{key:F.name},[R[18]||(R[18]=s("span",{slot:"leading",class:"material-symbols-rounded"},"extension",-1)),he(" "+d(F.name)+" ",1),s("span",wg,d(r(l)("pkgInstalledAt",{time:F.time})),1),s("div",kg,[We(F.name)?H("",!0):(m(),h("m3e-button",{key:0,variant:"filled",size:"extra-small",onClick:Ie=>U(F.name)},[R[17]||(R[17]=s("span",{slot:"icon",class:"material-symbols-rounded"},"download",-1)),he(" "+d(r(o)("loadPkg")),1)],8,Tg))])]))),128))])):(m(),ot(cn,{key:1,icon:"history",text:r(o)("pkgRecentEmpty")},null,8,["text"]))],64))],512)),[[Is,ee.value==="recent"]]):H("",!0)]),s("m3e-tab-panel",Eg,[S.value.has("recommended")?$t((m(),h("div",Ig,[s("div",Sg,[s("span",Pg,d(r(l)("pkgCountText",{count:De.value.length})),1),f.value.trim()&&we.value&&Object.keys(ce.value).length>0?(m(),h("span",Cg,d(r(l)("pkgSearchHint",{count:String(Object.keys(ce.value).length)})),1)):H("",!0)]),et.value?(m(),h("div",$g,[R[19]||(R[19]=s("m3e-loading-indicator",null,null,-1)),s("span",null,d(r(o)("pkgListLoading")),1)])):(m(),h(ge,{key:1},[De.value.length>0?(m(),h("m3e-list",qg,[(m(!0),h(ge,null,Le(De.value,F=>(m(),h("m3e-list-item",{key:F.name},[R[21]||(R[21]=s("span",{slot:"leading",class:"material-symbols-rounded"},"extension",-1)),s("span",Rg,[he(d(F.name)+" ",1),s("span",{class:$e(["pkg-source",`is-${F.source}`])},d(Te(F)),3),F.version?(m(),h("span",Lg,d(X(F)),1)):H("",!0)]),s("span",Ag,d(Je(F)),1),s("div",zg,[v.value.has(I(F.name))?(m(),h("span",Og,d(r(o)("pkgReferencedHint")),1)):H("",!0),F.source!=="unsupported"?(m(),h("m3e-button",{key:1,variant:"filled",size:"extra-small",disabled:y.value.has(I(F.name)),onClick:Ie=>U(F.name)},[R[20]||(R[20]=s("span",{slot:"icon",class:"material-symbols-rounded"},"download",-1)),he(" "+d(y.value.has(I(F.name))?r(o)("installing"):r(o)("loadPkg")),1)],8,Ng)):(m(),h("span",{key:2,class:"pkg-unsupported",title:r(o)("pkgUnsupportedHint")},d(r(o)("pkgSourceUnsupported")),9,Dg))])]))),128))])):(m(),ot(cn,{key:1,icon:"inventory_2",text:r(o)("pkgNoAvailable")},null,8,["text"])),ue.value?(m(),h("p",Mg,d(r(l)("pkgSearchTruncated",{count:String(ea)})),1)):H("",!0)],64))],512)),[[Is,ee.value==="recommended"]]):H("",!0)]),s("m3e-tab-panel",Fg,[S.value.has("installed")?$t((m(),h("div",Wg,[s("div",Ug,[s("m3e-button",{variant:"text",size:"extra-small",onClick:R[8]||(R[8]=F=>G.value=!G.value)},[s("span",jg,d(G.value?"visibility_off":"visibility"),1),he(" "+d(G.value?r(o)("pkgHideBuiltin"):r(o)("pkgShowBuiltin")),1)]),s("span",Bg,d(r(l)("pkgCountText",{count:B.value.length})),1)]),et.value?(m(),h("div",Hg,[R[22]||(R[22]=s("m3e-loading-indicator",null,null,-1)),s("span",null,d(r(o)("pkgListLoading")),1)])):(m(),h(ge,{key:1},[B.value.length>0?(m(),h("m3e-list",Gg,[(m(!0),h(ge,null,Le(B.value,F=>(m(),h("m3e-list-item",{key:F.name},[R[24]||(R[24]=s("span",{slot:"leading",class:"material-symbols-rounded"},"extension",-1)),s("span",Vg,[he(d(F.name)+" ",1),F.version?(m(),h("span",Kg,d(X(F)),1)):H("",!0),F.source==="pypi"?(m(),h("span",Qg,d(Te(F)),1)):H("",!0)]),s("span",Yg,d(Je(F)),1),s("div",Jg,[s("m3e-button",{variant:"outlined",size:"extra-small",onClick:Ie=>_(F.name)},[R[23]||(R[23]=s("span",{slot:"icon",class:"material-symbols-rounded"},"delete",-1)),he(" "+d(r(o)("uninstall")),1)],8,Xg)])]))),128))])):(m(),ot(cn,{key:1,icon:"extension_off",text:oe.value>0?r(o)("pkgInstalledAllHidden"):r(o)("pkgNoInstalled")},null,8,["text"]))],64))],512)),[[Is,ee.value==="installed"]]):H("",!0)])]),s("m3e-dialog",{open:!!K.value,onCancel:R[10]||(R[10]=F=>K.value=null),onClosed:R[11]||(R[11]=F=>K.value=null)},[s("span",eh,[R[25]||(R[25]=s("span",{class:"material-symbols-rounded pkg-dialog-icon"},"download",-1)),s("span",th,d(r(o)("pkgConfirmTitle")),1)]),s("p",nh,d(ie.value),1),s("p",sh,d(r(o)("pkgConfirmRisk")),1),s("div",ih,[s("m3e-button",{variant:"text",size:"small",onClick:R[9]||(R[9]=F=>K.value=null)},d(r(o)("cancel")),1),s("m3e-button",{variant:"filled",size:"small",onClick:ke},d(r(o)("pkgConfirmInstall")),1)])],40,Zg)]))}}),rh=gt(ah,[["__scopeId","data-v-caa0fbe8"]]),lh={id:"stage1",title:"Python 基础语法",icon:"auto_stories",topics:[{id:"p1_home",title:"教程导览",stage:"Python 基础语法",summary:"教程的阶段划分、学习顺序与示例运行方式。",content:{overview:"本教程以 Python 3 为基准，面向没有编程基础的读者，内容按语法、容器、控制流、函数与对象、标准库、数据可视化六个阶段组织。每一节包含概念说明、语法规则、可运行示例和常见错误，建议按顺序学习，并在编辑器中修改示例、观察输出变化。",sections:[{heading:"教程结构与学习路径",text:"六个阶段按知识依赖关系排列。前一阶段的内容会在后一阶段反复使用，跳过基础部分容易在后续示例中遇到无法理解的语法。",table:{headers:["阶段","主要内容","学习目标"],rows:[["阶段 1 基础语法","解释器、变量、数据类型、字符串、运算符","能读懂并编写简单的顺序执行程序"],["阶段 2 容器","列表、元组、集合、字典及常用操作","能组织、查找和批量处理数据"],["阶段 3 控制流","条件判断、循环、输入输出、格式化","能编写带分支和重复逻辑的完整脚本"],["阶段 4 函数与对象","函数、作用域、类、继承、迭代器","能封装代码并设计简单的对象模型"],["阶段 5 标准库","模块、文件、异常、日期、正则、JSON、pip","能使用官方模块解决实际问题"],["阶段 6 数据可视化","Matplotlib 与 Seaborn 基础","能把数据绘制成常见统计图表"]]}},{heading:"示例与运行方式",text:"教程中的代码块都可以载入编辑器运行。示例默认使用 Python 3 语法，包括 `print()` 函数、`f-string` 格式化和真正的除法。运行结果会显示在终端面板；出现报错时，先阅读异常类型和最后一行提示，再定位到对应代码行。\n\n阅读示例时建议先预测输出，再运行核对。修改参数、替换数据、故意制造错误，都是理解语法规则的有效方式。",code:`# 第一个可运行示例
language = "Python"
version = 3
print(f"{language} {version} 教程")
print("1 + 2 =", 1 + 2)`},{heading:"运行环境说明",text:"桌面端优先使用本机安装的 CPython 解释器；本机没有可用解释器时，会切换到内置的 WebAssembly 版本。两种方式都执行真实的 Python 代码，标准库的大部分功能可用。涉及本地文件、网络端口或图形界面的示例，需要本机解释器才能完整运行，教程会在相应位置说明限制。",callouts:[{variant:"primary",label:"版本约定",content:"教程只讲解 Python 3。Python 2 已于 2020 年停止维护，旧教程中的 `print` 语句、`raw_input`、xrange 等写法不再适用。"}]}],codeExample:`import sys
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
print("读取到的内容:", name)`,notes:"Python You 的终端面板会在程序等待输入时显示输入行。Pyodide 模式下输入通过重放机制实现，交互终端页面不支持 `input()`。"},{heading:"读取数字",text:"把输入转换为数字使用 `int()` 或 `float()`。用户输入的内容不受程序控制，格式错误会触发 `ValueError`，因此实际程序通常配合 `try/except` 处理。转换前可以先去除首尾空白，避免多余空格导致转换失败。",code:`raw = " 18 "
age = int(raw.strip())
print("年龄:", age, "明年:", age + 1)

raw_price = "19.90"
price = float(raw_price)
print("价格:", price, "两件总价:", price * 2)`,callouts:[{variant:"error",label:"常见错误",content:"`input()` 返回字符串，直接写 `input()` + 1 会触发 `TypeError`。必须先用 `int()` 或 `float()` 转换。"}]},{heading:"一次读取多个值",text:"需要在一行中输入多个值时，可以先用 `split()` 拆分，再用 `map()` 批量转换。`map()` 返回迭代器，通常用 `list()` 或元组解包接收。输入格式与拆分规则必须一致，否则会出现数量不匹配或转换失败。",code:`line = "10 20 30"
parts = line.split()
numbers = list(map(int, parts))
print("拆分结果:", parts)
print("转换结果:", numbers)
print("总和:", sum(numbers))

# 固定数量时可以直接解包
a, b = map(int, "3 5".split())
print("a + b =", a + b)`},{heading:"输入校验与异常处理",text:"实际程序不能假设用户一定输入合法内容。常见的处理方式是循环读取，直到得到合法值；或者在转换失败时给出提示并允许重试。下面的示例用固定字符串模拟输入，便于在教程中直接运行；真实程序把 raw 换成 `input()` 即可。",code:`def read_int(raw):
    try:
        return int(raw)
    except ValueError:
        return None

for raw in ("18", "abc", " 42 "):
    value = read_int(raw)
    if value is None:
        print(f"{raw!r} 不是合法整数")
    else:
        print(f"{raw!r} 转换结果: {value}")`}],codeExample:`# 模拟一行输入并计算平均值
raw = "80 92 75"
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
print(f"应付: {payable:.2f}")`,takeaways:["运算符分为算术、比较、赋值、逻辑、成员、身份和位运算","/ 返回浮点数，`//` 返回整除结果，`%` 的符号与除数一致","`and` 和 `or` 返回操作数本身，并具有短路特性","优先级不确定时使用括号，既安全又易读"],tips:["不要用 `is` 比较数值或字符串，`is` 只适合判断 `None` 和单例对象。","复合赋值运算符会先计算右侧，再与左侧当前值运算。"]}}]},ch={id:"stage2",title:"Python 容器",icon:"dataset",topics:[{id:"p2_list",title:"列表 list",stage:"Python 容器",summary:"列表的创建、切片、增删改查、排序与嵌套结构。",content:{overview:"列表是有序、可变的序列，用方括号创建，元素之间用逗号分隔。列表可以保存任意类型的对象，支持索引、切片、增删改查、排序和推导式，是 Python 中使用频率最高的容器。",sections:[{heading:"创建、索引与切片",text:"列表按位置编号，索引从 0 开始，负数索引从末尾计数。切片语法与字符串一致，区间左闭右开，返回一个新列表。切片可以读取子列表，也可以批量替换或删除元素；省略起止位置时分别表示从头和到尾。",table:{headers:["写法","含义","示例 nums = [10, 20, 30, 40]","结果"],rows:[["`nums[0]`","第一个元素","`nums[0]`","10"],["`nums[-1]`","最后一个元素","`nums[-1]`","40"],["`nums[1:3]`","索引 1 到 2","`nums[1:3]`","[20, 30]"],["`nums[:2]`","前两个元素","`nums[:2]`","[10, 20]"],["`nums[::2]`","隔一个取一个","`nums[::2]`","[10, 30]"],["`nums[::-1]`","反转列表","`nums[::-1]`","[40, 30, 20, 10]"]]},code:`nums = [10, 20, 30, 40]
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
print(inventory)`,takeaways:["`del` 删除名称绑定或容器元素，不保证立即释放对象","空值、零值和空容器判定为 `False`","条件判断直接使用容器本身，比比较长度更简洁","区分 `None` 与空容器时使用 `is None`"],tips:["遍历字典并删除键时，先复制键列表或使用字典推导式生成新字典。","`del` 列表切片会直接修改原列表，操作前确认是否需要保留原数据。"]}}]},dh={id:"stage3",title:"Python 控制流",icon:"alt_route",topics:[{id:"p3_ifelse",title:"条件判断 if / else",stage:"Python 控制流",summary:"`if`、`elif`、`else` 的分支结构、条件表达式与模式匹配。",content:{overview:"条件判断让程序根据表达式的真假选择执行路径。`if` 语句检查一个条件，条件成立时执行对应代码块；`elif` 提供额外分支；`else` 处理所有条件都不成立的情况。多个分支互斥，只有第一个成立的分支会被执行。",sections:[{heading:"基本语法与执行顺序",text:"`if`、`elif`、`else` 后面必须写冒号，子代码块通过缩进划分。解释器自上而下依次判断条件，遇到第一个为真的分支就执行该分支，并跳过其余分支。`elif` 可以出现多次，`else` 最多一次且必须放在最后。条件表达式可以是比较运算、逻辑运算，也可以直接使用对象本身。",code:`score = 88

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
print("内容:", name)`,notes:"本项目的交互终端页面不支持 `input()`，需要输入的程序请在编辑器或终端面板中运行。教程示例为便于直接运行，常使用字符串模拟输入内容。"},{heading:"转换为数字",text:"整数使用 `int()`，小数使用 `float()`。转换前可以先调用 `strip()` 去除首尾空白，避免多余空格导致失败。用户输入的内容无法预知，格式错误会触发 `ValueError`，实际程序应捕获异常并提示重新输入。",code:`raw = " 18 "
age = int(raw.strip())
print("年龄:", age, "明年:", age + 1)

raw_price = "19.90"
price = float(raw_price)
print("两件总价:", price * 2)

try:
    int("abc")
except ValueError as exc:
    print("ValueError:", exc)`},{heading:"一次读取多个值",text:"一行中输入多个值时，先用 `split()` 按空白或指定分隔符拆分，再用 `map()` 批量转换。`map()` 返回迭代器，可以用 `list()` 接收，也可以直接解包。拆分后的数量必须与接收变量一致，否则触发 `ValueError`。",code:`line = "10 20 30"
parts = line.split()
numbers = list(map(int, parts))
print("拆分:", parts)
print("转换:", numbers)
print("总和:", sum(numbers))

a, b = map(int, "3 5".split())
print("a + b =", a + b)`},{heading:"输入校验与重试",text:"需要确保输入合法时，通常使用循环反复读取，直到转换成功。把读取和校验封装成函数，可以让主流程更清晰。校验失败时给出具体原因，而不是只提示「输入错误」。",code:`def read_int(prompt):
    while True:
        raw = input(prompt)
        try:
            return int(raw)
        except ValueError:
            print("请输入整数")

# 下面用固定值模拟交互过程
for raw in ("abc", "18"):
    try:
        value = int(raw)
    except ValueError:
        print(f"{raw!r} 不是整数，重新输入")
    else:
        print("读取成功:", value)
        break`}],codeExample:`# 模拟一行输入并计算平均分
raw = "80 92 75"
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
print("value is None:", value is None)`,takeaways:["`==` 比较值，`is` 比较是否为同一个对象","判断 `None`、`True`、`False` 使用 `is`","小整数缓存和字符串驻留属于实现细节，不能依赖","重写 `__eq__` 时应同时考虑 `__hash__`"],tips:["不要用 `is` 比较数值或字符串，结果依赖解释器实现。","判断容器是否为空使用 `if not items:`，不要与 `None` 混用。"]}}]},uh={id:"stage4",title:"Python 函数与对象",icon:"code_off",topics:[{id:"p4_functions",title:"函数定义",stage:"Python 函数与对象",summary:"函数的定义、参数类型、参数传递、默认值与返回值。",content:{overview:"函数是把一段完成特定任务的代码封装起来的结构。定义一次后可以在不同位置反复调用，通过参数接收输入，通过返回值输出结果。函数让程序可以拆分、复用和单独测试，是组织代码的基本单位。",sections:[{heading:"定义与调用",text:"函数以 `def` 开头，后接函数名、圆括号和冒号，函数体缩进。函数名应使用小写加下划线的动词或动宾短语。函数第一行的字符串是文档字符串，可以通过 `__doc__` 或 `help()` 查看。`return` 结束函数并返回结果，没有 `return` 或 `return` 后没有表达式时返回 `None`。",code:`def greet(name):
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
print(average([]))`,takeaways:["类型注解标注预期类型，运行时不会强制检查","`Optional` 表示可为 `None`，`Union` 表示多种类型之一","`list[int]`、`dict[str, int]`、`Callable` 用于容器和函数","静态检查工具才能发现注解与实际使用不一致的问题"],tips:["公开函数优先标注参数和返回值，内部短函数可以酌情省略。","注解使用具体类型，避免大量 `Any` 让检查失去意义。"]}}]},ph={id:"stage5",title:"Python 标准库",icon:"folder_zip",topics:[{id:"p5_modules",title:"模块与 import",stage:"Python 标准库",summary:"模块与包的导入方式、`__name__`、搜索路径和常用标准库。",content:{overview:"模块是包含 Python 代码的 `.py` 文件，包是包含多个模块的目录。通过 `import` 语句可以把模块中的函数、类和变量引入当前命名空间，实现代码拆分和复用。标准库、第三方库和自己编写的文件都以模块的形式组织。",sections:[{heading:"import 的几种写法",text:"`import module` 导入整个模块，通过模块名访问其中的成员；`from module import name` 只导入指定成员，使用时不需要模块前缀；`as` 可以为模块或成员起别名，常用于缩短长名称或避免冲突。导入多个成员时用逗号分隔，不建议使用 `from module import *`，因为它会污染命名空间且难以追踪来源。",code:`import math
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
import sys

print("当前目录:", os.getcwd())
print("PATH 是否存在:", "PATH" in os.environ)
print("自定义变量:", os.environ.get("APP_MODE", "development"))
print("解释器路径:", sys.executable)

# 调用外部程序时使用 subprocess，示例：
# result = subprocess.run(
#     [sys.executable, "-c", "print(1 + 2)"],
#     capture_output=True,
#     text=True,
#     check=True,
# )
# print(result.stdout)
print("子进程调用需要在本机解释器中运行")`}],codeExample:`from pathlib import Path
import tempfile

with tempfile.TemporaryDirectory() as tmp:
    root = Path(tmp)
    (root / "notes").mkdir()
    file = root / "notes" / "todo.txt"
    file.write_text("学习 pathlib\\n", encoding="utf-8")

    print("文件名:", file.name)
    print("后缀:", file.suffix)
    print("内容:", file.read_text(encoding="utf-8").strip())
    print("目录文件:", [p.name for p in root.rglob("*") if p.is_file()])`,takeaways:["`os.path.join` 按平台拼接路径，`pathlib` 使用 / 运算符","`os.walk` 递归遍历目录，`pathlib` 的 `rglob` 更简洁","删除操作不可恢复，执行前确认路径","调用外部程序使用 `subprocess`，而不是 `os.system`"],tips:["新代码优先使用 `pathlib`，路径拼接和状态判断更直观。","处理用户提供的路径时使用 `resolve()` 并校验是否在预期目录内。"]}}]},mh={id:"stage6",title:"Python 数据可视化",icon:"analytics",subcategories:[{id:"matplotlib_sub",title:"Python Matplotlib",topics:[{id:"p6_mpl_intro",title:"Matplotlib 概览",stage:"Python 数据可视化 > Python Matplotlib",summary:"Matplotlib 是 Python 最常用的绘图库，用函数调用把数据转换为折线图、柱状图等图表。",content:{overview:"Matplotlib 是 Python 最常用的绘图库，能把数据画成折线图、柱状图、饼图等。绘图过程不需要了解底层图形学，通过函数调用即可把数据转换为图形。",sections:[{heading:"Matplotlib 核心优势",text:`记录一周每天的气温后，折线图能直接呈现变化趋势：哪一天升温、哪一天降温。Matplotlib 负责把数据转换为图形。

1. 图表类型丰富：支持折线图、散点图、柱状图、饼图、直方图、等高线图、3D 图等几十种图表
2. 精细可控：可针对标题、坐标轴、图例、网格、颜色进行像素级微调
3. 生态兼容：天然适配 NumPy 数组与 Pandas \`DataFrame\` 数据源`,code:`# Figure 与 Axes 面向对象初始化
import matplotlib.pyplot as plt
fig, ax = plt.subplots()
print("创建 Figure 画布与 Axes 坐标系:", type(fig), type(ax))`,notes:"说明：Matplotlib 图表会在运行环境中生成并显示；保存图片需要在本机运行时使用 savefig。"},{heading:"四层架构模型",text:`Matplotlib 采用分层设计，从下到上依次为：
1. Figure：最外层画布，整个图片窗口
2. Axes：坐标系/子图，一个 Figure 可以有多个 Axes
3. Axis：坐标轴，控制刻度、标签、范围
4. Artist：所有可见元素，如线条、文字、图例`,table:{headers:["层级","名称","作用"],rows:[["Figure","画布","最顶层容器，承载所有子图"],["Axes","坐标系/子图","绘图区域，一个图对应一个 Axes"],["Axis","坐标轴","控制刻度、标签、范围"],["Artist","绘图元素","线条、文字、图例等所有可见元素"]]}},{heading:"两种绘图接口",text:"• `pyplot` 状态机接口：`plt.plot()` 这种写法，类似 MATLAB，简单易用，适合快速绘图\n• 面向对象接口：`fig, ax = plt.subplots()` 后用 ax 绘图，更灵活，适合复杂图表\n入门阶段推荐从 `pyplot` 开始，熟悉后转向面向对象接口。"}],codeExample:`import matplotlib.pyplot as plt
print("Matplotlib 可视化模块加载成功，随时可触发数据图表绘制。")`,tips:["掌握 Matplotlib 是进行数据科学与 AI 可视化分析的核心基础。","中文显示需要额外配置字体，否则会显示为方框。"]}},{id:"p6_mpl_start",title:"Matplotlib 绘图",stage:"Python 数据可视化 > Python Matplotlib",summary:"用 `pyplot` 一步步画图：准备数据、画图、加标注、显示。",content:{overview:"用 Matplotlib 画图通常按四步进行：准备数据、调用绘图函数、添加标题和坐标说明、显示或保存。常用图表都遵循这一流程。",sections:[{heading:"核心绘图 API",text:'画成绩对比：`x = ["语文", "数学", "英语"]`，`y = [85, 92, 78]`，`plt.bar(x, y)` 一根柱子一门课，再加 `plt.title("期末成绩")`，一张柱状图就完成了。\n\n• `plt.plot(x, y, label=...)`：绘制折线图\n• `plt.scatter(x, y, color=...)`：绘制散点图\n• `plt.title()`：设置图表标题\n• `plt.xlabel()` / `plt.ylabel()`：设置坐标轴标签\n• `plt.legend()`：显示图例\n• `plt.grid(True)`：显示网格\n• `plt.show()`：显示图表',code:`# 生成模拟数据
x = [1, 2, 3, 4, 5, 6]
y1 = [2, 4, 9, 16, 25, 36]
y2 = [1, 3, 6, 10, 15, 21]

print("X 轴数据:", x)
print("平方序列 Y1:", y1)
print("累加序列 Y2:", y2)`},{heading:"样式自定义",text:`折线图常用样式参数：
• color：颜色（英文名称或十六进制）
• linestyle：线型（- 实线、-- 虚线、: 点线）
• linewidth：线宽
• marker：数据点标记（o 圆点、s 方块、^ 三角）
• markersize：标记大小`,code:`# 样式丰富的折线图示例
# import matplotlib.pyplot as plt
# plt.plot(x, y1, color='red', linestyle='--', marker='o', label='平方')
# plt.plot(x, y2, color='blue', linestyle='-', marker='s', label='累加')
# plt.legend()
# plt.grid(True, alpha=0.3)`},{heading:"完整绘图流程",text:`标准绘图步骤：
1. 准备数据（通常是列表或 NumPy 数组）
2. 创建画布与子图
3. 调用绘图函数绘制图形
4. 设置标题、标签、图例、网格等装饰
5. 显示或保存图表`}],codeExample:`x_vals = [i for i in range(10)]
y_vals = [x ** 2 for x in x_vals]
print("折线图 X 点列:", x_vals)
print("折线图 Y 点列:", y_vals)`,tips:["可以在侧边栏【包管理器】中实时管理科学计算环境相关的各种扩展库。","保存图片推荐用 `plt.savefig()`，分辨率更高。"]}},{id:"p6_mpl_charts",title:"更多常用图表",stage:"Python 数据可视化 > Python Matplotlib",summary:"饼图看占比、直方图看分布、横向条形图和箱线图的画法。",content:{overview:"折线图和柱状图只是起点。分析数据时还常需要：看各部分占整体多少用饼图，看数据落在哪些区间用直方图，看类别排名用横向条形图，看数据离散程度和异常值用箱线图。这一节把这四种图一次讲清。",sections:[{heading:"plt.pie() 饼图：看占比",text:"饼图适合展示「各部分占整体的比例」，比如一个月开支里吃饭、交通、娱乐各占多少。传入一组数值，Matplotlib 会自动算出每块的百分比并画成扇形。常用参数：labels 给每块加名字，autopct 自动在扇形里显示百分比（`%1.1f%%` 表示保留一位小数），startangle 让饼图从指定角度开始画。\n\n注意：类别超过五六块时饼图会挤成一团，这时应改用柱状图。",code:`# 饼图示例：五类支出占比（运行后图形显示在下方输出终端）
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
print('若纵轴从 80 开始，会夸大 90 和 95 的差距；从 0 开始才如实反映。')`}],codeExample:`# 刻度与范围配合使用
# import matplotlib.pyplot as plt
# plt.plot([1, 2, 3, 4], [10, 20, 15, 30])
# plt.xticks([1, 2, 3, 4], ['一', '二', '三', '四'])
# plt.xlim(0.5, 4.5)
# plt.ylim(0, 35)
print('xticks 改刻度文字，xlim / ylim 改坐标范围。')`,tips:["比较柱子高低时，纵轴务必从 0 开始，否则会夸大数值差异。","类别名太长就用 `plt.xticks(rotation=45)` 把标签斜过来。"]}},{id:"p6_mpl_canvas",title:"画布与子图",stage:"Python 数据可视化 > Python Matplotlib",summary:"用 figure 控制画布大小，用 subplot 在一张图里摆多个小图。",content:{overview:"默认画布大小不一定合适：图太小字看不清，图太宽又留白太多。想把折线图和柱状图并排放在一张图里做对比，就需要 subplot。这一节讲怎么手动建画布、怎么用网格布局放子图。",sections:[{heading:"plt.figure(figsize=...) 建画布",text:"`figsize=(宽, 高)` 以英寸为单位，在绘图函数之前调用，决定整张图的宽高比。同时可以传 dpi 参数（每英寸像素数）控制清晰度。日常教学幻灯片使用 `figsize=(8, 5)` 左右即可。",code:`# 先建画布再画图（运行后图形显示在下方输出终端）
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
print('2 行 1 列：先画第 1 格，再 subplot(2, 1, 2) 画第 2 格。')`},{heading:"plt.savefig() 保存图片",text:'本机画图时用 savefig 把图存成文件。两个常用参数：`dpi=150` 让导出的图更清晰（论文、汇报用）；`bbox_inches="tight"` 自动裁掉图四周多余的白边，否则标题或标签常被切掉。注意：必须在 `plt.show()` 之前调用 savefig，否则存出来是空白图。\n\n（在 Pyodide 在线环境中不能写本地文件，下面只打印参数说明。）',code:`# 本机运行时保存图片（在线环境不能写文件，仅作示例）
# import matplotlib.pyplot as plt
# plt.plot([1, 2, 3], [1, 2, 3])
# plt.title('示例')
# plt.savefig('chart.png', dpi=150, bbox_inches='tight')
print('保存要点：先 savefig 再 show；dpi=150 更清晰；bbox_inches=tight 裁白边。')`}],codeExample:`# 多子图模板
# import matplotlib.pyplot as plt
# plt.figure(figsize=(8, 6))
# plt.subplot(1, 2, 1); plt.plot([1, 2, 3], [1, 4, 9])
# plt.subplot(1, 2, 2); plt.bar(['a', 'b'], [3, 5])
# plt.tight_layout()
print('1 行 2 列：左折线、右柱状；tight_layout() 自动调整间距。')`,tips:["subplot 的序号从 1 开始，不是从 0 开始。","savefig 一定要放在 show 之前，否则保存到的是空图。"]}},{id:"p6_mpl_chinese",title:"中文乱码问题",stage:"Python 数据可视化 > Python Matplotlib",summary:"配置字体后解决标题和坐标标签的中文方框问题。",content:{overview:"初学 Matplotlib 时最常见的问题：标题、坐标标签里写中文，结果图上全变成一个个方框。这不是代码写错了，而是 Matplotlib 默认字体不支持中文。开头加两行 rcParams 配置即可解决。",sections:[{heading:"为什么会乱码",text:"Matplotlib 默认使用 DejaVu Sans 这类英文字体，字库里没有中文字形，遇到中文就画成方框。`axes.unicode_minus` 是另一个相关开关：负号在某些中文字体下会显示成方框，需要单独关掉。"},{heading:"两行配置",text:'在导入 `pyplot` 之后、画图之前，设置 `plt.rcParams["font.sans-serif"]` 与 `plt.rcParams["axes.unicode_minus"]` 两行配置即可。\n\nSimHei（黑体）是 Windows 自带字体；Mac 上可换成 "Arial Unicode MS" 或 "PingFang SC"，Linux 上需要先自行安装中文字体。',code:`import matplotlib.pyplot as plt

# 中文显示两件套：画图之前配置好
plt.rcParams['font.sans-serif'] = ['SimHei']
plt.rcParams['axes.unicode_minus'] = False

# 之后再画中文标题就不会变方框了
# plt.title('期末成绩')
# plt.xlabel('科目')
print('已配置中文字体 SimHei，并关闭 unicode_minus。')
print('此后图表中的中文标题与标签即可正常显示。')`}],codeExample:`import matplotlib.pyplot as plt
plt.rcParams['font.sans-serif'] = ['SimHei']
plt.rcParams['axes.unicode_minus'] = False
print('两行配置后，再画 plt.title("中文标题") 就不会出现方框。')`,tips:["这两行要放在所有绘图调用之前，否则已经画好的图不会自动重绘。","负号变方框是 `axes.unicode_minus` 没关，和中文字体是两个独立问题。"]}},{id:"p6_seaborn",title:"Seaborn 概览",stage:"Python 数据可视化 > Python Matplotlib",summary:"基于 Matplotlib 的统计绘图库，提供更简洁的接口和默认样式。",content:{overview:"Seaborn 是基于 Matplotlib 的更高层绘图库，专门用于统计图表：一行代码即可画出带置信区间的回归线、分组箱线图、热力图，默认配色和样式比裸 Matplotlib 更精致。它不替代 Matplotlib，而是在其之上提供默认样式和快捷接口，画完仍然可以用 `plt.title()`、`plt.savefig()` 继续调整。",sections:[{heading:"什么时候用 Seaborn",text:"数据探索阶段需要快速看出分组差异或相关关系时，Seaborn 比手写 Matplotlib 省代码。它直接接收 Pandas `DataFrame`，把列名传给 x、y 参数就能画图。安装：`pip install seaborn`。",code:`# Seaborn 典型用法（需先 pip install seaborn）
# import matplotlib.pyplot as plt
# import seaborn as sns
# sns.barplot(x='科目', y='分数', data=df)
# plt.title('分组柱状图')
print('Seaborn = Matplotlib 之上的统计绘图快捷方式，默认更好看。')`}],codeExample:"print('seaborn 基于 matplotlib，适合统计图表；plt 上的函数依然可用。')",tips:["Seaborn 依赖 Matplotlib，掌握本节的 plt 写法后再使用 Seaborn 更顺畅。"]}}]}]},fh=[lh,ch,dh,uh,ph,mh],gh={id:"ref_stage1",title:"语言速查",icon:"menu_book",topics:[{id:"ref_operators",title:"运算符与优先级",stage:"Python 参考手册 > 运算符",kind:"reference",summary:"算术、比较、逻辑、位运算一表查全，附优先级高到低。",content:{overview:"运算符按功能分几类：算数、比较、逻辑、位运算与赋值。查用法看下表，表达式里分不清先算哪个就看优先级（同一行内从左到右，括号优先）。",sections:[{text:"算术与赋值运算符：",table:{headers:["运算符","写法示例","说明"],rows:[["+ - * /","a + b","加、减、乘、除（结果是浮点数）"],["//","7 // 2 → 3","整除，向下取整"],["%","7 % 2 → 1","取余数"],["**","2 ** 10 → 1024","幂运算"],["+= -= *= /=","a += 1","运算后赋值；另有 //= %= **="],[":=","`if (n := len(a)) > 2:`","海象运算符：赋值并返回该值（3.8+）"]]}},{text:"比较与逻辑运算符（结果都是 `True` / `False`）：",table:{headers:["运算符","写法示例","说明"],rows:[["== !=","`a == b`","相等 / 不相等（比较值）"],["> < >= <=","`a >= b`","大小比较（可用于字符串、列表按字典序）"],["is / is not","a is None","是否是同一个对象（判断 None 一律用 is）"],["in / not in","x in [1, 2]","成员检测：元素在容器 / 字符串里"],["and or not","a and b","逻辑与 / 或 / 非，支持短路求值"]]}},{text:"位运算符（把整数当二进制处理）：",table:{headers:["运算符","说明"],rows:[["&","按位与：同为 1 才是 1"],["|","按位或：有一个 1 就是 1"],["^","按位异或：不同为 1"],["~","按位取反：~x 等于 -x - 1"],["<< >>","左移 / 右移，x << 1 相当于 x * 2"]]}},{text:"优先级从高到低（只列常用）：括号 `()` → 幂 `**` → 一元 `~ + -` → 乘除 `* / // %` → 加减 `+ -` → 移位 `<< >>` → 位与 `&` → 位异或 `^` → 位或 `|` → 比较 `== != < > <= >= in is` → 逻辑非 `not` → 逻辑与 `and` → 逻辑或 `or` → 赋值 `= += …`。记不住就加括号，可读性也更好。"}]}},{id:"cmd_keywords",title:"关键字速查",stage:"Python 参考手册 > 保留关键字",kind:"reference",summary:"关键字是 Python 的「规定动作」，37 个词先混个眼熟。",content:{overview:"关键字（Keywords）是 Python 预留的特殊单词，比如 `if`、`for`、`while`、`def`。它们有固定的语法含义，不能拿来当变量名或函数名。按下方分类合计共有 37 个。",sections:[{text:"通过 `import keyword; print(keyword.kwlist)` 可实时获取完整列表，按功能分类如下：",table:{headers:["功能分类","包含关键字","功能简述"],rows:[["逻辑与单例","False, True, None","布尔真值与空对象单例"],["条件控制","if, elif, else","多分支流程控制"],["循环控制","for, while, break, continue, pass","循环、跳出与空占位"],["函数与类","def, return, lambda, class","定义函数、匿名函数与类"],["异常处理","try, except, finally, raise, assert","捕获异常、抛出错误、断言"],["模块导入","import, from, as","导入模块、提取符号与别名"],["作用域","global, nonlocal, del","声明作用域与删除引用"],["逻辑运算","and, or, not, in, is","布尔运算、成员与身份检测"],["上下文管理","with","自动资源清理释放"],["协程生成","async, await, yield","异步协程、生成器产出"],["模式匹配","match, case","结构模式匹配（3.10+）"]]}},{text:"关键字是 Python 保留词，不能当变量名；常用关键字：`if`、`for`、`while`、`def`、`return`、`import`、`class`；用 `keyword.kwlist` 可以查看全部 37 个。"}]}},{id:"cmd_builtins",title:"内建函数速查",stage:"Python 参考手册 > 内置函数全集",kind:"reference",summary:"内建函数是 Python 自带的「常用工具」，开箱即用。",content:{overview:"内置函数（Built-in Functions）是 Python 启动时就准备好的工具函数，不用 `import` 直接用，比如 `print()`、`len()`、`int()`、`max()`。",sections:[{text:"按功能领域分类整理最常用的内置函数：",table:{headers:["分类","内置函数","功能说明"],rows:[["数值计算","abs, divmod, pow, round, sum, max, min","绝对值、商余、乘方、四舍五入、求和、极值"],["类型转换","int, float, str, bool, list, tuple, set, dict, bytes, chr, ord, hex, oct, bin","标量与容器类型转换、进制转换"],["对象反射","type, isinstance, issubclass, id, hash, getattr, setattr, hasattr, dir, vars, callable, repr","类型检测、内存地址、动态属性访问"],["迭代容器","len, range, enumerate, zip, map, filter, iter, next, sorted, reversed, all, any, slice","容器长度、索引配对、迭代器创建与取下一个、映射过滤、排序"],["输入输出","print, input, open, help, format","控制台打印、输入、文件、格式化"],["代码执行","eval, exec, compile, globals, locals, super, breakpoint","动态执行、作用域、继承调用"],["类与描述符","property, classmethod, staticmethod","把方法当属性访问、定义类方法与静态方法"]]}},{text:"易混淆函数对比：`sorted()` 返回新列表、不修改原数据，`list.sort()` 原位修改；`map()` 与列表推导式相比后者可读性更好，多数场景推荐推导式；类型判断优先用 `isinstance()`，它会考虑继承关系。"},{text:"安全警告：`eval()` 和 `exec()` 会把字符串当作 Python 代码直接执行。不要对不可信输入使用，有代码注入风险——只要字符串来自用户、文件或网络，攻击者就可以借它执行任意代码。学习调试时只在自己写死的字符串上使用。"},{text:"`print()` 输出、`len()` 长度、`type()` 查类型、`int()` / `str()` 转换、`max()` / `min()` 求最值；全部内置函数用 `dir(builtins)` 或 `help()` 查看。"}]}},{id:"ref_exceptions",title:"内建异常速查",stage:"Python 参考手册 > 异常类型",kind:"reference",summary:"报错信息里的异常名在这里查：是什么错、通常由什么引起。",content:{overview:"程序报错时，最后一行给出异常类型和说明。所有内建异常都继承自 `BaseException`，平时捕获用的是它的子类 `Exception`。下表按出现频率列出常见异常。",sections:[{text:"最常遇到的异常：",table:{headers:["异常类型","典型触发","处理建议"],rows:[["SyntaxError","代码写法不合法，如括号没闭合、缺冒号","按提示行号改语法，无法被 try 捕获"],["IndentationError","缩进不一致或多/少空格","统一用 4 个空格，检查报错行的上一行"],["NameError","用了未定义的变量或函数名","检查拼写、是否忘记赋值或 import"],["TypeError",'类型不匹配，如 "1" + 1','先转换类型：`int("1")` + 1'],["ValueError",'类型对但值不对，如 `int("abc")`',"校验输入内容，或改用带默认值的转换"],["KeyError","字典取了不存在的键","用 `dict.get(key, 默认值)` 或先 in 判断"],["IndexError","列表下标越界","检查长度，或用切片 / 负索引"],["AttributeError","对象没有这个属性或方法","检查对象类型与方法名拼写"],["ZeroDivisionError","除以 0 或取余 0","计算前判断分母是否为 0"],["FileNotFoundError","打开不存在的文件","先检查路径，或用 `os.path.exists` 判断"],["ModuleNotFoundError","import 了未安装的模块","pip install 对应包，或检查模块名"],["ImportError","模块存在但导入的成员不存在","检查 from … import 的成员名"],["PermissionError","没有权限读写目标文件","换路径、以管理员运行或检查文件占用"],["UnicodeDecodeError","解码文本时编码不符",'`open(..., encoding="utf-8")` 明确指定编码'],["`json.JSONDecodeError`","JSON 字符串解析失败（ValueError 子类）","先校验字符串，或用 try 包住解析"],["KeyboardInterrupt","用户按 Ctrl+C 中断程序","一般不必捕获，交给程序退出"]]}},{text:"异常层级（常用部分）：`BaseException` → `Exception` → （`ArithmeticError` → `ZeroDivisionError`、`LookupError` → `IndexError` / `KeyError`、`OSError` → `FileNotFoundError` / `PermissionError`、`ValueError` → `UnicodeError`）。捕获时优先写具体异常名，最后才用 `except Exception` 兜底。"}]}}]},hh={id:"ref_stage2",title:"容器方法速查",icon:"category",topics:[{id:"ref_str_methods",title:"字符串方法",stage:"Python 参考手册 > 字符串方法",kind:"reference",summary:"`str` 的查找、切分、拼接、大小写与格式方法一表查全。",content:{overview:"字符串一旦创建就不能改，所有「修改」方法都返回新字符串（原字符串不动）。下表按用途分组，示例里的 s 是任意字符串。",sections:[{text:"查找与判断：",table:{headers:["方法","示例","说明"],rows:[["`s.find(sub)`",'"abc".find("b") → 1',"返回首次出现的下标，找不到返回 -1"],["`s.index(sub)`",'"abc".index("b") → 1',"同 find，但找不到会抛 ValueError"],["`s.count(sub)`",'"aab".count("a") → 2',"统计子串出现次数"],["`s.startswith(x)`",'"abc".startswith("ab") → True',"是否以 x 开头（可传元组匹配多个）"],["`s.endswith(x)`",'"a.py".endswith(".py") → True',"是否以 x 结尾"],["`s.isdigit()`",'"123".isdigit() → True',"是否全是数字字符（还有 isalpha / isalnum / isspace）"]]}},{text:"切分、拼接与清理：",table:{headers:["方法","示例","说明"],rows:[["`s.split(sep)`",'"a,b".split(",") → ["a", "b"]',"按分隔符切分成列表；不传参数按任意空白切"],["`s.rsplit(sep, n)`",'"a,b,c".rsplit(",", 1) → ["a,b", "c"]',"从右侧切分，最多切 n 次"],["`s.splitlines()`",'"a\\nb".splitlines() → ["a", "b"]',"按行切分，不保留换行符"],["`sep.join(iter)`",'",".join(["a","b"]) → "a,b"',"用 sep 把字符串序列拼成一个字符串（元素必须都是字符串）"],["`s.strip()`",'" x ".strip() → "x"',"去掉两端空白；还有 lstrip / rstrip"],["`s.strip(chars)`",'"xxaxx".strip("x") → "a"',"去掉两端出现的指定字符集合"],["`s.replace(a, b)`",'"aXa".replace("X", "-") → "a-a"',"替换全部；第三参数可限制次数"]]}},{text:"大小写与对齐：",table:{headers:["方法","示例","说明"],rows:[["`s.upper()` / `s.lower()`",'"aB".upper() → "AB"',"转大写 / 转小写"],["`s.title()`",'"hello world".title() → "Hello World"',"每个单词首字母大写"],["`s.capitalize()`",'"hello".capitalize() → "Hello"',"仅首字母大写，其余变小写"],["`s.casefold()`",'"STRASSE".casefold()',"更彻底的小写（比较时用，可配 ==）"],["`s.zfill(n)`",'"7".zfill(3) → "007"',"左侧补 0 到总长 n"],["`s.center(n)` / ljust / rjust",'"x".center(3, "-") → "-x-"',"居中 / 左对齐 / 右对齐填充"],["`s.removeprefix(x)` / `removesuffix(x)`",'"a.py".removesuffix(".py") → "a"',"去前缀 / 去后缀（3.9+）"]]}},{text:'格式化：`f-string` 里 `{值:格式}` 冒号后可跟格式符 —— 保留小数 `f"{3.14159:.2f}" → "3.14"`、百分比 `f"{0.256:.1%}" → "25.6%"`、千分位 `f"{1234567:,}" → "1,234,567"`、补零对齐 `f"{7:03d}" → "007"`、进制 `f"{255:x}" → "ff"`。旧的 `%` 格式化和 `str.format()` 写法在旧代码里常见，新代码统一用 `f-string`。'}]}},{id:"ref_list_methods",title:"列表与元组方法",stage:"Python 参考手册 > 列表 / 元组方法",kind:"reference",summary:"列表增删改查与排序、元组的两个方法，附切片写法。",content:{overview:"列表（`list`）可增删改，方法都是「原位修改」不返回新列表（返回 `None`）；元组（`tuple`）不可变，只有 `count` 与 `index` 两个方法。下表里的 lst 指任意列表。",sections:[{text:"增删改：",table:{headers:["方法","示例","说明"],rows:[["`lst.append(x)`","`lst.append(4)`","在末尾追加一个元素"],["`lst.extend(it)`","`lst.extend([4, 5])`","把另一个可迭代对象的元素逐个追加"],["`lst.insert(i, x)`",'`lst.insert(0, "a")`',"在下标 i 处插入 x"],["`lst.remove(x)`","`lst.remove(3)`","删除第一个等于 x 的元素，没有则报 ValueError"],["`lst.pop(i)`","`lst.pop()` / `lst.pop(0)`","弹出并返回下标 i 的元素（默认最后一个）"],["`lst.clear()`","`lst.clear()`","清空列表"],["`del lst[i]`","`del lst[1:3]`","按切片删除（del 语句，不是方法）"]]}},{text:"查找、统计与排序：",table:{headers:["方法 / 函数","示例","说明"],rows:[["`lst.index(x)`","`lst.index(3)`","返回 x 的下标，找不到抛 ValueError"],["`lst.count(x)`","`lst.count(3)`","统计出现次数"],["x in lst","3 in lst → True","成员判断（比 index 更适合只判断有无）"],["`lst.sort()`","`lst.sort(reverse=True)`","原位排序；key= 指定比较依据，如 `key=len`"],["`sorted(lst)`","`sorted(lst, key=str.lower)`","返回排序后的新列表，原列表不动"],["`lst.reverse()`","`lst.reverse()`","原地反转；重新排序用 `lst[::-1]` 拿新列表"],["`lst.copy()`","`b = lst.copy()`","浅拷贝（b 与 lst 是两份独立列表）"],["len / sum / min / max","`sum(lst)`, `max(lst)`","内置函数：长度、求和、极值（数值序列）"]]}},{text:"元组的方法只有两个：`t.count(x)` 统计出现次数、`t.index(x)` 返回下标。元组不可变，但可以整体解包 `a, b = t`、用 `tuple(lst)` / `list(t)` 与列表互转；单元素元组要写 `(x,)`（逗号不能省）。"},{text:"切片写法 `seq[start:stop:step]`：`lst[1:3]` 取下标 1、2；`lst[:3]` 前三个；`lst[-2:]` 最后两个；`lst[::2]` 隔一个取一个；`lst[::-1]` 反转。切片返回新序列，越界不报错（自动截断）。"}]}},{id:"ref_dict_methods",title:"字典方法",stage:"Python 参考手册 > 字典方法",kind:"reference",summary:"字典取值、遍历、合并与删除的常用方法与安全写法。",content:{overview:"字典（`dict`）是键值对集合，键必须可哈希（数字、字符串、元组；列表不行）。取不存在的键会抛 `KeyError`，遍历时的顺序与插入顺序一致（3.7+）。下表里的 d 指任意字典。",sections:[{text:"取值与安全访问：",table:{headers:["方法 / 写法","示例","说明"],rows:[["`d[key]`",'`d["name"]`',"按键取值，键不存在抛 KeyError"],["`d.get(key)`",'`d.get("age", 0)`',"取值，不存在返回 None（或指定的默认值）"],["key in d",'"age" in d → True',"判断键是否存在"],["`d.setdefault(k, v)`",'`d.setdefault("tags", [])`',"键存在就返回其值；不存在先写入 v 再返回"],["`d.keys()`","list(d.keys())","所有键的视图（可直接遍历，也能转列表）"],["`d.values()`","sum(d.values())","所有值的视图"],["`d.items()`","`for k, v in d.items():`","键值对视图，遍历字典的标准写法"]]}},{text:"增删改与合并：",table:{headers:["方法 / 写法","示例","说明"],rows:[["`d[k]` = v",'`d["age"]` = 18',"新增或覆盖键值"],["`d.update(other)`",'`d.update({"a": 1})`',"把另一个字典（或键值对序列）并入，同键覆盖"],["`d.pop(key)`",'`d.pop("age", None)`',"弹出并返回该键的值；给默认值可避免 KeyError"],["`d.popitem()`","`d.popitem()`","弹出最后一个插入的键值对（3.7+ 后进先出）"],["`del d[key]`",'`del d["age"]`',"按键删除，不存在抛 KeyError"],["`d.clear()`","`d.clear()`","清空字典"],["`d.copy()`","`b = d.copy()`","浅拷贝（内层对象仍是同一个）"],["`{**d1, **d2}`","`merged = {**d1, **d2}`","合并成新字典（不修改原字典）；3.9+ 也可写 `d1 | d2`"],["`dict.fromkeys(it, v)`",'`dict.fromkeys("ab", 0)`',"用序列做键批量建字典，值默认为 None"]]}},{text:'嵌套取值链：`data.get("user", {}).get("name", "")` —— 对可能缺字段的接口数据，逐层 `get` 比层层判断更简洁。需要修改嵌套结构时要先取出再改，直接对 `d.get(k)` 的结果赋值不会写回字典。'}]}},{id:"ref_set_methods",title:"集合方法",stage:"Python 参考手册 > 集合方法",kind:"reference",summary:"去重、交并差与子集判断：集合方法和对应的运算符写法。",content:{overview:"集合（`set`）是一组无序、不重复的元素，适合去重和集合运算；要判断「有没有」比列表快得多。元素必须可哈希。表里的 s 指任意集合，每个方法都有对应的运算符写法。",sections:[{text:"增删：",table:{headers:["方法","示例","说明"],rows:[["`s.add(x)`","`s.add(3)`","添加一个元素"],["`s.update(it)`","`s.update([4, 5])`","批量添加可迭代对象里的元素"],["`s.discard(x)`","`s.discard(3)`","删除元素，不存在也不报错（推荐）"],["`s.remove(x)`","`s.remove(3)`","删除元素，不存在抛 KeyError"],["`s.pop()`","`s.pop()`","随机弹出一个元素（集合无序，别依赖具体是哪个）"],["`s.clear()`","`s.clear()`","清空集合"]]}},{text:"集合运算（方法与运算符等价）：",table:{headers:["方法","运算符","说明"],rows:[["`s.union(t)`","s | t","并集：两边的元素合在一起"],["`s.intersection(t)`","s & t","交集：两边都有的元素"],["`s.difference(t)`","s - t","差集：在 s 里但不在 t 里"],["`s.symmetric_difference(t)`","s ^ t","对称差：只在其中一边出现的元素"],["`s.issubset(t)`","`s <= t`","s 是不是 t 的子集"],["`s.issuperset(t)`","`s >= t`","s 是不是 t 的超集（包含 t 全部元素）"],["`s.isdisjoint(t)`","—","两边有没有交集（无交集为 True）"],["`s.update(t)` / intersection_update 等","s |= t 等","带 _update 后缀的是「原位更新」版本，直接改 s"]]}},{text:"常见用法：去重 `set(lst)`（顺序会变，要保序用 `dict.fromkeys(lst)`）；快速判断交集 `if set(a) & set(b):`；集合推导式 `{x * 2 for x in range(5)}`。不可变版本是 `frozenset`，可以当字典的键。"}]}}]},vh={id:"ref_stage3",title:"标准库 API",icon:"library_books",topics:[{id:"ref_file_io",title:"文件与路径",stage:"Python 参考手册 > 文件与路径",kind:"reference",summary:"`open` 模式、文件对象方法、`os.path` 与 `pathlib` 常用接口。",content:{overview:"文件操作三步：`open` 打开 → 读或写 → 关闭。用 `with` 语句可以自动关闭，出错也不漏。路径用 `pathlib` 或 `os.path` 处理，别手拼斜杠。",sections:[{text:'`open` 的常用模式（`open(路径, 模式, encoding="utf-8")`，读写文本一律显式写 `utf-8`）：',table:{headers:["模式","含义","文件不存在时"],rows:[['"r"',"只读文本（默认）","抛 FileNotFoundError"],['"w"',"只写文本，清空原内容","新建文件"],['"a"',"追加文本，写到末尾","新建文件"],['"x"',"独占创建，已存在则报错","新建文件"],['"rb" / "wb"',"二进制读 / 写（图片、压缩包等）","同 r / w"],['"r+"',"读写，不清空（谨慎用，写入位置与长度都会影响原文件）","抛 FileNotFoundError"]]}},{text:"文件对象的方法：",table:{headers:["方法","说明"],rows:[["`f.read()`","读入全部内容返回字符串（大文件慎用）"],["`f.read(n)`","读入最多 n 个字符"],["`f.readline()`","读一行（含换行符），到末尾返回空字符串"],["`f.readlines()`","读入所有行，返回列表（每行含换行符）"],["`for line in f:`","逐行迭代 —— 处理大文件的标准写法，内存友好"],["`f.write(s)`","写入字符串，返回写入的字符数"],["`f.writelines(lines)`","把字符串序列依次写入（不自动加换行）"],["`f.seek(pos)` / `f.tell()`","移动读写位置 / 返回当前位置（按字节计）"],["`f.flush()`","立刻把缓冲区写入磁盘"],["`f.closed` / `f.name`","是否已关闭 / 文件名"]]}},{text:"`os.path` 常用（返回字符串路径）：",table:{headers:["接口","说明"],rows:[["`os.path.join(a, b)`","按当前系统拼接路径，自动处理分隔符"],["`os.path.exists(p)`","路径（文件或目录）是否存在"],["`os.path.isfile(p)` / `isdir(p)`","是不是文件 / 是不是目录"],["`os.path.basename(p)` / `dirname(p)`","取文件名 / 取所在目录"],["`os.path.splitext(p)`",'拆扩展名：("a.py" → ("a", ".py"))'],["`os.path.abspath(p)`","转成绝对路径"],["`os.path.getsize(p)` / `getmtime(p)`","文件大小（字节）/ 最后修改时间戳"]]}},{text:"`pathlib` 常用（面向对象的 `Path`，推荐新代码使用）：",table:{headers:["写法","说明"],rows:[['`Path("data")` / "a.txt"',"用 / 拼路径，跨平台"],["`p.exists()` / `is_file()` / `is_dir()`","判断存在与类型"],['`p.read_text(encoding="utf-8")`',"一次读入全文（同理 write_text）"],["`p.read_bytes()` / `write_bytes(b)`","二进制读写"],["`p.name` / `p.stem` / `p.suffix`","文件名 / 去扩展名 / 扩展名"],["`p.parent`","上级目录（Path 对象）"],["`p.iterdir()`","遍历目录内容（文件与子目录）"],['`p.glob("*.csv")`',"按通配符找文件（rglob 递归）"],["`p.mkdir(parents=True, exist_ok=True)`","建目录，父目录一并建、已存在不报错"],["`p.unlink()` / `p.rename(new)`","删除文件 / 重命名或移动"]]}}]}},{id:"ref_data_formats",title:"JSON 与日期时间",stage:"Python 参考手册 > 数据格式",kind:"reference",summary:"`json` 编解码接口与 `datetime` 常用方法。",content:{overview:"`json` 模块负责在「JSON 文本」和「Python 字典/列表」之间转换；`datetime` 模块处理日期时间。两个模块都要先 `import`。",sections:[{text:"`json` 模块（`json` 与 Python 类型对应：对象↔`dict`、数组↔`list`、字符串↔`str`、数字↔`int/float`、`true/false`↔`True/False`、`null`↔`None`）：",table:{headers:["接口","说明"],rows:[["`json.loads(s)`","把 JSON 字符串解析成 Python 对象"],["`json.dumps(obj)`","把 Python 对象序列化成 JSON 字符串"],["`json.dumps(obj, ensure_ascii=False)`","保留中文原文（默认会把中文转成 \\uXXXX）"],["`json.dumps(obj, indent=2)`","缩进美化，便于阅读与调试"],["`json.load(f)` / `json.dump(obj, f)`","直接读写文件对象（配合 open 使用）"],["`json.dumps(obj, sort_keys=True)`","键排序输出，方便对比两次结果"]]}},{text:"`datetime` 常用（`from datetime import datetime, date, timedelta`）：",table:{headers:["接口","说明"],rows:[["`datetime.now()`","当前本地日期时间"],["`datetime(2026, 10, 8, 9, 30)`","按年月日时分秒构造"],["`datetime.strptime(s, fmt)`","按格式解析字符串 → 时间对象"],['`dt.strftime("%Y-%m-%d %H:%M")`',"时间对象 → 格式化字符串"],["`dt.year` / month / day / hour / minute / second","取各字段；`dt.weekday()` 周几（周一 0）"],["`dt.date()` / `dt.time()`","取出日期部分 / 时间部分"],["`timedelta(days=3, hours=2)`","时间差对象；dt ± timedelta 直接算前后时间"],["dt2 - dt1","两个时间相减得到 timedelta（.days / .total_seconds()）"],["`dt.isoformat()`","转成 ISO 8601 字符串（接口常用）"],["`date.today()`","只要日期时用 date"]]}},{text:"常用格式符：`%Y` 四位年、`%m` 月、`%d` 日、`%H` 时（24 制）、`%M` 分、`%S` 秒、`%A` 星期全名、`%j` 一年第几天。解析用户输入或接口时间时先 `strptime`，输出给人看再 `strftime`；只要时间的先后比较，直接比较 `datetime` 对象即可，不要比字符串。"}]}},{id:"ref_re_module",title:"正则表达式 re",stage:"Python 参考手册 > 正则表达式",kind:"reference",summary:"`re` 的匹配接口与常用元字符速查。",content:{overview:'`re` 模块按「模式字符串」在文本里查找、替换。接口分两类：模块级函数（`re.match` 等，缓存编译结果）与预编译对象（`re.compile` 后复用，循环里更快）。模式串建议一律写 r"..." 原始字符串，避免反斜杠被转义。',sections:[{text:"匹配接口：",table:{headers:["接口","说明"],rows:[["`re.match(p, s)`","只从开头匹配，返回 Match 或 None"],["`re.search(p, s)`","扫描全文，返回第一个匹配"],["`re.findall(p, s)`","返回所有匹配（无分组时是字符串列表）"],["`re.finditer(p, s)`","返回匹配对象的迭代器（要取位置信息时用）"],["`re.sub(p, repl, s)`","替换全部匹配；repl 可以是字符串或函数"],["`re.split(p, s)`","按模式切分字符串"],["`re.compile(p)`","预编译：`pat = re.compile(p)` 后 `pat.search(s)` / `pat.findall(s)`"],["`m.group(n)` / `m.groups()`","取第 n 个分组 / 全部组；`m.group(0)` 是整个匹配"],["`m.start()` / `m.end()` / `m.span()`","匹配在原串中的起止下标"]]}},{text:"常用元字符与语法（模式串里写这些）：",table:{headers:["写法","含义"],rows:[[".","任意字符（默认不含换行）"],["^ / $","行首 / 行尾（配合 `re.M` 可匹配每行）"],["* + ?","前一项 0 次或多次 / 1 次或多次 / 0 或 1 次"],["{n} {n,} {n,m}","恰好 n 次 / 至少 n 次 / n 到 m 次"],["[]","字符集合：[abc]、[a-z0-9]、[^0-9]（取反）"],["|","或：cat|dog"],["()","分组，也是捕获（?:...) 只分组不捕获"],["\\d \\D","数字 / 非数字"],["\\w \\W","字母数字下划线 / 其反集"],["\\s \\S","空白（空格、制表、换行）/ 非空白"],["\\b","单词边界（\\bword\\b 精确匹配单词）"],["\\. \\\\","转义：匹配字面量 . 与 \\"]]}},{text:"常用修饰符（写成 `re.search(p, s, re.I | re.M)` 或在模式开头 `(?i)(?m)`）：`re.I` 忽略大小写、`re.M` 多行（^ $ 匹配每行）、`re.S` 让 . 匹配换行、`re.X` 允许模式串里写注释。重复使用的模式记得先 `re.compile` 一次。"}]}},{id:"ref_math_random",title:"数学、随机与统计",stage:"Python 参考手册 > 数学与统计",kind:"reference",summary:"`math` 计算、`random` 随机数与 `statistics` 统计接口。",content:{overview:"`math` 处理常规数学计算，`random` 生成随机数与随机选择，`statistics` 做均值方差这类统计（小数据量够用，大规模统计交给第三方库）。",sections:[{text:"`math` 常用（`import math`）：",table:{headers:["接口","说明"],rows:[["`math.sqrt(x)` / `math.pow(x, y)`","开平方 / 乘方（返回浮点）"],["`math.ceil(x)` / `math.floor(x)`","向上取整 / 向下取整（返回整数）"],["`math.trunc(x)` / `round(x, n)`","去掉小数部分 / 四舍五入到 n 位"],["`math.fabs(x)`","绝对值（返回浮点；整数用内置 abs）"],["`math.factorial(n)`","阶乘"],["`math.gcd(a, b)` / `math.lcm(a, b)`","最大公约数 / 最小公倍数"],["`math.pi` / `math.e`","圆周率 / 自然常数"],["`math.sin()` / `math.cos()` / `math.tan()`","三角函数，参数为弧度；用 `math.radians(角度)` 转换"],["`math.log(x, base)` / `math.log10(x)` / `math.exp(x)`","对数与指数"],["`math.isclose(a, b)`","浮点近似相等（别直接 == 比浮点）"]]}},{text:"`random` 常用（`import random`，涉及安全场景请改用 `secrets` 模块）：",table:{headers:["接口","说明"],rows:[["`random.random()`","0 ≤ `x < 1` 的随机浮点数"],["`random.randint(a, b)`","闭区间 [a, b] 的随机整数"],["`random.randrange(a, b, step)`","类似 range 取随机数（含 a 不含 b）"],["`random.uniform(a, b)`","区间内的随机浮点数"],["`random.choice(seq)` / `random.choices(seq, k=n)`","随机取一个 / 取 n 个（可重复、可带权重 weights=）"],["`random.sample(seq, k)`","不重复地取 k 个（seq 需可迭代）"],["`random.shuffle(lst)`","原地打乱列表"],["`random.seed(n)`","固定随机种子，让结果可复现（测试用）"]]}},{text:"`statistics` 常用（`import statistics`）：`mean` 平均值、`median` 中位数、`mode` 众数、`stdev` 样本标准差、`pstdev` 总体标准差、`variance` 方差、`quantiles` 分位数。数据量特别大或需要 `DataFrame` 运算时用 NumPy / `pandas`。"}]}},{id:"ref_sys_os",title:"系统与进程 sys / os",stage:"Python 参考手册 > 系统接口",kind:"reference",summary:"`sys` 解释器信息与 `os` 系统交互的常用接口。",content:{overview:"`sys` 提供解释器自身的信息（版本、参数、标准流），`os` 提供与操作系统打交道的能力（目录、环境变量、命令）。平台相关代码建议加判断（`sys.platform`）。",sections:[{text:"`sys` 常用：",table:{headers:["接口","说明"],rows:[["`sys.version`","解释器版本字符串；`sys.version_info` 可比较（如 >= (3, 11)）"],["`sys.executable`","当前解释器的可执行文件路径"],["`sys.platform`",'"win32" / "darwin" / "linux" 平台判断'],["`sys.argv`","命令行参数列表：`argv[0]` 是脚本名"],["`sys.path`","模块搜索路径列表（可临时插入目录）"],["`sys.stdout` / `sys.stderr`","标准输出 / 错误流（可重定向输出）"],["`sys.exit(code)`","结束程序，code 为 0 表示成功"],["`sys.setrecursionlimit(n)`","调整递归深度上限（默认 1000）"]]}},{text:"`os` 常用：",table:{headers:["接口","说明"],rows:[["`os.getcwd()`","当前工作目录"],["`os.chdir(path)`","切换工作目录"],["`os.listdir(path)`","列出目录内容（只返回名字）"],["`os.makedirs(path, exist_ok=True)`","递归建目录，已存在不报错"],["`os.remove(f)` / `os.rmdir(d)`","删除文件 / 删除空目录"],["`os.rename(a, b)` / `os.replace(a, b)`","重命名 / 移动（replace 覆盖已存在的目标）"],['`os.environ.get("PATH")`',"读环境变量（`os.environ` 是类似字典的映射）"],["`os.system(cmd)`","执行系统命令（简单场景；复杂场景用 subprocess）"],["`os.cpu_count()`","CPU 核心数"]]}},{text:'执行外部命令推荐 `subprocess.run(["git", "status"], capture_output=True, text=True)` —— 列表传参不经过 shell，避免拼接注入；结果取 `result.stdout` / `result.returncode`。要按文件通配批量操作时用 `glob.glob("data/*.csv")` 或 `pathlib` 的 `glob`。'}]}}]},yh={id:"ref_stage4",title:"命令行与工具",icon:"terminal",topics:[{id:"cmd_cli_flags",title:"命令行用法",stage:"Python 参考手册 > CLI 参数",kind:"reference",summary:"在终端里给 `python` 命令加「开关」，控制它怎么运行。",content:{overview:"在终端里输入 `python` 命令时，可以加一些「开关」来控制行为：直接运行一段代码、运行某个文件、或者运行完不退出。",sections:[{text:"以下是 CPython 原生支持的标准命令行选项：",table:{headers:["命令开关","示例","核心功能说明"],rows:[["-c cmd",'python -c "import sys; `print(sys.version)`"',"将字符串作为 Python 代码直接执行"],["-m mod","python -m `http.server` 8000","以主脚本方式运行指定模块"],["-i","python -i `script.py`","脚本运行完不退出，进入交互模式"],["-v","python -v `script.py`","详细模式，打印模块导入全过程"],["-O","python -O `script.py`","基础优化，移除 assert 语句"],["-OO","python -OO `script.py`","深度优化，移除 assert 和文档字符串"],["-B","python -B `script.py`","禁止生成 .pyc 字节码缓存文件"],["-s","python -s `script.py`","不添加用户 site-packages 到检索路径"],["-E","python -E `script.py`","忽略所有 Python 环境变量"],["-q","python -q","静默启动，不打印版权信息"],["-W arg","python -W ignore `script.py`","设置警告处理策略"],["-u","python -u `script.py`","标准输出采用无缓冲模式"],["-V / --version","python -V","打印 Python 版本号"],["-h / --help","python -h","输出完整命令行帮助"]]}},{text:'`python 文件名.py` 运行文件；`python -c "代码"` 直接执行一行代码；`python -m 模块名` 运行模块；`python -i` 运行完进入交互模式，方便调试。'}]}},{id:"cmd_m_modules",title:"-m 运行模块",stage:"Python 参考手册 > 内置模块 CLI",kind:"reference",summary:"`python -m` 能运行内置小工具，比如开个网页服务器。",content:{overview:"Python 自带了很多能直接命令行运行的工具模块，用 `python -m 模块名` 就能启动，不用安装任何东西。比如 `python -m` `http.server` 就能开一个本地网页服务器。",sections:[{text:"最常用的内置命令行工具模块：",table:{headers:["模块","启动命令","功能说明"],rows:[["`http.server`","python -m `http.server` 8000","快速启动静态 HTTP 文件服务器"],["`json.tool`","python -m `json.tool` `data.json`","格式化、校验 JSON 文件"],["venv","python -m venv .venv","创建虚拟环境"],["pip","python -m `pip install pkg`","官方包管理器"],["timeit",'python -m timeit "代码"',"代码性能基准测试"],["cProfile","python -m cProfile `script.py`","性能剖析，统计函数耗时"],["pydoc","python -m pydoc -p 8080","启动本地 API 文档服务器"],["unittest","python -m unittest discover","自动运行单元测试"],["doctest","python -m doctest -v `script.py`","运行文档字符串中的测试"],["zipfile","python -m zipfile -c `a.zip` f1 f2","命令行创建/解压 ZIP"],["dis","python -m dis `script.py`","反汇编查看字节码指令"],["ast","python -m ast `script.py`","查看抽象语法树结构"]]}},{text:"`python -m` `http.server` 开网页服务器；`python -m pip` 管理第三方包；`python -m` `json.tool` 格式化 JSON；`python -m venv` 创建虚拟环境。"}]}},{id:"cmd_pip",title:"pip 命令速查",stage:"Python 参考手册 > 包管理",kind:"reference",summary:"用 `pip` 安装、卸载、查看第三方包。",content:{overview:"`pip` 是 Python 自带的包管理器，用来从网上下载别人写好的第三方库，比如 `pip install requests` 就能装上 `requests` 库。用法是 `pip` 后面跟一个子命令，再跟上包名。",sections:[{text:"最常用的 `pip` 子命令：",table:{headers:["子命令","示例","功能说明"],rows:[["install","`pip install requests`","安装第三方包；加 `==版本号` 可指定版本"],["uninstall","`pip uninstall requests`","卸载已安装的包"],["list","`pip list`","列出当前环境里已安装的所有包"],["show","`pip show requests`","查看某个包的详情：版本、安装位置、依赖"],["freeze","`pip freeze > requirements.txt`","把当前环境已装的包导出成依赖清单文件"],["install -r","`pip install -r requirements.txt`","按依赖清单批量安装，换电脑时还原环境用"],["install -U","`pip install -U requests`","把已装的包升级到最新版"]]}},{text:"日常流程：`pip install` 装包、`pip list` 看装了啥、`pip show` 查详情、`pip freeze` 导出清单，换环境时用 `pip install -r` 还原。"}]}},{id:"cmd_repl",title:"REPL 交互模式",stage:"Python 参考手册 > 交互模式",kind:"reference",summary:"直接敲 `python` 进入 >>>，一行一行试代码。",content:{overview:"在终端里直接输入 `python`（不带文件名）回车，就进入 REPL 交互模式：屏幕上出现 >>> 提示符，输入一行代码后立即执行，适合临时验证语法或查看函数用法。",sections:[{text:"REPL 常用操作：",table:{headers:["操作","做法","说明"],rows:[["进入交互模式","终端输入 python 回车","出现 >>> 提示符，等待输入"],["执行一行","在 >>> 后输入表达式回车","立刻打印结果，比如输入 1+2 回车显示 3"],["退出交互模式","输入 `exit()` 回车","Windows / Mac / Linux 通用"],["快捷键退出","Windows 按 Ctrl+Z 再回车；Mac/Linux 按 Ctrl+D","不想敲 `exit()` 时用快捷键"],["多行代码","输完以冒号结尾后自动出现 ...","for、if、def 等块语句续行，空行结束"]]}},{text:"记住：终端里只敲 `python` 就是交互模式；用 `exit()` 或 Ctrl+Z（Windows）退出。写正式程序请保存成 `.py` 文件再运行。"}]}}]},bh=[gh,hh,vh,yh],_h={id:"db_stage1",title:"入门与 SQLite",icon:"database",topics:[{id:"db_what",title:"什么是数据库",stage:"数据库 > 入门与 SQLite",summary:"数据库把数据长期保存到硬盘，支持按条件查询，比 Excel 和 Python 字典更适合管理结构化数据。",content:{overview:"列表和字典可以保存程序运行期间的数据，但程序结束后数据就消失。数据库（Database）把数据长期保存到硬盘，并能按条件快速查找。本节先建立概念：什么时候该用数据库，以及它和已有工具有什么区别。",sections:[{heading:"数据库和文件、字典的区别",text:`管理一个班级 50 名同学的姓名、年龄和成绩时，不同存储方式各有局限。Python 字典存在内存里，程序结束数据就消失；写到 Excel 里，程序自动读取和计算比较麻烦。数据库把数据存成表格长期保存，又能用 SQL 快速查询、统计。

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
3. 标准库自带：Python 里 \`import sqlite3\` 就能用，本应用内置的运行环境也支持。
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
conn.close()`,takeaways:["UPDATE 表 SET 字段=新值 WHERE 条件 修改符合条件的行","DELETE FROM 表 WHERE 条件 删除符合条件的行","UPDATE / DELETE 不写 WHERE 会影响全表，这是最危险的错误","修改和删除后都要 `commit()` 才生效"],tips:["执行删除前，先用同样的 WHERE 跑一次 SELECT 确认命中范围。","DELETE 删错无法恢复，重要数据库文件操作前先复制一份备份。"]}}]},xh={id:"db_stage2",title:"进阶查询",icon:"query_stats",topics:[{id:"db_sort_agg",title:"排序与聚合统计",stage:"数据库 > 进阶查询",summary:"用 ORDER BY 排序，用 COUNT / SUM / AVG 做统计，用 GROUP BY 分组汇总。",content:{overview:"存了数据之后，最常见的需求不是把数据全部列出来，而是统计平均分、最高分，或按班级分组统计人数。排序和聚合函数让数据库直接完成这些计算。",sections:[{heading:"排序 ORDER BY",text:`排序、聚合和分组是数据库最常用的统计操作。例如按分数从高到低排列、计算全班总分和平均分、按小组统计每组平均成绩。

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
conn.close()`,takeaways:["事务把多条写操作绑成一个整体，要么全成功要么全撤销","`commit()` 提交生效，`rollback()` 撤销本次事务","多步修改用 `try/except` 包裹，异常时 rollback","银行转账这类场景必须用事务保证一致性"],tips:["一个连接默认一个事务，commit 之后下一条写操作会开启新事务。","练习时用 :memory: 库，rollback 后数据不会真的改动，放心试。"]}},{id:"db_reference",title:"SQL 常用语句速查",stage:"数据库 > 进阶查询 > 速查",kind:"reference",summary:"把最常用的 SQL 语句和聚合函数列成表，写代码时翻一翻。",content:{overview:"这一页是查阅手册，把前面学过的 SQL 语句按用途整理成表，写代码时忘了语法可以直接来查。不需要背，混个眼熟即可。",sections:[{text:"按用途分类的常用 SQL 语句：",table:{headers:["用途","语句模板","说明"],rows:[["建表","`CREATE TABLE 表 (id INTEGER PRIMARY KEY, 字段 TEXT)`","定义表结构，主键自增"],["插入","`INSERT INTO 表 (字段) VALUES (?, ?)`","? 为占位符，参数按元组传入"],["查全部","`SELECT * FROM 表`","读取所有列所有行"],["查指定列","`SELECT 字段1, 字段2 FROM 表`","只取需要的列"],["条件筛选","`SELECT * FROM 表 WHERE 字段 > 值`","支持 = > < >= <= != AND OR"],["模糊匹配","`SELECT * FROM 表 WHERE 字段 LIKE '张%'`","% 匹配任意若干字符"],["排序","`SELECT * FROM 表 ORDER BY 字段 DESC`","DESC 降序，ASC 升序"],["取前几条","`SELECT * FROM 表 ORDER BY 字段 DESC LIMIT 3`","常配排序取 Top N"],["改数据","`UPDATE 表 SET 字段 = 值 WHERE 条件`","务必带 WHERE"],["删数据","`DELETE FROM 表 WHERE 条件`","务必带 WHERE"],["计数","`SELECT COUNT(*) FROM 表`","统计行数"],["求和/平均","`SELECT SUM(字段), AVG(字段) FROM 表`","聚合函数"],["最值","`SELECT MAX(字段), MIN(字段) FROM 表`","最大、最小值"],["分组","`SELECT 字段, COUNT(*) FROM 表 GROUP BY 字段`","分组后聚合"],["提交","`conn.commit()`","写入才真正落盘"],["回滚","`conn.rollback()`","撤销本次事务"]]}},{text:'Python 侧常用操作：`sqlite3.connect(":memory:")` 建临时库；`conn.cursor()` 拿游标；`cur.execute(sql, 参数元组)` 执行；`cur.fetchone()` 取一行，`cur.fetchall()` 取全部。'}]}}]},wh=[_h,xh],kh={id:"sp_stage1",title:"用 pandas 处理数据",icon:"table_chart",topics:[{id:"sp_what",title:"什么是爬虫和数据分析",stage:"爬虫和数据分析 > pandas 入门",summary:"爬虫负责从网上收集数据，数据分析负责把一堆数字变成结论。先看全貌再动手。",content:{overview:"「爬虫和数据分析」其实是两件事：爬虫（Web Spider）自动从网页上收集数据，数据分析（Data Analysis）把收集来的杂乱数据清洗、统计，最后变成能看懂的图表和结论。先建立整体认识，知道数据是怎么从网页变成结论的。",sections:[{heading:"数据分析的完整流程",text:`以全市 20 家奶茶店的价格排名为例：手动逐家打开网页记录价格耗时且容易出错，爬虫可以自动抓取价格表格；数据分析则对抓取到的价格排序、求平均、绘制柱状图，从而看出哪家最贵。

一条典型的数据分析链路是：
1. 获取数据：从网页抓取、从 CSV 文件读取，或直接录入。
2. 清洗数据：去掉缺失值、统一格式、修正错误。
3. 分析统计：排序、筛选、分组、求平均与汇总。
4. 可视化：用图表呈现结果。
本系列先学第 3 步——用 \`pandas\` 做统计，这也是最核心的部分。`,callouts:[{variant:"primary",label:"核心概念",content:"清洗往往占数据分析 60% 以上的时间，别只盯着统计和画图；数据不干净，结论就是错的。"}],table:{headers:["环节","做什么","常用工具"],rows:[["获取数据","从网页或文件拿到原始数据","requests、BeautifulSoup、`pandas.read_csv`"],["清洗数据","处理缺失、错误、格式不一的数据","pandas"],["统计分析","筛选、分组、聚合、排序","pandas、numpy"],["可视化","把数据画成图","matplotlib"]]}},{heading:"为什么用 pandas",text:"`pandas` 是 Python 做数据分析最常用的库，它把数据组织成类似 Excel 的表格（`DataFrame`），「按城市分组算平均」这类操作不需要手写多层循环。本应用内置了 `pandas`，可以直接在浏览器里运行。",code:`import pandas as pd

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
print("平均价格:", df["价格"].mean())`,takeaways:["爬虫自动从网页收集数据，数据分析把数据变成结论","分析流程：获取 → 清洗 → 统计 → 可视化","`pandas` 用 `DataFrame` 表格组织数据，比手写循环简洁得多","本应用内置 `pandas`，可以离线直接运行示例"],tips:["不要一上来就追求写爬虫，先把 `pandas` 统计练熟，哪怕数据是自己录入的也很有价值。","`pandas` 输出的表格默认带行号（最左侧的 0、1、2），那是索引，不是数据本身。"]}},{id:"sp_series",title:"Series：一维数据",stage:"爬虫和数据分析 > pandas 入门",summary:"`Series` 是带标签的一列数据，相当于 Excel 里的一列，能用平均值、求和等方法统计。",content:{overview:"`pandas` 有两个核心结构：`Series`（一列）和 `DataFrame`（一张表）。先从 `Series` 学起：它是一列带名称和索引的数据，结构类似 Excel 的单列，但自带统计方法。",sections:[{heading:"创建 Series",text:"Excel 里的一列「成绩」：88、92、75。`Series` 就是这一列，除了保存数值，还能直接计算平均分、最高分，或筛选大于 80 的值，不需要手写循环。\n\n用 `pd.Series(列表)` 创建一列数据，可用 name 参数给这一列起名。每个值左边会自动带上编号（索引），从 0 开始。",code:`import pandas as pd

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
print(data)`,callouts:[{variant:"secondary",label:"补充说明",content:"CSV 的分隔符不一定是逗号，TSV 用制表符、有的用分号；`read_csv` 有 `sep` 参数可指定。"}]},{heading:"从文本读取为 DataFrame",text:'`pandas` 通常用 `pd.read_csv("文件路径")` 读文件。在本应用的离线环境里，我们用 `pd.read_csv(pd.io.common.StringIO(文本))` 直接从字符串读，效果相同。',code:`import pandas as pd
from io import StringIO

csv_text = "姓名,年龄,成绩\\n小林,16,88\\n小陈,17,92\\n小王,16,75"
df = pd.read_csv(StringIO(csv_text))
print(df)
print("平均分:", df["成绩"].mean())`,notes:'真实项目里直接写 `pd.read_csv("data.csv")` 即可；`StringIO` 只是用来在演示里模拟一个内存中的 CSV 文件。',callouts:[{variant:"error",label:"常见错误",content:'读取中文 CSV 报错时加 `encoding="utf-8"` 或 "gbk"；Windows 下 Excel 导出的文件常是 GBK 编码。'}]}],codeExample:`import pandas as pd
from io import StringIO

csv_text = "城市,销售额\\n上海,300\\n北京,450\\n广州,260"
df = pd.read_csv(StringIO(csv_text))
print(df)
print("平均销售额:", df["销售额"].mean())`,takeaways:["CSV 是逗号分隔的纯文本表格，跨软件通用",'`pd.read_csv("文件")` 把 CSV 读成 `DataFrame`','`df.to_csv("文件")` 把表格存成 CSV',"演示环境用 `StringIO` 把字符串模拟成内存文件"],tips:["从网上下载的 CSV 常有表头缺失或编码问题，先用记事本打开看一眼内容。","真实读文件需要本机 Python 环境，本应用内演示用 `StringIO` 模拟。"]}}]},Th={id:"sp_stage2",title:"网络与网页基础",icon:"travel_explore",topics:[{id:"sp_http",title:"HTTP 请求与响应",stage:"爬虫和数据分析 > 网络与网页",summary:"浏览器和服务器之间一问一答：客户端发送请求，服务器返回响应。爬虫就是自动完成这件事。",content:{overview:"打开网页时，浏览器向服务器发送一个请求（Request），服务器处理后返回一个响应（Response）。爬虫的原理就在这个「一问一答」上：用程序代替浏览器自动发送请求、接收返回内容。",sections:[{heading:"请求里有什么",text:`HTTP 请求由请求方法、URL 和请求头等部分组成。

一个 HTTP 请求主要包含：
• 请求方法：GET（获取数据，最常见）、POST（提交数据）。
• 网址 URL：要访问哪个页面。
• 请求头（Headers）：声明客户端身份、可接受的响应格式等信息。
爬虫发出的请求和浏览器几乎一样，只是用代码自动完成。`,callouts:[{variant:"primary",label:"核心概念",content:"爬虫和浏览器发的是同一种请求，区别只在频率和目的；服务器分不清对方是人是程序，所以才需要反爬机制。"}],table:{headers:["组成部分","作用","示例"],rows:[["请求方法","告诉服务器要做什么","GET 获取页面，POST 提交表单"],["URL","要访问的地址","https://example.com/users"],["请求头","声明身份与格式","User-Agent 标识浏览器"],["响应状态码","表示成功与否","200 成功，404 页面不存在，403 被拒绝"]]}},{heading:"用字典模拟一次问答",text:"下面用 Python 字典模拟请求和响应，便于理解「一问一答」的过程。真实爬虫用 `requests` 库发送，需在本机 Python 环境安装后运行。",code:`# 模拟浏览器发出的请求
request = {
    "method": "GET",
    "url": "https://example.com/users",
    "headers": {"User-Agent": "Python-learning"}
}

# 服务器返回的响应
response = {
    "status_code": 200,
    "body": "用户名: 小林, 小陈, 小王"
}

print("请求方法:", request["method"])
print("响应状态:", response["status_code"])
print("响应内容:", response["body"])`,callouts:[{variant:"secondary",label:"补充说明",content:"真实响应远不止这两个字段，还含响应头、编码、cookies 等；`requests` 库把这些封装成 Response 对象方便访问。"}]},{heading:"常见状态码",text:`服务器返回的三位数字表示处理结果：
• 200：成功
• 404：要访问的页面不存在
• 403：没有权限（被网站拒绝）
• 500：服务器内部出错
爬虫遇到 403/404 就要处理，不能盲目继续抓。`,notes:"本应用内置的运行环境无法真正联网发请求，以上代码用字典模拟了请求与响应的结构。",callouts:[{variant:"error",label:"常见错误",content:"遇到 403 多半是被反爬识别，试试加 User-Agent 伪装成浏览器；遇到 404 说明网址或路径变了，别重试。"}]}],codeExample:`request = {"method": "GET", "url": "https://example.com/book/42"}
response = {"status_code": 200, "body": "《西游记》价格 45 元"}

print("访问:", request["url"])
print("状态:", response["status_code"])
print("内容:", response["body"])`,takeaways:["HTTP 是请求-响应模式：客户端发请求，服务器返回响应","请求含方法（`GET/POST`）、URL、请求头","响应含状态码和内容体","200 成功、404 页面不存在、403 无权限、500 服务器错误"],tips:["真实抓取要用 `requests` 库，需在本机 Python 环境安装（`pip install requests`）后运行。","写爬虫时先打印状态码，确认是 200 再解析内容。"]}},{id:"sp_html",title:"网页的 HTML 结构",stage:"爬虫和数据分析 > 网络与网页",summary:"网页内容写在 HTML 标签里，爬虫要做的就是从这些标签中把数据挑出来。",content:{overview:"浏览器显示的网页，本质是一份用 HTML 标签组织的纯文本。标题在 <h1> 标签里、表格在 <table> 里、链接在 <a> 里。爬虫的第二步，就是下载 HTML 后从中提取需要的数据。",sections:[{heading:"常用 HTML 标签",text:`HTML 用标签组织内容：标题在 <h1> 里、正文在 <p> 里、表格在 <table> 里。爬虫需要按标签定位并提取文字。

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
print(html)`,takeaways:["网页本质是 HTML 标签构成的纯文本","常见标签：h1 标题、p 段落、a 链接、`table/tr/td` 表格、li 列表项","爬虫下载 HTML 后要从中定位并提取目标数据","BeautifulSoup 是常用的 HTML 解析库（本机运行）"],tips:["在浏览器网页上右键选「查看网页源代码」就能看到原始 HTML。","不用背全部标签，认识高频的几个即可，解析时查文档。"]}},{id:"sp_requests",title:"用 requests 抓取网页",stage:"爬虫和数据分析 > 网络与网页",summary:"`requests` 是 Python 最常用的网页抓取库，三行代码就能拿到网页内容。需在本机 Python 环境运行。",content:{overview:"前面用字典模拟了请求，真实抓取要用 `requests` 库。它把发请求、收响应简化成几行代码。注意：`requests` 需要联网和本机 Python 环境，本应用内置的离线环境无法真正抓取，这里学习写法，到本机运行。",sections:[{heading:"基本用法",text:"`requests.get()` 向指定 URL 发送 GET 请求，并返回服务器响应。`resp.status_code` 是状态码，`resp.text` 是网页的 HTML 文本，之后可以交给 BeautifulSoup 解析。完整写法见下方代码块，需在本机且已安装 `requests` 的环境运行。",code:`# 以下代码需在本机 Python 环境（已 pip install requests）联网运行
# import requests
# resp = requests.get("https://example.com")
# print(resp.status_code)   # 200 表示成功
# print(resp.text[:200])    # 打印前 200 个字符看内容`,notes:"这整段代码被注释掉了，因为本应用内无法联网。在本机终端运行时，去掉每行开头的 # 即可。",callouts:[{variant:"error",label:"注意",content:'`resp.text` 的编码由 `requests` 自动猜测，中文网页可能乱码；遇到时手动设 `resp.encoding = "utf-8"` 再取 `text`。'}]},{heading:"常用参数",text:`实际抓取时常用：
• params：URL 后面的查询参数，如搜索关键词。
• headers：伪装请求头，带上浏览器标识。
• timeout：超时秒数，避免一直干等。
抓到内容后要判断状态码是 200 再继续。`,callouts:[{variant:"tertiary",label:"最佳实践",content:"不带 User-Agent 的请求很容易被拒，复制一段真实浏览器的 UA 字符串放进 headers 即可绕过基础反爬。"}],table:{headers:["操作","写法","作用"],rows:[["GET 请求","`requests.get(url)`","获取网页内容"],["带参数",'`requests.get(url, params={"q":"python"})`',"在 URL 后附加查询参数"],["请求头",'`requests.get(url, headers={"User-Agent":"..."})`',"标识客户端身份"],["超时","`requests.get(url, timeout=10)`","超过 10 秒报错，避免卡死"],["查看内容","`resp.text`","拿到 HTML 文本"],["JSON 接口","`resp.json()`","把返回的 JSON 转成字典"]]}}],codeExample:`# 本机运行示例：
# import requests
# resp = requests.get("https://example.com", timeout=10)
# print("状态码:", resp.status_code)
# print("内容长度:", len(resp.text))`,takeaways:["`requests.get(url)` 发送 GET 请求并拿回响应","`resp.status_code` 判断成功与否，`resp.text` 是 HTML 文本","`params/headers/timeout` 是常用参数","该库需 `pip install requests`，且必须联网，在本机环境运行"],tips:["本应用内置环境不能联网，真实抓取请在本机终端运行。","请求一定加 timeout，否则网络出问题时程序会无限等待。"]}},{id:"sp_parse",title:"从网页中提取数据",stage:"爬虫和数据分析 > 网络与网页",summary:"拿到 HTML 后用选择器定位标签、提取文字。理解思路即可，工具需本机安装。",content:{overview:"抓到网页 HTML 后，下一步是从一大堆标签里挑出想要的数据。手工用字符串查找很麻烦，常用 BeautifulSoup 这类库定位元素。下面学习提取的思路，代码需本机运行。",sections:[{heading:"提取思路",text:`面对一整页 HTML，提取数据通常分三步：定位目标标签、遍历标签取出文字、整理成结构化数据。

具体步骤：
1. 把 HTML 文本交给解析器（BeautifulSoup）。
2. 用选择器找到目标标签（如所有 <tr>）。
3. 遍历取出每个标签的文字，拼成列表或字典。`,code:`# 用纯字符串模拟「从 HTML 里提取数据」的思路
html = "<tr><td>苹果</td><td>5</td></tr><tr><td>香蕉</td><td>3</td></tr>"

# 按 </tr> 切分成每一行
rows = html.split("</tr>")
print("切出的行数:", len([r for r in rows if r.strip()]))

# 提取所有 <td> 之间的文字（示意）
import re
cells = re.findall(r"<td>(.*?)</td>", html)
print("单元格内容:", cells)`,callouts:[{variant:"primary",label:"核心概念",content:"提取三步走：解析 HTML → 定位目标标签 → 遍历取文字；换什么库思路都一样。"}]},{heading:"BeautifulSoup 写法（本机）",text:"真实项目用 BeautifulSoup 更简洁：把 HTML 交给解析器，再用 `find_all` 定位标签、取出文字。安装命令为 `pip install beautifulsoup4`，代码需在本机运行。",code:`from bs4 import BeautifulSoup

html = "<tr><td>苹果</td><td>5</td></tr><tr><td>香蕉</td><td>3</td></tr>"
soup = BeautifulSoup(html, "html.parser")
for tr in soup.find_all("tr"):
    print([td.text for td in tr.find_all("td")])`,notes:"上面的 `find_all` 思路和手动切字符串完全一致，只是库负责处理标签嵌套和异常情况。",callouts:[{variant:"tertiary",label:"小技巧",content:'按 `class` 定位用 `soup.find_all("div", class_="item")`；按 `id` 用 `soup.find(id="main")`，比纯标签名精准得多。'}]}],codeExample:`import re
html = "<li>铅笔</li><li>笔记本</li><li>钢笔</li>"
items = re.findall(r"<li>(.*?)</li>", html)
print("共", len(items), "项:")
for item in items:
    print(item)`,takeaways:["提取数据：解析 HTML → 定位目标标签 → 遍历取文字",'BeautifulSoup 的 `find_all("标签")` 找到所有指定标签',"每个标签的 `.text` 属性取出其中的纯文字","该库需本机安装，本应用内用 `re` 模块模拟思路"],tips:["正则 `re.findall` 适合简单提取；标签嵌套复杂时用 BeautifulSoup。","提取后的数据往往还要清洗：去空格、转数字、处理缺失。"]}},{id:"sp_ethics",title:"爬虫礼貌与合规",stage:"爬虫和数据分析 > 网络与网页",summary:"爬虫不能想抓就抓：要尊重网站负担、遵守规则，否则可能违法或被封。",content:{overview:"写爬虫不只是技术问题。请求太频繁会把对方服务器搞垮，抓取受保护的数据可能违法。下面讲爬虫的底线，做一个「有礼貌」的爬虫。",sections:[{heading:"几条基本底线",text:`抓取公开数据也需要遵守基本规则：控制速度、遵守网站约定、不碰隐私数据。

1. 控制频率：两次请求之间 sleep 一会儿，别并发几十个请求把服务器压垮。
2. 遵守 robots 协议：网站根目录的 \`robots.txt\` 会说明哪些路径不允许抓取。
3. 不碰隐私数据：个人手机号、身份证、住址等不能抓。
4. 不绕过登录和付费：需要登录或付费才能看的内容，不要用技术手段绕过。
5. 注明来源：公开发布抓取的数据时说明出处。`,callouts:[{variant:"error",label:"注意事项",content:"抓取个人手机号、身份证、住址等可能触犯《个人信息保护法》；即便数据公开可见，批量抓取个人信息仍属违法。"}],table:{headers:["做法","是否合适","原因"],rows:[["每秒请求一次并加间隔","合适","不给服务器造成压力"],["一秒发 100 个请求","不合适","可能压垮对方服务"],["抓取公开商品价格做分析","一般合适","公开信息、非个人隐私"],["抓取用户手机号通讯录","违法","侵犯个人信息"],["绕过付费墙看文章","不合适","违反服务条款"]]}}],codeExample:`import time

# 礼貌爬虫的节奏：抓一个停一下
urls = ["页面A", "页面B", "页面C"]
for u in urls:
    print("正在抓取:", u)
    time.sleep(1)   # 每次请求后等 1 秒，减轻服务器压力
print("抓取完成，共", len(urls), "页")`,takeaways:["控制请求频率，两次之间加延时，别压垮服务器","遵守网站 `robots.txt` 的抓取约定","不抓取个人隐私数据，不绕过登录和付费墙","公开发布数据时注明来源"],tips:["`time.sleep(1)` 是最简单的礼貌做法，实际可根据网站承受力调整。","拿不准能不能抓时，优先看网站的服务条款和 `robots.txt`。"]}}]},Eh=[kh,Th],Ih={id:"web_stage1",title:"Web 与 HTTP 基础",icon:"language",topics:[{id:"web_what",title:"什么是 Web",stage:"Web > Web 基础",summary:"Web 就是浏览器和服务器之间通过 HTTP 交换数据的系统，理解一次访问发生了什么。",content:{overview:"浏览器是客户端，服务器存着网页和数据，两者通过 HTTP 协议一问一答。先建立整体图景，后面写后端、调接口会更容易理解。",sections:[{heading:"客户端与服务器",text:`浏览器每次打开网页都要向服务器请求内容，服务器只负责把数据发回来。

Web 的两端：
• 客户端（Client）：浏览器、手机 App，负责发起请求、展示界面。
• 服务器（Server）：24 小时在线的计算机，存着网页和数据，负责响应请求。
两端通过 HTTP（超文本传输协议）通信，约定好用什么格式发请求、怎么回响应。`,callouts:[{variant:"primary",label:"核心概念",content:"Web 的本质是请求-响应循环：客户端主动发起，服务器被动响应，角色不能互换。"}],table:{headers:["角色","角色名","做什么"],rows:[["浏览器 / App","客户端","发请求、渲染界面、接收数据"],["远方服务器","服务端","存数据、处理业务、返回结果"],["HTTP","通信协议","规定请求和响应的格式"]]}},{heading:"一次访问发生了什么",text:`在地址栏输入网址回车后：
1. 浏览器把网址翻译成服务器地址。
2. 向服务器发出 HTTP 请求。
3. 服务器找到对应资源，返回响应（网页 HTML 或数据）。
4. 浏览器把 HTML 渲染成页面。
后面学的「接口」就是服务器返回结构化数据（而非整页 HTML）给程序用。`,code:`# 用字典模拟一次浏览器与服务器的对话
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
• \`?id=1&sort=name\`：查询参数，传给服务器的附加条件。`,callouts:[{variant:"error",label:"注意",content:"http 是明文传输，密码等敏感数据会暴露在网络上；https 才是加密传输，生产环境一律用 https。"}],table:{headers:["部分","示例","含义"],rows:[["协议","https://","数据传输方式，https 加密"],["域名","`example.com`","服务器地址"],["路径","/users","请求哪个资源"],["查询参数","?id=1&sort=name","附加条件，键值对用 & 连接"]]}},{heading:"拆解一个 URL",text:"Python 标准库 `urllib.parse` 能自动拆解 URL。下面这段代码离线运行，把一个 URL 拆成各部分。",code:`from urllib.parse import urlparse, parse_qs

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
• 5xx：服务器错误，问题出在服务器端（500 内部错误）。`,callouts:[{variant:"primary",label:"重点",content:"拿到响应先看状态码：2xx 才能解析数据，4xx 查自己的请求，5xx 等对方修复。"},{variant:"error",label:"注意事项",content:"别一遇到非 200 就抛异常，3xx 重定向、304 缓存命中都是正常情况。"}],table:{headers:["状态码","含义","常见原因"],rows:[["200 OK","成功","正常返回内容"],["301/302","永久/临时跳转","网址换了"],["400 Bad Request","请求格式错误","参数写错"],["403 Forbidden","拒绝访问","没有权限"],["404 Not Found","资源不存在","网址路径错了"],["500 Internal Error","服务器内部错误","服务端代码出错"],["503","服务暂不可用","服务器忙或维护中"]]}}],codeExample:`# 模拟根据状态码给出提示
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
• Authorization：登录凭证（令牌），证明已登录。`,callouts:[{variant:"error",label:"常见错误",content:"令牌、API Key 等凭证绝不能硬编码进代码或提交到 Git，应放环境变量或配置文件。"}],table:{headers:["请求头","作用","示例值"],rows:[["User-Agent","标识客户端","Mozilla/5.0 (浏览器)"],["Content-Type","发送数据格式","application/json"],["Accept","期望返回格式","application/json"],["Authorization","登录凭证","Bearer 令牌字符串"]]}},{heading:"用字典表示请求头",text:"在 Python 里，请求头就是一个字典。下面模拟一个带登录凭证的请求头。",code:`headers = {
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
• HTTP 方法表示操作：GET 查、POST 增、PUT 改、DELETE 删。`,callouts:[{variant:"primary",label:"核心概念",content:"REST 的精髓是「动词+名词」：方法（`GET/POST`…）是动词，URL（/users/1）是名词，两者组合表达操作意图。"}],table:{headers:["请求","操作","含义"],rows:[["GET /users","查询","获取用户列表"],["GET /users/1","查询","获取 1 号用户"],["POST /users","新增","创建一个用户"],["PUT /users/1","修改","更新 1 号用户"],["DELETE /users/1","删除","删除 1 号用户"]]}}],codeExample:`# 模拟一个 REST 风格的接口请求
endpoint = "/users/1"
method = "GET"
print(f"请求 {method} {endpoint} → 返回该用户的 JSON 数据")`,takeaways:["API 是服务器开放给程序调用的接口，返回 JSON","REST 用 URL 表示资源（/users/1）","用 HTTP 方法表示操作：GET 查、POST 增、PUT 改、DELETE 删","看懂这套约定就能读懂大多数 API 文档"],tips:["实际调用 API 需要联网和 `requests` 库，在本机 Python 环境运行。","接口文档通常列出每个端点的 URL、方法、参数和返回示例。"]}}]},Sh={id:"web_stage2",title:"调用接口与数据",icon:"data_object",topics:[{id:"web_json_module",title:"json 编解码",stage:"Web > 处理 Web 数据",summary:"`json` 模块把 JSON 文本转成 Python 字典，也能把字典转回 JSON，是处理接口数据的必备工具。",content:{overview:"上一课知道 JSON 长什么样了，但 Python 不能直接用字符串。标准库 `json` 负责两件事：把 JSON 文本解析成 Python 字典（`loads`），把 Python 字典转成 JSON 文本（`dumps`）。处理 Web 数据几乎离不开它。",sections:[{heading:"解析 JSON：json.loads",text:"`json.loads` 把 JSON 文本解析为 Python 字典或列表，`json.dumps` 把 Python 对象编码为 JSON 文本。\n\n`json.loads(字符串)` 返回字典或列表，之后按普通容器的方式取值。",code:`import json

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
    print(b["title"], b["price"])`,takeaways:["嵌套 JSON 通过连续的 [键] 和 [下标] 逐层取值","列表元素是字典时用 `for` 循环遍历","先 `print` 整个数据看清结构，再按路径取值","这是处理真实接口返回数据的日常操作"],tips:["取嵌套值时报 `KeyError`，多半是路径写错了，先 `print` 中间层确认。",'不确定某个键是否存在时，用 `d.get("键", 默认值)` 避免报错。']}},{id:"web_api_call",title:"调用 API 取数据",stage:"Web > 处理 Web 数据",summary:"把请求和解析串起来：发 GET 请求拿到 JSON，用 `json` 解析后取值。需本机联网运行。",content:{overview:"前面分别学了请求、状态码、JSON 解析。现在把它们串成完整流程：用 `requests` 发请求，判断状态码，再用 `json` 解析返回数据。注意这需要联网和本机 Python 环境。",sections:[{heading:"完整调用流程（本机运行）",text:"一次完整的 API 调用包含四步：发送请求、检查状态码、解析响应体、按键取值。\n\n1. `requests.get(URL, timeout=10)` 发请求。\n2. 判断 `resp.status_code == 200`。\n3. 用 `resp.json()` 把返回体解析成字典。\n4. 按键取出需要的数据。\n下面是伪代码示意，需本机去掉注释运行。",code:`# 本机 Python 环境（pip install requests）联网运行：
# import requests
# resp = requests.get("https://api.example.com/users", timeout=10)
# if resp.status_code == 200:
#     data = resp.json()          # 等价于 json.loads(resp.text)
#     print(data["users"][0]["name"])`,callouts:[{variant:"error",label:"注意",content:"网络请求必须加 timeout 参数，否则服务器无响应时程序会无限阻塞，不会自己退出。"}]},{heading:"用模拟数据走通流程",text:"在本应用离线环境里，我们用一个模拟的返回 JSON 走通「解析 → 取值」这后半段，真实联网部分到本机再做。",code:`import json

# 模拟服务器返回的 JSON 文本
mock_response_text = '{"code": 0, "data": {"city": "上海", "aqi": 42}}'

resp = {"status_code": 200, "text": mock_response_text}
if resp["status_code"] == 200:
    data = json.loads(resp["text"])
    print("城市:", data["data"]["city"])
    print("空气质量指数:", data["data"]["aqi"])`,callouts:[{variant:"secondary",label:"补充说明",content:"很多接口返回外层套一层 `{code, data}` 结构，真正的数据在 data 字段里，取值时别漏了这一层。"}]}],codeExample:`import json

mock = {"status_code": 200, "text": '{"temp": 26, "weather": "晴"}'}
if mock["status_code"] == 200:
    d = json.loads(mock["text"])
    print("气温:", d["temp"])
    print("天气:", d["weather"])`,takeaways:["调用 API 四步：发请求、判断状态码、解析 JSON、取值","`resp.json()` 把返回体直接解析成字典","必须先判断状态码是 200 再解析","真实联网调用需 `requests` 库和本机环境"],tips:["`resp.json()` 比手写 `json.loads(resp.text)` 更方便。","网络请求一定加 timeout，避免程序无限等待。"]}},{id:"web_post",title:"POST 提交数据",stage:"Web > 处理 Web 数据",summary:"GET 是取数据，POST 是把数据提交给服务器，比如登录、提交表单。",content:{overview:"前面都是 GET 请求（拿数据）。还有一种 POST 请求，用来把数据交给服务器：登录账号、发表留言、提交订单。它把数据放在请求体里，而不是 URL 上。",sections:[{heading:"GET 与 POST 的区别",text:`GET 用于读取数据，参数放在 URL 里；POST 用于提交数据，内容放在请求体里。登录、发帖、下单都用 POST。

• GET：数据放在 URL 参数里，用于查询，参数会显示在地址栏。
• POST：数据放在请求体里，用于提交，适合敏感或大量数据。`,callouts:[{variant:"primary",label:"重点",content:"选择依据：取数据用 GET，提交/修改数据用 POST；密码、令牌等敏感信息绝不要放 GET 的 URL 参数里。"}],table:{headers:["对比项","GET","POST"],rows:[["数据位置","URL 参数 ?id=1","请求体"],["用途","查询获取","提交新增"],["是否敏感","参数可见","密码等不适合放 URL"],["典型场景","浏览列表","登录、发帖、下单"]]}},{heading:"模拟一次 POST",text:"`requests` 用 `requests.post(url, json=字典)` 提交 JSON 数据。下面在离线环境里用字典模拟提交内容和响应。",code:`import json

# 模拟要提交的数据（如登录表单）
payload = {"username": "xiaolin", "password": "secret123"}
print("提交的账号:", payload["username"])

# 模拟服务器返回
resp_text = '{"token": "abc-123", "success": true}'
result = json.loads(resp_text)
print("登录成功:", result["success"])
print("获得令牌:", result["token"])`,notes:"真实的 POST 需本机联网：`requests.post(url, json=payload)`。密码这类敏感数据绝不能放在 GET 的 URL 参数里。",callouts:[{variant:"tertiary",label:"小技巧",content:"用 `json=payload` 参数提交时，`requests` 会自动设置 Content-Type 并序列化，比手写 `data=json.dumps(payload)` 更省事。"}]}],codeExample:`import json

payload = {"title": "第一篇笔记", "content": "学习 Web 真有趣"}
resp_text = '{"id": 101, "ok": true}'
result = json.loads(resp_text)
print("发布成功:", result["ok"])
print("新笔记编号:", result["id"])`,takeaways:["GET 用于查询，POST 用于提交数据","POST 数据放在请求体，不在 URL 上","登录、发帖、下单都用 POST","`requests.post(url, json=字典)` 提交 JSON 数据"],tips:["密码、身份证等敏感信息绝不要放在 URL 参数里。","本机真实调用时，Content-Type 会自动设为 application/json。"]}},{id:"web_reference",title:"HTTP 速查表",stage:"Web > 处理 Web 数据 > 速查",kind:"reference",summary:"把 HTTP 方法、状态码、请求头和 JSON 操作整理成一张表，写 Web 代码时查阅。",content:{overview:"这一页是查阅手册，把 Web 基础里出现过的方法、状态码、请求头和 Python `json` 操作汇总成表，写代码忘了就来翻。",sections:[{text:"REST 常用 HTTP 方法：",callouts:[{variant:"tertiary",label:"小技巧",content:"PUT 是整体替换，PATCH 是部分更新；实际接口里 PATCH 比 PUT 更常见，注意区分。"}],table:{headers:["方法","操作","示例"],rows:[["GET","查询资源","GET /users 获取用户列表"],["POST","新建资源","POST /users 创建用户"],["PUT","更新资源","PUT /users/1 更新 1 号用户"],["DELETE","删除资源","DELETE /users/1 删除 1 号用户"]]}},{text:"常见状态码：",table:{headers:["状态码","含义"],rows:[["200","成功"],["301/302","重定向跳转"],["400","请求参数错误"],["403","无权限"],["404","资源不存在"],["500","服务器内部错误"],["503","服务暂不可用"]]}},{text:"Python `json` 模块常用操作：",callouts:[{variant:"tertiary",label:"小技巧",content:"`loads/dumps` 处理字符串，`load/dump` 处理文件对象；带 s 的版本多一步字符串转换。"}],table:{headers:["操作","写法","作用"],rows:[["解析 JSON","`json.loads(字符串)`","JSON 文本 → Python 字典"],["生成 JSON","`json.dumps(对象, ensure_ascii=False)`","字典 → JSON 文本"],["美化输出","`json.dumps(d, indent=2)`","带缩进的易读格式"],["请求解析","`resp.json()`","requests 响应直接转字典"]]}}]}}]},Ph=[Ih,Sh],Ch={id:"auto_stage1",title:"文件与文件夹",icon:"folder",topics:[{id:"auto_what",title:"什么是自动化",stage:"自动化 > 文件与文件夹",summary:"自动化让程序完成重复、有规律的工作：批量改名、整理文件、定时汇总。",content:{overview:"下载文件夹里堆了几百张图，手动逐张改名耗时；每天下班前还要把日报汇总成一张表。这类重复、有规律的工作，可以写一次脚本交给电脑完成。",sections:[{heading:"自动化适合做什么",text:`自动化适合处理重复、规则明确、数量多的任务。脚本按固定流程批量处理文件和数据，不需要人工逐项操作。

典型场景包括：
• 批量重命名文件、整理到不同文件夹。
• 批量读取几十个 \`Excel/CSV\` 并汇总。
• 定时备份、定时生成报表。
• 把重复的键盘鼠标操作写成脚本。`,table:{headers:["任务","手工耗时","脚本一次写好后"],rows:[["给 200 张照片按日期改名","约 1 小时","几秒"],["汇总 30 个日报为一个表","约 40 分钟","几秒"],["每天备份指定文件夹","每天手动复制","定时自动完成"]]},callouts:[{variant:"primary",label:"核心概念",content:"判断是否适合自动化看三点：重复做、规则明确、数量大。只做一两次的事手动反而更快，不必强行写脚本。"}]}],codeExample:`# 演示自动化思路：批量给一组文件名加序号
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
print("类型:", p.suffix)`,takeaways:["`pathlib.Path` 是处理文件路径的现代方式","用 / 运算符拼接路径，自动适配操作系统","`.name` 文件名、`.stem` 不含后缀名、`.suffix` 扩展名、`.parent` 父目录","比手写字符串拼接更可靠"],tips:["新项目优先用 `pathlib` 而不是 `os.path`。","路径里不要手写硬编码的斜杠，交给 / 运算符。"]}},{id:"auto_listdir",title:"列出文件夹内容",stage:"自动化 > 文件与文件夹",summary:"用 `iterdir` 遍历文件夹，区分文件和子文件夹，是批量处理的第一步。",content:{overview:"要批量处理文件，先得能列出文件夹里有什么。`pathlib` 的 `iterdir()` 能遍历文件夹下的每一项，并用 `is_file()` / `is_dir()` 判断它是文件还是文件夹。",sections:[{heading:"遍历一个文件夹",text:'遍历目录时，需要判断每一项是文件还是文件夹，再决定处理方式。\n\n这里用模拟的文件名列表演示「遍历 + 判断」的思路，真实项目里换成 `Path("某目录").iterdir()` 即可。',code:`from pathlib import Path

# 用一个目录名构造路径（演示用，不要求真实存在）
folder = Path("documents")
print("要查看的文件夹:", folder)
print("文件夹名:", folder.name)`,callouts:[{variant:"tertiary",label:"小技巧",content:"真实目录遍历前先 `print` 每一项确认内容，避免因隐藏文件或子目录导致处理逻辑出错。"}]},{heading:"筛选特定类型文件",text:'`Path.glob("*.后缀")` 能按扩展名筛选文件，比如只找 `.txt` 文件。这里用列表模拟筛选结果。',code:`files = ["note.txt", "photo.jpg", "data.txt", "song.mp3"]
text_files = [f for f in files if f.endswith(".txt")]
print("文本文件:")
for f in text_files:
    print(" ", f)`,callouts:[{variant:"primary",label:"核心概念",content:'`Path.glob("*.txt")` 按扩展名筛选文件，递归匹配用 `"**/*.txt"`，比手动 `endswith` 更灵活且能跨子目录查找。'}]}],codeExample:`files = ["报告.pdf", "笔记.txt", "图片.png", "账单.txt"]
print("TXT 文件:")
for f in files:
    if f.endswith(".txt"):
        print(" ", f)`,takeaways:["`Path.iterdir()` 遍历文件夹下每一项","`is_file()` 和 `is_dir()` 区分文件与文件夹",'`glob("*.后缀")` 按扩展名批量筛选',"这是批量整理文件的第一步"],tips:["真实目录遍历时先 `print` 一遍确认内容，再写处理逻辑。",'`endswith(".txt")` 是最简单的按后缀筛选方法。']}},{id:"auto_rename",title:"批量重命名",stage:"自动化 > 文件与文件夹",summary:"遍历文件后按规则改名，是自动化最经典的用途。先在副本上试。",content:{overview:"「把这 200 张照片按日期改名」是自动化最常见的需求。思路是：遍历每个文件、按规则生成新名字、用 rename 改名。这一课用模拟列表演示改名规则。",sections:[{heading:"生成新文件名",text:"批量改名先按规则生成新文件名，再调用 rename 替换旧名。\n\n常见规则：加序号、统一前缀、改后缀。用 `enumerate` 给文件加两位序号。",code:`files = ["首页.jpg", "详情.jpg", "支付.jpg"]
renamed = []
for i, name in enumerate(files, start=1):
    stem = name.split(".")[0]   # 去掉后缀
    renamed.append(f"page_{i:02d}_{stem}.jpg")

for old, new in zip(files, renamed):
    print(f"{old}  →  {new}")`,callouts:[{variant:"tertiary",label:"小技巧",content:"`enumerate(files, start=1)` 的 `start` 控制起始序号，格式 `{i:02d}` 补零让文件名长度一致，排序时不会乱序。"}]},{heading:"真实重命名",text:'真实项目里用 `Path.rename()`：\n`p = Path("旧名.txt")`\n`p.rename("新名.txt")`\n注意：第一次务必在文件副本上试运行，确认新名字正确再批量执行，避免改错。',notes:"rename 会真的改动硬盘上的文件名，不可逆。先 `print` 对比新旧名字，确认无误再执行。",callouts:[{variant:"error",label:"注意事项",content:"rename 直接改动硬盘且不可逆，务必先在副本目录上试运行，确认新名字正确后再对真实文件批量执行。"}]}],codeExample:`files = ["草稿.txt", "终稿.txt", "备份.txt"]
for i, name in enumerate(files, start=1):
    print(f"第{i}版_{name}")`,takeaways:["批量改名三步：遍历、生成新名、rename","`enumerate(files, start=1)` 适合加序号","`Path.rename(新名)` 执行真实改名","第一次一定在副本上试，避免改错真实文件"],tips:["先 `print(old → new)` 预览，不要直接 rename。","改名前可先复制一份目录做试验田。"]}},{id:"auto_readwrite",title:"读写文本文件",stage:"自动化 > 文件与文件夹",summary:"`open` 函数打开文件，`read` 读取、`write` 写入，`with` 语句自动关闭文件。",content:{overview:"自动化经常要读写文本：把数据存成 `.txt`、把日志写进文件。Python 用 `open()` 打开文件，配合 `with` 语句用完自动关闭，是最基础的文件操作。",sections:[{heading:"写入文件",text:'`with` 语句保证文件在读写完成后自动关闭，不需要手动调用 `close()`。读用 `read()`，写用 `write()`。\n\n`open("文件名", "w", encoding="utf-8")` 以写入模式打开，`write()` 写入内容。\n务必指定 `encoding="utf-8"`，避免中文乱码。',code:`content = "第一行笔记\\n第二行笔记"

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
    print(f.read())`,takeaways:["`open()` 打开文件，`with` 语句用完自动关闭",'"w" 写入（覆盖）、"r" 读取、"a" 追加','读写中文文件必须指定 `encoding="utf-8"`',"`write()` 写入字符串，`read()` 读取全部内容"],tips:['永远显式写 `encoding="utf-8"`，否则 Windows 默认编码可能乱码。','"w" 模式会覆盖原文件，追加内容用 "a"。']}},{id:"auto_csv",title:"批量处理 CSV",stage:"自动化 > 文件与文件夹",summary:"多个 CSV 报表可以用 `pandas` 批量读取、合并、汇总，是自动化数据分析的常见动作。",content:{overview:"公司里每周都会导出一堆 CSV 报表，手动复制粘贴汇总很痛苦。`pandas` 能批量读取多个 CSV、合并成一张大表、再做统计。这一课练习这个典型流程。",sections:[{heading:"读取并合并多个 CSV",text:'多个结构相同的 CSV 可以用 `pandas` 读取后合并，再统一统计。\n\n在离线演示里用 `StringIO` 模拟两个 CSV 文本，分别读成 `DataFrame` 后用 `pd.concat` 合并。真实项目里换成 `pd.read_csv("文件路径")`。',code:`import pandas as pd
from io import StringIO

week1 = "城市,销售额\\n上海,300\\n北京,200"
week2 = "城市,销售额\\n上海,500\\n北京,400"

df1 = pd.read_csv(StringIO(week1))
df2 = pd.read_csv(StringIO(week2))
all_data = pd.concat([df1, df2], ignore_index=True)

print("合并后总行数:", len(all_data))
print("总销售额:", all_data["销售额"].sum())`,callouts:[{variant:"tertiary",label:"小技巧",content:"`pd.concat` 时加 `ignore_index=True` 让合并后行号重新连续，避免出现重复索引影响后续按位置定位。"}]},{heading:"按城市汇总",text:"合并后用 `groupby` 按城市汇总，就得到每个城市两周的总业绩。",code:`import pandas as pd
from io import StringIO

week1 = "城市,销售额\\n上海,300\\n北京,200"
week2 = "城市,销售额\\n上海,500\\n北京,400"
df = pd.concat([pd.read_csv(StringIO(week1)), pd.read_csv(StringIO(week2))])

print("各城市总销售额:")
print(df.groupby("城市")["销售额"].sum())`,callouts:[{variant:"primary",label:"核心概念",content:"`groupby` 是分组汇总的核心：先按某列分组，再对每组应用聚合函数（`sum/mean/count`），类似 Excel 的数据透视表。"}]}],codeExample:`import pandas as pd
from io import StringIO

a = "商品,数量\\n笔,10\\n本,5"
b = "商品,数量\\n笔,7\\n本,9"
df = pd.concat([pd.read_csv(StringIO(a)), pd.read_csv(StringIO(b))])
print("总销量:", df["数量"].sum())`,takeaways:["`pd.concat([df1, df2])` 合并多张表","批量报表读取后先合并再 `groupby` 汇总","离线演示用 `StringIO` 模拟文件",'真实项目换成 `pd.read_csv("文件路径")`'],tips:["合并时 `ignore_index=True` 让行号重新连续。","文件很多时用 `glob` 找出所有 CSV 路径再循环读取。"]}}]},$h={id:"auto_stage2",title:"定时与任务自动化",icon:"schedule",topics:[{id:"auto_datetime",title:"时间计算与定时",stage:"自动化 > 定时任务",summary:"`datetime` 获取当前时间，`timedelta` 做时间推算，是定时脚本的基础。",content:{overview:"自动化脚本经常要和时间打交道：今天日期是多少、七天后是几号、程序运行了多久。标准库 `datetime` 提供日期时间的表示和计算，是定时任务的基础。",sections:[{heading:"获取当前日期",text:"`datetime` 可以获取当前日期，也能通过 `timedelta` 推算未来或过去的日期。\n\n`datetime.date.today()` 拿到今天的日期；`datetime.datetime.now()` 拿到日期加时间。注意：真实运行时的当前时间取决于系统，示例里为了输出确定，直接用固定日期演示。",code:`from datetime import date, timedelta

today = date(2026, 9, 26)
print("今天:", today)
print("7 天后:", today + timedelta(days=7))
print("3 天前:", today - timedelta(days=3))`,callouts:[{variant:"tertiary",label:"小技巧",content:'`strftime("%Y-%m-%d")` 把日期转成字符串，常用于生成带日期的文件名，如 `backup_2026-09-26.zip`。'}]},{heading:"timedelta 时间推算",text:"`timedelta(days=n)` 表示一段时间，和日期相加减就能推算未来或过去的日期。",code:`from datetime import date, timedelta

today = date(2026, 9, 26)
for i in range(5):
    day = today + timedelta(days=i)
    print(f"第{i+1}天: {day.strftime('%Y-%m-%d')}")`,callouts:[{variant:"error",label:"常见错误",content:"`timedelta` 只能和 `date/datetime` 对象相加减，不能直接和字符串日期运算，需先用 `strptime` 把字符串转成日期。"}]}],codeExample:`from datetime import date, timedelta

d = date(2026, 1, 1)
print("一个月后约:", d + timedelta(days=30))
print("格式化:", d.strftime("%Y 年 %m 月 %d 日"))`,takeaways:["`datetime.date.today()` 获取当前日期","`timedelta(days=n)` 表示时间差，可与日期加减",'`strftime("%Y-%m-%d")` 把日期格式化为字符串',"定时脚本常用它生成带日期的文件名"],tips:["示例为输出确定用了固定日期；真实脚本用 `date.today()`。","定时备份可把日期拼进文件名，如 `backup_2026-09-26.zip`。"]}},{id:"auto_shutil",title:"文件复制与移动",stage:"自动化 > 定时任务",summary:"`shutil` 模块提供复制、移动、打包文件的高级操作，备份脚本常用。",content:{overview:"`os` 负责路径，而真正「复制文件、移动文件夹、打包压缩」要靠 `shutil`（shell 工具）。它是写备份脚本的核心模块：一行代码就能复制或打包整个目录。",sections:[{heading:"常用操作",text:'`shutil` 提供文件和目录级的复制、移动与打包操作。\n\n• `shutil.copy(源, 目标)`：复制单个文件。\n• `shutil.move(源, 目标)`：移动或重命名。\n• `shutil.make_archive(名字, "zip", 目录)`：把目录打包成 `zip`。\n本节的备份逻辑用字符串演示，真实操作需在本机指定路径。',code:`import shutil

# 演示备份思路：把源目录打包成 zip
# shutil.make_archive("backup_2026", "zip", root_dir="documents")
print("备份动作：把 documents 目录打包成 backup_2026.zip")
print("源: documents/  →  产物: backup_2026.zip")`,notes:"真实的复制、打包会操作硬盘文件，需在本机 Python 环境指定真实路径运行，本应用内仅演示写法。",callouts:[{variant:"error",label:"注意事项",content:"`shutil.move` 到的目标路径若已有同名文件会被覆盖，移动前先确认目标无重名，避免误删原有文件。"}]}],codeExample:`import shutil

print("备份流程:")
print("1. 复制源文件到备份目录")
print("2. 把目录打包成带日期的 zip")`,takeaways:["`shutil.copy` 复制单个文件","`shutil.move` 移动或重命名","`shutil.make_archive` 把目录打包成 `zip`","备份脚本常用它完成复制与打包"],tips:["打包压缩是定时备份的常见产物。","真实文件操作在本机环境运行，指定真实路径。"]}},{id:"auto_logging",title:"记录日志",stage:"自动化 > 定时任务",summary:"脚本跑完后要留下记录，`logging` 模块能把运行时间和信息写进日志文件。",content:{overview:"自动化脚本常在后台无人值守地跑，出问题时只能靠日志还原现场：程序运行时把关键信息记下来。标准库 `logging` 能自动加上时间戳写进文件。",sections:[{heading:"用 print 还是 logging",text:"日志记录程序运行过程：什么时间执行了哪一步、在哪里出错，事后可以据此排查。\n\n简单脚本用 `print` 就够；需要长期后台运行时用 `logging`，它会自动记录时间、支持分级和写入文件。",code:`import logging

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
logging.info("汇总完成，共 12 行数据")`,takeaways:["`logging` 把运行信息带时间写下来，便于事后排查","级别：DEBUG < INFO < WARNING < ERROR","basicConfig 设置级别和格式","后台无人值守脚本应写日志"],tips:["简单临时脚本用 `print` 即可，不必强行上 `logging`。","真实项目里用 FileHandler 把日志同时写进文件。"]}},{id:"auto_summary",title:"一个自动汇总脚本",stage:"自动化 > 定时任务",summary:"把前面学的组合起来：读数据、统计、打印结果，就是一个实用的自动化脚本。",content:{overview:"这一课把文件操作、`pandas` 统计、日志串成一个完整的小脚本：自动汇总一组销售数据并打印结果。按同样的结构替换数据源，即可改造成实际工具。",sections:[{heading:"完整脚本示例",text:"这个脚本完成三件事：构造数据、按城市分组汇总、打印结果和日志。它不依赖外部文件，离线可运行。",code:`import logging
import pandas as pd
from io import StringIO

logging.basicConfig(level=logging.INFO, format="%(message)s")

csv_text = "城市,销售额\\n上海,300\\n上海,500\\n北京,200\\n北京,400"
df = pd.read_csv(StringIO(csv_text))

logging.info("开始汇总，共 %d 条记录", len(df))
summary = df.groupby("城市")["销售额"].sum()
for city, amount in summary.items():
    print(f"{city}: {amount}")
logging.info("汇总完成")`,callouts:[{variant:"primary",label:"核心概念",content:"实用自动化脚本常是三段式：读取数据 → 统计处理 → 输出结果。把每步封装成函数，便于复用和单独测试。"}]},{heading:"怎么改成自己的脚本",text:'改造思路：\n1. 把 `csv_text` 换成实际数据文件（`pd.read_csv("data.csv")`）。\n2. 把 `groupby` 的列换成需要统计的维度。\n3. 把结果用 `to_csv` 保存，或用 `logging` 记录。\n改完就是一个真实可用的自动化报表脚本。',notes:"真实脚本里数据来自文件，这里用 `StringIO` 模拟，方便离线演示完整流程。",callouts:[{variant:"tertiary",label:"小技巧",content:"改造时先用自己的小数据文件替换 `StringIO` 模拟数据，跑通后再接真实大文件，逐步替换降低排错难度。"}]}],codeExample:`import pandas as pd
from io import StringIO

csv_text = "商品,数量\\n笔,10\\n笔,7\\n本,5\\n本,9"
df = pd.read_csv(StringIO(csv_text))
print("各商品总销量:")
print(df.groupby("商品")["数量"].sum())`,takeaways:["完整自动化脚本：读取 → 统计 → 输出","可把示例改成读取自己的 CSV 文件","`groupby` 按维度汇总，再打印或保存","配 `logging` 记录运行过程，便于排查"],tips:["替换数据源和统计维度后，即可得到可用的自动化报表脚本。","先在小数据上跑通，再接到真实文件上。"]}},{id:"auto_reference",title:"自动化常用操作速查",stage:"自动化 > 定时任务 > 速查",kind:"reference",summary:"把 `pathlib`、文件读写、`shutil`、`datetime`、`logging` 的常用操作列成表备查。",content:{overview:"这一页是查阅手册，把自动化系列用到的模块和常用操作整理成表，写脚本时忘了语法直接来查。",sections:[{text:"路径与文件遍历：",table:{headers:["操作","写法","作用"],rows:[["拼接路径",'`Path("a")` / "b.txt"',"用 / 拼接路径，自动适配系统"],["文件名","`p.name` / `p.stem` / `p.suffix`","完整名 / 不含后缀 / 扩展名"],["父目录","`p.parent`","所在文件夹"],["遍历目录",'`Path("dir").iterdir()`',"列出文件夹下每一项"],["按后缀筛选",'`p.glob("*.txt")`',"找出所有 txt 文件"]]}},{text:"文件读写与系统操作：",table:{headers:["操作","写法","作用"],rows:[["写文件",'`open(f, "w", encoding="utf-8")`',"覆盖写入文本"],["读文件",'`open(f, "r", encoding="utf-8")`',"读取文本"],["追加",'`open(f, "a", encoding="utf-8")`',"在末尾追加"],["复制文件","`shutil.copy(源, 目标)`","复制单个文件"],["移动文件","`shutil.move(源, 目标)`","移动或重命名"],["打包",'`shutil.make_archive(名, "zip", 目录)`',"目录打成 zip"]]}},{text:"时间与日志：",table:{headers:["操作","写法","作用"],rows:[["今天日期","`date.today()`","获取当前日期"],["时间差","`timedelta(days=7)`","表示 7 天，可加减"],["格式化",'`d.strftime("%Y-%m-%d")`',"日期转字符串"],["记日志",'`logging.info("...")`',"记录普通信息"],["日志配置","`logging.basicConfig(level=...)`","设置输出级别与格式"]]}}]}}]},qh=[Ch,$h],Rh=fh,Lh=[{id:"python",title:"Python教程",icon:"code",summary:"Python 从零到进阶：语法、容器、控制流、函数与对象、标准库、数据可视化。",stages:Rh},{id:"reference",title:"Python 参考手册",icon:"menu_book",summary:"写法速查：关键字、内建函数与异常、容器方法、标准库 API、命令行工具，按用途分类随查随用。",stages:bh},{id:"database",title:"数据库",icon:"database",summary:"SQL 基础、常见数据库与 Python 连接方式。",stages:wh},{id:"scraping",title:"爬虫和数据分析",icon:"travel_explore",summary:"网络请求、网页解析、数据清洗与可视化分析。",stages:Eh},{id:"web",title:"Web",icon:"language",summary:"HTTP 基础、接口与前后端协作。",stages:Ph},{id:"automation",title:"自动化",icon:"smart_toy",summary:"用脚本处理重复工作：文件、表格、定时任务。",stages:qh}];let ta=null,Tr=-1;function ni(){const e=Mi.value;return(!ta||Tr!==e)&&(ta=[...Lh,...Zu()],Tr=e),ta}function Vs(e){if(e)return ni().find(t=>t.id===e)}function xo(e){return ni().find(t=>t.stages.some(n=>{var i,o;return((i=n.topics)==null?void 0:i.some(l=>l.id===e))||((o=n.subcategories)==null?void 0:o.some(l=>l.topics.some(p=>p.id===e)))}))}const Ah=[{topicId:"p1_syntax",questions:[{id:"p1_syntax_q1",type:"choice",question:"Python 中靠什么表示代码块的层级关系？",options:["花括号 {}","缩进","分号 ;","中括号 []"],answerIndex:1,explanation:"Python 用缩进表示代码块，同一层级的代码缩进必须一致。"},{id:"p1_syntax_q2",type:"choice",question:"下面哪一行是合法的 Python 注释？",options:["// 这是注释","# 这是注释","<!-- 这是注释 -->","/* 这是注释 */"],answerIndex:1,explanation:"Python 用 # 开头写注释，这一行的内容不会被执行。"},{id:"p1_syntax_q3",type:"multi",question:"下面哪些是合法的 Python 变量名？（多选，少选或多选都算错）",options:["name","2name","my_var","class"],answerIndexes:[0,2],explanation:"变量名不能以数字开头（2name 不合法），也不能用关键字（class 不合法）。"},{id:"p1_syntax_q4",type:"blank",question:"补全：给变量 x 赋值 1 的写法是 ____ = 1；把它打印出来要用 ____(x)。",blanks:[["x"],["print"]],explanation:"赋值用 变量名 = 值；打印用内置函数 print()。"},{id:"p1_syntax_q5",type:"order",question:"把下面三行按「定义函数并调用」的正确顺序排列。",items:['    print("hi")',"greet()","def greet():"],correctOrder:[2,0,1],explanation:"先 def 定义函数，再写函数体（缩进），最后调用。"},{id:"p1_syntax_q6",type:"code",question:"用 print() 输出两行文本：第一行 Python，第二行 真好学。",starterCode:"# 任务：输出两行文本，第一行 Python，第二行 真好学",expectedOutput:`Python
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
# 提示：import matplotlib 后先 matplotlib.use("Agg")，再导入 pyplot`,expectedOutput:"绘图完成"}]}],zh=[{topicId:"db_what",questions:[{id:"db_what_q1",type:"choice",question:"和 Python 字典相比，数据库最主要的优势是？",options:["语法更简单","数据长期保存且能按条件快速查找","不需要写代码","只能存数字"],answerIndex:1,explanation:"字典里的数据一关程序就消失；数据库能把数据存到硬盘，并支持索引快速查询。"},{id:"db_what_q2",type:"choice",question:"关系型数据库里，一行记录通常对应？",options:["一个字段","一条完整的数据（如一个同学）","一张表","一个程序"],answerIndex:1,explanation:"表中每一行是一条记录，每一列是一个字段（如姓名、年龄）。"},{id:"db_what_q3",type:"code",question:"给定书目列表，用列表推导式挑出价格大于等于 40 元的书名并逐行打印。",starterCode:`# 任务：打印价格 >= 40 的书名，每行一个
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
乙 150.0`},{id:"db_transaction_q4",type:"order",question:"把下面「使用 SQLite 连接」的完整生命周期排正确。",items:["用 sqlite3.connect 连接数据库","用 cursor.execute 执行 SQL 语句","一切正常时调用 commit() 提交","用完后调用 close() 关闭连接"],correctOrder:[0,1,2,3],explanation:"先连接，再执行 SQL，正常就 commit，最后 close 关闭；出错时改用 rollback。"}]}],Oh=[{topicId:"sp_what",questions:[{id:"sp_what_q1",type:"choice",question:"在数据分析流程里，爬虫的主要作用是？",options:["画图表","自动从网页收集数据","设计网页布局","编译程序"],answerIndex:1,explanation:"爬虫负责获取数据，pandas 负责清洗和统计，matplotlib 负责画图。"},{id:"sp_what_q2",type:"choice",question:"pandas 中一整张表叫什么？",options:["Series","DataFrame","List","Dict"],answerIndex:1,explanation:"DataFrame 是二维表格；Series 只是其中一列。"},{id:"sp_what_q3",type:"code",question:"用 pandas 建一张水果价格表（苹果 5.5、香蕉 3.0、橙子 4.2），打印平均价格。",starterCode:`# 任务：建表后打印 价格 列的平均值
import pandas as pd`,expectedOutput:"平均价格: 4.233333333333333"}]},{topicId:"sp_series",questions:[{id:"sp_series_q1",type:"choice",question:"Series 是什么？",options:["一张二维表","带标签的一列数据","一个字典","一段代码"],answerIndex:1,explanation:"Series 是一维数据列，DataFrame 由多个 Series 组成。"},{id:"sp_series_q2",type:"choice",question:"求一列数据的平均值用哪个方法？",options:[".average()",".mean()",".avg()",".middle()"],answerIndex:1,explanation:"pandas 用 .mean() 求平均，另有 sum/max/min/count。"},{id:"sp_series_q3",type:"code",question:"用 Series 存价格 [5.5, 3.0, 4.2, 6.8]，打印平均价格和最高价。",starterCode:`# 任务：创建 prices 后打印 mean 和 max
import pandas as pd`,expectedOutput:`平均价格: 4.875
最贵: 6.8`},{id:"sp_series_q4",type:"blank",question:"补全：pandas 里单独一列带标签的数据叫 ____ ；求这列的平均值用 ____() 方法。",blanks:[["Series"],["mean"]],explanation:"Series 是一维带标签的一列；求平均用 .mean()，另有 sum/max/min/count。"}]},{topicId:"sp_dataframe",questions:[{id:"sp_dataframe_q1",type:"choice",question:"创建 DataFrame 用哪个函数？",options:["pd.DataFrame()","pd.Table()","pd.Series()","pd.Frame()"],answerIndex:0,explanation:"pd.DataFrame(字典) 创建二维表，key 是列名。"},{id:"sp_dataframe_q2",type:"choice",question:"df.shape 返回 (3, 3) 表示？",options:["3 行 3 列","3 列 3 行的值相同","文件大小","3 个索引"],answerIndex:0,explanation:"shape 返回 (行数, 列数)。"},{id:"sp_dataframe_q3",type:"code",question:"建表（上海 300、北京 450、广州 260），打印城市个数和平均销售额。",starterCode:`# 任务：打印城市个数与销售额平均值
import pandas as pd`,expectedOutput:`共 3 个城市
平均销售额: 336.6666666666667`},{id:"sp_dataframe_q4",type:"multi",question:"关于 DataFrame，下面哪些说法正确？（多选）",options:["它是一张二维表格（行和列）","可以用字典创建，字典的键就是列名","用 df.shape 可以看有几行几列","DataFrame 里只能存放数字"],answerIndexes:[0,1,2],explanation:"DataFrame 是二维表，字典建表、shape 看行列；它可以同时存文字和数字。"}]},{topicId:"sp_filter",questions:[{id:"sp_filter_q1",type:"choice",question:"筛选「价格小于 10」的行，正确写法是？",options:['df[df["价格"] < 10]',"df.where(价格<10)","df.filter(价格)","df[价格 < 10]"],answerIndex:0,explanation:'把条件表达式放进方括号，列名用 df["列名"]。'},{id:"sp_filter_q2",type:"choice",question:"多条件「上海 且 成绩大于 80」用什么连接？",options:["and","&","+","&&"],answerIndex:1,explanation:"pandas 用 & 表示且、| 表示或，每个条件要加圆括号。"},{id:"sp_filter_q3",type:"code",question:"建商品表（铅笔 2.0、笔记本 8.5、钢笔 15.0、橡皮 1.5），筛选价格小于 10 的商品，打印数量。",starterCode:`# 任务：筛选后打印符合条件的行数
import pandas as pd`,expectedOutput:"10 元以下商品数量: 3"},{id:"sp_filter_q4",type:"multi",question:"关于 pandas 多条件筛选，下面哪些说法正确？（多选）",options:["多个条件之间用 & 表示且、| 表示或","每个条件要用圆括号包起来",'列名写成 df["列名"]',"多个条件直接用英文 and 连接"],answerIndexes:[0,1,2],explanation:"pandas 用 & 和 |，条件加圆括号；这里不能用 and，会报错。"}]},{topicId:"sp_groupby",questions:[{id:"sp_groupby_q1",type:"choice",question:"按城市分组求平均销售额，正确写法是？",options:['df.groupby("城市")["销售额"].mean()','df.mean("城市")','df.group("销售额")','df.pivot("城市")'],answerIndex:0,explanation:"groupby(分组列)[目标列].聚合方法()。"},{id:"sp_groupby_q2",type:"choice",question:"groupby 后调用 .count() 是统计什么？",options:["每组的行数","每组的平均值","每组最大值","缺失值数量"],answerIndex:0,explanation:"count 统计每组有多少行记录。"},{id:"sp_groupby_q3",type:"code",question:"建成绩表（一班 80、一班 90、二班 70、二班 85），按班级分组打印平均分。",starterCode:`# 任务：按班级分组求成绩平均分，打印平均值即可
import pandas as pd`,expectedOutput:{mode:"regex",pattern:"一班\\s+85\\.0\\s*二班\\s+77\\.5",flags:"s"}},{id:"sp_groupby_q4",type:"order",question:"把下面「用 groupby 做分组统计」的步骤排正确。",items:['用 df.groupby("城市") 按城市分组','选中要统计的列，如 ["销售额"]',"调用 .sum() 或 .mean() 做聚合","print 打印统计结果"],correctOrder:[0,1,2,3],explanation:"先按列分组，再选目标列，接着调用聚合函数，最后打印结果。"}]},{topicId:"sp_csv",questions:[{id:"sp_csv_q1",type:"choice",question:"读取 CSV 文件用哪个函数？",options:["pd.read_csv()","pd.open_csv()","pd.load()","pd.csv_read()"],answerIndex:0,explanation:'pd.read_csv("文件路径") 读成 DataFrame。'},{id:"sp_csv_q2",type:"choice",question:"CSV 文件用什么分隔列？",options:["分号","逗号（或制表符）","竖线","空格"],answerIndex:1,explanation:"CSV 即逗号分隔值，每行内各列用逗号分隔。"},{id:"sp_csv_q3",type:"code",question:"用 StringIO 读取 CSV 文本（上海 300、北京 450、广州 260），打印平均销售额。",starterCode:`# 任务：读入后打印销售额平均值
import pandas as pd
from io import StringIO`,expectedOutput:"平均销售额: 336.6666666666667"},{id:"sp_csv_q4",type:"blank",question:"补全：把 CSV 文件读成 DataFrame 用 pd.____()；把 DataFrame 存成 CSV 文件用 df.____()。",blanks:[["read_csv"],["to_csv"]],explanation:"pd.read_csv 读文件成表，df.to_csv 把表写回文件。"}]},{topicId:"sp_http",questions:[{id:"sp_http_q1",type:"choice",question:"HTTP 请求中最常见的获取数据方法是？",options:["POST","GET","DELETE","PUT"],answerIndex:1,explanation:"GET 用于获取页面/数据，POST 用于提交数据。"},{id:"sp_http_q2",type:"choice",question:"状态码 404 表示？",options:["成功","页面不存在","无权限","服务器错误"],answerIndex:1,explanation:"200 成功、404 不存在、403 无权限、500 服务器错误。"},{id:"sp_http_q3",type:"code",question:"用字典模拟响应：status_code 为 200、body 为《西游记》价格 45 元，打印状态和内容。",starterCode:"# 任务：构造 response 字典并打印 status_code 与 body",expectedOutput:`状态: 200
内容: 《西游记》价格 45 元`},{id:"sp_http_q4",type:"multi",question:"关于 HTTP 状态码，下面哪些说法正确？（多选）",options:["200 表示请求成功","404 表示页面不存在","500 表示服务器内部出错","301 表示客户端自己写错了"],answerIndexes:[0,1,2],explanation:"2xx 成功、4xx 客户端错误、5xx 服务器错误；301 是重定向，不是请求写错。"}]},{topicId:"sp_html",questions:[{id:"sp_html_q1",type:"choice",question:"HTML 中表格的行用哪个标签？",options:["<td>","<tr>","<table>","<row>"],answerIndex:1,explanation:"<tr> 是表格行，<td> 是行内单元格。"},{id:"sp_html_q2",type:"choice",question:"网页标题通常包在哪个标签里？",options:["<p>","<h1>（或标题标签）","<div>","<li>"],answerIndex:1,explanation:"<h1>~<h6> 是各级标题，<p> 是段落。"},{id:"sp_html_q3",type:"code",question:"给定 HTML：<ul><li>铅笔</li><li>笔记本</li><li>钢笔</li></ul>，打印其中列表项 <li> 的数量。",starterCode:`# 任务：用 str.count 统计 <li> 出现次数
html = "<ul><li>铅笔</li><li>笔记本</li><li>钢笔</li></ul>"`,expectedOutput:"列表项数量: 3"},{id:"sp_html_q4",type:"blank",question:"补全：HTML 表格里，一行用 <____> 标签；行里的一个单元格用 <____> 标签。",blanks:[["tr"],["td"]],explanation:"<tr> 是表格行，<td> 是行内单元格；<table> 才是整张表。"}]},{topicId:"sp_requests",questions:[{id:"sp_requests_q1",type:"choice",question:"在本机用 requests 获取网页内容的正确写法是？",options:["requests.get(url)","requests.fetch(url)","requests.html(url)","requests.open(url)"],answerIndex:0,explanation:"requests.get(url) 发送 GET 请求，resp.text 取内容。"},{id:"sp_requests_q2",type:"choice",question:"为什么本应用内置环境不能直接跑 requests 抓取？",options:["requests 太慢","需要联网和本机 Python 环境安装该库","requests 不能抓中文网页","requests 只支持图片"],answerIndex:1,explanation:"requests 需要 pip install 且联网，浏览器内的离线 WASM 环境不支持。"},{id:"sp_requests_q3",type:"blank",question:"requests.get 拿到响应后，用 resp.____ 查看状态码，用 resp.____ 查看网页 HTML 文本。",blanks:[["status_code"],["text"]],explanation:"resp.status_code 判断成功，resp.text 是返回的 HTML 文本。"},{id:"sp_requests_q4",type:"order",question:"把下面「用 requests 抓取一个网页」的步骤排正确。",items:["准备好目标网址 URL","用 requests.get(url) 发送请求","检查 resp.status_code 是否为 200","用 resp.text 取出网页 HTML 文本"],correctOrder:[0,1,2,3],explanation:"先有 URL，再发请求，确认状态码 200，最后取 HTML 文本。"}]},{topicId:"sp_parse",questions:[{id:"sp_parse_q1",type:"choice",question:"用 BeautifulSoup 找到所有 <tr> 标签的方法是？",options:['soup.find("tr")','soup.find_all("tr")','soup.search("tr")','soup.all("tr")'],answerIndex:1,explanation:"find_all 找到全部匹配标签，find 只找第一个。"},{id:"sp_parse_q2",type:"choice",question:"取出标签内纯文字用哪个属性？",options:[".content",".text",".value",".html"],answerIndex:1,explanation:"tag.text 返回标签内的纯文本内容。"},{id:"sp_parse_q3",type:"code",question:"给定 HTML <li>铅笔</li><li>笔记本</li><li>钢笔</li>，用 re.findall 提取所有列表项并每行打印。",starterCode:`# 任务：用 re.findall 提取 <li> 内容并逐行打印
import re
html = "<li>铅笔</li><li>笔记本</li><li>钢笔</li>"`,expectedOutput:`铅笔
笔记本
钢笔`},{id:"sp_parse_q4",type:"order",question:"把下面「用 BeautifulSoup 解析网页」的步骤排正确。",items:["先拿到 resp.text 网页 HTML 文本","传给 BeautifulSoup 做解析","用 find_all 找到目标标签","用 .text 取出标签里的纯文字"],correctOrder:[0,1,2,3],explanation:"先有 HTML 文本，再交给 BeautifulSoup 解析，find_all 找标签，最后 .text 取文字。"}]},{topicId:"sp_ethics",questions:[{id:"sp_ethics_q1",type:"multi",question:"下面哪些是礼貌、合规的爬虫做法？（多选）",options:["请求之间加延时，不给服务器造成压力","遵守网站 robots.txt 的约定","抓取并公开用户手机号、身份证号","不绕过付费墙和登录限制"],answerIndexes:[0,1,3],explanation:"个人隐私数据不能抓取；控制频率、遵守协议、不绕过付费是底线。"},{id:"sp_ethics_q2",type:"choice",question:"用 time.sleep(1) 的目的是？",options:["让程序睡一觉","降低请求频率，减轻服务器压力","加快网速","隐藏爬虫身份"],answerIndex:1,explanation:"两次请求之间等待，避免高频访问压垮对方服务器。"},{id:"sp_ethics_q3",type:"code",question:"模拟抓取 3 个页面，逐行打印「正在抓取: 页面名」，最后打印总页数。",starterCode:`# 任务：遍历 ["页面A","页面B","页面C"] 并打印进度
urls = ["页面A", "页面B", "页面C"]`,expectedOutput:`正在抓取: 页面A
正在抓取: 页面B
正在抓取: 页面C
抓取完成，共 3 页`}]}],Nh=[{topicId:"web_what",questions:[{id:"web_what_q1",type:"choice",question:"在 Web 架构中，浏览器属于？",options:["客户端","服务器","数据库","路由器"],answerIndex:0,explanation:"浏览器是客户端，负责发请求和渲染；远方服务器存数据、回响应。"},{id:"web_what_q2",type:"choice",question:"客户端和服务器之间通过什么协议通信？",options:["FTP","HTTP","SMTP","SSH"],answerIndex:1,explanation:"Web 基于 HTTP（超文本传输协议）交换数据。"},{id:"web_what_q3",type:"code",question:'模拟一次请求响应：请求 "GET /users/profile"，响应 "200 OK, 用户资料数据"，分两行打印。',starterCode:"# 任务：打印客户端发送与服务器返回两行",expectedOutput:`客户端发送: GET /users/profile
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
新笔记编号: 101`},{id:"web_post_q4",type:"multi",question:"关于 GET 和 POST 的区别，下面哪些说法正确？（多选）",options:["GET 的参数放在 URL 里","POST 的数据放在请求体里","提交密码应该用 POST，不要放 URL","GET 和 POST 完全一样，随便用"],answerIndexes:[0,1,2],explanation:"GET 参数在 URL、POST 数据在请求体；敏感信息（如密码）不能暴露在 URL。"}]}],Dh=[{topicId:"auto_what",questions:[{id:"auto_what_q1",type:"choice",question:"下面哪项最适合用自动化脚本完成？",options:["写一篇作文","给 200 个文件按规则批量改名","画一幅画","和朋友聊天"],answerIndex:1,explanation:"重复、有规律、数量大的工作最适合自动化。"},{id:"auto_what_q2",type:"multi",question:"自动化常见的应用场景包括？（多选）",options:["批量重命名和整理文件","汇总多个 CSV 报表","定时备份文件夹","手动逐字输入文档"],answerIndexes:[0,1,2],explanation:"前三项都是重复规律的任务；手动输入不在其列。"},{id:"auto_what_q3",type:"code",question:'给定文件列表 ["照片.jpg","报告.pdf","笔记.txt"]，用 enumerate 从 1 开始加两位序号，逐行打印。',starterCode:`# 任务：输出 01_照片.jpg 这种格式
files = ["照片.jpg", "报告.pdf", "笔记.txt"]`,expectedOutput:`01_照片.jpg
02_报告.pdf
03_笔记.txt`}]},{topicId:"auto_path",questions:[{id:"auto_path_q1",type:"choice",question:"在 pathlib 中，拼接路径用哪个运算符？",options:["+","/","\\","&"],answerIndex:1,explanation:'Path("文件夹") / "文件" 用斜杠运算符，自动适配操作系统。'},{id:"auto_path_q2",type:"choice",question:'Path("trip.jpg").stem 的值是？',options:["trip.jpg","trip",".jpg","jpg"],answerIndex:1,explanation:".stem 是不含扩展名的文件名；.name 是完整名，.suffix 是扩展名。"},{id:"auto_path_q3",type:"code",question:"用 Path 构造 documents/report.txt，打印它的文件名（name）和后缀（suffix）。",starterCode:`# 任务：打印 p.name 和 p.suffix
from pathlib import Path`,expectedOutput:`文件名: report.txt
后缀: .txt`},{id:"auto_path_q4",type:"multi",question:"关于 pathlib 的 Path，下面哪些说法正确？（多选）",options:["可以用 / 运算符拼接路径",".stem 是不含扩展名的文件名",".suffix 是文件扩展名","Path 只能在 Windows 上用"],answerIndexes:[0,1,2],explanation:"Path 用 / 拼路径、stem 取主名、suffix 取后缀；它跨平台，Windows 和 Mac/Linux 都能用。"}]},{topicId:"auto_listdir",questions:[{id:"auto_listdir_q1",type:"choice",question:"判断一个路径是文件还是文件夹用？",options:["is_file() / is_dir()","exists()","is_path()","has_file()"],answerIndex:0,explanation:"iterdir() 遍历时用 is_file()/is_dir() 区分类型。"},{id:"auto_listdir_q2",type:"choice",question:'从 ["note.txt","photo.jpg"] 中筛出 txt 文件，简单写法是？',options:['f.endswith(".txt")',"f.is_txt()",'f == "txt"','f.has("txt")'],answerIndex:0,explanation:"字符串 endswith 是最简单的按后缀筛选方法。"},{id:"auto_listdir_q3",type:"code",question:'给定文件列表 ["报告.pdf","笔记.txt","图片.png","账单.txt"]，逐行打印其中的 .txt 文件。',starterCode:`# 任务：筛选并逐行打印 txt 文件
files = ["报告.pdf", "笔记.txt", "图片.png", "账单.txt"]`,expectedOutput:`笔记.txt
账单.txt`},{id:"auto_listdir_q4",type:"blank",question:"补全：遍历一个文件夹里的内容用 Path 对象的 ____() 方法；判断某个路径是否真的存在用 ____() 方法。",blanks:[["iterdir"],["exists"]],explanation:"iterdir() 列出文件夹里的每一项；exists() 判断路径是否存在。"}]},{topicId:"auto_rename",questions:[{id:"auto_rename_q1",type:"choice",question:"批量重命名前，最重要的安全习惯是？",options:["直接全部 rename","先在副本上预览新旧文件名再执行","关掉电脑","一次只改一个"],answerIndex:1,explanation:"先 print 预览 old → new，确认无误再 rename，避免改错真实文件。"},{id:"auto_rename_q2",type:"order",question:"批量改名的正确步骤排序：生成新文件名、执行 rename、遍历每个文件、先预览对比。",items:["遍历每个文件","按规则生成新名","先预览对比新旧名","执行 rename 改名"],correctOrder:[0,1,2,3],explanation:"遍历 → 生成新名 → 预览确认 → 执行改名。"},{id:"auto_rename_q3",type:"code",question:'给 ["草稿.txt","终稿.txt","备份.txt"] 加前缀，输出「第1版_草稿.txt」这种格式，每行一个。',starterCode:`# 任务：enumerate 从 1 开始拼前缀
files = ["草稿.txt", "终稿.txt", "备份.txt"]`,expectedOutput:`第1版_草稿.txt
第2版_终稿.txt
第3版_备份.txt`}]},{topicId:"auto_readwrite",questions:[{id:"auto_readwrite_q1",type:"choice",question:"打开文件读写中文时，应指定的编码是？",options:['encoding="utf-8"','charset="gbk"','encode="ascii"',"不用指定"],answerIndex:0,explanation:'显式指定 encoding="utf-8" 避免 Windows 下中文乱码。'},{id:"auto_readwrite_q2",type:"choice",question:"with open(...) 语句的好处是？",options:["文件自动关闭","自动加密","自动备份","自动压缩"],answerIndex:0,explanation:"with 块结束后文件自动关闭，不会遗忘。"},{id:"auto_readwrite_q3",type:"blank",question:'以写入模式打开文件用 open("a.txt", ____, encoding="utf-8")；在末尾追加内容用模式 ____。',blanks:[['"w"',"'w'","w"],['"a"',"'a'","a"]],explanation:"w 覆盖写入，a 在末尾追加，r 读取。"},{id:"auto_readwrite_q4",type:"multi",question:"关于用 Python 读写文件，下面哪些说法正确？（多选）",options:["推荐用 with open(...)，结束后自动关闭文件",'读写中文时显式写 encoding="utf-8"','"w" 写入模式会覆盖文件原有内容','"r" 模式是用来往文件里写内容的'],answerIndexes:[0,1,2],explanation:"with 自动关文件、utf-8 防乱码、w 覆盖写；r 是读取模式，不是写入。"},{id:"auto_readwrite_q5",type:"order",question:"把下面「读取并处理一个文本文件」的步骤排正确。",items:["用 with open(...) 打开文件","调用 read() 把内容读进字符串","在内存里处理这段文字","with 块结束，文件自动关闭"],correctOrder:[0,1,2,3],explanation:"先打开，再读内容，处理完后 with 块结束自动关闭文件。"}]},{topicId:"auto_csv",questions:[{id:"auto_csv_q1",type:"choice",question:"把多个 DataFrame 合并成一张用？",options:["pd.merge()","pd.concat()","pd.join()","pd.combine()"],answerIndex:1,explanation:"pd.concat([df1, df2]) 纵向合并多张表。"},{id:"auto_csv_q2",type:"choice",question:"离线演示里模拟一个 CSV 文件字符串用的是？",options:["open()","io.StringIO","pd.File()","csv.mock()"],answerIndex:1,explanation:"StringIO 把字符串伪装成内存文件，真实项目换成文件路径。"},{id:"auto_csv_q3",type:"code",question:"合并两份商品数据（笔 10、本 5 与 笔 7、本 9），打印总销量。",starterCode:`# 任务：concat 后打印 数量 列的总和
import pandas as pd
from io import StringIO`,expectedOutput:"总销量: 31"},{id:"auto_csv_q4",type:"order",question:"把下面「汇总多个 CSV 报表」的步骤排正确。",items:["用 pd.read_csv 逐个读入每个 CSV 文件","用 pd.concat 把它们合并成一张表","用 groupby 做汇总统计","用 to_csv 把结果保存成新文件"],correctOrder:[0,1,2,3],explanation:"先读入每个文件，再合并成一张表，接着分组统计，最后保存结果。"}]},{topicId:"auto_datetime",questions:[{id:"auto_datetime_q1",type:"choice",question:"表示「7 天后」用哪个？",options:["timedelta(days=7)","date(7)","days(7)","after(7)"],answerIndex:0,explanation:"timedelta(days=n) 表示时间差，与日期相加减即可推算。"},{id:"auto_datetime_q2",type:"choice",question:"把日期格式化成 2026-09-26 这种字符串用？",options:["d.format()",'d.strftime("%Y-%m-%d")',"d.text()",'d.str("%Y-%m-%d")'],answerIndex:1,explanation:"strftime 按格式把日期转成字符串。"},{id:"auto_datetime_q3",type:"code",question:"给定 2026-01-01，打印 30 天后的日期（用 YYYY-MM-DD 格式）。",starterCode:`# 任务：date(2026,1,1) 加 timedelta(days=30) 后打印
from datetime import date, timedelta`,expectedOutput:"2026-01-31"},{id:"auto_datetime_q4",type:"blank",question:"补全：表示「7 天之后」用 timedelta(days=____)；把日期对象格式化成字符串用 ____() 方法。",blanks:[["7"],["strftime"]],explanation:"timedelta(days=n) 表示时间差；strftime 按格式把日期转成字符串。"}]},{topicId:"auto_shutil",questions:[{id:"auto_shutil_q1",type:"choice",question:"复制单个文件用哪个函数？",options:["shutil.copy()","shutil.move()","shutil.cp()","shutil.copyfile_only()"],answerIndex:0,explanation:"shutil.copy 复制文件，move 移动，make_archive 打包。"},{id:"auto_shutil_q2",type:"choice",question:"把整个文件夹打包成 zip 用？",options:["shutil.zip()",'shutil.make_archive(名, "zip", 目录)',"shutil.pack()","zip.folder()"],answerIndex:1,explanation:"make_archive 指定压缩格式和要打包的目录。"},{id:"auto_shutil_q3",type:"code",question:"模拟备份流程，逐行打印三步：复制源文件、打包成 zip、完成。",starterCode:"# 任务：按顺序打印备份三步动作",expectedOutput:`1. 复制源文件到备份目录
2. 把目录打包成带日期的 zip`},{id:"auto_shutil_q4",type:"blank",question:"补全：复制一个文件用 shutil.____()；把一个文件搬到别处用 shutil.____()。",blanks:[["copy"],["move"]],explanation:"shutil.copy 复制文件，shutil.move 移动（或重命名）文件。"}]},{topicId:"auto_logging",questions:[{id:"auto_logging_q1",type:"choice",question:"日志级别从低到高，排在最前面的是？",options:["ERROR","DEBUG","WARNING","CRITICAL"],answerIndex:1,explanation:"DEBUG < INFO < WARNING < ERROR < CRITICAL。"},{id:"auto_logging_q2",type:"choice",question:"把日志级别设为 WARNING 后，下面哪条不会显示？",options:['logging.warning("磁盘满")','logging.error("失败")','logging.info("开始")',"以上都会显示"],answerIndex:2,explanation:"INFO 低于 WARNING，不显示；WARNING/ERROR 显示。"},{id:"auto_logging_q3",type:"code",question:"配置 INFO 级别后，用 logging.info 打印两行：开始汇总报表、汇总完成共 12 行数据。",starterCode:`# 任务：basicConfig 后输出两条 info 日志
import logging`,expectedOutput:`开始汇总报表
汇总完成，共 12 行数据`},{id:"auto_logging_q4",type:"multi",question:"关于 Python 日志级别，下面哪些说法正确？（多选）",options:["DEBUG 是最详细的级别","CRITICAL 是最严重的级别","INFO 用来记录一般的运行流程","WARNING 比 ERROR 更严重"],answerIndexes:[0,1,2],explanation:"级别从低到高：DEBUG < INFO < WARNING < ERROR < CRITICAL；ERROR 比 WARNING 更严重。"},{id:"auto_logging_q5",type:"order",question:"把下面「配置并使用日志」的步骤排正确。",items:["import logging 导入模块","用 basicConfig 配置日志级别","在代码里写 logging.info 记录进度","运行程序查看日志输出"],correctOrder:[0,1,2,3],explanation:"先导入模块，再配置级别，然后在代码里打日志，最后运行查看。"}]},{topicId:"auto_summary",questions:[{id:"auto_summary_q1",type:"choice",question:"一个实用自动化脚本的典型流程是？",options:["写界面 → 美化 → 发布","读取数据 → 统计处理 → 输出结果","连接网络 → 下载 → 关闭","新建文件 → 删除 → 备份"],answerIndex:1,explanation:"读取 → 处理 → 输出是数据自动化脚本的主线。"},{id:"auto_summary_q2",type:"multi",question:"把示例脚本改成自己的报表工具，可以做哪些改动？（多选）",options:["把 StringIO 换成自己的 CSV 文件路径","把 groupby 的列换成自己要统计的维度","把结果用 to_csv 保存","删除所有数据直接运行"],answerIndexes:[0,1,2],explanation:"前三项都是合理改造；空数据无法统计。"},{id:"auto_summary_q3",type:"code",question:"用 StringIO 读入商品数据（笔 10、笔 7、本 5、本 9），按商品分组打印总销量。",starterCode:`# 任务：groupby 商品 求数量和，逐行打印 商品: 数值
import pandas as pd
from io import StringIO`,expectedOutput:{mode:"regex",pattern:"本\\s+14\\s*笔\\s+17",flags:"s"}}]}],Er=new Map;function Mh(e){const t=Er.get(e.id);if(t)return[...t];const n=e.items.map((i,o)=>o);for(let i=0;i<8;i++){for(let o=n.length-1;o>0;o--){const l=Math.floor(Math.random()*(o+1));[n[o],n[l]]=[n[l],n[o]]}if(n.some((o,l)=>o!==e.correctOrder[l]))break}return Er.set(e.id,n),[...n]}const Ll="python_you_quiz_answers";let fs=null;function Sa(){if(fs)return fs;try{const e=localStorage.getItem(Ll);if(e){const t=JSON.parse(e);if(t&&typeof t=="object")return fs=t,fs}}catch{}return fs={},fs}function Al(e){fs=e;try{localStorage.setItem(Ll,JSON.stringify(e))}catch{}}function Fh(e){return{...Sa()[e]||{}}}function Wh(e,t,n){const i=Sa();i[e]||(i[e]={}),i[e][t]=n,Al(i)}function Uh(e){const t=Sa();t[e]&&(delete t[e],Al(t))}const zl="python_you_quiz_results";let gs=null;function Fi(){if(gs)return gs;try{const e=localStorage.getItem(zl);if(e){const t=JSON.parse(e);if(t&&typeof t=="object")return gs=t,gs}}catch{}return gs={},gs}function Pa(e){gs=e;try{localStorage.setItem(zl,JSON.stringify(e))}catch{}}function Ol(e,t,n){const i=Fi();i[e]||(i[e]={}),i[e][t]=n,Pa(i)}function hs(e,t){var i;return((i=Fi()[e])==null?void 0:i[t])??null}function jh(e,t){var i;const n=Fi();(i=n[e])!=null&&i[t]&&(delete n[e][t],Object.keys(n[e]).length===0&&delete n[e],Pa(n))}function Cs(e){const t=Xn(e);if(!t)return{correct:0,total:0,answered:0};const i=Fi()[e]||{};let o=0,l=0;for(const p of t.questions){const u=i[p.id];u&&(l++,u==="pass"&&o++)}return{correct:o,total:t.questions.length,answered:l}}let Ii=null,Ir=-1;const Bh=()=>{const e=Mi.value;if(!Ii||e!==Ir){Ii=new Map;for(const t of Vh)Ii.set(t.topicId,t);for(const t of ep())Ii.set(t.topicId,t);Ir=e}return Ii};function Xn(e){return Bh().get(e)||null}function Hh(e,t){if(t===void 0)return!1;switch(e.type){case"choice":return t===e.answerIndex;case"multi":{if(!Array.isArray(t))return!1;const n=[...t].sort((o,l)=>o-l),i=[...e.answerIndexes].sort((o,l)=>o-l);return n.length===i.length&&n.every((o,l)=>o===i[l])}case"blank":{if(!Array.isArray(t))return!1;const n=t;return n.length!==e.blanks.length?!1:e.blanks.every((i,o)=>{const l=String(n[o]??"").trim().toLowerCase();return l.length>0&&i.some(p=>p.trim().toLowerCase()===l)})}case"order":{if(!Array.isArray(t))return!1;const n=t;return n.length===e.correctOrder.length&&n.every((i,o)=>i===e.correctOrder[o])}default:return!1}}function Nl(e){const t=Cs(e);return t.total>0&&t.correct===t.total}const Sr="python_you_completed_topics";function Gh(e){try{const t=localStorage.getItem(Sr);let n=[];if(t){const i=JSON.parse(t);Array.isArray(i)&&(n=i)}n.includes(e)||(n.push(e),localStorage.setItem(Sr,JSON.stringify(n)))}catch{}}function ga(e){return Nl(e)?(Gh(e),!0):!1}const Vh=[...Ah,...zh,...Oh,...Nh,...Dh],Kh=e=>e.includes("方法")?"method":e.includes("函数")?"function":e.includes("关键字")?"keyword":e.includes("异常")?"exception":e.includes("模块")?"module":e.includes("命令")||e.includes("子命令")||e.includes("开关")?"command":"api",$i=e=>e.replace(/`/g,"").trim(),Qh=/^[\w.[\](){}'"<>=+\-*/%:,!?|&^~@ ]{1,42}$/,Yh=e=>Qh.test(e)&&/[A-Za-z_]/.test(e)&&!/[一-鿿]/.test(e),Jh=/^[A-Za-z_][\w.]*$/,Xh=e=>{const t=e.split(",").map(n=>n.trim()).filter(Boolean);return t.length<2?[]:t.every(n=>Jh.test(n))?t:[]},Pr=e=>$i(e).replace(/\s+/g," ").trim(),Zh=()=>{const e=[],t=[],n=[],i=new Set,o=(l,p,u,f,y,I)=>{const O=f.topicId+"|"+l.toLowerCase();i.has(O)||(i.add(O),e.push({name:l,kind:p,detail:u,topicId:f.topicId,topicTitle:f.title,seriesTitle:f.seriesTitle,sectionIndex:y,rowIndex:I}))};for(const l of ni())for(const p of l.stages){const u=[...p.topics||[]];for(const f of p.subcategories||[])u.push(...f.topics);for(const f of u){const y={topicId:f.id,title:f.title,summary:f.summary,seriesTitle:l.title,stageTitle:p.title};t.push(y);const I=Pr([f.content.overview||"",...f.content.tips||[],...f.content.takeaways||[]].join(`
`));I&&n.push({topicId:y.topicId,topicTitle:y.title,seriesTitle:y.seriesTitle,stageTitle:y.stageTitle,heading:"",text:I}),f.content.sections.forEach((O,N)=>{const v=[],V=O.table;V&&v.push(...V.headers,...V.rows.flat());const te=Pr([O.heading||"",O.text||"",O.notes||"",...(O.callouts||[]).flatMap(S=>[S.label||"",S.content]),...v,O.code||""].join(`
`));if(te&&n.push({topicId:y.topicId,topicTitle:y.title,seriesTitle:y.seriesTitle,stageTitle:y.stageTitle,sectionIndex:N,heading:$i(O.heading||""),text:te}),!V||V.rows.length===0)return;const ee=Kh(V.headers[0]||"");V.rows.forEach((S,C)=>{const w=$i(S[0]||""),T=$i(S[S.length-1]||"");if(Yh(w)){o(w,ee,T,y,N,C);return}const ae=Xh($i(S[1]||""));for(const Z of ae)o(Z,ee,T,y,N,C)})})}}return{apis:e,topics:t,sections:n}};let na=null,Cr=-1;const ev=()=>{const e=Mi.value;return(!na||Cr!==e)&&(na=Zh(),Cr=e),na},tv=(e,t)=>{const n=e.toLowerCase();return n===t?0:n.startsWith(t)?1:n.includes(t)?2:-1},nv=(e,t,n=46)=>{const i=e.toLowerCase().indexOf(t);if(i<0)return e.slice(0,n*2);const o=Math.max(0,i-n),l=Math.min(e.length,i+t.length+n);return`${o>0?"…":""}${e.slice(o,l)}${l<e.length?"…":""}`},sv=(e,t=80)=>{const n=e.trim(),i=n.toLowerCase();if(!i)return{topics:[],apis:[],sections:[],total:0};const o=ev(),l=o.apis.map(f=>({e:f,score:tv(f.name,i)})).filter(f=>f.score>=0).sort((f,y)=>f.score-y.score||f.e.name.length-y.e.name.length).slice(0,t).map(f=>f.e),p=o.topics.map(f=>{const y=f.title.toLowerCase();let I=y.includes(i)?y.startsWith(i)?0:1:-1;return I<0&&f.summary.toLowerCase().includes(i)&&(I=2),I<0&&(f.seriesTitle.toLowerCase().includes(i)||f.stageTitle.toLowerCase().includes(i))&&(I=3),{t:f,score:I}}).filter(f=>f.score>=0).sort((f,y)=>f.score-y.score||f.t.title.length-y.t.title.length).slice(0,t).map(f=>f.t),u=o.sections.map(f=>{const y=!!f.heading&&f.heading.toLowerCase().includes(i),I=f.text.toLowerCase().includes(i);if(!y&&!I)return null;const O=y?0:f.sectionIndex===void 0?3:1;return{entry:f,score:O,snippet:nv(f.heading?`${f.heading} · ${f.text}`:f.text,i)}}).filter(f=>!!f).sort((f,y)=>f.score-y.score||f.entry.text.length-y.entry.text.length).slice(0,t).map(({entry:f,snippet:y})=>({topicId:f.topicId,topicTitle:f.topicTitle,seriesTitle:f.seriesTitle,stageTitle:f.stageTitle,sectionIndex:f.sectionIndex,heading:f.heading,snippet:y,term:n}));return{topics:p,apis:l,sections:u,total:l.length+p.length+u.length}},iv=ft({__name:"TutorialFormattedText",props:{text:{default:""},tag:{default:"span"},variant:{default:"surface"}},setup(e){const t=e,n=W(()=>{if(!t.text)return[];const o=t.text.replace(/```[a-z]*\n?/gi,"").replace(/```/g,"").split("`"),l=[];for(let p=0;p<o.length;p++){const u=o[p];u&&(p%2===1?l.push({type:"code",content:u}):l.push({type:"text",content:u}))}return l});return(i,o)=>(m(),ot(Dc(e.tag),{class:"formatted-tutorial-text"},{default:rn(()=>[(m(!0),h(ge,null,Le(n.value,(l,p)=>(m(),h(ge,{key:p},[l.type==="code"?(m(),h("code",{key:0,class:$e(["inline-code-badge",`code-${e.variant}`])},d(l.content),3)):(m(),h(ge,{key:1},[he(d(l.content),1)],64))],64))),128))]),_:1}))}}),bt=gt(iv,[["__scopeId","data-v-313959b0"]]),ov={class:"tutor-search"},av={key:0,class:"search-empty"},rv={key:0,class:"result-group"},lv={class:"group-title"},cv=["onClick"],dv={class:"row-main"},uv={class:"kind-chip chip-section"},pv={class:"row-name is-topic"},mv={class:"row-snippet"},fv={key:0},gv={class:"row-where"},hv={key:1,class:"result-group"},vv={class:"group-title"},yv=["onClick"],bv={class:"row-main"},_v={class:"kind-chip"},xv={class:"row-name"},wv={class:"row-detail"},kv={class:"row-where"},Tv={key:2,class:"result-group"},Ev={class:"group-title"},Iv=["onClick"],Sv={class:"row-main"},Pv={class:"row-name is-topic"},Cv={class:"row-detail"},$v={class:"row-where"},qv=ft({__name:"TutorSearchResults",props:{query:{}},emits:["open-topic","close"],setup(e,{emit:t}){const n=e,i=t,{t:o,tf:l}=kt(),p=W(()=>sv(n.query)),u={function:"searchKindFunction",method:"searchKindMethod",module:"searchKindModule",keyword:"searchKindKeyword",exception:"searchKindException",command:"searchKindCommand",api:"searchKindApi"},f=T=>o(u[T]),y=T=>T.replace(/`/g,""),I=T=>`s|${T.topicId}|${T.sectionIndex??"article"}|${T.heading}`,O=T=>`a|${T.topicId}|${T.name}`,N=T=>`t|${T.topicId}`,v=W(()=>[...p.value.sections.map(T=>({topicId:T.topicId,sectionIndex:T.sectionIndex,term:T.term})),...p.value.apis.map(T=>({topicId:T.topicId,sectionIndex:T.sectionIndex,rowIndex:T.rowIndex})),...p.value.topics.map(T=>({topicId:T.topicId}))]),V=$(-1),te=W(()=>{const T=V.value;if(T<0)return"";const ae=p.value.sections;if(T<ae.length)return I(ae[T]);const Z=T-ae.length;if(Z<p.value.apis.length)return O(p.value.apis[Z]);const ce=Z-p.value.apis.length;return p.value.topics[ce]?N(p.value.topics[ce]):""}),ee=T=>{const ae=v.value[T];ae&&i("open-topic",ae)},S=T=>{if(T.key==="Escape"){T.preventDefault(),i("close");return}const ae=v.value.length;ae!==0&&(T.key==="ArrowDown"?(T.preventDefault(),V.value=(V.value+1)%ae,C()):T.key==="ArrowUp"?(T.preventDefault(),V.value=V.value<=0?ae-1:V.value-1,C()):T.key==="Enter"&&(T.preventDefault(),ee(V.value<0?0:V.value)))},C=async()=>{await ut();const T=document.querySelector(".result-row.is-keyboard-active");T==null||T.scrollIntoView({block:"nearest"})};qe(()=>n.query,()=>{V.value=-1}),Ut(()=>window.addEventListener("keydown",S,!0)),dn(()=>window.removeEventListener("keydown",S,!0));const w=(T,ae)=>{const Z=ae.trim().toLowerCase();if(!Z)return[{text:T,hit:!1}];const ce=T.toLowerCase(),we=[];let me=0,se=ce.indexOf(Z);for(;se>=0;)se>me&&we.push({text:T.slice(me,se),hit:!1}),we.push({text:T.slice(se,se+Z.length),hit:!0}),me=se+Z.length,se=ce.indexOf(Z,me);return me<T.length&&we.push({text:T.slice(me),hit:!1}),we};return(T,ae)=>(m(),h("div",ov,[p.value.total===0?(m(),h("div",av,[ae[0]||(ae[0]=s("span",{class:"material-symbols-rounded empty-icon"},"search_off",-1)),s("p",null,d(r(o)("searchNoResult")),1)])):(m(),h(ge,{key:1},[p.value.sections.length?(m(),h("div",rv,[s("div",lv,d(r(l)("searchGroupSection",{count:p.value.sections.length})),1),(m(!0),h(ge,null,Le(p.value.sections,Z=>(m(),h("button",{key:I(Z),type:"button",class:$e(["result-row",{"is-keyboard-active":te.value===I(Z)}]),onClick:ce=>i("open-topic",{topicId:Z.topicId,sectionIndex:Z.sectionIndex,term:Z.term})},[s("span",dv,[s("span",uv,d(r(o)("searchKindSection")),1),s("span",pv,[Fe(bt,{text:Z.heading||y(Z.topicTitle)},null,8,["text"])])]),s("span",mv,[(m(!0),h(ge,null,Le(w(Z.snippet,Z.term),(ce,we)=>(m(),h(ge,{key:we},[ce.hit?(m(),h("mark",fv,d(ce.text),1)):(m(),h(ge,{key:1},[he(d(ce.text),1)],64))],64))),128))]),s("span",gv,d(Z.seriesTitle)+" · "+d(y(Z.topicTitle)),1)],10,cv))),128))])):H("",!0),p.value.apis.length?(m(),h("div",hv,[s("div",vv,d(r(l)("searchGroupApi",{count:p.value.apis.length})),1),(m(!0),h(ge,null,Le(p.value.apis,Z=>(m(),h("button",{key:Z.topicId+"|"+Z.name,type:"button",class:$e(["result-row",{"is-keyboard-active":te.value===O(Z)}]),onClick:ce=>i("open-topic",{topicId:Z.topicId,sectionIndex:Z.sectionIndex,rowIndex:Z.rowIndex})},[s("span",bv,[s("span",_v,d(f(Z.kind)),1),s("span",xv,d(Z.name),1)]),s("span",wv,d(Z.detail),1),s("span",kv,d(Z.seriesTitle)+" · "+d(y(Z.topicTitle)),1)],10,yv))),128))])):H("",!0),p.value.topics.length?(m(),h("div",Tv,[s("div",Ev,d(r(l)("searchGroupTopic",{count:p.value.topics.length})),1),(m(!0),h(ge,null,Le(p.value.topics,Z=>(m(),h("button",{key:Z.topicId,type:"button",class:$e(["result-row",{"is-keyboard-active":te.value===N(Z)}]),onClick:ce=>i("open-topic",{topicId:Z.topicId})},[s("span",Sv,[s("span",Pv,[Fe(bt,{text:Z.title},null,8,["text"])])]),s("span",Cv,[Fe(bt,{text:Z.summary},null,8,["text"])]),s("span",$v,d(Z.seriesTitle)+" · "+d(y(Z.stageTitle)),1)],10,Iv))),128))])):H("",!0)],64))]))}}),Dl=gt(qv,[["__scopeId","data-v-03ed2e78"]]),Rv=["title"],Lv={class:"material-symbols-rounded-fill"},Av={key:0,class:"tree-content"},zv={class:"tree-header"},Ov=["value"],Nv=["value","selected"],Dv={class:"search-box"},Mv=["placeholder"],Fv={key:0,variant:"connected",size:"small",class:"view-switch density-2"},Wv=["selected"],Uv=["selected","disabled"],jv={key:1,class:"tree-action-list"},Bv=["open","onOpening","onClosing"],Hv={class:"stage-title-text"},Gv={slot:"items",class:"topic-items"},Vv=["disabled","onClick"],Kv={class:"topic-title-text"},Qv={key:0,class:"material-symbols-rounded chip-icon"},Yv=["open","onOpening","onClosing"],Jv={class:"stage-title-text"},Xv={slot:"items",class:"topic-items"},Zv=["onClick"],ey={class:"topic-title-text"},ty={key:0,slot:"trailing",class:"topic-trailing"},ny={key:0,class:"material-symbols-rounded completed-check"},sy=["title","aria-label","onClick"],iy=["open","onOpening","onClosing"],oy={class:"subcat-title-text"},ay={slot:"items",class:"topic-items"},ry=["onClick"],ly={class:"topic-title-text"},cy={key:0,slot:"trailing",class:"topic-trailing"},dy={key:0,class:"material-symbols-rounded completed-check"},uy=["title","aria-label","onClick"],py={class:"material-symbols-rounded"},my={key:1,class:"progress-summary"},fy=["title"],gy=["title"],hy=["title"],vy=["title"],yy=ft({__name:"TutorialTree",props:{activeTopicId:{},collapsed:{type:Boolean},completedTopics:{},quizStats:{},stages:{},seriesId:{},mode:{},mobile:{type:Boolean}},emits:["select-topic","open-topic","open-quiz","open-quiz-directory","select-series","toggle-collapse","back-to-tutorial"],setup(e,{emit:t}){const{t:n,tf:i}=kt(),o=$(null);pl(o,"--tree-scrollbar-width");const l=e,p=t,u=W(()=>l.mode==="quiz"),f=ue=>{var K;const re=(K=l.quizStats)==null?void 0:K[ue];return!!re&&re.total>0&&re.correct===re.total},y=W(()=>l.stages||[]),I=W(()=>ni().filter(ue=>ue.stages.length>0)),O=ue=>{const re=ue.target.value;!re||re===l.seriesId||p("select-series",re)},N=W(()=>{var re,K;const ue=[];for(const U of y.value)(re=U.topics)==null||re.forEach(ie=>ue.push(ie.id)),(K=U.subcategories)==null||K.forEach(ie=>{var ke;return(ke=ie.topics)==null?void 0:ke.forEach(Ae=>ue.push(Ae.id))});return ue}),v=W(()=>N.value.filter(ue=>{var re;return(re=l.completedTopics)==null?void 0:re.has(ue)}).length),V=W(()=>{const ue=Object.values(l.quizStats||{}).filter(K=>K.total>0);if(ue.length===0)return null;const re=ue.reduce((K,U)=>K+U.correct/U.total,0);return Math.round(re/ue.length*100)}),te=ue=>(l.quizStats,Cs(ue)),ee=W(()=>y.value.map(ue=>{var U;const re=ie=>(ie||[]).filter(ke=>ke.kind!=="reference"),K=re(ue.topics);return(U=ue.subcategories)==null||U.forEach(ie=>K.push(...re(ie.topics))),{stage:ue,rows:K}}).filter(ue=>ue.rows.length>0)),S=W(()=>ee.value.reduce((ue,{rows:re})=>ue+re.filter(K=>{const U=te(K.id);return U.total>0&&U.correct===U.total}).length,0)),C=W(()=>ee.value.reduce((ue,{rows:re})=>ue+re.length,0)),w=W(()=>{const ue=new Set;for(const re of y.value){for(const K of re.topics||[])Xn(K.id)&&ue.add(K.id);for(const K of re.subcategories||[])for(const U of K.topics)Xn(U.id)&&ue.add(U.id)}return ue}),T=W(()=>w.value.size>0),ae=ue=>{ue==="quiz"&&pe.value||(ue==="article"&&u.value?p("back-to-tutorial"):ue==="quiz"&&!u.value&&p("open-quiz-directory"))},Z=ue=>{const re=ue.target,K=re.dataset.view;if(K){if(!re.selected){re.selected=K==="quiz"?u.value:!u.value;return}ae(K)}},ce=W(()=>y.value.some(ue=>Ke(ue).some(re=>re.kind!=="reference"))),we=ue=>{te(ue).total!==0&&p("open-quiz",ue)},me=$(""),se=$(null);Ut(()=>{ut(()=>{var ue;return(ue=se.value)==null?void 0:ue.focus()})});const pe=W(()=>me.value.trim().length>0),Be=ue=>{me.value="",p("open-topic",ue)},We=$({}),Je=$({}),Ke=ue=>{const re=[...ue.topics||[]];for(const K of ue.subcategories||[])re.push(...K.topics);return re},Te=ue=>{const re=y.value.findIndex(U=>U.id===ue);if(re<0)return!1;if(re<2)return!0;const K=Ke(y.value[re]);return K.length>0&&K.every(U=>U.kind==="reference")},X=ue=>{if(me.value)return!0;const re=We.value[ue];return re===void 0?Te(ue):!re},G=ue=>!!me.value||!Je.value[ue],Q=ue=>{pe.value||X(ue)||(We.value[ue]=!1)},le=ue=>{pe.value||X(ue)&&(We.value[ue]=!0)},z=ue=>{pe.value||G(ue)||(Je.value[ue]=!1)},B=ue=>{pe.value||G(ue)&&(Je.value[ue]=!0)},oe=()=>{var ue,re;if(l.activeTopicId){for(const K of y.value)if((ue=K.topics)!=null&&ue.some(U=>U.id===l.activeTopicId)&&(We.value[K.id]=!1),K.subcategories)for(const U of K.subcategories)(re=U.topics)!=null&&re.some(ie=>ie.id===l.activeTopicId)&&(We.value[K.id]=!1,Je.value[U.id]=!1);ut(()=>{setTimeout(()=>{const K=o.value,U=K==null?void 0:K.querySelector(".topic-item.is-active");if(!U||!K)return;const ie=U.getBoundingClientRect().top-K.getBoundingClientRect().top;K.scrollTo({top:K.scrollTop+ie-(K.clientHeight-U.clientHeight)/2,behavior:"smooth"})},80)})}};qe(()=>l.activeTopicId,ue=>{ue&&oe()},{immediate:!0}),qe(()=>l.collapsed,ue=>{ue||oe()});const De=W(()=>{if(!me.value.trim())return y.value;const ue=me.value.toLowerCase().trim();return y.value.map(re=>{let K=[];re.topics&&(K=re.topics.filter(ke=>ke.title.toLowerCase().includes(ue)||ke.summary.toLowerCase().includes(ue)));let U=[];re.subcategories&&(U=re.subcategories.map(ke=>({...ke,topics:ke.topics.filter(Ae=>Ae.title.toLowerCase().includes(ue)||Ae.summary.toLowerCase().includes(ue))})).filter(ke=>ke.topics.length>0||ke.title.toLowerCase().includes(ue)));const ie=re.title.toLowerCase().includes(ue);return ie||K.length>0||U.length>0?{...re,topics:ie?re.topics:K,subcategories:ie?re.subcategories:U}:null}).filter(Boolean)});return(ue,re)=>(m(),h("div",{class:$e(["tutorial-tree-container",{"is-collapsed":e.collapsed}])},[s("div",{class:"tree-collapse-toggle",title:e.collapsed?r(n)("tutorialExpandCatalog"):r(n)("tutorialCollapseCatalog")},[s("m3e-icon-button",{size:"extra-small",onClick:re[0]||(re[0]=K=>p("toggle-collapse")),width:"narrow"},[s("span",Lv,d(e.collapsed?"chevron_right":"chevron_left"),1)])],8,Rv),e.collapsed?H("",!0):(m(),h("div",Av,[s("div",zv,[he(d(r(n)("tutorUrl"))+" ",1),s("m3e-select",{class:"series-select density-3",value:e.seriesId||"",onChange:O},[(m(!0),h(ge,null,Le(I.value,K=>(m(),h("m3e-option",{key:K.id,value:K.id,selected:K.id===e.seriesId},d(K.title),9,Nv))),128))],40,Ov)]),s("div",Dv,[s("m3e-search-bar",{class:"tree-search-bar",clearable:"",onClear:re[2]||(re[2]=K=>me.value="")},[re[6]||(re[6]=s("span",{slot:"leading",class:"material-symbols-rounded"},"search",-1)),$t(s("input",{ref_key:"searchInputRef",ref:se,slot:"input","onUpdate:modelValue":re[1]||(re[1]=K=>me.value=K),placeholder:r(n)("tutorialSearchPlaceholder")},null,8,Mv),[[Jt,me.value]])],32)]),T.value&&!e.mobile?(m(),h("m3e-button-group",Fv,[s("m3e-button",{toggle:"",variant:"tonal",shape:"square",size:"small","data-view":"article",selected:!u.value,onChange:Z},[re[7]||(re[7]=s("span",{class:"material-symbols-rounded",slot:"icon"},"article",-1)),he(" "+d(r(n)("viewArticles")),1)],40,Wv),s("m3e-button",{toggle:"",variant:"tonal",shape:"square",size:"small","data-view":"quiz",selected:u.value,disabled:pe.value,onChange:Z},[re[8]||(re[8]=s("span",{class:"material-symbols-rounded",slot:"icon"},"fact_check",-1)),he(" "+d(r(n)("quizShort")),1)],40,Uv)])):H("",!0),s("div",{ref_key:"treeListRef",ref:o,class:"tree-nodes-scroll"},[me.value.trim()?(m(),ot(Dl,{key:0,query:me.value,onOpenTopic:Be,onClose:re[3]||(re[3]=K=>me.value="")},null,8,["query"])):(m(),h("m3e-action-list",jv,[u.value?(m(),h(ge,{key:0},[(m(!0),h(ge,null,Le(ee.value,({stage:K,rows:U})=>(m(),h("m3e-expandable-list-item",{key:K.id,class:"stage-item",open:X(K.id),onOpening:ie=>Q(K.id),onClosing:ie=>le(K.id)},[re[10]||(re[10]=s("span",{slot:"leading",class:"material-symbols-rounded-fill"},"folder",-1)),s("span",Hv,d(K.title),1),s("div",Gv,[(m(!0),h(ge,null,Le(U,ie=>(m(),h("m3e-list-action",{key:ie.id,class:$e(["topic-item",{"is-active":e.activeTopicId===ie.id}]),disabled:te(ie.id).total===0,onClick:ke=>we(ie.id)},[re[9]||(re[9]=s("span",{slot:"leading",class:"material-symbols-rounded"},"fact_check",-1)),s("span",Kv,d(ie.title),1),s("span",{slot:"trailing",class:$e(["quiz-score-chip",{"chip-none":te(ie.id).total===0,"chip-done":te(ie.id).total>0&&te(ie.id).correct===te(ie.id).total}])},[te(ie.id).total===0?(m(),h(ge,{key:0},[he(d(r(n)("scoreNone")),1)],64)):(m(),h(ge,{key:1},[te(ie.id).correct===te(ie.id).total?(m(),h("span",Qv,"check_circle")):H("",!0),he(" "+d(te(ie.id).correct)+"/"+d(te(ie.id).total),1)],64))],2)],10,Vv))),128))])],40,Bv))),128)),ee.value.length===0?(m(),ot(cn,{key:0,icon:"search_off",text:r(n)("noTutorialMatch")},null,8,["text"])):H("",!0)],64)):(m(),h(ge,{key:1},[(m(!0),h(ge,null,Le(De.value,K=>(m(),h("m3e-expandable-list-item",{key:K.id,class:"stage-item",open:X(K.id),onOpening:U=>Q(K.id),onClosing:U=>le(K.id)},[re[12]||(re[12]=s("span",{slot:"leading",class:"material-symbols-rounded-fill"},"folder",-1)),s("span",Jv,d(K.title),1),s("div",Xv,[(m(!0),h(ge,null,Le(K.topics,U=>{var ie,ke;return m(),h("m3e-list-action",{key:U.id,class:$e(["topic-item",{"is-active":e.activeTopicId===U.id}]),onClick:Ae=>p("select-topic",U.id)},[s("span",{slot:"leading",class:$e(e.activeTopicId===U.id?"material-symbols-rounded-fill":"material-symbols-rounded")},"article",2),s("span",ey,d(U.title),1),(ie=e.completedTopics)!=null&&ie.has(U.id)||w.value.has(U.id)&&!e.mobile?(m(),h("div",ty,[(ke=e.completedTopics)!=null&&ke.has(U.id)?(m(),h("span",ny,"check_circle")):H("",!0),w.value.has(U.id)&&!e.mobile?(m(),h("button",{key:1,type:"button",class:$e(["quiz-entry-btn",{"is-done":f(U.id)}]),title:f(U.id)?r(n)("quizDoneTitle"):r(n)("completeQuizTitle"),"aria-label":f(U.id)?r(n)("quizDoneTitle"):r(n)("completeQuizTitle"),onClick:it(Ae=>we(U.id),["stop","prevent"]),onKeydown:re[4]||(re[4]=it(()=>{},["stop"]))},[s("span",{class:$e(f(U.id)?"material-symbols-rounded-fill":"material-symbols-rounded")},d(f(U.id)?"done_all":"quiz"),3)],42,sy)):H("",!0)])):H("",!0)],10,Zv)}),128)),(m(!0),h(ge,null,Le(K.subcategories,U=>(m(),h("m3e-expandable-list-item",{key:U.id,class:"subcat-item",open:G(U.id),onOpening:ie=>z(U.id),onClosing:ie=>B(U.id)},[re[11]||(re[11]=s("span",{slot:"leading",class:"material-symbols-rounded-fill"},"folder_special",-1)),s("span",oy,d(U.title),1),s("div",ay,[(m(!0),h(ge,null,Le(U.topics,ie=>{var ke,Ae;return m(),h("m3e-list-action",{key:ie.id,class:$e(["topic-item",{"is-active":e.activeTopicId===ie.id}]),onClick:et=>p("select-topic",ie.id)},[s("span",{slot:"leading",class:$e(e.activeTopicId===ie.id?"material-symbols-rounded-fill":"material-symbols-rounded")},"article",2),s("span",ly,d(ie.title),1),(ke=e.completedTopics)!=null&&ke.has(ie.id)||w.value.has(ie.id)&&!e.mobile?(m(),h("div",cy,[(Ae=e.completedTopics)!=null&&Ae.has(ie.id)?(m(),h("span",dy,"check_circle")):H("",!0),w.value.has(ie.id)&&!e.mobile?(m(),h("button",{key:1,type:"button",class:$e(["quiz-entry-btn",{"is-done":f(ie.id)}]),title:f(ie.id)?r(n)("quizDoneTitle"):r(n)("completeQuizTitle"),"aria-label":f(ie.id)?r(n)("quizDoneTitle"):r(n)("completeQuizTitle"),onClick:it(et=>we(ie.id),["stop","prevent"]),onKeydown:re[5]||(re[5]=it(()=>{},["stop"]))},[s("span",py,d(f(ie.id)?"done_all":"quiz"),1)],42,uy)):H("",!0)])):H("",!0)],10,ry)}),128))])],40,iy))),128))])],40,Yv))),128)),De.value.length===0?(m(),ot(cn,{key:0,icon:"search_off",text:r(n)("noTutorialMatch")},null,8,["text"])):H("",!0)],64))]))],512),u.value||ce.value||T.value?(m(),h("div",my,[u.value?(m(),h("span",{key:0,class:"progress-chip is-score",title:r(n)("progressQuizTooltip")},[re[13]||(re[13]=s("span",{class:"material-symbols-rounded"},"scoreboard",-1)),s("span",null,d(r(i)("progressQuizPassed",{done:S.value,total:C.value})),1)],8,fy)):(m(),h(ge,{key:1},[ce.value?(m(),h("span",{key:0,class:"progress-chip",title:r(n)("progressTopicsTooltip")},[re[14]||(re[14]=s("span",{class:"material-symbols-rounded"},"task_alt",-1)),s("span",null,d(r(i)("progressTopicsDone",{done:v.value,total:N.value.length})),1)],8,gy)):H("",!0),T.value&&!e.mobile?(m(),h("span",{key:1,class:$e(["progress-chip is-score",{"is-empty":V.value===null}]),title:r(n)("progressQuizTooltip")},[re[15]||(re[15]=s("span",{class:"material-symbols-rounded"},"scoreboard",-1)),s("span",null,d(V.value===null?r(n)("progressNoQuiz"):r(i)("progressQuizAverage",{score:V.value})),1)],10,hy)):H("",!0)],64))])):H("",!0),s("m3e-fab",{class:"locate-fab",size:"small",title:r(n)("locateCurrentTopic"),onClick:oe},[...re[16]||(re[16]=[s("span",{class:"material-symbols-rounded"},"my_location",-1)])],8,vy)]))],2))}}),by=gt(yy,[["__scopeId","data-v-99f03552"]]),_y={class:"content-wrapper"},xy={class:"main-content"},wy={key:0,class:"article-header"},ky=["title"],Ty={class:"material-symbols-rounded"},Ey={class:"article-breadcrumb density-3"},Iy={disabled:""},Sy={key:1,class:"quiz-return-bar"},Py={class:"quiz-return-text"},Cy={class:"meta-info-bar"},$y={class:"meta-item"},qy={class:"meta-item"},Ry={class:"article-title","m3e-toc-ignore":""},Ly={class:"article-summary"},Ay={key:2,variant:"surface",class:"tutorial-callout overview-callout"},zy={key:3,class:"code-example-card"},Oy={class:"card-header"},Ny={class:"header-left"},Dy={class:"code-title"},My={class:"header-actions"},Fy={class:"material-symbols-rounded"},Wy=["title"],Uy=["innerHTML"],jy=["id"],By={key:0,class:"section-heading"},Hy={class:"section-text"},Gy={key:1,class:"md3-table-wrapper"},Vy={class:"md3-tutorial-table"},Ky=["id"],Qy={key:2,class:"code-example-card sub-card"},Yy={class:"card-header"},Jy={class:"code-title"},Xy={class:"header-actions"},Zy=["onClick"],eb={class:"material-symbols-rounded"},tb=["onClick"],nb=["innerHTML"],sb={key:3,variant:"secondary",class:"tutorial-callout"},ib=["variant"],ob={slot:"icon",class:"material-symbols-rounded"},ab={key:0,slot:"label"},rb={key:4,variant:"surface",class:"tutorial-callout"},lb={slot:"label"},cb={class:"callout-list"},db={key:5,variant:"primary",class:"tutorial-callout"},ub={slot:"label"},pb={class:"callout-list"},mb={key:6,class:"completed-bar"},fb=["selected"],gb={slot:"icon",class:"material-symbols-rounded"},hb=["title"],vb={class:"tutorial-nav-footer"},yb={class:"nav-text-group"},bb={class:"nav-direction"},_b={class:"nav-title"},xb={key:1,class:"nav-placeholder"},wb={class:"nav-text-group right-align"},kb={class:"nav-direction"},Tb={class:"nav-title"},Eb=["title"],Ib=["title"],Sb={key:0,class:"toc-sidebar"},Pb={for:"tutorial-article","max-depth":"2",class:"toc-nav"},Cb={slot:"overline"},$b={slot:"title"},qb={class:"toc-drawer"},Rb={class:"toc-drawer-head"},Lb={class:"toc-drawer-title"},Ab=["title"],zb={for:"tutorial-article","max-depth":"2",class:"toc-nav"},Ob={slot:"overline"},Nb={slot:"title"},Db=232,$r="tutorial-search",Mb=ft({__name:"TutorialContent",props:{topic:{},isCompleted:{type:Boolean},stages:{},seriesTitle:{},codeTheme:{},searchTarget:{},returnToQuizTopicId:{},backMode:{default:"home"},showTocDrawer:{type:Boolean,default:!0},embedded:{type:Boolean,default:!1},mobile:{type:Boolean,default:!1}},emits:["select-topic","back","back-to-home","load-code-to-editor","toggle-completed","open-quiz","return-to-quiz","contextmenu-tutorial"],setup(e,{emit:t}){const n=e,i=W(()=>`theme-${n.codeTheme||"github-dark"}`),o=_=>{switch(_){case"primary":return"psychology";case"secondary":return"info";case"tertiary":return"lightbulb";case"error":return"warning"}},l=t,p=$(null),u=$(""),f=$(!1),{t:y}=kt(),I=W(()=>!!Xn(n.topic.id)),O=()=>l("toggle-completed"),N=()=>l("open-quiz"),v=()=>{n.backMode==="previous"?l("back"):l("back-to-home")},V=()=>{f.value=!0},te=()=>{f.value=!1},ee=$(!1),S=$(!1),C=650+Db,w=C-60;let T=null;const ae=()=>{const _=p.value;if(!_)return;const k=_.clientWidth-64;S.value?k<w&&(S.value=!1):k>=C&&(S.value=!0)},Z=_=>_.split(`
`).filter(k=>k.trim()).length,ce=W(()=>{const _=n.topic.content;let k=(n.topic.summary||"").length+(_.overview||"").length,R=0,F=0,Ie=0;for(const Se of _.sections){k+=(Se.heading||"").length+(Se.text||"").length+(Se.notes||"").length;for(const Me of Se.callouts||[])k+=(Me.label||"").length+Me.content.length;Se.table&&(k+=Se.table.headers.join("").length+Se.table.rows.flat().join("").length,F+=Se.table.rows.length),Se.code&&(R+=Z(Se.code)),Se.heading&&Ie++}k+=(_.takeaways||[]).join("").length+(_.tips||[]).join("").length,_.codeExample&&(R+=Z(_.codeExample));const Ce=k/300+(R+F+Ie)*5/60;return Math.max(1,Math.ceil(Ce))}),we=W(()=>n.topic.kind==="reference"),me=W(()=>!we.value&&n.topic.content.sections.some(_=>_.heading)),se=W(()=>{const _=U.value.length,k=ie.value+1;return _>0?`${k} / ${_}`:""}),pe=()=>{var _;(_=Wt(p.value))==null||_.scrollTo({top:0,behavior:"smooth"})},Be=_=>`python_you_tutorial_scroll_${_}`,We=_=>{var F;const k=_||((F=n.topic)==null?void 0:F.id);if(!k)return;const R=Wt(p.value);R&&Re.setItem(Be(k),R.scrollTop.toString())},Je=()=>{var k;D();const _=Wt(p.value);!_||!((k=n.topic)!=null&&k.id)||(Re.setItem(Be(n.topic.id),_.scrollTop.toString()),ee.value=_.scrollTop>400)},Ke=_=>{Ps(p.value,k=>{if(n.searchTarget&&n.searchTarget.topicId===n.topic.id){B();return}if(_){k.scrollTop=0;return}const R=Re.getItem(Be(n.topic.id));k.scrollTop=R===null?0:parseFloat(R)||0})};let Te=0,X=null,G=null;const Q=_=>_.sectionIndex===void 0?null:_.rowIndex!==void 0?`api-${n.topic.id}-${_.sectionIndex}-${_.rowIndex}`:`section-${n.topic.id}-${_.sectionIndex}`,le=()=>{var k;(k=CSS.highlights)==null||k.delete($r),G!==null&&(window.clearTimeout(G),G=null)},z=(_,k)=>{le();const R=(k||"").trim();if(!_||!R)return;const F=window.Highlight,Ie=CSS;if(!F||!Ie.highlights)return;const Ce=R.toLowerCase(),Se=document.createTreeWalker(_,NodeFilter.SHOW_TEXT,{acceptNode(ze){const He=ze.parentElement;return!He||He.closest("script, style")?NodeFilter.FILTER_REJECT:(ze.nodeValue||"").toLowerCase().includes(Ce)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}}),Me=[];for(;Se.nextNode()&&Me.length<30;){const ze=Se.currentNode,Pt=(ze.nodeValue||"").toLowerCase();let E=0,M=Pt.indexOf(Ce);for(;M>=0&&Me.length<30;){const j=document.createRange();j.setStart(ze,M),j.setEnd(ze,M+R.length),Me.push(j),E=M+R.length,M=Pt.indexOf(Ce,E)}}Me.length>0&&(Ie.highlights.set($r,new F(...Me)),G=window.setTimeout(le,5e3))},B=()=>{const _=n.searchTarget;if(!_||_.topicId!==n.topic.id)return;const k=++Te,R=Q(_),F=R?`#${CSS.escape(R)}`:".main-content";if(!R&&!_.term)return;const Ie=Ce=>{var ze;if(k!==Te)return;const Se=(ze=p.value)==null?void 0:ze.querySelector(F),Me=Wt(p.value);if(Se&&Me&&Se.getBoundingClientRect().height>0){const He=Se.getBoundingClientRect().top-Me.getBoundingClientRect().top-24;Math.abs(He)>1&&(Me.scrollTop=Math.max(0,Me.scrollTop+He)),R&&(document.querySelectorAll(".is-search-target").forEach(Pt=>Pt.classList.remove("is-search-target")),Se.offsetWidth,Se.classList.add("is-search-target"),X!==null&&window.clearTimeout(X),X=window.setTimeout(()=>{Se.classList.remove("is-search-target"),X=null},2400)),z(Se,_.term);return}Ce>0&&requestAnimationFrame(()=>Ie(Ce-1))};Ie(120)},oe=_=>{const k=p.value;k&&(Object.defineProperty(k,"scrollTop",{configurable:!0,get:()=>_.scrollTop,set:R=>{_.scrollTop=R}}),_.addEventListener("scroll",()=>k.dispatchEvent(new Event("scroll"))))};let De=null,ue=null;Ut(()=>{ue=Ps(p.value,_=>{_.addEventListener("scroll",Je),De=()=>_.removeEventListener("scroll",Je),oe(_)}),Ke(!1),ae(),T=new ResizeObserver(ae),p.value&&T.observe(p.value)}),dn(()=>{We()}),va(()=>{ue==null||ue(),ue=null,De==null||De(),De=null,T==null||T.disconnect(),T=null,Te++,le(),X!==null&&(window.clearTimeout(X),X=null)}),qe(()=>{var _;return(_=n.topic)==null?void 0:_.id},(_,k)=>{_!==k&&(k&&We(k),le(),f.value=!1,Ke(!0))}),qe(()=>{var _;return(_=n.searchTarget)==null?void 0:_.nonce},()=>{n.searchTarget&&n.searchTarget.topicId===n.topic.id&&B()});const re=_=>{if(!_)return"";try{return ln.highlight(_,{language:"python"}).value}catch{return _.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}},K=W(()=>n.stages||[]),U=W(()=>{const _=[];for(const k of K.value)if(k.topics&&_.push(...k.topics),k.subcategories)for(const R of k.subcategories)R.topics&&_.push(...R.topics);return _}),ie=W(()=>U.value.findIndex(_=>_.id===n.topic.id)),ke=W(()=>ie.value>0?U.value[ie.value-1]:null),Ae=W(()=>ie.value>=0&&ie.value<U.value.length-1?U.value[ie.value+1]:null),et=async(_,k)=>{await Xs(_)&&(u.value=k,setTimeout(()=>{u.value===k&&(u.value="")},2e3))},lt=_=>{l("load-code-to-editor",{code:_,topicId:n.topic.id,topicTitle:n.topic.title})},ct=$({visible:!1,syntax:"",description:"",x:0,y:0});let P=0;const D=()=>{ct.value.visible&&(ct.value.visible=!1)},be=(_,k,R)=>{var Se;const F=document,Ie=(Se=F.caretRangeFromPoint)==null?void 0:Se.call(F,_,k);if(!Ie||Ie.startContainer.nodeType!==Node.TEXT_NODE||!R.contains(Ie.startContainer))return null;const Ce=document.createRange();return Ce.setStart(R,0),Ce.setEnd(Ie.startContainer,Ie.startOffset),Ce.toString().length},J=_=>{const k=_.currentTarget;cancelAnimationFrame(P),P=requestAnimationFrame(()=>{const R=be(_.clientX,_.clientY,k);if(R===null){D();return}const{word:F}=Po(k.textContent||"",R),Ie=F?El(F):null;if(!Ie){D();return}const Ce=Ie.split(`
`);ct.value={visible:!0,syntax:Ce[0],description:Ce.slice(1).join(`
`),x:_.clientX,y:_.clientY}})};return(_,k)=>(m(),h("m3e-content-pane",{ref_key:"contentViewRef",ref:p,id:"tutorial-article",class:"tutorial-content-view",onContextmenu:k[6]||(k[6]=it(R=>l("contextmenu-tutorial",R),["prevent"]))},[s("div",_y,[Fe(Cl,{visible:ct.value.visible,syntax:ct.value.syntax,description:ct.value.description,x:ct.value.x,y:ct.value.y},null,8,["visible","syntax","description","x","y"]),s("div",xy,[e.embedded?H("",!0):(m(),h("div",wy,[s("m3e-icon-button",{class:"article-back-btn",variant:"outlined",title:e.backMode==="previous"?r(y)("backToPrevious"):r(y)("backToLearnHome"),onClick:v},[s("span",Ty,d(e.backMode==="previous"?"arrow_back":"home"),1)],8,ky),s("m3e-breadcrumb",Ey,[s("m3e-breadcrumb-item",{onClick:k[0]||(k[0]=R=>l("back-to-home"))},d(r(y)("navTutorial")),1),s("m3e-breadcrumb-item",Iy,d(e.seriesTitle||e.topic.stage),1),s("m3e-breadcrumb-item",null,d(e.topic.title),1)])])),e.returnToQuizTopicId?(m(),h("div",Sy,[k[8]||(k[8]=s("span",{class:"material-symbols-rounded quiz-return-icon"},"fact_check",-1)),s("span",Py,d(r(y)("returnToQuizHint")),1),s("m3e-button",{variant:"tonal",size:"small",onClick:k[1]||(k[1]=R=>l("return-to-quiz"))},[k[7]||(k[7]=s("span",{slot:"icon",class:"material-symbols-rounded"},"arrow_back",-1)),he(" "+d(r(y)("returnToQuiz")),1)])])):H("",!0),s("div",Cy,[s("span",$y,[k[9]||(k[9]=s("span",{class:"material-symbols-rounded",style:{"font-size":"16px"}},"schedule",-1)),s("span",null,d(r(y)("readingTimeText").replace("{time}",String(ce.value))),1)]),k[11]||(k[11]=s("span",{class:"meta-separator"},"·",-1)),s("span",qy,[k[10]||(k[10]=s("span",{class:"material-symbols-rounded",style:{"font-size":"16px"}},"format_list_numbered",-1)),s("span",null,d(se.value),1)])]),s("h1",Ry,[Fe(bt,{text:e.topic.title},null,8,["text"])]),s("p",Ly,[Fe(bt,{text:e.topic.summary},null,8,["text"])]),e.topic.content.overview?(m(),h("m3e-callout",Ay,[Fe(bt,{text:e.topic.content.overview,tag:"p",variant:"tertiary"},null,8,["text"])])):H("",!0),e.topic.content.codeExample?(m(),h("div",zy,[s("div",Oy,[s("div",Ny,[k[12]||(k[12]=s("span",{class:"material-symbols-rounded"},"terminal",-1)),s("span",Dy,d(r(y)("tutorialInteractiveExample")),1)]),s("div",My,[s("m3e-icon-button",{variant:"tonal",size:"extra-small",onClick:k[2]||(k[2]=R=>et(e.topic.content.codeExample,"main"))},[s("span",Fy,d(u.value==="main"?"check":"content_copy"),1)]),s("m3e-button",{class:"tutorial-run-btn",variant:"filled",size:"extra-small",title:r(y)("tutorialClickToRun"),onClick:k[3]||(k[3]=R=>lt(e.topic.content.codeExample))},[k[13]||(k[13]=s("span",{slot:"icon",class:"material-symbols-rounded"},"play_arrow",-1)),he(" "+d(r(y)("tutorialRunInIDE")),1)],8,Wy)])]),s("pre",{class:$e(["code-block",i.value])},[s("code",{class:"hljs",innerHTML:re(e.topic.content.codeExample),onMousemove:J,onMouseleave:D},null,40,Uy)],2)])):H("",!0),(m(!0),h(ge,null,Le(e.topic.content.sections,(R,F)=>(m(),h("div",{key:F,id:`section-${e.topic.id}-${F}`,class:"section-block"},[R.heading&&!we.value?(m(),h("h2",By,[Fe(bt,{text:R.heading},null,8,["text"])])):H("",!0),s("p",Hy,[Fe(bt,{text:R.text},null,8,["text"])]),R.table?(m(),h("div",Gy,[s("table",Vy,[s("thead",null,[s("tr",null,[(m(!0),h(ge,null,Le(R.table.headers,(Ie,Ce)=>(m(),h("th",{key:Ce},[Fe(bt,{text:Ie},null,8,["text"])]))),128))])]),s("tbody",null,[(m(!0),h(ge,null,Le(R.table.rows,(Ie,Ce)=>(m(),h("tr",{key:Ce,id:`api-${e.topic.id}-${F}-${Ce}`},[(m(!0),h(ge,null,Le(Ie,(Se,Me)=>(m(),h("td",{key:Me},[Fe(bt,{text:Se},null,8,["text"])]))),128))],8,Ky))),128))])])])):H("",!0),R.code?(m(),h("div",Qy,[s("div",Yy,[s("span",Jy,d(r(y)("tutorialCodeSnippet")),1),s("div",Xy,[s("m3e-icon-button",{variant:"tonal",size:"extra-small",onClick:Ie=>et(R.code,`section-${F}`)},[s("span",eb,d(u.value===`section-${F}`?"check":"content_copy"),1)],8,Zy),s("m3e-button",{class:"tutorial-run-btn",variant:"filled",size:"extra-small",onClick:Ie=>lt(R.code)},[k[14]||(k[14]=s("span",{slot:"icon",class:"material-symbols-rounded"},"play_arrow",-1)),he(" "+d(r(y)("tutorialImportAndRun")),1)],8,tb)])]),s("pre",{class:$e(["code-block",i.value])},[s("code",{class:"hljs",innerHTML:re(R.code),onMousemove:J,onMouseleave:D},null,40,nb)],2)])):H("",!0),R.notes?(m(),h("m3e-callout",sb,[k[15]||(k[15]=s("span",{slot:"icon",class:"material-symbols-rounded"},"info",-1)),Fe(bt,{text:R.notes,variant:"secondary"},null,8,["text"])])):H("",!0),(m(!0),h(ge,null,Le(R.callouts,(Ie,Ce)=>(m(),h("m3e-callout",{key:`callout-${Ce}`,variant:Ie.variant,class:"tutorial-callout"},[s("span",ob,d(o(Ie.variant)),1),Ie.label?(m(),h("span",ab,d(Ie.label),1)):H("",!0),Fe(bt,{text:Ie.content,variant:Ie.variant},null,8,["text","variant"])],8,ib))),128))],8,jy))),128)),e.topic.content.tips&&e.topic.content.tips.length>0?(m(),h("m3e-callout",rb,[k[16]||(k[16]=s("span",{slot:"icon",class:"material-symbols-rounded"},"lightbulb",-1)),s("span",lb,d(r(y)("tutorialTipsTitle")),1),s("ul",cb,[(m(!0),h(ge,null,Le(e.topic.content.tips,(R,F)=>(m(),h("li",{key:F},[Fe(bt,{text:R,variant:"surface"},null,8,["text"])]))),128))])])):H("",!0),e.topic.content.takeaways&&e.topic.content.takeaways.length>0?(m(),h("m3e-callout",db,[k[17]||(k[17]=s("span",{slot:"icon",class:"material-symbols-rounded"},"psychology",-1)),s("span",ub,d(r(y)("keyTakeaways")),1),s("ul",pb,[(m(!0),h(ge,null,Le(e.topic.content.takeaways,(R,F)=>(m(),h("li",{key:F},[Fe(bt,{text:R,variant:"primary"},null,8,["text"])]))),128))])])):H("",!0),we.value?H("",!0):(m(),h("div",mb,[s("m3e-button",{toggle:"",variant:"filled",size:"medium",selected:!!e.isCompleted,onChange:O},[s("span",gb,d(e.isCompleted?"check_circle":"radio_button_unchecked"),1),he(" "+d(e.isCompleted?r(y)("markedComplete"):r(y)("markComplete")),1)],40,fb),I.value&&!e.mobile?(m(),h("m3e-button",{key:0,variant:"filled",size:"medium",title:r(y)("completeQuizTitle"),onClick:N},[k[18]||(k[18]=s("span",{slot:"icon",class:"material-symbols-rounded"},"fact_check",-1)),he(" "+d(r(y)("quizBtn")),1)],8,hb)):H("",!0)])),s("div",vb,[ke.value?(m(),h("m3e-button",{key:0,class:"nav-page-btn prev-btn",onClick:k[4]||(k[4]=R=>l("select-topic",ke.value.id)),variant:"text",size:"medium"},[k[19]||(k[19]=s("span",{slot:"icon",class:"material-symbols-rounded"},"arrow_back",-1)),s("div",yb,[s("span",bb,d(r(y)("tutorialPrevious")),1),s("span",_b,d(ke.value.title),1)])])):(m(),h("div",xb)),Ae.value?(m(),h("m3e-button",{key:2,class:"nav-page-btn next-btn",onClick:k[5]||(k[5]=R=>l("select-topic",Ae.value.id)),variant:"text",size:"medium"},[s("div",wb,[s("span",kb,d(r(y)("tutorialNext")),1),s("span",Tb,d(Ae.value.title),1)]),k[20]||(k[20]=s("span",{slot:"trailing-icon",class:"material-symbols-rounded"},"arrow_forward",-1))])):H("",!0)]),$t(s("m3e-fab",{class:"tutorial-back-to-top",size:"small",variant:"secondary",title:r(y)("backToTop"),onClick:pe},[...k[21]||(k[21]=[s("span",{class:"material-symbols-rounded"},"arrow_upward",-1)])],8,Eb),[[Is,ee.value]]),me.value&&!S.value&&e.showTocDrawer!==!1&&!e.mobile?(m(),h("m3e-fab",{key:7,class:"tutorial-toc-fab",size:"small",variant:"tonal",title:r(y)("tocOpen"),onClick:V},[...k[22]||(k[22]=[s("span",{class:"material-symbols-rounded"},"toc",-1)])],8,Ib)):H("",!0)]),Fe(Es,{name:"toc-slide"},{default:rn(()=>[me.value&&S.value?(m(),h("aside",Sb,[s("m3e-toc",Pb,[s("span",Cb,[Fe(bt,{text:e.topic.stage},null,8,["text"])]),s("span",$b,d(r(y)("tocTitle")),1)])])):H("",!0)]),_:1})]),(m(),ot(Zs,{to:"body"},[Fe(Es,{name:"toc-drawer"},{default:rn(()=>[f.value?(m(),h("div",{key:0,class:"toc-drawer-layer",onClick:it(te,["self"])},[s("aside",qb,[s("div",Rb,[s("span",Lb,d(r(y)("tocTitle")),1),s("m3e-icon-button",{size:"extra-small",title:r(y)("close"),onClick:te},[...k[23]||(k[23]=[s("span",{class:"material-symbols-rounded"},"close",-1)])],8,Ab)]),s("m3e-toc",zb,[s("span",Ob,[Fe(bt,{text:e.topic.stage},null,8,["text"])]),s("span",Nb,d(r(y)("tocTitle")),1)])])])):H("",!0)]),_:1})]))],544))}}),Ml=gt(Mb,[["__scopeId","data-v-93da7ec1"]]),Fb={class:"quiz-dir-wrapper"},Wb={class:"dir-breadcrumb density-3"},Ub={class:"quiz-dir-header"},jb=["title"],Bb={class:"dir-title"},Hb={class:"dir-subtitle"},Gb={class:"dir-stages"},Vb={class:"dir-stage-header"},Kb={class:"dir-stage-title"},Qb=["onClick","onKeydown"],Yb={class:"dir-topic-title"},Jb={key:0,class:"dir-score-chip chip-none"},Xb={key:1,class:"dir-score-chip chip-done"},Zb={key:2,class:"dir-score-chip"},e1=ft({__name:"QuizDirectory",props:{stages:{},seriesTitle:{},seriesId:{},activeTopicId:{}},emits:["open-quiz","back","back-to-tutorial","back-to-home"],setup(e,{emit:t}){const{t:n}=kt(),i=e,o=t,l=W(()=>i.stages||[]),p=$(0);qe(()=>i.activeTopicId,()=>{p.value++},{immediate:!0});const u=ee=>(p.value,Cs(ee)),f=(ee,S)=>{ee.key!=="Enter"&&ee.key!==" "||(ee.preventDefault(),u(S).total>0&&o("open-quiz",S))},y=ee=>{const S=w=>(w||[]).filter(T=>T.kind!=="reference"),C=S(ee.topics);if(ee.subcategories)for(const w of ee.subcategories)C.push(...S(w.topics));return C},I=W(()=>l.value.map(ee=>({stage:ee,rows:y(ee)})).filter(ee=>ee.rows.length>0)),O=$(null),N=ee=>`python_you_quizdir_scroll_${ee||"default"}`,v=ee=>{const S=Wt(O.value);S&&Re.setItem(N(ee),S.scrollTop.toString())},V=ee=>{Ps(O.value,S=>{const C=Re.getItem(N(ee)),w=C?Number(C):0;S.scrollTop=Number.isFinite(w)?Math.max(0,w):0})};let te=i.seriesId||"";return qe(()=>i.seriesId,ee=>{const S=ee||"";te&&v(te),te=S,ut(()=>V(S))}),Ut(()=>V(te)),dn(()=>v(te)),(ee,S)=>(m(),h("m3e-content-pane",{ref_key:"viewRef",ref:O,class:"quiz-directory"},[s("div",Fb,[s("m3e-breadcrumb",Wb,[s("m3e-breadcrumb-item",{onClick:S[0]||(S[0]=C=>o("back-to-home"))},d(r(n)("navTutorial")),1),s("m3e-breadcrumb-item",{onClick:S[1]||(S[1]=C=>o("back-to-tutorial"))},d(e.seriesTitle),1),s("m3e-breadcrumb-item",null,d(r(n)("breadcrumbQuizCatalog")),1)]),s("div",Ub,[s("m3e-icon-button",{class:"dir-back-btn",variant:"outlined",title:r(n)("backToPrevious"),onClick:S[2]||(S[2]=C=>o("back"))},[...S[3]||(S[3]=[s("span",{class:"material-symbols-rounded"},"arrow_back",-1)])],8,jb),s("div",null,[s("div",Bb,d(r(n)("quizDirectoryTitle")),1),s("div",Hb,d(r(n)("quizDirectorySubtitle")),1)])]),s("div",Gb,[(m(!0),h(ge,null,Le(I.value,({stage:C,rows:w})=>(m(),h("div",{key:C.id,class:"dir-stage-block"},[s("div",Vb,[S[4]||(S[4]=s("span",{class:"material-symbols-rounded-fill dir-stage-icon"},"folder",-1)),s("span",Kb,d(C.title),1)]),(m(!0),h(ge,null,Le(w,T=>(m(),h("div",{key:T.id,class:$e(["dir-topic-row",{"is-active":e.activeTopicId===T.id,"is-disabled":u(T.id).total===0}]),role:"button",tabindex:"0",onClick:ae=>u(T.id).total>0&&o("open-quiz",T.id),onKeydown:ae=>f(ae,T.id)},[S[6]||(S[6]=s("span",{class:"material-symbols-rounded dir-topic-icon"},"fact_check",-1)),s("span",Yb,[Fe(bt,{text:T.title},null,8,["text"])]),u(T.id).total===0?(m(),h("span",Jb,d(r(n)("scoreNone")),1)):u(T.id).correct===u(T.id).total&&u(T.id).total>0?(m(),h("span",Xb,[S[5]||(S[5]=s("span",{class:"material-symbols-rounded"},"check_circle",-1)),he(" "+d(u(T.id).correct)+"/"+d(u(T.id).total),1)])):(m(),h("span",Zb,d(u(T.id).correct)+"/"+d(u(T.id).total),1)),S[7]||(S[7]=s("span",{class:"material-symbols-rounded dir-arrow"},"chevron_right",-1))],42,Qb))),128))]))),128))])])],512))}}),t1=gt(e1,[["__scopeId","data-v-30f2b316"]]),Fl="python_you_quiz_code_drafts",Ca=()=>{try{const e=Re.getItem(Fl);if(e){const t=JSON.parse(e);if(t&&typeof t=="object")return t}}catch{}return{}},Wl=e=>{try{Re.setItem(Fl,JSON.stringify(e))}catch{}};function n1(e,t){var n;return!e||!t?"":((n=Ca()[e])==null?void 0:n[t])||""}function sa(e,t,n){if(!e||!t)return;const i=Ca();i[e]||(i[e]={}),n?i[e][t]=n:delete i[e][t],Object.keys(i[e]).length===0&&delete i[e],Wl(i)}function s1(e){const t=Ca();t[e]&&(delete t[e],Wl(t))}const i1={class:"quiz-wrapper"},o1={class:"quiz-breadcrumb density-3"},a1={class:"quiz-header"},r1=["title"],l1={class:"quiz-title-group"},c1={class:"quiz-title"},d1={class:"quiz-topic-title"},u1={key:0,class:"quiz-progress"},p1={class:"quiz-progress-text"},m1=["value"],f1=["id"],g1={slot:"header",class:"quiz-card-header"},h1={class:"quiz-card-title"},v1={class:"q-index"},y1={slot:"content",class:"quiz-card-content"},b1={class:"question-text"},_1={key:0,class:"option-list"},x1=["checked","disabled","data-qid","data-oi"],w1={class:"option-text"},k1={key:1,class:"option-list"},T1=["checked","disabled","data-qid","data-oi"],E1={class:"option-text"},I1={key:2,class:"blank-list"},S1={class:"blank-label"},P1=["disabled","placeholder","value","onInput"],C1={key:3,class:"order-list"},$1={class:"order-pos"},q1={class:"order-text"},R1={class:"order-actions"},L1=["disabled","title","onClick"],A1=["disabled","title","onClick"],z1={key:4,class:"explanation-box"},O1={key:5,class:"question-retry-hint"},N1=["id"],D1={slot:"header",class:"quiz-card-header"},M1={class:"quiz-card-title"},F1={class:"q-index"},W1={class:"q-type-chip chip-code"},U1={key:1,class:"q-result-chip chip-pending"},j1={slot:"content",class:"quiz-card-content"},B1={class:"question-text"},H1={key:0,class:"code-question-hint"},G1={class:"code-question-block"},V1={class:"code-preview"},K1={class:"code-question-actions"},Q1=["onClick"],Y1={class:"code-action-hint"},J1={class:"quiz-actions"},X1=["disabled","title"],Z1={key:1,class:"submit-hint"},qr="python_you_quiz_focus_topic",e_=ft({__name:"QuizView",props:{topicId:{},stages:{},seriesTitle:{}},emits:["back","back-to-tutorial","back-to-home","load-code-to-editor","results-changed","next-topic"],setup(e,{emit:t}){const{t:n,tf:i}=kt(),o=e,l=t,p=W(()=>{var D,be;const P=[];for(const J of o.stages||[])(D=J.topics)==null||D.forEach(_=>P.push(_)),(be=J.subcategories)==null||be.forEach(_=>_.topics.forEach(k=>P.push(k)));return P}),u=W(()=>p.value.find(P=>P.id===o.topicId)),f=W(()=>Xn(o.topicId)),y=W(()=>{var P;return((P=f.value)==null?void 0:P.questions.filter(D=>D.type!=="code"))||[]}),I=W(()=>{var P;return((P=f.value)==null?void 0:P.questions.filter(D=>D.type==="code"))||[]}),O=$({}),N=$(!1),v=$(0),V=()=>{N.value=y.value.some(P=>hs(o.topicId,P.id))};qe(()=>o.topicId,()=>{O.value=Fh(o.topicId),v.value++,V(),ga(o.topicId)},{immediate:!0});const te=$(null),ee=P=>`python_you_quiz_scroll_${P}`,S=P=>{const D=Wt(te.value);D&&P&&Re.setItem(ee(P),D.scrollTop.toString())},C=P=>{Ps(te.value,D=>{const be=Re.getItem(ee(P)),J=be?Number(be):0;D.scrollTop=Number.isFinite(J)?Math.max(0,J):0})},w=P=>{Ps(te.value,D=>{const be=I.value.find(k=>hs(P,k.id)!=="pass")||[...y.value,...I.value].find(k=>hs(P,k.id)!=="pass");if(!be)return;let J=60;const _=()=>{var R;const k=(R=te.value)==null?void 0:R.querySelector(`#quiz-q-${CSS.escape(be.id)}`);if(k&&k.getBoundingClientRect().height>0){const F=k.getBoundingClientRect().top-D.getBoundingClientRect().top-24;Math.abs(F)>1&&(D.scrollTop=Math.max(0,D.scrollTop+F));return}J-- >0&&requestAnimationFrame(_)};_()})};let T=o.topicId;qe(()=>o.topicId,(P,D)=>{D&&S(D),T=P,ut(()=>C(P))});const ae=()=>{v.value++,V()};Ut(()=>{Re.getItem(qr)===o.topicId?(Re.removeItem(qr),ut(()=>w(o.topicId))):C(o.topicId),window.addEventListener("focus",ae)}),dn(()=>{S(T),window.removeEventListener("focus",ae)});const Z=W(()=>(v.value,Cs(o.topicId))),ce=W(()=>(v.value,Nl(o.topicId))),we=W(()=>y.value.length+I.value.length),me=W(()=>(v.value,[...y.value,...I.value].filter(P=>hs(o.topicId,P.id)==="pass").length)),se=W(()=>{const P=p.value,D=P.findIndex(be=>be.id===o.topicId);return D>=0&&D<P.length-1?P[D+1]:null}),pe=P=>{const D=O.value[P.id];switch(P.type){case"choice":return typeof D=="number";case"multi":return Array.isArray(D)&&D.length>0;case"blank":return Array.isArray(D)&&D.some(be=>String(be??"").trim().length>0);case"order":return!0}},Be=W(()=>y.value.filter(pe).length),We=W(()=>y.value.length===0?0:Math.round(Be.value/y.value.length*100)),Je=W(()=>y.value.length>0&&y.value.every(pe)),Ke=P=>{switch(P.type){case"choice":return n("questionTypeChoice");case"multi":return n("questionTypeMulti");case"blank":return n("questionTypeBlank");default:return n("questionTypeOrder")}},Te=P=>(v.value,hs(o.topicId,P.id)),X=P=>Te(P)==="pass",G=(P,D)=>{O.value[P.id]=D,Wh(o.topicId,P.id,D),hs(o.topicId,P.id)==="fail"&&jh(o.topicId,P.id),v.value++,V()},Q=(P,D)=>{X(P)||G(P,D)},le=(P,D)=>{const be=O.value[P.id];return Array.isArray(be)&&be.includes(D)},z=P=>{const D=P.currentTarget,be=y.value.find(_=>_.id===D.dataset.qid),J=Number(D.dataset.oi);!be||Number.isNaN(J)||(be.type==="choice"?Q(be,J):be.type==="multi"&&B(be,J))},B=(P,D)=>{if(X(P))return;const be=Array.isArray(O.value[P.id])?[...O.value[P.id]]:[],J=be.indexOf(D);J>=0?be.splice(J,1):be.push(D),G(P,be.sort((_,k)=>_-k))},oe=P=>{const D=O.value[P.id];return Array.isArray(D)?[...D]:[]},De=(P,D,be)=>{if(X(P))return;const J=oe(P);J[D]=be,G(P,J)},ue=P=>{const D=O.value[P.id];return Array.isArray(D)?[...D]:Mh(P)},re=(P,D,be)=>{if(X(P))return;const J=ue(P),_=D+be;_<0||_>=J.length||([J[D],J[_]]=[J[_],J[D]],G(P,J))},K=P=>{qo(P)},U=()=>{if(!Je.value)return;let P=0;const D=y.value.length;for(const be of y.value){const J=Hh(be,O.value[be.id]);J&&P++,Ol(o.topicId,be.id,J?"pass":"fail")}V(),ga(o.topicId),v.value++,l("results-changed"),K(P===D?n("quizSubmitPassed"):i("quizSubmitScore",{correct:P,total:D}))},ie=()=>{const P=Fi();delete P[o.topicId],Pa(P),Uh(o.topicId),s1(o.topicId),O.value={},N.value=!1,v.value++,l("results-changed"),K(n("quizResetDone"))},ke=P=>typeof P=="string"?P:Array.isArray(P)?P.join(`
`):P.mode==="include"?P.lines.join(`
`):P.pattern,Ae=P=>{var D;P.type==="code"&&l("load-code-to-editor",{code:P.starterCode,topicId:o.topicId,topicTitle:((D=u.value)==null?void 0:D.title)||"",isQuiz:!0,questionId:P.id,expectedOutput:ke(P.expectedOutput),question:P.question,hint:P.hint})},et=P=>Te(P),lt=P=>Te(P)==="pass",ct=W(()=>y.value.filter(P=>Te(P)!=="pass").length);return(P,D)=>{var be,J;return m(),h("m3e-content-pane",{ref_key:"viewRef",ref:te,class:"quiz-view"},[s("div",i1,[s("m3e-breadcrumb",o1,[s("m3e-breadcrumb-item",{onClick:D[0]||(D[0]=_=>l("back-to-home"))},d(r(n)("navTutorial")),1),s("m3e-breadcrumb-item",{onClick:D[1]||(D[1]=_=>l("back-to-tutorial"))},d(e.seriesTitle),1),s("m3e-breadcrumb-item",null,d(((be=u.value)==null?void 0:be.title)||e.topicId),1)]),s("div",a1,[s("m3e-icon-button",{class:"quiz-back-btn",variant:"tonal",title:r(n)("backToPrevious"),onClick:D[2]||(D[2]=_=>l("back"))},[...D[4]||(D[4]=[s("span",{class:"material-symbols-rounded"},"arrow_back",-1)])],8,r1),s("div",l1,[s("div",null,[s("div",c1,d(r(n)("quizAfterClass")),1),s("div",d1,[Fe(bt,{text:((J=u.value)==null?void 0:J.title)||e.topicId},null,8,["text"])])])]),s("div",{class:$e(["quiz-score-badge",{"is-done":Z.value.correct>0&&Z.value.correct===Z.value.total}])},[D[5]||(D[5]=s("span",{class:"material-symbols-rounded"},"scoreboard",-1)),s("span",null,d(r(n)("quizScoreText").replace("{correct}",String(Z.value.correct)).replace("{total}",String(Z.value.total))),1)],2)]),f.value&&f.value.questions.length>0?(m(),h("div",u1,[s("div",p1,[s("span",null,d(r(i)("quizProgressAnswered",{answered:Be.value,total:y.value.length})),1),D[6]||(D[6]=s("span",{class:"quiz-progress-sep"},"·",-1)),s("span",null,d(r(i)("quizProgressPassed",{passed:me.value,total:we.value})),1)]),s("m3e-linear-progress-indicator",{class:"quiz-progress-bar",value:We.value},null,8,m1)])):H("",!0),!f.value||f.value.questions.length===0?(m(),ot(cn,{key:1,icon:"quiz",text:r(n)("quizEmpty")},null,8,["text"])):(m(),h(ge,{key:2},[(m(!0),h(ge,null,Le(y.value,(_,k)=>(m(),h("m3e-card",{id:`quiz-q-${_.id}`,key:_.id,variant:"outlined",class:$e(["quiz-question-card",{"is-passed":lt(_),"is-failed":Te(_)==="fail"}])},[s("div",g1,[s("h4",h1,[s("span",v1,d(r(n)("questionIndexText").replace("{n}",String(k+1))),1),s("span",{class:$e(["q-type-chip",`chip-${_.type}`])},d(Ke(_)),3)]),Te(_)?(m(),h("span",{key:0,class:$e(["q-result-chip",lt(_)?"chip-pass":"chip-fail"])},d(lt(_)?r(n)("answerCorrect"):r(n)("answerWrong")),3)):H("",!0)]),s("div",y1,[s("p",b1,[Fe(bt,{text:_.question},null,8,["text"])]),_.type==="choice"?(m(),h("div",_1,[(m(!0),h(ge,null,Le(_.options,(R,F)=>(m(),h("label",{key:F,class:$e(["option-item",{"is-selected":O.value[_.id]===F,"is-correct":Te(_)==="pass"&&F===_.answerIndex,"is-wrong":Te(_)==="fail"&&O.value[_.id]===F&&F!==_.answerIndex,"is-locked":X(_)}])},[s("m3e-radio",{class:"option-control",checked:O.value[_.id]===F,disabled:X(_),"data-qid":_.id,"data-oi":F,onChange:z},null,40,x1),s("span",w1,[Fe(bt,{text:R},null,8,["text"])])],2))),128))])):_.type==="multi"?(m(),h("div",k1,[(m(!0),h(ge,null,Le(_.options,(R,F)=>(m(),h("label",{key:F,class:$e(["option-item",{"is-selected":le(_,F),"is-correct":Te(_)==="pass"&&_.answerIndexes.includes(F),"is-wrong":Te(_)==="fail"&&le(_,F)&&!_.answerIndexes.includes(F),"is-locked":X(_)}])},[s("m3e-checkbox",{class:"option-control",checked:le(_,F),disabled:X(_),"data-qid":_.id,"data-oi":F,onChange:z},null,40,T1),s("span",E1,[Fe(bt,{text:R},null,8,["text"])])],2))),128))])):_.type==="blank"?(m(),h("div",I1,[(m(!0),h(ge,null,Le(_.blanks,(R,F)=>(m(),h("label",{key:F,class:"blank-row"},[s("span",S1,d(r(i)("blankLabel",{n:F+1})),1),s("input",{class:"blank-input",type:"text",spellcheck:"false",autocomplete:"off",disabled:X(_),placeholder:r(n)("blankPlaceholder"),value:oe(_)[F]||"",onInput:Ie=>De(_,F,Ie.target.value)},null,40,P1)]))),128))])):(m(),h("div",C1,[(m(!0),h(ge,null,Le(ue(_),(R,F)=>(m(),h("div",{key:R,class:"order-item"},[s("span",$1,d(F+1),1),s("code",q1,d(_.items[R]),1),s("span",R1,[s("m3e-icon-button",{size:"extra-small",disabled:X(_)||F===0,title:r(n)("moveUp"),onClick:Ie=>re(_,F,-1)},[...D[7]||(D[7]=[s("span",{class:"material-symbols-rounded"},"keyboard_arrow_up",-1)])],8,L1),s("m3e-icon-button",{size:"extra-small",disabled:X(_)||F===ue(_).length-1,title:r(n)("moveDown"),onClick:Ie=>re(_,F,1)},[...D[8]||(D[8]=[s("span",{class:"material-symbols-rounded"},"keyboard_arrow_down",-1)])],8,A1)])]))),128))])),Te(_)&&_.explanation?(m(),h("div",z1,[D[9]||(D[9]=s("span",{class:"material-symbols-rounded"},"lightbulb",-1)),s("span",null,[Fe(bt,{text:_.explanation},null,8,["text"])])])):H("",!0),Te(_)==="fail"?(m(),h("div",O1,[D[10]||(D[10]=s("span",{class:"material-symbols-rounded"},"edit",-1)),s("span",null,d(r(n)("quizQuestionRetry")),1)])):H("",!0)])],10,f1))),128)),(m(!0),h(ge,null,Le(I.value,(_,k)=>(m(),h("m3e-card",{id:`quiz-q-${_.id}`,key:_.id,variant:"outlined",class:$e(["quiz-question-card",{"is-passed":et(_)==="pass"}])},[s("div",D1,[s("h4",M1,[s("span",F1,d(r(n)("questionIndexText").replace("{n}",String(y.value.length+k+1))),1),s("span",W1,d(r(n)("questionTypeCode")),1)]),et(_)?(m(),h("span",{key:0,class:$e(["q-result-chip",et(_)==="pass"?"chip-pass":"chip-fail"])},d(et(_)==="pass"?r(n)("codePassed"):r(n)("codeFailed")),3)):(m(),h("span",U1,d(r(n)("notAnswered")),1))]),s("div",j1,[s("p",B1,[Fe(bt,{text:_.question},null,8,["text"])]),_.hint?(m(),h("p",H1,[Fe(bt,{text:_.hint},null,8,["text"])])):H("",!0),s("div",G1,[s("pre",V1,[s("code",null,d(_.starterCode),1)]),s("div",K1,[s("m3e-button",{class:"quiz-run-btn",variant:"filled",size:"extra-small",onClick:R=>Ae(_)},[D[11]||(D[11]=s("span",{slot:"icon",class:"material-symbols-rounded"},"open_in_new",-1)),he(" "+d(r(n)("putInEditor")),1)],8,Q1),s("span",Y1,d(r(n)("codeActionHint")),1)])])])],10,N1))),128)),s("div",J1,[y.value.length>0?(m(),h("m3e-button",{key:0,variant:"filled",size:"medium",disabled:!Je.value||N.value&&ct.value===0,title:Je.value?"":r(n)("quizNeedAllAnswers"),onClick:U},[D[12]||(D[12]=s("span",{slot:"icon",class:"material-symbols-rounded"},"task_alt",-1)),he(" "+d(N.value?ct.value===0?r(n)("choiceSubmitted"):r(i)("quizResubmit",{remaining:ct.value}):r(n)("submitQuizText").replace("{answered}",String(Be.value)).replace("{total}",String(y.value.length))),1)],8,X1)):H("",!0),!N.value&&!Je.value?(m(),h("span",Z1,d(r(n)("quizNeedAllAnswers")),1)):H("",!0),s("m3e-button",{variant:"tonal",size:"medium",onClick:ie},[D[13]||(D[13]=s("span",{slot:"icon",class:"material-symbols-rounded"},"restart_alt",-1)),he(" "+d(r(n)("retakeQuiz")),1)]),ce.value&&se.value?(m(),h("m3e-button",{key:2,variant:"filled",size:"medium",onClick:D[3]||(D[3]=_=>l("next-topic",se.value.id))},[D[14]||(D[14]=s("span",{slot:"icon",class:"material-symbols-rounded"},"arrow_forward",-1)),he(" "+d(r(n)("nextSectionBtn")),1)])):H("",!0)])],64))])],512)}}}),t_=gt(e_,[["__scopeId","data-v-b74bb447"]]),n_={class:"learn-home"},s_={class:"home-wrapper"},i_={class:"home-hero"},o_={class:"home-hero-title"},a_={class:"home-hero-text"},r_={class:"home-search"},l_=["placeholder"],c_={class:"home-resume-list",variant:"segmented"},d_={slot:"overline",class:"next-label"},u_={slot:"supporting-text"},p_={key:1},m_={slot:"overline",class:"next-label"},f_={slot:"supporting-text"},g_={key:2},h_={slot:"overline",class:"next-label"},v_={key:1,class:"series-grid"},y_={slot:"header",class:"card-head"},b_={class:"material-symbols-rounded-fill card-icon"},__={class:"card-head-text"},x_={class:"card-title"},w_={class:"card-meta"},k_={slot:"content",class:"card-body"},T_={class:"card-summary"},E_={key:0,class:"card-progress"},I_=["value"],S_={class:"progress-text"},P_={slot:"actions",end:"",class:"card-actions"},C_={key:0,class:"card-chip chip-pending"},$_={key:0,class:"quiz-avg"},q_=["title","onClick"],R_=["title","onClick"],Rr="python_you_last_series",L_=ft({__name:"LearningHome",props:{completedTopics:{},mobile:{type:Boolean}},emits:["open-series","open-quiz-directory","open-topic"],setup(e,{emit:t}){const n=e,i=t,{t:o,tf:l}=kt(),p=W(()=>ni()),u=C=>{var T,ae;const w=[];for(const Z of C.stages)(T=Z.topics)==null||T.forEach(ce=>w.push(ce)),(ae=Z.subcategories)==null||ae.forEach(ce=>ce.topics.forEach(we=>w.push(we)));return w},f=C=>u(C).map(w=>w.id),y=C=>{const w=f(C),T=w.filter(ce=>{var we;return(we=n.completedTopics)==null?void 0:we.has(ce)}).length,ae=w.map(ce=>Cs(ce)).filter(ce=>ce.answered>0),Z=ae.reduce((ce,we)=>ce+we.correct/we.total,0);return{total:w.length,done:T,percent:w.length===0?0:Math.round(T/w.length*100),quizAverage:ae.length===0?null:Math.round(Z/ae.length*100)}},I=W(()=>{const C={};for(const w of p.value)C[w.id]=y(w);return C}),O=C=>{const w=I.value[C.id].quizAverage;return w===null?o("learnSeriesQuizNone"):l("learnSeriesQuizAvg",{score:w})},N=C=>f(C).some(w=>!!Xn(w)),v=W(()=>{const C=Re.getItem(Rr);if(!C)return null;const w=Vs(C);if(!w||w.stages.length===0)return null;const T=u(w),ae=Re.getItem(`python_you_last_series_topic_${C}`)||Re.getItem("python_you_last_tutorial_topic")||"",Z=T.find(ce=>ce.id===ae)||T[0];return Z?{seriesId:C,seriesTitle:w.title,topicTitle:Z.title}:null}),V=C=>u(C).some(w=>w.kind!=="reference"),te=W(()=>{const C=Re.getItem(Rr),w=[...p.value].sort((T,ae)=>T.id===C?-1:ae.id===C?1:0);for(const T of w){const ae=u(T).find(Z=>{var ce;return Z.kind!=="reference"&&!((ce=n.completedTopics)!=null&&ce.has(Z.id))});if(ae)return{seriesId:T.id,seriesTitle:T.title,topicId:ae.id,topicTitle:ae.title,hasQuiz:!!Xn(ae.id)}}for(const T of w){const ae=u(T).find(Z=>{const ce=Cs(Z.id);return ce.total>0&&ce.answered>0&&ce.correct<ce.total});if(ae)return{seriesId:T.id,seriesTitle:T.title,topicId:ae.id,topicTitle:ae.title,hasQuiz:!0}}return null}),ee=$(""),S=C=>{ee.value="",i("open-topic",C)};return(C,w)=>(m(),h("m3e-content-pane",n_,[s("div",s_,[s("header",i_,[w[7]||(w[7]=s("span",{class:"material-symbols-rounded-fill home-hero-icon"},"school",-1)),s("h2",o_,d(r(o)("learnWelcomeTitle")),1),s("p",a_,d(r(o)("learnWelcomeText")),1)]),s("div",r_,[s("m3e-search-bar",{class:"home-search-bar",clearable:"",onClear:w[1]||(w[1]=T=>ee.value="")},[w[8]||(w[8]=s("span",{slot:"leading",class:"material-symbols-rounded"},"search",-1)),$t(s("input",{slot:"input","onUpdate:modelValue":w[0]||(w[0]=T=>ee.value=T),placeholder:r(o)("learnSearchPlaceholder")},null,8,l_),[[Jt,ee.value]])],32)]),s("m3e-list",c_,[v.value?(m(),h("m3e-list-item",{key:0,onClick:w[3]||(w[3]=T=>i("open-series",v.value.seriesId))},[w[10]||(w[10]=s("span",{slot:"leading",class:"material-symbols-rounded"},"history",-1)),s("span",d_,d(r(o)("learnResumeLabel")),1),Fe(bt,{text:v.value.topicTitle},null,8,["text"]),s("span",u_,d(v.value.seriesTitle),1),s("m3e-button",{slot:"trailing",variant:"filled",size:"small",onClick:w[2]||(w[2]=it(T=>i("open-series",v.value.seriesId),["stop"]))},[he(d(r(o)("learnResumeContinue"))+" ",1),w[9]||(w[9]=s("span",{slot:"trailing-icon",class:"material-symbols-rounded"},"arrow_forward",-1))])])):H("",!0),te.value?(m(),h("m3e-list-item",p_,[w[13]||(w[13]=s("span",{slot:"leading",class:"material-symbols-rounded"},"route",-1)),s("span",m_,d(r(o)("learnNextStepLabel")),1),Fe(bt,{text:te.value.topicTitle},null,8,["text"]),s("span",f_,d(te.value.seriesTitle),1),te.value.hasQuiz&&!e.mobile?(m(),h("m3e-icon-button",{key:0,slot:"trailing",variant:"outlined",size:"small",style:{"margin-right":"8px"},onClick:w[4]||(w[4]=T=>i("open-quiz-directory",te.value.seriesId))},[...w[11]||(w[11]=[s("span",{class:"material-symbols-rounded"},"fact_check",-1)])])):H("",!0),s("m3e-button",{slot:"trailing",variant:"filled",size:"small",onClick:w[5]||(w[5]=T=>i("open-topic",{topicId:te.value.topicId}))},[he(d(r(o)("learnNextStepRead"))+" ",1),w[12]||(w[12]=s("span",{slot:"trailing-icon",class:"material-symbols-rounded"},"arrow_forward",-1))])])):(m(),h("m3e-list-item",g_,[w[14]||(w[14]=s("span",{slot:"leading",class:"material-symbols-rounded"},"verified",-1)),s("span",h_,d(r(o)("learnNextStepLabel")),1),he(" "+d(r(o)("learnNextStepDone")),1)]))]),ee.value.trim()?(m(),ot(Dl,{key:0,class:"home-search-results",query:ee.value,onOpenTopic:S,onClose:w[6]||(w[6]=T=>ee.value="")},null,8,["query"])):(m(),h("div",v_,[(m(!0),h(ge,null,Le(p.value,T=>(m(),h("m3e-card",{key:T.id,variant:"outlined",class:$e(["series-card",{"is-pending":T.stages.length===0}])},[s("div",y_,[s("span",b_,d(T.icon),1),s("div",__,[s("div",x_,d(T.title),1),s("div",w_,d(r(l)("learnSeriesStageCount",{count:T.stages.length})),1)])]),s("div",k_,[s("p",T_,d(T.summary),1),V(T)?(m(),h("div",E_,[s("m3e-linear-progress-indicator",{class:"progress-bar",value:I.value[T.id].percent},null,8,I_),s("span",S_,d(r(l)("learnSeriesProgress",{done:I.value[T.id].done,total:I.value[T.id].total})),1)])):H("",!0)]),s("div",P_,[T.stages.length===0?(m(),h("span",C_,d(r(o)("learnSeriesPending")),1)):(m(),h(ge,{key:1},[N(T)&&!e.mobile?(m(),h("span",$_,d(O(T)),1)):H("",!0),N(T)&&!e.mobile?(m(),h("m3e-button",{key:1,variant:"outlined",size:"small",title:r(o)("toggleQuizCatalog"),onClick:ae=>i("open-quiz-directory",T.id)},[w[15]||(w[15]=s("span",{slot:"icon",class:"material-symbols-rounded"},"fact_check",-1)),he(" "+d(r(o)("quizShort")),1)],8,q_)):H("",!0),s("m3e-icon-button",{variant:"tonal",title:r(o)("learnEnterSeries"),onClick:ae=>i("open-series",T.id)},[...w[16]||(w[16]=[s("span",{class:"material-symbols-rounded"},"arrow_forward",-1)])],8,R_)],64))])],2))),128))]))])]))}}),A_=gt(L_,[["__scopeId","data-v-1d07c4f5"]]),z_={key:0,class:"tutorial-mobile-topbar"},O_=["title"],N_={class:"tutorial-mobile-brand"},D_=["title"],M_={class:"material-symbols-rounded"},F_={class:"tutorial-body"},W_={key:3,class:"tutorial-open-split-fab-wrap"},U_=["title"],j_={slot:"label"},Lr="python_you_tutorial_session",B_="python_you_last_series",Ar="python_you_completed_topics",H_=ft({__name:"TutorialView",props:{activeTopicIdProp:{},codeTheme:{},mobile:{type:Boolean},dark:{type:Boolean}},emits:["load-code-to-editor","contextmenu-tutorial","update-active-topic","open-editor-pane","toggle-theme"],setup(e,{expose:t,emit:n}){const i=e,o=n,{t:l}=kt(),p=P=>`python_you_last_series_topic_${P}`,u=P=>{var be,J;const D=[];for(const _ of P.stages)(be=_.topics)==null||be.forEach(k=>D.push(k.id)),(J=_.subcategories)==null||J.forEach(k=>k.topics.forEach(R=>D.push(R.id)));return D},f=P=>{var D,be,J;for(const _ of P.stages){const k=((D=_.topics)==null?void 0:D[0])||((J=(be=_.subcategories)==null?void 0:be[0])==null?void 0:J.topics[0]);if(k)return k.id}return null},y=P=>{const D=Re.getItem(p(P.id));return D&&u(P).includes(D)?D:f(P)},O=(()=>{try{const P=Re.getItem(Lr);if(P){const D=JSON.parse(P),be=D.seriesId?Vs(D.seriesId):void 0;if(be&&be.stages.length>0)return{seriesId:be.id,mode:D.mode==="quiz-directory"||D.mode==="quiz"?D.mode:"article",topicId:D.topicId}}}catch{}return{seriesId:null,mode:"article",topicId:""}})(),N=O.seriesId?Vs(O.seriesId):void 0,v=i.activeTopicIdProp?xo(i.activeTopicIdProp):void 0,V=Re.getItem("python_you_last_tutorial_topic"),te=$(i.activeTopicIdProp||(N&&u(N).includes(O.topicId)?O.topicId:"")||V||"p1_home"),ee=$(!!i.mobile),S=$(null);let C=0;const w=$(""),T=$((v==null?void 0:v.id)??(N==null?void 0:N.id)??null),ae=W(()=>Vs(T.value)),Z=W(()=>{var P;return((P=ae.value)==null?void 0:P.stages)||[]}),ce=W(()=>{var P;return((P=ae.value)==null?void 0:P.title)||""}),we=P=>{const D=Vs(P);if(!D||D.stages.length===0)return;T.value=P,Q.value="article",S.value=null,w.value="";const be=y(D);be&&(te.value=be,Re.setItem("python_you_last_tutorial_topic",be),o("update-active-topic",be))},me=()=>{T.value=null,Q.value="article",De.value=[],S.value=null,w.value=""},se=P=>{const D=xo(P.topicId);D&&(Q.value!=="article"&&le.value&&(w.value=le.value),T.value=D.id,ke(P.topicId),S.value=P.sectionIndex===void 0&&!P.term?null:{...P,nonce:++C})},pe=P=>{i.mobile||(T.value&&re(),we(P),T.value===P&&(le.value=te.value,w.value="",Q.value="quiz-directory",oe()))},Be=()=>{i.mobile||T.value&&pe(T.value)},We=$(new Set),Je=()=>{try{const P=Re.getItem(Ar);if(P){const D=JSON.parse(P);Array.isArray(D)&&(We.value=new Set(D))}}catch{}};Je();const Ke=P=>{We.value.has(P)?We.value.delete(P):We.value.add(P),Re.setItem(Ar,JSON.stringify(Array.from(We.value)))};qe(()=>i.activeTopicIdProp,P=>{if(!P)return;const D=xo(P);D&&D.id!==T.value&&(T.value=D.id,Q.value="article",le.value=""),te.value=P}),t({openQuizExternally:P=>{i.mobile||Ae(P)}}),qe(T,P=>{P&&Re.setItem(B_,P)},{immediate:!0}),qe(te,P=>{P&&(Re.setItem("python_you_last_tutorial_topic",P),T.value&&Re.setItem(p(T.value),P))});const X=W(()=>{const P=[];for(const D of Z.value)if(D.topics&&P.push(...D.topics),D.subcategories)for(const be of D.subcategories)be.topics&&P.push(...be.topics);return P}),G=W(()=>{const P=X.value.find(D=>D.id===te.value);return P||X.value[0]}),Q=$(i.mobile?"article":O.mode),le=$(!i.mobile&&O.mode!=="article"?O.topicId:""),z=$(0);qe(Q,P=>{P!=="article"&&(S.value=null)}),qe([T,Q,()=>te.value,le],()=>{const P={seriesId:T.value,mode:Q.value,topicId:Q.value==="article"?te.value:le.value};Re.setItem(Lr,JSON.stringify(P))},{immediate:!0});const B=W(()=>{z.value;const P={};for(const D of X.value){const be=Cs(D.id);be.answered>0&&(P[D.id]={correct:be.correct,total:be.total})}return P}),oe=()=>{z.value++,Je()},De=$([]),ue=()=>({seriesId:T.value,mode:Q.value,topicId:Q.value==="article"?te.value:le.value}),re=()=>{if(!T.value)return;const P=ue(),D=De.value[De.value.length-1];D&&D.seriesId===P.seriesId&&D.mode===P.mode&&D.topicId===P.topicId||(De.value.push(P),De.value.length>50&&De.value.shift())},K=P=>{const D=P.seriesId?Vs(P.seriesId):void 0;D&&(T.value=D.id),P.topicId&&(te.value=P.topicId,Re.setItem("python_you_last_tutorial_topic",P.topicId),o("update-active-topic",P.topicId)),P.mode!=="article"&&(le.value=P.topicId),Q.value=P.mode,S.value=null,w.value="",oe()},U=()=>{const P=De.value.pop();if(P){K(P);return}Q.value!=="article"?et():me()},ie=P=>{!P||P===T.value||Q.value!=="article"&&!window.confirm(l("confirmLeaveQuiz"))||(re(),we(P))},ke=P=>{(P!==te.value||Q.value!=="article")&&re(),S.value=null,te.value=P,Q.value="article",ee.value=!!i.mobile,Re.setItem("python_you_last_tutorial_topic",P),o("update-active-topic",P)},Ae=P=>{i.mobile||(re(),P&&(le.value=P,te.value=P,Re.setItem("python_you_last_tutorial_topic",P),o("update-active-topic",P)),w.value="",Q.value="quiz",oe())},et=()=>{le.value&&(te.value=le.value,Re.setItem("python_you_last_tutorial_topic",le.value),o("update-active-topic",le.value)),Q.value="article",oe()},lt=()=>{if(i.mobile)return;const P=w.value;P&&(w.value="",Ae(P))},ct=P=>{o("load-code-to-editor",P)};return(P,D)=>(m(),h("div",{class:$e(["tutorial-main-view",{"is-mobile":e.mobile}])},[e.mobile?(m(),h("header",z_,[s("m3e-icon-button",{size:"small",variant:"standard",title:ee.value?r(l)("tutorialExpandCatalog"):r(l)("tutorialCollapseCatalog"),onClick:D[0]||(D[0]=be=>ee.value=!ee.value)},[...D[8]||(D[8]=[s("span",{class:"material-symbols-rounded"},"menu",-1)])],8,O_),s("div",N_,[D[9]||(D[9]=he("Python You ",-1)),s("em",null,d(r(l)("tutorialBrand")),1)]),s("m3e-icon-button",{size:"small",variant:"standard",title:e.dark?r(l)("themeLight"):r(l)("themeDark"),onClick:D[1]||(D[1]=be=>o("toggle-theme"))},[s("span",M_,d(e.dark?"light_mode":"dark_mode"),1)],8,D_)])):H("",!0),s("div",F_,[T.value?(m(),h(ge,{key:1},[Fe(by,{"active-topic-id":Q.value==="article"?te.value:le.value,collapsed:ee.value,"completed-topics":We.value,"quiz-stats":B.value,stages:Z.value,"series-id":T.value||"",mode:Q.value==="article"?"article":"quiz",mobile:e.mobile,onSelectTopic:ke,onOpenTopic:se,onOpenQuiz:Ae,onOpenQuizDirectory:Be,onSelectSeries:ie,onToggleCollapse:D[2]||(D[2]=be=>ee.value=!ee.value),onBackToTutorial:et},null,8,["active-topic-id","collapsed","completed-topics","quiz-stats","stages","series-id","mode","mobile"]),Q.value==="article"?(m(),ot(Ml,{key:0,topic:G.value,"is-completed":We.value.has(te.value),stages:Z.value,"series-title":ce.value,"code-theme":e.codeTheme,"search-target":S.value,"return-to-quiz-topic-id":w.value,mobile:e.mobile,"back-mode":"previous",onSelectTopic:ke,onLoadCodeToEditor:ct,onToggleCompleted:D[3]||(D[3]=be=>Ke(te.value)),onOpenQuiz:D[4]||(D[4]=be=>Ae(te.value)),onReturnToQuiz:lt,onContextmenuTutorial:D[5]||(D[5]=be=>o("contextmenu-tutorial",be)),onBackToHome:me,onBack:U},null,8,["topic","is-completed","stages","series-title","code-theme","search-target","return-to-quiz-topic-id","mobile"])):!e.mobile&&Q.value==="quiz-directory"?(m(),ot(t1,{key:1,stages:Z.value,"series-title":ce.value,"series-id":T.value||"","active-topic-id":le.value,onOpenQuiz:Ae,onBack:U,onBackToTutorial:et,onBackToHome:me},null,8,["stages","series-title","series-id","active-topic-id"])):e.mobile?H("",!0):(m(),ot(t_,{key:2,"topic-id":le.value,stages:Z.value,"series-title":ce.value,onBack:U,onBackToTutorial:et,onBackToHome:me,onLoadCodeToEditor:ct,onResultsChanged:oe,onNextTopic:ke},null,8,["topic-id","stages","series-title"]))],64)):(m(),ot(A_,{key:0,"completed-topics":We.value,mobile:e.mobile,onOpenSeries:we,onOpenQuizDirectory:pe,onOpenTopic:se},null,8,["completed-topics","mobile"])),e.mobile&&!ee.value?(m(),h("div",{key:2,class:"tutorial-tree-backdrop",onClick:D[6]||(D[6]=be=>ee.value=!0)})):H("",!0),e.mobile?H("",!0):(m(),h("div",W_,[s("m3e-fab",{class:"tutorial-open-split-fab",size:"small",variant:"secondary-container",extended:"",title:Q.value==="article"?r(l)("openTutorialPane"):r(l)("openQuizPane"),onClick:D[7]||(D[7]=be=>o("open-editor-pane"))},[D[10]||(D[10]=s("span",{class:"material-symbols-rounded"},"open_in_new",-1)),s("span",j_,d(Q.value==="article"?r(l)("openTutorialPane"):r(l)("openQuizPane")),1)],8,U_)]))])],2))}}),G_=gt(H_,[["__scopeId","data-v-6abbc761"]]),V_={class:"task-scroll"},K_={class:"task-heading"},Q_={class:"task-number"},Y_={class:"task-type"},J_={key:0,class:"task-status"},X_={class:"task-question"},Z_={key:0,class:"task-hint"},ex={key:1,class:"task-code-block"},tx={class:"task-block-title"},nx={class:"task-code"},sx={key:2,class:"task-expected-block"},ix={class:"task-block-title"},ox={class:"task-expected"},ax={class:"task-footer"},rx={class:"task-actions"},lx={slot:"icon",class:"material-symbols-rounded"},cx=ft({__name:"QuizTaskPanel",props:{topicId:{},topicTitle:{},questionId:{},questionNumber:{},question:{},hint:{},starterCode:{},expectedOutput:{},passed:{type:Boolean}},emits:["return-to-quiz","check-answer"],setup(e,{emit:t}){const n=t,{t:i,tf:o}=kt();return(l,p)=>(m(),h("section",{class:$e(["quiz-task-pane",{"is-passed":e.passed}])},[s("div",V_,[s("div",K_,[s("span",Q_,d(e.questionNumber?r(o)("questionIndexText",{n:e.questionNumber}):r(i)("quizTaskTitle")),1),s("span",Y_,d(r(i)("questionTypeCode")),1),e.passed?(m(),h("span",J_,[p[2]||(p[2]=s("span",{class:"material-symbols-rounded"},"check_circle",-1)),he(" "+d(r(i)("codePassed")),1)])):H("",!0)]),s("p",X_,[Fe(bt,{text:e.question},null,8,["text"])]),e.hint?(m(),h("p",Z_,[Fe(bt,{text:e.hint},null,8,["text"])])):H("",!0),e.starterCode?(m(),h("div",ex,[s("div",tx,[p[3]||(p[3]=s("span",{class:"material-symbols-rounded"},"code",-1)),he(" "+d(r(i)("quizTaskCode")),1)]),s("pre",nx,[s("code",null,d(e.starterCode),1)])])):H("",!0),e.expectedOutput?(m(),h("div",sx,[s("div",ix,[p[4]||(p[4]=s("span",{class:"material-symbols-rounded"},"output",-1)),he(" "+d(r(i)("quizTaskExpected")),1)]),s("pre",ox,[s("code",null,d(e.expectedOutput),1)])])):H("",!0)]),s("footer",ax,[s("div",rx,[s("m3e-button",{variant:"text",size:"small",onClick:p[0]||(p[0]=u=>n("return-to-quiz"))},[p[5]||(p[5]=s("span",{slot:"icon",class:"material-symbols-rounded"},"arrow_back",-1)),he(" "+d(r(i)("returnToQuiz")),1)]),p[6]||(p[6]=s("span",{class:"task-actions-spacer"},null,-1)),s("m3e-button",{variant:"filled",size:"small",class:$e(["task-check",{"is-passed":e.passed}]),onClick:p[1]||(p[1]=u=>n("check-answer"))},[s("span",lx,d(e.passed?"check_circle":"task_alt"),1),he(" "+d(e.passed?r(i)("quizAnswerCorrectDesc"):r(i)("checkAnswer")),1)],2)])])],2))}}),dx=gt(cx,[["__scopeId","data-v-f74ca7c4"]]),ux={class:"tutorial-editor-header"},px={class:"tutorial-breadcrumb-series"},mx={class:"tutorial-breadcrumb-topic"},fx={key:1,class:"tutorial-task-heading"},gx={class:"tutorial-breadcrumb-series"},hx={class:"tutorial-breadcrumb-topic"},vx=["title"],yx={slot:"icon",class:"material-symbols-rounded"},bx=["for"],_x=["id"],xx=["onClick"],wx={key:2,class:"tutorial-editor-empty"},zr="python_you_completed_topics",kx=ft({__name:"TutorialReaderPane",props:{topicId:{},codeTheme:{},collapsed:{type:Boolean},quizTask:{}},emits:["collapse","return-to-quiz","check-answer","load-code-to-editor","open-quiz","select-topic","contextmenu-tutorial"],setup(e,{emit:t}){const n=e,i=t,{t:o}=kt(),l=$(new Set),p=$(null),u=$(null),f=()=>{try{const C=Re.getItem(zr);if(!C)return;const w=JSON.parse(C);Array.isArray(w)&&(l.value=new Set(w))}catch{}},y=C=>{l.value.has(C)?l.value.delete(C):l.value.add(C),Re.setItem(zr,JSON.stringify(Array.from(l.value)))};f();const I=W(()=>n.topicId?xo(n.topicId):void 0),N=W(()=>{var C;if(!I.value||!n.topicId)return null;for(const w of I.value.stages){const T=(C=w.topics)==null?void 0:C.find(ae=>ae.id===n.topicId);if(T)return T;for(const ae of w.subcategories||[]){const Z=ae.topics.find(ce=>ce.id===n.topicId);if(Z)return Z}}return null}),v=W(()=>!!n.topicId&&l.value.has(n.topicId)),V=C=>{var T,ae;const w=[];for(const Z of C.stages)(T=Z.topics)==null||T.forEach(ce=>w.push(ce)),(ae=Z.subcategories)==null||ae.forEach(ce=>ce.topics.forEach(we=>w.push(we)));return w},te=W(()=>ni().filter(C=>V(C).length>0)),ee=()=>{var T;const C=u.value,w=p.value;if(!(!C||!w||!C.show)){if(C.isOpen){(T=C.hide)==null||T.call(C);return}window.setTimeout(()=>{var ae;(ae=C.show)==null||ae.call(C,w)},0)}},S=C=>{var w,T;(T=(w=u.value)==null?void 0:w.hideAll)==null||T.call(w,!0),i("select-topic",C)};return(C,w)=>{var T,ae,Z;return m(),h("div",{class:$e(["tutorial-editor-pane",{"is-collapsed":e.collapsed}])},[s("div",ux,[e.quizTask?(m(),h("div",fx,[w[10]||(w[10]=s("span",{class:"material-symbols-rounded tutorial-task-icon"},"fact_check",-1)),s("span",gx,d(r(o)("quizTaskTitle")),1),w[11]||(w[11]=s("span",{class:"tutorial-breadcrumb-sep"},"/",-1)),s("span",hx,d(e.quizTask.topicTitle),1)])):(m(),h("button",{key:0,ref_key:"breadcrumbRef",ref:p,class:"tutorial-breadcrumb",type:"button",onClick:it(ee,["stop"])},[w[9]||(w[9]=s("span",{class:"material-symbols-rounded tutorial-breadcrumb-arrow"},"menu",-1)),s("span",px,d(((T=I.value)==null?void 0:T.title)||r(o)("tutorialEditorPaneEmptyTitle")),1),N.value?(m(),h(ge,{key:0},[w[8]||(w[8]=s("span",{class:"tutorial-breadcrumb-sep"},"/",-1)),s("span",mx,d(N.value.title),1)],64)):H("",!0)],512)),s("m3e-icon-button",{class:"tutorial-collapse-btn",size:"extra-small",title:r(o)("collapseTutorialPane"),onClick:w[0]||(w[0]=ce=>i("collapse"))},[...w[12]||(w[12]=[s("span",{class:"material-symbols-rounded-fill"},"right_panel_close",-1)])],8,vx)]),s("m3e-menu",{ref_key:"pickerMenuRef",ref:u,id:"tutorialPickerMenu",class:"tutorial-picker-menu","position-x":"after","position-y":"below"},[(m(!0),h(ge,null,Le(te.value,ce=>(m(),h("m3e-menu-item",{key:ce.id},[s("span",yx,d(ce.icon||"school"),1),s("m3e-menu-trigger",{for:`tutorial-picker-${ce.id}`},d(ce.title),9,bx)]))),128))],512),(m(!0),h(ge,null,Le(te.value,ce=>(m(),h("m3e-menu",{key:`sub-${ce.id}`,id:`tutorial-picker-${ce.id}`,class:"tutorial-picker-menu","position-x":"after","position-y":"below"},[(m(!0),h(ge,null,Le(V(ce),we=>(m(),h("m3e-menu-item",{key:we.id,onClick:me=>S(we.id)},[s("span",null,d(we.title),1)],8,xx))),128))],8,_x))),128)),e.quizTask?(m(),ot(dx,{key:0,"topic-id":e.quizTask.topicId,"topic-title":e.quizTask.topicTitle,"question-id":e.quizTask.questionId,"question-number":e.quizTask.questionNumber,question:e.quizTask.question,hint:e.quizTask.hint,"starter-code":e.quizTask.starterCode,"expected-output":e.quizTask.expectedOutput,passed:e.quizTask.passed,onReturnToQuiz:w[1]||(w[1]=ce=>i("return-to-quiz")),onCheckAnswer:w[2]||(w[2]=ce=>i("check-answer"))},null,8,["topic-id","topic-title","question-id","question-number","question","hint","starter-code","expected-output","passed"])):N.value?(m(),ot(Ml,{key:1,topic:N.value,"is-completed":v.value,stages:((ae=I.value)==null?void 0:ae.stages)||[],"series-title":((Z=I.value)==null?void 0:Z.title)||"","code-theme":e.codeTheme,"search-target":null,"return-to-quiz-topic-id":"","show-toc-drawer":!1,embedded:"",onSelectTopic:w[3]||(w[3]=ce=>i("select-topic",ce)),onLoadCodeToEditor:w[4]||(w[4]=ce=>i("load-code-to-editor",ce)),onToggleCompleted:w[5]||(w[5]=ce=>n.topicId&&y(n.topicId)),onOpenQuiz:w[6]||(w[6]=ce=>i("open-quiz",ce)),onReturnToQuiz:()=>{},onContextmenuTutorial:w[7]||(w[7]=ce=>i("contextmenu-tutorial",ce)),onBackToHome:()=>{}},null,8,["topic","is-completed","stages","series-title","code-theme"])):(m(),h("div",wx,[w[13]||(w[13]=s("span",{class:"material-symbols-rounded tutorial-editor-empty-icon"},"menu_book",-1)),s("h3",null,d(r(o)("tutorialEditorPaneEmptyTitle")),1),s("p",null,d(r(o)("tutorialEditorPaneEmptyText")),1)]))],2)}}}),Tx=gt(kx,[["__scopeId","data-v-b3c12dd0"]]),Ul=window.matchMedia("(prefers-color-scheme: dark)"),jl=$(Ul.matches);Ul.addEventListener("change",e=>{jl.value=e.matches});function Bl(e,t){return e==="system"?t==="dark"||t==="system"&&jl.value?"github-dark":"github-light":e||"github-dark"}const vs={available(){return _e.available()},check(){return Ze("check_update")},download(e,t){return Ze("download_update",{url:e,expectedSha256:t})},cancelDownload(){return Ze("cancel_update_download")},replaceAndRestart(){return Ze("replace_and_restart")},onProgress(e){return Ai("download-progress",t=>e(t.payload))}},Dn=Ts({checking:!1,info:null});async function Ex(){if(!(!vs.available()||Dn.checking)){Dn.checking=!0;try{Dn.info=await vs.check()}catch{}finally{Dn.checking=!1}}}var Or;(function(e){e.Nsis="nsis",e.Msi="msi",e.Deb="deb",e.Rpm="rpm",e.AppImage="appimage",e.App="app"})(Or||(Or={}));async function Ix(){return Ze("plugin:app|version")}const Sx={class:"editor-preview-container"},Px={key:0,class:"preview-line-numbers"},Cx={class:"preview-code-area"},$x=["innerHTML"],Nr=`# Python You 实时编辑器配置预览
def calculate_factorial(n: int) -> int:
    """计算非负整数的阶乘示例"""
    if n <= 1:
        return 1
    return n * calculate_factorial(n - 1)

result = calculate_factorial(5)
print(f"5! = {result}")`,qx=ft({__name:"EditorPreview",props:{config:{},codeTheme:{}},setup(e){const t=e,n=W(()=>{try{return ln.highlight(Nr,{language:"python"}).value}catch{return Nr}}),i=W(()=>`theme-${t.codeTheme||t.config.codeTheme||"github-dark"}`);return(o,l)=>(m(),h("div",Sx,[s("div",{class:$e(["preview-editor-body",i.value])},[e.config.showLineNumbers!==!1?(m(),h("div",Px)):H("",!0),s("div",Cx,[s("pre",{class:"preview-code-pre",style:Yt({fontSize:`${e.config.fontSize||14}px`,tabSize:e.config.tabSize||4})},[s("code",{class:"hljs",innerHTML:n.value},null,8,$x)],4)])],2)]))}}),Rx=gt(qx,[["__scopeId","data-v-f7c74c6a"]]),Lx=["open"],Ax={slot:"header",class:"permission-title-row"},zx={class:"permission-title"},Ox={class:"permission-body"},Nx={class:"permission-lead"},Dx={key:0,variant:"segmented",class:"permission-list"},Mx={slot:"leading",class:"material-symbols-rounded permission-item-icon"},Fx={slot:"supporting-text"},Wx={variant:"error",class:"permission-warning"},Ux={slot:"label"},jx={slot:"actions",class:"permission-actions"},Bx=ft({__name:"PluginPermissionDialog",props:{open:{type:Boolean},plugin:{}},emits:["confirm","cancel"],setup(e,{emit:t}){const n=e,i=t,{t:o}=kt(),l=W(()=>{var f;return((f=n.plugin)==null?void 0:f.manifest.permissions)||[]}),p=f=>o(`pluginPerm_${f.replace(":","_")}`),u=f=>f.startsWith("workspace:")?"folder":f.startsWith("editor:")?"edit_note":f.startsWith("ui:")?"widgets":f.startsWith("theme:")?"palette":f.startsWith("tutorials:")?"school":f==="python:run"?"play_circle":f==="storage"?"database":"extension";return(f,y)=>{var I;return m(),h("m3e-dialog",{class:"permission-dialog",open:e.open,onCancel:y[2]||(y[2]=O=>i("cancel")),onClosed:y[3]||(y[3]=O=>i("cancel"))},[s("span",Ax,[y[4]||(y[4]=s("span",{class:"material-symbols-rounded permission-title-icon"},"shield_person",-1)),s("span",zx,d(r(o)("pluginEnableTitle")),1)]),s("div",Ox,[s("p",Nx,d(r(o)("pluginEnableMessage").replace("{name}",((I=e.plugin)==null?void 0:I.manifest.name)||"")),1),l.value.length>0?(m(),h("m3e-list",Dx,[(m(!0),h(ge,null,Le(l.value,O=>(m(),h("m3e-list-item",{key:O},[s("span",Mx,d(u(O)),1),s("span",null,d(p(O)),1),s("span",Fx,d(O),1)]))),128))])):(m(),ot(cn,{key:1,icon:"lock_open",text:r(o)("pluginNoPermissions")},null,8,["text"])),s("m3e-callout",Wx,[y[5]||(y[5]=s("span",{slot:"icon",class:"material-symbols-rounded"},"warning",-1)),s("span",Ux,d(r(o)("pluginTrustedWarningTitle")),1),he(" "+d(r(o)("pluginTrustedWarning")),1)])]),s("div",jx,[s("m3e-button",{variant:"text",size:"small",onClick:y[0]||(y[0]=O=>i("cancel"))},d(r(o)("cancel")),1),s("m3e-button",{variant:"filled",size:"small",onClick:y[1]||(y[1]=O=>i("confirm"))},d(r(o)("pluginEnableConfirm")),1)])],40,Lx)}}}),Hx=gt(Bx,[["__scopeId","data-v-2f5a3df9"]]),Gx={class:"plugin-settings"},Vx={class:"plugin-header"},Kx={class:"plugin-title"},Qx={class:"plugin-subtitle"},Yx={class:"plugin-header-actions"},Jx=["disabled"],Xx={slot:"icon",class:"material-symbols-rounded"},Zx={class:"plugin-tabs density-3",variant:"primary"},ew=["selected","onClick"],tw=["placeholder"],nw={key:1,class:"plugin-list"},sw={slot:"leading",class:"material-symbols-rounded plugin-row-icon"},iw={class:"plugin-row-title-line"},ow={class:"plugin-row-title"},aw={class:"plugin-version"},rw={class:"plugin-row-desc"},lw={slot:"supporting-text",class:"plugin-row-support"},cw={class:"plugin-row-meta"},dw={key:0},uw={class:"plugin-perm-count"},pw={key:0,class:"plugin-row-details"},mw={class:"plugin-detail-line"},fw={key:0,class:"plugin-detail-line"},gw={class:"plugin-detail-key"},hw={key:1,class:"plugin-perm-chips"},vw={key:2,class:"plugin-muted"},yw={key:3,class:"plugin-note"},bw={key:4,class:"plugin-detail-actions"},_w=["onClick"],xw={class:"plugin-subheading"},ww={variant:"outlined",class:"plugin-theme-field"},kw=["selected"],Tw=["value","selected"],Ew={class:"plugin-subheading"},Iw={class:"plugin-setting-list"},Sw={key:0,slot:"supporting-text",class:"plugin-setting-hint"},Pw={slot:"trailing",class:"plugin-setting-control"},Cw=["checked","onChange"],$w=["onChange"],qw=["value","selected"],Rw={key:2,variant:"outlined",class:"plugin-setting-field"},Lw=["value","aria-label","min","max","step","onChange"],Aw={key:3,variant:"outlined",class:"plugin-setting-field"},zw=["value","placeholder","aria-label","onChange"],Ow=["title","onClick"],Nw={slot:"trailing",class:"plugin-row-actions"},Dw=["checked","onChange"],Mw=["title","onClick"],Fw=["title","onClick"],Ww=["title","onClick"],Uw=["title","onClick"],jw={class:"material-symbols-rounded"},Bw=["open"],Hw={slot:"header",class:"plugin-dialog-title-row"},Gw={class:"plugin-dialog-title"},Vw={class:"plugin-dialog-text"},Kw={slot:"actions",class:"plugin-dialog-actions"},Qw=ft({__name:"PluginSettingsView",props:{config:{}},setup(e){const t=e,{t:n,tf:i}=kt(),o=$("all"),l=$(""),p=$(new Set),u=$(!1),f=$(null),y=$(null),I=G=>qo(G),O=W(()=>Qu.value),N=W(()=>O.value.filter(G=>G.enabled).length),v=W(()=>bl()),V=W(()=>sp()),te=W(()=>[{id:"all",label:`${n("pluginFilterAll")} ${O.value.length}`},{id:"active",label:`${n("pluginFilterActive")} ${N.value}`},{id:"inactive",label:`${n("pluginFilterInactive")} ${O.value.length-N.value}`}]),ee=W(()=>{const G=l.value.trim().toLowerCase();return O.value.filter(Q=>o.value==="active"&&!Q.enabled||o.value==="inactive"&&Q.enabled?!1:G?Q.manifest.name.toLowerCase().includes(G)||Q.manifest.description.toLowerCase().includes(G)||Q.manifest.id.toLowerCase().includes(G):!0)}),S=G=>v.value.filter(Q=>Q.pluginId===G),C=G=>{var Q;return((Q=V.value.find(le=>le.pluginId===G))==null?void 0:Q.schema)||[]},w=G=>(xu.value[G.manifest.id]||0)>0?"error":G.enabled?"active":bo(G).length>0?"pending":"disabled",T=G=>n(G==="active"?"pluginStatusActive":G==="error"?"pluginStatusError":G==="pending"?"pluginStatusPending":"pluginStatusDisabled"),ae=G=>{const Q=new Set(p.value);Q.has(G)?Q.delete(G):Q.add(G),p.value=Q},Z=async()=>{if(!u.value){u.value=!0;try{const G=await _o();I(G.ok?G.skipped>0?i("pluginScannedWithSkipped",{count:G.count,skipped:G.skipped}):i("pluginScanned",{count:G.count}):i("pluginScanFailed",{error:G.error||""}))}finally{u.value=!1}}},ce=(G,Q)=>{if(!Q){Zo(G.manifest.id,!1),I(i("pluginDisabledToast",{name:G.manifest.name}));return}if(bo(G).length>0){f.value=G;return}Zo(G.manifest.id,!0)&&I(i("pluginEnabledToast",{name:G.manifest.name}))},we=()=>{const G=f.value;G&&(fr(G.manifest.id),Zo(G.manifest.id,!0)&&I(i("pluginEnabledToast",{name:G.manifest.name})),f.value=null)},me=()=>{const G=y.value;G&&(Xu(G.manifest.id)&&I(i("pluginUninstalled",{name:G.manifest.name})),y.value=null)},se=async G=>{await Z(),I(`${n("pluginReloadedToast")} · ${G.manifest.name}`)},pe=async G=>{const Q=(G==null?void 0:G.dir)||Lu();if(!Q){I(n("pluginFolderUnavailable"));return}try{await _e.openPath(Q)}catch{I(n("pluginFolderUnavailable"))}},Be=G=>{const Q=String(G.target.value||"");t.config.pluginThemeId=!Q||Q==="__system__"?void 0:Q},We=(G,Q)=>fl(G,Q.key,Q.default),Je=(G,Q,le)=>{const z=le.target;let B=z.checked;Q.type==="number"?B=Number(z.value):(Q.type==="select"||Q.type==="string")&&(B=z.value),ua(G,Q.key,B)},Ke=(G,Q)=>{ua(G,Q.key,Q.default)},Te=G=>n(`pluginPerm_${G.replace(":","_")}`),X=G=>{fr(G.manifest.id),I(i("pluginEnabledToast",{name:G.manifest.name}))};return(G,Q)=>{var le;return m(),h("div",Gx,[s("header",Vx,[s("div",null,[s("h2",Kx,d(r(n)("pluginSettings")),1),s("p",Qx,d(r(n)("pluginSettingsSubtitle")),1)]),s("div",Yx,[s("m3e-button",{variant:"outlined",size:"small",disabled:u.value,onClick:Z},[s("span",Xx,d(u.value?"progress_activity":"refresh"),1),he(" "+d(r(n)("pluginActionScan")),1)],8,Jx),s("m3e-button",{variant:"outlined",size:"small",onClick:Q[0]||(Q[0]=z=>pe())},[Q[7]||(Q[7]=s("span",{slot:"icon",class:"material-symbols-rounded"},"folder_open",-1)),he(" "+d(r(n)("pluginActionOpenFolder")),1)])])]),s("m3e-tabs",Zx,[(m(!0),h(ge,null,Le(te.value,z=>(m(),h("m3e-tab",{key:z.id,selected:o.value===z.id,onClick:B=>o.value=z.id},d(z.label),9,ew))),128))]),s("m3e-search-bar",{class:"plugin-search",clearable:"",onClear:Q[2]||(Q[2]=z=>l.value="")},[Q[8]||(Q[8]=s("span",{slot:"leading",class:"material-symbols-rounded"},"search",-1)),$t(s("input",{slot:"input","onUpdate:modelValue":Q[1]||(Q[1]=z=>l.value=z),placeholder:r(n)("pluginSearchPlaceholder")},null,8,tw),[[Jt,l.value]])],32),ee.value.length===0?(m(),ot(cn,{key:0,icon:O.value.length===0?"extension_off":"search_off",text:O.value.length===0?r(n)("pluginEmptyHint"):r(n)("pluginEmptyPluginList")},null,8,["icon","text"])):(m(),h("m3e-list",nw,[(m(!0),h(ge,null,Le(ee.value,z=>(m(),h("m3e-list-item",{key:z.manifest.id,class:$e(["plugin-row",{"is-disabled":!z.enabled}])},[s("span",sw,d(z.manifest.icon||"extension"),1),s("div",iw,[s("span",ow,d(z.manifest.name),1),s("span",aw,"v"+d(z.manifest.version),1),s("span",{class:$e(["plugin-status",`is-${w(z)}`])},d(T(w(z))),3)]),s("div",rw,d(z.manifest.description||"—"),1),s("div",lw,[s("div",cw,[z.manifest.author?(m(),h("span",dw,d(z.manifest.author),1)):H("",!0),s("span",uw,d(r(i)("pluginPermissionsCount",{count:(z.manifest.permissions||[]).length})),1)]),p.value.has(z.manifest.id)?(m(),h("div",pw,[s("div",mw,[Q[9]||(Q[9]=s("span",{class:"plugin-detail-key"},"id",-1)),s("code",null,d(z.manifest.id),1)]),z.dir?(m(),h("div",fw,[s("span",gw,d(r(n)("pluginSourceDir")),1),s("code",null,d(z.dir),1)])):H("",!0),(z.manifest.permissions||[]).length>0?(m(),h("m3e-chip-set",hw,[(m(!0),h(ge,null,Le(z.manifest.permissions||[],B=>(m(),h("m3e-chip",{key:B,class:$e({"is-missing":!z.grantedPermissions.includes(B)})},d(Te(B)),3))),128))])):(m(),h("span",vw,d(r(n)("pluginNoPermissions")),1)),z.manifest.runtime==="isolated"?(m(),h("div",yw,d(r(n)("pluginIsolatedNote")),1)):H("",!0),r(bo)(z).length>0?(m(),h("div",bw,[s("m3e-button",{variant:"tonal",size:"small",onClick:B=>X(z)},d(r(n)("pluginActionRegrant")),9,_w)])):H("",!0),S(z.manifest.id).length>0?(m(),h(ge,{key:5},[s("div",xw,d(r(n)("pluginSectionThemes")),1),s("m3e-form-field",ww,[s("m3e-select",{"panel-class":"theme-select-panel",onChange:Be},[s("m3e-option",{value:"__system__",selected:!e.config.pluginThemeId},d(r(n)("themeSystem")),9,kw),(m(!0),h(ge,null,Le(S(z.manifest.id),B=>(m(),h("m3e-option",{key:B.theme.id,value:`${B.pluginId}:${B.theme.id}`,selected:e.config.pluginThemeId===`${B.pluginId}:${B.theme.id}`},d(B.theme.name),9,Tw))),128))],32)])],64)):H("",!0),C(z.manifest.id).length>0?(m(),h(ge,{key:6},[s("div",Ew,d(r(n)("pluginSectionSettings")),1),s("m3e-list",Iw,[(m(!0),h(ge,null,Le(C(z.manifest.id),B=>(m(),h("m3e-list-item",{key:B.key,class:"plugin-setting-row"},[s("div",null,d(B.label),1),B.description?(m(),h("div",Sw,d(B.description),1)):H("",!0),s("span",Pw,[B.type==="boolean"?(m(),h("m3e-switch",{key:0,checked:!!We(z.manifest.id,B),onChange:oe=>Je(z.manifest.id,B,oe)},null,40,Cw)):B.type==="select"?(m(),h("m3e-select",{key:1,onChange:oe=>Je(z.manifest.id,B,oe)},[(m(!0),h(ge,null,Le(B.options||[],oe=>(m(),h("m3e-option",{key:oe.value,value:oe.value,selected:We(z.manifest.id,B)===oe.value},d(oe.label),9,qw))),128))],40,$w)):B.type==="number"?(m(),h("m3e-form-field",Rw,[s("input",{type:"number",value:We(z.manifest.id,B),"aria-label":B.label,min:B.min,max:B.max,step:B.step,onChange:oe=>Je(z.manifest.id,B,oe)},null,40,Lw)])):(m(),h("m3e-form-field",Aw,[s("input",{type:"text",value:We(z.manifest.id,B),placeholder:B.placeholder,"aria-label":B.label,onChange:oe=>Je(z.manifest.id,B,oe)},null,40,zw)])),s("m3e-icon-button",{size:"extra-small",title:r(n)("pluginSettingReset"),onClick:oe=>Ke(z.manifest.id,B)},[...Q[10]||(Q[10]=[s("span",{class:"material-symbols-rounded"},"restart_alt",-1)])],8,Ow)])]))),128))])],64)):H("",!0)])):H("",!0)]),s("span",Nw,[s("m3e-switch",{checked:z.enabled,onChange:B=>ce(z,!!B.target.checked)},null,40,Dw),p.value.has(z.manifest.id)?H("",!0):(m(),h("m3e-icon-button",{key:0,size:"extra-small",title:r(n)("pluginActionReloadOne"),onClick:B=>se(z)},[...Q[11]||(Q[11]=[s("span",{class:"material-symbols-rounded"},"refresh",-1)])],8,Mw)),p.value.has(z.manifest.id)?H("",!0):(m(),h("m3e-icon-button",{key:1,size:"extra-small",title:r(n)("pluginActionReveal"),onClick:B=>pe(z)},[...Q[12]||(Q[12]=[s("span",{class:"material-symbols-rounded"},"folder_open",-1)])],8,Fw)),p.value.has(z.manifest.id)?H("",!0):(m(),h("m3e-icon-button",{key:2,size:"extra-small",title:r(n)("pluginActionRemove"),onClick:B=>y.value=z},[...Q[13]||(Q[13]=[s("span",{class:"material-symbols-rounded"},"delete",-1)])],8,Ww)),s("m3e-icon-button",{size:"extra-small",title:p.value.has(z.manifest.id)?r(n)("pluginActionCollapse"):r(n)("pluginActionDetails"),onClick:B=>ae(z.manifest.id)},[s("span",jw,d(p.value.has(z.manifest.id)?"expand_less":"expand_more"),1)],8,Uw)])],2))),128))])),Fe(Hx,{open:!!f.value,plugin:f.value,onConfirm:we,onCancel:Q[3]||(Q[3]=z=>f.value=null)},null,8,["open","plugin"]),s("m3e-dialog",{open:!!y.value,onCancel:Q[5]||(Q[5]=z=>y.value=null),onClosed:Q[6]||(Q[6]=z=>y.value=null)},[s("span",Hw,[Q[14]||(Q[14]=s("span",{class:"material-symbols-rounded plugin-dialog-icon"},"extension_off",-1)),s("span",Gw,d(r(n)("pluginRemoveTitle")),1)]),s("p",Vw,d(r(i)("pluginRemoveConfirm",{name:((le=y.value)==null?void 0:le.manifest.name)||""})),1),s("div",Kw,[s("m3e-button",{variant:"text",size:"small",onClick:Q[4]||(Q[4]=z=>y.value=null)},d(r(n)("cancel")),1),s("m3e-button",{variant:"filled",size:"small",onClick:me},d(r(n)("pluginRemove")),1)])],40,Bw)])}}}),Yw=gt(Qw,[["__scopeId","data-v-b3e7c826"]]),Jw={class:"settings-shell"},Xw={class:"settings-main-view"},Zw={class:"settings-nav"},e0={class:"settings-nav-header"},t0={class:"settings-nav-scroll"},n0={class:"settings-action-list"},s0=["onClick"],i0={class:"settings-nav-label"},o0={class:"settings-content-pane"},a0={class:"settings-content-wrapper"},r0={key:0,class:"settings-page settings-page--editor"},l0={class:"settings-group"},c0={class:"settings-group-title"},d0={variant:"segmented"},u0={slot:"supporting-text"},p0={slot:"trailing",class:"settings-trailing font-size-trailing"},m0={min:12,max:24,step:1,discrete:"",labelled:""},f0=["value"],g0={slot:"supporting-text"},h0={slot:"trailing",class:"settings-trailing"},v0=["checked"],y0={slot:"supporting-text"},b0={slot:"trailing",class:"settings-trailing"},_0={variant:"connected",size:"small",class:"settings-btn-group"},x0=["selected"],w0=["selected"],k0={class:"settings-group"},T0={class:"settings-group-title"},E0={variant:"segmented"},I0={slot:"supporting-text"},S0={slot:"trailing",class:"settings-trailing"},P0=["selected"],C0={slot:"label"},$0=["selected"],q0=["selected"],R0=["selected"],L0=["selected"],A0={slot:"label"},z0=["selected"],O0=["selected"],N0=["selected"],D0=["selected"],M0={key:1,class:"settings-page settings-page--application"},F0={class:"settings-group"},W0={class:"settings-group-title"},U0={variant:"segmented"},j0={slot:"supporting-text"},B0={slot:"trailing",class:"settings-trailing"},H0={variant:"connected",size:"small",class:"settings-btn-group"},G0=["selected"],V0=["selected"],K0=["selected"],Q0={slot:"supporting-text"},Y0={slot:"trailing",class:"settings-trailing"},J0={variant:"connected",size:"small",class:"settings-btn-group"},X0=["selected"],Z0=["selected"],ek=["selected"],tk={key:0,class:"settings-group"},nk={class:"settings-group-title"},sk={variant:"segmented"},ik={slot:"supporting-text"},ok={slot:"trailing",class:"settings-trailing"},ak=["checked"],rk={key:2,class:"settings-page settings-page--runtime"},lk={class:"settings-group"},ck={class:"settings-group-title"},dk={variant:"segmented"},uk={slot:"supporting-text"},pk={slot:"trailing",class:"settings-trailing interpreter-trailing"},mk=["selected"],fk=["selected"],gk={slot:"label"},hk=["value","selected"],vk={class:"interp-option"},yk={key:0,class:"interp-path"},bk=["title"],_k={key:1,class:"interpreter-fixed"},xk={class:"settings-group"},wk={class:"settings-group-title"},kk={variant:"segmented"},Tk={slot:"supporting-text"},Ek={slot:"trailing",class:"settings-trailing"},Ik=["checked"],Sk={key:3,class:"settings-page settings-page--plugins"},Pk={key:4,class:"settings-page settings-page--about"},Ck={class:"settings-group"},$k={class:"settings-group-title"},qk={variant:"segmented"},Rk={slot:"supporting-text"},Lk={slot:"trailing",class:"settings-trailing"},Ak={key:0,class:"settings-group"},zk={class:"settings-group-title"},Ok={variant:"segmented"},Nk={slot:"supporting-text"},Dk={slot:"trailing",class:"settings-trailing"},Mk=["variant","disabled"],Fk={slot:"icon",class:"material-symbols-rounded"},Wk={slot:"supporting-text"},Uk={slot:"trailing",class:"settings-trailing"},jk=["checked"],Bk={key:5,class:"settings-page settings-page--data"},Hk={class:"settings-group"},Gk={class:"settings-group-title"},Vk={variant:"segmented"},Kk=["open"],Qk={slot:"overline",class:"data-usage-overline"},Yk={slot:"supporting-text"},Jk={slot:"items",class:"data-usage-categories"},Xk={class:"data-usage-row-head"},Zk={class:"material-symbols-rounded data-usage-row-icon"},eT={class:"data-usage-row-label"},tT={class:"data-usage-row-meta"},nT=["value"],sT={class:"settings-group"},iT={class:"settings-group-title"},oT={variant:"segmented"},aT={slot:"supporting-text"},rT={slot:"trailing",class:"settings-trailing"},lT=["open"],cT={slot:"header",class:"settings-dialog-title-row"},dT={class:"settings-dialog-title"},uT={class:"settings-dialog-desc"},pT={slot:"actions",class:"settings-dialog-actions"},mT=["open","aria-label"],fT={class:"update-dialog-body"},gT={class:"update-dialog-status"},hT={class:"update-dialog-title"},vT={class:"settings-dialog-desc"},yT={class:"update-dialog-bottom"},bT={key:0,class:"update-progress"},_T={class:"update-progress-text"},xT=["value"],wT={key:1,class:"update-progress-bar",mode:"indeterminate"},kT={class:"density-3 update-repo-list",variant:"segmented"},TT={slot:"supporting-text"},ET={class:"update-notes"},IT={class:"update-notes-title"},ST={key:0,class:"update-notes-body"},PT={slot:"actions",class:"settings-dialog-actions"},CT={key:1,variant:"text",size:"small",disabled:""},Dr="python_you_settings_page",Kn="app-update",$T=ft({__name:"SettingsView",props:{config:{},updateDialogTrigger:{}},setup(e){var be;const t=e,{t:n}=kt(),o=$((()=>{const J=Re.getItem(Dr);return J==="theme"||J==="plugins"&&!_e.available()?"editor":J&&["editor","application","runtime","plugins","about","data"].includes(J)?J:"application"})()),l=W(()=>[{id:"application",icon:"apps",label:n("settingsNavApplication"),subtitle:_e.available()?n("settingsPageApplicationSubtitle"):n("settingsPageApplicationSubtitleWeb")},{id:"editor",icon:"edit_note",label:n("settingsNavEditor"),subtitle:n("settingsPageEditorSubtitle")},{id:"runtime",icon:"terminal",label:n("settingsNavRuntime"),subtitle:n("settingsPageRuntimeSubtitle")},..._e.available()?[{id:"plugins",icon:"extension",label:n("settingsNavPlugins"),subtitle:n("settingsPagePluginsSubtitle")}]:[],{id:"about",icon:"info",label:n("settingsNavAbout"),subtitle:_e.available()?n("settingsPageAboutSubtitle"):n("settingsPageAboutSubtitleWeb")},{id:"data",icon:"database",label:n("settingsNavData"),subtitle:n("settingsPageDataSubtitle")}]),p=W(()=>l.value.find(J=>J.id===o.value)||l.value[0]),u=$(0);qe(o,J=>{Re.setItem(Dr,J),J==="data"&&u.value++});const f=J=>{const _=J.target;if(!_.selected){_.selected=!0;return}t.config.themeMode=_.dataset.mode},y=J=>{const _=J.target;if(!_.selected){_.selected=!0;return}t.config.contrastLevel=_.dataset.contrast},I=J=>{const _=J.target;if(!_.selected){_.selected=!0;return}t.config.tabSize=Number(_.dataset.size)},O=J=>{t.config.codeTheme=J.target.value},N=J=>{const _=J.target.value;typeof _=="number"&&!Number.isNaN(_)&&(t.config.fontSize=_)},v=W(()=>Bl(t.config.codeTheme,t.config.themeMode)),V=W(()=>{var _;const J=t.config.interpreter||"auto";return J==="auto"?n("interpreterAuto"):J==="pyodide"?n("interpreterPyodide"):((_=pt.versions.value.find(k=>k.id===J))==null?void 0:_.label)||J}),te=async J=>{const _=J.target.value;t.config.interpreter=_,await pt.applyInterpreter(_)},ee=(J,_)=>{t.config[_]=!!J.target.checked},S=J=>ee(J,"enableWheelZoom"),C=J=>ee(J,"demoMode"),w=J=>ee(J,"disableUpdateCheck"),T=J=>ee(J,"detachedKeepLayout"),ae=W(()=>{u.value;const J=[];try{const Ce=new TextEncoder;for(let Se=0;Se<localStorage.length;Se++){const Me=localStorage.key(Se);if(!Me||!Me.startsWith("python_you_"))continue;const ze=localStorage.getItem(Me)??"";J.push({key:Me,bytes:Ce.encode(Me+ze).length})}}catch{}const _=[{id:"tutorial",icon:"school",label:n("dataUsageTutorial"),description:n("dataUsageTutorialDesc"),prefixes:["python_you_completed_topics","python_you_last_tutorial_topic","python_you_last_series","python_you_tutorial_scroll_","python_you_tutorial_session"]},{id:"quiz",icon:"fact_check",label:n("dataUsageQuiz"),description:n("dataUsageQuizDesc"),prefixes:["python_you_quiz_answers","python_you_quiz_results"]},{id:"workspace",icon:"folder",label:n("dataUsageWorkspace"),description:n("dataUsageWorkspaceDesc"),prefixes:["python_you_workspace"]},{id:"session",icon:"edit_note",label:n("dataUsageSession"),description:n("dataUsageSessionDesc"),prefixes:["python_you_session"]},{id:"config",icon:"tune",label:n("dataUsageConfig"),description:n("dataUsageConfigDesc"),prefixes:["python_you_config","python_you_settings_page","python_you_welcome_shown"]},{id:"packages",icon:"package_2",label:n("dataUsagePackages"),description:n("dataUsagePackagesDesc"),prefixes:["python_you_installed_packages","python_you_recent_packages"]},{id:"plugins",icon:"extension",label:n("dataUsagePlugins"),description:n("dataUsagePluginsDesc"),prefixes:["python_you_plugins","python_you_plugin_config_","python_you_plugin_storage_"]}],k=new Set,R=_.map(Ce=>{const Se=J.filter(Me=>!k.has(Me.key)&&Ce.prefixes.some(ze=>Me.key.startsWith(ze)));return Se.forEach(Me=>k.add(Me.key)),{id:Ce.id,icon:Ce.icon,label:Ce.label,description:Ce.description,bytes:Se.reduce((Me,ze)=>Me+ze.bytes,0),percent:0}}),F=J.filter(Ce=>!k.has(Ce.key));F.length>0&&R.push({id:"other",icon:"more_horiz",label:n("dataUsageOther"),description:n("dataUsageOtherDesc"),bytes:F.reduce((Ce,Se)=>Ce+Se.bytes,0),percent:0});const Ie=J.reduce((Ce,Se)=>Ce+Se.bytes,0);for(const Ce of R)Ce.percent=Ie>0?Ce.bytes/Ie*100:0;return{rows:R,total:Ie,count:J.length}}),Z=$(!1),ce=()=>{Z.value=!0},we=()=>{Z.value=!1},me=J=>{if(J<1024)return`${J} B`;const _=["KB","MB","GB"];let k=J/1024,R=0;for(;k>=1024&&R<_.length-1;)k/=1024,R++;return`${k>=10?Math.round(k):k.toFixed(1)} ${_[R]}`},se=J=>J===0?"0%":J<1?"<1%":`${Math.round(J)}%`,pe=$(""),Be=async()=>{pe.value="";const J=await _e.pickFile();if(J)try{const _=await pt.addInterpreter(J);t.config.interpreter=_.id,await pt.applyInterpreter(_.id)}catch(_){pe.value=n("interpreterAddFailed")+((_==null?void 0:_.message)||_)}},We=_e.available(),Je=$("0.4.11"),Ke=$(!1),Te=$((be=Dn.info)!=null&&be.hasUpdate?"available":"idle"),X=$(Dn.info),G=$(""),Q=$(null);let le=0,z=!1,B=null;We&&Ix().then(J=>{Je.value=J}).catch(()=>{});const oe=W(()=>{var _;const J=(((_=X.value)==null?void 0:_.downloadUrl)||"").match(/^https:\/\/github\.com\/([^/]+)\/([^/]+)/);return J?`https://github.com/${J[1]}/${J[2]}`:"https://github.com/FlyGues2889/Python-You"}),De=async()=>{try{await _e.openUrl(oe.value)}catch{}},ue=W(()=>{var _;const J=(((_=X.value)==null?void 0:_.notes)||"").split(`
`);return/^\s*sha256:/i.test(J[0]||"")&&J.shift(),J.join(`
`).trim()}),re=W(()=>{if(Te.value==="checking")return n("updateChecking");if(Te.value==="latest")return n("updateLatest");if(Te.value==="preparing")return n("updatePreparing");if(Te.value==="error")return G.value;const J=X.value;return J?n("updateAvailable").replace("{version}",J.latestVersion):""}),K=W(()=>{var J;return We?Te.value==="checking"?n("updateChecking"):Te.value==="latest"?n("updateLatest"):Te.value==="downloading"?Q.value===null?n("updateDownloadingPlain"):n("updateDownloading").replace("{percent}",String(Q.value)):Te.value==="preparing"?n("updatePreparing"):(J=X.value)!=null&&J.hasUpdate?n("updateAvailable").replace("{version}",X.value.latestVersion):n("updateCurrentVersion").replace("{version}",Je.value):n("updateUnsupported")}),U=()=>{B==null||B(),B=null},ie=()=>{Te.value==="downloading"||Te.value==="preparing"||(Ke.value=!1,U())},ke=async()=>{if(!We){Te.value="error",G.value=n("updateUnsupported"),Ke.value=!0;return}G.value="",Q.value=null,Te.value="checking",Ke.value=!0,an(Kn,n("updateChecking"));try{const J=await vs.check();X.value=J,Dn.info=J,Te.value=J.hasUpdate?"available":"latest",Ft(Kn,"done")}catch(J){Te.value="error",G.value=String((J==null?void 0:J.message)||J||n("updateFailed")),Ft(Kn,"failed")}},Ae=async()=>{const J=X.value;if(!J)return;const _=++le;z=!1,Te.value="downloading",Q.value=null,U(),an(Kn,n("statusDownloadingUpdate"));try{if(B=await vs.onProgress(k=>{if(_!==le)return;const R=Math.min(100,Math.max(0,Math.round(k)));Q.value!==null&&R<Q.value||(Q.value=R,qi(Kn,{progress:R}))}),await vs.download(J.downloadUrl,J.expectedSha256),_!==le)return;U(),Ft(Kn,"done"),Te.value="preparing",await vs.replaceAndRestart()}catch(k){if(U(),_!==le)return;if(z){z=!1,Q.value=null,Te.value="available",Ft(Kn,"done");return}Ft(Kn,"failed"),Te.value="error",G.value=String((k==null?void 0:k.message)||k||n("updateFailed"))}},et=async()=>{if(Te.value==="downloading"){z=!0;try{await vs.cancelDownload()}catch{}}},lt=W(()=>{var J;return Te.value==="available"&&!!((J=X.value)!=null&&J.hasUpdate)});qe(()=>Dn.info,J=>{!J||Te.value!=="idle"||(X.value=J,J.hasUpdate&&(Te.value="available"))});const ct=()=>{lt.value?(Ke.value=!0,Ae()):ke()};qe(()=>t.updateDialogTrigger,J=>{J&&J>0&&ct()}),dn(()=>{U(),le++});const P=$(!1),D=()=>{for(const J of Object.keys(localStorage))J.startsWith("python_you_")&&localStorage.removeItem(J);P.value=!1,window.location.reload()};return(J,_)=>(m(),h("div",Jw,[s("div",Xw,[s("aside",Zw,[s("div",e0,[s("span",null,d(r(n)("navSettings")),1)]),s("div",t0,[s("m3e-action-list",n0,[(m(!0),h(ge,null,Le(l.value,k=>(m(),h("m3e-list-action",{key:k.id,class:$e(["settings-nav-item",{"is-active":o.value===k.id}]),onClick:R=>o.value=k.id},[s("span",{slot:"leading",class:$e(o.value===k.id?"material-symbols-rounded-fill":"material-symbols-rounded")},d(k.icon),3),s("span",i0,d(k.label),1)],10,s0))),128))])])]),s("m3e-content-pane",o0,[s("div",a0,[Fe(Ia,{title:p.value.label,subtitle:p.value.subtitle},null,8,["title","subtitle"]),o.value==="editor"?(m(),h("div",r0,[s("section",l0,[Fe(Rx,{config:e.config,"code-theme":v.value},null,8,["config","code-theme"]),s("h3",c0,d(r(n)("settingsGroupEditor")),1),s("m3e-list",d0,[s("m3e-list-item",null,[_[4]||(_[4]=s("span",{slot:"leading",class:"material-symbols-rounded"},"format_size",-1)),he(" "+d(r(n)("fontSize"))+": "+d(e.config.fontSize)+"px ",1),s("span",u0,d(r(n)("fontSizeSubtitle")),1),s("div",p0,[s("m3e-slider",m0,[s("m3e-slider-thumb",{value:e.config.fontSize,onInput:N},null,40,f0)])])]),s("m3e-list-item",null,[_[5]||(_[5]=s("span",{slot:"leading",class:"material-symbols-rounded"},"zoom_in",-1)),he(" "+d(r(n)("enableWheelZoom"))+" ",1),s("span",g0,d(r(n)("enableWheelZoomSubtitle")),1),s("div",h0,[s("m3e-switch",{checked:e.config.enableWheelZoom,onChange:S},null,40,v0)])]),s("m3e-list-item",null,[_[6]||(_[6]=s("span",{slot:"leading",class:"material-symbols-rounded"},"keyboard_tab",-1)),he(" "+d(r(n)("tabSize"))+" ",1),s("span",y0,d(r(n)("tabSizeSubtitle")),1),s("div",b0,[s("m3e-button-group",_0,[s("m3e-button",{toggle:"",variant:"tonal",shape:"square",size:"small","data-size":"2",selected:e.config.tabSize===2,onChange:I},"2 Spaces",40,x0),s("m3e-button",{toggle:"",variant:"tonal",shape:"square",size:"small","data-size":"4",selected:e.config.tabSize===4,onChange:I},"4 Spaces",40,w0)])])])])]),s("section",k0,[s("h3",T0,d(r(n)("settingsGroupCodeTheme")),1),s("m3e-list",E0,[s("m3e-list-item",null,[_[7]||(_[7]=s("span",{slot:"leading",class:"material-symbols-rounded"},"palette",-1)),he(" "+d(r(n)("codeTheme"))+" ",1),s("span",I0,d(r(n)("codeThemeSubtitle")),1),s("div",S0,[s("m3e-select",{class:"theme-select","panel-class":"theme-select-panel",onChange:O},[s("m3e-option",{value:"system",selected:e.config.codeTheme==="system"},d(r(n)("followSystemTheme")),9,P0),s("m3e-optgroup",null,[s("span",C0,d(r(n)("themeDark")),1),s("m3e-option",{value:"github-dark",selected:e.config.codeTheme==="github-dark"},"GitHub Dark",8,$0),s("m3e-option",{value:"monokai",selected:e.config.codeTheme==="monokai"},"Monokai",8,q0),s("m3e-option",{value:"one-dark",selected:e.config.codeTheme==="one-dark"},"One Dark",8,R0),s("m3e-option",{value:"vs-code",selected:e.config.codeTheme==="vs-code"},"VS Code",8,L0)]),s("m3e-optgroup",null,[s("span",A0,d(r(n)("themeLight")),1),s("m3e-option",{value:"github-light",selected:e.config.codeTheme==="github-light"},"GitHub Light",8,z0),s("m3e-option",{value:"one-light",selected:e.config.codeTheme==="one-light"},"One Light",8,O0),s("m3e-option",{value:"vs-code-light",selected:e.config.codeTheme==="vs-code-light"},"VS Code Light",8,N0),s("m3e-option",{value:"solarized-light",selected:e.config.codeTheme==="solarized-light"},"Solarized Light",8,D0)])],32)])])])])])):o.value==="application"?(m(),h("div",M0,[s("section",F0,[s("h3",W0,d(r(n)("settingsGroupAppearance")),1),s("m3e-list",U0,[s("m3e-list-item",null,[_[8]||(_[8]=s("span",{slot:"leading",class:"material-symbols-rounded"},"contrast",-1)),he(" "+d(r(n)("themeMode"))+" ",1),s("span",j0,d(r(n)("themeModeSubtitle")),1),s("div",B0,[s("m3e-button-group",H0,[s("m3e-button",{toggle:"",variant:"tonal",shape:"square",size:"small","data-mode":"system",selected:e.config.themeMode==="system",onChange:f},d(r(n)("themeSystem")),41,G0),s("m3e-button",{toggle:"",variant:"tonal",shape:"square",size:"small","data-mode":"light",selected:e.config.themeMode==="light",onChange:f},d(r(n)("themeLight")),41,V0),s("m3e-button",{toggle:"",variant:"tonal",shape:"square",size:"small","data-mode":"dark",selected:e.config.themeMode==="dark",onChange:f},d(r(n)("themeDark")),41,K0)])])]),s("m3e-list-item",null,[_[9]||(_[9]=s("span",{slot:"leading",class:"material-symbols-rounded"},"tonality",-1)),he(" "+d(r(n)("contrastLevel"))+" ",1),s("span",Q0,d(r(n)("contrastLevelSubtitle")),1),s("div",Y0,[s("m3e-button-group",J0,[s("m3e-button",{toggle:"",variant:"tonal",shape:"square",size:"small","data-contrast":"low",selected:(e.config.contrastLevel||"low")==="low",onChange:y},d(r(n)("contrastLow")),41,X0),s("m3e-button",{toggle:"",variant:"tonal",shape:"square",size:"small","data-contrast":"medium",selected:e.config.contrastLevel==="medium",onChange:y},d(r(n)("contrastMedium")),41,Z0),s("m3e-button",{toggle:"",variant:"tonal",shape:"square",size:"small","data-contrast":"high",selected:e.config.contrastLevel==="high",onChange:y},d(r(n)("contrastHigh")),41,ek)])])])])]),r(We)?(m(),h("section",tk,[s("h3",nk,d(r(n)("settingsGroupDetachedWindow")),1),s("m3e-list",sk,[s("m3e-list-item",null,[_[10]||(_[10]=s("span",{slot:"leading",class:"material-symbols-rounded"},"open_in_new",-1)),he(" "+d(r(n)("detachedKeepLayout"))+" ",1),s("span",ik,d(r(n)("detachedKeepLayoutSubtitle")),1),s("div",ok,[s("m3e-switch",{checked:!!e.config.detachedKeepLayout,onChange:T},null,40,ak)])])])])):H("",!0)])):o.value==="runtime"?(m(),h("div",rk,[s("section",lk,[s("h3",ck,d(r(n)("settingsGroupInterpreter")),1),s("m3e-list",dk,[s("m3e-list-item",null,[_[12]||(_[12]=s("span",{slot:"leading",class:"material-symbols-rounded"},"terminal",-1)),he(" "+d(r(n)("interpreter"))+" ",1),s("span",uk,[he(d(pe.value||(r(We)?r(n)("interpreterSubtitle"):r(n)("interpreterWebOnly")))+" ",1),pe.value?H("",!0):(m(),h(ge,{key:0},[he(" · "+d(r(n)("interpreterCurrent"))+d(V.value),1)],64))]),s("div",pk,[r(We)?(m(),h(ge,{key:0},[s("m3e-select",{class:"theme-select interpreter-select",onChange:te},[s("m3e-option",{value:"auto",selected:!e.config.interpreter||e.config.interpreter==="auto"},d(r(n)("interpreterAuto")),9,mk),s("m3e-option",{value:"pyodide",selected:e.config.interpreter==="pyodide"},d(r(n)("interpreterPyodide")),9,fk),s("m3e-optgroup",null,[s("span",gk,d(r(n)("interpreterLocal")),1),(m(!0),h(ge,null,Le(r(pt).versions.value,k=>(m(),h("m3e-option",{key:k.id,value:k.id,selected:e.config.interpreter===k.id},[s("span",vk,[s("span",null,d(k.label),1),k.path?(m(),h("span",yk,d(k.path),1)):H("",!0)])],8,hk))),128))])],32),s("m3e-icon-button",{width:"narrow",title:r(n)("interpreterAdd"),onClick:Be},[..._[11]||(_[11]=[s("span",{class:"material-symbols-rounded"},"add",-1)])],8,bk)],64)):(m(),h("span",_k,d(r(n)("interpreterWasmFixed")),1))])])])]),s("section",xk,[s("h3",wk,d(r(n)("settingsGroupRuntime")),1),s("m3e-list",kk,[s("m3e-list-item",null,[_[13]||(_[13]=s("span",{slot:"leading",class:"material-symbols-rounded"},"play_circle",-1)),he(" "+d(r(n)("demoMode"))+" ",1),s("span",Tk,d(r(n)("demoModeSubtitle")),1),s("div",Ek,[s("m3e-switch",{checked:e.config.demoMode,onChange:C},null,40,Ik)])])])])])):o.value==="plugins"?(m(),h("div",Sk,[Fe(Yw,{config:e.config},null,8,["config"])])):o.value==="about"?(m(),h("div",Pk,[s("section",Ck,[s("h3",$k,d(r(n)("settingsGroupAppInfo")),1),s("m3e-list",qk,[s("m3e-list-item",null,[_[14]||(_[14]=s("span",{slot:"leading",class:"material-symbols-rounded"},"info",-1)),he(" "+d(r(n)("aboutApp"))+" ",1),s("span",Rk,d(r(n)("aboutAppDesc")),1),s("div",Lk," v"+d(Je.value),1)])])]),r(We)?(m(),h("section",Ak,[s("h3",zk,d(r(n)("settingsGroupUpdate")),1),s("m3e-list",Ok,[s("m3e-list-item",null,[_[15]||(_[15]=s("span",{slot:"leading",class:"material-symbols-rounded"},"system_update_alt",-1)),he(" "+d(r(n)("checkUpdate"))+" ",1),s("span",Nk,d(K.value),1),s("div",Dk,[s("m3e-button",{variant:lt.value?"filled":"outlined",size:"small",disabled:Te.value==="checking"||Te.value==="downloading"||Te.value==="preparing",onClick:ct},[s("span",Fk,d(lt.value?"system_update_alt":"refresh"),1),he(" "+d(lt.value?r(n)("updateNow"):r(n)("checkUpdate")),1)],8,Mk)])]),s("m3e-list-item",null,[_[16]||(_[16]=s("span",{slot:"leading",class:"material-symbols-rounded"},"update_disabled",-1)),he(" "+d(r(n)("disableUpdateCheck"))+" ",1),s("span",Wk,d(r(n)("disableUpdateCheckSubtitle")),1),s("div",Uk,[s("m3e-switch",{checked:!!e.config.disableUpdateCheck,onChange:w},null,40,jk)])])])])):H("",!0)])):(m(),h("div",Bk,[s("section",Hk,[s("h3",Gk,d(r(n)("settingsGroupDataUsage")),1),s("m3e-list",Vk,[s("m3e-expandable-list-item",{class:"data-usage-accordion",open:Z.value,onOpening:ce,onClosing:we},[_[17]||(_[17]=s("span",{slot:"leading",class:"material-symbols-rounded"},"storage",-1)),s("span",Qk,d(me(ae.value.total)),1),he(" "+d(r(n)("dataUsageTotal"))+" ",1),s("span",Yk,d(r(n)("dataUsageTotalDesc").replace("{count}",String(ae.value.count))),1),s("div",Jk,[(m(!0),h(ge,null,Le(ae.value.rows,k=>(m(),h("div",{key:k.id,class:"data-usage-row"},[s("div",Xk,[s("span",Zk,d(k.icon),1),s("span",eT,d(k.label),1),s("span",tT,d(me(k.bytes))+" · "+d(se(k.percent)),1)]),s("m3e-linear-progress-indicator",{class:"data-usage-bar",value:k.percent,"aria-hidden":"true"},null,8,nT)]))),128))])],40,Kk)])]),s("section",sT,[s("h3",iT,d(r(n)("settingsGroupLocalData")),1),s("m3e-list",oT,[s("m3e-list-item",null,[_[19]||(_[19]=s("span",{slot:"leading",class:"material-symbols-rounded"},"delete_forever",-1)),he(" "+d(r(n)("clearData"))+" ",1),s("span",aT,d(r(n)("clearDataSubtitle")),1),s("div",rT,[s("m3e-button",{variant:"outlined",size:"small",onClick:_[0]||(_[0]=k=>P.value=!0)},[_[18]||(_[18]=s("span",{slot:"icon",class:"material-symbols-rounded"},"delete",-1)),he(" "+d(r(n)("clearData")),1)])])])])])]))])])]),s("m3e-dialog",{open:P.value,onCancel:_[2]||(_[2]=k=>P.value=!1),onClosed:_[3]||(_[3]=k=>P.value=!1)},[s("span",cT,[_[20]||(_[20]=s("span",{class:"material-symbols-rounded settings-dialog-icon is-danger"},"delete_forever",-1)),s("span",dT,d(r(n)("clearDataConfirmTitle")),1)]),s("p",uT,d(r(n)("clearDataConfirmMsg")),1),s("div",pT,[s("m3e-button",{variant:"text",size:"small",onClick:_[1]||(_[1]=k=>P.value=!1)},d(r(n)("cancel")),1),s("m3e-button",{class:"settings-danger-btn",variant:"filled",size:"small",onClick:D},d(r(n)("clearDataConfirm")),1)])],40,lT),s("m3e-dialog",{class:"update-dialog",open:Ke.value,"aria-label":r(n)("checkUpdate"),onCancel:ie,onClosed:ie},[s("div",fT,[s("div",gT,[s("h2",hT,d(r(n)("checkUpdate")),1),s("p",vT,d(re.value),1),s("div",yT,[Te.value==="downloading"?(m(),h("div",bT,[s("span",_T,d(K.value),1),Q.value!==null?(m(),h("m3e-linear-progress-indicator",{key:0,class:"update-progress-bar",value:Q.value},null,8,xT)):(m(),h("m3e-linear-progress-indicator",wT))])):H("",!0),s("m3e-list",kT,[s("m3e-list-action",{onClick:De},[_[21]||(_[21]=s("span",{slot:"leading",class:"material-symbols-rounded"},"code",-1)),he(" "+d(r(n)("updateRepoLabel"))+" ",1),s("span",TT,d(oe.value),1),_[22]||(_[22]=s("span",{slot:"trailing",class:"material-symbols-rounded"},"open_in_new",-1))])])])]),s("div",ET,[s("div",IT,d(r(n)("updateReleaseNotes")),1),ue.value?(m(),h("pre",ST,d(ue.value),1)):(m(),ot(cn,{key:1,icon:"notes",text:r(n)("updateNoNotes")},null,8,["text"]))])]),s("div",PT,[Te.value==="downloading"?(m(),h("m3e-button",{key:0,variant:"text",size:"small",onClick:et},d(r(n)("updateCancelDownload")),1)):Te.value==="preparing"?(m(),h("m3e-button",CT,d(r(n)("updatePreparing")),1)):lt.value?(m(),h(ge,{key:2},[s("m3e-button",{variant:"text",size:"small",onClick:ie},d(r(n)("updateLater")),1),s("m3e-button",{variant:"filled",size:"small",onClick:Ae},d(r(n)("updateNow")),1)],64)):(m(),h("m3e-button",{key:3,variant:"filled",size:"small",onClick:ie},d(r(n)("updateConfirm")),1))])],40,mT)]))}}),qT=gt($T,[["__scopeId","data-v-08273cb7"]]),RT={class:"plugin-panel-container"},LT=["innerHTML"],AT=ft({__name:"PluginPanel",props:{pluginId:{},panelId:{},title:{},icon:{}},setup(e){const t=e,{t:n}=kt(),i=W(()=>rp(t.pluginId,t.panelId)||"");return(o,l)=>(m(),h("m3e-content-pane",RT,[Fe(Ia,{title:e.title,subtitle:r(n)("pluginPanelSubtitle")},null,8,["title","subtitle"]),s("div",{class:"plugin-panel-content",innerHTML:i.value},null,8,LT)]))}}),zT=gt(AT,[["__scopeId","data-v-f1318955"]]),OT={class:"status-left"},NT=["title"],DT={class:"status-text"},MT=["title","aria-expanded"],FT={key:0,class:"status-spinner"},WT={key:1,class:"material-symbols-rounded status-icon"},UT={class:"status-text"},jT=["title"],BT={class:"status-text"},HT=["title"],GT={class:"status-text"},VT=["title","onClick"],KT={key:0,class:"material-symbols-rounded status-icon"},QT={key:1,class:"status-text"},YT={class:"status-right"},JT=["title"],XT=["title","onClick"],ZT={key:0,class:"material-symbols-rounded status-icon"},e2={key:1,class:"status-text"},t2=["title"],n2={class:"status-text status-engine"},s2=["title"],i2={class:"status-text"},o2=["title","aria-expanded"],a2={class:"status-icon-wrap"},r2={key:0,class:"status-badge"},l2=["aria-label"],c2={class:"status-panel-header"},d2={class:"status-panel-title"},u2={class:"status-panel-body"},p2={class:"task-main"},m2={class:"task-line"},f2={class:"task-label"},g2={class:"task-status"},h2=["value"],v2=["aria-label"],y2={class:"status-panel-header"},b2={class:"status-panel-title"},_2=["disabled","title","aria-label"],x2={class:"status-panel-body"},w2=["disabled","title","onClick"],k2={class:"notify-content"},T2={class:"notify-text"},E2={class:"notify-time"},I2={key:0,class:"notify-action"},S2={class:"status-toast-text"},P2=ft({__name:"StatusBar",props:{engineLabel:{},hasUpdate:{type:Boolean},cursorLine:{},cursorCol:{},showCursor:{type:Boolean},pluginItems:{}},emits:["open-interpreter","navigate-to-update","open-command-palette","plugin-item-click"],setup(e,{emit:t}){const n=e,i=t,{t:o,tf:l}=kt(),p=$(null),u=$(null),f=W(()=>Sn.value.filter(me=>me.status==="running")),y=W(()=>f.value[0]??null),I=W(()=>(n.pluginItems||[]).filter(me=>me.alignment==="left")),O=W(()=>(n.pluginItems||[]).filter(me=>me.alignment!=="left")),N=W(()=>l("diagnosticsErrorsHint",{count:Qn.value.errors})),v=W(()=>l("diagnosticsWarningsHint",{count:Qn.value.warnings})),V=W(()=>{const me=y.value;if(!me)return o("statusIdle");const se=typeof me.progress=="number"?` ${me.progress}%`:"",pe=f.value.length>1?` +${f.value.length-1}`:"";return`${me.label}${se}${pe}`}),te=W(()=>o("cursorPositionText").replace("{line}",String(n.cursorLine)).replace("{col}",String(n.cursorCol))),ee=me=>me.status==="running"?o("backendTaskRunning"):me.status==="done"?o("backendTaskDone"):o("backendTaskFailed"),S=me=>{if(u.value===me){u.value=null;return}u.value=me,me==="notifications"&&or()},C=()=>{u.value=null};qe(bs,()=>{u.value==="notifications"&&or()});const w=me=>{me.action&&(rr(me),C())},T=me=>{rr(me),ir()},ae=me=>new Date(me).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"}),Z=me=>{var se;u.value&&((se=p.value)!=null&&se.contains(me.target)||C())},ce=me=>{me.key==="Escape"&&C()};let we=null;return Ut(()=>{document.addEventListener("mousedown",Z,!0),document.addEventListener("keydown",ce),we=setInterval(()=>Dd(12e3),4e3)}),dn(()=>{document.removeEventListener("mousedown",Z,!0),document.removeEventListener("keydown",ce),we!==null&&clearInterval(we)}),(me,se)=>(m(),h("footer",{ref_key:"rootEl",ref:p,class:"status-bar"},[s("div",OT,[s("button",{class:"status-item status-command",title:r(o)("commandPaletteTitle"),onClick:se[0]||(se[0]=pe=>i("open-command-palette"))},[se[10]||(se[10]=s("span",{class:"material-symbols-rounded status-icon"},"keyboard_command_key",-1)),s("span",DT,d(r(o)("commandPaletteTitle")),1)],8,NT),s("button",{class:$e(["status-item status-task",{"is-active":u.value==="tasks"}]),title:f.value.length>0?V.value:r(o)("backendTasksTitle"),"aria-expanded":u.value==="tasks",onClick:se[1]||(se[1]=pe=>S("tasks"))},[f.value.length>0?(m(),h("m3e-loading-indicator",FT)):(m(),h("span",WT,"sync")),s("span",UT,d(V.value),1)],10,MT),s("button",{class:$e(["status-item status-problems status-problems-errors",{"is-zero":r(Qn).errors===0}]),title:N.value,onClick:se[2]||(se[2]=pe=>r(Xa)())},[se[11]||(se[11]=s("span",{class:"material-symbols-rounded status-icon"},"error",-1)),s("span",BT,d(r(Qn).errors),1)],10,jT),s("button",{class:$e(["status-item status-problems status-problems-warnings",{"is-zero":r(Qn).warnings===0}]),title:v.value,onClick:se[3]||(se[3]=pe=>r(Xa)())},[se[12]||(se[12]=s("span",{class:"material-symbols-rounded status-icon"},"warning",-1)),s("span",GT,d(r(Qn).warnings),1)],10,HT),(m(!0),h(ge,null,Le(I.value,pe=>(m(),h("button",{key:pe.id,class:"status-item",title:pe.tooltip||pe.text,onClick:Be=>i("plugin-item-click",pe.id)},[pe.icon?(m(),h("span",KT,d(pe.icon),1)):H("",!0),pe.text?(m(),h("span",QT,d(pe.text),1)):H("",!0)],8,VT))),128))]),s("div",YT,[e.showCursor?(m(),h("span",{key:0,class:"status-item status-cursor",title:te.value},d(te.value),9,JT)):H("",!0),(m(!0),h(ge,null,Le(O.value,pe=>(m(),h("button",{key:pe.id,class:"status-item",title:pe.tooltip||pe.text,onClick:Be=>i("plugin-item-click",pe.id)},[pe.icon?(m(),h("span",ZT,d(pe.icon),1)):H("",!0),pe.text?(m(),h("span",e2,d(pe.text),1)):H("",!0)],8,XT))),128)),s("button",{class:"status-item",title:r(o)("interpreterSubtitle"),onClick:se[4]||(se[4]=pe=>i("open-interpreter"))},[se[13]||(se[13]=s("span",{class:"material-symbols-rounded status-icon"},"terminal",-1)),s("span",n2,d(e.engineLabel||r(o)("engineLabelDefault")),1),se[14]||(se[14]=s("span",{class:"material-symbols-rounded status-caret"},"keyboard_arrow_up",-1))],8,t2),e.hasUpdate?(m(),h("button",{key:1,class:"status-item is-update",title:r(o)("updateAvailableShort"),onClick:se[5]||(se[5]=pe=>i("navigate-to-update"))},[se[15]||(se[15]=s("span",{class:"material-symbols-rounded status-icon"},"install_desktop",-1)),s("span",i2,d(r(o)("updateAvailableShort")),1)],8,s2)):H("",!0),s("button",{class:$e(["status-item status-bell",{"is-active":u.value==="notifications"}]),title:r(o)("notificationSectionTitle"),"aria-expanded":u.value==="notifications",onClick:se[6]||(se[6]=pe=>S("notifications"))},[s("span",a2,[se[16]||(se[16]=s("span",{class:"material-symbols-rounded status-icon"},"notifications",-1)),r(bs)>0?(m(),h("span",r2,d(r(bs)>99?"99+":r(bs)),1)):H("",!0)])],10,o2)]),Fe(Es,{name:"panel-pop"},{default:rn(()=>[u.value==="tasks"?(m(),h("section",{key:0,class:"status-panel status-panel-left",role:"region","aria-label":r(o)("backendTasksTitle")},[s("m3e-list-item",c2,[se[17]||(se[17]=s("span",{slot:"leading",class:"material-symbols-rounded"},"sync",-1)),s("span",d2,d(r(o)("backendTasksTitle")),1)]),se[18]||(se[18]=s("m3e-divider",null,null,-1)),s("div",u2,[r(Sn).length===0?(m(),ot(cn,{key:0,icon:"task_alt",text:r(o)("backendTasksEmpty")},null,8,["text"])):H("",!0),(m(!0),h(ge,null,Le(r(Sn),pe=>(m(),h("div",{key:`task-${pe.id}`,class:"task-row"},[s("span",{class:$e(["task-dot",`is-${pe.status}`])},null,2),s("div",p2,[s("div",m2,[s("span",f2,d(pe.label),1),s("span",g2,d(pe.status==="running"&&typeof pe.progress=="number"?`${pe.progress}%`:ee(pe)),1)]),pe.status==="running"&&typeof pe.progress=="number"?(m(),h("m3e-linear-progress-indicator",{key:0,class:"task-progress",value:pe.progress},null,8,h2)):H("",!0)])]))),128))])],8,l2)):H("",!0)]),_:1}),Fe(Es,{name:"panel-pop"},{default:rn(()=>[u.value==="notifications"?(m(),h("section",{key:0,class:"status-panel status-panel-right",role:"region","aria-label":r(o)("notificationSectionTitle")},[s("m3e-list-item",y2,[se[20]||(se[20]=s("span",{slot:"leading",class:"material-symbols-rounded"},"notifications",-1)),s("span",b2,d(r(o)("notificationSectionTitle")),1),s("button",{slot:"trailing",class:"panel-clear-btn",disabled:r(zn).length===0,title:r(o)("clearNotifications"),"aria-label":r(o)("clearNotifications"),onClick:se[7]||(se[7]=(...pe)=>r(ar)&&r(ar)(...pe))},[...se[19]||(se[19]=[s("span",{class:"material-symbols-rounded"},"delete_sweep",-1)])],8,_2)]),se[22]||(se[22]=s("m3e-divider",null,null,-1)),s("div",x2,[r(zn).length===0?(m(),ot(cn,{key:0,icon:"notifications_off",text:r(o)("notificationsEmpty")},null,8,["text"])):H("",!0),(m(!0),h(ge,null,Le(r(zn).slice(0,20),pe=>(m(),h("button",{key:`notif-${pe.id}`,class:$e(["notify-row",{"has-action":pe.action}]),disabled:!pe.action,title:pe.message,onClick:Be=>w(pe)},[se[21]||(se[21]=s("span",{class:"material-symbols-rounded notify-icon"},"notifications",-1)),s("span",k2,[s("span",T2,d(pe.message),1),s("span",E2,d(ae(pe.timestamp)),1)]),pe.action?(m(),h("span",I2,d(pe.action),1)):H("",!0)],10,w2))),128))])],8,v2)):H("",!0)]),_:1}),Fe(Es,{name:"toast-fade"},{default:rn(()=>[r(Ln)?(m(),h("div",{key:0,class:"status-toast",role:"status",onClick:se[9]||(se[9]=pe=>r(ir)())},[s("span",S2,d(r(Ln).message),1),r(Ln).action?(m(),h("button",{key:0,class:"status-toast-action",onClick:se[8]||(se[8]=it(pe=>T(r(Ln)),["stop"]))},d(r(Ln).action),1)):H("",!0)])):H("",!0)]),_:1})],512))}}),C2=gt(P2,[["__scopeId","data-v-2ec78370"]]),$2=["open","inert"],q2={slot:"header",class:"palette-title"},R2={class:"palette-body"},L2={class:"palette-search"},A2=["placeholder"],z2={class:"palette-list-inner"},O2=["data-palette-index","onMouseenter","onClick"],N2={slot:"leading",class:"material-symbols-rounded palette-item-icon"},D2={class:"palette-item-title"},M2={slot:"supporting-text",class:"palette-item-sub"},F2={slot:"trailing",class:"palette-item-trailing"},W2={variant:"outlined",class:"palette-item-group"},U2={key:0,variant:"outlined",class:"palette-item-key"},j2={class:"palette-footer"},B2=ft({__name:"CommandPalette",props:{open:{type:Boolean},commands:{}},emits:["close"],setup(e,{emit:t}){const n=e,i=t,{t:o}=kt(),l=$(""),p=$(0),u=$(null),f=$(null),y=W(()=>{const V=l.value.trim().toLowerCase();return V?n.commands.filter(ee=>ee.title.toLowerCase().includes(V)||ee.group.toLowerCase().includes(V)||(ee.subtitle||"").toLowerCase().includes(V)):n.commands});qe(()=>n.open,async V=>{V&&(l.value="",p.value=0,await ut(),requestAnimationFrame(()=>requestAnimationFrame(()=>{var te;return(te=u.value)==null?void 0:te.focus()})))}),qe(y,()=>{p.value>=y.value.length&&(p.value=Math.max(0,y.value.length-1))});const I=()=>{ut(()=>{var te;const V=(te=f.value)==null?void 0:te.querySelector(`[data-palette-index="${p.value}"]`);V==null||V.scrollIntoView({block:"nearest"})})},O=V=>{y.value.length!==0&&(p.value=(p.value+V+y.value.length)%y.value.length,I())},N=V=>{V&&(i("close"),V.run())},v=V=>{V.key==="ArrowDown"?(V.preventDefault(),O(1)):V.key==="ArrowUp"?(V.preventDefault(),O(-1)):V.key==="Enter"?(V.preventDefault(),N(y.value[p.value])):V.key==="Escape"&&(V.preventDefault(),i("close"))};return(V,te)=>(m(),ot(Zs,{to:"body"},[s("m3e-bottom-sheet",{class:"palette-sheet",open:e.open,inert:!e.open,modal:"",hideable:"",detents:"fit full",detent:"0",onClosed:te[1]||(te[1]=ee=>i("close"))},[s("span",q2,d(r(o)("commandPaletteTitle")),1),s("div",R2,[s("div",L2,[te[2]||(te[2]=s("span",{class:"material-symbols-rounded palette-search-icon"},"search",-1)),$t(s("input",{ref_key:"inputRef",ref:u,"onUpdate:modelValue":te[0]||(te[0]=ee=>l.value=ee),class:"palette-input",placeholder:r(o)("commandPalettePlaceholder"),onKeydown:v},null,40,A2),[[Jt,l.value]]),te[3]||(te[3]=s("kbd",{class:"palette-kbd"},"Esc",-1))]),s("div",{ref_key:"listRef",ref:f,class:"palette-list"},[s("m3e-list",z2,[(m(!0),h(ge,null,Le(y.value,(ee,S)=>(m(),h("m3e-list-item-button",{key:ee.id,class:$e(["palette-item",{"is-selected":S===p.value}]),"data-palette-index":S,onMouseenter:C=>p.value=S,onClick:C=>N(ee)},[s("span",N2,d(ee.icon||"chevron_right"),1),s("span",D2,d(ee.title),1),s("span",M2,d(ee.subtitle||ee.group),1),s("span",F2,[s("m3e-chip",W2,d(ee.group),1),ee.keybinding?(m(),h("m3e-chip",U2,d(ee.keybinding),1)):H("",!0)])],42,O2))),128))]),y.value.length===0?(m(),ot(cn,{key:0,icon:"search_off",text:r(o)("commandPaletteEmpty")},null,8,["text"])):H("",!0)],512),s("footer",j2,[s("span",null,[te[4]||(te[4]=s("kbd",{class:"palette-kbd"},"↑",-1)),te[5]||(te[5]=s("kbd",{class:"palette-kbd"},"↓",-1)),he(" "+d(r(o)("commandPaletteNavigate")),1)]),s("span",null,[te[6]||(te[6]=s("kbd",{class:"palette-kbd"},"Enter",-1)),he(" "+d(r(o)("commandPaletteRun")),1)])])])],40,$2)]))}}),H2=gt(B2,[["__scopeId","data-v-1c54318f"]]);function G2(e,t){const n=t.toLowerCase().split("+").map(p=>p.trim()).filter(Boolean);if(n.length===0)return!1;const i=n[n.length-1],o=new Set(n.slice(0,-1).map(p=>p==="control"?"ctrl":p==="cmd"||p==="command"?"meta":p));if(e.ctrlKey!==o.has("ctrl")||e.altKey!==o.has("alt")||e.shiftKey!==o.has("shift")||e.metaKey!==o.has("meta"))return!1;const l=e.key.toLowerCase();return i==="space"?e.code==="Space":i==="escape"||i==="esc"?l==="escape":i==="enter"||i==="return"?l==="enter":i==="tab"?l==="tab":(i.startsWith("f")&&/^f\d{1,2}$/.test(i),l===i)}const V2={key:0,class:"m3-loading-modal-overlay",role:"dialog","aria-modal":"true"},K2={class:"m3-loading-content"},Q2={key:0,class:"m3-loading-status"},Y2=ft({__name:"loadingModal",props:{show:{type:Boolean},status:{}},setup(e){return(t,n)=>(m(),ot(Es,{name:"fade"},{default:rn(()=>[e.show?(m(),h("div",V2,[s("div",K2,[n[0]||(n[0]=s("m3e-loading-indicator",{variant:"contained"},null,-1)),e.status?(m(),h("p",Q2,d(e.status),1)):H("",!0)])])):H("",!0)]),_:1}))}}),J2=gt(Y2,[["__scopeId","data-v-72cdad43"]]),X2="modulepreload",Z2=function(e){return"/Python-You/"+e},Mr={},Zn=function(t,n,i){let o=Promise.resolve();if(n&&n.length>0){let p=function(y){return Promise.all(y.map(I=>Promise.resolve(I).then(O=>({status:"fulfilled",value:O}),O=>({status:"rejected",reason:O}))))};document.getElementsByTagName("link");const u=document.querySelector("meta[property=csp-nonce]"),f=(u==null?void 0:u.nonce)||(u==null?void 0:u.getAttribute("nonce"));o=p(n.map(y=>{if(y=Z2(y),y in Mr)return;Mr[y]=!0;const I=y.endsWith(".css"),O=I?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${y}"]${O}`))return;const N=document.createElement("link");if(N.rel=I?"stylesheet":X2,I||(N.as="script"),N.crossOrigin="",N.href=y,f&&N.setAttribute("nonce",f),document.head.appendChild(N),I)return new Promise((v,V)=>{N.addEventListener("load",v),N.addEventListener("error",()=>V(new Error(`Unable to preload CSS for ${y}`)))})}))}function l(p){const u=new Event("vite:preloadError",{cancelable:!0});if(u.payload=p,window.dispatchEvent(u),!u.defaultPrevented)throw p}return o.then(p=>{for(const u of p||[])u.status==="rejected"&&l(u.reason);return t().catch(l)})};async function Fr(){if(typeof window<"u"&&window.__TAURI__)try{const e=window.__TAURI__.window;if(e!=null&&e.getCurrentWindow){await e.getCurrentWindow().minimize();return}else if(e!=null&&e.appWindow){await e.appWindow.minimize();return}}catch(e){console.error("Tauri minimize error:",e)}try{const e=await Zn(()=>import("./window-CsVqRj6z.js").then(n=>n.w),[]),t=e.getCurrentWindow?e.getCurrentWindow():e.appWindow;if(t!=null&&t.minimize){await t.minimize();return}}catch{}console.log("Window minimize triggered (Web fallback)")}async function eE(){if(typeof window<"u"&&window.__TAURI__)try{const e=window.__TAURI__.window,t=e!=null&&e.getCurrentWindow?e.getCurrentWindow():e==null?void 0:e.appWindow;if(t){t.toggleMaximize?await t.toggleMaximize():t.isMaximized&&(await t.isMaximized()?await t.unmaximize():await t.maximize());return}}catch(e){console.error("Tauri maximize error:",e)}try{const e=await Zn(()=>import("./window-CsVqRj6z.js").then(n=>n.w),[]),t=e.getCurrentWindow?e.getCurrentWindow():e.appWindow;if(t){if(t.toggleMaximize){await t.toggleMaximize();return}else if(t.isMaximized){await t.isMaximized()?await t.unmaximize():await t.maximize();return}}}catch{}document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.documentElement.requestFullscreen().catch(()=>{})}async function Hl(){if(typeof document<"u"&&document.fullscreenElement)return!0;if(typeof window<"u"&&window.__TAURI__)try{const e=window.__TAURI__.window,t=e!=null&&e.getCurrentWindow?e.getCurrentWindow():e==null?void 0:e.appWindow;if(t!=null&&t.isMaximized)return await t.isMaximized()}catch(e){console.error("Tauri isMaximized error:",e)}try{const e=await Zn(()=>import("./window-CsVqRj6z.js").then(n=>n.w),[]),t=e.getCurrentWindow?e.getCurrentWindow():e.appWindow;if(t!=null&&t.isMaximized)return await t.isMaximized()}catch{}return!1}async function tE(e){const t=()=>{Hl().then(e)};if(typeof window<"u"&&window.__TAURI__)try{const i=window.__TAURI__.window,o=i!=null&&i.getCurrentWindow?i.getCurrentWindow():i==null?void 0:i.appWindow;if(typeof(o==null?void 0:o.onResized)=="function"){const l=await o.onResized(t);return typeof l=="function"?l:()=>{}}if(typeof(o==null?void 0:o.listen)=="function"){const l=await o.listen("tauri://resize",t);return typeof l=="function"?l:()=>{}}}catch(i){console.error("Tauri window resize listener error:",i)}try{const i=await Zn(()=>import("./window-CsVqRj6z.js").then(l=>l.w),[]),o=i.getCurrentWindow?i.getCurrentWindow():i.appWindow;if(typeof(o==null?void 0:o.onResized)=="function"){const l=await o.onResized(t);return typeof l=="function"?l:()=>{}}}catch{}const n=()=>t();return window.addEventListener("resize",n),document.addEventListener("fullscreenchange",n),()=>{window.removeEventListener("resize",n),document.removeEventListener("fullscreenchange",n)}}async function Wr(){if(typeof window<"u"&&window.__TAURI__)try{const e=window.__TAURI__.window,t=e!=null&&e.getCurrentWindow?e.getCurrentWindow():e==null?void 0:e.appWindow;if(t!=null&&t.close){await t.close();return}}catch(e){console.error("Tauri close error:",e)}try{const e=await Zn(()=>import("./window-CsVqRj6z.js").then(n=>n.w),[]),t=e.getCurrentWindow?e.getCurrentWindow():e.appWindow;if(t!=null&&t.close){await t.close();return}}catch{}console.log("Window close triggered (Web fallback)")}const nE=["disabled"],sE={class:"ctx-item"},iE={for:"tabSplitMenu"},oE={key:2},aE=["onClick"],rE={slot:"icon",class:"material-symbols-rounded"},lE={id:"tabSplitMenu",class:"context-menu context-submenu"},cE=ft({__name:"ContextMenu",props:{visible:{type:Boolean},x:{},y:{},type:{},targetItem:{},tabTarget:{},tabGroupId:{},formatDisabled:{type:Boolean},pluginItems:{},webMode:{type:Boolean}},emits:["close","copy","cut","paste","find","replace","format","command-palette","new-file","new-folder","rename","reveal-in-explorer","delete","run","tab-save","tab-close","tab-detach","tab-split","group-detach","group-split","group-close","plugin-action"],setup(e,{emit:t}){const n=e,i=t,{t:o}=kt(),l=$(null),p=$(null),u=$({left:0,top:0}),f=async()=>{u.value={left:n.x,top:n.y},await ut();const N=l.value;N!=null&&N.show&&p.value&&await N.show(p.value)};qe(()=>n.visible,N=>{N&&f()},{immediate:!0});const y=N=>{N.newState==="closed"&&i("close")},I=N=>{N==="copy"?i("copy"):N==="cut"?i("cut"):N==="paste"?i("paste"):N==="find"?i("find"):N==="replace"?i("replace"):N==="format"?i("format"):N==="command-palette"?i("command-palette"):N==="new-file"?i("new-file"):N==="new-folder"?i("new-folder"):N==="tab-save"?i("tab-save"):N==="tab-close"?i("tab-close"):N==="tab-detach"?i("tab-detach"):N==="tab-split-horizontal"?i("tab-split","horizontal"):N==="tab-split-vertical"?i("tab-split","vertical"):N==="group-detach"?i("group-detach"):N==="group-split-horizontal"?i("group-split","horizontal"):N==="group-split-vertical"?i("group-split","vertical"):N==="group-close"?i("group-close"):N==="rename"&&n.targetItem?i("rename",n.targetItem):N==="reveal-in-explorer"&&n.targetItem?i("reveal-in-explorer",n.targetItem):N==="delete"&&n.targetItem?i("delete",n.targetItem):N==="run"&&n.targetItem&&i("run",n.targetItem),i("close")},O=N=>{i("plugin-action",N),i("close")};return(N,v)=>(m(),ot(Zs,{to:"body"},[e.visible?(m(),h("div",{key:0,ref_key:"anchorRef",ref:p,class:"context-menu-anchor",style:Yt({left:u.value.left+"px",top:u.value.top+"px"})},null,4)):H("",!0),s("m3e-menu",{ref_key:"menuRef",ref:l,class:"context-menu","position-x":"after","position-y":"below",onToggle:y},[e.type==="terminal"?(m(),h("m3e-menu-item",{key:0,class:"ctx-item",onClick:v[0]||(v[0]=V=>I("copy"))},[v[28]||(v[28]=s("span",{slot:"icon",class:"material-symbols-rounded"},"content_copy",-1)),s("span",null,d(r(o)("copyTerminalInfo")),1)])):e.type==="tutorial"?(m(),h("m3e-menu-item",{key:1,class:"ctx-item",onClick:v[1]||(v[1]=V=>I("copy"))},[v[29]||(v[29]=s("span",{slot:"icon",class:"material-symbols-rounded"},"content_copy",-1)),s("span",null,d(r(o)("copy")),1)])):e.type==="editor"?(m(),h(ge,{key:2},[s("m3e-menu-item",{class:"ctx-item",disabled:e.formatDisabled,onClick:v[2]||(v[2]=V=>I("format"))},[v[30]||(v[30]=s("span",{slot:"icon",class:"material-symbols-rounded"},"bolt_boost",-1)),s("span",null,d(r(o)("formatDoc")),1)],8,nE),v[37]||(v[37]=s("m3e-divider",null,null,-1)),s("m3e-menu-item",{class:"ctx-item",onClick:v[3]||(v[3]=V=>I("cut"))},[v[31]||(v[31]=s("span",{slot:"icon",class:"material-symbols-rounded"},"content_cut",-1)),s("span",null,d(r(o)("cut")),1)]),s("m3e-menu-item",{class:"ctx-item",onClick:v[4]||(v[4]=V=>I("copy"))},[v[32]||(v[32]=s("span",{slot:"icon",class:"material-symbols-rounded"},"content_copy",-1)),s("span",null,d(r(o)("copy")),1)]),s("m3e-menu-item",{class:"ctx-item",onClick:v[5]||(v[5]=V=>I("paste"))},[v[33]||(v[33]=s("span",{slot:"icon",class:"material-symbols-rounded"},"content_paste",-1)),s("span",null,d(r(o)("paste")),1)]),v[38]||(v[38]=s("m3e-divider",null,null,-1)),s("m3e-menu-item",{class:"ctx-item",onClick:v[6]||(v[6]=V=>I("find"))},[v[34]||(v[34]=s("span",{slot:"icon",class:"material-symbols-rounded"},"search",-1)),s("span",null,d(r(o)("find")),1)]),s("m3e-menu-item",{class:"ctx-item",onClick:v[7]||(v[7]=V=>I("replace"))},[v[35]||(v[35]=s("span",{slot:"icon",class:"material-symbols-rounded"},"find_replace",-1)),s("span",null,d(r(o)("replace")),1)]),v[39]||(v[39]=s("m3e-divider",null,null,-1)),s("m3e-menu-item",{class:"ctx-item",onClick:v[8]||(v[8]=V=>I("command-palette"))},[v[36]||(v[36]=s("span",{slot:"icon",class:"material-symbols-rounded"},"keyboard_command_key",-1)),s("span",null,d(r(o)("commandPaletteTitle")),1)])],64)):e.type==="tabbar"&&e.tabGroupId?(m(),h(ge,{key:3},[e.webMode?H("",!0):(m(),h(ge,{key:0},[s("m3e-menu-item",{class:"ctx-item",onClick:v[9]||(v[9]=V=>I("group-detach"))},[v[40]||(v[40]=s("span",{slot:"icon",class:"material-symbols-rounded"},"open_in_new",-1)),s("span",null,d(r(o)("detachGroup")),1)]),v[41]||(v[41]=s("m3e-divider",null,null,-1))],64)),s("m3e-menu-item",{class:"ctx-item",onClick:v[10]||(v[10]=V=>I("group-split-horizontal"))},[v[42]||(v[42]=s("span",{slot:"icon",class:"material-symbols-rounded"},"splitscreen_right",-1)),s("span",null,d(r(o)("splitEditorRight")),1)]),s("m3e-menu-item",{class:"ctx-item",onClick:v[11]||(v[11]=V=>I("group-split-vertical"))},[v[43]||(v[43]=s("span",{slot:"icon",class:"material-symbols-rounded"},"splitscreen_bottom",-1)),s("span",null,d(r(o)("splitEditorDown")),1)]),v[45]||(v[45]=s("m3e-divider",null,null,-1)),s("m3e-menu-item",{class:"ctx-item",onClick:v[12]||(v[12]=V=>I("group-close"))},[v[44]||(v[44]=s("span",{slot:"icon",class:"material-symbols-rounded"},"close",-1)),s("span",null,d(r(o)("closeEditorGroup")),1)])],64)):e.type==="tab"&&e.tabTarget?(m(),h(ge,{key:4},[e.tabTarget.isDirty?(m(),h("m3e-menu-item",{key:0,class:"ctx-item",onClick:v[13]||(v[13]=V=>I("tab-save"))},[v[46]||(v[46]=s("span",{slot:"icon",class:"material-symbols-rounded"},"save",-1)),s("span",null,d(r(o)("save")),1)])):H("",!0),s("m3e-menu-item",{class:"ctx-item",onClick:v[14]||(v[14]=V=>I("tab-close"))},[v[47]||(v[47]=s("span",{slot:"icon",class:"material-symbols-rounded"},"close",-1)),s("span",null,d(r(o)("close")),1)]),v[55]||(v[55]=s("m3e-divider",null,null,-1)),s("m3e-menu-item",sE,[v[48]||(v[48]=s("span",{slot:"icon",class:"material-symbols-rounded"},"splitscreen_right",-1)),s("m3e-menu-trigger",iE,d(r(o)("split")),1)]),e.webMode?H("",!0):(m(),h("m3e-menu-item",{key:1,class:"ctx-item",onClick:v[15]||(v[15]=V=>I("tab-detach"))},[v[49]||(v[49]=s("span",{slot:"icon",class:"material-symbols-rounded"},"open_in_new",-1)),s("span",null,d(r(o)("detachGroup")),1)])),e.webMode?H("",!0):(m(),h("m3e-divider",oE)),e.webMode?H("",!0):(m(),h("m3e-menu-item",{key:3,class:"ctx-item",onClick:v[16]||(v[16]=V=>I("reveal-in-explorer"))},[v[50]||(v[50]=s("span",{slot:"icon",class:"material-symbols-rounded"},"folder_open",-1)),s("span",null,d(r(o)("openInExplorer")),1)])),s("m3e-menu-item",{class:"ctx-item",onClick:v[17]||(v[17]=V=>I("rename"))},[v[51]||(v[51]=s("span",{slot:"icon",class:"material-symbols-rounded"},"edit",-1)),s("span",null,d(r(o)("rename")),1)]),s("m3e-menu-item",{class:"ctx-item delete-item",onClick:v[18]||(v[18]=V=>I("delete"))},[v[52]||(v[52]=s("span",{slot:"icon",class:"material-symbols-rounded"},"delete",-1)),s("span",null,d(r(o)("delete")),1)]),e.tabTarget.isPython?(m(),h(ge,{key:4},[v[54]||(v[54]=s("m3e-divider",null,null,-1)),s("m3e-menu-item",{class:"ctx-item run-item",onClick:v[19]||(v[19]=V=>I("run"))},[v[53]||(v[53]=s("span",{slot:"icon",class:"material-symbols-rounded"},"play_arrow",-1)),s("span",null,d(r(o)("run")),1)])],64)):H("",!0)],64)):e.type==="filetree"?(m(),h(ge,{key:5},[e.targetItem?(m(),h(ge,{key:0},[!e.targetItem.isFolder&&e.targetItem.name.endsWith(".py")?(m(),h("m3e-menu-item",{key:0,class:"ctx-item run-item",onClick:v[20]||(v[20]=V=>I("run"))},[v[56]||(v[56]=s("span",{slot:"icon",class:"material-symbols-rounded"},"play_arrow",-1)),s("span",null,d(r(o)("run")),1)])):H("",!0),s("m3e-menu-item",{class:"ctx-item",onClick:v[21]||(v[21]=V=>I("rename"))},[v[57]||(v[57]=s("span",{slot:"icon",class:"material-symbols-rounded"},"edit",-1)),s("span",null,d(r(o)("rename")),1)]),e.webMode?H("",!0):(m(),h("m3e-menu-item",{key:1,class:"ctx-item",onClick:v[22]||(v[22]=V=>I("reveal-in-explorer"))},[v[58]||(v[58]=s("span",{slot:"icon",class:"material-symbols-rounded"},"folder_open",-1)),s("span",null,d(r(o)("openInExplorer")),1)])),s("m3e-menu-item",{class:"ctx-item delete-item",onClick:v[23]||(v[23]=V=>I("delete"))},[v[59]||(v[59]=s("span",{slot:"icon",class:"material-symbols-rounded"},"delete",-1)),s("span",null,d(r(o)("delete")),1)]),v[60]||(v[60]=s("m3e-divider",null,null,-1))],64)):H("",!0),s("m3e-menu-item",{class:"ctx-item",onClick:v[24]||(v[24]=V=>I("new-file"))},[v[61]||(v[61]=s("span",{slot:"icon",class:"material-symbols-rounded"},"note_add",-1)),s("span",null,d(r(o)("newFile")),1)]),s("m3e-menu-item",{class:"ctx-item",onClick:v[25]||(v[25]=V=>I("new-folder"))},[v[62]||(v[62]=s("span",{slot:"icon",class:"material-symbols-rounded"},"create_new_folder",-1)),s("span",null,d(r(o)("newFolder")),1)])],64)):H("",!0),e.pluginItems&&e.pluginItems.length>0?(m(),h(ge,{key:6},[v[63]||(v[63]=s("m3e-divider",null,null,-1)),(m(!0),h(ge,null,Le(e.pluginItems,V=>(m(),h("m3e-menu-item",{key:V.id,class:"ctx-item",onClick:te=>O(V.id)},[s("span",rE,d(V.icon||"extension"),1),s("span",null,d(V.title),1)],8,aE))),128))],64)):H("",!0)],544),s("m3e-menu",lE,[s("m3e-menu-item",{class:"ctx-item",onClick:v[26]||(v[26]=V=>I("tab-split-horizontal"))},[v[64]||(v[64]=s("span",{slot:"icon",class:"material-symbols-rounded"},"splitscreen_right",-1)),s("span",null,d(r(o)("splitEditorRight")),1)]),s("m3e-menu-item",{class:"ctx-item",onClick:v[27]||(v[27]=V=>I("tab-split-vertical"))},[v[65]||(v[65]=s("span",{slot:"icon",class:"material-symbols-rounded"},"splitscreen_bottom",-1)),s("span",null,d(r(o)("splitEditorDown")),1)])])]))}}),dE=gt(cE,[["__scopeId","data-v-5588b168"]]),uE=5e3;class pE{constructor(t){Ue(this,"timer",null);Ue(this,"snapshot",new Map);Ue(this,"ticking",!1);Ue(this,"primed",!1);Ue(this,"onChange");this.onChange=t}async prime(){try{const t=await _e.scanWorkspace();this.snapshot=new Map(t.map(n=>[n.path,n])),this.primed=!0}catch{}}async checkNow(){if(!this.primed){await this.prime();return}await this.tick(!0)}start(){this.stop(),this.timer=setInterval(()=>void this.tick(),uE)}stop(){this.timer!==null&&clearInterval(this.timer),this.timer=null}async tick(t=!1){if(!(this.ticking||!t&&document.visibilityState!=="visible")){this.ticking=!0;try{const n=await _e.scanWorkspace(),i=new Map(n.map(l=>[l.path,l])),o={added:[],removed:[],modified:[]};for(const[l,p]of i){const u=this.snapshot.get(l);u?!p.isFolder&&(u.mtime!==p.mtime||u.size!==p.size)&&o.modified.push(l):o.added.push(p)}for(const l of this.snapshot.keys())i.has(l)||o.removed.push(l);this.snapshot=i,(o.added.length||o.removed.length||o.modified.length)&&this.onChange(o)}catch{}finally{this.ticking=!1}}}}const mE="python-you-editor-windows",ha="__python_you_editor_window_bus__",Gl="python-you:editor-window";let An=null;if(typeof BroadcastChannel<"u")try{An=new BroadcastChannel(mE)}catch{An=null}async function po(e){let t;try{t=JSON.parse(JSON.stringify(e))}catch{t=e}if(_e.available())try{const{emit:n}=await Zn(async()=>{const{emit:i}=await Promise.resolve().then(()=>Xr);return{emit:i}},void 0);await n(Gl,t);return}catch{}if(An){An.postMessage(t);return}try{const n=`${Date.now()}-${Math.random().toString(36).slice(2)}`;window.localStorage.setItem(ha,JSON.stringify({...t,nonce:n})),window.localStorage.removeItem(ha)}catch{}}async function fE(e){if(_e.available())try{const{listen:n}=await Zn(async()=>{const{listen:i}=await Promise.resolve().then(()=>Xr);return{listen:i}},void 0);return await n(Gl,i=>e(i.payload))}catch{}if(An){const n=i=>e(i.data);return An.addEventListener("message",n),()=>An==null?void 0:An.removeEventListener("message",n)}const t=n=>{if(!(n.key!==ha||!n.newValue))try{const i=JSON.parse(n.newValue);e(i)}catch{}};return window.addEventListener("storage",t),()=>window.removeEventListener("storage",t)}const gE=e=>`index.html?detachedGroup=${encodeURIComponent(e)}`;function hE(e,t){const n=`${window.location.pathname}?detachedGroup=${encodeURIComponent(e)}`;return!!window.open(n,`editor-${e}`,`popup,width=1000,height=720,title=${encodeURIComponent(t)}`)}async function vE(e,t){if(_e.available())try{const{WebviewWindow:n}=await Zn(async()=>{const{WebviewWindow:l}=await import("./webviewWindow-BJ3Pc18b.js");return{WebviewWindow:l}},__vite__mapDeps([0,1,2,3,4,5,6])),i=`editor-${e}-${Date.now().toString(36)}`,o=new n(i,{url:gE(e),title:t,width:1e3,height:720,minWidth:480,minHeight:360,center:!0,decorations:!1,transparent:!0});return await new Promise((l,p)=>{const u=o.once("tauri://created",()=>l()),f=o.once("tauri://error",y=>p(y))}),!0}catch(n){console.error("Failed to create detached editor window:",n)}return hE(e,t)}const Ur="python_you_session";function yE(e){const t=$([]),n=$(null),i=$({}),o=$({isOpen:!1,tabId:null,tabName:"",groupId:null}),l=$(null),p=$([{id:"group-1",tabIds:[],activeTabId:null}]),u=$({type:"leaf",groupId:"group-1"}),f=$("group-1");let y=2,I=1;const O=W(()=>t.value.find(E=>E.id===n.value)||null),N=W(()=>p.value.find(E=>E.id===f.value)||p.value[0]||null),v=E=>p.value.find(M=>M.tabIds.includes(E))||null,V=()=>`group-${y++}`,te=(E,M,j)=>{const de=p.value.find(Ee=>Ee.id===M)||p.value[0];if(de){if(!de.tabIds.includes(E)){const Ee=j===void 0?de.tabIds.length:Math.max(0,Math.min(j,de.tabIds.length));de.tabIds.splice(Ee,0,E)}de.activeTabId=E,f.value=de.id,n.value=E}},ee=(E,M)=>{const j=p.value.find(de=>de.id===M);j&&(j.tabIds.includes(E)||j.tabIds.push(E),j.activeTabId=E,f.value=j.id,n.value=E)},S=E=>{const M=p.value.find(j=>j.id===E);M&&(f.value=M.id,n.value=M.activeTabId)},C=(E,M)=>{E.activeTabId=E.tabIds.length>0?E.tabIds[Math.max(0,Math.min(M,E.tabIds.length-1))]:null},w=E=>E.type==="leaf"?[E.groupId]:[...w(E.first),...w(E.second)],T=(E,M,j)=>E.type==="leaf"?E.groupId===M?j:E:{...E,first:T(E.first,M,j),second:T(E.second,M,j)},ae=(E,M,j)=>E.type==="leaf"?E:E.id===M?j:{...E,first:ae(E.first,M,j),second:ae(E.second,M,j)},Z=(E,M)=>E.type==="leaf"?null:E.id===M?E:Z(E.first,M)||Z(E.second,M),ce=(E,M)=>E.type==="leaf"?null:E.first.type==="leaf"&&E.first.groupId===M?{parent:E,side:"first"}:E.second.type==="leaf"&&E.second.groupId===M?{parent:E,side:"second"}:ce(E.first,M)||ce(E.second,M),we=(E,M)=>E.length===M.length&&E.every((j,de)=>j===M[de]),me=(E,M)=>we(w(E),M)?E:E.type==="leaf"?null:me(E.first,M)||me(E.second,M),se=(E,M)=>E.type==="leaf"?E.groupId===M?E:null:se(E.first,M)||se(E.second,M),pe=(E,M,j)=>we(w(E),M)?j:E.type==="leaf"?E:{...E,first:pe(E.first,M,j),second:pe(E.second,M,j)},Be=E=>{const M=ce(u.value,E);if(!M)return null;const j=M.side==="first"?M.parent.second:M.parent.first,de={groupId:E,siblingLeafIds:w(j),orientation:M.parent.orientation,ratio:M.parent.ratio,position:M.side==="first"?"before":"after"};return u.value=ae(u.value,M.parent.id,j),de},We=E=>{if(se(u.value,E.groupId))return;const M={type:"leaf",groupId:E.groupId};let j=me(u.value,E.siblingLeafIds);if(!j&&E.siblingLeafIds.length>0&&(j=se(u.value,E.siblingLeafIds[0])),!j){const Ge={type:"split",id:`split-${I++}`,orientation:E.orientation,ratio:50,first:u.value,second:M};u.value=Ge;return}const de=w(j),Ee={type:"split",id:`split-${I++}`,orientation:E.orientation,ratio:E.ratio,first:E.position==="before"?M:j,second:E.position==="before"?j:M};u.value=pe(u.value,de,Ee)},Je=(E,M)=>{if(E.type==="leaf")return E.groupId===M?null:E;const j=Je(E.first,M),de=Je(E.second,M);return j?de?{...E,first:j,second:de}:j:de},Ke=(E,M,j)=>E.type==="leaf"?E:E.id===M?{...E,ratio:Math.max(0,Math.min(100,j))}:{...E,first:Ke(E.first,M,j),second:Ke(E.second,M,j)},Te=()=>{let E={type:"leaf",groupId:p.value[0].id};for(let M=1;M<p.value.length;M++)E={type:"split",id:`split-${I++}`,orientation:"horizontal",ratio:50,first:E,second:{type:"leaf",groupId:p.value[M].id}};return E},X=E=>{if(p.value.length<=1)return;const M=p.value.findIndex(Ge=>Ge.id===E);if(M===-1)return;const j=p.value[M],de=p.value[M-1]||p.value[M+1];if(de){for(const Ge of j.tabIds)!p.value.some(Qe=>Qe.id!==E&&Qe.tabIds.includes(Ge))&&!de.tabIds.includes(Ge)&&de.tabIds.push(Ge);de.activeTabId||(de.activeTabId=de.tabIds[0]??null)}p.value=p.value.filter(Ge=>Ge.id!==E);const Ee=Je(u.value,E);if(Ee&&(u.value=Ee),f.value===E){const Ge=de||p.value[0];f.value=Ge.id,n.value=Ge.activeTabId}},G=()=>{if(p.value.length<=1)return;let E=0;for(;p.value.length>1&&E++<20;){const M=p.value.find(j=>j.tabIds.length===0);if(!M)break;X(M.id)}},Q=()=>{var E;try{const M=j=>{var de;return((de=t.value.find(Ee=>Ee.id===j))==null?void 0:de.path)||""};Re.setItem(Ur,JSON.stringify({version:2,tabs:t.value.map(j=>j.path),active:((E=O.value)==null?void 0:E.path)||null,cursors:i.value,groups:p.value.map(j=>({id:j.id,tabs:j.tabIds.map(M).filter(Boolean),active:j.activeTabId&&M(j.activeTabId)||null})),layout:u.value,activeGroupId:f.value}))}catch{}},le=E=>{E!=null&&E.path&&(i.value[E.path]={line:E.line,col:E.col},Q())},z=()=>{y=p.value.reduce((M,j)=>{const de=Number(j.id.split("-").pop());return Number.isFinite(de)?Math.max(M,de):M},1)+1},B=(E,M)=>{if(E.type==="leaf")return M.has(E.groupId)?E:null;const j=B(E.first,M),de=B(E.second,M);return j?de?{...E,first:j,second:de}:j:de},oe=async()=>{var E;try{const M=Re.getItem(Ur);if(!M)return;const j=JSON.parse(M);if(j.cursors&&(i.value=j.cursors),p.value=[{id:"group-1",tabIds:[],activeTabId:null}],u.value={type:"leaf",groupId:"group-1"},f.value="group-1",n.value=null,Array.isArray(j.tabs)&&j.tabs.length>0){const de=e.getWorkspaceRoot(),Ee=[];for(const Ge of j.tabs){const rt=de?await e.findOrLoadFileByPath(e.getWorkspaceItems(),Ge,de):e.findFileByPath(e.getWorkspaceItems(),Ge);rt&&Ee.push(rt)}t.value=[],await Promise.all(Ee.map(Ge=>e.ensureFileContent(Ge)));for(const Ge of Ee)De(Ge)}if(Array.isArray(j.groups)&&j.groups.length>0){const de=new Map(t.value.map(Ge=>[Ge.path,Ge.id])),Ee=[];for(const Ge of j.groups){const rt=new Set,Qe=[];for(const jt of Array.isArray(Ge.tabs)?Ge.tabs:[]){if(typeof jt!="string")continue;const xt=de.get(jt);xt&&!rt.has(xt)&&(rt.add(xt),Qe.push(xt))}const _t=typeof Ge.active=="string"&&de.get(Ge.active)||null;Ee.push({id:typeof Ge.id=="string"&&Ge.id?Ge.id:V(),tabIds:Qe,activeTabId:_t||Qe[0]||null})}if(Ee.length>0){const Ge=new Set;p.value=Ee.map(Rt=>(Ge.has(Rt.id)&&(Rt.id=V()),Ge.add(Rt.id),Rt)),z();const rt=new Set(p.value.map(Rt=>Rt.id)),Qe=j.layout&&typeof j.layout=="object"?B(j.layout,rt):null,_t=Qe?w(Qe):[],jt=_t.length===p.value.length&&p.value.every(Rt=>_t.includes(Rt.id));u.value=Qe&&jt?Qe:Te();const xt=typeof j.activeGroupId=="string"?j.activeGroupId:"",un=p.value.find(Rt=>Rt.id===xt)||p.value[0];f.value=un.id,n.value=un.activeTabId}}else{const de=p.value[0];de.tabIds=t.value.map(Ee=>Ee.id),de.activeTabId=j.active?((E=t.value.find(Ee=>Ee.path===j.active))==null?void 0:E.id)||de.tabIds[0]||null:de.tabIds[0]||null,n.value=de.activeTabId,u.value={type:"leaf",groupId:de.id}}}catch{}};function De(E){const M=t.value.find(j=>j.fileId===E.id||j.path===E.path);if(M){const j=p.value.find(de=>de.id===f.value&&de.tabIds.includes(M.id))||v(M.id);j?ee(M.id,j.id):te(M.id,f.value)}else{const j={id:`tab-${E.id}`,fileId:E.id,name:E.name,path:E.path,content:E.content||"",savedContent:E.content||"",isDirty:!1,language:E.name.endsWith(".py")?"python":"plaintext"};t.value.push(j),te(j.id,f.value)}e.setActiveNavTab("explorer")}const ue=(E,M)=>{if(M){ee(E,M);return}const j=v(E);j?ee(E,j.id):n.value=E},re=(E,M)=>{const j=p.value.find(Ee=>Ee.id===E);if(!j)return!1;const de=j.tabIds.indexOf(M);return de===-1?!1:(j.tabIds.splice(de,1),j.activeTabId===M&&C(j,de),!0)},K=(E,M)=>{const j=t.value.find(de=>de.id===E);j&&(j.isDirty?o.value={isOpen:!0,tabId:j.id,tabName:j.name,groupId:M||null}:U(E,M))},U=(E,M)=>{if(M){if(re(M,E),p.value.some(Ee=>Ee.tabIds.includes(E))||(t.value=t.value.filter(Ee=>Ee.id!==E),ys(E)),f.value===M){const Ee=p.value.find(Ge=>Ge.id===M);n.value=(Ee==null?void 0:Ee.activeTabId)??null}G();return}let j=null;for(const de of p.value){const Ee=de.tabIds.indexOf(E);Ee!==-1&&(de.tabIds.splice(Ee,1),de.activeTabId===E&&C(de,Ee),!j&&de.activeTabId&&(j=de.activeTabId))}t.value=t.value.filter(de=>de.id!==E),ys(E),n.value===E&&(n.value=j),G()},ie=async()=>{const E=o.value.tabId,M=o.value.groupId;o.value.isOpen=!1,E&&(await ct(E),l.value||U(E,M))},ke=()=>{o.value.tabId&&U(o.value.tabId,o.value.groupId),o.value.isOpen=!1},Ae=()=>{o.value.isOpen=!1},et=(E,M)=>{const j=t.value.find(de=>de.id===E);j&&(j.content=M,j.isDirty=j.content!==j.savedContent)},lt=async E=>{var j;E.savedContent=E.content,E.isDirty=!1;const M=e.findItemById(e.getWorkspaceItems(),E.fileId);if(M&&(M.content=E.content),e.getWorkspaceRoot()){const de=wt(e.getWorkspaceRoot(),E.path);M?await e.writeDiskFile(M,de,E.content):_e.writeFile(de,E.content).catch(()=>{})}e.showToast(je("toastFileSaved").replace("{name}",E.name)),(j=e.onDidSave)==null||j.call(e,E.path,E.content)},ct=async E=>{const M=t.value.find(de=>de.id===E);if(!M)return;const j=e.findItemById(e.getWorkspaceItems(),M.fileId);if(e.getWorkspaceRoot()&&(j==null?void 0:j.mtime)!==void 0){const de=wt(e.getWorkspaceRoot(),M.path);try{if(await _e.statMtime(de)!==j.mtime){l.value={tabId:E,name:M.name};return}}catch{}}await lt(M)},P=async()=>{const E=l.value;if(l.value=null,!E)return;const M=t.value.find(j=>j.id===E.tabId);M&&await lt(M)},D=()=>{l.value=null},be=(E,M,j,de=!1,Ee="after",Ge)=>{var un;if(!p.value.find(Rt=>Rt.id===E))return;const Qe={id:V(),tabIds:[],activeTabId:null};p.value=[...p.value,Qe];let _t;if(j){if(de){const Rt=Ge||((un=p.value.find(Pn=>Pn.id!==Qe.id&&Pn.tabIds.includes(j)))==null?void 0:un.id);_t=Rt?p.value.find(Pn=>Pn.id===Rt):void 0,_t&&re(_t.id,j)}Qe.tabIds=[j],Qe.activeTabId=j}const jt={type:"leaf",groupId:E},xt={type:"leaf",groupId:Qe.id};u.value=T(u.value,E,{type:"split",id:`split-${I++}`,orientation:M,ratio:50,first:Ee==="before"?xt:jt,second:Ee==="before"?jt:xt}),f.value=Qe.id,n.value=Qe.activeTabId,de&&_t&&_t.id!==Qe.id&&_t.tabIds.length===0&&p.value.length>1&&X(_t.id)},J=E=>{var M;be(f.value,E,((M=O.value)==null?void 0:M.id)||null,!1)},_=(E,M,j,de)=>{const Ee=p.value.find(Qe=>Qe.id===M);if(!Ee)return;if(de===M||!de&&Ee.tabIds.includes(E)){const Qe=Ee.tabIds.indexOf(E);if(Qe===-1)return;Ee.tabIds.splice(Qe,1);const _t=j===void 0?Ee.tabIds.length:Math.max(0,Math.min(j,Ee.tabIds.length));Ee.tabIds.splice(_t,0,E),Ee.activeTabId=E,f.value=Ee.id,n.value=E;return}const rt=(de?p.value.find(Qe=>Qe.id===de&&Qe.tabIds.includes(E)):void 0)||p.value.find(Qe=>Qe.id!==M&&Qe.tabIds.includes(E));if(rt&&re(rt.id,E),Ee.tabIds.includes(E)){if(j!==void 0){const Qe=Ee.tabIds.indexOf(E);Ee.tabIds.splice(Qe,1);const _t=Math.max(0,Math.min(j,Ee.tabIds.length));Ee.tabIds.splice(_t,0,E)}Ee.activeTabId=E,f.value=Ee.id,n.value=E,G();return}te(E,M,j),G()},k=(E,M,j)=>{_(M,E,j,E)},R=E=>{X(E)},F=(E,M)=>{const j=Z(u.value,E);if(!j)return;const de=M==="start"?j.first:j.second,Ee=M==="start"?j.second:j.first,Ge=w(de),rt=w(Ee);if(rt.length===0)return;const Qe=p.value.find(_t=>_t.id===rt[0]);if(Qe){for(const _t of Ge){const jt=p.value.find(xt=>xt.id===_t);if(jt)for(const xt of jt.tabIds)Qe.tabIds.includes(xt)||Qe.tabIds.push(xt)}Qe.activeTabId||(Qe.activeTabId=Qe.tabIds[0]??null),p.value=p.value.filter(_t=>!Ge.includes(_t.id)),u.value=ae(u.value,E,Ee),Ge.includes(f.value)&&(f.value=Qe.id,n.value=Qe.activeTabId)}},Ie=()=>{const E=p.value[0];if(!E)return;const M=new Set,j=[];for(const Ee of p.value)for(const Ge of Ee.tabIds)M.has(Ge)||(M.add(Ge),j.push(Ge));const de=n.value&&M.has(n.value)?n.value:j[0]??null;p.value=[{id:E.id,tabIds:j,activeTabId:de}],u.value={type:"leaf",groupId:E.id},f.value=E.id,n.value=de},Ce=E=>E.type==="leaf"?E:{...E,ratio:50,first:Ce(E.first),second:Ce(E.second)},Se=()=>{u.value=Ce(u.value)},Me=E=>{var j;const M=t.value.find(de=>de.fileId===E);if(M){for(const de of p.value){const Ee=de.tabIds.indexOf(M.id);Ee!==-1&&(de.tabIds.splice(Ee,1),de.activeTabId===M.id&&C(de,Ee))}t.value=t.value.filter(de=>de.id!==M.id),ys(M.id),n.value===M.id&&(n.value=((j=N.value)==null?void 0:j.activeTabId)??null),G()}},ze=()=>{t.value=[],ys(),n.value=null,p.value=[{id:"group-1",tabIds:[],activeTabId:null}],u.value={type:"leaf",groupId:"group-1"},f.value="group-1",y=2,I=1},He=(E,M)=>{const j=t.value.find(de=>de.fileId===E.id);j&&(j.name=M,j.path=E.path)},Pt=(E,M,j=!1)=>{const de=t.value.find(Ee=>Ee.fileId===E.id||Ee.path===E.path);de&&(!de.isDirty||j)&&(de.content=M,de.savedContent=M,j&&(de.isDirty=!1))};return qe(f,E=>{const M=p.value.find(j=>j.id===E);M&&(n.value=M.activeTabId)}),qe(t,Q,{deep:!0}),qe(p,Q,{deep:!0}),qe(u,Q,{deep:!0}),qe(f,Q),qe(n,Q),{openTabs:t,activeEditorTabId:n,sessionCursors:i,unsavedDialogState:o,conflictState:l,activeTabObject:O,groups:p,layout:u,activeGroupId:f,activeGroup:N,saveSession:Q,handleCursorChange:le,restoreSession:oe,openFileInTab:De,handleSelectTab:ue,handleCloseTab:K,forceCloseTab:U,handleUnsavedSave:ie,handleUnsavedDontSave:ke,handleUnsavedCancel:Ae,handleContentChange:et,commitSave:lt,handleSaveTab:ct,handleConflictOverwrite:P,handleConflictCancel:D,closeTabForFileId:Me,resetTabs:ze,renameTabForFile:He,refreshTabContent:Pt,findGroupOfTab:v,setActiveGroup:S,splitGroup:be,splitActiveGroup:J,moveTab:_,reorderTab:k,closeGroup:R,collapseSplit:F,detachGroupFromLayout:Be,reattachGroupToLayout:We,resetLayout:Ie,resetSplitRatios:Se,setSplitRatio:(E,M)=>{u.value=Ke(u.value,E,M)}}}function ia(e){const t=[];for(const n of e){const i=n.replace(/\r\n/g,`
`).split(`
`);for(const o of i){const l=o.trim();l.length>0&&t.push(l)}}return t}function Vl(e,t){const n=ia(e);if(Array.isArray(t)){let l=[];for(const p of t){const u=Vl(e,p);if(u.passed)return{...u,mode:"multi-case"};l.length===0&&(l=u.expectedLines)}return{passed:!1,mode:"multi-case",expectedLines:l,actualLines:n}}if(typeof t=="object"){if(t.mode==="regex"){let u=!1;try{u=new RegExp(t.pattern,t.flags??"m").test(n.join(`
`))}catch{u=!1}return{passed:u,mode:"regex",expectedLines:[`/${t.pattern}/`],actualLines:n}}const l=ia([t.lines.join(`
`)]);let p=0;for(const u of n)p<l.length&&u===l[p]&&p++;return{passed:p===l.length,mode:"include",expectedLines:l,actualLines:n}}const i=ia([String(t)]);return{passed:n.length===i.length&&n.every((l,p)=>l===i[p]),mode:"exact",expectedLines:i,actualLines:n}}const oa="python_you_last_tutorial_topic",bE="python_you_quiz_focus_topic";function _E(e){const t=$(null),n=$(Re.getItem(oa)||"p1_home"),i=$(!1),o=$(null),l=$({isOpen:!1,expected:"",actual:""}),p=W(()=>{const S=l.value,C=S.expected.split(`
`),w=S.actual.split(`
`),T=Math.max(C.length,w.length);return Array.from({length:T},(ae,Z)=>({i:Z,expected:C[Z]||"",actual:w[Z]||"",diff:(C[Z]||"")!==(w[Z]||"")}))}),u=W(()=>{var S;return!!(t.value&&((S=e.getActiveTab())==null?void 0:S.name)==="tutorial_demo.py")}),f=W(()=>{var S;return u.value&&!((S=t.value)!=null&&S.isQuiz)}),y=S=>{n.value=S,Re.setItem(oa,S)},I=()=>{t.value=null},O=S=>{let C="",w="",T="",ae=!1,Z="",ce="",we="",me="";typeof S=="string"?C=S:S&&typeof S=="object"&&(C=S.code||"",w=S.topicId||"",T=S.topicTitle||"",ae=!!S.isQuiz,Z=S.questionId||"",ce=S.expectedOutput||"",we=S.question||"",me=S.hint||""),w&&(t.value={id:w,title:(T||je("correspondingTutorial"))+(ae?je("quizSuffix"):""),isQuiz:ae||void 0,questionId:Z||void 0,expectedOutput:ce||void 0,question:we||void 0,hint:me||void 0},n.value=w),ae&&Z?i.value=e.quizData.getResult(w,Z)==="pass":i.value=!1;const se=ae&&Z?`${w}#${Z}`:`topic:${w}`,pe=o.value;return o.value=se,{code:C,topicId:w,isQuiz:ae,questionId:Z,bufferKey:se,prevBufferKey:pe}},N=S=>{e.setActiveNavTab("tutorial"),S?n.value=S:n.value=Re.getItem(oa)||"p1_home"},v=S=>{e.setActiveNavTab("tutorial"),S&&(n.value=S),ut(()=>{e.openQuizExternally(n.value)})},V=async()=>{const S=t.value;if(!(S!=null&&S.isQuiz)){e.showToast(je("toastNotQuizCode"));return}const C=e.getActiveTab();if(!C){e.showToast(je("toastOpenQuizCode"));return}const w=C.content||"",T=[],ae=await e.runCode(w,e.getWorkspaceItems(),se=>{e.pushConsole(se),se.type==="stdout"&&T.push(se.text)},e.getDemoMode());if(ae.busy){e.showToast(je("toastRunnerBusy"));return}if(!ae.success){if(ae.failureKind==="unsupportedSyntax"){e.showToast(je("toastDemoUnsupported"));return}e.showToast(je("toastRunError"));return}const{passed:Z,expectedLines:ce,actualLines:we}=Vl(T,S.expectedOutput||"");i.value=Z;const me=e.quizData.getResult(S.id,S.questionId||"")==="pass";e.quizData.setResult(S.id,S.questionId||"",Z||me?"pass":"fail"),Z?(e.quizData.syncCompletion(S.id),e.showToast(je("toastQuizPassed")),S.isQuiz&&S.questionId&&(Re.setItem(bE,S.id),window.setTimeout(()=>{t.value===S&&v(S.id)},1200))):(l.value={isOpen:!0,expected:ce.join(`
`),actual:we.join(`
`)},e.showToast(je("toastQuizFailed")))};return{activeTutorialSource:t,activeTutorialTopicId:n,activeQuizPassed:i,demoBufferKey:o,quizCompareDialog:l,quizCompareRows:p,isTutorialQuizMode:u,canReturnToTutorial:f,setTutorialTopicId:y,clearTutorialSource:I,beginTutorialLoad:O,handleReturnToTutorial:N,handleReturnToQuiz:v,handleQuizSubmit:V,handleCheckAnswerClick:()=>{const S=t.value;if(!S||!u.value)return;const C=S.questionId?e.quizData.getResult(S.id,S.questionId)==="pass":!1;i.value=C,C?(e.showToast(je("toastQuizPassed")),v(S.id)):V()},handleTutorialBtnClick:()=>{const S=t.value;!S||!f.value||N(S.id)}}}function xE(e){const t=$(null),n=(u,f)=>{var y;t.value={cmd:u,arg:f,seq:(((y=t.value)==null?void 0:y.seq)??0)+1}},i=$({canUndo:!1,canRedo:!1}),o=$({line:1,col:1});return{editorCommand:t,sendEditorCommand:n,editorUndoState:i,editorCursor:o,onEditorCursorChange:u=>{o.value={line:u.line,col:u.col},e.onCursorChange(u)},handleEditorCopyResult:u=>{e.showToast(je(u?"toastCopiedToClipboard":"toastSelectEditorText"))}}}const wE={key:0,id:"nav-rail"},kE=["selected"],TE=["selected"],EE=["selected"],IE=["selected"],SE=["data-tab","selected","onClick"],PE={slot:"icon",class:"material-symbols-rounded"},CE={slot:"selected-icon",class:"material-symbols-rounded-fill"},$E=["data-tab","onClick"],qE={slot:"icon",class:"material-symbols-rounded"},RE=["selected"],LE={key:0,class:"windows-title-bar","data-tauri-drag-region":""},AE={id:"fileMenu"},zE={id:"editMenu"},OE={id:"layoutMenu"},NE=["disabled"],DE=["disabled"],ME={size:"extra-small"},FE={for:"fileMenu"},WE={size:"extra-small"},UE={for:"editMenu"},jE={size:"extra-small"},BE={for:"layoutMenu"},HE={key:1,class:"title-bar-brand"},GE={class:"windows-controls"},VE=["title"],KE=["title"],QE={class:"material-symbols-rounded"},YE=["title"],JE={class:"app-layout-wrapper"},XE={key:0,class:"web-env-banner"},ZE={key:1,class:"editor-toolbar"},e3={class:"toolbar-group"},t3=["title"],n3=["title"],s3=["disabled","title"],i3=["disabled","title"],o3=["disabled","title"],a3={class:"toolbar-group"},r3=["disabled","title"],l3=["disabled","title"],c3=["disabled","title"],d3=["disabled","title"],u3=["disabled","title"],p3={key:0,class:"toolbar-group"},m3=["title","onClick"],f3={class:"material-symbols-rounded"},g3={class:"run-group"},h3=["title"],v3=["disabled","title"],y3={class:"toolbar-group toolbar-group-end"},b3=["disabled","title"],_3=["title"],x3={key:3,class:"main-workspace"},w3=["open"],k3={slot:"header",class:"m3e-dialog-title-row"},T3={class:"m3e-dialog-title"},E3={class:"m3e-dialog-desc"},I3={slot:"actions",class:"m3e-dialog-actions"},S3=["open"],P3={slot:"header",class:"m3e-dialog-title-row"},C3={class:"m3e-dialog-title"},$3={class:"m3e-dialog-desc"},q3={slot:"actions",class:"m3e-dialog-actions"},R3=["open"],L3={slot:"header",class:"m3e-dialog-title-row"},A3={class:"m3e-dialog-title"},z3={class:"m3e-dialog-desc"},O3={slot:"actions",class:"m3e-dialog-actions"},N3=["open"],D3={slot:"header",class:"m3e-dialog-title-row"},M3={class:"material-symbols-rounded m3e-dialog-icon"},F3={class:"m3e-dialog-title"},W3={class:"m3e-dialog-desc"},U3={class:"m3e-dialog-desc"},j3={class:"m3e-dialog-desc"},B3={class:"m3e-dialog-desc"},H3={slot:"actions",class:"m3e-dialog-actions"},G3=["open"],V3={slot:"header",class:"m3e-dialog-title-row"},K3={class:"m3e-dialog-title"},Q3={class:"interpreter-dialog-body"},Y3={class:"interpreter-current-status"},J3={key:0,class:"interpreter-current-status"},X3=["selected"],Z3=["selected"],eI={slot:"label"},tI=["value","selected"],nI={class:"interp-option"},sI={key:0,class:"interp-path"},iI={key:2,class:"python-guide-card"},oI={class:"python-guide"},aI={slot:"supporting-text"},rI={class:"python-guide-actions"},lI=["disabled"],cI=["value","selected"],dI=["disabled"],uI={key:2,class:"python-guide-status"},pI={slot:"actions",class:"m3e-dialog-actions"},mI=["open"],fI={slot:"header",class:"m3e-dialog-title-row"},gI={class:"m3e-dialog-title"},hI={class:"quiz-compare-body"},vI={class:"quiz-compare-col"},yI={class:"quiz-compare-col-title"},bI={class:"quiz-compare-lines"},_I={class:"quiz-compare-ln"},xI={class:"quiz-compare-txt"},wI={class:"quiz-compare-col"},kI={class:"quiz-compare-col-title"},TI={class:"quiz-compare-lines"},EI={class:"quiz-compare-ln"},II={class:"quiz-compare-txt"},SI={slot:"actions",class:"m3e-dialog-actions"},PI=["open"],CI={slot:"header",class:"m3e-dialog-title-row"},$I={class:"m3e-dialog-title"},qI={class:"help-dialog-body"},RI={class:"help-dialog-inner"},LI={class:"m3e-dialog-desc"},AI={slot:"actions",class:"m3e-dialog-actions"},zI=["open"],OI={slot:"header",class:"m3e-dialog-title-row"},NI={class:"m3e-dialog-title"},DI={class:"help-dialog-body"},MI={class:"help-dialog-inner"},FI={class:"help-section-title"},WI={class:"help-section-text"},UI={class:"help-section-title"},jI={class:"help-section-text"},BI={key:0},HI={class:"help-section-title"},GI={class:"help-section-text"},VI={key:1},KI={class:"help-section-title"},QI={class:"help-section-text"},YI={class:"help-section-title"},JI={class:"help-section-text"},XI={class:"help-section-title"},ZI={class:"help-section-text"},eS={slot:"actions",class:"m3e-dialog-actions"},mo=170,ps=18,jr="python_you_editor_tree_ratio",Br="python_you_editor_tutorial_ratio",Si=400,Hr="python_you_detached_groups",Gr="python_you_detached_placements",fo="python-install",tS=ft({__name:"App",setup(e){const{t,tf:n}=kt(),i=Ts({}),{editorCommand:o,sendEditorCommand:l,editorUndoState:p,editorCursor:u,onEditorCursorChange:f,handleEditorCopyResult:y}=xE({onCursorChange:c=>_t(c),showToast:ze}),I=$(null),O=$(null),N=$(null),v=$(!1);let V=null;const te=async()=>{v.value=await Hl()},ee=async()=>{await eE(),await te()},S=()=>{const c=Re.getItem(jr);if(c===null||c==="")return ps;const a=Number(c);return Number.isFinite(a)?Math.min(55,Math.max(0,a)):ps},C=$(null),w=$(S()),T=$(w.value>0?w.value:ps),ae=W(()=>w.value<=0),Z=()=>{Re.setItem(jr,String(w.value))},ce=c=>{var q;const a=(q=C.value)==null?void 0:q.closest(".resizable-pane"),x=(a==null?void 0:a.clientWidth)??0;return x>0?Math.max(0,c/100*x-4):0},we=c=>{w.value=c,c>0&&ce(c)>=mo&&(T.value=c),Z()},me=(c,a)=>{c==="start"&&(a&&a>0&&a<=55&&(T.value=a),w.value=0,Z())},se=()=>{var x;const c=(x=C.value)==null?void 0:x.closest(".resizable-pane"),a=(c==null?void 0:c.clientWidth)??0;return a>0?Math.min(55,(mo+4.5)/a*100):ps},pe=()=>{const c=T.value>0?T.value:ps;w.value=ce(c)>=mo?c:se(),Z()},Be=c=>{c==="start"&&pe()},We=()=>{ae.value&&pe(),ut(()=>{var c;return(c=I.value)==null?void 0:c.startCreateFile(null)})},Je=()=>{ae.value&&pe(),ut(()=>{var c;return(c=I.value)==null?void 0:c.startCreateFolder(null)})},Ke=$(75),Te=$(null);let X=null,G=null;const Q=()=>{const c=Te.value;if(!c)return;const a=c.clientHeight;if(a<=0)return;const x=Math.max(0,a-8);X===null&&(X=Math.max(28,(100-Ke.value)/100*x));const q=Math.min(X,x);Ke.value=Math.max(0,Math.min(100,(x-q)/a*100))},le=c=>{var x;Ke.value=c;const a=((x=Te.value)==null?void 0:x.clientHeight)||0;a>0&&(X=Math.max(0,(100-c)/100*Math.max(0,a-8)))},z=()=>{const c=Te.value;c&&(G||(G=new ResizeObserver(Q)),G.disconnect(),G.observe(c),Q())},B=$({visible:!1,x:0,y:0,type:"editor",targetItem:null,tabTarget:null,tabGroupId:null,source:null}),oe=(c,a,x=null,q=null)=>{c.preventDefault(),c.stopPropagation(),lt(),B.value={visible:!0,x:c.clientX,y:c.clientY,type:a,targetItem:x,tabTarget:null,tabGroupId:null,source:q}},De=c=>{const a=M.value.find(q=>q.id===c.tabId);if(!a)return;const x=cs(He.value,a.fileId);oe(c.event,"tab",x),B.value.tabTarget={tabId:a.id,groupId:c.groupId,name:a.name,path:a.path,isDirty:a.isDirty,isPython:a.name.endsWith(".py")}},ue=c=>{At.value.some(a=>a.id===c.groupId)&&(oe(c.event,"tabbar"),B.value.tabGroupId=c.groupId)},re=async()=>{var a;const c=B.value.type;if(c==="terminal"){const q=(B.value.source==="repl"?Un.value:Pt.value).map(xe=>xe.text).join(`
`).trim();if(!q){ze(t("toastNoTerminalOutput"));return}const ye=await Xs(q);ze(t(ye?"toastCopiedTerminalInfo":"toastCopyFailed"));return}if(c==="tutorial"){const x=(((a=window.getSelection())==null?void 0:a.toString())||"").trim();if(!x){ze(t("toastSelectTutorialText"));return}const q=await Xs(x);ze(t(q?"toastCopiedSelection":"toastCopyFailed"));return}l("copySelection")},K=()=>{B.value.visible=!1},U=async c=>{if(!tt.value){ze(t("toastOpenWorkspaceFirst"));return}const a=wt(tt.value,c.path);try{c.isFolder?await ra(a):await Ha(a)}catch(x){ze(t("toastRevealFailed")+((x==null?void 0:x.message)||x))}},ie=$(!1),ke=$(null),Ae=W(()=>{const c=ke.value;return c?c.isFolder?n("confirmDeleteFolderMsg",{name:c.name}):n("confirmDeleteMsg",{name:c.name}):""}),et=c=>{ke.value=c,ie.value=!0},lt=()=>{let c=!1;return document.querySelectorAll("m3e-menu").forEach(a=>{var q;const x=a;x.matches(":popover-open")&&(c=!0,(q=x.hide)==null||q.call(x))}),c},ct=()=>{lt()&&setTimeout(()=>{const c=document.activeElement;c!=null&&c.closest(".terminal-pane")||(!c||c.tagName!=="INPUT"&&c.tagName!=="TEXTAREA")&&l("focus")},60)},P=c=>{const a=c.target;a&&(a.closest("m3e-menu, m3e-menu-trigger")||lt())},D=async()=>{var c;if(_e.available()){const a=await _e.pickFile();if(a)try{const x=await _e.readFile(a),q=a.split(/[\\/]/).pop()||"imported.py",ye={id:`file-${Date.now()}-${Math.random().toString(36).substring(2,7)}`,name:q,path:`/${q}`,isFolder:!1,content:x,parentId:null};He.value.push(ye),ze(t("toastImported")),xt(ye)}catch(x){ze(t("toastImportFailed")+((x==null?void 0:x.message)||x))}return}(c=O.value)==null||c.click()},be=async()=>{var c;if(_e.available()){const a=await _e.pickFolder();a&&await J(a);return}(c=N.value)==null||c.click()},J=async c=>{try{await _e.setWorkspaceRoot(c);const a=await _e.readDirectory(c);tt.value=c,nt.workspaceRoot=c,He.value=ms(a),ji(),Re.setItem("python_you_workspace_root",c),await no();const x=yi(He.value,"/main.py");x&&(await ls(x),xt(x)),ze(t("toastWorkspaceOpened"))}catch(a){ze(t("toastWorkspaceOpenFailed")+((a==null?void 0:a.message)||a))}},_=c=>{const a=c.target.files;!a||a.length===0||mc(a)},k=$(!0),R=$("loadingStart"),F=$("explorer"),Ie=$(0),Ce=W(()=>!_e.available());qe(()=>F.value,async c=>{c==="explorer"&&(await ut(),z())});const Se=$({themeMode:"dark",fontSize:15,tabSize:4,wordWrap:!0,autoSave:!0,showLineNumbers:!0,codeTheme:"github-dark",contrastLevel:"low",enableWheelZoom:!0,autoPairQuotes:!0,demoMode:!1,disableUpdateCheck:!1,detachedKeepLayout:!1,interpreter:"auto"}),Me=W(()=>Bl(Se.value.codeTheme,Se.value.themeMode));function ze(c,a,x){qo(c,a,x)}const He=$([]),Pt=$([]),E=yE({getWorkspaceItems:()=>He.value,getWorkspaceRoot:()=>tt.value,findItemById:(c,a)=>cs(c,a),findFileByPath:(c,a)=>yi(c,a),findOrLoadFileByPath:(c,a,x)=>Uo(c,a,x),ensureFileContent:(c,a)=>ls(c,a),writeDiskFile:(c,a,x)=>Bo(c,a,x),showToast:c=>ze(c),setActiveNavTab:c=>{F.value=c},onDidSave:(c,a)=>{const x=M.value.find(q=>q.path===c);b(Us,{path:c,name:(x==null?void 0:x.name)||c.split("/").filter(Boolean).pop()||c,content:a,isDirty:!1})}}),{openTabs:M,activeEditorTabId:j,sessionCursors:de,unsavedDialogState:Ee,conflictState:Ge,activeTabObject:rt,saveSession:Qe,handleCursorChange:_t,restoreSession:jt,openFileInTab:xt,handleSelectTab:un,handleCloseTab:Rt,forceCloseTab:Pn,handleUnsavedSave:Wi,handleUnsavedDontSave:Ui,handleUnsavedCancel:Cn,handleContentChange:si,handleSaveTab:Lt,handleConflictOverwrite:es,handleConflictCancel:Mn,closeTabForFileId:Ao,resetTabs:ji,renameTabForFile:ii,refreshTabContent:$s,groups:At,layout:yn,activeGroupId:Nt,setActiveGroup:Tt,splitActiveGroup:bn,splitGroup:_n,moveTab:pn,closeGroup:zt,setSplitRatio:zo,collapseSplit:Bi,detachGroupFromLayout:ts,reattachGroupToLayout:oi,resetLayout:Hi,resetSplitRatios:Gi}=E,Xt=W(()=>i[Nt.value]||null);qe(()=>Ot.jumpSeq,async()=>{var x,q;const c=Ot.jumpTabId;if(!c)return;const a=At.value.find(ye=>ye.tabIds.includes(c));a&&(a.id!==Nt.value&&Tt(a.id),j.value!==c&&un(c,a.id),await ut(),(q=(x=i[a.id])==null?void 0:x.jumpTo)==null||q.call(x,Ot.jumpLine,Ot.jumpCol))});const xn=$("editor"),Vi=()=>{xn.value="terminal"},Zt=$((()=>{const c=Re.getItem(Br);if(c===null||c==="")return 68;const a=Number(c);return Number.isFinite(a)?Math.min(100,Math.max(45,a)):68})()),Fn=$(Zt.value>=100?68:Zt.value),ai=W(()=>Zt.value>=100),qs=()=>{Re.setItem(Br,String(Zt.value))},ri=c=>{var ye;const a=(ye=Te.value)==null?void 0:ye.closest(".resizable-pane"),x=(a==null?void 0:a.clientWidth)??0;if(x<=0)return Number.POSITIVE_INFINITY;const q=Math.max(0,c/100*x-4);return x-q-8},Oo=()=>{var x;const c=(x=Te.value)==null?void 0:x.closest(".resizable-pane"),a=(c==null?void 0:c.clientWidth)??0;return a>0?Math.min(99,Math.max(45,(a-Si-8+4.5)/a*100)):68},Rs=c=>{Zt.value=c,c<100&&ri(c)>=Si&&(Fn.value=c),qs()},No=()=>{Zt.value<100&&ri(Zt.value)>=Si&&(Fn.value=Zt.value),Zt.value=100,qs(),ut(()=>{z(),Q()})},Ls=()=>{if(nn.value){ze(t("mobileTutorialOnly"));return}const c=Fn.value;Zt.value=ri(c)>=Si?c:Oo(),qs(),F.value="explorer",ut(()=>{z(),Q()})},wn=c=>{c==="end"&&Ls()},li=c=>{Qo(c),F.value="tutorial",ut(()=>{var a;return(a=Yo.value)==null?void 0:a.openQuizExternally(c)})},Ki=()=>{w.value=ps,T.value=ps,Z(),Ke.value=75,X=null,ut(Q)},As=()=>{Hi(),Ki()},kn=()=>{Gi(),Ki()},ci=Ve(),zs=()=>{try{const c=window.sessionStorage.getItem(Hr);return c?JSON.parse(c):[]}catch{return[]}},di=()=>{try{const c=window.sessionStorage.getItem(Gr);return c?JSON.parse(c):{}}catch{return{}}},Bt=$(zs()),mn=$(di()),ui=()=>{try{window.sessionStorage.setItem(Hr,JSON.stringify(Bt.value))}catch{}},pi=()=>{try{window.sessionStorage.setItem(Gr,JSON.stringify(mn.value))}catch{}},Os=c=>Bt.value.includes(c),Do=c=>{const a=At.value.find(q=>q.id===c);if(!a)return null;const x=a.tabIds.map(q=>M.value.find(ye=>ye.id===q)).filter(Boolean).map(q=>({...q}));return{groupId:c,tabs:x,activeTabId:a.activeTabId,cursors:{...de.value}}},Ns=async c=>{if(!_e.available()){ze(t("detachUnsupportedWeb"));return}const a=At.value.find(at=>at.id===c);if(!a||Os(c))return;Bt.value=Bt.value.filter(at=>At.value.some(St=>St.id===at)).concat(c),ui();const x=Se.value.detachedKeepLayout===!0,q={...mn.value};if(x)delete q[c];else{const at=ts(c);at?q[c]=at:delete q[c]}if(mn.value=q,pi(),Nt.value===c){const at=At.value.find(St=>St.id!==c);at&&(xn.value="editor",Tt(at.id))}const ye=M.value.find(at=>at.id===a.activeTabId),xe=(ye==null?void 0:ye.name)||"Python You";if(!await vE(c,xe)){Bt.value=Bt.value.filter(St=>St!==c),ui();const at=mn.value[c];if(at){oi(at);const St={...mn.value};delete St[c],mn.value=St,pi()}ze(t("toastDetachWindowFailed"));return}ze(t("toastDetachedWindow"))},ns=(c,a=!0)=>{if(!Os(c))return;const x=mn.value[c];if(x){oi(x);const q={...mn.value};delete q[c],mn.value=q,pi()}Bt.value=Bt.value.filter(q=>q!==c),ui(),a&&po({type:"main:reattach",payload:{groupId:c}}),xn.value="editor",Tt(c),ze(t("toastReattachedWindow"))},mi=new Set,Qi=new Map,Yi=c=>{var a,x,q,ye;if(!(!c||!c.type)){if(c.type==="detached:request"){const xe=(a=c.payload)==null?void 0:a.groupId;if(!xe||!c.source)return;const Xe=Do(xe);Xe&&po({type:"main:snapshot",target:c.source,payload:Xe});return}if(c.type==="detached:content"){const{groupId:xe,tabId:Xe,content:at}=c.payload||{};if(typeof xe!="string"||typeof Xe!="string"||typeof at!="string")return;const St=At.value.find(Y=>Y.id===xe),ds=M.value.find(Y=>Y.id===Xe);if(!St||!ds||!St.tabIds.includes(Xe)||ds.content===at)return;mi.add(Xe),si(Xe,at),window.setTimeout(()=>mi.delete(Xe),0);return}if(c.type==="detached:cursor"){(x=c.payload)!=null&&x.path&&_t(c.payload);return}if(c.type==="detached:select-tab"){const{groupId:xe,tabId:Xe}=c.payload||{},at=At.value.find(St=>St.id===xe);if(!at||!at.tabIds.includes(Xe))return;at.activeTabId=Xe,Nt.value===xe&&(j.value=Xe);return}if(c.type==="detached:save-tab"){const xe=(q=c.payload)==null?void 0:q.tabId;typeof xe=="string"&&Lt(xe);return}if(c.type==="detached:close-tab"){const{groupId:xe,tabId:Xe}=c.payload||{};typeof xe=="string"&&typeof Xe=="string"&&Pn(Xe,xe);return}if(c.type==="detached:reattach"){const xe=(ye=c.payload)==null?void 0:ye.groupId;typeof xe=="string"&&ns(xe,!1)}}};qe(M,()=>{if(Bt.value.length!==0)for(const c of Bt.value){const a=At.value.find(x=>x.id===c);if(a)for(const x of a.tabIds){if(mi.has(x))continue;const q=M.value.find(xe=>xe.id===x);if(!q)continue;const ye=Qi.get(x);ye&&ye.content===q.content&&ye.savedContent===q.savedContent&&ye.isDirty===q.isDirty||(Qi.set(x,{content:q.content,savedContent:q.savedContent,isDirty:q.isDirty}),po({type:"main:content",payload:{groupId:c,tabId:x,content:q.content,savedContent:q.savedContent,isDirty:q.isDirty}}))}}},{deep:!0});const Wn=Ts({});qe(Nt,c=>{p.value=Wn[c]||{canUndo:!1,canRedo:!1}});const Un=$([]),tt=$(null),Ds=W(()=>{const c=pt.statusLabel.value;if(c&&c!=="Pyodide")return c;const a=nt.pyodideVersion.value;return a?n("enginePyodide",{version:a}):c}),Et=W(()=>!_e.available()),ss=window.matchMedia("(max-width: 900px)"),Ji=$(ss.matches),nn=W(()=>Et.value&&Ji.value),Vt=()=>{Ji.value=ss.matches};qe(nn,c=>{c&&(F.value="tutorial")},{immediate:!0}),qe(F,c=>{if(nn.value&&c!=="tutorial"){F.value="tutorial";return}Et.value&&(c==="console"||c==="packages")&&(F.value="explorer")});const fi=W(()=>{var c;return!!((c=Dn.info)!=null&&c.hasUpdate)}),Mo=()=>{F.value="settings",Ie.value++},Ms=W(()=>yl()),is=W(()=>{const c=F.value;if(!c.startsWith("plugin:"))return;const a=c.slice(6);return Ms.value.find(x=>`${x.pluginId}:${x.panel.id}`===a)});let jn=null,os;const Fo=async()=>{jn||(jn=document.createElement("style"),jn.id="plugin-css",document.head.appendChild(jn)),jn.textContent=await ip(),await ap()},Wo=()=>{window.clearTimeout(os),os=window.setTimeout(()=>{Fo()},300)},Kt=c=>{const a=c.replace(/\\/g,"/").toLowerCase();return a==="@plugins"||a.startsWith("@plugins/")};let Fs;const Bn=()=>{tt.value&&(window.clearTimeout(Fs),Fs=window.setTimeout(()=>{_o()},500))};qe(Mi,Wo),qe(tt,async c=>{if(!c){Ru(null);return}await Xo(),await _o()},{immediate:!0}),qe(Ms,c=>{const a=F.value;if(!a.startsWith("plugin:"))return;const x=a.slice(6);c.some(q=>`${q.pluginId}:${q.panel.id}`===x)||(F.value="explorer")});const Hn=W(()=>bl()),fn=new Set,Xi=()=>{const c=document.documentElement;for(const a of fn)c.style.removeProperty(a);fn.clear()};qe(()=>[Se.value.pluginThemeId,Hn.value],([c,a])=>{if(Xi(),!c)return;const x=a.find(ye=>`${ye.pluginId}:${ye.theme.id}`===c);if(!x)return;const q=document.documentElement;for(const[ye,xe]of Object.entries(x.theme.colors))!ye.startsWith("--")||typeof xe!="string"||(q.style.setProperty(ye,xe),fn.add(ye))},{immediate:!0,flush:"post"});const Ws=new Set,Us=new Set,as=new Map,g=()=>{const c=rt.value;return c?{path:c.path,name:c.name,content:c.content,isDirty:c.isDirty}:null},b=(c,a)=>{for(const x of c)try{x(a)}catch(q){console.warn("[plugin] editor listener failed",q)}},A=()=>{if(!tt.value)throw new Error(t("toastOpenWorkspaceFirst"));return tt.value},L=c=>c.startsWith("/")?c:`/${c}`;lr({toast:(c,a)=>ze(c,a),confirm:async(c,a)=>window.confirm(a?`${a}

${c}`:c),executeAppCommand:async c=>{const a=fe.value.find(x=>x.id===c);return a?(await a.run(),!0):!1},editor:{getActiveFile:g,getText(c){var a,x;return c?((x=M.value.find(q=>q.path===c))==null?void 0:x.content)??null:((a=g())==null?void 0:a.content)??null},setText(c){j.value&&si(j.value,c)},insertText(c){l("pluginInsertText",c)},replaceSelection(c){l("pluginReplaceSelection",c)},async openFile(c){if(!tt.value)return!1;const a=await Uo(He.value,L(c),tt.value);return a?(xt(a),!0):!1},onDidChange:c=>(Ws.add(c),()=>Ws.delete(c)),onDidSave:c=>(Us.add(c),()=>Us.delete(c))},workspace:{async list(c){return(await _e.readDirectory(wt(A(),L(c||"/")))).map(x=>({name:x.name,isFolder:x.isFolder}))},readFile(c){return _e.readFile(wt(A(),L(c)))},writeFile(c,a){return _e.writeFile(wt(A(),L(c)),a)},createFile(c,a){return _e.writeFile(wt(A(),L(c)),a??"")},createDir(c){const a=L(c),x=a.slice(0,a.lastIndexOf("/"))||"/",q=a.split("/").filter(Boolean).pop()||"plugin-folder";return _e.createDir(wt(A(),x),q).then(()=>{})},deletePath(c){return _e.deletePath(wt(A(),L(c)))},renamePath(c,a){return _e.renamePath(wt(A(),L(c)),a)},getRoot:()=>tt.value},applyTheme:c=>{Se.value.pluginThemeId=c||void 0},python:{async run(c){const a=[];return{success:(await nt.runCode(c,He.value,q=>{a.push({type:q.type,text:q.text}),Pt.value.push(q)},!!Se.value.demoMode)).success,outputs:a}}}}),qe(M,c=>{const a=new Set;for(const x of c){a.add(x.id);const q=as.get(x.id);q!==void 0&&q!==x.content&&b(Ws,{path:x.path,name:x.name,content:x.content,isDirty:x.isDirty}),as.set(x.id,x.content)}for(const x of as.keys())a.has(x)||as.delete(x)},{deep:!0});const ne=$(!1),fe=W(()=>[{id:"view.explorer",title:t("explorer"),group:t("commandGroupView"),icon:"code",run:()=>{F.value="explorer"}},{id:"view.tutorial",title:t("navTutorial"),group:t("commandGroupView"),icon:"school",run:()=>{F.value="tutorial"}},{id:"view.console",title:t("navConsole"),group:t("commandGroupView"),icon:"terminal",run:()=>{F.value="console"}},{id:"view.packages",title:t("navPackages"),group:t("commandGroupView"),icon:"package_2",run:()=>{F.value="packages"}},{id:"view.settings",title:t("navSettings"),group:t("commandGroupView"),icon:"settings",run:()=>{F.value="settings"}},{id:"file.new",title:t("newFile"),group:t("commandGroupFile"),icon:"note_add",keybinding:"Ctrl+N",run:()=>io(null,"untitled.py")},{id:"file.newFolder",title:t("newFolder"),group:t("commandGroupFile"),icon:"create_new_folder",run:()=>oo(null,"new_folder")},{id:"file.open",title:t("openFile"),group:t("commandGroupFile"),icon:"file_open",run:()=>D()},{id:"file.openFolder",title:t("openFolder"),group:t("commandGroupFile"),icon:"folder_open",run:()=>be()},{id:"file.save",title:t("save"),group:t("commandGroupFile"),icon:"save",keybinding:"Ctrl+S",run:()=>{if(j.value)return Lt(j.value)}},{id:"editor.find",title:t("find"),group:t("commandGroupEditor"),icon:"search",keybinding:"Ctrl+F",run:()=>l("find")},{id:"editor.replace",title:t("replace"),group:t("commandGroupEditor"),icon:"find_replace",keybinding:"Ctrl+H",run:()=>l("replace")},{id:"editor.format",title:t("formatDoc"),group:t("commandGroupEditor"),icon:"bolt_boost",run:()=>{var c;return(c=Xt.value)==null?void 0:c.formatDocument()}},{id:"run.start",title:t("runCode"),group:t("commandGroupRun"),icon:"play_arrow",keybinding:"F5",run:()=>{var c;return(c=Xt.value)==null?void 0:c.runCode()}},{id:"run.stop",title:t("stopCode"),group:t("commandGroupRun"),icon:"stop",run:()=>{var c;return(c=Xt.value)==null?void 0:c.stopCode()}},..._e.available()?[{id:"plugin.reload",title:t("commandReloadPlugins"),group:t("commandGroupPlugin"),icon:"refresh",run:async()=>{const c=await _o();ze(c.ok?c.skipped>0?n("pluginScannedWithSkipped",{count:c.count,skipped:c.skipped}):n("pluginScanned",{count:c.count}):n("pluginScanFailed",{error:c.error||""}))}}]:[]]),ve=W(()=>{var a;const c=new Map;for(const x of np()){const q=On.value.find(ye=>ye.pluginId===x.pluginId&&(ye.id===x.command.id||ye.id===`${x.pluginId}:${x.command.id}`));q&&c.set(q.id,{id:q.id,title:q.title,group:((a=Yu(x.pluginId))==null?void 0:a.manifest.name)||x.pluginId,icon:q.icon,keybinding:q.keybinding,run:q.run})}for(const x of On.value)c.has(x.id)||c.set(x.id,{id:x.id,title:x.title,group:x.pluginName,icon:x.icon,keybinding:x.keybinding,run:x.run});return[...c.values()]}),Pe=W(()=>{const c=[...fe.value,...ve.value];return Et.value?c.filter(a=>a.id!=="view.console"&&a.id!=="view.packages"):c}),Oe=c=>{if((c.ctrlKey||c.metaKey)&&c.shiftKey&&c.key.toLowerCase()==="p"){c.preventDefault(),ne.value=!ne.value;return}if(!ne.value){if(F.value==="explorer"&&(c.ctrlKey||c.metaKey)&&c.code==="Backslash"){c.preventDefault(),bn(c.shiftKey?"vertical":"horizontal");return}if(F.value==="explorer"&&c.altKey&&!c.ctrlKey&&!c.metaKey&&/^[1-9]$/.test(c.key)){const a=At.value[Number(c.key)-1];a&&(c.preventDefault(),Tt(a.id));return}for(const a of On.value)if(!(!a.keybinding||!G2(c,a.keybinding))){c.preventDefault(),Gs(a,n("pluginActivityShortcut",{name:a.title}),a.run);return}}},st=W(()=>_s.value),Ne=W(()=>ws.value),vt=W(()=>xs.value.map(({id:c,text:a,icon:x,tooltip:q,alignment:ye})=>({id:c,text:a,icon:x,tooltip:q,alignment:ye}))),It=W(()=>ks.value.filter(c=>c.types.includes(B.value.type)).map(c=>({id:c.id,title:c.title,icon:c.icon}))),Dt=c=>{const a=_s.value.find(x=>x.id===c);a&&Gs(a,n("pluginActivityNav",{name:a.title}),a.run)},Mt=c=>{const a=ws.value.find(x=>x.id===c);a&&Gs(a,n("pluginActivityToolbar",{name:a.title}),a.run)},gn=c=>{const a=xs.value.find(x=>x.id===c);a!=null&&a.run&&Gs(a,n("pluginActivityStatusBar",{id:c}),a.run)},hn=c=>{const a=ks.value.find(x=>x.id===c);a&&Gs(a,n("pluginActivityContextMenu",{name:a.title}),()=>{var x;return a.run({type:B.value.type,path:(x=B.value.targetItem)==null?void 0:x.path})}),B.value.visible=!1},rs=async c=>{Se.value.interpreter=c,an("apply-interpreter",t("statusApplyingInterpreter"));try{await pt.applyInterpreter(c)}finally{Ft("apply-interpreter")}},sn=$(!1),Tn=$(""),Gn=async()=>{Tn.value="";const c=await _e.pickFile();if(c){an("add-interpreter",t("statusAddingInterpreter"));try{const a=await pt.addInterpreter(c);await rs(a.id),ze(n("interpreterAdded",{label:a.label}))}catch(a){Tn.value=t("interpreterAddFailed")+((a==null?void 0:a.message)||a),ze(Tn.value)}finally{Ft("add-interpreter")}}},$n=async c=>{await rs(c.target.value)},Zi=()=>{ki(!1),sn.value=!0},En=$("idle"),Vn=$(null),qa=$("");let gi=null;const Kl=W(()=>_e.available()&&pt.versions.value.length===0),eo=$([]),hi=$(""),Ql=async()=>{if(!(eo.value.length>0))try{eo.value=await _e.listPythonInstallers(),hi.value=eo.value[0]||""}catch{}},Yl=c=>{hi.value=String(c.target.value||"")};qe(sn,c=>{c&&Ql()});const Jl=W(()=>En.value==="downloading"?Vn.value===null?t("pythonGuideDownloading"):n("pythonGuideDownloadingPercent",{percent:Vn.value}):En.value==="installing"?t("pythonGuideInstalling"):t("pythonGuideDesc")),Xl=async()=>{try{await _e.runPythonInstaller(qa.value),En.value="installing"}catch(c){En.value="idle",ze(String((c==null?void 0:c.message)||c))}},Zl=async()=>{if(En.value==="idle"){En.value="downloading",Vn.value=null,an(fo,t("pythonGuideDownloading"));try{gi=await _e.onPythonDownloadProgress(c=>{const a=Math.min(100,Math.max(0,Math.round(c)));Vn.value!==null&&a<Vn.value||(Vn.value=a,qi(fo,{progress:a}))}),qa.value=await _e.downloadPythonInstaller(hi.value),Ft(fo,"done"),ze(t("pythonGuideDownloadedToast")),await Xl()}catch(c){Ft(fo,"failed"),En.value="idle",ze(t("pythonGuideFailedToast")+((c==null?void 0:c.message)||c))}finally{gi==null||gi(),gi=null}}},ec=async()=>{await pt.applyInterpreter(Se.value.interpreter);const c=pt.versions.value.length;ze(c>0?n("pythonGuideDetected",{count:c}):t("pythonGuideStillMissing"))},Uo=async(c,a,x)=>{for(const q of c){if(q.path===a&&!q.isFolder)return q;if(q.isFolder&&(a.startsWith(q.path+"/")||a.startsWith(q.path+"\\"))){if(q.children===void 0)try{const xe=await _e.readDirectory(wt(x,q.path));q.children=ms(xe,q.id,q.path)}catch{q.children=[]}const ye=await Uo(q.children||[],a,x);if(ye)return ye}}return null};Ut(async()=>{_e.available()&&(an("detect-python",t("statusDetectingPython")),pt.detect().finally(()=>{Ft("detect-python")})),nt.onEngineLoading=xe=>{xe?an("load-pyodide",t("statusLoadingPyodide")):Ft("load-pyodide")},Se.value.demoMode||nt.warmUpPyodide(),pt.onNotice=xe=>ze(xe);const c=()=>{const xe=Re.getItem("python_you_workspace");if(xe)try{He.value=JSON.parse(xe);return}catch{}He.value=ed},a=Re.getItem("python_you_workspace_root");if(_e.available()){let xe=!1;if(a)try{await _e.setWorkspaceRoot(a),R.value="loadingEnsuringPluginDir",await Xo(),R.value="loadingScanningWorkspace";const Xe=await _e.readDirectory(a);tt.value=a,nt.workspaceRoot=a,He.value=ms(Xe),Re.setItem("python_you_workspace_root",a),await no(),xe=!0}catch{}if(!xe)try{R.value="loadingCreatingWorkspace";const Xe=await _e.ensureDefaultWorkspace();await _e.setWorkspaceRoot(Xe),R.value="loadingEnsuringPluginDir",await Xo(),R.value="loadingScanningWorkspace";const at=await _e.readDirectory(Xe);tt.value=Xe,nt.workspaceRoot=Xe,He.value=ms(at),Re.setItem("python_you_workspace_root",Xe),await no()}catch{c()}}else R.value="loadingCreatingVirtualWorkspace",c(),await new Promise(xe=>setTimeout(xe,16));const x=Re.getItem("python_you_config");if(x)try{Se.value={...Se.value,...JSON.parse(x)}}catch{}Se.value.fontSize=Math.min(24,Math.max(12,Number(Se.value.fontSize)||15)),!_e.available()&&Se.value.interpreter!=="pyodide"&&(Se.value.interpreter="pyodide");const q=yi(He.value,"/main.py");q&&(await ls(q),xt(q)),R.value="loadingRestoringSession",await jt(),to(),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",to),Vt(),ss.addEventListener("change",Vt),window.addEventListener("beforeunload",Qe),k.value=!1,po({type:"main:ready",source:ci}),Re.getItem("python_you_welcome_shown")||(js.value=!0,Re.setItem("python_you_welcome_shown","1")),pt.applyInterpreter(Se.value.interpreter),_e.available()&&!Se.value.disableUpdateCheck&&Ex()}),qe(He,c=>{tt.value||Re.setItem("python_you_workspace",JSON.stringify(c))},{deep:!0}),qe(Se,c=>{Re.setItem("python_you_config",JSON.stringify(c)),to()},{deep:!0});const Ra=c=>{const a=Se.value.fontSize||15;Se.value.fontSize=Math.min(24,Math.max(12,a+c))},tc=async c=>{await za(c.file),window.setTimeout(()=>l("reveal",c.line),60)},js=$(!1),nc=()=>{js.value=!1,F.value="tutorial"},vi=$(!1),jo=$(!1),to=()=>{const c=window.document.documentElement,a=Se.value.themeMode==="dark"||Se.value.themeMode==="system"&&window.matchMedia("(prefers-color-scheme: dark)").matches;jo.value=a,a?c.classList.add("dark"):c.classList.remove("dark"),c.dataset.contrast=Se.value.contrastLevel||"low"},sc=()=>{Se.value.themeMode=jo.value?"light":"dark",to()};function yi(c,a){for(const x of c){if(x.path===a&&!x.isFolder)return x;if(x.isFolder&&x.children){const q=yi(x.children,a);if(q)return q}}return null}const Bo=async(c,a,x)=>{try{await _e.writeFile(a,x),c.mtime=await _e.statMtime(a),bi(),Kt(c.path)&&Bn()}catch{}},ls=async(c,a=!1)=>{if(!(!tt.value||c.isFolder)&&!(!a&&c.content&&c.content.length>0))try{const x=wt(tt.value,c.path),q=await _e.readFile(x);c.content=q;try{c.mtime=await _e.statMtime(x)}catch{}$s(c,q)}catch{}};let on=null,Ho=!1;const ic=()=>{on==null||on.stop(),on=null},no=async()=>{if(ic(),!tt.value)return;const c=new pE(a=>{rc(a)});on=c,await c.prime(),c.start()},bi=()=>{on==null||on.prime()},oc=async()=>{if(!tt.value){ze(t("workspaceRefreshVirtual"));return}on||await no(),await(on==null?void 0:on.checkNow())},so=c=>{c.sort((a,x)=>a.isFolder!==x.isFolder?a.isFolder?-1:1:a.name.toLowerCase().localeCompare(x.name.toLowerCase()))},La=(c,a)=>{for(const x of c)if(x.isFolder){if(x.path===a)return x;if(x.children){const q=La(x.children,a);if(q)return q}}return null},Aa=(c,a)=>{const x=c.findIndex(q=>q.path===a);if(x>=0)return c.splice(x,1),!0;for(const q of c)if(q.isFolder&&q.children&&Aa(q.children,a))return!0;return!1},ac=c=>{const a=c.path.split("/").filter(Boolean).pop()||c.path,x=c.path.slice(0,c.path.lastIndexOf("/")),q={id:Zr(c.path),name:a,path:c.path,isFolder:c.isFolder,parentId:null,isOpen:!1};if(c.isFolder?q.children=[]:q.mtime=c.mtime,!x||x==="/"){He.value.push(q),so(He.value);return}const ye=La(He.value,x);!ye||!Array.isArray(ye.children)||(q.parentId=ye.id,ye.children.push(q),so(ye.children))},rc=async c=>{if(!Ho){Ho=!0;try{[...c.added.map(xe=>xe.path),...c.removed,...c.modified].some(Kt)&&Bn();const x=c.added.filter(xe=>!Kt(xe.path)),q=c.removed.filter(xe=>!Kt(xe)),ye=c.modified.filter(xe=>!Kt(xe));Tu({added:x.map(xe=>xe.path),removed:q,modified:ye});for(const xe of q)Aa(He.value,xe);for(const xe of x)ac(xe);for(const xe of q){const Xe=M.value.find(at=>at.path===xe);Xe&&!Xe.isDirty&&Pn(Xe.id)}for(const xe of ye){const Xe=yi(He.value,xe);Xe&&M.value.some(at=>at.fileId===Xe.id)&&await ls(Xe,!0)}}finally{Ho=!1}}},za=async c=>{vc(),await ls(c,!0),xt(c)},lc=async c=>{if(c.isFolder&&!c.isOpen&&tt.value&&c.children===void 0)try{const a=await _e.readDirectory(wt(tt.value,c.path));c.children=ms(a,c.id,c.path)}catch{c.children=[]}c.isOpen=!c.isOpen},io=(c,a)=>{const x={id:`file-${Date.now()}-${Math.random().toString(36).substring(2,7)}`,name:a,path:c?`${_i(c)}/${a}`:`/${a}`,isFolder:!1,content:`# ${a}

def main():
    print("Hello from ${a}!")

if __name__ == "__main__":
    main()
`,parentId:c};if(c){const q=cs(He.value,c);q&&q.isFolder&&(q.children||(q.children=[]),q.children.push(x),q.isOpen=!0)}else He.value.push(x);if(tt.value){const q=c?wt(tt.value,_i(c)):tt.value;Bo(x,wt(q,`/${a}`),x.content||"")}xt(x)},oo=(c,a)=>{const x={id:`folder-${Date.now()}-${Math.random().toString(36).substring(2,7)}`,name:a,path:c?`${_i(c)}/${a}`:`/${a}`,isFolder:!0,parentId:c,isOpen:!0,children:[]};if(c){const q=cs(He.value,c);q&&q.isFolder&&(q.children||(q.children=[]),q.children.push(x),q.isOpen=!0)}else He.value.push(x);if(tt.value){const q=c?wt(tt.value,_i(c)):tt.value;_e.createDir(q,a).then(()=>{bi(),Kt(x.path)&&Bn()}).catch(()=>{})}},cc=(c,a)=>{const x=c.path;c.name=a,c.path=c.parentId?`${_i(c.parentId)}/${a}`:`/${a}`,c.isFolder&&c.children&&Vo(c,x,c.path),ii(c,a),tt.value&&_e.renamePath(wt(tt.value,x),a).then(()=>{bi(),(Kt(x)||Kt(c.path))&&Bn()}).catch(()=>{})},dc=()=>{if(ke.value){const c=ke.value;if(tt.value){const a=c.path;_e.deletePath(wt(tt.value,a)).then(()=>{bi(),Kt(a)&&Bn()}).catch(()=>{})}Go(He.value,c.id),Ao(c.id),nt.syncFileSystem(He.value)}ie.value=!1,ke.value=null},uc=async c=>{await ls(c,!0),xt(c),F.value="explorer",Pt.value.push({id:Ve(),type:"system",text:n("infoExtractingFile",{name:c.name}),timestamp:new Date().toLocaleTimeString()}),(await nt.runCode(c.content||"",He.value,x=>{Pt.value.push(x)},Se.value.demoMode)).busy&&ze(t("toastRunnerBusy"))},pc=async c=>{await ls(c,!0);const a=c.content||"";if(_e.available())try{const xe=await _e.exportFile(c.name,a);ze(n("toastExportedPath",{name:c.name,path:xe}),t("openFolder"),()=>{Ha(xe).catch(()=>ra(xe.substring(0,Math.max(xe.lastIndexOf("/"),xe.lastIndexOf("\\")))))});return}catch(xe){ze(t("toastExportFailed")+((xe==null?void 0:xe.message)||xe))}const x=new Blob([a],{type:"text/plain;charset=utf-8"}),q=URL.createObjectURL(x),ye=document.createElement("a");ye.href=q,ye.download=c.name,document.body.appendChild(ye),ye.click(),document.body.removeChild(ye),URL.revokeObjectURL(q),ze(t("toastExportedBrowser"))},mc=async c=>{for(let a=0;a<c.length;a++){const x=c[a],q=await x.text(),ye={id:`file-${Date.now()}-${a}`,name:x.name,path:`/${x.name}`,isFolder:!1,content:q,parentId:null};He.value.push(ye)}ze(t("toastImported"))};function cs(c,a){for(const x of c){if(x.id===a)return x;if(x.isFolder&&x.children){const q=cs(x.children,a);if(q)return q}}return null}function _i(c){const a=cs(He.value,c);return a?a.path:""}function Go(c,a){const x=c.findIndex(q=>q.id===a);if(x!==-1)return c.splice(x,1),!0;for(const q of c)if(q.isFolder&&q.children&&Go(q.children,a))return!0;return!1}function Vo(c,a,x){if(c.children)for(const q of c.children)q.path=q.path.replace(a,x),q.isFolder&&Vo(q,a,x)}function Oa(c,a){return c.children?c.children.some(x=>x.id===a||Oa(x,a)):!1}function Na(c){var x;const a=M.value.find(q=>q.fileId===c.id);a&&(a.path=c.path,a.name=c.name),(x=c.children)==null||x.forEach(Na)}const fc=async(c,a)=>{if(c.parentId===a)return;const x=a?cs(He.value,a):null;if(a&&(!x||!x.isFolder)||x&&(x.id===c.id||c.isFolder&&Oa(c,x.id)))return;if(x&&x.children===void 0&&(x.children=[],tt.value))try{const xe=await _e.readDirectory(wt(tt.value,x.path));x.children=ms(xe,x.id,x.path)}catch{}if((x?x.children??[]:He.value).some(xe=>xe.id!==c.id&&xe.name.toLowerCase()===c.name.toLowerCase())){ze(t("moveNameConflict"));return}const ye=c.path;if(Go(He.value,c.id)){if(c.parentId=x?x.id:null,c.path=x?`${x.path}/${c.name}`:`/${c.name}`,Vo(c,ye,c.path),x?(x.children||(x.children=[]),x.children.push(c),x.isOpen=!0,so(x.children)):(He.value.push(c),so(He.value)),Na(c),tt.value){const xe=x?wt(tt.value,x.path):tt.value;_e.movePath(wt(tt.value,ye),xe).then(()=>{bi(),(Kt(ye)||Kt(c.path))&&Bn()}).catch(()=>{})}nt.syncFileSystem(He.value)}},gc=_E({getActiveTab:()=>rt.value,runCode:(c,a,x,q)=>nt.runCode(c,a,x,q),getWorkspaceItems:()=>He.value,getDemoMode:()=>Se.value.demoMode,pushConsole:c=>{Pt.value.push(c)},showToast:ze,setActiveNavTab:c=>{F.value=c},openQuizExternally:c=>{var a;(a=Yo.value)==null||a.openQuizExternally(c)},quizData:{getResult:(c,a)=>hs(c,a),setResult:(c,a,x)=>Ol(c,a,x),syncCompletion:c=>ga(c)}}),{activeTutorialTopicId:Da,activeTutorialSource:Ko,activeQuizPassed:hc,quizCompareDialog:ao,quizCompareRows:Ma,setTutorialTopicId:Qo,clearTutorialSource:vc,beginTutorialLoad:yc,handleCheckAnswerClick:bc}=gc,Fa=()=>{const c=Ko.value,a=rt.value;!(c!=null&&c.isQuiz)||!c.questionId||!a||a.name!=="tutorial_demo.py"||sa(c.id,c.questionId,a.content||"")};let ro=null;qe(()=>{var c;return(c=rt.value)==null?void 0:c.content},c=>{var x;const a=Ko.value;!(a!=null&&a.isQuiz)||!a.questionId||((x=rt.value)==null?void 0:x.name)!=="tutorial_demo.py"||(ro!==null&&window.clearTimeout(ro),ro=window.setTimeout(()=>{sa(a.id,a.questionId||"",c||""),ro=null},400))});const lo=W(()=>{var xe,Xe;const c=Ko.value;if(!(c!=null&&c.isQuiz)||!c.question||!c.questionId||((xe=rt.value)==null?void 0:xe.name)!=="tutorial_demo.py")return null;const a=((Xe=Xn(c.id))==null?void 0:Xe.questions)||[],x=a.filter(at=>at.type==="code"),q=x.findIndex(at=>at.id===c.questionId),ye=q>=0?x[q]:null;return{topicId:c.id,topicTitle:c.title.replace(t("quizSuffix"),""),questionId:c.questionId,questionNumber:q>=0?a.length-x.length+q+1:void 0,question:c.question,hint:c.hint,starterCode:(ye==null?void 0:ye.type)==="code"?ye.starterCode:void 0,expectedOutput:c.expectedOutput,passed:hc.value}}),_c=()=>{Fa(),bc()},xc=()=>{lo.value&&(Re.setItem("python_you_quiz_focus_topic",lo.value.topicId),li(lo.value.topicId))},Wa=c=>{if(nn.value){ze(t("mobileTutorialOnly"));return}const a=typeof c=="string"?null:c,x=!!(a!=null&&a.isQuiz);Fa();let q=He.value.find(en=>en.name==="tutorial_demo.py");const ye=M.value.find(en=>q&&(en.fileId===q.id||en.path===q.path)||en.path==="/tutorial_demo.py");if(!x){const en=((ye==null?void 0:ye.content)??(q==null?void 0:q.content)??"").trim(),Hs=(typeof c=="string"?c:c.code).trim();if(en&&en!==Hs&&!window.confirm(t("confirmOverwriteDemo")))return}const{code:xe,topicId:Xe,isQuiz:at,questionId:St,bufferKey:ds,prevBufferKey:Y}=yc(c);let Ye=null;if(ye){const en=At.value.find(Hs=>Hs.id===Nt.value);if(en!=null&&en.tabIds.includes(ye.id))Ye={tabId:ye.id,groupId:en.id};else{const Hs=At.value.find(Rc=>Rc.activeTabId===ye.id);if(!Hs)return;Ye={tabId:ye.id,groupId:Hs.id}}}const wi=at&&!!St&&!!ye&&Y===ds,Bs=(at&&St?n1(Xe,St):"")||xe;q||(q={id:"tutorial_demo_"+Date.now(),name:"tutorial_demo.py",path:"/tutorial_demo.py",isFolder:!1,content:Bs},He.value.push(q)),wi||(q.content=Bs,tt.value&&Bo(q,wt(tt.value,"/tutorial_demo.py"),Bs),ye&&$s(q,Bs,!0)),at&&St&&sa(Xe,St,wi&&(ye==null?void 0:ye.content)||Bs),F.value="explorer",Ye?un(Ye.tabId,Ye.groupId):xt(q),x&&ai.value&&Ls(),ze(t(wi?"toastTutorialCodeKept":"toastTutorialCodeLoaded"))},Yo=$(null),Ua=W(()=>{var c;return!!((c=rt.value)!=null&&c.name.endsWith(".py"))});let qn=null;const wc=c=>{for(const a of c)if(a instanceof HTMLElement){const x=getComputedStyle(a);if((x.overflowY==="auto"||x.overflowY==="scroll")&&(a.scrollHeight>a.clientHeight+1||a.scrollWidth>a.clientWidth+1)){const ye=a.getRootNode();return ye instanceof ShadowRoot&&ye.host instanceof HTMLElement?ye.host:a}}return null},kc=c=>{const a=wc(c.composedPath());a!==qn&&(qn==null||qn.classList.remove("scroll-hover"),qn=a,a==null||a.classList.add("scroll-hover"))},Tc=()=>{qn==null||qn.classList.remove("scroll-hover"),qn=null},Ec=(c,a)=>{a&&(i[c]=a)},Ic=c=>{delete i[c]},Sc=(c,a)=>{Wn[c]=a,c===Nt.value&&(p.value=a)},Pc=c=>{const{tabId:a,fromGroupId:x,target:q}=c;if(q.kind==="tab"){pn(a,q.groupId,q.index,x);return}if(q.edge==="center"){x!==q.groupId&&pn(a,q.groupId,void 0,x);return}const ye=q.edge==="left"||q.edge==="right"?"horizontal":"vertical",xe=q.edge==="left"||q.edge==="top"?"before":"after";_n(q.groupId,ye,a,!0,xe,x)},Cc=c=>{const a=B.value.tabTarget;a&&_n(a.groupId,c,a.tabId,!1,"after")},$c=c=>{const a=B.value.tabGroupId;if(!a)return;const x=At.value.find(q=>q.id===a);_n(a,c,(x==null?void 0:x.activeTabId)||null,!1,"after")},qc=Ts({openTabs:M,groups:At,layout:yn,activeGroupId:Nt,detachedGroupIds:Bt,focusedArea:xn,config:Se,codeTheme:Me,workspaceItems:He,sessionCursors:de,editorCommand:o,actions:{registerEditor:Ec,unregisterEditor:Ic,setActiveGroup:c=>{xn.value="editor",Tt(c)},selectTab:(c,a)=>un(a,c),closeTab:(c,a)=>Rt(c,a),contentChange:si,saveTab:Lt,cursorChange:f,addConsoleOutput:c=>Pt.value.push(c),contextmenuEditor:c=>oe(c,"editor"),contextmenuTab:De,contextmenuTabBar:ue,jumpToFile:tc,showToast:ze,undoState:Sc,copyResult:y,dropTab:Pc,setRatio:zo,collapseSplit:Bi,splitActive:bn,splitGroupAt:(c,a,x="after")=>{const q=At.value.find(ye=>ye.id===c);_n(c,a,(q==null?void 0:q.activeTabId)||null,!1,x)},detachGroup:Ns,reattachGroup:ns,closeGroup:zt}});Mc("editorCtx",qc);const ja=c=>{const a=c.target;a!=null&&a.closest(".terminal-pane")?xn.value="terminal":a!=null&&a.closest(".editor-group-wrap")&&(xn.value="editor")};let xi=null;return Ut(async()=>{document.addEventListener("contextmenu",c=>{c.preventDefault()}),document.addEventListener("focusin",ja,!0),document.addEventListener("mousedown",P,!0),document.addEventListener("mouseover",kc),document.addEventListener("mouseleave",Tc),document.addEventListener("keydown",Oe),xi=await fE(Yi),await te(),V=await tE(c=>{v.value=c}),F.value==="explorer"&&ut(z)}),dn(()=>{xi==null||xi(),xi=null,V==null||V(),V=null,ss.removeEventListener("change",Vt),document.removeEventListener("focusin",ja,!0),document.removeEventListener("keydown",Oe),G==null||G.disconnect(),G=null,lr(null)}),(c,a)=>{var x,q,ye,xe,Xe,at,St,ds;return m(),h("div",{class:$e(["app-container",{"is-mobile-tutorial":nn.value}])},[nn.value?H("",!0):(m(),h("m3e-nav-rail",wE,[s("m3e-nav-item",{"data-tab":"explorer",selected:F.value==="explorer",onClick:a[0]||(a[0]=Y=>F.value="explorer")},[a[92]||(a[92]=s("span",{slot:"icon",class:"material-symbols-rounded"},"code",-1)),a[93]||(a[93]=s("span",{slot:"selected-icon",class:"material-symbols-rounded-fill"},"code",-1)),he(" "+d(r(t)("explorer")),1)],8,kE),s("m3e-nav-item",{"data-tab":"tutorial",selected:F.value==="tutorial",onClick:a[1]||(a[1]=Y=>F.value="tutorial")},[a[94]||(a[94]=s("span",{slot:"icon",class:"material-symbols-rounded"},"school",-1)),a[95]||(a[95]=s("span",{slot:"selected-icon",class:"material-symbols-rounded-fill"},"school",-1)),he(" "+d(r(t)("navTutorial")),1)],8,TE),Et.value?H("",!0):(m(),h("m3e-nav-item",{key:0,"data-tab":"console",selected:F.value==="console",onClick:a[2]||(a[2]=Y=>F.value="console")},[a[96]||(a[96]=s("span",{slot:"icon",class:"material-symbols-rounded"},"terminal",-1)),a[97]||(a[97]=s("span",{slot:"selected-icon",class:"material-symbols-rounded-fill"},"terminal",-1)),he(" "+d(r(t)("navConsole")),1)],8,EE)),Et.value?H("",!0):(m(),h("m3e-nav-item",{key:1,"data-tab":"packages",selected:F.value==="packages",onClick:a[3]||(a[3]=Y=>F.value="packages")},[a[98]||(a[98]=s("span",{slot:"icon",class:"material-symbols-rounded"},"package_2",-1)),a[99]||(a[99]=s("span",{slot:"selected-icon",class:"material-symbols-rounded-fill"},"package_2",-1)),he(" "+d(r(t)("navPackages")),1)],8,IE)),(m(!0),h(ge,null,Le(Ms.value,Y=>(m(),h("m3e-nav-item",{key:`plugin-nav-${Y.pluginId}-${Y.panel.id}`,"data-tab":`plugin:${Y.pluginId}:${Y.panel.id}`,selected:F.value===`plugin:${Y.pluginId}:${Y.panel.id}`,onClick:Ye=>F.value=`plugin:${Y.pluginId}:${Y.panel.id}`},[s("span",PE,d(Y.panel.icon||"extension"),1),s("span",CE,d(Y.panel.icon||"extension"),1),he(" "+d(Y.panel.title),1)],8,SE))),128)),(m(!0),h(ge,null,Le(st.value,Y=>(m(),h("m3e-nav-item",{key:`plugin-action-nav-${Y.id}`,"data-tab":Y.id,onClick:Ye=>Dt(Y.id)},[s("span",qE,d(Y.icon||"extension"),1),he(" "+d(Y.title),1)],8,$E))),128)),s("m3e-nav-item",{class:"nav-rail-settings","data-tab":"settings",selected:F.value==="settings",onClick:a[4]||(a[4]=Y=>F.value="settings")},[a[100]||(a[100]=s("span",{slot:"icon",class:"material-symbols-rounded"},"settings",-1)),a[101]||(a[101]=s("span",{slot:"selected-icon",class:"material-symbols-rounded-fill"},"settings",-1)),he(" "+d(r(t)("navSettings")),1)],8,RE)])),s("div",{class:"app-main-column",onClick:ct},[nn.value?H("",!0):(m(),h("div",LE,[F.value==="explorer"?(m(),h("div",{key:0,class:"app-top-menu-bar",onClick:a[18]||(a[18]=it(()=>{},["stop"]))},[s("m3e-menu",AE,[s("m3e-menu-item",{onClick:a[5]||(a[5]=Y=>io(null,"untitled.py"))},[a[102]||(a[102]=s("span",{slot:"icon",class:"material-symbols-rounded"},"note_add",-1)),he(" "+d(r(t)("newFile")),1)]),s("m3e-menu-item",{onClick:a[6]||(a[6]=Y=>oo(null,"new_folder"))},[a[103]||(a[103]=s("span",{slot:"icon",class:"material-symbols-rounded"},"create_new_folder",-1)),he(" "+d(r(t)("newFolder")),1)]),a[108]||(a[108]=s("m3e-divider",null,null,-1)),s("m3e-menu-item",{onClick:D},[a[104]||(a[104]=s("span",{slot:"icon",class:"material-symbols-rounded"},"file_open",-1)),he(" "+d(r(t)("openFile")),1)]),s("m3e-menu-item",{onClick:be},[a[105]||(a[105]=s("span",{slot:"icon",class:"material-symbols-rounded"},"folder_open",-1)),he(" "+d(r(t)("openFolder")),1)]),a[109]||(a[109]=s("m3e-divider",null,null,-1)),s("m3e-menu-item",{onClick:a[7]||(a[7]=Y=>r(j)&&r(Lt)(r(j)))},[a[106]||(a[106]=s("span",{slot:"icon",class:"material-symbols-rounded"},"save",-1)),he(" "+d(r(t)("save")),1)]),Ce.value?(m(),h("m3e-menu-item",{key:0,onClick:a[8]||(a[8]=Y=>r(rt)&&pc(r(rt)))},[a[107]||(a[107]=s("span",{slot:"icon",class:"material-symbols-rounded"},"download",-1)),he(" "+d(r(t)("downloadFile")),1)])):H("",!0)]),s("m3e-menu",zE,[s("m3e-menu-item",{onClick:a[9]||(a[9]=Y=>r(l)("copy"))},[a[110]||(a[110]=s("span",{slot:"icon",class:"material-symbols-rounded"},"content_copy",-1)),he(" "+d(r(t)("copy")),1)]),s("m3e-menu-item",{onClick:a[10]||(a[10]=Y=>r(l)("cut"))},[a[111]||(a[111]=s("span",{slot:"icon",class:"material-symbols-rounded"},"content_cut",-1)),he(" "+d(r(t)("cut")),1)]),s("m3e-menu-item",{onClick:a[11]||(a[11]=Y=>r(l)("paste"))},[a[112]||(a[112]=s("span",{slot:"icon",class:"material-symbols-rounded"},"content_paste",-1)),he(" "+d(r(t)("paste")),1)]),a[115]||(a[115]=s("m3e-divider",null,null,-1)),s("m3e-menu-item",{onClick:a[12]||(a[12]=Y=>r(l)("find"))},[a[113]||(a[113]=s("span",{slot:"icon",class:"material-symbols-rounded"},"search",-1)),he(" "+d(r(t)("find")),1)]),s("m3e-menu-item",{onClick:a[13]||(a[13]=Y=>r(l)("replace"))},[a[114]||(a[114]=s("span",{slot:"icon",class:"material-symbols-rounded"},"find_replace",-1)),he(" "+d(r(t)("replace")),1)])]),s("m3e-menu",OE,[s("m3e-menu-item",{onClick:As},[a[116]||(a[116]=s("span",{slot:"icon",class:"material-symbols-rounded"},"restart_alt",-1)),he(" "+d(r(t)("resetLayout")),1)]),a[122]||(a[122]=s("m3e-divider",null,null,-1)),s("m3e-menu-item",{onClick:a[14]||(a[14]=Y=>r(bn)("horizontal"))},[a[117]||(a[117]=s("span",{slot:"icon",class:"material-symbols-rounded"},"splitscreen_right",-1)),he(" "+d(r(t)("splitEditorRight")),1)]),s("m3e-menu-item",{onClick:a[15]||(a[15]=Y=>r(bn)("vertical"))},[a[118]||(a[118]=s("span",{slot:"icon",class:"material-symbols-rounded"},"splitscreen_bottom",-1)),he(" "+d(r(t)("splitEditorDown")),1)]),Et.value?H("",!0):(m(),h("m3e-menu-item",{key:0,disabled:Os(r(Nt)),onClick:a[16]||(a[16]=Y=>Ns(r(Nt)))},[a[119]||(a[119]=s("span",{slot:"icon",class:"material-symbols-rounded"},"open_in_new",-1)),he(" "+d(r(t)("detachGroupFromLayout")),1)],8,NE)),a[123]||(a[123]=s("m3e-divider",null,null,-1)),s("m3e-menu-item",{disabled:r(At).length<=1,onClick:a[17]||(a[17]=Y=>r(zt)(r(Nt)))},[a[120]||(a[120]=s("span",{slot:"icon",class:"material-symbols-rounded"},"close",-1)),he(" "+d(r(t)("closeEditorGroup")),1)],8,DE),s("m3e-menu-item",{onClick:kn},[a[121]||(a[121]=s("span",{slot:"icon",class:"material-symbols-rounded"},"grid_view",-1)),he(" "+d(r(t)("resetPaneSizes")),1)])]),s("m3e-button",ME,[s("m3e-menu-trigger",FE,d(r(t)("fileMenu")),1)]),s("m3e-button",WE,[s("m3e-menu-trigger",UE,d(r(t)("editMenu")),1)]),s("m3e-button",jE,[s("m3e-menu-trigger",BE,d(r(t)("layoutMenu")),1)])])):(m(),h("div",HE,[...a[124]||(a[124]=[s("span",null,"Python You",-1)])])),s("div",GE,[Et.value?H("",!0):(m(),h("m3e-icon-button",{key:0,id:"titlebar-minimize",size:"extra-small",title:r(t)("minimize"),onClick:a[19]||(a[19]=(...Y)=>r(Fr)&&r(Fr)(...Y))},[...a[125]||(a[125]=[s("span",{class:"material-symbols-rounded"},"minimize",-1)])],8,VE)),Et.value?H("",!0):(m(),h("m3e-icon-button",{key:1,id:"titlebar-maximize",size:"extra-small",title:v.value?r(t)("restoreWindow"):r(t)("maximize"),onClick:ee},[s("span",QE,d(v.value?"select_window":"crop_7_5"),1)],8,KE)),Et.value?H("",!0):(m(),h("m3e-icon-button",{key:2,id:"titlebar-close",size:"extra-small",title:r(t)("close"),onClick:a[20]||(a[20]=(...Y)=>r(Wr)&&r(Wr)(...Y))},[...a[126]||(a[126]=[s("span",{class:"material-symbols-rounded"},"close",-1)])],8,YE))])])),s("div",JE,[Et.value&&!nn.value?(m(),h("div",XE,[a[127]||(a[127]=s("span",{class:"material-symbols-rounded web-env-icon"},"info",-1)),s("span",null,d(r(t)("webEnvBanner")),1)])):H("",!0),F.value==="explorer"?(m(),h("div",ZE,[s("div",e3,[s("m3e-icon-button",{variant:"standard",size:"extra-small",title:r(t)("newFileTooltip"),onClick:We},[...a[128]||(a[128]=[s("span",{class:"material-symbols-rounded"},"note_add",-1)])],8,t3),s("m3e-icon-button",{variant:"standard",size:"extra-small",title:r(t)("newFolderTooltip"),onClick:Je},[...a[129]||(a[129]=[s("span",{class:"material-symbols-rounded"},"create_new_folder",-1)])],8,n3),s("m3e-icon-button",{size:"extra-small",disabled:!((x=r(rt))!=null&&x.isDirty),title:`${r(t)("save")} (Ctrl+S)`,onClick:a[21]||(a[21]=Y=>r(rt)&&r(Lt)(r(rt).id))},[...a[130]||(a[130]=[s("span",{class:"material-symbols-rounded"},"save",-1)])],8,s3),s("m3e-icon-button",{size:"extra-small",class:"marginBtn",disabled:!r(p).canUndo,title:r(t)("undoTitle"),onClick:a[22]||(a[22]=Y=>{var Ye;return(Ye=Xt.value)==null?void 0:Ye.undo()})},[...a[131]||(a[131]=[s("span",{class:"material-symbols-rounded"},"undo",-1)])],8,i3),s("m3e-icon-button",{size:"extra-small",disabled:!r(p).canRedo,title:r(t)("redoTitle"),onClick:a[23]||(a[23]=Y=>{var Ye;return(Ye=Xt.value)==null?void 0:Ye.redo()})},[...a[132]||(a[132]=[s("span",{class:"material-symbols-rounded"},"redo",-1)])],8,o3)]),s("div",a3,[s("m3e-icon-button",{size:"extra-small",disabled:!r(rt),title:r(t)("fontSizeIncrease"),onClick:a[24]||(a[24]=Y=>Ra(1))},[...a[133]||(a[133]=[s("span",{class:"material-symbols-rounded"},"text_increase",-1)])],8,r3),s("m3e-icon-button",{size:"extra-small",disabled:!r(rt),title:r(t)("fontSizeDecrease"),onClick:a[25]||(a[25]=Y=>Ra(-1))},[...a[134]||(a[134]=[s("span",{class:"material-symbols-rounded"},"text_decrease",-1)])],8,l3),s("m3e-icon-button",{class:"marginBtn",size:"extra-small",disabled:!r(rt),title:r(t)("find"),onClick:a[26]||(a[26]=Y=>r(l)("find"))},[...a[135]||(a[135]=[s("span",{class:"material-symbols-rounded"},"search",-1)])],8,c3),s("m3e-icon-button",{size:"extra-small",disabled:!r(rt),title:r(t)("replace"),onClick:a[27]||(a[27]=Y=>r(l)("replace"))},[...a[136]||(a[136]=[s("span",{class:"material-symbols-rounded"},"find_replace",-1)])],8,d3),s("m3e-icon-button",{size:"extra-small",disabled:!Ua.value,title:r(t)("formatDoc"),onClick:a[28]||(a[28]=Y=>{var Ye;return(Ye=Xt.value)==null?void 0:Ye.formatDocument()})},[...a[137]||(a[137]=[s("span",{class:"material-symbols-rounded"},"bolt_boost",-1)])],8,u3)]),Ne.value.length?(m(),h("div",p3,[(m(!0),h(ge,null,Le(Ne.value,Y=>(m(),h("m3e-icon-button",{key:Y.id,size:"extra-small",title:Y.title,onClick:Ye=>Mt(Y.id)},[s("span",f3,d(Y.icon),1)],8,m3))),128))])):H("",!0),s("div",g3,[r(nt).isRunning.value&&r(nt).capabilities.value.interrupt!=="none"?(m(),h("m3e-button",{key:0,variant:"outlined",size:"extra-small",class:"stopBtn",width:"wide",title:r(t)("stopCode"),onClick:a[29]||(a[29]=Y=>{var Ye;return(Ye=Xt.value)==null?void 0:Ye.stopCode()})},[a[138]||(a[138]=s("span",{slot:"icon",class:"material-symbols-rounded-fill"},"stop",-1)),he(" "+d(r(t)("stopCode")),1)],8,h3)):(m(),h("m3e-button",{key:1,variant:"filled",size:"extra-small",class:"runBtn",width:"wide",disabled:!r(rt),title:r(t)("runCode"),onClick:a[30]||(a[30]=Y=>{var Ye;return(Ye=Xt.value)==null?void 0:Ye.runCode()})},[a[139]||(a[139]=s("span",{slot:"icon",class:"material-symbols-rounded-fill"},"play_arrow",-1)),he(" "+d(r(t)("runCode")),1)],8,v3))]),s("div",y3,[s("m3e-icon-button",{size:"extra-small",disabled:!ai.value,title:r(t)("openTutorialPane"),onClick:Ls},[...a[140]||(a[140]=[s("span",{class:"material-symbols-rounded"},"school",-1)])],8,b3),s("m3e-icon-button",{size:"extra-small",class:"marginBtn",title:r(t)("helpTitle"),onClick:a[31]||(a[31]=Y=>vi.value=!0)},[...a[141]||(a[141]=[s("span",{class:"material-symbols-rounded"},"help",-1)])],8,_3)])])):H("",!0),F.value==="explorer"?(m(),ot(yo,{key:2,class:"workspace-split-pane",value:w.value,min:0,max:55,"start-min-px":mo,animated:"","onUpdate:value":we,onCollapse:me,onExpand:Be},{default:rn(()=>{var Y;return[s("div",{ref_key:"treePaneRef",ref:C,class:$e(["tree-pane",{"is-collapsed":ae.value}])},[Fe(fu,{ref_key:"fileTreeRef",ref:I,"workspace-items":He.value,"active-file-id":((Y=r(rt))==null?void 0:Y.fileId)||null,"workspace-root":tt.value,onSelectFile:za,onToggleFolder:lc,onCreateFile:io,onCreateFolder:oo,onRenameItem:cc,onDeleteItem:et,onMoveItem:fc,onRefreshWorkspace:oc,onShowToast:ze,onContextmenuFiletree:a[32]||(a[32]=(Ye,wi)=>oe(Ye,"filetree",wi))},null,8,["workspace-items","active-file-id","workspace-root"])],2),Fe(yo,{class:"workbench-tutorial-split",orientation:"horizontal",value:Zt.value,min:45,max:100,"end-min-px":Si,animated:"","onUpdate:value":Rs,onExpand:wn},{default:rn(()=>[s("div",{ref_key:"workbenchSplitRef",ref:Te,class:"workbench-split-host"},[Fe(yo,{orientation:"vertical",value:Ke.value,max:100,"onUpdate:value":le},{default:rn(()=>[Fe(Mm,{node:r(yn)},null,8,["node"]),s("div",{class:$e(["terminal-pane",{"is-focused":xn.value==="terminal"}]),onPointerdownCapture:Vi,onFocusin:Vi},[Fe(If,{outputs:Pt.value,"code-theme":Me.value,"demo-mode":!!Se.value.demoMode,onClear:a[33]||(a[33]=Ye=>Pt.value=[]),onAddConsoleOutput:a[34]||(a[34]=Ye=>Pt.value.push(Ye)),onAddLog:a[35]||(a[35]=Ye=>Un.value.push(Ye)),onContextmenuTerminal:a[36]||(a[36]=Ye=>oe(Ye,"terminal",null,"run"))},null,8,["outputs","code-theme","demo-mode"]),a[142]||(a[142]=s("div",{class:"terminal-focus-ring","aria-hidden":"true"},null,-1))],34)]),_:1},8,["value"])],512),Fe(Tx,{"topic-id":r(Da),"code-theme":Me.value,"quiz-task":lo.value,collapsed:ai.value,onCollapse:No,onReturnToQuiz:xc,onCheckAnswer:_c,onLoadCodeToEditor:Wa,onOpenQuiz:li,onSelectTopic:r(Qo),onContextmenuTutorial:a[37]||(a[37]=Ye=>oe(Ye,"tutorial"))},null,8,["topic-id","code-theme","quiz-task","collapsed","onSelectTopic"])]),_:1},8,["value"])]}),_:1},8,["value"])):(m(),h("main",x3,[F.value==="tutorial"?(m(),ot(G_,{key:0,ref_key:"tutorialViewRef",ref:Yo,"active-topic-id-prop":r(Da),"code-theme":Me.value,mobile:nn.value,dark:jo.value,onToggleTheme:sc,onUpdateActiveTopic:r(Qo),onLoadCodeToEditor:Wa,onOpenEditorPane:Ls,onContextmenuTutorial:a[38]||(a[38]=Y=>oe(Y,"tutorial"))},null,8,["active-topic-id-prop","code-theme","mobile","dark","onUpdateActiveTopic"])):F.value==="console"?(m(),ot(Kf,{key:1,config:Se.value,logs:Un.value,"code-theme":Me.value,onAddLog:a[39]||(a[39]=Y=>Un.value.push(Y)),onClearLogs:a[40]||(a[40]=Y=>Un.value=[]),onAddConsoleOutput:a[41]||(a[41]=Y=>Pt.value.push(Y)),onContextmenuTerminal:a[42]||(a[42]=Y=>oe(Y,"terminal",null,"repl"))},null,8,["config","logs","code-theme"])):F.value==="packages"?(m(),ot(rh,{key:2,"workspace-files":He.value,onAddConsoleOutput:a[43]||(a[43]=Y=>Pt.value.push(Y)),onShowToast:ze},null,8,["workspace-files"])):F.value==="settings"?(m(),ot(qT,{key:3,config:Se.value,"update-dialog-trigger":Ie.value},null,8,["config","update-dialog-trigger"])):is.value?(m(),ot(zT,{key:4,"plugin-id":is.value.pluginId,"panel-id":is.value.panel.id,title:is.value.panel.title,icon:is.value.panel.icon},null,8,["plugin-id","panel-id","title","icon"])):H("",!0)]))]),nn.value?H("",!0):(m(),ot(C2,{key:1,"engine-label":Ds.value,"has-update":fi.value,"cursor-line":r(u).line,"cursor-col":r(u).col,"show-cursor":F.value==="explorer"&&!!r(rt),"plugin-items":vt.value,onOpenInterpreter:a[44]||(a[44]=Y=>sn.value=!0),onNavigateToUpdate:Mo,onOpenCommandPalette:a[45]||(a[45]=Y=>ne.value=!0),onPluginItemClick:gn,onClick:a[46]||(a[46]=it(()=>{},["stop"]))},null,8,["engine-label","has-update","cursor-line","cursor-col","show-cursor","plugin-items"]))]),Fe(J2,{show:k.value,status:r(t)(R.value)},null,8,["show","status"]),s("m3e-dialog",{open:ie.value,onCancel:a[48]||(a[48]=Y=>ie.value=!1),onClosed:a[49]||(a[49]=Y=>ie.value=!1)},[s("span",k3,[a[143]||(a[143]=s("span",{class:"material-symbols-rounded m3e-dialog-icon is-danger"},"warning",-1)),s("span",T3,d(r(t)("confirmDeleteTitle")),1)]),s("p",E3,d(Ae.value),1),s("div",I3,[s("m3e-button",{variant:"text",size:"small",onClick:a[47]||(a[47]=Y=>ie.value=!1)},d(r(t)("cancel")),1),s("m3e-button",{class:"dialog-danger-btn",variant:"filled",size:"small",onClick:dc},d(r(t)("delete")),1)])],40,w3),s("m3e-dialog",{open:r(Ee).isOpen,onCancel:a[53]||(a[53]=(...Y)=>r(Cn)&&r(Cn)(...Y)),onClosed:a[54]||(a[54]=(...Y)=>r(Cn)&&r(Cn)(...Y))},[s("span",P3,[a[144]||(a[144]=s("span",{class:"material-symbols-rounded m3e-dialog-icon"},"save",-1)),s("span",C3,d(r(t)("unsavedChangesTitle")),1)]),s("p",$3,d(r(t)("unsavedChangesMsg").replace("{name}",r(Ee).tabName)),1),s("div",q3,[s("m3e-button",{variant:"text",size:"small",onClick:a[50]||(a[50]=(...Y)=>r(Cn)&&r(Cn)(...Y))},d(r(t)("cancel")),1),s("m3e-button",{variant:"outlined",size:"small",onClick:a[51]||(a[51]=(...Y)=>r(Ui)&&r(Ui)(...Y))},d(r(t)("dontSave")),1),s("m3e-button",{variant:"filled",size:"small",onClick:a[52]||(a[52]=(...Y)=>r(Wi)&&r(Wi)(...Y))},d(r(t)("save")),1)])],40,S3),s("m3e-dialog",{open:!!r(Ge),onCancel:a[57]||(a[57]=(...Y)=>r(Mn)&&r(Mn)(...Y)),onClosed:a[58]||(a[58]=(...Y)=>r(Mn)&&r(Mn)(...Y))},[s("span",L3,[a[145]||(a[145]=s("span",{class:"material-symbols-rounded m3e-dialog-icon is-danger"},"sync_problem",-1)),s("span",A3,d(r(t)("conflictTitle")),1)]),s("p",z3,d(r(n)("conflictMsg",{name:((q=r(Ge))==null?void 0:q.name)||""})),1),s("div",O3,[s("m3e-button",{variant:"text",size:"small",onClick:a[55]||(a[55]=(...Y)=>r(Mn)&&r(Mn)(...Y))},d(r(t)("cancel")),1),s("m3e-button",{variant:"filled",size:"small",onClick:a[56]||(a[56]=(...Y)=>r(es)&&r(es)(...Y))},d(r(t)("conflictOverwrite")),1)])],40,R3),s("m3e-dialog",{open:!!r(In),onCancel:a[61]||(a[61]=Y=>r(ki)(!1)),onClosed:a[62]||(a[62]=Y=>r(ki)(!1))},[s("span",D3,[s("span",M3,d((ye=r(In))!=null&&ye.canInstall?"download":"block"),1),s("span",F3,d((xe=r(In))!=null&&xe.canInstall?r(t)("depsConfirmTitle"):r(t)("depsUnsupportedTitle")),1)]),(Xe=r(In))!=null&&Xe.canInstall?(m(),h(ge,{key:0},[s("p",W3,d(r(n)("depsConfirmMsg",{packages:r(In).packages.join("、")})),1),s("p",U3,d(r(t)("pkgConfirmRisk")),1)],64)):(m(),h(ge,{key:1},[s("p",j3,d(r(t)("depsUnsupportedMsg").replace("{packages}",((at=r(In))==null?void 0:at.packages.join("、"))||"")),1),s("p",B3,d(Et.value?r(t)("depsUnsupportedHintWeb"):r(t)("depsUnsupportedHint")),1)],64)),s("div",H3,[s("m3e-button",{variant:"text",size:"small",onClick:a[59]||(a[59]=Y=>r(ki)(!1))},d((St=r(In))!=null&&St.canInstall?r(t)("cancel"):r(t)("helpGotIt")),1),(ds=r(In))!=null&&ds.canInstall?(m(),h("m3e-button",{key:0,variant:"filled",size:"small",onClick:a[60]||(a[60]=Y=>r(ki)(!0))},d(r(t)("depsConfirmInstall")),1)):r(_e).available()?(m(),h("m3e-button",{key:1,variant:"outlined",size:"small",onClick:Zi},[a[146]||(a[146]=s("span",{slot:"icon",class:"material-symbols-rounded"},"download",-1)),he(" "+d(r(t)("depsInstallPython")),1)])):H("",!0)])],40,N3),s("m3e-dialog",{class:"interpreter-dialog",open:sn.value,onCancel:a[64]||(a[64]=Y=>sn.value=!1),onClosed:a[65]||(a[65]=Y=>sn.value=!1)},[s("span",V3,[a[147]||(a[147]=s("span",{class:"material-symbols-rounded m3e-dialog-icon"},"terminal",-1)),s("span",K3,d(r(t)("interpreter")),1)]),s("div",Q3,[s("p",Y3,d(Tn.value||Ds.value||r(t)("engineLabelDefault")),1),Et.value?(m(),h("p",J3,d(r(t)("interpreterWebOnly")),1)):H("",!0),Et.value?H("",!0):(m(),h("m3e-select",{key:1,class:"theme-select",onChange:$n},[s("m3e-option",{value:"auto",selected:!Se.value.interpreter||Se.value.interpreter==="auto"},d(r(t)("interpreterAuto")),9,X3),s("m3e-option",{value:"pyodide",selected:Se.value.interpreter==="pyodide"},d(r(t)("interpreterPyodide")),9,Z3),s("m3e-optgroup",null,[s("span",eI,d(r(t)("interpreterLocal")),1),(m(!0),h(ge,null,Le(r(pt).versions.value,Y=>(m(),h("m3e-option",{key:Y.id,value:Y.id,selected:Se.value.interpreter===Y.id},[s("span",nI,[s("span",null,d(Y.label),1),Y.path?(m(),h("span",sI,d(Y.path),1)):H("",!0)])],8,tI))),128))])],32)),Kl.value?(m(),h("div",iI,[s("m3e-list",oI,[s("m3e-list-item",null,[a[148]||(a[148]=s("span",{slot:"leading",class:"material-symbols-rounded"},"warning",-1)),he(" "+d(r(t)("pythonGuideTitle"))+" ",1),s("span",aI,d(Jl.value),1)]),s("div",rI,[s("m3e-select",{class:"python-guide-select",disabled:En.value!=="idle",onChange:Yl},[(m(!0),h(ge,null,Le(eo.value,Y=>(m(),h("m3e-option",{key:Y,value:Y,selected:hi.value===Y}," Python "+d(Y),9,cI))),128))],40,lI),En.value==="idle"?(m(),h("m3e-button",{key:0,class:"python-guide-primary",variant:"filled",size:"small",disabled:!hi.value,onClick:Zl},[a[149]||(a[149]=s("span",{slot:"icon",class:"material-symbols-rounded"},"download",-1)),he(" "+d(r(t)("pythonGuideDownload")),1)],8,dI)):En.value==="installing"?(m(),h("m3e-button",{key:1,class:"python-guide-secondary",variant:"outlined",size:"small",onClick:ec},d(r(t)("pythonGuideRescan")),1)):(m(),h("span",uI,d(Vn.value===null?r(t)("pythonGuideDownloading"):Vn.value+"%"),1))])])])):H("",!0)]),s("div",pI,[r(_e).available()?(m(),h("m3e-button",{key:0,variant:"outlined",size:"small",onClick:Gn},[a[150]||(a[150]=s("span",{slot:"icon",class:"material-symbols-rounded"},"add",-1)),he(" "+d(r(t)("interpreterAdd")),1)])):H("",!0),s("m3e-button",{variant:"filled",size:"small",onClick:a[63]||(a[63]=Y=>sn.value=!1)},d(r(t)("helpGotIt")),1)])],40,G3),s("m3e-dialog",{open:r(ao).isOpen,onCancel:a[67]||(a[67]=Y=>r(ao).isOpen=!1),onClosed:a[68]||(a[68]=Y=>r(ao).isOpen=!1)},[s("span",fI,[a[151]||(a[151]=s("span",{class:"material-symbols-rounded m3e-dialog-icon"},"task_alt",-1)),s("span",gI,d(r(t)("quizCompareTitle")),1)]),s("div",hI,[s("div",vI,[s("p",yI,d(r(t)("quizExpectedTitle")),1),s("div",bI,[(m(!0),h(ge,null,Le(r(Ma),Y=>(m(),h("div",{key:Y.i,class:$e(["quiz-compare-line",{diff:Y.diff}])},[s("span",_I,d(Y.i+1),1),s("span",xI,d(Y.expected),1)],2))),128))])]),s("div",wI,[s("p",kI,d(r(t)("quizActualTitle")),1),s("div",TI,[(m(!0),h(ge,null,Le(r(Ma),Y=>(m(),h("div",{key:Y.i,class:$e(["quiz-compare-line",{diff:Y.diff}])},[s("span",EI,d(Y.i+1),1),s("span",II,d(Y.actual),1)],2))),128))])])]),s("div",SI,[s("m3e-button",{variant:"filled",size:"small",onClick:a[66]||(a[66]=Y=>r(ao).isOpen=!1)},d(r(t)("helpGotIt")),1)])],40,mI),s("m3e-dialog",{open:js.value,onCancel:a[70]||(a[70]=Y=>js.value=!1),onClosed:a[71]||(a[71]=Y=>js.value=!1)},[s("span",CI,[a[152]||(a[152]=s("span",{class:"material-symbols-rounded m3e-dialog-icon"},"school",-1)),s("span",$I,d(r(t)("welcomeDialogTitle")),1)]),s("m3e-content-pane",qI,[s("div",RI,[s("p",LI,d(r(t)("welcomeDialogText")),1)])]),s("div",AI,[s("m3e-button",{variant:"text",size:"small",onClick:a[69]||(a[69]=Y=>js.value=!1)},d(r(t)("enterWorkspace")),1),s("m3e-button",{variant:"filled",size:"small",onClick:nc},d(r(t)("startLearning")),1)])],40,PI),s("m3e-dialog",{open:vi.value,onCancel:a[73]||(a[73]=Y=>vi.value=!1),onClosed:a[74]||(a[74]=Y=>vi.value=!1)},[s("span",OI,[a[153]||(a[153]=s("span",{class:"material-symbols-rounded m3e-dialog-icon"},"help",-1)),s("span",NI,d(r(t)("helpTitle")),1)]),s("m3e-content-pane",DI,[s("div",MI,[s("section",null,[s("h4",FI,d(r(t)("helpBasicsTitle")),1),s("p",WI,d(r(t)("helpBasicsText")),1)]),s("section",null,[s("h4",UI,d(r(t)("helpShortcutsTitle")),1),s("p",jI,d(r(t)("helpShortcutsText")),1)]),Et.value?H("",!0):(m(),h("section",BI,[s("h4",HI,d(r(t)("helpConsoleTitle")),1),s("p",GI,d(r(t)("helpConsoleText")),1)])),Et.value?H("",!0):(m(),h("section",VI,[s("h4",KI,d(r(t)("helpPackagesTitle")),1),s("p",QI,d(r(t)("helpPackagesText")),1)])),s("section",null,[s("h4",YI,d(r(t)("helpTutorialTitle")),1),s("p",JI,d(r(t)("helpTutorialText")),1)]),s("section",null,[s("h4",XI,d(r(t)("helpSettingsTitle")),1),s("p",ZI,d(r(t)("helpSettingsText")),1)])])]),s("div",eS,[s("m3e-button",{variant:"filled",size:"small",onClick:a[72]||(a[72]=Y=>vi.value=!1)},d(r(t)("helpGotIt")),1)])],40,zI),Fe(dE,{visible:B.value.visible,x:B.value.x,y:B.value.y,type:B.value.type,"target-item":B.value.targetItem,"tab-target":B.value.tabTarget,"tab-group-id":B.value.tabGroupId,"format-disabled":!Ua.value,"web-mode":Et.value,"plugin-items":It.value,onClose:K,onCopy:re,onCut:a[75]||(a[75]=Y=>r(l)("cut")),onPaste:a[76]||(a[76]=Y=>r(l)("paste")),onFind:a[77]||(a[77]=Y=>r(l)("find")),onReplace:a[78]||(a[78]=Y=>r(l)("replace")),onFormat:a[79]||(a[79]=Y=>{var Ye;return(Ye=Xt.value)==null?void 0:Ye.formatDocument()}),onCommandPalette:a[80]||(a[80]=Y=>ne.value=!0),onTabSave:a[81]||(a[81]=Y=>B.value.tabTarget&&r(Lt)(B.value.tabTarget.tabId)),onTabClose:a[82]||(a[82]=Y=>B.value.tabTarget&&r(Rt)(B.value.tabTarget.tabId,B.value.tabTarget.groupId)),onTabDetach:a[83]||(a[83]=Y=>B.value.tabTarget&&Ns(B.value.tabTarget.groupId)),onTabSplit:Cc,onGroupDetach:a[84]||(a[84]=Y=>B.value.tabGroupId&&Ns(B.value.tabGroupId)),onGroupSplit:$c,onGroupClose:a[85]||(a[85]=Y=>B.value.tabGroupId&&r(zt)(B.value.tabGroupId)),onNewFile:a[86]||(a[86]=Y=>{var Ye;return io((Ye=B.value.targetItem)!=null&&Ye.isFolder?B.value.targetItem.id:null,"untitled.py")}),onNewFolder:a[87]||(a[87]=Y=>{var Ye;return oo((Ye=B.value.targetItem)!=null&&Ye.isFolder?B.value.targetItem.id:null,"new_folder")}),onRename:a[88]||(a[88]=Y=>{var Ye;return(Ye=I.value)==null?void 0:Ye.startRename(Y)}),onDelete:a[89]||(a[89]=Y=>et(Y)),onRun:a[90]||(a[90]=Y=>uc(Y)),onRevealInExplorer:U,onPluginAction:hn},null,8,["visible","x","y","type","target-item","tab-target","tab-group-id","format-disabled","web-mode","plugin-items"]),Fe(H2,{open:ne.value,commands:Pe.value,onClose:a[91]||(a[91]=Y=>ne.value=!1)},null,8,["open","commands"]),s("input",{ref_key:"openFileInputRef",ref:O,type:"file",accept:".py,.txt,.json,.md",style:{display:"none"},onChange:_},null,544),s("input",{ref_key:"openFolderInputRef",ref:N,type:"file",style:{display:"none"},webkitdirectory:"",directory:"",onChange:_},null,544)],2)}}}),nS=gt(tS,[["__scopeId","data-v-048a1d4c"]]);Fc(nS).mount("#root");export{dS as R,cS as S,aa as T,ad as a,od as e,Ze as i,Ai as l,id as o};
