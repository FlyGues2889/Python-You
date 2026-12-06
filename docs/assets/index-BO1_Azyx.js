const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/webviewWindow-D1w0Z8fh.js","assets/window-DCFFFoMW.js","assets/vendor-vue-CPJhi1R7.js","assets/vendor-highlight-BmE_BPZP.js","assets/vendor-highlight-BEHUn5zE.css","assets/vendor-python-indent-DLzq97ir.js","assets/vendor-m3e-Ael20cWA.js"])))=>i.map(i=>d[i]);
var wd=Object.defineProperty;var kd=(e,t,n)=>t in e?wd(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var Ue=(e,t,n)=>kd(e,typeof t!="symbol"?t+"":t,n);import{r as ws,c as M,a as P,d as ct,w as Re,b as Mr,o as m,e as h,f as et,n as $e,g as s,t as u,h as Ct,v as tn,u as r,i as Qt,j as en,k as B,F as ve,l as Ae,m as tt,p as jt,q as gn,T as Qs,s as ds,C as Td,x as Ed,y as at,z as Fe,A as pn,B as ks,D as be,E as Fr,G as ma,H as Ts,I as Wr,J as Id,K as Sd,L as Cd}from"./vendor-vue-CPJhi1R7.js";import{H as mn,p as Pd,j as $d,t as qd,a as Rd,x as Ld,c as Ad,m as Od}from"./vendor-highlight-BmE_BPZP.js";import{s as Ur,i as zd,E as Nd,p as Dd,a as Md,g as Fd,I as Wd}from"./vendor-python-indent-DLzq97ir.js";import"./vendor-m3e-Ael20cWA.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))i(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const c of l.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&i(c)}).observe(document,{childList:!0,subtree:!0});function n(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function i(o){if(o.ep)return;o.ep=!0;const l=n(o);fetch(o.href,l)}})();const Ud=[{id:"f-main",name:"main.py",path:"/main.py",isFolder:!1,parentId:null,content:`# Python You Python IDE - Main Entry Point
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
`}];function jd(e,t,n,i){if(typeof t=="function"?e!==t||!i:!t.has(e))throw new TypeError("Cannot read private member from an object whose class did not declare it");return n==="m"?i:n==="a"?i.call(e):i?i.value:t.get(e)}function Bd(e,t,n,i,o){if(typeof t=="function"?e!==t||!0:!t.has(e))throw new TypeError("Cannot write private member to an object whose class did not declare it");return t.set(e,n),n}var lo;const LI="__TAURI_TO_IPC_KEY__";function Gd(e,t=!1){return window.__TAURI_INTERNALS__.transformCallback(e,t)}async function Qe(e,t={},n){return window.__TAURI_INTERNALS__.invoke(e,t,n)}class AI{get rid(){return jd(this,lo,"f")}constructor(t){lo.set(this,void 0),Bd(this,lo,t)}async close(){return Qe("plugin:resources|close",{rid:this.rid})}}lo=new WeakMap;var sa;(function(e){e.WINDOW_RESIZED="tauri://resize",e.WINDOW_MOVED="tauri://move",e.WINDOW_CLOSE_REQUESTED="tauri://close-requested",e.WINDOW_DESTROYED="tauri://destroyed",e.WINDOW_FOCUS="tauri://focus",e.WINDOW_BLUR="tauri://blur",e.WINDOW_SCALE_FACTOR_CHANGED="tauri://scale-change",e.WINDOW_THEME_CHANGED="tauri://theme-changed",e.WINDOW_CREATED="tauri://window-created",e.WINDOW_SUSPENDED="tauri://suspended",e.WINDOW_RESUMED="tauri://resumed",e.WEBVIEW_CREATED="tauri://webview-created",e.DRAG_ENTER="tauri://drag-enter",e.DRAG_OVER="tauri://drag-over",e.DRAG_DROP="tauri://drag-drop",e.DRAG_LEAVE="tauri://drag-leave"})(sa||(sa={}));async function jr(e,t){window.__TAURI_EVENT_PLUGIN_INTERNALS__.unregisterListener(e,t),await Qe("plugin:event|unlisten",{event:e,eventId:t})}async function $i(e,t,n){var i;const o=typeof(n==null?void 0:n.target)=="string"?{kind:"AnyLabel",label:n.target}:(i=n==null?void 0:n.target)!==null&&i!==void 0?i:{kind:"Any"};return Qe("plugin:event|listen",{event:e,target:o,handler:Gd(t)}).then(l=>async()=>jr(e,l))}async function Hd(e,t,n){return $i(e,i=>{jr(e,i.id),t(i)},n)}async function Vd(e,t){await Qe("plugin:event|emit",{event:e,payload:t})}async function Qd(e,t,n){await Qe("plugin:event|emit_to",{target:typeof e=="string"?{kind:"AnyLabel",label:e}:e,event:t,payload:n})}const Br=Object.freeze(Object.defineProperty({__proto__:null,get TauriEvent(){return sa},emit:Vd,emitTo:Qd,listen:$i,once:Hd},Symbol.toStringTag,{value:"Module"}));async function za(e={}){return typeof e=="object"&&Object.freeze(e),await Qe("plugin:dialog|open",{options:e})}async function Kd(e,t){await Qe("plugin:opener|open_url",{url:e,with:t})}async function ia(e,t){await Qe("plugin:opener|open_path",{path:e,with:t})}async function Na(e){return Qe("plugin:opener|reveal_item_in_dir",{paths:typeof e=="string"?[e]:e})}const we={available(){return typeof window<"u"&&"__TAURI_INTERNALS__"in window},pickFolder(){return za({directory:!0,multiple:!1})},pickFile(e){return za({multiple:!1,filters:e})},openUrl(e){return this.available()?Kd(e):(window.open(e,"_blank","noopener,noreferrer"),Promise.resolve())},openPath(e){return this.available()?ia(e):Promise.resolve()},readDirectory(e){return Qe("fs_read_directory",{path:e})},listPluginFolders(e){return Qe("fs_list_plugin_folders",{path:e})},readFile(e){return Qe("fs_read_file",{path:e})},writeFile(e,t){return Qe("fs_write_file",{path:e,content:t})},statMtime(e){return Qe("fs_stat_mtime",{path:e})},scanWorkspace(){return Qe("fs_scan_workspace")},createDir(e,t){return Qe("fs_create_dir",{parentPath:e,name:t})},renamePath(e,t){return Qe("fs_rename",{path:e,newName:t})},movePath(e,t){return Qe("fs_move",{path:e,targetDir:t})},deletePath(e){return Qe("fs_delete",{path:e})},materializeWorkspace(e){return Qe("fs_materialize_workspace",{items:e})},exportFile(e,t){return Qe("fs_export_file",{name:e,content:t})},ensureDefaultWorkspace(){return Qe("ensure_default_workspace")},setWorkspaceRoot(e){return Qe("set_workspace_root",{path:e})},ensurePluginsDir(){return Qe("ensure_plugins_dir")},detectPython(){return Qe("python_detect")},selectPython(e){return Qe("python_select",{id:e})},runPython(e,t){return Qe("python_run",{code:e,cwd:t||null})},checkPython(e){return Qe("python_check",{code:e})},stopPython(){return Qe("python_stop")},replStart(e,t){return Qe("python_repl_start",{cwd:e||null,hook:t||null})},replInput(e){return Qe("python_repl_input",{line:e})},runPythonInput(e){return Qe("python_run_input",{line:e})},pipInstall(e){return Qe("python_pip_install",{pkg:e})},pipUninstall(e){return Qe("python_pip_uninstall",{pkg:e})},pipList(){return Qe("python_pip_list")},pipInstallFile(e){return Qe("python_pip_install_file",{path:e})},addInterpreter(e){return Qe("python_add_interpreter",{path:e})},listPythonInstallers(){return Qe("list_python_installers")},downloadPythonInstaller(e){return Qe("download_python_installer",{version:e})},runPythonInstaller(e){return Qe("run_python_installer",{path:e})},onPythonDownloadProgress(e){return $i("python-download-progress",t=>e(t.payload))},onPythonEvent(e){return $i("py-output",t=>e(t.payload))}};function cs(e,t=null,n=""){return e.map(i=>{const o=`${n}/${i.name}`,l=Gr(o);return i.isFolder?{id:l,name:i.name,path:o,isFolder:!0,parentId:t,isOpen:!1,children:i.children?cs(i.children,l,o):void 0}:{id:l,name:i.name,path:o,isFolder:!1,content:i.content??"",parentId:t}})}function Gr(e){return`n:${e}`}function bt(e,t){return e.replace(/[\\/]+$/,"")+t}const Hr={zh:{navTutorial:"学习",navConsole:"交互终端",navPackages:"扩展包",navSettings:"设置",explorer:"代码编辑",minimize:"最小化",maximize:"最大化",close:"关闭",fileMenu:"文件",editMenu:"编辑",layoutMenu:"布局",newFile:"新建文件",newFolder:"新建文件夹",openFile:"打开文件",openFolder:"打开文件夹",save:"保存",downloadFile:"导出文件",copy:"复制",copyTerminalInfo:"复制终端信息",cut:"剪切",paste:"粘贴",find:"查找",replace:"替换",settingsNavEditor:"编辑器",settingsNavApplication:"应用程序",settingsNavRuntime:"Python 引擎",settingsNavPlugins:"插件",settingsNavAbout:"关于",settingsNavData:"数据",settingsPageEditorSubtitle:"字号、缩放与缩进",settingsPageApplicationSubtitle:"外观主题、界面对比度与分离窗口",settingsPageApplicationSubtitleWeb:"外观主题与界面对比度",settingsPageRuntimeSubtitle:"管理解释器与演示模式",settingsPagePluginsSubtitle:"管理插件",settingsPageAboutSubtitle:"版本信息与更新",settingsPageAboutSubtitleWeb:"版本信息",settingsPageDataSubtitle:"清除保存在本机保存的所有数据",contrastLevel:"对比度",contrastLevelSubtitle:"调整文字与边框的对比度",contrastLow:"低",contrastMedium:"中",contrastHigh:"高",settingsGroupDataUsage:"数据存储占比",dataUsageTotal:"本地数据",dataUsageTotalDesc:"共 {count} 项记录",dataUsageTutorial:"教程进度",dataUsageTutorialDesc:"完成记录与阅读位置",dataUsageQuiz:"测验记录",dataUsageQuizDesc:"作答与判分",dataUsageWorkspace:"工作区数据",dataUsageWorkspaceDesc:"浏览器内的虚拟工作区",dataUsageSession:"编辑器会话",dataUsageSessionDesc:"打开的标签与光标位置",dataUsageConfig:"应用配置",dataUsageConfigDesc:"外观、编辑器与偏好",dataUsagePackages:"扩展包记录",dataUsagePackagesDesc:"已安装与最近使用的包",dataUsagePlugins:"插件记录",dataUsagePluginsDesc:"已安装插件、启用状态、设置与存储",dataUsageOther:"其他数据",dataUsageOtherDesc:"未归类的数据",settingsGroupAppearance:"外观与配色",settingsGroupCodeTheme:"代码主题",settingsGroupDetachedWindow:"分离窗口",settingsGroupEditor:"字体与缩进",settingsGroupInterpreter:"解释器",settingsGroupRuntime:"运行模式",settingsGroupPluginManage:"插件管理",settingsGroupPluginTheme:"插件主题",settingsGroupAppInfo:"关于应用",settingsGroupUpdate:"更新",settingsGroupLocalData:"本地数据",generalSettings:"通用设置",themeMode:"外观",themeModeSubtitle:"切换深色或浅色外观",themeSystem:"跟随系统",themeLight:"浅色",themeDark:"深色",editorSettings:"编辑器配置",codeTheme:"代码颜色风格",codeThemeSubtitle:"选择配色主题",followSystemTheme:"跟随系统主题",fontSize:"字体大小",fontSizeSubtitle:"调整编辑器中的文字大小",enableWheelZoom:"启用缩放",enableWheelZoomSubtitle:"开启后可在代码编辑器中按住 Ctrl 键滚动鼠标滚轮调整字号",detachedKeepLayout:"分离窗口保留布局",detachedKeepLayoutSubtitle:"开启后编辑器组分离到新窗口时，主窗口仍保留该组的位置布局",tabSize:"Tab 缩进空格数",tabSizeSubtitle:"按 Tab 键自动插入的空格数",autoPairQuotes:"自动配对符号",autoPairQuotesSubtitle:"对引号等字符提供自动补全",pythonConfig:"Python 配置",interpreter:"Python 解释器",interpreterSubtitle:"选择用于运行代码的 Python 解释器",interpreterCurrent:"当前：",interpreterAuto:"自动选择",interpreterPyodide:"Pyodide (WASM)",interpreterLocal:"本机 Python 解释器",interpreterWebOnly:" WASM 引擎",interpreterWasmFixed:"内置 WASM 引擎（Pyodide）",interpreterAdd:"添加自定义解释器",pythonGuideTitle:"未检测到本机 Python 解释器",pythonGuideDesc:"没有本地安装的 Python 解释器可能会使 IDE 部分区域无法正常工作，点击下载 Python 解释器。",pythonGuideDownload:"下载并安装",pythonGuideDownloading:"正在下载安装包…",pythonGuideDownloadingPercent:"正在下载安装包… {percent}%",pythonGuideInstalling:"安装程序已启动。请按提示完成后请点击「重新检测」。",pythonGuideRescan:"重新检测",pythonGuideDownloadedToast:"安装包下载完成，正在启动安装程序",pythonGuideFailedToast:"安装包下载失败：",pythonGuideStillMissing:"未检测到本机 Python 解释器，请检查并重试操作。",pythonGuideDetected:"检测到 {count} 个本机 Python 解释器",interpreterAdded:"已添加解释器：{label}",interpreterAddFailed:"添加解释器失败：",statusAddingInterpreter:"正在检测解释器…",aboutTitle:"关于 Python You",aboutApp:"Python You",aboutAppDesc:"基于浏览器 WASM 与 Pyodide 的本地 Python 集成开发环境",demoMode:"演示模式",demoModeSubtitle:"开启后使用轻量演示引擎",checkUpdate:"检查更新",updateCurrentVersion:"当前版本 v{version}",updateChecking:"正在检查更新…",updateLatest:"已是最新版本",updateAvailable:"发现新版本 v{version}",updateAvailableShort:"有更新可用",updateReleaseNotes:"更新说明",updateNoNotes:"暂无更新说明",updateRepoLabel:"访问更新仓库",updateDownloading:"正在下载… {percent}%",updateDownloadingPlain:"正在下载，请稍候…",statusDownloadingUpdate:"正在下载更新…",updatePreparing:"下载完成，即将重启以完成更新…",updateNow:"立即更新",updateLater:"稍后",updateConfirm:"确定",updateCancelDownload:"取消下载",updateCancelled:"已取消下载",updateFailed:"检查更新失败，请检查网络",updateUnsupported:"当前环境不支持自动更新，请手动下载新版本",disableUpdateCheck:"不检查更新",disableUpdateCheckSubtitle:"启动时不再自动检查新版本",welcomeTitle:"工作区为空",welcomeSubtitle:"请 选择一个 Python 文件 或 点击“新建文件” 开始编码",runCode:"执行",stopCode:"停止",clearTerminal:"清空终端记录",findPlaceholder:"查找内容...",replacePlaceholder:"替换为...",replaceBtn:"替换",replaceAllBtn:"全部替换",noMatches:"无匹配",workspace:"WorkSpace",explorerLabel:"资源管理器",refreshWorkspace:"刷新工作区",workspaceRefreshVirtual:"当前是浏览器虚拟工作区，没有外部磁盘更改可检测",newFileTooltip:"新建文件",newFolderTooltip:"新建文件夹",folderNamePlaceholder:"文件夹名称...",fileNamePlaceholder:"文件名.py",noMatchingFiles:"暂无匹配文件",rename:"重命名",openInExplorer:"在文件资源管理器中打开",delete:"删除",run:"运行",runScriptTooltip:"运行",downloadExport:"导出文件到本地",replTitle:"交互式 REPL 终端",clearTerminalTooltip:"清空控制台记录",replRunning:"运行中",replRunningPlaceholder:"程序运行中，Ctrl+C 可停止…",replContinuationPlaceholder:"继续输入，空行结束并执行",replFeedingPlaceholder:"输入给正在运行的程序…",replBusyKeepInput:"[INFO] 程序正在运行，按 Ctrl+C 停止，或等待结束后再提交。",replStopping:"[INFO] 正在停止当前执行…",scrollToLatest:"回到最新输出",pkgTitle:"Python 拓展包管理",pkgSubtitle:"搜索并安装 Python 扩展或 Pyodide 包",pkgSearchPlaceholder:"输入包名称...",installPkg:"安装",installing:"正在安装...",loadPkg:"安装",uninstall:"卸载",pkgTabRecent:"最近安装",pkgTabRecommended:"推荐安装",pkgTabInstalled:"已安装",pkgInstalledAt:"安装于 {time}",pkgRecentEmpty:"还没有通过本应用安装过扩展包",pkgShowBuiltin:"显示环境自带的包",pkgListLoading:"正在读取扩展包列表…",pkgHideBuiltin:"隐藏环境自带的包",pkgInstalledAllHidden:"无通过应用程序已安装的包，可点右上角“显示环境自带的包”查看",pkgCountText:"{count} 个",pkgNoInstalled:"暂无已安装的扩展包",pkgNoAvailable:"暂无可载入的拓展包",pkgUninstalledListOnly:"[包管理] 已将 {name} 移出已安装列表",pipUninstalledOk:"[Pip] 已卸载 {name}",pipUninstallFailed:"[Pip] 卸载 {name} 失败（退出码 {code}）",statusUninstallingPkg:"正在卸载 {name}…",pkgUninstalledReal:"已卸载 {name}",pkgUninstalledListOnlyToast:"已将 {name} 移出列表",pkgUninstallFailedMsg:"卸载 {name} 失败，详情见终端输出",pkgConfirmTitle:"确认安装扩展包",pkgConfirmTargetLocal:"即将通过本机 pip 安装“{name}”（来源:PyPI）。",pkgConfirmTargetWasm:"即将通过 Pyodide 安装“{name}”（来源:Pyodide 官方仓库）。",pkgConfirmRisk:"安装会联网下载并执行该包提供的安装代码，请在下载前确认包名无误。",pkgConfirmInstall:"确认安装",importPkgTooltip:"从本地文件安装扩展包（.whl / .tar.gz）",refreshPackagesTooltip:"扫描本机已安装的扩展包",statusScanningPackages:"正在扫描已安装的扩展包…",scanPackagesDone:"已扫描到 {count} 个已安装的扩展包",scanPackagesUnsupported:"当前引擎不支持扫描本机已安装的扩展包，请切换到本机 Python 解释器。",importPkgInstalled:"已从本地文件安装：{name}",importPkgUnsupported:"[INFO] 该引擎不支持从本地文件安装，请切换到本机 Python 解释器。",depsConfirmTitle:"运行前需要安装依赖",depsConfirmMsg:"代码引用了尚未安装的包：{packages}",depsConfirmInstall:"安装并运行",depsUnsupportedTitle:"当前引擎无法安装外部库",depsUnsupportedMsg:"代码引用了尚未安装的包：{packages}",depsUnsupportedHint:"Pyodide 引擎只能使用内置的常用库，安装本机 Python 解释器后即可用 pip 安装。",depsUnsupportedHintWeb:"受限于 Pyodide 引擎限制，当前网页端只能使用自带的常用库。若需要使用更多第三方包，请改用桌面版。",depsInstallPython:"安装本机 Python 解释器",pkgReferencedHint:"代码中已引用",confirmDeleteTitle:"确认删除",confirmDeleteMsg:"确定要删除 {name} 吗？此操作无法撤销。",confirmDeleteFolderMsg:"确定要删除文件夹 {name} 及其全部内容吗？此操作无法撤销。",unsavedChangesTitle:"未保存的更改",conflictTitle:"文件已被外部修改",conflictMsg:"“{name}”在磁盘上已被其他程序修改。继续保存将覆盖这些修改。",conflictOverwrite:"覆盖保存",unsavedChangesMsg:"文件 {name} 存在未保存的更改。是否在关闭前保存？",dontSave:"不保存",cancel:"取消",toastFileSaved:"已保存文件 {name}",toastFileDeleted:"已删除 {name}",toastFileCreated:"成功新建文件 {name}",toastFolderCreated:"成功新建文件夹 {name}",toastRenamed:"成功重命名",toastExportedPath:"{name} 已导出",toastExportedBrowser:"已导出到下载文件夹",toastExportFailed:"导出失败：",tempWorkspaceSaved:"运行用的临时工作区已保存到：{path}",toastImported:"已成功打开文件",returnToTutorial:"返回教程",loadingStart:"正在启动应用程序",loadingScanningWorkspace:"扫描工作区…",loadingCreatingWorkspace:"创建本地工作区文件夹…",loadingCreatingVirtualWorkspace:"创建虚拟工作区…",loadingEnsuringPluginDir:"创建插件目录…",loadingRestoringSession:"恢复上次会话…",toastSelectTutorialText:"请先选中要复制的文本",toastCopiedSelection:"已复制选中文本",toastCopiedToClipboard:"已复制到剪贴板",toastNoTerminalOutput:"终端暂无输出",toastCopiedTerminalInfo:"已复制终端信息",toastCopyFailed:"复制失败，请重试",toastSelectEditorText:"请先选中要复制的文本",toastOpenWorkspaceFirst:"请先打开一个本地工作区",toastRevealFailed:"无法打开资源管理器: ",toastImportFailed:"导入失败: ",toastWorkspaceOpened:"已打开本地工作区",toastWorkspaceOpenFailed:"打开工作区失败: ",toastTutorialCodeLoaded:"已加载教程代码至编辑器",toastTutorialCodeKept:"已保留编辑器中的作答内容",toastNotQuizCode:"当前不是测验代码，无法检查",toastOpenQuizCode:"请先打开测验代码",toastRunError:"运行出错，请查看终端中的错误信息",toastRunnerBusy:"已有程序在运行，请先停止再试",toastDemoUnsupported:"演示模式无法执行这段代码，请查看终端中的提示",toastQuizPassed:"测验通过，输出完全正确！",toastQuizFailed:"输出与预期不符，请查看对比详情",correspondingTutorial:"对应教程",quizSuffix:"（测验）",kindKeyword:"关键字",kindBuiltin:"内置",kindModule:"模块",kindSnippet:"片段",kindIdentifier:"标识符",completionDetailIfMain:"程序入口",completionDetailDef:"定义函数",completionDetailClass:"定义类",completionDetailFor:"for 循环",completionDetailIf:"if 分支",completionDetailReadFile:"读取文件",completionDetailTry:"异常处理",completionDetailCallable:"函数/类",completionDetailVariable:"变量",completionDetailKeyword:"关键字",completionDetailBuiltin:"内置函数",completionDetailModule:"标准库模块",completionDetailPluginSnippet:"插件片段",toastCopiedAll:"已复制全部内容",toastSelectToCut:"请先选中要剪切的内容",toastClipboardUnavailable:"无法读取剪贴板，请使用 Ctrl+V 粘贴",tabUnsavedTitle:"未保存修改",tabCloseTitle:"关闭标签页",tabScrollLeft:"向左滚动标签列表",tabScrollRight:"向右滚动标签列表",undoTitle:"撤销",redoTitle:"重做",splitEditorRight:"左右拆分编辑器",splitEditorDown:"上下拆分编辑器",split:"拆分",resetLayout:"恢复默认布局",resetPaneSizes:"重置分栏比例",detachGroup:"将标签组分离为窗口",detachGroupFromLayout:"将标签组分离为窗口",openTutorialPane:"打开教程分栏",openQuizPane:"打开测验分栏",closeTutorialPane:"关闭教程分栏",collapseTutorialPane:"折叠教程分栏",openExplorerPane:"展开资源管理器",collapseExplorerPane:"折叠资源管理器",tutorialEditorPaneEmptyTitle:"教程分栏",tutorialEditorPaneEmptyText:"在教程中选择一篇文章后，这里会显示正文。",groupDetachedTitle:"编辑器组已分离",groupDetachedText:"这个编辑器组正在独立窗口中编辑，主窗口保留布局位置。",reattachGroup:"停靠",detachedWindowTitle:"独立编辑器",detachedConnecting:"正在连接主窗口…",detachedConnectFailed:"无法连接主窗口，请从主窗口重新分离。",detachedCloseUnsaved:"该文件有未保存修改，仍要关闭吗？",toastDetachedWindow:"已在新窗口中打开编辑器组",toastDetachWindowFailed:"无法创建窗口，已恢复原布局",toastReattachedWindow:"编辑器组已重新停靠",closeEditorGroup:"关闭当前编辑组",cursorPositionText:"第 {line} 行，第 {col} 列",engineLabelDefault:"Pyodide",findPrevTitle:"上一个",findNextTitle:"下一个",closeTitle:"关闭",chartPreviewTitle:"图表预览",completionConfirm:"补全",completionInvoke:"唤起",quizAnswerCorrectDesc:"已通过，返回测验",checkAnswer:"检查答案",outputTerminalTitle:"输出",fontSizeIncrease:"增大编辑器字体",fontSizeDecrease:"减小编辑器字体",tracebackExpand:"展开完整错误信息",tracebackCollapse:"收起完整错误信息",helpTitle:"使用帮助",helpGotIt:"确定",helpBasicsTitle:"基础操作",helpBasicsText:`通过左侧文件树或工具栏“新建文件 / 新建文件夹”创建项目文件；右键文件可重命名、删除、运行或导出。
打开文件后在编辑区编写代码，点击工具栏“执行”按钮运行当前脚本，输出显示在下方终端面板。`,helpShortcutsTitle:"常用快捷键",helpShortcutsText:`Ctrl+S 保存当前文件
Ctrl+Z / Ctrl+Y 撤销与重做
Shift+Alt+F 格式化当前文档（补空格 + 按语法重排缩进）
Tab / Shift+Tab 缩进 / 反缩进当前行或选中行
回车按语法结构自动缩进，退格一次删掉一级缩进
工具栏查找 / 替换按钮可搜索与批量替换文本
Ctrl+滚轮 调节编辑器字号（需在设置中开启）`,helpConsoleTitle:"交互式终端",helpConsoleText:"侧边栏“交互终端”进入 REPL：直接在显示区输入 Python 语句并按回车执行；↑ / ↓ 翻阅历史命令；输出可选中复制，右上角按钮清空记录。",helpPackagesTitle:"扩展包管理",helpPackagesText:"“扩展包”页面搜索 PyPI / Pyodide 包名，一键安装纯 Python 扩展包，安装后即可在代码中 import 使用。",helpTutorialTitle:"教程与测验",helpTutorialText:"“教程”页面内置 Python 入门课程与课后测验；测验代码通过“检查答案”按钮自动校验输出。",helpSettingsTitle:"偏好设置",helpSettingsText:"“设置”页面可调整外观主题、代码配色、字号、Tab 宽度等，所有修改即时生效并自动保存。",backToLearnHome:"返回学习首页",backToPrevious:"返回上一步",confirmLeaveQuiz:"当前测验还没做完，确定离开吗？已作答的进度会保留。",confirmOverwriteDemo:"编辑器中的 tutorial_demo.py 已有内容，载入新示例会覆盖它。是否继续？",progressQuizPassed:"测验已通过 {done}/{total}",quizAfterClass:"课后测验",quizScoreText:"答对 {correct} / {total}",quizEmpty:"该章节暂无测验题目。",questionIndexText:"第 {n} 题",questionTypeChoice:"选择题",questionTypeMulti:"多选题",questionTypeBlank:"填空题",questionTypeOrder:"排序题",questionTypeCode:"代码题",blankLabel:"第 {n} 空",blankPlaceholder:"填写答案",moveUp:"上移",moveDown:"下移",answerCorrect:"回答正确",answerWrong:"回答错误",codePassed:"已通过",codeFailed:"未通过",notAnswered:"未作答",putInEditor:"放入编辑器作答",codeActionHint:"在编辑器窗口中修改代码，点击右侧代码题栏底部的“检查答案”校验输出",choiceSubmitted:"选择题已全部通过",submitQuizText:"提交测验",quizNeedAllAnswers:"先把每道题都答完再提交",quizResubmit:"重新提交",quizQuestionRetry:"改好答案后重新提交，不需要整组重做",quizProgressAnswered:"进度： {answered}/{total}",quizProgressPassed:"已通过： {passed}/{total}",quizSubmitPassed:"测验已全部通过",quizSubmitScore:"测验已全部提交（答对 {correct} / {total}）",quizResetDone:"测验已重置，可重新作答；文章完成状态保留",retakeQuiz:"重新测验",nextSectionBtn:"下一节",breadcrumbQuizCatalog:"目录",quizDirectoryTitle:"测验目录",quizDirectorySubtitle:"每节课后完成测验，巩固所学知识",scoreNone:"暂无",quizDoneTitle:"测验已完成",quizNotDoneTitle:"测验未完成",toggleQuizCatalog:"切换测验目录",quizShort:"测验",noTutorialMatch:"未找到匹配的教程内容",locateCurrentTopic:"定位当前课程在目录中的位置",progressTopicsDone:"完成 {done}/{total}",progressTopicsTooltip:"已完成主题数 / 课程主题总数",progressQuizAverage:"测验均分 {score}%",progressNoQuiz:"暂未测验",progressQuizTooltip:"已作答测验的平均得分",tocTitle:"目录",tocOpen:"打开目录",readingTimeText:"{time} 分钟",keyTakeaways:"核心要点",markComplete:"标记为完成",markedComplete:"已完成",completeQuizTitle:"完成本节测验",quizBtn:"测验",quizTaskTitle:"代码题",quizTaskCode:"起始代码",quizTaskExpected:"期望输出",returnToQuiz:"返回测验",returnToQuizHint:"刚才的测验还没结束，可以继续作答。",backToTop:"回到顶部",tutorUrl:"学习 / ",tutorialSearchPlaceholder:"搜索主题、函数或方法…",learnSearchPlaceholder:"搜索主题、函数、方法或 API…",searchGroupSection:"正文（{count}）",searchGroupApi:"函数 / 方法 / API（{count}）",searchGroupTopic:"主题（{count}）",searchKindSection:"正文",searchNoResult:"没有找到匹配的内容",searchKindFunction:"函数",searchKindMethod:"方法",searchKindModule:"模块",searchKindKeyword:"关键字",searchKindException:"异常",searchKindCommand:"命令",searchKindApi:"API",tutorialClickToRun:"点击在编辑器中直接运行",tutorialCopyCode:"复制源码",tutorialCopied:"已复制到剪贴板",tutorialTipsTitle:"学习小贴士",tutorialCatalog:"教程目录",viewArticles:"文章",learnWelcomeTitle:"开始学习",learnWelcomeText:"选择一个系列开始阅读，并通过测验检验掌握程度",learnResumeLabel:"继续学习",learnResumeContinue:"继续",learnNextStepLabel:"建议文章",learnNextStepRead:"阅读",learnNextStepQuiz:"做测验",learnNextStepDone:"所有系列都已完成，可以挑一篇做测验巩固，或重读感兴趣的内容。",learnSeriesStageCount:"{count} 个阶段",learnSeriesProgress:"{done}/{total} 篇已完成",learnSeriesQuizAvg:"测验平均 {score}%",learnSeriesQuizNone:"暂无测验成绩",learnEnterSeries:"进入系列",learnSeriesPending:"内容整理中",tutorialExpandCatalog:"展开教程大纲",tutorialCollapseCatalog:"收起教程大纲",tutorialLayoutTitle:"教程分栏布局",tutorialLayoutShort:"分栏",tutorialLayoutSplit:"左右分栏",tutorialLayoutStacked:"上下分栏",tutorialLayoutSingle:"单栏",tutorialLayoutReset:"重置教程分栏",tutorialInteractiveExample:"交互式示例代码",tutorialCodeSnippet:"代码片段",tutorialImportAndRun:"导入运行",tutorialRunInIDE:"在 IDE 中运行代码",tutorialPrevious:"上一页",tutorialNext:"下一页",engineLocal:"Python {version}",runLocalPython:"调用本机解释器 {version} 执行...",processExited:"[INFO] 进程已结束，退出码 {code}，耗时 {duration}ms",replSessionEnded:"[INFO] REPL 会话已结束",replStartFailed:"无法启动本地 REPL: {err}",pipInstalledOk:"[Pip] 已通过 pip 安装 {name}",pipInstallFailed:"[Pip] 安装 {name} 失败（退出码 {code}）",pipError:"[Pip] {err}",pyodideLoading:"[INFO] 尝试加载本地 Pyodide WASM 引擎...",pyodideActive:"[INFO] Pyodide Python 3.11 WASM Engine Active!",pyodideUnavailable:"[INFO] Pyodide WASM 引擎不可用（{err}），已切换到演示模式。",pyodideCdnUnavailable:"Pyodide 引擎加载失败",pyodideInitTimeout:"Pyodide WASM 引擎初始化超时，检查你的网络",pyodideStopped:"[INFO] 已停止 WASM 引擎执行，Python 会话已重置（变量与已加载的包需重新执行 / 加载）。",pyodideInputPrompt:"程序请求输入：",pyodideInputCanceled:"[INFO] 已取消输入，本次执行中止。",pyodideInputTooMany:"输入次数超过上限，已自动中止执行。",pyodideReplInputUnsupported:"[INFO] WASM 引擎的交互终端暂不支持 input()，请把代码放入编辑器运行。",runnerBusy:"[INFO] 已有程序在运行，请先停止当前运行再试。",demoModeRunning:"[演示模式] 正在以演示引擎执行（非真实 Python 运行）...",demoExecuted:"[演示模式] 演示引擎执行结束（非真实 Python 运行，结果仅供演示）。",demoUnsupportedWarning:"[演示模式] 警告：代码中有 {count} 处语句无法由演示引擎执行（第 {lines} 行），这些语句运行结果不完整。",replErrorMsg:"[REPL Error] {err}",pyodideInstallingPkg:"[INFO] 正在通过 Pyodide micropip 安装包'{name}'",pyodideInstalledPkg:"[INFO] 成功安装包 '{name}'",pyodideInstallFail:"[ERROR] 安装包 '{name}'失败。错误: {err}",demoPkgRegistered:"[演示模式] 包 '{name}' 仅登记记录，未真实安装；代码中 import 该包仍会失败。",errorSummaryPrefix:"错误摘要：",processFinishedCode:"[INFO] 进程已完成并退出，代码 0 ，完成时间 {duration}ms",invalidFileName:'文件名不能包含 \\ / : * ? " < > | 或 .. 等字符',moveNameConflict:"目标文件夹中已存在同名文件或文件夹",pkgInstallFailedMsg:"安装 {name} 失败，详情见终端输出",replWelcomeDemo:`[演示模式] Python 3.11 演示引擎
Type "help" for more information.`,replWelcomePyodide:`Python 3.11.0 (Pyodide WASM Runtime)
Type "help", "copyright", "credits" or "license" for more information.`,replWelcomeLocal:'{label} — Type "help", "copyright", "credits" or "license" for more information.',quizCompareTitle:"输出对比",quizExpectedTitle:"期望输出",quizActualTitle:"目前输出",welcomeDialogTitle:"欢迎使用 Python You",welcomeDialogText:`无需安装 Python 即可开始学习与运行代码。

同时，教程板块内置 7 大阶段系统课程与课后测验，方便一键导入编辑器运行。`,enterWorkspace:"进入工作区",startLearning:"转到教程",webEnvBanner:"网页模式：代码与学习进度将保存在本地。",mobileTutorialOnly:"手机端仅支持阅读教程，编辑与运行请使用桌面端浏览器。",detachUnsupportedWeb:"网页端不支持独立窗口。",dataSettings:"数据",clearData:"清除本地数据",clearDataSubtitle:"删除工作区、设置、会话与教程进度等所有本地数据，并重置为首次启动状态",clearDataConfirmTitle:"确认清除本地数据",clearDataConfirmMsg:`将删除工作区、配置、会话与教程进度等所有本地数据，并重置为首次启动状态。
此操作无法撤销。`,clearDataConfirm:"确认清除",statusIdle:"就绪",statusDetectingPython:"检测本机 Python 解释器…",statusLoadingPyodide:"加载 Pyodide 引擎…",statusApplyingInterpreter:"正在应用解释器设置…",statusInstallingPkg:"正在安装 {name}…",statusWorkspaceSyncing:"正在同步工作区改动…",statusWorkspaceSynced:"工作区已更新：新增 {added} · 修改 {modified} · 删除 {removed}",backendTasksTitle:"后台任务",backendTasksEmpty:"无任务",backendTaskRunning:"进行中",backendTaskDone:"完成",backendTaskFailed:"失败",notificationsEmpty:"暂无通知",notificationSectionTitle:"通知",clearNotifications:"清除通知",otherFilesMatches:"其他文件：{count} 处匹配",jump:"跳转",formatDoc:"格式化文档",formattedDoc:"已格式化文档",formatDocPythonOnly:"格式化仅支持 Python 文件（.py）",pluginManagerTitle:"插件管理",pluginSearchPlaceholder:"搜索插件...",pluginScan:"扫描插件",pluginScanning:"正在扫描插件…",pluginScanned:"已扫描到 {count} 个插件",pluginScannedWithSkipped:"已扫描到 {count} 个插件，跳过 {skipped} 个无效插件",pluginScanFailed:"扫描插件失败：{error}",pluginImportUnsupported:"网页端不支持扫描插件，请使用桌面版",pluginUninstalled:"已移除插件：{name}",pluginRemove:"移除",pluginRemoveTitle:"移除插件",pluginRemoveConfirm:"从列表中移除「{name}」？插件文件夹会保留，可再次扫描添加。",pluginCountText:"{count} 个",pluginEmptyHint:"暂无已安装的插件，请将插件文件夹放入与 WorkSpace 同级的 plugins/ 目录后点击「扫描插件」",pluginSettings:"插件管理",pluginSettingsSubtitle:"管理已安装的插件，扩展应用功能",pluginManage:"管理插件",pluginPanelSubtitle:"由插件提供的自定义面板",pluginTheme:"插件主题",pluginThemeSubtitle:"选择插件提供的自定义主题",pluginSectionOverview:"概览",pluginSectionInstalled:"已安装",pluginSectionExtensions:"扩展能力",pluginSectionThemes:"主题",pluginSectionSettings:"插件设置",pluginSectionSecurity:"权限与安全",pluginSectionDiagnostics:"诊断",pluginStatInstalled:"已安装",pluginStatEnabled:"已启用",pluginStatErrors:"错误",pluginStatThemes:"主题",pluginActionScan:"扫描插件",pluginActionReload:"重载全部",pluginActionOpenFolder:"打开插件目录",pluginActionRemove:"移除",pluginActionEnable:"启用",pluginActionDisable:"禁用",pluginActionDetails:"详情",pluginActionCollapse:"收起",pluginActionReloadOne:"重载",pluginActionReveal:"打开目录",pluginActionClearDiagnostics:"清空诊断",pluginActionRegrant:"重新授权",pluginStatusActive:"运行中",pluginStatusDisabled:"已禁用",pluginStatusError:"有错误",pluginStatusPending:"待启用",pluginPermissionsCount:"{count} 项权限",pluginNoPermissions:"该插件未声明额外权限",pluginEnableTitle:"启用插件",pluginEnableMessage:"「{name}」正在请求以下能力：",pluginEnableConfirm:"启用并授权",pluginEnabledToast:"已启用插件：{name}",pluginDisabledToast:"已禁用插件：{name}",pluginReloadedToast:"已重新加载插件",pluginTrustedWarning:"插件脚本运行在主窗口中，可访问页面与本地能力。请确认只启用你信任的插件。",pluginTrustedWarningTitle:"请确认插件来源",pluginIsolatedNote:"isolated 运行时尚不可用，当前按 trusted 加载。",pluginEmptyPluginList:"没有匹配的插件",pluginFilterAll:"全部",pluginFilterActive:"已激活",pluginFilterInactive:"未激活",pluginFolderUnavailable:"当前没有打开本地工作区，无法定位插件目录",pluginDiagnosticsEmpty:"没有插件诊断信息",pluginDiagnosticsHint:"扫描、脚本激活、样式读取和权限调用失败都会记录在这里。",pluginPhaseScan:"扫描",pluginPhaseActivation:"激活",pluginPhaseCss:"样式",pluginPhaseRuntime:"运行",pluginPhasePermission:"权限",pluginSourceDir:"目录",pluginExtensionPanels:"导航面板",pluginExtensionThemes:"主题",pluginExtensionCommands:"命令",pluginExtensionSnippets:"代码片段",pluginExtensionSettings:"设置项",pluginExtensionQuizzes:"测验题组",pluginExtensionStatusBar:"状态栏项",pluginExtensionToolbar:"工具栏按钮",pluginExtensionNav:"导航项",pluginExtensionContextMenu:"右键菜单项",pluginExtensionEmpty:"暂无插件贡献此能力",pluginSettingsEmpty:"启用的插件没有提供可配置项",pluginSettingsProvider:"来自 {name}",pluginSettingReset:"恢复默认",pluginThemeSystemHint:"选择「跟随系统」可退回应用默认配色。",pluginSecurityHint:"插件权限在启用时确认；清单新增权限后插件会自动停用，需要重新启用并授权。",pluginSecurityGranted:"已授权",pluginSecurityMissing:"待授权",pluginDiagnosticsClearOne:"清除此项",pluginOpenQuickManager:"快速管理",pluginQuickManagerHint:"只做启用/禁用、扫描和移除，详细能力见下方分类。",pluginPerm_ui_toast:"显示通知与确认框",pluginPerm_ui_statusbar:"添加状态栏项",pluginPerm_ui_toolbar:"添加工具栏按钮",pluginPerm_ui_nav:"添加导航项",pluginPerm_ui_commands:"注册命令与快捷键",pluginPerm_ui_contextmenu:"添加右键菜单项",pluginPerm_ui_panel:"注册导航面板",pluginPerm_ui_settings:"注册插件设置",pluginPerm_editor_read:"读取当前编辑器内容",pluginPerm_editor_write:"修改编辑器内容",pluginPerm_workspace_read:"读取工作区文件",pluginPerm_workspace_write:"写入、删除或重命名工作区文件",pluginPerm_theme_apply:"切换主题或设置 CSS 变量",pluginPerm_tutorials_register:"注册教程与测验",pluginPerm_storage:"保存插件私有数据",pluginPerm_python_run:"运行 Python 代码",commandPaletteTitle:"命令面板",commandPalettePlaceholder:"搜索命令…",commandPaletteEmpty:"没有匹配的命令",commandPaletteNavigate:"选择",commandPaletteRun:"执行",commandGroupView:"导航",commandGroupFile:"文件",commandGroupEditor:"编辑器",commandGroupRun:"运行",commandGroupPlugin:"插件",commandReloadPlugins:"重新扫描插件"}};function Je(e){return Hr.zh[e]||e}function Lt(e,t){let n=Hr.zh[e]||e;for(const[i,o]of Object.entries(t))n=n.split(`{${i}}`).join(String(o));return n}function xt(){return{t:Je,tf:Lt}}const Vr=/(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)\s*(kB|MB|GB)/i,Qr=/(\d{1,3})\s*%/,Yd=/eta\s+\d+:\d{2}/;function Jd(e){return e?e.includes("━")||e.includes("╸")||Vr.test(e)||Yd.test(e)?!0:Qr.test(e)&&e.trim().length<=24:!1}function Xd(e){const t=e.match(Vr);if(t){const i=parseFloat(t[1]),o=parseFloat(t[2]);if(o>0)return Math.max(0,Math.min(100,Math.round(i/o*100)))}const n=e.match(Qr);if(n){const i=parseInt(n[1],10);if(i>=0&&i<=100)return i}return null}const Ge=()=>Math.random().toString(36).substring(2),Zd=/^([A-Za-z_][A-Za-z0-9_.]*)\s*:\s*(.+)$/,eu=/^([A-Za-z_][A-Za-z0-9_.]*)$/;function Kr(e){const t=e.split(/\r?\n/).map(n=>n.trimEnd());for(let n=t.length-1;n>=0;n--){const i=t[n].match(Zd),o=i?null:t[n].match(eu);if(!i&&!o)continue;let l="";for(let p=n-1;p>=0;p--){const f=t[p].match(/File "([^"]+)".*line (\d+)/);if(f){l=`（${f[1].split(/[\\/]/).pop()||f[1]} 第 ${f[2]} 行）`;break}}return o&&!l?null:`${(i||o)[1]}${i?`：${i[2]}`:""}${l}`}return null}function qi(e,t){const n=Kr(t);e({id:Ge(),type:"error",text:n?`${Je("errorSummaryPrefix")}${n}`:t,timestamp:new Date().toLocaleTimeString()}),n&&n!==t&&e({id:Ge(),type:"error",text:t,collapsible:!0,timestamp:new Date().toLocaleTimeString()})}const Da=e=>{let t="";const n=()=>{t&&(qi(e,t.replace(/\n$/,"")),t="")},i=/^(Traceback \(most recent call last\):|\s+File ")/,o=c=>{const p=/^(?:>>>|\.\.\.)[ \t]+/.exec(c);return p&&i.test(c.slice(p[0].length))?c.slice(p[0].length):c};return{push:(c,p=!1)=>{const f=o(c);if(!t&&!i.test(f)){e({id:Ge(),type:"stderr",text:p?f:f+`
`,partial:p||void 0,timestamp:new Date().toLocaleTimeString()});return}t+=p?f:f+`
`,!p&&Kr(t)&&n()},flush:n}},tu="@@PYSTUDIO_IMG@@",Yr=e=>{const t=[];for(const n of e){const i=t[t.length-1],o=(i==null?void 0:i.open)&&i.out.type===n.type&&!i.out.image&&!n.image&&!n.collapsible;if(o&&n.partial){i.text+=n.text;continue}if(o&&!n.partial){i.text+=n.text,i.open=!1;continue}t.push({key:n.id,out:n,text:n.text,open:!!n.partial})}return t},nu=e=>{const t=[[]];let n=0,i=0,o=0;const l=e.length;for(;o<l;){const c=e[o];if(c==="\x1B"){const p=e[o+1];if(p==="["){let f=o+2;for(;f<l&&!(e.charCodeAt(f)>=64&&e.charCodeAt(f)<=126);)f++;o=f<l?f+1:l}else if(p==="]"){let f=o+2;for(;f<l&&e[f]!=="\x07"&&!(e[f]==="\x1B"&&e[f+1]==="\\");)f++;o=f<l?e[f]==="\x07"?f+1:f+2:l}else o+=2;continue}if(c==="\r"){i=0,o++;continue}if(c==="\b"){i>0&&(t[n].splice(i-1,1),i--),o++;continue}if(c===`
`){t.push([]),n++,i=0,o++;continue}t[n][i]=c,i++,o++}return t.map(c=>c.join("")).join(`
`)},uo=e=>nu(e.text),no=(e={})=>{const t=e.emitPartial!==!1;let n="",i=0;return{push(o,l){const c=n+o,p=[];let f="";if(l){const y=c.split(`
`),E=y.pop()??"";y.forEach((D,A)=>p.push(A===0?D.slice(i):D)),n=E,y.length>0&&(i=0),t&&!n.startsWith(tu)&&(f=n.slice(i),y.length===0&&(i=n.length))}else{if(n===""){const y=c.split(`
`),E=y.pop()??"";y.forEach((D,A)=>p.push(A===0?D.slice(i):D)),p.push(E.slice(i))}else if(i===0){let y=c;y.endsWith(`
`)&&(y=y.slice(0,-1)),p.push(y)}else p.push(c.slice(i));n="",i=0}return{completeLines:p,partialText:f}}}};class su{constructor(){Ue(this,"store",{})}get length(){return Object.keys(this.store).length}clear(){this.store={}}getItem(t){return Object.prototype.hasOwnProperty.call(this.store,t)?this.store[t]:null}key(t){return Object.keys(this.store)[t]||null}removeItem(t){delete this.store[t]}setItem(t,n){this.store[t]=String(n)}}function iu(){try{if(typeof window<"u"&&window.localStorage){const e="__python_you_storage_test__";return window.localStorage.setItem(e,e),window.localStorage.removeItem(e),window.localStorage}}catch{}return new su}const Le=iu(),Jr="python_you_installed_packages",Ma=new Set(["sys","os","math","random","time","datetime","json","re","string","collections","functools","itertools","typing","io","pathlib","copy","struct","enum","dataclasses","abc","ast","asyncio","base64","hashlib","unittest","logging","traceback","inspect","threading","queue","subprocess","csv","xml","urllib","http","socket","sqlite3","tempfile","shutil","glob","select","signal","errno","getpass","platform","types","weakref","gc"]),Fa={sklearn:"scikit-learn",bs4:"beautifulsoup4",PIL:"pillow",cv2:"opencv-python",yaml:"pyyaml",requests_mock:"requests-mock"};function fa(e){if(!e)return[];const t=new Set,n=e.split(`
`);for(const i of n){const o=i.trim();if(!o||o.startsWith("#"))continue;let l=o.match(/^import\s+([a-zA-Z0-9_,\s.]+)/);if(l&&l[1]){const c=l[1].split(",");for(const p of c){const f=p.trim().split(".")[0].split(/\s+as\s+/)[0].trim();if(f&&!Ma.has(f)){const y=Fa[f]||f;t.add(y)}}continue}if(l=o.match(/^from\s+([a-zA-Z0-9_.]+)\s+import/),l&&l[1]){const c=l[1].split(".")[0].trim();if(c&&!Ma.has(c)){const p=Fa[c]||c;t.add(p)}}}return Array.from(t)}function ou(e){const t=new Set;function n(i){for(const o of i)o.isFolder&&o.children?n(o.children):!o.isFolder&&o.name.endsWith(".py")&&o.content&&fa(o.content).forEach(c=>t.add(c))}return n(e),Array.from(t)}function ho(){try{const e=Le.getItem(Jr);if(e){const t=JSON.parse(e);if(Array.isArray(t))return t}}catch{}return["numpy"]}function so(e){try{Le.setItem(Jr,JSON.stringify(Array.from(new Set(e))))}catch{}}function au(e){const t=new Set,n=i=>{for(const o of i)o.isFolder?o.children&&n(o.children):o.name.endsWith(".py")&&t.add(o.name.slice(0,-3))};return n(e),t}const Xr="python_you_recent_packages",ru=20;function Ti(){try{const e=Le.getItem(Xr);if(e){const t=JSON.parse(e);if(Array.isArray(t))return t.filter(n=>n&&typeof n.name=="string"&&typeof n.at=="number")}}catch{}return[]}function Wa(e){const t=e.trim().toLowerCase();if(!t)return;const n=Ti().filter(i=>i.name!==t);n.unshift({name:t,at:Date.now()});try{Le.setItem(Xr,JSON.stringify(n.slice(0,ru)))}catch{}}function Ua(e,t){const n=ou(e),i=[];return Array.from(new Set([...n,...i]))}function Zr(e){const t=(e||"").trim();if(!t)return[];try{const n=JSON.parse(t),i=Math.max(1,Math.trunc(Number(n.line)||1)),o=Math.max(1,Math.trunc(Number(n.col)||1)),l=Math.max(i,Math.trunc(Number(n.endLine)||i));let c=Math.max(1,Math.trunc(Number(n.endCol)||o+1));return l===i&&c<=o&&(c=o+1),[{line:i,col:o,endLine:l,endCol:c,message:String(n.message||"语法错误"),severity:"error",source:"syntax"}]}catch{return[{line:1,col:1,endLine:1,endCol:2,message:t.slice(0,300),severity:"error",source:"syntax"}]}}const zt=ws({byTab:{},jumpSeq:0,jumpTabId:"",jumpLine:1,jumpCol:1,problemsSeq:0}),lu=M(()=>Object.values(zt.byTab).filter(e=>e.list.length>0).sort((e,t)=>e.name.localeCompare(t.name))),Hn=M(()=>{let e=0,t=0;for(const n of Object.values(zt.byTab))for(const i of n.list)i.severity==="error"?e+=1:i.severity==="warning"&&(t+=1);return{errors:e,warnings:t,total:e+t}});function du(e,t,n,i){if(e){if(!n.length){delete zt.byTab[e];return}zt.byTab[e]={tabId:e,name:t,path:i,list:n}}}function hs(e){if(!e){zt.byTab={};return}delete zt.byTab[e]}function uu(e,t,n){e&&(zt.jumpTabId=e,zt.jumpLine=t,zt.jumpCol=n,zt.jumpSeq+=1)}function ja(){zt.problemsSeq+=1}const Zt=()=>new Date().toLocaleTimeString(),cu=(e,t)=>{const n=/\.plot\(|plt\.|pyplot|savefig|\.bar\(|\.scatter\(|\.hist\(/,i=l=>n.test(l)||fa(l).some(c=>c==="matplotlib"||c==="pylab");if(i(e))return!0;const o=l=>l.some(c=>c.isFolder?!!c.children&&o(c.children):c.name.endsWith(".py")&&i(c.content||""));return o(t)},Ba=`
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
                print('[提示] 系统里没有找到中文字体，图上的中文会显示成方框')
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
`,Ga="@@PYSTUDIO_IMG@@",Ha=e=>e.startsWith(Ga)?"data:image/png;base64,"+e.slice(Ga.length):null,pu=/^[>.\s]+$/;function mu(e){const t=e.trim();return!t||t===">>>"||t==="..."?"":e.replace(/^\s*(>>>|\.\.\.)\s*/,"")}class fu{constructor(){Ue(this,"detected",null);Ue(this,"pythonAvailable",!1);Ue(this,"pythonVersion","");Ue(this,"listenerRegistered",!1);Ue(this,"listeners",{run:null,repl:null,pip:null});Ue(this,"replStarted",!1);Ue(this,"replStderr",null);Ue(this,"replStdout",no({emitPartial:!1}));Ue(this,"runStdout",no());Ue(this,"runOutput",null);Ue(this,"tempWorkspacePath",null);Ue(this,"runActive",P(!1));Ue(this,"capabilities",{streaming:!0,images:!0,stdin:!0,replStdin:!0,interrupt:"process",valueEcho:"repr"});Ue(this,"statusLabel",P(Je("engineLabelDefault")));Ue(this,"versions",P([]));Ue(this,"enabled",!0);Ue(this,"onNotice");Ue(this,"pipListCache",null)}pushRunStdout(t,n){const i=this.runOutput;if(!i)return;const{completeLines:o,partialText:l}=this.runStdout.push(t,n);for(const c of o){const p=Ha(c);i(p?{id:Ge(),type:"stdout",text:"",image:p,timestamp:Zt()}:{id:Ge(),type:"stdout",text:c+`
`,timestamp:Zt()})}l&&i({id:Ge(),type:"stdout",text:l,partial:!0,timestamp:Zt()})}resetReplBuffers(){var t;(t=this.replStderr)==null||t.sink.flush(),this.replStderr=null,this.replStdout=no({emitPartial:!1})}get supported(){return we.available()}shortVersion(t){const n=t.match(/(\d+\.\d+)/);return n?n[1]:t}async detect(){if(this.detected!==null)return{available:this.pythonAvailable,version:this.pythonVersion};try{const t=await we.detectPython();this.pythonAvailable=!!t.available,this.pythonVersion=t.version||"",this.versions.value=t.versions||[]}catch{this.pythonAvailable=!1}return this.detected=!0,this.statusLabel.value=this.pythonAvailable?Lt("engineLocal",{version:this.shortVersion(this.pythonVersion)}):Je("engineLabelDefault"),{available:this.pythonAvailable,version:this.pythonVersion}}async applyInterpreter(t){if(this.enabled=t!=="pyodide",t&&t!=="auto")try{await we.selectPython(t)}catch{}this.detected=null,await this.detect(),t==="pyodide"&&(this.statusLabel.value=Je("engineLabelDefault"))}async ensureListener(){this.listenerRegistered||(await we.onPythonEvent(t=>{const n=this.listeners[t.session];n&&n(t.kind,t.text,t.partial)}),this.listenerRegistered=!0)}async resolveCwd(t,n){var l;if(n)return n;if(this.tempWorkspacePath)return this.tempWorkspacePath;const i=t.map(c=>({path:c.path,content:c.content||"",isFolder:c.isFolder})),o=await we.materializeWorkspace(i);return this.tempWorkspacePath=o,(l=this.onNotice)==null||l.call(this,Lt("tempWorkspaceSaved",{path:o})),o}async runCode(t,n,i,o){if(this.listeners.run)return{success:!1,busy:!0,durationMs:0,failureKind:"interrupted"};const l=performance.now(),c="run";return await this.ensureListener(),i({id:Ge(),type:"system",text:Lt("runLocalPython",{version:this.pythonVersion||""}),timestamp:Zt()}),new Promise(async p=>{this.runActive.value=!0;const f=Da(i);this.runOutput=i,this.runStdout=no(),this.listeners[c]=(y,E,D=!1)=>{if(y==="stdout")this.pushRunStdout(E,D);else if(y==="stderr")f.push(E,D);else if(y==="done"){f.flush(),this.listeners[c]=null,this.runActive.value=!1;const A=Math.round(performance.now()-l);i({id:Ge(),type:"system",text:Lt("processExited",{code:E,duration:A}),timestamp:Zt()}),p({success:E==="0",durationMs:A,failureKind:E==="0"?void 0:"exitCode"})}else y==="error"&&(f.flush(),this.listeners[c]=null,this.runActive.value=!1,qi(i,E),p({success:!1,durationMs:Math.round(performance.now()-l),failureKind:"exception"}))};try{const y=await this.resolveCwd(n,o),E=cu(t,n)?Ba+`
`:"";await we.runPython(E+t,y)}catch(y){this.listeners[c]=null,this.runActive.value=!1,i({id:Ge(),type:"error",text:(y==null?void 0:y.message)||String(y),timestamp:Zt()}),p({success:!1,durationMs:Math.round(performance.now()-l),failureKind:"exception"})}})}writeRunInput(t){return this.pushRunStdout(t+`
`,!1),we.runPythonInput(t)}forwardRepl(t,n,i,o=!1){if(t==="stdout"){const{completeLines:l}=this.replStdout.push(n,o);for(const c of l){const p=Ha(c);if(p){i({id:Ge(),type:"stdout",text:"",image:p,timestamp:Zt()});continue}const f=mu(c);f&&i({id:Ge(),type:"stdout",text:f+`
`,timestamp:Zt()})}}else if(t==="stderr"){if(pu.test(n))return;(!this.replStderr||this.replStderr.onOutput!==i)&&(this.replStderr={sink:Da(i),onOutput:i}),this.replStderr.sink.push(n,o)}else t==="done"&&(this.resetReplBuffers(),this.replStarted=!1,this.listeners.repl=null,i({id:Ge(),type:"system",text:Je("replSessionEnded"),timestamp:Zt()}))}async runREPL(t,n,i){const o="repl";if(await this.ensureListener(),this.listeners[o]=(l,c,p)=>this.forwardRepl(l,c,n,p),!this.replStarted)try{await we.replStart(i,Ba),this.replStarted=!0}catch(l){this.replStarted=!1,this.listeners[o]=null,n({id:Ge(),type:"error",text:Lt("replStartFailed",{err:(l==null?void 0:l.message)||l}),timestamp:Zt()});return}try{await we.replInput(t)}catch(l){n({id:Ge(),type:"error",text:String((l==null?void 0:l.message)||l),timestamp:Zt()})}}runPipSession(t,n,i,o,l="install"){return new Promise(p=>{this.listeners.pip=(f,y)=>{if(f==="stdout"||f==="stderr"){if(Jd(y)){o==null||o(Xd(y));return}/Installing collected packages/i.test(y)&&(o==null||o(null)),i({id:Ge(),type:f==="stdout"?"stdout":"stderr",text:y+`
`,timestamp:Zt()})}else if(f==="done"){this.listeners.pip=null;const E=y==="0",D=l==="uninstall"?E?Lt("pipUninstalledOk",{name:n}):Lt("pipUninstallFailed",{name:n,code:y}):E?Lt("pipInstalledOk",{name:n}):Lt("pipInstallFailed",{name:n,code:y});i({id:Ge(),type:"system",text:D,timestamp:Zt()}),this.pipListCache=null,p(E)}},t().catch(f=>{this.listeners.pip=null,i({id:Ge(),type:"error",text:Lt("pipError",{err:(f==null?void 0:f.message)||f}),timestamp:Zt()}),p(!1)})})}async uninstallPackage(t,n,i){return await this.ensureListener(),this.runPipSession(()=>we.pipUninstall(t),t,n,i,"uninstall")}async check(t){return Zr(await we.checkPython(t))}async loadPackage(t,n,i){return await this.ensureListener(),this.runPipSession(()=>we.pipInstall(t),t,n,i)}async installFromFile(t,n,i,o){return await this.ensureListener(),this.runPipSession(()=>we.pipInstallFile(t),n,i,o)}async installedPackages(t=!1){if(!t&&this.pipListCache)return this.pipListCache;try{const n=await we.pipList();return this.pipListCache=new Set(n.map(i=>i.toLowerCase())),this.pipListCache}catch{return null}}async addInterpreter(t){const n=await we.addInterpreter(t);return this.versions.value.some(i=>i.id===n.id)||(this.versions.value=[...this.versions.value,n]),n}async stop(){try{await we.stopPython()}catch{}this.resetReplBuffers(),this.replStarted=!1,this.runActive.value=!1}}const lt=new fu,gu={streaming:!0,images:!0,stdin:!0,replStdin:!0,interrupt:"process",valueEcho:"repr"};class hu{constructor(){Ue(this,"id","native");Ue(this,"capabilities",gu);Ue(this,"workspaceRootProvider",()=>null)}get runActive(){return lt.runActive.value}async available(){return!lt.supported||!lt.enabled?!1:(await lt.detect()).available}runScript(t,n,i){return lt.runCode(t,n,i,this.workspaceRootProvider())}check(t){return lt.check(t)}runStatement(t,n){return lt.runREPL(t,n,this.workspaceRootProvider())}requestInput(t){t!==null&&lt.writeRunInput(t).catch(()=>{})}loadPackage(t,n,i){return n?lt.loadPackage(t,n,i):Promise.resolve(!1)}uninstall(t,n,i){return n?lt.uninstallPackage(t,n,i).then(o=>o?"done":"failed"):Promise.resolve("failed")}listInstalled(t=!1){return lt.installedPackages(t)}installFromFile(t,n,i,o){return lt.installFromFile(t,n,i,o)}stop(){return lt.supported?lt.stop():Promise.resolve()}}function Va(e){const t=[],n=i=>{for(const o of i)o.isFolder?o.children&&n(o.children):t.push({path:o.path,content:o.content||""})};return n(e),t}const An=()=>new Date().toLocaleTimeString(),vu={streaming:!0,images:!0,stdin:!0,replStdin:!1,interrupt:"worker-reset",valueEcho:"string"},To=class To{constructor(t,n){Ue(this,"id","pyodide");Ue(this,"capabilities",vu);Ue(this,"worker",null);Ue(this,"workerReady",!1);Ue(this,"workerLoading",!1);Ue(this,"initResolve",null);Ue(this,"initTimer",null);Ue(this,"lastInitError","");Ue(this,"checkResolve",null);Ue(this,"currentOp",null);this.stdinWaiting=t,this.stdinPrompt=n}get ready(){return this.workerReady}get loading(){return this.workerLoading}get lastError(){return this.lastInitError}available(){return Promise.resolve(this.workerReady)}ensureWorker(){if(this.worker)return this.worker;const t=new Worker(new URL("/Python-You/assets/pyodideWorker-Daq5z7Lj.js",import.meta.url),{type:"module"});return t.onmessage=n=>this.handleWorkerMessage(n.data),t.onerror=n=>{const i=n.message||Je("pyodideCdnUnavailable");this.currentOp&&(qi(this.currentOp.onOutput,i),this.currentOp.resolve({success:!1}),this.currentOp=null),this.lastInitError=i,this.terminateWorker()},this.worker=t,t}terminateWorker(){var t;(t=this.worker)==null||t.terminate(),this.worker=null,this.workerReady=!1,this.workerLoading=!1}clearInitTimer(){this.initTimer!==null&&(clearTimeout(this.initTimer),this.initTimer=null)}failInit(t){var n;this.lastInitError=t,this.clearInitTimer(),this.workerLoading=!1,(n=this.initResolve)==null||n.call(this,!1),this.initResolve=null,this.terminateWorker()}handleWorkerMessage(t){var n,i,o,l,c;switch(t.type){case"ready":this.workerReady=!0,this.workerLoading=!1,this.clearInitTimer(),(n=this.initResolve)==null||n.call(this,!0),this.initResolve=null;break;case"init-error":this.failInit(t.text);break;case"stdout":case"stderr":case"system":(i=this.currentOp)==null||i.onOutput({id:Ge(),type:t.type,text:t.text,partial:t.partial,timestamp:An()});break;case"error":this.currentOp&&qi(this.currentOp.onOutput,t.text);break;case"image":(o=this.currentOp)==null||o.onOutput({id:Ge(),type:"stdout",text:"",image:t.dataUrl,timestamp:An()});break;case"need-input":{this.stdinWaiting.value=!0,this.stdinPrompt.value=t.prompt||"";break}case"check-result":(l=this.checkResolve)==null||l.call(this,t.result),this.checkResolve=null;break;case"done":(c=this.currentOp)==null||c.resolve({success:t.success,value:t.value??null}),this.currentOp=null;break}}runInWorker(t,n){return new Promise(i=>{if(!this.worker){i({success:!1});return}this.currentOp={onOutput:n,resolve:i},this.worker.postMessage(t)})}init(t){if(this.workerReady)return Promise.resolve(!0);if(this.workerLoading)return Promise.resolve(!1);this.workerLoading=!0,this.lastInitError="",t==null||t({id:Ge(),type:"system",text:Je("pyodideLoading"),timestamp:An()});const n=this.ensureWorker();return new Promise(i=>{this.initResolve=i,this.initTimer=setTimeout(()=>this.failInit(Je("pyodideInitTimeout")),To.PYODIDE_TIMEOUT_MS),n.postMessage({type:"init"})})}syncFileSystem(t){!this.workerReady||!this.worker||this.worker.postMessage({type:"sync-fs",files:Va(t)})}check(t){if(!this.workerReady||!this.worker)return Promise.resolve([]);const n=this.worker;return new Promise(i=>{const o=setTimeout(()=>{this.checkResolve===l&&(this.checkResolve=null),i([])},4e3),l=c=>{clearTimeout(o),i(Zr(c))};this.checkResolve=l,n.postMessage({type:"check",code:t})})}async runScript(t,n,i){const o=performance.now();i({id:Ge(),type:"stdout",text:`
`,timestamp:An()});const l=await this.runInWorker({type:"run",code:t,files:Va(n)},i),c=Math.round(performance.now()-o);return i({id:Ge(),type:"stdout",text:`
`,timestamp:An()}),l.success&&i({id:Ge(),type:"system",text:Lt("processFinishedCode",{duration:c}),timestamp:An()}),{success:l.success,durationMs:c}}async runStatement(t,n){const i=await this.runInWorker({type:"repl",statement:t},n);return i.value&&n({id:Ge(),type:"stdout",text:i.value,timestamp:An()}),i.value??void 0}requestInput(t){var n;(n=this.worker)==null||n.postMessage({type:"input",value:t})}async loadPackage(t,n){return(await this.runInWorker({type:"install",pkg:t},n??(()=>{}))).success}uninstall(t,n){return n==null||n({id:Ge(),type:"system",text:Lt("pkgUninstalledListOnly",{name:t}),timestamp:An()}),Promise.resolve("list-only")}listInstalled(){return Promise.resolve(null)}async stop(){if(this.worker&&this.currentOp){const t=this.currentOp;this.currentOp=null,this.terminateWorker(),t.onOutput({id:Ge(),type:"system",text:Je("pyodideStopped"),timestamp:An()}),t.resolve({success:!1})}}};Ue(To,"PYODIDE_TIMEOUT_MS",15e3);let oa=To;const bn=()=>new Date().toLocaleTimeString(),yu={streaming:!1,images:!1,stdin:!1,replStdin:!1,interrupt:"none",valueEcho:"string"};class bu{constructor(){Ue(this,"id","demo");Ue(this,"capabilities",yu);Ue(this,"demoScope",{})}available(){return Promise.resolve(!0)}async runScript(t,n,i){const o=performance.now();i({id:Ge(),type:"info",text:Je("demoModeRunning"),timestamp:bn()});const l=[],c=[],p={math:{pi:Math.PI,e:Math.E,sqrt:Math.sqrt,sin:Math.sin,cos:Math.cos,factorial:f=>{let y=1;for(let E=2;E<=f;E++)y*=E;return y},gcd:(f,y)=>y===0?f:p.math.gcd(y,f%y)},sys:{version:"3.11.0 (Demo Mode)",platform:"browser"},json:{dumps:f=>JSON.stringify(f,null,2),loads:f=>JSON.parse(f)},random:{randint:(f,y)=>Math.floor(Math.random()*(y-f+1))+f},len:f=>f?f.length??Object.keys(f).length:0,sum:f=>Array.isArray(f)?f.reduce((y,E)=>y+E,0):0,max:(...f)=>Math.max(...Array.isArray(f[0])?f[0]:f),min:(...f)=>Math.min(...Array.isArray(f[0])?f[0]:f),abs:f=>Math.abs(f),range:(f,y,E=1)=>{const D=y===void 0?0:f,A=y===void 0?f:y,v=[];for(let H=D;H<A;H+=E)v.push(H);return v}};try{const f=t.split(`
`);for(let E=0;E<f.length;E++){const D=f[E].trim();if(!(!D||D.startsWith("#"))){if(D.startsWith("print(")&&D.endsWith(")")){const A=D.substring(6,D.length-1).trim(),v=this.evaluatePythonExpression(A,p);l.push(String(v));continue}if(D.includes("=")&&!D.startsWith("if")&&!D.startsWith("while")&&!D.includes("==")){const A=D.indexOf("="),v=D.substring(0,A).trim(),H=D.substring(A+1).trim();if(/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(v)){p[v]=this.evaluatePythonExpression(H,p);continue}}c.push(E+1)}}i({id:Ge(),type:"stdout",text:`
`,timestamp:bn()}),l.length>0&&l.forEach(E=>{i({id:Ge(),type:"stdout",text:E,timestamp:bn()})});const y=Math.round(performance.now()-o);return c.length>0?(i({id:Ge(),type:"warning",text:Lt("demoUnsupportedWarning",{count:c.length,lines:c.join(", ")}),timestamp:bn()}),{success:!1,durationMs:y,failureKind:"unsupportedSyntax"}):(i({id:Ge(),type:"stdout",text:`
`,timestamp:bn()}),i({id:Ge(),type:"system",text:Je("demoExecuted"),timestamp:bn()}),{success:!0,durationMs:y})}catch(f){const y=Math.round(performance.now()-o);return qi(i,(f==null?void 0:f.message)||String(f)),{success:!1,durationMs:y,failureKind:"exception"}}}async runStatement(t,n){try{const i=t.trim();if(i.startsWith("print(")&&i.endsWith(")")){const l=i.substring(6,i.length-1).trim(),c=this.evaluatePythonExpression(l,this.demoScope);return n({id:Ge(),type:"stdout",text:String(c),timestamp:bn()}),c}if(i.includes("=")&&!i.includes("==")){const l=i.indexOf("="),c=i.substring(0,l).trim(),p=i.substring(l+1).trim();if(/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(c)){const f=this.evaluatePythonExpression(p,this.demoScope);return this.demoScope[c]=f,f}}const o=this.evaluatePythonExpression(i,this.demoScope);return o!==void 0&&n({id:Ge(),type:"stdout",text:typeof o=="object"?JSON.stringify(o):String(o),timestamp:bn()}),o}catch(i){n({id:Ge(),type:"error",text:Lt("replErrorMsg",{err:(i==null?void 0:i.message)||i}),timestamp:bn()})}}loadPackage(t,n){return n==null||n({id:Ge(),type:"system",text:Lt("demoPkgRegistered",{name:t}),timestamp:bn()}),Promise.resolve(!0)}uninstall(t,n){return n==null||n({id:Ge(),type:"system",text:Lt("pkgUninstalledListOnly",{name:t}),timestamp:bn()}),Promise.resolve("list-only")}listInstalled(){return Promise.resolve(new Set(ho().map(t=>t.toLowerCase())))}stop(){return Promise.resolve()}evaluatePythonExpression(t,n){if(t=t.trim(),!t)return"";if(t.startsWith('"')&&t.endsWith('"')||t.startsWith("'")&&t.endsWith("'"))return t.substring(1,t.length-1).replace(/\\(['"\\\\nrt])/g,(i,o)=>{switch(o){case"n":return`
`;case"t":return"	";case"r":return"\r";default:return o}});if(t.startsWith('f"')&&t.endsWith('"')||t.startsWith("f'")&&t.endsWith("'"))return t.substring(2,t.length-1).replace(/\{([^}]+)\}/g,(l,c)=>String(this.evaluatePythonExpression(c,n))).replace(/\\(['"\\\\nrt])/g,(l,c)=>{switch(c){case"n":return`
`;case"t":return"	";case"r":return"\r";default:return c}});if(!isNaN(Number(t)))return Number(t);if(t==="True")return!0;if(t==="False")return!1;if(t==="None")return null;if(n[t]!==void 0)return n[t];try{let i=t.replace(/\/\//g,"Math.floor/").replace(/and/g,"&&").replace(/or/g,"||").replace(/not/g,"!");const o=Object.keys(n),l=o.map(p=>n[p]);return new Function(...o,`return ${i};`)(...l)}catch{return t}}}const Cn=P(null);let Ei=null;function _u(e,t=!0){return Cn.value={packages:e,canInstall:t},new Promise(n=>{Ei=n})}function bi(e){Cn.value=null,Ei==null||Ei(e),Ei=null}const Pn=P([]),cn=(e,t)=>{const n=Pn.value.find(i=>i.id===e);n?(n.status="running",n.label=t,n.settledAt=void 0):Pn.value.push({id:e,label:t,status:"running",progress:null})},Si=(e,t)=>{const n=Pn.value.find(i=>i.id===e);n&&(t.label!==void 0&&(n.label=t.label),t.progress!==void 0&&(n.progress=t.progress))},Wt=(e,t="done")=>{const n=Pn.value.find(i=>i.id===e);n&&(n.status=t,n.settledAt=Date.now())},xu=e=>{const t=Date.now(),n=Pn.value.filter(i=>i.status==="running"?!0:t-(i.settledAt??0)<e);n.length!==Pn.value.length&&(Pn.value=n)},_i=()=>new Date().toLocaleTimeString();class wu{constructor(t,n,i){Ue(this,"stdinWaiting",P(!1));Ue(this,"stdinPrompt",P(""));Ue(this,"isRunning",P(!1));Ue(this,"awaitingInput",M(()=>this.stdinWaiting.value||this.native.runActive));Ue(this,"stopRequested",!1);Ue(this,"capabilities");Ue(this,"workspaceRoot",null);Ue(this,"onEngineLoading");Ue(this,"analysisQueue",Promise.resolve());this.native=t,this.pyodide=n,this.demo=i,this.capabilities=P(i.capabilities)}async pick(t=!1){return!t&&await this.native.available()?this.native:!t&&this.pyodide.ready?this.pyodide:this.demo}analyze(t){const n=()=>this.analyzeNow(t),i=this.analysisQueue.then(n,n);return this.analysisQueue=i.then(()=>{},()=>{}),i}async analyzeNow(t){if(this.isRunning.value||this.awaitingInput.value)return null;try{if(await this.native.available())try{return await this.native.check(t)}catch(n){console.warn("[diagnostics] 本机语法检查失败，尝试 Pyodide",n)}if(!this.pyodide.ready){if(this.pyodide.loading){if(!await this.waitForPyodide())return null}else if(!await this.initPyodide()&&!await this.waitForPyodide())return null}if(this.isRunning.value||this.awaitingInput.value)return null;if(this.pyodide.ready)return await this.pyodide.check(t)}catch(n){console.warn("[diagnostics] 分析失败",n)}return null}async waitForPyodide(t=2e4){const n=Date.now();for(;!this.pyodide.ready&&this.pyodide.loading&&Date.now()-n<t;)await new Promise(i=>setTimeout(i,200));return this.pyodide.ready}async runCode(t,n,i,o=!1){if(this.isRunning.value)return i({id:Ge(),type:"system",text:Je("runnerBusy"),timestamp:_i()}),{success:!1,busy:!0,durationMs:0,failureKind:"interrupted"};this.stopRequested=!1,this.isRunning.value=!0;try{o||await this.ensureImports(t,n,i);let l=await this.pick(o);!o&&l.id==="demo"&&(!this.pyodide.ready&&!this.pyodide.loading&&await this.initPyodide(i),l=await this.pick(!1)),this.capabilities.value=l.capabilities;const c=await l.runScript(t,n,i);return!c.success&&(this.stopRequested||this.stdinWaiting.value)?c.failureKind="canceled":!c.success&&!c.failureKind&&(c.failureKind="exception"),c}finally{this.isRunning.value=!1}}async runREPL(t,n,i=!1,o){if(this.isRunning.value){n({id:Ge(),type:"system",text:Je("runnerBusy"),timestamp:_i()});return}(o==null?void 0:o.echo)!==!1&&n({id:Ge(),type:"input",text:`>>> ${t}`,timestamp:_i()}),this.isRunning.value=!0;try{let l=await this.pick(i);return!i&&l.id==="demo"&&(!this.pyodide.ready&&!this.pyodide.loading&&await this.initPyodide(n),l=await this.pick(!1)),this.capabilities.value=l.capabilities,await l.runStatement(t,n)}finally{this.isRunning.value=!1}}warmUpPyodide(){this.pyodide.ready||this.pyodide.loading||this.native.available().then(t=>{t||this.initPyodide()})}async initPyodide(t){var n,i;(n=this.onEngineLoading)==null||n.call(this,!0);try{const o=await this.pyodide.init(t);return o&&(this.capabilities.value=this.pyodide.capabilities),o}finally{(i=this.onEngineLoading)==null||i.call(this,!1)}}syncFileSystem(t){this.pyodide.syncFileSystem(t)}submitRunInput(t){var n,i,o,l;this.stdinWaiting.value?(this.stdinWaiting.value=!1,this.stdinPrompt.value="",(i=(n=this.pyodide).requestInput)==null||i.call(n,t)):t!==null&&((l=(o=this.native).requestInput)==null||l.call(o,t))}async stop(){this.stopRequested=!0,this.stdinWaiting.value=!1,this.stdinPrompt.value="",await this.native.stop(),await this.pyodide.stop()}async loadPackage(t,n,i,o=!1){return!o&&n&&await this.native.available()?this.native.loadPackage(t,n,i):(!o&&!this.pyodide.ready&&!this.pyodide.loading&&await this.initPyodide(n),!o&&this.pyodide.ready?this.pyodide.loadPackage(t,n):this.demo.loadPackage(t,n))}async installPackageFile(t,n,i,o){return await this.native.available()?this.native.installFromFile(t,n,i,o):(i({id:Ge(),type:"system",text:Je("importPkgUnsupported"),timestamp:_i()}),!1)}async scanInstalledPackages(){return await this.native.available()?this.native.listInstalled(!0):null}async uninstallPackage(t,n,i){return await this.native.available()?this.native.uninstall(t,n,i):(n({id:Ge(),type:"system",text:Lt("pkgUninstalledListOnly",{name:t}),timestamp:_i()}),"list-only")}async ensureImports(t,n,i){const o=fa(t);if(o.length===0)return;const l=au(n),c=o.filter(D=>!l.has(D));if(c.length===0)return;const p=await this.installedPackages();if(!p)return;const f=c.filter(D=>!p.has(D.toLowerCase()));if(f.length===0)return;const y=await this.native.available(),E=await _u(f,y);if(!(!y||!E)){cn("run-deps",Lt("statusInstallingPkg",{name:f.join(", ")}));try{for(const D of f)await this.loadPackage(D,i)}finally{Wt("run-deps")}}}async installedPackages(){return await this.native.available()?this.native.listInstalled(!1):new Set(ho().map(t=>t.toLowerCase()))}}const ku=P(!1),Tu=P(""),el=new hu,Eu=new oa(ku,Tu),Iu=new bu,rt=new wu(el,Eu,Iu);el.workspaceRootProvider=()=>rt.workspaceRoot;let ga=0;const tl=()=>{ga++};document.addEventListener("pointerdown",tl,!0);document.addEventListener("keydown",tl,!0);const Vn=e=>{e.__inlineEditSeqAtMount=ga,e.focus(),e instanceof HTMLInputElement&&e.select()},Ri=e=>e.__inlineEditSeqAtMount===ga,co={mounted:e=>{Vn(e),document.activeElement!==e&&setTimeout(()=>{document.activeElement!==e&&Ri(e)&&Vn(e)},0)}},Su=["data-fs-item-id","open"],Cu={slot:"leading",class:"material-symbols-rounded-fill"},Pu=["title"],$u={slot:"items",class:"tree-children"},qu={key:0,class:"tree-inline-create"},Ru=["placeholder"],Lu=["data-fs-item-id"],Au=["title"],Ou=ct({__name:"FileTreeNode",props:{item:{},activeFileId:{},editingItemId:{},creatingParentId:{},creatingIsFolder:{type:Boolean},dropTargetId:{},draggingItemId:{}},emits:["select-file","toggle-folder","start-create-file","start-create-folder","start-rename","confirm-create","confirm-rename","cancel-inline","delete-item","contextmenu-item"],setup(e,{emit:t}){const n=e,{t:i}=xt(),o=t,l=P(n.item.name),c=P("");Re(()=>n.item.name,ee=>{l.value=ee}),Re(()=>n.editingItemId,ee=>{ee===n.item.id&&(l.value=n.item.name)});const p=(ee,I)=>{const C=ee.toLowerCase();return C.endsWith(".py")||C.endsWith(".js")||C.endsWith(".ts")||C.endsWith(".json")||C.endsWith(".html")||C.endsWith(".css")?"code_blocks":"text_snippet"},f=()=>{n.editingItemId!==n.item.id&&(n.item.isFolder?o("toggle-folder",n.item):o("select-file",n.item))},y=()=>{n.item.isOpen!==!0&&o("toggle-folder",n.item)},E=()=>{n.item.isOpen!==!1&&o("toggle-folder",n.item)},D=()=>{const ee=l.value.trim();ee&&ee!==n.item.name?o("confirm-rename",n.item,ee):o("cancel-inline")},A=ee=>{const I=ee.target;if(Ri(I)){Vn(I);return}D()},v=()=>{const ee=c.value.trim();ee?(o("confirm-create",n.item.id,ee,!!n.creatingIsFolder),c.value=""):o("cancel-inline")},H=ee=>{const I=ee.target;if(Ri(I)){Vn(I);return}v()},J=()=>{l.value=n.item.name,c.value="",o("cancel-inline")};return(ee,I)=>{const C=Mr("FileTreeNode",!0);return e.item.isFolder?(m(),h("m3e-expandable-list-item",{key:0,class:$e(["tree-item tree-folder-item",{"is-drop-target":e.dropTargetId===e.item.id,"is-fs-dragging":e.draggingItemId===e.item.id}]),"data-fs-item-id":e.item.id,open:e.item.isOpen,onOpening:y,onClosing:E,onContextmenu:I[18]||(I[18]=et(w=>o("contextmenu-item",w,e.item),["prevent","stop"]))},[s("span",Cu,u(e.item.isOpen?"folder_open":"folder"),1),e.editingItemId===e.item.id?Ct((m(),h("input",{key:0,"onUpdate:modelValue":I[0]||(I[0]=w=>l.value=w),type:"text",class:"node-inline-input",onKeyup:[Qt(D,["enter"]),Qt(J,["esc"])],onBlur:A,onClick:I[1]||(I[1]=et(()=>{},["stop"])),onMousedown:I[2]||(I[2]=et(()=>{},["stop"])),onKeydown:I[3]||(I[3]=et(()=>{},["stop"]))},null,544)),[[r(co)],[tn,l.value]]):(m(),h("span",{key:1,class:"node-name",title:e.item.path},u(e.item.name),9,Pu)),s("div",$u,[e.creatingParentId===e.item.id?(m(),h("m3e-list-item",qu,[s("span",{slot:"leading",class:"material-symbols-rounded",style:en({color:e.creatingIsFolder?"var(--accent-amber-text)":"var(--text-secondary)"})},u(e.creatingIsFolder?"folder":"code_blocks"),5),Ct(s("input",{"onUpdate:modelValue":I[4]||(I[4]=w=>c.value=w),type:"text",class:"node-inline-input",placeholder:e.creatingIsFolder?r(i)("folderNamePlaceholder"):r(i)("fileNamePlaceholder"),onKeyup:[Qt(v,["enter"]),Qt(J,["esc"])],onBlur:H,onClick:I[5]||(I[5]=et(()=>{},["stop"])),onMousedown:I[6]||(I[6]=et(()=>{},["stop"])),onKeydown:I[7]||(I[7]=et(()=>{},["stop"]))},null,40,Ru),[[r(co)],[tn,c.value]])])):B("",!0),(m(!0),h(ve,null,Ae(e.item.children,w=>(m(),tt(C,{key:w.id,item:w,"active-file-id":e.activeFileId,"editing-item-id":e.editingItemId,"creating-parent-id":e.creatingParentId,"creating-is-folder":e.creatingIsFolder,"drop-target-id":e.dropTargetId,"dragging-item-id":e.draggingItemId,onSelectFile:I[8]||(I[8]=T=>o("select-file",T)),onToggleFolder:I[9]||(I[9]=T=>o("toggle-folder",T)),onStartCreateFile:I[10]||(I[10]=T=>o("start-create-file",T)),onStartCreateFolder:I[11]||(I[11]=T=>o("start-create-folder",T)),onStartRename:I[12]||(I[12]=T=>o("start-rename",T)),onConfirmCreate:I[13]||(I[13]=(T,de,X)=>o("confirm-create",T,de,X)),onConfirmRename:I[14]||(I[14]=(T,de)=>o("confirm-rename",T,de)),onCancelInline:I[15]||(I[15]=T=>o("cancel-inline")),onDeleteItem:I[16]||(I[16]=T=>o("delete-item",T)),onContextmenuItem:I[17]||(I[17]=(T,de)=>o("contextmenu-item",T,de))},null,8,["item","active-file-id","editing-item-id","creating-parent-id","creating-is-folder","drop-target-id","dragging-item-id"]))),128))])],42,Su)):(m(),h("m3e-list-action",{key:1,class:$e(["tree-item tree-file-item",{"is-active":e.activeFileId===e.item.id,"is-fs-dragging":e.draggingItemId===e.item.id}]),"data-fs-item-id":e.item.id,onClick:f,onContextmenu:I[23]||(I[23]=et(w=>o("contextmenu-item",w,e.item),["prevent","stop"]))},[s("span",{slot:"leading",class:$e(e.activeFileId===e.item.id?"material-symbols-rounded-fill":"material-symbols-rounded")},u(p(e.item.name)),3),e.editingItemId===e.item.id?Ct((m(),h("input",{key:0,"onUpdate:modelValue":I[19]||(I[19]=w=>l.value=w),type:"text",class:"node-inline-input",onKeyup:[Qt(D,["enter"]),Qt(J,["esc"])],onBlur:A,onClick:I[20]||(I[20]=et(()=>{},["stop"])),onMousedown:I[21]||(I[21]=et(()=>{},["stop"])),onKeydown:I[22]||(I[22]=et(()=>{},["stop"]))},null,544)),[[r(co)],[tn,l.value]]):(m(),h("span",{key:1,class:"node-name",title:e.item.path},u(e.item.name),9,Au))],42,Lu))}}}),pt=(e,t)=>{const n=e.__vccOpts||e;for(const[i,o]of t)n[i]=o;return n},zu=pt(Ou,[["__scopeId","data-v-4c93de12"]]);function nl(e,t){const n=()=>{const o=e.value;o&&o.style.setProperty(t,`${Math.max(0,o.offsetWidth-o.clientWidth)}px`)};let i=null;jt(()=>{n();const o=e.value;o&&(i=new ResizeObserver(n),i.observe(o)),window.addEventListener("resize",n)}),gn(()=>{i==null||i.disconnect(),i=null,window.removeEventListener("resize",n)})}const Nu={class:"attached-file-tree"},Du={class:"tree-content"},Mu={class:"tree-header-item"},Fu={slot:"overline",class:"tree-root-overline"},Wu={class:"tree-root-name"},Uu=["title"],ju={class:"search-box"},Bu={class:"tree-action-list"},Gu={key:0,class:"tree-inline-create"},Hu=["placeholder"],Vu={key:1,class:"empty-tree-state"},Qu={class:"material-symbols-rounded"},Ku={class:"fs-drag-ghost-name"},Yu=ct({__name:"FileTree",props:{workspaceItems:{},activeFileId:{},workspaceRoot:{}},emits:["select-file","toggle-folder","create-file","create-folder","rename-item","delete-item","move-item","refresh-workspace","contextmenu-filetree","show-toast"],setup(e,{expose:t,emit:n}){const i=e,o=n,{t:l}=xt(),c=P(""),p=P(null);nl(p,"--tree-scrollbar-width");const f=ws({active:!1,item:null,x:0,y:0,overRoot:!1}),y=P(null),E=P(null),D=P(!1);let A=null,v=null;const H=M(()=>{const j=new Map,U=re=>{for(const Ce of re)j.set(Ce.id,Ce),Ce.children&&U(Ce.children)};return U(i.workspaceItems),j}),J=(j,U)=>j.children?j.children.some(re=>re.id===U||J(re,U)):!1,ee=()=>{window.removeEventListener("pointermove",w),window.removeEventListener("pointerup",T),window.removeEventListener("pointercancel",de)},I=()=>{A=null,ee(),document.body.classList.remove("is-fs-dragging"),f.active=!1,f.item=null,f.x=0,f.y=0,f.overRoot=!1,y.value=null,E.value=null},C=(j,U)=>{f.x=j,f.y=U;const re=f.item,Ce=p.value;if(!re||!Ce){y.value=null,E.value=null,f.overRoot=!1;return}const Oe=document.elementFromPoint(j,U);if(!Oe||!Ce.contains(Oe)){y.value=null,E.value=null,f.overRoot=!1;return}const it=Oe.closest("[data-fs-item-id]");if(it){const ut=H.value.get(it.dataset.fsItemId||"")||null,gt=!!ut&&ut.isFolder&&ut.id!==re.id&&re.parentId!==ut.id&&!(re.isFolder&&J(re,ut.id));if(y.value=gt?ut.id:null,f.overRoot=!1,gt){const S=Ce.getBoundingClientRect(),O=it.getBoundingClientRect();E.value={left:O.left-S.left+Ce.scrollLeft+24,top:O.top-S.top+Ce.scrollTop+32,width:Math.max(0,O.width-24-12)}}else E.value=null;return}y.value=null,E.value=null,f.overRoot=re.parentId!==null},w=j=>{if(A){if(!A.dragging){if(Math.hypot(j.clientX-A.startX,j.clientY-A.startY)<5)return;const U=H.value.get(A.itemId);if(!U){I();return}A.dragging=!0,f.active=!0,f.item=U,document.body.classList.add("is-fs-dragging")}j.preventDefault(),C(j.clientX,j.clientY)}},T=()=>{const j=A,U=f.item,re=y.value,Ce=f.overRoot,Oe=!!(j!=null&&j.dragging);I(),!(!Oe||!U)&&(D.value=!0,v&&clearTimeout(v),v=setTimeout(()=>{D.value=!1,v=null},0),re?o("move-item",U,re):Ce&&o("move-item",U,null))},de=()=>I(),X=j=>{j.key==="Escape"&&A&&(j.preventDefault(),I())},me=j=>{if(j.button!==0)return;const U=j.target;if(!U||U.closest(".node-actions, input, button, .node-inline-input"))return;const re=U.closest("[data-fs-item-id]"),Ce=(re==null?void 0:re.dataset.fsItemId)||"";!Ce||!H.value.has(Ce)||(A={itemId:Ce,startX:j.clientX,startY:j.clientY,dragging:!1},window.addEventListener("pointermove",w),window.addEventListener("pointerup",T),window.addEventListener("pointercancel",de))},ce=j=>{D.value&&(j.preventDefault(),j.stopPropagation(),D.value=!1)},oe=M(()=>{if(!i.workspaceRoot)return null;const j=i.workspaceRoot.split(/[\\/]/).filter(Boolean);return j[j.length-1]||i.workspaceRoot}),te=P(null),qe=P(null),Ke=P(""),Me=j=>{const U=re=>{for(const Ce of re){if(Ce.id===j&&Ce.isFolder)return Ce.isOpen||o("toggle-folder",Ce),!0;if(Ce.children&&U(Ce.children))return!0}return!1};U(i.workspaceItems)},We=(j=null)=>{qe.value=null,te.value={parentId:j,isFolder:!1},Ke.value="",j&&Me(j)},ue=(j=null)=>{qe.value=null,te.value={parentId:j,isFolder:!0},Ke.value="",j&&Me(j)},pe=j=>{te.value=null,qe.value=j.id},ge=/[/\\:*?"<>|]/,G=j=>[...j].some(U=>U.charCodeAt(0)<32),Q=j=>{const U=j.trim();return U!==""&&U!=="."&&U!==".."&&!U.includes("..")&&!G(U)&&!ge.test(U)},Z=(j,U,re)=>{let Ce=U.trim();if(!Ce){Y();return}if(!re&&!Ce.includes(".")&&(Ce+=".py"),!Q(Ce)){o("show-toast",l("invalidFileName"));return}o(re?"create-folder":"create-file",j,Ce),Y()},N=()=>{te.value&&Z(te.value.parentId,Ke.value,te.value.isFolder)},ie=j=>{const U=j.target;if(Ri(U)){Vn(U);return}N()},ne=(j,U)=>{const re=U.trim();if(re===j.name){qe.value=null;return}if(!re){qe.value=null;return}if(!Q(re)){o("show-toast",l("invalidFileName"));return}o("rename-item",j,re),qe.value=null},Y=()=>{te.value=null,qe.value=null,Ke.value=""},V=j=>{if(!te.value)return;const U=j.target;if(U!=null&&U.closest(".tree-inline-create"))return;const re=document.activeElement;re instanceof HTMLInputElement&&re.classList.contains("node-inline-input")?(re.blur(),setTimeout(()=>{te.value&&Y()},0)):Y()};jt(()=>{document.addEventListener("pointerdown",V,!0),window.addEventListener("keydown",X)}),gn(()=>{document.removeEventListener("pointerdown",V,!0),window.removeEventListener("keydown",X),I(),v&&clearTimeout(v),document.body.classList.remove("is-fs-dragging")}),t({startRename:pe,startCreateFile:We,startCreateFolder:ue});const se=M(()=>{if(!c.value.trim())return i.workspaceItems;const j=c.value.toLowerCase().trim(),U=re=>re.reduce((Ce,Oe)=>{if(Oe.isFolder&&Oe.children){const it=U(Oe.children);(it.length>0||Oe.name.toLowerCase().includes(j))&&Ce.push({...Oe,isOpen:!0,children:it})}else Oe.name.toLowerCase().includes(j)&&Ce.push(Oe);return Ce},[]);return U(i.workspaceItems)});return(j,U)=>(m(),h("div",Nu,[s("div",Du,[s("m3e-list-item",Mu,[s("span",Fu,u(r(l)("explorerLabel")),1),s("span",Wu,u(oe.value||r(l)("workspace")),1),s("m3e-icon-button",{slot:"trailing",class:"tree-refresh-btn",size:"extra-small",title:r(l)("refreshWorkspace"),onClick:U[0]||(U[0]=re=>o("refresh-workspace"))},[...U[17]||(U[17]=[s("span",{class:"material-symbols-rounded"},"refresh",-1)])],8,Uu)]),s("div",ju,[s("m3e-search-bar",{class:"tree-search-bar",clearable:"",onClear:U[2]||(U[2]=re=>c.value="")},[U[18]||(U[18]=s("span",{slot:"leading",class:"material-symbols-rounded"},"search",-1)),Ct(s("input",{slot:"input","onUpdate:modelValue":U[1]||(U[1]=re=>c.value=re)},null,512),[[tn,c.value]])],32)]),s("div",{ref_key:"listRef",ref:p,class:$e(["tree-node-list",{"is-drop-root":f.overRoot}]),onPointerdown:me,onClickCapture:ce,onContextmenu:U[16]||(U[16]=et(re=>o("contextmenu-filetree",re,null),["prevent"]))},[s("m3e-action-list",Bu,[te.value&&te.value.parentId===null?(m(),h("m3e-list-item",Gu,[s("span",{slot:"leading",class:"material-symbols-rounded-fill",style:en({color:te.value.isFolder?"var(--accent-amber-text)":"var(--text-secondary)"})},u(te.value.isFolder?"folder":"code_blocks"),5),Ct(s("input",{"onUpdate:modelValue":U[3]||(U[3]=re=>Ke.value=re),type:"text",class:"node-inline-input",placeholder:te.value.isFolder?r(l)("folderNamePlaceholder"):r(l)("fileNamePlaceholder"),onKeyup:[Qt(N,["enter"]),Qt(Y,["esc"])],onBlur:ie,onClick:U[4]||(U[4]=et(()=>{},["stop"])),onMousedown:U[5]||(U[5]=et(()=>{},["stop"])),onKeydown:U[6]||(U[6]=et(()=>{},["stop"]))},null,40,Hu),[[r(co)],[tn,Ke.value]])])):B("",!0),se.value.length===0&&(!te.value||te.value.parentId!==null)?(m(),h("div",Vu,[U[19]||(U[19]=s("span",{class:"material-symbols-rounded empty-icon"},"folder_off",-1)),s("p",null,u(r(l)("noMatchingFiles")),1)])):B("",!0),(m(!0),h(ve,null,Ae(se.value,re=>{var Ce;return m(),tt(zu,{key:re.id,item:re,"active-file-id":e.activeFileId,"editing-item-id":qe.value,"creating-parent-id":te.value?te.value.parentId:null,"creating-is-folder":te.value?te.value.isFolder:!1,"drop-target-id":y.value,"dragging-item-id":f.active&&((Ce=f.item)==null?void 0:Ce.id)||null,onSelectFile:U[7]||(U[7]=Oe=>o("select-file",Oe)),onToggleFolder:U[8]||(U[8]=Oe=>o("toggle-folder",Oe)),onStartCreateFile:U[9]||(U[9]=Oe=>We(Oe)),onStartCreateFolder:U[10]||(U[10]=Oe=>ue(Oe)),onStartRename:U[11]||(U[11]=Oe=>pe(Oe)),onConfirmCreate:U[12]||(U[12]=(Oe,it,ut)=>Z(Oe,it,ut)),onConfirmRename:U[13]||(U[13]=(Oe,it)=>ne(Oe,it)),onCancelInline:Y,onDeleteItem:U[14]||(U[14]=Oe=>o("delete-item",Oe)),onContextmenuItem:U[15]||(U[15]=(Oe,it)=>o("contextmenu-filetree",Oe,it))},null,8,["item","active-file-id","editing-item-id","creating-parent-id","creating-is-folder","drop-target-id","dragging-item-id"])}),128))]),E.value?(m(),h("div",{key:0,class:"tree-drop-line","aria-hidden":"true",style:en({left:`${E.value.left}px`,top:`${E.value.top}px`,width:`${E.value.width}px`})},null,4)):B("",!0)],34)]),(m(),tt(Qs,{to:"body"},[f.active&&f.item?(m(),h("div",{key:0,class:"fs-drag-ghost",style:en({left:`${f.x+14}px`,top:`${f.y+14}px`})},[s("span",Qu,u(f.item.isFolder?"folder":"description"),1),s("span",Ku,u(f.item.name),1)],4)):B("",!0)]))]))}}),Ju=pt(Yu,[["__scopeId","data-v-36768763"]]),Xu=ct({name:"ResizablePane",props:{orientation:{type:String,default:"horizontal"},value:{type:Number,required:!0},min:{type:Number,default:0},max:{type:Number,default:100},collapseThreshold:{type:Number,default:6},endMinPx:{type:Number,default:0},startMinPx:{type:Number,default:0},animated:{type:Boolean,default:!1}},emits:{"update:value":e=>!0,collapse:(e,t)=>!0,expand:e=>!0},setup(e,{emit:t,slots:n}){const i=P(null),o=P(!1);let l=null;const c=.2,p=ue=>Math.min(e.max,Math.max(e.min,ue)),f=M(()=>e.orientation==="horizontal"),y=4,E=8,D=()=>{const ue=i.value;return ue?f.value?ue.clientWidth:ue.clientHeight:0},A=(ue,pe=D())=>{if(pe<=0)return Number.POSITIVE_INFINITY;const ge=Math.max(0,ue/100*pe-y);return pe-ge-E},v=ue=>{const pe=D();if(pe<=0)return e.max;const ge=(pe-E-ue+y)/pe*100;return Math.min(e.max,Math.max(e.min,ge))},H=()=>e.endMinPx>0?v(e.endMinPx+.5):e.max,J=(ue,pe=D())=>pe<=0?0:Math.max(0,ue/100*pe-y),ee=ue=>{const pe=D();if(pe<=0)return e.min;const ge=(ue+y)/pe*100;return Math.min(e.max,Math.max(e.min,ge))},I=()=>e.startMinPx>0?ee(e.startMinPx+.5):e.min,C=ue=>{var ge,G;if(ue.button!==0)return;const pe=i.value;if(pe){if(l={start:f.value?ue.clientX:ue.clientY,startValue:e.value,size:f.value?pe.clientWidth:pe.clientHeight,lastValue:e.value,lastValidValue:e.value,lastDelta:0},l.size<=0){l=null;return}o.value=!0;try{(G=(ge=ue.currentTarget).setPointerCapture)==null||G.call(ge,ue.pointerId)}catch{}window.addEventListener("pointermove",w),window.addEventListener("pointerup",de),window.addEventListener("pointercancel",de),ue.preventDefault()}},w=ue=>{if(!l)return;const ge=((f.value?ue.clientX:ue.clientY)-l.start)/l.size*100,G=p(l.startValue+ge);Math.abs(G-l.lastValue)>1e-6&&(l.lastDelta=G-l.lastValue),l.lastValue=G,e.startMinPx>0&&J(G,l.size)>=e.startMinPx&&(l.lastValidValue=G),t("update:value",G)},T=()=>{l=null,o.value=!1,window.removeEventListener("pointermove",w),window.removeEventListener("pointerup",de),window.removeEventListener("pointercancel",de)},de=()=>{const ue=l;if(ue&&ue.size>0){const pe=J(ue.lastValue,ue.size),ge=A(ue.lastValue,ue.size),G=ue.lastDelta>0,Q=ue.lastDelta<0;if(e.startMinPx>0&&ue.lastValue>0&&pe<e.startMinPx){const Z=pe/e.startMinPx;if(G&&Z>=c){T(),t("expand","start");return}t("update:value",0),t("collapse","start",Math.max(ue.lastValidValue,I()))}else if(e.endMinPx>0&&ue.lastValue<100&&ge<e.endMinPx){const Z=ge/e.endMinPx;if(Q&&Z>=c){T(),t("expand","end");return}t("update:value",100),t("collapse","end")}else ue.lastValue<=e.collapseThreshold?(t("update:value",0),t("collapse","start",ue.lastValue)):ue.lastValue>=100-e.collapseThreshold&&(t("update:value",100),t("collapse","end"))}T()},X=ue=>{const pe=ue.shiftKey?10:2,ge=f.value?"ArrowLeft":"ArrowUp",G=f.value?"ArrowRight":"ArrowDown";if(ue.key===ge){if(e.endMinPx>0&&e.value>=100){t("update:value",H()),ue.preventDefault();return}const Q=p(e.value-pe);e.startMinPx>0&&Q>0&&J(Q)<e.startMinPx?(t("update:value",0),t("collapse","start",Math.max(e.value,I()))):t("update:value",Q),ue.preventDefault()}else if(ue.key===G){if(e.startMinPx>0&&e.value<=0){t("update:value",I()),ue.preventDefault();return}const Q=p(e.value+pe);e.endMinPx>0&&e.value<100&&A(Q)<e.endMinPx?(t("update:value",100),t("collapse","end")):t("update:value",Q),ue.preventDefault()}else if(ue.key==="Home"){const Q=p(e.min);t("update:value",Q),Q<=e.collapseThreshold&&t("collapse","start",e.value),ue.preventDefault()}else if(ue.key==="End"){const Q=p(e.max);t("update:value",Q),Q>=100-e.collapseThreshold&&t("collapse","end"),ue.preventDefault()}},me=()=>t("update:value",p(50));let ce=null;const oe=()=>{if(!e.endMinPx||o.value||e.value>=100||A(e.value)>=e.endMinPx)return;const ue=H();A(ue)>=e.endMinPx?t("update:value",ue):(t("update:value",100),t("collapse","end"))},te=()=>{!e.startMinPx||o.value||e.value<=0||J(e.value)>=e.startMinPx||(t("update:value",0),t("collapse","start",I()))},qe=()=>{ce||!e.endMinPx&&!e.startMinPx||!i.value||(ce=new ResizeObserver(()=>{te(),oe()}),ce.observe(i.value))};jt(()=>{qe(),te(),oe()}),Re(()=>e.endMinPx,ue=>{if(!ue&&!e.startMinPx){ce==null||ce.disconnect(),ce=null;return}qe(),oe()}),Re(()=>e.startMinPx,ue=>{if(!ue&&!e.endMinPx){ce==null||ce.disconnect(),ce=null;return}qe(),te()}),Re(()=>e.value,()=>{te(),!(e.value>=100)&&oe()}),gn(()=>{T(),ce==null||ce.disconnect(),ce=null});const Ke=()=>{var ue;return(((ue=n.default)==null?void 0:ue.call(n))??[]).filter(pe=>pe.type!==Td&&pe.type!==Ed)},Me=M(()=>{if(!o.value)return null;const ue=(l==null?void 0:l.size)??D();return e.startMinPx>0&&e.value>0&&J(e.value,ue)<e.startMinPx?"start":e.endMinPx>0&&e.value<100&&A(e.value,ue)<e.endMinPx?"end":null}),We=M(()=>{const ue=Me.value;if(!ue)return 0;const pe=(l==null?void 0:l.size)??D();return ue==="start"?e.startMinPx>0?Math.min(1,Math.max(0,J(e.value,pe)/e.startMinPx)):0:e.endMinPx>0?Math.min(1,Math.max(0,A(e.value,pe)/e.endMinPx)):0});return()=>{const ue=Ke(),pe=Me.value,ge=pe&&l?pe==="start"?l.lastDelta>0?"open":"close":l.lastDelta<0?"open":"close":"close",G=pe==="start"?ge==="open"?"left_panel_open":"left_panel_close":ge==="open"?"right_panel_open":"right_panel_close",Q=We.value;return ds("div",{ref:i,class:["resizable-pane",`is-${e.orientation}`,{"is-animated":e.animated,"is-dragging":o.value}],style:{"--pane-value":`${e.value}%`}},[ds("div",{class:["pane-start",{"is-collapse-preview":pe==="start"}]},ue[0]?[ue[0]]:[]),ds("div",{class:"pane-handle",role:"separator",tabindex:0,"aria-orientation":f.value?"vertical":"horizontal","aria-valuemin":e.min,"aria-valuemax":e.max,"aria-valuenow":Math.round(e.value),"aria-label":"Resize panes",onPointerdown:C,onKeydown:X,onDblclick:me},[ds("span",{class:"handle-line"})]),ds("div",{class:["pane-end",{"is-collapse-preview":pe==="end"}]},ue[1]?[ue[1]]:[]),pe?ds("div",{class:["pane-collapse-hint",`is-${pe}`],style:{"--collapse-progress":String(Q)},"aria-hidden":"true"},[ds("span",{class:"material-symbols-rounded"},G)]):null])}}}),po=pt(Xu,[["__scopeId","data-v-babfbf2d"]]);async function Vs(e){if(!e)return!1;try{if(navigator.clipboard&&window.isSecureContext)return await navigator.clipboard.writeText(e),!0}catch{}try{const t=document.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.position="fixed",t.style.top="0",t.style.left="0",t.style.opacity="0",document.body.appendChild(t),t.focus(),t.select();const n=document.execCommand("copy");return document.body.removeChild(t),n}catch{return!1}}async function Zu(){try{if(navigator.clipboard&&window.isSecureContext)return await navigator.clipboard.readText()}catch{}return null}const ec=["ui:toast","ui:statusbar","ui:toolbar","ui:nav","ui:commands","ui:contextmenu","ui:panel","ui:settings","editor:read","editor:write","workspace:read","workspace:write","theme:apply","tutorials:register","storage","python:run"];function sl(e){return ec.includes(e)}const Qa=50,tc=4e3,Nn=P([]),On=P(null),vs=P(0);let nc=1,Qn=null;const vo=[],ha=()=>{if(vo.length===0){On.value=null;return}const e=vo.shift();On.value=e,!e.action&&(Qn=setTimeout(()=>{Qn=null,ha()},tc))},Eo=(e,t,n)=>{const i={id:nc++,message:e,timestamp:Date.now(),action:t||void 0,actionCallback:n||null};Nn.value.unshift(i),vs.value+=1,Nn.value.length>Qa&&(Nn.value=Nn.value.slice(0,Qa)),vo.push(i),On.value===null&&ha()},Ka=()=>{Qn!==null&&(clearTimeout(Qn),Qn=null),ha()},Ya=()=>{vs.value=0},Ja=()=>{Nn.value=[],vs.value=0,vo.length=0,Qn!==null&&(clearTimeout(Qn),Qn=null),On.value=null},Xa=e=>{e.actionCallback&&e.actionCallback()},sc=200,Es=P([]),ic=M(()=>{const e={};for(const t of Es.value)t.level==="error"&&(e[t.pluginId]=(e[t.pluginId]||0)+1);return e});function an(e,t){const n=t instanceof Error?t.message:t?String(t):"",i=n&&!e.message.includes(n)?`${e.message}：${n}`:e.message,o={id:Ge(),pluginId:e.pluginId,pluginName:e.pluginName||e.pluginId,level:e.level||"error",phase:e.phase,message:i,timestamp:Date.now()},l=Es.value.filter(c=>!(c.pluginId===o.pluginId&&c.phase===o.phase&&c.message===i));if(l.unshift(o),Es.value=l.slice(0,sc),typeof window<"u"&&o.level!=="info"){const c=`[${o.pluginName}] ${o.message}`;Nn.value.some(p=>p.message===c)||Eo(c)}return o}function oc(e){Es.value=e?Es.value.filter(t=>t.pluginId!==e):[]}function ac(e){Es.value=Es.value.filter(t=>t.phase!==e)}let aa=null;function Za(e){aa=e}function St(){if(!aa)throw new Error("插件宿主尚未就绪");return aa}const js=P([]),Bs=P([]),Gs=P([]),Dn=P([]),ys=P([]),bs=P([]),_s=P([]),xs=P([]),yo=P([]),bo=P([]),Hs=P([]),_o=new Map,Ci=new Map,xo=new Set;function rc(e){for(const t of xo)try{t(e)}catch(n){console.warn("[plugin] workspace listener failed",n)}}function lc(){js.value=[],Bs.value=[],Gs.value=[],Dn.value=[],ys.value=[],bs.value=[],_s.value=[],xs.value=[],yo.value=[],bo.value=[],Hs.value=[],_o.clear(),xo.clear();for(const[e,t]of Ci.entries()){for(const n of t)document.documentElement.style.removeProperty(n);Ci.delete(e)}}function Ws(e,t,n){try{const i=n();if(i instanceof Promise)return i.catch(o=>{an({pluginId:e.pluginId,pluginName:e.pluginName,phase:"runtime",message:t},o)})}catch(i){an({pluginId:e.pluginId,pluginName:e.pluginName,phase:"runtime",message:t},i)}}function er(e){const t=Dn.value.find(n=>n.id===e||`${n.pluginId}:${n.id}`===e);return t?(Ws(t,`执行命令「${t.title}」`,t.run),!0):!1}const va="python_you_plugin_config_",ya="python_you_plugin_storage_",Mn=P({});function ba(e){if(Mn.value[e])return Mn.value[e];let t={};try{const n=Le.getItem(va+e);if(n){const i=JSON.parse(n);i&&typeof i=="object"&&!Array.isArray(i)&&(t=i)}}catch{}return Mn.value={...Mn.value,[e]:t},t}function dc(e){return ba(e)}function il(e,t,n){const i=ba(e)[t];return i===void 0?n:i}function ra(e,t,n){const i={...ba(e),[t]:n};Mn.value={...Mn.value,[e]:i},Le.setItem(va+e,JSON.stringify(i));for(const o of _o.get(e)||[])try{o(t,n)}catch{}}function Ko(e){try{const t=Le.getItem(ya+e);if(!t)return{};const n=JSON.parse(t);return n&&typeof n=="object"&&!Array.isArray(n)?n:{}}catch{return{}}}function tr(e,t){Le.setItem(ya+e,JSON.stringify(t))}function uc(e){if(Le.removeItem(va+e),Mn.value[e]){const t={...Mn.value};delete t[e],Mn.value=t}}function cc(e){Le.removeItem(ya+e)}function pc(e,t){var n;return!!((n=e.manifest.permissions)!=null&&n.includes(t))}function ot(e,t){if(!pc(e,t))throw an({pluginId:e.manifest.id,pluginName:e.manifest.name,phase:"permission",message:`未声明权限 ${t}，调用已被拒绝`}),new Error(`插件「${e.manifest.name}」没有 ${t} 权限`)}const mc=/^[a-zA-Z0-9_-]+:/;function fc(e,t){const n=e.manifest.id,i=e.manifest.name,o=p=>mc.test(p)?p:`${n}:${p}`,l=p=>t.push(p);return{id:n,onCleanup:p=>l(p),commands:{register(p){var E,D;ot(e,"ui:commands");const f=(D=(E=e.manifest.contributes)==null?void 0:E.commands)==null?void 0:D.find(A=>A.id===p.id),y=o(p.id);Dn.value=[...Dn.value.filter(A=>A.id!==y),{pluginId:n,pluginName:i,id:y,title:p.title||(f==null?void 0:f.title)||p.id,icon:p.icon||(f==null?void 0:f.icon),keybinding:p.keybinding||(f==null?void 0:f.keybinding),run:p.run}],l(()=>{Dn.value=Dn.value.filter(A=>A.id!==y)})},async execute(p){var f,y;return ot(e,"ui:commands"),er(p)||er(o(p))?!0:await((y=(f=St()).executeAppCommand)==null?void 0:y.call(f,p))||!1}},editor:{getActiveFile(){return ot(e,"editor:read"),St().editor.getActiveFile()},getText(p){return ot(e,"editor:read"),St().editor.getText(p)},setText(p){ot(e,"editor:write"),St().editor.setText(p)},insertText(p){ot(e,"editor:write"),St().editor.insertText(p)},replaceSelection(p){ot(e,"editor:write"),St().editor.replaceSelection(p)},openFile(p){return ot(e,"editor:read"),St().editor.openFile(p)},onDidChange(p){ot(e,"editor:read");const f=St().editor.onDidChange(p);return l(f),f},onDidSave(p){ot(e,"editor:read");const f=St().editor.onDidSave(p);return l(f),f}},workspace:{list(p){return ot(e,"workspace:read"),St().workspace.list(p)},readFile(p){return ot(e,"workspace:read"),St().workspace.readFile(p)},writeFile(p,f){return ot(e,"workspace:write"),St().workspace.writeFile(p,f)},createFile(p,f){return ot(e,"workspace:write"),St().workspace.createFile(p,f)},createDir(p){return ot(e,"workspace:write"),St().workspace.createDir(p)},deletePath(p){return ot(e,"workspace:write"),St().workspace.deletePath(p)},rename(p,f){return ot(e,"workspace:write"),St().workspace.renamePath(p,f)},getRoot(){return ot(e,"workspace:read"),St().workspace.getRoot()},onDidChange(p){ot(e,"workspace:read"),xo.add(p);const f=()=>xo.delete(p);return l(f),f}},ui:{toast(p,f){ot(e,"ui:toast"),St().toast(p,f)},confirm(p,f){return ot(e,"ui:toast"),St().confirm(p,f)},addPanel(p){ot(e,"ui:panel"),js.value=[...js.value,{pluginId:n,pluginName:i,...p}],l(()=>{js.value=js.value.filter(f=>!(f.pluginId===n&&f.id===p.id))})},addNavItem(p){ot(e,"ui:nav");const f=`${n}:${p.id}`;ys.value=[...ys.value,{pluginId:n,pluginName:i,...p,id:f}],l(()=>{ys.value=ys.value.filter(y=>y.id!==f)})},addStatusBarItem(p){ot(e,"ui:statusbar");const f=`${n}:${p.id}`;bs.value=[...bs.value,{pluginId:n,pluginName:i,alignment:"right",...p,id:f}],l(()=>{bs.value=bs.value.filter(y=>y.id!==f)})},addToolbarButton(p){ot(e,"ui:toolbar");const f=`${n}:${p.id}`;_s.value=[..._s.value,{pluginId:n,pluginName:i,...p,id:f}],l(()=>{_s.value=_s.value.filter(y=>y.id!==f)})},addContextMenuItem(p){ot(e,"ui:contextmenu");const f=`${n}:${p.id}`;xs.value=[...xs.value,{pluginId:n,pluginName:i,...p,id:f}],l(()=>{xs.value=xs.value.filter(y=>y.id!==f)})},addSettings(p){ot(e,"ui:settings"),Hs.value=[...Hs.value.filter(f=>f.pluginId!==n),{pluginId:n,schema:p}],l(()=>{Hs.value=Hs.value.filter(f=>f.pluginId!==n)})}},theme:{register(p){Bs.value=[...Bs.value.filter(f=>!(f.pluginId===n&&f.theme.id===p.id)),{pluginId:n,pluginName:i,theme:p}],l(()=>{Bs.value=Bs.value.filter(f=>!(f.pluginId===n&&f.theme.id===p.id))})},apply(p){ot(e,"theme:apply"),St().applyTheme(p?`${n}:${p}`:null)},setCssVars(p){ot(e,"theme:apply");const f=Ci.get(n)||new Set;for(const[y,E]of Object.entries(p))!y.startsWith("--")||typeof E!="string"||(document.documentElement.style.setProperty(y,E),f.add(y));Ci.set(n,f),l(()=>{for(const y of f)document.documentElement.style.removeProperty(y);Ci.delete(n)})}},snippets:{register(p){ot(e,"editor:read"),Gs.value=[...Gs.value,{pluginId:n,pluginName:i,...p}],l(()=>{Gs.value=Gs.value.filter(f=>!(f.pluginId===n&&f.label===p.label))})}},tutorials:{registerSeries(p){ot(e,"tutorials:register"),yo.value=[...yo.value.filter(f=>!(f.pluginId===n&&f.series.id===p.id)),{pluginId:n,series:p}]},registerQuizzes(p){ot(e,"tutorials:register");for(const f of p)bo.value=[...bo.value.filter(y=>!(y.pluginId===n&&y.quiz.topicId===f.topicId)),{pluginId:n,quiz:f}]}},config:{get(p,f){return il(n,p,f)},getAll(){return{...dc(n)}},set(p,f){ra(n,p,f)},onDidChange(p){const f=_o.get(n)||new Set;f.add(p),_o.set(n,f),l(()=>f.delete(p))}},storage:{get(p,f){ot(e,"storage");const y=Ko(n)[p];return y===void 0?f:y},set(p,f){ot(e,"storage"),tr(n,{...Ko(n),[p]:f})},remove(p){ot(e,"storage");const f={...Ko(n)};delete f[p],tr(n,f)}},python:{run(p){return ot(e,"python:run"),St().python.run(p)}},log(...p){console.log(`[plugin:${n}]`,...p)}}}const ol="python_you_plugins";let Pi=null;function gc(e){Pi=e}function al(){return Pi}function hc(){return al()}function Pt(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}function dt(e){return typeof e=="string"&&e.trim()?e.trim():void 0}function vc(e){if(!Pt(e))return null;const t=dt(e.id),n=dt(e.title);return!t||!n?null:{id:t,title:n,icon:dt(e.icon),html:typeof e.html=="string"?e.html:void 0}}function yc(e){if(!Pt(e)||!Pt(e.colors))return null;const t=dt(e.id),n=dt(e.name);if(!t||!n)return null;const i={};for(const[o,l]of Object.entries(e.colors))typeof l=="string"&&(i[o]=l);return{id:t,name:n,colors:i}}function bc(e){if(!Pt(e))return null;const t=dt(e.label);return!t||typeof e.body!="string"?null:{label:t,body:e.body,description:typeof e.description=="string"?e.description:void 0}}function _c(e){if(!Pt(e))return null;const t=dt(e.id),n=dt(e.title);return!t||!n?null:{id:t,title:n,icon:dt(e.icon),keybinding:dt(e.keybinding)}}const xc=["boolean","string","number","select"];function wc(e){if(!Pt(e))return null;const t=dt(e.key),n=dt(e.label),i=xc.includes(e.type)?e.type:void 0;if(!t||!n||!i)return null;const o=Array.isArray(e.options)?e.options.filter(Pt).map(l=>({value:String(l.value??""),label:dt(l.label)||String(l.value??"")})).filter(l=>l.value!==""):void 0;return{key:t,label:n,description:typeof e.description=="string"?e.description:void 0,type:i,default:typeof e.default=="string"||typeof e.default=="number"||typeof e.default=="boolean"?e.default:void 0,options:o,min:typeof e.min=="number"?e.min:void 0,max:typeof e.max=="number"?e.max:void 0,step:typeof e.step=="number"?e.step:void 0,placeholder:typeof e.placeholder=="string"?e.placeholder:void 0}}function kc(e){if(!Pt(e))return null;const t=dt(e.topicId);if(!t||!Array.isArray(e.questions))return null;const n=e.questions.filter(i=>Pt(i)&&dt(i.id)&&dt(i.type));return{topicId:t,questions:n}}function Tc(e){if(!Pt(e)||!Array.isArray(e.headers)||!Array.isArray(e.rows))return;const t=n=>typeof n=="string"?n:String(n??"");return{headers:e.headers.map(t),rows:e.rows.filter(n=>Array.isArray(n)).map(n=>n.map(t))}}function Ec(e){return!Pt(e)||typeof e.content!="string"?null:{variant:e.variant==="secondary"||e.variant==="tertiary"||e.variant==="error"?e.variant:"primary",label:typeof e.label=="string"?e.label:void 0,content:e.content}}function Ic(e){if(!Pt(e)||typeof e.text!="string")return null;const t=Array.isArray(e.callouts)?e.callouts.map(Ec).filter(n=>!!n):void 0;return{heading:typeof e.heading=="string"?e.heading:void 0,text:e.text,table:Tc(e.table),code:typeof e.code=="string"?e.code:void 0,notes:typeof e.notes=="string"?e.notes:void 0,callouts:t!=null&&t.length?t:void 0}}function nr(e){if(!Array.isArray(e))return;const t=e.filter(n=>typeof n=="string");return t.length?t:void 0}function sr(e){if(!Pt(e))return null;const t=dt(e.id),n=dt(e.title);if(!t||!n||!Pt(e.content)||!Array.isArray(e.content.sections))return null;const i=e.content.sections.map(Ic).filter(o=>!!o);return{id:t,title:n,stage:typeof e.stage=="string"?e.stage:"",kind:e.kind==="reference"?"reference":void 0,summary:typeof e.summary=="string"?e.summary:"",content:{overview:typeof e.content.overview=="string"?e.content.overview:"",sections:i,codeExample:typeof e.content.codeExample=="string"?e.content.codeExample:void 0,takeaways:nr(e.content.takeaways),tips:nr(e.content.tips)}}}function Sc(e){if(!Pt(e))return null;const t=dt(e.id),n=dt(e.title);if(!t||!n)return null;const i=Array.isArray(e.topics)?e.topics.map(sr).filter(l=>!!l):void 0,o=Array.isArray(e.subcategories)?e.subcategories.filter(Pt).map(l=>({id:dt(l.id)||"",title:dt(l.title)||"",topics:Array.isArray(l.topics)?l.topics.map(sr).filter(c=>!!c):[]})).filter(l=>l.id&&l.title):void 0;return{id:t,title:n,icon:dt(e.icon),topics:i,subcategories:o}}function Cc(e){if(!Pt(e))return null;const t=dt(e.id);return!t||!Array.isArray(e.stages)?null:{id:t,title:dt(e.title)||t,icon:dt(e.icon)||"menu_book",summary:typeof e.summary=="string"?e.summary:"",stages:e.stages.map(Sc).filter(n=>!!n)}}function Pc(e){if(!Pt(e))return;const t={},n=[["panels",Array.isArray(e.panels)?e.panels:[],vc],["themes",Array.isArray(e.themes)?e.themes:[],yc],["snippets",Array.isArray(e.snippets)?e.snippets:[],bc],["commands",Array.isArray(e.commands)?e.commands:[],_c],["settings",Array.isArray(e.settings)?e.settings:[],wc],["quizzes",Array.isArray(e.quizzes)?e.quizzes:[],kc]];for(const[o,l,c]of n){const p=l.map(c).filter(f=>!!f);p.length&&(t[o]=p)}typeof e.css=="string"&&e.css.trim()&&(t.css=e.css);const i=dt(e.cssFile);if(i&&(t.cssFile=i),Array.isArray(e.scripts)){const o=e.scripts.map(l=>dt(l)).filter(l=>!!l);o.length&&(t.scripts=o)}return Object.keys(t).length?t:void 0}function rl(e){var c,p,f,y,E,D;if(!Pt(e))return null;const t=dt(e.id),n=dt(e.name);if(!t||!n)return null;const i=Array.isArray(e.tutorials)?e.tutorials.map(Cc).filter(A=>!!A):[],o=new Set(Array.isArray(e.permissions)?e.permissions.filter(A=>typeof A=="string"&&sl(A)):[]),l=Pc(e.contributes);return(c=l==null?void 0:l.panels)!=null&&c.length&&o.add("ui:panel"),(p=l==null?void 0:l.themes)!=null&&p.length&&o.add("theme:apply"),(f=l==null?void 0:l.commands)!=null&&f.length&&o.add("ui:commands"),(y=l==null?void 0:l.snippets)!=null&&y.length&&o.add("editor:read"),(E=l==null?void 0:l.settings)!=null&&E.length&&o.add("ui:settings"),((D=l==null?void 0:l.quizzes)!=null&&D.length||i.length)&&o.add("tutorials:register"),{id:t,name:n,version:dt(e.version)||"0.0.0",description:typeof e.description=="string"?e.description:"",author:dt(e.author),icon:dt(e.icon),apiVersion:typeof e.apiVersion=="number"?e.apiVersion:void 0,runtime:e.runtime==="isolated"?"isolated":"trusted",permissions:[...o],tutorials:i.length?i:void 0,contributes:l}}function $c(e){if(!Pt(e))return null;const t=e,n=Pt(t.manifest)?t.manifest:t,i=rl(n);if(!i)return null;const o=i.permissions||[],l=Array.isArray(t.grantedPermissions)?t.grantedPermissions.filter(c=>typeof c=="string"&&sl(c)):o;return{manifest:i,enabled:t.enabled!==!1,installedAt:typeof t.installedAt=="number"?t.installedAt:Date.now(),dir:typeof t.dir=="string"?t.dir:void 0,grantedPermissions:l}}const Ai=P(0);function Li(){Ai.value+=1}const Kt=P(qc());function qc(){try{const e=Le.getItem(ol);if(!e)return[];const t=JSON.parse(e);return Array.isArray(t)?t.map($c).filter(n=>!!n):[]}catch{return[]}}function Io(){const e=Kt.value.map(t=>({id:t.manifest.id,name:t.manifest.name,version:t.manifest.version,description:t.manifest.description,author:t.manifest.author,icon:t.manifest.icon,enabled:t.enabled,dir:t.dir,permissions:t.manifest.permissions||[],grantedPermissions:t.grantedPermissions,installedAt:t.installedAt}));Le.setItem(ol,JSON.stringify(e))}const Rc=M(()=>Kt.value);function Lc(e){return Kt.value.find(t=>t.manifest.id===e)}function Ks(e){return Kt.value.some(t=>t.manifest.id===e&&t.enabled)}function ir(e){return e.replace(/\\/g,"/").replace(/\/+$/,"").toLowerCase()}function Ac(e,t){return!!e&&!!t&&ir(e)===ir(t)}function mo(e){return(e.manifest.permissions||[]).filter(n=>!e.grantedPermissions.includes(n))}async function fo(){const e=al();if(!e)return{ok:!1,count:0,skipped:0,error:"no-workspace"};try{ac("scan");const t=await we.listPluginFolders(e),n=[],i=new Set;let o=0,l=0;for(const f of t){const y=bt(e,`/${f}`),E=Kt.value.find(J=>Ac(J.dir,y));let D;try{D=await we.readFile(bt(y,"/plugin.json"))}catch{E&&n.push(E);continue}let A=null;try{if(A=rl(JSON.parse(D)),!A)throw new Error("清单缺少 id / name")}catch(J){l++,an({pluginId:(E==null?void 0:E.manifest.id)||`folder:${f}`,pluginName:(E==null?void 0:E.manifest.name)||f,phase:"scan",message:"插件清单无效，已跳过"},J),E&&n.push(E);continue}if(i.has(A.id)){an({pluginId:A.id,pluginName:A.name,level:"warning",phase:"scan",message:`id「${A.id}」重复，已忽略 ${f}`});continue}i.add(A.id);const v=Kt.value.find(J=>J.manifest.id===A.id)||E,H=A.permissions||[];if(A.runtime==="isolated"&&an({pluginId:A.id,pluginName:A.name,level:"warning",phase:"scan",message:"isolated 运行时尚不可用，本次按 trusted 加载"}),v){const J=H.filter(ee=>!v.grantedPermissions.includes(ee));v.enabled&&J.length>0&&(v.enabled=!1,an({pluginId:A.id,pluginName:A.name,level:"warning",phase:"scan",message:`清单新增权限 ${J.join(", ")}，插件已停用，需要重新启用并确认`})),v.manifest=A,v.dir=y,n.push(v)}else n.push({manifest:A,enabled:!1,installedAt:Date.now(),dir:y,grantedPermissions:[]});o++}const c=[],p=new Set;for(const f of n)p.has(f.manifest.id)||(p.add(f.manifest.id),c.push(f));return Kt.value=c,Io(),Li(),{ok:!0,count:o,skipped:l}}catch(t){return an({pluginId:"__scan__",pluginName:"插件扫描",phase:"scan",message:"扫描插件失败"},t),Li(),{ok:!1,count:0,skipped:0,error:String((t==null?void 0:t.message)||t)}}}async function Yo(){if(!we.available()){Pi=null;return}try{Pi=await we.ensurePluginsDir()}catch{Pi=null}}function Oc(e){const t=Kt.value.findIndex(n=>n.manifest.id===e);return t<0?!1:(Kt.value.splice(t,1),Io(),uc(e),cc(e),oc(e),Li(),!0)}function Jo(e,t){const n=Kt.value.find(i=>i.manifest.id===e);return!n||t&&mo(n).length>0?!1:(n.enabled===t||(n.enabled=t,Io(),Li()),!0)}function or(e){const t=Kt.value.find(n=>n.manifest.id===e);return t?(t.grantedPermissions=[...t.manifest.permissions||[]],Io(),Li(),!0):!1}function Ys(){return Kt.value.filter(e=>e.enabled)}function wo(e,t){const n=`${e}:`;return t.startsWith(n)?t:n+t}function ar(e,t){const n=i=>({...i,id:wo(e,i.id)});return{...t,id:wo(e,t.id),stages:t.stages.map(i=>{var o,l;return{...i,topics:(o=i.topics)==null?void 0:o.map(n),subcategories:(l=i.subcategories)==null?void 0:l.map(c=>({...c,topics:c.topics.map(n)}))}})}}function zc(){const e=Kt.value.filter(n=>n.enabled&&n.manifest.tutorials).flatMap(n=>(n.manifest.tutorials||[]).map(i=>ar(n.manifest.id,i))),t=yo.value.filter(n=>Ks(n.pluginId)).map(n=>ar(n.pluginId,n.series));return[...e,...t]}function Nc(){const e=Kt.value.filter(n=>{var i;return n.enabled&&((i=n.manifest.contributes)==null?void 0:i.quizzes)}).flatMap(n=>{var i;return(((i=n.manifest.contributes)==null?void 0:i.quizzes)||[]).map(o=>({...o,topicId:wo(n.manifest.id,o.topicId)}))}),t=bo.value.filter(n=>Ks(n.pluginId)).map(n=>({...n.quiz,topicId:wo(n.pluginId,n.quiz.topicId)}));return[...e,...t]}function ll(){var t;const e=new Map;for(const n of Ys())for(const i of((t=n.manifest.contributes)==null?void 0:t.panels)||[])e.set(`${n.manifest.id}:${i.id}`,{pluginId:n.manifest.id,panel:i});for(const n of js.value)Ks(n.pluginId)&&e.set(`${n.pluginId}:${n.id}`,{pluginId:n.pluginId,panel:{id:n.id,title:n.title,icon:n.icon,html:n.html}});return[...e.values()]}function dl(){var t;const e=new Map;for(const n of Ys())for(const i of((t=n.manifest.contributes)==null?void 0:t.themes)||[])e.set(`${n.manifest.id}:${i.id}`,{pluginId:n.manifest.id,theme:i});for(const n of Bs.value)Ks(n.pluginId)&&e.set(`${n.pluginId}:${n.theme.id}`,{pluginId:n.pluginId,theme:n.theme});return[...e.values()]}function Dc(){const e=Kt.value.filter(n=>{var i;return n.enabled&&((i=n.manifest.contributes)==null?void 0:i.snippets)}).flatMap(n=>{var i;return((i=n.manifest.contributes)==null?void 0:i.snippets)||[]}),t=Gs.value.filter(n=>Ks(n.pluginId)).map(n=>({label:n.label,body:n.body,description:n.description}));return[...e,...t]}function Mc(){return Ys().filter(e=>{var t;return(t=e.manifest.contributes)==null?void 0:t.commands}).flatMap(e=>(e.manifest.contributes.commands||[]).map(t=>({pluginId:e.manifest.id,command:t})))}function Fc(){var t;const e=new Map;for(const n of Ys()){const i=((t=n.manifest.contributes)==null?void 0:t.settings)||[];i.length&&e.set(n.manifest.id,{pluginId:n.manifest.id,schema:i})}for(const n of Hs.value){if(!Ks(n.pluginId))continue;const i=e.get(n.pluginId);e.set(n.pluginId,{pluginId:n.pluginId,schema:[...(i==null?void 0:i.schema)||[],...n.schema]})}return[...e.values()]}function ul(e,t){const n=t.replace(/\\/g,"/").trim();return!n||n.includes("\0")||/^[A-Za-z]:/.test(n)||n.split("/").includes("..")?null:bt(e,n.startsWith("/")?n:`/${n}`)}async function Wc(){const e=[];for(const t of Ys()){const n=t.manifest.contributes;if(n&&(n.css&&e.push(`/* plugin: ${t.manifest.id} */
${n.css}`),n.cssFile&&t.dir)){const i=ul(t.dir,n.cssFile);if(!i)continue;try{const o=await we.readFile(i);e.push(`/* plugin: ${t.manifest.id} */
${o}`)}catch(o){an({pluginId:t.manifest.id,pluginName:t.manifest.name,level:"warning",phase:"css",message:`样式文件读取失败：${n.cssFile}`},o)}}}return e.join(`
`)}let la=[];function Uc(){for(const e of la)try{e.dispose()}catch{}la=[],lc()}async function jc(){var e,t;if(Uc(),!!we.available())for(const n of Ys()){const i=(e=n.manifest.contributes)==null?void 0:e.scripts;if(!(i!=null&&i.length)||!n.dir)continue;const o=[],l=fc(n,o);try{for(const c of i){const p=ul(n.dir,c);if(!p){an({pluginId:n.manifest.id,pluginName:n.manifest.name,level:"warning",phase:"activation",message:`脚本路径不合法：${c}`});continue}let f;try{f=await we.readFile(p)}catch(E){an({pluginId:n.manifest.id,pluginName:n.manifest.name,phase:"activation",message:`脚本读取失败：${c}`},E);continue}const y=URL.createObjectURL(new Blob([f],{type:"text/javascript"}));try{const E=await import(y),D=await((t=E.activate)==null?void 0:t.call(E,l));typeof D=="function"&&o.push(D)}catch(E){an({pluginId:n.manifest.id,pluginName:n.manifest.name,phase:"activation",message:`脚本激活失败：${c}`},E)}finally{URL.revokeObjectURL(y)}}la.push({id:n.manifest.id,dispose:()=>{for(const c of o.reverse())try{c()}catch{}}})}catch(c){an({pluginId:n.manifest.id,pluginName:n.manifest.name,phase:"activation",message:"插件脚本初始化失败"},c)}}}function Bc(e,t){var n;return(n=ll().find(i=>i.pluginId===e&&i.panel.id===t))==null?void 0:n.panel.html}function Gc(e){const t=/\$\{(\d+):([^}]*)\}|\$(\d+)/g;let n="",i=0,o=-1,l;for(;l=t.exec(e);)n+=e.slice(i,l.index),Number(l[1]??l[3])===1&&o<0&&(o=n.length),n+=l[2]??"",i=t.lastIndex;return n+=e.slice(i),{insertText:n,caretOffset:o>=0?o:n.length}}function Hc(){return Dc().map(e=>{const t=Gc(e.body);return{label:e.label,insertText:t.insertText,kind:"snippet",detail:e.description||Je("completionDetailPluginSnippet"),usage:e.description||e.body,caretOffset:t.caretOffset}})}const cl={abs:`abs(数字)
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
把多个序列按位置配对`},pl={assert:`assert 条件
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
生成器：每调用一次产出一个值`},ml={collections:`collections.Counter(序列)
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
画折线图`},Vc=["False","None","True","and","as","assert","async","await","break","class","continue","def","del","elif","else","except","finally","for","from","global","if","import","in","is","lambda","nonlocal","not","or","pass","raise","return","try","while","with","yield"],Qc=["abs","all","any","bin","bool","bytearray","bytes","callable","chr","classmethod","compile","complex","delattr","dict","dir","divmod","enumerate","eval","exec","filter","float","format","frozenset","getattr","globals","hasattr","hash","help","hex","id","input","int","isinstance","issubclass","iter","len","list","locals","map","max","memoryview","min","next","object","oct","open","ord","pow","print","property","range","repr","reversed","round","set","setattr","slice","sorted","staticmethod","str","sum","super","tuple","type","vars","zip"],Kc=["math","random","json","datetime","time","os","sys","re","string","collections","functools","itertools","typing","io","pathlib","copy","struct","enum","dataclasses","abc","ast","base64","hashlib","unittest","logging","traceback","inspect","threading","queue","subprocess","csv","xml","urllib","http","socket","sqlite3","tempfile","shutil","glob","signal","errno","getpass","platform","types","weakref","gc","matplotlib","numpy","pandas","scipy","sympy"],fl=[{label:"ifmain",insertText:`if __name__ == "__main__":
    pass`,kind:"snippet",detail:Je("completionDetailIfMain"),usage:`if __name__ == "__main__":
程序主入口：只有直接运行本文件时才执行`},{label:"def",insertText:`def name():
    pass`,kind:"snippet",detail:Je("completionDetailDef"),usage:`def 函数名(参数):
函数模板：定义一段可重复用的代码`},{label:"class",insertText:`class Name:
    def __init__(self):
        pass`,kind:"snippet",detail:Je("completionDetailClass"),usage:`class 类名:
类模板：定义对象蓝图`},{label:"for",insertText:`for item in items:
    `,kind:"snippet",detail:Je("completionDetailFor"),usage:`for 变量 in 序列:
循环模板：遍历每个元素`},{label:"if",insertText:`if condition:
    `,kind:"snippet",detail:Je("completionDetailIf"),usage:`if 条件:
条件模板：成立时执行`},{label:"withopen",insertText:`with open("file.txt", "r", encoding="utf-8") as f:
    content = f.read()`,kind:"snippet",detail:Je("completionDetailReadFile"),usage:`with open(文件名, "r") as 变量:
读文件模板：用完全自动关闭文件`},{label:"try",insertText:`try:
    pass
except Exception as e:
    print(e)`,kind:"snippet",detail:Je("completionDetailTry"),usage:`try: ... except 异常类型:
异常处理模板：出错时不崩溃`}],Yc={...pl,...cl,...ml,...Object.fromEntries(fl.filter(e=>e.usage).map(e=>[e.label,e.usage]))};function gl(e){return Yc[e]||null}function Jc(e){const t=new Set,n=new Set,i=l=>{if(!l)return;const c=/(?:def|class)\s+([A-Za-z_]\w*)/g;let p;for(;p=c.exec(l);)n.add(p[1]);const f=/(?:import|from)\s+([A-Za-z_]\w*)|^([A-Za-z_]\w*)\s*=/gm;for(;p=f.exec(l);)p[1]&&t.add(p[1]),p[2]&&t.add(p[2])},o=l=>{for(const c of l)c.isFolder&&c.children?o(c.children):!c.isFolder&&c.name.endsWith(".py")&&i(c.content||"")};return o(e),{names:Array.from(t),callables:Array.from(n)}}function ko(e,t){let n=t;for(;n>0&&/[A-Za-z0-9_.]/.test(e[n-1]);)n--;let i=t;for(;i<e.length&&/[A-Za-z0-9_.]/.test(e[i]);)i++;return{word:e.slice(n,i),start:n,end:i}}function Xc(e,t,n){const{word:i}=ko(e,t),o=i.toLowerCase(),l=new Set(n.callables),p=Array.from(new Set([...n.names,...n.callables])).map(v=>{const H=l.has(v);return{label:v,insertText:H?`${v}()`:v,kind:"identifier",detail:Je(H?"completionDetailCallable":"completionDetailVariable"),caretOffset:H?v.length+1:v.length}}),f=[...fl,...Hc(),...Vc.map(v=>({label:v,insertText:v,kind:"keyword",detail:Je("completionDetailKeyword"),usage:pl[v],caretOffset:v.length})),...Qc.map(v=>({label:v,insertText:`${v}()`,kind:"builtin",detail:Je("completionDetailBuiltin"),usage:cl[v],caretOffset:v.length+1})),...Kc.map(v=>({label:v,insertText:v,kind:"module",detail:Je("completionDetailModule"),usage:ml[v],caretOffset:v.length})),...p],y=new Set,E=[];for(const v of f)y.has(v.label)||(y.add(v.label),E.push(v));if(!o)return E;const D=E.filter(v=>v.label.toLowerCase().startsWith(o)),A=E.filter(v=>!v.label.toLowerCase().startsWith(o)&&v.label.toLowerCase().includes(o));return[...D,...A]}mn.registerLanguage("python",Pd);mn.registerLanguage("javascript",$d);mn.registerLanguage("typescript",qd);mn.registerLanguage("json",Rd);mn.registerLanguage("xml",Ld);mn.registerLanguage("css",Ad);mn.registerLanguage("markdown",Od);const Zc=e=>{var t;return((t=e.match(/^[ \t]*/))==null?void 0:t[0])??""},ep=new Set(["and","as","assert","async","await","break","class","continue","def","del","elif","else","except","finally","for","from","global","if","import","in","is","lambda","nonlocal","not","or","pass","raise","return","try","while","with","yield"]),tp=["**=","//=",">>=","<<=","->","**","//","<<",">>","<=",">=","==","!=","+=","-=","*=","/=","%=","@=","&=","|=","^=","+","-","*","/","%","@","&","|","^","~","<",">","="],rr=e=>e>="0"&&e<="9",np=/[\p{ID_Start}_]/u,sp=/[\p{ID_Continue}]/u,ip=e=>np.test(e),op=e=>sp.test(e),ap=(e,t)=>{var o;const n=e.slice(t),i=/^0[xX][0-9a-fA-F_]+|^0[oO][0-7_]+|^0[bB][01_]+/.exec(n);return i?i[0]:((o=/^(?:\d[\d_]*(?:\.[\d_]*)?|\.[\d_]+)(?:[eE][+-]?\d[\d_]*)?[jJ]?/.exec(n))==null?void 0:o[0])??n[0]},rp=(e,t)=>{let n=1,i=t;for(;i<e.length&&n>0;){const o=e[i];if(o==="{"){n++,i++;continue}if(o==="}"){n--,i++;continue}const l=hl(e,i);if(l){i+=l.text.length;continue}i++}return i},hl=(e,t)=>{let n=t;for(;n<e.length&&/[rRbBuUfF]/.test(e[n]);)n++;const i=e[n];if(i!=='"'&&i!=="'")return null;const o=/[fF]/.test(e.slice(t,n));if(e.startsWith(i.repeat(3),n)){const c=e.indexOf(i.repeat(3),n+3);return c===-1?{text:e.slice(t),openTriple:i}:{text:e.slice(t,c+3),openTriple:null}}let l=n+1;for(;l<e.length;){const c=e[l];if(c==="\\"){l+=2;continue}if(c===i)return{text:e.slice(t,l+1),openTriple:null};if(o&&c==="{"){if(e[l+1]==="{"){l+=2;continue}l=rp(e,l+1);continue}if(o&&c==="}"&&e[l+1]==="}"){l+=2;continue}l++}return{text:e.slice(t),openTriple:null}},lp=e=>{const t=[];let n=null,i=0;for(;i<e.length;){const o=e[i];if(o===" "||o==="	"||o==="\r"){i++;continue}if(o==="#"){t.push({kind:"comment",text:e.slice(i)});break}const l=hl(e,i);if(l){t.push({kind:"string",text:l.text}),l.openTriple&&(n=l.openTriple),i+=l.text.length;continue}if(e.startsWith("...",i)){t.push({kind:"name",text:"..."}),i+=3;continue}if(rr(o)||o==="."&&rr(e[i+1]??"")){const p=ap(e,i);t.push({kind:"number",text:p}),i+=p.length;continue}if(ip(o)){let p=i;for(;p<e.length&&op(e[p]);)p++;t.push({kind:"name",text:e.slice(i,p)}),i=p;continue}if(o==="("||o==="["||o==="{"){t.push({kind:"open",text:o}),i++;continue}if(o===")"||o==="]"||o==="}"){t.push({kind:"close",text:o}),i++;continue}if(o===","||o===";"){t.push({kind:"sep",text:o}),i++;continue}if(o===":"){if(e[i+1]==="="){t.push({kind:"op",text:":="}),i+=2;continue}t.push({kind:"colon",text:":"}),i++;continue}if(o==="."){t.push({kind:"dot",text:"."}),i++;continue}const c=tp.find(p=>e.startsWith(p,i));t.push({kind:"op",text:c??o}),i+=(c??o).length}return{tokens:t,openTriple:n}},lr=e=>!!e&&(e.kind==="number"||e.kind==="string"||e.kind==="close"||e.kind==="name"&&!ep.has(e.text)),dp=e=>!!e&&(e.kind==="name"||e.kind==="number"||e.kind==="string"||e.kind==="close"),up=(e,t=!1)=>{let n="",i=null,o=!1,l=!1;const c=[];for(const p of e){if(p.kind==="comment"){n+=(n?"  ":"")+p.text;break}let f=!1,y=!1;p.kind==="op"?(y=!lr(i)&&!(t&&!i),f=y?l||(i==null?void 0:i.kind)==="name":!0):p.kind==="open"?f=l||!lr(i)&&!!i&&i.kind!=="open"&&i.kind!=="dot"&&!o:p.kind==="name"||p.kind==="number"||p.kind==="string"?f=l||dp(i)&&!o:p.kind==="dot"&&(f=(i==null?void 0:i.kind)==="number"&&/^\d[\d_]*$/.test(i.text));const E=c[c.length-1],D=p.kind==="op"&&p.text==="="&&!!E&&!E.sawColon&&(E.bracket==="("||E.bracket==="[");if(D&&(f=!1),f&&n&&(n+=" "),n+=p.text,p.kind==="sep")l=!0;else if(p.kind==="colon"){const A=(E==null?void 0:E.bracket)==="[";E&&(E.sawColon=!0),l=!A}else p.kind==="open"?(c.push({bracket:p.text,sawColon:!1}),l=!1):p.kind==="close"?(c.pop(),l=!1):p.kind==="op"?l=!y&&!D:l=!1;i=p,o=p.kind==="op"&&y}return n},dr=(e,t=!1)=>{const n=lp(e);return{text:up(n.tokens,t),openTriple:n.openTriple}},cp=e=>{let t=null,n=!1;return e.split(`
`).map(i=>{const o=i.endsWith("\r")?"\r":"",l=o?i.slice(0,-1):i;if(t){n=!1;const f=t.repeat(3),y=l.indexOf(f);if(y===-1)return i;const E=l.slice(0,y+f.length),D=dr(l.slice(y+f.length));return t=D.openTriple,(D.text?E+" "+D.text:E)+o}const c=Zc(l),p=dr(l.slice(c.length),n);return n=/\\$/.test(l.trimEnd()),t=p.openTriple,c+p.text+o}).join(`
`)};let xi=null;const So=(e,t)=>{if(xi&&xi.doc===e&&xi.tabSize===t)return xi.state;const n=Nd.create({doc:e,extensions:[Dd,Md.of(" ".repeat(t))]});return xi={doc:e,tabSize:t,state:n},n},pp=(e,t,n)=>Fd(new Wd(So(e,n)),Math.max(0,Math.min(t,e.length))),ur=(e,t,n)=>{if(t<=0)return!1;const o=Ur(So(e,n)).resolveInner(Math.min(t,e.length)-1,1);for(let l=o;l;l=l.parent)if(l.name==="String"||l.name==="FormatString")return l.to>=t;return!1},mp=(e,t,n)=>{var l;const i=pp(e,t,n);if(i!==null)return i;const o=e.slice(e.lastIndexOf(`
`,t-1)+1,t);return((l=/^ */.exec(o))==null?void 0:l[0].length)??0},fp=(e,t)=>{const n=[];return Ur(So(e,t)).iterate({enter:i=>{if(i.name==="String"||i.name==="FormatString"||i.name==="Comment")return n.push({from:i.from,to:i.to}),!1}}),n.sort((i,o)=>i.from-o.from)},gp=(e,t)=>{const n=e.includes(`\r
`)&&!e.replace(/\r\n/g,"").includes(`
`),i=n?e.replace(/\r\n/g,`
`):e,o=So(i,t),l=[];zd(o,0,o.doc.length).iterChanges((f,y,E,D,A)=>{l.push({from:f,to:y,insert:A.toString()})});const c=l.filter(f=>i[f.from-2]!=="\\"),p=o.update({changes:o.changes(c)}).state.doc.toString();return n?p.replace(/\n/g,`\r
`):p},vl=(e,t,n)=>{let i=e.lastIndexOf(`
`,t-1)+1;const o=n>t&&e[n-1]===`
`?n-1:n,l=[];for(;;){l.push(i);const c=e.indexOf(`
`,i);if(c===-1||c>=o)break;i=c+1}return l},cr=(e,t)=>{let n=0;for(const i of t)if(i.at<e){if(i.remove>0&&e<i.at+i.remove)return i.at+n;n+=i.insert.length-i.remove}else if(i.at===e&&i.remove===0)n+=i.insert.length;else break;return e+n},yl=(e,t,n,i)=>{let o="",l=0;for(const c of t)o+=e.slice(l,c.at)+c.insert,l=c.at+c.remove;return{content:o+e.slice(l),start:cr(n,t),end:cr(i,t)}},hp=(e,t,n,i)=>{const o=" ".repeat(i),l=t===n,c=e.lastIndexOf(`
`,t-1)+1,p=vl(e,t,n).filter(f=>{const y=e.indexOf(`
`,f);return e.slice(f,y===-1?e.length:y).trim()!==""||l&&f===c}).map(f=>({at:f,remove:0,insert:o}));return yl(e,p,t,n)},vp=(e,t,n,i)=>{const o=vl(e,t,n).flatMap(l=>{var f;const c=e.slice(l);if(c.startsWith("	"))return[{at:l,remove:1,insert:""}];const p=((f=/^ */.exec(c))==null?void 0:f[0].length)??0;return p?[{at:l,remove:Math.min(p,i),insert:""}]:[]});return yl(e,o,t,n)},yp=(e,t,n,i)=>{if(t!==n)return null;const o=e.lastIndexOf(`
`,t-1)+1,l=e.slice(o,t);if(!l||!/^ +$/.test(l))return null;const c=l.length%i||i,p=t-c;return{content:e.slice(0,p)+e.slice(t),start:p,end:p}},bp={class:"hover-syntax"},_p={key:0,class:"hover-desc"},xp=ct({__name:"CodeUsageTooltip",props:{visible:{type:Boolean},syntax:{},description:{},x:{},y:{},fontSize:{}},setup(e){const t=e,n=M(()=>{const i=t.fontSize||14,o=i/15;return{fontSize:`${i}px`,left:`${t.x+12*o}px`,top:t.y>44*o?`${t.y-34*o}px`:`${t.y+16*o}px`}});return(i,o)=>(m(),tt(Qs,{to:"body"},[e.visible?(m(),h("div",{key:0,class:"code-hover-tooltip",style:en(n.value)},[s("div",bp,u(e.syntax),1),e.description?(m(),h("div",_p,u(e.description),1)):B("",!0)],4)):B("",!0)]))}}),bl=pt(xp,[["__scopeId","data-v-9fab537e"]]),mt=ws({active:!1,tabId:"",fromGroupId:"",label:"",x:0,y:0,target:null}),wp=()=>{mt.active=!1,mt.tabId="",mt.fromGroupId="",mt.label="",mt.x=0,mt.y=0,mt.target=null},kp=["data-editor-group-id"],Tp=["disabled","title"],Ep=["data-group-id"],Ip={key:0,class:"tab-drop-line","aria-hidden":"true"},Sp=["onClick","onPointerdown","onContextmenu","onKeydown"],Cp={class:"material-symbols-rounded tab-icon"},Pp={class:"tab-name"},$p={class:"tab-action-slot"},qp=["title"],Rp=["title","onClick"],Lp={key:0,class:"tab-drop-line","aria-hidden":"true"},Ap=["disabled","title"],Op=["title"],zp={class:"empty-editor-content"},Np={key:2,class:"active-editor-view"},Dp={key:0,class:"find-replace-widget"},Mp={class:"find-row"},Fp={class:"find-search-bar"},Wp=["placeholder","onKeydown"],Up={key:0,size:"medium",class:"find-badge"},jp=["title"],Bp=["title"],Gp=["title"],Hp={key:0,class:"replace-row"},Vp={class:"find-search-bar"},Qp=["placeholder","onKeydown"],Kp=["disabled","title"],Yp={slot:"icon",class:"material-symbols-rounded"},Jp=["disabled","title"],Xp={slot:"icon",class:"material-symbols-rounded"},Zp={key:1,class:"other-files-row"},em={class:"other-files-label"},tm=["disabled"],nm=["title","onMousedown"],sm={class:"code-area-wrapper"},im=["innerHTML"],om=["innerHTML"],am=["value"],rm=["onMouseenter","onMousedown","title"],lm={class:"completion-kind"},dm={class:"completion-label"},um={class:"completion-detail"},cm={class:"completion-footer"},io=.25,pm=ct({__name:"CodeEditor",props:{tabs:{},activeTabId:{},groupId:{},focused:{type:Boolean},showSplit:{type:Boolean,default:!0},tabDragEnabled:{type:Boolean,default:!0},splitHorizontal:{},splitVertical:{},config:{},workspaceFiles:{},codeTheme:{},initialCursors:{},command:{},commandActive:{type:Boolean}},emits:["select-tab","close-tab","split-group","contextmenu-tab","contextmenu-tabbar","tab-drop","content-change","save-tab","add-console-output","contextmenu-editor","cursor-change","show-toast","jump-to-file","undo-state","copy-result"],setup(e,{expose:t,emit:n}){var vn;const{t:i,tf:o}=xt(),l=e,c=n,p=P(null),f=P(null),y=P(null),E=M(()=>rt.isRunning.value),D=P(1),A=P(1),v=M(()=>l.tabs.find(g=>g.id===l.activeTabId)||null),H=P(!1),J=M(()=>l.showSplit&&l.workspaceFiles.length>0),ee=M(()=>H.value?{orientation:"vertical",position:l.splitVertical||"after",title:i("splitEditorDown"),icon:l.splitVertical==="before"?"splitscreen_top":"splitscreen_bottom"}:{orientation:"horizontal",position:l.splitHorizontal||"after",title:i("splitEditorRight"),icon:l.splitHorizontal==="before"?"splitscreen_left":"splitscreen_right"}),I=g=>!g||g.endsWith(".py")?"python":g.endsWith(".js")?"javascript":g.endsWith(".ts")?"typescript":g.endsWith(".json")?"json":g.endsWith(".html")||g.endsWith(".htm")?"xml":g.endsWith(".css")?"css":g.endsWith(".md")?"markdown":"python",C=g=>{if(!g)return"code_blocks";const b=g.toLowerCase();return b.endsWith(".py")||b.endsWith(".js")||b.endsWith(".ts")||b.endsWith(".json")||b.endsWith(".html")||b.endsWith(".css")?"code_blocks":"text_snippet"},w=M(()=>{if(!v.value)return"";const g=I(v.value.name),b=v.value.content||"";try{return g&&mn.getLanguage(g)?mn.highlight(b,{language:g}).value+`
`:mn.highlightAuto(b).value+`
`}catch{return b.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")+`
`}}),T=M(()=>v.value&&v.value.content.split(`
`).length||1),de=M(()=>{const g=Math.max(2,String(T.value).length),b=(l.config.fontSize||15)*.6;return`${Math.max(48,Math.ceil(g*b)+14)}px`}),X=M(()=>{const g=new Set;if(!ln.value||!It.value||!v.value)return g;const b=v.value.content.split(`
`),L=It.value.toLowerCase();return b.forEach((q,ae)=>{q.toLowerCase().includes(L)&&g.add(ae+1)}),g}),me=P(null),ce=P(null),oe=P(null),te=P(null);let qe=null;const Ke=()=>{const g=p.value;if(!g)return;const b=me.value,L=ce.value;if(b&&L){const he=g.scrollHeight>g.clientHeight;if(b.style.visibility=he?"visible":"hidden",he){const ye=b.clientHeight,Se=Math.max(32,g.clientHeight/g.scrollHeight*ye),ze=g.scrollHeight-g.clientHeight;L.style.height=`${Se}px`,L.style.top=`${g.scrollTop/ze*(ye-Se)}px`}}const q=oe.value,ae=te.value;if(q&&ae){const he=g.scrollWidth>g.clientWidth;if(q.style.visibility=he?"visible":"hidden",he){const ye=q.clientWidth,Se=Math.max(32,g.clientWidth/g.scrollWidth*ye),ze=g.scrollWidth-g.clientWidth;ae.style.width=`${Se}px`,ae.style.left=`${g.scrollLeft/ze*(ye-Se)}px`}}},Me=()=>{var g,b;(g=me.value)==null||g.classList.add("is-visible"),(b=oe.value)==null||b.classList.add("is-visible"),clearTimeout(qe),qe=setTimeout(()=>{var L,q;(L=me.value)==null||L.classList.remove("is-visible"),(q=oe.value)==null||q.classList.remove("is-visible")},800)},We=(g,b)=>{const L=p.value,q=b==="vertical"?me.value:oe.value,ae=b==="vertical"?ce.value:te.value;if(!L||!q||!ae)return;g.preventDefault();const he=ze=>{const Ze=q.getBoundingClientRect();if(b==="vertical"){const De=ae.offsetHeight,ft=L.scrollHeight-L.clientHeight,wt=ft>0?(ze.clientY-Ze.top-De/2)/(Ze.height-De):0;L.scrollTop=Math.max(0,Math.min(1,wt))*ft}else{const De=ae.offsetWidth,ft=L.scrollWidth-L.clientWidth,wt=ft>0?(ze.clientX-Ze.left-De/2)/(Ze.width-De):0;L.scrollLeft=Math.max(0,Math.min(1,wt))*ft}};he(g);const ye=ze=>he(ze),Se=()=>{q.classList.remove("is-dragging"),window.removeEventListener("pointermove",ye),window.removeEventListener("pointerup",Se)};q.classList.add("is-dragging"),window.addEventListener("pointermove",ye),window.addEventListener("pointerup",Se)},ue=()=>{Ie(),R.value&&p.value&&(_.value=rn(p.value.selectionStart)),p.value&&(f.value&&(f.value.scrollTop=p.value.scrollTop),y.value&&(y.value.scrollTop=p.value.scrollTop,y.value.scrollLeft=p.value.scrollLeft),ns.value&&(ns.value.scrollTop=p.value.scrollTop,ns.value.scrollLeft=p.value.scrollLeft),Ke(),Me())};Re(()=>{var g,b,L,q;return[(g=l.config)==null?void 0:g.fontSize,(b=l.config)==null?void 0:b.tabSize,l.codeTheme||((L=l.config)==null?void 0:L.codeTheme),(q=v.value)==null?void 0:q.content]},()=>at(Ke));const pe=()=>{if(!p.value)return;const g=p.value.value,b=p.value.selectionStart,L=g.substring(0,b).split(`
`);D.value=L.length,A.value=L[L.length-1].length+1;const q=v.value;q&&(re.value[q.path]={line:D.value,col:A.value},Oe(q.path,D.value,A.value)),R.value&&!Ee()&&Ye()},ge=(g,b,L,q=L)=>{const ae=p.value;if(ae){const he=ae.scrollTop;ae.value=b,ae.setSelectionRange(L,q),ae.scrollTop=he,pe()}c("content-change",g,b)},G=(g,b)=>{const L=Math.min(g.length,b.length);let q=0;for(;q<L&&g[q]===b[q];)q++;let ae=0;for(;ae<L-q&&g[g.length-1-ae]===b[b.length-1-ae];)ae++;return b.length-ae},Q=(g,b,L)=>{const q=g.substring(0,L),ae=q.split(`
`).length-1,he=L-(q.lastIndexOf(`
`)+1),ye=ne(b),Se=ye[Math.min(ae,ye.length-1)],ze=ae+1<ye.length?ye[ae+1]-1:b.length;return Math.min(Se+he,ze)};let Z=0,N=!1;const ie=()=>(l.config.fontSize||15)*1.5,ne=g=>{const b=[0];for(let L=0;L<g.length;L++)g[L]===`
`&&b.push(L+1);return b},Y=(g,b)=>{const L=p.value;if(!L)return;const q=L.value,ae=ne(q),he=ae.length,ye=Math.min(Math.max(1,Math.min(g,b)),he),Se=Math.min(Math.max(1,Math.max(g,b)),he),ze=ae[ye-1],Ze=Se<he?ae[Se]:q.length;L.focus(),L.setSelectionRange(ze,Ze),pe()},V=g=>{const b=f.value;if(!b)return 1;const L=b.getBoundingClientRect(),q=parseFloat(getComputedStyle(b).paddingTop)||0,ae=g-L.top-q+b.scrollTop,he=Math.floor(ae/ie())+1;return Math.min(Math.max(1,he),T.value)},se=g=>{N&&(g.preventDefault(),Y(Z,V(g.clientY)))},j=()=>{N=!1,document.removeEventListener("mousemove",se),document.removeEventListener("mouseup",j)},U=(g,b)=>{if(g.button===0){if(g.preventDefault(),g.shiftKey){Z=D.value,Y(Z,b);return}Z=b,N=!0,Y(b,b),document.addEventListener("mousemove",se),document.addEventListener("mouseup",j)}},re=P({});let Ce=null;Re(()=>l.initialCursors,g=>{g&&Object.assign(re.value,g)},{deep:!0,immediate:!0});const Oe=(g,b,L)=>{clearTimeout(Ce),Ce=setTimeout(()=>{c("cursor-change",{path:g,line:b,col:L})},400)},it=(g,b)=>{var wt,Ot;const L=p.value;if(!L)return;const q=L.value.split(`
`),ae=Math.max(1,Math.min(g,q.length));let he=0;for(let Tt=0;Tt<ae-1;Tt++)he+=(((wt=q[Tt])==null?void 0:wt.length)??0)+1;const ye=Math.max(1,b),Se=Math.min(ye-1,((Ot=q[ae-1])==null?void 0:Ot.length)??0);he+=Se,L.setSelectionRange(he,he);const ze=getComputedStyle(L),Ze=parseFloat(ze.fontSize)||15,De=parseFloat(ze.paddingLeft)||12,ft=De+$t((q[ae-1]??"").slice(0,Se),ze.font);ft-L.scrollLeft<De?L.scrollLeft=Math.max(0,ft-De):ft-L.scrollLeft>L.clientWidth-De&&(L.scrollLeft=Math.max(0,ft-L.clientWidth+De)),L.scrollTop=Math.max(0,(ae-3)*Ze*1.5),pe()},ut=g=>{const b=re.value[g];at(()=>it((b==null?void 0:b.line)??1,(b==null?void 0:b.col)??1))};Re(()=>l.activeTabId,()=>{const g=v.value;g&&ut(g.path)},{immediate:!0});const gt=g=>{if(!v.value||!p.value||g.isComposing)return;if(R.value){const he=!g.shiftKey&&!g.ctrlKey&&!g.metaKey&&!g.altKey;if(O.value.length===0||!Ee())Ye();else if(he&&(g.key==="ArrowDown"||g.key==="ArrowUp")){g.preventDefault();const Se=O.value.length,ze=g.key==="ArrowDown"?1:-1;_e.value=(_e.value+ze+Se)%Se;return}else if(he&&(g.key==="Enter"||g.key==="Tab")){g.preventDefault(),F();return}else if(g.key==="Escape"){g.preventDefault(),Ye();return}}if((g.ctrlKey||g.metaKey)&&!g.altKey){const he=g.key.toLowerCase();if(he==="z"){g.preventDefault(),g.shiftKey?Bt():Zs();return}if(he==="y"){g.preventDefault(),Bt();return}}if((g.ctrlKey||g.metaKey)&&g.code==="Space"){g.preventDefault(),k(!0);return}if(Be.has(g.key)||vt.has(g.key)){g.preventDefault(),_n(g.key);return}if((g.ctrlKey||g.metaKey)&&g.key==="s"){g.preventDefault(),c("save-tab",v.value.id);return}if((g.ctrlKey||g.metaKey)&&g.key.toLowerCase()==="f"){g.preventDefault(),ei();return}if((g.ctrlKey||g.metaKey)&&g.key.toLowerCase()==="h"){g.preventDefault(),$o();return}if((g.ctrlKey||g.metaKey)&&g.key==="Enter"){g.preventDefault(),$n();return}if(g.shiftKey&&g.altKey&&!g.ctrlKey&&!g.metaKey&&g.key.toLowerCase()==="f"){g.preventDefault(),Wi();return}const b=p.value,L=b.selectionStart,q=b.selectionEnd,ae=b.value;if(!(!g.shiftKey&&_t.has(g.key)&&L===q&&!ur(ae,L,kn())&&Wn(g,ae,L))){if(g.key==="Backspace"){const he=yp(ae,L,q,kn());if(he){g.preventDefault(),ge(v.value.id,he.content,he.start);return}}if(g.key==="Tab"){g.preventDefault();const he=g.shiftKey?vp(ae,L,q,kn()):hp(ae,L,q,kn());ge(v.value.id,he.content,he.start,he.end);return}if(g.key==="Enter"){g.preventDefault();const he=L===q?ae:ae.substring(0,L)+ae.substring(q),ye=" ".repeat(mp(he,L,kn())),Se=ae.substring(0,L)+`
`+ye+ae.substring(q);ge(v.value.id,Se,L+1+ye.length);return}}},S=g=>{if(!v.value)return;const b=g.target;c("content-change",v.value.id,b.value),pe(),k(!1)},O=P([]),_e=P(0),R=P(!1),_=P({left:0,top:0}),W=P({start:0,end:0}),le=P(null),Pe=P(null),Ee=()=>{const g=p.value;return!!g&&g.selectionStart===W.value.end&&g.selectionEnd===W.value.end},Te=(g,b)=>{g&&b===_e.value&&(Pe.value=g)},Ne=()=>{const g=le.value,b=Pe.value;if(!g||!b)return;const L=g.scrollTop,q=b.offsetTop,ae=q+b.offsetHeight;q<L?g.scrollTop=q:ae>L+g.clientHeight&&(g.scrollTop=ae-g.clientHeight)};Re(_e,()=>{at(Ne)});const Ye=()=>{R.value=!1,O.value=[]};Re(()=>{var g;return(g=l.config)==null?void 0:g.fontSize},()=>{R.value&&Ye()});let nt=null;const $t=(g,b)=>{if(!g)return 0;if(typeof document>"u")return g.length*9;nt||(nt=document.createElement("canvas"));const L=nt.getContext("2d");return L?(L.font=b,L.measureText(g).width):g.length*9},rn=g=>{const b=p.value,L=b==null?void 0:b.parentElement;if(!b||!L)return{left:12,top:12};const he=b.value.slice(0,g).split(`
`),ye=he.length-1,Se=he[ye].length,ze=getComputedStyle(b),De=(parseFloat(ze.fontSize)||15)*1.5,ft=ze.font,wt=parseFloat(ze.paddingTop)||12,Tt=(parseFloat(ze.paddingLeft)||12)+$t(he[ye].slice(0,Se),ft)-b.scrollLeft,Xt=wt+ye*De-b.scrollTop,yn=L.clientHeight,zs=L.clientWidth,Ns=300,Ft=Math.min(Math.max(O.value.length,1),8)*30+10;let Vt=Xt+De+4;return Vt+Ft>yn-8&&(Vt=Math.max(4,Xt-Ft-4)),{left:Math.max(4,Math.min(Tt,zs-Ns-4)),top:Vt}},k=(g=!1)=>{const b=p.value;if(!b||!v.value)return;const L=b.selectionStart,{word:q,start:ae,end:he}=ko(b.value,L);if(!g&&!q){Ye();return}if(!g&&ur(b.value,L,kn())){Ye();return}const ye=Jc(l.workspaceFiles),Se=Xc(b.value,L,ye);if(Se.length===0){Ye();return}O.value=Se,_e.value=0,R.value=!0,W.value={start:ae,end:he},at(()=>{_.value=rn(L),Ne()})},F=()=>{const g=p.value,b=O.value[_e.value],L=Ee();if(Ye(),!g||!b||!v.value||!L)return;const{start:q,end:ae}=W.value,he=g.value.slice(0,q)+b.insertText+g.value.slice(ae);g.focus(),ge(v.value.id,he,q+(b.caretOffset??b.insertText.length))},z=P({visible:!1,syntax:"",description:"",x:0,y:0});let fe=0;const Ie=()=>{z.value.visible&&(z.value.visible=!1)},je=g=>{cancelAnimationFrame(fe),fe=requestAnimationFrame(()=>yt(g))},yt=g=>{const b=p.value,L=b==null?void 0:b.parentElement;if(!b||!L||!v.value){Ie();return}if(R.value){Ie();return}const q=getComputedStyle(b),he=(parseFloat(q.fontSize)||15)*1.5,ye=parseFloat(q.paddingTop)||12,Se=parseFloat(q.paddingLeft)||12,ze=L.getBoundingClientRect(),Ze=g.clientY-ze.top-ye+b.scrollTop,De=g.clientX-ze.left-Se+b.scrollLeft,ft=Math.floor(Ze/he),wt=b.value.split(`
`);if(ft<0||ft>=wt.length){Ie();return}const Ot=wt[ft];if(!Ot){Ie();return}nt||(nt=document.createElement("canvas"));const Tt=nt.getContext("2d");if(!Tt){Ie();return}Tt.font=q.font;const Xt=Tt.measureText(" ").width*(l.config.tabSize||4);let yn=0,zs=0;for(let Sn=0;Sn<Ot.length;Sn++){const Bn=Ot[Sn]==="	"?Xt:Tt.measureText(Ot[Sn]).width;if(De<zs+Bn/2){yn=Sn;break}zs+=Bn,yn=Sn+1}if(yn>=Ot.length){Ie();return}const{word:Ns}=ko(Ot,yn),Ft=Ns?gl(Ns):null;if(!Ft){Ie();return}const Vt=Ft.split(`
`);z.value={visible:!0,syntax:Vt[0],description:Vt.slice(1).join(`
`),x:g.clientX,y:g.clientY}},Be=new Set(["(","[","{",'"',"'","`"]),vt=new Set([")","]","}"]),Nt={"(":")","[":"]","{":"}",'"':'"',"'":"'","`":"`"},Rt={")":"(","]":"[","}":"{"},_n=g=>{Ye();const b=p.value;if(!b||!v.value)return;const L=b.value,q=b.selectionStart,ae=b.selectionEnd;if(q!==ae){const Se=Nt[g]??g,ze=L.slice(q,ae),Ze=L.slice(0,q)+g+ze+Se+L.slice(ae);b.focus(),ge(v.value.id,Ze,ae+g.length+Se.length);return}if(Rt[g]&&L[q]===g){b.setSelectionRange(q+1,q+1),pe();return}if((g==='"'||g==="'"||g==="`")&&L[q]===g){b.setSelectionRange(q+1,q+1),pe();return}const he=Nt[g]??g,ye=L.slice(0,q)+g+he+L.slice(ae);b.focus(),ge(v.value.id,ye,q+1)},_t=new Set(["=","+","-","*","/","%","<",">","!","&","|","^",",",":"]),xn=new Set(["=","+","-","*","/","%","<",">","!","&","|","^"]),Wn=(g,b,L)=>{const q=p.value;if(!q||!v.value)return!1;const ae=g.key,he=b[L-1]||"",ye=b[L]||"";let Se="",ze="";if(ae===",")ye&&!/[\s)\]}]/.test(ye)&&(ze=" ");else if(ae===":")ye&&!/[\s)\]}#]/.test(ye)&&(ze=" ");else{const ft=!he||he===`
`||he===" "||he==="	"||he==="("||he==="["||he==="{"||he===","||he===":"||xn.has(he),wt=!ye||ye===`
`||ye===" "||ye==="	"||ye===")"||ye==="]"||ye==="}"||ye===","||ye===";";ft||(Se=" "),wt||(ze=" ")}if(!Se&&!ze)return!1;g.preventDefault();const Ze=Se+ae+ze,De=b.slice(0,L)+Ze+b.slice(L);return q.focus(),ge(v.value.id,De,L+Se.length+1),!0},zi=g=>{switch(g){case"keyword":return i("kindKeyword");case"builtin":return i("kindBuiltin");case"module":return i("kindModule");case"snippet":return i("kindSnippet");default:return i("kindIdentifier")}};Re(()=>l.activeTabId,Ye);const $n=async()=>{var b;if(!v.value||E.value)return;c("add-console-output",{id:Ge(),type:"system",text:`[INFO] 提取文件树中的文件： ${v.value.name}...`,timestamp:new Date().toLocaleTimeString()});const g=v.value.content;await rt.runCode(g,l.workspaceFiles,L=>{c("add-console-output",L)},(b=l.config)==null?void 0:b.demoMode)},Co=async()=>{await rt.stop()},nn=P({});let Cs=null;const Ni=M(()=>{if(!l.activeTabId)return!1;const g=nn.value[l.activeTabId];return!!g&&g.index>0}),At=M(()=>{if(!l.activeTabId)return!1;const g=nn.value[l.activeTabId];return!!g&&g.index<g.stack.length-1}),Zs=()=>{var b;if(!v.value)return;qn();const g=nn.value[v.value.id];g&&g.index>0&&(g.index--,(b=p.value)==null||b.focus(),ge(v.value.id,g.stack[g.index],G(v.value.content,g.stack[g.index])))},Bt=()=>{var b;if(!v.value)return;qn();const g=nn.value[v.value.id];g&&g.index<g.stack.length-1&&(g.index++,(b=p.value)==null||b.focus(),ge(v.value.id,g.stack[g.index],G(v.value.content,g.stack[g.index])))},qn=()=>{var ae;clearTimeout(Cs),Cs=null;const g=l.activeTabId,b=(ae=v.value)==null?void 0:ae.content;if(!g||b===void 0)return;const L=nn.value[g];if(!L){nn.value[g]={stack:[b],index:0};return}if(b===L.stack[L.index])return;const q=L.stack.slice(0,L.index+1);q.push(b),q.length>50&&q.shift(),nn.value[g]={stack:q,index:q.length-1}};Re(()=>{var g;return[l.activeTabId,(g=v.value)==null?void 0:g.content]},([g,b])=>{if(!g||b===void 0)return;const L=g,q=b;if(!nn.value[L]){nn.value[L]={stack:[q],index:0};return}q!==nn.value[L].stack[nn.value[L].index]&&(clearTimeout(Cs),Cs=setTimeout(qn,250))},{immediate:!0});const Ps=g=>{if(l.config.enableWheelZoom!==!1&&(g.ctrlKey||g.metaKey)){g.preventDefault();const b=l.config.fontSize||15;g.deltaY<0?l.config.fontSize=Math.min(24,b+1):g.deltaY>0&&(l.config.fontSize=Math.max(12,b-1))}},ln=P(!1),Yn=P(!1),It=P(""),Jn=P(""),Xn=P(null),wn=P(0),Dt=M(()=>{if(!It.value||!v.value)return[];const g=v.value.content,b=It.value.toLowerCase(),L=[];let q=0;for(;(q=g.toLowerCase().indexOf(b,q))!==-1;)L.push(q),q+=Math.max(1,b.length);return L}),Po=M(()=>Dt.value.length===0?0:wn.value+1),Di=M(()=>{if(!ln.value||!It.value||Dt.value.length===0)return null;const g=Dt.value[wn.value];return g===void 0||!v.value?null:v.value.content.substring(0,g).split(`
`).length});Re([It,()=>{var g;return(g=v.value)==null?void 0:g.id}],()=>{wn.value=0,Dt.value.length>0&&Gt(0,!1)});const Gt=(g,b=!1)=>{if(!p.value||Dt.value.length===0)return;const L=Dt.value.length,q=(g%L+L)%L;wn.value=q;const ae=Dt.value[q],he=It.value.length;b&&p.value.focus(),p.value.setSelectionRange(ae,ae+he),pe();const Se=p.value.value.substring(0,ae).split(`
`).length,Ze=(l.config.fontSize||15)*1.5,De=Math.max(0,(Se-4)*Ze);p.value.scrollTop=De,ue()},hn=g=>{const b=g.target;Ri(b)&&Vn(b)},ei=()=>{ln.value=!0,Yn.value=!1,at(()=>{Xn.value&&Vn(Xn.value),Dt.value.length>0&&Gt(wn.value)})},$o=()=>{ln.value=!0,Yn.value=!0,at(()=>{Xn.value&&Vn(Xn.value),Dt.value.length>0&&Gt(wn.value)})},Ht=()=>{ln.value=!1,Yn.value=!1},ti=async()=>{if(!p.value||!v.value)return;const g=p.value,b=g.selectionStart,L=g.selectionEnd,q=g.value.substring(b,L),ae=await Vs(q||g.value);c("show-toast",i(ae?q?"toastCopiedSelection":"toastCopiedAll":"toastCopyFailed"))},ni=async()=>{if(!p.value)return!1;const g=p.value,b=g.selectionStart,L=g.selectionEnd;return b===L?!1:Vs(g.value.substring(b,L))},si=async()=>{if(!p.value||!v.value)return;const g=p.value,b=g.selectionStart,L=g.selectionEnd;if(b!==L){const q=g.value;if(!await Vs(q.substring(b,L))){c("show-toast",i("toastCopyFailed"));return}const he=q.substring(0,b)+q.substring(L);ge(v.value.id,he,b)}else c("show-toast",i("toastSelectToCut"))},ii=async()=>{if(!p.value||!v.value)return;const g=p.value,b=await Zu();if(b!==null){if(b.length===0)return;const L=g.selectionStart,q=g.selectionEnd,ae=g.value,he=ae.substring(0,L)+b+ae.substring(q);ge(v.value.id,he,L+b.length);return}try{g.focus(),document.execCommand("paste")||c("show-toast",i("toastClipboardUnavailable"))}catch{c("show-toast",i("toastClipboardUnavailable"))}},$s=()=>{Dt.value.length!==0&&Gt(wn.value+1)},qo=()=>{Dt.value.length!==0&&Gt(wn.value-1)},Mi=()=>{if(!p.value||!v.value||!It.value)return;const g=p.value,b=g.selectionStart,L=g.selectionEnd;if(g.value.substring(b,L).toLowerCase()===It.value.toLowerCase()){const ae=g.value.substring(0,b)+Jn.value+g.value.substring(L);ge(v.value.id,ae,b+Jn.value.length),$s()}else $s()},qs=()=>{if(!v.value||!It.value)return;const g=new RegExp(It.value.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),"gi"),b=v.value.content,L=b.replace(g,Jn.value),q=p.value;ge(v.value.id,L,q?Q(b,L,q.selectionStart):0)},Ro=[".py",".txt",".md",".json",".js",".ts"],Zn=M(()=>{const g={count:0,first:null};if(!It.value||!ln.value||!v.value)return g;const b=It.value.toLowerCase(),L=v.value.path;let q=0,ae=null;const he=ye=>{for(const Se of ye){if(Se.isFolder){Se.children&&he(Se.children);continue}if(Se.path===L)continue;const ze=Se.name.toLowerCase();if(!Ro.some(De=>ze.endsWith(De)))continue;(Se.content||"").split(`
`).forEach((De,ft)=>{De.toLowerCase().includes(b)&&(q++,ae||(ae={file:Se,line:ft+1}))})}};return he(l.workspaceFiles),{count:q,first:ae}}),Fi=()=>{const{first:g}=Zn.value;g&&c("jump-to-file",{file:g.file,line:g.line})},Lo=g=>{const b=p.value;b&&at(()=>{var ye;const L=b.value.split(`
`),q=Math.max(1,Math.min(g,L.length));let ae=0;for(let Se=0;Se<q-1;Se++)ae+=(((ye=L[Se])==null?void 0:ye.length)??0)+1;b.focus(),b.setSelectionRange(ae,ae);const he=l.config.fontSize||15;b.scrollTop=Math.max(0,(q-4)*he*1.5),pe(),ue()})},kn=()=>l.config.tabSize||4,Wi=()=>{if(!v.value)return;if(!v.value.name.endsWith(".py")){c("show-toast",i("formatDocPythonOnly"));return}const g=v.value.content,b=gp(cp(g),kn());if(b!==g){const L=p.value;ge(v.value.id,b,L?Q(g,b,L.selectionStart):0)}c("show-toast",i("formattedDoc"))},Ao=new Set(["“","”","‘","’","（","）","【","】","《","》","〈","〉","，","。","；","：","！","？","、","…","·"]),Rs=M(()=>{var b;const g=l.activeTabId;return g?((b=zt.byTab[g])==null?void 0:b.list)??[]:[]});let qt=null;const sn=new Map,Un=new Map,es=new Map,ts=async g=>{if(!g.id)return;if(!g.name.endsWith(".py")){sn.delete(g.id),hs(g.id);return}if(sn.get(g.id)===g.content||Un.get(g.id)===g.content)return;const b=(es.get(g.id)??0)+1;es.set(g.id,b),Un.set(g.id,g.content);const L=await rt.analyze(g.content);Un.get(g.id)===g.content&&Un.delete(g.id),es.get(g.id)===b&&L&&(sn.set(g.id,g.content),du(g.id,g.name,L,g.path))},Oo=()=>{for(const g of l.tabs)ts(g)},Ls=()=>{qt!==null&&(clearTimeout(qt),qt=null);const g=v.value;if(g){if(!g.name.endsWith(".py")){hs(g.id);return}qt=setTimeout(()=>{qt=null,ts(g)},480)}},Ui=(g,b)=>{at(()=>{var q;it(g,b),(q=p.value)==null||q.focus();const L=v.value;L&&c("cursor-change",{path:L.path,line:g,col:b})})},As=M(()=>{const g=new Map;for(const b of Rs.value)b.severity==="error"?g.set(b.line,"error"):g.has(b.line)||g.set(b.line,b.severity);return g}),ji=g=>Rs.value.filter(L=>L.line===g).map(L=>L.message).join(`
`),zo=M(()=>{var he;const g=((he=v.value)==null?void 0:he.content)||"",b=new Uint8Array(g.length);if(!Rs.value.length||!g)return b;const L=[0];for(let ye=0;ye<g.length;ye+=1)g[ye]===`
`&&L.push(ye+1);const q=(ye,Se)=>{const ze=L[Math.min(Math.max(ye-1,0),L.length-1)]??g.length;return Math.min(g.length,ze+Math.max(0,Se-1))},ae=ye=>{const Se=L[ye];if(Se===void 0)return g.length;let ze=Se-1;return ze>0&&g[ze-1]==="\r"&&(ze-=1),Math.max(0,ze)};for(const ye of Rs.value){const Se=ye.severity==="error"?2:1,ze=q(ye.line,ye.col);if(ye.endLine<=ye.line){const De=Math.min(Math.max(ze+1,q(ye.line,ye.endCol)),ae(ye.line));b.fill(Se,ze,De);continue}b.fill(Se,ze,ae(ye.line));const Ze=Math.min(ye.endLine,ye.line+2);for(let De=ye.line+1;De<=Ze;De+=1){const ft=q(De,1),wt=De===ye.endLine?Math.min(q(De,ye.endCol),ae(De)):ae(De);wt>ft&&b.fill(Se,ft,wt)}}return b});Re(()=>l.tabs.map(g=>g.id).join("|"),()=>Oo(),{immediate:!0}),Re(()=>l.activeTabId,()=>{const g=v.value;g&&ts(g)},{immediate:!0}),Re(()=>{var g;return(g=v.value)==null?void 0:g.content},()=>Ls());const ns=P(null),ss=M(()=>{var ae,he;const g=((ae=v.value)==null?void 0:ae.content)||"",b=new Set;if((he=v.value)!=null&&he.name.endsWith(".py")){const ye=fp(g,kn()),Se=[];let ze=0,Ze=0;for(;Ze<g.length;){for(;ze<ye.length&&ye[ze].to<=Ze;)ze++;if(ze<ye.length&&ye[ze].from<=Ze){Ze=ye[ze].to;continue}const De=g[Ze];if(De==="("||De==="["||De==="{"){Se.push({ch:De,pos:Ze}),Ze++;continue}if(De===")"||De==="]"||De==="}"){const ft={")":"(","]":"[","}":"{"}[De],wt=Se.pop();(!wt||wt.ch!==ft)&&b.add(Ze),Ze++;continue}if(Ao.has(De)){b.add(Ze),Ze++;continue}Ze++}for(const De of Se)b.add(De.pos)}const L=zo.value;let q="";for(let ye=0;ye<g.length;ye++){let Se=g[ye];Se==="&"?Se="&amp;":Se==="<"?Se="&lt;":Se===">"&&(Se="&gt;"),L[ye]===2?q+=`<span class="diag-mark diag-error">${Se}</span>`:L[ye]===1?q+=`<span class="diag-mark diag-warning">${Se}</span>`:b.has(ye)?q+=`<span class="warn-underline">${Se}</span>`:q+=Se}return q+`
`}),Xe=(g,b)=>{var L;switch(g){case"find":ei();break;case"replace":$o();break;case"copy":ti();break;case"cut":si();break;case"paste":ii();break;case"copySelection":ni().then(q=>c("copy-result",q));break;case"focus":(L=p.value)==null||L.focus();break;case"reveal":typeof b=="number"&&Lo(b);break;case"pluginInsertText":case"pluginReplaceSelection":{if(typeof b!="string"||!v.value)break;const q=p.value,ae=v.value.content,he=q?q.selectionStart:ae.length,ye=q?q.selectionEnd:ae.length,Se=ae.slice(0,he)+b+ae.slice(ye);ge(v.value.id,Se,he+b.length);break}}};let oi=((vn=l.command)==null?void 0:vn.seq)??0;Re(()=>{var g;return(g=l.command)==null?void 0:g.seq},g=>{!g||g===oi||!l.command||(oi=g,l.commandActive!==!1&&Xe(l.command.cmd,l.command.arg))}),Re([Ni,At],([g,b])=>c("undo-state",{canUndo:g,canRedo:b}),{immediate:!0}),t({runCode:$n,stopCode:Co,undo:Zs,redo:Bt,formatDocument:Wi,jumpTo:Ui});const kt=P(null),is=P(!1),ai=P(!1),Yt=P(!1),Tn=()=>{const g=kt.value;g&&(Yt.value=g.scrollWidth>g.clientWidth+1,is.value=g.scrollLeft>1,ai.value=g.scrollLeft<g.scrollWidth-g.clientWidth-1)},Bi=g=>{var b;(b=kt.value)==null||b.scrollBy({left:g*240,behavior:"smooth"})},No=g=>{if(g.ctrlKey||g.metaKey)return;const b=kt.value;if(!b)return;const L=Math.abs(g.deltaY)>=Math.abs(g.deltaX)?g.deltaY:g.deltaX;if(!L)return;g.preventDefault();const q=g.deltaMode===1?16:g.deltaMode===2?b.clientWidth:1;b.scrollLeft+=L*q,Tn()},ri=(g,b)=>{g.target===g.currentTarget&&(g.key!=="Enter"&&g.key!==" "||(g.preventDefault(),c("select-tab",b)))};let Mt=null;const Rn=P(!1),Gi=(g,b)=>{for(const ze of document.querySelectorAll(".editor-tabs-wrap")){const Ze=ze.getBoundingClientRect();if(g<Ze.left||g>Ze.right||b<Ze.top||b>Ze.bottom)continue;const De=ze.querySelector(".editor-tabs-bar"),ft=(De==null?void 0:De.dataset.groupId)||"";if(!De||!ft)continue;const wt=De.getBoundingClientRect(),Ot=[...De.querySelectorAll(".editor-tab-item")];let Tt=Ot.length;for(let Xt=0;Xt<Ot.length;Xt++){const yn=Ot[Xt].getBoundingClientRect();if(g<yn.left+yn.width/2){Tt=Xt;break}}return g<wt.left-8&&(Tt=0),{kind:"tab",groupId:ft,index:Tt}}const L=document.elementFromPoint(g,b),q=L==null?void 0:L.closest("[data-editor-group-id]"),ae=(q==null?void 0:q.dataset.editorGroupId)||"";if(!q||!ae)return null;if(ae===l.groupId&&l.tabs.length<=1)return{kind:"group",groupId:ae,edge:"center"};const he=q.getBoundingClientRect(),ye=(g-he.left)/Math.max(1,he.width),Se=(b-he.top)/Math.max(1,he.height);return ye<io?{kind:"group",groupId:ae,edge:"left"}:ye>1-io?{kind:"group",groupId:ae,edge:"right"}:Se<io?{kind:"group",groupId:ae,edge:"top"}:Se>1-io?{kind:"group",groupId:ae,edge:"bottom"}:{kind:"group",groupId:ae,edge:"center"}},Hi=()=>{window.removeEventListener("pointermove",Jt),window.removeEventListener("pointerup",os),window.removeEventListener("pointercancel",os)},Do=g=>{const b=Mt,L=mt.target,q=mt.fromGroupId;Mt=null,Hi(),document.body.classList.remove("is-tab-dragging");const ae=!!(b!=null&&b.dragging);wp(),!(!ae||g||!b||!L)&&(Rn.value=!0,setTimeout(()=>{Rn.value=!1},0),c("tab-drop",{tabId:b.tabId,fromGroupId:q,target:L}))},Jt=g=>{if(!Mt)return;const b=g.clientX-Mt.startX,L=g.clientY-Mt.startY;if(!Mt.dragging){if(Math.hypot(b,L)<5)return;Mt.dragging=!0,mt.active=!0,mt.tabId=Mt.tabId,mt.fromGroupId=l.groupId,mt.label=Mt.label,document.body.classList.add("is-tab-dragging")}mt.x=g.clientX,mt.y=g.clientY,mt.target=Gi(g.clientX,g.clientY),g.preventDefault()},os=()=>Do(!1),jn=(g,b)=>{l.tabDragEnabled!==!1&&g.button===0&&(g.target.closest(".tab-close-btn")||(Mt={tabId:b.id,label:b.name,startX:g.clientX,startY:g.clientY,dragging:!1},window.addEventListener("pointermove",Jt),window.addEventListener("pointerup",os),window.addEventListener("pointercancel",os)))},Mo=g=>{Rn.value||c("select-tab",g)},Os=g=>{var b;return mt.active&&((b=mt.target)==null?void 0:b.kind)==="tab"&&mt.target.groupId===l.groupId&&mt.target.index===g},li=M(()=>{var g;return mt.active&&((g=mt.target)==null?void 0:g.kind)==="group"&&mt.target.groupId===l.groupId?mt.target.edge:null}),di=M(()=>{switch(li.value){case"left":return{left:"0%",top:"0%",width:"50%",height:"100%"};case"right":return{left:"50%",top:"0%",width:"50%",height:"100%"};case"top":return{left:"0%",top:"0%",width:"100%",height:"50%"};case"bottom":return{left:"0%",top:"50%",width:"100%",height:"50%"};case"center":return{left:"0%",top:"0%",width:"100%",height:"100%"};default:return null}});Re(()=>[l.tabs.length,l.activeTabId],()=>{at(Tn)},{deep:!0}),Re(()=>l.tabs.map(g=>`${g.id}:${g.name}`).join("|"),()=>at(Tn));let En=null,dn=null;const ui=g=>{g.key==="Alt"&&(H.value=!0)},ci=g=>{g.key==="Alt"&&(H.value=!1)},In=()=>{H.value=!1};return jt(()=>{Tn(),window.addEventListener("keydown",ui),window.addEventListener("keyup",ci),window.addEventListener("blur",In);const g=kt.value;g&&(En=new ResizeObserver(Tn),En.observe(g)),at(()=>{Ke(),p.value&&!dn&&(dn=new ResizeObserver(Ke),dn.observe(p.value))})}),gn(()=>{qt!==null&&(clearTimeout(qt),qt=null);for(const g of l.tabs)hs(g.id);window.removeEventListener("keydown",ui),window.removeEventListener("keyup",ci),window.removeEventListener("blur",In),En==null||En.disconnect(),En=null,dn==null||dn.disconnect(),dn=null,clearTimeout(qe),j(),Hi(),document.body.classList.remove("is-tab-dragging")}),(g,b)=>{var L;return m(),h("div",{class:"code-editor-container","data-editor-group-id":e.groupId},[e.tabs.length>0?(m(),h("div",{key:0,class:"editor-tabs-wrap",onContextmenu:b[3]||(b[3]=et(q=>c("contextmenu-tabbar",{event:q,groupId:e.groupId}),["prevent","stop"])),onWheel:No},[Yt.value?(m(),h("m3e-icon-button",{key:0,class:"tabs-scroll-btn",variant:"standard",width:"narrow",size:"extra-small",disabled:!is.value,title:r(i)("tabScrollLeft"),onClick:b[0]||(b[0]=q=>Bi(-1))},[...b[11]||(b[11]=[s("span",{class:"material-symbols-rounded"},"keyboard_double_arrow_left",-1)])],8,Tp)):B("",!0),s("div",{ref_key:"tabsBarRef",ref:kt,class:"editor-tabs-bar","data-group-id":e.groupId,onScroll:Tn},[(m(!0),h(ve,null,Ae(e.tabs,(q,ae)=>(m(),h(ve,{key:q.id},[Os(ae)?(m(),h("span",Ip)):B("",!0),s("div",{class:$e(["editor-tab-item",{"is-active":q.id===e.activeTabId,"is-dragging":r(mt).active&&r(mt).tabId===q.id}]),role:"button",tabindex:"0",onClick:he=>Mo(q.id),onPointerdown:he=>jn(he,q),onContextmenu:et(he=>c("contextmenu-tab",{event:he,tabId:q.id,groupId:e.groupId}),["prevent","stop"]),onKeydown:he=>ri(he,q.id)},[s("span",Cp,u(C(q.name)),1),s("span",Pp,u(q.name),1),s("span",$p,[q.isDirty?(m(),h("span",{key:0,class:"dirty-dot",title:r(i)("tabUnsavedTitle")},null,8,qp)):B("",!0),s("m3e-icon-button",{class:"tab-close-btn",variant:"standard",width:"narrow",size:"extra-small",title:r(i)("tabCloseTitle"),onClick:et(he=>c("close-tab",q.id),["stop"])},[...b[12]||(b[12]=[s("span",{class:"material-symbols-rounded"},"close",-1)])],8,Rp)])],42,Sp)],64))),128)),Os(e.tabs.length)?(m(),h("span",Lp)):B("",!0)],40,Ep),Yt.value?(m(),h("m3e-icon-button",{key:1,class:"tabs-scroll-btn",variant:"standard",width:"narrow",size:"extra-small",disabled:!ai.value,title:r(i)("tabScrollRight"),onClick:b[1]||(b[1]=q=>Bi(1))},[...b[13]||(b[13]=[s("span",{class:"material-symbols-rounded"},"keyboard_double_arrow_right",-1)])],8,Ap)):B("",!0),J.value?(m(),h("m3e-icon-button",{key:2,class:$e(["group-split-btn",{"is-unfocused":!e.focused}]),variant:"standard",width:"narrow",size:"extra-small",title:ee.value.title,onClick:b[2]||(b[2]=q=>c("split-group",ee.value.orientation,ee.value.position))},[(m(),h("span",{key:ee.value.icon,class:"material-symbols-rounded split-icon"},u(ee.value.icon),1))],10,Op)):B("",!0)],32)):B("",!0),Fe(ks,{name:"drop-preview"},{default:pn(()=>[li.value?(m(),h("div",{key:0,class:$e(["tab-drop-edge",`edge-${li.value}`]),style:en(di.value),"aria-hidden":"true"},null,6)):B("",!0)]),_:1}),(m(),tt(Qs,{to:"body"},[r(mt).active&&r(mt).fromGroupId===e.groupId?(m(),h("div",{key:0,class:"tab-drag-ghost",style:en({left:`${r(mt).x+14}px`,top:`${r(mt).y+14}px`})},u(r(mt).label),5)):B("",!0)])),v.value?(m(),h("div",Np,[s("div",{class:$e(["editor-focus-ring",{"is-visible":e.focused}]),"aria-hidden":"true"},null,2),ln.value?(m(),h("div",Dp,[s("div",Mp,[s("m3e-search-bar",Fp,[b[15]||(b[15]=s("span",{slot:"leading",class:"material-symbols-rounded"},"search",-1)),Ct(s("input",{slot:"input",ref_key:"findInputRef",ref:Xn,"onUpdate:modelValue":b[5]||(b[5]=q=>It.value=q),placeholder:r(i)("findPlaceholder"),onKeydown:[Qt(et($s,["prevent"]),["enter"]),Qt(Ht,["esc"])],onBlur:hn},null,40,Wp),[[tn,It.value]])]),It.value?(m(),h("m3e-badge",Up,u(Dt.value.length>0?Po.value+"/"+Dt.value.length:r(i)("noMatches")),1)):B("",!0),s("m3e-icon-button",{size:"extra-small",title:r(i)("findPrevTitle"),onClick:qo},[...b[16]||(b[16]=[s("span",{class:"material-symbols-rounded"},"keyboard_arrow_up",-1)])],8,jp),s("m3e-icon-button",{size:"extra-small",title:r(i)("findNextTitle"),onClick:$s},[...b[17]||(b[17]=[s("span",{class:"material-symbols-rounded"},"keyboard_arrow_down",-1)])],8,Bp),s("m3e-icon-button",{size:"extra-small",title:r(i)("closeTitle"),onClick:Ht},[...b[18]||(b[18]=[s("span",{class:"material-symbols-rounded"},"close",-1)])],8,Gp)]),Yn.value?(m(),h("div",Hp,[s("m3e-search-bar",Vp,[b[19]||(b[19]=s("span",{slot:"leading",class:"material-symbols-rounded"},"find_replace",-1)),Ct(s("input",{slot:"input","onUpdate:modelValue":b[6]||(b[6]=q=>Jn.value=q),placeholder:r(i)("replacePlaceholder"),onKeydown:[Qt(et(Mi,["prevent"]),["enter"]),Qt(Ht,["esc"])],onBlur:hn},null,40,Qp),[[tn,Jn.value]])]),s("m3e-button",{class:"replace-btn",variant:"tonal",size:"extra-small",disabled:E.value,title:`${r(i)("runCode")} (Ctrl+Enter)`,onClick:Mi},[s("span",Yp,u(E.value?"sync":"check"),1),be(" "+u(r(i)("replaceBtn")),1)],8,Kp),s("m3e-button",{class:"replace-btn",variant:"text",size:"extra-small",disabled:E.value,title:`${r(i)("runCode")} (Ctrl+Enter)`,onClick:qs},[s("span",Xp,u(E.value?"sync":"done_all"),1),be(" "+u(r(i)("replaceAllBtn")),1)],8,Jp)])):B("",!0),It.value&&Zn.value.count>0?(m(),h("div",Zp,[s("span",em,u(r(o)("otherFilesMatches",{count:Zn.value.count})),1),s("m3e-button",{size:"extra-small",variant:"text",disabled:!Zn.value.first,onClick:Fi},[b[20]||(b[20]=s("span",{slot:"icon",class:"material-symbols-rounded"},"arrow_forward",-1)),be(" "+u(r(i)("jump")),1)],8,tm)])):B("",!0)])):B("",!0),s("div",{class:$e(["editor-workspace-body",`theme-${e.codeTheme||e.config.codeTheme||"github-dark"}`]),onContextmenu:b[10]||(b[10]=et(q=>c("contextmenu-editor",q),["prevent"]))},[s("div",{ref_key:"lineNumbersRef",ref:f,class:$e(["line-numbers-column",`theme-${e.codeTheme||e.config.codeTheme||"github-dark"}`]),style:en({fontSize:`${e.config.fontSize||15}px`,width:de.value})},[(m(!0),h(ve,null,Ae(T.value,q=>(m(),h("div",{key:q,class:$e(["line-num",{"active-line-num":q===D.value,"matched-line-num":X.value.has(q)&&q!==Di.value,"current-matched-line-num":q===Di.value,"line-has-error":As.value.get(q)==="error","line-has-warning":As.value.get(q)==="warning"}]),title:ji(q)||void 0,onMousedown:ae=>U(ae,q)},u(q),43,nm))),128))],6),s("div",sm,[s("pre",{ref_key:"codeHighlightRef",ref:y,class:"code-highlight-overlay","aria-hidden":"true",style:en({fontSize:`${e.config.fontSize||15}px`,tabSize:e.config.tabSize||4})},[s("code",{class:"hljs",innerHTML:w.value},null,8,im)],4),s("pre",{ref_key:"warningRef",ref:ns,class:"warning-overlay","aria-hidden":"true",style:en({fontSize:`${e.config.fontSize||15}px`,tabSize:e.config.tabSize||4})},[s("code",{innerHTML:ss.value},null,8,om)],4),s("textarea",{ref_key:"textareaRef",ref:p,value:v.value.content,wrap:"off",class:"code-textarea",style:en({fontSize:`${e.config.fontSize||15}px`,tabSize:e.config.tabSize||4}),spellcheck:"false",autocomplete:"off",autocorrect:"off",autocapitalize:"off",onInput:S,onKeydown:gt,onScroll:ue,onWheel:Ps,onClick:pe,onKeyup:pe,onBlur:Ye,onMousemove:je,onMouseleave:Ie},null,44,am),Fe(bl,{visible:z.value.visible,syntax:z.value.syntax,description:z.value.description,x:z.value.x,y:z.value.y,"font-size":((L=e.config)==null?void 0:L.fontSize)||15},null,8,["visible","syntax","description","x","y","font-size"]),R.value&&O.value.length>0?(m(),h("div",{key:0,class:"completion-popup",style:en({left:`${_.value.left}px`,top:`${_.value.top}px`}),onMousedown:b[7]||(b[7]=et(()=>{},["prevent"]))},[s("div",{ref_key:"completionListRef",ref:le,class:"completion-list"},[(m(!0),h(ve,null,Ae(O.value,(q,ae)=>(m(),h("div",{key:q.label+ae,class:$e(["completion-item",{"is-active":ae===_e.value}]),ref_for:!0,ref:he=>Te(he,ae),onMouseenter:he=>_e.value=ae,onMousedown:et(he=>{_e.value=ae,F()},["prevent","stop"]),title:q.usage||q.detail},[s("span",lm,u(zi(q.kind)),1),s("span",dm,u(q.label),1),s("span",um,u(q.detail),1)],42,rm))),128))],512),s("div",cm,[b[21]||(b[21]=s("kbd",null,"Enter",-1)),s("span",null,u(r(i)("completionConfirm")),1),b[22]||(b[22]=s("span",{class:"footer-sep"},"·",-1)),b[23]||(b[23]=s("kbd",null,"Ctrl+Space",-1)),s("span",null,u(r(i)("completionInvoke")),1)])],36)):B("",!0),s("div",{ref_key:"vScrollbarRef",ref:me,class:"custom-scrollbar vertical",onPointerdown:b[8]||(b[8]=q=>We(q,"vertical"))},[s("div",{ref_key:"vScrollThumbRef",ref:ce,class:"custom-scrollbar-thumb"},null,512)],544),s("div",{ref_key:"hScrollbarRef",ref:oe,class:"custom-scrollbar horizontal",onPointerdown:b[9]||(b[9]=q=>We(q,"horizontal"))},[s("div",{ref_key:"hScrollThumbRef",ref:te,class:"custom-scrollbar-thumb"},null,512)],544)])],34)])):(m(),h("div",{key:1,class:"empty-editor-view",onContextmenu:b[4]||(b[4]=et(q=>c("contextmenu-editor",q),["prevent"]))},[s("div",zp,[b[14]||(b[14]=s("span",{class:"material-symbols-rounded empty-editor-icon"},"code",-1)),s("h2",null,u(r(i)("welcomeTitle")),1),s("p",null,u(r(i)("welcomeSubtitle")),1)])],32))],8,kp)}}}),mm=pt(pm,[["__scopeId","data-v-8997f93b"]]),fm={class:"editor-group-surface"},gm={key:0,class:"detached-group-empty"},hm={key:1,class:"detached-group-placeholder"},vm=ct({__name:"EditorGroupPane",props:{group:{}},setup(e){const t=e,{t:n}=xt(),i=Fr("editorCtx"),o=P(null),l=P(null),c=P({horizontal:"after",vertical:"after"}),p=M(()=>t.group.tabIds.map(I=>i.openTabs.find(C=>C.id===I)).filter(Boolean)),f=M(()=>t.group.activeTabId),y=M(()=>i.focusedArea==="editor"&&i.activeGroupId===t.group.id),E=M(()=>{var I;return((I=i.groups[i.groups.length-1])==null?void 0:I.id)===t.group.id}),D=M(()=>i.detachedGroupIds.includes(t.group.id)),A=M(()=>!D.value||i.config.detachedKeepLayout?!1:i.groups.every(I=>I.id===t.group.id||i.detachedGroupIds.includes(I.id)));let v=null;const H=I=>{v&&v!==t.group.id&&(i.actions.unregisterEditor(v),v=null),I&&(i.actions.registerEditor(t.group.id,I),v=t.group.id)};Re([o,()=>t.group.id],([I])=>H(I),{immediate:!0}),gn(()=>i.actions.unregisterEditor(v||t.group.id));const J=()=>{y.value||i.actions.setActiveGroup(t.group.id)},ee=()=>{const I=l.value;if(!I)return;let C="after",w="after",T=!1,de=!1,X=I.parentElement;for(;X&&!(T&&de);){if(X.classList.contains("editor-layout-split")){const me=X.classList.contains("is-vertical"),ce=X.querySelector(":scope > .pane-end"),oe=!!ce&&ce.contains(I);me&&!de?(w=oe?"before":"after",de=!0):!me&&!T&&(C=oe?"before":"after",T=!0)}X=X.parentElement}c.value={horizontal:C,vertical:w}};return jt(()=>at(ee)),Re(()=>i.layout,()=>at(ee),{deep:!0}),(I,C)=>(m(),h("div",{ref_key:"wrapRef",ref:l,class:"editor-group-wrap",onPointerdownCapture:J,onFocusin:J},[s("m3e-content-pane",fm,[A.value?(m(),h("div",gm,[C[16]||(C[16]=s("span",{class:"material-symbols-rounded empty-group-icon"},"code",-1)),s("h2",null,u(r(n)("welcomeTitle")),1),s("p",null,u(r(n)("welcomeSubtitle")),1)])):D.value?(m(),h("div",hm,[C[17]||(C[17]=s("span",{class:"material-symbols-rounded detached-group-icon"},"open_in_new",-1)),s("h2",null,u(r(n)("groupDetachedTitle")),1),s("p",null,u(r(n)("groupDetachedText")),1),s("m3e-button",{variant:"tonal",size:"small",onClick:C[0]||(C[0]=w=>r(i).actions.reattachGroup(e.group.id))},u(r(n)("reattachGroup")),1)])):(m(),tt(mm,{key:2,ref_key:"editorRef",ref:o,"group-id":e.group.id,tabs:p.value,"active-tab-id":f.value,focused:y.value,onFocusin:J,"show-split":E.value,"split-horizontal":c.value.horizontal,"split-vertical":c.value.vertical,config:r(i).config,"workspace-files":r(i).workspaceItems,"code-theme":r(i).codeTheme,"initial-cursors":r(i).sessionCursors,command:r(i).editorCommand,"command-active":r(i).activeGroupId===e.group.id,onSelectTab:C[1]||(C[1]=w=>r(i).actions.selectTab(e.group.id,w)),onCloseTab:C[2]||(C[2]=w=>r(i).actions.closeTab(w,e.group.id)),onSplitGroup:C[3]||(C[3]=(w,T)=>r(i).actions.splitGroupAt(e.group.id,w,T)),onContextmenuTab:C[4]||(C[4]=w=>r(i).actions.contextmenuTab(w)),onContextmenuTabbar:C[5]||(C[5]=w=>r(i).actions.contextmenuTabBar(w)),onTabDrop:C[6]||(C[6]=w=>r(i).actions.dropTab(w)),onContentChange:C[7]||(C[7]=(w,T)=>r(i).actions.contentChange(w,T)),onSaveTab:C[8]||(C[8]=w=>r(i).actions.saveTab(w)),onCursorChange:C[9]||(C[9]=w=>r(i).actions.cursorChange(w)),onAddConsoleOutput:C[10]||(C[10]=w=>r(i).actions.addConsoleOutput(w)),onContextmenuEditor:C[11]||(C[11]=w=>r(i).actions.contextmenuEditor(w)),onJumpToFile:C[12]||(C[12]=w=>r(i).actions.jumpToFile(w)),onShowToast:C[13]||(C[13]=w=>r(i).actions.showToast(w)),onUndoState:C[14]||(C[14]=w=>r(i).actions.undoState(e.group.id,w)),onCopyResult:C[15]||(C[15]=w=>r(i).actions.copyResult(w))},null,8,["group-id","tabs","active-tab-id","focused","show-split","split-horizontal","split-vertical","config","workspace-files","code-theme","initial-cursors","command","command-active"]))])],544))}}),ym=pt(vm,[["__scopeId","data-v-9f42e245"]]),bm={key:1,class:"editor-layout-leaf"},_m={key:1,class:"editor-layout-missing"},xm=ct({name:"EditorLayoutNode",__name:"EditorLayoutNode",props:{node:{}},setup(e){const t=e,n=Fr("editorCtx"),i=M(()=>t.node.type==="leaf"?n.groups.find(o=>o.id===t.node.groupId):null);return(o,l)=>{const c=Mr("EditorLayoutNode",!0);return e.node.type==="split"?(m(),tt(po,{key:0,class:"editor-layout-split",orientation:e.node.orientation,value:e.node.ratio,min:0,max:100,"onUpdate:value":l[0]||(l[0]=p=>r(n).actions.setRatio(e.node.id,p)),onCollapse:l[1]||(l[1]=p=>r(n).actions.collapseSplit(e.node.id,p))},{default:pn(()=>[Fe(c,{node:e.node.first},null,8,["node"]),Fe(c,{node:e.node.second},null,8,["node"])]),_:1},8,["orientation","value"])):(m(),h("div",bm,[i.value?(m(),tt(ym,{key:0,group:i.value},null,8,["group"])):(m(),h("div",_m,"编辑器组不可用"))]))}}}),wm=pt(xm,[["__scopeId","data-v-fc9f56cf"]]);function Ut(e){return e?e.shadowRoot?e.shadowRoot.querySelector(".scroll-container"):e:null}function Is(e,t,n=20){let o=!1,l=0;const c=()=>{if(o)return;const p=Ut(e);if(p){t(p);return}++l>n||(l<=12?queueMicrotask(c):requestAnimationFrame(c))};return c(),()=>{o=!0}}function _l(e,t){const n=Ut(e);return n?(n.addEventListener("scroll",t),()=>n.removeEventListener("scroll",t)):()=>{}}const da=e=>{const t=e.text||"";return e.type==="error"||e.type==="stderr"||t.includes("[ERROR]")||t.includes("Error:")||t.includes("Traceback")?"log-error":e.type==="warning"||t.includes("[WARN]")||t.includes("Warning:")?"log-warning":e.type==="system"||e.type==="info"||t.includes("[INFO]")||t.startsWith("▶")?"log-system":e.type==="input"?"log-input":"log-stdout"},ua=e=>!!e.collapsible,xl=e=>!!e.image,pr=new Map,mr=()=>({input:P(""),history:P([]),historyIndex:P(-1),pendingLines:P([]),suiteOpen:P(!1)}),km=e=>{if(!e)return mr();const t=pr.get(e);if(t)return t;const n=mr();return pr.set(e,n),n},Tm=e=>{let t=0,n=null,i=null;for(let o=0;o<e.length;o++){const l=e[o];if(n){e.startsWith(n,o)&&(o+=n.length-1,n=null);continue}if(i){l==="\\"?o++:l===i&&(i=null);continue}if(l==="#"){const c=e.indexOf(`
`,o);if(c===-1)break;o=c;continue}if(l==='"'||l==="'"){const c=l.repeat(3);if(e.startsWith(c,o)){n=c,o+=2;continue}i=l;continue}l==="("||l==="["||l==="{"?t++:(l===")"||l==="]"||l==="}")&&(t=Math.max(0,t-1))}return{depth:t,tripleQuote:n}},Em=e=>/\\\s*$/.test(e),Im=e=>{let t=null,n=e;for(let i=0;i<e.length;i++){const o=e[i];if(t){o==="\\"?i++:o===t&&(t=null);continue}if(o==='"'||o==="'"){t=o;continue}if(o==="#"){n=e.slice(0,i);break}}return n.trim().endsWith(":")},fr=(e,t)=>{const{depth:n,tripleQuote:i}=Tm(e);return n>0||!!i||Em(e)||t},Sm=()=>{const e=document.activeElement;if((e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement)&&(e.selectionStart??0)!==(e.selectionEnd??0))return!0;const t=window.getSelection();return!!t&&t.rangeCount>0&&!t.isCollapsed},wl=e=>{const{input:t,history:n,historyIndex:i,pendingLines:o,suiteOpen:l}=km(e.stateKey),c=M(()=>o.value.length>0),p=M(()=>c.value?"...":">>>"),f=M(()=>rt.isRunning.value),y=C=>{n.value.push(C),i.value=n.value.length},E=()=>{o.value=[],l.value=!1},D=async(C,w=!0)=>{var T;await rt.runREPL(C,e.onOutput,(T=e.demoMode)==null?void 0:T.call(e),{echo:w})},A=async()=>{const C=o.value.join(`
`);E(),t.value="",y(C),await D(C,!1)},v=async()=>{var w;const C=t.value;if((w=e.onIntercept)!=null&&w.call(e,C)){t.value="",C&&y(C);return}if(o.value.length===0&&!C.trim()){t.value="";return}if(rt.isRunning.value){e.onLog("system",Je("replBusyKeepInput"));return}if(o.value.length>0){if(!C.trim()){await A();return}o.value.push(C),t.value="";const T=o.value.join(`
`);if(e.onLog("input",`... ${C}`),fr(T,l.value))return;E(),y(T),await D(T,!1);return}if(t.value="",C.includes(`
`)){y(C),await D(C);return}if(l.value=Im(C),l.value||fr(C,!1)){o.value=[C],e.onLog("input",`>>> ${C}`);return}y(C),await D(C)};return{input:t,prompt:p,isContinuation:c,running:f,submit:v,handleEnter:C=>{C.isComposing||v()},handleKeyDown:C=>{var T;if(C.isComposing)return;const w=C.ctrlKey&&!C.altKey&&!C.metaKey;if(w&&(C.key==="c"||C.key==="C")){if(Sm())return;C.preventDefault(),t.value="",E(),e.onLog("input","^C"),rt.isRunning.value&&rt.capabilities.value.interrupt!=="none"&&(e.onLog("system",Je("replStopping")),rt.stop());return}if(w&&(C.key==="l"||C.key==="L")){C.preventDefault(),(T=e.onClear)==null||T.call(e);return}if(C.key==="Escape"){if(o.value.length>0)E();else if(t.value)t.value="";else return;C.preventDefault();return}C.key==="ArrowUp"?(C.preventDefault(),i.value>0&&(i.value--,t.value=n.value[i.value]||"")):C.key==="ArrowDown"&&(C.preventDefault(),i.value<n.value.length-1?(i.value++,t.value=n.value[i.value]||""):(i.value=n.value.length,t.value=""))},handleInput:()=>{i.value=n.value.length},handlePaste:C=>{var T;const w=(T=C.clipboardData)==null?void 0:T.getData("text");w&&w.includes(`
`)&&(C.preventDefault(),t.value=w.replace(/\r\n/g,`
`),v())}}},Cm={class:"terminal-header"},Pm={class:"terminal-tabs",role:"tablist"},$m=["aria-selected"],qm={key:0,class:"logs-count"},Rm=["aria-selected"],Lm={key:0,class:"logs-count"},Am={class:"terminal-actions"},Om=["title"],zm=["onClick"],Nm={slot:"icon",class:"material-symbols-rounded"},Dm={key:0,class:"log-text"},Mm=["src","onClick"],Fm={key:0,class:"terminal-input-tail"},Wm={key:1,class:"terminal-input-prompt"},Um=["placeholder"],jm=["title"],Bm={key:0,class:"problems-body"},Gm={key:0,class:"problems-list problems-empty-list"},Hm={key:1,class:"problems-list"},Vm={class:"problem-group-title"},Qm=["title"],Km={class:"problem-group-count"},Ym={slot:"items",class:"problem-items"},Jm=["title","onClick"],Xm={class:"problem-msg"},Zm={slot:"trailing",class:"problem-loc"},ef=["open"],tf={slot:"header",class:"m3e-dialog-title-row"},nf={class:"m3e-dialog-title"},sf={key:0,class:"chart-preview-stage"},of=["src"],af={slot:"actions",class:"chart-preview-actions"},rf=ct({__name:"TerminalPanel",props:{outputs:{},codeTheme:{},demoMode:{type:Boolean}},emits:["clear","contextmenu-terminal","add-console-output","add-log"],setup(e,{emit:t}){const n=e,i=t,{t:o}=xt(),l=P("output");Re(()=>zt.problemsSeq,()=>{l.value="problems"});const c=M(()=>lu.value.map(Z=>({...Z,items:Z.list.filter(N=>N.severity==="error"||N.severity==="warning")})).filter(Z=>Z.items.length>0)),p=P(null),f=P(null),y=P(null),E=()=>rt.awaitingInput.value&&rt.capabilities.value.stdin,D=M(()=>rt.capabilities.value.images),A=(Z,N)=>{const ie={id:Ge(),type:Z,text:N,timestamp:new Date().toLocaleTimeString()};i("add-console-output",ie),i("add-log",ie)},{input:v,prompt:H,handleEnter:J,handleKeyDown:ee,handleInput:I,handlePaste:C}=wl({onLog:A,onOutput:Z=>i("add-console-output",Z),onIntercept:Z=>E()?(rt.submitRunInput(Z),!0):!1,onClear:()=>{qe.value=!1,i("clear")},demoMode:()=>n.demoMode,stateKey:"output-terminal"}),w=M(()=>Yr(n.outputs)),T=M(()=>{const Z=w.value[w.value.length-1];return Z!=null&&Z.open&&E()?Z:null}),de=M(()=>T.value?w.value.slice(0,-1):w.value),X=M(()=>w.value.length),me=M(()=>T.value?o("replFeedingPlaceholder"):rt.isRunning.value?o("replRunningPlaceholder"):""),ce=P(null),oe=P(new Set),te=Z=>{oe.value.has(Z)?oe.value.delete(Z):oe.value.add(Z)},qe=P(!1),Ke=()=>{const Z=Ut(ce.value);Z&&(qe.value=Z.scrollHeight-Z.scrollTop-Z.clientHeight>=40)},Me=()=>{if(qe.value)return;const Z=Ut(ce.value);Z&&(Z.scrollTop=Z.scrollHeight)},We=()=>{var N;qe.value=!1;const Z=Ut(ce.value);Z&&(Z.scrollTop=Z.scrollHeight),(N=f.value)==null||N.focus({preventScroll:!0})},ue=()=>{at(()=>{const Z=Ut(ce.value),N=y.value;if(!Z||!N)return;const ie=N.getBoundingClientRect().bottom-Z.getBoundingClientRect().bottom;ie<=0||(Z.scrollTop+=ie,qe.value=!1)})},pe=()=>{I(),ue()},ge=Z=>{var ie;if(Z.button!==0)return;const N=Z.target;N!=null&&N.closest("button, a, input, pre, img, .log-text, .terminal-img, .log-toggle")||(ie=f.value)==null||ie.focus({preventScroll:!0})};Re(()=>n.outputs.length,()=>{at(Me)});let G=null,Q=null;return jt(()=>{Q=Is(ce.value,Z=>{G=_l(ce.value,Ke),Z.scrollTop=Z.scrollHeight})}),ma(()=>{Q==null||Q(),Q=null,G==null||G(),G=null}),(Z,N)=>(m(),h("div",{class:"terminal-panel",onContextmenu:N[10]||(N[10]=et(ie=>i("contextmenu-terminal",ie),["prevent"])),onClick:ge},[s("div",Cm,[s("div",Pm,[s("button",{type:"button",class:$e(["terminal-tab",{"is-active":l.value==="output"}]),role:"tab","aria-selected":l.value==="output",onClick:N[0]||(N[0]=ie=>l.value="output")},[N[11]||(N[11]=s("span",{class:"material-symbols-rounded tab-icon"},"terminal",-1)),s("span",null,u(r(o)("outputTerminalTitle")),1),X.value>0?(m(),h("span",qm,u(X.value),1)):B("",!0)],10,$m),s("button",{type:"button",class:$e(["terminal-tab",{"is-active":l.value==="problems"}]),role:"tab","aria-selected":l.value==="problems",onClick:N[1]||(N[1]=ie=>l.value="problems")},[N[12]||(N[12]=s("span",{class:"material-symbols-rounded tab-icon"},"error",-1)),N[13]||(N[13]=s("span",null,"问题",-1)),r(Hn).total>0?(m(),h("span",Lm,u(r(Hn).total),1)):B("",!0)],10,Rm)]),s("div",Am,[l.value==="output"?(m(),h("m3e-icon-button",{key:0,size:"extra-small",title:r(o)("clearTerminal"),onClick:N[2]||(N[2]=ie=>i("clear"))},[...N[14]||(N[14]=[s("span",{class:"material-symbols-rounded"},"clear_all",-1)])],8,Om)):B("",!0)])]),Ct(s("div",{class:$e(["terminal-card",`theme-${n.codeTheme||"github-dark"}`])},[s("m3e-content-pane",{ref_key:"terminalContainerRef",ref:ce,class:$e(["terminal-logs-body",`theme-${n.codeTheme||"github-dark"}`])},[(m(!0),h(ve,null,Ae(de.value,ie=>(m(),h(ve,{key:ie.key},[r(ua)(ie.out)?(m(),h("div",{key:0,class:$e(["log-line log-collapsible",r(da)(ie.out)])},[s("m3e-button",{class:"log-toggle",variant:"text",size:"extra-small",onClick:ne=>te(ie.out.id)},[s("span",Nm,u(oe.value.has(ie.out.id)?"expand_less":"expand_more"),1),be(" "+u(oe.value.has(ie.out.id)?r(o)("tracebackCollapse"):r(o)("tracebackExpand")),1)],8,zm),Ct(s("pre",{class:"log-text"},u(r(uo)(ie)),513),[[Ts,oe.value.has(ie.out.id)]])],2)):(m(),h("div",{key:1,class:$e(["log-line",r(da)(ie.out)])},[!r(xl)(ie.out)||!D.value?(m(),h("pre",Dm,u(r(uo)(ie)),1)):(m(),h("img",{key:1,class:"terminal-img",src:ie.out.image,alt:"matplotlib chart",title:"点击查看大图",onClick:ne=>p.value=ie.out.image},null,8,Mm))],2))],64))),128)),s("div",{ref_key:"inputRowRef",ref:y,class:"log-line terminal-input-line"},[T.value?(m(),h("span",Fm,u(r(uo)(T.value)),1)):(m(),h("span",Wm,u(r(H)),1)),Ct(s("input",{ref_key:"inputRef",ref:f,"onUpdate:modelValue":N[3]||(N[3]=ie=>Wr(v)?v.value=ie:null),class:"terminal-input",type:"text",placeholder:me.value,autocomplete:"off",autocapitalize:"off",spellcheck:"false",onKeydown:[N[4]||(N[4]=Qt(et((...ie)=>r(J)&&r(J)(...ie),["prevent"]),["enter"])),N[5]||(N[5]=(...ie)=>r(ee)&&r(ee)(...ie))],onFocus:ue,onInput:pe,onPaste:N[6]||(N[6]=(...ie)=>r(C)&&r(C)(...ie))},null,40,Um),[[tn,r(v)]])],512)],2),qe.value?(m(),h("button",{key:0,type:"button",class:"terminal-jump-latest",title:r(o)("scrollToLatest"),onClick:We},[...N[15]||(N[15]=[s("span",{class:"material-symbols-rounded"},"arrow_downward",-1)])],8,jm)):B("",!0)],2),[[Ts,l.value==="output"]]),l.value==="problems"?(m(),h("div",Bm,[c.value.length===0?(m(),h("m3e-action-list",Gm,[...N[16]||(N[16]=[s("m3e-list-item",{class:"problem-empty-item"},[s("span",{slot:"leading",class:"material-symbols-rounded"},"check_circle"),s("span",null,"没有发现问题")],-1)])])):(m(),h("m3e-action-list",Hm,[(m(!0),h(ve,null,Ae(c.value,ie=>(m(),h("m3e-expandable-list-item",{key:ie.tabId,class:"problem-file-group",open:""},[N[17]||(N[17]=s("span",{slot:"leading",class:"material-symbols-rounded"},"description",-1)),s("div",Vm,[s("span",{class:"problem-group-name",title:ie.path||ie.name},u(ie.name),9,Qm),s("span",Km,u(ie.items.length),1)]),s("div",Ym,[(m(!0),h(ve,null,Ae(ie.items,(ne,Y)=>(m(),h("m3e-list-action",{key:`${ie.tabId}-${ne.line}-${ne.col}-${Y}`,class:"problem-row",title:ne.message,onClick:V=>r(uu)(ie.tabId,ne.line,ne.col)},[s("span",{slot:"leading",class:$e(["material-symbols-rounded problem-sev",`is-${ne.severity}`])},u(ne.severity==="error"?"error":"warning"),3),s("span",Xm,u(ne.message),1),s("span",Zm,"行 "+u(ne.line)+":"+u(ne.col),1)],8,Jm))),128))])]))),128))]))])):B("",!0),s("m3e-dialog",{class:"chart-preview-dialog",open:!!p.value,onCancel:N[8]||(N[8]=ie=>p.value=null),onClosed:N[9]||(N[9]=ie=>p.value=null)},[s("span",tf,[s("span",nf,u(r(o)("chartPreviewTitle")),1)]),p.value?(m(),h("div",sf,[s("img",{class:"chart-preview",src:p.value,alt:"matplotlib chart"},null,8,of)])):B("",!0),s("div",af,[s("m3e-button",{variant:"filled",size:"small",onClick:N[7]||(N[7]=ie=>p.value=null)},u(r(o)("closeTitle")),1)])],40,ef)],32))}}),lf=pt(rf,[["__scopeId","data-v-03dfe1ff"]]),df={class:"repl-header"},uf={class:"repl-title"},cf={class:"repl-actions"},pf={key:0,class:"repl-running"},mf=["title"],ff=["title"],gf={class:"repl-console-main"},hf={key:0,class:"repl-welcome"},vf=["onClick"],yf={class:"material-symbols-rounded"},bf=["src","title","onClick"],_f={class:"prompt-symbol"},xf=["placeholder"],wf=["title"],kf=["open"],Tf={slot:"header",class:"m3e-dialog-title-row"},Ef={class:"m3e-dialog-title"},If={key:0,class:"chart-preview-stage"},Sf=["src"],Cf={slot:"actions",class:"chart-preview-actions"},Pf=ct({__name:"REPLConsole",props:{config:{},logs:{},codeTheme:{}},emits:["add-log","clear-logs","add-console-output","contextmenu-terminal"],setup(e,{emit:t}){const n=e,i=t,{t:o,tf:l}=xt(),c=M(()=>{var N;if((N=n.config)!=null&&N.demoMode)return o("replWelcomeDemo");const Z=lt.statusLabel.value;return Z&&Z!=="Pyodide"?l("replWelcomeLocal",{label:Z}):o("replWelcomePyodide")}),p=P(null),f=P(null),y=P(null),E=P(null),D=M(()=>n.logs||[]),A=P(new Set),v=Z=>{A.value.has(Z)?A.value.delete(Z):A.value.add(Z)},H=P(!1),J=()=>{const Z=Ut(p.value);Z&&(H.value=Z.scrollHeight-Z.scrollTop-Z.clientHeight>=40)},ee=()=>{if(H.value)return;const Z=Ut(p.value);Z&&(Z.scrollTop=Z.scrollHeight)},I=()=>{at(()=>{const Z=Ut(p.value),N=y.value;!Z||!N||(Z.scrollTop+=N.getBoundingClientRect().bottom-Z.getBoundingClientRect().bottom)})},C=(Z,N)=>{const ie={id:Ge(),type:Z,text:N,timestamp:new Date().toLocaleTimeString()};i("add-log",ie),i("add-console-output",ie)},w=M(()=>Yr(D.value)),{input:T,isContinuation:de,handleEnter:X,handleKeyDown:me,handleInput:ce,handlePaste:oe}=wl({onLog:C,onOutput:Z=>{i("add-log",Z),i("add-console-output",Z)},onClear:()=>{i("clear-logs"),H.value=!1},demoMode:()=>{var Z;return(Z=n.config)==null?void 0:Z.demoMode},stateKey:"repl"}),te=M(()=>rt.isRunning.value),qe=M(()=>te.value&&rt.capabilities.value.interrupt!=="none"),Ke=M(()=>te.value?o("replRunningPlaceholder"):de.value?o("replContinuationPlaceholder"):""),Me=()=>{ce(),I()},We=()=>{qe.value&&(C("system",o("replStopping")),rt.stop())},ue=()=>{var N;H.value=!1;const Z=Ut(p.value);Z&&(Z.scrollTop=Z.scrollHeight),(N=f.value)==null||N.focus()},pe=Z=>{var ie,ne;Z.target.closest(".repl-log-line")||(((ie=window.getSelection())==null?void 0:ie.isCollapsed)??!0)&&((ne=f.value)==null||ne.focus())};Re(()=>D.value.length,()=>at(ee));let ge=null,G=null;jt(()=>{var Z;G=Is(p.value,N=>{ge=_l(p.value,J),N.scrollTop=N.scrollHeight}),(Z=f.value)==null||Z.focus()}),ma(()=>{G==null||G(),G=null,ge==null||ge(),ge=null});const Q=()=>{i("clear-logs"),H.value=!1};return(Z,N)=>{var ie;return m(),h("div",{class:"repl-console-container",onContextmenu:N[7]||(N[7]=et(ne=>i("contextmenu-terminal",ne),["prevent"]))},[s("div",df,[s("div",uf,[N[8]||(N[8]=s("span",{class:"material-symbols-rounded"},"terminal",-1)),s("span",null,u(r(o)("replTitle")),1)]),s("div",cf,[te.value?(m(),h("span",pf,[N[9]||(N[9]=s("span",{class:"material-symbols-rounded repl-spinner"},"progress_activity",-1)),be(" "+u(r(o)("replRunning")),1)])):B("",!0),qe.value?(m(),h("m3e-button",{key:1,variant:"filled",size:"extra-small",title:r(o)("stopCode"),onClick:We},[N[10]||(N[10]=s("span",{slot:"icon",class:"material-symbols-rounded-fill"},"stop",-1)),be(" "+u(r(o)("stopCode")),1)],8,mf)):B("",!0),s("m3e-button",{variant:"tonal",size:"extra-small",title:r(o)("clearTerminalTooltip"),onClick:Q},[N[11]||(N[11]=s("span",{slot:"icon",class:"material-symbols-rounded"},"clear_all",-1)),be(" "+u(r(o)("clearTerminal")),1)],8,ff)])]),s("div",gf,[s("m3e-content-pane",{ref_key:"consoleContainerRef",ref:p,class:$e(["repl-body",`theme-${e.codeTheme||((ie=e.config)==null?void 0:ie.codeTheme)||"github-dark"}`]),onClick:pe},[D.value.length===0?(m(),h("div",hf,[s("pre",null,u(c.value),1)])):B("",!0),(m(!0),h(ve,null,Ae(w.value,ne=>(m(),h("div",{key:ne.key,class:$e(["repl-log-line",r(da)(ne.out)])},[r(ua)(ne.out)?(m(),h("button",{key:0,class:"repl-detail-toggle",type:"button",onClick:Y=>v(ne.out.id)},[s("span",yf,u(A.value.has(ne.out.id)?"expand_less":"expand_more"),1),s("span",null,u(A.value.has(ne.out.id)?r(o)("tracebackCollapse"):r(o)("tracebackExpand")),1)],8,vf)):B("",!0),r(xl)(ne.out)?(m(),h("img",{key:2,class:"repl-img",src:ne.out.image,title:r(o)("chartPreviewTitle"),alt:"matplotlib chart",onClick:Y=>E.value=ne.out.image??null},null,8,bf)):Ct((m(),h("pre",{key:1},u(r(uo)(ne)),513)),[[Ts,!r(ua)(ne.out)||A.value.has(ne.out.id)]])],2))),128)),s("div",{ref_key:"promptRowRef",ref:y,class:"repl-inline-prompt"},[s("span",_f,u(r(de)?"...":">>>"),1),Ct(s("input",{ref_key:"replInputRef",ref:f,"onUpdate:modelValue":N[0]||(N[0]=ne=>Wr(T)?T.value=ne:null),class:"repl-inline-input",type:"text",placeholder:Ke.value,autocomplete:"off",autocapitalize:"off",spellcheck:"false",onKeydown:[N[1]||(N[1]=Qt(et((...ne)=>r(X)&&r(X)(...ne),["prevent"]),["enter"])),N[2]||(N[2]=(...ne)=>r(me)&&r(me)(...ne))],onFocus:I,onInput:Me,onPaste:N[3]||(N[3]=(...ne)=>r(oe)&&r(oe)(...ne))},null,40,xf),[[tn,r(T)]])],512)],2),H.value?(m(),h("button",{key:0,type:"button",class:"repl-jump-latest",title:r(o)("scrollToLatest"),onClick:ue},[...N[12]||(N[12]=[s("span",{class:"material-symbols-rounded"},"arrow_downward",-1)])],8,wf)):B("",!0)]),s("m3e-dialog",{class:"chart-preview-dialog",open:!!E.value,onCancel:N[5]||(N[5]=ne=>E.value=null),onClosed:N[6]||(N[6]=ne=>E.value=null)},[s("span",Tf,[s("span",Ef,u(r(o)("chartPreviewTitle")),1)]),E.value?(m(),h("div",If,[s("img",{class:"chart-preview",src:E.value,alt:"matplotlib chart"},null,8,Sf)])):B("",!0),s("div",Cf,[s("m3e-button",{variant:"filled",size:"small",onClick:N[4]||(N[4]=ne=>E.value=null)},u(r(o)("closeTitle")),1)])],40,kf)],32)}}}),$f=pt(Pf,[["__scopeId","data-v-c771a122"]]),qf={class:"page-header"},Rf={class:"header-inner"},Lf={class:"header-text-group"},Af={class:"header-title-text"},Of={key:0,class:"header-subtitle-text"},zf=ct({__name:"PageHeader",props:{title:{},subtitle:{}},setup(e){return(t,n)=>(m(),h("header",qf,[s("div",Rf,[s("div",Lf,[s("h2",Af,u(e.title),1),e.subtitle?(m(),h("p",Of,u(e.subtitle),1)):B("",!0)])])]))}}),_a=pt(zf,[["__scopeId","data-v-c91523a9"]]),Nf={class:"empty-state"},Df={class:"material-symbols-rounded empty-state-icon"},Mf={class:"empty-state-text"},Ff={key:0,class:"empty-state-hint"},Wf=ct({__name:"emptyState",props:{icon:{default:"inbox"},text:{},hint:{}},setup(e){return(t,n)=>(m(),h("div",Nf,[s("span",Df,u(e.icon),1),s("p",Mf,u(e.text),1),e.hint?(m(),h("p",Ff,u(e.hint),1)):B("",!0)]))}}),fn=pt(Wf,[["__scopeId","data-v-ede41e44"]]),Uf={class:"package-manager-container"},jf={class:"install-section"},Bf={class:"install-bar-card"},Gf={class:"input-flex-grow"},Hf=["placeholder"],Vf=["disabled"],Qf=["title"],Kf=["title"],Yf={key:0,class:"install-error"},Jf={class:"pkg-tabs density-3",variant:"primary"},Xf={id:"pkg-recent"},Zf={key:0,class:"pkg-tab-body"},eg={class:"pkg-tab-summary"},tg={class:"count-tag"},ng={key:0,class:"pkg-loading"},sg={key:0,variant:"segmented"},ig={slot:"supporting-text"},og={slot:"trailing",class:"item-actions"},ag=["onClick"],rg={id:"pkg-recommended"},lg={key:0,class:"pkg-tab-body"},dg={class:"pkg-tab-summary"},ug={class:"count-tag"},cg={key:0,class:"pkg-loading"},pg={key:0,variant:"segmented"},mg={slot:"supporting-text"},fg={slot:"trailing",class:"item-actions"},gg={key:0,class:"pkg-ref-tag"},hg=["disabled","onClick"],vg={id:"pkg-installed"},yg={key:0,class:"pkg-tab-body"},bg={class:"pkg-tab-summary"},_g={slot:"icon",class:"material-symbols-rounded"},xg={class:"count-tag"},wg={key:0,class:"pkg-loading"},kg={key:0,variant:"segmented"},Tg={slot:"supporting-text"},Eg={slot:"trailing",class:"item-actions"},Ig=["onClick"],Sg=["open"],Cg={slot:"header",class:"pkg-dialog-title-row"},Pg={class:"pkg-dialog-title"},$g={class:"pkg-dialog-desc"},qg={class:"pkg-dialog-desc is-risk"},Rg={slot:"actions",class:"pkg-dialog-actions"},Lg=1e3,Ag=ct({__name:"PackageManager",props:{workspaceFiles:{}},emits:["add-console-output","show-toast"],setup(e,{emit:t}){const n=e,i=t,{t:o,tf:l}=xt(),c=P(""),p=P(""),f=P(new Set),y=P(new Set(ho())),E=P(new Set),D=()=>{y.value=new Set(ho()),E.value=new Set(Ua(n.workspaceFiles||[])),H.value=Ti()},A=P("recent"),v=P(new Set(["recent"]));Re(A,ne=>{v.value.add(ne)});const H=P(Ti()),J=M(()=>{const ne=p.value.trim().toLowerCase();return H.value.filter(Y=>!ne||Y.name.toLowerCase().includes(ne)).map(Y=>({name:Y.name,time:new Date(Y.at).toLocaleString()}))});jt(()=>{D()}),Re(()=>n.workspaceFiles,()=>{E.value=new Set(Ua(n.workspaceFiles||[]))},{deep:!0});const ee=[{name:"numpy",descZh:"用于多维数组科学计算的基础库。",descEn:"Fundamental package for scientific computing with multi-dimensional arrays."},{name:"pandas",descZh:"用于高性能数据分析和操作的结构（数据框）。",descEn:"High-performance data analysis and manipulation structures (DataFrames)."},{name:"matplotlib",descZh:"用于创建静态、动画和交互式可视化的综合库。",descEn:"Comprehensive library for creating static, animated, and interactive visualizations."},{name:"scipy",descZh:"用于优化、积分、插值、线性代数和统计的算法库。",descEn:"Algorithms for optimization, integration, interpolation, linear algebra, and statistics."},{name:"sympy",descZh:"用于符号数学和计算机代数系统的 Python 库。",descEn:"Python library for symbolic mathematics and computer algebra systems."},{name:"requests-mock",descZh:"用于在 Pyodide 环境中测试 HTTP 请求的模拟库。",descEn:"Mock library for testing HTTP requests in Pyodide environment."},{name:"scikit-learn",descZh:"用于预测数据分析和机器学习的简单高效工具。",descEn:"Simple and efficient tools for predictive data analysis and machine learning."}],I=M(()=>{const ne=ee.map(Y=>({...Y,installed:y.value.has(Y.name)}));for(const Y of y.value)ee.some(V=>V.name===Y)||ne.push({name:Y,descZh:`已安装扩展包 '${Y}'`,descEn:`Installed extension package '${Y}'`,installed:!0});return ne});function C(ne){if(!p.value.trim())return!0;const Y=p.value.toLowerCase().trim();return ne.name.toLowerCase().includes(Y)||ne.descZh.toLowerCase().includes(Y)||ne.descEn.toLowerCase().includes(Y)}const w=P(!1),T=M(()=>{const ne=new Set(H.value.map(Y=>Y.name.toLowerCase()));for(const Y of E.value)ne.add(Y.toLowerCase());return ne}),de=ne=>T.value.has(ne.toLowerCase()),X=M(()=>I.value.filter(ne=>ne.installed&&C(ne)&&(w.value||de(ne.name)))),me=M(()=>I.value.filter(ne=>ne.installed&&C(ne)&&!de(ne.name)).length),ce=M(()=>I.value.filter(ne=>!ne.installed&&C(ne))),oe=P(""),te=P(null),qe=ne=>{const Y=ne.trim().toLowerCase();!Y||f.value.has(Y)||(te.value=Y)},Ke=M(()=>lt.supported&&lt.enabled&&lt.versions.value.length>0?l("pkgConfirmTargetLocal",{name:te.value||""}):l("pkgConfirmTargetWasm",{name:te.value||""})),Me=async()=>{const ne=te.value;te.value=null,ne&&await We(ne)},We=async ne=>{const Y=ne.trim().toLowerCase();if(!Y||f.value.has(Y))return;oe.value="",f.value.add(Y);const V=`install-pkg-${Y}`;cn(V,l("statusInstallingPkg",{name:Y}));const se=await rt.loadPackage(Y,j=>{i("add-console-output",j)},j=>{Si(V,{progress:j})});if(Wt(V,se?"done":"failed"),se)y.value.add(Y),so(Array.from(y.value)),Wa(Y),H.value=Ti(),c.value="";else{const j=l("pkgInstallFailedMsg",{name:Y});oe.value=j,i("show-toast",j),c.value=""}f.value.delete(Y)},ue=P(!1);let pe=0,ge=null;const G=()=>{ge!==null&&(clearTimeout(ge),ge=null),pe=Date.now(),ue.value=!0},Q=()=>{const ne=Math.max(0,Lg-(Date.now()-pe));if(ne===0){ue.value=!1;return}ge!==null&&clearTimeout(ge),ge=setTimeout(()=>{ue.value=!1,ge=null},ne)},Z=async()=>{const ne="scan-packages";cn(ne,o("statusScanningPackages")),G();try{const Y=await rt.scanInstalledPackages();if(!Y){i("show-toast",o("scanPackagesUnsupported"));return}y.value=new Set([...y.value,...Y]),so(Array.from(y.value)),i("show-toast",l("scanPackagesDone",{count:String(Y.size)}))}finally{Q(),Wt(ne)}},N=async()=>{const ne=await we.pickFile([{name:"Python 安装包",extensions:["whl","gz","zip","tar"]}]);if(!ne)return;const Y=ne.split(/[\\/]/).pop()||ne,V=`install-file-${Y}`;cn(V,l("statusInstallingPkg",{name:Y}));const se=await rt.installPackageFile(ne,Y,j=>{i("add-console-output",j)},j=>{Si(V,{progress:j})});if(Wt(V,se?"done":"failed"),se){const j=Y.replace(/\.(whl|tar\.gz|zip)$/i,"").split("-")[0];j&&(y.value.add(j),so(Array.from(y.value)),Wa(j),H.value=Ti()),i("show-toast",l("importPkgInstalled",{name:Y}))}else i("show-toast",l("pkgInstallFailedMsg",{name:Y}))},ie=async ne=>{const Y=ne.trim();if(!Y)return;const V=`uninstall-pkg-${Y}`;cn(V,l("statusUninstallingPkg",{name:Y}));const se=await rt.uninstallPackage(Y,j=>{i("add-console-output",j)},j=>{Si(V,{progress:j})});if(Wt(V,se==="failed"?"failed":"done"),se==="failed"){i("show-toast",l("pkgUninstallFailedMsg",{name:Y}));return}y.value.delete(Y),so(Array.from(y.value)),i("show-toast",se==="done"?l("pkgUninstalledReal",{name:Y}):l("pkgUninstalledListOnlyToast",{name:Y}))};return(ne,Y)=>(m(),h("m3e-content-pane",Uf,[Fe(_a,{title:r(o)("pkgTitle"),subtitle:r(o)("pkgSubtitle")},null,8,["title","subtitle"]),s("div",jf,[s("div",Bf,[s("div",Gf,[s("m3e-search-bar",{clearable:"",onClear:Y[3]||(Y[3]=V=>{c.value="",p.value=""})},[Y[12]||(Y[12]=s("span",{slot:"leading",class:"material-symbols-rounded"},"search",-1)),Ct(s("input",{slot:"input","onUpdate:modelValue":Y[0]||(Y[0]=V=>c.value=V),placeholder:r(o)("pkgSearchPlaceholder"),onInput:Y[1]||(Y[1]=V=>p.value=c.value),onKeydown:Y[2]||(Y[2]=Qt(et(V=>qe(c.value),["prevent"]),["enter"]))},null,40,Hf),[[tn,c.value]])],32)]),s("m3e-button",{variant:"filled",size:"small",disabled:f.value.has(c.value.trim().toLowerCase())||!c.value.trim(),onClick:Y[4]||(Y[4]=V=>qe(c.value))},[Y[13]||(Y[13]=s("span",{slot:"icon",class:"material-symbols-rounded"},"download",-1)),be(" "+u(f.value.has(c.value.trim().toLowerCase())?r(o)("installing"):r(o)("installPkg")),1)],8,Vf),s("m3e-icon-button",{class:"pkg-icon-btn",size:"extra-small",title:r(o)("refreshPackagesTooltip"),onClick:Z},[...Y[14]||(Y[14]=[s("span",{class:"material-symbols-rounded"},"refresh",-1)])],8,Qf),r(we).available()?(m(),h("m3e-icon-button",{key:0,class:"pkg-icon-btn",size:"extra-small",title:r(o)("importPkgTooltip"),onClick:N},[...Y[15]||(Y[15]=[s("span",{class:"material-symbols-rounded"},"upload_file",-1)])],8,Kf)):B("",!0)]),oe.value?(m(),h("p",Yf,u(oe.value),1)):B("",!0)]),s("m3e-tabs",Jf,[s("m3e-tab",{selected:"",for:"pkg-recent",onClick:Y[5]||(Y[5]=V=>A.value="recent")},u(r(o)("pkgTabRecent")),1),s("m3e-tab",{for:"pkg-recommended",onClick:Y[6]||(Y[6]=V=>A.value="recommended")},u(r(o)("pkgTabRecommended")),1),s("m3e-tab",{for:"pkg-installed",onClick:Y[7]||(Y[7]=V=>A.value="installed")},u(r(o)("pkgTabInstalled")),1),s("m3e-tab-panel",Xf,[v.value.has("recent")?Ct((m(),h("div",Zf,[s("div",eg,[s("span",tg,u(r(l)("pkgCountText",{count:J.value.length})),1)]),ue.value?(m(),h("div",ng,[Y[16]||(Y[16]=s("m3e-loading-indicator",null,null,-1)),s("span",null,u(r(o)("pkgListLoading")),1)])):(m(),h(ve,{key:1},[J.value.length>0?(m(),h("m3e-list",sg,[(m(!0),h(ve,null,Ae(J.value,V=>(m(),h("m3e-list-item",{key:V.name},[Y[18]||(Y[18]=s("span",{slot:"leading",class:"material-symbols-rounded"},"extension",-1)),be(" "+u(V.name)+" ",1),s("span",ig,u(r(l)("pkgInstalledAt",{time:V.time})),1),s("div",og,[y.value.has(V.name)?B("",!0):(m(),h("m3e-button",{key:0,variant:"filled",size:"extra-small",onClick:se=>qe(V.name)},[Y[17]||(Y[17]=s("span",{slot:"icon",class:"material-symbols-rounded"},"download",-1)),be(" "+u(r(o)("loadPkg")),1)],8,ag))])]))),128))])):(m(),tt(fn,{key:1,icon:"history",text:r(o)("pkgRecentEmpty")},null,8,["text"]))],64))],512)),[[Ts,A.value==="recent"]]):B("",!0)]),s("m3e-tab-panel",rg,[v.value.has("recommended")?Ct((m(),h("div",lg,[s("div",dg,[s("span",ug,u(r(l)("pkgCountText",{count:ce.value.length})),1)]),ue.value?(m(),h("div",cg,[Y[19]||(Y[19]=s("m3e-loading-indicator",null,null,-1)),s("span",null,u(r(o)("pkgListLoading")),1)])):(m(),h(ve,{key:1},[ce.value.length>0?(m(),h("m3e-list",pg,[(m(!0),h(ve,null,Ae(ce.value,V=>(m(),h("m3e-list-item",{key:V.name},[Y[21]||(Y[21]=s("span",{slot:"leading",class:"material-symbols-rounded"},"extension",-1)),be(" "+u(V.name)+" ",1),s("span",mg,u(V.descZh),1),s("div",fg,[E.value.has(V.name)?(m(),h("span",gg,u(r(o)("pkgReferencedHint")),1)):B("",!0),s("m3e-button",{variant:"filled",size:"extra-small",disabled:f.value.has(V.name.toLowerCase()),onClick:se=>qe(V.name)},[Y[20]||(Y[20]=s("span",{slot:"icon",class:"material-symbols-rounded"},"download",-1)),be(" "+u(f.value.has(V.name.toLowerCase())?r(o)("installing"):r(o)("loadPkg")),1)],8,hg)])]))),128))])):(m(),tt(fn,{key:1,icon:"inventory_2",text:r(o)("pkgNoAvailable")},null,8,["text"]))],64))],512)),[[Ts,A.value==="recommended"]]):B("",!0)]),s("m3e-tab-panel",vg,[v.value.has("installed")?Ct((m(),h("div",yg,[s("div",bg,[s("m3e-button",{variant:"text",size:"extra-small",onClick:Y[8]||(Y[8]=V=>w.value=!w.value)},[s("span",_g,u(w.value?"visibility_off":"visibility"),1),be(" "+u(w.value?r(o)("pkgHideBuiltin"):r(o)("pkgShowBuiltin")),1)]),s("span",xg,u(r(l)("pkgCountText",{count:X.value.length})),1)]),ue.value?(m(),h("div",wg,[Y[22]||(Y[22]=s("m3e-loading-indicator",null,null,-1)),s("span",null,u(r(o)("pkgListLoading")),1)])):(m(),h(ve,{key:1},[X.value.length>0?(m(),h("m3e-list",kg,[(m(!0),h(ve,null,Ae(X.value,V=>(m(),h("m3e-list-item",{key:V.name},[Y[24]||(Y[24]=s("span",{slot:"leading",class:"material-symbols-rounded"},"extension",-1)),be(" "+u(V.name)+" ",1),s("span",Tg,u(V.descZh),1),s("div",Eg,[s("m3e-button",{variant:"outlined",size:"extra-small",onClick:se=>ie(V.name)},[Y[23]||(Y[23]=s("span",{slot:"icon",class:"material-symbols-rounded"},"delete",-1)),be(" "+u(r(o)("uninstall")),1)],8,Ig)])]))),128))])):(m(),tt(fn,{key:1,icon:"extension_off",text:me.value>0?r(o)("pkgInstalledAllHidden"):r(o)("pkgNoInstalled")},null,8,["text"]))],64))],512)),[[Ts,A.value==="installed"]]):B("",!0)])]),s("m3e-dialog",{open:!!te.value,onCancel:Y[10]||(Y[10]=V=>te.value=null),onClosed:Y[11]||(Y[11]=V=>te.value=null)},[s("span",Cg,[Y[25]||(Y[25]=s("span",{class:"material-symbols-rounded pkg-dialog-icon"},"download",-1)),s("span",Pg,u(r(o)("pkgConfirmTitle")),1)]),s("p",$g,u(Ke.value),1),s("p",qg,u(r(o)("pkgConfirmRisk")),1),s("div",Rg,[s("m3e-button",{variant:"text",size:"small",onClick:Y[9]||(Y[9]=V=>te.value=null)},u(r(o)("cancel")),1),s("m3e-button",{variant:"filled",size:"small",onClick:Me},u(r(o)("pkgConfirmInstall")),1)])],40,Sg)]))}}),Og=pt(Ag,[["__scopeId","data-v-490afff9"]]),zg={id:"stage1",title:"Python 基础语法",icon:"auto_stories",topics:[{id:"p1_home",title:"教程导览",stage:"Python 基础语法",summary:"教程的阶段划分、学习顺序与示例运行方式。",content:{overview:"本教程以 Python 3 为基准，面向没有编程基础的读者，内容按语法、容器、控制流、函数与对象、标准库、数据可视化六个阶段组织。每一节包含概念说明、语法规则、可运行示例和常见错误，建议按顺序学习，并在编辑器中修改示例、观察输出变化。",sections:[{heading:"教程结构与学习路径",text:"六个阶段按知识依赖关系排列。前一阶段的内容会在后一阶段反复使用，跳过基础部分容易在后续示例中遇到无法理解的语法。",table:{headers:["阶段","主要内容","学习目标"],rows:[["阶段 1 基础语法","解释器、变量、数据类型、字符串、运算符","能读懂并编写简单的顺序执行程序"],["阶段 2 容器","列表、元组、集合、字典及常用操作","能组织、查找和批量处理数据"],["阶段 3 控制流","条件判断、循环、输入输出、格式化","能编写带分支和重复逻辑的完整脚本"],["阶段 4 函数与对象","函数、作用域、类、继承、迭代器","能封装代码并设计简单的对象模型"],["阶段 5 标准库","模块、文件、异常、日期、正则、JSON、pip","能使用官方模块解决实际问题"],["阶段 6 数据可视化","Matplotlib 与 Seaborn 基础","能把数据绘制成常见统计图表"]]}},{heading:"示例与运行方式",text:"教程中的代码块都可以载入编辑器运行。示例默认使用 Python 3 语法，包括 `print()` 函数、`f-string` 格式化和真正的除法。运行结果会显示在终端面板；出现报错时，先阅读异常类型和最后一行提示，再定位到对应代码行。\n\n阅读示例时建议先预测输出，再运行核对。修改参数、替换数据、故意制造错误，都是理解语法规则的有效方式。",code:`# 第一个可运行示例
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
print(f"应付: {payable:.2f}")`,takeaways:["运算符分为算术、比较、赋值、逻辑、成员、身份和位运算","/ 返回浮点数，`//` 返回整除结果，`%` 的符号与除数一致","`and` 和 `or` 返回操作数本身，并具有短路特性","优先级不确定时使用括号，既安全又易读"],tips:["不要用 `is` 比较数值或字符串，`is` 只适合判断 `None` 和单例对象。","复合赋值运算符会先计算右侧，再与左侧当前值运算。"]}}]},Ng={id:"stage2",title:"Python 容器",icon:"dataset",topics:[{id:"p2_list",title:"列表 list",stage:"Python 容器",summary:"列表的创建、切片、增删改查、排序与嵌套结构。",content:{overview:"列表是有序、可变的序列，用方括号创建，元素之间用逗号分隔。列表可以保存任意类型的对象，支持索引、切片、增删改查、排序和推导式，是 Python 中使用频率最高的容器。",sections:[{heading:"创建、索引与切片",text:"列表按位置编号，索引从 0 开始，负数索引从末尾计数。切片语法与字符串一致，区间左闭右开，返回一个新列表。切片可以读取子列表，也可以批量替换或删除元素；省略起止位置时分别表示从头和到尾。",table:{headers:["写法","含义","示例 nums = [10, 20, 30, 40]","结果"],rows:[["`nums[0]`","第一个元素","`nums[0]`","10"],["`nums[-1]`","最后一个元素","`nums[-1]`","40"],["`nums[1:3]`","索引 1 到 2","`nums[1:3]`","[20, 30]"],["`nums[:2]`","前两个元素","`nums[:2]`","[10, 20]"],["`nums[::2]`","隔一个取一个","`nums[::2]`","[10, 30]"],["`nums[::-1]`","反转列表","`nums[::-1]`","[40, 30, 20, 10]"]]},code:`nums = [10, 20, 30, 40]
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
print(inventory)`,takeaways:["`del` 删除名称绑定或容器元素，不保证立即释放对象","空值、零值和空容器判定为 `False`","条件判断直接使用容器本身，比比较长度更简洁","区分 `None` 与空容器时使用 `is None`"],tips:["遍历字典并删除键时，先复制键列表或使用字典推导式生成新字典。","`del` 列表切片会直接修改原列表，操作前确认是否需要保留原数据。"]}}]},Dg={id:"stage3",title:"Python 控制流",icon:"alt_route",topics:[{id:"p3_ifelse",title:"条件判断 if / else",stage:"Python 控制流",summary:"`if`、`elif`、`else` 的分支结构、条件表达式与模式匹配。",content:{overview:"条件判断让程序根据表达式的真假选择执行路径。`if` 语句检查一个条件，条件成立时执行对应代码块；`elif` 提供额外分支；`else` 处理所有条件都不成立的情况。多个分支互斥，只有第一个成立的分支会被执行。",sections:[{heading:"基本语法与执行顺序",text:"`if`、`elif`、`else` 后面必须写冒号，子代码块通过缩进划分。解释器自上而下依次判断条件，遇到第一个为真的分支就执行该分支，并跳过其余分支。`elif` 可以出现多次，`else` 最多一次且必须放在最后。条件表达式可以是比较运算、逻辑运算，也可以直接使用对象本身。",code:`score = 88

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
print("value is None:", value is None)`,takeaways:["`==` 比较值，`is` 比较是否为同一个对象","判断 `None`、`True`、`False` 使用 `is`","小整数缓存和字符串驻留属于实现细节，不能依赖","重写 `__eq__` 时应同时考虑 `__hash__`"],tips:["不要用 `is` 比较数值或字符串，结果依赖解释器实现。","判断容器是否为空使用 `if not items:`，不要与 `None` 混用。"]}}]},Mg={id:"stage4",title:"Python 函数与对象",icon:"code_off",topics:[{id:"p4_functions",title:"函数定义",stage:"Python 函数与对象",summary:"函数的定义、参数类型、参数传递、默认值与返回值。",content:{overview:"函数是把一段完成特定任务的代码封装起来的结构。定义一次后可以在不同位置反复调用，通过参数接收输入，通过返回值输出结果。函数让程序可以拆分、复用和单独测试，是组织代码的基本单位。",sections:[{heading:"定义与调用",text:"函数以 `def` 开头，后接函数名、圆括号和冒号，函数体缩进。函数名应使用小写加下划线的动词或动宾短语。函数第一行的字符串是文档字符串，可以通过 `__doc__` 或 `help()` 查看。`return` 结束函数并返回结果，没有 `return` 或 `return` 后没有表达式时返回 `None`。",code:`def greet(name):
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
print(average([]))`,takeaways:["类型注解标注预期类型，运行时不会强制检查","`Optional` 表示可为 `None`，`Union` 表示多种类型之一","`list[int]`、`dict[str, int]`、`Callable` 用于容器和函数","静态检查工具才能发现注解与实际使用不一致的问题"],tips:["公开函数优先标注参数和返回值，内部短函数可以酌情省略。","注解使用具体类型，避免大量 `Any` 让检查失去意义。"]}}]},Fg={id:"stage5",title:"Python 标准库",icon:"folder_zip",topics:[{id:"p5_modules",title:"模块与 import",stage:"Python 标准库",summary:"模块与包的导入方式、`__name__`、搜索路径和常用标准库。",content:{overview:"模块是包含 Python 代码的 `.py` 文件，包是包含多个模块的目录。通过 `import` 语句可以把模块中的函数、类和变量引入当前命名空间，实现代码拆分和复用。标准库、第三方库和自己编写的文件都以模块的形式组织。",sections:[{heading:"import 的几种写法",text:"`import module` 导入整个模块，通过模块名访问其中的成员；`from module import name` 只导入指定成员，使用时不需要模块前缀；`as` 可以为模块或成员起别名，常用于缩短长名称或避免冲突。导入多个成员时用逗号分隔，不建议使用 `from module import *`，因为它会污染命名空间且难以追踪来源。",code:`import math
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
    print("目录文件:", [p.name for p in root.rglob("*") if p.is_file()])`,takeaways:["`os.path.join` 按平台拼接路径，`pathlib` 使用 / 运算符","`os.walk` 递归遍历目录，`pathlib` 的 `rglob` 更简洁","删除操作不可恢复，执行前确认路径","调用外部程序使用 `subprocess`，而不是 `os.system`"],tips:["新代码优先使用 `pathlib`，路径拼接和状态判断更直观。","处理用户提供的路径时使用 `resolve()` 并校验是否在预期目录内。"]}}]},Wg={id:"stage6",title:"Python 数据可视化",icon:"analytics",subcategories:[{id:"matplotlib_sub",title:"Python Matplotlib",topics:[{id:"p6_mpl_intro",title:"Matplotlib 概览",stage:"Python 数据可视化 > Python Matplotlib",summary:"Matplotlib 是 Python 最常用的绘图库，用函数调用把数据转换为折线图、柱状图等图表。",content:{overview:"Matplotlib 是 Python 最常用的绘图库，能把数据画成折线图、柱状图、饼图等。绘图过程不需要了解底层图形学，通过函数调用即可把数据转换为图形。",sections:[{heading:"Matplotlib 核心优势",text:`记录一周每天的气温后，折线图能直接呈现变化趋势：哪一天升温、哪一天降温。Matplotlib 负责把数据转换为图形。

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
print('Seaborn = Matplotlib 之上的统计绘图快捷方式，默认更好看。')`}],codeExample:"print('seaborn 基于 matplotlib，适合统计图表；plt 上的函数依然可用。')",tips:["Seaborn 依赖 Matplotlib，掌握本节的 plt 写法后再使用 Seaborn 更顺畅。"]}}]}]},Ug=[zg,Ng,Dg,Mg,Fg,Wg],jg={id:"ref_stage1",title:"语言速查",icon:"menu_book",topics:[{id:"ref_operators",title:"运算符与优先级",stage:"Python 参考手册 > 运算符",kind:"reference",summary:"算术、比较、逻辑、位运算一表查全，附优先级高到低。",content:{overview:"运算符按功能分几类：算数、比较、逻辑、位运算与赋值。查用法看下表，表达式里分不清先算哪个就看优先级（同一行内从左到右，括号优先）。",sections:[{text:"算术与赋值运算符：",table:{headers:["运算符","写法示例","说明"],rows:[["+ - * /","a + b","加、减、乘、除（结果是浮点数）"],["//","7 // 2 → 3","整除，向下取整"],["%","7 % 2 → 1","取余数"],["**","2 ** 10 → 1024","幂运算"],["+= -= *= /=","a += 1","运算后赋值；另有 //= %= **="],[":=","`if (n := len(a)) > 2:`","海象运算符：赋值并返回该值（3.8+）"]]}},{text:"比较与逻辑运算符（结果都是 `True` / `False`）：",table:{headers:["运算符","写法示例","说明"],rows:[["== !=","`a == b`","相等 / 不相等（比较值）"],["> < >= <=","`a >= b`","大小比较（可用于字符串、列表按字典序）"],["is / is not","a is None","是否是同一个对象（判断 None 一律用 is）"],["in / not in","x in [1, 2]","成员检测：元素在容器 / 字符串里"],["and or not","a and b","逻辑与 / 或 / 非，支持短路求值"]]}},{text:"位运算符（把整数当二进制处理）：",table:{headers:["运算符","说明"],rows:[["&","按位与：同为 1 才是 1"],["|","按位或：有一个 1 就是 1"],["^","按位异或：不同为 1"],["~","按位取反：~x 等于 -x - 1"],["<< >>","左移 / 右移，x << 1 相当于 x * 2"]]}},{text:"优先级从高到低（只列常用）：括号 `()` → 幂 `**` → 一元 `~ + -` → 乘除 `* / // %` → 加减 `+ -` → 移位 `<< >>` → 位与 `&` → 位异或 `^` → 位或 `|` → 比较 `== != < > <= >= in is` → 逻辑非 `not` → 逻辑与 `and` → 逻辑或 `or` → 赋值 `= += …`。记不住就加括号，可读性也更好。"}]}},{id:"cmd_keywords",title:"关键字速查",stage:"Python 参考手册 > 保留关键字",kind:"reference",summary:"关键字是 Python 的「规定动作」，37 个词先混个眼熟。",content:{overview:"关键字（Keywords）是 Python 预留的特殊单词，比如 `if`、`for`、`while`、`def`。它们有固定的语法含义，不能拿来当变量名或函数名。按下方分类合计共有 37 个。",sections:[{text:"通过 `import keyword; print(keyword.kwlist)` 可实时获取完整列表，按功能分类如下：",table:{headers:["功能分类","包含关键字","功能简述"],rows:[["逻辑与单例","False, True, None","布尔真值与空对象单例"],["条件控制","if, elif, else","多分支流程控制"],["循环控制","for, while, break, continue, pass","循环、跳出与空占位"],["函数与类","def, return, lambda, class","定义函数、匿名函数与类"],["异常处理","try, except, finally, raise, assert","捕获异常、抛出错误、断言"],["模块导入","import, from, as","导入模块、提取符号与别名"],["作用域","global, nonlocal, del","声明作用域与删除引用"],["逻辑运算","and, or, not, in, is","布尔运算、成员与身份检测"],["上下文管理","with","自动资源清理释放"],["协程生成","async, await, yield","异步协程、生成器产出"],["模式匹配","match, case","结构模式匹配（3.10+）"]]}},{text:"关键字是 Python 保留词，不能当变量名；常用关键字：`if`、`for`、`while`、`def`、`return`、`import`、`class`；用 `keyword.kwlist` 可以查看全部 37 个。"}]}},{id:"cmd_builtins",title:"内建函数速查",stage:"Python 参考手册 > 内置函数全集",kind:"reference",summary:"内建函数是 Python 自带的「常用工具」，开箱即用。",content:{overview:"内置函数（Built-in Functions）是 Python 启动时就准备好的工具函数，不用 `import` 直接用，比如 `print()`、`len()`、`int()`、`max()`。",sections:[{text:"按功能领域分类整理最常用的内置函数：",table:{headers:["分类","内置函数","功能说明"],rows:[["数值计算","abs, divmod, pow, round, sum, max, min","绝对值、商余、乘方、四舍五入、求和、极值"],["类型转换","int, float, str, bool, list, tuple, set, dict, bytes, chr, ord, hex, oct, bin","标量与容器类型转换、进制转换"],["对象反射","type, isinstance, issubclass, id, hash, getattr, setattr, hasattr, dir, vars, callable, repr","类型检测、内存地址、动态属性访问"],["迭代容器","len, range, enumerate, zip, map, filter, iter, next, sorted, reversed, all, any, slice","容器长度、索引配对、迭代器创建与取下一个、映射过滤、排序"],["输入输出","print, input, open, help, format","控制台打印、输入、文件、格式化"],["代码执行","eval, exec, compile, globals, locals, super, breakpoint","动态执行、作用域、继承调用"],["类与描述符","property, classmethod, staticmethod","把方法当属性访问、定义类方法与静态方法"]]}},{text:"易混淆函数对比：`sorted()` 返回新列表、不修改原数据，`list.sort()` 原位修改；`map()` 与列表推导式相比后者可读性更好，多数场景推荐推导式；类型判断优先用 `isinstance()`，它会考虑继承关系。"},{text:"安全警告：`eval()` 和 `exec()` 会把字符串当作 Python 代码直接执行。不要对不可信输入使用，有代码注入风险——只要字符串来自用户、文件或网络，攻击者就可以借它执行任意代码。学习调试时只在自己写死的字符串上使用。"},{text:"`print()` 输出、`len()` 长度、`type()` 查类型、`int()` / `str()` 转换、`max()` / `min()` 求最值；全部内置函数用 `dir(builtins)` 或 `help()` 查看。"}]}},{id:"ref_exceptions",title:"内建异常速查",stage:"Python 参考手册 > 异常类型",kind:"reference",summary:"报错信息里的异常名在这里查：是什么错、通常由什么引起。",content:{overview:"程序报错时，最后一行给出异常类型和说明。所有内建异常都继承自 `BaseException`，平时捕获用的是它的子类 `Exception`。下表按出现频率列出常见异常。",sections:[{text:"最常遇到的异常：",table:{headers:["异常类型","典型触发","处理建议"],rows:[["SyntaxError","代码写法不合法，如括号没闭合、缺冒号","按提示行号改语法，无法被 try 捕获"],["IndentationError","缩进不一致或多/少空格","统一用 4 个空格，检查报错行的上一行"],["NameError","用了未定义的变量或函数名","检查拼写、是否忘记赋值或 import"],["TypeError",'类型不匹配，如 "1" + 1','先转换类型：`int("1")` + 1'],["ValueError",'类型对但值不对，如 `int("abc")`',"校验输入内容，或改用带默认值的转换"],["KeyError","字典取了不存在的键","用 `dict.get(key, 默认值)` 或先 in 判断"],["IndexError","列表下标越界","检查长度，或用切片 / 负索引"],["AttributeError","对象没有这个属性或方法","检查对象类型与方法名拼写"],["ZeroDivisionError","除以 0 或取余 0","计算前判断分母是否为 0"],["FileNotFoundError","打开不存在的文件","先检查路径，或用 `os.path.exists` 判断"],["ModuleNotFoundError","import 了未安装的模块","pip install 对应包，或检查模块名"],["ImportError","模块存在但导入的成员不存在","检查 from … import 的成员名"],["PermissionError","没有权限读写目标文件","换路径、以管理员运行或检查文件占用"],["UnicodeDecodeError","解码文本时编码不符",'`open(..., encoding="utf-8")` 明确指定编码'],["`json.JSONDecodeError`","JSON 字符串解析失败（ValueError 子类）","先校验字符串，或用 try 包住解析"],["KeyboardInterrupt","用户按 Ctrl+C 中断程序","一般不必捕获，交给程序退出"]]}},{text:"异常层级（常用部分）：`BaseException` → `Exception` → （`ArithmeticError` → `ZeroDivisionError`、`LookupError` → `IndexError` / `KeyError`、`OSError` → `FileNotFoundError` / `PermissionError`、`ValueError` → `UnicodeError`）。捕获时优先写具体异常名，最后才用 `except Exception` 兜底。"}]}}]},Bg={id:"ref_stage2",title:"容器方法速查",icon:"category",topics:[{id:"ref_str_methods",title:"字符串方法",stage:"Python 参考手册 > 字符串方法",kind:"reference",summary:"`str` 的查找、切分、拼接、大小写与格式方法一表查全。",content:{overview:"字符串一旦创建就不能改，所有「修改」方法都返回新字符串（原字符串不动）。下表按用途分组，示例里的 s 是任意字符串。",sections:[{text:"查找与判断：",table:{headers:["方法","示例","说明"],rows:[["`s.find(sub)`",'"abc".find("b") → 1',"返回首次出现的下标，找不到返回 -1"],["`s.index(sub)`",'"abc".index("b") → 1',"同 find，但找不到会抛 ValueError"],["`s.count(sub)`",'"aab".count("a") → 2',"统计子串出现次数"],["`s.startswith(x)`",'"abc".startswith("ab") → True',"是否以 x 开头（可传元组匹配多个）"],["`s.endswith(x)`",'"a.py".endswith(".py") → True',"是否以 x 结尾"],["`s.isdigit()`",'"123".isdigit() → True',"是否全是数字字符（还有 isalpha / isalnum / isspace）"]]}},{text:"切分、拼接与清理：",table:{headers:["方法","示例","说明"],rows:[["`s.split(sep)`",'"a,b".split(",") → ["a", "b"]',"按分隔符切分成列表；不传参数按任意空白切"],["`s.rsplit(sep, n)`",'"a,b,c".rsplit(",", 1) → ["a,b", "c"]',"从右侧切分，最多切 n 次"],["`s.splitlines()`",'"a\\nb".splitlines() → ["a", "b"]',"按行切分，不保留换行符"],["`sep.join(iter)`",'",".join(["a","b"]) → "a,b"',"用 sep 把字符串序列拼成一个字符串（元素必须都是字符串）"],["`s.strip()`",'" x ".strip() → "x"',"去掉两端空白；还有 lstrip / rstrip"],["`s.strip(chars)`",'"xxaxx".strip("x") → "a"',"去掉两端出现的指定字符集合"],["`s.replace(a, b)`",'"aXa".replace("X", "-") → "a-a"',"替换全部；第三参数可限制次数"]]}},{text:"大小写与对齐：",table:{headers:["方法","示例","说明"],rows:[["`s.upper()` / `s.lower()`",'"aB".upper() → "AB"',"转大写 / 转小写"],["`s.title()`",'"hello world".title() → "Hello World"',"每个单词首字母大写"],["`s.capitalize()`",'"hello".capitalize() → "Hello"',"仅首字母大写，其余变小写"],["`s.casefold()`",'"STRASSE".casefold()',"更彻底的小写（比较时用，可配 ==）"],["`s.zfill(n)`",'"7".zfill(3) → "007"',"左侧补 0 到总长 n"],["`s.center(n)` / ljust / rjust",'"x".center(3, "-") → "-x-"',"居中 / 左对齐 / 右对齐填充"],["`s.removeprefix(x)` / `removesuffix(x)`",'"a.py".removesuffix(".py") → "a"',"去前缀 / 去后缀（3.9+）"]]}},{text:'格式化：`f-string` 里 `{值:格式}` 冒号后可跟格式符 —— 保留小数 `f"{3.14159:.2f}" → "3.14"`、百分比 `f"{0.256:.1%}" → "25.6%"`、千分位 `f"{1234567:,}" → "1,234,567"`、补零对齐 `f"{7:03d}" → "007"`、进制 `f"{255:x}" → "ff"`。旧的 `%` 格式化和 `str.format()` 写法在旧代码里常见，新代码统一用 `f-string`。'}]}},{id:"ref_list_methods",title:"列表与元组方法",stage:"Python 参考手册 > 列表 / 元组方法",kind:"reference",summary:"列表增删改查与排序、元组的两个方法，附切片写法。",content:{overview:"列表（`list`）可增删改，方法都是「原位修改」不返回新列表（返回 `None`）；元组（`tuple`）不可变，只有 `count` 与 `index` 两个方法。下表里的 lst 指任意列表。",sections:[{text:"增删改：",table:{headers:["方法","示例","说明"],rows:[["`lst.append(x)`","`lst.append(4)`","在末尾追加一个元素"],["`lst.extend(it)`","`lst.extend([4, 5])`","把另一个可迭代对象的元素逐个追加"],["`lst.insert(i, x)`",'`lst.insert(0, "a")`',"在下标 i 处插入 x"],["`lst.remove(x)`","`lst.remove(3)`","删除第一个等于 x 的元素，没有则报 ValueError"],["`lst.pop(i)`","`lst.pop()` / `lst.pop(0)`","弹出并返回下标 i 的元素（默认最后一个）"],["`lst.clear()`","`lst.clear()`","清空列表"],["`del lst[i]`","`del lst[1:3]`","按切片删除（del 语句，不是方法）"]]}},{text:"查找、统计与排序：",table:{headers:["方法 / 函数","示例","说明"],rows:[["`lst.index(x)`","`lst.index(3)`","返回 x 的下标，找不到抛 ValueError"],["`lst.count(x)`","`lst.count(3)`","统计出现次数"],["x in lst","3 in lst → True","成员判断（比 index 更适合只判断有无）"],["`lst.sort()`","`lst.sort(reverse=True)`","原位排序；key= 指定比较依据，如 `key=len`"],["`sorted(lst)`","`sorted(lst, key=str.lower)`","返回排序后的新列表，原列表不动"],["`lst.reverse()`","`lst.reverse()`","原地反转；重新排序用 `lst[::-1]` 拿新列表"],["`lst.copy()`","`b = lst.copy()`","浅拷贝（b 与 lst 是两份独立列表）"],["len / sum / min / max","`sum(lst)`, `max(lst)`","内置函数：长度、求和、极值（数值序列）"]]}},{text:"元组的方法只有两个：`t.count(x)` 统计出现次数、`t.index(x)` 返回下标。元组不可变，但可以整体解包 `a, b = t`、用 `tuple(lst)` / `list(t)` 与列表互转；单元素元组要写 `(x,)`（逗号不能省）。"},{text:"切片写法 `seq[start:stop:step]`：`lst[1:3]` 取下标 1、2；`lst[:3]` 前三个；`lst[-2:]` 最后两个；`lst[::2]` 隔一个取一个；`lst[::-1]` 反转。切片返回新序列，越界不报错（自动截断）。"}]}},{id:"ref_dict_methods",title:"字典方法",stage:"Python 参考手册 > 字典方法",kind:"reference",summary:"字典取值、遍历、合并与删除的常用方法与安全写法。",content:{overview:"字典（`dict`）是键值对集合，键必须可哈希（数字、字符串、元组；列表不行）。取不存在的键会抛 `KeyError`，遍历时的顺序与插入顺序一致（3.7+）。下表里的 d 指任意字典。",sections:[{text:"取值与安全访问：",table:{headers:["方法 / 写法","示例","说明"],rows:[["`d[key]`",'`d["name"]`',"按键取值，键不存在抛 KeyError"],["`d.get(key)`",'`d.get("age", 0)`',"取值，不存在返回 None（或指定的默认值）"],["key in d",'"age" in d → True',"判断键是否存在"],["`d.setdefault(k, v)`",'`d.setdefault("tags", [])`',"键存在就返回其值；不存在先写入 v 再返回"],["`d.keys()`","list(d.keys())","所有键的视图（可直接遍历，也能转列表）"],["`d.values()`","sum(d.values())","所有值的视图"],["`d.items()`","`for k, v in d.items():`","键值对视图，遍历字典的标准写法"]]}},{text:"增删改与合并：",table:{headers:["方法 / 写法","示例","说明"],rows:[["`d[k]` = v",'`d["age"]` = 18',"新增或覆盖键值"],["`d.update(other)`",'`d.update({"a": 1})`',"把另一个字典（或键值对序列）并入，同键覆盖"],["`d.pop(key)`",'`d.pop("age", None)`',"弹出并返回该键的值；给默认值可避免 KeyError"],["`d.popitem()`","`d.popitem()`","弹出最后一个插入的键值对（3.7+ 后进先出）"],["`del d[key]`",'`del d["age"]`',"按键删除，不存在抛 KeyError"],["`d.clear()`","`d.clear()`","清空字典"],["`d.copy()`","`b = d.copy()`","浅拷贝（内层对象仍是同一个）"],["`{**d1, **d2}`","`merged = {**d1, **d2}`","合并成新字典（不修改原字典）；3.9+ 也可写 `d1 | d2`"],["`dict.fromkeys(it, v)`",'`dict.fromkeys("ab", 0)`',"用序列做键批量建字典，值默认为 None"]]}},{text:'嵌套取值链：`data.get("user", {}).get("name", "")` —— 对可能缺字段的接口数据，逐层 `get` 比层层判断更简洁。需要修改嵌套结构时要先取出再改，直接对 `d.get(k)` 的结果赋值不会写回字典。'}]}},{id:"ref_set_methods",title:"集合方法",stage:"Python 参考手册 > 集合方法",kind:"reference",summary:"去重、交并差与子集判断：集合方法和对应的运算符写法。",content:{overview:"集合（`set`）是一组无序、不重复的元素，适合去重和集合运算；要判断「有没有」比列表快得多。元素必须可哈希。表里的 s 指任意集合，每个方法都有对应的运算符写法。",sections:[{text:"增删：",table:{headers:["方法","示例","说明"],rows:[["`s.add(x)`","`s.add(3)`","添加一个元素"],["`s.update(it)`","`s.update([4, 5])`","批量添加可迭代对象里的元素"],["`s.discard(x)`","`s.discard(3)`","删除元素，不存在也不报错（推荐）"],["`s.remove(x)`","`s.remove(3)`","删除元素，不存在抛 KeyError"],["`s.pop()`","`s.pop()`","随机弹出一个元素（集合无序，别依赖具体是哪个）"],["`s.clear()`","`s.clear()`","清空集合"]]}},{text:"集合运算（方法与运算符等价）：",table:{headers:["方法","运算符","说明"],rows:[["`s.union(t)`","s | t","并集：两边的元素合在一起"],["`s.intersection(t)`","s & t","交集：两边都有的元素"],["`s.difference(t)`","s - t","差集：在 s 里但不在 t 里"],["`s.symmetric_difference(t)`","s ^ t","对称差：只在其中一边出现的元素"],["`s.issubset(t)`","`s <= t`","s 是不是 t 的子集"],["`s.issuperset(t)`","`s >= t`","s 是不是 t 的超集（包含 t 全部元素）"],["`s.isdisjoint(t)`","—","两边有没有交集（无交集为 True）"],["`s.update(t)` / intersection_update 等","s |= t 等","带 _update 后缀的是「原位更新」版本，直接改 s"]]}},{text:"常见用法：去重 `set(lst)`（顺序会变，要保序用 `dict.fromkeys(lst)`）；快速判断交集 `if set(a) & set(b):`；集合推导式 `{x * 2 for x in range(5)}`。不可变版本是 `frozenset`，可以当字典的键。"}]}}]},Gg={id:"ref_stage3",title:"标准库 API",icon:"library_books",topics:[{id:"ref_file_io",title:"文件与路径",stage:"Python 参考手册 > 文件与路径",kind:"reference",summary:"`open` 模式、文件对象方法、`os.path` 与 `pathlib` 常用接口。",content:{overview:"文件操作三步：`open` 打开 → 读或写 → 关闭。用 `with` 语句可以自动关闭，出错也不漏。路径用 `pathlib` 或 `os.path` 处理，别手拼斜杠。",sections:[{text:'`open` 的常用模式（`open(路径, 模式, encoding="utf-8")`，读写文本一律显式写 `utf-8`）：',table:{headers:["模式","含义","文件不存在时"],rows:[['"r"',"只读文本（默认）","抛 FileNotFoundError"],['"w"',"只写文本，清空原内容","新建文件"],['"a"',"追加文本，写到末尾","新建文件"],['"x"',"独占创建，已存在则报错","新建文件"],['"rb" / "wb"',"二进制读 / 写（图片、压缩包等）","同 r / w"],['"r+"',"读写，不清空（谨慎用，写入位置与长度都会影响原文件）","抛 FileNotFoundError"]]}},{text:"文件对象的方法：",table:{headers:["方法","说明"],rows:[["`f.read()`","读入全部内容返回字符串（大文件慎用）"],["`f.read(n)`","读入最多 n 个字符"],["`f.readline()`","读一行（含换行符），到末尾返回空字符串"],["`f.readlines()`","读入所有行，返回列表（每行含换行符）"],["`for line in f:`","逐行迭代 —— 处理大文件的标准写法，内存友好"],["`f.write(s)`","写入字符串，返回写入的字符数"],["`f.writelines(lines)`","把字符串序列依次写入（不自动加换行）"],["`f.seek(pos)` / `f.tell()`","移动读写位置 / 返回当前位置（按字节计）"],["`f.flush()`","立刻把缓冲区写入磁盘"],["`f.closed` / `f.name`","是否已关闭 / 文件名"]]}},{text:"`os.path` 常用（返回字符串路径）：",table:{headers:["接口","说明"],rows:[["`os.path.join(a, b)`","按当前系统拼接路径，自动处理分隔符"],["`os.path.exists(p)`","路径（文件或目录）是否存在"],["`os.path.isfile(p)` / `isdir(p)`","是不是文件 / 是不是目录"],["`os.path.basename(p)` / `dirname(p)`","取文件名 / 取所在目录"],["`os.path.splitext(p)`",'拆扩展名：("a.py" → ("a", ".py"))'],["`os.path.abspath(p)`","转成绝对路径"],["`os.path.getsize(p)` / `getmtime(p)`","文件大小（字节）/ 最后修改时间戳"]]}},{text:"`pathlib` 常用（面向对象的 `Path`，推荐新代码使用）：",table:{headers:["写法","说明"],rows:[['`Path("data")` / "a.txt"',"用 / 拼路径，跨平台"],["`p.exists()` / `is_file()` / `is_dir()`","判断存在与类型"],['`p.read_text(encoding="utf-8")`',"一次读入全文（同理 write_text）"],["`p.read_bytes()` / `write_bytes(b)`","二进制读写"],["`p.name` / `p.stem` / `p.suffix`","文件名 / 去扩展名 / 扩展名"],["`p.parent`","上级目录（Path 对象）"],["`p.iterdir()`","遍历目录内容（文件与子目录）"],['`p.glob("*.csv")`',"按通配符找文件（rglob 递归）"],["`p.mkdir(parents=True, exist_ok=True)`","建目录，父目录一并建、已存在不报错"],["`p.unlink()` / `p.rename(new)`","删除文件 / 重命名或移动"]]}}]}},{id:"ref_data_formats",title:"JSON 与日期时间",stage:"Python 参考手册 > 数据格式",kind:"reference",summary:"`json` 编解码接口与 `datetime` 常用方法。",content:{overview:"`json` 模块负责在「JSON 文本」和「Python 字典/列表」之间转换；`datetime` 模块处理日期时间。两个模块都要先 `import`。",sections:[{text:"`json` 模块（`json` 与 Python 类型对应：对象↔`dict`、数组↔`list`、字符串↔`str`、数字↔`int/float`、`true/false`↔`True/False`、`null`↔`None`）：",table:{headers:["接口","说明"],rows:[["`json.loads(s)`","把 JSON 字符串解析成 Python 对象"],["`json.dumps(obj)`","把 Python 对象序列化成 JSON 字符串"],["`json.dumps(obj, ensure_ascii=False)`","保留中文原文（默认会把中文转成 \\uXXXX）"],["`json.dumps(obj, indent=2)`","缩进美化，便于阅读与调试"],["`json.load(f)` / `json.dump(obj, f)`","直接读写文件对象（配合 open 使用）"],["`json.dumps(obj, sort_keys=True)`","键排序输出，方便对比两次结果"]]}},{text:"`datetime` 常用（`from datetime import datetime, date, timedelta`）：",table:{headers:["接口","说明"],rows:[["`datetime.now()`","当前本地日期时间"],["`datetime(2026, 10, 8, 9, 30)`","按年月日时分秒构造"],["`datetime.strptime(s, fmt)`","按格式解析字符串 → 时间对象"],['`dt.strftime("%Y-%m-%d %H:%M")`',"时间对象 → 格式化字符串"],["`dt.year` / month / day / hour / minute / second","取各字段；`dt.weekday()` 周几（周一 0）"],["`dt.date()` / `dt.time()`","取出日期部分 / 时间部分"],["`timedelta(days=3, hours=2)`","时间差对象；dt ± timedelta 直接算前后时间"],["dt2 - dt1","两个时间相减得到 timedelta（.days / .total_seconds()）"],["`dt.isoformat()`","转成 ISO 8601 字符串（接口常用）"],["`date.today()`","只要日期时用 date"]]}},{text:"常用格式符：`%Y` 四位年、`%m` 月、`%d` 日、`%H` 时（24 制）、`%M` 分、`%S` 秒、`%A` 星期全名、`%j` 一年第几天。解析用户输入或接口时间时先 `strptime`，输出给人看再 `strftime`；只要时间的先后比较，直接比较 `datetime` 对象即可，不要比字符串。"}]}},{id:"ref_re_module",title:"正则表达式 re",stage:"Python 参考手册 > 正则表达式",kind:"reference",summary:"`re` 的匹配接口与常用元字符速查。",content:{overview:'`re` 模块按「模式字符串」在文本里查找、替换。接口分两类：模块级函数（`re.match` 等，缓存编译结果）与预编译对象（`re.compile` 后复用，循环里更快）。模式串建议一律写 r"..." 原始字符串，避免反斜杠被转义。',sections:[{text:"匹配接口：",table:{headers:["接口","说明"],rows:[["`re.match(p, s)`","只从开头匹配，返回 Match 或 None"],["`re.search(p, s)`","扫描全文，返回第一个匹配"],["`re.findall(p, s)`","返回所有匹配（无分组时是字符串列表）"],["`re.finditer(p, s)`","返回匹配对象的迭代器（要取位置信息时用）"],["`re.sub(p, repl, s)`","替换全部匹配；repl 可以是字符串或函数"],["`re.split(p, s)`","按模式切分字符串"],["`re.compile(p)`","预编译：`pat = re.compile(p)` 后 `pat.search(s)` / `pat.findall(s)`"],["`m.group(n)` / `m.groups()`","取第 n 个分组 / 全部组；`m.group(0)` 是整个匹配"],["`m.start()` / `m.end()` / `m.span()`","匹配在原串中的起止下标"]]}},{text:"常用元字符与语法（模式串里写这些）：",table:{headers:["写法","含义"],rows:[[".","任意字符（默认不含换行）"],["^ / $","行首 / 行尾（配合 `re.M` 可匹配每行）"],["* + ?","前一项 0 次或多次 / 1 次或多次 / 0 或 1 次"],["{n} {n,} {n,m}","恰好 n 次 / 至少 n 次 / n 到 m 次"],["[]","字符集合：[abc]、[a-z0-9]、[^0-9]（取反）"],["|","或：cat|dog"],["()","分组，也是捕获（?:...) 只分组不捕获"],["\\d \\D","数字 / 非数字"],["\\w \\W","字母数字下划线 / 其反集"],["\\s \\S","空白（空格、制表、换行）/ 非空白"],["\\b","单词边界（\\bword\\b 精确匹配单词）"],["\\. \\\\","转义：匹配字面量 . 与 \\"]]}},{text:"常用修饰符（写成 `re.search(p, s, re.I | re.M)` 或在模式开头 `(?i)(?m)`）：`re.I` 忽略大小写、`re.M` 多行（^ $ 匹配每行）、`re.S` 让 . 匹配换行、`re.X` 允许模式串里写注释。重复使用的模式记得先 `re.compile` 一次。"}]}},{id:"ref_math_random",title:"数学、随机与统计",stage:"Python 参考手册 > 数学与统计",kind:"reference",summary:"`math` 计算、`random` 随机数与 `statistics` 统计接口。",content:{overview:"`math` 处理常规数学计算，`random` 生成随机数与随机选择，`statistics` 做均值方差这类统计（小数据量够用，大规模统计交给第三方库）。",sections:[{text:"`math` 常用（`import math`）：",table:{headers:["接口","说明"],rows:[["`math.sqrt(x)` / `math.pow(x, y)`","开平方 / 乘方（返回浮点）"],["`math.ceil(x)` / `math.floor(x)`","向上取整 / 向下取整（返回整数）"],["`math.trunc(x)` / `round(x, n)`","去掉小数部分 / 四舍五入到 n 位"],["`math.fabs(x)`","绝对值（返回浮点；整数用内置 abs）"],["`math.factorial(n)`","阶乘"],["`math.gcd(a, b)` / `math.lcm(a, b)`","最大公约数 / 最小公倍数"],["`math.pi` / `math.e`","圆周率 / 自然常数"],["`math.sin()` / `math.cos()` / `math.tan()`","三角函数，参数为弧度；用 `math.radians(角度)` 转换"],["`math.log(x, base)` / `math.log10(x)` / `math.exp(x)`","对数与指数"],["`math.isclose(a, b)`","浮点近似相等（别直接 == 比浮点）"]]}},{text:"`random` 常用（`import random`，涉及安全场景请改用 `secrets` 模块）：",table:{headers:["接口","说明"],rows:[["`random.random()`","0 ≤ `x < 1` 的随机浮点数"],["`random.randint(a, b)`","闭区间 [a, b] 的随机整数"],["`random.randrange(a, b, step)`","类似 range 取随机数（含 a 不含 b）"],["`random.uniform(a, b)`","区间内的随机浮点数"],["`random.choice(seq)` / `random.choices(seq, k=n)`","随机取一个 / 取 n 个（可重复、可带权重 weights=）"],["`random.sample(seq, k)`","不重复地取 k 个（seq 需可迭代）"],["`random.shuffle(lst)`","原地打乱列表"],["`random.seed(n)`","固定随机种子，让结果可复现（测试用）"]]}},{text:"`statistics` 常用（`import statistics`）：`mean` 平均值、`median` 中位数、`mode` 众数、`stdev` 样本标准差、`pstdev` 总体标准差、`variance` 方差、`quantiles` 分位数。数据量特别大或需要 `DataFrame` 运算时用 NumPy / `pandas`。"}]}},{id:"ref_sys_os",title:"系统与进程 sys / os",stage:"Python 参考手册 > 系统接口",kind:"reference",summary:"`sys` 解释器信息与 `os` 系统交互的常用接口。",content:{overview:"`sys` 提供解释器自身的信息（版本、参数、标准流），`os` 提供与操作系统打交道的能力（目录、环境变量、命令）。平台相关代码建议加判断（`sys.platform`）。",sections:[{text:"`sys` 常用：",table:{headers:["接口","说明"],rows:[["`sys.version`","解释器版本字符串；`sys.version_info` 可比较（如 >= (3, 11)）"],["`sys.executable`","当前解释器的可执行文件路径"],["`sys.platform`",'"win32" / "darwin" / "linux" 平台判断'],["`sys.argv`","命令行参数列表：`argv[0]` 是脚本名"],["`sys.path`","模块搜索路径列表（可临时插入目录）"],["`sys.stdout` / `sys.stderr`","标准输出 / 错误流（可重定向输出）"],["`sys.exit(code)`","结束程序，code 为 0 表示成功"],["`sys.setrecursionlimit(n)`","调整递归深度上限（默认 1000）"]]}},{text:"`os` 常用：",table:{headers:["接口","说明"],rows:[["`os.getcwd()`","当前工作目录"],["`os.chdir(path)`","切换工作目录"],["`os.listdir(path)`","列出目录内容（只返回名字）"],["`os.makedirs(path, exist_ok=True)`","递归建目录，已存在不报错"],["`os.remove(f)` / `os.rmdir(d)`","删除文件 / 删除空目录"],["`os.rename(a, b)` / `os.replace(a, b)`","重命名 / 移动（replace 覆盖已存在的目标）"],['`os.environ.get("PATH")`',"读环境变量（`os.environ` 是类似字典的映射）"],["`os.system(cmd)`","执行系统命令（简单场景；复杂场景用 subprocess）"],["`os.cpu_count()`","CPU 核心数"]]}},{text:'执行外部命令推荐 `subprocess.run(["git", "status"], capture_output=True, text=True)` —— 列表传参不经过 shell，避免拼接注入；结果取 `result.stdout` / `result.returncode`。要按文件通配批量操作时用 `glob.glob("data/*.csv")` 或 `pathlib` 的 `glob`。'}]}}]},Hg={id:"ref_stage4",title:"命令行与工具",icon:"terminal",topics:[{id:"cmd_cli_flags",title:"命令行用法",stage:"Python 参考手册 > CLI 参数",kind:"reference",summary:"在终端里给 `python` 命令加「开关」，控制它怎么运行。",content:{overview:"在终端里输入 `python` 命令时，可以加一些「开关」来控制行为：直接运行一段代码、运行某个文件、或者运行完不退出。",sections:[{text:"以下是 CPython 原生支持的标准命令行选项：",table:{headers:["命令开关","示例","核心功能说明"],rows:[["-c cmd",'python -c "import sys; `print(sys.version)`"',"将字符串作为 Python 代码直接执行"],["-m mod","python -m `http.server` 8000","以主脚本方式运行指定模块"],["-i","python -i `script.py`","脚本运行完不退出，进入交互模式"],["-v","python -v `script.py`","详细模式，打印模块导入全过程"],["-O","python -O `script.py`","基础优化，移除 assert 语句"],["-OO","python -OO `script.py`","深度优化，移除 assert 和文档字符串"],["-B","python -B `script.py`","禁止生成 .pyc 字节码缓存文件"],["-s","python -s `script.py`","不添加用户 site-packages 到检索路径"],["-E","python -E `script.py`","忽略所有 Python 环境变量"],["-q","python -q","静默启动，不打印版权信息"],["-W arg","python -W ignore `script.py`","设置警告处理策略"],["-u","python -u `script.py`","标准输出采用无缓冲模式"],["-V / --version","python -V","打印 Python 版本号"],["-h / --help","python -h","输出完整命令行帮助"]]}},{text:'`python 文件名.py` 运行文件；`python -c "代码"` 直接执行一行代码；`python -m 模块名` 运行模块；`python -i` 运行完进入交互模式，方便调试。'}]}},{id:"cmd_m_modules",title:"-m 运行模块",stage:"Python 参考手册 > 内置模块 CLI",kind:"reference",summary:"`python -m` 能运行内置小工具，比如开个网页服务器。",content:{overview:"Python 自带了很多能直接命令行运行的工具模块，用 `python -m 模块名` 就能启动，不用安装任何东西。比如 `python -m` `http.server` 就能开一个本地网页服务器。",sections:[{text:"最常用的内置命令行工具模块：",table:{headers:["模块","启动命令","功能说明"],rows:[["`http.server`","python -m `http.server` 8000","快速启动静态 HTTP 文件服务器"],["`json.tool`","python -m `json.tool` `data.json`","格式化、校验 JSON 文件"],["venv","python -m venv .venv","创建虚拟环境"],["pip","python -m `pip install pkg`","官方包管理器"],["timeit",'python -m timeit "代码"',"代码性能基准测试"],["cProfile","python -m cProfile `script.py`","性能剖析，统计函数耗时"],["pydoc","python -m pydoc -p 8080","启动本地 API 文档服务器"],["unittest","python -m unittest discover","自动运行单元测试"],["doctest","python -m doctest -v `script.py`","运行文档字符串中的测试"],["zipfile","python -m zipfile -c `a.zip` f1 f2","命令行创建/解压 ZIP"],["dis","python -m dis `script.py`","反汇编查看字节码指令"],["ast","python -m ast `script.py`","查看抽象语法树结构"]]}},{text:"`python -m` `http.server` 开网页服务器；`python -m pip` 管理第三方包；`python -m` `json.tool` 格式化 JSON；`python -m venv` 创建虚拟环境。"}]}},{id:"cmd_pip",title:"pip 命令速查",stage:"Python 参考手册 > 包管理",kind:"reference",summary:"用 `pip` 安装、卸载、查看第三方包。",content:{overview:"`pip` 是 Python 自带的包管理器，用来从网上下载别人写好的第三方库，比如 `pip install requests` 就能装上 `requests` 库。用法是 `pip` 后面跟一个子命令，再跟上包名。",sections:[{text:"最常用的 `pip` 子命令：",table:{headers:["子命令","示例","功能说明"],rows:[["install","`pip install requests`","安装第三方包；加 `==版本号` 可指定版本"],["uninstall","`pip uninstall requests`","卸载已安装的包"],["list","`pip list`","列出当前环境里已安装的所有包"],["show","`pip show requests`","查看某个包的详情：版本、安装位置、依赖"],["freeze","`pip freeze > requirements.txt`","把当前环境已装的包导出成依赖清单文件"],["install -r","`pip install -r requirements.txt`","按依赖清单批量安装，换电脑时还原环境用"],["install -U","`pip install -U requests`","把已装的包升级到最新版"]]}},{text:"日常流程：`pip install` 装包、`pip list` 看装了啥、`pip show` 查详情、`pip freeze` 导出清单，换环境时用 `pip install -r` 还原。"}]}},{id:"cmd_repl",title:"REPL 交互模式",stage:"Python 参考手册 > 交互模式",kind:"reference",summary:"直接敲 `python` 进入 >>>，一行一行试代码。",content:{overview:"在终端里直接输入 `python`（不带文件名）回车，就进入 REPL 交互模式：屏幕上出现 >>> 提示符，输入一行代码后立即执行，适合临时验证语法或查看函数用法。",sections:[{text:"REPL 常用操作：",table:{headers:["操作","做法","说明"],rows:[["进入交互模式","终端输入 python 回车","出现 >>> 提示符，等待输入"],["执行一行","在 >>> 后输入表达式回车","立刻打印结果，比如输入 1+2 回车显示 3"],["退出交互模式","输入 `exit()` 回车","Windows / Mac / Linux 通用"],["快捷键退出","Windows 按 Ctrl+Z 再回车；Mac/Linux 按 Ctrl+D","不想敲 `exit()` 时用快捷键"],["多行代码","输完以冒号结尾后自动出现 ...","for、if、def 等块语句续行，空行结束"]]}},{text:"记住：终端里只敲 `python` 就是交互模式；用 `exit()` 或 Ctrl+Z（Windows）退出。写正式程序请保存成 `.py` 文件再运行。"}]}}]},Vg=[jg,Bg,Gg,Hg],Qg={id:"db_stage1",title:"入门与 SQLite",icon:"database",topics:[{id:"db_what",title:"什么是数据库",stage:"数据库 > 入门与 SQLite",summary:"数据库把数据长期保存到硬盘，支持按条件查询，比 Excel 和 Python 字典更适合管理结构化数据。",content:{overview:"列表和字典可以保存程序运行期间的数据，但程序结束后数据就消失。数据库（Database）把数据长期保存到硬盘，并能按条件快速查找。本节先建立概念：什么时候该用数据库，以及它和已有工具有什么区别。",sections:[{heading:"数据库和文件、字典的区别",text:`管理一个班级 50 名同学的姓名、年龄和成绩时，不同存储方式各有局限。Python 字典存在内存里，程序结束数据就消失；写到 Excel 里，程序自动读取和计算比较麻烦。数据库把数据存成表格长期保存，又能用 SQL 快速查询、统计。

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
conn.close()`,takeaways:["UPDATE 表 SET 字段=新值 WHERE 条件 修改符合条件的行","DELETE FROM 表 WHERE 条件 删除符合条件的行","UPDATE / DELETE 不写 WHERE 会影响全表，这是最危险的错误","修改和删除后都要 `commit()` 才生效"],tips:["执行删除前，先用同样的 WHERE 跑一次 SELECT 确认命中范围。","DELETE 删错无法恢复，重要数据库文件操作前先复制一份备份。"]}}]},Kg={id:"db_stage2",title:"进阶查询",icon:"query_stats",topics:[{id:"db_sort_agg",title:"排序与聚合统计",stage:"数据库 > 进阶查询",summary:"用 ORDER BY 排序，用 COUNT / SUM / AVG 做统计，用 GROUP BY 分组汇总。",content:{overview:"存了数据之后，最常见的需求不是把数据全部列出来，而是统计平均分、最高分，或按班级分组统计人数。排序和聚合函数让数据库直接完成这些计算。",sections:[{heading:"排序 ORDER BY",text:`排序、聚合和分组是数据库最常用的统计操作。例如按分数从高到低排列、计算全班总分和平均分、按小组统计每组平均成绩。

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
conn.close()`,takeaways:["事务把多条写操作绑成一个整体，要么全成功要么全撤销","`commit()` 提交生效，`rollback()` 撤销本次事务","多步修改用 `try/except` 包裹，异常时 rollback","银行转账这类场景必须用事务保证一致性"],tips:["一个连接默认一个事务，commit 之后下一条写操作会开启新事务。","练习时用 :memory: 库，rollback 后数据不会真的改动，放心试。"]}},{id:"db_reference",title:"SQL 常用语句速查",stage:"数据库 > 进阶查询 > 速查",kind:"reference",summary:"把最常用的 SQL 语句和聚合函数列成表，写代码时翻一翻。",content:{overview:"这一页是查阅手册，把前面学过的 SQL 语句按用途整理成表，写代码时忘了语法可以直接来查。不需要背，混个眼熟即可。",sections:[{text:"按用途分类的常用 SQL 语句：",table:{headers:["用途","语句模板","说明"],rows:[["建表","`CREATE TABLE 表 (id INTEGER PRIMARY KEY, 字段 TEXT)`","定义表结构，主键自增"],["插入","`INSERT INTO 表 (字段) VALUES (?, ?)`","? 为占位符，参数按元组传入"],["查全部","`SELECT * FROM 表`","读取所有列所有行"],["查指定列","`SELECT 字段1, 字段2 FROM 表`","只取需要的列"],["条件筛选","`SELECT * FROM 表 WHERE 字段 > 值`","支持 = > < >= <= != AND OR"],["模糊匹配","`SELECT * FROM 表 WHERE 字段 LIKE '张%'`","% 匹配任意若干字符"],["排序","`SELECT * FROM 表 ORDER BY 字段 DESC`","DESC 降序，ASC 升序"],["取前几条","`SELECT * FROM 表 ORDER BY 字段 DESC LIMIT 3`","常配排序取 Top N"],["改数据","`UPDATE 表 SET 字段 = 值 WHERE 条件`","务必带 WHERE"],["删数据","`DELETE FROM 表 WHERE 条件`","务必带 WHERE"],["计数","`SELECT COUNT(*) FROM 表`","统计行数"],["求和/平均","`SELECT SUM(字段), AVG(字段) FROM 表`","聚合函数"],["最值","`SELECT MAX(字段), MIN(字段) FROM 表`","最大、最小值"],["分组","`SELECT 字段, COUNT(*) FROM 表 GROUP BY 字段`","分组后聚合"],["提交","`conn.commit()`","写入才真正落盘"],["回滚","`conn.rollback()`","撤销本次事务"]]}},{text:'Python 侧常用操作：`sqlite3.connect(":memory:")` 建临时库；`conn.cursor()` 拿游标；`cur.execute(sql, 参数元组)` 执行；`cur.fetchone()` 取一行，`cur.fetchall()` 取全部。'}]}}]},Yg=[Qg,Kg],Jg={id:"sp_stage1",title:"用 pandas 处理数据",icon:"table_chart",topics:[{id:"sp_what",title:"什么是爬虫和数据分析",stage:"爬虫和数据分析 > pandas 入门",summary:"爬虫负责从网上收集数据，数据分析负责把一堆数字变成结论。先看全貌再动手。",content:{overview:"「爬虫和数据分析」其实是两件事：爬虫（Web Spider）自动从网页上收集数据，数据分析（Data Analysis）把收集来的杂乱数据清洗、统计，最后变成能看懂的图表和结论。先建立整体认识，知道数据是怎么从网页变成结论的。",sections:[{heading:"数据分析的完整流程",text:`以全市 20 家奶茶店的价格排名为例：手动逐家打开网页记录价格耗时且容易出错，爬虫可以自动抓取价格表格；数据分析则对抓取到的价格排序、求平均、绘制柱状图，从而看出哪家最贵。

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
print("平均销售额:", df["销售额"].mean())`,takeaways:["CSV 是逗号分隔的纯文本表格，跨软件通用",'`pd.read_csv("文件")` 把 CSV 读成 `DataFrame`','`df.to_csv("文件")` 把表格存成 CSV',"演示环境用 `StringIO` 把字符串模拟成内存文件"],tips:["从网上下载的 CSV 常有表头缺失或编码问题，先用记事本打开看一眼内容。","真实读文件需要本机 Python 环境，本应用内演示用 `StringIO` 模拟。"]}}]},Xg={id:"sp_stage2",title:"网络与网页基础",icon:"travel_explore",topics:[{id:"sp_http",title:"HTTP 请求与响应",stage:"爬虫和数据分析 > 网络与网页",summary:"浏览器和服务器之间一问一答：客户端发送请求，服务器返回响应。爬虫就是自动完成这件事。",content:{overview:"打开网页时，浏览器向服务器发送一个请求（Request），服务器处理后返回一个响应（Response）。爬虫的原理就在这个「一问一答」上：用程序代替浏览器自动发送请求、接收返回内容。",sections:[{heading:"请求里有什么",text:`HTTP 请求由请求方法、URL 和请求头等部分组成。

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
print("抓取完成，共", len(urls), "页")`,takeaways:["控制请求频率，两次之间加延时，别压垮服务器","遵守网站 `robots.txt` 的抓取约定","不抓取个人隐私数据，不绕过登录和付费墙","公开发布数据时注明来源"],tips:["`time.sleep(1)` 是最简单的礼貌做法，实际可根据网站承受力调整。","拿不准能不能抓时，优先看网站的服务条款和 `robots.txt`。"]}}]},Zg=[Jg,Xg],eh={id:"web_stage1",title:"Web 与 HTTP 基础",icon:"language",topics:[{id:"web_what",title:"什么是 Web",stage:"Web > Web 基础",summary:"Web 就是浏览器和服务器之间通过 HTTP 交换数据的系统，理解一次访问发生了什么。",content:{overview:"浏览器是客户端，服务器存着网页和数据，两者通过 HTTP 协议一问一答。先建立整体图景，后面写后端、调接口会更容易理解。",sections:[{heading:"客户端与服务器",text:`浏览器每次打开网页都要向服务器请求内容，服务器只负责把数据发回来。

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
print(f"请求 {method} {endpoint} → 返回该用户的 JSON 数据")`,takeaways:["API 是服务器开放给程序调用的接口，返回 JSON","REST 用 URL 表示资源（/users/1）","用 HTTP 方法表示操作：GET 查、POST 增、PUT 改、DELETE 删","看懂这套约定就能读懂大多数 API 文档"],tips:["实际调用 API 需要联网和 `requests` 库，在本机 Python 环境运行。","接口文档通常列出每个端点的 URL、方法、参数和返回示例。"]}}]},th={id:"web_stage2",title:"调用接口与数据",icon:"data_object",topics:[{id:"web_json_module",title:"json 编解码",stage:"Web > 处理 Web 数据",summary:"`json` 模块把 JSON 文本转成 Python 字典，也能把字典转回 JSON，是处理接口数据的必备工具。",content:{overview:"上一课知道 JSON 长什么样了，但 Python 不能直接用字符串。标准库 `json` 负责两件事：把 JSON 文本解析成 Python 字典（`loads`），把 Python 字典转成 JSON 文本（`dumps`）。处理 Web 数据几乎离不开它。",sections:[{heading:"解析 JSON：json.loads",text:"`json.loads` 把 JSON 文本解析为 Python 字典或列表，`json.dumps` 把 Python 对象编码为 JSON 文本。\n\n`json.loads(字符串)` 返回字典或列表，之后按普通容器的方式取值。",code:`import json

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
print("新笔记编号:", result["id"])`,takeaways:["GET 用于查询，POST 用于提交数据","POST 数据放在请求体，不在 URL 上","登录、发帖、下单都用 POST","`requests.post(url, json=字典)` 提交 JSON 数据"],tips:["密码、身份证等敏感信息绝不要放在 URL 参数里。","本机真实调用时，Content-Type 会自动设为 application/json。"]}},{id:"web_reference",title:"HTTP 速查表",stage:"Web > 处理 Web 数据 > 速查",kind:"reference",summary:"把 HTTP 方法、状态码、请求头和 JSON 操作整理成一张表，写 Web 代码时查阅。",content:{overview:"这一页是查阅手册，把 Web 基础里出现过的方法、状态码、请求头和 Python `json` 操作汇总成表，写代码忘了就来翻。",sections:[{text:"REST 常用 HTTP 方法：",callouts:[{variant:"tertiary",label:"小技巧",content:"PUT 是整体替换，PATCH 是部分更新；实际接口里 PATCH 比 PUT 更常见，注意区分。"}],table:{headers:["方法","操作","示例"],rows:[["GET","查询资源","GET /users 获取用户列表"],["POST","新建资源","POST /users 创建用户"],["PUT","更新资源","PUT /users/1 更新 1 号用户"],["DELETE","删除资源","DELETE /users/1 删除 1 号用户"]]}},{text:"常见状态码：",table:{headers:["状态码","含义"],rows:[["200","成功"],["301/302","重定向跳转"],["400","请求参数错误"],["403","无权限"],["404","资源不存在"],["500","服务器内部错误"],["503","服务暂不可用"]]}},{text:"Python `json` 模块常用操作：",callouts:[{variant:"tertiary",label:"小技巧",content:"`loads/dumps` 处理字符串，`load/dump` 处理文件对象；带 s 的版本多一步字符串转换。"}],table:{headers:["操作","写法","作用"],rows:[["解析 JSON","`json.loads(字符串)`","JSON 文本 → Python 字典"],["生成 JSON","`json.dumps(对象, ensure_ascii=False)`","字典 → JSON 文本"],["美化输出","`json.dumps(d, indent=2)`","带缩进的易读格式"],["请求解析","`resp.json()`","requests 响应直接转字典"]]}}]}}]},nh=[eh,th],sh={id:"auto_stage1",title:"文件与文件夹",icon:"folder",topics:[{id:"auto_what",title:"什么是自动化",stage:"自动化 > 文件与文件夹",summary:"自动化让程序完成重复、有规律的工作：批量改名、整理文件、定时汇总。",content:{overview:"下载文件夹里堆了几百张图，手动逐张改名耗时；每天下班前还要把日报汇总成一张表。这类重复、有规律的工作，可以写一次脚本交给电脑完成。",sections:[{heading:"自动化适合做什么",text:`自动化适合处理重复、规则明确、数量多的任务。脚本按固定流程批量处理文件和数据，不需要人工逐项操作。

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
print("总销量:", df["数量"].sum())`,takeaways:["`pd.concat([df1, df2])` 合并多张表","批量报表读取后先合并再 `groupby` 汇总","离线演示用 `StringIO` 模拟文件",'真实项目换成 `pd.read_csv("文件路径")`'],tips:["合并时 `ignore_index=True` 让行号重新连续。","文件很多时用 `glob` 找出所有 CSV 路径再循环读取。"]}}]},ih={id:"auto_stage2",title:"定时与任务自动化",icon:"schedule",topics:[{id:"auto_datetime",title:"时间计算与定时",stage:"自动化 > 定时任务",summary:"`datetime` 获取当前时间，`timedelta` 做时间推算，是定时脚本的基础。",content:{overview:"自动化脚本经常要和时间打交道：今天日期是多少、七天后是几号、程序运行了多久。标准库 `datetime` 提供日期时间的表示和计算，是定时任务的基础。",sections:[{heading:"获取当前日期",text:"`datetime` 可以获取当前日期，也能通过 `timedelta` 推算未来或过去的日期。\n\n`datetime.date.today()` 拿到今天的日期；`datetime.datetime.now()` 拿到日期加时间。注意：真实运行时的当前时间取决于系统，示例里为了输出确定，直接用固定日期演示。",code:`from datetime import date, timedelta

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
print(df.groupby("商品")["数量"].sum())`,takeaways:["完整自动化脚本：读取 → 统计 → 输出","可把示例改成读取自己的 CSV 文件","`groupby` 按维度汇总，再打印或保存","配 `logging` 记录运行过程，便于排查"],tips:["替换数据源和统计维度后，即可得到可用的自动化报表脚本。","先在小数据上跑通，再接到真实文件上。"]}},{id:"auto_reference",title:"自动化常用操作速查",stage:"自动化 > 定时任务 > 速查",kind:"reference",summary:"把 `pathlib`、文件读写、`shutil`、`datetime`、`logging` 的常用操作列成表备查。",content:{overview:"这一页是查阅手册，把自动化系列用到的模块和常用操作整理成表，写脚本时忘了语法直接来查。",sections:[{text:"路径与文件遍历：",table:{headers:["操作","写法","作用"],rows:[["拼接路径",'`Path("a")` / "b.txt"',"用 / 拼接路径，自动适配系统"],["文件名","`p.name` / `p.stem` / `p.suffix`","完整名 / 不含后缀 / 扩展名"],["父目录","`p.parent`","所在文件夹"],["遍历目录",'`Path("dir").iterdir()`',"列出文件夹下每一项"],["按后缀筛选",'`p.glob("*.txt")`',"找出所有 txt 文件"]]}},{text:"文件读写与系统操作：",table:{headers:["操作","写法","作用"],rows:[["写文件",'`open(f, "w", encoding="utf-8")`',"覆盖写入文本"],["读文件",'`open(f, "r", encoding="utf-8")`',"读取文本"],["追加",'`open(f, "a", encoding="utf-8")`',"在末尾追加"],["复制文件","`shutil.copy(源, 目标)`","复制单个文件"],["移动文件","`shutil.move(源, 目标)`","移动或重命名"],["打包",'`shutil.make_archive(名, "zip", 目录)`',"目录打成 zip"]]}},{text:"时间与日志：",table:{headers:["操作","写法","作用"],rows:[["今天日期","`date.today()`","获取当前日期"],["时间差","`timedelta(days=7)`","表示 7 天，可加减"],["格式化",'`d.strftime("%Y-%m-%d")`',"日期转字符串"],["记日志",'`logging.info("...")`',"记录普通信息"],["日志配置","`logging.basicConfig(level=...)`","设置输出级别与格式"]]}}]}}]},oh=[sh,ih],ah=Ug,rh=[{id:"python",title:"Python教程",icon:"code",summary:"Python 从零到进阶：语法、容器、控制流、函数与对象、标准库、数据可视化。",stages:ah},{id:"reference",title:"Python 参考手册",icon:"menu_book",summary:"写法速查：关键字、内建函数与异常、容器方法、标准库 API、命令行工具，按用途分类随查随用。",stages:Vg},{id:"database",title:"数据库",icon:"database",summary:"SQL 基础、常见数据库与 Python 连接方式。",stages:Yg},{id:"scraping",title:"爬虫和数据分析",icon:"travel_explore",summary:"网络请求、网页解析、数据清洗与可视化分析。",stages:Zg},{id:"web",title:"Web",icon:"language",summary:"HTTP 基础、接口与前后端协作。",stages:nh},{id:"automation",title:"自动化",icon:"smart_toy",summary:"用脚本处理重复工作：文件、表格、定时任务。",stages:oh}];let Xo=null,gr=-1;function Js(){const e=Ai.value;return(!Xo||gr!==e)&&(Xo=[...rh,...zc()],gr=e),Xo}function Us(e){if(e)return Js().find(t=>t.id===e)}function go(e){return Js().find(t=>t.stages.some(n=>{var i,o;return((i=n.topics)==null?void 0:i.some(l=>l.id===e))||((o=n.subcategories)==null?void 0:o.some(l=>l.topics.some(c=>c.id===e)))}))}const lh=[{topicId:"p1_syntax",questions:[{id:"p1_syntax_q1",type:"choice",question:"Python 中靠什么表示代码块的层级关系？",options:["花括号 {}","缩进","分号 ;","中括号 []"],answerIndex:1,explanation:"Python 用缩进表示代码块，同一层级的代码缩进必须一致。"},{id:"p1_syntax_q2",type:"choice",question:"下面哪一行是合法的 Python 注释？",options:["// 这是注释","# 这是注释","<!-- 这是注释 -->","/* 这是注释 */"],answerIndex:1,explanation:"Python 用 # 开头写注释，这一行的内容不会被执行。"},{id:"p1_syntax_q3",type:"multi",question:"下面哪些是合法的 Python 变量名？（多选，少选或多选都算错）",options:["name","2name","my_var","class"],answerIndexes:[0,2],explanation:"变量名不能以数字开头（2name 不合法），也不能用关键字（class 不合法）。"},{id:"p1_syntax_q4",type:"blank",question:"补全：给变量 x 赋值 1 的写法是 ____ = 1；把它打印出来要用 ____(x)。",blanks:[["x"],["print"]],explanation:"赋值用 变量名 = 值；打印用内置函数 print()。"},{id:"p1_syntax_q5",type:"order",question:"把下面三行按「定义函数并调用」的正确顺序排列。",items:['    print("hi")',"greet()","def greet():"],correctOrder:[2,0,1],explanation:"先 def 定义函数，再写函数体（缩进），最后调用。"},{id:"p1_syntax_q6",type:"code",question:"用 print() 输出两行文本：第一行 Python，第二行 真好学。",starterCode:"# 任务：输出两行文本，第一行 Python，第二行 真好学",expectedOutput:`Python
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
# 提示：import matplotlib 后先 matplotlib.use("Agg")，再导入 pyplot`,expectedOutput:"绘图完成"}]}],dh=[{topicId:"db_what",questions:[{id:"db_what_q1",type:"choice",question:"和 Python 字典相比，数据库最主要的优势是？",options:["语法更简单","数据长期保存且能按条件快速查找","不需要写代码","只能存数字"],answerIndex:1,explanation:"字典里的数据一关程序就消失；数据库能把数据存到硬盘，并支持索引快速查询。"},{id:"db_what_q2",type:"choice",question:"关系型数据库里，一行记录通常对应？",options:["一个字段","一条完整的数据（如一个同学）","一张表","一个程序"],answerIndex:1,explanation:"表中每一行是一条记录，每一列是一个字段（如姓名、年龄）。"},{id:"db_what_q3",type:"code",question:"给定书目列表，用列表推导式挑出价格大于等于 40 元的书名并逐行打印。",starterCode:`# 任务：打印价格 >= 40 的书名，每行一个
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
乙 150.0`},{id:"db_transaction_q4",type:"order",question:"把下面「使用 SQLite 连接」的完整生命周期排正确。",items:["用 sqlite3.connect 连接数据库","用 cursor.execute 执行 SQL 语句","一切正常时调用 commit() 提交","用完后调用 close() 关闭连接"],correctOrder:[0,1,2,3],explanation:"先连接，再执行 SQL，正常就 commit，最后 close 关闭；出错时改用 rollback。"}]}],uh=[{topicId:"sp_what",questions:[{id:"sp_what_q1",type:"choice",question:"在数据分析流程里，爬虫的主要作用是？",options:["画图表","自动从网页收集数据","设计网页布局","编译程序"],answerIndex:1,explanation:"爬虫负责获取数据，pandas 负责清洗和统计，matplotlib 负责画图。"},{id:"sp_what_q2",type:"choice",question:"pandas 中一整张表叫什么？",options:["Series","DataFrame","List","Dict"],answerIndex:1,explanation:"DataFrame 是二维表格；Series 只是其中一列。"},{id:"sp_what_q3",type:"code",question:"用 pandas 建一张水果价格表（苹果 5.5、香蕉 3.0、橙子 4.2），打印平均价格。",starterCode:`# 任务：建表后打印 价格 列的平均值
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
抓取完成，共 3 页`}]}],ch=[{topicId:"web_what",questions:[{id:"web_what_q1",type:"choice",question:"在 Web 架构中，浏览器属于？",options:["客户端","服务器","数据库","路由器"],answerIndex:0,explanation:"浏览器是客户端，负责发请求和渲染；远方服务器存数据、回响应。"},{id:"web_what_q2",type:"choice",question:"客户端和服务器之间通过什么协议通信？",options:["FTP","HTTP","SMTP","SSH"],answerIndex:1,explanation:"Web 基于 HTTP（超文本传输协议）交换数据。"},{id:"web_what_q3",type:"code",question:'模拟一次请求响应：请求 "GET /users/profile"，响应 "200 OK, 用户资料数据"，分两行打印。',starterCode:"# 任务：打印客户端发送与服务器返回两行",expectedOutput:`客户端发送: GET /users/profile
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
新笔记编号: 101`},{id:"web_post_q4",type:"multi",question:"关于 GET 和 POST 的区别，下面哪些说法正确？（多选）",options:["GET 的参数放在 URL 里","POST 的数据放在请求体里","提交密码应该用 POST，不要放 URL","GET 和 POST 完全一样，随便用"],answerIndexes:[0,1,2],explanation:"GET 参数在 URL、POST 数据在请求体；敏感信息（如密码）不能暴露在 URL。"}]}],ph=[{topicId:"auto_what",questions:[{id:"auto_what_q1",type:"choice",question:"下面哪项最适合用自动化脚本完成？",options:["写一篇作文","给 200 个文件按规则批量改名","画一幅画","和朋友聊天"],answerIndex:1,explanation:"重复、有规律、数量大的工作最适合自动化。"},{id:"auto_what_q2",type:"multi",question:"自动化常见的应用场景包括？（多选）",options:["批量重命名和整理文件","汇总多个 CSV 报表","定时备份文件夹","手动逐字输入文档"],answerIndexes:[0,1,2],explanation:"前三项都是重复规律的任务；手动输入不在其列。"},{id:"auto_what_q3",type:"code",question:'给定文件列表 ["照片.jpg","报告.pdf","笔记.txt"]，用 enumerate 从 1 开始加两位序号，逐行打印。',starterCode:`# 任务：输出 01_照片.jpg 这种格式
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
from io import StringIO`,expectedOutput:{mode:"regex",pattern:"本\\s+14\\s*笔\\s+17",flags:"s"}}]}],hr=new Map;function mh(e){const t=hr.get(e.id);if(t)return[...t];const n=e.items.map((i,o)=>o);for(let i=0;i<8;i++){for(let o=n.length-1;o>0;o--){const l=Math.floor(Math.random()*(o+1));[n[o],n[l]]=[n[l],n[o]]}if(n.some((o,l)=>o!==e.correctOrder[l]))break}return hr.set(e.id,n),[...n]}const kl="python_you_quiz_answers";let ps=null;function xa(){if(ps)return ps;try{const e=localStorage.getItem(kl);if(e){const t=JSON.parse(e);if(t&&typeof t=="object")return ps=t,ps}}catch{}return ps={},ps}function Tl(e){ps=e;try{localStorage.setItem(kl,JSON.stringify(e))}catch{}}function fh(e){return{...xa()[e]||{}}}function gh(e,t,n){const i=xa();i[e]||(i[e]={}),i[e][t]=n,Tl(i)}function hh(e){const t=xa();t[e]&&(delete t[e],Tl(t))}const El="python_you_quiz_results";let ms=null;function Oi(){if(ms)return ms;try{const e=localStorage.getItem(El);if(e){const t=JSON.parse(e);if(t&&typeof t=="object")return ms=t,ms}}catch{}return ms={},ms}function wa(e){ms=e;try{localStorage.setItem(El,JSON.stringify(e))}catch{}}function Il(e,t,n){const i=Oi();i[e]||(i[e]={}),i[e][t]=n,wa(i)}function fs(e,t){var i;return((i=Oi()[e])==null?void 0:i[t])??null}function vh(e,t){var i;const n=Oi();(i=n[e])!=null&&i[t]&&(delete n[e][t],Object.keys(n[e]).length===0&&delete n[e],wa(n))}function Ss(e){const t=Kn(e);if(!t)return{correct:0,total:0,answered:0};const i=Oi()[e]||{};let o=0,l=0;for(const c of t.questions){const p=i[c.id];p&&(l++,p==="pass"&&o++)}return{correct:o,total:t.questions.length,answered:l}}let wi=null,vr=-1;const yh=()=>{const e=Ai.value;if(!wi||e!==vr){wi=new Map;for(const t of xh)wi.set(t.topicId,t);for(const t of Nc())wi.set(t.topicId,t);vr=e}return wi};function Kn(e){return yh().get(e)||null}function bh(e,t){if(t===void 0)return!1;switch(e.type){case"choice":return t===e.answerIndex;case"multi":{if(!Array.isArray(t))return!1;const n=[...t].sort((o,l)=>o-l),i=[...e.answerIndexes].sort((o,l)=>o-l);return n.length===i.length&&n.every((o,l)=>o===i[l])}case"blank":{if(!Array.isArray(t))return!1;const n=t;return n.length!==e.blanks.length?!1:e.blanks.every((i,o)=>{const l=String(n[o]??"").trim().toLowerCase();return l.length>0&&i.some(c=>c.trim().toLowerCase()===l)})}case"order":{if(!Array.isArray(t))return!1;const n=t;return n.length===e.correctOrder.length&&n.every((i,o)=>i===e.correctOrder[o])}default:return!1}}function Sl(e){const t=Ss(e);return t.total>0&&t.correct===t.total}const yr="python_you_completed_topics";function _h(e){try{const t=localStorage.getItem(yr);let n=[];if(t){const i=JSON.parse(t);Array.isArray(i)&&(n=i)}n.includes(e)||(n.push(e),localStorage.setItem(yr,JSON.stringify(n)))}catch{}}function ca(e){return Sl(e)?(_h(e),!0):!1}const xh=[...lh,...dh,...uh,...ch,...ph],wh=e=>e.includes("方法")?"method":e.includes("函数")?"function":e.includes("关键字")?"keyword":e.includes("异常")?"exception":e.includes("模块")?"module":e.includes("命令")||e.includes("子命令")||e.includes("开关")?"command":"api",Ii=e=>e.replace(/`/g,"").trim(),kh=/^[\w.[\](){}'"<>=+\-*/%:,!?|&^~@ ]{1,42}$/,Th=e=>kh.test(e)&&/[A-Za-z_]/.test(e)&&!/[一-鿿]/.test(e),Eh=/^[A-Za-z_][\w.]*$/,Ih=e=>{const t=e.split(",").map(n=>n.trim()).filter(Boolean);return t.length<2?[]:t.every(n=>Eh.test(n))?t:[]},br=e=>Ii(e).replace(/\s+/g," ").trim(),Sh=()=>{const e=[],t=[],n=[],i=new Set,o=(l,c,p,f,y,E)=>{const D=f.topicId+"|"+l.toLowerCase();i.has(D)||(i.add(D),e.push({name:l,kind:c,detail:p,topicId:f.topicId,topicTitle:f.title,seriesTitle:f.seriesTitle,sectionIndex:y,rowIndex:E}))};for(const l of Js())for(const c of l.stages){const p=[...c.topics||[]];for(const f of c.subcategories||[])p.push(...f.topics);for(const f of p){const y={topicId:f.id,title:f.title,summary:f.summary,seriesTitle:l.title,stageTitle:c.title};t.push(y);const E=br([f.content.overview||"",...f.content.tips||[],...f.content.takeaways||[]].join(`
`));E&&n.push({topicId:y.topicId,topicTitle:y.title,seriesTitle:y.seriesTitle,stageTitle:y.stageTitle,heading:"",text:E}),f.content.sections.forEach((D,A)=>{const v=[],H=D.table;H&&v.push(...H.headers,...H.rows.flat());const J=br([D.heading||"",D.text||"",D.notes||"",...(D.callouts||[]).flatMap(I=>[I.label||"",I.content]),...v,D.code||""].join(`
`));if(J&&n.push({topicId:y.topicId,topicTitle:y.title,seriesTitle:y.seriesTitle,stageTitle:y.stageTitle,sectionIndex:A,heading:Ii(D.heading||""),text:J}),!H||H.rows.length===0)return;const ee=wh(H.headers[0]||"");H.rows.forEach((I,C)=>{const w=Ii(I[0]||""),T=Ii(I[I.length-1]||"");if(Th(w)){o(w,ee,T,y,A,C);return}const de=Ih(Ii(I[1]||""));for(const X of de)o(X,ee,T,y,A,C)})})}}return{apis:e,topics:t,sections:n}};let Zo=null,_r=-1;const Ch=()=>{const e=Ai.value;return(!Zo||_r!==e)&&(Zo=Sh(),_r=e),Zo},Ph=(e,t)=>{const n=e.toLowerCase();return n===t?0:n.startsWith(t)?1:n.includes(t)?2:-1},$h=(e,t,n=46)=>{const i=e.toLowerCase().indexOf(t);if(i<0)return e.slice(0,n*2);const o=Math.max(0,i-n),l=Math.min(e.length,i+t.length+n);return`${o>0?"…":""}${e.slice(o,l)}${l<e.length?"…":""}`},qh=(e,t=80)=>{const n=e.trim(),i=n.toLowerCase();if(!i)return{topics:[],apis:[],sections:[],total:0};const o=Ch(),l=o.apis.map(f=>({e:f,score:Ph(f.name,i)})).filter(f=>f.score>=0).sort((f,y)=>f.score-y.score||f.e.name.length-y.e.name.length).slice(0,t).map(f=>f.e),c=o.topics.map(f=>{const y=f.title.toLowerCase();let E=y.includes(i)?y.startsWith(i)?0:1:-1;return E<0&&f.summary.toLowerCase().includes(i)&&(E=2),E<0&&(f.seriesTitle.toLowerCase().includes(i)||f.stageTitle.toLowerCase().includes(i))&&(E=3),{t:f,score:E}}).filter(f=>f.score>=0).sort((f,y)=>f.score-y.score||f.t.title.length-y.t.title.length).slice(0,t).map(f=>f.t),p=o.sections.map(f=>{const y=!!f.heading&&f.heading.toLowerCase().includes(i),E=f.text.toLowerCase().includes(i);if(!y&&!E)return null;const D=y?0:f.sectionIndex===void 0?3:1;return{entry:f,score:D,snippet:$h(f.heading?`${f.heading} · ${f.text}`:f.text,i)}}).filter(f=>!!f).sort((f,y)=>f.score-y.score||f.entry.text.length-y.entry.text.length).slice(0,t).map(({entry:f,snippet:y})=>({topicId:f.topicId,topicTitle:f.topicTitle,seriesTitle:f.seriesTitle,stageTitle:f.stageTitle,sectionIndex:f.sectionIndex,heading:f.heading,snippet:y,term:n}));return{topics:c,apis:l,sections:p,total:l.length+c.length+p.length}},Rh=ct({__name:"TutorialFormattedText",props:{text:{default:""},tag:{default:"span"},variant:{default:"surface"}},setup(e){const t=e,n=M(()=>{if(!t.text)return[];const o=t.text.replace(/```[a-z]*\n?/gi,"").replace(/```/g,"").split("`"),l=[];for(let c=0;c<o.length;c++){const p=o[c];p&&(c%2===1?l.push({type:"code",content:p}):l.push({type:"text",content:p}))}return l});return(i,o)=>(m(),tt(Id(e.tag),{class:"formatted-tutorial-text"},{default:pn(()=>[(m(!0),h(ve,null,Ae(n.value,(l,c)=>(m(),h(ve,{key:c},[l.type==="code"?(m(),h("code",{key:0,class:$e(["inline-code-badge",`code-${e.variant}`])},u(l.content),3)):(m(),h(ve,{key:1},[be(u(l.content),1)],64))],64))),128))]),_:1}))}}),ht=pt(Rh,[["__scopeId","data-v-313959b0"]]),Lh={class:"tutor-search"},Ah={key:0,class:"search-empty"},Oh={key:0,class:"result-group"},zh={class:"group-title"},Nh=["onClick"],Dh={class:"row-main"},Mh={class:"kind-chip chip-section"},Fh={class:"row-name is-topic"},Wh={class:"row-snippet"},Uh={key:0},jh={class:"row-where"},Bh={key:1,class:"result-group"},Gh={class:"group-title"},Hh=["onClick"],Vh={class:"row-main"},Qh={class:"kind-chip"},Kh={class:"row-name"},Yh={class:"row-detail"},Jh={class:"row-where"},Xh={key:2,class:"result-group"},Zh={class:"group-title"},ev=["onClick"],tv={class:"row-main"},nv={class:"row-name is-topic"},sv={class:"row-detail"},iv={class:"row-where"},ov=ct({__name:"TutorSearchResults",props:{query:{}},emits:["open-topic","close"],setup(e,{emit:t}){const n=e,i=t,{t:o,tf:l}=xt(),c=M(()=>qh(n.query)),p={function:"searchKindFunction",method:"searchKindMethod",module:"searchKindModule",keyword:"searchKindKeyword",exception:"searchKindException",command:"searchKindCommand",api:"searchKindApi"},f=T=>o(p[T]),y=T=>T.replace(/`/g,""),E=T=>`s|${T.topicId}|${T.sectionIndex??"article"}|${T.heading}`,D=T=>`a|${T.topicId}|${T.name}`,A=T=>`t|${T.topicId}`,v=M(()=>[...c.value.sections.map(T=>({topicId:T.topicId,sectionIndex:T.sectionIndex,term:T.term})),...c.value.apis.map(T=>({topicId:T.topicId,sectionIndex:T.sectionIndex,rowIndex:T.rowIndex})),...c.value.topics.map(T=>({topicId:T.topicId}))]),H=P(-1),J=M(()=>{const T=H.value;if(T<0)return"";const de=c.value.sections;if(T<de.length)return E(de[T]);const X=T-de.length;if(X<c.value.apis.length)return D(c.value.apis[X]);const me=X-c.value.apis.length;return c.value.topics[me]?A(c.value.topics[me]):""}),ee=T=>{const de=v.value[T];de&&i("open-topic",de)},I=T=>{if(T.key==="Escape"){T.preventDefault(),i("close");return}const de=v.value.length;de!==0&&(T.key==="ArrowDown"?(T.preventDefault(),H.value=(H.value+1)%de,C()):T.key==="ArrowUp"?(T.preventDefault(),H.value=H.value<=0?de-1:H.value-1,C()):T.key==="Enter"&&(T.preventDefault(),ee(H.value<0?0:H.value)))},C=async()=>{await at();const T=document.querySelector(".result-row.is-keyboard-active");T==null||T.scrollIntoView({block:"nearest"})};Re(()=>n.query,()=>{H.value=-1}),jt(()=>window.addEventListener("keydown",I,!0)),gn(()=>window.removeEventListener("keydown",I,!0));const w=(T,de)=>{const X=de.trim().toLowerCase();if(!X)return[{text:T,hit:!1}];const me=T.toLowerCase(),ce=[];let oe=0,te=me.indexOf(X);for(;te>=0;)te>oe&&ce.push({text:T.slice(oe,te),hit:!1}),ce.push({text:T.slice(te,te+X.length),hit:!0}),oe=te+X.length,te=me.indexOf(X,oe);return oe<T.length&&ce.push({text:T.slice(oe),hit:!1}),ce};return(T,de)=>(m(),h("div",Lh,[c.value.total===0?(m(),h("div",Ah,[de[0]||(de[0]=s("span",{class:"material-symbols-rounded empty-icon"},"search_off",-1)),s("p",null,u(r(o)("searchNoResult")),1)])):(m(),h(ve,{key:1},[c.value.sections.length?(m(),h("div",Oh,[s("div",zh,u(r(l)("searchGroupSection",{count:c.value.sections.length})),1),(m(!0),h(ve,null,Ae(c.value.sections,X=>(m(),h("button",{key:E(X),type:"button",class:$e(["result-row",{"is-keyboard-active":J.value===E(X)}]),onClick:me=>i("open-topic",{topicId:X.topicId,sectionIndex:X.sectionIndex,term:X.term})},[s("span",Dh,[s("span",Mh,u(r(o)("searchKindSection")),1),s("span",Fh,[Fe(ht,{text:X.heading||y(X.topicTitle)},null,8,["text"])])]),s("span",Wh,[(m(!0),h(ve,null,Ae(w(X.snippet,X.term),(me,ce)=>(m(),h(ve,{key:ce},[me.hit?(m(),h("mark",Uh,u(me.text),1)):(m(),h(ve,{key:1},[be(u(me.text),1)],64))],64))),128))]),s("span",jh,u(X.seriesTitle)+" · "+u(y(X.topicTitle)),1)],10,Nh))),128))])):B("",!0),c.value.apis.length?(m(),h("div",Bh,[s("div",Gh,u(r(l)("searchGroupApi",{count:c.value.apis.length})),1),(m(!0),h(ve,null,Ae(c.value.apis,X=>(m(),h("button",{key:X.topicId+"|"+X.name,type:"button",class:$e(["result-row",{"is-keyboard-active":J.value===D(X)}]),onClick:me=>i("open-topic",{topicId:X.topicId,sectionIndex:X.sectionIndex,rowIndex:X.rowIndex})},[s("span",Vh,[s("span",Qh,u(f(X.kind)),1),s("span",Kh,u(X.name),1)]),s("span",Yh,u(X.detail),1),s("span",Jh,u(X.seriesTitle)+" · "+u(y(X.topicTitle)),1)],10,Hh))),128))])):B("",!0),c.value.topics.length?(m(),h("div",Xh,[s("div",Zh,u(r(l)("searchGroupTopic",{count:c.value.topics.length})),1),(m(!0),h(ve,null,Ae(c.value.topics,X=>(m(),h("button",{key:X.topicId,type:"button",class:$e(["result-row",{"is-keyboard-active":J.value===A(X)}]),onClick:me=>i("open-topic",{topicId:X.topicId})},[s("span",tv,[s("span",nv,[Fe(ht,{text:X.title},null,8,["text"])])]),s("span",sv,[Fe(ht,{text:X.summary},null,8,["text"])]),s("span",iv,u(X.seriesTitle)+" · "+u(y(X.stageTitle)),1)],10,ev))),128))])):B("",!0)],64))]))}}),Cl=pt(ov,[["__scopeId","data-v-03ed2e78"]]),av=["title"],rv={class:"material-symbols-rounded-fill"},lv={key:0,class:"tree-content"},dv={class:"tree-header"},uv=["value"],cv=["value","selected"],pv={class:"search-box"},mv=["placeholder"],fv={key:0,variant:"connected",size:"small",class:"view-switch density-2"},gv=["selected"],hv=["selected","disabled"],vv={key:1,class:"tree-action-list"},yv=["open","onOpening","onClosing"],bv={class:"stage-title-text"},_v={slot:"items",class:"topic-items"},xv=["disabled","onClick"],wv={class:"topic-title-text"},kv={key:0,class:"material-symbols-rounded chip-icon"},Tv=["open","onOpening","onClosing"],Ev={class:"stage-title-text"},Iv={slot:"items",class:"topic-items"},Sv=["onClick"],Cv={class:"topic-title-text"},Pv={key:0,slot:"trailing",class:"topic-trailing"},$v={key:0,class:"material-symbols-rounded completed-check"},qv=["title","aria-label","onClick"],Rv=["open","onOpening","onClosing"],Lv={class:"subcat-title-text"},Av={slot:"items",class:"topic-items"},Ov=["onClick"],zv={class:"topic-title-text"},Nv={key:0,slot:"trailing",class:"topic-trailing"},Dv={key:0,class:"material-symbols-rounded completed-check"},Mv=["title","aria-label","onClick"],Fv={class:"material-symbols-rounded"},Wv={key:1,class:"progress-summary"},Uv=["title"],jv=["title"],Bv=["title"],Gv=["title"],Hv=ct({__name:"TutorialTree",props:{activeTopicId:{},collapsed:{type:Boolean},completedTopics:{},quizStats:{},stages:{},seriesId:{},mode:{},mobile:{type:Boolean}},emits:["select-topic","open-topic","open-quiz","open-quiz-directory","select-series","toggle-collapse","back-to-tutorial"],setup(e,{emit:t}){const{t:n,tf:i}=xt(),o=P(null);nl(o,"--tree-scrollbar-width");const l=e,c=t,p=M(()=>l.mode==="quiz"),f=V=>{var j;const se=(j=l.quizStats)==null?void 0:j[V];return!!se&&se.total>0&&se.correct===se.total},y=M(()=>l.stages||[]),E=M(()=>Js().filter(V=>V.stages.length>0)),D=V=>{const se=V.target.value;!se||se===l.seriesId||c("select-series",se)},A=M(()=>{var se,j;const V=[];for(const U of y.value)(se=U.topics)==null||se.forEach(re=>V.push(re.id)),(j=U.subcategories)==null||j.forEach(re=>{var Ce;return(Ce=re.topics)==null?void 0:Ce.forEach(Oe=>V.push(Oe.id))});return V}),v=M(()=>A.value.filter(V=>{var se;return(se=l.completedTopics)==null?void 0:se.has(V)}).length),H=M(()=>{const V=Object.values(l.quizStats||{}).filter(j=>j.total>0);if(V.length===0)return null;const se=V.reduce((j,U)=>j+U.correct/U.total,0);return Math.round(se/V.length*100)}),J=V=>(l.quizStats,Ss(V)),ee=M(()=>y.value.map(V=>{var U;const se=re=>(re||[]).filter(Ce=>Ce.kind!=="reference"),j=se(V.topics);return(U=V.subcategories)==null||U.forEach(re=>j.push(...se(re.topics))),{stage:V,rows:j}}).filter(V=>V.rows.length>0)),I=M(()=>ee.value.reduce((V,{rows:se})=>V+se.filter(j=>{const U=J(j.id);return U.total>0&&U.correct===U.total}).length,0)),C=M(()=>ee.value.reduce((V,{rows:se})=>V+se.length,0)),w=M(()=>{const V=new Set;for(const se of y.value){for(const j of se.topics||[])Kn(j.id)&&V.add(j.id);for(const j of se.subcategories||[])for(const U of j.topics)Kn(U.id)&&V.add(U.id)}return V}),T=M(()=>w.value.size>0),de=V=>{V==="quiz"&&qe.value||(V==="article"&&p.value?c("back-to-tutorial"):V==="quiz"&&!p.value&&c("open-quiz-directory"))},X=V=>{const se=V.target,j=se.dataset.view;if(j){if(!se.selected){se.selected=j==="quiz"?p.value:!p.value;return}de(j)}},me=M(()=>y.value.some(V=>ue(V).some(se=>se.kind!=="reference"))),ce=V=>{J(V).total!==0&&c("open-quiz",V)},oe=P(""),te=P(null);jt(()=>{at(()=>{var V;return(V=te.value)==null?void 0:V.focus()})});const qe=M(()=>oe.value.trim().length>0),Ke=V=>{oe.value="",c("open-topic",V)},Me=P({}),We=P({}),ue=V=>{const se=[...V.topics||[]];for(const j of V.subcategories||[])se.push(...j.topics);return se},pe=V=>{const se=y.value.findIndex(U=>U.id===V);if(se<0)return!1;if(se<2)return!0;const j=ue(y.value[se]);return j.length>0&&j.every(U=>U.kind==="reference")},ge=V=>{if(oe.value)return!0;const se=Me.value[V];return se===void 0?pe(V):!se},G=V=>!!oe.value||!We.value[V],Q=V=>{qe.value||ge(V)||(Me.value[V]=!1)},Z=V=>{qe.value||ge(V)&&(Me.value[V]=!0)},N=V=>{qe.value||G(V)||(We.value[V]=!1)},ie=V=>{qe.value||G(V)&&(We.value[V]=!0)},ne=()=>{var V,se;if(l.activeTopicId){for(const j of y.value)if((V=j.topics)!=null&&V.some(U=>U.id===l.activeTopicId)&&(Me.value[j.id]=!1),j.subcategories)for(const U of j.subcategories)(se=U.topics)!=null&&se.some(re=>re.id===l.activeTopicId)&&(Me.value[j.id]=!1,We.value[U.id]=!1);at(()=>{setTimeout(()=>{const j=o.value,U=j==null?void 0:j.querySelector(".topic-item.is-active");if(!U||!j)return;const re=U.getBoundingClientRect().top-j.getBoundingClientRect().top;j.scrollTo({top:j.scrollTop+re-(j.clientHeight-U.clientHeight)/2,behavior:"smooth"})},80)})}};Re(()=>l.activeTopicId,V=>{V&&ne()},{immediate:!0}),Re(()=>l.collapsed,V=>{V||ne()});const Y=M(()=>{if(!oe.value.trim())return y.value;const V=oe.value.toLowerCase().trim();return y.value.map(se=>{let j=[];se.topics&&(j=se.topics.filter(Ce=>Ce.title.toLowerCase().includes(V)||Ce.summary.toLowerCase().includes(V)));let U=[];se.subcategories&&(U=se.subcategories.map(Ce=>({...Ce,topics:Ce.topics.filter(Oe=>Oe.title.toLowerCase().includes(V)||Oe.summary.toLowerCase().includes(V))})).filter(Ce=>Ce.topics.length>0||Ce.title.toLowerCase().includes(V)));const re=se.title.toLowerCase().includes(V);return re||j.length>0||U.length>0?{...se,topics:re?se.topics:j,subcategories:re?se.subcategories:U}:null}).filter(Boolean)});return(V,se)=>(m(),h("div",{class:$e(["tutorial-tree-container",{"is-collapsed":e.collapsed}])},[s("div",{class:"tree-collapse-toggle",title:e.collapsed?r(n)("tutorialExpandCatalog"):r(n)("tutorialCollapseCatalog")},[s("m3e-icon-button",{size:"extra-small",onClick:se[0]||(se[0]=j=>c("toggle-collapse")),width:"narrow"},[s("span",rv,u(e.collapsed?"chevron_right":"chevron_left"),1)])],8,av),e.collapsed?B("",!0):(m(),h("div",lv,[s("div",dv,[be(u(r(n)("tutorUrl"))+" ",1),s("m3e-select",{class:"series-select density-3",value:e.seriesId||"",onChange:D},[(m(!0),h(ve,null,Ae(E.value,j=>(m(),h("m3e-option",{key:j.id,value:j.id,selected:j.id===e.seriesId},u(j.title),9,cv))),128))],40,uv)]),s("div",pv,[s("m3e-search-bar",{class:"tree-search-bar",clearable:"",onClear:se[2]||(se[2]=j=>oe.value="")},[se[6]||(se[6]=s("span",{slot:"leading",class:"material-symbols-rounded"},"search",-1)),Ct(s("input",{ref_key:"searchInputRef",ref:te,slot:"input","onUpdate:modelValue":se[1]||(se[1]=j=>oe.value=j),placeholder:r(n)("tutorialSearchPlaceholder")},null,8,mv),[[tn,oe.value]])],32)]),T.value&&!e.mobile?(m(),h("m3e-button-group",fv,[s("m3e-button",{toggle:"",variant:"tonal",shape:"square",size:"small","data-view":"article",selected:!p.value,onChange:X},[se[7]||(se[7]=s("span",{class:"material-symbols-rounded",slot:"icon"},"article",-1)),be(" "+u(r(n)("viewArticles")),1)],40,gv),s("m3e-button",{toggle:"",variant:"tonal",shape:"square",size:"small","data-view":"quiz",selected:p.value,disabled:qe.value,onChange:X},[se[8]||(se[8]=s("span",{class:"material-symbols-rounded",slot:"icon"},"fact_check",-1)),be(" "+u(r(n)("quizShort")),1)],40,hv)])):B("",!0),s("div",{ref_key:"treeListRef",ref:o,class:"tree-nodes-scroll"},[oe.value.trim()?(m(),tt(Cl,{key:0,query:oe.value,onOpenTopic:Ke,onClose:se[3]||(se[3]=j=>oe.value="")},null,8,["query"])):(m(),h("m3e-action-list",vv,[p.value?(m(),h(ve,{key:0},[(m(!0),h(ve,null,Ae(ee.value,({stage:j,rows:U})=>(m(),h("m3e-expandable-list-item",{key:j.id,class:"stage-item",open:ge(j.id),onOpening:re=>Q(j.id),onClosing:re=>Z(j.id)},[se[10]||(se[10]=s("span",{slot:"leading",class:"material-symbols-rounded-fill"},"folder",-1)),s("span",bv,u(j.title),1),s("div",_v,[(m(!0),h(ve,null,Ae(U,re=>(m(),h("m3e-list-action",{key:re.id,class:$e(["topic-item",{"is-active":e.activeTopicId===re.id}]),disabled:J(re.id).total===0,onClick:Ce=>ce(re.id)},[se[9]||(se[9]=s("span",{slot:"leading",class:"material-symbols-rounded"},"fact_check",-1)),s("span",wv,u(re.title),1),s("span",{slot:"trailing",class:$e(["quiz-score-chip",{"chip-none":J(re.id).total===0,"chip-done":J(re.id).total>0&&J(re.id).correct===J(re.id).total}])},[J(re.id).total===0?(m(),h(ve,{key:0},[be(u(r(n)("scoreNone")),1)],64)):(m(),h(ve,{key:1},[J(re.id).correct===J(re.id).total?(m(),h("span",kv,"check_circle")):B("",!0),be(" "+u(J(re.id).correct)+"/"+u(J(re.id).total),1)],64))],2)],10,xv))),128))])],40,yv))),128)),ee.value.length===0?(m(),tt(fn,{key:0,icon:"search_off",text:r(n)("noTutorialMatch")},null,8,["text"])):B("",!0)],64)):(m(),h(ve,{key:1},[(m(!0),h(ve,null,Ae(Y.value,j=>(m(),h("m3e-expandable-list-item",{key:j.id,class:"stage-item",open:ge(j.id),onOpening:U=>Q(j.id),onClosing:U=>Z(j.id)},[se[12]||(se[12]=s("span",{slot:"leading",class:"material-symbols-rounded-fill"},"folder",-1)),s("span",Ev,u(j.title),1),s("div",Iv,[(m(!0),h(ve,null,Ae(j.topics,U=>{var re,Ce;return m(),h("m3e-list-action",{key:U.id,class:$e(["topic-item",{"is-active":e.activeTopicId===U.id}]),onClick:Oe=>c("select-topic",U.id)},[s("span",{slot:"leading",class:$e(e.activeTopicId===U.id?"material-symbols-rounded-fill":"material-symbols-rounded")},"article",2),s("span",Cv,u(U.title),1),(re=e.completedTopics)!=null&&re.has(U.id)||w.value.has(U.id)&&!e.mobile?(m(),h("div",Pv,[(Ce=e.completedTopics)!=null&&Ce.has(U.id)?(m(),h("span",$v,"check_circle")):B("",!0),w.value.has(U.id)&&!e.mobile?(m(),h("button",{key:1,type:"button",class:$e(["quiz-entry-btn",{"is-done":f(U.id)}]),title:f(U.id)?r(n)("quizDoneTitle"):r(n)("completeQuizTitle"),"aria-label":f(U.id)?r(n)("quizDoneTitle"):r(n)("completeQuizTitle"),onClick:et(Oe=>ce(U.id),["stop","prevent"]),onKeydown:se[4]||(se[4]=et(()=>{},["stop"]))},[s("span",{class:$e(f(U.id)?"material-symbols-rounded-fill":"material-symbols-rounded")},u(f(U.id)?"done_all":"quiz"),3)],42,qv)):B("",!0)])):B("",!0)],10,Sv)}),128)),(m(!0),h(ve,null,Ae(j.subcategories,U=>(m(),h("m3e-expandable-list-item",{key:U.id,class:"subcat-item",open:G(U.id),onOpening:re=>N(U.id),onClosing:re=>ie(U.id)},[se[11]||(se[11]=s("span",{slot:"leading",class:"material-symbols-rounded-fill"},"folder_special",-1)),s("span",Lv,u(U.title),1),s("div",Av,[(m(!0),h(ve,null,Ae(U.topics,re=>{var Ce,Oe;return m(),h("m3e-list-action",{key:re.id,class:$e(["topic-item",{"is-active":e.activeTopicId===re.id}]),onClick:it=>c("select-topic",re.id)},[s("span",{slot:"leading",class:$e(e.activeTopicId===re.id?"material-symbols-rounded-fill":"material-symbols-rounded")},"article",2),s("span",zv,u(re.title),1),(Ce=e.completedTopics)!=null&&Ce.has(re.id)||w.value.has(re.id)&&!e.mobile?(m(),h("div",Nv,[(Oe=e.completedTopics)!=null&&Oe.has(re.id)?(m(),h("span",Dv,"check_circle")):B("",!0),w.value.has(re.id)&&!e.mobile?(m(),h("button",{key:1,type:"button",class:$e(["quiz-entry-btn",{"is-done":f(re.id)}]),title:f(re.id)?r(n)("quizDoneTitle"):r(n)("completeQuizTitle"),"aria-label":f(re.id)?r(n)("quizDoneTitle"):r(n)("completeQuizTitle"),onClick:et(it=>ce(re.id),["stop","prevent"]),onKeydown:se[5]||(se[5]=et(()=>{},["stop"]))},[s("span",Fv,u(f(re.id)?"done_all":"quiz"),1)],42,Mv)):B("",!0)])):B("",!0)],10,Ov)}),128))])],40,Rv))),128))])],40,Tv))),128)),Y.value.length===0?(m(),tt(fn,{key:0,icon:"search_off",text:r(n)("noTutorialMatch")},null,8,["text"])):B("",!0)],64))]))],512),p.value||me.value||T.value?(m(),h("div",Wv,[p.value?(m(),h("span",{key:0,class:"progress-chip is-score",title:r(n)("progressQuizTooltip")},[se[13]||(se[13]=s("span",{class:"material-symbols-rounded"},"scoreboard",-1)),s("span",null,u(r(i)("progressQuizPassed",{done:I.value,total:C.value})),1)],8,Uv)):(m(),h(ve,{key:1},[me.value?(m(),h("span",{key:0,class:"progress-chip",title:r(n)("progressTopicsTooltip")},[se[14]||(se[14]=s("span",{class:"material-symbols-rounded"},"task_alt",-1)),s("span",null,u(r(i)("progressTopicsDone",{done:v.value,total:A.value.length})),1)],8,jv)):B("",!0),T.value&&!e.mobile?(m(),h("span",{key:1,class:$e(["progress-chip is-score",{"is-empty":H.value===null}]),title:r(n)("progressQuizTooltip")},[se[15]||(se[15]=s("span",{class:"material-symbols-rounded"},"scoreboard",-1)),s("span",null,u(H.value===null?r(n)("progressNoQuiz"):r(i)("progressQuizAverage",{score:H.value})),1)],10,Bv)):B("",!0)],64))])):B("",!0),s("m3e-fab",{class:"locate-fab",size:"small",title:r(n)("locateCurrentTopic"),onClick:ne},[...se[16]||(se[16]=[s("span",{class:"material-symbols-rounded"},"my_location",-1)])],8,Gv)]))],2))}}),Vv=pt(Hv,[["__scopeId","data-v-99f03552"]]),Qv={class:"content-wrapper"},Kv={class:"main-content"},Yv={key:0,class:"article-header"},Jv=["title"],Xv={class:"material-symbols-rounded"},Zv={class:"article-breadcrumb density-3"},ey={disabled:""},ty={key:1,class:"quiz-return-bar"},ny={class:"quiz-return-text"},sy={class:"meta-info-bar"},iy={class:"meta-item"},oy={class:"meta-item"},ay={class:"article-title","m3e-toc-ignore":""},ry={class:"article-summary"},ly={key:2,variant:"surface",class:"tutorial-callout overview-callout"},dy={key:3,class:"code-example-card"},uy={class:"card-header"},cy={class:"header-left"},py={class:"code-title"},my={class:"header-actions"},fy={class:"material-symbols-rounded"},gy=["title"],hy=["innerHTML"],vy=["id"],yy={key:0,class:"section-heading"},by={class:"section-text"},_y={key:1,class:"md3-table-wrapper"},xy={class:"md3-tutorial-table"},wy=["id"],ky={key:2,class:"code-example-card sub-card"},Ty={class:"card-header"},Ey={class:"code-title"},Iy={class:"header-actions"},Sy=["onClick"],Cy={class:"material-symbols-rounded"},Py=["onClick"],$y=["innerHTML"],qy={key:3,variant:"secondary",class:"tutorial-callout"},Ry=["variant"],Ly={slot:"icon",class:"material-symbols-rounded"},Ay={key:0,slot:"label"},Oy={key:4,variant:"surface",class:"tutorial-callout"},zy={slot:"label"},Ny={class:"callout-list"},Dy={key:5,variant:"primary",class:"tutorial-callout"},My={slot:"label"},Fy={class:"callout-list"},Wy={key:6,class:"completed-bar"},Uy=["selected"],jy={slot:"icon",class:"material-symbols-rounded"},By=["title"],Gy={class:"tutorial-nav-footer"},Hy={class:"nav-text-group"},Vy={class:"nav-direction"},Qy={class:"nav-title"},Ky={key:1,class:"nav-placeholder"},Yy={class:"nav-text-group right-align"},Jy={class:"nav-direction"},Xy={class:"nav-title"},Zy=["title"],eb=["title"],tb={key:0,class:"toc-sidebar"},nb={for:"tutorial-article","max-depth":"2",class:"toc-nav"},sb={slot:"overline"},ib={slot:"title"},ob={class:"toc-drawer"},ab={class:"toc-drawer-head"},rb={class:"toc-drawer-title"},lb=["title"],db={for:"tutorial-article","max-depth":"2",class:"toc-nav"},ub={slot:"overline"},cb={slot:"title"},pb=232,xr="tutorial-search",mb=ct({__name:"TutorialContent",props:{topic:{},isCompleted:{type:Boolean},stages:{},seriesTitle:{},codeTheme:{},searchTarget:{},returnToQuizTopicId:{},backMode:{default:"home"},showTocDrawer:{type:Boolean,default:!0},embedded:{type:Boolean,default:!1},mobile:{type:Boolean,default:!1}},emits:["select-topic","back","back-to-home","load-code-to-editor","toggle-completed","open-quiz","return-to-quiz","contextmenu-tutorial"],setup(e,{emit:t}){const n=e,i=M(()=>`theme-${n.codeTheme||"github-dark"}`),o=_=>{switch(_){case"primary":return"psychology";case"secondary":return"info";case"tertiary":return"lightbulb";case"error":return"warning"}},l=t,c=P(null),p=P(""),f=P(!1),{t:y}=xt(),E=M(()=>!!Kn(n.topic.id)),D=()=>l("toggle-completed"),A=()=>l("open-quiz"),v=()=>{n.backMode==="previous"?l("back"):l("back-to-home")},H=()=>{f.value=!0},J=()=>{f.value=!1},ee=P(!1),I=P(!1),C=650+pb,w=C-60;let T=null;const de=()=>{const _=c.value;if(!_)return;const W=_.clientWidth-64;I.value?W<w&&(I.value=!1):W>=C&&(I.value=!0)},X=_=>_.split(`
`).filter(W=>W.trim()).length,me=M(()=>{const _=n.topic.content;let W=(n.topic.summary||"").length+(_.overview||"").length,le=0,Pe=0,Ee=0;for(const Ne of _.sections){W+=(Ne.heading||"").length+(Ne.text||"").length+(Ne.notes||"").length;for(const Ye of Ne.callouts||[])W+=(Ye.label||"").length+Ye.content.length;Ne.table&&(W+=Ne.table.headers.join("").length+Ne.table.rows.flat().join("").length,Pe+=Ne.table.rows.length),Ne.code&&(le+=X(Ne.code)),Ne.heading&&Ee++}W+=(_.takeaways||[]).join("").length+(_.tips||[]).join("").length,_.codeExample&&(le+=X(_.codeExample));const Te=W/300+(le+Pe+Ee)*5/60;return Math.max(1,Math.ceil(Te))}),ce=M(()=>n.topic.kind==="reference"),oe=M(()=>!ce.value&&n.topic.content.sections.some(_=>_.heading)),te=M(()=>{const _=U.value.length,W=re.value+1;return _>0?`${W} / ${_}`:""}),qe=()=>{var _;(_=Ut(c.value))==null||_.scrollTo({top:0,behavior:"smooth"})},Ke=_=>`python_you_tutorial_scroll_${_}`,Me=_=>{var Pe;const W=_||((Pe=n.topic)==null?void 0:Pe.id);if(!W)return;const le=Ut(c.value);le&&Le.setItem(Ke(W),le.scrollTop.toString())},We=()=>{var W;O();const _=Ut(c.value);!_||!((W=n.topic)!=null&&W.id)||(Le.setItem(Ke(n.topic.id),_.scrollTop.toString()),ee.value=_.scrollTop>400)},ue=_=>{Is(c.value,W=>{if(n.searchTarget&&n.searchTarget.topicId===n.topic.id){ie();return}if(_){W.scrollTop=0;return}const le=Le.getItem(Ke(n.topic.id));W.scrollTop=le===null?0:parseFloat(le)||0})};let pe=0,ge=null,G=null;const Q=_=>_.sectionIndex===void 0?null:_.rowIndex!==void 0?`api-${n.topic.id}-${_.sectionIndex}-${_.rowIndex}`:`section-${n.topic.id}-${_.sectionIndex}`,Z=()=>{var W;(W=CSS.highlights)==null||W.delete(xr),G!==null&&(window.clearTimeout(G),G=null)},N=(_,W)=>{Z();const le=(W||"").trim();if(!_||!le)return;const Pe=window.Highlight,Ee=CSS;if(!Pe||!Ee.highlights)return;const Te=le.toLowerCase(),Ne=document.createTreeWalker(_,NodeFilter.SHOW_TEXT,{acceptNode(nt){const $t=nt.parentElement;return!$t||$t.closest("script, style")?NodeFilter.FILTER_REJECT:(nt.nodeValue||"").toLowerCase().includes(Te)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}}),Ye=[];for(;Ne.nextNode()&&Ye.length<30;){const nt=Ne.currentNode,rn=(nt.nodeValue||"").toLowerCase();let k=0,F=rn.indexOf(Te);for(;F>=0&&Ye.length<30;){const z=document.createRange();z.setStart(nt,F),z.setEnd(nt,F+le.length),Ye.push(z),k=F+le.length,F=rn.indexOf(Te,k)}}Ye.length>0&&(Ee.highlights.set(xr,new Pe(...Ye)),G=window.setTimeout(Z,5e3))},ie=()=>{const _=n.searchTarget;if(!_||_.topicId!==n.topic.id)return;const W=++pe,le=Q(_),Pe=le?`#${CSS.escape(le)}`:".main-content";if(!le&&!_.term)return;const Ee=Te=>{var nt;if(W!==pe)return;const Ne=(nt=c.value)==null?void 0:nt.querySelector(Pe),Ye=Ut(c.value);if(Ne&&Ye&&Ne.getBoundingClientRect().height>0){const $t=Ne.getBoundingClientRect().top-Ye.getBoundingClientRect().top-24;Math.abs($t)>1&&(Ye.scrollTop=Math.max(0,Ye.scrollTop+$t)),le&&(document.querySelectorAll(".is-search-target").forEach(rn=>rn.classList.remove("is-search-target")),Ne.offsetWidth,Ne.classList.add("is-search-target"),ge!==null&&window.clearTimeout(ge),ge=window.setTimeout(()=>{Ne.classList.remove("is-search-target"),ge=null},2400)),N(Ne,_.term);return}Te>0&&requestAnimationFrame(()=>Ee(Te-1))};Ee(120)},ne=_=>{const W=c.value;W&&(Object.defineProperty(W,"scrollTop",{configurable:!0,get:()=>_.scrollTop,set:le=>{_.scrollTop=le}}),_.addEventListener("scroll",()=>W.dispatchEvent(new Event("scroll"))))};let Y=null,V=null;jt(()=>{V=Is(c.value,_=>{_.addEventListener("scroll",We),Y=()=>_.removeEventListener("scroll",We),ne(_)}),ue(!1),de(),T=new ResizeObserver(de),c.value&&T.observe(c.value)}),gn(()=>{Me()}),ma(()=>{V==null||V(),V=null,Y==null||Y(),Y=null,T==null||T.disconnect(),T=null,pe++,Z(),ge!==null&&(window.clearTimeout(ge),ge=null)}),Re(()=>{var _;return(_=n.topic)==null?void 0:_.id},(_,W)=>{_!==W&&(W&&Me(W),Z(),f.value=!1,ue(!0))}),Re(()=>{var _;return(_=n.searchTarget)==null?void 0:_.nonce},()=>{n.searchTarget&&n.searchTarget.topicId===n.topic.id&&ie()});const se=_=>{if(!_)return"";try{return mn.highlight(_,{language:"python"}).value}catch{return _.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}},j=M(()=>n.stages||[]),U=M(()=>{const _=[];for(const W of j.value)if(W.topics&&_.push(...W.topics),W.subcategories)for(const le of W.subcategories)le.topics&&_.push(...le.topics);return _}),re=M(()=>U.value.findIndex(_=>_.id===n.topic.id)),Ce=M(()=>re.value>0?U.value[re.value-1]:null),Oe=M(()=>re.value>=0&&re.value<U.value.length-1?U.value[re.value+1]:null),it=async(_,W)=>{await Vs(_)&&(p.value=W,setTimeout(()=>{p.value===W&&(p.value="")},2e3))},ut=_=>{l("load-code-to-editor",{code:_,topicId:n.topic.id,topicTitle:n.topic.title})},gt=P({visible:!1,syntax:"",description:"",x:0,y:0});let S=0;const O=()=>{gt.value.visible&&(gt.value.visible=!1)},_e=(_,W,le)=>{var Ne;const Pe=document,Ee=(Ne=Pe.caretRangeFromPoint)==null?void 0:Ne.call(Pe,_,W);if(!Ee||Ee.startContainer.nodeType!==Node.TEXT_NODE||!le.contains(Ee.startContainer))return null;const Te=document.createRange();return Te.setStart(le,0),Te.setEnd(Ee.startContainer,Ee.startOffset),Te.toString().length},R=_=>{const W=_.currentTarget;cancelAnimationFrame(S),S=requestAnimationFrame(()=>{const le=_e(_.clientX,_.clientY,W);if(le===null){O();return}const{word:Pe}=ko(W.textContent||"",le),Ee=Pe?gl(Pe):null;if(!Ee){O();return}const Te=Ee.split(`
`);gt.value={visible:!0,syntax:Te[0],description:Te.slice(1).join(`
`),x:_.clientX,y:_.clientY}})};return(_,W)=>(m(),h("m3e-content-pane",{ref_key:"contentViewRef",ref:c,id:"tutorial-article",class:"tutorial-content-view",onContextmenu:W[6]||(W[6]=et(le=>l("contextmenu-tutorial",le),["prevent"]))},[s("div",Qv,[Fe(bl,{visible:gt.value.visible,syntax:gt.value.syntax,description:gt.value.description,x:gt.value.x,y:gt.value.y},null,8,["visible","syntax","description","x","y"]),s("div",Kv,[e.embedded?B("",!0):(m(),h("div",Yv,[s("m3e-icon-button",{class:"article-back-btn",variant:"outlined",title:e.backMode==="previous"?r(y)("backToPrevious"):r(y)("backToLearnHome"),onClick:v},[s("span",Xv,u(e.backMode==="previous"?"arrow_back":"home"),1)],8,Jv),s("m3e-breadcrumb",Zv,[s("m3e-breadcrumb-item",{onClick:W[0]||(W[0]=le=>l("back-to-home"))},u(r(y)("navTutorial")),1),s("m3e-breadcrumb-item",ey,u(e.seriesTitle||e.topic.stage),1),s("m3e-breadcrumb-item",null,u(e.topic.title),1)])])),e.returnToQuizTopicId?(m(),h("div",ty,[W[8]||(W[8]=s("span",{class:"material-symbols-rounded quiz-return-icon"},"fact_check",-1)),s("span",ny,u(r(y)("returnToQuizHint")),1),s("m3e-button",{variant:"tonal",size:"small",onClick:W[1]||(W[1]=le=>l("return-to-quiz"))},[W[7]||(W[7]=s("span",{slot:"icon",class:"material-symbols-rounded"},"arrow_back",-1)),be(" "+u(r(y)("returnToQuiz")),1)])])):B("",!0),s("div",sy,[s("span",iy,[W[9]||(W[9]=s("span",{class:"material-symbols-rounded",style:{"font-size":"16px"}},"schedule",-1)),s("span",null,u(r(y)("readingTimeText").replace("{time}",String(me.value))),1)]),W[11]||(W[11]=s("span",{class:"meta-separator"},"·",-1)),s("span",oy,[W[10]||(W[10]=s("span",{class:"material-symbols-rounded",style:{"font-size":"16px"}},"format_list_numbered",-1)),s("span",null,u(te.value),1)])]),s("h1",ay,[Fe(ht,{text:e.topic.title},null,8,["text"])]),s("p",ry,[Fe(ht,{text:e.topic.summary},null,8,["text"])]),e.topic.content.overview?(m(),h("m3e-callout",ly,[Fe(ht,{text:e.topic.content.overview,tag:"p",variant:"tertiary"},null,8,["text"])])):B("",!0),e.topic.content.codeExample?(m(),h("div",dy,[s("div",uy,[s("div",cy,[W[12]||(W[12]=s("span",{class:"material-symbols-rounded"},"terminal",-1)),s("span",py,u(r(y)("tutorialInteractiveExample")),1)]),s("div",my,[s("m3e-icon-button",{variant:"tonal",size:"extra-small",onClick:W[2]||(W[2]=le=>it(e.topic.content.codeExample,"main"))},[s("span",fy,u(p.value==="main"?"check":"content_copy"),1)]),s("m3e-button",{class:"tutorial-run-btn",variant:"filled",size:"extra-small",title:r(y)("tutorialClickToRun"),onClick:W[3]||(W[3]=le=>ut(e.topic.content.codeExample))},[W[13]||(W[13]=s("span",{slot:"icon",class:"material-symbols-rounded"},"play_arrow",-1)),be(" "+u(r(y)("tutorialRunInIDE")),1)],8,gy)])]),s("pre",{class:$e(["code-block",i.value])},[s("code",{class:"hljs",innerHTML:se(e.topic.content.codeExample),onMousemove:R,onMouseleave:O},null,40,hy)],2)])):B("",!0),(m(!0),h(ve,null,Ae(e.topic.content.sections,(le,Pe)=>(m(),h("div",{key:Pe,id:`section-${e.topic.id}-${Pe}`,class:"section-block"},[le.heading&&!ce.value?(m(),h("h2",yy,[Fe(ht,{text:le.heading},null,8,["text"])])):B("",!0),s("p",by,[Fe(ht,{text:le.text},null,8,["text"])]),le.table?(m(),h("div",_y,[s("table",xy,[s("thead",null,[s("tr",null,[(m(!0),h(ve,null,Ae(le.table.headers,(Ee,Te)=>(m(),h("th",{key:Te},[Fe(ht,{text:Ee},null,8,["text"])]))),128))])]),s("tbody",null,[(m(!0),h(ve,null,Ae(le.table.rows,(Ee,Te)=>(m(),h("tr",{key:Te,id:`api-${e.topic.id}-${Pe}-${Te}`},[(m(!0),h(ve,null,Ae(Ee,(Ne,Ye)=>(m(),h("td",{key:Ye},[Fe(ht,{text:Ne},null,8,["text"])]))),128))],8,wy))),128))])])])):B("",!0),le.code?(m(),h("div",ky,[s("div",Ty,[s("span",Ey,u(r(y)("tutorialCodeSnippet")),1),s("div",Iy,[s("m3e-icon-button",{variant:"tonal",size:"extra-small",onClick:Ee=>it(le.code,`section-${Pe}`)},[s("span",Cy,u(p.value===`section-${Pe}`?"check":"content_copy"),1)],8,Sy),s("m3e-button",{class:"tutorial-run-btn",variant:"filled",size:"extra-small",onClick:Ee=>ut(le.code)},[W[14]||(W[14]=s("span",{slot:"icon",class:"material-symbols-rounded"},"play_arrow",-1)),be(" "+u(r(y)("tutorialImportAndRun")),1)],8,Py)])]),s("pre",{class:$e(["code-block",i.value])},[s("code",{class:"hljs",innerHTML:se(le.code),onMousemove:R,onMouseleave:O},null,40,$y)],2)])):B("",!0),le.notes?(m(),h("m3e-callout",qy,[W[15]||(W[15]=s("span",{slot:"icon",class:"material-symbols-rounded"},"info",-1)),Fe(ht,{text:le.notes,variant:"secondary"},null,8,["text"])])):B("",!0),(m(!0),h(ve,null,Ae(le.callouts,(Ee,Te)=>(m(),h("m3e-callout",{key:`callout-${Te}`,variant:Ee.variant,class:"tutorial-callout"},[s("span",Ly,u(o(Ee.variant)),1),Ee.label?(m(),h("span",Ay,u(Ee.label),1)):B("",!0),Fe(ht,{text:Ee.content,variant:Ee.variant},null,8,["text","variant"])],8,Ry))),128))],8,vy))),128)),e.topic.content.tips&&e.topic.content.tips.length>0?(m(),h("m3e-callout",Oy,[W[16]||(W[16]=s("span",{slot:"icon",class:"material-symbols-rounded"},"lightbulb",-1)),s("span",zy,u(r(y)("tutorialTipsTitle")),1),s("ul",Ny,[(m(!0),h(ve,null,Ae(e.topic.content.tips,(le,Pe)=>(m(),h("li",{key:Pe},[Fe(ht,{text:le,variant:"surface"},null,8,["text"])]))),128))])])):B("",!0),e.topic.content.takeaways&&e.topic.content.takeaways.length>0?(m(),h("m3e-callout",Dy,[W[17]||(W[17]=s("span",{slot:"icon",class:"material-symbols-rounded"},"psychology",-1)),s("span",My,u(r(y)("keyTakeaways")),1),s("ul",Fy,[(m(!0),h(ve,null,Ae(e.topic.content.takeaways,(le,Pe)=>(m(),h("li",{key:Pe},[Fe(ht,{text:le,variant:"primary"},null,8,["text"])]))),128))])])):B("",!0),ce.value?B("",!0):(m(),h("div",Wy,[s("m3e-button",{toggle:"",variant:"filled",size:"medium",selected:!!e.isCompleted,onChange:D},[s("span",jy,u(e.isCompleted?"check_circle":"radio_button_unchecked"),1),be(" "+u(e.isCompleted?r(y)("markedComplete"):r(y)("markComplete")),1)],40,Uy),E.value&&!e.mobile?(m(),h("m3e-button",{key:0,variant:"filled",size:"medium",title:r(y)("completeQuizTitle"),onClick:A},[W[18]||(W[18]=s("span",{slot:"icon",class:"material-symbols-rounded"},"fact_check",-1)),be(" "+u(r(y)("quizBtn")),1)],8,By)):B("",!0)])),s("div",Gy,[Ce.value?(m(),h("m3e-button",{key:0,class:"nav-page-btn prev-btn",onClick:W[4]||(W[4]=le=>l("select-topic",Ce.value.id)),variant:"text",size:"medium"},[W[19]||(W[19]=s("span",{slot:"icon",class:"material-symbols-rounded"},"arrow_back",-1)),s("div",Hy,[s("span",Vy,u(r(y)("tutorialPrevious")),1),s("span",Qy,u(Ce.value.title),1)])])):(m(),h("div",Ky)),Oe.value?(m(),h("m3e-button",{key:2,class:"nav-page-btn next-btn",onClick:W[5]||(W[5]=le=>l("select-topic",Oe.value.id)),variant:"text",size:"medium"},[s("div",Yy,[s("span",Jy,u(r(y)("tutorialNext")),1),s("span",Xy,u(Oe.value.title),1)]),W[20]||(W[20]=s("span",{slot:"trailing-icon",class:"material-symbols-rounded"},"arrow_forward",-1))])):B("",!0)]),Ct(s("m3e-fab",{class:"tutorial-back-to-top",size:"small",variant:"secondary",title:r(y)("backToTop"),onClick:qe},[...W[21]||(W[21]=[s("span",{class:"material-symbols-rounded"},"arrow_upward",-1)])],8,Zy),[[Ts,ee.value]]),oe.value&&!I.value&&e.showTocDrawer!==!1&&!e.mobile?(m(),h("m3e-fab",{key:7,class:"tutorial-toc-fab",size:"small",variant:"tonal",title:r(y)("tocOpen"),onClick:H},[...W[22]||(W[22]=[s("span",{class:"material-symbols-rounded"},"toc",-1)])],8,eb)):B("",!0)]),Fe(ks,{name:"toc-slide"},{default:pn(()=>[oe.value&&I.value?(m(),h("aside",tb,[s("m3e-toc",nb,[s("span",sb,[Fe(ht,{text:e.topic.stage},null,8,["text"])]),s("span",ib,u(r(y)("tocTitle")),1)])])):B("",!0)]),_:1})]),(m(),tt(Qs,{to:"body"},[Fe(ks,{name:"toc-drawer"},{default:pn(()=>[f.value?(m(),h("div",{key:0,class:"toc-drawer-layer",onClick:et(J,["self"])},[s("aside",ob,[s("div",ab,[s("span",rb,u(r(y)("tocTitle")),1),s("m3e-icon-button",{size:"extra-small",title:r(y)("close"),onClick:J},[...W[23]||(W[23]=[s("span",{class:"material-symbols-rounded"},"close",-1)])],8,lb)]),s("m3e-toc",db,[s("span",ub,[Fe(ht,{text:e.topic.stage},null,8,["text"])]),s("span",cb,u(r(y)("tocTitle")),1)])])])):B("",!0)]),_:1})]))],544))}}),Pl=pt(mb,[["__scopeId","data-v-93da7ec1"]]),fb={class:"quiz-dir-wrapper"},gb={class:"dir-breadcrumb density-3"},hb={class:"quiz-dir-header"},vb=["title"],yb={class:"dir-title"},bb={class:"dir-subtitle"},_b={class:"dir-stages"},xb={class:"dir-stage-header"},wb={class:"dir-stage-title"},kb=["onClick","onKeydown"],Tb={class:"dir-topic-title"},Eb={key:0,class:"dir-score-chip chip-none"},Ib={key:1,class:"dir-score-chip chip-done"},Sb={key:2,class:"dir-score-chip"},Cb=ct({__name:"QuizDirectory",props:{stages:{},seriesTitle:{},seriesId:{},activeTopicId:{}},emits:["open-quiz","back","back-to-tutorial","back-to-home"],setup(e,{emit:t}){const{t:n}=xt(),i=e,o=t,l=M(()=>i.stages||[]),c=P(0);Re(()=>i.activeTopicId,()=>{c.value++},{immediate:!0});const p=ee=>(c.value,Ss(ee)),f=(ee,I)=>{ee.key!=="Enter"&&ee.key!==" "||(ee.preventDefault(),p(I).total>0&&o("open-quiz",I))},y=ee=>{const I=w=>(w||[]).filter(T=>T.kind!=="reference"),C=I(ee.topics);if(ee.subcategories)for(const w of ee.subcategories)C.push(...I(w.topics));return C},E=M(()=>l.value.map(ee=>({stage:ee,rows:y(ee)})).filter(ee=>ee.rows.length>0)),D=P(null),A=ee=>`python_you_quizdir_scroll_${ee||"default"}`,v=ee=>{const I=Ut(D.value);I&&Le.setItem(A(ee),I.scrollTop.toString())},H=ee=>{Is(D.value,I=>{const C=Le.getItem(A(ee)),w=C?Number(C):0;I.scrollTop=Number.isFinite(w)?Math.max(0,w):0})};let J=i.seriesId||"";return Re(()=>i.seriesId,ee=>{const I=ee||"";J&&v(J),J=I,at(()=>H(I))}),jt(()=>H(J)),gn(()=>v(J)),(ee,I)=>(m(),h("m3e-content-pane",{ref_key:"viewRef",ref:D,class:"quiz-directory"},[s("div",fb,[s("m3e-breadcrumb",gb,[s("m3e-breadcrumb-item",{onClick:I[0]||(I[0]=C=>o("back-to-home"))},u(r(n)("navTutorial")),1),s("m3e-breadcrumb-item",{onClick:I[1]||(I[1]=C=>o("back-to-tutorial"))},u(e.seriesTitle),1),s("m3e-breadcrumb-item",null,u(r(n)("breadcrumbQuizCatalog")),1)]),s("div",hb,[s("m3e-icon-button",{class:"dir-back-btn",variant:"outlined",title:r(n)("backToPrevious"),onClick:I[2]||(I[2]=C=>o("back"))},[...I[3]||(I[3]=[s("span",{class:"material-symbols-rounded"},"arrow_back",-1)])],8,vb),s("div",null,[s("div",yb,u(r(n)("quizDirectoryTitle")),1),s("div",bb,u(r(n)("quizDirectorySubtitle")),1)])]),s("div",_b,[(m(!0),h(ve,null,Ae(E.value,({stage:C,rows:w})=>(m(),h("div",{key:C.id,class:"dir-stage-block"},[s("div",xb,[I[4]||(I[4]=s("span",{class:"material-symbols-rounded-fill dir-stage-icon"},"folder",-1)),s("span",wb,u(C.title),1)]),(m(!0),h(ve,null,Ae(w,T=>(m(),h("div",{key:T.id,class:$e(["dir-topic-row",{"is-active":e.activeTopicId===T.id,"is-disabled":p(T.id).total===0}]),role:"button",tabindex:"0",onClick:de=>p(T.id).total>0&&o("open-quiz",T.id),onKeydown:de=>f(de,T.id)},[I[6]||(I[6]=s("span",{class:"material-symbols-rounded dir-topic-icon"},"fact_check",-1)),s("span",Tb,[Fe(ht,{text:T.title},null,8,["text"])]),p(T.id).total===0?(m(),h("span",Eb,u(r(n)("scoreNone")),1)):p(T.id).correct===p(T.id).total&&p(T.id).total>0?(m(),h("span",Ib,[I[5]||(I[5]=s("span",{class:"material-symbols-rounded"},"check_circle",-1)),be(" "+u(p(T.id).correct)+"/"+u(p(T.id).total),1)])):(m(),h("span",Sb,u(p(T.id).correct)+"/"+u(p(T.id).total),1)),I[7]||(I[7]=s("span",{class:"material-symbols-rounded dir-arrow"},"chevron_right",-1))],42,kb))),128))]))),128))])])],512))}}),Pb=pt(Cb,[["__scopeId","data-v-30f2b316"]]),$l="python_you_quiz_code_drafts",ka=()=>{try{const e=Le.getItem($l);if(e){const t=JSON.parse(e);if(t&&typeof t=="object")return t}}catch{}return{}},ql=e=>{try{Le.setItem($l,JSON.stringify(e))}catch{}};function $b(e,t){var n;return!e||!t?"":((n=ka()[e])==null?void 0:n[t])||""}function ea(e,t,n){if(!e||!t)return;const i=ka();i[e]||(i[e]={}),n?i[e][t]=n:delete i[e][t],Object.keys(i[e]).length===0&&delete i[e],ql(i)}function qb(e){const t=ka();t[e]&&(delete t[e],ql(t))}const Rb={class:"quiz-wrapper"},Lb={class:"quiz-breadcrumb density-3"},Ab={class:"quiz-header"},Ob=["title"],zb={class:"quiz-title-group"},Nb={class:"quiz-title"},Db={class:"quiz-topic-title"},Mb={key:0,class:"quiz-progress"},Fb={class:"quiz-progress-text"},Wb=["value"],Ub=["id"],jb={slot:"header",class:"quiz-card-header"},Bb={class:"quiz-card-title"},Gb={class:"q-index"},Hb={slot:"content",class:"quiz-card-content"},Vb={class:"question-text"},Qb={key:0,class:"option-list"},Kb=["checked","disabled","data-qid","data-oi"],Yb={class:"option-text"},Jb={key:1,class:"option-list"},Xb=["checked","disabled","data-qid","data-oi"],Zb={class:"option-text"},e1={key:2,class:"blank-list"},t1={class:"blank-label"},n1=["disabled","placeholder","value","onInput"],s1={key:3,class:"order-list"},i1={class:"order-pos"},o1={class:"order-text"},a1={class:"order-actions"},r1=["disabled","title","onClick"],l1=["disabled","title","onClick"],d1={key:4,class:"explanation-box"},u1={key:5,class:"question-retry-hint"},c1=["id"],p1={slot:"header",class:"quiz-card-header"},m1={class:"quiz-card-title"},f1={class:"q-index"},g1={class:"q-type-chip chip-code"},h1={key:1,class:"q-result-chip chip-pending"},v1={slot:"content",class:"quiz-card-content"},y1={class:"question-text"},b1={key:0,class:"code-question-hint"},_1={class:"code-question-block"},x1={class:"code-preview"},w1={class:"code-question-actions"},k1=["onClick"],T1={class:"code-action-hint"},E1={class:"quiz-actions"},I1=["disabled","title"],S1={key:1,class:"submit-hint"},wr="python_you_quiz_focus_topic",C1=ct({__name:"QuizView",props:{topicId:{},stages:{},seriesTitle:{}},emits:["back","back-to-tutorial","back-to-home","load-code-to-editor","results-changed","next-topic"],setup(e,{emit:t}){const{t:n,tf:i}=xt(),o=e,l=t,c=M(()=>{var O,_e;const S=[];for(const R of o.stages||[])(O=R.topics)==null||O.forEach(_=>S.push(_)),(_e=R.subcategories)==null||_e.forEach(_=>_.topics.forEach(W=>S.push(W)));return S}),p=M(()=>c.value.find(S=>S.id===o.topicId)),f=M(()=>Kn(o.topicId)),y=M(()=>{var S;return((S=f.value)==null?void 0:S.questions.filter(O=>O.type!=="code"))||[]}),E=M(()=>{var S;return((S=f.value)==null?void 0:S.questions.filter(O=>O.type==="code"))||[]}),D=P({}),A=P(!1),v=P(0),H=()=>{A.value=y.value.some(S=>fs(o.topicId,S.id))};Re(()=>o.topicId,()=>{D.value=fh(o.topicId),v.value++,H(),ca(o.topicId)},{immediate:!0});const J=P(null),ee=S=>`python_you_quiz_scroll_${S}`,I=S=>{const O=Ut(J.value);O&&S&&Le.setItem(ee(S),O.scrollTop.toString())},C=S=>{Is(J.value,O=>{const _e=Le.getItem(ee(S)),R=_e?Number(_e):0;O.scrollTop=Number.isFinite(R)?Math.max(0,R):0})},w=S=>{Is(J.value,O=>{const _e=E.value.find(W=>fs(S,W.id)!=="pass")||[...y.value,...E.value].find(W=>fs(S,W.id)!=="pass");if(!_e)return;let R=60;const _=()=>{var le;const W=(le=J.value)==null?void 0:le.querySelector(`#quiz-q-${CSS.escape(_e.id)}`);if(W&&W.getBoundingClientRect().height>0){const Pe=W.getBoundingClientRect().top-O.getBoundingClientRect().top-24;Math.abs(Pe)>1&&(O.scrollTop=Math.max(0,O.scrollTop+Pe));return}R-- >0&&requestAnimationFrame(_)};_()})};let T=o.topicId;Re(()=>o.topicId,(S,O)=>{O&&I(O),T=S,at(()=>C(S))});const de=()=>{v.value++,H()};jt(()=>{Le.getItem(wr)===o.topicId?(Le.removeItem(wr),at(()=>w(o.topicId))):C(o.topicId),window.addEventListener("focus",de)}),gn(()=>{I(T),window.removeEventListener("focus",de)});const X=M(()=>(v.value,Ss(o.topicId))),me=M(()=>(v.value,Sl(o.topicId))),ce=M(()=>y.value.length+E.value.length),oe=M(()=>(v.value,[...y.value,...E.value].filter(S=>fs(o.topicId,S.id)==="pass").length)),te=M(()=>{const S=c.value,O=S.findIndex(_e=>_e.id===o.topicId);return O>=0&&O<S.length-1?S[O+1]:null}),qe=S=>{const O=D.value[S.id];switch(S.type){case"choice":return typeof O=="number";case"multi":return Array.isArray(O)&&O.length>0;case"blank":return Array.isArray(O)&&O.some(_e=>String(_e??"").trim().length>0);case"order":return!0}},Ke=M(()=>y.value.filter(qe).length),Me=M(()=>y.value.length===0?0:Math.round(Ke.value/y.value.length*100)),We=M(()=>y.value.length>0&&y.value.every(qe)),ue=S=>{switch(S.type){case"choice":return n("questionTypeChoice");case"multi":return n("questionTypeMulti");case"blank":return n("questionTypeBlank");default:return n("questionTypeOrder")}},pe=S=>(v.value,fs(o.topicId,S.id)),ge=S=>pe(S)==="pass",G=(S,O)=>{D.value[S.id]=O,gh(o.topicId,S.id,O),fs(o.topicId,S.id)==="fail"&&vh(o.topicId,S.id),v.value++,H()},Q=(S,O)=>{ge(S)||G(S,O)},Z=(S,O)=>{const _e=D.value[S.id];return Array.isArray(_e)&&_e.includes(O)},N=S=>{const O=S.currentTarget,_e=y.value.find(_=>_.id===O.dataset.qid),R=Number(O.dataset.oi);!_e||Number.isNaN(R)||(_e.type==="choice"?Q(_e,R):_e.type==="multi"&&ie(_e,R))},ie=(S,O)=>{if(ge(S))return;const _e=Array.isArray(D.value[S.id])?[...D.value[S.id]]:[],R=_e.indexOf(O);R>=0?_e.splice(R,1):_e.push(O),G(S,_e.sort((_,W)=>_-W))},ne=S=>{const O=D.value[S.id];return Array.isArray(O)?[...O]:[]},Y=(S,O,_e)=>{if(ge(S))return;const R=ne(S);R[O]=_e,G(S,R)},V=S=>{const O=D.value[S.id];return Array.isArray(O)?[...O]:mh(S)},se=(S,O,_e)=>{if(ge(S))return;const R=V(S),_=O+_e;_<0||_>=R.length||([R[O],R[_]]=[R[_],R[O]],G(S,R))},j=S=>{Eo(S)},U=()=>{if(!We.value)return;let S=0;const O=y.value.length;for(const _e of y.value){const R=bh(_e,D.value[_e.id]);R&&S++,Il(o.topicId,_e.id,R?"pass":"fail")}H(),ca(o.topicId),v.value++,l("results-changed"),j(S===O?n("quizSubmitPassed"):i("quizSubmitScore",{correct:S,total:O}))},re=()=>{const S=Oi();delete S[o.topicId],wa(S),hh(o.topicId),qb(o.topicId),D.value={},A.value=!1,v.value++,l("results-changed"),j(n("quizResetDone"))},Ce=S=>typeof S=="string"?S:Array.isArray(S)?S.join(`
`):S.mode==="include"?S.lines.join(`
`):S.pattern,Oe=S=>{var O;S.type==="code"&&l("load-code-to-editor",{code:S.starterCode,topicId:o.topicId,topicTitle:((O=p.value)==null?void 0:O.title)||"",isQuiz:!0,questionId:S.id,expectedOutput:Ce(S.expectedOutput),question:S.question,hint:S.hint})},it=S=>pe(S),ut=S=>pe(S)==="pass",gt=M(()=>y.value.filter(S=>pe(S)!=="pass").length);return(S,O)=>{var _e,R;return m(),h("m3e-content-pane",{ref_key:"viewRef",ref:J,class:"quiz-view"},[s("div",Rb,[s("m3e-breadcrumb",Lb,[s("m3e-breadcrumb-item",{onClick:O[0]||(O[0]=_=>l("back-to-home"))},u(r(n)("navTutorial")),1),s("m3e-breadcrumb-item",{onClick:O[1]||(O[1]=_=>l("back-to-tutorial"))},u(e.seriesTitle),1),s("m3e-breadcrumb-item",null,u(((_e=p.value)==null?void 0:_e.title)||e.topicId),1)]),s("div",Ab,[s("m3e-icon-button",{class:"quiz-back-btn",variant:"tonal",title:r(n)("backToPrevious"),onClick:O[2]||(O[2]=_=>l("back"))},[...O[4]||(O[4]=[s("span",{class:"material-symbols-rounded"},"arrow_back",-1)])],8,Ob),s("div",zb,[s("div",null,[s("div",Nb,u(r(n)("quizAfterClass")),1),s("div",Db,[Fe(ht,{text:((R=p.value)==null?void 0:R.title)||e.topicId},null,8,["text"])])])]),s("div",{class:$e(["quiz-score-badge",{"is-done":X.value.correct>0&&X.value.correct===X.value.total}])},[O[5]||(O[5]=s("span",{class:"material-symbols-rounded"},"scoreboard",-1)),s("span",null,u(r(n)("quizScoreText").replace("{correct}",String(X.value.correct)).replace("{total}",String(X.value.total))),1)],2)]),f.value&&f.value.questions.length>0?(m(),h("div",Mb,[s("div",Fb,[s("span",null,u(r(i)("quizProgressAnswered",{answered:Ke.value,total:y.value.length})),1),O[6]||(O[6]=s("span",{class:"quiz-progress-sep"},"·",-1)),s("span",null,u(r(i)("quizProgressPassed",{passed:oe.value,total:ce.value})),1)]),s("m3e-linear-progress-indicator",{class:"quiz-progress-bar",value:Me.value},null,8,Wb)])):B("",!0),!f.value||f.value.questions.length===0?(m(),tt(fn,{key:1,icon:"quiz",text:r(n)("quizEmpty")},null,8,["text"])):(m(),h(ve,{key:2},[(m(!0),h(ve,null,Ae(y.value,(_,W)=>(m(),h("m3e-card",{id:`quiz-q-${_.id}`,key:_.id,variant:"outlined",class:$e(["quiz-question-card",{"is-passed":ut(_),"is-failed":pe(_)==="fail"}])},[s("div",jb,[s("h4",Bb,[s("span",Gb,u(r(n)("questionIndexText").replace("{n}",String(W+1))),1),s("span",{class:$e(["q-type-chip",`chip-${_.type}`])},u(ue(_)),3)]),pe(_)?(m(),h("span",{key:0,class:$e(["q-result-chip",ut(_)?"chip-pass":"chip-fail"])},u(ut(_)?r(n)("answerCorrect"):r(n)("answerWrong")),3)):B("",!0)]),s("div",Hb,[s("p",Vb,[Fe(ht,{text:_.question},null,8,["text"])]),_.type==="choice"?(m(),h("div",Qb,[(m(!0),h(ve,null,Ae(_.options,(le,Pe)=>(m(),h("label",{key:Pe,class:$e(["option-item",{"is-selected":D.value[_.id]===Pe,"is-correct":pe(_)==="pass"&&Pe===_.answerIndex,"is-wrong":pe(_)==="fail"&&D.value[_.id]===Pe&&Pe!==_.answerIndex,"is-locked":ge(_)}])},[s("m3e-radio",{class:"option-control",checked:D.value[_.id]===Pe,disabled:ge(_),"data-qid":_.id,"data-oi":Pe,onChange:N},null,40,Kb),s("span",Yb,[Fe(ht,{text:le},null,8,["text"])])],2))),128))])):_.type==="multi"?(m(),h("div",Jb,[(m(!0),h(ve,null,Ae(_.options,(le,Pe)=>(m(),h("label",{key:Pe,class:$e(["option-item",{"is-selected":Z(_,Pe),"is-correct":pe(_)==="pass"&&_.answerIndexes.includes(Pe),"is-wrong":pe(_)==="fail"&&Z(_,Pe)&&!_.answerIndexes.includes(Pe),"is-locked":ge(_)}])},[s("m3e-checkbox",{class:"option-control",checked:Z(_,Pe),disabled:ge(_),"data-qid":_.id,"data-oi":Pe,onChange:N},null,40,Xb),s("span",Zb,[Fe(ht,{text:le},null,8,["text"])])],2))),128))])):_.type==="blank"?(m(),h("div",e1,[(m(!0),h(ve,null,Ae(_.blanks,(le,Pe)=>(m(),h("label",{key:Pe,class:"blank-row"},[s("span",t1,u(r(i)("blankLabel",{n:Pe+1})),1),s("input",{class:"blank-input",type:"text",spellcheck:"false",autocomplete:"off",disabled:ge(_),placeholder:r(n)("blankPlaceholder"),value:ne(_)[Pe]||"",onInput:Ee=>Y(_,Pe,Ee.target.value)},null,40,n1)]))),128))])):(m(),h("div",s1,[(m(!0),h(ve,null,Ae(V(_),(le,Pe)=>(m(),h("div",{key:le,class:"order-item"},[s("span",i1,u(Pe+1),1),s("code",o1,u(_.items[le]),1),s("span",a1,[s("m3e-icon-button",{size:"extra-small",disabled:ge(_)||Pe===0,title:r(n)("moveUp"),onClick:Ee=>se(_,Pe,-1)},[...O[7]||(O[7]=[s("span",{class:"material-symbols-rounded"},"keyboard_arrow_up",-1)])],8,r1),s("m3e-icon-button",{size:"extra-small",disabled:ge(_)||Pe===V(_).length-1,title:r(n)("moveDown"),onClick:Ee=>se(_,Pe,1)},[...O[8]||(O[8]=[s("span",{class:"material-symbols-rounded"},"keyboard_arrow_down",-1)])],8,l1)])]))),128))])),pe(_)&&_.explanation?(m(),h("div",d1,[O[9]||(O[9]=s("span",{class:"material-symbols-rounded"},"lightbulb",-1)),s("span",null,[Fe(ht,{text:_.explanation},null,8,["text"])])])):B("",!0),pe(_)==="fail"?(m(),h("div",u1,[O[10]||(O[10]=s("span",{class:"material-symbols-rounded"},"edit",-1)),s("span",null,u(r(n)("quizQuestionRetry")),1)])):B("",!0)])],10,Ub))),128)),(m(!0),h(ve,null,Ae(E.value,(_,W)=>(m(),h("m3e-card",{id:`quiz-q-${_.id}`,key:_.id,variant:"outlined",class:$e(["quiz-question-card",{"is-passed":it(_)==="pass"}])},[s("div",p1,[s("h4",m1,[s("span",f1,u(r(n)("questionIndexText").replace("{n}",String(y.value.length+W+1))),1),s("span",g1,u(r(n)("questionTypeCode")),1)]),it(_)?(m(),h("span",{key:0,class:$e(["q-result-chip",it(_)==="pass"?"chip-pass":"chip-fail"])},u(it(_)==="pass"?r(n)("codePassed"):r(n)("codeFailed")),3)):(m(),h("span",h1,u(r(n)("notAnswered")),1))]),s("div",v1,[s("p",y1,[Fe(ht,{text:_.question},null,8,["text"])]),_.hint?(m(),h("p",b1,[Fe(ht,{text:_.hint},null,8,["text"])])):B("",!0),s("div",_1,[s("pre",x1,[s("code",null,u(_.starterCode),1)]),s("div",w1,[s("m3e-button",{class:"quiz-run-btn",variant:"filled",size:"extra-small",onClick:le=>Oe(_)},[O[11]||(O[11]=s("span",{slot:"icon",class:"material-symbols-rounded"},"open_in_new",-1)),be(" "+u(r(n)("putInEditor")),1)],8,k1),s("span",T1,u(r(n)("codeActionHint")),1)])])])],10,c1))),128)),s("div",E1,[y.value.length>0?(m(),h("m3e-button",{key:0,variant:"filled",size:"medium",disabled:!We.value||A.value&&gt.value===0,title:We.value?"":r(n)("quizNeedAllAnswers"),onClick:U},[O[12]||(O[12]=s("span",{slot:"icon",class:"material-symbols-rounded"},"task_alt",-1)),be(" "+u(A.value?gt.value===0?r(n)("choiceSubmitted"):r(i)("quizResubmit",{remaining:gt.value}):r(n)("submitQuizText").replace("{answered}",String(Ke.value)).replace("{total}",String(y.value.length))),1)],8,I1)):B("",!0),!A.value&&!We.value?(m(),h("span",S1,u(r(n)("quizNeedAllAnswers")),1)):B("",!0),s("m3e-button",{variant:"tonal",size:"medium",onClick:re},[O[13]||(O[13]=s("span",{slot:"icon",class:"material-symbols-rounded"},"restart_alt",-1)),be(" "+u(r(n)("retakeQuiz")),1)]),me.value&&te.value?(m(),h("m3e-button",{key:2,variant:"filled",size:"medium",onClick:O[3]||(O[3]=_=>l("next-topic",te.value.id))},[O[14]||(O[14]=s("span",{slot:"icon",class:"material-symbols-rounded"},"arrow_forward",-1)),be(" "+u(r(n)("nextSectionBtn")),1)])):B("",!0)])],64))])],512)}}}),P1=pt(C1,[["__scopeId","data-v-b74bb447"]]),$1={class:"learn-home"},q1={class:"home-wrapper"},R1={class:"home-hero"},L1={class:"home-hero-title"},A1={class:"home-hero-text"},O1={class:"home-search"},z1=["placeholder"],N1={class:"home-resume-list",variant:"segmented"},D1={slot:"overline",class:"next-label"},M1={slot:"supporting-text"},F1={key:1},W1={slot:"overline",class:"next-label"},U1={slot:"supporting-text"},j1={key:2},B1={slot:"overline",class:"next-label"},G1={key:1,class:"series-grid"},H1={slot:"header",class:"card-head"},V1={class:"material-symbols-rounded-fill card-icon"},Q1={class:"card-head-text"},K1={class:"card-title"},Y1={class:"card-meta"},J1={slot:"content",class:"card-body"},X1={class:"card-summary"},Z1={key:0,class:"card-progress"},e_=["value"],t_={class:"progress-text"},n_={slot:"actions",end:"",class:"card-actions"},s_={key:0,class:"card-chip chip-pending"},i_={key:0,class:"quiz-avg"},o_=["title","onClick"],a_=["title","onClick"],kr="python_you_last_series",r_=ct({__name:"LearningHome",props:{completedTopics:{},mobile:{type:Boolean}},emits:["open-series","open-quiz-directory","open-topic"],setup(e,{emit:t}){const n=e,i=t,{t:o,tf:l}=xt(),c=M(()=>Js()),p=C=>{var T,de;const w=[];for(const X of C.stages)(T=X.topics)==null||T.forEach(me=>w.push(me)),(de=X.subcategories)==null||de.forEach(me=>me.topics.forEach(ce=>w.push(ce)));return w},f=C=>p(C).map(w=>w.id),y=C=>{const w=f(C),T=w.filter(me=>{var ce;return(ce=n.completedTopics)==null?void 0:ce.has(me)}).length,de=w.map(me=>Ss(me)).filter(me=>me.answered>0),X=de.reduce((me,ce)=>me+ce.correct/ce.total,0);return{total:w.length,done:T,percent:w.length===0?0:Math.round(T/w.length*100),quizAverage:de.length===0?null:Math.round(X/de.length*100)}},E=M(()=>{const C={};for(const w of c.value)C[w.id]=y(w);return C}),D=C=>{const w=E.value[C.id].quizAverage;return w===null?o("learnSeriesQuizNone"):l("learnSeriesQuizAvg",{score:w})},A=C=>f(C).some(w=>!!Kn(w)),v=M(()=>{const C=Le.getItem(kr);if(!C)return null;const w=Us(C);if(!w||w.stages.length===0)return null;const T=p(w),de=Le.getItem(`python_you_last_series_topic_${C}`)||Le.getItem("python_you_last_tutorial_topic")||"",X=T.find(me=>me.id===de)||T[0];return X?{seriesId:C,seriesTitle:w.title,topicTitle:X.title}:null}),H=C=>p(C).some(w=>w.kind!=="reference"),J=M(()=>{const C=Le.getItem(kr),w=[...c.value].sort((T,de)=>T.id===C?-1:de.id===C?1:0);for(const T of w){const de=p(T).find(X=>{var me;return X.kind!=="reference"&&!((me=n.completedTopics)!=null&&me.has(X.id))});if(de)return{seriesId:T.id,seriesTitle:T.title,topicId:de.id,topicTitle:de.title,hasQuiz:!!Kn(de.id)}}for(const T of w){const de=p(T).find(X=>{const me=Ss(X.id);return me.total>0&&me.answered>0&&me.correct<me.total});if(de)return{seriesId:T.id,seriesTitle:T.title,topicId:de.id,topicTitle:de.title,hasQuiz:!0}}return null}),ee=P(""),I=C=>{ee.value="",i("open-topic",C)};return(C,w)=>(m(),h("m3e-content-pane",$1,[s("div",q1,[s("header",R1,[w[7]||(w[7]=s("span",{class:"material-symbols-rounded-fill home-hero-icon"},"school",-1)),s("h2",L1,u(r(o)("learnWelcomeTitle")),1),s("p",A1,u(r(o)("learnWelcomeText")),1)]),s("div",O1,[s("m3e-search-bar",{class:"home-search-bar",clearable:"",onClear:w[1]||(w[1]=T=>ee.value="")},[w[8]||(w[8]=s("span",{slot:"leading",class:"material-symbols-rounded"},"search",-1)),Ct(s("input",{slot:"input","onUpdate:modelValue":w[0]||(w[0]=T=>ee.value=T),placeholder:r(o)("learnSearchPlaceholder")},null,8,z1),[[tn,ee.value]])],32)]),s("m3e-list",N1,[v.value?(m(),h("m3e-list-item",{key:0,onClick:w[3]||(w[3]=T=>i("open-series",v.value.seriesId))},[w[10]||(w[10]=s("span",{slot:"leading",class:"material-symbols-rounded"},"history",-1)),s("span",D1,u(r(o)("learnResumeLabel")),1),Fe(ht,{text:v.value.topicTitle},null,8,["text"]),s("span",M1,u(v.value.seriesTitle),1),s("m3e-button",{slot:"trailing",variant:"filled",size:"small",onClick:w[2]||(w[2]=et(T=>i("open-series",v.value.seriesId),["stop"]))},[be(u(r(o)("learnResumeContinue"))+" ",1),w[9]||(w[9]=s("span",{slot:"trailing-icon",class:"material-symbols-rounded"},"arrow_forward",-1))])])):B("",!0),J.value?(m(),h("m3e-list-item",F1,[w[13]||(w[13]=s("span",{slot:"leading",class:"material-symbols-rounded"},"route",-1)),s("span",W1,u(r(o)("learnNextStepLabel")),1),Fe(ht,{text:J.value.topicTitle},null,8,["text"]),s("span",U1,u(J.value.seriesTitle),1),J.value.hasQuiz&&!e.mobile?(m(),h("m3e-icon-button",{key:0,slot:"trailing",variant:"outlined",size:"small",style:{"margin-right":"8px"},onClick:w[4]||(w[4]=T=>i("open-quiz-directory",J.value.seriesId))},[...w[11]||(w[11]=[s("span",{class:"material-symbols-rounded"},"fact_check",-1)])])):B("",!0),s("m3e-button",{slot:"trailing",variant:"filled",size:"small",onClick:w[5]||(w[5]=T=>i("open-topic",{topicId:J.value.topicId}))},[be(u(r(o)("learnNextStepRead"))+" ",1),w[12]||(w[12]=s("span",{slot:"trailing-icon",class:"material-symbols-rounded"},"arrow_forward",-1))])])):(m(),h("m3e-list-item",j1,[w[14]||(w[14]=s("span",{slot:"leading",class:"material-symbols-rounded"},"verified",-1)),s("span",B1,u(r(o)("learnNextStepLabel")),1),be(" "+u(r(o)("learnNextStepDone")),1)]))]),ee.value.trim()?(m(),tt(Cl,{key:0,class:"home-search-results",query:ee.value,onOpenTopic:I,onClose:w[6]||(w[6]=T=>ee.value="")},null,8,["query"])):(m(),h("div",G1,[(m(!0),h(ve,null,Ae(c.value,T=>(m(),h("m3e-card",{key:T.id,variant:"outlined",class:$e(["series-card",{"is-pending":T.stages.length===0}])},[s("div",H1,[s("span",V1,u(T.icon),1),s("div",Q1,[s("div",K1,u(T.title),1),s("div",Y1,u(r(l)("learnSeriesStageCount",{count:T.stages.length})),1)])]),s("div",J1,[s("p",X1,u(T.summary),1),H(T)?(m(),h("div",Z1,[s("m3e-linear-progress-indicator",{class:"progress-bar",value:E.value[T.id].percent},null,8,e_),s("span",t_,u(r(l)("learnSeriesProgress",{done:E.value[T.id].done,total:E.value[T.id].total})),1)])):B("",!0)]),s("div",n_,[T.stages.length===0?(m(),h("span",s_,u(r(o)("learnSeriesPending")),1)):(m(),h(ve,{key:1},[A(T)&&!e.mobile?(m(),h("span",i_,u(D(T)),1)):B("",!0),A(T)&&!e.mobile?(m(),h("m3e-button",{key:1,variant:"outlined",size:"small",title:r(o)("toggleQuizCatalog"),onClick:de=>i("open-quiz-directory",T.id)},[w[15]||(w[15]=s("span",{slot:"icon",class:"material-symbols-rounded"},"fact_check",-1)),be(" "+u(r(o)("quizShort")),1)],8,o_)):B("",!0),s("m3e-icon-button",{variant:"tonal",title:r(o)("learnEnterSeries"),onClick:de=>i("open-series",T.id)},[...w[16]||(w[16]=[s("span",{class:"material-symbols-rounded"},"arrow_forward",-1)])],8,a_)],64))])],2))),128))]))])]))}}),l_=pt(r_,[["__scopeId","data-v-1d07c4f5"]]),d_={key:0,class:"tutorial-mobile-topbar"},u_=["title"],c_=["title"],p_={class:"material-symbols-rounded"},m_={class:"tutorial-body"},f_={key:3,class:"tutorial-open-split-fab-wrap"},g_=["title"],h_={slot:"label"},Tr="python_you_tutorial_session",v_="python_you_last_series",Er="python_you_completed_topics",y_=ct({__name:"TutorialView",props:{activeTopicIdProp:{},codeTheme:{},mobile:{type:Boolean},dark:{type:Boolean}},emits:["load-code-to-editor","contextmenu-tutorial","update-active-topic","open-editor-pane","toggle-theme"],setup(e,{expose:t,emit:n}){const i=e,o=n,{t:l}=xt(),c=S=>`python_you_last_series_topic_${S}`,p=S=>{var _e,R;const O=[];for(const _ of S.stages)(_e=_.topics)==null||_e.forEach(W=>O.push(W.id)),(R=_.subcategories)==null||R.forEach(W=>W.topics.forEach(le=>O.push(le.id)));return O},f=S=>{var O,_e,R;for(const _ of S.stages){const W=((O=_.topics)==null?void 0:O[0])||((R=(_e=_.subcategories)==null?void 0:_e[0])==null?void 0:R.topics[0]);if(W)return W.id}return null},y=S=>{const O=Le.getItem(c(S.id));return O&&p(S).includes(O)?O:f(S)},D=(()=>{try{const S=Le.getItem(Tr);if(S){const O=JSON.parse(S),_e=O.seriesId?Us(O.seriesId):void 0;if(_e&&_e.stages.length>0)return{seriesId:_e.id,mode:O.mode==="quiz-directory"||O.mode==="quiz"?O.mode:"article",topicId:O.topicId}}}catch{}return{seriesId:null,mode:"article",topicId:""}})(),A=D.seriesId?Us(D.seriesId):void 0,v=i.activeTopicIdProp?go(i.activeTopicIdProp):void 0,H=Le.getItem("python_you_last_tutorial_topic"),J=P(i.activeTopicIdProp||(A&&p(A).includes(D.topicId)?D.topicId:"")||H||"p1_home"),ee=P(!!i.mobile),I=P(null);let C=0;const w=P(""),T=P((v==null?void 0:v.id)??(A==null?void 0:A.id)??null),de=M(()=>Us(T.value)),X=M(()=>{var S;return((S=de.value)==null?void 0:S.stages)||[]}),me=M(()=>{var S;return((S=de.value)==null?void 0:S.title)||""}),ce=S=>{const O=Us(S);if(!O||O.stages.length===0)return;T.value=S,Q.value="article",I.value=null,w.value="";const _e=y(O);_e&&(J.value=_e,Le.setItem("python_you_last_tutorial_topic",_e),o("update-active-topic",_e))},oe=()=>{T.value=null,Q.value="article",Y.value=[],I.value=null,w.value=""},te=S=>{const O=go(S.topicId);O&&(Q.value!=="article"&&Z.value&&(w.value=Z.value),T.value=O.id,Ce(S.topicId),I.value=S.sectionIndex===void 0&&!S.term?null:{...S,nonce:++C})},qe=S=>{i.mobile||(T.value&&se(),ce(S),T.value===S&&(Z.value=J.value,w.value="",Q.value="quiz-directory",ne()))},Ke=()=>{i.mobile||T.value&&qe(T.value)},Me=P(new Set),We=()=>{try{const S=Le.getItem(Er);if(S){const O=JSON.parse(S);Array.isArray(O)&&(Me.value=new Set(O))}}catch{}};We();const ue=S=>{Me.value.has(S)?Me.value.delete(S):Me.value.add(S),Le.setItem(Er,JSON.stringify(Array.from(Me.value)))};Re(()=>i.activeTopicIdProp,S=>{if(!S)return;const O=go(S);O&&O.id!==T.value&&(T.value=O.id,Q.value="article",Z.value=""),J.value=S}),t({openQuizExternally:S=>{i.mobile||Oe(S)}}),Re(T,S=>{S&&Le.setItem(v_,S)},{immediate:!0}),Re(J,S=>{S&&(Le.setItem("python_you_last_tutorial_topic",S),T.value&&Le.setItem(c(T.value),S))});const ge=M(()=>{const S=[];for(const O of X.value)if(O.topics&&S.push(...O.topics),O.subcategories)for(const _e of O.subcategories)_e.topics&&S.push(..._e.topics);return S}),G=M(()=>{const S=ge.value.find(O=>O.id===J.value);return S||ge.value[0]}),Q=P(i.mobile?"article":D.mode),Z=P(!i.mobile&&D.mode!=="article"?D.topicId:""),N=P(0);Re(Q,S=>{S!=="article"&&(I.value=null)}),Re([T,Q,()=>J.value,Z],()=>{const S={seriesId:T.value,mode:Q.value,topicId:Q.value==="article"?J.value:Z.value};Le.setItem(Tr,JSON.stringify(S))},{immediate:!0});const ie=M(()=>{N.value;const S={};for(const O of ge.value){const _e=Ss(O.id);_e.answered>0&&(S[O.id]={correct:_e.correct,total:_e.total})}return S}),ne=()=>{N.value++,We()},Y=P([]),V=()=>({seriesId:T.value,mode:Q.value,topicId:Q.value==="article"?J.value:Z.value}),se=()=>{if(!T.value)return;const S=V(),O=Y.value[Y.value.length-1];O&&O.seriesId===S.seriesId&&O.mode===S.mode&&O.topicId===S.topicId||(Y.value.push(S),Y.value.length>50&&Y.value.shift())},j=S=>{const O=S.seriesId?Us(S.seriesId):void 0;O&&(T.value=O.id),S.topicId&&(J.value=S.topicId,Le.setItem("python_you_last_tutorial_topic",S.topicId),o("update-active-topic",S.topicId)),S.mode!=="article"&&(Z.value=S.topicId),Q.value=S.mode,I.value=null,w.value="",ne()},U=()=>{const S=Y.value.pop();if(S){j(S);return}Q.value!=="article"?it():oe()},re=S=>{!S||S===T.value||Q.value!=="article"&&!window.confirm(l("confirmLeaveQuiz"))||(se(),ce(S))},Ce=S=>{(S!==J.value||Q.value!=="article")&&se(),I.value=null,J.value=S,Q.value="article",ee.value=!!i.mobile,Le.setItem("python_you_last_tutorial_topic",S),o("update-active-topic",S)},Oe=S=>{i.mobile||(se(),S&&(Z.value=S,J.value=S,Le.setItem("python_you_last_tutorial_topic",S),o("update-active-topic",S)),w.value="",Q.value="quiz",ne())},it=()=>{Z.value&&(J.value=Z.value,Le.setItem("python_you_last_tutorial_topic",Z.value),o("update-active-topic",Z.value)),Q.value="article",ne()},ut=()=>{if(i.mobile)return;const S=w.value;S&&(w.value="",Oe(S))},gt=S=>{o("load-code-to-editor",S)};return(S,O)=>(m(),h("div",{class:$e(["tutorial-main-view",{"is-mobile":e.mobile}])},[e.mobile?(m(),h("header",d_,[s("m3e-icon-button",{size:"small",variant:"standard",title:ee.value?r(l)("tutorialExpandCatalog"):r(l)("tutorialCollapseCatalog"),onClick:O[0]||(O[0]=_e=>ee.value=!ee.value)},[...O[8]||(O[8]=[s("span",{class:"material-symbols-rounded"},"menu",-1)])],8,u_),O[9]||(O[9]=s("div",{class:"tutorial-mobile-brand"},[be("Python You "),s("em",null,"教程")],-1)),s("m3e-icon-button",{size:"small",variant:"standard",title:e.dark?r(l)("themeLight"):r(l)("themeDark"),onClick:O[1]||(O[1]=_e=>o("toggle-theme"))},[s("span",p_,u(e.dark?"light_mode":"dark_mode"),1)],8,c_)])):B("",!0),s("div",m_,[T.value?(m(),h(ve,{key:1},[Fe(Vv,{"active-topic-id":Q.value==="article"?J.value:Z.value,collapsed:ee.value,"completed-topics":Me.value,"quiz-stats":ie.value,stages:X.value,"series-id":T.value||"",mode:Q.value==="article"?"article":"quiz",mobile:e.mobile,onSelectTopic:Ce,onOpenTopic:te,onOpenQuiz:Oe,onOpenQuizDirectory:Ke,onSelectSeries:re,onToggleCollapse:O[2]||(O[2]=_e=>ee.value=!ee.value),onBackToTutorial:it},null,8,["active-topic-id","collapsed","completed-topics","quiz-stats","stages","series-id","mode","mobile"]),Q.value==="article"?(m(),tt(Pl,{key:0,topic:G.value,"is-completed":Me.value.has(J.value),stages:X.value,"series-title":me.value,"code-theme":e.codeTheme,"search-target":I.value,"return-to-quiz-topic-id":w.value,mobile:e.mobile,"back-mode":"previous",onSelectTopic:Ce,onLoadCodeToEditor:gt,onToggleCompleted:O[3]||(O[3]=_e=>ue(J.value)),onOpenQuiz:O[4]||(O[4]=_e=>Oe(J.value)),onReturnToQuiz:ut,onContextmenuTutorial:O[5]||(O[5]=_e=>o("contextmenu-tutorial",_e)),onBackToHome:oe,onBack:U},null,8,["topic","is-completed","stages","series-title","code-theme","search-target","return-to-quiz-topic-id","mobile"])):!e.mobile&&Q.value==="quiz-directory"?(m(),tt(Pb,{key:1,stages:X.value,"series-title":me.value,"series-id":T.value||"","active-topic-id":Z.value,onOpenQuiz:Oe,onBack:U,onBackToTutorial:it,onBackToHome:oe},null,8,["stages","series-title","series-id","active-topic-id"])):e.mobile?B("",!0):(m(),tt(P1,{key:2,"topic-id":Z.value,stages:X.value,"series-title":me.value,onBack:U,onBackToTutorial:it,onBackToHome:oe,onLoadCodeToEditor:gt,onResultsChanged:ne,onNextTopic:Ce},null,8,["topic-id","stages","series-title"]))],64)):(m(),tt(l_,{key:0,"completed-topics":Me.value,mobile:e.mobile,onOpenSeries:ce,onOpenQuizDirectory:qe,onOpenTopic:te},null,8,["completed-topics","mobile"])),e.mobile&&!ee.value?(m(),h("div",{key:2,class:"tutorial-tree-backdrop",onClick:O[6]||(O[6]=_e=>ee.value=!0)})):B("",!0),e.mobile?B("",!0):(m(),h("div",f_,[s("m3e-fab",{class:"tutorial-open-split-fab",size:"small",variant:"secondary-container",extended:"",title:Q.value==="article"?r(l)("openTutorialPane"):r(l)("openQuizPane"),onClick:O[7]||(O[7]=_e=>o("open-editor-pane"))},[O[10]||(O[10]=s("span",{class:"material-symbols-rounded"},"open_in_new",-1)),s("span",h_,u(Q.value==="article"?r(l)("openTutorialPane"):r(l)("openQuizPane")),1)],8,g_)]))])],2))}}),b_=pt(y_,[["__scopeId","data-v-f0102bc9"]]),__={class:"task-scroll"},x_={class:"task-heading"},w_={class:"task-number"},k_={class:"task-type"},T_={key:0,class:"task-status"},E_={class:"task-question"},I_={key:0,class:"task-hint"},S_={key:1,class:"task-code-block"},C_={class:"task-block-title"},P_={class:"task-code"},$_={key:2,class:"task-expected-block"},q_={class:"task-block-title"},R_={class:"task-expected"},L_={class:"task-footer"},A_={class:"task-actions"},O_={slot:"icon",class:"material-symbols-rounded"},z_=ct({__name:"QuizTaskPanel",props:{topicId:{},topicTitle:{},questionId:{},questionNumber:{},question:{},hint:{},starterCode:{},expectedOutput:{},passed:{type:Boolean}},emits:["return-to-quiz","check-answer"],setup(e,{emit:t}){const n=t,{t:i,tf:o}=xt();return(l,c)=>(m(),h("section",{class:$e(["quiz-task-pane",{"is-passed":e.passed}])},[s("div",__,[s("div",x_,[s("span",w_,u(e.questionNumber?r(o)("questionIndexText",{n:e.questionNumber}):r(i)("quizTaskTitle")),1),s("span",k_,u(r(i)("questionTypeCode")),1),e.passed?(m(),h("span",T_,[c[2]||(c[2]=s("span",{class:"material-symbols-rounded"},"check_circle",-1)),be(" "+u(r(i)("codePassed")),1)])):B("",!0)]),s("p",E_,[Fe(ht,{text:e.question},null,8,["text"])]),e.hint?(m(),h("p",I_,[Fe(ht,{text:e.hint},null,8,["text"])])):B("",!0),e.starterCode?(m(),h("div",S_,[s("div",C_,[c[3]||(c[3]=s("span",{class:"material-symbols-rounded"},"code",-1)),be(" "+u(r(i)("quizTaskCode")),1)]),s("pre",P_,[s("code",null,u(e.starterCode),1)])])):B("",!0),e.expectedOutput?(m(),h("div",$_,[s("div",q_,[c[4]||(c[4]=s("span",{class:"material-symbols-rounded"},"output",-1)),be(" "+u(r(i)("quizTaskExpected")),1)]),s("pre",R_,[s("code",null,u(e.expectedOutput),1)])])):B("",!0)]),s("footer",L_,[s("div",A_,[s("m3e-button",{variant:"text",size:"small",onClick:c[0]||(c[0]=p=>n("return-to-quiz"))},[c[5]||(c[5]=s("span",{slot:"icon",class:"material-symbols-rounded"},"arrow_back",-1)),be(" "+u(r(i)("returnToQuiz")),1)]),c[6]||(c[6]=s("span",{class:"task-actions-spacer"},null,-1)),s("m3e-button",{variant:"filled",size:"small",class:$e(["task-check",{"is-passed":e.passed}]),onClick:c[1]||(c[1]=p=>n("check-answer"))},[s("span",O_,u(e.passed?"check_circle":"task_alt"),1),be(" "+u(e.passed?r(i)("quizAnswerCorrectDesc"):r(i)("checkAnswer")),1)],2)])])],2))}}),N_=pt(z_,[["__scopeId","data-v-f74ca7c4"]]),D_={class:"tutorial-editor-header"},M_={class:"tutorial-breadcrumb-series"},F_={class:"tutorial-breadcrumb-topic"},W_={key:1,class:"tutorial-task-heading"},U_={class:"tutorial-breadcrumb-series"},j_={class:"tutorial-breadcrumb-topic"},B_=["title"],G_={slot:"icon",class:"material-symbols-rounded"},H_=["for"],V_=["id"],Q_=["onClick"],K_={key:2,class:"tutorial-editor-empty"},Ir="python_you_completed_topics",Y_=ct({__name:"TutorialReaderPane",props:{topicId:{},codeTheme:{},collapsed:{type:Boolean},quizTask:{}},emits:["collapse","return-to-quiz","check-answer","load-code-to-editor","open-quiz","select-topic","contextmenu-tutorial"],setup(e,{emit:t}){const n=e,i=t,{t:o}=xt(),l=P(new Set),c=P(null),p=P(null),f=()=>{try{const C=Le.getItem(Ir);if(!C)return;const w=JSON.parse(C);Array.isArray(w)&&(l.value=new Set(w))}catch{}},y=C=>{l.value.has(C)?l.value.delete(C):l.value.add(C),Le.setItem(Ir,JSON.stringify(Array.from(l.value)))};f();const E=M(()=>n.topicId?go(n.topicId):void 0),A=M(()=>{var C;if(!E.value||!n.topicId)return null;for(const w of E.value.stages){const T=(C=w.topics)==null?void 0:C.find(de=>de.id===n.topicId);if(T)return T;for(const de of w.subcategories||[]){const X=de.topics.find(me=>me.id===n.topicId);if(X)return X}}return null}),v=M(()=>!!n.topicId&&l.value.has(n.topicId)),H=C=>{var T,de;const w=[];for(const X of C.stages)(T=X.topics)==null||T.forEach(me=>w.push(me)),(de=X.subcategories)==null||de.forEach(me=>me.topics.forEach(ce=>w.push(ce)));return w},J=M(()=>Js().filter(C=>H(C).length>0)),ee=()=>{var T;const C=p.value,w=c.value;if(!(!C||!w||!C.show)){if(C.isOpen){(T=C.hide)==null||T.call(C);return}window.setTimeout(()=>{var de;(de=C.show)==null||de.call(C,w)},0)}},I=C=>{var w,T;(T=(w=p.value)==null?void 0:w.hideAll)==null||T.call(w,!0),i("select-topic",C)};return(C,w)=>{var T,de,X;return m(),h("div",{class:$e(["tutorial-editor-pane",{"is-collapsed":e.collapsed}])},[s("div",D_,[e.quizTask?(m(),h("div",W_,[w[10]||(w[10]=s("span",{class:"material-symbols-rounded tutorial-task-icon"},"fact_check",-1)),s("span",U_,u(r(o)("quizTaskTitle")),1),w[11]||(w[11]=s("span",{class:"tutorial-breadcrumb-sep"},"/",-1)),s("span",j_,u(e.quizTask.topicTitle),1)])):(m(),h("button",{key:0,ref_key:"breadcrumbRef",ref:c,class:"tutorial-breadcrumb",type:"button",onClick:et(ee,["stop"])},[w[9]||(w[9]=s("span",{class:"material-symbols-rounded tutorial-breadcrumb-arrow"},"menu",-1)),s("span",M_,u(((T=E.value)==null?void 0:T.title)||r(o)("tutorialEditorPaneEmptyTitle")),1),A.value?(m(),h(ve,{key:0},[w[8]||(w[8]=s("span",{class:"tutorial-breadcrumb-sep"},"/",-1)),s("span",F_,u(A.value.title),1)],64)):B("",!0)],512)),s("m3e-icon-button",{class:"tutorial-collapse-btn",size:"extra-small",title:r(o)("collapseTutorialPane"),onClick:w[0]||(w[0]=me=>i("collapse"))},[...w[12]||(w[12]=[s("span",{class:"material-symbols-rounded-fill"},"right_panel_close",-1)])],8,B_)]),s("m3e-menu",{ref_key:"pickerMenuRef",ref:p,id:"tutorialPickerMenu",class:"tutorial-picker-menu","position-x":"after","position-y":"below"},[(m(!0),h(ve,null,Ae(J.value,me=>(m(),h("m3e-menu-item",{key:me.id},[s("span",G_,u(me.icon||"school"),1),s("m3e-menu-trigger",{for:`tutorial-picker-${me.id}`},u(me.title),9,H_)]))),128))],512),(m(!0),h(ve,null,Ae(J.value,me=>(m(),h("m3e-menu",{key:`sub-${me.id}`,id:`tutorial-picker-${me.id}`,class:"tutorial-picker-menu","position-x":"after","position-y":"below"},[(m(!0),h(ve,null,Ae(H(me),ce=>(m(),h("m3e-menu-item",{key:ce.id,onClick:oe=>I(ce.id)},[s("span",null,u(ce.title),1)],8,Q_))),128))],8,V_))),128)),e.quizTask?(m(),tt(N_,{key:0,"topic-id":e.quizTask.topicId,"topic-title":e.quizTask.topicTitle,"question-id":e.quizTask.questionId,"question-number":e.quizTask.questionNumber,question:e.quizTask.question,hint:e.quizTask.hint,"starter-code":e.quizTask.starterCode,"expected-output":e.quizTask.expectedOutput,passed:e.quizTask.passed,onReturnToQuiz:w[1]||(w[1]=me=>i("return-to-quiz")),onCheckAnswer:w[2]||(w[2]=me=>i("check-answer"))},null,8,["topic-id","topic-title","question-id","question-number","question","hint","starter-code","expected-output","passed"])):A.value?(m(),tt(Pl,{key:1,topic:A.value,"is-completed":v.value,stages:((de=E.value)==null?void 0:de.stages)||[],"series-title":((X=E.value)==null?void 0:X.title)||"","code-theme":e.codeTheme,"search-target":null,"return-to-quiz-topic-id":"","show-toc-drawer":!1,embedded:"",onSelectTopic:w[3]||(w[3]=me=>i("select-topic",me)),onLoadCodeToEditor:w[4]||(w[4]=me=>i("load-code-to-editor",me)),onToggleCompleted:w[5]||(w[5]=me=>n.topicId&&y(n.topicId)),onOpenQuiz:w[6]||(w[6]=me=>i("open-quiz",me)),onReturnToQuiz:()=>{},onContextmenuTutorial:w[7]||(w[7]=me=>i("contextmenu-tutorial",me)),onBackToHome:()=>{}},null,8,["topic","is-completed","stages","series-title","code-theme"])):(m(),h("div",K_,[w[13]||(w[13]=s("span",{class:"material-symbols-rounded tutorial-editor-empty-icon"},"menu_book",-1)),s("h3",null,u(r(o)("tutorialEditorPaneEmptyTitle")),1),s("p",null,u(r(o)("tutorialEditorPaneEmptyText")),1)]))],2)}}}),J_=pt(Y_,[["__scopeId","data-v-b3c12dd0"]]),Rl=window.matchMedia("(prefers-color-scheme: dark)"),Ll=P(Rl.matches);Rl.addEventListener("change",e=>{Ll.value=e.matches});function Al(e,t){return e==="system"?t==="dark"||t==="system"&&Ll.value?"github-dark":"github-light":e||"github-dark"}const gs={available(){return we.available()},check(){return Qe("check_update")},download(e,t){return Qe("download_update",{url:e,expectedSha256:t})},cancelDownload(){return Qe("cancel_update_download")},replaceAndRestart(){return Qe("replace_and_restart")},onProgress(e){return $i("download-progress",t=>e(t.payload))}},Fn=ws({checking:!1,info:null});async function X_(){if(!(!gs.available()||Fn.checking)){Fn.checking=!0;try{Fn.info=await gs.check()}catch{}finally{Fn.checking=!1}}}var Sr;(function(e){e.Nsis="nsis",e.Msi="msi",e.Deb="deb",e.Rpm="rpm",e.AppImage="appimage",e.App="app"})(Sr||(Sr={}));async function Z_(){return Qe("plugin:app|version")}const ex={class:"editor-preview-container"},tx={key:0,class:"preview-line-numbers"},nx={class:"preview-code-area"},sx=["innerHTML"],Cr=`# Python You 实时编辑器配置预览
def calculate_factorial(n: int) -> int:
    """计算非负整数的阶乘示例"""
    if n <= 1:
        return 1
    return n * calculate_factorial(n - 1)

result = calculate_factorial(5)
print(f"5! = {result}")`,ix=ct({__name:"EditorPreview",props:{config:{},codeTheme:{}},setup(e){const t=e,n=M(()=>{try{return mn.highlight(Cr,{language:"python"}).value}catch{return Cr}}),i=M(()=>`theme-${t.codeTheme||t.config.codeTheme||"github-dark"}`);return(o,l)=>(m(),h("div",ex,[s("div",{class:$e(["preview-editor-body",i.value])},[e.config.showLineNumbers!==!1?(m(),h("div",tx)):B("",!0),s("div",nx,[s("pre",{class:"preview-code-pre",style:en({fontSize:`${e.config.fontSize||14}px`,tabSize:e.config.tabSize||4})},[s("code",{class:"hljs",innerHTML:n.value},null,8,sx)],4)])],2)]))}}),ox=pt(ix,[["__scopeId","data-v-f7c74c6a"]]),ax=["open"],rx={slot:"header",class:"permission-title-row"},lx={class:"permission-title"},dx={class:"permission-body"},ux={class:"permission-lead"},cx={key:0,variant:"segmented",class:"permission-list"},px={slot:"leading",class:"material-symbols-rounded permission-item-icon"},mx={slot:"supporting-text"},fx={variant:"error",class:"permission-warning"},gx={slot:"label"},hx={slot:"actions",class:"permission-actions"},vx=ct({__name:"PluginPermissionDialog",props:{open:{type:Boolean},plugin:{}},emits:["confirm","cancel"],setup(e,{emit:t}){const n=e,i=t,{t:o}=xt(),l=M(()=>{var f;return((f=n.plugin)==null?void 0:f.manifest.permissions)||[]}),c=f=>o(`pluginPerm_${f.replace(":","_")}`),p=f=>f.startsWith("workspace:")?"folder":f.startsWith("editor:")?"edit_note":f.startsWith("ui:")?"widgets":f.startsWith("theme:")?"palette":f.startsWith("tutorials:")?"school":f==="python:run"?"play_circle":f==="storage"?"database":"extension";return(f,y)=>{var E;return m(),h("m3e-dialog",{class:"permission-dialog",open:e.open,onCancel:y[2]||(y[2]=D=>i("cancel")),onClosed:y[3]||(y[3]=D=>i("cancel"))},[s("span",rx,[y[4]||(y[4]=s("span",{class:"material-symbols-rounded permission-title-icon"},"shield_person",-1)),s("span",lx,u(r(o)("pluginEnableTitle")),1)]),s("div",dx,[s("p",ux,u(r(o)("pluginEnableMessage").replace("{name}",((E=e.plugin)==null?void 0:E.manifest.name)||"")),1),l.value.length>0?(m(),h("m3e-list",cx,[(m(!0),h(ve,null,Ae(l.value,D=>(m(),h("m3e-list-item",{key:D},[s("span",px,u(p(D)),1),s("span",null,u(c(D)),1),s("span",mx,u(D),1)]))),128))])):(m(),tt(fn,{key:1,icon:"lock_open",text:r(o)("pluginNoPermissions")},null,8,["text"])),s("m3e-callout",fx,[y[5]||(y[5]=s("span",{slot:"icon",class:"material-symbols-rounded"},"warning",-1)),s("span",gx,u(r(o)("pluginTrustedWarningTitle")),1),be(" "+u(r(o)("pluginTrustedWarning")),1)])]),s("div",hx,[s("m3e-button",{variant:"text",size:"small",onClick:y[0]||(y[0]=D=>i("cancel"))},u(r(o)("cancel")),1),s("m3e-button",{variant:"filled",size:"small",onClick:y[1]||(y[1]=D=>i("confirm"))},u(r(o)("pluginEnableConfirm")),1)])],40,ax)}}}),yx=pt(vx,[["__scopeId","data-v-2f5a3df9"]]),bx={class:"plugin-settings"},_x={class:"plugin-header"},xx={class:"plugin-title"},wx={class:"plugin-subtitle"},kx={class:"plugin-header-actions"},Tx=["disabled"],Ex={slot:"icon",class:"material-symbols-rounded"},Ix={class:"plugin-tabs density-3",variant:"primary"},Sx=["selected","onClick"],Cx=["placeholder"],Px={key:1,class:"plugin-list"},$x={slot:"leading",class:"material-symbols-rounded plugin-row-icon"},qx={class:"plugin-row-title-line"},Rx={class:"plugin-row-title"},Lx={class:"plugin-version"},Ax={class:"plugin-row-desc"},Ox={slot:"supporting-text",class:"plugin-row-support"},zx={class:"plugin-row-meta"},Nx={key:0},Dx={class:"plugin-perm-count"},Mx={key:0,class:"plugin-row-details"},Fx={class:"plugin-detail-line"},Wx={key:0,class:"plugin-detail-line"},Ux={class:"plugin-detail-key"},jx={key:1,class:"plugin-perm-chips"},Bx={key:2,class:"plugin-muted"},Gx={key:3,class:"plugin-note"},Hx={key:4,class:"plugin-detail-actions"},Vx=["onClick"],Qx={class:"plugin-subheading"},Kx={variant:"outlined",class:"plugin-theme-field"},Yx=["selected"],Jx=["value","selected"],Xx={class:"plugin-subheading"},Zx={class:"plugin-setting-list"},ew={key:0,slot:"supporting-text",class:"plugin-setting-hint"},tw={slot:"trailing",class:"plugin-setting-control"},nw=["checked","onChange"],sw=["onChange"],iw=["value","selected"],ow={key:2,variant:"outlined",class:"plugin-setting-field"},aw=["value","aria-label","min","max","step","onChange"],rw={key:3,variant:"outlined",class:"plugin-setting-field"},lw=["value","placeholder","aria-label","onChange"],dw=["title","onClick"],uw={slot:"trailing",class:"plugin-row-actions"},cw=["checked","onChange"],pw=["title","onClick"],mw=["title","onClick"],fw=["title","onClick"],gw=["title","onClick"],hw={class:"material-symbols-rounded"},vw=["open"],yw={slot:"header",class:"plugin-dialog-title-row"},bw={class:"plugin-dialog-title"},_w={class:"plugin-dialog-text"},xw={slot:"actions",class:"plugin-dialog-actions"},ww=ct({__name:"PluginSettingsView",props:{config:{}},setup(e){const t=e,{t:n,tf:i}=xt(),o=P("all"),l=P(""),c=P(new Set),p=P(!1),f=P(null),y=P(null),E=G=>Eo(G),D=M(()=>Rc.value),A=M(()=>D.value.filter(G=>G.enabled).length),v=M(()=>dl()),H=M(()=>Fc()),J=M(()=>[{id:"all",label:`${n("pluginFilterAll")} ${D.value.length}`},{id:"active",label:`${n("pluginFilterActive")} ${A.value}`},{id:"inactive",label:`${n("pluginFilterInactive")} ${D.value.length-A.value}`}]),ee=M(()=>{const G=l.value.trim().toLowerCase();return D.value.filter(Q=>o.value==="active"&&!Q.enabled||o.value==="inactive"&&Q.enabled?!1:G?Q.manifest.name.toLowerCase().includes(G)||Q.manifest.description.toLowerCase().includes(G)||Q.manifest.id.toLowerCase().includes(G):!0)}),I=G=>v.value.filter(Q=>Q.pluginId===G),C=G=>{var Q;return((Q=H.value.find(Z=>Z.pluginId===G))==null?void 0:Q.schema)||[]},w=G=>(ic.value[G.manifest.id]||0)>0?"error":G.enabled?"active":mo(G).length>0?"pending":"disabled",T=G=>n(G==="active"?"pluginStatusActive":G==="error"?"pluginStatusError":G==="pending"?"pluginStatusPending":"pluginStatusDisabled"),de=G=>{const Q=new Set(c.value);Q.has(G)?Q.delete(G):Q.add(G),c.value=Q},X=async()=>{if(!p.value){p.value=!0;try{const G=await fo();E(G.ok?G.skipped>0?i("pluginScannedWithSkipped",{count:G.count,skipped:G.skipped}):i("pluginScanned",{count:G.count}):i("pluginScanFailed",{error:G.error||""}))}finally{p.value=!1}}},me=(G,Q)=>{if(!Q){Jo(G.manifest.id,!1),E(i("pluginDisabledToast",{name:G.manifest.name}));return}if(mo(G).length>0){f.value=G;return}Jo(G.manifest.id,!0)&&E(i("pluginEnabledToast",{name:G.manifest.name}))},ce=()=>{const G=f.value;G&&(or(G.manifest.id),Jo(G.manifest.id,!0)&&E(i("pluginEnabledToast",{name:G.manifest.name})),f.value=null)},oe=()=>{const G=y.value;G&&(Oc(G.manifest.id)&&E(i("pluginUninstalled",{name:G.manifest.name})),y.value=null)},te=async G=>{await X(),E(`${n("pluginReloadedToast")} · ${G.manifest.name}`)},qe=async G=>{const Q=(G==null?void 0:G.dir)||hc();if(!Q){E(n("pluginFolderUnavailable"));return}try{await we.openPath(Q)}catch{E(n("pluginFolderUnavailable"))}},Ke=G=>{const Q=String(G.target.value||"");t.config.pluginThemeId=!Q||Q==="__system__"?void 0:Q},Me=(G,Q)=>il(G,Q.key,Q.default),We=(G,Q,Z)=>{const N=Z.target;let ie=N.checked;Q.type==="number"?ie=Number(N.value):(Q.type==="select"||Q.type==="string")&&(ie=N.value),ra(G,Q.key,ie)},ue=(G,Q)=>{ra(G,Q.key,Q.default)},pe=G=>n(`pluginPerm_${G.replace(":","_")}`),ge=G=>{or(G.manifest.id),E(i("pluginEnabledToast",{name:G.manifest.name}))};return(G,Q)=>{var Z;return m(),h("div",bx,[s("header",_x,[s("div",null,[s("h2",xx,u(r(n)("pluginSettings")),1),s("p",wx,u(r(n)("pluginSettingsSubtitle")),1)]),s("div",kx,[s("m3e-button",{variant:"outlined",size:"small",disabled:p.value,onClick:X},[s("span",Ex,u(p.value?"progress_activity":"refresh"),1),be(" "+u(r(n)("pluginActionScan")),1)],8,Tx),s("m3e-button",{variant:"outlined",size:"small",onClick:Q[0]||(Q[0]=N=>qe())},[Q[7]||(Q[7]=s("span",{slot:"icon",class:"material-symbols-rounded"},"folder_open",-1)),be(" "+u(r(n)("pluginActionOpenFolder")),1)])])]),s("m3e-tabs",Ix,[(m(!0),h(ve,null,Ae(J.value,N=>(m(),h("m3e-tab",{key:N.id,selected:o.value===N.id,onClick:ie=>o.value=N.id},u(N.label),9,Sx))),128))]),s("m3e-search-bar",{class:"plugin-search",clearable:"",onClear:Q[2]||(Q[2]=N=>l.value="")},[Q[8]||(Q[8]=s("span",{slot:"leading",class:"material-symbols-rounded"},"search",-1)),Ct(s("input",{slot:"input","onUpdate:modelValue":Q[1]||(Q[1]=N=>l.value=N),placeholder:r(n)("pluginSearchPlaceholder")},null,8,Cx),[[tn,l.value]])],32),ee.value.length===0?(m(),tt(fn,{key:0,icon:D.value.length===0?"extension_off":"search_off",text:D.value.length===0?r(n)("pluginEmptyHint"):r(n)("pluginEmptyPluginList")},null,8,["icon","text"])):(m(),h("m3e-list",Px,[(m(!0),h(ve,null,Ae(ee.value,N=>(m(),h("m3e-list-item",{key:N.manifest.id,class:$e(["plugin-row",{"is-disabled":!N.enabled}])},[s("span",$x,u(N.manifest.icon||"extension"),1),s("div",qx,[s("span",Rx,u(N.manifest.name),1),s("span",Lx,"v"+u(N.manifest.version),1),s("span",{class:$e(["plugin-status",`is-${w(N)}`])},u(T(w(N))),3)]),s("div",Ax,u(N.manifest.description||"—"),1),s("div",Ox,[s("div",zx,[N.manifest.author?(m(),h("span",Nx,u(N.manifest.author),1)):B("",!0),s("span",Dx,u(r(i)("pluginPermissionsCount",{count:(N.manifest.permissions||[]).length})),1)]),c.value.has(N.manifest.id)?(m(),h("div",Mx,[s("div",Fx,[Q[9]||(Q[9]=s("span",{class:"plugin-detail-key"},"id",-1)),s("code",null,u(N.manifest.id),1)]),N.dir?(m(),h("div",Wx,[s("span",Ux,u(r(n)("pluginSourceDir")),1),s("code",null,u(N.dir),1)])):B("",!0),(N.manifest.permissions||[]).length>0?(m(),h("m3e-chip-set",jx,[(m(!0),h(ve,null,Ae(N.manifest.permissions||[],ie=>(m(),h("m3e-chip",{key:ie,class:$e({"is-missing":!N.grantedPermissions.includes(ie)})},u(pe(ie)),3))),128))])):(m(),h("span",Bx,u(r(n)("pluginNoPermissions")),1)),N.manifest.runtime==="isolated"?(m(),h("div",Gx,u(r(n)("pluginIsolatedNote")),1)):B("",!0),r(mo)(N).length>0?(m(),h("div",Hx,[s("m3e-button",{variant:"tonal",size:"small",onClick:ie=>ge(N)},u(r(n)("pluginActionRegrant")),9,Vx)])):B("",!0),I(N.manifest.id).length>0?(m(),h(ve,{key:5},[s("div",Qx,u(r(n)("pluginSectionThemes")),1),s("m3e-form-field",Kx,[s("m3e-select",{"panel-class":"theme-select-panel",onChange:Ke},[s("m3e-option",{value:"__system__",selected:!e.config.pluginThemeId},u(r(n)("themeSystem")),9,Yx),(m(!0),h(ve,null,Ae(I(N.manifest.id),ie=>(m(),h("m3e-option",{key:ie.theme.id,value:`${ie.pluginId}:${ie.theme.id}`,selected:e.config.pluginThemeId===`${ie.pluginId}:${ie.theme.id}`},u(ie.theme.name),9,Jx))),128))],32)])],64)):B("",!0),C(N.manifest.id).length>0?(m(),h(ve,{key:6},[s("div",Xx,u(r(n)("pluginSectionSettings")),1),s("m3e-list",Zx,[(m(!0),h(ve,null,Ae(C(N.manifest.id),ie=>(m(),h("m3e-list-item",{key:ie.key,class:"plugin-setting-row"},[s("div",null,u(ie.label),1),ie.description?(m(),h("div",ew,u(ie.description),1)):B("",!0),s("span",tw,[ie.type==="boolean"?(m(),h("m3e-switch",{key:0,checked:!!Me(N.manifest.id,ie),onChange:ne=>We(N.manifest.id,ie,ne)},null,40,nw)):ie.type==="select"?(m(),h("m3e-select",{key:1,onChange:ne=>We(N.manifest.id,ie,ne)},[(m(!0),h(ve,null,Ae(ie.options||[],ne=>(m(),h("m3e-option",{key:ne.value,value:ne.value,selected:Me(N.manifest.id,ie)===ne.value},u(ne.label),9,iw))),128))],40,sw)):ie.type==="number"?(m(),h("m3e-form-field",ow,[s("input",{type:"number",value:Me(N.manifest.id,ie),"aria-label":ie.label,min:ie.min,max:ie.max,step:ie.step,onChange:ne=>We(N.manifest.id,ie,ne)},null,40,aw)])):(m(),h("m3e-form-field",rw,[s("input",{type:"text",value:Me(N.manifest.id,ie),placeholder:ie.placeholder,"aria-label":ie.label,onChange:ne=>We(N.manifest.id,ie,ne)},null,40,lw)])),s("m3e-icon-button",{size:"extra-small",title:r(n)("pluginSettingReset"),onClick:ne=>ue(N.manifest.id,ie)},[...Q[10]||(Q[10]=[s("span",{class:"material-symbols-rounded"},"restart_alt",-1)])],8,dw)])]))),128))])],64)):B("",!0)])):B("",!0)]),s("span",uw,[s("m3e-switch",{checked:N.enabled,onChange:ie=>me(N,!!ie.target.checked)},null,40,cw),c.value.has(N.manifest.id)?B("",!0):(m(),h("m3e-icon-button",{key:0,size:"extra-small",title:r(n)("pluginActionReloadOne"),onClick:ie=>te(N)},[...Q[11]||(Q[11]=[s("span",{class:"material-symbols-rounded"},"refresh",-1)])],8,pw)),c.value.has(N.manifest.id)?B("",!0):(m(),h("m3e-icon-button",{key:1,size:"extra-small",title:r(n)("pluginActionReveal"),onClick:ie=>qe(N)},[...Q[12]||(Q[12]=[s("span",{class:"material-symbols-rounded"},"folder_open",-1)])],8,mw)),c.value.has(N.manifest.id)?B("",!0):(m(),h("m3e-icon-button",{key:2,size:"extra-small",title:r(n)("pluginActionRemove"),onClick:ie=>y.value=N},[...Q[13]||(Q[13]=[s("span",{class:"material-symbols-rounded"},"delete",-1)])],8,fw)),s("m3e-icon-button",{size:"extra-small",title:c.value.has(N.manifest.id)?r(n)("pluginActionCollapse"):r(n)("pluginActionDetails"),onClick:ie=>de(N.manifest.id)},[s("span",hw,u(c.value.has(N.manifest.id)?"expand_less":"expand_more"),1)],8,gw)])],2))),128))])),Fe(yx,{open:!!f.value,plugin:f.value,onConfirm:ce,onCancel:Q[3]||(Q[3]=N=>f.value=null)},null,8,["open","plugin"]),s("m3e-dialog",{open:!!y.value,onCancel:Q[5]||(Q[5]=N=>y.value=null),onClosed:Q[6]||(Q[6]=N=>y.value=null)},[s("span",yw,[Q[14]||(Q[14]=s("span",{class:"material-symbols-rounded plugin-dialog-icon"},"extension_off",-1)),s("span",bw,u(r(n)("pluginRemoveTitle")),1)]),s("p",_w,u(r(i)("pluginRemoveConfirm",{name:((Z=y.value)==null?void 0:Z.manifest.name)||""})),1),s("div",xw,[s("m3e-button",{variant:"text",size:"small",onClick:Q[4]||(Q[4]=N=>y.value=null)},u(r(n)("cancel")),1),s("m3e-button",{variant:"filled",size:"small",onClick:oe},u(r(n)("pluginRemove")),1)])],40,vw)])}}}),kw=pt(ww,[["__scopeId","data-v-b3e7c826"]]),Tw={class:"settings-shell"},Ew={class:"settings-main-view"},Iw={class:"settings-nav"},Sw={class:"settings-nav-header"},Cw={class:"settings-nav-scroll"},Pw={class:"settings-action-list"},$w=["onClick"],qw={class:"settings-nav-label"},Rw={class:"settings-content-pane"},Lw={class:"settings-content-wrapper"},Aw={key:0,class:"settings-page settings-page--editor"},Ow={class:"settings-group"},zw={class:"settings-group-title"},Nw={variant:"segmented"},Dw={slot:"supporting-text"},Mw={slot:"trailing",class:"settings-trailing font-size-trailing"},Fw={min:12,max:24,step:1,discrete:"",labelled:""},Ww=["value"],Uw={slot:"supporting-text"},jw={slot:"trailing",class:"settings-trailing"},Bw=["checked"],Gw={slot:"supporting-text"},Hw={slot:"trailing",class:"settings-trailing"},Vw={variant:"connected",size:"small",class:"settings-btn-group"},Qw=["selected"],Kw=["selected"],Yw={class:"settings-group"},Jw={class:"settings-group-title"},Xw={variant:"segmented"},Zw={slot:"supporting-text"},e0={slot:"trailing",class:"settings-trailing"},t0=["selected"],n0={slot:"label"},s0=["selected"],i0=["selected"],o0=["selected"],a0=["selected"],r0={slot:"label"},l0=["selected"],d0=["selected"],u0=["selected"],c0=["selected"],p0={key:1,class:"settings-page settings-page--application"},m0={class:"settings-group"},f0={class:"settings-group-title"},g0={variant:"segmented"},h0={slot:"supporting-text"},v0={slot:"trailing",class:"settings-trailing"},y0={variant:"connected",size:"small",class:"settings-btn-group"},b0=["selected"],_0=["selected"],x0=["selected"],w0={slot:"supporting-text"},k0={slot:"trailing",class:"settings-trailing"},T0={variant:"connected",size:"small",class:"settings-btn-group"},E0=["selected"],I0=["selected"],S0=["selected"],C0={key:0,class:"settings-group"},P0={class:"settings-group-title"},$0={variant:"segmented"},q0={slot:"supporting-text"},R0={slot:"trailing",class:"settings-trailing"},L0=["checked"],A0={key:2,class:"settings-page settings-page--runtime"},O0={class:"settings-group"},z0={class:"settings-group-title"},N0={variant:"segmented"},D0={slot:"supporting-text"},M0={slot:"trailing",class:"settings-trailing interpreter-trailing"},F0=["selected"],W0=["selected"],U0={slot:"label"},j0=["value","selected"],B0={class:"interp-option"},G0={key:0,class:"interp-path"},H0=["title"],V0={key:1,class:"interpreter-fixed"},Q0={class:"settings-group"},K0={class:"settings-group-title"},Y0={variant:"segmented"},J0={slot:"supporting-text"},X0={slot:"trailing",class:"settings-trailing"},Z0=["checked"],ek={key:3,class:"settings-page settings-page--plugins"},tk={key:4,class:"settings-page settings-page--about"},nk={class:"settings-group"},sk={class:"settings-group-title"},ik={variant:"segmented"},ok={slot:"supporting-text"},ak={slot:"trailing",class:"settings-trailing"},rk={key:0,class:"settings-group"},lk={class:"settings-group-title"},dk={variant:"segmented"},uk={slot:"supporting-text"},ck={slot:"trailing",class:"settings-trailing"},pk=["variant","disabled"],mk={slot:"icon",class:"material-symbols-rounded"},fk={slot:"supporting-text"},gk={slot:"trailing",class:"settings-trailing"},hk=["checked"],vk={key:5,class:"settings-page settings-page--data"},yk={class:"settings-group"},bk={class:"settings-group-title"},_k={variant:"segmented"},xk=["open"],wk={slot:"overline",class:"data-usage-overline"},kk={slot:"supporting-text"},Tk={slot:"items",class:"data-usage-categories"},Ek={class:"data-usage-row-head"},Ik={class:"material-symbols-rounded data-usage-row-icon"},Sk={class:"data-usage-row-label"},Ck={class:"data-usage-row-meta"},Pk=["value"],$k={class:"settings-group"},qk={class:"settings-group-title"},Rk={variant:"segmented"},Lk={slot:"supporting-text"},Ak={slot:"trailing",class:"settings-trailing"},Ok=["open"],zk={slot:"header",class:"settings-dialog-title-row"},Nk={class:"settings-dialog-title"},Dk={class:"settings-dialog-desc"},Mk={slot:"actions",class:"settings-dialog-actions"},Fk=["open","aria-label"],Wk={class:"update-dialog-body"},Uk={class:"update-dialog-status"},jk={class:"update-dialog-title"},Bk={class:"settings-dialog-desc"},Gk={class:"update-dialog-bottom"},Hk={key:0,class:"update-progress"},Vk={class:"update-progress-text"},Qk=["value"],Kk={key:1,class:"update-progress-bar",mode:"indeterminate"},Yk={class:"density-3 update-repo-list",variant:"segmented"},Jk={slot:"supporting-text"},Xk={class:"update-notes"},Zk={class:"update-notes-title"},eT={key:0,class:"update-notes-body"},tT={slot:"actions",class:"settings-dialog-actions"},nT={key:1,variant:"text",size:"small",disabled:""},Pr="python_you_settings_page",Gn="app-update",sT=ct({__name:"SettingsView",props:{config:{},updateDialogTrigger:{}},setup(e){var _e;const t=e,{t:n}=xt(),o=P((()=>{const R=Le.getItem(Pr);return R==="theme"||R==="plugins"&&!we.available()?"editor":R&&["editor","application","runtime","plugins","about","data"].includes(R)?R:"application"})()),l=M(()=>[{id:"application",icon:"apps",label:n("settingsNavApplication"),subtitle:we.available()?n("settingsPageApplicationSubtitle"):n("settingsPageApplicationSubtitleWeb")},{id:"editor",icon:"edit_note",label:n("settingsNavEditor"),subtitle:n("settingsPageEditorSubtitle")},{id:"runtime",icon:"terminal",label:n("settingsNavRuntime"),subtitle:n("settingsPageRuntimeSubtitle")},...we.available()?[{id:"plugins",icon:"extension",label:n("settingsNavPlugins"),subtitle:n("settingsPagePluginsSubtitle")}]:[],{id:"about",icon:"info",label:n("settingsNavAbout"),subtitle:we.available()?n("settingsPageAboutSubtitle"):n("settingsPageAboutSubtitleWeb")},{id:"data",icon:"database",label:n("settingsNavData"),subtitle:n("settingsPageDataSubtitle")}]),c=M(()=>l.value.find(R=>R.id===o.value)||l.value[0]),p=P(0);Re(o,R=>{Le.setItem(Pr,R),R==="data"&&p.value++});const f=R=>{const _=R.target;if(!_.selected){_.selected=!0;return}t.config.themeMode=_.dataset.mode},y=R=>{const _=R.target;if(!_.selected){_.selected=!0;return}t.config.contrastLevel=_.dataset.contrast},E=R=>{const _=R.target;if(!_.selected){_.selected=!0;return}t.config.tabSize=Number(_.dataset.size)},D=R=>{t.config.codeTheme=R.target.value},A=R=>{const _=R.target.value;typeof _=="number"&&!Number.isNaN(_)&&(t.config.fontSize=_)},v=M(()=>Al(t.config.codeTheme,t.config.themeMode)),H=M(()=>{var _;const R=t.config.interpreter||"auto";return R==="auto"?n("interpreterAuto"):R==="pyodide"?n("interpreterPyodide"):((_=lt.versions.value.find(W=>W.id===R))==null?void 0:_.label)||R}),J=async R=>{const _=R.target.value;t.config.interpreter=_,await lt.applyInterpreter(_)},ee=(R,_)=>{t.config[_]=!!R.target.checked},I=R=>ee(R,"enableWheelZoom"),C=R=>ee(R,"demoMode"),w=R=>ee(R,"disableUpdateCheck"),T=R=>ee(R,"detachedKeepLayout"),de=M(()=>{p.value;const R=[];try{const Te=new TextEncoder;for(let Ne=0;Ne<localStorage.length;Ne++){const Ye=localStorage.key(Ne);if(!Ye||!Ye.startsWith("python_you_"))continue;const nt=localStorage.getItem(Ye)??"";R.push({key:Ye,bytes:Te.encode(Ye+nt).length})}}catch{}const _=[{id:"tutorial",icon:"school",label:n("dataUsageTutorial"),description:n("dataUsageTutorialDesc"),prefixes:["python_you_completed_topics","python_you_last_tutorial_topic","python_you_last_series","python_you_tutorial_scroll_","python_you_tutorial_session"]},{id:"quiz",icon:"fact_check",label:n("dataUsageQuiz"),description:n("dataUsageQuizDesc"),prefixes:["python_you_quiz_answers","python_you_quiz_results"]},{id:"workspace",icon:"folder",label:n("dataUsageWorkspace"),description:n("dataUsageWorkspaceDesc"),prefixes:["python_you_workspace"]},{id:"session",icon:"edit_note",label:n("dataUsageSession"),description:n("dataUsageSessionDesc"),prefixes:["python_you_session"]},{id:"config",icon:"tune",label:n("dataUsageConfig"),description:n("dataUsageConfigDesc"),prefixes:["python_you_config","python_you_settings_page","python_you_welcome_shown"]},{id:"packages",icon:"package_2",label:n("dataUsagePackages"),description:n("dataUsagePackagesDesc"),prefixes:["python_you_installed_packages","python_you_recent_packages"]},{id:"plugins",icon:"extension",label:n("dataUsagePlugins"),description:n("dataUsagePluginsDesc"),prefixes:["python_you_plugins","python_you_plugin_config_","python_you_plugin_storage_"]}],W=new Set,le=_.map(Te=>{const Ne=R.filter(Ye=>!W.has(Ye.key)&&Te.prefixes.some(nt=>Ye.key.startsWith(nt)));return Ne.forEach(Ye=>W.add(Ye.key)),{id:Te.id,icon:Te.icon,label:Te.label,description:Te.description,bytes:Ne.reduce((Ye,nt)=>Ye+nt.bytes,0),percent:0}}),Pe=R.filter(Te=>!W.has(Te.key));Pe.length>0&&le.push({id:"other",icon:"more_horiz",label:n("dataUsageOther"),description:n("dataUsageOtherDesc"),bytes:Pe.reduce((Te,Ne)=>Te+Ne.bytes,0),percent:0});const Ee=R.reduce((Te,Ne)=>Te+Ne.bytes,0);for(const Te of le)Te.percent=Ee>0?Te.bytes/Ee*100:0;return{rows:le,total:Ee,count:R.length}}),X=P(!1),me=()=>{X.value=!0},ce=()=>{X.value=!1},oe=R=>{if(R<1024)return`${R} B`;const _=["KB","MB","GB"];let W=R/1024,le=0;for(;W>=1024&&le<_.length-1;)W/=1024,le++;return`${W>=10?Math.round(W):W.toFixed(1)} ${_[le]}`},te=R=>R===0?"0%":R<1?"<1%":`${Math.round(R)}%`,qe=P(""),Ke=async()=>{qe.value="";const R=await we.pickFile();if(R)try{const _=await lt.addInterpreter(R);t.config.interpreter=_.id,await lt.applyInterpreter(_.id)}catch(_){qe.value=n("interpreterAddFailed")+((_==null?void 0:_.message)||_)}},Me=we.available(),We=P("0.4.11"),ue=P(!1),pe=P((_e=Fn.info)!=null&&_e.hasUpdate?"available":"idle"),ge=P(Fn.info),G=P(""),Q=P(null);let Z=0,N=!1,ie=null;Me&&Z_().then(R=>{We.value=R}).catch(()=>{});const ne=M(()=>{var _;const R=(((_=ge.value)==null?void 0:_.downloadUrl)||"").match(/^https:\/\/github\.com\/([^/]+)\/([^/]+)/);return R?`https://github.com/${R[1]}/${R[2]}`:"https://github.com/FlyGues2889/Python-You"}),Y=async()=>{try{await we.openUrl(ne.value)}catch{}},V=M(()=>{var _;const R=(((_=ge.value)==null?void 0:_.notes)||"").split(`
`);return/^\s*sha256:/i.test(R[0]||"")&&R.shift(),R.join(`
`).trim()}),se=M(()=>{if(pe.value==="checking")return n("updateChecking");if(pe.value==="latest")return n("updateLatest");if(pe.value==="preparing")return n("updatePreparing");if(pe.value==="error")return G.value;const R=ge.value;return R?n("updateAvailable").replace("{version}",R.latestVersion):""}),j=M(()=>{var R;return Me?pe.value==="checking"?n("updateChecking"):pe.value==="latest"?n("updateLatest"):pe.value==="downloading"?Q.value===null?n("updateDownloadingPlain"):n("updateDownloading").replace("{percent}",String(Q.value)):pe.value==="preparing"?n("updatePreparing"):(R=ge.value)!=null&&R.hasUpdate?n("updateAvailable").replace("{version}",ge.value.latestVersion):n("updateCurrentVersion").replace("{version}",We.value):n("updateUnsupported")}),U=()=>{ie==null||ie(),ie=null},re=()=>{pe.value==="downloading"||pe.value==="preparing"||(ue.value=!1,U())},Ce=async()=>{if(!Me){pe.value="error",G.value=n("updateUnsupported"),ue.value=!0;return}G.value="",Q.value=null,pe.value="checking",ue.value=!0,cn(Gn,n("updateChecking"));try{const R=await gs.check();ge.value=R,Fn.info=R,pe.value=R.hasUpdate?"available":"latest",Wt(Gn,"done")}catch(R){pe.value="error",G.value=String((R==null?void 0:R.message)||R||n("updateFailed")),Wt(Gn,"failed")}},Oe=async()=>{const R=ge.value;if(!R)return;const _=++Z;N=!1,pe.value="downloading",Q.value=null,U(),cn(Gn,n("statusDownloadingUpdate"));try{if(ie=await gs.onProgress(W=>{if(_!==Z)return;const le=Math.min(100,Math.max(0,Math.round(W)));Q.value!==null&&le<Q.value||(Q.value=le,Si(Gn,{progress:le}))}),await gs.download(R.downloadUrl,R.expectedSha256),_!==Z)return;U(),Wt(Gn,"done"),pe.value="preparing",await gs.replaceAndRestart()}catch(W){if(U(),_!==Z)return;if(N){N=!1,Q.value=null,pe.value="available",Wt(Gn,"done");return}Wt(Gn,"failed"),pe.value="error",G.value=String((W==null?void 0:W.message)||W||n("updateFailed"))}},it=async()=>{if(pe.value==="downloading"){N=!0;try{await gs.cancelDownload()}catch{}}},ut=M(()=>{var R;return pe.value==="available"&&!!((R=ge.value)!=null&&R.hasUpdate)});Re(()=>Fn.info,R=>{!R||pe.value!=="idle"||(ge.value=R,R.hasUpdate&&(pe.value="available"))});const gt=()=>{ut.value?(ue.value=!0,Oe()):Ce()};Re(()=>t.updateDialogTrigger,R=>{R&&R>0&&gt()}),gn(()=>{U(),Z++});const S=P(!1),O=()=>{for(const R of Object.keys(localStorage))R.startsWith("python_you_")&&localStorage.removeItem(R);S.value=!1,window.location.reload()};return(R,_)=>(m(),h("div",Tw,[s("div",Ew,[s("aside",Iw,[s("div",Sw,[s("span",null,u(r(n)("navSettings")),1)]),s("div",Cw,[s("m3e-action-list",Pw,[(m(!0),h(ve,null,Ae(l.value,W=>(m(),h("m3e-list-action",{key:W.id,class:$e(["settings-nav-item",{"is-active":o.value===W.id}]),onClick:le=>o.value=W.id},[s("span",{slot:"leading",class:$e(o.value===W.id?"material-symbols-rounded-fill":"material-symbols-rounded")},u(W.icon),3),s("span",qw,u(W.label),1)],10,$w))),128))])])]),s("m3e-content-pane",Rw,[s("div",Lw,[Fe(_a,{title:c.value.label,subtitle:c.value.subtitle},null,8,["title","subtitle"]),o.value==="editor"?(m(),h("div",Aw,[s("section",Ow,[Fe(ox,{config:e.config,"code-theme":v.value},null,8,["config","code-theme"]),s("h3",zw,u(r(n)("settingsGroupEditor")),1),s("m3e-list",Nw,[s("m3e-list-item",null,[_[4]||(_[4]=s("span",{slot:"leading",class:"material-symbols-rounded"},"format_size",-1)),be(" "+u(r(n)("fontSize"))+": "+u(e.config.fontSize)+"px ",1),s("span",Dw,u(r(n)("fontSizeSubtitle")),1),s("div",Mw,[s("m3e-slider",Fw,[s("m3e-slider-thumb",{value:e.config.fontSize,onInput:A},null,40,Ww)])])]),s("m3e-list-item",null,[_[5]||(_[5]=s("span",{slot:"leading",class:"material-symbols-rounded"},"zoom_in",-1)),be(" "+u(r(n)("enableWheelZoom"))+" ",1),s("span",Uw,u(r(n)("enableWheelZoomSubtitle")),1),s("div",jw,[s("m3e-switch",{checked:e.config.enableWheelZoom,onChange:I},null,40,Bw)])]),s("m3e-list-item",null,[_[6]||(_[6]=s("span",{slot:"leading",class:"material-symbols-rounded"},"keyboard_tab",-1)),be(" "+u(r(n)("tabSize"))+" ",1),s("span",Gw,u(r(n)("tabSizeSubtitle")),1),s("div",Hw,[s("m3e-button-group",Vw,[s("m3e-button",{toggle:"",variant:"tonal",shape:"square",size:"small","data-size":"2",selected:e.config.tabSize===2,onChange:E},"2 Spaces",40,Qw),s("m3e-button",{toggle:"",variant:"tonal",shape:"square",size:"small","data-size":"4",selected:e.config.tabSize===4,onChange:E},"4 Spaces",40,Kw)])])])])]),s("section",Yw,[s("h3",Jw,u(r(n)("settingsGroupCodeTheme")),1),s("m3e-list",Xw,[s("m3e-list-item",null,[_[7]||(_[7]=s("span",{slot:"leading",class:"material-symbols-rounded"},"palette",-1)),be(" "+u(r(n)("codeTheme"))+" ",1),s("span",Zw,u(r(n)("codeThemeSubtitle")),1),s("div",e0,[s("m3e-select",{class:"theme-select","panel-class":"theme-select-panel",onChange:D},[s("m3e-option",{value:"system",selected:e.config.codeTheme==="system"},u(r(n)("followSystemTheme")),9,t0),s("m3e-optgroup",null,[s("span",n0,u(r(n)("themeDark")),1),s("m3e-option",{value:"github-dark",selected:e.config.codeTheme==="github-dark"},"GitHub Dark",8,s0),s("m3e-option",{value:"monokai",selected:e.config.codeTheme==="monokai"},"Monokai",8,i0),s("m3e-option",{value:"one-dark",selected:e.config.codeTheme==="one-dark"},"One Dark",8,o0),s("m3e-option",{value:"vs-code",selected:e.config.codeTheme==="vs-code"},"VS Code",8,a0)]),s("m3e-optgroup",null,[s("span",r0,u(r(n)("themeLight")),1),s("m3e-option",{value:"github-light",selected:e.config.codeTheme==="github-light"},"GitHub Light",8,l0),s("m3e-option",{value:"one-light",selected:e.config.codeTheme==="one-light"},"One Light",8,d0),s("m3e-option",{value:"vs-code-light",selected:e.config.codeTheme==="vs-code-light"},"VS Code Light",8,u0),s("m3e-option",{value:"solarized-light",selected:e.config.codeTheme==="solarized-light"},"Solarized Light",8,c0)])],32)])])])])])):o.value==="application"?(m(),h("div",p0,[s("section",m0,[s("h3",f0,u(r(n)("settingsGroupAppearance")),1),s("m3e-list",g0,[s("m3e-list-item",null,[_[8]||(_[8]=s("span",{slot:"leading",class:"material-symbols-rounded"},"contrast",-1)),be(" "+u(r(n)("themeMode"))+" ",1),s("span",h0,u(r(n)("themeModeSubtitle")),1),s("div",v0,[s("m3e-button-group",y0,[s("m3e-button",{toggle:"",variant:"tonal",shape:"square",size:"small","data-mode":"system",selected:e.config.themeMode==="system",onChange:f},u(r(n)("themeSystem")),41,b0),s("m3e-button",{toggle:"",variant:"tonal",shape:"square",size:"small","data-mode":"light",selected:e.config.themeMode==="light",onChange:f},u(r(n)("themeLight")),41,_0),s("m3e-button",{toggle:"",variant:"tonal",shape:"square",size:"small","data-mode":"dark",selected:e.config.themeMode==="dark",onChange:f},u(r(n)("themeDark")),41,x0)])])]),s("m3e-list-item",null,[_[9]||(_[9]=s("span",{slot:"leading",class:"material-symbols-rounded"},"tonality",-1)),be(" "+u(r(n)("contrastLevel"))+" ",1),s("span",w0,u(r(n)("contrastLevelSubtitle")),1),s("div",k0,[s("m3e-button-group",T0,[s("m3e-button",{toggle:"",variant:"tonal",shape:"square",size:"small","data-contrast":"low",selected:(e.config.contrastLevel||"low")==="low",onChange:y},u(r(n)("contrastLow")),41,E0),s("m3e-button",{toggle:"",variant:"tonal",shape:"square",size:"small","data-contrast":"medium",selected:e.config.contrastLevel==="medium",onChange:y},u(r(n)("contrastMedium")),41,I0),s("m3e-button",{toggle:"",variant:"tonal",shape:"square",size:"small","data-contrast":"high",selected:e.config.contrastLevel==="high",onChange:y},u(r(n)("contrastHigh")),41,S0)])])])])]),r(Me)?(m(),h("section",C0,[s("h3",P0,u(r(n)("settingsGroupDetachedWindow")),1),s("m3e-list",$0,[s("m3e-list-item",null,[_[10]||(_[10]=s("span",{slot:"leading",class:"material-symbols-rounded"},"open_in_new",-1)),be(" "+u(r(n)("detachedKeepLayout"))+" ",1),s("span",q0,u(r(n)("detachedKeepLayoutSubtitle")),1),s("div",R0,[s("m3e-switch",{checked:!!e.config.detachedKeepLayout,onChange:T},null,40,L0)])])])])):B("",!0)])):o.value==="runtime"?(m(),h("div",A0,[s("section",O0,[s("h3",z0,u(r(n)("settingsGroupInterpreter")),1),s("m3e-list",N0,[s("m3e-list-item",null,[_[12]||(_[12]=s("span",{slot:"leading",class:"material-symbols-rounded"},"terminal",-1)),be(" "+u(r(n)("interpreter"))+" ",1),s("span",D0,[be(u(qe.value||(r(Me)?r(n)("interpreterSubtitle"):r(n)("interpreterWebOnly")))+" ",1),qe.value?B("",!0):(m(),h(ve,{key:0},[be(" · "+u(r(n)("interpreterCurrent"))+u(H.value),1)],64))]),s("div",M0,[r(Me)?(m(),h(ve,{key:0},[s("m3e-select",{class:"theme-select interpreter-select",onChange:J},[s("m3e-option",{value:"auto",selected:!e.config.interpreter||e.config.interpreter==="auto"},u(r(n)("interpreterAuto")),9,F0),s("m3e-option",{value:"pyodide",selected:e.config.interpreter==="pyodide"},u(r(n)("interpreterPyodide")),9,W0),s("m3e-optgroup",null,[s("span",U0,u(r(n)("interpreterLocal")),1),(m(!0),h(ve,null,Ae(r(lt).versions.value,W=>(m(),h("m3e-option",{key:W.id,value:W.id,selected:e.config.interpreter===W.id},[s("span",B0,[s("span",null,u(W.label),1),W.path?(m(),h("span",G0,u(W.path),1)):B("",!0)])],8,j0))),128))])],32),s("m3e-icon-button",{width:"narrow",title:r(n)("interpreterAdd"),onClick:Ke},[..._[11]||(_[11]=[s("span",{class:"material-symbols-rounded"},"add",-1)])],8,H0)],64)):(m(),h("span",V0,u(r(n)("interpreterWasmFixed")),1))])])])]),s("section",Q0,[s("h3",K0,u(r(n)("settingsGroupRuntime")),1),s("m3e-list",Y0,[s("m3e-list-item",null,[_[13]||(_[13]=s("span",{slot:"leading",class:"material-symbols-rounded"},"play_circle",-1)),be(" "+u(r(n)("demoMode"))+" ",1),s("span",J0,u(r(n)("demoModeSubtitle")),1),s("div",X0,[s("m3e-switch",{checked:e.config.demoMode,onChange:C},null,40,Z0)])])])])])):o.value==="plugins"?(m(),h("div",ek,[Fe(kw,{config:e.config},null,8,["config"])])):o.value==="about"?(m(),h("div",tk,[s("section",nk,[s("h3",sk,u(r(n)("settingsGroupAppInfo")),1),s("m3e-list",ik,[s("m3e-list-item",null,[_[14]||(_[14]=s("span",{slot:"leading",class:"material-symbols-rounded"},"info",-1)),be(" "+u(r(n)("aboutApp"))+" ",1),s("span",ok,u(r(n)("aboutAppDesc")),1),s("div",ak," v"+u(We.value),1)])])]),r(Me)?(m(),h("section",rk,[s("h3",lk,u(r(n)("settingsGroupUpdate")),1),s("m3e-list",dk,[s("m3e-list-item",null,[_[15]||(_[15]=s("span",{slot:"leading",class:"material-symbols-rounded"},"system_update_alt",-1)),be(" "+u(r(n)("checkUpdate"))+" ",1),s("span",uk,u(j.value),1),s("div",ck,[s("m3e-button",{variant:ut.value?"filled":"outlined",size:"small",disabled:pe.value==="checking"||pe.value==="downloading"||pe.value==="preparing",onClick:gt},[s("span",mk,u(ut.value?"system_update_alt":"refresh"),1),be(" "+u(ut.value?r(n)("updateNow"):r(n)("checkUpdate")),1)],8,pk)])]),s("m3e-list-item",null,[_[16]||(_[16]=s("span",{slot:"leading",class:"material-symbols-rounded"},"update_disabled",-1)),be(" "+u(r(n)("disableUpdateCheck"))+" ",1),s("span",fk,u(r(n)("disableUpdateCheckSubtitle")),1),s("div",gk,[s("m3e-switch",{checked:!!e.config.disableUpdateCheck,onChange:w},null,40,hk)])])])])):B("",!0)])):(m(),h("div",vk,[s("section",yk,[s("h3",bk,u(r(n)("settingsGroupDataUsage")),1),s("m3e-list",_k,[s("m3e-expandable-list-item",{class:"data-usage-accordion",open:X.value,onOpening:me,onClosing:ce},[_[17]||(_[17]=s("span",{slot:"leading",class:"material-symbols-rounded"},"storage",-1)),s("span",wk,u(oe(de.value.total)),1),be(" "+u(r(n)("dataUsageTotal"))+" ",1),s("span",kk,u(r(n)("dataUsageTotalDesc").replace("{count}",String(de.value.count))),1),s("div",Tk,[(m(!0),h(ve,null,Ae(de.value.rows,W=>(m(),h("div",{key:W.id,class:"data-usage-row"},[s("div",Ek,[s("span",Ik,u(W.icon),1),s("span",Sk,u(W.label),1),s("span",Ck,u(oe(W.bytes))+" · "+u(te(W.percent)),1)]),s("m3e-linear-progress-indicator",{class:"data-usage-bar",value:W.percent,"aria-hidden":"true"},null,8,Pk)]))),128))])],40,xk)])]),s("section",$k,[s("h3",qk,u(r(n)("settingsGroupLocalData")),1),s("m3e-list",Rk,[s("m3e-list-item",null,[_[19]||(_[19]=s("span",{slot:"leading",class:"material-symbols-rounded"},"delete_forever",-1)),be(" "+u(r(n)("clearData"))+" ",1),s("span",Lk,u(r(n)("clearDataSubtitle")),1),s("div",Ak,[s("m3e-button",{variant:"outlined",size:"small",onClick:_[0]||(_[0]=W=>S.value=!0)},[_[18]||(_[18]=s("span",{slot:"icon",class:"material-symbols-rounded"},"delete",-1)),be(" "+u(r(n)("clearData")),1)])])])])])]))])])]),s("m3e-dialog",{open:S.value,onCancel:_[2]||(_[2]=W=>S.value=!1),onClosed:_[3]||(_[3]=W=>S.value=!1)},[s("span",zk,[_[20]||(_[20]=s("span",{class:"material-symbols-rounded settings-dialog-icon is-danger"},"delete_forever",-1)),s("span",Nk,u(r(n)("clearDataConfirmTitle")),1)]),s("p",Dk,u(r(n)("clearDataConfirmMsg")),1),s("div",Mk,[s("m3e-button",{variant:"text",size:"small",onClick:_[1]||(_[1]=W=>S.value=!1)},u(r(n)("cancel")),1),s("m3e-button",{class:"settings-danger-btn",variant:"filled",size:"small",onClick:O},u(r(n)("clearDataConfirm")),1)])],40,Ok),s("m3e-dialog",{class:"update-dialog",open:ue.value,"aria-label":r(n)("checkUpdate"),onCancel:re,onClosed:re},[s("div",Wk,[s("div",Uk,[s("h2",jk,u(r(n)("checkUpdate")),1),s("p",Bk,u(se.value),1),s("div",Gk,[pe.value==="downloading"?(m(),h("div",Hk,[s("span",Vk,u(j.value),1),Q.value!==null?(m(),h("m3e-linear-progress-indicator",{key:0,class:"update-progress-bar",value:Q.value},null,8,Qk)):(m(),h("m3e-linear-progress-indicator",Kk))])):B("",!0),s("m3e-list",Yk,[s("m3e-list-action",{onClick:Y},[_[21]||(_[21]=s("span",{slot:"leading",class:"material-symbols-rounded"},"code",-1)),be(" "+u(r(n)("updateRepoLabel"))+" ",1),s("span",Jk,u(ne.value),1),_[22]||(_[22]=s("span",{slot:"trailing",class:"material-symbols-rounded"},"open_in_new",-1))])])])]),s("div",Xk,[s("div",Zk,u(r(n)("updateReleaseNotes")),1),V.value?(m(),h("pre",eT,u(V.value),1)):(m(),tt(fn,{key:1,icon:"notes",text:r(n)("updateNoNotes")},null,8,["text"]))])]),s("div",tT,[pe.value==="downloading"?(m(),h("m3e-button",{key:0,variant:"text",size:"small",onClick:it},u(r(n)("updateCancelDownload")),1)):pe.value==="preparing"?(m(),h("m3e-button",nT,u(r(n)("updatePreparing")),1)):ut.value?(m(),h(ve,{key:2},[s("m3e-button",{variant:"text",size:"small",onClick:re},u(r(n)("updateLater")),1),s("m3e-button",{variant:"filled",size:"small",onClick:Oe},u(r(n)("updateNow")),1)],64)):(m(),h("m3e-button",{key:3,variant:"filled",size:"small",onClick:re},u(r(n)("updateConfirm")),1))])],40,Fk)]))}}),iT=pt(sT,[["__scopeId","data-v-08273cb7"]]),oT={class:"plugin-panel-container"},aT=["innerHTML"],rT=ct({__name:"PluginPanel",props:{pluginId:{},panelId:{},title:{},icon:{}},setup(e){const t=e,{t:n}=xt(),i=M(()=>Bc(t.pluginId,t.panelId)||"");return(o,l)=>(m(),h("m3e-content-pane",oT,[Fe(_a,{title:e.title,subtitle:r(n)("pluginPanelSubtitle")},null,8,["title","subtitle"]),s("div",{class:"plugin-panel-content",innerHTML:i.value},null,8,aT)]))}}),lT=pt(rT,[["__scopeId","data-v-f1318955"]]),dT={class:"status-left"},uT=["title"],cT={class:"status-text"},pT=["title","aria-expanded"],mT={key:0,class:"status-spinner"},fT={key:1,class:"material-symbols-rounded status-icon"},gT={class:"status-text"},hT=["title"],vT={class:"status-text"},yT=["title"],bT={class:"status-text"},_T=["title","onClick"],xT={key:0,class:"material-symbols-rounded status-icon"},wT={key:1,class:"status-text"},kT={class:"status-right"},TT=["title"],ET=["title","onClick"],IT={key:0,class:"material-symbols-rounded status-icon"},ST={key:1,class:"status-text"},CT=["title"],PT={class:"status-text status-engine"},$T=["title"],qT={class:"status-text"},RT=["title","aria-expanded"],LT={class:"status-icon-wrap"},AT={key:0,class:"status-badge"},OT=["aria-label"],zT={class:"status-panel-header"},NT={class:"status-panel-title"},DT={class:"status-panel-body"},MT={class:"task-main"},FT={class:"task-line"},WT={class:"task-label"},UT={class:"task-status"},jT=["value"],BT=["aria-label"],GT={class:"status-panel-header"},HT={class:"status-panel-title"},VT=["disabled","title","aria-label"],QT={class:"status-panel-body"},KT=["disabled","title","onClick"],YT={class:"notify-content"},JT={class:"notify-text"},XT={class:"notify-time"},ZT={key:0,class:"notify-action"},e2={class:"status-toast-text"},t2=ct({__name:"StatusBar",props:{engineLabel:{},hasUpdate:{type:Boolean},cursorLine:{},cursorCol:{},showCursor:{type:Boolean},pluginItems:{}},emits:["open-interpreter","navigate-to-update","open-command-palette","plugin-item-click"],setup(e,{emit:t}){const n=e,i=t,{t:o}=xt(),l=P(null),c=P(null),p=M(()=>Pn.value.filter(ce=>ce.status==="running")),f=M(()=>p.value[0]??null),y=M(()=>(n.pluginItems||[]).filter(ce=>ce.alignment==="left")),E=M(()=>(n.pluginItems||[]).filter(ce=>ce.alignment!=="left")),D=M(()=>`代码检查：${Hn.value.errors} 个错误，点击查看问题`),A=M(()=>`代码检查：${Hn.value.warnings} 个警告，点击查看问题`),v=M(()=>{const ce=f.value;if(!ce)return o("statusIdle");const oe=typeof ce.progress=="number"?` ${ce.progress}%`:"",te=p.value.length>1?` +${p.value.length-1}`:"";return`${ce.label}${oe}${te}`}),H=M(()=>o("cursorPositionText").replace("{line}",String(n.cursorLine)).replace("{col}",String(n.cursorCol))),J=ce=>ce.status==="running"?o("backendTaskRunning"):ce.status==="done"?o("backendTaskDone"):o("backendTaskFailed"),ee=ce=>{if(c.value===ce){c.value=null;return}c.value=ce,ce==="notifications"&&Ya()},I=()=>{c.value=null};Re(vs,()=>{c.value==="notifications"&&Ya()});const C=ce=>{ce.action&&(Xa(ce),I())},w=ce=>{Xa(ce),Ka()},T=ce=>new Date(ce).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"}),de=ce=>{var oe;c.value&&((oe=l.value)!=null&&oe.contains(ce.target)||I())},X=ce=>{ce.key==="Escape"&&I()};let me=null;return jt(()=>{document.addEventListener("mousedown",de,!0),document.addEventListener("keydown",X),me=setInterval(()=>xu(12e3),4e3)}),gn(()=>{document.removeEventListener("mousedown",de,!0),document.removeEventListener("keydown",X),me!==null&&clearInterval(me)}),(ce,oe)=>(m(),h("footer",{ref_key:"rootEl",ref:l,class:"status-bar"},[s("div",dT,[s("button",{class:"status-item status-command",title:r(o)("commandPaletteTitle"),onClick:oe[0]||(oe[0]=te=>i("open-command-palette"))},[oe[10]||(oe[10]=s("span",{class:"material-symbols-rounded status-icon"},"keyboard_command_key",-1)),s("span",cT,u(r(o)("commandPaletteTitle")),1)],8,uT),s("button",{class:$e(["status-item status-task",{"is-active":c.value==="tasks"}]),title:p.value.length>0?v.value:r(o)("backendTasksTitle"),"aria-expanded":c.value==="tasks",onClick:oe[1]||(oe[1]=te=>ee("tasks"))},[p.value.length>0?(m(),h("m3e-loading-indicator",mT)):(m(),h("span",fT,"sync")),s("span",gT,u(v.value),1)],10,pT),s("button",{class:$e(["status-item status-problems status-problems-errors",{"is-zero":r(Hn).errors===0}]),title:D.value,onClick:oe[2]||(oe[2]=te=>r(ja)())},[oe[11]||(oe[11]=s("span",{class:"material-symbols-rounded status-icon"},"error",-1)),s("span",vT,u(r(Hn).errors),1)],10,hT),s("button",{class:$e(["status-item status-problems status-problems-warnings",{"is-zero":r(Hn).warnings===0}]),title:A.value,onClick:oe[3]||(oe[3]=te=>r(ja)())},[oe[12]||(oe[12]=s("span",{class:"material-symbols-rounded status-icon"},"warning",-1)),s("span",bT,u(r(Hn).warnings),1)],10,yT),(m(!0),h(ve,null,Ae(y.value,te=>(m(),h("button",{key:te.id,class:"status-item",title:te.tooltip||te.text,onClick:qe=>i("plugin-item-click",te.id)},[te.icon?(m(),h("span",xT,u(te.icon),1)):B("",!0),te.text?(m(),h("span",wT,u(te.text),1)):B("",!0)],8,_T))),128))]),s("div",kT,[e.showCursor?(m(),h("span",{key:0,class:"status-item status-cursor",title:H.value},u(H.value),9,TT)):B("",!0),(m(!0),h(ve,null,Ae(E.value,te=>(m(),h("button",{key:te.id,class:"status-item",title:te.tooltip||te.text,onClick:qe=>i("plugin-item-click",te.id)},[te.icon?(m(),h("span",IT,u(te.icon),1)):B("",!0),te.text?(m(),h("span",ST,u(te.text),1)):B("",!0)],8,ET))),128)),s("button",{class:"status-item",title:r(o)("interpreterSubtitle"),onClick:oe[4]||(oe[4]=te=>i("open-interpreter"))},[oe[13]||(oe[13]=s("span",{class:"material-symbols-rounded status-icon"},"terminal",-1)),s("span",PT,u(e.engineLabel||r(o)("engineLabelDefault")),1),oe[14]||(oe[14]=s("span",{class:"material-symbols-rounded status-caret"},"keyboard_arrow_up",-1))],8,CT),e.hasUpdate?(m(),h("button",{key:1,class:"status-item is-update",title:r(o)("updateAvailableShort"),onClick:oe[5]||(oe[5]=te=>i("navigate-to-update"))},[oe[15]||(oe[15]=s("span",{class:"material-symbols-rounded status-icon"},"install_desktop",-1)),s("span",qT,u(r(o)("updateAvailableShort")),1)],8,$T)):B("",!0),s("button",{class:$e(["status-item status-bell",{"is-active":c.value==="notifications"}]),title:r(o)("notificationSectionTitle"),"aria-expanded":c.value==="notifications",onClick:oe[6]||(oe[6]=te=>ee("notifications"))},[s("span",LT,[oe[16]||(oe[16]=s("span",{class:"material-symbols-rounded status-icon"},"notifications",-1)),r(vs)>0?(m(),h("span",AT,u(r(vs)>99?"99+":r(vs)),1)):B("",!0)])],10,RT)]),Fe(ks,{name:"panel-pop"},{default:pn(()=>[c.value==="tasks"?(m(),h("section",{key:0,class:"status-panel status-panel-left",role:"region","aria-label":r(o)("backendTasksTitle")},[s("m3e-list-item",zT,[oe[17]||(oe[17]=s("span",{slot:"leading",class:"material-symbols-rounded"},"sync",-1)),s("span",NT,u(r(o)("backendTasksTitle")),1)]),oe[18]||(oe[18]=s("m3e-divider",null,null,-1)),s("div",DT,[r(Pn).length===0?(m(),tt(fn,{key:0,icon:"task_alt",text:r(o)("backendTasksEmpty")},null,8,["text"])):B("",!0),(m(!0),h(ve,null,Ae(r(Pn),te=>(m(),h("div",{key:`task-${te.id}`,class:"task-row"},[s("span",{class:$e(["task-dot",`is-${te.status}`])},null,2),s("div",MT,[s("div",FT,[s("span",WT,u(te.label),1),s("span",UT,u(te.status==="running"&&typeof te.progress=="number"?`${te.progress}%`:J(te)),1)]),te.status==="running"&&typeof te.progress=="number"?(m(),h("m3e-linear-progress-indicator",{key:0,class:"task-progress",value:te.progress},null,8,jT)):B("",!0)])]))),128))])],8,OT)):B("",!0)]),_:1}),Fe(ks,{name:"panel-pop"},{default:pn(()=>[c.value==="notifications"?(m(),h("section",{key:0,class:"status-panel status-panel-right",role:"region","aria-label":r(o)("notificationSectionTitle")},[s("m3e-list-item",GT,[oe[20]||(oe[20]=s("span",{slot:"leading",class:"material-symbols-rounded"},"notifications",-1)),s("span",HT,u(r(o)("notificationSectionTitle")),1),s("button",{slot:"trailing",class:"panel-clear-btn",disabled:r(Nn).length===0,title:r(o)("clearNotifications"),"aria-label":r(o)("clearNotifications"),onClick:oe[7]||(oe[7]=(...te)=>r(Ja)&&r(Ja)(...te))},[...oe[19]||(oe[19]=[s("span",{class:"material-symbols-rounded"},"delete_sweep",-1)])],8,VT)]),oe[22]||(oe[22]=s("m3e-divider",null,null,-1)),s("div",QT,[r(Nn).length===0?(m(),tt(fn,{key:0,icon:"notifications_off",text:r(o)("notificationsEmpty")},null,8,["text"])):B("",!0),(m(!0),h(ve,null,Ae(r(Nn).slice(0,20),te=>(m(),h("button",{key:`notif-${te.id}`,class:$e(["notify-row",{"has-action":te.action}]),disabled:!te.action,title:te.message,onClick:qe=>C(te)},[oe[21]||(oe[21]=s("span",{class:"material-symbols-rounded notify-icon"},"notifications",-1)),s("span",YT,[s("span",JT,u(te.message),1),s("span",XT,u(T(te.timestamp)),1)]),te.action?(m(),h("span",ZT,u(te.action),1)):B("",!0)],10,KT))),128))])],8,BT)):B("",!0)]),_:1}),Fe(ks,{name:"toast-fade"},{default:pn(()=>[r(On)?(m(),h("div",{key:0,class:"status-toast",role:"status",onClick:oe[9]||(oe[9]=te=>r(Ka)())},[s("span",e2,u(r(On).message),1),r(On).action?(m(),h("button",{key:0,class:"status-toast-action",onClick:oe[8]||(oe[8]=et(te=>w(r(On)),["stop"]))},u(r(On).action),1)):B("",!0)])):B("",!0)]),_:1})],512))}}),n2=pt(t2,[["__scopeId","data-v-afe4748f"]]),s2=["open","inert"],i2={slot:"header",class:"palette-title"},o2={class:"palette-body"},a2={class:"palette-search"},r2=["placeholder"],l2={class:"palette-list-inner"},d2=["data-palette-index","onMouseenter","onClick"],u2={slot:"leading",class:"material-symbols-rounded palette-item-icon"},c2={class:"palette-item-title"},p2={slot:"supporting-text",class:"palette-item-sub"},m2={slot:"trailing",class:"palette-item-trailing"},f2={variant:"outlined",class:"palette-item-group"},g2={key:0,variant:"outlined",class:"palette-item-key"},h2={class:"palette-footer"},v2=ct({__name:"CommandPalette",props:{open:{type:Boolean},commands:{}},emits:["close"],setup(e,{emit:t}){const n=e,i=t,{t:o}=xt(),l=P(""),c=P(0),p=P(null),f=P(null),y=M(()=>{const H=l.value.trim().toLowerCase();return H?n.commands.filter(ee=>ee.title.toLowerCase().includes(H)||ee.group.toLowerCase().includes(H)||(ee.subtitle||"").toLowerCase().includes(H)):n.commands});Re(()=>n.open,async H=>{H&&(l.value="",c.value=0,await at(),requestAnimationFrame(()=>requestAnimationFrame(()=>{var J;return(J=p.value)==null?void 0:J.focus()})))}),Re(y,()=>{c.value>=y.value.length&&(c.value=Math.max(0,y.value.length-1))});const E=()=>{at(()=>{var J;const H=(J=f.value)==null?void 0:J.querySelector(`[data-palette-index="${c.value}"]`);H==null||H.scrollIntoView({block:"nearest"})})},D=H=>{y.value.length!==0&&(c.value=(c.value+H+y.value.length)%y.value.length,E())},A=H=>{H&&(i("close"),H.run())},v=H=>{H.key==="ArrowDown"?(H.preventDefault(),D(1)):H.key==="ArrowUp"?(H.preventDefault(),D(-1)):H.key==="Enter"?(H.preventDefault(),A(y.value[c.value])):H.key==="Escape"&&(H.preventDefault(),i("close"))};return(H,J)=>(m(),tt(Qs,{to:"body"},[s("m3e-bottom-sheet",{class:"palette-sheet",open:e.open,inert:!e.open,modal:"",hideable:"",detents:"fit full",detent:"0",onClosed:J[1]||(J[1]=ee=>i("close"))},[s("span",i2,u(r(o)("commandPaletteTitle")),1),s("div",o2,[s("div",a2,[J[2]||(J[2]=s("span",{class:"material-symbols-rounded palette-search-icon"},"search",-1)),Ct(s("input",{ref_key:"inputRef",ref:p,"onUpdate:modelValue":J[0]||(J[0]=ee=>l.value=ee),class:"palette-input",placeholder:r(o)("commandPalettePlaceholder"),onKeydown:v},null,40,r2),[[tn,l.value]]),J[3]||(J[3]=s("kbd",{class:"palette-kbd"},"Esc",-1))]),s("div",{ref_key:"listRef",ref:f,class:"palette-list"},[s("m3e-list",l2,[(m(!0),h(ve,null,Ae(y.value,(ee,I)=>(m(),h("m3e-list-item-button",{key:ee.id,class:$e(["palette-item",{"is-selected":I===c.value}]),"data-palette-index":I,onMouseenter:C=>c.value=I,onClick:C=>A(ee)},[s("span",u2,u(ee.icon||"chevron_right"),1),s("span",c2,u(ee.title),1),s("span",p2,u(ee.subtitle||ee.group),1),s("span",m2,[s("m3e-chip",f2,u(ee.group),1),ee.keybinding?(m(),h("m3e-chip",g2,u(ee.keybinding),1)):B("",!0)])],42,d2))),128))]),y.value.length===0?(m(),tt(fn,{key:0,icon:"search_off",text:r(o)("commandPaletteEmpty")},null,8,["text"])):B("",!0)],512),s("footer",h2,[s("span",null,[J[4]||(J[4]=s("kbd",{class:"palette-kbd"},"↑",-1)),J[5]||(J[5]=s("kbd",{class:"palette-kbd"},"↓",-1)),be(" "+u(r(o)("commandPaletteNavigate")),1)]),s("span",null,[J[6]||(J[6]=s("kbd",{class:"palette-kbd"},"Enter",-1)),be(" "+u(r(o)("commandPaletteRun")),1)])])])],40,s2)]))}}),y2=pt(v2,[["__scopeId","data-v-1c54318f"]]);function b2(e,t){const n=t.toLowerCase().split("+").map(c=>c.trim()).filter(Boolean);if(n.length===0)return!1;const i=n[n.length-1],o=new Set(n.slice(0,-1).map(c=>c==="control"?"ctrl":c==="cmd"||c==="command"?"meta":c));if(e.ctrlKey!==o.has("ctrl")||e.altKey!==o.has("alt")||e.shiftKey!==o.has("shift")||e.metaKey!==o.has("meta"))return!1;const l=e.key.toLowerCase();return i==="space"?e.code==="Space":i==="escape"||i==="esc"?l==="escape":i==="enter"||i==="return"?l==="enter":i==="tab"?l==="tab":(i.startsWith("f")&&/^f\d{1,2}$/.test(i),l===i)}const _2={key:0,class:"m3-loading-modal-overlay",role:"dialog","aria-modal":"true"},x2={class:"m3-loading-content"},w2={key:0,class:"m3-loading-status"},k2=ct({__name:"loadingModal",props:{show:{type:Boolean},status:{}},setup(e){return(t,n)=>(m(),tt(ks,{name:"fade"},{default:pn(()=>[e.show?(m(),h("div",_2,[s("div",x2,[n[0]||(n[0]=s("m3e-loading-indicator",{variant:"contained"},null,-1)),e.status?(m(),h("p",w2,u(e.status),1)):B("",!0)])])):B("",!0)]),_:1}))}}),T2=pt(k2,[["__scopeId","data-v-72cdad43"]]),E2="modulepreload",I2=function(e){return"/Python-You/"+e},$r={},Xs=function(t,n,i){let o=Promise.resolve();if(n&&n.length>0){let c=function(y){return Promise.all(y.map(E=>Promise.resolve(E).then(D=>({status:"fulfilled",value:D}),D=>({status:"rejected",reason:D}))))};document.getElementsByTagName("link");const p=document.querySelector("meta[property=csp-nonce]"),f=(p==null?void 0:p.nonce)||(p==null?void 0:p.getAttribute("nonce"));o=c(n.map(y=>{if(y=I2(y),y in $r)return;$r[y]=!0;const E=y.endsWith(".css"),D=E?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${y}"]${D}`))return;const A=document.createElement("link");if(A.rel=E?"stylesheet":E2,E||(A.as="script"),A.crossOrigin="",A.href=y,f&&A.setAttribute("nonce",f),document.head.appendChild(A),E)return new Promise((v,H)=>{A.addEventListener("load",v),A.addEventListener("error",()=>H(new Error(`Unable to preload CSS for ${y}`)))})}))}function l(c){const p=new Event("vite:preloadError",{cancelable:!0});if(p.payload=c,window.dispatchEvent(p),!p.defaultPrevented)throw c}return o.then(c=>{for(const p of c||[])p.status==="rejected"&&l(p.reason);return t().catch(l)})};async function qr(){if(typeof window<"u"&&window.__TAURI__)try{const e=window.__TAURI__.window;if(e!=null&&e.getCurrentWindow){await e.getCurrentWindow().minimize();return}else if(e!=null&&e.appWindow){await e.appWindow.minimize();return}}catch(e){console.error("Tauri minimize error:",e)}try{const e=await Xs(()=>import("./window-DCFFFoMW.js").then(n=>n.w),[]),t=e.getCurrentWindow?e.getCurrentWindow():e.appWindow;if(t!=null&&t.minimize){await t.minimize();return}}catch{}console.log("Window minimize triggered (Web fallback)")}async function Rr(){if(typeof window<"u"&&window.__TAURI__)try{const e=window.__TAURI__.window,t=e!=null&&e.getCurrentWindow?e.getCurrentWindow():e==null?void 0:e.appWindow;if(t){t.toggleMaximize?await t.toggleMaximize():t.isMaximized&&(await t.isMaximized()?await t.unmaximize():await t.maximize());return}}catch(e){console.error("Tauri maximize error:",e)}try{const e=await Xs(()=>import("./window-DCFFFoMW.js").then(n=>n.w),[]),t=e.getCurrentWindow?e.getCurrentWindow():e.appWindow;if(t){if(t.toggleMaximize){await t.toggleMaximize();return}else if(t.isMaximized){await t.isMaximized()?await t.unmaximize():await t.maximize();return}}}catch{}document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.documentElement.requestFullscreen().catch(()=>{})}async function Lr(){if(typeof window<"u"&&window.__TAURI__)try{const e=window.__TAURI__.window,t=e!=null&&e.getCurrentWindow?e.getCurrentWindow():e==null?void 0:e.appWindow;if(t!=null&&t.close){await t.close();return}}catch(e){console.error("Tauri close error:",e)}try{const e=await Xs(()=>import("./window-DCFFFoMW.js").then(n=>n.w),[]),t=e.getCurrentWindow?e.getCurrentWindow():e.appWindow;if(t!=null&&t.close){await t.close();return}}catch{}console.log("Window close triggered (Web fallback)")}const S2=["disabled"],C2={class:"ctx-item"},P2={for:"tabSplitMenu"},$2={key:2},q2=["onClick"],R2={slot:"icon",class:"material-symbols-rounded"},L2={id:"tabSplitMenu",class:"context-menu context-submenu"},A2=ct({__name:"ContextMenu",props:{visible:{type:Boolean},x:{},y:{},type:{},targetItem:{},tabTarget:{},tabGroupId:{},formatDisabled:{type:Boolean},pluginItems:{},webMode:{type:Boolean}},emits:["close","copy","cut","paste","find","replace","format","command-palette","new-file","new-folder","rename","reveal-in-explorer","delete","run","tab-save","tab-close","tab-detach","tab-split","group-detach","group-split","group-close","plugin-action"],setup(e,{emit:t}){const n=e,i=t,{t:o}=xt(),l=P(null),c=P(null),p=P({left:0,top:0}),f=async()=>{p.value={left:n.x,top:n.y},await at();const A=l.value;A!=null&&A.show&&c.value&&await A.show(c.value)};Re(()=>n.visible,A=>{A&&f()},{immediate:!0});const y=A=>{A.newState==="closed"&&i("close")},E=A=>{A==="copy"?i("copy"):A==="cut"?i("cut"):A==="paste"?i("paste"):A==="find"?i("find"):A==="replace"?i("replace"):A==="format"?i("format"):A==="command-palette"?i("command-palette"):A==="new-file"?i("new-file"):A==="new-folder"?i("new-folder"):A==="tab-save"?i("tab-save"):A==="tab-close"?i("tab-close"):A==="tab-detach"?i("tab-detach"):A==="tab-split-horizontal"?i("tab-split","horizontal"):A==="tab-split-vertical"?i("tab-split","vertical"):A==="group-detach"?i("group-detach"):A==="group-split-horizontal"?i("group-split","horizontal"):A==="group-split-vertical"?i("group-split","vertical"):A==="group-close"?i("group-close"):A==="rename"&&n.targetItem?i("rename",n.targetItem):A==="reveal-in-explorer"&&n.targetItem?i("reveal-in-explorer",n.targetItem):A==="delete"&&n.targetItem?i("delete",n.targetItem):A==="run"&&n.targetItem&&i("run",n.targetItem),i("close")},D=A=>{i("plugin-action",A),i("close")};return(A,v)=>(m(),tt(Qs,{to:"body"},[e.visible?(m(),h("div",{key:0,ref_key:"anchorRef",ref:c,class:"context-menu-anchor",style:en({left:p.value.left+"px",top:p.value.top+"px"})},null,4)):B("",!0),s("m3e-menu",{ref_key:"menuRef",ref:l,class:"context-menu","position-x":"after","position-y":"below",onToggle:y},[e.type==="terminal"?(m(),h("m3e-menu-item",{key:0,class:"ctx-item",onClick:v[0]||(v[0]=H=>E("copy"))},[v[28]||(v[28]=s("span",{slot:"icon",class:"material-symbols-rounded"},"content_copy",-1)),s("span",null,u(r(o)("copyTerminalInfo")),1)])):e.type==="tutorial"?(m(),h("m3e-menu-item",{key:1,class:"ctx-item",onClick:v[1]||(v[1]=H=>E("copy"))},[v[29]||(v[29]=s("span",{slot:"icon",class:"material-symbols-rounded"},"content_copy",-1)),s("span",null,u(r(o)("copy")),1)])):e.type==="editor"?(m(),h(ve,{key:2},[s("m3e-menu-item",{class:"ctx-item",disabled:e.formatDisabled,onClick:v[2]||(v[2]=H=>E("format"))},[v[30]||(v[30]=s("span",{slot:"icon",class:"material-symbols-rounded"},"bolt_boost",-1)),s("span",null,u(r(o)("formatDoc")),1)],8,S2),v[37]||(v[37]=s("m3e-divider",null,null,-1)),s("m3e-menu-item",{class:"ctx-item",onClick:v[3]||(v[3]=H=>E("cut"))},[v[31]||(v[31]=s("span",{slot:"icon",class:"material-symbols-rounded"},"content_cut",-1)),s("span",null,u(r(o)("cut")),1)]),s("m3e-menu-item",{class:"ctx-item",onClick:v[4]||(v[4]=H=>E("copy"))},[v[32]||(v[32]=s("span",{slot:"icon",class:"material-symbols-rounded"},"content_copy",-1)),s("span",null,u(r(o)("copy")),1)]),s("m3e-menu-item",{class:"ctx-item",onClick:v[5]||(v[5]=H=>E("paste"))},[v[33]||(v[33]=s("span",{slot:"icon",class:"material-symbols-rounded"},"content_paste",-1)),s("span",null,u(r(o)("paste")),1)]),v[38]||(v[38]=s("m3e-divider",null,null,-1)),s("m3e-menu-item",{class:"ctx-item",onClick:v[6]||(v[6]=H=>E("find"))},[v[34]||(v[34]=s("span",{slot:"icon",class:"material-symbols-rounded"},"search",-1)),s("span",null,u(r(o)("find")),1)]),s("m3e-menu-item",{class:"ctx-item",onClick:v[7]||(v[7]=H=>E("replace"))},[v[35]||(v[35]=s("span",{slot:"icon",class:"material-symbols-rounded"},"find_replace",-1)),s("span",null,u(r(o)("replace")),1)]),v[39]||(v[39]=s("m3e-divider",null,null,-1)),s("m3e-menu-item",{class:"ctx-item",onClick:v[8]||(v[8]=H=>E("command-palette"))},[v[36]||(v[36]=s("span",{slot:"icon",class:"material-symbols-rounded"},"keyboard_command_key",-1)),s("span",null,u(r(o)("commandPaletteTitle")),1)])],64)):e.type==="tabbar"&&e.tabGroupId?(m(),h(ve,{key:3},[e.webMode?B("",!0):(m(),h(ve,{key:0},[s("m3e-menu-item",{class:"ctx-item",onClick:v[9]||(v[9]=H=>E("group-detach"))},[v[40]||(v[40]=s("span",{slot:"icon",class:"material-symbols-rounded"},"open_in_new",-1)),s("span",null,u(r(o)("detachGroup")),1)]),v[41]||(v[41]=s("m3e-divider",null,null,-1))],64)),s("m3e-menu-item",{class:"ctx-item",onClick:v[10]||(v[10]=H=>E("group-split-horizontal"))},[v[42]||(v[42]=s("span",{slot:"icon",class:"material-symbols-rounded"},"splitscreen_right",-1)),s("span",null,u(r(o)("splitEditorRight")),1)]),s("m3e-menu-item",{class:"ctx-item",onClick:v[11]||(v[11]=H=>E("group-split-vertical"))},[v[43]||(v[43]=s("span",{slot:"icon",class:"material-symbols-rounded"},"splitscreen_bottom",-1)),s("span",null,u(r(o)("splitEditorDown")),1)]),v[45]||(v[45]=s("m3e-divider",null,null,-1)),s("m3e-menu-item",{class:"ctx-item",onClick:v[12]||(v[12]=H=>E("group-close"))},[v[44]||(v[44]=s("span",{slot:"icon",class:"material-symbols-rounded"},"close",-1)),s("span",null,u(r(o)("closeEditorGroup")),1)])],64)):e.type==="tab"&&e.tabTarget?(m(),h(ve,{key:4},[e.tabTarget.isDirty?(m(),h("m3e-menu-item",{key:0,class:"ctx-item",onClick:v[13]||(v[13]=H=>E("tab-save"))},[v[46]||(v[46]=s("span",{slot:"icon",class:"material-symbols-rounded"},"save",-1)),s("span",null,u(r(o)("save")),1)])):B("",!0),s("m3e-menu-item",{class:"ctx-item",onClick:v[14]||(v[14]=H=>E("tab-close"))},[v[47]||(v[47]=s("span",{slot:"icon",class:"material-symbols-rounded"},"close",-1)),s("span",null,u(r(o)("close")),1)]),v[55]||(v[55]=s("m3e-divider",null,null,-1)),s("m3e-menu-item",C2,[v[48]||(v[48]=s("span",{slot:"icon",class:"material-symbols-rounded"},"splitscreen_right",-1)),s("m3e-menu-trigger",P2,u(r(o)("split")),1)]),e.webMode?B("",!0):(m(),h("m3e-menu-item",{key:1,class:"ctx-item",onClick:v[15]||(v[15]=H=>E("tab-detach"))},[v[49]||(v[49]=s("span",{slot:"icon",class:"material-symbols-rounded"},"open_in_new",-1)),s("span",null,u(r(o)("detachGroup")),1)])),e.webMode?B("",!0):(m(),h("m3e-divider",$2)),e.webMode?B("",!0):(m(),h("m3e-menu-item",{key:3,class:"ctx-item",onClick:v[16]||(v[16]=H=>E("reveal-in-explorer"))},[v[50]||(v[50]=s("span",{slot:"icon",class:"material-symbols-rounded"},"folder_open",-1)),s("span",null,u(r(o)("openInExplorer")),1)])),s("m3e-menu-item",{class:"ctx-item",onClick:v[17]||(v[17]=H=>E("rename"))},[v[51]||(v[51]=s("span",{slot:"icon",class:"material-symbols-rounded"},"edit",-1)),s("span",null,u(r(o)("rename")),1)]),s("m3e-menu-item",{class:"ctx-item delete-item",onClick:v[18]||(v[18]=H=>E("delete"))},[v[52]||(v[52]=s("span",{slot:"icon",class:"material-symbols-rounded"},"delete",-1)),s("span",null,u(r(o)("delete")),1)]),e.tabTarget.isPython?(m(),h(ve,{key:4},[v[54]||(v[54]=s("m3e-divider",null,null,-1)),s("m3e-menu-item",{class:"ctx-item run-item",onClick:v[19]||(v[19]=H=>E("run"))},[v[53]||(v[53]=s("span",{slot:"icon",class:"material-symbols-rounded"},"play_arrow",-1)),s("span",null,u(r(o)("run")),1)])],64)):B("",!0)],64)):e.type==="filetree"?(m(),h(ve,{key:5},[e.targetItem?(m(),h(ve,{key:0},[!e.targetItem.isFolder&&e.targetItem.name.endsWith(".py")?(m(),h("m3e-menu-item",{key:0,class:"ctx-item run-item",onClick:v[20]||(v[20]=H=>E("run"))},[v[56]||(v[56]=s("span",{slot:"icon",class:"material-symbols-rounded"},"play_arrow",-1)),s("span",null,u(r(o)("run")),1)])):B("",!0),s("m3e-menu-item",{class:"ctx-item",onClick:v[21]||(v[21]=H=>E("rename"))},[v[57]||(v[57]=s("span",{slot:"icon",class:"material-symbols-rounded"},"edit",-1)),s("span",null,u(r(o)("rename")),1)]),e.webMode?B("",!0):(m(),h("m3e-menu-item",{key:1,class:"ctx-item",onClick:v[22]||(v[22]=H=>E("reveal-in-explorer"))},[v[58]||(v[58]=s("span",{slot:"icon",class:"material-symbols-rounded"},"folder_open",-1)),s("span",null,u(r(o)("openInExplorer")),1)])),s("m3e-menu-item",{class:"ctx-item delete-item",onClick:v[23]||(v[23]=H=>E("delete"))},[v[59]||(v[59]=s("span",{slot:"icon",class:"material-symbols-rounded"},"delete",-1)),s("span",null,u(r(o)("delete")),1)]),v[60]||(v[60]=s("m3e-divider",null,null,-1))],64)):B("",!0),s("m3e-menu-item",{class:"ctx-item",onClick:v[24]||(v[24]=H=>E("new-file"))},[v[61]||(v[61]=s("span",{slot:"icon",class:"material-symbols-rounded"},"note_add",-1)),s("span",null,u(r(o)("newFile")),1)]),s("m3e-menu-item",{class:"ctx-item",onClick:v[25]||(v[25]=H=>E("new-folder"))},[v[62]||(v[62]=s("span",{slot:"icon",class:"material-symbols-rounded"},"create_new_folder",-1)),s("span",null,u(r(o)("newFolder")),1)])],64)):B("",!0),e.pluginItems&&e.pluginItems.length>0?(m(),h(ve,{key:6},[v[63]||(v[63]=s("m3e-divider",null,null,-1)),(m(!0),h(ve,null,Ae(e.pluginItems,H=>(m(),h("m3e-menu-item",{key:H.id,class:"ctx-item",onClick:J=>D(H.id)},[s("span",R2,u(H.icon||"extension"),1),s("span",null,u(H.title),1)],8,q2))),128))],64)):B("",!0)],544),s("m3e-menu",L2,[s("m3e-menu-item",{class:"ctx-item",onClick:v[26]||(v[26]=H=>E("tab-split-horizontal"))},[v[64]||(v[64]=s("span",{slot:"icon",class:"material-symbols-rounded"},"splitscreen_right",-1)),s("span",null,u(r(o)("splitEditorRight")),1)]),s("m3e-menu-item",{class:"ctx-item",onClick:v[27]||(v[27]=H=>E("tab-split-vertical"))},[v[65]||(v[65]=s("span",{slot:"icon",class:"material-symbols-rounded"},"splitscreen_bottom",-1)),s("span",null,u(r(o)("splitEditorDown")),1)])])]))}}),O2=pt(A2,[["__scopeId","data-v-5588b168"]]),z2=5e3;class N2{constructor(t){Ue(this,"timer",null);Ue(this,"snapshot",new Map);Ue(this,"ticking",!1);Ue(this,"primed",!1);Ue(this,"onChange");this.onChange=t}async prime(){try{const t=await we.scanWorkspace();this.snapshot=new Map(t.map(n=>[n.path,n])),this.primed=!0}catch{}}async checkNow(){if(!this.primed){await this.prime();return}await this.tick(!0)}start(){this.stop(),this.timer=setInterval(()=>void this.tick(),z2)}stop(){this.timer!==null&&clearInterval(this.timer),this.timer=null}async tick(t=!1){if(!(this.ticking||!t&&document.visibilityState!=="visible")){this.ticking=!0;try{const n=await we.scanWorkspace(),i=new Map(n.map(l=>[l.path,l])),o={added:[],removed:[],modified:[]};for(const[l,c]of i){const p=this.snapshot.get(l);p?!c.isFolder&&(p.mtime!==c.mtime||p.size!==c.size)&&o.modified.push(l):o.added.push(c)}for(const l of this.snapshot.keys())i.has(l)||o.removed.push(l);this.snapshot=i,(o.added.length||o.removed.length||o.modified.length)&&this.onChange(o)}catch{}finally{this.ticking=!1}}}}const D2="python-you-editor-windows",pa="__python_you_editor_window_bus__",Ol="python-you:editor-window";let zn=null;if(typeof BroadcastChannel<"u")try{zn=new BroadcastChannel(D2)}catch{zn=null}async function oo(e){let t;try{t=JSON.parse(JSON.stringify(e))}catch{t=e}if(we.available())try{const{emit:n}=await Xs(async()=>{const{emit:i}=await Promise.resolve().then(()=>Br);return{emit:i}},void 0);await n(Ol,t);return}catch{}if(zn){zn.postMessage(t);return}try{const n=`${Date.now()}-${Math.random().toString(36).slice(2)}`;window.localStorage.setItem(pa,JSON.stringify({...t,nonce:n})),window.localStorage.removeItem(pa)}catch{}}async function M2(e){if(we.available())try{const{listen:n}=await Xs(async()=>{const{listen:i}=await Promise.resolve().then(()=>Br);return{listen:i}},void 0);return await n(Ol,i=>e(i.payload))}catch{}if(zn){const n=i=>e(i.data);return zn.addEventListener("message",n),()=>zn==null?void 0:zn.removeEventListener("message",n)}const t=n=>{if(!(n.key!==pa||!n.newValue))try{const i=JSON.parse(n.newValue);e(i)}catch{}};return window.addEventListener("storage",t),()=>window.removeEventListener("storage",t)}const F2=e=>`index.html?detachedGroup=${encodeURIComponent(e)}`;function W2(e,t){const n=`${window.location.pathname}?detachedGroup=${encodeURIComponent(e)}`;return!!window.open(n,`editor-${e}`,`popup,width=1000,height=720,title=${encodeURIComponent(t)}`)}async function U2(e,t){if(we.available())try{const{WebviewWindow:n}=await Xs(async()=>{const{WebviewWindow:l}=await import("./webviewWindow-D1w0Z8fh.js");return{WebviewWindow:l}},__vite__mapDeps([0,1,2,3,4,5,6])),i=`editor-${e}-${Date.now().toString(36)}`,o=new n(i,{url:F2(e),title:t,width:1e3,height:720,minWidth:480,minHeight:360,center:!0,decorations:!1,transparent:!0});return await new Promise((l,c)=>{const p=o.once("tauri://created",()=>l()),f=o.once("tauri://error",y=>c(y))}),!0}catch(n){console.error("Failed to create detached editor window:",n)}return W2(e,t)}const Ar="python_you_session";function j2(e){const t=P([]),n=P(null),i=P({}),o=P({isOpen:!1,tabId:null,tabName:"",groupId:null}),l=P(null),c=P([{id:"group-1",tabIds:[],activeTabId:null}]),p=P({type:"leaf",groupId:"group-1"}),f=P("group-1");let y=2,E=1;const D=M(()=>t.value.find(k=>k.id===n.value)||null),A=M(()=>c.value.find(k=>k.id===f.value)||c.value[0]||null),v=k=>c.value.find(F=>F.tabIds.includes(k))||null,H=()=>`group-${y++}`,J=(k,F,z)=>{const fe=c.value.find(Ie=>Ie.id===F)||c.value[0];if(fe){if(!fe.tabIds.includes(k)){const Ie=z===void 0?fe.tabIds.length:Math.max(0,Math.min(z,fe.tabIds.length));fe.tabIds.splice(Ie,0,k)}fe.activeTabId=k,f.value=fe.id,n.value=k}},ee=(k,F)=>{const z=c.value.find(fe=>fe.id===F);z&&(z.tabIds.includes(k)||z.tabIds.push(k),z.activeTabId=k,f.value=z.id,n.value=k)},I=k=>{const F=c.value.find(z=>z.id===k);F&&(f.value=F.id,n.value=F.activeTabId)},C=(k,F)=>{k.activeTabId=k.tabIds.length>0?k.tabIds[Math.max(0,Math.min(F,k.tabIds.length-1))]:null},w=k=>k.type==="leaf"?[k.groupId]:[...w(k.first),...w(k.second)],T=(k,F,z)=>k.type==="leaf"?k.groupId===F?z:k:{...k,first:T(k.first,F,z),second:T(k.second,F,z)},de=(k,F,z)=>k.type==="leaf"?k:k.id===F?z:{...k,first:de(k.first,F,z),second:de(k.second,F,z)},X=(k,F)=>k.type==="leaf"?null:k.id===F?k:X(k.first,F)||X(k.second,F),me=(k,F)=>k.type==="leaf"?null:k.first.type==="leaf"&&k.first.groupId===F?{parent:k,side:"first"}:k.second.type==="leaf"&&k.second.groupId===F?{parent:k,side:"second"}:me(k.first,F)||me(k.second,F),ce=(k,F)=>k.length===F.length&&k.every((z,fe)=>z===F[fe]),oe=(k,F)=>ce(w(k),F)?k:k.type==="leaf"?null:oe(k.first,F)||oe(k.second,F),te=(k,F)=>k.type==="leaf"?k.groupId===F?k:null:te(k.first,F)||te(k.second,F),qe=(k,F,z)=>ce(w(k),F)?z:k.type==="leaf"?k:{...k,first:qe(k.first,F,z),second:qe(k.second,F,z)},Ke=k=>{const F=me(p.value,k);if(!F)return null;const z=F.side==="first"?F.parent.second:F.parent.first,fe={groupId:k,siblingLeafIds:w(z),orientation:F.parent.orientation,ratio:F.parent.ratio,position:F.side==="first"?"before":"after"};return p.value=de(p.value,F.parent.id,z),fe},Me=k=>{if(te(p.value,k.groupId))return;const F={type:"leaf",groupId:k.groupId};let z=oe(p.value,k.siblingLeafIds);if(!z&&k.siblingLeafIds.length>0&&(z=te(p.value,k.siblingLeafIds[0])),!z){const je={type:"split",id:`split-${E++}`,orientation:k.orientation,ratio:50,first:p.value,second:F};p.value=je;return}const fe=w(z),Ie={type:"split",id:`split-${E++}`,orientation:k.orientation,ratio:k.ratio,first:k.position==="before"?F:z,second:k.position==="before"?z:F};p.value=qe(p.value,fe,Ie)},We=(k,F)=>{if(k.type==="leaf")return k.groupId===F?null:k;const z=We(k.first,F),fe=We(k.second,F);return z?fe?{...k,first:z,second:fe}:z:fe},ue=(k,F,z)=>k.type==="leaf"?k:k.id===F?{...k,ratio:Math.max(0,Math.min(100,z))}:{...k,first:ue(k.first,F,z),second:ue(k.second,F,z)},pe=()=>{let k={type:"leaf",groupId:c.value[0].id};for(let F=1;F<c.value.length;F++)k={type:"split",id:`split-${E++}`,orientation:"horizontal",ratio:50,first:k,second:{type:"leaf",groupId:c.value[F].id}};return k},ge=k=>{if(c.value.length<=1)return;const F=c.value.findIndex(je=>je.id===k);if(F===-1)return;const z=c.value[F],fe=c.value[F-1]||c.value[F+1];if(fe){for(const je of z.tabIds)!c.value.some(Be=>Be.id!==k&&Be.tabIds.includes(je))&&!fe.tabIds.includes(je)&&fe.tabIds.push(je);fe.activeTabId||(fe.activeTabId=fe.tabIds[0]??null)}c.value=c.value.filter(je=>je.id!==k);const Ie=We(p.value,k);if(Ie&&(p.value=Ie),f.value===k){const je=fe||c.value[0];f.value=je.id,n.value=je.activeTabId}},G=()=>{if(c.value.length<=1)return;let k=0;for(;c.value.length>1&&k++<20;){const F=c.value.find(z=>z.tabIds.length===0);if(!F)break;ge(F.id)}},Q=()=>{var k;try{const F=z=>{var fe;return((fe=t.value.find(Ie=>Ie.id===z))==null?void 0:fe.path)||""};Le.setItem(Ar,JSON.stringify({version:2,tabs:t.value.map(z=>z.path),active:((k=D.value)==null?void 0:k.path)||null,cursors:i.value,groups:c.value.map(z=>({id:z.id,tabs:z.tabIds.map(F).filter(Boolean),active:z.activeTabId&&F(z.activeTabId)||null})),layout:p.value,activeGroupId:f.value}))}catch{}},Z=k=>{k!=null&&k.path&&(i.value[k.path]={line:k.line,col:k.col},Q())},N=()=>{y=c.value.reduce((F,z)=>{const fe=Number(z.id.split("-").pop());return Number.isFinite(fe)?Math.max(F,fe):F},1)+1},ie=(k,F)=>{if(k.type==="leaf")return F.has(k.groupId)?k:null;const z=ie(k.first,F),fe=ie(k.second,F);return z?fe?{...k,first:z,second:fe}:z:fe},ne=async()=>{var k;try{const F=Le.getItem(Ar);if(!F)return;const z=JSON.parse(F);if(z.cursors&&(i.value=z.cursors),c.value=[{id:"group-1",tabIds:[],activeTabId:null}],p.value={type:"leaf",groupId:"group-1"},f.value="group-1",n.value=null,Array.isArray(z.tabs)&&z.tabs.length>0){const fe=e.getWorkspaceRoot(),Ie=[];for(const je of z.tabs){const yt=fe?await e.findOrLoadFileByPath(e.getWorkspaceItems(),je,fe):e.findFileByPath(e.getWorkspaceItems(),je);yt&&Ie.push(yt)}t.value=[],await Promise.all(Ie.map(je=>e.ensureFileContent(je)));for(const je of Ie)Y(je)}if(Array.isArray(z.groups)&&z.groups.length>0){const fe=new Map(t.value.map(je=>[je.path,je.id])),Ie=[];for(const je of z.groups){const yt=new Set,Be=[];for(const Nt of Array.isArray(je.tabs)?je.tabs:[]){if(typeof Nt!="string")continue;const Rt=fe.get(Nt);Rt&&!yt.has(Rt)&&(yt.add(Rt),Be.push(Rt))}const vt=typeof je.active=="string"&&fe.get(je.active)||null;Ie.push({id:typeof je.id=="string"&&je.id?je.id:H(),tabIds:Be,activeTabId:vt||Be[0]||null})}if(Ie.length>0){const je=new Set;c.value=Ie.map(_t=>(je.has(_t.id)&&(_t.id=H()),je.add(_t.id),_t)),N();const yt=new Set(c.value.map(_t=>_t.id)),Be=z.layout&&typeof z.layout=="object"?ie(z.layout,yt):null,vt=Be?w(Be):[],Nt=vt.length===c.value.length&&c.value.every(_t=>vt.includes(_t.id));p.value=Be&&Nt?Be:pe();const Rt=typeof z.activeGroupId=="string"?z.activeGroupId:"",_n=c.value.find(_t=>_t.id===Rt)||c.value[0];f.value=_n.id,n.value=_n.activeTabId}}else{const fe=c.value[0];fe.tabIds=t.value.map(Ie=>Ie.id),fe.activeTabId=z.active?((k=t.value.find(Ie=>Ie.path===z.active))==null?void 0:k.id)||fe.tabIds[0]||null:fe.tabIds[0]||null,n.value=fe.activeTabId,p.value={type:"leaf",groupId:fe.id}}}catch{}};function Y(k){const F=t.value.find(z=>z.fileId===k.id||z.path===k.path);if(F){const z=c.value.find(fe=>fe.id===f.value&&fe.tabIds.includes(F.id))||v(F.id);z?ee(F.id,z.id):J(F.id,f.value)}else{const z={id:`tab-${k.id}`,fileId:k.id,name:k.name,path:k.path,content:k.content||"",savedContent:k.content||"",isDirty:!1,language:k.name.endsWith(".py")?"python":"plaintext"};t.value.push(z),J(z.id,f.value)}e.setActiveNavTab("explorer")}const V=(k,F)=>{if(F){ee(k,F);return}const z=v(k);z?ee(k,z.id):n.value=k},se=(k,F)=>{const z=c.value.find(Ie=>Ie.id===k);if(!z)return!1;const fe=z.tabIds.indexOf(F);return fe===-1?!1:(z.tabIds.splice(fe,1),z.activeTabId===F&&C(z,fe),!0)},j=(k,F)=>{const z=t.value.find(fe=>fe.id===k);z&&(z.isDirty?o.value={isOpen:!0,tabId:z.id,tabName:z.name,groupId:F||null}:U(k,F))},U=(k,F)=>{if(F){if(se(F,k),c.value.some(Ie=>Ie.tabIds.includes(k))||(t.value=t.value.filter(Ie=>Ie.id!==k),hs(k)),f.value===F){const Ie=c.value.find(je=>je.id===F);n.value=(Ie==null?void 0:Ie.activeTabId)??null}G();return}let z=null;for(const fe of c.value){const Ie=fe.tabIds.indexOf(k);Ie!==-1&&(fe.tabIds.splice(Ie,1),fe.activeTabId===k&&C(fe,Ie),!z&&fe.activeTabId&&(z=fe.activeTabId))}t.value=t.value.filter(fe=>fe.id!==k),hs(k),n.value===k&&(n.value=z),G()},re=async()=>{const k=o.value.tabId,F=o.value.groupId;o.value.isOpen=!1,k&&(await gt(k),l.value||U(k,F))},Ce=()=>{o.value.tabId&&U(o.value.tabId,o.value.groupId),o.value.isOpen=!1},Oe=()=>{o.value.isOpen=!1},it=(k,F)=>{const z=t.value.find(fe=>fe.id===k);z&&(z.content=F,z.isDirty=z.content!==z.savedContent)},ut=async k=>{var z;k.savedContent=k.content,k.isDirty=!1;const F=e.findItemById(e.getWorkspaceItems(),k.fileId);if(F&&(F.content=k.content),e.getWorkspaceRoot()){const fe=bt(e.getWorkspaceRoot(),k.path);F?await e.writeDiskFile(F,fe,k.content):we.writeFile(fe,k.content).catch(()=>{})}e.showToast(Je("toastFileSaved").replace("{name}",k.name)),(z=e.onDidSave)==null||z.call(e,k.path,k.content)},gt=async k=>{const F=t.value.find(fe=>fe.id===k);if(!F)return;const z=e.findItemById(e.getWorkspaceItems(),F.fileId);if(e.getWorkspaceRoot()&&(z==null?void 0:z.mtime)!==void 0){const fe=bt(e.getWorkspaceRoot(),F.path);try{if(await we.statMtime(fe)!==z.mtime){l.value={tabId:k,name:F.name};return}}catch{}}await ut(F)},S=async()=>{const k=l.value;if(l.value=null,!k)return;const F=t.value.find(z=>z.id===k.tabId);F&&await ut(F)},O=()=>{l.value=null},_e=(k,F,z,fe=!1,Ie="after",je)=>{var _n;if(!c.value.find(_t=>_t.id===k))return;const Be={id:H(),tabIds:[],activeTabId:null};c.value=[...c.value,Be];let vt;if(z){if(fe){const _t=je||((_n=c.value.find(xn=>xn.id!==Be.id&&xn.tabIds.includes(z)))==null?void 0:_n.id);vt=_t?c.value.find(xn=>xn.id===_t):void 0,vt&&se(vt.id,z)}Be.tabIds=[z],Be.activeTabId=z}const Nt={type:"leaf",groupId:k},Rt={type:"leaf",groupId:Be.id};p.value=T(p.value,k,{type:"split",id:`split-${E++}`,orientation:F,ratio:50,first:Ie==="before"?Rt:Nt,second:Ie==="before"?Nt:Rt}),f.value=Be.id,n.value=Be.activeTabId,fe&&vt&&vt.id!==Be.id&&vt.tabIds.length===0&&c.value.length>1&&ge(vt.id)},R=k=>{var F;_e(f.value,k,((F=D.value)==null?void 0:F.id)||null,!1)},_=(k,F,z,fe)=>{const Ie=c.value.find(Be=>Be.id===F);if(!Ie)return;if(fe===F||!fe&&Ie.tabIds.includes(k)){const Be=Ie.tabIds.indexOf(k);if(Be===-1)return;Ie.tabIds.splice(Be,1);const vt=z===void 0?Ie.tabIds.length:Math.max(0,Math.min(z,Ie.tabIds.length));Ie.tabIds.splice(vt,0,k),Ie.activeTabId=k,f.value=Ie.id,n.value=k;return}const yt=(fe?c.value.find(Be=>Be.id===fe&&Be.tabIds.includes(k)):void 0)||c.value.find(Be=>Be.id!==F&&Be.tabIds.includes(k));if(yt&&se(yt.id,k),Ie.tabIds.includes(k)){if(z!==void 0){const Be=Ie.tabIds.indexOf(k);Ie.tabIds.splice(Be,1);const vt=Math.max(0,Math.min(z,Ie.tabIds.length));Ie.tabIds.splice(vt,0,k)}Ie.activeTabId=k,f.value=Ie.id,n.value=k,G();return}J(k,F,z),G()},W=(k,F,z)=>{_(F,k,z,k)},le=k=>{ge(k)},Pe=(k,F)=>{const z=X(p.value,k);if(!z)return;const fe=F==="start"?z.first:z.second,Ie=F==="start"?z.second:z.first,je=w(fe),yt=w(Ie);if(yt.length===0)return;const Be=c.value.find(vt=>vt.id===yt[0]);if(Be){for(const vt of je){const Nt=c.value.find(Rt=>Rt.id===vt);if(Nt)for(const Rt of Nt.tabIds)Be.tabIds.includes(Rt)||Be.tabIds.push(Rt)}Be.activeTabId||(Be.activeTabId=Be.tabIds[0]??null),c.value=c.value.filter(vt=>!je.includes(vt.id)),p.value=de(p.value,k,Ie),je.includes(f.value)&&(f.value=Be.id,n.value=Be.activeTabId)}},Ee=()=>{const k=c.value[0];if(!k)return;const F=new Set,z=[];for(const Ie of c.value)for(const je of Ie.tabIds)F.has(je)||(F.add(je),z.push(je));const fe=n.value&&F.has(n.value)?n.value:z[0]??null;c.value=[{id:k.id,tabIds:z,activeTabId:fe}],p.value={type:"leaf",groupId:k.id},f.value=k.id,n.value=fe},Te=k=>k.type==="leaf"?k:{...k,ratio:50,first:Te(k.first),second:Te(k.second)},Ne=()=>{p.value=Te(p.value)},Ye=k=>{var z;const F=t.value.find(fe=>fe.fileId===k);if(F){for(const fe of c.value){const Ie=fe.tabIds.indexOf(F.id);Ie!==-1&&(fe.tabIds.splice(Ie,1),fe.activeTabId===F.id&&C(fe,Ie))}t.value=t.value.filter(fe=>fe.id!==F.id),hs(F.id),n.value===F.id&&(n.value=((z=A.value)==null?void 0:z.activeTabId)??null),G()}},nt=()=>{t.value=[],hs(),n.value=null,c.value=[{id:"group-1",tabIds:[],activeTabId:null}],p.value={type:"leaf",groupId:"group-1"},f.value="group-1",y=2,E=1},$t=(k,F)=>{const z=t.value.find(fe=>fe.fileId===k.id);z&&(z.name=F,z.path=k.path)},rn=(k,F,z=!1)=>{const fe=t.value.find(Ie=>Ie.fileId===k.id||Ie.path===k.path);fe&&(!fe.isDirty||z)&&(fe.content=F,fe.savedContent=F,z&&(fe.isDirty=!1))};return Re(f,k=>{const F=c.value.find(z=>z.id===k);F&&(n.value=F.activeTabId)}),Re(t,Q,{deep:!0}),Re(c,Q,{deep:!0}),Re(p,Q,{deep:!0}),Re(f,Q),Re(n,Q),{openTabs:t,activeEditorTabId:n,sessionCursors:i,unsavedDialogState:o,conflictState:l,activeTabObject:D,groups:c,layout:p,activeGroupId:f,activeGroup:A,saveSession:Q,handleCursorChange:Z,restoreSession:ne,openFileInTab:Y,handleSelectTab:V,handleCloseTab:j,forceCloseTab:U,handleUnsavedSave:re,handleUnsavedDontSave:Ce,handleUnsavedCancel:Oe,handleContentChange:it,commitSave:ut,handleSaveTab:gt,handleConflictOverwrite:S,handleConflictCancel:O,closeTabForFileId:Ye,resetTabs:nt,renameTabForFile:$t,refreshTabContent:rn,findGroupOfTab:v,setActiveGroup:I,splitGroup:_e,splitActiveGroup:R,moveTab:_,reorderTab:W,closeGroup:le,collapseSplit:Pe,detachGroupFromLayout:Ke,reattachGroupToLayout:Me,resetLayout:Ee,resetSplitRatios:Ne,setSplitRatio:(k,F)=>{p.value=ue(p.value,k,F)}}}function ta(e){const t=[];for(const n of e){const i=n.replace(/\r\n/g,`
`).split(`
`);for(const o of i){const l=o.trim();l.length>0&&t.push(l)}}return t}function zl(e,t){const n=ta(e);if(Array.isArray(t)){let l=[];for(const c of t){const p=zl(e,c);if(p.passed)return{...p,mode:"multi-case"};l.length===0&&(l=p.expectedLines)}return{passed:!1,mode:"multi-case",expectedLines:l,actualLines:n}}if(typeof t=="object"){if(t.mode==="regex"){let p=!1;try{p=new RegExp(t.pattern,t.flags??"m").test(n.join(`
`))}catch{p=!1}return{passed:p,mode:"regex",expectedLines:[`/${t.pattern}/`],actualLines:n}}const l=ta([t.lines.join(`
`)]);let c=0;for(const p of n)c<l.length&&p===l[c]&&c++;return{passed:c===l.length,mode:"include",expectedLines:l,actualLines:n}}const i=ta([String(t)]);return{passed:n.length===i.length&&n.every((l,c)=>l===i[c]),mode:"exact",expectedLines:i,actualLines:n}}const na="python_you_last_tutorial_topic",B2="python_you_quiz_focus_topic";function G2(e){const t=P(null),n=P(Le.getItem(na)||"p1_home"),i=P(!1),o=P(null),l=P({isOpen:!1,expected:"",actual:""}),c=M(()=>{const I=l.value,C=I.expected.split(`
`),w=I.actual.split(`
`),T=Math.max(C.length,w.length);return Array.from({length:T},(de,X)=>({i:X,expected:C[X]||"",actual:w[X]||"",diff:(C[X]||"")!==(w[X]||"")}))}),p=M(()=>{var I;return!!(t.value&&((I=e.getActiveTab())==null?void 0:I.name)==="tutorial_demo.py")}),f=M(()=>{var I;return p.value&&!((I=t.value)!=null&&I.isQuiz)}),y=I=>{n.value=I,Le.setItem(na,I)},E=()=>{t.value=null},D=I=>{let C="",w="",T="",de=!1,X="",me="",ce="",oe="";typeof I=="string"?C=I:I&&typeof I=="object"&&(C=I.code||"",w=I.topicId||"",T=I.topicTitle||"",de=!!I.isQuiz,X=I.questionId||"",me=I.expectedOutput||"",ce=I.question||"",oe=I.hint||""),w&&(t.value={id:w,title:(T||Je("correspondingTutorial"))+(de?Je("quizSuffix"):""),isQuiz:de||void 0,questionId:X||void 0,expectedOutput:me||void 0,question:ce||void 0,hint:oe||void 0},n.value=w),de&&X?i.value=e.quizData.getResult(w,X)==="pass":i.value=!1;const te=de&&X?`${w}#${X}`:`topic:${w}`,qe=o.value;return o.value=te,{code:C,topicId:w,isQuiz:de,questionId:X,bufferKey:te,prevBufferKey:qe}},A=I=>{e.setActiveNavTab("tutorial"),I?n.value=I:n.value=Le.getItem(na)||"p1_home"},v=I=>{e.setActiveNavTab("tutorial"),I&&(n.value=I),at(()=>{e.openQuizExternally(n.value)})},H=async()=>{const I=t.value;if(!(I!=null&&I.isQuiz)){e.showToast(Je("toastNotQuizCode"));return}const C=e.getActiveTab();if(!C){e.showToast(Je("toastOpenQuizCode"));return}const w=C.content||"",T=[],de=await e.runCode(w,e.getWorkspaceItems(),te=>{e.pushConsole(te),te.type==="stdout"&&T.push(te.text)},e.getDemoMode());if(de.busy){e.showToast(Je("toastRunnerBusy"));return}if(!de.success){if(de.failureKind==="unsupportedSyntax"){e.showToast(Je("toastDemoUnsupported"));return}e.showToast(Je("toastRunError"));return}const{passed:X,expectedLines:me,actualLines:ce}=zl(T,I.expectedOutput||"");i.value=X;const oe=e.quizData.getResult(I.id,I.questionId||"")==="pass";e.quizData.setResult(I.id,I.questionId||"",X||oe?"pass":"fail"),X?(e.quizData.syncCompletion(I.id),e.showToast(Je("toastQuizPassed")),I.isQuiz&&I.questionId&&(Le.setItem(B2,I.id),window.setTimeout(()=>{t.value===I&&v(I.id)},1200))):(l.value={isOpen:!0,expected:me.join(`
`),actual:ce.join(`
`)},e.showToast(Je("toastQuizFailed")))};return{activeTutorialSource:t,activeTutorialTopicId:n,activeQuizPassed:i,demoBufferKey:o,quizCompareDialog:l,quizCompareRows:c,isTutorialQuizMode:p,canReturnToTutorial:f,setTutorialTopicId:y,clearTutorialSource:E,beginTutorialLoad:D,handleReturnToTutorial:A,handleReturnToQuiz:v,handleQuizSubmit:H,handleCheckAnswerClick:()=>{const I=t.value;if(!I||!p.value)return;const C=I.questionId?e.quizData.getResult(I.id,I.questionId)==="pass":!1;i.value=C,C?(e.showToast(Je("toastQuizPassed")),v(I.id)):H()},handleTutorialBtnClick:()=>{const I=t.value;!I||!f.value||A(I.id)}}}function H2(e){const t=P(null),n=(p,f)=>{var y;t.value={cmd:p,arg:f,seq:(((y=t.value)==null?void 0:y.seq)??0)+1}},i=P({canUndo:!1,canRedo:!1}),o=P({line:1,col:1});return{editorCommand:t,sendEditorCommand:n,editorUndoState:i,editorCursor:o,onEditorCursorChange:p=>{o.value={line:p.line,col:p.col},e.onCursorChange(p)},handleEditorCopyResult:p=>{e.showToast(Je(p?"toastCopiedToClipboard":"toastSelectEditorText"))}}}const V2={key:0,id:"nav-rail"},Q2=["selected"],K2=["selected"],Y2=["selected"],J2=["selected"],X2=["data-tab","selected","onClick"],Z2={slot:"icon",class:"material-symbols-rounded"},eE={slot:"selected-icon",class:"material-symbols-rounded-fill"},tE=["data-tab","onClick"],nE={slot:"icon",class:"material-symbols-rounded"},sE=["selected"],iE={key:0,class:"windows-title-bar","data-tauri-drag-region":""},oE={id:"fileMenu"},aE={id:"editMenu"},rE={id:"layoutMenu"},lE=["disabled"],dE=["disabled"],uE={size:"extra-small"},cE={for:"fileMenu"},pE={size:"extra-small"},mE={for:"editMenu"},fE={size:"extra-small"},gE={for:"layoutMenu"},hE={key:1,class:"title-bar-brand"},vE={class:"windows-controls"},yE=["title"],bE=["title"],_E=["title"],xE={class:"app-layout-wrapper"},wE={key:0,class:"web-env-banner"},kE={key:1,class:"editor-toolbar"},TE={class:"toolbar-group"},EE=["title"],IE=["title"],SE=["disabled","title"],CE=["disabled","title"],PE=["disabled","title"],$E={class:"toolbar-group"},qE=["disabled","title"],RE=["disabled","title"],LE=["disabled","title"],AE=["disabled","title"],OE=["disabled","title"],zE={key:0,class:"toolbar-group"},NE=["title","onClick"],DE={class:"material-symbols-rounded"},ME={class:"run-group"},FE=["title"],WE=["disabled","title"],UE={class:"toolbar-group toolbar-group-end"},jE=["disabled","title"],BE=["title"],GE={key:3,class:"main-workspace"},HE=["open"],VE={slot:"header",class:"m3e-dialog-title-row"},QE={class:"m3e-dialog-title"},KE={class:"m3e-dialog-desc"},YE={slot:"actions",class:"m3e-dialog-actions"},JE=["open"],XE={slot:"header",class:"m3e-dialog-title-row"},ZE={class:"m3e-dialog-title"},e3={class:"m3e-dialog-desc"},t3={slot:"actions",class:"m3e-dialog-actions"},n3=["open"],s3={slot:"header",class:"m3e-dialog-title-row"},i3={class:"m3e-dialog-title"},o3={class:"m3e-dialog-desc"},a3={slot:"actions",class:"m3e-dialog-actions"},r3=["open"],l3={slot:"header",class:"m3e-dialog-title-row"},d3={class:"material-symbols-rounded m3e-dialog-icon"},u3={class:"m3e-dialog-title"},c3={class:"m3e-dialog-desc"},p3={class:"m3e-dialog-desc"},m3={class:"m3e-dialog-desc"},f3={class:"m3e-dialog-desc"},g3={slot:"actions",class:"m3e-dialog-actions"},h3=["open"],v3={slot:"header",class:"m3e-dialog-title-row"},y3={class:"m3e-dialog-title"},b3={class:"interpreter-dialog-body"},_3={class:"interpreter-current-status"},x3={key:0,class:"interpreter-current-status"},w3=["selected"],k3=["selected"],T3={slot:"label"},E3=["value","selected"],I3={class:"interp-option"},S3={key:0,class:"interp-path"},C3={key:2,class:"python-guide-card"},P3={class:"python-guide"},$3={slot:"supporting-text"},q3={class:"python-guide-actions"},R3=["disabled"],L3=["value","selected"],A3=["disabled"],O3={key:2,class:"python-guide-status"},z3={slot:"actions",class:"m3e-dialog-actions"},N3=["open"],D3={slot:"header",class:"m3e-dialog-title-row"},M3={class:"m3e-dialog-title"},F3={class:"quiz-compare-body"},W3={class:"quiz-compare-col"},U3={class:"quiz-compare-col-title"},j3={class:"quiz-compare-lines"},B3={class:"quiz-compare-ln"},G3={class:"quiz-compare-txt"},H3={class:"quiz-compare-col"},V3={class:"quiz-compare-col-title"},Q3={class:"quiz-compare-lines"},K3={class:"quiz-compare-ln"},Y3={class:"quiz-compare-txt"},J3={slot:"actions",class:"m3e-dialog-actions"},X3=["open"],Z3={slot:"header",class:"m3e-dialog-title-row"},eI={class:"m3e-dialog-title"},tI={class:"help-dialog-body"},nI={class:"help-dialog-inner"},sI={class:"m3e-dialog-desc"},iI={slot:"actions",class:"m3e-dialog-actions"},oI=["open"],aI={slot:"header",class:"m3e-dialog-title-row"},rI={class:"m3e-dialog-title"},lI={class:"help-dialog-body"},dI={class:"help-dialog-inner"},uI={class:"help-section-title"},cI={class:"help-section-text"},pI={class:"help-section-title"},mI={class:"help-section-text"},fI={key:0},gI={class:"help-section-title"},hI={class:"help-section-text"},vI={key:1},yI={class:"help-section-title"},bI={class:"help-section-text"},_I={class:"help-section-title"},xI={class:"help-section-text"},wI={class:"help-section-title"},kI={class:"help-section-text"},TI={slot:"actions",class:"m3e-dialog-actions"},ao=170,us=17,Or="python_you_editor_tree_ratio",zr="python_you_editor_tutorial_ratio",ki=400,Nr="python_you_detached_groups",Dr="python_you_detached_placements",ro="python-install",EI=ct({__name:"App",setup(e){const{t,tf:n}=xt(),i=ws({}),{editorCommand:o,sendEditorCommand:l,editorUndoState:c,editorCursor:p,onEditorCursorChange:f,handleEditorCopyResult:y}=H2({onCursorChange:d=>Ie(d),showToast:Ee}),E=P(null),D=P(null),A=P(null),v=()=>{const d=Le.getItem(Or);if(d===null||d==="")return us;const a=Number(d);return Number.isFinite(a)?Math.min(55,Math.max(0,a)):us},H=P(null),J=P(v()),ee=P(J.value>0?J.value:us),I=M(()=>J.value<=0),C=()=>{Le.setItem(Or,String(J.value))},w=d=>{var $;const a=($=H.value)==null?void 0:$.closest(".resizable-pane"),x=(a==null?void 0:a.clientWidth)??0;return x>0?Math.max(0,d/100*x-4):0},T=d=>{J.value=d,d>0&&w(d)>=ao&&(ee.value=d),C()},de=(d,a)=>{d==="start"&&(a&&a>0&&a<=55&&(ee.value=a),J.value=0,C())},X=()=>{var x;const d=(x=H.value)==null?void 0:x.closest(".resizable-pane"),a=(d==null?void 0:d.clientWidth)??0;return a>0?Math.min(55,(ao+4.5)/a*100):us},me=()=>{const d=ee.value>0?ee.value:us;J.value=w(d)>=ao?d:X(),C()},ce=d=>{d==="start"&&me()},oe=()=>{I.value&&me(),at(()=>{var d;return(d=E.value)==null?void 0:d.startCreateFile(null)})},te=()=>{I.value&&me(),at(()=>{var d;return(d=E.value)==null?void 0:d.startCreateFolder(null)})},qe=P(75),Ke=P(null);let Me=null,We=null;const ue=()=>{const d=Ke.value;if(!d)return;const a=d.clientHeight;if(a<=0)return;const x=Math.max(0,a-8);Me===null&&(Me=Math.max(28,(100-qe.value)/100*x));const $=Math.min(Me,x);qe.value=Math.max(0,Math.min(100,(x-$)/a*100))},pe=d=>{var x;qe.value=d;const a=((x=Ke.value)==null?void 0:x.clientHeight)||0;a>0&&(Me=Math.max(0,(100-d)/100*Math.max(0,a-8)))},ge=()=>{const d=Ke.value;d&&(We||(We=new ResizeObserver(ue)),We.disconnect(),We.observe(d),ue())},G=P({visible:!1,x:0,y:0,type:"editor",targetItem:null,tabTarget:null,tabGroupId:null,source:null}),Q=(d,a,x=null,$=null)=>{d.preventDefault(),d.stopPropagation(),re(),G.value={visible:!0,x:d.clientX,y:d.clientY,type:a,targetItem:x,tabTarget:null,tabGroupId:null,source:$}},Z=d=>{const a=nt.value.find($=>$.id===d.tabId);if(!a)return;const x=rs(Te.value,a.fileId);Q(d.event,"tab",x),G.value.tabTarget={tabId:a.id,groupId:d.groupId,name:a.name,path:a.path,isDirty:a.isDirty,isPython:a.name.endsWith(".py")}},N=d=>{At.value.some(a=>a.id===d.groupId)&&(Q(d.event,"tabbar"),G.value.tabGroupId=d.groupId)},ie=async()=>{var a;const d=G.value.type;if(d==="terminal"){const $=(G.value.source==="repl"?ss.value:Ne.value).map(ke=>ke.text).join(`
`).trim();if(!$){Ee(t("toastNoTerminalOutput"));return}const xe=await Vs($);Ee(t(xe?"toastCopiedTerminalInfo":"toastCopyFailed"));return}if(d==="tutorial"){const x=(((a=window.getSelection())==null?void 0:a.toString())||"").trim();if(!x){Ee(t("toastSelectTutorialText"));return}const $=await Vs(x);Ee(t($?"toastCopiedSelection":"toastCopyFailed"));return}l("copySelection")},ne=()=>{G.value.visible=!1},Y=async d=>{if(!Xe.value){Ee(t("toastOpenWorkspaceFirst"));return}const a=bt(Xe.value,d.path);try{d.isFolder?await ia(a):await Na(a)}catch(x){Ee(t("toastRevealFailed")+((x==null?void 0:x.message)||x))}},V=P(!1),se=P(null),j=M(()=>{const d=se.value;return d?d.isFolder?n("confirmDeleteFolderMsg",{name:d.name}):n("confirmDeleteMsg",{name:d.name}):""}),U=d=>{se.value=d,V.value=!0},re=()=>{let d=!1;return document.querySelectorAll("m3e-menu").forEach(a=>{var $;const x=a;x.matches(":popover-open")&&(d=!0,($=x.hide)==null||$.call(x))}),d},Ce=()=>{re()&&setTimeout(()=>{const d=document.activeElement;d!=null&&d.closest(".terminal-pane")||(!d||d.tagName!=="INPUT"&&d.tagName!=="TEXTAREA")&&l("focus")},60)},Oe=d=>{const a=d.target;a&&(a.closest("m3e-menu, m3e-menu-trigger")||re())},it=async()=>{var d;if(we.available()){const a=await we.pickFile();if(a)try{const x=await we.readFile(a),$=a.split(/[\\/]/).pop()||"imported.py",xe={id:`file-${Date.now()}-${Math.random().toString(36).substring(2,7)}`,name:$,path:`/${$}`,isFolder:!1,content:x,parentId:null};Te.value.push(xe),Ee(t("toastImported")),yt(xe)}catch(x){Ee(t("toastImportFailed")+((x==null?void 0:x.message)||x))}return}(d=D.value)==null||d.click()},ut=async()=>{var d;if(we.available()){const a=await we.pickFolder();a&&await gt(a);return}(d=A.value)==null||d.click()},gt=async d=>{try{await we.setWorkspaceRoot(d);const a=await we.readDirectory(d);Xe.value=d,rt.workspaceRoot=d,Te.value=cs(a),nn(),Le.setItem("python_you_workspace_root",d),await Ki();const x=fi(Te.value,"/main.py");x&&(await as(x),yt(x)),Ee(t("toastWorkspaceOpened"))}catch(a){Ee(t("toastWorkspaceOpenFailed")+((a==null?void 0:a.message)||a))}},S=d=>{const a=d.target.files;!a||a.length===0||nd(a)},O=P(!0),_e=P(t("loadingStart")),R=P("explorer"),_=P(0),W=M(()=>!we.available());Re(()=>R.value,async d=>{d==="explorer"&&(await at(),ge())});const le=P({themeMode:"dark",fontSize:15,tabSize:4,wordWrap:!0,autoSave:!0,showLineNumbers:!0,codeTheme:"github-dark",contrastLevel:"low",enableWheelZoom:!0,autoPairQuotes:!0,demoMode:!1,disableUpdateCheck:!1,detachedKeepLayout:!1,interpreter:"auto"}),Pe=M(()=>Al(le.value.codeTheme,le.value.themeMode));function Ee(d,a,x){Eo(d,a,x)}const Te=P([]),Ne=P([]),Ye=j2({getWorkspaceItems:()=>Te.value,getWorkspaceRoot:()=>Xe.value,findItemById:(d,a)=>rs(d,a),findFileByPath:(d,a)=>fi(d,a),findOrLoadFileByPath:(d,a,x)=>Fo(d,a,x),ensureFileContent:(d,a)=>as(d,a),writeDiskFile:(d,a,x)=>Uo(d,a,x),showToast:d=>Ee(d),setActiveNavTab:d=>{R.value=d},onDidSave:(d,a)=>{const x=nt.value.find($=>$.path===d);ci(En,{path:d,name:(x==null?void 0:x.name)||d.split("/").filter(Boolean).pop()||d,content:a,isDirty:!1})}}),{openTabs:nt,activeEditorTabId:$t,sessionCursors:rn,unsavedDialogState:k,conflictState:F,activeTabObject:z,saveSession:fe,handleCursorChange:Ie,restoreSession:je,openFileInTab:yt,handleSelectTab:Be,handleCloseTab:vt,forceCloseTab:Nt,handleUnsavedSave:Rt,handleUnsavedDontSave:_n,handleUnsavedCancel:_t,handleContentChange:xn,handleSaveTab:Wn,handleConflictOverwrite:zi,handleConflictCancel:$n,closeTabForFileId:Co,resetTabs:nn,renameTabForFile:Cs,refreshTabContent:Ni,groups:At,layout:Zs,activeGroupId:Bt,setActiveGroup:qn,splitActiveGroup:Ps,splitGroup:ln,moveTab:Yn,closeGroup:It,setSplitRatio:Jn,collapseSplit:Xn,detachGroupFromLayout:wn,reattachGroupToLayout:Dt,resetLayout:Po,resetSplitRatios:Di}=Ye,Gt=M(()=>i[Bt.value]||null);Re(()=>zt.jumpSeq,async()=>{var x,$;const d=zt.jumpTabId;if(!d)return;const a=At.value.find(xe=>xe.tabIds.includes(d));a&&(a.id!==Bt.value&&qn(a.id),$t.value!==d&&Be(d,a.id),await at(),($=(x=i[a.id])==null?void 0:x.jumpTo)==null||$.call(x,zt.jumpLine,zt.jumpCol))});const hn=P("editor"),ei=()=>{hn.value="terminal"},Ht=P((()=>{const d=Le.getItem(zr);if(d===null||d==="")return 68;const a=Number(d);return Number.isFinite(a)?Math.min(100,Math.max(45,a)):68})()),ti=P(Ht.value>=100?68:Ht.value),ni=M(()=>Ht.value>=100),si=()=>{Le.setItem(zr,String(Ht.value))},ii=d=>{var xe;const a=(xe=Ke.value)==null?void 0:xe.closest(".resizable-pane"),x=(a==null?void 0:a.clientWidth)??0;if(x<=0)return Number.POSITIVE_INFINITY;const $=Math.max(0,d/100*x-4);return x-$-8},$s=()=>{var x;const d=(x=Ke.value)==null?void 0:x.closest(".resizable-pane"),a=(d==null?void 0:d.clientWidth)??0;return a>0?Math.min(99,Math.max(45,(a-ki-8+4.5)/a*100)):68},qo=d=>{Ht.value=d,d<100&&ii(d)>=ki&&(ti.value=d),si()},Mi=()=>{Ht.value<100&&ii(Ht.value)>=ki&&(ti.value=Ht.value),Ht.value=100,si(),at(()=>{ge(),ue()})},qs=()=>{if(Yt.value){Ee(t("mobileTutorialOnly"));return}const d=ti.value;Ht.value=ii(d)>=ki?d:$s(),si(),R.value="explorer",at(()=>{ge(),ue()})},Ro=d=>{d==="end"&&qs()},Zn=d=>{Vo(d),R.value="tutorial",at(()=>{var a;return(a=Qo.value)==null?void 0:a.openQuizExternally(d)})},Fi=()=>{J.value=us,ee.value=us,C(),qe.value=75,Me=null,at(ue)},Lo=()=>{Po(),Fi()},kn=()=>{Di(),Fi()},Wi=Ge(),Ao=()=>{try{const d=window.sessionStorage.getItem(Nr);return d?JSON.parse(d):[]}catch{return[]}},Rs=()=>{try{const d=window.sessionStorage.getItem(Dr);return d?JSON.parse(d):{}}catch{return{}}},qt=P(Ao()),sn=P(Rs()),Un=()=>{try{window.sessionStorage.setItem(Nr,JSON.stringify(qt.value))}catch{}},es=()=>{try{window.sessionStorage.setItem(Dr,JSON.stringify(sn.value))}catch{}},ts=d=>qt.value.includes(d),Oo=d=>{const a=At.value.find($=>$.id===d);if(!a)return null;const x=a.tabIds.map($=>nt.value.find(xe=>xe.id===$)).filter(Boolean).map($=>({...$}));return{groupId:d,tabs:x,activeTabId:a.activeTabId,cursors:{...rn.value}}},Ls=async d=>{if(!we.available()){Ee(t("detachUnsupportedWeb"));return}const a=At.value.find(st=>st.id===d);if(!a||ts(d))return;qt.value=qt.value.filter(st=>At.value.some(Et=>Et.id===st)).concat(d),Un();const x=le.value.detachedKeepLayout===!0,$={...sn.value};if(x)delete $[d];else{const st=wn(d);st?$[d]=st:delete $[d]}if(sn.value=$,es(),Bt.value===d){const st=At.value.find(Et=>Et.id!==d);st&&(hn.value="editor",qn(st.id))}const xe=nt.value.find(st=>st.id===a.activeTabId),ke=(xe==null?void 0:xe.name)||"Python You";if(!await U2(d,ke)){qt.value=qt.value.filter(Et=>Et!==d),Un();const st=sn.value[d];if(st){Dt(st);const Et={...sn.value};delete Et[d],sn.value=Et,es()}Ee(t("toastDetachWindowFailed"));return}Ee(t("toastDetachedWindow"))},Ui=(d,a=!0)=>{if(!ts(d))return;const x=sn.value[d];if(x){Dt(x);const $={...sn.value};delete $[d],sn.value=$,es()}qt.value=qt.value.filter($=>$!==d),Un(),a&&oo({type:"main:reattach",payload:{groupId:d}}),hn.value="editor",qn(d),Ee(t("toastReattachedWindow"))},As=new Set,ji=new Map,zo=d=>{var a,x,$,xe;if(!(!d||!d.type)){if(d.type==="detached:request"){const ke=(a=d.payload)==null?void 0:a.groupId;if(!ke||!d.source)return;const Ve=Oo(ke);Ve&&oo({type:"main:snapshot",target:d.source,payload:Ve});return}if(d.type==="detached:content"){const{groupId:ke,tabId:Ve,content:st}=d.payload||{};if(typeof ke!="string"||typeof Ve!="string"||typeof st!="string")return;const Et=At.value.find(K=>K.id===ke),ls=nt.value.find(K=>K.id===Ve);if(!Et||!ls||!Et.tabIds.includes(Ve)||ls.content===st)return;As.add(Ve),xn(Ve,st),window.setTimeout(()=>As.delete(Ve),0);return}if(d.type==="detached:cursor"){(x=d.payload)!=null&&x.path&&Ie(d.payload);return}if(d.type==="detached:select-tab"){const{groupId:ke,tabId:Ve}=d.payload||{},st=At.value.find(Et=>Et.id===ke);if(!st||!st.tabIds.includes(Ve))return;st.activeTabId=Ve,Bt.value===ke&&($t.value=Ve);return}if(d.type==="detached:save-tab"){const ke=($=d.payload)==null?void 0:$.tabId;typeof ke=="string"&&Wn(ke);return}if(d.type==="detached:close-tab"){const{groupId:ke,tabId:Ve}=d.payload||{};typeof ke=="string"&&typeof Ve=="string"&&Nt(Ve,ke);return}if(d.type==="detached:reattach"){const ke=(xe=d.payload)==null?void 0:xe.groupId;typeof ke=="string"&&Ui(ke,!1)}}};Re(nt,()=>{if(qt.value.length!==0)for(const d of qt.value){const a=At.value.find(x=>x.id===d);if(a)for(const x of a.tabIds){if(As.has(x))continue;const $=nt.value.find(ke=>ke.id===x);if(!$)continue;const xe=ji.get(x);xe&&xe.content===$.content&&xe.savedContent===$.savedContent&&xe.isDirty===$.isDirty||(ji.set(x,{content:$.content,savedContent:$.savedContent,isDirty:$.isDirty}),oo({type:"main:content",payload:{groupId:d,tabId:x,content:$.content,savedContent:$.savedContent,isDirty:$.isDirty}}))}}},{deep:!0});const ns=ws({});Re(Bt,d=>{c.value=ns[d]||{canUndo:!1,canRedo:!1}});const ss=P([]),Xe=P(null),oi=M(()=>lt.statusLabel.value),kt=M(()=>!we.available()),is=window.matchMedia("(max-width: 900px)"),ai=P(is.matches),Yt=M(()=>kt.value&&ai.value),Tn=()=>{ai.value=is.matches};Re(Yt,d=>{d&&(R.value="tutorial")},{immediate:!0}),Re(R,d=>{if(Yt.value&&d!=="tutorial"){R.value="tutorial";return}kt.value&&(d==="console"||d==="packages")&&(R.value="explorer")});const Bi=M(()=>{var d;return!!((d=Fn.info)!=null&&d.hasUpdate)}),No=()=>{R.value="settings",_.value++},ri=M(()=>ll()),Mt=M(()=>{const d=R.value;if(!d.startsWith("plugin:"))return;const a=d.slice(6);return ri.value.find(x=>`${x.pluginId}:${x.panel.id}`===a)});let Rn=null,Gi;const Hi=async()=>{Rn||(Rn=document.createElement("style"),Rn.id="plugin-css",document.head.appendChild(Rn)),Rn.textContent=await Wc(),await jc()},Do=()=>{window.clearTimeout(Gi),Gi=window.setTimeout(()=>{Hi()},300)},Jt=d=>{const a=d.replace(/\\/g,"/").toLowerCase();return a==="@plugins"||a.startsWith("@plugins/")};let os;const jn=()=>{Xe.value&&(window.clearTimeout(os),os=window.setTimeout(()=>{fo()},500))};Re(Ai,Do),Re(Xe,async d=>{if(!d){gc(null);return}await Yo(),await fo()},{immediate:!0}),Re(ri,d=>{const a=R.value;if(!a.startsWith("plugin:"))return;const x=a.slice(6);d.some($=>`${$.pluginId}:${$.panel.id}`===x)||(R.value="explorer")});const Mo=M(()=>dl()),Os=new Set,li=()=>{const d=document.documentElement;for(const a of Os)d.style.removeProperty(a);Os.clear()};Re(()=>[le.value.pluginThemeId,Mo.value],([d,a])=>{if(li(),!d)return;const x=a.find(xe=>`${xe.pluginId}:${xe.theme.id}`===d);if(!x)return;const $=document.documentElement;for(const[xe,ke]of Object.entries(x.theme.colors))!xe.startsWith("--")||typeof ke!="string"||($.style.setProperty(xe,ke),Os.add(xe))},{immediate:!0,flush:"post"});const di=new Set,En=new Set,dn=new Map,ui=()=>{const d=z.value;return d?{path:d.path,name:d.name,content:d.content,isDirty:d.isDirty}:null},ci=(d,a)=>{for(const x of d)try{x(a)}catch($){console.warn("[plugin] editor listener failed",$)}},In=()=>{if(!Xe.value)throw new Error("当前没有打开本地工作区");return Xe.value},vn=d=>d.startsWith("/")?d:`/${d}`;Za({toast:(d,a)=>Ee(d,a),confirm:async(d,a)=>window.confirm(a?`${a}

${d}`:d),executeAppCommand:async d=>{const a=b.value.find(x=>x.id===d);return a?(await a.run(),!0):!1},editor:{getActiveFile:ui,getText(d){var a,x;return d?((x=nt.value.find($=>$.path===d))==null?void 0:x.content)??null:((a=ui())==null?void 0:a.content)??null},setText(d){$t.value&&xn($t.value,d)},insertText(d){l("pluginInsertText",d)},replaceSelection(d){l("pluginReplaceSelection",d)},async openFile(d){if(!Xe.value)return!1;const a=await Fo(Te.value,vn(d),Xe.value);return a?(yt(a),!0):!1},onDidChange:d=>(di.add(d),()=>di.delete(d)),onDidSave:d=>(En.add(d),()=>En.delete(d))},workspace:{async list(d){return(await we.readDirectory(bt(In(),vn(d||"/")))).map(x=>({name:x.name,isFolder:x.isFolder}))},readFile(d){return we.readFile(bt(In(),vn(d)))},writeFile(d,a){return we.writeFile(bt(In(),vn(d)),a)},createFile(d,a){return we.writeFile(bt(In(),vn(d)),a??"")},createDir(d){const a=vn(d),x=a.slice(0,a.lastIndexOf("/"))||"/",$=a.split("/").filter(Boolean).pop()||"plugin-folder";return we.createDir(bt(In(),x),$).then(()=>{})},deletePath(d){return we.deletePath(bt(In(),vn(d)))},renamePath(d,a){return we.renamePath(bt(In(),vn(d)),a)},getRoot:()=>Xe.value},applyTheme:d=>{le.value.pluginThemeId=d||void 0},python:{async run(d){const a=[];return{success:(await rt.runCode(d,Te.value,$=>{a.push({type:$.type,text:$.text}),Ne.value.push($)},!!le.value.demoMode)).success,outputs:a}}}}),Re(nt,d=>{const a=new Set;for(const x of d){a.add(x.id);const $=dn.get(x.id);$!==void 0&&$!==x.content&&ci(di,{path:x.path,name:x.name,content:x.content,isDirty:x.isDirty}),dn.set(x.id,x.content)}for(const x of dn.keys())a.has(x)||dn.delete(x)},{deep:!0});const g=P(!1),b=M(()=>[{id:"view.explorer",title:t("explorer"),group:t("commandGroupView"),icon:"code",run:()=>{R.value="explorer"}},{id:"view.tutorial",title:t("navTutorial"),group:t("commandGroupView"),icon:"school",run:()=>{R.value="tutorial"}},{id:"view.console",title:t("navConsole"),group:t("commandGroupView"),icon:"terminal",run:()=>{R.value="console"}},{id:"view.packages",title:t("navPackages"),group:t("commandGroupView"),icon:"package_2",run:()=>{R.value="packages"}},{id:"view.settings",title:t("navSettings"),group:t("commandGroupView"),icon:"settings",run:()=>{R.value="settings"}},{id:"file.new",title:t("newFile"),group:t("commandGroupFile"),icon:"note_add",keybinding:"Ctrl+N",run:()=>Ji(null,"untitled.py")},{id:"file.newFolder",title:t("newFolder"),group:t("commandGroupFile"),icon:"create_new_folder",run:()=>Xi(null,"new_folder")},{id:"file.open",title:t("openFile"),group:t("commandGroupFile"),icon:"file_open",run:()=>it()},{id:"file.openFolder",title:t("openFolder"),group:t("commandGroupFile"),icon:"folder_open",run:()=>ut()},{id:"file.save",title:t("save"),group:t("commandGroupFile"),icon:"save",keybinding:"Ctrl+S",run:()=>{if($t.value)return Wn($t.value)}},{id:"editor.find",title:t("find"),group:t("commandGroupEditor"),icon:"search",keybinding:"Ctrl+F",run:()=>l("find")},{id:"editor.replace",title:t("replace"),group:t("commandGroupEditor"),icon:"find_replace",keybinding:"Ctrl+H",run:()=>l("replace")},{id:"editor.format",title:t("formatDoc"),group:t("commandGroupEditor"),icon:"bolt_boost",run:()=>{var d;return(d=Gt.value)==null?void 0:d.formatDocument()}},{id:"run.start",title:t("runCode"),group:t("commandGroupRun"),icon:"play_arrow",keybinding:"F5",run:()=>{var d;return(d=Gt.value)==null?void 0:d.runCode()}},{id:"run.stop",title:t("stopCode"),group:t("commandGroupRun"),icon:"stop",run:()=>{var d;return(d=Gt.value)==null?void 0:d.stopCode()}},...we.available()?[{id:"plugin.reload",title:t("commandReloadPlugins"),group:t("commandGroupPlugin"),icon:"refresh",run:async()=>{const d=await fo();Ee(d.ok?d.skipped>0?n("pluginScannedWithSkipped",{count:d.count,skipped:d.skipped}):n("pluginScanned",{count:d.count}):n("pluginScanFailed",{error:d.error||""}))}}]:[]]),L=M(()=>{var a;const d=new Map;for(const x of Mc()){const $=Dn.value.find(xe=>xe.pluginId===x.pluginId&&(xe.id===x.command.id||xe.id===`${x.pluginId}:${x.command.id}`));$&&d.set($.id,{id:$.id,title:$.title,group:((a=Lc(x.pluginId))==null?void 0:a.manifest.name)||x.pluginId,icon:$.icon,keybinding:$.keybinding,run:$.run})}for(const x of Dn.value)d.has(x.id)||d.set(x.id,{id:x.id,title:x.title,group:x.pluginName,icon:x.icon,keybinding:x.keybinding,run:x.run});return[...d.values()]}),q=M(()=>{const d=[...b.value,...L.value];return kt.value?d.filter(a=>a.id!=="view.console"&&a.id!=="view.packages"):d}),ae=d=>{if((d.ctrlKey||d.metaKey)&&d.shiftKey&&d.key.toLowerCase()==="p"){d.preventDefault(),g.value=!g.value;return}if(!g.value){if(R.value==="explorer"&&(d.ctrlKey||d.metaKey)&&d.code==="Backslash"){d.preventDefault(),Ps(d.shiftKey?"vertical":"horizontal");return}if(R.value==="explorer"&&d.altKey&&!d.ctrlKey&&!d.metaKey&&/^[1-9]$/.test(d.key)){const a=At.value[Number(d.key)-1];a&&(d.preventDefault(),qn(a.id));return}for(const a of Dn.value)if(!(!a.keybinding||!b2(d,a.keybinding))){d.preventDefault(),Ws(a,`快捷键执行「${a.title}」`,a.run);return}}},he=M(()=>ys.value),ye=M(()=>_s.value),Se=M(()=>bs.value.map(({id:d,text:a,icon:x,tooltip:$,alignment:xe})=>({id:d,text:a,icon:x,tooltip:$,alignment:xe}))),ze=M(()=>xs.value.filter(d=>d.types.includes(G.value.type)).map(d=>({id:d.id,title:d.title,icon:d.icon}))),Ze=d=>{const a=ys.value.find(x=>x.id===d);a&&Ws(a,`运行导航项「${a.title}」`,a.run)},De=d=>{const a=_s.value.find(x=>x.id===d);a&&Ws(a,`运行工具栏按钮「${a.title}」`,a.run)},ft=d=>{const a=bs.value.find(x=>x.id===d);a!=null&&a.run&&Ws(a,`运行状态栏项「${d}」`,a.run)},wt=d=>{const a=xs.value.find(x=>x.id===d);a&&Ws(a,`运行右键菜单项「${a.title}」`,()=>{var x;return a.run({type:G.value.type,path:(x=G.value.targetItem)==null?void 0:x.path})}),G.value.visible=!1},Ot=async d=>{le.value.interpreter=d,cn("apply-interpreter",t("statusApplyingInterpreter"));try{await lt.applyInterpreter(d)}finally{Wt("apply-interpreter")}},Tt=P(!1),Xt=P(""),yn=async()=>{Xt.value="";const d=await we.pickFile();if(d){cn("add-interpreter",t("statusAddingInterpreter"));try{const a=await lt.addInterpreter(d);await Ot(a.id),Ee(n("interpreterAdded",{label:a.label}))}catch(a){Xt.value=t("interpreterAddFailed")+((a==null?void 0:a.message)||a),Ee(Xt.value)}finally{Wt("add-interpreter")}}},zs=async d=>{await Ot(d.target.value)},Ns=()=>{bi(!1),Tt.value=!0},Ft=P("idle"),Vt=P(null),Sn=P("");let Bn=null;const Nl=M(()=>we.available()&&lt.versions.value.length===0),Vi=P([]),pi=P(""),Dl=async()=>{if(!(Vi.value.length>0))try{Vi.value=await we.listPythonInstallers(),pi.value=Vi.value[0]||""}catch{}},Ml=d=>{pi.value=String(d.target.value||"")};Re(Tt,d=>{d&&Dl()});const Fl=M(()=>Ft.value==="downloading"?Vt.value===null?t("pythonGuideDownloading"):n("pythonGuideDownloadingPercent",{percent:Vt.value}):Ft.value==="installing"?t("pythonGuideInstalling"):t("pythonGuideDesc")),Wl=async()=>{try{await we.runPythonInstaller(Sn.value),Ft.value="installing"}catch(d){Ft.value="idle",Ee(String((d==null?void 0:d.message)||d))}},Ul=async()=>{if(Ft.value==="idle"){Ft.value="downloading",Vt.value=null,cn(ro,t("pythonGuideDownloading"));try{Bn=await we.onPythonDownloadProgress(d=>{const a=Math.min(100,Math.max(0,Math.round(d)));Vt.value!==null&&a<Vt.value||(Vt.value=a,Si(ro,{progress:a}))}),Sn.value=await we.downloadPythonInstaller(pi.value),Wt(ro,"done"),Ee(t("pythonGuideDownloadedToast")),await Wl()}catch(d){Wt(ro,"failed"),Ft.value="idle",Ee(t("pythonGuideFailedToast")+((d==null?void 0:d.message)||d))}finally{Bn==null||Bn(),Bn=null}}},jl=async()=>{await lt.applyInterpreter(le.value.interpreter);const d=lt.versions.value.length;Ee(d>0?n("pythonGuideDetected",{count:d}):t("pythonGuideStillMissing"))},Fo=async(d,a,x)=>{for(const $ of d){if($.path===a&&!$.isFolder)return $;if($.isFolder&&(a.startsWith($.path+"/")||a.startsWith($.path+"\\"))){if($.children===void 0)try{const ke=await we.readDirectory(bt(x,$.path));$.children=cs(ke,$.id,$.path)}catch{$.children=[]}const xe=await Fo($.children||[],a,x);if(xe)return xe}}return null};jt(async()=>{we.available()&&(cn("detect-python",t("statusDetectingPython")),lt.detect().finally(()=>{Wt("detect-python")})),rt.onEngineLoading=ke=>{ke?cn("load-pyodide",t("statusLoadingPyodide")):Wt("load-pyodide")},le.value.demoMode||rt.warmUpPyodide(),lt.onNotice=ke=>Ee(ke);const d=()=>{const ke=Le.getItem("python_you_workspace");if(ke)try{Te.value=JSON.parse(ke);return}catch{}Te.value=Ud},a=Le.getItem("python_you_workspace_root");if(we.available()){let ke=!1;if(a)try{await we.setWorkspaceRoot(a),_e.value=t("loadingEnsuringPluginDir"),await Yo(),_e.value=t("loadingScanningWorkspace");const Ve=await we.readDirectory(a);Xe.value=a,rt.workspaceRoot=a,Te.value=cs(Ve),Le.setItem("python_you_workspace_root",a),await Ki(),ke=!0}catch{}if(!ke)try{_e.value=t("loadingCreatingWorkspace");const Ve=await we.ensureDefaultWorkspace();await we.setWorkspaceRoot(Ve),_e.value=t("loadingEnsuringPluginDir"),await Yo(),_e.value=t("loadingScanningWorkspace");const st=await we.readDirectory(Ve);Xe.value=Ve,rt.workspaceRoot=Ve,Te.value=cs(st),Le.setItem("python_you_workspace_root",Ve),await Ki()}catch{d()}}else _e.value=t("loadingCreatingVirtualWorkspace"),d(),await new Promise(ke=>setTimeout(ke,16));const x=Le.getItem("python_you_config");if(x)try{le.value={...le.value,...JSON.parse(x)}}catch{}le.value.fontSize=Math.min(24,Math.max(12,Number(le.value.fontSize)||15)),!we.available()&&le.value.interpreter!=="pyodide"&&(le.value.interpreter="pyodide");const $=fi(Te.value,"/main.py");$&&(await as($),yt($)),_e.value=t("loadingRestoringSession"),await je(),Qi(),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",Qi),Tn(),is.addEventListener("change",Tn),window.addEventListener("beforeunload",fe),O.value=!1,oo({type:"main:ready",source:Wi}),Le.getItem("python_you_welcome_shown")||(Ds.value=!0,Le.setItem("python_you_welcome_shown","1")),lt.applyInterpreter(le.value.interpreter),we.available()&&!le.value.disableUpdateCheck&&X_()}),Re(Te,d=>{Xe.value||Le.setItem("python_you_workspace",JSON.stringify(d))},{deep:!0}),Re(le,d=>{Le.setItem("python_you_config",JSON.stringify(d)),Qi()},{deep:!0});const Ta=d=>{const a=le.value.fontSize||15;le.value.fontSize=Math.min(24,Math.max(12,a+d))},Bl=async d=>{await Sa(d.file),window.setTimeout(()=>l("reveal",d.line),60)},Ds=P(!1),Gl=()=>{Ds.value=!1,R.value="tutorial"},mi=P(!1),Wo=P(!1),Qi=()=>{const d=window.document.documentElement,a=le.value.themeMode==="dark"||le.value.themeMode==="system"&&window.matchMedia("(prefers-color-scheme: dark)").matches;Wo.value=a,a?d.classList.add("dark"):d.classList.remove("dark"),d.dataset.contrast=le.value.contrastLevel||"low"},Hl=()=>{le.value.themeMode=Wo.value?"light":"dark",Qi()};function fi(d,a){for(const x of d){if(x.path===a&&!x.isFolder)return x;if(x.isFolder&&x.children){const $=fi(x.children,a);if($)return $}}return null}const Uo=async(d,a,x)=>{try{await we.writeFile(a,x),d.mtime=await we.statMtime(a),gi(),Jt(d.path)&&jn()}catch{}},as=async(d,a=!1)=>{if(!(!Xe.value||d.isFolder)&&!(!a&&d.content&&d.content.length>0))try{const x=bt(Xe.value,d.path),$=await we.readFile(x);d.content=$;try{d.mtime=await we.statMtime(x)}catch{}Ni(d,$)}catch{}};let un=null,jo=!1;const Vl=()=>{un==null||un.stop(),un=null},Ki=async()=>{if(Vl(),!Xe.value)return;const d=new N2(a=>{Yl(a)});un=d,await d.prime(),d.start()},gi=()=>{un==null||un.prime()},Ql=async()=>{if(!Xe.value){Ee(t("workspaceRefreshVirtual"));return}un||await Ki(),await(un==null?void 0:un.checkNow())},Yi=d=>{d.sort((a,x)=>a.isFolder!==x.isFolder?a.isFolder?-1:1:a.name.toLowerCase().localeCompare(x.name.toLowerCase()))},Ea=(d,a)=>{for(const x of d)if(x.isFolder){if(x.path===a)return x;if(x.children){const $=Ea(x.children,a);if($)return $}}return null},Ia=(d,a)=>{const x=d.findIndex($=>$.path===a);if(x>=0)return d.splice(x,1),!0;for(const $ of d)if($.isFolder&&$.children&&Ia($.children,a))return!0;return!1},Kl=d=>{const a=d.path.split("/").filter(Boolean).pop()||d.path,x=d.path.slice(0,d.path.lastIndexOf("/")),$={id:Gr(d.path),name:a,path:d.path,isFolder:d.isFolder,parentId:null,isOpen:!1};if(d.isFolder?$.children=[]:$.mtime=d.mtime,!x||x==="/"){Te.value.push($),Yi(Te.value);return}const xe=Ea(Te.value,x);!xe||!Array.isArray(xe.children)||($.parentId=xe.id,xe.children.push($),Yi(xe.children))},Yl=async d=>{if(!jo){jo=!0;try{[...d.added.map(ke=>ke.path),...d.removed,...d.modified].some(Jt)&&jn();const x=d.added.filter(ke=>!Jt(ke.path)),$=d.removed.filter(ke=>!Jt(ke)),xe=d.modified.filter(ke=>!Jt(ke));rc({added:x.map(ke=>ke.path),removed:$,modified:xe});for(const ke of $)Ia(Te.value,ke);for(const ke of x)Kl(ke);for(const ke of $){const Ve=nt.value.find(st=>st.path===ke);Ve&&!Ve.isDirty&&Nt(Ve.id)}for(const ke of xe){const Ve=fi(Te.value,ke);Ve&&nt.value.some(st=>st.fileId===Ve.id)&&await as(Ve,!0)}}finally{jo=!1}}},Sa=async d=>{ad(),await as(d,!0),yt(d)},Jl=async d=>{if(d.isFolder&&!d.isOpen&&Xe.value&&d.children===void 0)try{const a=await we.readDirectory(bt(Xe.value,d.path));d.children=cs(a,d.id,d.path)}catch{d.children=[]}d.isOpen=!d.isOpen},Ji=(d,a)=>{const x={id:`file-${Date.now()}-${Math.random().toString(36).substring(2,7)}`,name:a,path:d?`${hi(d)}/${a}`:`/${a}`,isFolder:!1,content:`# ${a}

def main():
    print("Hello from ${a}!")

if __name__ == "__main__":
    main()
`,parentId:d};if(d){const $=rs(Te.value,d);$&&$.isFolder&&($.children||($.children=[]),$.children.push(x),$.isOpen=!0)}else Te.value.push(x);if(Xe.value){const $=d?bt(Xe.value,hi(d)):Xe.value;Uo(x,bt($,`/${a}`),x.content||"")}yt(x)},Xi=(d,a)=>{const x={id:`folder-${Date.now()}-${Math.random().toString(36).substring(2,7)}`,name:a,path:d?`${hi(d)}/${a}`:`/${a}`,isFolder:!0,parentId:d,isOpen:!0,children:[]};if(d){const $=rs(Te.value,d);$&&$.isFolder&&($.children||($.children=[]),$.children.push(x),$.isOpen=!0)}else Te.value.push(x);if(Xe.value){const $=d?bt(Xe.value,hi(d)):Xe.value;we.createDir($,a).then(()=>{gi(),Jt(x.path)&&jn()}).catch(()=>{})}},Xl=(d,a)=>{const x=d.path;d.name=a,d.path=d.parentId?`${hi(d.parentId)}/${a}`:`/${a}`,d.isFolder&&d.children&&Go(d,x,d.path),Cs(d,a),Xe.value&&we.renamePath(bt(Xe.value,x),a).then(()=>{gi(),(Jt(x)||Jt(d.path))&&jn()}).catch(()=>{})},Zl=()=>{if(se.value){const d=se.value;if(Xe.value){const a=d.path;we.deletePath(bt(Xe.value,a)).then(()=>{gi(),Jt(a)&&jn()}).catch(()=>{})}Bo(Te.value,d.id),Co(d.id),rt.syncFileSystem(Te.value)}V.value=!1,se.value=null},ed=async d=>{await as(d,!0),yt(d),R.value="explorer",Ne.value.push({id:Ge(),type:"system",text:`[INFO] 提取文件树中的文件：${d.name}`,timestamp:new Date().toLocaleTimeString()}),(await rt.runCode(d.content||"",Te.value,x=>{Ne.value.push(x)},le.value.demoMode)).busy&&Ee(t("toastRunnerBusy"))},td=async d=>{await as(d,!0);const a=d.content||"";if(we.available())try{const ke=await we.exportFile(d.name,a);Ee(n("toastExportedPath",{name:d.name,path:ke}),t("openFolder"),()=>{Na(ke).catch(()=>ia(ke.substring(0,Math.max(ke.lastIndexOf("/"),ke.lastIndexOf("\\")))))});return}catch(ke){Ee(t("toastExportFailed")+((ke==null?void 0:ke.message)||ke))}const x=new Blob([a],{type:"text/plain;charset=utf-8"}),$=URL.createObjectURL(x),xe=document.createElement("a");xe.href=$,xe.download=d.name,document.body.appendChild(xe),xe.click(),document.body.removeChild(xe),URL.revokeObjectURL($),Ee(t("toastExportedBrowser"))},nd=async d=>{for(let a=0;a<d.length;a++){const x=d[a],$=await x.text(),xe={id:`file-${Date.now()}-${a}`,name:x.name,path:`/${x.name}`,isFolder:!1,content:$,parentId:null};Te.value.push(xe)}Ee(t("toastImported"))};function rs(d,a){for(const x of d){if(x.id===a)return x;if(x.isFolder&&x.children){const $=rs(x.children,a);if($)return $}}return null}function hi(d){const a=rs(Te.value,d);return a?a.path:""}function Bo(d,a){const x=d.findIndex($=>$.id===a);if(x!==-1)return d.splice(x,1),!0;for(const $ of d)if($.isFolder&&$.children&&Bo($.children,a))return!0;return!1}function Go(d,a,x){if(d.children)for(const $ of d.children)$.path=$.path.replace(a,x),$.isFolder&&Go($,a,x)}function Ca(d,a){return d.children?d.children.some(x=>x.id===a||Ca(x,a)):!1}function Pa(d){var x;const a=nt.value.find($=>$.fileId===d.id);a&&(a.path=d.path,a.name=d.name),(x=d.children)==null||x.forEach(Pa)}const sd=async(d,a)=>{if(d.parentId===a)return;const x=a?rs(Te.value,a):null;if(a&&(!x||!x.isFolder)||x&&(x.id===d.id||d.isFolder&&Ca(d,x.id)))return;if(x&&x.children===void 0&&(x.children=[],Xe.value))try{const ke=await we.readDirectory(bt(Xe.value,x.path));x.children=cs(ke,x.id,x.path)}catch{}if((x?x.children??[]:Te.value).some(ke=>ke.id!==d.id&&ke.name.toLowerCase()===d.name.toLowerCase())){Ee(t("moveNameConflict"));return}const xe=d.path;if(Bo(Te.value,d.id)){if(d.parentId=x?x.id:null,d.path=x?`${x.path}/${d.name}`:`/${d.name}`,Go(d,xe,d.path),x?(x.children||(x.children=[]),x.children.push(d),x.isOpen=!0,Yi(x.children)):(Te.value.push(d),Yi(Te.value)),Pa(d),Xe.value){const ke=x?bt(Xe.value,x.path):Xe.value;we.movePath(bt(Xe.value,xe),ke).then(()=>{gi(),(Jt(xe)||Jt(d.path))&&jn()}).catch(()=>{})}rt.syncFileSystem(Te.value)}},id=G2({getActiveTab:()=>z.value,runCode:(d,a,x,$)=>rt.runCode(d,a,x,$),getWorkspaceItems:()=>Te.value,getDemoMode:()=>le.value.demoMode,pushConsole:d=>{Ne.value.push(d)},showToast:Ee,setActiveNavTab:d=>{R.value=d},openQuizExternally:d=>{var a;(a=Qo.value)==null||a.openQuizExternally(d)},quizData:{getResult:(d,a)=>fs(d,a),setResult:(d,a,x)=>Il(d,a,x),syncCompletion:d=>ca(d)}}),{activeTutorialTopicId:$a,activeTutorialSource:Ho,activeQuizPassed:od,quizCompareDialog:Zi,quizCompareRows:qa,setTutorialTopicId:Vo,clearTutorialSource:ad,beginTutorialLoad:rd,handleCheckAnswerClick:ld}=id,Ra=()=>{const d=Ho.value,a=z.value;!(d!=null&&d.isQuiz)||!d.questionId||!a||a.name!=="tutorial_demo.py"||ea(d.id,d.questionId,a.content||"")};let eo=null;Re(()=>{var d;return(d=z.value)==null?void 0:d.content},d=>{var x;const a=Ho.value;!(a!=null&&a.isQuiz)||!a.questionId||((x=z.value)==null?void 0:x.name)!=="tutorial_demo.py"||(eo!==null&&window.clearTimeout(eo),eo=window.setTimeout(()=>{ea(a.id,a.questionId||"",d||""),eo=null},400))});const to=M(()=>{var ke,Ve;const d=Ho.value;if(!(d!=null&&d.isQuiz)||!d.question||!d.questionId||((ke=z.value)==null?void 0:ke.name)!=="tutorial_demo.py")return null;const a=((Ve=Kn(d.id))==null?void 0:Ve.questions)||[],x=a.filter(st=>st.type==="code"),$=x.findIndex(st=>st.id===d.questionId),xe=$>=0?x[$]:null;return{topicId:d.id,topicTitle:d.title.replace(t("quizSuffix"),""),questionId:d.questionId,questionNumber:$>=0?a.length-x.length+$+1:void 0,question:d.question,hint:d.hint,starterCode:(xe==null?void 0:xe.type)==="code"?xe.starterCode:void 0,expectedOutput:d.expectedOutput,passed:od.value}}),dd=()=>{Ra(),ld()},ud=()=>{to.value&&(Le.setItem("python_you_quiz_focus_topic",to.value.topicId),Zn(to.value.topicId))},La=d=>{if(Yt.value){Ee(t("mobileTutorialOnly"));return}const a=typeof d=="string"?null:d,x=!!(a!=null&&a.isQuiz);Ra();let $=Te.value.find(on=>on.name==="tutorial_demo.py");const xe=nt.value.find(on=>$&&(on.fileId===$.id||on.path===$.path)||on.path==="/tutorial_demo.py");if(!x){const on=((xe==null?void 0:xe.content)??($==null?void 0:$.content)??"").trim(),Fs=(typeof d=="string"?d:d.code).trim();if(on&&on!==Fs&&!window.confirm(t("confirmOverwriteDemo")))return}const{code:ke,topicId:Ve,isQuiz:st,questionId:Et,bufferKey:ls,prevBufferKey:K}=rd(d);let He=null;if(xe){const on=At.value.find(Fs=>Fs.id===Bt.value);if(on!=null&&on.tabIds.includes(xe.id))He={tabId:xe.id,groupId:on.id};else{const Fs=At.value.find(xd=>xd.activeTabId===xe.id);if(!Fs)return;He={tabId:xe.id,groupId:Fs.id}}}const yi=st&&!!Et&&!!xe&&K===ls,Ms=(st&&Et?$b(Ve,Et):"")||ke;$||($={id:"tutorial_demo_"+Date.now(),name:"tutorial_demo.py",path:"/tutorial_demo.py",isFolder:!1,content:Ms},Te.value.push($)),yi||($.content=Ms,Xe.value&&Uo($,bt(Xe.value,"/tutorial_demo.py"),Ms),xe&&Ni($,Ms,!0)),st&&Et&&ea(Ve,Et,yi&&(xe==null?void 0:xe.content)||Ms),R.value="explorer",He?Be(He.tabId,He.groupId):yt($),x&&ni.value&&qs(),Ee(t(yi?"toastTutorialCodeKept":"toastTutorialCodeLoaded"))},Qo=P(null),Aa=M(()=>{var d;return!!((d=z.value)!=null&&d.name.endsWith(".py"))});let Ln=null;const cd=d=>{for(const a of d)if(a instanceof HTMLElement){const x=getComputedStyle(a);if((x.overflowY==="auto"||x.overflowY==="scroll")&&(a.scrollHeight>a.clientHeight+1||a.scrollWidth>a.clientWidth+1)){const xe=a.getRootNode();return xe instanceof ShadowRoot&&xe.host instanceof HTMLElement?xe.host:a}}return null},pd=d=>{const a=cd(d.composedPath());a!==Ln&&(Ln==null||Ln.classList.remove("scroll-hover"),Ln=a,a==null||a.classList.add("scroll-hover"))},md=()=>{Ln==null||Ln.classList.remove("scroll-hover"),Ln=null},fd=(d,a)=>{a&&(i[d]=a)},gd=d=>{delete i[d]},hd=(d,a)=>{ns[d]=a,d===Bt.value&&(c.value=a)},vd=d=>{const{tabId:a,fromGroupId:x,target:$}=d;if($.kind==="tab"){Yn(a,$.groupId,$.index,x);return}if($.edge==="center"){x!==$.groupId&&Yn(a,$.groupId,void 0,x);return}const xe=$.edge==="left"||$.edge==="right"?"horizontal":"vertical",ke=$.edge==="left"||$.edge==="top"?"before":"after";ln($.groupId,xe,a,!0,ke,x)},yd=d=>{const a=G.value.tabTarget;a&&ln(a.groupId,d,a.tabId,!1,"after")},bd=d=>{const a=G.value.tabGroupId;if(!a)return;const x=At.value.find($=>$.id===a);ln(a,d,(x==null?void 0:x.activeTabId)||null,!1,"after")},_d=ws({openTabs:nt,groups:At,layout:Zs,activeGroupId:Bt,detachedGroupIds:qt,focusedArea:hn,config:le,codeTheme:Pe,workspaceItems:Te,sessionCursors:rn,editorCommand:o,actions:{registerEditor:fd,unregisterEditor:gd,setActiveGroup:d=>{hn.value="editor",qn(d)},selectTab:(d,a)=>Be(a,d),closeTab:(d,a)=>vt(d,a),contentChange:xn,saveTab:Wn,cursorChange:f,addConsoleOutput:d=>Ne.value.push(d),contextmenuEditor:d=>Q(d,"editor"),contextmenuTab:Z,contextmenuTabBar:N,jumpToFile:Bl,showToast:Ee,undoState:hd,copyResult:y,dropTab:vd,setRatio:Jn,collapseSplit:Xn,splitActive:Ps,splitGroupAt:(d,a,x="after")=>{const $=At.value.find(xe=>xe.id===d);ln(d,a,($==null?void 0:$.activeTabId)||null,!1,x)},detachGroup:Ls,reattachGroup:Ui,closeGroup:It}});Sd("editorCtx",_d);const Oa=d=>{const a=d.target;a!=null&&a.closest(".terminal-pane")?hn.value="terminal":a!=null&&a.closest(".editor-group-wrap")&&(hn.value="editor")};let vi=null;return jt(async()=>{document.addEventListener("contextmenu",d=>{d.preventDefault()}),document.addEventListener("focusin",Oa,!0),document.addEventListener("mousedown",Oe,!0),document.addEventListener("mouseover",pd),document.addEventListener("mouseleave",md),document.addEventListener("keydown",ae),vi=await M2(zo),R.value==="explorer"&&at(ge)}),gn(()=>{vi==null||vi(),vi=null,is.removeEventListener("change",Tn),document.removeEventListener("focusin",Oa,!0),document.removeEventListener("keydown",ae),We==null||We.disconnect(),We=null,Za(null)}),(d,a)=>{var x,$,xe,ke,Ve,st,Et,ls;return m(),h("div",{class:$e(["app-container",{"is-mobile-tutorial":Yt.value}])},[Yt.value?B("",!0):(m(),h("m3e-nav-rail",V2,[s("m3e-nav-item",{"data-tab":"explorer",selected:R.value==="explorer",onClick:a[0]||(a[0]=K=>R.value="explorer")},[a[93]||(a[93]=s("span",{slot:"icon",class:"material-symbols-rounded"},"code",-1)),a[94]||(a[94]=s("span",{slot:"selected-icon",class:"material-symbols-rounded-fill"},"code",-1)),be(" "+u(r(t)("explorer")),1)],8,Q2),s("m3e-nav-item",{"data-tab":"tutorial",selected:R.value==="tutorial",onClick:a[1]||(a[1]=K=>R.value="tutorial")},[a[95]||(a[95]=s("span",{slot:"icon",class:"material-symbols-rounded"},"school",-1)),a[96]||(a[96]=s("span",{slot:"selected-icon",class:"material-symbols-rounded-fill"},"school",-1)),be(" "+u(r(t)("navTutorial")),1)],8,K2),kt.value?B("",!0):(m(),h("m3e-nav-item",{key:0,"data-tab":"console",selected:R.value==="console",onClick:a[2]||(a[2]=K=>R.value="console")},[a[97]||(a[97]=s("span",{slot:"icon",class:"material-symbols-rounded"},"terminal",-1)),a[98]||(a[98]=s("span",{slot:"selected-icon",class:"material-symbols-rounded-fill"},"terminal",-1)),be(" "+u(r(t)("navConsole")),1)],8,Y2)),kt.value?B("",!0):(m(),h("m3e-nav-item",{key:1,"data-tab":"packages",selected:R.value==="packages",onClick:a[3]||(a[3]=K=>R.value="packages")},[a[99]||(a[99]=s("span",{slot:"icon",class:"material-symbols-rounded"},"package_2",-1)),a[100]||(a[100]=s("span",{slot:"selected-icon",class:"material-symbols-rounded-fill"},"package_2",-1)),be(" "+u(r(t)("navPackages")),1)],8,J2)),(m(!0),h(ve,null,Ae(ri.value,K=>(m(),h("m3e-nav-item",{key:`plugin-nav-${K.pluginId}-${K.panel.id}`,"data-tab":`plugin:${K.pluginId}:${K.panel.id}`,selected:R.value===`plugin:${K.pluginId}:${K.panel.id}`,onClick:He=>R.value=`plugin:${K.pluginId}:${K.panel.id}`},[s("span",Z2,u(K.panel.icon||"extension"),1),s("span",eE,u(K.panel.icon||"extension"),1),be(" "+u(K.panel.title),1)],8,X2))),128)),(m(!0),h(ve,null,Ae(he.value,K=>(m(),h("m3e-nav-item",{key:`plugin-action-nav-${K.id}`,"data-tab":K.id,onClick:He=>Ze(K.id)},[s("span",nE,u(K.icon||"extension"),1),be(" "+u(K.title),1)],8,tE))),128)),s("m3e-nav-item",{class:"nav-rail-settings","data-tab":"settings",selected:R.value==="settings",onClick:a[4]||(a[4]=K=>R.value="settings")},[a[101]||(a[101]=s("span",{slot:"icon",class:"material-symbols-rounded"},"settings",-1)),a[102]||(a[102]=s("span",{slot:"selected-icon",class:"material-symbols-rounded-fill"},"settings",-1)),be(" "+u(r(t)("navSettings")),1)],8,sE)])),s("div",{class:"app-main-column",onClick:Ce},[Yt.value?B("",!0):(m(),h("div",iE,[R.value==="explorer"?(m(),h("div",{key:0,class:"app-top-menu-bar",onClick:a[18]||(a[18]=et(()=>{},["stop"]))},[s("m3e-menu",oE,[s("m3e-menu-item",{onClick:a[5]||(a[5]=K=>Ji(null,"untitled.py"))},[a[103]||(a[103]=s("span",{slot:"icon",class:"material-symbols-rounded"},"note_add",-1)),be(" "+u(r(t)("newFile")),1)]),s("m3e-menu-item",{onClick:a[6]||(a[6]=K=>Xi(null,"new_folder"))},[a[104]||(a[104]=s("span",{slot:"icon",class:"material-symbols-rounded"},"create_new_folder",-1)),be(" "+u(r(t)("newFolder")),1)]),a[109]||(a[109]=s("m3e-divider",null,null,-1)),s("m3e-menu-item",{onClick:it},[a[105]||(a[105]=s("span",{slot:"icon",class:"material-symbols-rounded"},"file_open",-1)),be(" "+u(r(t)("openFile")),1)]),s("m3e-menu-item",{onClick:ut},[a[106]||(a[106]=s("span",{slot:"icon",class:"material-symbols-rounded"},"folder_open",-1)),be(" "+u(r(t)("openFolder")),1)]),a[110]||(a[110]=s("m3e-divider",null,null,-1)),s("m3e-menu-item",{onClick:a[7]||(a[7]=K=>r($t)&&r(Wn)(r($t)))},[a[107]||(a[107]=s("span",{slot:"icon",class:"material-symbols-rounded"},"save",-1)),be(" "+u(r(t)("save")),1)]),W.value?(m(),h("m3e-menu-item",{key:0,onClick:a[8]||(a[8]=K=>r(z)&&td(r(z)))},[a[108]||(a[108]=s("span",{slot:"icon",class:"material-symbols-rounded"},"download",-1)),be(" "+u(r(t)("downloadFile")),1)])):B("",!0)]),s("m3e-menu",aE,[s("m3e-menu-item",{onClick:a[9]||(a[9]=K=>r(l)("copy"))},[a[111]||(a[111]=s("span",{slot:"icon",class:"material-symbols-rounded"},"content_copy",-1)),be(" "+u(r(t)("copy")),1)]),s("m3e-menu-item",{onClick:a[10]||(a[10]=K=>r(l)("cut"))},[a[112]||(a[112]=s("span",{slot:"icon",class:"material-symbols-rounded"},"content_cut",-1)),be(" "+u(r(t)("cut")),1)]),s("m3e-menu-item",{onClick:a[11]||(a[11]=K=>r(l)("paste"))},[a[113]||(a[113]=s("span",{slot:"icon",class:"material-symbols-rounded"},"content_paste",-1)),be(" "+u(r(t)("paste")),1)]),a[116]||(a[116]=s("m3e-divider",null,null,-1)),s("m3e-menu-item",{onClick:a[12]||(a[12]=K=>r(l)("find"))},[a[114]||(a[114]=s("span",{slot:"icon",class:"material-symbols-rounded"},"search",-1)),be(" "+u(r(t)("find")),1)]),s("m3e-menu-item",{onClick:a[13]||(a[13]=K=>r(l)("replace"))},[a[115]||(a[115]=s("span",{slot:"icon",class:"material-symbols-rounded"},"find_replace",-1)),be(" "+u(r(t)("replace")),1)])]),s("m3e-menu",rE,[s("m3e-menu-item",{onClick:Lo},[a[117]||(a[117]=s("span",{slot:"icon",class:"material-symbols-rounded"},"restart_alt",-1)),be(" "+u(r(t)("resetLayout")),1)]),a[123]||(a[123]=s("m3e-divider",null,null,-1)),s("m3e-menu-item",{onClick:a[14]||(a[14]=K=>r(Ps)("horizontal"))},[a[118]||(a[118]=s("span",{slot:"icon",class:"material-symbols-rounded"},"splitscreen_right",-1)),be(" "+u(r(t)("splitEditorRight")),1)]),s("m3e-menu-item",{onClick:a[15]||(a[15]=K=>r(Ps)("vertical"))},[a[119]||(a[119]=s("span",{slot:"icon",class:"material-symbols-rounded"},"splitscreen_bottom",-1)),be(" "+u(r(t)("splitEditorDown")),1)]),kt.value?B("",!0):(m(),h("m3e-menu-item",{key:0,disabled:ts(r(Bt)),onClick:a[16]||(a[16]=K=>Ls(r(Bt)))},[a[120]||(a[120]=s("span",{slot:"icon",class:"material-symbols-rounded"},"open_in_new",-1)),be(" "+u(r(t)("detachGroupFromLayout")),1)],8,lE)),a[124]||(a[124]=s("m3e-divider",null,null,-1)),s("m3e-menu-item",{disabled:r(At).length<=1,onClick:a[17]||(a[17]=K=>r(It)(r(Bt)))},[a[121]||(a[121]=s("span",{slot:"icon",class:"material-symbols-rounded"},"close",-1)),be(" "+u(r(t)("closeEditorGroup")),1)],8,dE),s("m3e-menu-item",{onClick:kn},[a[122]||(a[122]=s("span",{slot:"icon",class:"material-symbols-rounded"},"grid_view",-1)),be(" "+u(r(t)("resetPaneSizes")),1)])]),s("m3e-button",uE,[s("m3e-menu-trigger",cE,u(r(t)("fileMenu")),1)]),s("m3e-button",pE,[s("m3e-menu-trigger",mE,u(r(t)("editMenu")),1)]),s("m3e-button",fE,[s("m3e-menu-trigger",gE,u(r(t)("layoutMenu")),1)])])):(m(),h("div",hE,[...a[125]||(a[125]=[s("span",null,"Python You",-1)])])),s("div",vE,[kt.value?B("",!0):(m(),h("m3e-icon-button",{key:0,id:"titlebar-minimize",size:"extra-small",title:r(t)("minimize"),onClick:a[19]||(a[19]=(...K)=>r(qr)&&r(qr)(...K))},[...a[126]||(a[126]=[s("span",{class:"material-symbols-rounded"},"minimize",-1)])],8,yE)),kt.value?B("",!0):(m(),h("m3e-icon-button",{key:1,id:"titlebar-maximize",size:"extra-small",title:r(t)("maximize"),onClick:a[20]||(a[20]=(...K)=>r(Rr)&&r(Rr)(...K))},[...a[127]||(a[127]=[s("span",{class:"material-symbols-rounded"},"crop_7_5",-1)])],8,bE)),kt.value?B("",!0):(m(),h("m3e-icon-button",{key:2,id:"titlebar-close",size:"extra-small",title:r(t)("close"),onClick:a[21]||(a[21]=(...K)=>r(Lr)&&r(Lr)(...K))},[...a[128]||(a[128]=[s("span",{class:"material-symbols-rounded"},"close",-1)])],8,_E))])])),s("div",xE,[kt.value&&!Yt.value?(m(),h("div",wE,[a[129]||(a[129]=s("span",{class:"material-symbols-rounded web-env-icon"},"info",-1)),s("span",null,u(r(t)("webEnvBanner")),1)])):B("",!0),R.value==="explorer"?(m(),h("div",kE,[s("div",TE,[s("m3e-icon-button",{variant:"standard",size:"extra-small",title:r(t)("newFileTooltip"),onClick:oe},[...a[130]||(a[130]=[s("span",{class:"material-symbols-rounded"},"note_add",-1)])],8,EE),s("m3e-icon-button",{variant:"standard",size:"extra-small",title:r(t)("newFolderTooltip"),onClick:te},[...a[131]||(a[131]=[s("span",{class:"material-symbols-rounded"},"create_new_folder",-1)])],8,IE),s("m3e-icon-button",{size:"extra-small",disabled:!((x=r(z))!=null&&x.isDirty),title:`${r(t)("save")} (Ctrl+S)`,onClick:a[22]||(a[22]=K=>r(z)&&r(Wn)(r(z).id))},[...a[132]||(a[132]=[s("span",{class:"material-symbols-rounded"},"save",-1)])],8,SE),s("m3e-icon-button",{size:"extra-small",class:"marginBtn",disabled:!r(c).canUndo,title:r(t)("undoTitle"),onClick:a[23]||(a[23]=K=>{var He;return(He=Gt.value)==null?void 0:He.undo()})},[...a[133]||(a[133]=[s("span",{class:"material-symbols-rounded"},"undo",-1)])],8,CE),s("m3e-icon-button",{size:"extra-small",disabled:!r(c).canRedo,title:r(t)("redoTitle"),onClick:a[24]||(a[24]=K=>{var He;return(He=Gt.value)==null?void 0:He.redo()})},[...a[134]||(a[134]=[s("span",{class:"material-symbols-rounded"},"redo",-1)])],8,PE)]),s("div",$E,[s("m3e-icon-button",{size:"extra-small",disabled:!r(z),title:r(t)("fontSizeIncrease"),onClick:a[25]||(a[25]=K=>Ta(1))},[...a[135]||(a[135]=[s("span",{class:"material-symbols-rounded"},"text_increase",-1)])],8,qE),s("m3e-icon-button",{size:"extra-small",disabled:!r(z),title:r(t)("fontSizeDecrease"),onClick:a[26]||(a[26]=K=>Ta(-1))},[...a[136]||(a[136]=[s("span",{class:"material-symbols-rounded"},"text_decrease",-1)])],8,RE),s("m3e-icon-button",{class:"marginBtn",size:"extra-small",disabled:!r(z),title:r(t)("find"),onClick:a[27]||(a[27]=K=>r(l)("find"))},[...a[137]||(a[137]=[s("span",{class:"material-symbols-rounded"},"search",-1)])],8,LE),s("m3e-icon-button",{size:"extra-small",disabled:!r(z),title:r(t)("replace"),onClick:a[28]||(a[28]=K=>r(l)("replace"))},[...a[138]||(a[138]=[s("span",{class:"material-symbols-rounded"},"find_replace",-1)])],8,AE),s("m3e-icon-button",{size:"extra-small",disabled:!Aa.value,title:r(t)("formatDoc"),onClick:a[29]||(a[29]=K=>{var He;return(He=Gt.value)==null?void 0:He.formatDocument()})},[...a[139]||(a[139]=[s("span",{class:"material-symbols-rounded"},"bolt_boost",-1)])],8,OE)]),ye.value.length?(m(),h("div",zE,[(m(!0),h(ve,null,Ae(ye.value,K=>(m(),h("m3e-icon-button",{key:K.id,size:"extra-small",title:K.title,onClick:He=>De(K.id)},[s("span",DE,u(K.icon),1)],8,NE))),128))])):B("",!0),s("div",ME,[r(rt).isRunning.value&&r(rt).capabilities.value.interrupt!=="none"?(m(),h("m3e-button",{key:0,variant:"outlined",size:"extra-small",class:"stopBtn",width:"wide",title:r(t)("stopCode"),onClick:a[30]||(a[30]=K=>{var He;return(He=Gt.value)==null?void 0:He.stopCode()})},[a[140]||(a[140]=s("span",{slot:"icon",class:"material-symbols-rounded-fill"},"stop",-1)),be(" "+u(r(t)("stopCode")),1)],8,FE)):(m(),h("m3e-button",{key:1,variant:"filled",size:"extra-small",class:"runBtn",width:"wide",disabled:!r(z),title:r(t)("runCode"),onClick:a[31]||(a[31]=K=>{var He;return(He=Gt.value)==null?void 0:He.runCode()})},[a[141]||(a[141]=s("span",{slot:"icon",class:"material-symbols-rounded-fill"},"play_arrow",-1)),be(" "+u(r(t)("runCode")),1)],8,WE))]),s("div",UE,[s("m3e-icon-button",{size:"extra-small",disabled:!ni.value,title:r(t)("openTutorialPane"),onClick:qs},[...a[142]||(a[142]=[s("span",{class:"material-symbols-rounded"},"school",-1)])],8,jE),s("m3e-icon-button",{size:"extra-small",class:"marginBtn",title:r(t)("helpTitle"),onClick:a[32]||(a[32]=K=>mi.value=!0)},[...a[143]||(a[143]=[s("span",{class:"material-symbols-rounded"},"help",-1)])],8,BE)])])):B("",!0),R.value==="explorer"?(m(),tt(po,{key:2,class:"workspace-split-pane",value:J.value,min:0,max:55,"start-min-px":ao,animated:"","onUpdate:value":T,onCollapse:de,onExpand:ce},{default:pn(()=>{var K;return[s("div",{ref_key:"treePaneRef",ref:H,class:$e(["tree-pane",{"is-collapsed":I.value}])},[Fe(Ju,{ref_key:"fileTreeRef",ref:E,"workspace-items":Te.value,"active-file-id":((K=r(z))==null?void 0:K.fileId)||null,"workspace-root":Xe.value,onSelectFile:Sa,onToggleFolder:Jl,onCreateFile:Ji,onCreateFolder:Xi,onRenameItem:Xl,onDeleteItem:U,onMoveItem:sd,onRefreshWorkspace:Ql,onShowToast:Ee,onContextmenuFiletree:a[33]||(a[33]=(He,yi)=>Q(He,"filetree",yi))},null,8,["workspace-items","active-file-id","workspace-root"])],2),Fe(po,{class:"workbench-tutorial-split",orientation:"horizontal",value:Ht.value,min:45,max:100,"end-min-px":ki,animated:"","onUpdate:value":qo,onExpand:Ro},{default:pn(()=>[s("div",{ref_key:"workbenchSplitRef",ref:Ke,class:"workbench-split-host"},[Fe(po,{orientation:"vertical",value:qe.value,max:100,"onUpdate:value":pe},{default:pn(()=>[Fe(wm,{node:r(Zs)},null,8,["node"]),s("div",{class:$e(["terminal-pane",{"is-focused":hn.value==="terminal"}]),onPointerdownCapture:ei,onFocusin:ei},[Fe(lf,{outputs:Ne.value,"code-theme":Pe.value,"demo-mode":!!le.value.demoMode,onClear:a[34]||(a[34]=He=>Ne.value=[]),onAddConsoleOutput:a[35]||(a[35]=He=>Ne.value.push(He)),onAddLog:a[36]||(a[36]=He=>ss.value.push(He)),onContextmenuTerminal:a[37]||(a[37]=He=>Q(He,"terminal",null,"run"))},null,8,["outputs","code-theme","demo-mode"]),a[144]||(a[144]=s("div",{class:"terminal-focus-ring","aria-hidden":"true"},null,-1))],34)]),_:1},8,["value"])],512),Fe(J_,{"topic-id":r($a),"code-theme":Pe.value,"quiz-task":to.value,collapsed:ni.value,onCollapse:Mi,onReturnToQuiz:ud,onCheckAnswer:dd,onLoadCodeToEditor:La,onOpenQuiz:Zn,onSelectTopic:r(Vo),onContextmenuTutorial:a[38]||(a[38]=He=>Q(He,"tutorial"))},null,8,["topic-id","code-theme","quiz-task","collapsed","onSelectTopic"])]),_:1},8,["value"])]}),_:1},8,["value"])):(m(),h("main",GE,[R.value==="tutorial"?(m(),tt(b_,{key:0,ref_key:"tutorialViewRef",ref:Qo,"active-topic-id-prop":r($a),"code-theme":Pe.value,mobile:Yt.value,dark:Wo.value,onToggleTheme:Hl,onUpdateActiveTopic:r(Vo),onLoadCodeToEditor:La,onOpenEditorPane:qs,onContextmenuTutorial:a[39]||(a[39]=K=>Q(K,"tutorial"))},null,8,["active-topic-id-prop","code-theme","mobile","dark","onUpdateActiveTopic"])):R.value==="console"?(m(),tt($f,{key:1,config:le.value,logs:ss.value,"code-theme":Pe.value,onAddLog:a[40]||(a[40]=K=>ss.value.push(K)),onClearLogs:a[41]||(a[41]=K=>ss.value=[]),onAddConsoleOutput:a[42]||(a[42]=K=>Ne.value.push(K)),onContextmenuTerminal:a[43]||(a[43]=K=>Q(K,"terminal",null,"repl"))},null,8,["config","logs","code-theme"])):R.value==="packages"?(m(),tt(Og,{key:2,"workspace-files":Te.value,onAddConsoleOutput:a[44]||(a[44]=K=>Ne.value.push(K)),onShowToast:Ee},null,8,["workspace-files"])):R.value==="settings"?(m(),tt(iT,{key:3,config:le.value,"update-dialog-trigger":_.value},null,8,["config","update-dialog-trigger"])):Mt.value?(m(),tt(lT,{key:4,"plugin-id":Mt.value.pluginId,"panel-id":Mt.value.panel.id,title:Mt.value.panel.title,icon:Mt.value.panel.icon},null,8,["plugin-id","panel-id","title","icon"])):B("",!0)]))]),Yt.value?B("",!0):(m(),tt(n2,{key:1,"engine-label":oi.value,"has-update":Bi.value,"cursor-line":r(p).line,"cursor-col":r(p).col,"show-cursor":R.value==="explorer"&&!!r(z),"plugin-items":Se.value,onOpenInterpreter:a[45]||(a[45]=K=>Tt.value=!0),onNavigateToUpdate:No,onOpenCommandPalette:a[46]||(a[46]=K=>g.value=!0),onPluginItemClick:ft,onClick:a[47]||(a[47]=et(()=>{},["stop"]))},null,8,["engine-label","has-update","cursor-line","cursor-col","show-cursor","plugin-items"]))]),Fe(T2,{show:O.value,status:_e.value},null,8,["show","status"]),s("m3e-dialog",{open:V.value,onCancel:a[49]||(a[49]=K=>V.value=!1),onClosed:a[50]||(a[50]=K=>V.value=!1)},[s("span",VE,[a[145]||(a[145]=s("span",{class:"material-symbols-rounded m3e-dialog-icon is-danger"},"warning",-1)),s("span",QE,u(r(t)("confirmDeleteTitle")),1)]),s("p",KE,u(j.value),1),s("div",YE,[s("m3e-button",{variant:"text",size:"small",onClick:a[48]||(a[48]=K=>V.value=!1)},u(r(t)("cancel")),1),s("m3e-button",{class:"dialog-danger-btn",variant:"filled",size:"small",onClick:Zl},u(r(t)("delete")),1)])],40,HE),s("m3e-dialog",{open:r(k).isOpen,onCancel:a[54]||(a[54]=(...K)=>r(_t)&&r(_t)(...K)),onClosed:a[55]||(a[55]=(...K)=>r(_t)&&r(_t)(...K))},[s("span",XE,[a[146]||(a[146]=s("span",{class:"material-symbols-rounded m3e-dialog-icon"},"save",-1)),s("span",ZE,u(r(t)("unsavedChangesTitle")),1)]),s("p",e3,u(r(t)("unsavedChangesMsg").replace("{name}",r(k).tabName)),1),s("div",t3,[s("m3e-button",{variant:"text",size:"small",onClick:a[51]||(a[51]=(...K)=>r(_t)&&r(_t)(...K))},u(r(t)("cancel")),1),s("m3e-button",{variant:"outlined",size:"small",onClick:a[52]||(a[52]=(...K)=>r(_n)&&r(_n)(...K))},u(r(t)("dontSave")),1),s("m3e-button",{variant:"filled",size:"small",onClick:a[53]||(a[53]=(...K)=>r(Rt)&&r(Rt)(...K))},u(r(t)("save")),1)])],40,JE),s("m3e-dialog",{open:!!r(F),onCancel:a[58]||(a[58]=(...K)=>r($n)&&r($n)(...K)),onClosed:a[59]||(a[59]=(...K)=>r($n)&&r($n)(...K))},[s("span",s3,[a[147]||(a[147]=s("span",{class:"material-symbols-rounded m3e-dialog-icon is-danger"},"sync_problem",-1)),s("span",i3,u(r(t)("conflictTitle")),1)]),s("p",o3,u(r(n)("conflictMsg",{name:(($=r(F))==null?void 0:$.name)||""})),1),s("div",a3,[s("m3e-button",{variant:"text",size:"small",onClick:a[56]||(a[56]=(...K)=>r($n)&&r($n)(...K))},u(r(t)("cancel")),1),s("m3e-button",{variant:"filled",size:"small",onClick:a[57]||(a[57]=(...K)=>r(zi)&&r(zi)(...K))},u(r(t)("conflictOverwrite")),1)])],40,n3),s("m3e-dialog",{open:!!r(Cn),onCancel:a[62]||(a[62]=K=>r(bi)(!1)),onClosed:a[63]||(a[63]=K=>r(bi)(!1))},[s("span",l3,[s("span",d3,u((xe=r(Cn))!=null&&xe.canInstall?"download":"block"),1),s("span",u3,u((ke=r(Cn))!=null&&ke.canInstall?r(t)("depsConfirmTitle"):r(t)("depsUnsupportedTitle")),1)]),(Ve=r(Cn))!=null&&Ve.canInstall?(m(),h(ve,{key:0},[s("p",c3,u(r(n)("depsConfirmMsg",{packages:r(Cn).packages.join("、")})),1),s("p",p3,u(r(t)("pkgConfirmRisk")),1)],64)):(m(),h(ve,{key:1},[s("p",m3,u(r(t)("depsUnsupportedMsg").replace("{packages}",((st=r(Cn))==null?void 0:st.packages.join("、"))||"")),1),s("p",f3,u(kt.value?r(t)("depsUnsupportedHintWeb"):r(t)("depsUnsupportedHint")),1)],64)),s("div",g3,[s("m3e-button",{variant:"text",size:"small",onClick:a[60]||(a[60]=K=>r(bi)(!1))},u((Et=r(Cn))!=null&&Et.canInstall?r(t)("cancel"):r(t)("helpGotIt")),1),(ls=r(Cn))!=null&&ls.canInstall?(m(),h("m3e-button",{key:0,variant:"filled",size:"small",onClick:a[61]||(a[61]=K=>r(bi)(!0))},u(r(t)("depsConfirmInstall")),1)):r(we).available()?(m(),h("m3e-button",{key:1,variant:"outlined",size:"small",onClick:Ns},[a[148]||(a[148]=s("span",{slot:"icon",class:"material-symbols-rounded"},"download",-1)),be(" "+u(r(t)("depsInstallPython")),1)])):B("",!0)])],40,r3),s("m3e-dialog",{class:"interpreter-dialog",open:Tt.value,onCancel:a[65]||(a[65]=K=>Tt.value=!1),onClosed:a[66]||(a[66]=K=>Tt.value=!1)},[s("span",v3,[a[149]||(a[149]=s("span",{class:"material-symbols-rounded m3e-dialog-icon"},"terminal",-1)),s("span",y3,u(r(t)("interpreter")),1)]),s("div",b3,[s("p",_3,u(Xt.value||oi.value||r(t)("engineLabelDefault")),1),kt.value?(m(),h("p",x3,u(r(t)("interpreterWebOnly")),1)):B("",!0),kt.value?B("",!0):(m(),h("m3e-select",{key:1,class:"theme-select",onChange:zs},[s("m3e-option",{value:"auto",selected:!le.value.interpreter||le.value.interpreter==="auto"},u(r(t)("interpreterAuto")),9,w3),s("m3e-option",{value:"pyodide",selected:le.value.interpreter==="pyodide"},u(r(t)("interpreterPyodide")),9,k3),s("m3e-optgroup",null,[s("span",T3,u(r(t)("interpreterLocal")),1),(m(!0),h(ve,null,Ae(r(lt).versions.value,K=>(m(),h("m3e-option",{key:K.id,value:K.id,selected:le.value.interpreter===K.id},[s("span",I3,[s("span",null,u(K.label),1),K.path?(m(),h("span",S3,u(K.path),1)):B("",!0)])],8,E3))),128))])],32)),Nl.value?(m(),h("div",C3,[s("m3e-list",P3,[s("m3e-list-item",null,[a[150]||(a[150]=s("span",{slot:"leading",class:"material-symbols-rounded"},"warning",-1)),be(" "+u(r(t)("pythonGuideTitle"))+" ",1),s("span",$3,u(Fl.value),1)]),s("div",q3,[s("m3e-select",{class:"python-guide-select",disabled:Ft.value!=="idle",onChange:Ml},[(m(!0),h(ve,null,Ae(Vi.value,K=>(m(),h("m3e-option",{key:K,value:K,selected:pi.value===K}," Python "+u(K),9,L3))),128))],40,R3),Ft.value==="idle"?(m(),h("m3e-button",{key:0,class:"python-guide-primary",variant:"filled",size:"small",disabled:!pi.value,onClick:Ul},[a[151]||(a[151]=s("span",{slot:"icon",class:"material-symbols-rounded"},"download",-1)),be(" "+u(r(t)("pythonGuideDownload")),1)],8,A3)):Ft.value==="installing"?(m(),h("m3e-button",{key:1,class:"python-guide-secondary",variant:"outlined",size:"small",onClick:jl},u(r(t)("pythonGuideRescan")),1)):(m(),h("span",O3,u(Vt.value===null?r(t)("pythonGuideDownloading"):Vt.value+"%"),1))])])])):B("",!0)]),s("div",z3,[r(we).available()?(m(),h("m3e-button",{key:0,variant:"outlined",size:"small",onClick:yn},[a[152]||(a[152]=s("span",{slot:"icon",class:"material-symbols-rounded"},"add",-1)),be(" "+u(r(t)("interpreterAdd")),1)])):B("",!0),s("m3e-button",{variant:"filled",size:"small",onClick:a[64]||(a[64]=K=>Tt.value=!1)},u(r(t)("helpGotIt")),1)])],40,h3),s("m3e-dialog",{open:r(Zi).isOpen,onCancel:a[68]||(a[68]=K=>r(Zi).isOpen=!1),onClosed:a[69]||(a[69]=K=>r(Zi).isOpen=!1)},[s("span",D3,[a[153]||(a[153]=s("span",{class:"material-symbols-rounded m3e-dialog-icon"},"task_alt",-1)),s("span",M3,u(r(t)("quizCompareTitle")),1)]),s("div",F3,[s("div",W3,[s("p",U3,u(r(t)("quizExpectedTitle")),1),s("div",j3,[(m(!0),h(ve,null,Ae(r(qa),K=>(m(),h("div",{key:K.i,class:$e(["quiz-compare-line",{diff:K.diff}])},[s("span",B3,u(K.i+1),1),s("span",G3,u(K.expected),1)],2))),128))])]),s("div",H3,[s("p",V3,u(r(t)("quizActualTitle")),1),s("div",Q3,[(m(!0),h(ve,null,Ae(r(qa),K=>(m(),h("div",{key:K.i,class:$e(["quiz-compare-line",{diff:K.diff}])},[s("span",K3,u(K.i+1),1),s("span",Y3,u(K.actual),1)],2))),128))])])]),s("div",J3,[s("m3e-button",{variant:"filled",size:"small",onClick:a[67]||(a[67]=K=>r(Zi).isOpen=!1)},u(r(t)("helpGotIt")),1)])],40,N3),s("m3e-dialog",{open:Ds.value,onCancel:a[71]||(a[71]=K=>Ds.value=!1),onClosed:a[72]||(a[72]=K=>Ds.value=!1)},[s("span",Z3,[a[154]||(a[154]=s("span",{class:"material-symbols-rounded m3e-dialog-icon"},"school",-1)),s("span",eI,u(r(t)("welcomeDialogTitle")),1)]),s("m3e-content-pane",tI,[s("div",nI,[s("p",sI,u(r(t)("welcomeDialogText")),1)])]),s("div",iI,[s("m3e-button",{variant:"text",size:"small",onClick:a[70]||(a[70]=K=>Ds.value=!1)},u(r(t)("enterWorkspace")),1),s("m3e-button",{variant:"filled",size:"small",onClick:Gl},u(r(t)("startLearning")),1)])],40,X3),s("m3e-dialog",{open:mi.value,onCancel:a[74]||(a[74]=K=>mi.value=!1),onClosed:a[75]||(a[75]=K=>mi.value=!1)},[s("span",aI,[a[155]||(a[155]=s("span",{class:"material-symbols-rounded m3e-dialog-icon"},"help",-1)),s("span",rI,u(r(t)("helpTitle")),1)]),s("m3e-content-pane",lI,[s("div",dI,[s("section",null,[s("h4",uI,u(r(t)("helpBasicsTitle")),1),s("p",cI,u(r(t)("helpBasicsText")),1)]),s("section",null,[s("h4",pI,u(r(t)("helpShortcutsTitle")),1),s("p",mI,u(r(t)("helpShortcutsText")),1)]),kt.value?B("",!0):(m(),h("section",fI,[s("h4",gI,u(r(t)("helpConsoleTitle")),1),s("p",hI,u(r(t)("helpConsoleText")),1)])),kt.value?B("",!0):(m(),h("section",vI,[s("h4",yI,u(r(t)("helpPackagesTitle")),1),s("p",bI,u(r(t)("helpPackagesText")),1)])),s("section",null,[s("h4",_I,u(r(t)("helpTutorialTitle")),1),s("p",xI,u(r(t)("helpTutorialText")),1)]),s("section",null,[s("h4",wI,u(r(t)("helpSettingsTitle")),1),s("p",kI,u(r(t)("helpSettingsText")),1)])])]),s("div",TI,[s("m3e-button",{variant:"filled",size:"small",onClick:a[73]||(a[73]=K=>mi.value=!1)},u(r(t)("helpGotIt")),1)])],40,oI),Fe(O2,{visible:G.value.visible,x:G.value.x,y:G.value.y,type:G.value.type,"target-item":G.value.targetItem,"tab-target":G.value.tabTarget,"tab-group-id":G.value.tabGroupId,"format-disabled":!Aa.value,"web-mode":kt.value,"plugin-items":ze.value,onClose:ne,onCopy:ie,onCut:a[76]||(a[76]=K=>r(l)("cut")),onPaste:a[77]||(a[77]=K=>r(l)("paste")),onFind:a[78]||(a[78]=K=>r(l)("find")),onReplace:a[79]||(a[79]=K=>r(l)("replace")),onFormat:a[80]||(a[80]=K=>{var He;return(He=Gt.value)==null?void 0:He.formatDocument()}),onCommandPalette:a[81]||(a[81]=K=>g.value=!0),onTabSave:a[82]||(a[82]=K=>G.value.tabTarget&&r(Wn)(G.value.tabTarget.tabId)),onTabClose:a[83]||(a[83]=K=>G.value.tabTarget&&r(vt)(G.value.tabTarget.tabId,G.value.tabTarget.groupId)),onTabDetach:a[84]||(a[84]=K=>G.value.tabTarget&&Ls(G.value.tabTarget.groupId)),onTabSplit:yd,onGroupDetach:a[85]||(a[85]=K=>G.value.tabGroupId&&Ls(G.value.tabGroupId)),onGroupSplit:bd,onGroupClose:a[86]||(a[86]=K=>G.value.tabGroupId&&r(It)(G.value.tabGroupId)),onNewFile:a[87]||(a[87]=K=>{var He;return Ji((He=G.value.targetItem)!=null&&He.isFolder?G.value.targetItem.id:null,"untitled.py")}),onNewFolder:a[88]||(a[88]=K=>{var He;return Xi((He=G.value.targetItem)!=null&&He.isFolder?G.value.targetItem.id:null,"new_folder")}),onRename:a[89]||(a[89]=K=>{var He;return(He=E.value)==null?void 0:He.startRename(K)}),onDelete:a[90]||(a[90]=K=>U(K)),onRun:a[91]||(a[91]=K=>ed(K)),onRevealInExplorer:Y,onPluginAction:wt},null,8,["visible","x","y","type","target-item","tab-target","tab-group-id","format-disabled","web-mode","plugin-items"]),Fe(y2,{open:g.value,commands:q.value,onClose:a[92]||(a[92]=K=>g.value=!1)},null,8,["open","commands"]),s("input",{ref_key:"openFileInputRef",ref:D,type:"file",accept:".py,.txt,.json,.md",style:{display:"none"},onChange:S},null,544),s("input",{ref_key:"openFolderInputRef",ref:A,type:"file",style:{display:"none"},webkitdirectory:"",directory:"",onChange:S},null,544)],2)}}}),II=pt(EI,[["__scopeId","data-v-d33bdafc"]]);Cd(II).mount("#root");export{AI as R,LI as S,sa as T,Qd as a,Vd as e,Qe as i,$i as l,Hd as o};
