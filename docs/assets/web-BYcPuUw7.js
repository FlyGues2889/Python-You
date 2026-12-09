var Nd=Object.defineProperty;var Md=(e,t,n)=>t in e?Nd(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var Be=(e,t,n)=>Md(e,typeof t!="symbol"?t+"":t,n);import{_ as mt,w as ns,p as cn,a as Fc}from"./index.web-Bf6U6Asq.js";import{r as E,a as Fd,b as Si,i as q,d as ft,w as ze,o as h,c as g,x as rt,n as De,e as s,t as p,f as Lt,v as xn,u as l,y as _n,m as Zt,p as un,z as Ft,h as H,F as ge,g as Ne,q as ot,T as Rs,A as Wi,C as Wd,B as Ud,l as it,j as Ve,D as Cn,E as es,k as ye,G as Wc,H as Bd,I as Lr,J as Bn,K as Uc,L as jd,M as Hd,s as Gd}from"./vendor-vue-DWxI0eqe.js";import{s as Vd,i as Kd,E as Qd,p as Yd,a as Jd,g as Xd,I as Zd}from"./vendor-python-indent-DLzq97ir.js";import{H as $n,p as ep,j as tp,t as np,a as ip,x as sp,c as op,m as ap}from"./vendor-highlight-BmE_BPZP.js";import"./vendor-m3e-Ael20cWA.js";const rp=[{id:"f-main",name:"main.py",path:"/main.py",isFolder:!1,parentId:null,content:`# Python You Python IDE - Main Entry Point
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
`}];function lp(e,t,n,i){if(typeof t=="function"?e!==t||!i:!t.has(e))throw new TypeError("Cannot read private member from an object whose class did not declare it");return n==="m"?i:n==="a"?i.call(e):i?i.value:t.get(e)}function cp(e,t,n,i,o){if(typeof t=="function"?e!==t||!0:!t.has(e))throw new TypeError("Cannot write private member to an object whose class did not declare it");return t.set(e,n),n}var ia;const Rn="__TAURI_TO_IPC_KEY__";function up(e,t=!1){return window.__TAURI_INTERNALS__.transformCallback(e,t)}async function Z(e,t={},n){return window.__TAURI_INTERNALS__.invoke(e,t,n)}class dp{get rid(){return lp(this,ia,"f")}constructor(t){ia.set(this,void 0),cp(this,ia,t)}async close(){return Z("plugin:resources|close",{rid:this.rid})}}ia=new WeakMap;class ho extends dp{constructor(t){super(t)}static async new(t,n,i){return Z("plugin:image|new",{rgba:da(t),width:n,height:i}).then(o=>new ho(o))}static async fromBytes(t){return Z("plugin:image|from_bytes",{bytes:da(t)}).then(n=>new ho(n))}static async fromPath(t){return Z("plugin:image|from_path",{path:t}).then(n=>new ho(n))}async rgba(){return Z("plugin:image|rgba",{rid:this.rid}).then(t=>new Uint8Array(t))}async size(){return Z("plugin:image|size",{rid:this.rid})}}function da(e){return e==null?null:typeof e=="string"?e:e instanceof ho?e.rid:e}var hl;(function(e){e.Nsis="nsis",e.Msi="msi",e.Deb="deb",e.Rpm="rpm",e.AppImage="appimage",e.App="app"})(hl||(hl={}));async function pp(){return Z("plugin:app|version")}var Kt;(function(e){e.WINDOW_RESIZED="tauri://resize",e.WINDOW_MOVED="tauri://move",e.WINDOW_CLOSE_REQUESTED="tauri://close-requested",e.WINDOW_DESTROYED="tauri://destroyed",e.WINDOW_FOCUS="tauri://focus",e.WINDOW_BLUR="tauri://blur",e.WINDOW_SCALE_FACTOR_CHANGED="tauri://scale-change",e.WINDOW_THEME_CHANGED="tauri://theme-changed",e.WINDOW_CREATED="tauri://window-created",e.WINDOW_SUSPENDED="tauri://suspended",e.WINDOW_RESUMED="tauri://resumed",e.WEBVIEW_CREATED="tauri://webview-created",e.DRAG_ENTER="tauri://drag-enter",e.DRAG_OVER="tauri://drag-over",e.DRAG_DROP="tauri://drag-drop",e.DRAG_LEAVE="tauri://drag-leave"})(Kt||(Kt={}));async function Bc(e,t){window.__TAURI_EVENT_PLUGIN_INTERNALS__.unregisterListener(e,t),await Z("plugin:event|unlisten",{event:e,eventId:t})}async function zn(e,t,n){var i;const o=typeof(n==null?void 0:n.target)=="string"?{kind:"AnyLabel",label:n.target}:(i=n==null?void 0:n.target)!==null&&i!==void 0?i:{kind:"Any"};return Z("plugin:event|listen",{event:e,target:o,handler:up(t)}).then(a=>async()=>Bc(e,a))}async function zr(e,t,n){return zn(e,i=>{Bc(e,i.id),t(i)},n)}async function Or(e,t){await Z("plugin:event|emit",{event:e,payload:t})}async function jc(e,t,n){await Z("plugin:event|emit_to",{target:typeof e=="string"?{kind:"AnyLabel",label:e}:e,event:t,payload:n})}class Hc{constructor(...t){this.type="Logical",t.length===1?"Logical"in t[0]?(this.width=t[0].Logical.width,this.height=t[0].Logical.height):(this.width=t[0].width,this.height=t[0].height):(this.width=t[0],this.height=t[1])}toPhysical(t){return new Cs(this.width*t,this.height*t)}[Rn](){return{width:this.width,height:this.height}}toJSON(){return this[Rn]()}}class Cs{constructor(...t){this.type="Physical",t.length===1?"Physical"in t[0]?(this.width=t[0].Physical.width,this.height=t[0].Physical.height):(this.width=t[0].width,this.height=t[0].height):(this.width=t[0],this.height=t[1])}toLogical(t){return new Hc(this.width/t,this.height/t)}[Rn](){return{width:this.width,height:this.height}}toJSON(){return this[Rn]()}}class Ti{constructor(t){this.size=t}toLogical(t){return this.size instanceof Hc?this.size:this.size.toLogical(t)}toPhysical(t){return this.size instanceof Cs?this.size:this.size.toPhysical(t)}[Rn](){return{[`${this.size.type}`]:{width:this.size.width,height:this.size.height}}}toJSON(){return this[Rn]()}}class Gc{constructor(...t){this.type="Logical",t.length===1?"Logical"in t[0]?(this.x=t[0].Logical.x,this.y=t[0].Logical.y):(this.x=t[0].x,this.y=t[0].y):(this.x=t[0],this.y=t[1])}toPhysical(t){return new Sn(this.x*t,this.y*t)}[Rn](){return{x:this.x,y:this.y}}toJSON(){return this[Rn]()}}class Sn{constructor(...t){this.type="Physical",t.length===1?"Physical"in t[0]?(this.x=t[0].Physical.x,this.y=t[0].Physical.y):(this.x=t[0].x,this.y=t[0].y):(this.x=t[0],this.y=t[1])}toLogical(t){return new Gc(this.x/t,this.y/t)}[Rn](){return{x:this.x,y:this.y}}toJSON(){return this[Rn]()}}class Ts{constructor(t){this.position=t}toLogical(t){return this.position instanceof Gc?this.position:this.position.toLogical(t)}toPhysical(t){return this.position instanceof Sn?this.position:this.position.toPhysical(t)}[Rn](){return{[`${this.position.type}`]:{x:this.position.x,y:this.position.y}}}toJSON(){return this[Rn]()}}var br;(function(e){e[e.Critical=1]="Critical",e[e.Informational=2]="Informational"})(br||(br={}));class mp{constructor(t){this._preventDefault=!1,this.event=t.event,this.id=t.id}preventDefault(){this._preventDefault=!0}isPreventDefault(){return this._preventDefault}}var gl;(function(e){e.None="none",e.Normal="normal",e.Indeterminate="indeterminate",e.Paused="paused",e.Error="error"})(gl||(gl={}));function Ei(){return new Ta(window.__TAURI_INTERNALS__.metadata.currentWindow.label,{skip:!0})}async function ir(){return Z("plugin:window|get_all_windows").then(e=>e.map(t=>new Ta(t,{skip:!0})))}const sr=["tauri://created","tauri://error"];class Ta{constructor(t,n={}){var i;this.label=t,this.listeners=Object.create(null),n!=null&&n.skip||Z("plugin:window|create",{options:{...n,parent:typeof n.parent=="string"?n.parent:(i=n.parent)===null||i===void 0?void 0:i.label,label:t}}).then(async()=>this.emit("tauri://created")).catch(async o=>this.emit("tauri://error",o))}static async getByLabel(t){var n;return(n=(await ir()).find(i=>i.label===t))!==null&&n!==void 0?n:null}static getCurrent(){return Ei()}static async getAll(){return ir()}static async getFocusedWindow(){for(const t of await ir())if(await t.isFocused())return t;return null}async listen(t,n){return this._handleTauriEvent(t,n)?()=>{const i=this.listeners[t];i.splice(i.indexOf(n),1)}:zn(t,n,{target:{kind:"Window",label:this.label}})}async once(t,n){return this._handleTauriEvent(t,n)?()=>{const i=this.listeners[t];i.splice(i.indexOf(n),1)}:zr(t,n,{target:{kind:"Window",label:this.label}})}async emit(t,n){if(sr.includes(t)){for(const i of this.listeners[t]||[])i({event:t,id:-1,payload:n});return}return Or(t,n)}async emitTo(t,n,i){if(sr.includes(n)){for(const o of this.listeners[n]||[])o({event:n,id:-1,payload:i});return}return jc(t,n,i)}_handleTauriEvent(t,n){return sr.includes(t)?(t in this.listeners?this.listeners[t].push(n):this.listeners[t]=[n],!0):!1}async scaleFactor(){return Z("plugin:window|scale_factor",{label:this.label})}async innerPosition(){return Z("plugin:window|inner_position",{label:this.label}).then(t=>new Sn(t))}async outerPosition(){return Z("plugin:window|outer_position",{label:this.label}).then(t=>new Sn(t))}async innerSize(){return Z("plugin:window|inner_size",{label:this.label}).then(t=>new Cs(t))}async outerSize(){return Z("plugin:window|outer_size",{label:this.label}).then(t=>new Cs(t))}async isFullscreen(){return Z("plugin:window|is_fullscreen",{label:this.label})}async isMinimized(){return Z("plugin:window|is_minimized",{label:this.label})}async isMaximized(){return Z("plugin:window|is_maximized",{label:this.label})}async isFocused(){return Z("plugin:window|is_focused",{label:this.label})}async isDecorated(){return Z("plugin:window|is_decorated",{label:this.label})}async isResizable(){return Z("plugin:window|is_resizable",{label:this.label})}async isMaximizable(){return Z("plugin:window|is_maximizable",{label:this.label})}async isMinimizable(){return Z("plugin:window|is_minimizable",{label:this.label})}async isClosable(){return Z("plugin:window|is_closable",{label:this.label})}async isVisible(){return Z("plugin:window|is_visible",{label:this.label})}async title(){return Z("plugin:window|title",{label:this.label})}async theme(){return Z("plugin:window|theme",{label:this.label})}async isAlwaysOnTop(){return Z("plugin:window|is_always_on_top",{label:this.label})}async activityName(){return Z("plugin:window|activity_name",{label:this.label})}async sceneIdentifier(){return Z("plugin:window|scene_identifier",{label:this.label})}async center(){return Z("plugin:window|center",{label:this.label})}async requestUserAttention(t){let n=null;return t&&(t===br.Critical?n={type:"Critical"}:n={type:"Informational"}),Z("plugin:window|request_user_attention",{label:this.label,value:n})}async setResizable(t){return Z("plugin:window|set_resizable",{label:this.label,value:t})}async setEnabled(t){return Z("plugin:window|set_enabled",{label:this.label,value:t})}async isEnabled(){return Z("plugin:window|is_enabled",{label:this.label})}async setMaximizable(t){return Z("plugin:window|set_maximizable",{label:this.label,value:t})}async setMinimizable(t){return Z("plugin:window|set_minimizable",{label:this.label,value:t})}async setClosable(t){return Z("plugin:window|set_closable",{label:this.label,value:t})}async setTitle(t){return Z("plugin:window|set_title",{label:this.label,value:t})}async maximize(){return Z("plugin:window|maximize",{label:this.label})}async unmaximize(){return Z("plugin:window|unmaximize",{label:this.label})}async toggleMaximize(){return Z("plugin:window|toggle_maximize",{label:this.label})}async minimize(){return Z("plugin:window|minimize",{label:this.label})}async unminimize(){return Z("plugin:window|unminimize",{label:this.label})}async show(){return Z("plugin:window|show",{label:this.label})}async hide(){return Z("plugin:window|hide",{label:this.label})}async close(){return Z("plugin:window|close",{label:this.label})}async destroy(){return Z("plugin:window|destroy",{label:this.label})}async setDecorations(t){return Z("plugin:window|set_decorations",{label:this.label,value:t})}async setShadow(t){return Z("plugin:window|set_shadow",{label:this.label,value:t})}async setEffects(t){return Z("plugin:window|set_effects",{label:this.label,value:t})}async clearEffects(){return Z("plugin:window|set_effects",{label:this.label,value:null})}async setAlwaysOnTop(t){return Z("plugin:window|set_always_on_top",{label:this.label,value:t})}async setAlwaysOnBottom(t){return Z("plugin:window|set_always_on_bottom",{label:this.label,value:t})}async setContentProtected(t){return Z("plugin:window|set_content_protected",{label:this.label,value:t})}async setSize(t){return Z("plugin:window|set_size",{label:this.label,value:t instanceof Ti?t:new Ti(t)})}async setMinSize(t){return Z("plugin:window|set_min_size",{label:this.label,value:t instanceof Ti?t:t?new Ti(t):null})}async setMaxSize(t){return Z("plugin:window|set_max_size",{label:this.label,value:t instanceof Ti?t:t?new Ti(t):null})}async setSizeConstraints(t){function n(i){return i?{Logical:i}:null}return Z("plugin:window|set_size_constraints",{label:this.label,value:{minWidth:n(t==null?void 0:t.minWidth),minHeight:n(t==null?void 0:t.minHeight),maxWidth:n(t==null?void 0:t.maxWidth),maxHeight:n(t==null?void 0:t.maxHeight)}})}async setPosition(t){return Z("plugin:window|set_position",{label:this.label,value:t instanceof Ts?t:new Ts(t)})}async setFullscreen(t){return Z("plugin:window|set_fullscreen",{label:this.label,value:t})}async setSimpleFullscreen(t){return Z("plugin:window|set_simple_fullscreen",{label:this.label,value:t})}async setFocus(){return Z("plugin:window|set_focus",{label:this.label})}async setFocusable(t){return Z("plugin:window|set_focusable",{label:this.label,value:t})}async setIcon(t){return Z("plugin:window|set_icon",{label:this.label,value:da(t)})}async setSkipTaskbar(t){return Z("plugin:window|set_skip_taskbar",{label:this.label,value:t})}async setCursorGrab(t){return Z("plugin:window|set_cursor_grab",{label:this.label,value:t})}async setCursorVisible(t){return Z("plugin:window|set_cursor_visible",{label:this.label,value:t})}async setCursorIcon(t){return Z("plugin:window|set_cursor_icon",{label:this.label,value:t})}async setBackgroundColor(t){return Z("plugin:window|set_background_color",{color:t})}async setCursorPosition(t){return Z("plugin:window|set_cursor_position",{label:this.label,value:t instanceof Ts?t:new Ts(t)})}async setIgnoreCursorEvents(t){return Z("plugin:window|set_ignore_cursor_events",{label:this.label,value:t})}async startDragging(){return Z("plugin:window|start_dragging",{label:this.label})}async startResizeDragging(t){return Z("plugin:window|start_resize_dragging",{label:this.label,value:t})}async setBadgeCount(t){return Z("plugin:window|set_badge_count",{label:this.label,value:t})}async setBadgeLabel(t){return Z("plugin:window|set_badge_label",{label:this.label,value:t})}async setOverlayIcon(t){return Z("plugin:window|set_overlay_icon",{label:this.label,value:t?da(t):void 0})}async setProgressBar(t){return Z("plugin:window|set_progress_bar",{label:this.label,value:t})}async setVisibleOnAllWorkspaces(t){return Z("plugin:window|set_visible_on_all_workspaces",{label:this.label,value:t})}async setTitleBarStyle(t){return Z("plugin:window|set_title_bar_style",{label:this.label,value:t})}async setTheme(t){return Z("plugin:window|set_theme",{label:this.label,value:t})}async onResized(t){return this.listen(Kt.WINDOW_RESIZED,n=>{n.payload=new Cs(n.payload),t(n)})}async onMoved(t){return this.listen(Kt.WINDOW_MOVED,n=>{n.payload=new Sn(n.payload),t(n)})}async onCloseRequested(t){return this.listen(Kt.WINDOW_CLOSE_REQUESTED,async n=>{const i=new mp(n);await t(i),i.isPreventDefault()||await this.destroy()})}async onDragDropEvent(t){const n=await this.listen(Kt.DRAG_ENTER,d=>{t({...d,payload:{type:"enter",paths:d.payload.paths,position:new Sn(d.payload.position)}})}),i=await this.listen(Kt.DRAG_OVER,d=>{t({...d,payload:{type:"over",position:new Sn(d.payload.position)}})}),o=await this.listen(Kt.DRAG_DROP,d=>{t({...d,payload:{type:"drop",paths:d.payload.paths,position:new Sn(d.payload.position)}})}),a=await this.listen(Kt.DRAG_LEAVE,d=>{t({...d,payload:{type:"leave"}})});return()=>{n(),o(),i(),a()}}async onFocusChanged(t){const n=await this.listen(Kt.WINDOW_FOCUS,o=>{t({...o,payload:!0})}),i=await this.listen(Kt.WINDOW_BLUR,o=>{t({...o,payload:!1})});return()=>{n(),i()}}async onScaleChanged(t){return this.listen(Kt.WINDOW_SCALE_FACTOR_CHANGED,t)}async onThemeChanged(t){return this.listen(Kt.WINDOW_THEME_CHANGED,t)}}var vl;(function(e){e.Disabled="disabled",e.Throttle="throttle",e.Suspend="suspend"})(vl||(vl={}));var yl;(function(e){e.Default="default",e.FluentOverlay="fluentOverlay"})(yl||(yl={}));var bl;(function(e){e.AppearanceBased="appearanceBased",e.Light="light",e.Dark="dark",e.MediumLight="mediumLight",e.UltraDark="ultraDark",e.Titlebar="titlebar",e.Selection="selection",e.Menu="menu",e.Popover="popover",e.Sidebar="sidebar",e.HeaderView="headerView",e.Sheet="sheet",e.WindowBackground="windowBackground",e.HudWindow="hudWindow",e.FullScreenUI="fullScreenUI",e.Tooltip="tooltip",e.ContentBackground="contentBackground",e.UnderWindowBackground="underWindowBackground",e.UnderPageBackground="underPageBackground",e.Mica="mica",e.Blur="blur",e.Acrylic="acrylic",e.Tabbed="tabbed",e.TabbedDark="tabbedDark",e.TabbedLight="tabbedLight"})(bl||(bl={}));var _l;(function(e){e.FollowsWindowActiveState="followsWindowActiveState",e.Active="active",e.Inactive="inactive"})(_l||(_l={}));function Vc(){return new Dr(Ei(),window.__TAURI_INTERNALS__.metadata.currentWebview.label,{skip:!0})}async function xl(){return Z("plugin:webview|get_all_webviews").then(e=>e.map(t=>new Dr(new Ta(t.windowLabel,{skip:!0}),t.label,{skip:!0})))}const or=["tauri://created","tauri://error"];class Dr{constructor(t,n,i){this.window=t,this.label=n,this.listeners=Object.create(null),i!=null&&i.skip||Z("plugin:webview|create_webview",{windowLabel:t.label,options:{...i,label:n}}).then(async()=>this.emit("tauri://created")).catch(async o=>this.emit("tauri://error",o))}static async getByLabel(t){var n;return(n=(await xl()).find(i=>i.label===t))!==null&&n!==void 0?n:null}static getCurrent(){return Vc()}static async getAll(){return xl()}async listen(t,n){return this._handleTauriEvent(t,n)?()=>{const i=this.listeners[t];i.splice(i.indexOf(n),1)}:zn(t,n,{target:{kind:"Webview",label:this.label}})}async once(t,n){return this._handleTauriEvent(t,n)?()=>{const i=this.listeners[t];i.splice(i.indexOf(n),1)}:zr(t,n,{target:{kind:"Webview",label:this.label}})}async emit(t,n){if(or.includes(t)){for(const i of this.listeners[t]||[])i({event:t,id:-1,payload:n});return}return Or(t,n)}async emitTo(t,n,i){if(or.includes(n)){for(const o of this.listeners[n]||[])o({event:n,id:-1,payload:i});return}return jc(t,n,i)}_handleTauriEvent(t,n){return or.includes(t)?(t in this.listeners?this.listeners[t].push(n):this.listeners[t]=[n],!0):!1}async position(){return Z("plugin:webview|webview_position",{label:this.label}).then(t=>new Sn(t))}async size(){return Z("plugin:webview|webview_size",{label:this.label}).then(t=>new Cs(t))}async close(){return Z("plugin:webview|webview_close",{label:this.label})}async setSize(t){return Z("plugin:webview|set_webview_size",{label:this.label,value:t instanceof Ti?t:new Ti(t)})}async setPosition(t){return Z("plugin:webview|set_webview_position",{label:this.label,value:t instanceof Ts?t:new Ts(t)})}async setFocus(){return Z("plugin:webview|set_webview_focus",{label:this.label})}async setAutoResize(t){return Z("plugin:webview|set_webview_auto_resize",{label:this.label,value:t})}async hide(){return Z("plugin:webview|webview_hide",{label:this.label})}async show(){return Z("plugin:webview|webview_show",{label:this.label})}async setZoom(t){return Z("plugin:webview|set_webview_zoom",{label:this.label,value:t})}async reparent(t){return Z("plugin:webview|reparent",{label:this.label,window:typeof t=="string"?t:t.label})}async clearAllBrowsingData(){return Z("plugin:webview|clear_all_browsing_data")}async setBackgroundColor(t){return Z("plugin:webview|set_webview_background_color",{color:t})}async onDragDropEvent(t){const n=await this.listen(Kt.DRAG_ENTER,d=>{t({...d,payload:{type:"enter",paths:d.payload.paths,position:new Sn(d.payload.position)}})}),i=await this.listen(Kt.DRAG_OVER,d=>{t({...d,payload:{type:"over",position:new Sn(d.payload.position)}})}),o=await this.listen(Kt.DRAG_DROP,d=>{t({...d,payload:{type:"drop",paths:d.payload.paths,position:new Sn(d.payload.position)}})}),a=await this.listen(Kt.DRAG_LEAVE,d=>{t({...d,payload:{type:"leave"}})});return()=>{n(),o(),i(),a()}}}function fp(){const e=Vc();return new As(e.label,{skip:!0})}async function wl(){return Z("plugin:window|get_all_windows").then(e=>e.map(t=>new As(t,{skip:!0})))}class As{constructor(t,n={}){var i;this.label=t,this.listeners=Object.create(null),n!=null&&n.skip||Z("plugin:webview|create_webview_window",{options:{...n,parent:typeof n.parent=="string"?n.parent:(i=n.parent)===null||i===void 0?void 0:i.label,label:t}}).then(async()=>this.emit("tauri://created")).catch(async o=>this.emit("tauri://error",o))}static async getByLabel(t){var n;const i=(n=(await wl()).find(o=>o.label===t))!==null&&n!==void 0?n:null;return i?new As(i.label,{skip:!0}):null}static getCurrent(){return fp()}static async getAll(){return wl()}async listen(t,n){return this._handleTauriEvent(t,n)?()=>{const i=this.listeners[t];i.splice(i.indexOf(n),1)}:zn(t,n,{target:{kind:"WebviewWindow",label:this.label}})}async once(t,n){return this._handleTauriEvent(t,n)?()=>{const i=this.listeners[t];i.splice(i.indexOf(n),1)}:zr(t,n,{target:{kind:"WebviewWindow",label:this.label}})}async setBackgroundColor(t){return Z("plugin:window|set_background_color",{color:t}).then(()=>Z("plugin:webview|set_webview_background_color",{color:t}))}}hp(As,[Ta,Dr]);function hp(e,t){(Array.isArray(t)?t:[t]).forEach(n=>{Object.getOwnPropertyNames(n.prototype).forEach(i=>{var o;typeof e.prototype=="object"&&e.prototype&&i in e.prototype||Object.defineProperty(e.prototype,i,(o=Object.getOwnPropertyDescriptor(n.prototype,i))!==null&&o!==void 0?o:Object.create(null))})})}async function kl(e={}){return typeof e=="object"&&Object.freeze(e),await Z("plugin:dialog|open",{options:e})}async function gp(e,t){await Z("plugin:opener|open_url",{url:e,with:t})}async function vp(e,t){await Z("plugin:opener|open_path",{path:e,with:t})}async function yp(e){return Z("plugin:opener|reveal_item_in_dir",{paths:typeof e=="string"?[e]:e})}const ae={available(){return typeof window<"u"&&"__TAURI_INTERNALS__"in window},appVersion(){return pp()},pickFolder(){return kl({directory:!0,multiple:!1})},pickFile(e){return kl({multiple:!1,filters:e})},openUrl(e){return this.available()?gp(e):(window.open(e,"_blank","noopener,noreferrer"),Promise.resolve())},openPath(e){return this.available()?vp(e):Promise.resolve()},revealItemInDir(e){return this.available()?yp(e):Promise.resolve()},windowMinimize(){return Ei().minimize()},windowToggleMaximize(){return Ei().toggleMaximize()},windowIsMaximized(){return Ei().isMaximized()},windowSetTitle(e){return Ei().setTitle(e)},windowClose(){return Ei().close()},onWindowResized(e){return Ei().onResized(()=>e())},emitEvent(e,t){return Or(e,t)},listenEvent(e,t){return zn(e,n=>t(n.payload))},openDetachedWindow(e,t){const n=new As(e,t);return new Promise((i,o)=>{n.once("tauri://created",()=>i()),n.once("tauri://error",a=>o(a))})},checkUpdate(){return Z("check_update")},downloadUpdate(e,t){return Z("download_update",{url:e,expectedSha256:t})},cancelUpdateDownload(){return Z("cancel_update_download")},replaceAndRestart(){return Z("replace_and_restart")},onUpdateProgress(e){return zn("download-progress",t=>e(t.payload))},readDirectory(e){return Z("fs_read_directory",{path:e})},listPluginFolders(e){return Z("fs_list_plugin_folders",{path:e})},readFile(e){return Z("fs_read_file",{path:e})},readFileEx(e){return Z("fs_read_file_ex",{path:e})},readFileChunk(e,t){return Z("fs_read_file_chunk",{path:e,offset:t})},writeFile(e,t){return Z("fs_write_file",{path:e,content:t})},statMtime(e){return Z("fs_stat_mtime",{path:e})},scanWorkspace(e=!1){return Z("fs_scan_workspace",{refresh:e})},scanDirs(e){return Z("fs_scan_dirs",{dirs:e})},startWorkspaceWatch(){return Z("workspace_watch_start")},stopWorkspaceWatch(){return Z("workspace_watch_stop")},workspaceIndexState(){return Z("workspace_index_state")},listDirFromIndex(e){return Z("workspace_list_dir",{rel:e})},onWorkspaceDiff(e){return zn("workspace-diff",t=>e(t.payload))},onWorkspaceStale(e){return zn("workspace-stale",t=>e(t.payload))},onWorkspaceIndexReady(e){return zn("workspace-index-ready",t=>e(t.payload))},createDir(e,t){return Z("fs_create_dir",{parentPath:e,name:t})},renamePath(e,t){return Z("fs_rename",{path:e,newName:t})},movePath(e,t){return Z("fs_move",{path:e,targetDir:t})},deletePath(e){return Z("fs_delete",{path:e})},materializeWorkspace(e){return Z("fs_materialize_workspace",{items:e})},exportFile(e,t){return Z("fs_export_file",{name:e,content:t})},ensureDefaultWorkspace(){return Z("ensure_default_workspace")},setWorkspaceRoot(e){return Z("set_workspace_root",{path:e})},ensurePluginsDir(){return Z("ensure_plugins_dir")},detectPython(){return Z("python_detect")},selectPython(e){return Z("python_select",{id:e})},runPython(e,t){return Z("python_run",{code:e,cwd:t||null})},checkPython(e){return Z("python_check",{code:e})},lintPython(e){return Z("python_lint",{code:e})},stopPython(){return Z("python_stop")},replStart(e,t){return Z("python_repl_start",{cwd:e||null,hook:t||null})},replInput(e){return Z("python_repl_input",{line:e})},runPythonInput(e){return Z("python_run_input",{line:e})},pipInstall(e){return Z("python_pip_install",{pkg:e})},pipUninstall(e){return Z("python_pip_uninstall",{pkg:e})},pipList(){return Z("python_pip_list")},pipInstallFile(e){return Z("python_pip_install_file",{path:e})},addInterpreter(e){return Z("python_add_interpreter",{path:e})},listPythonInstallers(){return Z("list_python_installers")},downloadPythonInstaller(e){return Z("download_python_installer",{version:e})},runPythonInstaller(e){return Z("run_python_installer",{path:e})},onPythonDownloadProgress(e){return zn("python-download-progress",t=>e(t.payload))},onPythonEvent(e){return zn("py-output",t=>e(t.payload))}};function ji(e,t=null,n=""){return e.map(i=>{const o=`${n}/${i.name}`,a=Nr(o);return i.isFolder?{id:a,name:i.name,path:o,isFolder:!0,parentId:t,isOpen:!1,children:i.children?ji(i.children,a,o):void 0}:{id:a,name:i.name,path:o,isFolder:!1,content:i.content??"",parentId:t}})}function Nr(e){return`n:${e}`}function bp(e,t=null){return e.map(n=>{const i=n.path.split("/").filter(Boolean).pop()||n.path,o={id:Nr(n.path),name:i,path:n.path,isFolder:n.isFolder,parentId:t};return n.isFolder||(o.content="",o.mtime=n.mtime),o})}function St(e,t){return e.replace(/[\\/]+$/,"")+t}const Mr={navTutorial:"学习",navConsole:"交互终端",navPackages:"扩展包",navSettings:"设置",explorer:"代码编辑",minimize:"最小化",maximize:"最大化",restoreWindow:"还原",close:"关闭",enterFullscreen:"进入全屏",exitFullscreen:"退出全屏",fileMenu:"文件",editMenu:"编辑",layoutMenu:"布局",newFile:"新建文件",newFolder:"新建文件夹",openFile:"打开文件",openFolder:"打开文件夹",save:"保存",downloadFile:"导出文件",copy:"复制",copyTerminalInfo:"复制终端信息",cut:"剪切",paste:"粘贴",find:"查找",replace:"替换",settingsNavEditor:"编辑器",settingsNavApplication:"应用程序",settingsNavRuntime:"Python 引擎",settingsNavPlugins:"插件",settingsNavAbout:"关于",settingsNavData:"数据",settingsPageEditorSubtitle:"字号、缩放与缩进",settingsPageApplicationSubtitle:"外观主题、界面对比度与分离窗口",settingsPageApplicationSubtitleWeb:"外观主题与界面对比度",settingsPageRuntimeSubtitle:"管理解释器与演示模式",settingsPagePluginsSubtitle:"管理插件",settingsPageAboutSubtitle:"版本信息与更新",settingsPageAboutSubtitleWeb:"版本信息",settingsPageDataSubtitle:"清除保存在本机保存的所有数据",contrastLevel:"对比度",contrastLevelSubtitle:"调整文字与边框的对比度",contrastLow:"低",contrastMedium:"中",contrastHigh:"高",settingsGroupDataUsage:"数据存储占比",dataUsageTotal:"本地数据",dataUsageTotalDesc:"共 {count} 项记录",dataUsageTutorial:"教程进度",dataUsageTutorialDesc:"完成记录与阅读位置",dataUsageQuiz:"测验记录",dataUsageQuizDesc:"作答与判分",dataUsageWorkspace:"工作区数据",dataUsageWorkspaceDesc:"浏览器内的虚拟工作区",dataUsageSession:"编辑器会话",dataUsageSessionDesc:"打开的标签与光标位置",dataUsageConfig:"应用配置",dataUsageConfigDesc:"外观、编辑器与偏好",dataUsagePackages:"扩展包记录",dataUsagePackagesDesc:"已安装与最近使用的包",dataUsagePlugins:"插件记录",dataUsagePluginsDesc:"已安装插件、启用状态、设置与存储",dataUsageOther:"其他数据",dataUsageOtherDesc:"未归类的数据",settingsGroupAppearance:"外观与配色",settingsGroupCodeTheme:"代码主题",settingsGroupDetachedWindow:"分离窗口",settingsGroupEditor:"字体与缩进",settingsGroupInterpreter:"解释器",settingsGroupRuntime:"运行模式",settingsGroupAppInfo:"关于应用",settingsGroupUpdate:"更新",settingsGroupLocalData:"本地数据",themeMode:"外观",themeModeSubtitle:"切换深色或浅色外观",themeSystem:"跟随系统",themeLight:"浅色",themeDark:"深色",codeTheme:"代码颜色风格",codeThemeSubtitle:"选择配色主题",followSystemTheme:"跟随系统主题",fontSize:"字体大小",fontSizeSubtitle:"调整编辑器中的文字大小",enableWheelZoom:"启用缩放",enableWheelZoomSubtitle:"开启后可在代码编辑器中按住 Ctrl 键滚动鼠标滚轮调整字号",detachedKeepLayout:"分离窗口保留布局",detachedKeepLayoutSubtitle:"开启后编辑器组分离到新窗口时，主窗口仍保留该组的位置布局",tabSize:"Tab 缩进空格数",tabSizeSubtitle:"按 Tab 键自动插入的空格数",settingsGroupDiagnostics:"代码诊断",diagnosticsEnabled:"开启代码诊断",diagnosticsEnabledSubtitle:"在编辑时检查代码语法与潜在问题",diagnosticsLevel:"严格度",diagnosticsLevelSubtitle:"管理代码审查限度",diagnosticsLevelSyntax:"仅语法",diagnosticsLevelFull:"语法 + 静态",interpreter:"Python 解释器",interpreterSubtitle:"选择用于运行代码的 Python 解释器",interpreterCurrent:"当前：",interpreterAuto:"自动选择",interpreterPyodide:"Pyodide (WASM)",interpreterLocal:"本机 Python 解释器",interpreterWebOnly:" WASM 引擎",interpreterWasmFixed:"内置 WASM 引擎（Pyodide）",interpreterAdd:"添加自定义解释器",pythonGuideTitle:"未检测到本机 Python 解释器",pythonGuideDesc:"没有本地安装的 Python 解释器可能会使 IDE 部分区域无法正常工作，点击下载 Python 解释器。",pythonGuideDownload:"下载并安装",pythonGuideDownloading:"正在下载安装包…",pythonGuideDownloadingPercent:"正在下载安装包… {percent}%",pythonGuideInstalling:"安装程序已启动。请按提示完成后请点击「重新检测」。",pythonGuideRescan:"重新检测",pythonGuideDownloadedToast:"安装包下载完成，正在启动安装程序",pythonGuideFailedToast:"安装包下载失败：",pythonGuideStillMissing:"未检测到本机 Python 解释器，请检查并重试操作。",pythonGuideDetected:"检测到 {count} 个本机 Python 解释器",interpreterAdded:"已添加解释器：{label}",interpreterAddFailed:"添加解释器失败：",statusAddingInterpreter:"正在检测解释器…",aboutApp:"Python You",aboutAppDesc:"基于浏览器 WASM 与 Pyodide 的本地 Python 集成开发环境",demoMode:"演示模式",demoModeSubtitle:"开启后使用轻量演示引擎",checkUpdate:"检查更新",updateCurrentVersion:"当前版本 v{version}",updateChecking:"正在检查更新…",updateLatest:"已是最新版本",updateAvailable:"发现新版本 v{version}",updateAvailableShort:"有更新可用",updateReleaseNotes:"更新说明",updateNoNotes:"暂无更新说明",updateRepoLabel:"访问更新仓库",updateDownloading:"正在下载… {percent}%",updateDownloadingPlain:"正在下载，请稍候…",statusDownloadingUpdate:"正在下载更新…",updatePreparing:"下载完成，即将重启以完成更新…",updateNow:"立即更新",updateLater:"稍后",updateConfirm:"确定",updateCancelDownload:"取消下载",updateFailed:"检查更新失败，请检查网络",updateUnsupported:"当前环境不支持自动更新，请手动下载新版本",disableUpdateCheck:"不检查更新",disableUpdateCheckSubtitle:"启动时不再自动检查新版本",welcomeTitle:"工作区为空",welcomeSubtitle:"请 选择一个 Python 文件 或 点击“新建文件” 开始编码",runCode:"执行",stopCode:"停止",clearTerminal:"清空终端记录",findPlaceholder:"查找内容...",replacePlaceholder:"替换为...",replaceBtn:"替换",replaceAllBtn:"全部替换",noMatches:"无匹配",workspace:"WorkSpace",explorerLabel:"资源管理器",refreshWorkspace:"刷新工作区",workspaceRefreshVirtual:"当前是浏览器虚拟工作区，没有外部磁盘更改可检测",newFileTooltip:"新建文件",newFolderTooltip:"新建文件夹",folderNamePlaceholder:"文件夹名称...",fileNamePlaceholder:"文件名.py",noMatchingFiles:"暂无匹配文件",rename:"重命名",openInExplorer:"在文件资源管理器中打开",delete:"删除",run:"运行",replTitle:"交互式 REPL 终端",clearTerminalTooltip:"清空控制台记录",replRunning:"运行中",replRunningPlaceholder:"程序运行中，Ctrl+C 可停止…",replContinuationPlaceholder:"继续输入，空行结束并执行",replFeedingPlaceholder:"输入给正在运行的程序…",replBusyKeepInput:"[INFO] 程序正在运行，按 Ctrl+C 停止，或等待结束后再提交。",replStopping:"[INFO] 正在停止当前执行…",scrollToLatest:"回到最新输出",pkgTitle:"Python 拓展包管理",pkgSubtitle:"搜索并安装 Python 扩展或 Pyodide 包",pkgSearchPlaceholder:"输入包名称...",installPkg:"安装",installing:"正在安装...",loadPkg:"安装",uninstall:"卸载",pkgTabRecent:"最近安装",pkgTabRecommended:"推荐安装",pkgTabInstalled:"已安装",pkgInstalledAt:"安装于 {time}",pkgRecentEmpty:"还没有通过本应用安装过扩展包",pkgShowBuiltin:"显示环境自带的包",pkgListLoading:"正在读取扩展包列表…",pkgHideBuiltin:"隐藏环境自带的包",pkgInstalledAllHidden:"无通过应用程序已安装的包，可点右上角“显示环境自带的包”查看",pkgCountText:"{count} 个",pkgNoInstalled:"暂无已安装的扩展包",pkgNoAvailable:"暂无可载入的拓展包",pkgUninstalledListOnly:"[包管理] 已将 {name} 移出已安装列表",pipUninstalledOk:"[Pip] 已卸载 {name}",pipUninstallFailed:"[Pip] 卸载 {name} 失败（退出码 {code}）",statusUninstallingPkg:"正在卸载 {name}…",pkgUninstalledReal:"已卸载 {name}",pkgUninstalledListOnlyToast:"已将 {name} 移出列表",pkgUninstallFailedMsg:"卸载 {name} 失败，详情见终端输出",pkgConfirmTitle:"确认安装扩展包",pkgConfirmTargetLocal:"即将通过本机 pip 安装“{name}”（来源:PyPI）。",pkgConfirmTargetWasm:"即将通过 Pyodide（WASM）安装“{name}”：内置包来自 Pyodide 仓库，纯 Python 包来自 PyPI。",pkgConfirmTargetPypi:"即将通过 Pyodide 的 micropip 从 PyPI 安装“{name}”（仅支持纯 Python 包）。",pkgSourceBuiltin:"内置",pkgSourcePypi:"PyPI",pkgSourceUnsupported:"不支持",pkgUnsupportedHint:"该包依赖 WASM 无法提供的系统能力（C 扩展 / 原生库），请在本机 Python 下安装。",pkgSearchHint:"在全量目录中搜索（含 Pyodide 内置 {count} 个包）",pkgSearchTruncated:"只显示前 {count} 个匹配结果，请输入更具体的关键词。",pkgBuiltinDescription:"Pyodide 内置包，版本 {version}，可离线使用。",pkgBuiltinDescriptionNoVersion:"Pyodide 内置包，可离线使用。",pkgConfirmRisk:"安装会联网下载并执行该包提供的安装代码，请在下载前确认包名无误。",pkgConfirmInstall:"确认安装",importPkgTooltip:"从本地文件安装扩展包（.whl / .tar.gz）",pythonInstallerFilter:"Python 安装包",refreshPackagesTooltip:"扫描本机已安装的扩展包",statusScanningPackages:"正在扫描已安装的扩展包…",scanPackagesDone:"已扫描到 {count} 个已安装的扩展包",scanPackagesUnsupported:"当前引擎不支持扫描本机已安装的扩展包，请切换到本机 Python 解释器。",importPkgInstalled:"已从本地文件安装：{name}",importPkgUnsupported:"[INFO] 该引擎不支持从本地文件安装，请切换到本机 Python 解释器。",depsConfirmTitle:"运行前需要安装依赖",depsConfirmMsg:"代码引用了尚未安装的包：{packages}",depsConfirmInstall:"安装并运行",depsUnsupportedTitle:"当前引擎无法安装外部库",depsUnsupportedMsg:"代码引用了尚未安装的包：{packages}",depsUnsupportedHint:"Pyodide 引擎只能使用内置的常用库，安装本机 Python 解释器后即可用 pip 安装。",depsUnsupportedHintWeb:"受限于 Pyodide 引擎限制，当前网页端只能使用自带的常用库。若需要使用更多第三方包，请改用桌面版。",depsInstallPython:"安装本机 Python 解释器",pkgReferencedHint:"代码中已引用",confirmDeleteTitle:"确认删除",confirmDeleteMsg:"确定要删除 {name} 吗？此操作无法撤销。",confirmDeleteFolderMsg:"确定要删除文件夹 {name} 及其全部内容吗？此操作无法撤销。",unsavedChangesTitle:"未保存的更改",conflictTitle:"文件已被外部修改",conflictMsg:"“{name}”在磁盘上已被其他程序修改。继续保存将覆盖这些修改。",conflictOverwrite:"覆盖保存",unsavedChangesMsg:"文件 {name} 存在未保存的更改。是否在关闭前保存？",dontSave:"不保存",cancel:"取消",toastFileSaved:"已保存文件 {name}",largeFileReadOnly:"文件 {size}，已加载 {loaded}（只读）",largeFileLoadRest:"加载剩余内容",largeFileLoaded:"已加载剩余内容（仍为只读）",largeFileLoadFailed:"读取文件失败",toastExportedPath:"{name} 已导出",toastExportedBrowser:"已导出到下载文件夹",toastExportFailed:"导出失败：",tempWorkspaceSaved:"运行用的临时工作区已保存到：{path}",toastImported:"已成功打开文件",loadingStart:"正在启动应用程序",loadingScanningWorkspace:"扫描工作区…",loadingCreatingWorkspace:"创建本地工作区文件夹…",loadingCreatingVirtualWorkspace:"创建虚拟工作区…",loadingEnsuringPluginDir:"创建插件目录…",loadingRestoringSession:"恢复上次会话…",toastSelectTutorialText:"请先选中要复制的文本",toastCopiedSelection:"已复制选中文本",toastCopiedToClipboard:"已复制到剪贴板",toastNoTerminalOutput:"终端暂无输出",toastCopiedTerminalInfo:"已复制终端信息",toastCopyFailed:"复制失败，请重试",toastSelectEditorText:"请先选中要复制的文本",toastOpenWorkspaceFirst:"请先打开一个本地工作区",toastRevealFailed:"无法打开资源管理器: ",toastImportFailed:"导入失败: ",toastWorkspaceOpened:"已打开本地工作区",toastWorkspaceOpenFailed:"打开工作区失败: ",toastTutorialCodeLoaded:"已加载教程代码至编辑器",toastTutorialCodeKept:"已保留编辑器中的作答内容",toastNotQuizCode:"当前不是测验代码，无法检查",toastOpenQuizCode:"请先打开测验代码",toastRunError:"运行出错，请查看终端中的错误信息",toastRunnerBusy:"已有程序在运行，请先停止再试",toastDemoUnsupported:"演示模式无法执行这段代码，请查看终端中的提示",toastQuizPassed:"测验通过，输出完全正确！",toastQuizFailed:"输出与预期不符，请查看对比详情",correspondingTutorial:"对应教程",quizSuffix:"（测验）",kindKeyword:"关键字",kindBuiltin:"内置",kindModule:"模块",kindSnippet:"片段",kindIdentifier:"标识符",completionDetailIfMain:"程序入口",completionDetailDef:"定义函数",completionDetailClass:"定义类",completionDetailFor:"for 循环",completionDetailIf:"if 分支",completionDetailReadFile:"读取文件",completionDetailTry:"异常处理",completionDetailCallable:"函数/类",completionDetailVariable:"变量",completionDetailKeyword:"关键字",completionDetailBuiltin:"内置函数",completionDetailModule:"标准库模块",completionDetailPluginSnippet:"插件片段",toastCopiedAll:"已复制全部内容",toastSelectToCut:"请先选中要剪切的内容",toastClipboardUnavailable:"无法读取剪贴板，请使用 Ctrl+V 粘贴",tabUnsavedTitle:"未保存修改",tabCloseTitle:"关闭标签页",tabScrollLeft:"向左滚动标签列表",tabScrollRight:"向右滚动标签列表",undoTitle:"撤销",redoTitle:"重做",splitEditorRight:"左右拆分编辑器",splitEditorDown:"上下拆分编辑器",split:"拆分",resetLayout:"恢复默认布局",resetPaneSizes:"重置分栏比例",detachGroup:"将标签组分离为窗口",detachGroupFromLayout:"将标签组分离为窗口",openTutorialPane:"打开教程分栏",toggleFileTree:"显示/隐藏文件树",openQuizPane:"打开测验分栏",collapseTutorialPane:"折叠教程分栏",tutorialEditorPaneEmptyTitle:"教程分栏",tutorialEditorPaneEmptyText:"在教程中选择一篇文章后，这里会显示正文。",groupDetachedTitle:"编辑器组已分离",groupDetachedText:"这个编辑器组正在独立窗口中编辑，主窗口保留布局位置。",reattachGroup:"停靠",detachedWindowTitle:"独立编辑器",detachedConnecting:"正在连接主窗口…",detachedConnectFailed:"无法连接主窗口，请从主窗口重新分离。",detachedCloseUnsaved:"该文件有未保存修改，仍要关闭吗？",toastDetachedWindow:"已在新窗口中打开编辑器组",toastDetachWindowFailed:"无法创建窗口，已恢复原布局",toastReattachedWindow:"编辑器组已重新停靠",closeEditorGroup:"关闭当前编辑组",cursorPositionText:"第 {line} 行，第 {col} 列",engineLabelDefault:"Pyodide",findPrevTitle:"上一个",findNextTitle:"下一个",closeTitle:"关闭",chartPreviewTitle:"图表预览",completionConfirm:"补全",completionInvoke:"唤起",quizAnswerCorrectDesc:"已通过，返回测验",checkAnswer:"检查答案",outputTerminalTitle:"输出",fontSizeIncrease:"增大编辑器字体",fontSizeDecrease:"减小编辑器字体",tracebackExpand:"展开完整错误信息",tracebackCollapse:"收起完整错误信息",diagnosticsProblems:"问题",diagnosticsNoProblems:"没有发现问题",diagnosticsLine:"行 {line}:{col}",diagnosticsErrorsTitle:"代码检查：{count} 个错误",diagnosticsWarningsTitle:"代码检查：{count} 个警告",diagnosticsErrorsHint:"代码检查：{count} 个错误，点击查看问题",diagnosticsWarningsHint:"代码检查：{count} 个警告，点击查看问题",editorGroupUnavailable:"编辑器组不可用",tutorialBrand:"教程",chartPreviewOpen:"点击查看大图",infoExtractingFile:"[INFO] 提取文件树中的文件：{name}",helpTitle:"使用帮助",helpGotIt:"确定",helpBasicsTitle:"基础操作",helpBasicsText:`通过左侧文件树或工具栏“新建文件 / 新建文件夹”创建项目文件；右键文件可重命名、删除、运行或导出。
打开文件后在编辑区编写代码，点击工具栏“执行”按钮运行当前脚本，输出显示在下方终端面板。`,helpShortcutsTitle:"常用快捷键",helpShortcutsText:`Ctrl+S 保存当前文件
Ctrl+Z / Ctrl+Y 撤销与重做
Shift+Alt+F 格式化当前文档（补空格 + 按语法重排缩进）
Tab / Shift+Tab 缩进 / 反缩进当前行或选中行
回车按语法结构自动缩进，退格一次删掉一级缩进
工具栏查找 / 替换按钮可搜索与批量替换文本
Ctrl+滚轮 调节编辑器字号（需在设置中开启）`,helpConsoleTitle:"交互式终端",helpConsoleText:"侧边栏“交互终端”进入 REPL：直接在显示区输入 Python 语句并按回车执行；↑ / ↓ 翻阅历史命令；输出可选中复制，右上角按钮清空记录。",helpPackagesTitle:"扩展包管理",helpPackagesText:"“扩展包”页面搜索 PyPI / Pyodide 包名，一键安装纯 Python 扩展包，安装后即可在代码中 import 使用。",helpTutorialTitle:"教程与测验",helpTutorialText:"“教程”页面内置 Python 入门课程与课后测验；测验代码通过“检查答案”按钮自动校验输出。",helpSettingsTitle:"偏好设置",helpSettingsText:"“设置”页面可调整外观主题、代码配色、字号、Tab 宽度等，所有修改即时生效并自动保存。",backToLearnHome:"返回学习首页",backToPrevious:"返回上一步",confirmLeaveQuiz:"当前测验还没做完，确定离开吗？已作答的进度会保留。",confirmOverwriteDemo:"编辑器中的 tutorial_demo.py 已有内容，载入新示例会覆盖它。是否继续？",progressQuizPassed:"测验已通过 {done}/{total}",quizAfterClass:"课后测验",quizEmpty:"该章节暂无测验题目。",questionIndexText:"第 {n} 题",questionTypeChoice:"选择题",questionTypeMulti:"多选题",questionTypeBlank:"填空题",questionTypeOrder:"排序题",questionTypeCode:"代码题",blankLabel:"第 {n} 空",blankPlaceholder:"填写答案",moveUp:"上移",moveDown:"下移",answerCorrect:"回答正确",answerWrong:"回答错误",codePassed:"已通过",codeFailed:"未通过",notAnswered:"未作答",putInEditor:"放入编辑器作答",choiceSubmitted:"选择题已全部通过",submitQuizText:"提交测验",quizNeedAllAnswers:"先把每道题都答完再提交",quizResubmit:"重新提交",quizProgressAnswered:"进度： {answered}/{total}",quizProgressPassed:"已通过： {passed}/{total}",quizSubmitPassed:"测验已全部通过",quizSubmitScore:"测验已全部提交（答对 {correct} / {total}）",quizResetDone:"测验已重置，可重新作答；文章完成状态保留",retakeQuiz:"重新测验",nextSectionBtn:"下一节",breadcrumbQuizCatalog:"目录",quizDirectoryTitle:"测验目录",scoreNone:"暂无",quizDoneTitle:"测验已完成",toggleQuizCatalog:"切换测验目录",quizShort:"测验",noTutorialMatch:"未找到匹配的教程内容",locateCurrentTopic:"定位当前课程在目录中的位置",progressTopicsDone:"完成 {done}/{total}",progressTopicsTooltip:"已完成主题数 / 课程主题总数",progressQuizAverage:"测验均分 {score}%",progressNoQuiz:"暂未测验",progressQuizTooltip:"已作答测验的平均得分",tocTitle:"目录",tocOpen:"打开目录",readingTimeText:"{time} 分钟",keyTakeaways:"核心要点",markComplete:"标记为完成",markedComplete:"已完成",completeQuizTitle:"完成本节测验",quizBtn:"测验",quizTaskTitle:"代码题",quizTaskCode:"起始代码",quizTaskExpected:"期望输出",returnToQuiz:"返回测验",backToTop:"回到顶部",tutorUrl:"学习 / ",tutorialSearchPlaceholder:"搜索主题、函数或方法…",learnSearchPlaceholder:"搜索主题、函数、方法或 API…",searchGroupSection:"正文（{count}）",searchGroupApi:"函数 / 方法 / API（{count}）",searchGroupTopic:"主题（{count}）",searchKindSection:"正文",searchNoResult:"没有找到匹配的内容",searchKindFunction:"函数",searchKindMethod:"方法",searchKindModule:"模块",searchKindKeyword:"关键字",searchKindException:"异常",searchKindCommand:"命令",searchKindApi:"API",tutorialTipsTitle:"学习小贴士",viewArticles:"文章",learnWelcomeTitle:"开始学习",learnResumeLabel:"继续学习",learnResumeContinue:"继续",learnNextStepLabel:"建议文章",learnNextStepRead:"阅读",learnNextStepDone:"所有系列都已完成，可以挑一篇做测验巩固，或重读感兴趣的内容。",learnSeriesStageCount:"{count} 个阶段",learnSeriesProgress:"{done}/{total} 篇已完成",learnSeriesQuizAvg:"测验平均 {score}%",learnSeriesQuizNone:"暂无测验成绩",learnEnterSeries:"进入系列",learnSeriesPending:"内容整理中",tutorialExpandCatalog:"展开教程大纲",tutorialCollapseCatalog:"收起教程大纲",tutorialInteractiveExample:"交互式示例代码",tutorialCodeSnippet:"代码片段",tutorialRunInIDE:"在 IDE 中运行代码",tutorialPrevious:"上一页",tutorialNext:"下一页",engineLocal:"Python {version}",enginePyodide:"Pyodide · Python {version}",runLocalPython:"调用本机解释器 {version} 执行...",processExited:"[INFO] 进程已结束，退出码 {code}，耗时 {duration}ms",replSessionEnded:"[INFO] REPL 会话已结束",replStartFailed:"无法启动本地 REPL: {err}",pipInstalledOk:"[Pip] 已通过 pip 安装 {name}",pipInstallFailed:"[Pip] 安装 {name} 失败（退出码 {code}）",pipError:"[Pip] {err}",pyodideLoading:"[INFO] 尝试加载本地 Pyodide WASM 引擎...",pyodideCdnUnavailable:"Pyodide 引擎加载失败",pyodideInitTimeout:"Pyodide WASM 引擎初始化超时，检查你的网络",pyodideNotInitialized:"Pyodide 未初始化",pyodideImageCaptureFailed:"[ERROR] 图片采集失败：",pyodideBackendPrepareFailed:"[ERROR] 绘图后端准备失败：",pyodideHelpHint:"帮助：使用 help(对象) 查看对象的文档。",missingCjkFontHint:"[提示] 系统里没有找到中文字体，图上的中文会显示成方框",pyodideStopped:"[INFO] 已停止 WASM 引擎执行，Python 会话已重置（变量与已加载的包需重新执行 / 加载）。",pyodideInputCanceled:"[INFO] 已取消输入，本次执行中止。",pyodideInputTooMany:"输入次数超过上限，已自动中止执行。",pyodideReplInputUnsupported:"[INFO] WASM 引擎的交互终端暂不支持 input()，请把代码放入编辑器运行。",runnerBusy:"[INFO] 已有程序在运行，请先停止当前运行再试。",demoModeRunning:"[演示模式] 正在以演示引擎执行（非真实 Python 运行）...",demoExecuted:"[演示模式] 演示引擎执行结束（非真实 Python 运行，结果仅供演示）。",demoUnsupportedWarning:"[演示模式] 警告：代码中有 {count} 处语句无法由演示引擎执行（第 {lines} 行），这些语句运行结果不完整。",replErrorMsg:"[REPL Error] {err}",pyodideInstallingPkg:"[INFO] 正在通过 Pyodide 安装包 '{name}'",pyodideInstalledPkg:"[INFO] 成功安装包 '{name}'",pyodideInstalledVersion:"[INFO] {name} 当前版本 {version}",pyodideInstallFail:"[ERROR] 安装包 '{name}'失败。错误: {err}",pyodideVersionPinned:"[INFO] {name} 使用 Pyodide 锁定版本 {version}，已忽略指定的其他版本。",pyodideInstallNoWheel:"没有可用的安装包：该包可能不是纯 Python 包，或没有 wasm 版本。",pyodideInstallNetwork:"下载失败：请检查网络，或稍后重试。",pyodideInvalidPackage:"无法识别的包名或路径。",pyodideInstallVerifyFail:"安装后自检失败：包没有真正进入当前运行环境。",pyodideHttpPatched:"[INFO] 已启用 Pyodide 网络兼容层（pyodide-http），requests / urllib3 现在可以联网。",demoPkgRegistered:"[演示模式] 包 '{name}' 仅登记记录，未真实安装；代码中 import 该包仍会失败。",demoUnsupportedDetail:"[演示模式] 无法执行：{details}",demoLineReason:"第 {line} 行（{reason}）",demoRuntimeError:"[演示模式] 第 {line} 行执行出错：{err}",demoReplUnsupported:"[演示模式] 无法执行这条语句：{reason}",engineUnavailable:"[ERROR] 没有可用的 Python 引擎：本机未检测到 Python，内置 WASM 引擎加载失败。请检查网络后重试、安装 Python，或在设置中开启演示模式。",engineUnavailableDetail:"（WASM 引擎：{err}）",pkgInstallBusy:"[INFO] 引擎正在执行代码，无法同时安装扩展包，请等运行结束后重试。",pkgInstallNoEngine:"[ERROR] 没有可用的 Python 引擎，无法安装扩展包。请检查网络后重试，或安装本机 Python。",errorSummaryPrefix:"错误摘要：",syntaxError:"语法错误",diagnosticsErrorLabel:"错误",diagnosticsWarningLabel:"警告",lintFullwidthPunct:"代码里不能使用中文标点「{char}」，请改成半角 {ascii}",lintFullwidthPunctNoAscii:"代码里不能使用中文标点「{char}」，请改成等价的半角符号",lintUnmatchedBracket:"右括号「{char}」没有对应的左括号",lintUnclosedBracket:"左括号「{char}」没有闭合",lintUnusedImport:"导入了 {name}，但全文没有用到",lintMixedIndent:"这一行的缩进混用了 Tab 与空格",errorLocation:"（{file} 第 {line} 行）",processFinishedCode:"[INFO] 进程已完成并退出，代码 0 ，完成时间 {duration}ms",invalidFileName:'文件名不能包含 \\ / : * ? " < > | 或 .. 等字符',moveNameConflict:"目标文件夹中已存在同名文件或文件夹",pkgInstallFailedMsg:"安装 {name} 失败，详情见终端输出",replWelcomeDemo:`[演示模式] Python 3.11 演示引擎
Type "help" for more information.`,replWelcomePyodide:`Python (Pyodide WASM Runtime)
Type "help", "copyright", "credits" or "license" for more information.`,replWelcomePyodideVersioned:`Python {version} (Pyodide WASM Runtime)
Type "help", "copyright", "credits" or "license" for more information.`,replWelcomeLocal:'{label} — Type "help", "copyright", "credits" or "license" for more information.',quizCompareTitle:"输出对比",quizExpectedTitle:"期望输出",quizActualTitle:"目前输出",welcomeDialogTitle:"欢迎使用 Python You",welcomeDialogText:`无需安装 Python 即可开始学习与运行代码。

同时，教程板块内置 7 大阶段系统课程与课后测验，方便一键导入编辑器运行。`,enterWorkspace:"进入工作区",startLearning:"转到教程",webEnvBanner:"网页模式：代码与学习进度将保存在本地。",mobileTutorialOnly:"手机端仅支持阅读教程，编辑与运行请使用桌面端浏览器。",detachUnsupportedWeb:"网页端不支持独立窗口。",clearData:"清除本地数据",clearDataSubtitle:"删除工作区、设置、会话与教程进度等所有本地数据，并重置为首次启动状态",clearDataConfirmTitle:"确认清除本地数据",clearDataConfirmMsg:`将删除工作区、配置、会话与教程进度等所有本地数据，并重置为首次启动状态。
此操作无法撤销。`,clearDataConfirm:"确认清除",statusIdle:"就绪",statusDetectingPython:"检测本机 Python 解释器…",statusLoadingPyodide:"加载 Pyodide 引擎…",statusApplyingInterpreter:"正在应用解释器设置…",statusInstallingPkg:"正在安装 {name}…",backendTasksTitle:"后台任务",backendTasksEmpty:"无任务",backendTaskRunning:"进行中",backendTaskDone:"完成",backendTaskFailed:"失败",notificationsEmpty:"暂无通知",notificationSectionTitle:"通知",clearNotifications:"清除通知",otherFilesMatches:"其他文件：{count} 处匹配",jump:"跳转",formatDoc:"格式化文档",formattedDoc:"已格式化文档",formatDocPythonOnly:"格式化仅支持 Python 文件（.py）",pluginSearchPlaceholder:"搜索插件...",pluginScanned:"已扫描到 {count} 个插件",pluginScannedWithSkipped:"已扫描到 {count} 个插件，跳过 {skipped} 个无效插件",pluginScanFailed:"扫描插件失败：{error}",pluginUninstalled:"已移除插件：{name}",pluginRemove:"移除",pluginRemoveTitle:"移除插件",pluginRemoveConfirm:"从列表中移除「{name}」？插件文件夹会保留，可再次扫描添加。",pluginEmptyHint:"暂无已安装的插件，请将插件文件夹放入与 WorkSpace 同级的 plugins/ 目录后点击「扫描插件」",pluginSettings:"插件管理",pluginSettingsSubtitle:"管理已安装的插件，扩展应用功能",pluginPanelSubtitle:"由插件提供的自定义面板",pluginSectionThemes:"主题",pluginSectionSettings:"插件设置",pluginActionScan:"扫描插件",pluginActionOpenFolder:"打开插件目录",pluginActionRemove:"移除",pluginActionDetails:"详情",pluginActionCollapse:"收起",pluginActionReloadOne:"重载",pluginActionReveal:"打开目录",pluginActionRegrant:"重新授权",pluginStatusActive:"运行中",pluginStatusDisabled:"已禁用",pluginStatusError:"有错误",pluginStatusPending:"待启用",pluginPermissionsCount:"{count} 项权限",pluginNoPermissions:"该插件未声明额外权限",pluginEnableTitle:"启用插件",pluginEnableMessage:"「{name}」正在请求以下能力：",pluginEnableConfirm:"启用并授权",pluginEnabledToast:"已启用插件：{name}",pluginDisabledToast:"已禁用插件：{name}",pluginReloadedToast:"已重新加载插件",pluginTrustedWarning:"插件脚本运行在主窗口中，可访问页面与本地能力。请确认只启用你信任的插件。",pluginTrustedWarningTitle:"请确认插件来源",pluginIsolatedNote:"isolated 运行时尚不可用，当前按 trusted 加载。",pluginEmptyPluginList:"没有匹配的插件",pluginFilterAll:"全部",pluginFilterActive:"已激活",pluginFilterInactive:"未激活",pluginFolderUnavailable:"当前没有打开本地工作区，无法定位插件目录",pluginSourceDir:"目录",pluginSettingReset:"恢复默认",pluginDiagnosticMissingId:"清单缺少 id / name",pluginDiagnosticInvalidManifest:"插件清单无效，已跳过",pluginDiagnosticDuplicateId:"id「{id}」重复，已忽略 {folder}",pluginDiagnosticIsolatedFallback:"isolated 运行时尚不可用，本次按 trusted 加载",pluginDiagnosticPermissionAdded:"清单新增权限 {permissions}，插件已停用，需要重新启用并确认",pluginDiagnosticScanName:"插件扫描",pluginDiagnosticScanFailed:"扫描插件失败",pluginDiagnosticCssReadFailed:"样式文件读取失败：{file}",pluginDiagnosticScriptPathInvalid:"脚本路径不合法：{file}",pluginDiagnosticScriptReadFailed:"脚本读取失败：{file}",pluginDiagnosticScriptActivateFailed:"脚本激活失败：{file}",pluginDiagnosticScriptInitFailed:"插件脚本初始化失败",pluginHostNotReady:"插件宿主尚未就绪",pluginHostRunCommand:"执行命令「{name}」",pluginHostPermissionUndeclared:"未声明权限 {permission}，调用已被拒绝",pluginHostPermissionDenied:"插件「{name}」没有 {permission} 权限",pluginActivityShortcut:"快捷键执行「{name}」",pluginActivityNav:"运行导航项「{name}」",pluginActivityToolbar:"运行工具栏按钮「{name}」",pluginActivityStatusBar:"运行状态栏项「{id}」",pluginActivityContextMenu:"运行右键菜单项「{name}」",pluginPerm_ui_toast:"显示通知与确认框",pluginPerm_ui_statusbar:"添加状态栏项",pluginPerm_ui_toolbar:"添加工具栏按钮",pluginPerm_ui_nav:"添加导航项",pluginPerm_ui_commands:"注册命令与快捷键",pluginPerm_ui_contextmenu:"添加右键菜单项",pluginPerm_ui_panel:"注册导航面板",pluginPerm_ui_settings:"注册插件设置",pluginPerm_editor_read:"读取当前编辑器内容",pluginPerm_editor_write:"修改编辑器内容",pluginPerm_workspace_read:"读取工作区文件",pluginPerm_workspace_write:"写入、删除或重命名工作区文件",pluginPerm_theme_apply:"切换主题或设置 CSS 变量",pluginPerm_tutorials_register:"注册教程与测验",pluginPerm_storage:"保存插件私有数据",pluginPerm_python_run:"运行 Python 代码",commandPaletteTitle:"命令面板",commandPalettePlaceholder:"搜索命令…",commandPaletteEmpty:"没有匹配的命令",commandPaletteNavigate:"选择",commandPaletteRun:"执行",commandGroupView:"导航",commandGroupFile:"文件",commandGroupEditor:"编辑器",commandGroupRun:"运行",commandGroupPlugin:"插件",commandReloadPlugins:"重新扫描插件"},Tl={zh:Mr},Kc="zh",Ea=E(Kc),_p=["zh"];function Qc(){return Tl[Ea.value]||Tl[Kc]}function xp(){return Ea.value}function wp(e){_p.includes(e)&&(Ea.value=e,typeof document<"u"&&(document.documentElement.lang=e==="zh"?"zh-CN":e))}function je(e){return Qc()[e]||Mr[e]||e}function tt(e,t){let n=Qc()[e]||Mr[e]||e;for(const[i,o]of Object.entries(t))n=n.split(`{${i}}`).join(String(o));return n}function Ct(){return{t:je,tf:tt,locale:Fd(Ea),setLocale:wp,getLocale:xp}}const Yc=/(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)\s*(kB|MB|GB)/i,Jc=/(\d{1,3})\s*%/,kp=/eta\s+\d+:\d{2}/;function Tp(e){return e?e.includes("━")||e.includes("╸")||Yc.test(e)||kp.test(e)?!0:Jc.test(e)&&e.trim().length<=24:!1}function Ep(e){const t=e.match(Yc);if(t){const i=parseFloat(t[1]),o=parseFloat(t[2]);if(o>0)return Math.max(0,Math.min(100,Math.round(i/o*100)))}const n=e.match(Jc);if(n){const i=parseInt(n[1],10);if(i>=0&&i<=100)return i}return null}const Qe=()=>Math.random().toString(36).substring(2),Ip=/^([A-Za-z_][A-Za-z0-9_.]*)\s*:\s*(.+)$/,Sp=/^([A-Za-z_][A-Za-z0-9_.]*)$/;function Xc(e){const t=e.split(/\r?\n/).map(n=>n.trimEnd());for(let n=t.length-1;n>=0;n--){const i=t[n].match(Ip),o=i?null:t[n].match(Sp);if(!i&&!o)continue;let a="";for(let u=n-1;u>=0;u--){const m=t[u].match(/File "([^"]+)".*line (\d+)/);if(m){const _=m[1].split(/[\\/]/).pop()||m[1];a=tt("errorLocation",{file:_,line:m[2]});break}}return o&&!a?null:`${(i||o)[1]}${i?`：${i[2]}`:""}${a}`}return null}function pa(e,t){const n=Xc(t);e({id:Qe(),type:"error",text:n?`${je("errorSummaryPrefix")}${n}`:t,timestamp:new Date().toLocaleTimeString()}),n&&n!==t&&e({id:Qe(),type:"error",text:t,collapsible:!0,timestamp:new Date().toLocaleTimeString()})}const El=e=>{let t="";const n=()=>{t&&(pa(e,t.replace(/\n$/,"")),t="")},i=/^(Traceback \(most recent call last\):|\s+File ")/,o=d=>{const u=/^(?:>>>|\.\.\.)[ \t]+/.exec(d);return u&&i.test(d.slice(u[0].length))?d.slice(u[0].length):d};return{push:(d,u=!1)=>{const m=o(d);if(!t&&!i.test(m)){e({id:Qe(),type:"stderr",text:u?m:m+`
`,partial:u||void 0,timestamp:new Date().toLocaleTimeString()});return}t+=u?m:m+`
`,!u&&Xc(t)&&n()},flush:n}},Pp="@@PYSTUDIO_IMG@@",Zc=e=>{const t=[];for(const n of e){const i=t[t.length-1],o=(i==null?void 0:i.open)&&i.out.type===n.type&&!i.out.image&&!n.image&&!n.collapsible;if(o&&n.partial){i.text+=n.text;continue}if(o&&!n.partial){i.text+=n.text,i.open=!1;continue}t.push({key:n.id,out:n,text:n.text,open:!!n.partial})}return t},Cp=e=>{const t=[[]];let n=0,i=0,o=0;const a=e.length;for(;o<a;){const d=e[o];if(d==="\x1B"){const u=e[o+1];if(u==="["){let m=o+2;for(;m<a&&!(e.charCodeAt(m)>=64&&e.charCodeAt(m)<=126);)m++;o=m<a?m+1:a}else if(u==="]"){let m=o+2;for(;m<a&&e[m]!=="\x07"&&!(e[m]==="\x1B"&&e[m+1]==="\\");)m++;o=m<a?e[m]==="\x07"?m+1:m+2:a}else o+=2;continue}if(d==="\r"){i=0,o++;continue}if(d==="\b"){i>0&&(t[n].splice(i-1,1),i--),o++;continue}if(d===`
`){t.push([]),n++,i=0,o++;continue}t[n][i]=d,i++,o++}return t.map(d=>d.join("")).join(`
`)},sa=e=>Cp(e.text),Jo=(e={})=>{const t=e.emitPartial!==!1;let n="",i=0;return{push(o,a){const d=n+o,u=[];let m="";if(a){const _=d.split(`
`),k=_.pop()??"";_.forEach((R,M)=>u.push(M===0?R.slice(i):R)),n=k,_.length>0&&(i=0),t&&!n.startsWith(Pp)&&(m=n.slice(i),_.length===0&&(i=n.length))}else{if(n===""){const _=d.split(`
`),k=_.pop()??"";_.forEach((R,M)=>u.push(M===0?R.slice(i):R)),u.push(k.slice(i))}else if(i===0){let _=d;_.endsWith(`
`)&&(_=_.slice(0,-1)),u.push(_)}else u.push(d.slice(i));n="",i=0}return{completeLines:u,partialText:m}}}};class $p{constructor(){Be(this,"store",{})}get length(){return Object.keys(this.store).length}clear(){this.store={}}getItem(t){return Object.prototype.hasOwnProperty.call(this.store,t)?this.store[t]:null}key(t){return Object.keys(this.store)[t]||null}removeItem(t){delete this.store[t]}setItem(t,n){this.store[t]=String(n)}}function qp(){try{if(typeof window<"u"&&window.localStorage){const e="__python_you_storage_test__";return window.localStorage.setItem(e,e),window.localStorage.removeItem(e),window.localStorage}}catch{}return new $p}const Oe=qp(),eu="python_you_installed_packages";function tu(e){return`${eu}:${e}`}const Il=new Set(["sys","os","math","random","time","datetime","json","re","string","collections","functools","itertools","typing","io","pathlib","copy","struct","enum","dataclasses","abc","ast","asyncio","base64","hashlib","unittest","logging","traceback","inspect","threading","queue","subprocess","csv","xml","urllib","http","socket","sqlite3","tempfile","shutil","glob","select","signal","errno","getpass","platform","types","weakref","gc"]),Sl={sklearn:"scikit-learn",bs4:"beautifulsoup4",PIL:"pillow",cv2:"opencv-python",yaml:"pyyaml",requests_mock:"requests-mock"};function Fr(e){if(!e)return[];const t=new Set,n=e.split(`
`);for(const i of n){const o=i.trim();if(!o||o.startsWith("#"))continue;let a=o.match(/^import\s+([a-zA-Z0-9_,\s.]+)/);if(a&&a[1]){const d=a[1].split(",");for(const u of d){const m=u.trim().split(".")[0].split(/\s+as\s+/)[0].trim();if(m&&!Il.has(m)){const _=Sl[m]||m;t.add(_)}}continue}if(a=o.match(/^from\s+([a-zA-Z0-9_.]+)\s+import/),a&&a[1]){const d=a[1].split(".")[0].trim();if(d&&!Il.has(d)){const u=Sl[d]||d;t.add(u)}}}return Array.from(t)}function Rp(e){const t=new Set;function n(i){for(const o of i)o.isFolder&&o.children?n(o.children):!o.isFolder&&o.name.endsWith(".py")&&o.content&&Fr(o.content).forEach(d=>t.add(d))}return n(e),Array.from(t)}function wo(e="native"){try{const t=Oe.getItem(tu(e));if(t){const n=JSON.parse(t);if(Array.isArray(n))return n}if(e==="native"){const n=Oe.getItem(eu);if(n){const i=JSON.parse(n);if(Array.isArray(i))return i}}}catch{}return[]}function Wr(e,t="native"){try{Oe.setItem(tu(t),JSON.stringify(Array.from(new Set(e))))}catch{}}function _r(e,t){const n=Array.from(new Set([...wo(t),e]));return Wr(n,t),n}function Ap(e,t){const n=wo(t).filter(i=>i!==e);return Wr(n,t),n}function Lp(e){const t=new Set,n=i=>{for(const o of i)o.isFolder?o.children&&n(o.children):o.name.endsWith(".py")&&t.add(o.name.slice(0,-3))};return n(e),t}const nu="python_you_recent_packages",zp=20;function uo(){try{const e=Oe.getItem(nu);if(e){const t=JSON.parse(e);if(Array.isArray(t))return t.filter(n=>n&&typeof n.name=="string"&&typeof n.at=="number")}}catch{}return[]}function Pl(e){const t=e.trim().toLowerCase();if(!t)return;const n=uo().filter(i=>i.name!==t);n.unshift({name:t,at:Date.now()});try{Oe.setItem(nu,JSON.stringify(n.slice(0,zp)))}catch{}}function Cl(e,t){const n=Rp(e),i=[];return Array.from(new Set([...n,...i]))}function iu(e){const t=(e||"").trim();if(!t)return[];try{const n=JSON.parse(t),i=Math.max(1,Math.trunc(Number(n.line)||1)),o=Math.max(1,Math.trunc(Number(n.col)||1)),a=Math.max(i,Math.trunc(Number(n.endLine)||i));let d=Math.max(1,Math.trunc(Number(n.endCol)||o+1));return a===i&&d<=o&&(d=o+1),[{line:i,col:o,endLine:a,endCol:d,message:String(n.message||je("syntaxError")),severity:"error",source:"syntax"}]}catch{return[{line:1,col:1,endLine:1,endCol:2,message:t.slice(0,300),severity:"error",source:"syntax"}]}}function Op(e){const t=(e||"").trim();if(!t)return{engine:"none",items:[]};try{const n=JSON.parse(t),i=n.engine==="ruff"?"ruff":"none",o=[];for(const a of Array.isArray(n.items)?n.items:[]){const d=Math.max(1,Math.trunc(Number(a.line)||1)),u=Math.max(1,Math.trunc(Number(a.col)||1)),m=Math.max(d,Math.trunc(Number(a.endLine)||d));let _=Math.max(1,Math.trunc(Number(a.endCol)||u+1));m===d&&_<=u&&(_=u+1);const k=a.severity==="error"?"error":"warning";o.push({line:d,col:u,endLine:m,endCol:_,message:String(a.message||je("syntaxError")),severity:k,source:k==="error"?"syntax":"lint",code:a.code?String(a.code):void 0})}return{engine:i,items:o}}catch{return{engine:"none",items:[]}}}const Yt=Si({byTab:{},jumpSeq:0,jumpTabId:"",jumpLine:1,jumpCol:1,problemsSeq:0}),Dp=q(()=>Object.values(Yt.byTab).filter(e=>e.list.length>0).sort((e,t)=>e.name.localeCompare(t.name))),Ii=q(()=>{let e=0,t=0;for(const n of Object.values(Yt.byTab))for(const i of n.list)i.severity==="error"?e+=1:i.severity==="warning"&&(t+=1);return{errors:e,warnings:t,total:e+t}});function Np(e,t,n,i){if(e){if(!n.length){delete Yt.byTab[e];return}Yt.byTab[e]={tabId:e,name:t,path:i,list:n}}}function Pi(e){if(!e){Yt.byTab={};return}delete Yt.byTab[e]}function Mp(e,t,n){e&&(Yt.jumpTabId=e,Yt.jumpLine=t,Yt.jumpCol=n,Yt.jumpSeq+=1)}function $l(){Yt.problemsSeq+=1}const rn=()=>new Date().toLocaleTimeString(),Fp=(e,t)=>{const n=/\.plot\(|plt\.|pyplot|savefig|\.bar\(|\.scatter\(|\.hist\(/,i=a=>n.test(a)||Fr(a).some(d=>d==="matplotlib"||d==="pylab");if(i(e))return!0;const o=a=>a.some(d=>d.isFolder?!!d.children&&o(d.children):d.name.endsWith(".py")&&i(d.content||""));return o(t)},ql=()=>`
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
`,Rl="@@PYSTUDIO_IMG@@",Al=e=>e.startsWith(Rl)?"data:image/png;base64,"+e.slice(Rl.length):null,Wp=/^[>.\s]+$/;function Up(e){const t=e.trim();return!t||t===">>>"||t==="..."?"":e.replace(/^\s*(>>>|\.\.\.)\s*/,"")}class Bp{constructor(){Be(this,"detected",null);Be(this,"pythonAvailable",!1);Be(this,"pythonVersion","");Be(this,"listenerRegistered",!1);Be(this,"listeners",{run:null,repl:null,pip:null});Be(this,"replStarted",!1);Be(this,"replStderr",null);Be(this,"replStdout",Jo({emitPartial:!1}));Be(this,"runStdout",Jo());Be(this,"runOutput",null);Be(this,"tempWorkspacePath",null);Be(this,"runActive",E(!1));Be(this,"capabilities",{streaming:!0,images:!0,stdin:!0,replStdin:!0,interrupt:"process",valueEcho:"repr"});Be(this,"statusLabel",E(je("engineLabelDefault")));Be(this,"versions",E([]));Be(this,"enabled",!0);Be(this,"onNotice");Be(this,"pipListCache",null)}pushRunStdout(t,n){const i=this.runOutput;if(!i)return;const{completeLines:o,partialText:a}=this.runStdout.push(t,n);for(const d of o){const u=Al(d);i(u?{id:Qe(),type:"stdout",text:"",image:u,timestamp:rn()}:{id:Qe(),type:"stdout",text:d+`
`,timestamp:rn()})}a&&i({id:Qe(),type:"stdout",text:a,partial:!0,timestamp:rn()})}resetReplBuffers(){var t;(t=this.replStderr)==null||t.sink.flush(),this.replStderr=null,this.replStdout=Jo({emitPartial:!1})}get supported(){return ae.available()}shortVersion(t){const n=t.match(/(\d+\.\d+)/);return n?n[1]:t}async detect(){if(this.detected!==null)return{available:this.pythonAvailable,version:this.pythonVersion};try{const t=await ae.detectPython();this.pythonAvailable=!!t.available,this.pythonVersion=t.version||"",this.versions.value=t.versions||[]}catch{this.pythonAvailable=!1}return this.detected=!0,this.statusLabel.value=this.pythonAvailable?tt("engineLocal",{version:this.shortVersion(this.pythonVersion)}):je("engineLabelDefault"),{available:this.pythonAvailable,version:this.pythonVersion}}async applyInterpreter(t){if(this.enabled=t!=="pyodide",t&&t!=="auto")try{await ae.selectPython(t)}catch{}this.detected=null,await this.detect(),t==="pyodide"&&(this.statusLabel.value=je("engineLabelDefault"))}async ensureListener(){this.listenerRegistered||(await ae.onPythonEvent(t=>{const n=this.listeners[t.session];n&&n(t.kind,t.text,t.partial)}),this.listenerRegistered=!0)}async resolveCwd(t,n){var a;if(n)return n;if(this.tempWorkspacePath)return this.tempWorkspacePath;const i=t.map(d=>({path:d.path,content:d.content||"",isFolder:d.isFolder})),o=await ae.materializeWorkspace(i);return this.tempWorkspacePath=o,(a=this.onNotice)==null||a.call(this,tt("tempWorkspaceSaved",{path:o})),o}async runCode(t,n,i,o){if(this.listeners.run)return{success:!1,busy:!0,durationMs:0,failureKind:"interrupted"};const a=performance.now(),d="run";return await this.ensureListener(),i({id:Qe(),type:"system",text:tt("runLocalPython",{version:this.pythonVersion||""}),timestamp:rn()}),new Promise(async u=>{this.runActive.value=!0;const m=El(i);this.runOutput=i,this.runStdout=Jo(),this.listeners[d]=(_,k,R=!1)=>{if(_==="stdout")this.pushRunStdout(k,R);else if(_==="stderr")m.push(k,R);else if(_==="done"){m.flush(),this.listeners[d]=null,this.runActive.value=!1;const M=Math.round(performance.now()-a);i({id:Qe(),type:"system",text:tt("processExited",{code:k,duration:M}),timestamp:rn()}),u({success:k==="0",durationMs:M,failureKind:k==="0"?void 0:"exitCode"})}else _==="error"&&(m.flush(),this.listeners[d]=null,this.runActive.value=!1,pa(i,k),u({success:!1,durationMs:Math.round(performance.now()-a),failureKind:"exception"}))};try{const _=await this.resolveCwd(n,o),k=Fp(t,n)?ql()+`
`:"";await ae.runPython(k+t,_)}catch(_){this.listeners[d]=null,this.runActive.value=!1,i({id:Qe(),type:"error",text:(_==null?void 0:_.message)||String(_),timestamp:rn()}),u({success:!1,durationMs:Math.round(performance.now()-a),failureKind:"exception"})}})}writeRunInput(t){return this.pushRunStdout(t+`
`,!1),ae.runPythonInput(t)}forwardRepl(t,n,i,o=!1){if(t==="stdout"){const{completeLines:a}=this.replStdout.push(n,o);for(const d of a){const u=Al(d);if(u){i({id:Qe(),type:"stdout",text:"",image:u,timestamp:rn()});continue}const m=Up(d);m&&i({id:Qe(),type:"stdout",text:m+`
`,timestamp:rn()})}}else if(t==="stderr"){if(Wp.test(n))return;(!this.replStderr||this.replStderr.onOutput!==i)&&(this.replStderr={sink:El(i),onOutput:i}),this.replStderr.sink.push(n,o)}else t==="done"&&(this.resetReplBuffers(),this.replStarted=!1,this.listeners.repl=null,i({id:Qe(),type:"system",text:je("replSessionEnded"),timestamp:rn()}))}async runREPL(t,n,i){const o="repl";if(await this.ensureListener(),this.listeners[o]=(a,d,u)=>this.forwardRepl(a,d,n,u),!this.replStarted)try{await ae.replStart(i,ql()),this.replStarted=!0}catch(a){this.replStarted=!1,this.listeners[o]=null,n({id:Qe(),type:"error",text:tt("replStartFailed",{err:(a==null?void 0:a.message)||a}),timestamp:rn()});return}try{await ae.replInput(t)}catch(a){n({id:Qe(),type:"error",text:String((a==null?void 0:a.message)||a),timestamp:rn()})}}runPipSession(t,n,i,o,a="install"){return new Promise(u=>{this.listeners.pip=(m,_)=>{if(m==="stdout"||m==="stderr"){if(Tp(_)){o==null||o(Ep(_));return}/Installing collected packages/i.test(_)&&(o==null||o(null)),i({id:Qe(),type:m==="stdout"?"stdout":"stderr",text:_+`
`,timestamp:rn()})}else if(m==="done"){this.listeners.pip=null;const k=_==="0",R=a==="uninstall"?k?tt("pipUninstalledOk",{name:n}):tt("pipUninstallFailed",{name:n,code:_}):k?tt("pipInstalledOk",{name:n}):tt("pipInstallFailed",{name:n,code:_});i({id:Qe(),type:"system",text:R,timestamp:rn()}),this.pipListCache=null,u(k)}},t().catch(m=>{this.listeners.pip=null,i({id:Qe(),type:"error",text:tt("pipError",{err:(m==null?void 0:m.message)||m}),timestamp:rn()}),u(!1)})})}async uninstallPackage(t,n,i){return await this.ensureListener(),this.runPipSession(()=>ae.pipUninstall(t),t,n,i,"uninstall")}async check(t){return iu(await ae.checkPython(t))}async lint(t){return Op(await ae.lintPython(t))}async loadPackage(t,n,i){return await this.ensureListener(),this.runPipSession(()=>ae.pipInstall(t),t,n,i)}async installFromFile(t,n,i,o){return await this.ensureListener(),this.runPipSession(()=>ae.pipInstallFile(t),n,i,o)}async installedPackages(t=!1){if(!t&&this.pipListCache)return this.pipListCache;try{const n=await ae.pipList();return this.pipListCache=new Set(n.map(i=>i.toLowerCase())),this.pipListCache}catch{return null}}async addInterpreter(t){const n=await ae.addInterpreter(t);return this.versions.value.some(i=>i.id===n.id)||(this.versions.value=[...this.versions.value,n]),n}async stop(){try{await ae.stopPython()}catch{}this.resetReplBuffers(),this.replStarted=!1,this.runActive.value=!1}}const ut=new Bp,jp={streaming:!0,images:!0,stdin:!0,replStdin:!0,interrupt:"process",valueEcho:"repr"};class Hp{constructor(){Be(this,"id","native");Be(this,"capabilities",jp);Be(this,"workspaceRootProvider",()=>null)}get runActive(){return ut.runActive.value}get supported(){return ut.supported}async available(){return!ut.supported||!ut.enabled?!1:(await ut.detect()).available}runScript(t,n,i){return ut.runCode(t,n,i,this.workspaceRootProvider())}check(t){return ut.check(t)}lint(t){return ut.lint(t)}runStatement(t,n){return ut.runREPL(t,n,this.workspaceRootProvider())}requestInput(t){t!==null&&ut.writeRunInput(t).catch(()=>{})}loadPackage(t,n,i){return n?ut.loadPackage(t,n,i):Promise.resolve(!1)}uninstall(t,n,i){return n?ut.uninstallPackage(t,n,i).then(o=>o?"done":"failed"):Promise.resolve("failed")}listInstalled(t=!1){return ut.installedPackages(t)}installFromFile(t,n,i,o){return ut.installFromFile(t,n,i,o)}stop(){return ut.supported?ut.stop():Promise.resolve()}}function Ll(e){const t=[],n=i=>{for(const o of i)o.isFolder?o.children&&n(o.children):t.push({path:o.path,content:o.content||""})};return n(e),t}const Gp="python_you_pyodide_base",Wn=()=>new Date().toLocaleTimeString(),Vp={streaming:!0,images:!0,stdin:!0,replStdin:!1,interrupt:"worker-reset",valueEcho:"string"},ka=class ka{constructor(t,n){Be(this,"id","pyodide");Be(this,"capabilities",Vp);Be(this,"worker",null);Be(this,"workerReady",!1);Be(this,"workerLoading",!1);Be(this,"initResolve",null);Be(this,"initTimer",null);Be(this,"lastInitError","");Be(this,"checkResolve",null);Be(this,"lintResolve",null);Be(this,"runtimePythonVersion","");Be(this,"currentOp",null);this.stdinWaiting=t,this.stdinPrompt=n}get ready(){return this.workerReady}get loading(){return this.workerLoading}get lastError(){return this.lastInitError}get pythonVersion(){return this.runtimePythonVersion}available(){return Promise.resolve(this.workerReady)}ensureWorker(){if(this.worker)return this.worker;const t=new Worker(new URL("/Python-You/assets/pyodideWorker-CaXh-jyz.js",import.meta.url),{type:"module"});return t.onmessage=n=>this.handleWorkerMessage(n.data),t.onerror=n=>{const i=n.message||je("pyodideCdnUnavailable"),o=this.currentOp;this.currentOp=null,o&&(pa(o.onOutput,i),o.resolve({success:!1})),this.failInit(i)},this.worker=t,t}terminateWorker(){var t;(t=this.worker)==null||t.terminate(),this.worker=null,this.workerReady=!1,this.workerLoading=!1,this.runtimePythonVersion=""}clearInitTimer(){this.initTimer!==null&&(clearTimeout(this.initTimer),this.initTimer=null)}failInit(t){var n;this.lastInitError=t,this.clearInitTimer(),this.workerLoading=!1,(n=this.initResolve)==null||n.call(this,!1),this.initResolve=null,this.terminateWorker()}handleWorkerMessage(t){var n,i,o,a,d,u;switch(t.type){case"ready":this.workerReady=!0,this.workerLoading=!1,this.runtimePythonVersion=t.pythonVersion||"",this.clearInitTimer(),(n=this.initResolve)==null||n.call(this,!0),this.initResolve=null;break;case"init-error":this.failInit(t.text);break;case"stdout":case"stderr":case"system":(i=this.currentOp)==null||i.onOutput({id:Qe(),type:t.type,text:t.text,partial:t.partial,timestamp:Wn()});break;case"error":this.currentOp&&pa(this.currentOp.onOutput,t.text);break;case"image":(o=this.currentOp)==null||o.onOutput({id:Qe(),type:"stdout",text:"",image:t.dataUrl,timestamp:Wn()});break;case"need-input":{this.stdinWaiting.value=!0,this.stdinPrompt.value=t.prompt||"";break}case"check-result":(a=this.checkResolve)==null||a.call(this,t.result),this.checkResolve=null;break;case"lint-result":(d=this.lintResolve)==null||d.call(this,t.items),this.lintResolve=null;break;case"done":(u=this.currentOp)==null||u.resolve({success:t.success,value:t.value??null}),this.currentOp=null;break}}runInWorker(t,n){return new Promise(i=>{if(!this.worker){i({success:!1});return}if(this.currentOp){i({success:!1});return}this.currentOp={onOutput:n,resolve:i},this.worker.postMessage(t)})}init(t){if(this.workerReady)return Promise.resolve(!0);if(this.workerLoading)return Promise.resolve(!1);this.workerLoading=!0,this.lastInitError="",t==null||t({id:Qe(),type:"system",text:je("pyodideLoading"),timestamp:Wn()});const n=this.ensureWorker();return new Promise(i=>{this.initResolve=i,this.initTimer=setTimeout(()=>this.failInit(je("pyodideInitTimeout")),ka.PYODIDE_TIMEOUT_MS);let o="";try{o=Oe.getItem(Gp)||""}catch{}n.postMessage({type:"init",packageBaseUrl:o})})}syncFileSystem(t){!this.workerReady||!this.worker||this.worker.postMessage({type:"sync-fs",files:Ll(t)})}check(t){if(!this.workerReady||!this.worker)return Promise.resolve([]);if(this.currentOp)return Promise.resolve([]);const n=this.worker;return new Promise(i=>{const o=setTimeout(()=>{this.checkResolve===a&&(this.checkResolve=null),i([])},4e3),a=d=>{clearTimeout(o),i(iu(d))};this.checkResolve=a,n.postMessage({type:"check",code:t})})}lint(t,n){if(!this.workerReady||!this.worker||this.currentOp)return Promise.resolve(null);const i=this.worker;return new Promise(o=>{const a=setTimeout(()=>{this.lintResolve===d&&(this.lintResolve=null),o(null)},4e3),d=u=>{clearTimeout(a),o(u)};this.lintResolve=d,i.postMessage({type:"lint",code:t,unusedImports:n})})}async runScript(t,n,i){const o=performance.now();i({id:Qe(),type:"stdout",text:`
`,timestamp:Wn()});const a=await this.runInWorker({type:"run",code:t,files:Ll(n)},i),d=Math.round(performance.now()-o);return i({id:Qe(),type:"stdout",text:`
`,timestamp:Wn()}),a.success&&i({id:Qe(),type:"system",text:tt("processFinishedCode",{duration:d}),timestamp:Wn()}),{success:a.success,durationMs:d}}async runStatement(t,n){const i=await this.runInWorker({type:"repl",statement:t},n);return i.value&&n({id:Qe(),type:"stdout",text:i.value,timestamp:Wn()}),i.value??void 0}requestInput(t){var n;(n=this.worker)==null||n.postMessage({type:"input",value:t})}async loadPackage(t,n,i){return this.currentOp?(n==null||n({id:Qe(),type:"system",text:je("pkgInstallBusy"),timestamp:Wn()}),!1):(await this.runInWorker({type:"install",pkg:t},n??(()=>{}))).success}uninstall(t,n){return n==null||n({id:Qe(),type:"system",text:tt("pkgUninstalledListOnly",{name:t}),timestamp:Wn()}),Promise.resolve("list-only")}listInstalled(){return Promise.resolve(null)}async stop(){if(this.initResolve){const t=this.initResolve;this.initResolve=null,this.clearInitTimer(),this.workerLoading=!1,this.lastInitError=je("pyodideStopped"),this.terminateWorker(),t(!1);return}if(this.worker&&this.currentOp){const t=this.currentOp;this.currentOp=null,this.terminateWorker(),t.onOutput({id:Qe(),type:"system",text:je("pyodideStopped"),timestamp:Wn()}),t.resolve({success:!1})}}};Be(ka,"PYODIDE_TIMEOUT_MS",15e3);let xr=ka;class xt extends Error{constructor(t){super(t),this.name="DemoUnsupportedError"}}class dt extends Error{constructor(t){super(t),this.name="DemoRuntimeError"}}class Xt{constructor(t){this.value=t}}const Dn=e=>e instanceof Xt,Pt=e=>typeof e=="number"||e instanceof Xt,At=e=>typeof e=="number"?e:e.value,su=(e,t,n)=>Dn(e)||Dn(t)?new Xt(n):n,di=e=>typeof e=="object"&&e!==null&&!Array.isArray(e)&&!(e instanceof Xt),oa=e=>e==null?!1:typeof e=="boolean"?e:Pt(e)?At(e)!==0:typeof e=="string"||Array.isArray(e)?e.length>0:di(e)?Object.keys(e).length>0:!0,Kp=e=>{if(!Number.isFinite(e))return e>0?"inf":e<0?"-inf":"nan";const t=String(e);return Number.isInteger(e)?`${t}.0`:t},_o=e=>`'${e.replace(/\\/g,"\\\\").replace(/'/g,"\\'").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/\t/g,"\\t")}'`,ma=e=>typeof e=="string"?_o(e):Ot(e),Ot=e=>e==null?"None":typeof e=="boolean"?e?"True":"False":typeof e=="number"?String(e):Dn(e)?Kp(e.value):typeof e=="string"?e:Array.isArray(e)?`[${e.map(ma).join(", ")}]`:di(e)?`{${Object.entries(e).map(([n,i])=>`${_o(n)}: ${ma(i)}`).join(", ")}}`:String(e),wr=e=>{if(e instanceof Xt)return e.value;if(Array.isArray(e))return e.map(wr);if(di(e)){const t={};for(const[n,i]of Object.entries(e))t[n]=wr(i);return t}return e},is=(e,t)=>{if(Pt(e)&&Pt(t))return At(e)===At(t);if(Array.isArray(e)&&Array.isArray(t))return e.length===t.length&&e.every((n,i)=>is(n,t[i]));if(di(e)&&di(t)){const n=Object.keys(e);return n.length===Object.keys(t).length&&n.every(i=>Object.prototype.hasOwnProperty.call(t,i)&&is(e[i],t[i]))}return e===t},Qt=(e,t)=>{if(!Pt(e))throw new dt(`${t} 需要数字，实际是 ${Ot(e)}`);return At(e)},si=(e,t)=>{if(typeof e!="string")throw new dt(`${t} 需要字符串，实际是 ${Ot(e)}`);return e},aa=(e,t)=>{if(!Array.isArray(e))throw new dt(`${t} 需要列表，实际是 ${Ot(e)}`);return e},Ci=(e,t)=>{const n=Qt(e,t);if(!Number.isInteger(n))throw new dt(`${t} 需要整数，实际是 ${Ot(e)}`);return n},zl=(e,t)=>{if(Pt(e)&&Pt(t))return su(e,t,At(e)+At(t));if(typeof e=="string"&&typeof t=="string")return e+t;if(Array.isArray(e)&&Array.isArray(t))return[...e,...t];throw new dt(`不支持相加：${Ot(e)} + ${Ot(t)}`)},ou=(e,t)=>{if(Pt(e)&&Pt(t))return su(e,t,At(e)*At(t));if(typeof e=="string"&&Pt(t))return e.repeat(Math.max(0,Math.trunc(At(t))));if(typeof t=="string"&&Pt(e))return t.repeat(Math.max(0,Math.trunc(At(e))));if(Array.isArray(e)&&Pt(t)){const n=[];for(let i=0;i<Math.max(0,Math.trunc(At(t)));i++)n.push(...e);return n}if(Array.isArray(t)&&Pt(e))return ou(t,e);throw new dt(`不支持相乘：${Ot(e)} * ${Ot(t)}`)},Qp=(e,t)=>{const n=Qt(t,"除法");if(n===0)throw new dt("division by zero");return new Xt(Qt(e,"除法")/n)},Yp=(e,t)=>{const n=Qt(t,"整除");if(n===0)throw new dt("integer division or modulo by zero");const i=Math.floor(Qt(e,"整除")/n);return Dn(e)||Dn(t)?new Xt(i):i},Jp=(e,t)=>{const n=Qt(e,"取模"),i=Qt(t,"取模");if(i===0)throw new dt("integer division or modulo by zero");const o=n-Math.floor(n/i)*i;return Dn(e)||Dn(t)?new Xt(o):o},Xp=(e,t)=>{const n=Qt(e,"幂运算"),i=Qt(t,"幂运算"),o=Math.pow(n,i);return Dn(e)||Dn(t)||i<0?new Xt(o):o},Ol=e=>{const t=Qt(e,"一元负号");return Dn(e)?new Xt(-t):-t},Zp=e=>{const t=Qt(e,"一元加号");return Dn(e)?new Xt(t):t},em=(e,t,n)=>{if(Pt(t)&&Pt(n)){const i=At(t),o=At(n);switch(e){case"<":return i<o;case"<=":return i<=o;case">":return i>o;case">=":return i>=o}}if(typeof t=="string"&&typeof n=="string")switch(e){case"<":return t<n;case"<=":return t<=n;case">":return t>n;case">=":return t>=n}throw new dt(`不支持比较：${Ot(t)} ${e} ${Ot(n)}`)},Dl=(e,t)=>{if(typeof e=="string"){if(typeof t!="string")throw new dt("'in <string>' requires string as left operand");return e.includes(t)}if(Array.isArray(e))return e.some(n=>is(n,t));if(di(e)){if(typeof t!="string")throw new xt("字典的 in 只支持字符串键");return Object.prototype.hasOwnProperty.call(e,t)}throw new dt(`不支持 in：${Ot(e)}`)},tm=(e,t)=>{const n=Qt(e,"round"),i=t===void 0?0:Ci(t,"round"),o=Math.pow(10,i),a=n*o,d=Math.floor(a),u=a-d,_=(Math.abs(u-.5)<1e-9?d%2===0?d:d+1:Math.round(a))/o;return i>0?new Xt(_):_},nm=/^(?:\d[\d_]*(?:\.[\d_]*)?|\.\d[\d_]*)(?:[eE][+-]?\d+)?/,im=/^[\p{L}_][\p{L}\p{N}_]*/u,sm=new Set(["**","//","==","!=","<=",">="]),om=new Set(Array.from("+-*/%<>()[]{},.:=")),au=e=>{switch(e){case"n":return`
`;case"t":return"	";case"r":return"\r";case"0":return"\0";case"a":return"\x07";case"b":return"\b";case"f":return"\f";case"v":return"\v";case"\\":return"\\";case"'":return"'";case'"':return'"';default:return"\\"+e}};function ru(e){const t=[];let n=0;for(;n<e.length;){const i=e[n];if(/\s/.test(i)){n++;continue}if((i==="f"||i==="F")&&(e[n+1]==='"'||e[n+1]==="'")){const d=e[n+1];let u=n+2,m="";for(;u<e.length;){if(e[u]==="\\"){m+=e[u]+(e[u+1]??""),u+=2;continue}if(e[u]===d)break;m+=e[u++]}if(u>=e.length)throw new xt("f-string 没有闭合");t.push({kind:"fstring",value:m}),n=u+1;continue}if(i==='"'||i==="'"){const d=e.startsWith(i.repeat(3),n),u=d?i.repeat(3):i;let m=n+u.length,_="";for(;m<e.length&&!(d&&e.startsWith(u,m)||!d&&e[m]===i);){if(e[m]==="\\"){_+=au(e[m+1]??""),m+=2;continue}_+=e[m++]}if(m>=e.length)throw new xt("字符串没有闭合");t.push({kind:"string",value:_}),n=m+u.length;continue}if(/[0-9]/.test(i)||i==="."&&/[0-9]/.test(e[n+1]??"")){const d=nm.exec(e.slice(n));if(!d)throw new xt("无法识别的数字");const u=d[0],m=u.replace(/_/g,"");t.push({kind:"number",value:/[.eE]/.test(m)?new Xt(Number(m)):Number(m)}),n+=u.length;continue}const o=im.exec(e.slice(n));if(o){t.push({kind:"name",value:o[0]}),n+=o[0].length;continue}const a=e.slice(n,n+2);if(sm.has(a)){t.push({kind:"op",value:a}),n+=2;continue}if(om.has(i)){t.push({kind:"op",value:i}),n++;continue}throw new xt(`无法识别的字符 ${i}`)}return t.push({kind:"eof"}),t}function am(e,t){const n=t.trim();if(!n)return Ot(e);let i=n,o=" ",a="";i.length>=2&&"<>^".includes(i[1])?(o=i[0],a=i[1],i=i.slice(2)):i&&"<>^".includes(i[0])&&(a=i[0],i=i.slice(1));const d=/^([+\- ])?(0)?(\d+)?(?:\.(\d+))?([dfeE%gG])?$/.exec(i);if(!d)throw new xt(`不支持的格式说明符 :${t}`);const[,u,m,_,k,R]=d,M=_?parseInt(_,10):0;let v;if(!R||R==="s")v=Ot(e);else if(Pt(e)){const J=At(e);if(R==="d")v=String(Math.trunc(J));else if(R==="f")v=J.toFixed(k?parseInt(k,10):6);else if(R==="%")v=(J*100).toFixed(k?parseInt(k,10):6)+"%";else if(R==="e"||R==="E"){const re=k?parseInt(k,10):6;v=J.toExponential(re),R==="E"&&(v=v.toUpperCase())}else v=String(J)}else throw new dt(`格式说明符 :${t} 只支持数字`);if(u==="+"&&Pt(e)&&At(e)>=0&&(v="+"+v),v.length>=M)return v;const W=M-v.length;if(a==="<")return v+o.repeat(W);if(a==="^"){const J=Math.floor(W/2);return o.repeat(J)+v+o.repeat(W-J)}if(a===">"||!a&&Pt(e)){if(m&&!a){const J=v.startsWith("-")||v.startsWith("+")?v[0]:"";return J+"0".repeat(W)+(J?v.slice(1):v)}return o.repeat(W)+v}return v+o.repeat(W)}const rm=new Set(["lambda","for","if","elif","else","while","def","class","import","from","return","yield","with","as","try","except","finally","raise","assert","del","global","nonlocal","async","await","break","continue","pass"]);class Ur{constructor(t,n,i){Be(this,"pos",0);this.tokens=t,this.scope=n,this.builtins=i}parse(){const t=this.parseOr(),n=this.peek();if(n.kind!=="eof")throw new xt(n.kind==="op"||n.kind==="name"?`不支持的运算符/语法 ${n.value}`:"表达式后还有多余内容");return t}parseFragment(t){return new Ur(ru(t),this.scope,this.builtins).parse()}peek(){return this.tokens[this.pos]}eatOp(t){const n=this.peek();return n.kind==="op"&&n.value===t?(this.pos++,!0):!1}expectOp(t){if(!this.eatOp(t))throw new xt(`缺少 ${t}`)}eatName(t){const n=this.peek();return n.kind==="name"&&n.value===t?(this.pos++,!0):!1}parseOr(){let t=this.parseAnd();for(;this.eatName("or");){const n=this.parseAnd();t=oa(t)?t:n}return t}parseAnd(){let t=this.parseNot();for(;this.eatName("and");){const n=this.parseNot();t=oa(t)?n:t}return t}parseNot(){return this.eatName("not")?!oa(this.parseNot()):this.parseComparison()}parseComparison(){var i;const t=[this.parseAdditive()],n=[];for(;;){const o=this.peek();if(o.kind==="op"&&["==","!=","<","<=",">",">="].includes(o.value)){this.pos++,n.push(o.value),t.push(this.parseAdditive());continue}if(o.kind==="name"&&o.value==="in"){this.pos++,n.push("in"),t.push(this.parseAdditive());continue}if(o.kind==="name"&&o.value==="is"){this.pos++,n.push(this.eatName("not")?"is not":"is"),t.push(this.parseAdditive());continue}if(o.kind==="name"&&o.value==="not"&&((i=this.tokens[this.pos+1])==null?void 0:i.kind)==="name"&&this.tokens[this.pos+1].value==="in"){this.pos+=2,n.push("not in"),t.push(this.parseAdditive());continue}break}if(n.length===0)return t[0];for(let o=0;o<n.length;o++){const a=t[o],d=t[o+1];let u;switch(n[o]){case"==":u=is(a,d);break;case"!=":u=!is(a,d);break;case"<":case"<=":case">":case">=":u=em(n[o],a,d);break;case"in":u=Dl(d,a);break;case"not in":u=!Dl(d,a);break;case"is":case"is not":{const m=Pt(a)&&Pt(d)?At(a)===At(d):a===d;u=n[o]==="is"?m:!m;break}default:u=!1}if(!u)return!1}return!0}parseAdditive(){let t=this.parseMultiplicative();for(;;)if(this.eatOp("+"))t=zl(t,this.parseMultiplicative());else if(this.eatOp("-")){const n=this.parseMultiplicative();t=zl(t,Ol(n))}else return t}parseMultiplicative(){let t=this.parseUnary();for(;;)if(this.eatOp("*"))t=ou(t,this.parseUnary());else if(this.eatOp("/"))t=Qp(t,this.parseUnary());else if(this.eatOp("//"))t=Yp(t,this.parseUnary());else if(this.eatOp("%"))t=Jp(t,this.parseUnary());else return t}parseUnary(){return this.eatOp("-")?Ol(this.parseUnary()):this.eatOp("+")?Zp(this.parseUnary()):this.parsePower()}parsePower(){const t=this.parsePostfix();return this.eatOp("**")?Xp(t,this.parseUnary()):t}parsePostfix(){let t=this.parsePrimary();for(;;){if(this.eatOp(".")){const n=this.peek();if(n.kind!=="name")throw new xt("属性名缺失");this.pos++;const i=this.getAttribute(t,n.value);this.eatOp("(")?t=this.callValue(i,this.parseArgs(")")):t=i;continue}if(this.eatOp("(")){t=this.callValue(t,this.parseArgs(")"));continue}if(this.eatOp("[")){t=this.parseIndex(t);continue}return t}}parsePrimary(){const t=this.peek();if(t.kind==="number"||t.kind==="string")return this.pos++,t.value;if(t.kind==="fstring")return this.pos++,this.evaluateFString(t.value);if(t.kind==="name"){if(this.pos++,t.value==="True")return!0;if(t.value==="False")return!1;if(t.value==="None")return null;if(rm.has(t.value))throw new xt(`暂不支持 ${t.value} 语法`);if(Object.prototype.hasOwnProperty.call(this.scope,t.value))return this.scope[t.value];if(Object.prototype.hasOwnProperty.call(this.builtins,t.value))return this.builtins[t.value];throw new dt(`name '${t.value}' is not defined`)}if(this.eatOp("(")){this.rejectComprehension(")");const n=this.parseOr();if(this.eatOp(","))throw new xt("不支持元组字面量");return this.expectOp(")"),n}if(this.eatOp("["))return this.rejectComprehension("]"),this.parseArgs("]");if(this.eatOp("{"))return this.rejectComprehension("}"),this.parseDict();throw t.kind==="op"?new xt(`不支持的语法 ${t.value}`):new xt("表达式不完整")}rejectComprehension(t){let n=0;for(let i=this.pos;i<this.tokens.length;i++){const o=this.tokens[i];if(o.kind==="op"){if(o.value==="("||o.value==="["||o.value==="{"){n++;continue}if(o.value===")"||o.value==="]"||o.value==="}"){if(n===0)return o.value===t,void 0;n--;continue}continue}if(o.kind==="name"&&n===0&&o.value==="for")throw new xt("推导式 / 生成器表达式暂不支持")}}parseArgs(t){var i;this.rejectComprehension(t);const n=[];if(this.eatOp(t))return n;for(;;){if(this.peek().kind==="name"&&((i=this.tokens[this.pos+1])==null?void 0:i.kind)==="op"&&this.tokens[this.pos+1].value==="=")throw new xt("不支持关键字参数");if(n.push(this.parseOr()),this.eatOp(",")){if(this.eatOp(t))return n;continue}return this.expectOp(t),n}}parseDict(){const t=Object.create(null);if(this.eatOp("}"))return t;for(;;){const n=this.parseOr();if(typeof n!="string")throw new xt("字典键只支持字符串");if(this.expectOp(":"),t[n]=this.parseOr(),this.eatOp(",")){if(this.eatOp("}"))return t;continue}return this.expectOp("}"),t}}parseIndex(t){const n=this.peek(),o=n.kind==="op"&&n.value===":"?void 0:this.parseOr();if(this.eatOp(":")){const a=this.peek(),u=a.kind==="op"&&(a.value==="]"||a.value===":")?void 0:this.parseOr();let m;return this.eatOp(":")&&(m=this.parseOr()),this.expectOp("]"),this.applySlice(t,o,u,m)}return this.expectOp("]"),this.applyIndex(t,o)}applyIndex(t,n){if(Array.isArray(t)||typeof t=="string"){const i=Ci(n,"索引"),o=t.length,a=i<0?o+i:i;if(a<0||a>=o)throw new dt("index out of range");return t[a]}if(di(t)){if(typeof n!="string")throw new xt("字典只支持字符串键索引");if(!Object.prototype.hasOwnProperty.call(t,n))throw new dt(`KeyError: ${_o(n)}`);return t[n]}throw new dt(`不支持索引：${Ot(t)}`)}applySlice(t,n,i,o){if(!Array.isArray(t)&&typeof t!="string")throw new dt(`不支持切片：${Ot(t)}`);if(o!==void 0&&Ci(o,"切片步长")!==1)throw new xt("切片暂不支持非 1 的步长");const a=t.length,d=(_,k)=>{if(_===void 0)return k;const R=Ci(_,"切片下标");return R<0?Math.max(a+R,0):Math.min(R,a)},u=d(n,0),m=d(i,a);return t.slice(u,m)}callValue(t,n){if(typeof t!="function")throw new dt(`${Ot(t)} object is not callable`);return t(...n)}getAttribute(t,n){if(typeof t=="string"){const i=lm(t,n);if(i)return i}else if(Array.isArray(t)){const i=cm(t,n);if(i)return i}else if(di(t)){if(Object.prototype.hasOwnProperty.call(t,n))return t[n];const i=um(t,n);if(i)return i}throw new xt(`不支持访问属性 .${n}`)}evaluateFString(t){let n="",i=0;for(;i<t.length;){const o=t[i];if(o==="{"){if(t[i+1]==="{"){n+="{",i+=2;continue}let a=1,d=i+1,u="";for(;d<t.length;d++){const J=t[d];if(u){if(J==="\\"){d++;continue}J===u&&(u="");continue}if(J==='"'||J==="'"){u=J;continue}if(J==="{")a++;else if(J==="}"&&(a--,a===0))break}if(d>=t.length)throw new xt("f-string 花括号没有闭合");const m=t.slice(i+1,d),_=this.topLevelColon(m);let k=_<0?m:m.slice(0,_);const R=_<0?"":m.slice(_+1);let M="";k.endsWith("!r")?(M="r",k=k.slice(0,-2)):k.endsWith("!s")&&(M="s",k=k.slice(0,-2));const v=this.parseFragment(k),W=M==="r"?ma(v):M==="s"?Ot(v):v;n+=am(W,R),i=d+1;continue}if(o==="}"){if(t[i+1]==="}"){n+="}",i+=2;continue}throw new xt("f-string 出现单独的 }")}if(o==="\\"){n+=au(t[i+1]??""),i+=2;continue}n+=o,i++}return n}topLevelColon(t){let n=0,i="";for(let o=0;o<t.length;o++){const a=t[o];if(i){if(a==="\\"){o++;continue}a===i&&(i="");continue}if(a==='"'||a==="'"){i=a;continue}if(a==="("||a==="["||a==="{")n++;else if(a===")"||a==="]"||a==="}")n--;else if(a===":"&&n===0)return o}return-1}}function lm(e,t){switch(t){case"upper":return()=>e.toUpperCase();case"lower":return()=>e.toLowerCase();case"strip":return()=>e.trim();case"lstrip":return()=>e.replace(/^\s+/,"");case"rstrip":return()=>e.replace(/\s+$/,"");case"capitalize":return()=>e?e[0].toUpperCase()+e.slice(1).toLowerCase():"";case"title":return()=>e.replace(new RegExp("\\p{L}[\\p{L}\\p{N}]*","gu"),n=>n[0].toUpperCase()+n.slice(1).toLowerCase());case"split":return(...n)=>{if(n.length===0){const o=e.trim();return o?o.split(/\s+/):[]}const i=si(n[0],"split");return i===""?[e]:e.split(i)};case"replace":return(...n)=>{const[i,o]=n;return e.split(si(i,"replace")).join(si(o,"replace"))};case"startswith":return(...n)=>e.startsWith(si(n[0],"startswith"));case"endswith":return(...n)=>e.endsWith(si(n[0],"endswith"));case"find":return(...n)=>{const i=si(n[0],"find"),o=n[1]===void 0?0:Ci(n[1],"find");return e.indexOf(i,o)};case"count":return(...n)=>{const i=si(n[0],"count");if(!i)throw new dt("count 的子串不能为空");return e.split(i).length-1};case"join":return(...n)=>aa(n[0],"join").map(i=>si(i,"join")).join(e);default:return null}}function cm(e,t){switch(t){case"append":return(...n)=>{if(n.length!==1)throw new dt("append 需要 1 个参数");return e.push(n[0]),null};case"pop":return(...n)=>{if(e.length===0)throw new dt("pop from empty list");const i=n[0]===void 0?e.length-1:Ci(n[0],"pop"),o=i<0?e.length+i:i;if(o<0||o>=e.length)throw new dt("pop index out of range");return e.splice(o,1)[0]};case"reverse":return()=>(e.reverse(),null);case"sort":return()=>(e.sort((n,i)=>{if(Pt(n)&&Pt(i))return At(n)-At(i);if(typeof n=="string"&&typeof i=="string")return n<i?-1:n>i?1:0;throw new dt("list.sort 只支持全数字或全字符串")}),null);case"count":return(...n)=>e.filter(i=>is(i,n[0])).length;case"index":return(...n)=>{const i=e.findIndex(o=>is(o,n[0]));if(i<0)throw new dt(`${Ot(n[0])} is not in list`);return i};default:return null}}function um(e,t){switch(t){case"get":return(...n)=>{const i=si(n[0],"get");return Object.prototype.hasOwnProperty.call(e,i)?e[i]:n.length>1?n[1]:null};case"keys":return()=>Object.keys(e);case"values":return()=>Object.values(e);case"items":return()=>Object.entries(e);default:return null}}function kr(e){return{print:(...n)=>(e==null||e.write(n.map(Ot).join(" ")),null),input:()=>{throw new xt("input()（演示引擎不支持交互输入）")},help:()=>(e==null||e.write("演示模式不支持 help；请使用真实 Python 引擎。"),null),len:n=>{if(typeof n=="string"||Array.isArray(n))return n.length;if(di(n))return Object.keys(n).length;throw new dt(`object of type ${typeof n} has no len()`)},abs:n=>Math.abs(Qt(n,"abs")),sum:(...n)=>{const i=aa(n[0],"sum");let o=n[1]===void 0?0:Qt(n[1],"sum");for(const a of i)o+=Qt(a,"sum");return o},min:(...n)=>Nl(n,-1),max:(...n)=>Nl(n,1),sorted:(...n)=>{const o=[...typeof n[0]=="string"?Array.from(n[0]):aa(n[0],"sorted")];return o.sort((a,d)=>{if(Pt(a)&&Pt(d))return At(a)-At(d);if(typeof a=="string"&&typeof d=="string")return a<d?-1:a>d?1:0;throw new dt("sorted 只支持全数字或全字符串")}),o},list:n=>typeof n=="string"?Array.from(n):[...aa(n,"list")],dict:()=>({}),int:(n,i)=>{if(typeof n=="boolean")return n?1:0;if(typeof n=="string"){const o=i===void 0?Number(n.trim()):parseInt(n.trim(),Ci(i,"int"));if(!Number.isFinite(o))throw new dt(`invalid literal for int(): ${_o(n)}`);return Math.trunc(o)}return Math.trunc(Qt(n,"int"))},float:n=>{if(typeof n=="boolean")return new Xt(n?1:0);if(typeof n=="string"){const i=Number(n.trim());if(!Number.isFinite(i))throw new dt(`could not convert string to float: ${_o(n)}`);return new Xt(i)}return new Xt(Qt(n,"float"))},str:n=>Ot(n),repr:n=>ma(n),bool:n=>oa(n),round:(n,i)=>tm(n,i),range:(...n)=>{if(n.length===0||n.length>3)throw new dt("range 需要 1 到 3 个参数");const i=n.map(m=>Ci(m,"range")),[o,a,d]=i.length===1?[0,i[0],1]:[i[0],i[1],i[2]??1];if(d===0)throw new dt("range() arg 3 must not be zero");const u=[];if(d>0)for(let m=o;m<a;m+=d)u.push(m);else for(let m=o;m>a;m+=d)u.push(m);return u}}}function Nl(e,t){const n=e.length===1&&Array.isArray(e[0])?e[0]:e;if(n.length===0)throw new dt(`${t>0?"max":"min"}() arg is an empty sequence`);const i=(a,d)=>{if(Pt(a)&&Pt(d))return At(a)-At(d);if(typeof a=="string"&&typeof d=="string")return a<d?-1:a>d?1:0;throw new dt(`${t>0?"max":"min"} 不支持混合类型比较`)};let o=n[0];for(const a of n.slice(1)){const d=i(a,o);(t>0?d>0:d<0)&&(o=a)}return o}class Ml{constructor(t,n=kr()){this.scope=t,this.builtins=n}evaluate(t){const n=t.trim();if(!n)throw new xt("空表达式");return new Ur(ru(n),this.scope,this.builtins).parse()}}const In=()=>new Date().toLocaleTimeString(),dm={streaming:!1,images:!1,stdin:!1,replStdin:!1,interrupt:"none",valueEcho:"string"},Fl=/^(?:import|from|def|class|for|while|if|elif|else|try|except|finally|with|return|yield|break|continue|pass|del|global|nonlocal|assert|lambda|raise|async|await)\b/,Wl=/^([\p{L}_][\p{L}\p{N}_]*)\s*=(?!=)(.*)$/u,pm=3,Ul=()=>({math:{pi:Math.PI,e:Math.E,sqrt:Math.sqrt,sin:Math.sin,cos:Math.cos,floor:Math.floor,ceil:Math.ceil,pow:Math.pow,factorial:e=>{const t=Number(e);let n=1;for(let i=2;i<=t;i++)n*=i;return n},gcd:(e,t)=>{let n=Math.abs(Number(e)),i=Math.abs(Number(t));for(;i!==0;)[n,i]=[i,n%i];return n}},sys:{version:"3.11.0 (Demo Mode)",platform:"browser"},json:{dumps:(e,...t)=>JSON.stringify(wr(e),null,2),loads:e=>JSON.parse(String(e))},random:{randint:(e,t)=>{const n=Math.ceil(Number(e)),i=Math.floor(Number(t));return Math.floor(Math.random()*(i-n+1))+n}}}),ar=(e,t)=>{e({id:Qe(),type:"stdout",text:t,timestamp:In()})};class mm{constructor(){Be(this,"id","demo");Be(this,"capabilities",dm);Be(this,"demoScope",Ul())}available(){return Promise.resolve(!0)}async runScript(t,n,i){const o=performance.now();i({id:Qe(),type:"info",text:je("demoModeRunning"),timestamp:In()});const a=Ul(),d=new Ml(a,kr({write:_=>ar(i,_)})),u=[];for(const[_,k]of t.split(`
`).entries()){const R=k.trim();if(!(!R||R.startsWith("#")))try{const M=Fl.exec(R);if(M)throw new xt(`暂不支持 ${M[0]} 语句`);if(R.endsWith(":"))throw new xt("暂不支持代码块");const v=Wl.exec(R);if(v){a[v[1]]=d.evaluate(v[2]);continue}d.evaluate(R)}catch(M){if(M instanceof xt){u.push({line:_+1,reason:M.message});continue}if(M instanceof dt){const v=Math.round(performance.now()-o);return i({id:Qe(),type:"error",text:tt("demoRuntimeError",{line:_+1,err:M.message}),timestamp:In()}),{success:!1,durationMs:v,failureKind:"exception"}}if(M instanceof Error){const v=Math.round(performance.now()-o);return i({id:Qe(),type:"error",text:tt("demoRuntimeError",{line:_+1,err:M.message}),timestamp:In()}),{success:!1,durationMs:v,failureKind:"exception"}}throw M}}const m=Math.round(performance.now()-o);if(u.length>0){i({id:Qe(),type:"warning",text:tt("demoUnsupportedWarning",{count:u.length,lines:u.map(k=>k.line).join(", ")}),timestamp:In()});const _=u.slice(0,pm).map(k=>tt("demoLineReason",{line:k.line,reason:k.reason})).join("；");return i({id:Qe(),type:"warning",text:tt("demoUnsupportedDetail",{details:_}),timestamp:In()}),{success:!1,durationMs:m,failureKind:"unsupportedSyntax"}}return i({id:Qe(),type:"system",text:je("demoExecuted"),timestamp:In()}),{success:!0,durationMs:m}}async runStatement(t,n){const i=t.trim();if(!i)return;const o=new Ml(this.demoScope,kr({write:a=>ar(n,a)}));try{const a=Fl.exec(i);if(a)throw new xt(`暂不支持 ${a[0]} 语句`);if(i.endsWith(":"))throw new xt("交互终端不支持代码块");const d=Wl.exec(i);if(d){const m=o.evaluate(d[2]);return this.demoScope[d[1]]=m,m}const u=o.evaluate(i);return u!=null&&ar(n,Ot(u)),u}catch(a){if(a instanceof xt){n({id:Qe(),type:"error",text:tt("demoReplUnsupported",{reason:a.message}),timestamp:In()});return}if(a instanceof dt){n({id:Qe(),type:"error",text:tt("replErrorMsg",{err:a.message}),timestamp:In()});return}if(a instanceof Error){n({id:Qe(),type:"error",text:tt("replErrorMsg",{err:a.message}),timestamp:In()});return}throw a}}loadPackage(t,n){return n==null||n({id:Qe(),type:"system",text:tt("demoPkgRegistered",{name:t}),timestamp:In()}),Promise.resolve(!0)}uninstall(t,n){return n==null||n({id:Qe(),type:"system",text:tt("pkgUninstalledListOnly",{name:t}),timestamp:In()}),Promise.resolve("list-only")}listInstalled(){return Promise.resolve(new Set(wo("demo").map(t=>t.toLowerCase())))}stop(){return Promise.resolve()}}const Un=E(null);let po=null;function fm(e,t=!0){return Un.value={packages:e,canInstall:t},new Promise(n=>{po=n})}function ao(e){Un.value=null,po==null||po(e),po=null}const jn=E([]),Pn=(e,t)=>{const n=jn.value.find(i=>i.id===e);n?(n.status="running",n.label=t,n.settledAt=void 0):jn.value.push({id:e,label:t,status:"running",progress:null})},go=(e,t)=>{const n=jn.value.find(i=>i.id===e);n&&(t.label!==void 0&&(n.label=t.label),t.progress!==void 0&&(n.progress=t.progress))},Jt=(e,t="done")=>{const n=jn.value.find(i=>i.id===e);n&&(n.status=t,n.settledAt=Date.now())},hm=e=>{const t=Date.now(),n=jn.value.filter(i=>i.status==="running"?!0:t-(i.settledAt??0)<e);n.length!==jn.value.length&&(jn.value=n)},Bl={"，":",","。":".","；":";","：":":","！":"!","？":"?","（":"(","）":")","【":"[","】":"]","《":"<","》":">","〈":"<","〉":">","“":'"',"”":'"',"‘":"'","’":"'","、":",","…":"...","·":""},gm={")":"(","]":"[","}":"{"},jl=200;function vm(e){const t=[],n=e.length;let i=0;for(;i<n;){const o=e[i];if(o==="#"){const m=i;for(;i<n&&e[i]!==`
`;)i+=1;t.push({from:m,to:i});continue}if(o!=='"'&&o!=="'"){i+=1;continue}const a=i,d=e.startsWith(o+o+o,i)?o+o+o:o,u=d.length===3;for(i+=d.length;i<n;){if(e[i]==="\\"){i+=2;continue}if(e.startsWith(d,i)){i+=d.length;break}if(!u&&e[i]===`
`)break;i+=1}t.push({from:a,to:Math.min(i,n)})}return t}const ym=e=>{const t=[0];for(let n=0;n<e.length;n+=1)e[n]===`
`&&t.push(n+1);return t},bm=(e,t)=>{let n=0,i=e.length-1;for(;n<i;){const o=n+i+1>>1;e[o]<=t?n=o:i=o-1}return{line:n+1,col:t-e[n]+1}},lu=(e,t)=>{let n=0,i=e.length-1;for(;n<=i;){const o=n+i>>1;if(t<e[o].from)i=o-1;else if(t>=e[o].to)n=o+1;else return!0}return!1},vo=(e,t,n,i,o,a)=>{const{line:d,col:u}=bm(e,t);return{line:d,col:u,endLine:d,endCol:u+Math.max(1,n),message:a,severity:i,source:"lint",code:o}},_m=e=>e.replace(/[()]/g,"").split(",").map(t=>t.trim()).filter(Boolean).map(t=>{const n=/\bas\s+([A-Za-z_]\w*)\s*$/.exec(t);return n?n[1]:t}),xm=/^[ \t]*(?:import[ \t]+(.+)|from[ \t]+([\w.]+)[ \t]+import[ \t]+(.+?))[ \t]*$/,wm=(e,t,n)=>{const i=[];for(let o=0;o<t.length;o+=1){const a=t[o],d=o+1<t.length?t[o+1]-1:e.length,u=e.slice(a,d).replace(/\r$/,"");if(!/^\s*(import|from)\b/.test(u)||/noqa/i.test(u))continue;const m=xm.exec(u);if(!m||m[2]==="__future__")continue;const _=m[1]??m[3]??"";if(!(!_||_.includes("*")))for(const k of _m(_)){const R=m[1]?k.split(".")[0]:k;if(!/^[A-Za-z_]\w*$/.test(R))continue;const M=new RegExp(`\\b${R}\\b`,"g");let v,W=!1;for(;(v=M.exec(e))!==null;)if(!(v.index>=a&&v.index<d)&&!lu(n,v.index)){W=!0;break}W||i.push(vo(t,a+u.length-u.trimStart().length,R.length,"warning","unused-import",tt("lintUnusedImport",{name:R})))}}return i},km=(e,t,n)=>{var o;const i=[];for(let a=0;a<t.length;a+=1){const d=t[a],u=a+1<t.length?t[a+1]-1:e.length,m=e.slice(d,u).replace(/\r$/,""),_=(o=/^[ \t]+/.exec(m))==null?void 0:o[0];!_||!_.includes("	")||!_.includes(" ")||lu(n,d)||i.push(vo(t,d,_.length,"warning","mixed-indent",je("lintMixedIndent")))}return i};function Tm(e,t={}){if(!e)return[];const n=ym(e),i=vm(e),o=[],a=[];let d=0;for(let u=0;u<e.length;u+=1){for(;d<i.length&&i[d].to<=u;)d+=1;if(d<i.length&&i[d].from<=u){u=i[d].to-1;continue}const m=e[u];if(m==="("||m==="["||m==="{"){a.push({ch:m,pos:u});continue}if(m===")"||m==="]"||m==="}"){const _=a.pop();(!_||_.ch!==gm[m])&&o.push(vo(n,u,1,"error","unmatched-bracket",tt("lintUnmatchedBracket",{char:m})));continue}if(m in Bl){const _=Bl[m],k=_?tt("lintFullwidthPunct",{char:m,ascii:_}):tt("lintFullwidthPunctNoAscii",{char:m});o.push(vo(n,u,1,"warning","fullwidth-punct",k))}}for(const u of a)o.push(vo(n,u.pos,1,"error","unclosed-bracket",tt("lintUnclosedBracket",{char:u.ch})));return t.unusedImports&&o.push(...wm(e,n,i)),o.push(...km(e,n,i)),Tr(o)}const Tr=e=>{const t=[...e].sort((n,i)=>n.line!==i.line?n.line-i.line:n.col!==i.col?n.col-i.col:n.severity===i.severity?0:n.severity==="error"?-1:1);return t.length>jl?t.slice(0,jl):t};function rr(e,t){if(t.length===0)return Tr(e);const n=new Set;for(const i of e){n.add(i.line);for(let o=i.line+1;o<=i.endLine;o+=1)n.add(o)}return Tr([...e,...t.filter(i=>!n.has(i.line))])}const Ui=()=>new Date().toLocaleTimeString();class Em{constructor(t,n,i){Be(this,"stdinWaiting",E(!1));Be(this,"stdinPrompt",E(""));Be(this,"isRunning",E(!1));Be(this,"awaitingInput",q(()=>this.stdinWaiting.value||this.native.runActive));Be(this,"stopRequested",!1);Be(this,"capabilities");Be(this,"workspaceRoot",null);Be(this,"pyodideVersion",E(""));Be(this,"onEngineLoading");Be(this,"analysisQueue",Promise.resolve());this.native=t,this.pyodide=n,this.demo=i,this.capabilities=E(i.capabilities)}async pick(t=!1){return t?this.demo:await this.native.available()?this.native:this.pyodide.ready?this.pyodide:null}async resolveBackend(t,n){if(t)return this.demo;const i=await this.pick(!1);return i||(this.pyodide.loading?await this.waitForPyodide():await this.initPyodide(n),this.pick(!1))}reportUnavailable(t,n){if(!t)return;const i=this.pyodide.lastError?tt("engineUnavailableDetail",{err:this.pyodide.lastError}):"";t({id:Qe(),type:"error",text:n+i,timestamp:Ui()})}analyze(t,n="syntax"){const i=()=>this.analyzeNow(t,n),o=this.analysisQueue.then(i,i);return this.analysisQueue=o.then(()=>{},()=>{}),o}async analyzeNow(t,n){if(this.isRunning.value||this.awaitingInput.value)return null;const i=()=>Tm(t,{unusedImports:n==="full"});try{if(await this.native.available())try{if(n==="full"){const o=await this.native.lint(t);if(o.engine==="ruff")return rr(o.items,i())}return rr(await this.native.check(t),i())}catch(o){console.warn("[diagnostics] 本机静态检查失败，尝试 Pyodide",o)}else if(n==="full"&&this.native.supported)try{const o=await this.native.lint(t);if(o.engine==="ruff")return rr(o.items,i())}catch{}if(!this.pyodide.ready){if(this.pyodide.loading){if(!await this.waitForPyodide())return i()}else if(!await this.initPyodide()&&!await this.waitForPyodide())return i()}if(this.isRunning.value||this.awaitingInput.value)return null;if(this.pyodide.ready){const o=await this.pyodide.lint(t,n==="full");if(o)return o}}catch(o){console.warn("[diagnostics] 分析失败",o)}return i()}async waitForPyodide(t=2e4){const n=Date.now();for(;!this.pyodide.ready&&this.pyodide.loading&&Date.now()-n<t;)await new Promise(i=>setTimeout(i,200));return this.pyodide.ready}async runCode(t,n,i,o=!1){if(this.isRunning.value)return i({id:Qe(),type:"system",text:je("runnerBusy"),timestamp:Ui()}),{success:!1,busy:!0,durationMs:0,failureKind:"interrupted"};this.stopRequested=!1,this.isRunning.value=!0;try{o||await this.ensureImports(t,n,i);const a=await this.resolveBackend(o,i);if(!a)return this.reportUnavailable(i,je("engineUnavailable")),{success:!1,durationMs:0,failureKind:"engineUnavailable"};this.capabilities.value=a.capabilities;const d=await a.runScript(t,n,i);return!d.success&&(this.stopRequested||this.stdinWaiting.value)?d.failureKind="canceled":!d.success&&!d.failureKind&&(d.failureKind="exception"),d}finally{this.isRunning.value=!1}}async runREPL(t,n,i=!1,o){if(this.isRunning.value){n({id:Qe(),type:"system",text:je("runnerBusy"),timestamp:Ui()});return}(o==null?void 0:o.echo)!==!1&&n({id:Qe(),type:"input",text:`>>> ${t}`,timestamp:Ui()}),this.isRunning.value=!0;try{const a=await this.resolveBackend(i,n);if(!a){this.reportUnavailable(n,je("engineUnavailable"));return}return this.capabilities.value=a.capabilities,await a.runStatement(t,n)}finally{this.isRunning.value=!1}}warmUpPyodide(){this.pyodide.ready||this.pyodide.loading||this.native.available().then(t=>{t||this.initPyodide()})}async initPyodide(t){var n,i;(n=this.onEngineLoading)==null||n.call(this,!0);try{const o=await this.pyodide.init(t);return o&&(this.capabilities.value=this.pyodide.capabilities,this.pyodideVersion.value=this.pyodide.pythonVersion),o}finally{(i=this.onEngineLoading)==null||i.call(this,!1)}}syncFileSystem(t){this.pyodide.syncFileSystem(t)}submitRunInput(t){var n,i,o,a;this.stdinWaiting.value?(this.stdinWaiting.value=!1,this.stdinPrompt.value="",(i=(n=this.pyodide).requestInput)==null||i.call(n,t)):t!==null&&((a=(o=this.native).requestInput)==null||a.call(o,t))}async stop(){this.stopRequested=!0,this.stdinWaiting.value=!1,this.stdinPrompt.value="",await this.native.stop(),await this.pyodide.stop(),this.pyodideVersion.value=""}async loadPackage(t,n,i,o=!1){if(o)return this.demo.loadPackage(t,n);if(await this.native.available())return this.native.loadPackage(t,n,i);const a=await this.resolveBackend(!1,n);return!a||a.id!=="pyodide"?(n==null||n({id:Qe(),type:"error",text:je("pkgInstallNoEngine"),timestamp:Ui()}),!1):this.pyodide.loadPackage(t,n,i)}async packageStorageEngine(){return await this.native.available()?"native":"pyodide"}async installPackageFile(t,n,i,o){return await this.native.available()?this.native.installFromFile(t,n,i,o):(i({id:Qe(),type:"system",text:je("importPkgUnsupported"),timestamp:Ui()}),!1)}async scanInstalledPackages(){return await this.native.available()?this.native.listInstalled(!0):null}async uninstallPackage(t,n,i){return await this.native.available()?this.native.uninstall(t,n,i):(n({id:Qe(),type:"system",text:tt("pkgUninstalledListOnly",{name:t}),timestamp:Ui()}),"list-only")}async ensureImports(t,n,i){const o=Fr(t);if(o.length===0)return;const a=Lp(n),d=o.filter(R=>!a.has(R));if(d.length===0)return;const u=await this.installedPackages();if(!u)return;const m=d.filter(R=>!u.has(R.toLowerCase()));if(m.length===0)return;const _=await this.packageStorageEngine();if(await fm(m,!0)){Pn("run-deps",tt("statusInstallingPkg",{name:m.join(", ")}));try{for(const R of m)await this.loadPackage(R,i)&&_!=="native"&&_r(R.trim().toLowerCase(),_)}finally{Jt("run-deps")}}}async installedPackages(){if(await this.native.available())return this.native.listInstalled(!1);const t=await this.packageStorageEngine();return new Set(wo(t).map(n=>n.toLowerCase()))}}const Im=E(!1),Sm=E(""),cu=new Hp,Pm=new xr(Im,Sm),Cm=new mm,nt=new Em(cu,Pm,Cm);cu.workspaceRootProvider=()=>nt.workspaceRoot;let Br=0;const uu=()=>{Br++};document.addEventListener("pointerdown",uu,!0);document.addEventListener("keydown",uu,!0);const ts=e=>{e.__inlineEditSeqAtMount=Br,e.focus(),e instanceof HTMLInputElement&&e.select()},Ia=e=>e.__inlineEditSeqAtMount===Br,Er={mounted:e=>{ts(e),document.activeElement!==e&&setTimeout(()=>{document.activeElement!==e&&Ia(e)&&ts(e)},0)}},$m=["data-fs-item-id","open"],qm={slot:"leading",class:"material-symbols-rounded-fill node-leading-icon"},Rm=["title"],Am=["data-fs-item-id"],Lm=["title"],zm=ft({__name:"FileTreeNode",props:{item:{},activeFileId:{},editingItemId:{},dropTargetId:{},draggingItemId:{}},emits:["select-file","toggle-folder","start-create-file","start-create-folder","start-rename","confirm-rename","cancel-inline","delete-item","contextmenu-item"],setup(e,{emit:t}){const n=e,i=t,o=E(n.item.name);ze(()=>n.item.name,M=>{o.value=M}),ze(()=>n.editingItemId,M=>{M===n.item.id&&(o.value=n.item.name)});const a=(M,v)=>{const W=M.toLowerCase();return W.endsWith(".py")||W.endsWith(".js")||W.endsWith(".ts")||W.endsWith(".json")||W.endsWith(".html")||W.endsWith(".css")?"code_blocks":"text_snippet"},d=()=>{n.editingItemId!==n.item.id&&(n.item.isFolder?i("toggle-folder",n.item):i("select-file",n.item))},u=()=>{n.editingItemId!==n.item.id&&n.item.isOpen!==!0&&i("toggle-folder",n.item)},m=()=>{n.editingItemId!==n.item.id&&n.item.isOpen!==!1&&i("toggle-folder",n.item)},_=()=>{const M=o.value.trim();M&&M!==n.item.name?i("confirm-rename",n.item,M):i("cancel-inline")},k=M=>{const v=M.target;if(Ia(v)){ts(v);return}_()},R=()=>{o.value=n.item.name,i("cancel-inline")};return(M,v)=>e.item.isFolder?(h(),g("m3e-expandable-list-item",{key:0,class:De(["tree-item tree-folder-item",{"is-drop-target":e.dropTargetId===e.item.id,"is-fs-dragging":e.draggingItemId===e.item.id}]),"data-fs-item-id":e.item.id,open:e.item.isOpen,tabindex:"0",onOpening:u,onClosing:m,onContextmenu:v[4]||(v[4]=rt(W=>i("contextmenu-item",W,e.item),["prevent","stop"]))},[s("span",qm,p(e.item.isOpen?"folder_open":"folder"),1),e.editingItemId===e.item.id?Lt((h(),g("input",{key:0,"onUpdate:modelValue":v[0]||(v[0]=W=>o.value=W),type:"text",class:"node-inline-input",onKeyup:[_n(_,["enter"]),_n(R,["esc"])],onBlur:k,onClick:v[1]||(v[1]=rt(()=>{},["stop"])),onMousedown:v[2]||(v[2]=rt(()=>{},["stop"])),onKeydown:v[3]||(v[3]=rt(()=>{},["stop"]))},null,544)),[[l(Er)],[xn,o.value]]):(h(),g("span",{key:1,class:"node-name",title:e.item.path},p(e.item.name),9,Rm))],42,$m)):(h(),g("m3e-list-action",{key:1,class:De(["tree-item tree-file-item",{"is-active":e.activeFileId===e.item.id,"is-fs-dragging":e.draggingItemId===e.item.id}]),"data-fs-item-id":e.item.id,tabindex:"0",onClick:d,onContextmenu:v[9]||(v[9]=rt(W=>i("contextmenu-item",W,e.item),["prevent","stop"]))},[s("span",{slot:"leading",class:De(["node-leading-icon",e.activeFileId===e.item.id?"material-symbols-rounded-fill":"material-symbols-rounded"])},p(a(e.item.name)),3),e.editingItemId===e.item.id?Lt((h(),g("input",{key:0,"onUpdate:modelValue":v[5]||(v[5]=W=>o.value=W),type:"text",class:"node-inline-input",onKeyup:[_n(_,["enter"]),_n(R,["esc"])],onBlur:k,onClick:v[6]||(v[6]=rt(()=>{},["stop"])),onMousedown:v[7]||(v[7]=rt(()=>{},["stop"])),onKeydown:v[8]||(v[8]=rt(()=>{},["stop"]))},null,544)),[[l(Er)],[xn,o.value]]):(h(),g("span",{key:1,class:"node-name",title:e.item.path},p(e.item.name),9,Lm))],42,Am))}}),Om=mt(zm,[["__scopeId","data-v-e37c2fef"]]);function du(e,t){const n=()=>{const o=e.value;o&&o.style.setProperty(t,`${Math.max(0,o.offsetWidth-o.clientWidth)}px`)};let i=null;Zt(()=>{n();const o=e.value;o&&(i=new ResizeObserver(n),i.observe(o)),window.addEventListener("resize",n)}),un(()=>{i==null||i.disconnect(),i=null,window.removeEventListener("resize",n)})}const Dm={class:"attached-file-tree"},Nm={class:"tree-content"},Mm={class:"tree-header-item"},Fm={slot:"overline",class:"tree-root-overline"},Wm={class:"tree-root-name"},Um=["title"],Bm={class:"search-box"},jm={class:"tree-action-list"},Hm=["onMouseenter","onFocusin"],Gm={key:0,class:"tree-inline-create"},Vm=["placeholder","onKeyup"],Km={key:0,class:"empty-tree-state"},Qm={class:"material-symbols-rounded"},Ym={class:"fs-drag-ghost-name"},Xo=32,Hl=12,Jm=ft({__name:"FileTree",props:{workspaceItems:{},activeFileId:{},workspaceRoot:{}},emits:["select-file","toggle-folder","create-file","create-folder","rename-item","delete-item","move-item","refresh-workspace","contextmenu-filetree","show-toast","prefetch-file"],setup(e,{expose:t,emit:n}){const i=e,o=n,{t:a}=Ct(),d=E(""),u=E(null);du(u,"--tree-scrollbar-width");const m=Si({active:!1,item:null,x:0,y:0,overRoot:!1}),_=E(null),k=E(null),R=E(!1);let M=null,v=null;const W=q(()=>{const A=new Map,S=F=>{for(const b of F)A.set(b.id,b),b.children&&S(b.children)};return S(i.workspaceItems),A}),J=(A,S)=>A.children?A.children.some(F=>F.id===S||J(F,S)):!1,re=()=>{window.removeEventListener("pointermove",N),window.removeEventListener("pointerup",K),window.removeEventListener("pointercancel",be)},O=()=>{M=null,re(),document.body.classList.remove("is-fs-dragging"),m.active=!1,m.item=null,m.x=0,m.y=0,m.overRoot=!1,_.value=null,k.value=null},C=(A,S)=>{m.x=A,m.y=S;const F=m.item,b=u.value;if(!F||!b){_.value=null,k.value=null,m.overRoot=!1;return}const y=document.elementFromPoint(A,S);if(!y||!b.contains(y)){_.value=null,k.value=null,m.overRoot=!1;return}const B=y.closest("[data-fs-item-id]");if(B){const we=W.value.get(B.dataset.fsItemId||"")||null,Fe=!!we&&we.isFolder&&we.id!==F.id&&F.parentId!==we.id&&!(F.isFolder&&J(F,we.id));if(_.value=Fe?we.id:null,m.overRoot=!1,Fe){const Je=b.getBoundingClientRect(),Ke=B.getBoundingClientRect();k.value={left:Ke.left-Je.left+b.scrollLeft+24,top:Ke.top-Je.top+b.scrollTop+32,width:Math.max(0,Ke.width-24-12)}}else k.value=null;return}_.value=null,k.value=null,m.overRoot=F.parentId!==null},N=A=>{if(M){if(!M.dragging){if(Math.hypot(A.clientX-M.startX,A.clientY-M.startY)<M.threshold)return;const S=W.value.get(M.itemId);if(!S){O();return}M.dragging=!0,m.active=!0,m.item=S,document.body.classList.add("is-fs-dragging")}A.preventDefault(),C(A.clientX,A.clientY)}},K=()=>{const A=M,S=m.item,F=_.value,b=m.overRoot,y=!!(A!=null&&A.dragging),B=y&&!!(F||b);O(),!(!y||!S)&&B&&(R.value=!0,v&&clearTimeout(v),v=setTimeout(()=>{R.value=!1,v=null},0),F?o("move-item",S,F):b&&o("move-item",S,null))},be=()=>O(),Ie=A=>{A.key==="Escape"&&M&&(A.preventDefault(),O())},qe=A=>{if(A.button!==0)return;const S=A.target;if(!S||S.closest(".node-actions, input, button, .node-inline-input")||A.pointerType!=="mouse"&&!S.closest(".node-leading-icon"))return;const F=S.closest("[data-fs-item-id]"),b=(F==null?void 0:F.dataset.fsItemId)||"";!b||!W.value.has(b)||(M={itemId:b,startX:A.clientX,startY:A.clientY,dragging:!1,threshold:A.pointerType==="mouse"?5:12},window.addEventListener("pointermove",N),window.addEventListener("pointerup",K),window.addEventListener("pointercancel",be))},Se=A=>{R.value&&(A.preventDefault(),A.stopPropagation(),R.value=!1)},he=A=>{A.isFolder||o("prefetch-file",A)},X=q(()=>{if(!i.workspaceRoot)return null;const A=i.workspaceRoot.split(/[\\/]/).filter(Boolean);return A[A.length-1]||i.workspaceRoot}),L=E(null),U=E(null),se=E(""),fe=A=>{const S=F=>{for(const b of F){if(b.id===A&&b.isFolder)return b.isOpen||o("toggle-folder",b),!0;if(b.children&&S(b.children))return!0}return!1};S(i.workspaceItems)},_e=(A=null)=>{U.value=null,L.value={parentId:A,isFolder:!1},se.value="",A&&fe(A)},Re=(A=null)=>{U.value=null,L.value={parentId:A,isFolder:!0},se.value="",A&&fe(A)},ie=A=>{L.value=null,U.value=A.id},j=/[/\\:*?"<>|]/,Y=A=>[...A].some(S=>S.charCodeAt(0)<32),de=A=>{const S=A.trim();return S!==""&&S!=="."&&S!==".."&&!S.includes("..")&&!Y(S)&&!j.test(S)},D=(A,S,F)=>{let b=S.trim();if(!b){ce();return}if(!F&&!b.includes(".")&&(b+=".py"),!de(b)){o("show-toast",a("invalidFileName"));return}o(F?"create-folder":"create-file",A,b),ce()},ee=A=>{const S=A.target;if(Ia(S)){ts(S);return}L.value&&D(L.value.parentId,se.value,L.value.isFolder)},le=()=>{se.value="",ce()},He=(A,S)=>{const F=S.trim();if(F===A.name){U.value=null;return}if(!F){U.value=null;return}if(!de(F)){o("show-toast",a("invalidFileName"));return}o("rename-item",A,F),U.value=null},ce=()=>{L.value=null,U.value=null,se.value=""},ue=A=>{if(!L.value)return;const S=A.target;if(S!=null&&S.closest(".tree-inline-create"))return;const F=document.activeElement;F instanceof HTMLInputElement&&F.classList.contains("node-inline-input")?(F.blur(),setTimeout(()=>{L.value&&ce()},0)):ce()};Zt(()=>{document.addEventListener("pointerdown",ue,!0),window.addEventListener("keydown",Ie),ct(),window.addEventListener("resize",ct)}),un(()=>{document.removeEventListener("pointerdown",ue,!0),window.removeEventListener("keydown",Ie),window.removeEventListener("resize",ct),O(),v&&clearTimeout(v),document.body.classList.remove("is-fs-dragging")}),t({startRename:ie,startCreateFile:_e,startCreateFolder:Re});const ve=q(()=>{if(!d.value.trim())return i.workspaceItems;const A=d.value.toLowerCase().trim(),S=F=>F.reduce((b,y)=>{if(y.isFolder&&y.children){const B=S(y.children);(B.length>0||y.name.toLowerCase().includes(A))&&b.push({...y,isOpen:!0,children:B})}else y.name.toLowerCase().includes(A)&&b.push(y);return b},[]);return S(i.workspaceItems)}),xe=q(()=>{const A=[];L.value&&L.value.parentId===null&&A.push({kind:"create",key:"create:root",parentId:null,depth:0,isFolder:L.value.isFolder});const S=(F,b)=>{for(const y of F)A.push({kind:"item",key:y.id,item:y,depth:b}),L.value&&L.value.parentId===y.id&&A.push({kind:"create",key:`create:${y.id}`,parentId:y.id,depth:b+1,isFolder:L.value.isFolder}),y.isFolder&&y.isOpen&&y.children&&S(y.children,b+1)};return S(ve.value,0),A}),Pe=E(0),Ue=E(0);let Ge=0;function ct(){var A;Ue.value=((A=u.value)==null?void 0:A.clientHeight)||0}const Tt=()=>{const A=u.value;A&&(Ge||(Ge=requestAnimationFrame(()=>{Ge=0,Pe.value=A.scrollTop,Ue.value!==A.clientHeight&&(Ue.value=A.clientHeight)})))},ne=q(()=>{const A=xe.value.length,S=Math.floor(Math.max(0,Pe.value)/Xo),F=Math.ceil(Math.max(0,Ue.value)/Xo)+1,b=Math.max(0,S-Hl),y=Math.min(A,S+F+Hl);return{start:b,end:y,topPad:b*Xo,bottomPad:Math.max(0,(A-y)*Xo)}}),te=q(()=>xe.value.slice(ne.value.start,ne.value.end)),V=()=>{u.value&&(u.value.scrollTop=0),Pe.value=0};return un(()=>{Ge&&cancelAnimationFrame(Ge),V()}),(A,S)=>(h(),g("div",Dm,[s("div",Nm,[s("m3e-list-item",Mm,[s("span",Fm,p(l(a)("explorerLabel")),1),s("span",Wm,p(X.value||l(a)("workspace")),1),s("m3e-icon-button",{slot:"trailing",class:"tree-refresh-btn",size:"extra-small",title:l(a)("refreshWorkspace"),onClick:S[0]||(S[0]=F=>o("refresh-workspace"))},[...S[16]||(S[16]=[s("span",{class:"material-symbols-rounded"},"refresh",-1)])],8,Um)]),s("div",Bm,[s("m3e-search-bar",{class:"tree-search-bar",clearable:"",onClear:S[2]||(S[2]=F=>d.value="")},[S[17]||(S[17]=s("span",{slot:"leading",class:"material-symbols-rounded"},"search",-1)),Lt(s("input",{slot:"input","onUpdate:modelValue":S[1]||(S[1]=F=>d.value=F)},null,512),[[xn,d.value]])],32)]),s("div",{ref_key:"listRef",ref:u,class:De(["tree-node-list",{"is-drop-root":m.overRoot}]),onScrollPassive:Tt,onPointerdown:qe,onClickCapture:Se,onContextmenu:S[15]||(S[15]=rt(F=>o("contextmenu-filetree",F,null),["prevent"]))},[ne.value.topPad>0?(h(),g("div",{key:0,class:"tree-spacer",style:Ft({height:`${ne.value.topPad}px`}),"aria-hidden":"true"},null,4)):H("",!0),s("m3e-action-list",jm,[(h(!0),g(ge,null,Ne(te.value,F=>{var b;return h(),g("div",{key:F.key,class:"tree-row",style:Ft({paddingLeft:`${F.depth*24}px`}),onMouseenter:y=>F.kind==="item"&&he(F.item),onFocusin:y=>F.kind==="item"&&he(F.item)},[F.kind==="create"?(h(),g("m3e-list-item",Gm,[s("span",{slot:"leading",class:"material-symbols-rounded-fill",style:Ft({color:F.isFolder?"var(--accent-amber-text)":"var(--text-secondary)"})},p(F.isFolder?"folder":"code_blocks"),5),Lt(s("input",{"onUpdate:modelValue":S[3]||(S[3]=y=>se.value=y),type:"text",class:"node-inline-input",placeholder:F.isFolder?l(a)("folderNamePlaceholder"):l(a)("fileNamePlaceholder"),onKeyup:[_n(y=>D(F.parentId,se.value,F.isFolder),["enter"]),_n(le,["esc"])],onBlur:ee,onClick:S[4]||(S[4]=rt(()=>{},["stop"])),onMousedown:S[5]||(S[5]=rt(()=>{},["stop"])),onKeydown:S[6]||(S[6]=rt(()=>{},["stop"]))},null,40,Vm),[[l(Er)],[xn,se.value]])])):(h(),ot(Om,{key:1,item:F.item,"active-file-id":e.activeFileId,"editing-item-id":U.value,"drop-target-id":_.value,"dragging-item-id":m.active&&((b=m.item)==null?void 0:b.id)||null,onSelectFile:S[7]||(S[7]=y=>o("select-file",y)),onToggleFolder:S[8]||(S[8]=y=>o("toggle-folder",y)),onStartCreateFile:S[9]||(S[9]=y=>_e(y)),onStartCreateFolder:S[10]||(S[10]=y=>Re(y)),onStartRename:S[11]||(S[11]=y=>ie(y)),onConfirmRename:S[12]||(S[12]=(y,B)=>He(y,B)),onCancelInline:ce,onDeleteItem:S[13]||(S[13]=y=>o("delete-item",y)),onContextmenuItem:S[14]||(S[14]=(y,B)=>o("contextmenu-filetree",y,B))},null,8,["item","active-file-id","editing-item-id","drop-target-id","dragging-item-id"]))],44,Hm)}),128)),xe.value.length===0?(h(),g("div",Km,[S[18]||(S[18]=s("span",{class:"material-symbols-rounded empty-icon"},"folder_off",-1)),s("p",null,p(l(a)("noMatchingFiles")),1)])):H("",!0)]),ne.value.bottomPad>0?(h(),g("div",{key:1,class:"tree-spacer",style:Ft({height:`${ne.value.bottomPad}px`}),"aria-hidden":"true"},null,4)):H("",!0),k.value?(h(),g("div",{key:2,class:"tree-drop-line","aria-hidden":"true",style:Ft({left:`${k.value.left}px`,top:`${k.value.top}px`,width:`${k.value.width}px`})},null,4)):H("",!0)],34)]),(h(),ot(Rs,{to:"body"},[m.active&&m.item?(h(),g("div",{key:0,class:"fs-drag-ghost",style:Ft({left:`${m.x+14}px`,top:`${m.y+14}px`})},[s("span",Qm,p(m.item.isFolder?"folder":"description"),1),s("span",Ym,p(m.item.name),1)],4)):H("",!0)]))]))}}),Xm=mt(Jm,[["__scopeId","data-v-4c122c37"]]),Zm=ft({name:"ResizablePane",props:{orientation:{type:String,default:"horizontal"},value:{type:Number,required:!0},min:{type:Number,default:0},max:{type:Number,default:100},collapseThreshold:{type:Number,default:6},endMinPx:{type:Number,default:0},startMinPx:{type:Number,default:0},animated:{type:Boolean,default:!1}},emits:{"update:value":e=>!0,collapse:(e,t,n)=>!0,expand:e=>!0},setup(e,{emit:t,slots:n}){const i=E(null),o=E(!1);let a=null;const d=.2,u=ie=>Math.min(e.max,Math.max(e.min,ie)),m=q(()=>e.orientation==="horizontal"),_=4,k=8,R=()=>{const ie=i.value;return ie?m.value?ie.clientWidth:ie.clientHeight:0},M=(ie,j=R())=>{if(j<=0)return Number.POSITIVE_INFINITY;const Y=Math.max(0,ie/100*j-_);return j-Y-k},v=ie=>{const j=R();if(j<=0)return e.max;const Y=(j-k-ie+_)/j*100;return Math.min(e.max,Math.max(e.min,Y))},W=()=>e.endMinPx>0?v(e.endMinPx+.5):e.max,J=(ie,j=R())=>j<=0?0:Math.max(0,ie/100*j-_),re=ie=>{const j=R();if(j<=0)return e.min;const Y=(ie+_)/j*100;return Math.min(e.max,Math.max(e.min,Y))},O=()=>e.startMinPx>0?re(e.startMinPx+.5):e.min,C=ie=>{var Y,de;if(ie.button!==0)return;const j=i.value;if(j){if(a={start:m.value?ie.clientX:ie.clientY,startValue:e.value,size:m.value?j.clientWidth:j.clientHeight,lastValue:e.value,lastValidValue:e.value,lastDelta:0},a.size<=0){a=null;return}o.value=!0;try{(de=(Y=ie.currentTarget).setPointerCapture)==null||de.call(Y,ie.pointerId)}catch{}window.addEventListener("pointermove",N),window.addEventListener("pointerup",be),window.addEventListener("pointercancel",be),ie.preventDefault()}},N=ie=>{if(!a)return;const Y=((m.value?ie.clientX:ie.clientY)-a.start)/a.size*100,de=u(a.startValue+Y);Math.abs(de-a.lastValue)>1e-6&&(a.lastDelta=de-a.lastValue),a.lastValue=de,e.startMinPx>0&&J(de,a.size)>=e.startMinPx&&(a.lastValidValue=de),t("update:value",de)},K=()=>{a=null,o.value=!1,window.removeEventListener("pointermove",N),window.removeEventListener("pointerup",be),window.removeEventListener("pointercancel",be)},be=()=>{const ie=a;if(ie&&ie.size>0){const j=J(ie.lastValue,ie.size),Y=M(ie.lastValue,ie.size),de=ie.lastDelta>0,D=ie.lastDelta<0;if(e.startMinPx>0&&ie.lastValue>0&&j<e.startMinPx){const ee=j/e.startMinPx;if(de&&ee>=d){K(),t("expand","start");return}t("update:value",0),t("collapse","start",Math.max(ie.lastValidValue,O()),"user")}else if(e.endMinPx>0&&ie.lastValue<100&&Y<e.endMinPx){const ee=Y/e.endMinPx;if(D&&ee>=d){K(),t("expand","end");return}t("update:value",100),t("collapse","end",void 0,"user")}else ie.lastValue<=e.collapseThreshold?(t("update:value",0),t("collapse","start",ie.lastValue,"user")):ie.lastValue>=100-e.collapseThreshold&&(t("update:value",100),t("collapse","end",void 0,"user"))}K()},Ie=ie=>{const j=ie.shiftKey?10:2,Y=m.value?"ArrowLeft":"ArrowUp",de=m.value?"ArrowRight":"ArrowDown";if(ie.key===Y){if(e.endMinPx>0&&e.value>=100){t("update:value",W()),ie.preventDefault();return}const D=u(e.value-j);e.startMinPx>0&&D>0&&J(D)<e.startMinPx?(t("update:value",0),t("collapse","start",Math.max(e.value,O()),"user")):t("update:value",D),ie.preventDefault()}else if(ie.key===de){if(e.startMinPx>0&&e.value<=0){t("update:value",O()),ie.preventDefault();return}const D=u(e.value+j);e.endMinPx>0&&e.value<100&&M(D)<e.endMinPx?(t("update:value",100),t("collapse","end",void 0,"user")):t("update:value",D),ie.preventDefault()}else if(ie.key==="Home"){const D=u(e.min);t("update:value",D),D<=e.collapseThreshold&&t("collapse","start",e.value,"user"),ie.preventDefault()}else if(ie.key==="End"){const D=u(e.max);t("update:value",D),D>=100-e.collapseThreshold&&t("collapse","end",void 0,"user"),ie.preventDefault()}},qe=()=>t("update:value",u(50));let Se=null,he=null;const X=()=>{if(!e.endMinPx||o.value||e.value>=100||R()<=0||M(e.value)>=e.endMinPx)return;const ie=W();M(ie)>=e.endMinPx?t("update:value",ie):(t("update:value",100),t("collapse","end",void 0,"constraint"))},L=()=>{!e.startMinPx||o.value||e.value<=0||R()<=0||J(e.value)>=e.startMinPx||(t("update:value",0),t("collapse","start",O(),"constraint"))},U=()=>{he!==null&&clearTimeout(he),he=setTimeout(()=>{he=null,L(),X()},200)},se=()=>{Se||!e.endMinPx&&!e.startMinPx||!i.value||(Se=new ResizeObserver(()=>{U()}),Se.observe(i.value))};Zt(()=>{se(),U()}),ze(()=>e.endMinPx,ie=>{if(!ie&&!e.startMinPx){Se==null||Se.disconnect(),Se=null;return}se(),U()}),ze(()=>e.startMinPx,ie=>{if(!ie&&!e.endMinPx){Se==null||Se.disconnect(),Se=null;return}se(),U()}),ze(()=>e.value,()=>{U()}),un(()=>{K(),Se==null||Se.disconnect(),Se=null,he!==null&&(clearTimeout(he),he=null)});const fe=()=>{var ie;return(((ie=n.default)==null?void 0:ie.call(n))??[]).filter(j=>j.type!==Wd&&j.type!==Ud)},_e=q(()=>{if(!o.value)return null;const ie=(a==null?void 0:a.size)??R();return e.startMinPx>0&&e.value>0&&J(e.value,ie)<e.startMinPx?"start":e.endMinPx>0&&e.value<100&&M(e.value,ie)<e.endMinPx?"end":null}),Re=q(()=>{const ie=_e.value;if(!ie)return 0;const j=(a==null?void 0:a.size)??R();return ie==="start"?e.startMinPx>0?Math.min(1,Math.max(0,J(e.value,j)/e.startMinPx)):0:e.endMinPx>0?Math.min(1,Math.max(0,M(e.value,j)/e.endMinPx)):0});return()=>{const ie=fe(),j=_e.value,Y=j&&a?j==="start"?a.lastDelta>0?"open":"close":a.lastDelta<0?"open":"close":"close",de=j==="start"?Y==="open"?"left_panel_open":"left_panel_close":Y==="open"?"right_panel_open":"right_panel_close",D=Re.value;return Wi("div",{ref:i,class:["resizable-pane",`is-${e.orientation}`,{"is-animated":e.animated,"is-dragging":o.value}],style:{"--pane-value":`${e.value}%`}},[Wi("div",{class:["pane-start",{"is-collapse-preview":j==="start"}]},ie[0]?[ie[0]]:[]),Wi("div",{class:"pane-handle",role:"separator",tabindex:0,"aria-orientation":m.value?"vertical":"horizontal","aria-valuemin":e.min,"aria-valuemax":e.max,"aria-valuenow":Math.round(e.value),"aria-label":"Resize panes",onPointerdown:C,onKeydown:Ie,onDblclick:qe},[Wi("span",{class:"handle-line"})]),Wi("div",{class:["pane-end",{"is-collapse-preview":j==="end"}]},ie[1]?[ie[1]]:[]),j?Wi("div",{class:["pane-collapse-hint",`is-${j}`],style:{"--collapse-progress":String(D)},"aria-hidden":"true"},[Wi("span",{class:"material-symbols-rounded"},de)]):null])}}}),ra=mt(Zm,[["__scopeId","data-v-a377ac5e"]]),ef=[{name:"compact",query:"(max-width: 599.98px)"},{name:"medium",query:"(min-width: 600px) and (max-width: 839.98px)"},{name:"expanded",query:"(min-width: 840px) and (max-width: 1199.98px)"},{name:"large",query:"(min-width: 1200px) and (max-width: 1599.98px)"},{name:"xlarge",query:"(min-width: 1600px)"}],tf=()=>{const e=ef.map(({name:o,query:a})=>({name:o,list:window.matchMedia(a)})),t=()=>{var o;return((o=e.find(({list:a})=>a.matches))==null?void 0:o.name)??"large"},n=E(t()),i=()=>{n.value=t()};return e.forEach(({list:o})=>o.addEventListener("change",i)),un(()=>{e.forEach(({list:o})=>o.removeEventListener("change",i))}),{sizeClass:n}};async function $s(e){if(!e)return!1;try{if(navigator.clipboard&&window.isSecureContext)return await navigator.clipboard.writeText(e),!0}catch{}try{const t=document.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.position="fixed",t.style.top="0",t.style.left="0",t.style.opacity="0",document.body.appendChild(t),t.focus(),t.select();const n=document.execCommand("copy");return document.body.removeChild(t),n}catch{return!1}}async function nf(){try{if(navigator.clipboard&&window.isSecureContext)return await navigator.clipboard.readText()}catch{}return null}const sf=["ui:toast","ui:statusbar","ui:toolbar","ui:nav","ui:commands","ui:contextmenu","ui:panel","ui:settings","editor:read","editor:write","workspace:read","workspace:write","theme:apply","tutorials:register","storage","python:run"];function pu(e){return sf.includes(e)}const Gl=50,of=4e3,ri=E([]),oi=E(null),Qi=E(0);let af=1,$i=null;const fa=[],jr=()=>{if(fa.length===0){oi.value=null;return}const e=fa.shift();oi.value=e,!e.action&&($i=setTimeout(()=>{$i=null,jr()},of))},Sa=(e,t,n)=>{const i={id:af++,message:e,timestamp:Date.now(),action:t||void 0,actionCallback:n||null};ri.value.unshift(i),Qi.value+=1,ri.value.length>Gl&&(ri.value=ri.value.slice(0,Gl)),fa.push(i),oi.value===null&&jr()},Vl=()=>{$i!==null&&(clearTimeout($i),$i=null),jr()},Kl=()=>{Qi.value=0},Ql=()=>{ri.value=[],Qi.value=0,fa.length=0,$i!==null&&(clearTimeout($i),$i=null),oi.value=null},Yl=e=>{e.actionCallback&&e.actionCallback()},rf=200,ss=E([]),lf=q(()=>{const e={};for(const t of ss.value)t.level==="error"&&(e[t.pluginId]=(e[t.pluginId]||0)+1);return e});function ln(e,t){const n=t instanceof Error?t.message:t?String(t):"",i=n&&!e.message.includes(n)?`${e.message}：${n}`:e.message,o={id:Qe(),pluginId:e.pluginId,pluginName:e.pluginName||e.pluginId,level:e.level||"error",phase:e.phase,message:i,timestamp:Date.now()},a=ss.value.filter(d=>!(d.pluginId===o.pluginId&&d.phase===o.phase&&d.message===i));if(a.unshift(o),ss.value=a.slice(0,rf),typeof window<"u"&&o.level!=="info"){const d=`[${o.pluginName}] ${o.message}`;ri.value.some(u=>u.message===d)||Sa(d)}return o}function cf(e){ss.value=e?ss.value.filter(t=>t.pluginId!==e):[]}function mu(e){ss.value=ss.value.filter(t=>t.phase!==e)}let Ir=null;function Jl(e){Ir=e}function Nt(){if(!Ir)throw new Error(je("pluginHostNotReady"));return Ir}const Es=E([]),Is=E([]),Ss=E([]),li=E([]),Yi=E([]),Ji=E([]),Xi=E([]),Zi=E([]),ha=E([]),ga=E([]),Ps=E([]),va=new Map,yo=new Map,ya=new Set;function uf(e){for(const t of ya)try{t(e)}catch(n){console.warn("[plugin] workspace listener failed",n)}}function df(){Es.value=[],Is.value=[],Ss.value=[],li.value=[],Yi.value=[],Ji.value=[],Xi.value=[],Zi.value=[],ha.value=[],ga.value=[],Ps.value=[],va.clear(),ya.clear();for(const[e,t]of yo.entries()){for(const n of t)document.documentElement.style.removeProperty(n);yo.delete(e)}}function ws(e,t,n){try{const i=n();if(i instanceof Promise)return i.catch(o=>{ln({pluginId:e.pluginId,pluginName:e.pluginName,phase:"runtime",message:t},o)})}catch(i){ln({pluginId:e.pluginId,pluginName:e.pluginName,phase:"runtime",message:t},i)}}function Xl(e){const t=li.value.find(n=>n.id===e||`${n.pluginId}:${n.id}`===e);return t?(ws(t,tt("pluginHostRunCommand",{name:t.title}),t.run),!0):!1}const Hr="python_you_plugin_config_",Gr="python_you_plugin_storage_",ci=E({});function Vr(e){if(ci.value[e])return ci.value[e];let t={};try{const n=Oe.getItem(Hr+e);if(n){const i=JSON.parse(n);i&&typeof i=="object"&&!Array.isArray(i)&&(t=i)}}catch{}return ci.value={...ci.value,[e]:t},t}function pf(e){return Vr(e)}function fu(e,t,n){const i=Vr(e)[t];return i===void 0?n:i}function Sr(e,t,n){const i={...Vr(e),[t]:n};ci.value={...ci.value,[e]:i},Oe.setItem(Hr+e,JSON.stringify(i));for(const o of va.get(e)||[])try{o(t,n)}catch{}}function lr(e){try{const t=Oe.getItem(Gr+e);if(!t)return{};const n=JSON.parse(t);return n&&typeof n=="object"&&!Array.isArray(n)?n:{}}catch{return{}}}function Zl(e,t){Oe.setItem(Gr+e,JSON.stringify(t))}function mf(e){if(Oe.removeItem(Hr+e),ci.value[e]){const t={...ci.value};delete t[e],ci.value=t}}function ff(e){Oe.removeItem(Gr+e)}function hf(e,t){var n;return!!((n=e.manifest.permissions)!=null&&n.includes(t))}function lt(e,t){if(!hf(e,t))throw ln({pluginId:e.manifest.id,pluginName:e.manifest.name,phase:"permission",message:tt("pluginHostPermissionUndeclared",{permission:t})}),new Error(tt("pluginHostPermissionDenied",{name:e.manifest.name,permission:t}))}const gf=/^[a-zA-Z0-9_-]+:/;function vf(e,t){const n=e.manifest.id,i=e.manifest.name,o=u=>gf.test(u)?u:`${n}:${u}`,a=u=>t.push(u);return hu({id:n,onCleanup:u=>a(u),commands:{register(u){var k,R;lt(e,"ui:commands");const m=(R=(k=e.manifest.contributes)==null?void 0:k.commands)==null?void 0:R.find(M=>M.id===u.id),_=o(u.id);li.value=[...li.value.filter(M=>M.id!==_),{pluginId:n,pluginName:i,id:_,title:u.title||(m==null?void 0:m.title)||u.id,icon:u.icon||(m==null?void 0:m.icon),keybinding:u.keybinding||(m==null?void 0:m.keybinding),run:u.run}],a(()=>{li.value=li.value.filter(M=>M.id!==_)})},async execute(u){var m,_;return lt(e,"ui:commands"),Xl(u)||Xl(o(u))?!0:await((_=(m=Nt()).executeAppCommand)==null?void 0:_.call(m,u))||!1}},editor:{getActiveFile(){return lt(e,"editor:read"),Nt().editor.getActiveFile()},getText(u){return lt(e,"editor:read"),Nt().editor.getText(u)},setText(u){lt(e,"editor:write"),Nt().editor.setText(u)},insertText(u){lt(e,"editor:write"),Nt().editor.insertText(u)},replaceSelection(u){lt(e,"editor:write"),Nt().editor.replaceSelection(u)},openFile(u){return lt(e,"editor:read"),Nt().editor.openFile(u)},onDidChange(u){lt(e,"editor:read");const m=Nt().editor.onDidChange(u);return a(m),m},onDidSave(u){lt(e,"editor:read");const m=Nt().editor.onDidSave(u);return a(m),m}},workspace:{list(u){return lt(e,"workspace:read"),Nt().workspace.list(u)},readFile(u){return lt(e,"workspace:read"),Nt().workspace.readFile(u)},writeFile(u,m){return lt(e,"workspace:write"),Nt().workspace.writeFile(u,m)},createFile(u,m){return lt(e,"workspace:write"),Nt().workspace.createFile(u,m)},createDir(u){return lt(e,"workspace:write"),Nt().workspace.createDir(u)},deletePath(u){return lt(e,"workspace:write"),Nt().workspace.deletePath(u)},rename(u,m){return lt(e,"workspace:write"),Nt().workspace.renamePath(u,m)},getRoot(){return lt(e,"workspace:read"),Nt().workspace.getRoot()},onDidChange(u){lt(e,"workspace:read"),ya.add(u);const m=()=>ya.delete(u);return a(m),m}},ui:{toast(u,m){lt(e,"ui:toast"),Nt().toast(u,m)},confirm(u,m){return lt(e,"ui:toast"),Nt().confirm(u,m)},addPanel(u){lt(e,"ui:panel"),Es.value=[...Es.value,{pluginId:n,pluginName:i,...u}],a(()=>{Es.value=Es.value.filter(m=>!(m.pluginId===n&&m.id===u.id))})},addNavItem(u){lt(e,"ui:nav");const m=`${n}:${u.id}`;Yi.value=[...Yi.value,{pluginId:n,pluginName:i,...u,id:m}],a(()=>{Yi.value=Yi.value.filter(_=>_.id!==m)})},addStatusBarItem(u){lt(e,"ui:statusbar");const m=`${n}:${u.id}`;Ji.value=[...Ji.value,{pluginId:n,pluginName:i,alignment:"right",...u,id:m}],a(()=>{Ji.value=Ji.value.filter(_=>_.id!==m)})},addToolbarButton(u){lt(e,"ui:toolbar");const m=`${n}:${u.id}`;Xi.value=[...Xi.value,{pluginId:n,pluginName:i,...u,id:m}],a(()=>{Xi.value=Xi.value.filter(_=>_.id!==m)})},addContextMenuItem(u){lt(e,"ui:contextmenu");const m=`${n}:${u.id}`;Zi.value=[...Zi.value,{pluginId:n,pluginName:i,...u,id:m}],a(()=>{Zi.value=Zi.value.filter(_=>_.id!==m)})},addSettings(u){lt(e,"ui:settings"),Ps.value=[...Ps.value.filter(m=>m.pluginId!==n),{pluginId:n,schema:u}],a(()=>{Ps.value=Ps.value.filter(m=>m.pluginId!==n)})}},theme:{register(u){Is.value=[...Is.value.filter(m=>!(m.pluginId===n&&m.theme.id===u.id)),{pluginId:n,pluginName:i,theme:u}],a(()=>{Is.value=Is.value.filter(m=>!(m.pluginId===n&&m.theme.id===u.id))})},apply(u){lt(e,"theme:apply"),Nt().applyTheme(u?`${n}:${u}`:null)},setCssVars(u){lt(e,"theme:apply");const m=yo.get(n)||new Set;for(const[_,k]of Object.entries(u))!_.startsWith("--")||typeof k!="string"||(document.documentElement.style.setProperty(_,k),m.add(_));yo.set(n,m),a(()=>{for(const _ of m)document.documentElement.style.removeProperty(_);yo.delete(n)})}},snippets:{register(u){lt(e,"editor:read"),Ss.value=[...Ss.value,{pluginId:n,pluginName:i,...u}],a(()=>{Ss.value=Ss.value.filter(m=>!(m.pluginId===n&&m.label===u.label))})}},tutorials:{registerSeries(u){lt(e,"tutorials:register"),ha.value=[...ha.value.filter(m=>!(m.pluginId===n&&m.series.id===u.id)),{pluginId:n,series:u}]},registerQuizzes(u){lt(e,"tutorials:register");for(const m of u)ga.value=[...ga.value.filter(_=>!(_.pluginId===n&&_.quiz.topicId===m.topicId)),{pluginId:n,quiz:m}]}},config:{get(u,m){return fu(n,u,m)},getAll(){return{...pf(n)}},set(u,m){Sr(n,u,m)},onDidChange(u){const m=va.get(n)||new Set;m.add(u),va.set(n,m),a(()=>m.delete(u))}},storage:{get(u,m){lt(e,"storage");const _=lr(n)[u];return _===void 0?m:_},set(u,m){lt(e,"storage"),Zl(n,{...lr(n),[u]:m})},remove(u){lt(e,"storage");const m={...lr(n)};delete m[u],Zl(n,m)}},python:{run(u){return lt(e,"python:run"),Nt().python.run(u)}},log(...u){console.log(`[plugin:${n}]`,...u)}})}const yf=["globalThis","window","self","top","parent","frames","opener","document","location","history","navigator","screen","cookieStore","localStorage","sessionStorage","indexedDB","caches","fetch","XMLHttpRequest","WebSocket","EventSource","RTCPeerConnection","Worker","SharedWorker","importScripts","postMessage","Image","Blob","File","FileReader","URL","URLSearchParams","requestAnimationFrame","cancelAnimationFrame","performance","getComputedStyle","matchMedia","devicePixelRatio","innerWidth","innerHeight","Node","Element","HTMLElement","MutationObserver","ResizeObserver","IntersectionObserver","CanvasRenderingContext2D","WebGLRenderingContext","CSSFontFaceRule","Function","WebAssembly","__TAURI__","__TAURI_INTERNALS__","require"],bf=[{pattern:/\bimport\b/,reason:"禁止 import（静态与动态模块加载都不允许）"},{pattern:/\beval\s*\(/,reason:"禁止 eval"},{pattern:/\bFunction\s*\(/,reason:"禁止 Function 构造函数"},{pattern:/\bimportScripts\s*\(/,reason:"禁止 importScripts"}];function _f(e){const t=[],n=["code"],i=[];let o=0,a=0;const d=u=>t.push(u===`
`?`
`:" ");for(;a<e.length;){const u=e[a];if(n[n.length-1]==="template"){if(u==="\\"){d(u),a+1<e.length&&d(e[a+1]),a+=2;continue}if(u==="`"){t.push("`"),a++,n.pop();continue}if(u==="$"&&e[a+1]==="{"){t.push("${"),a+=2,n.push("code"),i.push(o);continue}d(u),a++;continue}if(u==="/"&&e[a+1]==="/"){for(;a<e.length&&e[a]!==`
`;)d(e[a]),a++;continue}if(u==="/"&&e[a+1]==="*"){for(d(u),d(e[a+1]),a+=2;a<e.length&&!(e[a]==="*"&&e[a+1]==="/");)d(e[a]),a++;a<e.length&&(d("*"),d("/"),a+=2);continue}if(u==='"'||u==="'"){const m=u;for(t.push(m),a++;a<e.length&&e[a]!==m;){if(e[a]==="\\"){d(e[a]),a+1<e.length&&d(e[a+1]),a+=2;continue}d(e[a]),a++}a<e.length&&(t.push(m),a++);continue}if(u==="`"){t.push("`"),a++,n.push("template");continue}if(u==="{"&&o++,u==="}"){if(n.length>1&&o===i[i.length-1]){t.push("}"),a++,n.pop(),i.pop();continue}o=Math.max(0,o-1)}t.push(u),a++}return t.join("")}function xf(e){const t=e.replace(/\r\n/g,`
`).replace(/^[ \t]*export\s+default\s+(?=(?:async\s+)?function\s+[\w$])/gm,"").replace(/^[ \t]*export\s+(?=(?:async\s+)?function\s+[\w$]|const\s|let\s|var\s|class\s)/gm,"").replace(/^[ \t]*export\s*\{[^}\n]*\}\s*;?[ \t]*$/gm,""),n=_f(t);if(/\bexport\b/.test(n))return{ok:!1,reason:"不支持的 export 形式，只允许导出 activate(host)"};for(const a of bf)if(a.pattern.test(n))return{ok:!1,reason:a.reason};return{ok:!0,source:["// 由插件宿主生成：下列全局在插件作用域内被遮蔽，__host 是唯一能力入口","export function __boot(__host) {","  return (function () {",`    const ${yf.map(a=>`${a} = undefined`).join(", ")};`,"    return (function () {",t,"      return typeof activate === 'function' ? activate(__host) : undefined;","    })();","  })();","}",""].join(`
`)}}function hu(e,t=new Set){if(e===null||typeof e!="object"&&typeof e!="function"||t.has(e))return e;t.add(e);for(const n of Reflect.ownKeys(e)){let i;try{i=e[n]}catch{continue}hu(i,t)}return Object.freeze(e)}const wf=/<\s*script\b[^>]*>[\s\S]*?<\s*\/\s*script\s*>/gi,kf=/<\s*\/?\s*(?:script|iframe|frame|object|embed|link|meta|base|form)\b[^>]*>/gi,Tf=/[\s"'/]on[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi,Ef=new RegExp(`(?<![\\w-])(?:href|src|action|xlink:href|formaction|srcdoc)\\s*=\\s*(?:"[^"]*"|'[^']*'|[^\\s>]+)`,"gi");function If(e){return e.replace(wf,"").replace(kf,"").replace(Tf," ").replace(Ef,t=>/(?:javascript|vbscript|data)\s*:/i.test(t)?" ":t)}const Kr="python_you_plugins";let bo=null;function Sf(e){bo=e}function gu(){return bo}function Pf(){return gu()}function Dt(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}function pt(e){return typeof e=="string"&&e.trim()?e.trim():void 0}function Cf(e){if(!Dt(e))return null;const t=pt(e.id),n=pt(e.title);return!t||!n?null:{id:t,title:n,icon:pt(e.icon),html:typeof e.html=="string"?e.html:void 0}}function $f(e){if(!Dt(e)||!Dt(e.colors))return null;const t=pt(e.id),n=pt(e.name);if(!t||!n)return null;const i={};for(const[o,a]of Object.entries(e.colors))typeof a=="string"&&(i[o]=a);return{id:t,name:n,colors:i}}function qf(e){if(!Dt(e))return null;const t=pt(e.label);return!t||typeof e.body!="string"?null:{label:t,body:e.body,description:typeof e.description=="string"?e.description:void 0}}function Rf(e){if(!Dt(e))return null;const t=pt(e.id),n=pt(e.title);return!t||!n?null:{id:t,title:n,icon:pt(e.icon),keybinding:pt(e.keybinding)}}const Af=["boolean","string","number","select"];function Lf(e){if(!Dt(e))return null;const t=pt(e.key),n=pt(e.label),i=Af.includes(e.type)?e.type:void 0;if(!t||!n||!i)return null;const o=Array.isArray(e.options)?e.options.filter(Dt).map(a=>({value:String(a.value??""),label:pt(a.label)||String(a.value??"")})).filter(a=>a.value!==""):void 0;return{key:t,label:n,description:typeof e.description=="string"?e.description:void 0,type:i,default:typeof e.default=="string"||typeof e.default=="number"||typeof e.default=="boolean"?e.default:void 0,options:o,min:typeof e.min=="number"?e.min:void 0,max:typeof e.max=="number"?e.max:void 0,step:typeof e.step=="number"?e.step:void 0,placeholder:typeof e.placeholder=="string"?e.placeholder:void 0}}function zf(e){if(!Dt(e))return null;const t=pt(e.topicId);if(!t||!Array.isArray(e.questions))return null;const n=e.questions.filter(i=>Dt(i)&&pt(i.id)&&pt(i.type));return{topicId:t,questions:n}}function Of(e){if(!Dt(e)||!Array.isArray(e.headers)||!Array.isArray(e.rows))return;const t=n=>typeof n=="string"?n:String(n??"");return{headers:e.headers.map(t),rows:e.rows.filter(n=>Array.isArray(n)).map(n=>n.map(t))}}function Df(e){return!Dt(e)||typeof e.content!="string"?null:{variant:e.variant==="secondary"||e.variant==="tertiary"||e.variant==="error"?e.variant:"primary",label:typeof e.label=="string"?e.label:void 0,content:e.content}}function Nf(e){if(!Dt(e)||typeof e.text!="string")return null;const t=Array.isArray(e.callouts)?e.callouts.map(Df).filter(n=>!!n):void 0;return{heading:typeof e.heading=="string"?e.heading:void 0,text:e.text,table:Of(e.table),code:typeof e.code=="string"?e.code:void 0,notes:typeof e.notes=="string"?e.notes:void 0,callouts:t!=null&&t.length?t:void 0}}function ec(e){if(!Array.isArray(e))return;const t=e.filter(n=>typeof n=="string");return t.length?t:void 0}function tc(e){if(!Dt(e))return null;const t=pt(e.id),n=pt(e.title);if(!t||!n||!Dt(e.content)||!Array.isArray(e.content.sections))return null;const i=e.content.sections.map(Nf).filter(o=>!!o);return{id:t,title:n,stage:typeof e.stage=="string"?e.stage:"",kind:e.kind==="reference"?"reference":void 0,summary:typeof e.summary=="string"?e.summary:"",content:{overview:typeof e.content.overview=="string"?e.content.overview:"",sections:i,codeExample:typeof e.content.codeExample=="string"?e.content.codeExample:void 0,takeaways:ec(e.content.takeaways),tips:ec(e.content.tips)}}}function Mf(e){if(!Dt(e))return null;const t=pt(e.id),n=pt(e.title);if(!t||!n)return null;const i=Array.isArray(e.topics)?e.topics.map(tc).filter(a=>!!a):void 0,o=Array.isArray(e.subcategories)?e.subcategories.filter(Dt).map(a=>({id:pt(a.id)||"",title:pt(a.title)||"",topics:Array.isArray(a.topics)?a.topics.map(tc).filter(d=>!!d):[]})).filter(a=>a.id&&a.title):void 0;return{id:t,title:n,icon:pt(e.icon),topics:i,subcategories:o}}function Ff(e){if(!Dt(e))return null;const t=pt(e.id);return!t||!Array.isArray(e.stages)?null:{id:t,title:pt(e.title)||t,icon:pt(e.icon)||"menu_book",summary:typeof e.summary=="string"?e.summary:"",stages:e.stages.map(Mf).filter(n=>!!n)}}function Wf(e){if(!Dt(e))return;const t={},n=[["panels",Array.isArray(e.panels)?e.panels:[],Cf],["themes",Array.isArray(e.themes)?e.themes:[],$f],["snippets",Array.isArray(e.snippets)?e.snippets:[],qf],["commands",Array.isArray(e.commands)?e.commands:[],Rf],["settings",Array.isArray(e.settings)?e.settings:[],Lf],["quizzes",Array.isArray(e.quizzes)?e.quizzes:[],zf]];for(const[o,a,d]of n){const u=a.map(d).filter(m=>!!m);u.length&&(t[o]=u)}typeof e.css=="string"&&e.css.trim()&&(t.css=e.css);const i=pt(e.cssFile);if(i&&(t.cssFile=i),Array.isArray(e.scripts)){const o=e.scripts.map(a=>pt(a)).filter(a=>!!a);o.length&&(t.scripts=o)}return Object.keys(t).length?t:void 0}function vu(e){var d,u,m,_,k,R;if(!Dt(e))return null;const t=pt(e.id),n=pt(e.name);if(!t||!n)return null;const i=Array.isArray(e.tutorials)?e.tutorials.map(Ff).filter(M=>!!M):[],o=new Set(Array.isArray(e.permissions)?e.permissions.filter(M=>typeof M=="string"&&pu(M)):[]),a=Wf(e.contributes);return(d=a==null?void 0:a.panels)!=null&&d.length&&o.add("ui:panel"),(u=a==null?void 0:a.themes)!=null&&u.length&&o.add("theme:apply"),(m=a==null?void 0:a.commands)!=null&&m.length&&o.add("ui:commands"),(_=a==null?void 0:a.snippets)!=null&&_.length&&o.add("editor:read"),(k=a==null?void 0:a.settings)!=null&&k.length&&o.add("ui:settings"),((R=a==null?void 0:a.quizzes)!=null&&R.length||i.length)&&o.add("tutorials:register"),{id:t,name:n,version:pt(e.version)||"0.0.0",description:typeof e.description=="string"?e.description:"",author:pt(e.author),icon:pt(e.icon),apiVersion:typeof e.apiVersion=="number"?e.apiVersion:void 0,runtime:e.runtime==="trusted"?"trusted":"isolated",permissions:[...o],tutorials:i.length?i:void 0,contributes:a}}function Uf(e){if(!Dt(e))return null;const t=e,n=Dt(t.manifest)?t.manifest:t,i=vu(n);if(!i)return null;const o=i.permissions||[],a=Array.isArray(t.grantedPermissions)?t.grantedPermissions.filter(d=>typeof d=="string"&&pu(d)):o;return{manifest:i,enabled:t.enabled!==!1,installedAt:typeof t.installedAt=="number"?t.installedAt:Date.now(),dir:typeof t.dir=="string"?t.dir:void 0,grantedPermissions:a}}const ko=E(0);function xo(){ko.value+=1}const sn=E(Bf());function Bf(){try{const e=Oe.getItem(Kr);if(!e)return[];const t=JSON.parse(e);return Array.isArray(t)?t.map(Uf).filter(n=>!!n):[]}catch{return[]}}function Pa(){const e=sn.value.map(t=>({id:t.manifest.id,name:t.manifest.name,version:t.manifest.version,description:t.manifest.description,author:t.manifest.author,icon:t.manifest.icon,enabled:t.enabled,dir:t.dir,permissions:t.manifest.permissions||[],grantedPermissions:t.grantedPermissions,installedAt:t.installedAt,runtime:t.manifest.runtime}));Oe.setItem(Kr,JSON.stringify(e))}function jf(){const e=new Map;try{const t=Oe.getItem(Kr);if(!t)return e;const n=JSON.parse(t);if(!Array.isArray(n))return e;for(const i of n){if(!Dt(i))continue;const o=pt(i.id);o&&e.set(o,i.runtime)}}catch{}return e}const Hf=q(()=>sn.value);function yu(e){return sn.value.find(t=>t.manifest.id===e)}function Ls(e){return sn.value.some(t=>t.manifest.id===e&&t.enabled)}function nc(e){return e.replace(/\\/g,"/").replace(/\/+$/,"").toLowerCase()}function Gf(e,t){return!!e&&!!t&&nc(e)===nc(t)}function la(e){return(e.manifest.permissions||[]).filter(n=>!e.grantedPermissions.includes(n))}async function ca(){const e=gu();if(!e)return{ok:!1,count:0,skipped:0,error:"no-workspace"};try{mu("scan");const t=jf(),n=await ae.listPluginFolders(e),i=[],o=new Set;let a=0,d=0;for(const _ of n){const k=St(e,`/${_}`),R=sn.value.find(C=>Gf(C.dir,k));let M;try{M=await ae.readFile(St(k,"/plugin.json"))}catch{R&&i.push(R);continue}let v=null;try{if(v=vu(JSON.parse(M)),!v)throw new Error(je("pluginDiagnosticMissingId"))}catch(C){d++,ln({pluginId:(R==null?void 0:R.manifest.id)||`folder:${_}`,pluginName:(R==null?void 0:R.manifest.name)||_,phase:"scan",message:je("pluginDiagnosticInvalidManifest")},C),R&&i.push(R);continue}if(o.has(v.id)){ln({pluginId:v.id,pluginName:v.name,level:"warning",phase:"scan",message:tt("pluginDiagnosticDuplicateId",{id:v.id,folder:_})});continue}o.add(v.id);const W=sn.value.find(C=>C.manifest.id===v.id)||R,J=v.permissions||[],re=t.get(v.id),O=re===void 0||re==="trusted";if(W){const C=J.filter(be=>!W.grantedPermissions.includes(be)),K=v.runtime==="trusted"&&!O?[...C,"runtime: trusted"]:C;W.enabled&&K.length>0&&(W.enabled=!1,ln({pluginId:v.id,pluginName:v.name,level:"warning",phase:"scan",message:tt("pluginDiagnosticPermissionAdded",{permissions:K.join(", ")})})),W.manifest=v,W.dir=k,i.push(W)}else i.push({manifest:v,enabled:!1,installedAt:Date.now(),dir:k,grantedPermissions:[]});a++}const u=[],m=new Set;for(const _ of i)m.has(_.manifest.id)||(m.add(_.manifest.id),u.push(_));return sn.value=u,Pa(),xo(),{ok:!0,count:a,skipped:d}}catch(t){return ln({pluginId:"__scan__",pluginName:je("pluginDiagnosticScanName"),phase:"scan",message:je("pluginDiagnosticScanFailed")},t),xo(),{ok:!1,count:0,skipped:0,error:String((t==null?void 0:t.message)||t)}}}async function cr(){if(!ae.available()){bo=null;return}try{bo=await ae.ensurePluginsDir()}catch{bo=null}}function Vf(e){const t=sn.value.findIndex(n=>n.manifest.id===e);return t<0?!1:(sn.value.splice(t,1),Pa(),mf(e),ff(e),cf(e),xo(),!0)}function ur(e,t){const n=sn.value.find(i=>i.manifest.id===e);return!n||t&&la(n).length>0?!1:(n.enabled===t||(n.enabled=t,Pa(),xo()),!0)}function ic(e){const t=sn.value.find(n=>n.manifest.id===e);return t?(t.grantedPermissions=[...t.manifest.permissions||[]],Pa(),xo(),!0):!1}function zs(){return sn.value.filter(e=>e.enabled)}function ba(e,t){const n=`${e}:`;return t.startsWith(n)?t:n+t}function sc(e,t){const n=i=>({...i,id:ba(e,i.id)});return{...t,id:ba(e,t.id),stages:t.stages.map(i=>{var o,a;return{...i,topics:(o=i.topics)==null?void 0:o.map(n),subcategories:(a=i.subcategories)==null?void 0:a.map(d=>({...d,topics:d.topics.map(n)}))}})}}function Kf(){const e=sn.value.filter(n=>n.enabled&&n.manifest.tutorials).flatMap(n=>(n.manifest.tutorials||[]).map(i=>sc(n.manifest.id,i))),t=ha.value.filter(n=>Ls(n.pluginId)).map(n=>sc(n.pluginId,n.series));return[...e,...t]}function Qf(){const e=sn.value.filter(n=>{var i;return n.enabled&&((i=n.manifest.contributes)==null?void 0:i.quizzes)}).flatMap(n=>{var i;return(((i=n.manifest.contributes)==null?void 0:i.quizzes)||[]).map(o=>({...o,topicId:ba(n.manifest.id,o.topicId)}))}),t=ga.value.filter(n=>Ls(n.pluginId)).map(n=>({...n.quiz,topicId:ba(n.pluginId,n.quiz.topicId)}));return[...e,...t]}function oc(e,t){if(!t.html)return t;const n=yu(e);return!n||n.manifest.runtime==="trusted"?t:{...t,html:If(t.html)}}function bu(){var t;const e=new Map;for(const n of zs())for(const i of((t=n.manifest.contributes)==null?void 0:t.panels)||[])e.set(`${n.manifest.id}:${i.id}`,{pluginId:n.manifest.id,panel:oc(n.manifest.id,i)});for(const n of Es.value)Ls(n.pluginId)&&e.set(`${n.pluginId}:${n.id}`,{pluginId:n.pluginId,panel:oc(n.pluginId,{id:n.id,title:n.title,icon:n.icon,html:n.html})});return[...e.values()]}function _u(){var t;const e=new Map;for(const n of zs())for(const i of((t=n.manifest.contributes)==null?void 0:t.themes)||[])e.set(`${n.manifest.id}:${i.id}`,{pluginId:n.manifest.id,theme:i});for(const n of Is.value)Ls(n.pluginId)&&e.set(`${n.pluginId}:${n.theme.id}`,{pluginId:n.pluginId,theme:n.theme});return[...e.values()]}function Yf(){const e=sn.value.filter(n=>{var i;return n.enabled&&((i=n.manifest.contributes)==null?void 0:i.snippets)}).flatMap(n=>{var i;return((i=n.manifest.contributes)==null?void 0:i.snippets)||[]}),t=Ss.value.filter(n=>Ls(n.pluginId)).map(n=>({label:n.label,body:n.body,description:n.description}));return[...e,...t]}function Jf(){return zs().filter(e=>{var t;return(t=e.manifest.contributes)==null?void 0:t.commands}).flatMap(e=>(e.manifest.contributes.commands||[]).map(t=>({pluginId:e.manifest.id,command:t})))}function Xf(){var t;const e=new Map;for(const n of zs()){const i=((t=n.manifest.contributes)==null?void 0:t.settings)||[];i.length&&e.set(n.manifest.id,{pluginId:n.manifest.id,schema:i})}for(const n of Ps.value){if(!Ls(n.pluginId))continue;const i=e.get(n.pluginId);e.set(n.pluginId,{pluginId:n.pluginId,schema:[...(i==null?void 0:i.schema)||[],...n.schema]})}return[...e.values()]}function xu(e,t){const n=t.replace(/\\/g,"/").trim();return!n||n.includes("\0")||/^[A-Za-z]:/.test(n)||n.split("/").includes("..")?null:St(e,n.startsWith("/")?n:`/${n}`)}async function Zf(){const e=[];for(const t of zs()){const n=t.manifest.contributes;if(n&&(n.css&&e.push(`/* plugin: ${t.manifest.id} */
${n.css}`),n.cssFile&&t.dir)){const i=xu(t.dir,n.cssFile);if(!i)continue;try{const o=await ae.readFile(i);e.push(`/* plugin: ${t.manifest.id} */
${o}`)}catch(o){ln({pluginId:t.manifest.id,pluginName:t.manifest.name,level:"warning",phase:"css",message:tt("pluginDiagnosticCssReadFailed",{file:n.cssFile||""})},o)}}}return e.join(`
`)}let Pr=[];function eh(){for(const e of Pr)try{e.dispose()}catch{}Pr=[],df(),mu("activation")}async function th(){var e,t,n;if(eh(),!!ae.available())for(const i of zs()){const o=(e=i.manifest.contributes)==null?void 0:e.scripts;if(!(o!=null&&o.length)||!i.dir)continue;const a=[],d=vf(i,a),u=i.manifest.runtime!=="trusted";u||ln({pluginId:i.manifest.id,pluginName:i.manifest.name,level:"warning",phase:"activation",message:je("pluginTrustedWarning")});try{for(const m of o){const _=xu(i.dir,m);if(!_){ln({pluginId:i.manifest.id,pluginName:i.manifest.name,level:"warning",phase:"activation",message:tt("pluginDiagnosticScriptPathInvalid",{file:m})});continue}let k;try{k=await ae.readFile(_)}catch(v){ln({pluginId:i.manifest.id,pluginName:i.manifest.name,phase:"activation",message:tt("pluginDiagnosticScriptReadFailed",{file:m})},v);continue}const R=u?xf(k):null;if(R&&!R.ok){ln({pluginId:i.manifest.id,pluginName:i.manifest.name,phase:"activation",message:tt("pluginDiagnosticScriptActivateFailed",{file:m})},`沙箱拒绝：${R.reason}`);continue}const M=URL.createObjectURL(new Blob([(R==null?void 0:R.source)??k],{type:"text/javascript"}));try{const v=await import(M),W=await(u?(t=v.__boot)==null?void 0:t.call(v,d):(n=v.activate)==null?void 0:n.call(v,d));typeof W=="function"&&a.push(W)}catch(v){ln({pluginId:i.manifest.id,pluginName:i.manifest.name,phase:"activation",message:tt("pluginDiagnosticScriptActivateFailed",{file:m})},v)}finally{URL.revokeObjectURL(M)}}Pr.push({id:i.manifest.id,dispose:()=>{for(const m of a.reverse())try{m()}catch{}}})}catch(m){ln({pluginId:i.manifest.id,pluginName:i.manifest.name,phase:"activation",message:je("pluginDiagnosticScriptInitFailed")},m)}}}function nh(e,t){var n;return(n=bu().find(i=>i.pluginId===e&&i.panel.id===t))==null?void 0:n.panel.html}function ih(e){const t=/\$\{(\d+):([^}]*)\}|\$(\d+)/g;let n="",i=0,o=-1,a;for(;a=t.exec(e);)n+=e.slice(i,a.index),Number(a[1]??a[3])===1&&o<0&&(o=n.length),n+=a[2]??"",i=t.lastIndex;return n+=e.slice(i),{insertText:n,caretOffset:o>=0?o:n.length}}function sh(){return Yf().map(e=>{const t=ih(e.body);return{label:e.label,insertText:t.insertText,kind:"snippet",detail:e.description||je("completionDetailPluginSnippet"),usage:e.description||e.body,caretOffset:t.caretOffset}})}const wu={abs:`abs(数字)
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
把多个序列按位置配对`},ku={assert:`assert 条件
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
生成器：每调用一次产出一个值`},Tu={collections:`collections.Counter(序列)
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
画折线图`},oh=["False","None","True","and","as","assert","async","await","break","class","continue","def","del","elif","else","except","finally","for","from","global","if","import","in","is","lambda","nonlocal","not","or","pass","raise","return","try","while","with","yield"],ah=["abs","all","any","bin","bool","bytearray","bytes","callable","chr","classmethod","compile","complex","delattr","dict","dir","divmod","enumerate","eval","exec","filter","float","format","frozenset","getattr","globals","hasattr","hash","help","hex","id","input","int","isinstance","issubclass","iter","len","list","locals","map","max","memoryview","min","next","object","oct","open","ord","pow","print","property","range","repr","reversed","round","set","setattr","slice","sorted","staticmethod","str","sum","super","tuple","type","vars","zip"],rh=["math","random","json","datetime","time","os","sys","re","string","collections","functools","itertools","typing","io","pathlib","copy","struct","enum","dataclasses","abc","ast","base64","hashlib","unittest","logging","traceback","inspect","threading","queue","subprocess","csv","xml","urllib","http","socket","sqlite3","tempfile","shutil","glob","signal","errno","getpass","platform","types","weakref","gc","matplotlib","numpy","pandas","scipy","sympy"],Eu=[{label:"ifmain",insertText:`if __name__ == "__main__":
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
异常处理模板：出错时不崩溃`}],lh={...ku,...wu,...Tu,...Object.fromEntries(Eu.filter(e=>e.usage).map(e=>[e.label,e.usage]))};function Iu(e){return lh[e]||null}function ch(e){const t=new Set,n=new Set,i=a=>{if(!a)return;const d=/(?:def|class)\s+([A-Za-z_]\w*)/g;let u;for(;u=d.exec(a);)n.add(u[1]);const m=/(?:import|from)\s+([A-Za-z_]\w*)|^([A-Za-z_]\w*)\s*=/gm;for(;u=m.exec(a);)u[1]&&t.add(u[1]),u[2]&&t.add(u[2])},o=a=>{for(const d of a)d.isFolder&&d.children?o(d.children):!d.isFolder&&d.name.endsWith(".py")&&i(d.content||"")};return o(e),{names:Array.from(t),callables:Array.from(n)}}function _a(e,t){let n=t;for(;n>0&&/[A-Za-z0-9_.]/.test(e[n-1]);)n--;let i=t;for(;i<e.length&&/[A-Za-z0-9_.]/.test(e[i]);)i++;return{word:e.slice(n,i),start:n,end:i}}function uh(e,t,n){const{word:i}=_a(e,t),o=i.toLowerCase(),a=new Set(n.callables),u=Array.from(new Set([...n.names,...n.callables])).map(v=>{const W=a.has(v);return{label:v,insertText:W?`${v}()`:v,kind:"identifier",detail:je(W?"completionDetailCallable":"completionDetailVariable"),caretOffset:W?v.length+1:v.length}}),m=[...Eu,...sh(),...oh.map(v=>({label:v,insertText:v,kind:"keyword",detail:je("completionDetailKeyword"),usage:ku[v],caretOffset:v.length})),...ah.map(v=>({label:v,insertText:`${v}()`,kind:"builtin",detail:je("completionDetailBuiltin"),usage:wu[v],caretOffset:v.length+1})),...rh.map(v=>({label:v,insertText:v,kind:"module",detail:je("completionDetailModule"),usage:Tu[v],caretOffset:v.length})),...u],_=new Set,k=[];for(const v of m)_.has(v.label)||(_.add(v.label),k.push(v));if(!o)return k;const R=k.filter(v=>v.label.toLowerCase().startsWith(o)),M=k.filter(v=>!v.label.toLowerCase().startsWith(o)&&v.label.toLowerCase().includes(o));return[...R,...M]}const dh=e=>{var t;return((t=e.match(/^[ \t]*/))==null?void 0:t[0])??""},ph=new Set(["and","as","assert","async","await","break","class","continue","def","del","elif","else","except","finally","for","from","global","if","import","in","is","lambda","nonlocal","not","or","pass","raise","return","try","while","with","yield"]),mh=["**=","//=",">>=","<<=","->","**","//","<<",">>","<=",">=","==","!=","+=","-=","*=","/=","%=","@=","&=","|=","^=","+","-","*","/","%","@","&","|","^","~","<",">","="],ac=e=>e>="0"&&e<="9",fh=/[\p{ID_Start}_]/u,hh=/[\p{ID_Continue}]/u,gh=e=>fh.test(e),vh=e=>hh.test(e),yh=(e,t)=>{var o;const n=e.slice(t),i=/^0[xX][0-9a-fA-F_]+|^0[oO][0-7_]+|^0[bB][01_]+/.exec(n);return i?i[0]:((o=/^(?:\d[\d_]*(?:\.[\d_]*)?|\.[\d_]+)(?:[eE][+-]?\d[\d_]*)?[jJ]?/.exec(n))==null?void 0:o[0])??n[0]},bh=(e,t)=>{let n=1,i=t;for(;i<e.length&&n>0;){const o=e[i];if(o==="{"){n++,i++;continue}if(o==="}"){n--,i++;continue}const a=Su(e,i);if(a){i+=a.text.length;continue}i++}return i},Su=(e,t)=>{let n=t;for(;n<e.length&&/[rRbBuUfF]/.test(e[n]);)n++;const i=e[n];if(i!=='"'&&i!=="'")return null;const o=/[fF]/.test(e.slice(t,n));if(e.startsWith(i.repeat(3),n)){const d=e.indexOf(i.repeat(3),n+3);return d===-1?{text:e.slice(t),openTriple:i}:{text:e.slice(t,d+3),openTriple:null}}let a=n+1;for(;a<e.length;){const d=e[a];if(d==="\\"){a+=2;continue}if(d===i)return{text:e.slice(t,a+1),openTriple:null};if(o&&d==="{"){if(e[a+1]==="{"){a+=2;continue}a=bh(e,a+1);continue}if(o&&d==="}"&&e[a+1]==="}"){a+=2;continue}a++}return{text:e.slice(t),openTriple:null}},_h=e=>{const t=[];let n=null,i=0;for(;i<e.length;){const o=e[i];if(o===" "||o==="	"||o==="\r"){i++;continue}if(o==="#"){t.push({kind:"comment",text:e.slice(i)});break}const a=Su(e,i);if(a){t.push({kind:"string",text:a.text}),a.openTriple&&(n=a.openTriple),i+=a.text.length;continue}if(e.startsWith("...",i)){t.push({kind:"name",text:"..."}),i+=3;continue}if(ac(o)||o==="."&&ac(e[i+1]??"")){const u=yh(e,i);t.push({kind:"number",text:u}),i+=u.length;continue}if(gh(o)){let u=i;for(;u<e.length&&vh(e[u]);)u++;t.push({kind:"name",text:e.slice(i,u)}),i=u;continue}if(o==="("||o==="["||o==="{"){t.push({kind:"open",text:o}),i++;continue}if(o===")"||o==="]"||o==="}"){t.push({kind:"close",text:o}),i++;continue}if(o===","||o===";"){t.push({kind:"sep",text:o}),i++;continue}if(o===":"){if(e[i+1]==="="){t.push({kind:"op",text:":="}),i+=2;continue}t.push({kind:"colon",text:":"}),i++;continue}if(o==="."){t.push({kind:"dot",text:"."}),i++;continue}const d=mh.find(u=>e.startsWith(u,i));t.push({kind:"op",text:d??o}),i+=(d??o).length}return{tokens:t,openTriple:n}},rc=e=>!!e&&(e.kind==="number"||e.kind==="string"||e.kind==="close"||e.kind==="name"&&!ph.has(e.text)),xh=e=>!!e&&(e.kind==="name"||e.kind==="number"||e.kind==="string"||e.kind==="close"),wh=(e,t=!1)=>{let n="",i=null,o=!1,a=!1;const d=[];for(const u of e){if(u.kind==="comment"){n+=(n?"  ":"")+u.text;break}let m=!1,_=!1;u.kind==="op"?(_=!rc(i)&&!(t&&!i),m=_?a||(i==null?void 0:i.kind)==="name":!0):u.kind==="open"?m=a||!rc(i)&&!!i&&i.kind!=="open"&&i.kind!=="dot"&&!o:u.kind==="name"||u.kind==="number"||u.kind==="string"?m=a||xh(i)&&!o:u.kind==="dot"&&(m=(i==null?void 0:i.kind)==="number"&&/^\d[\d_]*$/.test(i.text));const k=d[d.length-1],R=u.kind==="op"&&u.text==="="&&!!k&&!k.sawColon&&(k.bracket==="("||k.bracket==="[");if(R&&(m=!1),m&&n&&(n+=" "),n+=u.text,u.kind==="sep")a=!0;else if(u.kind==="colon"){const M=(k==null?void 0:k.bracket)==="[";k&&(k.sawColon=!0),a=!M}else u.kind==="open"?(d.push({bracket:u.text,sawColon:!1}),a=!1):u.kind==="close"?(d.pop(),a=!1):u.kind==="op"?a=!_&&!R:a=!1;i=u,o=u.kind==="op"&&_}return n},lc=(e,t=!1)=>{const n=_h(e);return{text:wh(n.tokens,t),openTriple:n.openTriple}},kh=e=>{let t=null,n=!1;return e.split(`
`).map(i=>{const o=i.endsWith("\r")?"\r":"",a=o?i.slice(0,-1):i;if(t){n=!1;const m=t.repeat(3),_=a.indexOf(m);if(_===-1)return i;const k=a.slice(0,_+m.length),R=lc(a.slice(_+m.length));return t=R.openTriple,(R.text?k+" "+R.text:k)+o}const d=dh(a),u=lc(a.slice(d.length),n);return n=/\\$/.test(a.trimEnd()),t=u.openTriple,d+u.text+o}).join(`
`)};let ro=null;const Qr=(e,t)=>{if(ro&&ro.doc===e&&ro.tabSize===t)return ro.state;const n=Qd.create({doc:e,extensions:[Yd,Jd.of(" ".repeat(t))]});return ro={doc:e,tabSize:t,state:n},n},Th=(e,t,n)=>Xd(new Zd(Qr(e,n)),Math.max(0,Math.min(t,e.length))),cc=(e,t,n)=>{if(t<=0)return!1;const o=Vd(Qr(e,n)).resolveInner(Math.min(t,e.length)-1,1);for(let a=o;a;a=a.parent)if(a.name==="String"||a.name==="FormatString")return a.to>=t;return!1},Eh=(e,t,n)=>{var a;const i=Th(e,t,n);if(i!==null)return i;const o=e.slice(e.lastIndexOf(`
`,t-1)+1,t);return((a=/^ */.exec(o))==null?void 0:a[0].length)??0},Ih=(e,t)=>{const n=e.includes(`\r
`)&&!e.replace(/\r\n/g,"").includes(`
`),i=n?e.replace(/\r\n/g,`
`):e,o=Qr(i,t),a=[];Kd(o,0,o.doc.length).iterChanges((m,_,k,R,M)=>{a.push({from:m,to:_,insert:M.toString()})});const d=a.filter(m=>i[m.from-2]!=="\\"),u=o.update({changes:o.changes(d)}).state.doc.toString();return n?u.replace(/\n/g,`\r
`):u},Pu=(e,t,n)=>{let i=e.lastIndexOf(`
`,t-1)+1;const o=n>t&&e[n-1]===`
`?n-1:n,a=[];for(;;){a.push(i);const d=e.indexOf(`
`,i);if(d===-1||d>=o)break;i=d+1}return a},uc=(e,t)=>{let n=0;for(const i of t)if(i.at<e){if(i.remove>0&&e<i.at+i.remove)return i.at+n;n+=i.insert.length-i.remove}else if(i.at===e&&i.remove===0)n+=i.insert.length;else break;return e+n},Cu=(e,t,n,i)=>{let o="",a=0;for(const d of t)o+=e.slice(a,d.at)+d.insert,a=d.at+d.remove;return{content:o+e.slice(a),start:uc(n,t),end:uc(i,t)}},Sh=(e,t,n,i)=>{const o=" ".repeat(i),a=t===n,d=e.lastIndexOf(`
`,t-1)+1,u=Pu(e,t,n).filter(m=>{const _=e.indexOf(`
`,m);return e.slice(m,_===-1?e.length:_).trim()!==""||a&&m===d}).map(m=>({at:m,remove:0,insert:o}));return Cu(e,u,t,n)},Ph=(e,t,n,i)=>{const o=Pu(e,t,n).flatMap(a=>{var m;const d=e.slice(a);if(d.startsWith("	"))return[{at:a,remove:1,insert:""}];const u=((m=/^ */.exec(d))==null?void 0:m[0].length)??0;return u?[{at:a,remove:Math.min(u,i),insert:""}]:[]});return Cu(e,o,t,n)},Ch=(e,t,n,i)=>{if(t!==n)return null;const o=e.lastIndexOf(`
`,t-1)+1,a=e.slice(o,t);if(!a||!/^ +$/.test(a))return null;const d=a.length%i||i,u=t-d;return{content:e.slice(0,u)+e.slice(t),start:u,end:u}},$h={class:"hover-syntax"},qh={key:0,class:"hover-desc"},Rh=ft({__name:"CodeUsageTooltip",props:{visible:{type:Boolean},syntax:{},description:{},x:{},y:{},fontSize:{}},setup(e){const t=e,n=q(()=>{const i=t.fontSize||14,o=i/15;return{fontSize:`${i}px`,left:`${t.x+12*o}px`,top:t.y>44*o?`${t.y-34*o}px`:`${t.y+16*o}px`}});return(i,o)=>(h(),ot(Rs,{to:"body"},[e.visible?(h(),g("div",{key:0,class:"code-hover-tooltip",style:Ft(n.value)},[s("div",$h,p(e.syntax),1),e.description?(h(),g("div",qh,p(e.description),1)):H("",!0)],4)):H("",!0)]))}}),$u=mt(Rh,[["__scopeId","data-v-25d67de1"]]);$n.registerLanguage("python",ep);$n.registerLanguage("javascript",tp);$n.registerLanguage("typescript",np);$n.registerLanguage("json",ip);$n.registerLanguage("xml",sp);$n.registerLanguage("css",op);$n.registerLanguage("markdown",ap);const Ah=200,dc=500;function xa(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function Lh(e){let t=0;for(const n of e){const i=n.codePointAt(0)||0,o=i>=4352&&i<=4447||i>=11904&&i<=42191||i>=44032&&i<=55203||i>=63744&&i<=64255||i>=65072&&i<=65135||i>=65280&&i<=65376||i>=65504&&i<=65510;t+=o?2:1}return t}function zh(e){const t=[],n=[];let i="",o=0;for(;o<e.length;){const a=e[o];if(a==="<"){const d=e.indexOf(">",o);if(d===-1){i+=e.slice(o);break}const u=e.slice(o,d+1);u.startsWith("</")?n.pop():u.endsWith("/>")||n.push(u),i+=u,o=d+1;continue}if(a===`
`){const d=n.map(u=>`</${u.slice(1).split(/[\s>]/)[0]}>`).reverse().join("");t.push(i+d),i=n.join(""),o+=1;continue}i+=a,o+=1}return t.push(i),t}function qu(e){let t=0;for(const n of e.split(`
`)){const i=Lh(n);i>t&&(t=i)}return t}function Oh(e){return{lines:e.split(`
`).map(xa),maxWidth:qu(e)}}function Dh(e,t){let n;try{n=$n.getLanguage(t)?$n.highlight(e,{language:t}).value:$n.highlightAuto(e).value}catch{n=xa(e)}const i=zh(n),o=e.split(`
`);for(;i.length<o.length;)i.push("");return i.length>o.length&&(i.length=o.length),{lines:i,maxWidth:qu(e)}}function Nh(e,t,n,i,o=Ah){const a=Math.floor(Math.max(0,e)/n),d=Math.ceil(Math.max(0,t)/n)+1,u=Math.max(0,a-o),m=Math.min(i,a+d+o);return{start:u,end:m,topPad:u*n,bottomPad:Math.max(0,(i-m)*n)}}function Mh(e,t,n){return e.slice(t,n).join(`
`)}class Fh{constructor(t=8){Be(this,"entries",new Map);this.maxEntries=t}get(t){const n=this.entries.get(t);return n?(this.entries.delete(t),this.entries.set(t,n),n):null}set(t,n){for(this.entries.has(t)&&this.entries.delete(t),this.entries.set(t,n);this.entries.size>this.maxEntries;){const i=this.entries.keys().next().value;if(i===void 0)break;this.entries.delete(i)}}delete(t){this.entries.delete(t)}clear(){this.entries.clear()}}const pc=new Fh;const Wh=64;async function Uh(e,t,n){let i=t,o=new TextEncoder().encode(i).length;for(let a=0;a<Wh;a+=1){const d=await ae.readFileChunk(e,o);if(!d.content)return{content:i,complete:!0};if(i+=d.content,d.nextOffset<=o)return{content:i,complete:!0};if(o=d.nextOffset,n!==void 0&&o>=n)return{content:i,complete:!0}}return{content:i,complete:!1}}function Bh(e){return!Number.isFinite(e)||e<=0?"0 B":e<1024?`${e} B`:e<1024*1024?`${(e/1024).toFixed(1)} KB`:`${(e/1024/1024).toFixed(1)} MB`}const vt=Si({active:!1,tabId:"",fromGroupId:"",label:"",x:0,y:0,target:null}),jh=()=>{vt.active=!1,vt.tabId="",vt.fromGroupId="",vt.label="",vt.x=0,vt.y=0,vt.target=null},Hh=["data-editor-group-id"],Gh=["disabled","title"],Vh=["data-group-id"],Kh={key:0,class:"tab-drop-line","aria-hidden":"true"},Qh=["onClick","onPointerdown","onContextmenu","onKeydown"],Yh={class:"material-symbols-rounded tab-icon"},Jh={class:"tab-name"},Xh={class:"tab-action-slot"},Zh=["title"],eg=["title","onClick"],tg={key:0,class:"tab-drop-line","aria-hidden":"true"},ng=["disabled","title"],ig=["title"],sg={class:"empty-editor-content"},og={key:2,class:"active-editor-view"},ag={key:0,class:"readonly-banner"},rg={class:"readonly-text"},lg={key:1,class:"find-replace-widget"},cg={class:"find-row"},ug={class:"find-search-bar"},dg=["placeholder","onKeydown"],pg={key:0,size:"medium",class:"find-badge"},mg=["title"],fg=["title"],hg=["title"],gg={key:0,class:"replace-row"},vg={class:"find-search-bar"},yg=["placeholder","onKeydown"],bg=["disabled","title"],_g={slot:"icon",class:"material-symbols-rounded"},xg=["disabled","title"],wg={slot:"icon",class:"material-symbols-rounded"},kg={key:1,class:"other-files-row"},Tg={class:"other-files-label"},Eg=["disabled"],Ig=["title","onMousedown"],Sg={class:"code-area-wrapper"},Pg=["innerHTML"],Cg=["innerHTML"],$g=["value","readonly"],qg=["onMouseenter","onMousedown","title"],Rg={class:"completion-kind"},Ag={class:"completion-label"},Lg={class:"completion-detail"},zg={class:"completion-footer"},Og=12,Zo=.25,Dg=ft({__name:"CodeEditor",props:{tabs:{},activeTabId:{},groupId:{},focused:{type:Boolean},showSplit:{type:Boolean,default:!0},tabDragEnabled:{type:Boolean,default:!0},splitHorizontal:{},splitVertical:{},config:{},workspaceFiles:{},workspaceRoot:{},codeTheme:{},initialCursors:{},command:{},commandActive:{type:Boolean}},emits:["select-tab","close-tab","split-group","contextmenu-tab","contextmenu-tabbar","tab-drop","content-change","save-tab","add-console-output","contextmenu-editor","cursor-change","show-toast","jump-to-file","undo-state","copy-result"],setup(e,{expose:t,emit:n}){var Xs;const{t:i,tf:o}=Ct(),a=e,d=n,u=E(null),m=E(null),_=E(null),k=q(()=>nt.isRunning.value),R=E(1),M=E(1),v=q(()=>a.tabs.find(f=>f.id===a.activeTabId)||null),W=E(!1),J=q(()=>a.showSplit&&a.workspaceFiles.length>0),re=q(()=>W.value?{orientation:"vertical",position:a.splitVertical||"after",title:i("splitEditorDown"),icon:a.splitVertical==="before"?"splitscreen_top":"splitscreen_bottom"}:{orientation:"horizontal",position:a.splitHorizontal||"after",title:i("splitEditorRight"),icon:a.splitHorizontal==="before"?"splitscreen_left":"splitscreen_right"}),O=f=>!f||f.endsWith(".py")?"python":f.endsWith(".js")?"javascript":f.endsWith(".ts")?"typescript":f.endsWith(".json")?"json":f.endsWith(".html")||f.endsWith(".htm")?"xml":f.endsWith(".css")?"css":f.endsWith(".md")?"markdown":"python",C=f=>{if(!f)return"code_blocks";const x=f.toLowerCase();return x.endsWith(".py")||x.endsWith(".js")||x.endsWith(".ts")||x.endsWith(".json")||x.endsWith(".html")||x.endsWith(".css")?"code_blocks":"text_snippet"},N=E(0);ze(()=>{var f;return(f=v.value)==null?void 0:f.content},()=>{N.value+=1});const K=q(()=>{var f;return Oh(((f=v.value)==null?void 0:f.content)||"")}),be=q(()=>{const f=v.value;return f?`${f.id}|${f.size??0}|${N.value}`:""}),Ie=E(null),qe=q(()=>{const f=Ie.value;return f&&f.key===be.value?f.blocks:null}),Se=E(null),he=q(()=>{const f=v.value,x=Se.value;if(!f||!x||x.tabId!==f.id)return null;const I=K.value.lines,$=new Array(I.length);let oe=0;for(let me=0;me<I.length;me+=1){const Te=x.blocks.lines[me];Te!==void 0&&x.escaped[me]===I[me]?($[me]=Te,oe+=1):$[me]=I[me]}return oe>0?{lines:$,maxWidth:K.value.maxWidth}:null}),X=q(()=>qe.value||he.value||K.value),L=q(()=>v.value&&K.value.lines.length||1),U=q(()=>{var f;return Math.max(1,(((f=a.config)==null?void 0:f.fontSize)||15)*1.5)}),se=q(()=>L.value>dc),fe=E(0),_e=E(0),Re=q(()=>{const f=L.value;return se.value?Nh(fe.value,_e.value,U.value,f):{start:0,end:f,topPad:0,bottomPad:0}}),ie=q(()=>Mh(X.value.lines,Re.value.start,Re.value.end)),j=q(()=>{const f=Re.value,x=se.value?` style="height:${Math.max(1,f.end-f.start)*U.value}px"`:"",I=f.topPad>0?`<div class="hl-spacer" style="height:${f.topPad}px"></div>`:"",$=f.bottomPad>0?`<div class="hl-spacer" style="height:${f.bottomPad}px"></div>`:"";return`${I}<div class="hl-block"${x}>${ie.value}</div>${$}`}),Y=q(()=>{var x;if(!se.value)return{};const f=(((x=a.config)==null?void 0:x.fontSize)||15)*.66;return{minWidth:`${Math.ceil(X.value.maxWidth*f)+240}px`}}),de=q(()=>{const{start:f,end:x}=Re.value,I=[];for(let $=f+1;$<=x;$+=1)I.push($);return I});let D=null,ee=0,le=0;const He=(f,x)=>{const I=v.value,$=Dh(x,O((I==null?void 0:I.name)||""));pc.set(f,$),Ie.value={key:f,blocks:$},Se.value=I?{tabId:I.id,escaped:x.split(`
`).map(xa),blocks:$}:null,it(()=>void 0)},ce=f=>{const x=v.value;if(!x)return;const I=be.value,$=pc.get(I);if($){Ie.value={key:I,blocks:$},Se.value={tabId:x.id,escaped:x.content.split(`
`).map(xa),blocks:$},it(()=>void 0);return}const oe=++ee;if(D!==null&&clearTimeout(D),L.value<=dc&&le<=Og){const me=performance.now();He(I,x.content),le=performance.now()-me;return}le*=.5,D=setTimeout(()=>{D=null,(typeof requestAnimationFrame=="function"?requestAnimationFrame:Te=>setTimeout(Te,0))(()=>{if(oe!==ee)return;const Te=v.value;!Te||be.value!==I||He(I,Te.content)})},f?0:40)};ze(()=>be.value,(f,x)=>{if(!f)return;const I=x?x.split("|")[0]:"";ce(!x||I!==f.split("|")[0])},{immediate:!0});const ue=q(()=>{const f=Math.max(2,String(L.value).length),x=(a.config.fontSize||15)*.6;return`${Math.max(48,Math.ceil(f*x)+14)}px`}),ve=q(()=>{const f=new Set;if(!Ht.value||!Mt.value||!v.value)return f;const x=v.value.content.split(`
`),I=Mt.value.toLowerCase();return x.forEach(($,oe)=>{$.toLowerCase().includes(I)&&f.add(oe+1)}),f}),xe=E(null),Pe=E(null),Ue=E(null),Ge=E(null);let ct=null;const Tt=()=>{const f=u.value;if(!f)return;const x=xe.value,I=Pe.value;if(x&&I){const me=f.scrollHeight>f.clientHeight;if(x.style.visibility=me?"visible":"hidden",me){const Te=x.clientHeight,Ae=Math.max(32,f.clientHeight/f.scrollHeight*Te),We=f.scrollHeight-f.clientHeight;I.style.height=`${Ae}px`,I.style.top=`${f.scrollTop/We*(Te-Ae)}px`}}const $=Ue.value,oe=Ge.value;if($&&oe){const me=f.scrollWidth>f.clientWidth;if($.style.visibility=me?"visible":"hidden",me){const Te=$.clientWidth,Ae=Math.max(32,f.clientWidth/f.scrollWidth*Te),We=f.scrollWidth-f.clientWidth;oe.style.width=`${Ae}px`,oe.style.left=`${f.scrollLeft/We*(Te-Ae)}px`}}},ne=()=>{var f,x;(f=xe.value)==null||f.classList.add("is-visible"),(x=Ue.value)==null||x.classList.add("is-visible"),clearTimeout(ct),ct=setTimeout(()=>{var I,$;(I=xe.value)==null||I.classList.remove("is-visible"),($=Ue.value)==null||$.classList.remove("is-visible")},800)},te=(f,x)=>{const I=u.value,$=x==="vertical"?xe.value:Ue.value,oe=x==="vertical"?Pe.value:Ge.value;if(!I||!$||!oe)return;f.preventDefault();const me=We=>{const at=$.getBoundingClientRect();if(x==="vertical"){const et=oe.offsetHeight,bt=I.scrollHeight-I.clientHeight,_t=bt>0?(We.clientY-at.top-et/2)/(at.height-et):0;I.scrollTop=Math.max(0,Math.min(1,_t))*bt}else{const et=oe.offsetWidth,bt=I.scrollWidth-I.clientWidth,_t=bt>0?(We.clientX-at.left-et/2)/(at.width-et):0;I.scrollLeft=Math.max(0,Math.min(1,_t))*bt}};me(f);const Te=We=>me(We),Ae=()=>{$.classList.remove("is-dragging"),window.removeEventListener("pointermove",Te),window.removeEventListener("pointerup",Ae),window.removeEventListener("pointercancel",Ae)};$.classList.add("is-dragging"),window.addEventListener("pointermove",Te),window.addEventListener("pointerup",Ae),window.addEventListener("pointercancel",Ae)},V=()=>{const f=u.value;f&&(_e.value=f.clientHeight,fe.value=f.scrollTop)};ze(()=>[be.value,L.value],()=>it(()=>V()));const A=()=>{mn(),gt.value&&u.value&&(yt.value=Ws(u.value.selectionStart)),u.value&&(fe.value=u.value.scrollTop,_e.value!==u.value.clientHeight&&(_e.value=u.value.clientHeight),m.value&&(m.value.scrollTop=u.value.scrollTop),_.value&&(_.value.scrollTop=u.value.scrollTop,_.value.scrollLeft=u.value.scrollLeft),yi.value&&(yi.value.scrollTop=u.value.scrollTop,yi.value.scrollLeft=u.value.scrollLeft),Tt(),ne())};ze(()=>{var f,x,I,$;return[(f=a.config)==null?void 0:f.fontSize,(x=a.config)==null?void 0:x.tabSize,a.codeTheme||((I=a.config)==null?void 0:I.codeTheme),($=v.value)==null?void 0:$.content]},()=>it(Tt));const S=()=>{if(!u.value)return;const f=u.value.value,x=u.value.selectionStart,I=f.substring(0,x).split(`
`);R.value=I.length,M.value=I[I.length-1].length+1;const $=v.value;$&&(dn.value[$.path]={line:R.value,col:M.value},T($.path,R.value,M.value)),gt.value&&!qt()&&pn()},F=(f,x,I,$=I)=>{const oe=u.value;if(oe){const me=oe.scrollTop;oe.value=x,oe.setSelectionRange(I,$),oe.scrollTop=me,S()}d("content-change",f,x)},b=(f,x)=>{const I=Math.min(f.length,x.length);let $=0;for(;$<I&&f[$]===x[$];)$++;let oe=0;for(;oe<I-$&&f[f.length-1-oe]===x[x.length-1-oe];)oe++;return x.length-oe},y=(f,x,I)=>{const $=f.substring(0,I),oe=$.split(`
`).length-1,me=I-($.lastIndexOf(`
`)+1),Te=Je(x),Ae=Te[Math.min(oe,Te.length-1)],We=oe+1<Te.length?Te[oe+1]-1:x.length;return Math.min(Ae+me,We)};let B=0,we=!1;const Fe=()=>(a.config.fontSize||15)*1.5,Je=f=>{const x=[0];for(let I=0;I<f.length;I++)f[I]===`
`&&x.push(I+1);return x},Ke=(f,x)=>{const I=u.value;if(!I)return;const $=I.value,oe=Je($),me=oe.length,Te=Math.min(Math.max(1,Math.min(f,x)),me),Ae=Math.min(Math.max(1,Math.max(f,x)),me),We=oe[Te-1],at=Ae<me?oe[Ae]:$.length;I.focus(),I.setSelectionRange(We,at),S()},wt=f=>{const x=m.value;if(!x)return 1;const I=x.getBoundingClientRect(),$=parseFloat(getComputedStyle(x).paddingTop)||0,oe=f-I.top-$+x.scrollTop,me=Math.floor(oe/Fe())+1;return Math.min(Math.max(1,me),L.value)},Et=f=>{we&&(f.preventDefault(),Ke(B,wt(f.clientY)))},Wt=()=>{we=!1,document.removeEventListener("mousemove",Et),document.removeEventListener("mouseup",Wt)},Hn=(f,x)=>{if(f.button===0){if(f.preventDefault(),f.shiftKey){B=R.value,Ke(B,x);return}B=x,we=!0,Ke(x,x),document.addEventListener("mousemove",Et),document.addEventListener("mouseup",Wt)}},dn=E({});let An=null;ze(()=>a.initialCursors,f=>{f&&Object.assign(dn.value,f)},{deep:!0,immediate:!0});const T=(f,x,I)=>{clearTimeout(An),An=setTimeout(()=>{d("cursor-change",{path:f,line:x,col:I})},400)},G=(f,x)=>{var _t,Rt;const I=u.value;if(!I)return;const $=I.value.split(`
`),oe=Math.max(1,Math.min(f,$.length));let me=0;for(let Gt=0;Gt<oe-1;Gt++)me+=(((_t=$[Gt])==null?void 0:_t.length)??0)+1;const Te=Math.max(1,x),Ae=Math.min(Te-1,((Rt=$[oe-1])==null?void 0:Rt.length)??0);me+=Ae,I.setSelectionRange(me,me);const We=getComputedStyle(I),at=parseFloat(We.fontSize)||15,et=parseFloat(We.paddingLeft)||12,bt=et+as(($[oe-1]??"").slice(0,Ae),We.font);bt-I.scrollLeft<et?I.scrollLeft=Math.max(0,bt-et):bt-I.scrollLeft>I.clientWidth-et&&(I.scrollLeft=Math.max(0,bt-I.clientWidth+et)),I.scrollTop=Math.max(0,(oe-3)*at*1.5),S()},z=f=>Bh(f||0),pe=q(()=>{const f=v.value;return!f||!f.readOnly?"":o("largeFileReadOnly",{size:z(f.truncatedBytes),loaded:z(new TextEncoder().encode(f.content).length)})}),Le=q(()=>{const f=v.value;return!f||!f.readOnly||!f.truncatedBytes?!1:new TextEncoder().encode(f.content).length<f.truncatedBytes}),$e=async()=>{const f=v.value,x=a.workspaceRoot;if(!(!f||!x))try{const I=`${x.replace(/[\\/]+$/,"")}${f.path}`,$=await Uh(I,f.content,f.truncatedBytes);$.content.length!==f.content.length&&(F(f.id,$.content,0,0),d("show-toast",i("largeFileLoaded")))}catch{d("show-toast",i("largeFileLoadFailed"))}},$t=f=>{const x=dn.value[f];it(()=>{const I=()=>G((x==null?void 0:x.line)??1,(x==null?void 0:x.col)??1);typeof requestAnimationFrame=="function"?requestAnimationFrame(I):setTimeout(I,0)})};ze(()=>a.activeTabId,()=>{const f=v.value;f&&$t(f.path)},{immediate:!0});const Ce=f=>{if(!v.value||!u.value||f.isComposing)return;if(gt.value){const me=!f.shiftKey&&!f.ctrlKey&&!f.metaKey&&!f.altKey;if(ht.value.length===0||!qt())pn();else if(me&&(f.key==="ArrowDown"||f.key==="ArrowUp")){f.preventDefault();const Ae=ht.value.length,We=f.key==="ArrowDown"?1:-1;It.value=(It.value+We+Ae)%Ae;return}else if(me&&(f.key==="Enter"||f.key==="Tab")){f.preventDefault(),Bs();return}else if(f.key==="Escape"){f.preventDefault(),pn();return}}if((f.ctrlKey||f.metaKey)&&!f.altKey){const me=f.key.toLowerCase();if(me==="z"){f.preventDefault(),f.shiftKey?ls():Po();return}if(me==="y"){f.preventDefault(),ls();return}}if((f.ctrlKey||f.metaKey)&&f.code==="Space"){f.preventDefault(),Us(!0);return}if(mi.has(f.key)||Ra.has(f.key)){f.preventDefault(),Io(f.key);return}if((f.ctrlKey||f.metaKey)&&f.key==="s"){f.preventDefault(),d("save-tab",v.value.id);return}if((f.ctrlKey||f.metaKey)&&f.key.toLowerCase()==="f"){f.preventDefault(),$o();return}if((f.ctrlKey||f.metaKey)&&f.key.toLowerCase()==="h"){f.preventDefault(),zi();return}if((f.ctrlKey||f.metaKey)&&f.key==="Enter"){f.preventDefault(),Ri();return}if(f.shiftKey&&f.altKey&&!f.ctrlKey&&!f.metaKey&&f.key.toLowerCase()==="f"){f.preventDefault(),an();return}const x=u.value,I=x.selectionStart,$=x.selectionEnd,oe=x.value;if(!(!f.shiftKey&&Ut.has(f.key)&&I===$&&!cc(oe,I,Qn())&&fn(f,oe,I))){if(f.key==="Backspace"){const me=Ch(oe,I,$,Qn());if(me){f.preventDefault(),F(v.value.id,me.content,me.start);return}}if(f.key==="Tab"){f.preventDefault();const me=f.shiftKey?Ph(oe,I,$,Qn()):Sh(oe,I,$,Qn());F(v.value.id,me.content,me.start,me.end);return}if(f.key==="Enter"){f.preventDefault();const me=I===$?oe:oe.substring(0,I)+oe.substring($),Te=" ".repeat(Eh(me,I,Qn())),Ae=oe.substring(0,I)+`
`+Te+oe.substring($);F(v.value.id,Ae,I+1+Te.length);return}}},Me=f=>{if(!v.value)return;const x=f.target;d("content-change",v.value.id,x.value),S(),Us(!1)},ht=E([]),It=E(0),gt=E(!1),yt=E({left:0,top:0}),wn=E({start:0,end:0}),Ns=E(null),Ms=E(null),qt=()=>{const f=u.value;return!!f&&f.selectionStart===wn.value.end&&f.selectionEnd===wn.value.end},qa=(f,x)=>{f&&x===It.value&&(Ms.value=f)},Fs=()=>{const f=Ns.value,x=Ms.value;if(!f||!x)return;const I=f.scrollTop,$=x.offsetTop,oe=$+x.offsetHeight;$<I?f.scrollTop=$:oe>I+f.clientHeight&&(f.scrollTop=oe-f.clientHeight)};ze(It,()=>{it(Fs)});const pn=()=>{gt.value=!1,ht.value=[]};ze(()=>{var f;return(f=a.config)==null?void 0:f.fontSize},()=>{gt.value&&pn()});let en=null;const as=(f,x)=>{if(!f)return 0;if(typeof document>"u")return f.length*9;en||(en=document.createElement("canvas"));const I=en.getContext("2d");return I?(I.font=x,I.measureText(f).width):f.length*9},Ws=f=>{const x=u.value,I=x==null?void 0:x.parentElement;if(!x||!I)return{left:12,top:12};const me=x.value.slice(0,f).split(`
`),Te=me.length-1,Ae=me[Te].length,We=getComputedStyle(x),et=(parseFloat(We.fontSize)||15)*1.5,bt=We.font,_t=parseFloat(We.paddingTop)||12,Gt=(parseFloat(We.paddingLeft)||12)+as(me[Te].slice(0,Ae),bt)-x.scrollLeft,nn=_t+Te*et-x.scrollTop,vn=I.clientHeight,ti=I.clientWidth,yn=300,Di=Math.min(Math.max(ht.value.length,1),8)*30+10;let wi=nn+et+4;return wi+Di>vn-8&&(wi=Math.max(4,nn-Di-4)),{left:Math.max(4,Math.min(Gt,ti-yn-4)),top:wi}},Us=(f=!1)=>{const x=u.value;if(!x||!v.value)return;const I=x.selectionStart,{word:$,start:oe,end:me}=_a(x.value,I);if(!f&&!$){pn();return}if(!f&&cc(x.value,I,Qn())){pn();return}const Te=ch(a.workspaceFiles),Ae=uh(x.value,I,Te);if(Ae.length===0){pn();return}ht.value=Ae,It.value=0,gt.value=!0,wn.value={start:oe,end:me},it(()=>{yt.value=Ws(I),Fs()})},Bs=()=>{const f=u.value,x=ht.value[It.value],I=qt();if(pn(),!f||!x||!v.value||!I)return;const{start:$,end:oe}=wn.value,me=f.value.slice(0,$)+x.insertText+f.value.slice(oe);f.focus(),F(v.value.id,me,$+(x.caretOffset??x.insertText.length))},kn=E({visible:!1,syntax:"",description:"",x:0,y:0});let Gn=0;const mn=()=>{kn.value.visible&&(kn.value.visible=!1)},pi=f=>{cancelAnimationFrame(Gn),Gn=requestAnimationFrame(()=>To(f))},To=f=>{const x=u.value,I=x==null?void 0:x.parentElement;if(!x||!I||!v.value){mn();return}if(gt.value){mn();return}const $=getComputedStyle(x),me=(parseFloat($.fontSize)||15)*1.5,Te=parseFloat($.paddingTop)||12,Ae=parseFloat($.paddingLeft)||12,We=I.getBoundingClientRect(),at=f.clientY-We.top-Te+x.scrollTop,et=f.clientX-We.left-Ae+x.scrollLeft,bt=Math.floor(at/me),_t=x.value.split(`
`);if(bt<0||bt>=_t.length){mn();return}const Rt=_t[bt];if(!Rt){mn();return}en||(en=document.createElement("canvas"));const Gt=en.getContext("2d");if(!Gt){mn();return}Gt.font=$.font;const nn=Gt.measureText(" ").width*(a.config.tabSize||4);let vn=0,ti=0;for(let Vt=0;Vt<Rt.length;Vt++){const Uo=Rt[Vt]==="	"?nn:Gt.measureText(Rt[Vt]).width;if(et<ti+Uo/2){vn=Vt;break}ti+=Uo,vn=Vt+1}if(vn>=Rt.length){mn();return}const yn=tn.value.find(Vt=>Vt.line===bt+1&&vn+1>=Vt.col&&(Vt.endLine>Vt.line||vn+1<=Vt.endCol));if(yn){const Vt=yn.severity==="error"?i("diagnosticsErrorLabel"):i("diagnosticsWarningLabel");kn.value={visible:!0,syntax:yn.code?`${Vt} · ${yn.code}`:Vt,description:yn.message,x:f.clientX,y:f.clientY};return}const{word:Di}=_a(Rt,vn),wi=Di?Iu(Di):null;if(!wi){mn();return}const Zs=wi.split(`
`);kn.value={visible:!0,syntax:Zs[0],description:Zs.slice(1).join(`
`),x:f.clientX,y:f.clientY}},mi=new Set(["(","[","{",'"',"'","`"]),Ra=new Set([")","]","}"]),Eo={"(":")","[":"]","{":"}",'"':'"',"'":"'","`":"`"},Aa={")":"(","]":"[","}":"{"},Io=f=>{pn();const x=u.value;if(!x||!v.value)return;const I=x.value,$=x.selectionStart,oe=x.selectionEnd;if($!==oe){const Ae=Eo[f]??f,We=I.slice($,oe),at=I.slice(0,$)+f+We+Ae+I.slice(oe);x.focus(),F(v.value.id,at,oe+f.length+Ae.length);return}if(Aa[f]&&I[$]===f){x.setSelectionRange($+1,$+1),S();return}if((f==='"'||f==="'"||f==="`")&&I[$]===f){x.setSelectionRange($+1,$+1),S();return}const me=Eo[f]??f,Te=I.slice(0,$)+f+me+I.slice(oe);x.focus(),F(v.value.id,Te,$+1)},Ut=new Set(["=","+","-","*","/","%","<",">","!","&","|","^",",",":"]),So=new Set(["=","+","-","*","/","%","<",">","!","&","|","^"]),fn=(f,x,I)=>{const $=u.value;if(!$||!v.value)return!1;const oe=f.key,me=x[I-1]||"",Te=x[I]||"";let Ae="",We="";if(oe===",")Te&&!/[\s)\]}]/.test(Te)&&(We=" ");else if(oe===":")Te&&!/[\s)\]}#]/.test(Te)&&(We=" ");else{const bt=!me||me===`
`||me===" "||me==="	"||me==="("||me==="["||me==="{"||me===","||me===":"||So.has(me),_t=!Te||Te===`
`||Te===" "||Te==="	"||Te===")"||Te==="]"||Te==="}"||Te===","||Te===";";bt||(Ae=" "),_t||(We=" ")}if(!Ae&&!We)return!1;f.preventDefault();const at=Ae+oe+We,et=x.slice(0,I)+at+x.slice(I);return $.focus(),F(v.value.id,et,I+Ae.length+1),!0},qi=f=>{switch(f){case"keyword":return i("kindKeyword");case"builtin":return i("kindBuiltin");case"module":return i("kindModule");case"snippet":return i("kindSnippet");default:return i("kindIdentifier")}};ze(()=>a.activeTabId,pn);const Ri=async()=>{var x;if(!v.value||k.value)return;d("add-console-output",{id:Qe(),type:"system",text:o("infoExtractingFile",{name:`${v.value.name}...`}),timestamp:new Date().toLocaleTimeString()});const f=v.value.content;await nt.runCode(f,a.workspaceFiles,I=>{d("add-console-output",I)},(x=a.config)==null?void 0:x.demoMode)},rs=async()=>{await nt.stop()},on=E({});let fi=null;const La=q(()=>{if(!a.activeTabId)return!1;const f=on.value[a.activeTabId];return!!f&&f.index>0}),za=q(()=>{if(!a.activeTabId)return!1;const f=on.value[a.activeTabId];return!!f&&f.index<f.stack.length-1}),Po=()=>{var x;if(!v.value)return;js();const f=on.value[v.value.id];f&&f.index>0&&(f.index--,(x=u.value)==null||x.focus(),F(v.value.id,f.stack[f.index],b(v.value.content,f.stack[f.index])))},ls=()=>{var x;if(!v.value)return;js();const f=on.value[v.value.id];f&&f.index<f.stack.length-1&&(f.index++,(x=u.value)==null||x.focus(),F(v.value.id,f.stack[f.index],b(v.value.content,f.stack[f.index])))},js=()=>{var oe;clearTimeout(fi),fi=null;const f=a.activeTabId,x=(oe=v.value)==null?void 0:oe.content;if(!f||x===void 0)return;const I=on.value[f];if(!I){on.value[f]={stack:[x],index:0};return}if(x===I.stack[I.index])return;const $=I.stack.slice(0,I.index+1);$.push(x),$.length>50&&$.shift(),on.value[f]={stack:$,index:$.length-1}};ze(()=>{var f;return[a.activeTabId,(f=v.value)==null?void 0:f.content]},([f,x])=>{if(!f||x===void 0)return;const I=f,$=x;if(!on.value[I]){on.value[I]={stack:[$],index:0};return}$!==on.value[I].stack[on.value[I].index]&&(clearTimeout(fi),fi=setTimeout(js,250))},{immediate:!0});const Oa=f=>{if(a.config.enableWheelZoom!==!1&&(f.ctrlKey||f.metaKey)){f.preventDefault();const x=a.config.fontSize||15;f.deltaY<0?a.config.fontSize=Math.min(24,x+1):f.deltaY>0&&(a.config.fontSize=Math.max(12,x-1))}},Ht=E(!1),hn=E(!1),Mt=E(""),Ai=E(""),Nn=E(null),Ln=E(0),Bt=q(()=>{if(!Mt.value||!v.value)return[];const f=v.value.content,x=Mt.value.toLowerCase(),I=[];let $=0;for(;($=f.toLowerCase().indexOf(x,$))!==-1;)I.push($),$+=Math.max(1,x.length);return I}),Vn=q(()=>Bt.value.length===0?0:Ln.value+1),Li=q(()=>{if(!Ht.value||!Mt.value||Bt.value.length===0)return null;const f=Bt.value[Ln.value];return f===void 0||!v.value?null:v.value.content.substring(0,f).split(`
`).length});ze([Mt,()=>{var f;return(f=v.value)==null?void 0:f.id}],()=>{Ln.value=0,Bt.value.length>0&&hi(0,!1)});const hi=(f,x=!1)=>{if(!u.value||Bt.value.length===0)return;const I=Bt.value.length,$=(f%I+I)%I;Ln.value=$;const oe=Bt.value[$],me=Mt.value.length;x&&u.value.focus(),u.value.setSelectionRange(oe,oe+me),S();const Ae=u.value.value.substring(0,oe).split(`
`).length,at=(a.config.fontSize||15)*1.5,et=Math.max(0,(Ae-4)*at);u.value.scrollTop=et,A()},Co=f=>{const x=f.target;Ia(x)&&ts(x)},$o=()=>{Ht.value=!0,hn.value=!1,it(()=>{Nn.value&&ts(Nn.value),Bt.value.length>0&&hi(Ln.value)})},zi=()=>{Ht.value=!0,hn.value=!0,it(()=>{Nn.value&&ts(Nn.value),Bt.value.length>0&&hi(Ln.value)})},Hs=()=>{Ht.value=!1,hn.value=!1},cs=async()=>{if(!u.value||!v.value)return;const f=u.value,x=f.selectionStart,I=f.selectionEnd,$=f.value.substring(x,I),oe=await $s($||f.value);d("show-toast",i(oe?$?"toastCopiedSelection":"toastCopiedAll":"toastCopyFailed"))},Da=async()=>{if(!u.value)return!1;const f=u.value,x=f.selectionStart,I=f.selectionEnd;return x===I?!1:$s(f.value.substring(x,I))},Na=async()=>{if(!u.value||!v.value)return;const f=u.value,x=f.selectionStart,I=f.selectionEnd;if(x!==I){const $=f.value;if(!await $s($.substring(x,I))){d("show-toast",i("toastCopyFailed"));return}const me=$.substring(0,x)+$.substring(I);F(v.value.id,me,x)}else d("show-toast",i("toastSelectToCut"))},Ma=async()=>{if(!u.value||!v.value)return;const f=u.value,x=await nf();if(x!==null){if(x.length===0)return;const I=f.selectionStart,$=f.selectionEnd,oe=f.value,me=oe.substring(0,I)+x+oe.substring($);F(v.value.id,me,I+x.length);return}try{f.focus(),document.execCommand("paste")||d("show-toast",i("toastClipboardUnavailable"))}catch{d("show-toast",i("toastClipboardUnavailable"))}},Kn=()=>{Bt.value.length!==0&&hi(Ln.value+1)},Fa=()=>{Bt.value.length!==0&&hi(Ln.value-1)},Gs=()=>{if(!u.value||!v.value||!Mt.value)return;const f=u.value,x=f.selectionStart,I=f.selectionEnd;if(f.value.substring(x,I).toLowerCase()===Mt.value.toLowerCase()){const oe=f.value.substring(0,x)+Ai.value+f.value.substring(I);F(v.value.id,oe,x+Ai.value.length),Kn()}else Kn()},qo=()=>{if(!v.value||!Mt.value)return;const f=new RegExp(Mt.value.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),"gi"),x=v.value.content,I=x.replace(f,Ai.value),$=u.value;F(v.value.id,I,$?y(x,I,$.selectionStart):0)},Wa=[".py",".txt",".md",".json",".js",".ts"],us=q(()=>{const f={count:0,first:null};if(!Mt.value||!Ht.value||!v.value)return f;const x=Mt.value.toLowerCase(),I=v.value.path;let $=0,oe=null;const me=Te=>{for(const Ae of Te){if(Ae.isFolder){Ae.children&&me(Ae.children);continue}if(Ae.path===I)continue;const We=Ae.name.toLowerCase();if(!Wa.some(et=>We.endsWith(et)))continue;(Ae.content||"").split(`
`).forEach((et,bt)=>{et.toLowerCase().includes(x)&&($++,oe||(oe={file:Ae,line:bt+1}))})}};return me(a.workspaceFiles),{count:$,first:oe}}),Ua=()=>{const{first:f}=us.value;f&&d("jump-to-file",{file:f.file,line:f.line})},Ba=f=>{const x=u.value;x&&it(()=>{var Te;const I=x.value.split(`
`),$=Math.max(1,Math.min(f,I.length));let oe=0;for(let Ae=0;Ae<$-1;Ae++)oe+=(((Te=I[Ae])==null?void 0:Te.length)??0)+1;x.focus(),x.setSelectionRange(oe,oe);const me=a.config.fontSize||15;x.scrollTop=Math.max(0,($-4)*me*1.5),S(),A()})},Qn=()=>a.config.tabSize||4,an=()=>{if(!v.value)return;if(!v.value.name.endsWith(".py")){d("show-toast",i("formatDocPythonOnly"));return}const f=v.value.content,x=Ih(kh(f),Qn());if(x!==f){const I=u.value;F(v.value.id,x,I?y(f,x,I.selectionStart):0)}d("show-toast",i("formattedDoc"))},tn=q(()=>{var x;const f=a.activeTabId;return f?((x=Yt.byTab[f])==null?void 0:x.list)??[]:[]}),gi=q(()=>a.config.diagnosticsEnabled!==!1),ds=q(()=>a.config.diagnosticsLevel==="full"?"full":"syntax");let Tn=null;const ps=new Map,Mn=new Map,ms=new Map,Oi=async f=>{if(!f.id)return;if(!f.name.endsWith(".py")||!gi.value){ps.delete(f.id),Pi(f.id);return}if(ps.get(f.id)===f.content||Mn.get(f.id)===f.content)return;const x=(ms.get(f.id)??0)+1;ms.set(f.id,x),Mn.set(f.id,f.content);const I=await nt.analyze(f.content,ds.value);Mn.get(f.id)===f.content&&Mn.delete(f.id),ms.get(f.id)===x&&I&&(ps.set(f.id,f.content),Np(f.id,f.name,I,f.path))},Vs=()=>{for(const f of a.tabs)Oi(f)},ja=()=>{Tn!==null&&(clearTimeout(Tn),Tn=null);const f=v.value;if(f){if(!f.name.endsWith(".py")||!gi.value){Pi(f.id);return}Tn=setTimeout(()=>{Tn=null,Oi(f)},480)}},Ro=(f,x)=>{it(()=>{var $;G(f,x),($=u.value)==null||$.focus();const I=v.value;I&&d("cursor-change",{path:I.path,line:f,col:x})})},vi=q(()=>{const f=new Map;for(const x of tn.value)x.severity==="error"?f.set(x.line,"error"):f.has(x.line)||f.set(x.line,x.severity);return f}),Ze=f=>tn.value.filter(I=>I.line===f).map(I=>I.code?`[${I.code}] ${I.message}`:I.message).join(`
`),Ao=q(()=>{var me;const f=((me=v.value)==null?void 0:me.content)||"",x=new Uint8Array(f.length);if(!tn.value.length||!f)return x;const I=[0];for(let Te=0;Te<f.length;Te+=1)f[Te]===`
`&&I.push(Te+1);const $=(Te,Ae)=>{const We=I[Math.min(Math.max(Te-1,0),I.length-1)]??f.length;return Math.min(f.length,We+Math.max(0,Ae-1))},oe=Te=>{const Ae=I[Te];if(Ae===void 0)return f.length;let We=Ae-1;return We>0&&f[We-1]==="\r"&&(We-=1),Math.max(0,We)};for(const Te of tn.value){const Ae=Te.severity==="error"?2:1,We=$(Te.line,Te.col);if(Te.endLine<=Te.line){const et=Math.min(Math.max(We+1,$(Te.line,Te.endCol)),oe(Te.line));x.fill(Ae,We,et);continue}x.fill(Ae,We,oe(Te.line));const at=Math.min(Te.endLine,Te.line+2);for(let et=Te.line+1;et<=at;et+=1){const bt=$(et,1),_t=et===Te.endLine?Math.min($(et,Te.endCol),oe(et)):oe(et);_t>bt&&x.fill(Ae,bt,_t)}}return x});ze(()=>a.tabs.map(f=>f.id).join("|"),()=>Vs(),{immediate:!0}),ze(()=>a.activeTabId,()=>{const f=v.value;f&&Oi(f)},{immediate:!0}),ze(()=>{var f;return(f=v.value)==null?void 0:f.content},()=>ja()),ze([gi,ds],()=>{if(ps.clear(),Mn.clear(),!gi.value){for(const f of a.tabs)Pi(f.id);return}Vs()});const yi=E(null),Ha=q(()=>{var I;const f=((I=v.value)==null?void 0:I.content)||"",x=[0];for(let $=0;$<f.length;$+=1)f[$]===`
`&&x.push($+1);return{code:f,marks:Ao.value,starts:x}}),fs=q(()=>{const{code:f,marks:x,starts:I}=Ha.value;if(!f)return"";const{start:$,end:oe}=Re.value,me=I[$]??f.length,Te=Math.min(f.length,I[oe]??f.length);let Ae="";for(let We=me;We<Te;We+=1){let at=f[We];at==="&"?at="&amp;":at==="<"?at="&lt;":at===">"&&(at="&gt;"),x[We]===2?Ae+=`<span class="diag-mark diag-error">${at}</span>`:x[We]===1?Ae+=`<span class="diag-mark diag-warning">${at}</span>`:Ae+=at}return Ae}),Ga=q(()=>{const f=Re.value,x=se.value?` style="height:${Math.max(1,f.end-f.start)*U.value}px"`:"",I=f.topPad>0?`<div class="hl-spacer" style="height:${f.topPad}px"></div>`:"",$=f.bottomPad>0?`<div class="hl-spacer" style="height:${f.bottomPad}px"></div>`:"";return`${I}<div class="hl-block"${x}>${fs.value}</div>${$}`}),Va=(f,x)=>{var I;switch(f){case"find":$o();break;case"replace":zi();break;case"copy":cs();break;case"cut":Na();break;case"paste":Ma();break;case"copySelection":Da().then($=>d("copy-result",$));break;case"focus":(I=u.value)==null||I.focus();break;case"reveal":typeof x=="number"&&Ba(x);break;case"pluginInsertText":case"pluginReplaceSelection":{if(typeof x!="string"||!v.value)break;const $=u.value,oe=v.value.content,me=$?$.selectionStart:oe.length,Te=$?$.selectionEnd:oe.length,Ae=oe.slice(0,me)+x+oe.slice(Te);F(v.value.id,Ae,me+x.length);break}}};let Lo=((Xs=a.command)==null?void 0:Xs.seq)??0;ze(()=>{var f;return(f=a.command)==null?void 0:f.seq},f=>{!f||f===Lo||!a.command||(Lo=f,a.commandActive!==!1&&Va(a.command.cmd,a.command.arg))}),ze([La,za],([f,x])=>d("undo-state",{canUndo:f,canRedo:x}),{immediate:!0}),t({runCode:Ri,stopCode:rs,undo:Po,redo:ls,formatDocument:an,jumpTo:Ro});const Yn=E(null),bi=E(!1),_i=E(!1),hs=E(!1),xi=()=>{const f=Yn.value;f&&(hs.value=f.scrollWidth>f.clientWidth+1,bi.value=f.scrollLeft>1,_i.value=f.scrollLeft<f.scrollWidth-f.clientWidth-1)},zo=f=>{var x;(x=Yn.value)==null||x.scrollBy({left:f*240,behavior:"smooth"})},gn=f=>{if(f.ctrlKey||f.metaKey)return;const x=Yn.value;if(!x)return;const I=Math.abs(f.deltaY)>=Math.abs(f.deltaX)?f.deltaY:f.deltaX;if(!I)return;f.preventDefault();const $=f.deltaMode===1?16:f.deltaMode===2?x.clientWidth:1;x.scrollLeft+=I*$,xi()},Oo=(f,x)=>{f.target===f.currentTarget&&(f.key!=="Enter"&&f.key!==" "||(f.preventDefault(),d("select-tab",x)))};let jt=null;const Ks=E(!1),Qs=(f,x)=>{for(const We of document.querySelectorAll(".editor-tabs-wrap")){const at=We.getBoundingClientRect();if(f<at.left||f>at.right||x<at.top||x>at.bottom)continue;const et=We.querySelector(".editor-tabs-bar"),bt=(et==null?void 0:et.dataset.groupId)||"";if(!et||!bt)continue;const _t=et.getBoundingClientRect(),Rt=[...et.querySelectorAll(".editor-tab-item")];let Gt=Rt.length;for(let nn=0;nn<Rt.length;nn++){const vn=Rt[nn].getBoundingClientRect();if(f<vn.left+vn.width/2){Gt=nn;break}}return f<_t.left-8&&(Gt=0),{kind:"tab",groupId:bt,index:Gt}}const I=document.elementFromPoint(f,x),$=I==null?void 0:I.closest("[data-editor-group-id]"),oe=($==null?void 0:$.dataset.editorGroupId)||"";if(!$||!oe)return null;if(oe===a.groupId&&a.tabs.length<=1)return{kind:"group",groupId:oe,edge:"center"};const me=$.getBoundingClientRect(),Te=(f-me.left)/Math.max(1,me.width),Ae=(x-me.top)/Math.max(1,me.height);return Te<Zo?{kind:"group",groupId:oe,edge:"left"}:Te>1-Zo?{kind:"group",groupId:oe,edge:"right"}:Ae<Zo?{kind:"group",groupId:oe,edge:"top"}:Ae>1-Zo?{kind:"group",groupId:oe,edge:"bottom"}:{kind:"group",groupId:oe,edge:"center"}},Do=()=>{window.removeEventListener("pointermove",gs),window.removeEventListener("pointerup",Jn),window.removeEventListener("pointercancel",Jn)},Ys=f=>{const x=jt,I=vt.target,$=vt.fromGroupId;jt=null,Do(),document.body.classList.remove("is-tab-dragging");const oe=!!(x!=null&&x.dragging);jh(),!(!oe||f||!x||!I)&&(Ks.value=!0,setTimeout(()=>{Ks.value=!1},0),d("tab-drop",{tabId:x.tabId,fromGroupId:$,target:I}))},gs=f=>{if(!jt)return;const x=f.clientX-jt.startX,I=f.clientY-jt.startY;if(!jt.dragging){if(Math.hypot(x,I)<jt.threshold)return;jt.dragging=!0,vt.active=!0,vt.tabId=jt.tabId,vt.fromGroupId=a.groupId,vt.label=jt.label,document.body.classList.add("is-tab-dragging")}vt.x=f.clientX,vt.y=f.clientY,vt.target=Qs(f.clientX,f.clientY),f.preventDefault()},Jn=()=>Ys(!1),No=(f,x)=>{f.button===0&&(f.target.closest(".tab-close-btn")||(d("select-tab",x.id),a.tabDragEnabled!==!1&&(jt={tabId:x.id,label:x.name,startX:f.clientX,startY:f.clientY,dragging:!1,threshold:f.pointerType==="mouse"?5:12},window.addEventListener("pointermove",gs),window.addEventListener("pointerup",Jn),window.addEventListener("pointercancel",Jn))))},Mo=f=>{Ks.value||d("select-tab",f)},Fn=f=>{var x;return vt.active&&((x=vt.target)==null?void 0:x.kind)==="tab"&&vt.target.groupId===a.groupId&&vt.target.index===f},En=q(()=>{var f;return vt.active&&((f=vt.target)==null?void 0:f.kind)==="group"&&vt.target.groupId===a.groupId?vt.target.edge:null}),Xn=q(()=>{switch(En.value){case"left":return{left:"0%",top:"0%",width:"50%",height:"100%"};case"right":return{left:"50%",top:"0%",width:"50%",height:"100%"};case"top":return{left:"0%",top:"0%",width:"100%",height:"50%"};case"bottom":return{left:"0%",top:"50%",width:"100%",height:"50%"};case"center":return{left:"0%",top:"0%",width:"100%",height:"100%"};default:return null}});ze(()=>[a.tabs.length,a.activeTabId],()=>{it(xi)},{deep:!0}),ze(()=>a.tabs.map(f=>`${f.id}:${f.name}`).join("|"),()=>it(xi));let Zn=null,ei=null;const Fo=f=>{f.key==="Alt"&&(W.value=!0)},Js=f=>{f.key==="Alt"&&(W.value=!1)},Wo=()=>{W.value=!1};return Zt(()=>{xi(),window.addEventListener("keydown",Fo),window.addEventListener("keyup",Js),window.addEventListener("blur",Wo);const f=Yn.value;f&&(Zn=new ResizeObserver(xi),Zn.observe(f)),it(()=>{Tt(),V(),u.value&&!ei&&(ei=new ResizeObserver(()=>{Tt(),V()}),ei.observe(u.value))})}),un(()=>{Tn!==null&&(clearTimeout(Tn),Tn=null);for(const f of a.tabs)Pi(f.id);window.removeEventListener("keydown",Fo),window.removeEventListener("keyup",Js),window.removeEventListener("blur",Wo),Zn==null||Zn.disconnect(),Zn=null,ei==null||ei.disconnect(),ei=null,clearTimeout(ct),Wt(),Do(),document.body.classList.remove("is-tab-dragging")}),(f,x)=>{var I;return h(),g("div",{class:"code-editor-container","data-editor-group-id":e.groupId},[e.tabs.length>0?(h(),g("div",{key:0,class:"editor-tabs-wrap",onContextmenu:x[3]||(x[3]=rt($=>d("contextmenu-tabbar",{event:$,groupId:e.groupId}),["prevent","stop"])),onWheel:gn},[hs.value?(h(),g("m3e-icon-button",{key:0,class:"tabs-scroll-btn",variant:"standard",width:"narrow",size:"extra-small",disabled:!bi.value,title:l(i)("tabScrollLeft"),onClick:x[0]||(x[0]=$=>zo(-1))},[...x[11]||(x[11]=[s("span",{class:"material-symbols-rounded"},"keyboard_double_arrow_left",-1)])],8,Gh)):H("",!0),s("div",{ref_key:"tabsBarRef",ref:Yn,class:"editor-tabs-bar","data-group-id":e.groupId,onScroll:xi},[(h(!0),g(ge,null,Ne(e.tabs,($,oe)=>(h(),g(ge,{key:$.id},[Fn(oe)?(h(),g("span",Kh)):H("",!0),s("div",{class:De(["editor-tab-item",{"is-active":$.id===e.activeTabId,"is-dragging":l(vt).active&&l(vt).tabId===$.id}]),role:"button",tabindex:"0",onClick:me=>Mo($.id),onPointerdown:me=>No(me,$),onContextmenu:rt(me=>d("contextmenu-tab",{event:me,tabId:$.id,groupId:e.groupId}),["prevent","stop"]),onKeydown:me=>Oo(me,$.id)},[s("span",Yh,p(C($.name)),1),s("span",Jh,p($.name),1),s("span",Xh,[$.isDirty?(h(),g("span",{key:0,class:"dirty-dot",title:l(i)("tabUnsavedTitle")},null,8,Zh)):H("",!0),s("m3e-icon-button",{class:"tab-close-btn",variant:"standard",width:"narrow",size:"extra-small",title:l(i)("tabCloseTitle"),onClick:rt(me=>d("close-tab",$.id),["stop"])},[...x[12]||(x[12]=[s("span",{class:"material-symbols-rounded"},"close",-1)])],8,eg)])],42,Qh)],64))),128)),Fn(e.tabs.length)?(h(),g("span",tg)):H("",!0)],40,Vh),hs.value?(h(),g("m3e-icon-button",{key:1,class:"tabs-scroll-btn",variant:"standard",width:"narrow",size:"extra-small",disabled:!_i.value,title:l(i)("tabScrollRight"),onClick:x[1]||(x[1]=$=>zo(1))},[...x[13]||(x[13]=[s("span",{class:"material-symbols-rounded"},"keyboard_double_arrow_right",-1)])],8,ng)):H("",!0),J.value?(h(),g("m3e-icon-button",{key:2,class:De(["group-split-btn",{"is-unfocused":!e.focused}]),variant:"standard",width:"narrow",size:"extra-small",title:re.value.title,onClick:x[2]||(x[2]=$=>d("split-group",re.value.orientation,re.value.position))},[(h(),g("span",{key:re.value.icon,class:"material-symbols-rounded split-icon"},p(re.value.icon),1))],10,ig)):H("",!0)],32)):H("",!0),Ve(es,{name:"drop-preview"},{default:Cn(()=>[En.value?(h(),g("div",{key:0,class:De(["tab-drop-edge",`edge-${En.value}`]),style:Ft(Xn.value),"aria-hidden":"true"},null,6)):H("",!0)]),_:1}),(h(),ot(Rs,{to:"body"},[l(vt).active&&l(vt).fromGroupId===e.groupId?(h(),g("div",{key:0,class:"tab-drag-ghost",style:Ft({left:`${l(vt).x+14}px`,top:`${l(vt).y+14}px`})},p(l(vt).label),5)):H("",!0)])),v.value?(h(),g("div",og,[s("div",{class:De(["editor-focus-ring",{"is-visible":e.focused}]),"aria-hidden":"true"},null,2),v.value.readOnly?(h(),g("div",ag,[x[15]||(x[15]=s("span",{class:"material-symbols-rounded"},"lock",-1)),s("span",rg,p(pe.value),1),Le.value?(h(),g("m3e-button",{key:0,variant:"text",size:"extra-small",onClick:$e},p(l(i)("largeFileLoadRest")),1)):H("",!0)])):H("",!0),Ht.value?(h(),g("div",lg,[s("div",cg,[s("m3e-search-bar",ug,[x[16]||(x[16]=s("span",{slot:"leading",class:"material-symbols-rounded"},"search",-1)),Lt(s("input",{slot:"input",ref_key:"findInputRef",ref:Nn,"onUpdate:modelValue":x[5]||(x[5]=$=>Mt.value=$),placeholder:l(i)("findPlaceholder"),onKeydown:[_n(rt(Kn,["prevent"]),["enter"]),_n(Hs,["esc"])],onBlur:Co},null,40,dg),[[xn,Mt.value]])]),Mt.value?(h(),g("m3e-badge",pg,p(Bt.value.length>0?Vn.value+"/"+Bt.value.length:l(i)("noMatches")),1)):H("",!0),s("m3e-icon-button",{size:"extra-small",title:l(i)("findPrevTitle"),onClick:Fa},[...x[17]||(x[17]=[s("span",{class:"material-symbols-rounded"},"keyboard_arrow_up",-1)])],8,mg),s("m3e-icon-button",{size:"extra-small",title:l(i)("findNextTitle"),onClick:Kn},[...x[18]||(x[18]=[s("span",{class:"material-symbols-rounded"},"keyboard_arrow_down",-1)])],8,fg),s("m3e-icon-button",{size:"extra-small",title:l(i)("closeTitle"),onClick:Hs},[...x[19]||(x[19]=[s("span",{class:"material-symbols-rounded"},"close",-1)])],8,hg)]),hn.value?(h(),g("div",gg,[s("m3e-search-bar",vg,[x[20]||(x[20]=s("span",{slot:"leading",class:"material-symbols-rounded"},"find_replace",-1)),Lt(s("input",{slot:"input","onUpdate:modelValue":x[6]||(x[6]=$=>Ai.value=$),placeholder:l(i)("replacePlaceholder"),onKeydown:[_n(rt(Gs,["prevent"]),["enter"]),_n(Hs,["esc"])],onBlur:Co},null,40,yg),[[xn,Ai.value]])]),s("m3e-button",{class:"replace-btn",variant:"tonal",size:"extra-small",disabled:k.value,title:`${l(i)("runCode")} (Ctrl+Enter)`,onClick:Gs},[s("span",_g,p(k.value?"sync":"check"),1),ye(" "+p(l(i)("replaceBtn")),1)],8,bg),s("m3e-button",{class:"replace-btn",variant:"text",size:"extra-small",disabled:k.value,title:`${l(i)("runCode")} (Ctrl+Enter)`,onClick:qo},[s("span",wg,p(k.value?"sync":"done_all"),1),ye(" "+p(l(i)("replaceAllBtn")),1)],8,xg)])):H("",!0),Mt.value&&us.value.count>0?(h(),g("div",kg,[s("span",Tg,p(l(o)("otherFilesMatches",{count:us.value.count})),1),s("m3e-button",{size:"extra-small",variant:"text",disabled:!us.value.first,onClick:Ua},[x[21]||(x[21]=s("span",{slot:"icon",class:"material-symbols-rounded"},"arrow_forward",-1)),ye(" "+p(l(i)("jump")),1)],8,Eg)])):H("",!0)])):H("",!0),s("div",{class:De(["editor-workspace-body",`theme-${e.codeTheme||e.config.codeTheme||"github-dark"}`]),onContextmenu:x[10]||(x[10]=rt($=>d("contextmenu-editor",$),["prevent"]))},[s("div",{ref_key:"lineNumbersRef",ref:m,class:De(["line-numbers-column",`theme-${e.codeTheme||e.config.codeTheme||"github-dark"}`]),style:Ft({fontSize:`${e.config.fontSize||15}px`,width:ue.value})},[Re.value.topPad?(h(),g("div",{key:0,class:"ln-spacer",style:Ft({height:`${Re.value.topPad}px`}),"aria-hidden":"true"},null,4)):H("",!0),(h(!0),g(ge,null,Ne(de.value,$=>(h(),g("div",{key:$,class:De(["line-num",{"active-line-num":$===R.value,"matched-line-num":ve.value.has($)&&$!==Li.value,"current-matched-line-num":$===Li.value,"line-has-error":vi.value.get($)==="error","line-has-warning":vi.value.get($)==="warning"}]),title:Ze($)||void 0,onMousedown:oe=>Hn(oe,$)},p($),43,Ig))),128)),Re.value.bottomPad?(h(),g("div",{key:1,class:"ln-spacer",style:Ft({height:`${Re.value.bottomPad}px`}),"aria-hidden":"true"},null,4)):H("",!0)],6),s("div",Sg,[s("pre",{ref_key:"codeHighlightRef",ref:_,class:"code-highlight-overlay","aria-hidden":"true",style:Ft({fontSize:`${e.config.fontSize||15}px`,tabSize:e.config.tabSize||4})},[s("code",{class:"hljs",style:Ft(Y.value),innerHTML:j.value},null,12,Pg)],4),s("pre",{ref_key:"warningRef",ref:yi,class:"warning-overlay","aria-hidden":"true",style:Ft({fontSize:`${e.config.fontSize||15}px`,tabSize:e.config.tabSize||4})},[s("code",{style:Ft(Y.value),innerHTML:Ga.value},null,12,Cg)],4),s("textarea",{ref_key:"textareaRef",ref:u,value:v.value.content,wrap:"off",class:"code-textarea",readonly:!!v.value.readOnly,style:Ft({fontSize:`${e.config.fontSize||15}px`,tabSize:e.config.tabSize||4}),spellcheck:"false",autocomplete:"off",autocorrect:"off",autocapitalize:"off",onInput:Me,onKeydown:Ce,onScroll:A,onWheel:Oa,onClick:S,onKeyup:S,onBlur:pn,onMousemove:pi,onMouseleave:mn},null,44,$g),Ve($u,{visible:kn.value.visible,syntax:kn.value.syntax,description:kn.value.description,x:kn.value.x,y:kn.value.y,"font-size":((I=e.config)==null?void 0:I.fontSize)||15},null,8,["visible","syntax","description","x","y","font-size"]),gt.value&&ht.value.length>0?(h(),g("div",{key:0,class:"completion-popup",style:Ft({left:`${yt.value.left}px`,top:`${yt.value.top}px`}),onMousedown:x[7]||(x[7]=rt(()=>{},["prevent"]))},[s("div",{ref_key:"completionListRef",ref:Ns,class:"completion-list"},[(h(!0),g(ge,null,Ne(ht.value,($,oe)=>(h(),g("div",{key:$.label+oe,class:De(["completion-item",{"is-active":oe===It.value}]),ref_for:!0,ref:me=>qa(me,oe),onMouseenter:me=>It.value=oe,onMousedown:rt(me=>{It.value=oe,Bs()},["prevent","stop"]),title:$.usage||$.detail},[s("span",Rg,p(qi($.kind)),1),s("span",Ag,p($.label),1),s("span",Lg,p($.detail),1)],42,qg))),128))],512),s("div",zg,[x[22]||(x[22]=s("kbd",null,"Enter",-1)),s("span",null,p(l(i)("completionConfirm")),1),x[23]||(x[23]=s("span",{class:"footer-sep"},"·",-1)),x[24]||(x[24]=s("kbd",null,"Ctrl+Space",-1)),s("span",null,p(l(i)("completionInvoke")),1)])],36)):H("",!0),s("div",{ref_key:"vScrollbarRef",ref:xe,class:"custom-scrollbar vertical",onPointerdown:x[8]||(x[8]=$=>te($,"vertical"))},[s("div",{ref_key:"vScrollThumbRef",ref:Pe,class:"custom-scrollbar-thumb"},null,512)],544),s("div",{ref_key:"hScrollbarRef",ref:Ue,class:"custom-scrollbar horizontal",onPointerdown:x[9]||(x[9]=$=>te($,"horizontal"))},[s("div",{ref_key:"hScrollThumbRef",ref:Ge,class:"custom-scrollbar-thumb"},null,512)],544)])],34)])):(h(),g("div",{key:1,class:"empty-editor-view",onContextmenu:x[4]||(x[4]=rt($=>d("contextmenu-editor",$),["prevent"]))},[s("div",sg,[x[14]||(x[14]=s("span",{class:"material-symbols-rounded empty-editor-icon"},"code",-1)),s("h2",null,p(l(i)("welcomeTitle")),1),s("p",null,p(l(i)("welcomeSubtitle")),1)])],32))],8,Hh)}}}),Ng=mt(Dg,[["__scopeId","data-v-cee8c348"]]),Mg={class:"editor-group-surface"},Fg={key:0,class:"detached-group-empty"},Wg={key:1,class:"detached-group-placeholder"},Ug=ft({__name:"EditorGroupPane",props:{group:{}},setup(e){const t=e,{t:n}=Ct(),i=Wc("editorCtx"),o=E(null),a=E(null),d=E({horizontal:"after",vertical:"after"}),u=q(()=>t.group.tabIds.map(O=>i.openTabs.find(C=>C.id===O)).filter(Boolean)),m=q(()=>t.group.activeTabId),_=q(()=>i.focusedArea==="editor"&&i.activeGroupId===t.group.id),k=q(()=>{var O;return((O=i.groups[i.groups.length-1])==null?void 0:O.id)===t.group.id}),R=q(()=>i.detachedGroupIds.includes(t.group.id)),M=q(()=>!R.value||i.config.detachedKeepLayout?!1:i.groups.every(O=>O.id===t.group.id||i.detachedGroupIds.includes(O.id)));let v=null;const W=O=>{v&&v!==t.group.id&&(i.actions.unregisterEditor(v),v=null),O&&(i.actions.registerEditor(t.group.id,O),v=t.group.id)};ze([o,()=>t.group.id],([O])=>W(O),{immediate:!0}),un(()=>i.actions.unregisterEditor(v||t.group.id));const J=()=>{_.value||i.actions.setActiveGroup(t.group.id)},re=()=>{const O=a.value;if(!O)return;let C="after",N="after",K=!1,be=!1,Ie=O.parentElement;for(;Ie&&!(K&&be);){if(Ie.classList.contains("editor-layout-split")){const qe=Ie.classList.contains("is-vertical"),Se=Ie.querySelector(":scope > .pane-end"),he=!!Se&&Se.contains(O);qe&&!be?(N=he?"before":"after",be=!0):!qe&&!K&&(C=he?"before":"after",K=!0)}Ie=Ie.parentElement}d.value={horizontal:C,vertical:N}};return Zt(()=>it(re)),ze(()=>i.layout,()=>it(re),{deep:!0}),(O,C)=>(h(),g("div",{ref_key:"wrapRef",ref:a,class:"editor-group-wrap",onPointerdownCapture:J,onFocusin:J},[s("m3e-content-pane",Mg,[M.value?(h(),g("div",Fg,[C[16]||(C[16]=s("span",{class:"material-symbols-rounded empty-group-icon"},"code",-1)),s("h2",null,p(l(n)("welcomeTitle")),1),s("p",null,p(l(n)("welcomeSubtitle")),1)])):R.value?(h(),g("div",Wg,[C[17]||(C[17]=s("span",{class:"material-symbols-rounded detached-group-icon"},"open_in_new",-1)),s("h2",null,p(l(n)("groupDetachedTitle")),1),s("p",null,p(l(n)("groupDetachedText")),1),s("m3e-button",{variant:"tonal",size:"small",onClick:C[0]||(C[0]=N=>l(i).actions.reattachGroup(e.group.id))},p(l(n)("reattachGroup")),1)])):(h(),ot(Ng,{key:2,ref_key:"editorRef",ref:o,"group-id":e.group.id,tabs:u.value,"active-tab-id":m.value,focused:_.value,onFocusin:J,"show-split":k.value,"split-horizontal":d.value.horizontal,"split-vertical":d.value.vertical,config:l(i).config,"workspace-files":l(i).workspaceItems,"workspace-root":l(i).workspaceRoot,"code-theme":l(i).codeTheme,"initial-cursors":l(i).sessionCursors,command:l(i).editorCommand,"command-active":l(i).activeGroupId===e.group.id,onSelectTab:C[1]||(C[1]=N=>l(i).actions.selectTab(e.group.id,N)),onCloseTab:C[2]||(C[2]=N=>l(i).actions.closeTab(N,e.group.id)),onSplitGroup:C[3]||(C[3]=(N,K)=>l(i).actions.splitGroupAt(e.group.id,N,K)),onContextmenuTab:C[4]||(C[4]=N=>l(i).actions.contextmenuTab(N)),onContextmenuTabbar:C[5]||(C[5]=N=>l(i).actions.contextmenuTabBar(N)),onTabDrop:C[6]||(C[6]=N=>l(i).actions.dropTab(N)),onContentChange:C[7]||(C[7]=(N,K)=>l(i).actions.contentChange(N,K)),onSaveTab:C[8]||(C[8]=N=>l(i).actions.saveTab(N)),onCursorChange:C[9]||(C[9]=N=>l(i).actions.cursorChange(N)),onAddConsoleOutput:C[10]||(C[10]=N=>l(i).actions.addConsoleOutput(N)),onContextmenuEditor:C[11]||(C[11]=N=>l(i).actions.contextmenuEditor(N)),onJumpToFile:C[12]||(C[12]=N=>l(i).actions.jumpToFile(N)),onShowToast:C[13]||(C[13]=N=>l(i).actions.showToast(N)),onUndoState:C[14]||(C[14]=N=>l(i).actions.undoState(e.group.id,N)),onCopyResult:C[15]||(C[15]=N=>l(i).actions.copyResult(N))},null,8,["group-id","tabs","active-tab-id","focused","show-split","split-horizontal","split-vertical","config","workspace-files","workspace-root","code-theme","initial-cursors","command","command-active"]))])],544))}}),Bg=mt(Ug,[["__scopeId","data-v-e45ddeb7"]]),jg={key:1,class:"editor-layout-leaf"},Hg={key:1,class:"editor-layout-missing"},Gg=ft({name:"EditorLayoutNode",__name:"EditorLayoutNode",props:{node:{}},setup(e){const t=e,{t:n}=Ct(),i=Wc("editorCtx"),o=q(()=>{const u=t.node;return u.type==="leaf"?i.groups.find(m=>m.id===u.groupId):null}),a=u=>{const m=t.node;m.type==="split"&&i.actions.setRatio(m.id,u)},d=u=>{const m=t.node;m.type==="split"&&i.actions.collapseSplit(m.id,u)};return(u,m)=>{const _=Bd("EditorLayoutNode",!0);return e.node.type==="split"?(h(),ot(ra,{key:0,class:"editor-layout-split",orientation:e.node.orientation,value:e.node.ratio,min:0,max:100,"onUpdate:value":a,onCollapse:d},{default:Cn(()=>[Ve(_,{node:e.node.first},null,8,["node"]),Ve(_,{node:e.node.second},null,8,["node"])]),_:1},8,["orientation","value"])):(h(),g("div",jg,[o.value?(h(),ot(Bg,{key:0,group:o.value},null,8,["group"])):(h(),g("div",Hg,p(l(n)("editorGroupUnavailable")),1))]))}}}),Vg=mt(Gg,[["__scopeId","data-v-cbbbb730"]]),Cr=e=>{const t=e.text||"";return e.type==="error"||e.type==="stderr"||t.includes("[ERROR]")||t.includes("Error:")||t.includes("Traceback")?"log-error":e.type==="warning"||t.includes("[WARN]")||t.includes("Warning:")?"log-warning":e.type==="system"||e.type==="info"||t.includes("[INFO]")||t.startsWith("▶")?"log-system":e.type==="input"?"log-input":"log-stdout"},$r=e=>!!e.collapsible,Ru=e=>!!e.image,mc=new Map,fc=()=>({input:E(""),history:E([]),historyIndex:E(-1),pendingLines:E([]),suiteOpen:E(!1)}),Kg=e=>{if(!e)return fc();const t=mc.get(e);if(t)return t;const n=fc();return mc.set(e,n),n},Qg=e=>{let t=0,n=null,i=null;for(let o=0;o<e.length;o++){const a=e[o];if(n){e.startsWith(n,o)&&(o+=n.length-1,n=null);continue}if(i){a==="\\"?o++:a===i&&(i=null);continue}if(a==="#"){const d=e.indexOf(`
`,o);if(d===-1)break;o=d;continue}if(a==='"'||a==="'"){const d=a.repeat(3);if(e.startsWith(d,o)){n=d,o+=2;continue}i=a;continue}a==="("||a==="["||a==="{"?t++:(a===")"||a==="]"||a==="}")&&(t=Math.max(0,t-1))}return{depth:t,tripleQuote:n}},Yg=e=>/\\\s*$/.test(e),Jg=e=>{let t=null,n=e;for(let i=0;i<e.length;i++){const o=e[i];if(t){o==="\\"?i++:o===t&&(t=null);continue}if(o==='"'||o==="'"){t=o;continue}if(o==="#"){n=e.slice(0,i);break}}return n.trim().endsWith(":")},hc=(e,t)=>{const{depth:n,tripleQuote:i}=Qg(e);return n>0||!!i||Yg(e)||t},Xg=()=>{const e=document.activeElement;if((e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement)&&(e.selectionStart??0)!==(e.selectionEnd??0))return!0;const t=window.getSelection();return!!t&&t.rangeCount>0&&!t.isCollapsed},Au=e=>{const{input:t,history:n,historyIndex:i,pendingLines:o,suiteOpen:a}=Kg(e.stateKey),d=q(()=>o.value.length>0),u=q(()=>d.value?"...":">>>"),m=q(()=>nt.isRunning.value),_=C=>{n.value.push(C),i.value=n.value.length},k=()=>{o.value=[],a.value=!1},R=async(C,N=!0)=>{var K;await nt.runREPL(C,e.onOutput,(K=e.demoMode)==null?void 0:K.call(e),{echo:N})},M=async()=>{const C=o.value.join(`
`);k(),t.value="",_(C),await R(C,!1)},v=async()=>{var N;const C=t.value;if((N=e.onIntercept)!=null&&N.call(e,C)){t.value="",C&&_(C);return}if(o.value.length===0&&!C.trim()){t.value="";return}if(nt.isRunning.value){e.onLog("system",je("replBusyKeepInput"));return}if(o.value.length>0){if(!C.trim()){await M();return}o.value.push(C),t.value="";const K=o.value.join(`
`);if(e.onLog("input",`... ${C}`),hc(K,a.value))return;k(),_(K),await R(K,!1);return}if(t.value="",C.includes(`
`)){_(C),await R(C);return}if(a.value=Jg(C),a.value||hc(C,!1)){o.value=[C],e.onLog("input",`>>> ${C}`);return}_(C),await R(C)};return{input:t,prompt:u,isContinuation:d,running:m,submit:v,handleEnter:C=>{C.isComposing||v()},handleKeyDown:C=>{var K;if(C.isComposing)return;const N=C.ctrlKey&&!C.altKey&&!C.metaKey;if(N&&(C.key==="c"||C.key==="C")){if(Xg())return;C.preventDefault(),t.value="",k(),e.onLog("input","^C"),nt.isRunning.value&&nt.capabilities.value.interrupt!=="none"&&(e.onLog("system",je("replStopping")),nt.stop());return}if(N&&(C.key==="l"||C.key==="L")){C.preventDefault(),(K=e.onClear)==null||K.call(e);return}if(C.key==="Escape"){if(o.value.length>0)k();else if(t.value)t.value="";else return;C.preventDefault();return}C.key==="ArrowUp"?(C.preventDefault(),i.value>0&&(i.value--,t.value=n.value[i.value]||"")):C.key==="ArrowDown"&&(C.preventDefault(),i.value<n.value.length-1?(i.value++,t.value=n.value[i.value]||""):(i.value=n.value.length,t.value=""))},handleInput:()=>{i.value=n.value.length},handlePaste:C=>{var K;const N=(K=C.clipboardData)==null?void 0:K.getData("text");N&&N.includes(`
`)&&(C.preventDefault(),t.value=N.replace(/\r\n/g,`
`),v())}}},Zg={class:"terminal-header"},ev={class:"terminal-tabs",role:"tablist"},tv=["aria-selected"],nv={key:0,class:"logs-count"},iv=["aria-selected"],sv={key:0,class:"logs-count"},ov={class:"terminal-actions"},av=["title"],rv=["onClick"],lv={slot:"icon",class:"material-symbols-rounded"},cv={key:0,class:"log-text"},uv=["src","title","onClick"],dv={key:0,class:"terminal-input-tail"},pv={key:1,class:"terminal-input-prompt"},mv=["placeholder"],fv=["title"],hv={key:0,class:"problems-body"},gv={key:0,class:"problems-list problems-empty-list"},vv={class:"problem-empty-item"},yv={key:1,class:"problems-list"},bv={class:"problem-group-title"},_v=["title"],xv={class:"problem-group-count"},wv={slot:"items",class:"problem-items"},kv=["title","onClick"],Tv={class:"problem-msg"},Ev={slot:"trailing",class:"problem-loc"},Iv=["open"],Sv={slot:"header",class:"m3e-dialog-title-row"},Pv={class:"m3e-dialog-title"},Cv={key:0,class:"chart-preview-stage"},$v=["src"],qv={slot:"actions",class:"chart-preview-actions"},Rv=ft({__name:"TerminalPanel",props:{outputs:{},codeTheme:{},demoMode:{type:Boolean}},emits:["clear","contextmenu-terminal","add-console-output","add-log"],setup(e,{emit:t}){const n=e,i=t,{t:o,tf:a}=Ct(),d=E("output");ze(()=>Yt.problemsSeq,()=>{d.value="problems"});const u=q(()=>Dp.value.map(D=>({...D,items:D.list.filter(ee=>ee.severity==="error"||ee.severity==="warning")})).filter(D=>D.items.length>0)),m=E(null),_=E(null),k=E(null),R=()=>nt.awaitingInput.value&&nt.capabilities.value.stdin,M=q(()=>nt.capabilities.value.images),v=(D,ee)=>{const le={id:Qe(),type:D,text:ee,timestamp:new Date().toLocaleTimeString()};i("add-console-output",le),i("add-log",le)},{input:W,prompt:J,handleEnter:re,handleKeyDown:O,handleInput:C,handlePaste:N}=Au({onLog:v,onOutput:D=>i("add-console-output",D),onIntercept:D=>R()?(nt.submitRunInput(D),!0):!1,onClear:()=>{U.value=!1,i("clear")},demoMode:()=>n.demoMode,stateKey:"output-terminal"}),K=q(()=>Zc(n.outputs)),be=q(()=>{const D=K.value[K.value.length-1];return D!=null&&D.open&&R()?D:null}),Ie=q(()=>be.value?K.value.slice(0,-1):K.value),qe=q(()=>K.value.length),Se=q(()=>be.value?o("replFeedingPlaceholder"):nt.isRunning.value?o("replRunningPlaceholder"):""),he=E(null),X=E(new Set),L=D=>{X.value.has(D)?X.value.delete(D):X.value.add(D)},U=E(!1),se=()=>{const D=cn(he.value);D&&(U.value=D.scrollHeight-D.scrollTop-D.clientHeight>=40)},fe=()=>{if(U.value)return;const D=cn(he.value);D&&(D.scrollTop=D.scrollHeight)},_e=()=>{var ee;U.value=!1;const D=cn(he.value);D&&(D.scrollTop=D.scrollHeight),(ee=_.value)==null||ee.focus({preventScroll:!0})},Re=()=>{it(()=>{const D=cn(he.value),ee=k.value;if(!D||!ee)return;const le=ee.getBoundingClientRect().bottom-D.getBoundingClientRect().bottom;le<=0||(D.scrollTop+=le,U.value=!1)})},ie=()=>{C(),Re()},j=D=>{var le;if(D.button!==0)return;const ee=D.target;ee!=null&&ee.closest("button, a, input, pre, img, .log-text, .terminal-img, .log-toggle")||(le=_.value)==null||le.focus({preventScroll:!0})};ze(()=>n.outputs.length,()=>{it(fe)});let Y=null,de=null;return Zt(()=>{de=ns(he.value,D=>{Y=Fc(he.value,se),D.scrollTop=D.scrollHeight})}),Lr(()=>{de==null||de(),de=null,Y==null||Y(),Y=null}),(D,ee)=>(h(),g("div",{class:"terminal-panel",onContextmenu:ee[10]||(ee[10]=rt(le=>i("contextmenu-terminal",le),["prevent"])),onClick:j},[s("div",Zg,[s("div",ev,[s("button",{type:"button",class:De(["terminal-tab",{"is-active":d.value==="output"}]),role:"tab","aria-selected":d.value==="output",onClick:ee[0]||(ee[0]=le=>d.value="output")},[ee[11]||(ee[11]=s("span",{class:"material-symbols-rounded tab-icon"},"terminal",-1)),s("span",null,p(l(o)("outputTerminalTitle")),1),qe.value>0?(h(),g("span",nv,p(qe.value),1)):H("",!0)],10,tv),s("button",{type:"button",class:De(["terminal-tab",{"is-active":d.value==="problems"}]),role:"tab","aria-selected":d.value==="problems",onClick:ee[1]||(ee[1]=le=>d.value="problems")},[ee[12]||(ee[12]=s("span",{class:"material-symbols-rounded tab-icon"},"error",-1)),s("span",null,p(l(o)("diagnosticsProblems")),1),l(Ii).total>0?(h(),g("span",sv,p(l(Ii).total),1)):H("",!0)],10,iv)]),s("div",ov,[d.value==="output"?(h(),g("m3e-icon-button",{key:0,size:"extra-small",title:l(o)("clearTerminal"),onClick:ee[2]||(ee[2]=le=>i("clear"))},[...ee[13]||(ee[13]=[s("span",{class:"material-symbols-rounded"},"clear_all",-1)])],8,av)):H("",!0)])]),Lt(s("div",{class:De(["terminal-card",`theme-${n.codeTheme||"github-dark"}`])},[s("m3e-content-pane",{ref_key:"terminalContainerRef",ref:he,class:De(["terminal-logs-body",`theme-${n.codeTheme||"github-dark"}`])},[(h(!0),g(ge,null,Ne(Ie.value,le=>(h(),g(ge,{key:le.key},[l($r)(le.out)?(h(),g("div",{key:0,class:De(["log-line log-collapsible",l(Cr)(le.out)])},[s("m3e-button",{class:"log-toggle",variant:"text",size:"extra-small",onClick:He=>L(le.out.id)},[s("span",lv,p(X.value.has(le.out.id)?"expand_less":"expand_more"),1),ye(" "+p(X.value.has(le.out.id)?l(o)("tracebackCollapse"):l(o)("tracebackExpand")),1)],8,rv),Lt(s("pre",{class:"log-text"},p(l(sa)(le)),513),[[Bn,X.value.has(le.out.id)]])],2)):(h(),g("div",{key:1,class:De(["log-line",l(Cr)(le.out)])},[!l(Ru)(le.out)||!M.value?(h(),g("pre",cv,p(l(sa)(le)),1)):(h(),g("img",{key:1,class:"terminal-img",src:le.out.image,alt:"matplotlib chart",title:l(o)("chartPreviewOpen"),onClick:He=>m.value=le.out.image??null},null,8,uv))],2))],64))),128)),s("div",{ref_key:"inputRowRef",ref:k,class:"log-line terminal-input-line"},[be.value?(h(),g("span",dv,p(l(sa)(be.value)),1)):(h(),g("span",pv,p(l(J)),1)),Lt(s("input",{ref_key:"inputRef",ref:_,"onUpdate:modelValue":ee[3]||(ee[3]=le=>Uc(W)?W.value=le:null),class:"terminal-input",type:"text",placeholder:Se.value,autocomplete:"off",autocapitalize:"off",spellcheck:"false",onKeydown:[ee[4]||(ee[4]=_n(rt((...le)=>l(re)&&l(re)(...le),["prevent"]),["enter"])),ee[5]||(ee[5]=(...le)=>l(O)&&l(O)(...le))],onFocus:Re,onInput:ie,onPaste:ee[6]||(ee[6]=(...le)=>l(N)&&l(N)(...le))},null,40,mv),[[xn,l(W)]])],512)],2),U.value?(h(),g("button",{key:0,type:"button",class:"terminal-jump-latest",title:l(o)("scrollToLatest"),onClick:_e},[...ee[14]||(ee[14]=[s("span",{class:"material-symbols-rounded"},"arrow_downward",-1)])],8,fv)):H("",!0)],2),[[Bn,d.value==="output"]]),d.value==="problems"?(h(),g("div",hv,[u.value.length===0?(h(),g("m3e-action-list",gv,[s("m3e-list-item",vv,[ee[15]||(ee[15]=s("span",{slot:"leading",class:"material-symbols-rounded"},"check_circle",-1)),s("span",null,p(l(o)("diagnosticsNoProblems")),1)])])):(h(),g("m3e-action-list",yv,[(h(!0),g(ge,null,Ne(u.value,le=>(h(),g("m3e-expandable-list-item",{key:le.tabId,class:"problem-file-group",open:""},[ee[16]||(ee[16]=s("span",{slot:"leading",class:"material-symbols-rounded"},"description",-1)),s("div",bv,[s("span",{class:"problem-group-name",title:le.path||le.name},p(le.name),9,_v),s("span",xv,p(le.items.length),1)]),s("div",wv,[(h(!0),g(ge,null,Ne(le.items,(He,ce)=>(h(),g("m3e-list-action",{key:`${le.tabId}-${He.line}-${He.col}-${ce}`,class:"problem-row",title:He.message,onClick:ue=>l(Mp)(le.tabId,He.line,He.col)},[s("span",{slot:"leading",class:De(["material-symbols-rounded problem-sev",`is-${He.severity}`])},p(He.severity==="error"?"error":"warning"),3),s("span",Tv,p(He.message),1),s("span",Ev,p(l(a)("diagnosticsLine",{line:He.line,col:He.col})),1)],8,kv))),128))])]))),128))]))])):H("",!0),s("m3e-dialog",{class:"chart-preview-dialog",open:!!m.value,onCancel:ee[8]||(ee[8]=le=>m.value=null),onClosed:ee[9]||(ee[9]=le=>m.value=null)},[s("span",Sv,[s("span",Pv,p(l(o)("chartPreviewTitle")),1)]),m.value?(h(),g("div",Cv,[s("img",{class:"chart-preview",src:m.value,alt:"matplotlib chart"},null,8,$v)])):H("",!0),s("div",qv,[s("m3e-button",{variant:"filled",size:"small",onClick:ee[7]||(ee[7]=le=>m.value=null)},p(l(o)("closeTitle")),1)])],40,Iv)],32))}}),Av=mt(Rv,[["__scopeId","data-v-b7da70d8"]]),Lv={class:"repl-header"},zv={class:"repl-title"},Ov={class:"repl-actions"},Dv={key:0,class:"repl-running"},Nv=["title"],Mv=["title"],Fv={class:"repl-console-main"},Wv={key:0,class:"repl-welcome"},Uv=["onClick"],Bv={class:"material-symbols-rounded"},jv=["src","title","onClick"],Hv={class:"prompt-symbol"},Gv=["placeholder"],Vv=["title"],Kv=["open"],Qv={slot:"header",class:"m3e-dialog-title-row"},Yv={class:"m3e-dialog-title"},Jv={key:0,class:"chart-preview-stage"},Xv=["src"],Zv={slot:"actions",class:"chart-preview-actions"},ey=ft({__name:"REPLConsole",props:{config:{},logs:{},codeTheme:{}},emits:["add-log","clear-logs","add-console-output","contextmenu-terminal"],setup(e,{emit:t}){const n=e,i=t,{t:o,tf:a}=Ct(),d=q(()=>{var ee;if((ee=n.config)!=null&&ee.demoMode)return o("replWelcomeDemo");const de=ut.statusLabel.value;if(de&&de!=="Pyodide")return a("replWelcomeLocal",{label:de});const D=nt.pyodideVersion.value;return D?a("replWelcomePyodideVersioned",{version:D}):o("replWelcomePyodide")}),u=E(null),m=E(null),_=E(null),k=E(null),R=q(()=>n.logs||[]),M=E(new Set),v=de=>{M.value.has(de)?M.value.delete(de):M.value.add(de)},W=E(!1),J=()=>{const de=cn(u.value);de&&(W.value=de.scrollHeight-de.scrollTop-de.clientHeight>=40)},re=()=>{if(W.value)return;const de=cn(u.value);de&&(de.scrollTop=de.scrollHeight)},O=()=>{it(()=>{const de=cn(u.value),D=_.value;!de||!D||(de.scrollTop+=D.getBoundingClientRect().bottom-de.getBoundingClientRect().bottom)})},C=(de,D)=>{const ee={id:Qe(),type:de,text:D,timestamp:new Date().toLocaleTimeString()};i("add-log",ee),i("add-console-output",ee)},N=q(()=>Zc(R.value)),{input:K,isContinuation:be,handleEnter:Ie,handleKeyDown:qe,handleInput:Se,handlePaste:he}=Au({onLog:C,onOutput:de=>{i("add-log",de),i("add-console-output",de)},onClear:()=>{i("clear-logs"),W.value=!1},demoMode:()=>{var de;return(de=n.config)==null?void 0:de.demoMode},stateKey:"repl"}),X=q(()=>nt.isRunning.value),L=q(()=>X.value&&nt.capabilities.value.interrupt!=="none"),U=q(()=>X.value?o("replRunningPlaceholder"):be.value?o("replContinuationPlaceholder"):""),se=()=>{Se(),O()},fe=()=>{L.value&&(C("system",o("replStopping")),nt.stop())},_e=()=>{var D;W.value=!1;const de=cn(u.value);de&&(de.scrollTop=de.scrollHeight),(D=m.value)==null||D.focus()},Re=de=>{var ee,le;de.target.closest(".repl-log-line")||(((ee=window.getSelection())==null?void 0:ee.isCollapsed)??!0)&&((le=m.value)==null||le.focus())};ze(()=>R.value.length,()=>it(re));let ie=null,j=null;Zt(()=>{var de;j=ns(u.value,D=>{ie=Fc(u.value,J),D.scrollTop=D.scrollHeight}),(de=m.value)==null||de.focus()}),Lr(()=>{j==null||j(),j=null,ie==null||ie(),ie=null});const Y=()=>{i("clear-logs"),W.value=!1};return(de,D)=>{var ee;return h(),g("div",{class:"repl-console-container",onContextmenu:D[7]||(D[7]=rt(le=>i("contextmenu-terminal",le),["prevent"]))},[s("div",Lv,[s("div",zv,[D[8]||(D[8]=s("span",{class:"material-symbols-rounded"},"terminal",-1)),s("span",null,p(l(o)("replTitle")),1)]),s("div",Ov,[X.value?(h(),g("span",Dv,[D[9]||(D[9]=s("span",{class:"material-symbols-rounded repl-spinner"},"progress_activity",-1)),ye(" "+p(l(o)("replRunning")),1)])):H("",!0),L.value?(h(),g("m3e-button",{key:1,variant:"filled",size:"extra-small",title:l(o)("stopCode"),onClick:fe},[D[10]||(D[10]=s("span",{slot:"icon",class:"material-symbols-rounded-fill"},"stop",-1)),ye(" "+p(l(o)("stopCode")),1)],8,Nv)):H("",!0),s("m3e-button",{variant:"tonal",size:"extra-small",title:l(o)("clearTerminalTooltip"),onClick:Y},[D[11]||(D[11]=s("span",{slot:"icon",class:"material-symbols-rounded"},"clear_all",-1)),ye(" "+p(l(o)("clearTerminal")),1)],8,Mv)])]),s("div",Fv,[s("m3e-content-pane",{ref_key:"consoleContainerRef",ref:u,class:De(["repl-body",`theme-${e.codeTheme||((ee=e.config)==null?void 0:ee.codeTheme)||"github-dark"}`]),onClick:Re},[R.value.length===0?(h(),g("div",Wv,[s("pre",null,p(d.value),1)])):H("",!0),(h(!0),g(ge,null,Ne(N.value,le=>(h(),g("div",{key:le.key,class:De(["repl-log-line",l(Cr)(le.out)])},[l($r)(le.out)?(h(),g("button",{key:0,class:"repl-detail-toggle",type:"button",onClick:He=>v(le.out.id)},[s("span",Bv,p(M.value.has(le.out.id)?"expand_less":"expand_more"),1),s("span",null,p(M.value.has(le.out.id)?l(o)("tracebackCollapse"):l(o)("tracebackExpand")),1)],8,Uv)):H("",!0),l(Ru)(le.out)?(h(),g("img",{key:2,class:"repl-img",src:le.out.image,title:l(o)("chartPreviewTitle"),alt:"matplotlib chart",onClick:He=>k.value=le.out.image??null},null,8,jv)):Lt((h(),g("pre",{key:1},p(l(sa)(le)),513)),[[Bn,!l($r)(le.out)||M.value.has(le.out.id)]])],2))),128)),s("div",{ref_key:"promptRowRef",ref:_,class:"repl-inline-prompt"},[s("span",Hv,p(l(be)?"...":">>>"),1),Lt(s("input",{ref_key:"replInputRef",ref:m,"onUpdate:modelValue":D[0]||(D[0]=le=>Uc(K)?K.value=le:null),class:"repl-inline-input",type:"text",placeholder:U.value,autocomplete:"off",autocapitalize:"off",spellcheck:"false",onKeydown:[D[1]||(D[1]=_n(rt((...le)=>l(Ie)&&l(Ie)(...le),["prevent"]),["enter"])),D[2]||(D[2]=(...le)=>l(qe)&&l(qe)(...le))],onFocus:O,onInput:se,onPaste:D[3]||(D[3]=(...le)=>l(he)&&l(he)(...le))},null,40,Gv),[[xn,l(K)]])],512)],2),W.value?(h(),g("button",{key:0,type:"button",class:"repl-jump-latest",title:l(o)("scrollToLatest"),onClick:_e},[...D[12]||(D[12]=[s("span",{class:"material-symbols-rounded"},"arrow_downward",-1)])],8,Vv)):H("",!0)]),s("m3e-dialog",{class:"chart-preview-dialog",open:!!k.value,onCancel:D[5]||(D[5]=le=>k.value=null),onClosed:D[6]||(D[6]=le=>k.value=null)},[s("span",Qv,[s("span",Yv,p(l(o)("chartPreviewTitle")),1)]),k.value?(h(),g("div",Jv,[s("img",{class:"chart-preview",src:k.value,alt:"matplotlib chart"},null,8,Xv)])):H("",!0),s("div",Zv,[s("m3e-button",{variant:"filled",size:"small",onClick:D[4]||(D[4]=le=>k.value=null)},p(l(o)("closeTitle")),1)])],40,Kv)],32)}}}),ty=mt(ey,[["__scopeId","data-v-121c108a"]]),ny={class:"page-header"},iy={class:"header-inner"},sy={class:"header-text-group"},oy={class:"header-title-text"},ay={key:0,class:"header-subtitle-text"},ry=ft({__name:"PageHeader",props:{title:{},subtitle:{}},setup(e){return(t,n)=>(h(),g("header",ny,[s("div",iy,[s("div",sy,[s("h2",oy,p(e.title),1),e.subtitle?(h(),g("p",ay,p(e.subtitle),1)):H("",!0)])])]))}}),Yr=mt(ry,[["__scopeId","data-v-597a1337"]]),ly={class:"empty-state"},cy={class:"material-symbols-rounded empty-state-icon"},uy={class:"empty-state-text"},dy={key:0,class:"empty-state-hint"},py=ft({__name:"emptyState",props:{icon:{default:"inbox"},text:{},hint:{}},setup(e){return(t,n)=>(h(),g("div",ly,[s("span",cy,p(e.icon),1),s("p",uy,p(e.text),1),e.hint?(h(),g("p",dy,p(e.hint),1)):H("",!0)]))}}),qn=mt(py,[["__scopeId","data-v-8aa74171"]]),my={class:"package-manager-container"},fy={class:"install-section"},hy={class:"install-bar-card"},gy={class:"input-flex-grow"},vy=["placeholder"],yy=["disabled"],by=["title"],_y=["title"],xy={key:0,class:"install-error"},wy={class:"pkg-tabs density-3",variant:"primary"},ky={id:"pkg-recent"},Ty={key:0,class:"pkg-tab-body"},Ey={class:"pkg-tab-summary"},Iy={class:"count-tag"},Sy={key:0,class:"pkg-loading"},Py={key:0,variant:"segmented"},Cy={slot:"supporting-text"},$y={slot:"trailing",class:"item-actions"},qy=["onClick"],Ry={id:"pkg-recommended"},Ay={key:0,class:"pkg-tab-body"},Ly={class:"pkg-tab-summary"},zy={class:"count-tag"},Oy={key:0,class:"pkg-catalog-hint"},Dy={key:0,class:"pkg-loading"},Ny={key:0,variant:"segmented"},My={class:"pkg-name-line"},Fy={key:0,class:"pkg-version"},Wy={slot:"supporting-text"},Uy={slot:"trailing",class:"item-actions"},By={key:0,class:"pkg-ref-tag"},jy=["disabled","onClick"],Hy=["title"],Gy={key:2,class:"pkg-catalog-hint pkg-search-truncated"},Vy={id:"pkg-installed"},Ky={key:0,class:"pkg-tab-body"},Qy={class:"pkg-tab-summary"},Yy={slot:"icon",class:"material-symbols-rounded"},Jy={class:"count-tag"},Xy={key:0,class:"pkg-loading"},Zy={key:0,variant:"segmented"},eb={class:"pkg-name-line"},tb={key:0,class:"pkg-version"},nb={key:1,class:"pkg-source is-pypi"},ib={slot:"supporting-text"},sb={slot:"trailing",class:"item-actions"},ob=["onClick"],ab=["open"],rb={slot:"header",class:"pkg-dialog-title-row"},lb={class:"pkg-dialog-title"},cb={class:"pkg-dialog-desc"},ub={class:"pkg-dialog-desc is-risk"},db={slot:"actions",class:"pkg-dialog-actions"},dr=120,pb=1e3,mb=ft({__name:"PackageManager",props:{workspaceFiles:{}},emits:["add-console-output","show-toast"],setup(e,{emit:t}){const n=e,i=t,{t:o,tf:a,locale:d}=Ct(),u=E(""),m=E(""),_=E(new Set),k=b=>b.trim().toLowerCase().replace(/[_\s.]+/g,"-"),R=E("pyodide"),M=E(new Set),v=E(new Set),W=async()=>{R.value=await nt.packageStorageEngine(),M.value=new Set(wo(R.value).map(k))},J=async()=>{await W(),v.value=new Set(Cl(n.workspaceFiles||[]).map(k)),C.value=uo()},re=E("recent"),O=E(new Set(["recent"]));ze(re,b=>{O.value.add(b)});const C=E(uo()),N=q(()=>{const b=m.value.trim().toLowerCase();return C.value.filter(y=>!b||y.name.toLowerCase().includes(b)).map(y=>({name:y.name,time:new Date(y.at).toLocaleString()}))});Zt(()=>{J(),he()}),ze(()=>n.workspaceFiles,()=>{v.value=new Set(Cl(n.workspaceFiles||[]).map(k))},{deep:!0});const K={numpy:{zh:"用于多维数组科学计算的基础库。",en:"Fundamental package for scientific computing with multi-dimensional arrays.",category:"数据处理"},pandas:{zh:"用于高性能数据分析和操作的结构（数据框）。",en:"High-performance data analysis and manipulation structures (DataFrames).",category:"数据处理"},polars:{zh:"基于 Rust 的高性能数据框库。",en:"Fast DataFrame library backed by Rust.",category:"数据处理"},pyarrow:{zh:"Apache Arrow 的 Python 绑定。",en:"Python bindings for Apache Arrow.",category:"数据处理"},openpyxl:{zh:"读写 Excel .xlsx 文件。",en:"Read and write Excel .xlsx files.",category:"数据处理"},matplotlib:{zh:"用于创建静态、动画和交互式可视化的综合库。",en:"Comprehensive library for creating static, animated, and interactive visualizations.",category:"绘图"},seaborn:{zh:"基于 matplotlib 的统计绘图库。",en:"Statistical data visualization built on matplotlib.",category:"绘图"},plotly:{zh:"交互式图表库，可导出 HTML。",en:"Interactive graphing library.",category:"绘图"},bokeh:{zh:"浏览器端交互式可视化库。",en:"Interactive visualization for modern browsers.",category:"绘图"},altair:{zh:"声明式统计可视化库。",en:"Declarative statistical visualization.",category:"绘图"},pillow:{zh:"图像处理库（PIL 分支）。",en:"Imaging library (Pillow fork of PIL).",category:"绘图"},imageio:{zh:"读写图像与视频数据。",en:"Read and write image and video data.",category:"绘图"},scipy:{zh:"用于优化、积分、插值、线性代数和统计的算法库。",en:"Algorithms for optimization, integration, interpolation, linear algebra, and statistics.",category:"科学计算"},sympy:{zh:"用于符号数学和计算机代数系统的 Python 库。",en:"Python library for symbolic mathematics and computer algebra systems.",category:"科学计算"},"scikit-learn":{zh:"用于预测数据分析和机器学习的简单高效工具。",en:"Simple and efficient tools for predictive data analysis and machine learning.",category:"科学计算"},statsmodels:{zh:"统计建模与计量经济学工具。",en:"Statistical modeling and econometrics.",category:"科学计算"},networkx:{zh:"图与网络分析。",en:"Graph and network analysis.",category:"科学计算"},"opencv-python":{zh:"计算机视觉库 OpenCV。",en:"OpenCV computer vision bindings.",category:"科学计算"},geopandas:{zh:"地理空间数据框。",en:"Geospatial DataFrame library.",category:"科学计算"},shapely:{zh:"平面几何运算。",en:"Planar geometry operations.",category:"科学计算"},requests:{zh:"常用 HTTP 客户端。",en:"Popular HTTP client.",category:"网络"},httpx:{zh:"支持同步/异步的 HTTP 客户端。",en:"Sync and async HTTP client.",category:"网络"},aiohttp:{zh:"异步 HTTP 客户端与服务端。",en:"Async HTTP client and server.",category:"网络"},fastapi:{zh:"高性能 Web API 框架。",en:"High-performance API framework.",category:"网络"},pydantic:{zh:"数据校验与设置管理。",en:"Data validation and settings management.",category:"网络"},flask:{zh:"轻量 Web 框架。",en:"Lightweight web framework.",category:"网络"},"requests-mock":{zh:"requests 的测试替身，可在离线环境模拟 HTTP 响应。",en:"Mock transport for requests; simulate HTTP responses offline.",category:"网络"},"pyodide-http":{zh:"让 urllib3 / requests 在 Pyodide 里联网的兼容层。",en:"HTTP compatibility layer for urllib3 and requests in Pyodide.",category:"网络"},beautifulsoup4:{zh:"HTML / XML 解析。",en:"HTML and XML parsing.",category:"文本"},lxml:{zh:"高性能 XML / HTML 处理。",en:"High-performance XML and HTML processing.",category:"文本"},nltk:{zh:"自然语言处理工具包。",en:"Natural language toolkit.",category:"文本"},rich:{zh:"终端富文本与表格。",en:"Rich text and tables in the terminal.",category:"文本"},sqlalchemy:{zh:"SQL 工具包与 ORM。",en:"SQL toolkit and ORM.",category:"数据库"},pymongo:{zh:"MongoDB 客户端。",en:"MongoDB driver.",category:"数据库"},pytest:{zh:"测试框架。",en:"Testing framework.",category:"工具"},ipython:{zh:"增强的交互式 Python。",en:"Enhanced interactive Python.",category:"工具"},tqdm:{zh:"进度条。",en:"Progress bars.",category:"工具"}},be={torch:{zh:"PyTorch 深度学习框架（需要原生库）。",en:"PyTorch deep learning framework (requires native libraries)."},tensorflow:{zh:"TensorFlow 深度学习框架（需要原生库）。",en:"TensorFlow deep learning framework (requires native libraries)."},jax:{zh:"JAX 数值计算框架（需要原生库）。",en:"JAX numerical computing framework (requires native libraries)."},pygame:{zh:"游戏与多媒体库（依赖 SDL 与窗口系统）。",en:"Games and multimedia (requires SDL and a window system)."},psycopg2:{zh:"PostgreSQL 驱动（C 扩展 + 原生 socket）。",en:"PostgreSQL driver (C extension and raw sockets)."},redis:{zh:"Redis 客户端（需要原生 socket）。",en:"Redis client (requires raw sockets)."},numba:{zh:"JIT 编译器（依赖 LLVM）。",en:"JIT compiler (requires LLVM)."},cython:{zh:"C 扩展编译工具链。",en:"C extension build toolchain."},tkinter:{zh:"Tk 图形界面（WASM 里没有窗口系统）。",en:"Tk GUI (no window system in WASM)."},onnxruntime:{zh:"ONNX 推理引擎（需要原生库）。",en:"ONNX inference engine (requires native libraries)."},gdal:{zh:"地理空间数据处理（需要原生库）。",en:"Geospatial data processing (requires native libraries)."},pymysql:{zh:"MySQL 客户端（需要原生 socket）。",en:"MySQL client (requires raw sockets)."}},Ie=["numpy","pandas","matplotlib","seaborn","scipy","scikit-learn","sympy","statsmodels","networkx","polars","pyarrow","openpyxl","pillow","plotly","bokeh","altair","imageio","opencv-python","geopandas","requests","httpx","aiohttp","beautifulsoup4","lxml","nltk","sqlalchemy","pymongo","fastapi","pydantic","rich","tqdm","pytest","ipython","requests-mock","flask"],qe=E({}),Se=E(!1),he=async()=>{try{const b=await fetch("/Python-You/pyodide/pyodide-lock.json",{cache:"no-cache"});if(b.ok){const y=await b.json();y!=null&&y.packages&&typeof y.packages=="object"&&(qe.value=y.packages)}}catch{}finally{Se.value=!0}},X=q(()=>{const b=new Map,y=B=>{const we=k(B.name),Fe=b.get(we);Fe&&Fe.name.toLowerCase()===we||b.set(we,B)};for(const[B,we]of Object.entries(qe.value)){const Fe=K[B.toLowerCase()];y({name:B,version:we.version,descZh:(Fe==null?void 0:Fe.zh)||a("pkgBuiltinDescription",{version:we.version||""}),descEn:(Fe==null?void 0:Fe.en)||o("pkgBuiltinDescriptionNoVersion"),source:"builtin",category:(Fe==null?void 0:Fe.category)||"其他",depends:we.depends||[]})}for(const[B,we]of Object.entries(K))b.has(k(B))||y({name:B,descZh:we.zh,descEn:we.en,source:"pypi",category:we.category,depends:[]});for(const[B,we]of Object.entries(be))y({name:B,descZh:we.zh,descEn:we.en,source:"unsupported",category:"不支持",depends:[]});return b}),L=b=>X.value.get(k(b)),U=q(()=>Ie.map(b=>L(b)).filter(b=>!!b)),se=b=>M.value.has(k(b));function fe(b){return d.value==="zh"?b.descZh:b.descEn}function _e(b){const y=m.value.trim().toLowerCase();return y?b.name.toLowerCase().includes(y)||b.descZh.toLowerCase().includes(y)||b.descEn.toLowerCase().includes(y)||(b.category||"").toLowerCase().includes(y):!0}function Re(b){return o(b.source==="builtin"?"pkgSourceBuiltin":b.source==="pypi"?"pkgSourcePypi":"pkgSourceUnsupported")}function ie(b){return b.version?`v${b.version}`:""}const j=E(!1),Y=q(()=>{const b=new Set(C.value.map(y=>k(y.name)));for(const y of v.value)b.add(k(y));return b}),de=b=>Y.value.has(k(b)),D=q(()=>Array.from(M.value).map(b=>L(b)||{name:b,descZh:`已安装扩展包 '${b}'`,descEn:`Installed extension package '${b}'`,source:"builtin",category:"",depends:[]})),ee=q(()=>D.value.filter(b=>_e(b)&&(j.value||de(b.name)))),le=q(()=>D.value.filter(b=>_e(b)&&!de(b.name)).length),He=q(()=>(m.value.trim()?Array.from(X.value.values()).filter(_e).sort((B,we)=>B.name.localeCompare(we.name)).slice(0,dr):U.value).filter(B=>!se(B.name))),ce=q(()=>m.value.trim()?Array.from(X.value.values()).filter(b=>_e(b)&&!se(b.name)).length>dr:!1),ue=E(""),ve=E(null),xe=b=>{var we;const y=b.trim(),B=k(y);if(!(!B||_.value.has(B))){if(((we=L(B))==null?void 0:we.source)==="unsupported"){i("show-toast",o("pkgUnsupportedHint"));return}ve.value=y}},Pe=q(()=>{var y;const b=ve.value||"";return ut.supported&&ut.enabled&&ut.versions.value.length>0?a("pkgConfirmTargetLocal",{name:b}):((y=L(b))==null?void 0:y.source)==="pypi"?a("pkgConfirmTargetPypi",{name:b}):a("pkgConfirmTargetWasm",{name:b})}),Ue=async()=>{const b=ve.value;ve.value=null,b&&await Ge(b)},Ge=async b=>{var Je;const y=b.trim(),B=k(y);if(!B||_.value.has(B))return;if(((Je=L(B))==null?void 0:Je.source)==="unsupported"){i("show-toast",o("pkgUnsupportedHint"));return}ue.value="",_.value.add(B);const we=`install-pkg-${B}`;Pn(we,a("statusInstallingPkg",{name:y}));const Fe=await nt.loadPackage(y,Ke=>{i("add-console-output",Ke)},Ke=>{go(we,{progress:Ke})});if(Jt(we,Fe?"done":"failed"),Fe)R.value=await nt.packageStorageEngine(),M.value=new Set(_r(B,R.value).map(k)),Pl(B),C.value=uo(),u.value="";else{const Ke=a("pkgInstallFailedMsg",{name:B});ue.value=Ke,i("show-toast",Ke),u.value=""}_.value.delete(B)},ct=E(!1);let Tt=0,ne=null;const te=()=>{ne!==null&&(clearTimeout(ne),ne=null),Tt=Date.now(),ct.value=!0},V=()=>{const b=Math.max(0,pb-(Date.now()-Tt));if(b===0){ct.value=!1;return}ne!==null&&clearTimeout(ne),ne=setTimeout(()=>{ct.value=!1,ne=null},b)},A=async()=>{const b="scan-packages";Pn(b,o("statusScanningPackages")),te();try{const y=await nt.scanInstalledPackages();if(!y){i("show-toast",o("scanPackagesUnsupported"));return}R.value="native",M.value=new Set([...M.value,...Array.from(y).map(k)]),Wr(Array.from(M.value),R.value),i("show-toast",a("scanPackagesDone",{count:String(y.size)}))}finally{V(),Jt(b)}},S=async()=>{const b=await ae.pickFile([{name:o("pythonInstallerFilter"),extensions:["whl","gz","zip","tar"]}]);if(!b)return;const y=b.split(/[\\/]/).pop()||b,B=`install-file-${y}`;Pn(B,a("statusInstallingPkg",{name:y}));const we=await nt.installPackageFile(b,y,Fe=>{i("add-console-output",Fe)},Fe=>{go(B,{progress:Fe})});if(Jt(B,we?"done":"failed"),we){const Fe=k(y.replace(/\.(whl|tar\.gz|zip)$/i,"").split("-")[0]);Fe&&(R.value=await nt.packageStorageEngine(),M.value=new Set(_r(Fe,R.value).map(k)),Pl(Fe),C.value=uo()),i("show-toast",a("importPkgInstalled",{name:y}))}else i("show-toast",a("pkgInstallFailedMsg",{name:y}))},F=async b=>{const y=b.trim();if(!y)return;R.value=await nt.packageStorageEngine();const B=`uninstall-pkg-${y}`;Pn(B,a("statusUninstallingPkg",{name:y}));const we=await nt.uninstallPackage(y,Fe=>{i("add-console-output",Fe)},Fe=>{go(B,{progress:Fe})});if(Jt(B,we==="failed"?"failed":"done"),we==="failed"){i("show-toast",a("pkgUninstallFailedMsg",{name:y}));return}M.value=new Set(Ap(k(y),R.value).map(k)),i("show-toast",we==="done"?a("pkgUninstalledReal",{name:y}):a("pkgUninstalledListOnlyToast",{name:y}))};return(b,y)=>(h(),g("m3e-content-pane",my,[Ve(Yr,{title:l(o)("pkgTitle"),subtitle:l(o)("pkgSubtitle")},null,8,["title","subtitle"]),s("div",fy,[s("div",hy,[s("div",gy,[s("m3e-search-bar",{clearable:"",onClear:y[3]||(y[3]=B=>{u.value="",m.value=""})},[y[12]||(y[12]=s("span",{slot:"leading",class:"material-symbols-rounded"},"search",-1)),Lt(s("input",{slot:"input","onUpdate:modelValue":y[0]||(y[0]=B=>u.value=B),placeholder:l(o)("pkgSearchPlaceholder"),onInput:y[1]||(y[1]=B=>m.value=u.value),onKeydown:y[2]||(y[2]=_n(rt(B=>xe(u.value),["prevent"]),["enter"]))},null,40,vy),[[xn,u.value]])],32)]),s("m3e-button",{variant:"filled",size:"small",disabled:_.value.has(u.value.trim().toLowerCase())||!u.value.trim(),onClick:y[4]||(y[4]=B=>xe(u.value))},[y[13]||(y[13]=s("span",{slot:"icon",class:"material-symbols-rounded"},"download",-1)),ye(" "+p(_.value.has(u.value.trim().toLowerCase())?l(o)("installing"):l(o)("installPkg")),1)],8,yy),s("m3e-icon-button",{class:"pkg-icon-btn",size:"extra-small",title:l(o)("refreshPackagesTooltip"),onClick:A},[...y[14]||(y[14]=[s("span",{class:"material-symbols-rounded"},"refresh",-1)])],8,by),l(ae).available()?(h(),g("m3e-icon-button",{key:0,class:"pkg-icon-btn",size:"extra-small",title:l(o)("importPkgTooltip"),onClick:S},[...y[15]||(y[15]=[s("span",{class:"material-symbols-rounded"},"upload_file",-1)])],8,_y)):H("",!0)]),ue.value?(h(),g("p",xy,p(ue.value),1)):H("",!0)]),s("m3e-tabs",wy,[s("m3e-tab",{selected:"",for:"pkg-recent",onClick:y[5]||(y[5]=B=>re.value="recent")},p(l(o)("pkgTabRecent")),1),s("m3e-tab",{for:"pkg-recommended",onClick:y[6]||(y[6]=B=>re.value="recommended")},p(l(o)("pkgTabRecommended")),1),s("m3e-tab",{for:"pkg-installed",onClick:y[7]||(y[7]=B=>re.value="installed")},p(l(o)("pkgTabInstalled")),1),s("m3e-tab-panel",ky,[O.value.has("recent")?Lt((h(),g("div",Ty,[s("div",Ey,[s("span",Iy,p(l(a)("pkgCountText",{count:N.value.length})),1)]),ct.value?(h(),g("div",Sy,[y[16]||(y[16]=s("m3e-loading-indicator",null,null,-1)),s("span",null,p(l(o)("pkgListLoading")),1)])):(h(),g(ge,{key:1},[N.value.length>0?(h(),g("m3e-list",Py,[(h(!0),g(ge,null,Ne(N.value,B=>(h(),g("m3e-list-item",{key:B.name},[y[18]||(y[18]=s("span",{slot:"leading",class:"material-symbols-rounded"},"extension",-1)),ye(" "+p(B.name)+" ",1),s("span",Cy,p(l(a)("pkgInstalledAt",{time:B.time})),1),s("div",$y,[se(B.name)?H("",!0):(h(),g("m3e-button",{key:0,variant:"filled",size:"extra-small",onClick:we=>xe(B.name)},[y[17]||(y[17]=s("span",{slot:"icon",class:"material-symbols-rounded"},"download",-1)),ye(" "+p(l(o)("loadPkg")),1)],8,qy))])]))),128))])):(h(),ot(qn,{key:1,icon:"history",text:l(o)("pkgRecentEmpty")},null,8,["text"]))],64))],512)),[[Bn,re.value==="recent"]]):H("",!0)]),s("m3e-tab-panel",Ry,[O.value.has("recommended")?Lt((h(),g("div",Ay,[s("div",Ly,[s("span",zy,p(l(a)("pkgCountText",{count:He.value.length})),1),m.value.trim()&&Se.value&&Object.keys(qe.value).length>0?(h(),g("span",Oy,p(l(a)("pkgSearchHint",{count:String(Object.keys(qe.value).length)})),1)):H("",!0)]),ct.value?(h(),g("div",Dy,[y[19]||(y[19]=s("m3e-loading-indicator",null,null,-1)),s("span",null,p(l(o)("pkgListLoading")),1)])):(h(),g(ge,{key:1},[He.value.length>0?(h(),g("m3e-list",Ny,[(h(!0),g(ge,null,Ne(He.value,B=>(h(),g("m3e-list-item",{key:B.name},[y[21]||(y[21]=s("span",{slot:"leading",class:"material-symbols-rounded"},"extension",-1)),s("span",My,[ye(p(B.name)+" ",1),s("span",{class:De(["pkg-source",`is-${B.source}`])},p(Re(B)),3),B.version?(h(),g("span",Fy,p(ie(B)),1)):H("",!0)]),s("span",Wy,p(fe(B)),1),s("div",Uy,[v.value.has(k(B.name))?(h(),g("span",By,p(l(o)("pkgReferencedHint")),1)):H("",!0),B.source!=="unsupported"?(h(),g("m3e-button",{key:1,variant:"filled",size:"extra-small",disabled:_.value.has(k(B.name)),onClick:we=>xe(B.name)},[y[20]||(y[20]=s("span",{slot:"icon",class:"material-symbols-rounded"},"download",-1)),ye(" "+p(_.value.has(k(B.name))?l(o)("installing"):l(o)("loadPkg")),1)],8,jy)):(h(),g("span",{key:2,class:"pkg-unsupported",title:l(o)("pkgUnsupportedHint")},p(l(o)("pkgSourceUnsupported")),9,Hy))])]))),128))])):(h(),ot(qn,{key:1,icon:"inventory_2",text:l(o)("pkgNoAvailable")},null,8,["text"])),ce.value?(h(),g("p",Gy,p(l(a)("pkgSearchTruncated",{count:String(dr)})),1)):H("",!0)],64))],512)),[[Bn,re.value==="recommended"]]):H("",!0)]),s("m3e-tab-panel",Vy,[O.value.has("installed")?Lt((h(),g("div",Ky,[s("div",Qy,[s("m3e-button",{variant:"text",size:"extra-small",onClick:y[8]||(y[8]=B=>j.value=!j.value)},[s("span",Yy,p(j.value?"visibility_off":"visibility"),1),ye(" "+p(j.value?l(o)("pkgHideBuiltin"):l(o)("pkgShowBuiltin")),1)]),s("span",Jy,p(l(a)("pkgCountText",{count:ee.value.length})),1)]),ct.value?(h(),g("div",Xy,[y[22]||(y[22]=s("m3e-loading-indicator",null,null,-1)),s("span",null,p(l(o)("pkgListLoading")),1)])):(h(),g(ge,{key:1},[ee.value.length>0?(h(),g("m3e-list",Zy,[(h(!0),g(ge,null,Ne(ee.value,B=>(h(),g("m3e-list-item",{key:B.name},[y[24]||(y[24]=s("span",{slot:"leading",class:"material-symbols-rounded"},"extension",-1)),s("span",eb,[ye(p(B.name)+" ",1),B.version?(h(),g("span",tb,p(ie(B)),1)):H("",!0),B.source==="pypi"?(h(),g("span",nb,p(Re(B)),1)):H("",!0)]),s("span",ib,p(fe(B)),1),s("div",sb,[s("m3e-button",{variant:"outlined",size:"extra-small",onClick:we=>F(B.name)},[y[23]||(y[23]=s("span",{slot:"icon",class:"material-symbols-rounded"},"delete",-1)),ye(" "+p(l(o)("uninstall")),1)],8,ob)])]))),128))])):(h(),ot(qn,{key:1,icon:"extension_off",text:le.value>0?l(o)("pkgInstalledAllHidden"):l(o)("pkgNoInstalled")},null,8,["text"]))],64))],512)),[[Bn,re.value==="installed"]]):H("",!0)])]),s("m3e-dialog",{open:!!ve.value,onCancel:y[10]||(y[10]=B=>ve.value=null),onClosed:y[11]||(y[11]=B=>ve.value=null)},[s("span",rb,[y[25]||(y[25]=s("span",{class:"material-symbols-rounded pkg-dialog-icon"},"download",-1)),s("span",lb,p(l(o)("pkgConfirmTitle")),1)]),s("p",cb,p(Pe.value),1),s("p",ub,p(l(o)("pkgConfirmRisk")),1),s("div",db,[s("m3e-button",{variant:"text",size:"small",onClick:y[9]||(y[9]=B=>ve.value=null)},p(l(o)("cancel")),1),s("m3e-button",{variant:"filled",size:"small",onClick:Ue},p(l(o)("pkgConfirmInstall")),1)])],40,ab)]))}}),fb=mt(mb,[["__scopeId","data-v-0892bb28"]]),hb={id:"stage1",title:"Python 基础语法",icon:"auto_stories",topics:[{id:"p1_home",title:"教程导览",stage:"Python 基础语法",summary:"教程的阶段划分、学习顺序与示例运行方式。",content:{overview:"本教程以 Python 3 为基准，面向没有编程基础的读者，内容按语法、容器、控制流、函数与对象、标准库、数据可视化六个阶段组织。每一节包含概念说明、语法规则、可运行示例和常见错误，建议按顺序学习，并在编辑器中修改示例、观察输出变化。",sections:[{heading:"教程结构与学习路径",text:"六个阶段按知识依赖关系排列。前一阶段的内容会在后一阶段反复使用，跳过基础部分容易在后续示例中遇到无法理解的语法。",table:{headers:["阶段","主要内容","学习目标"],rows:[["阶段 1 基础语法","解释器、变量、数据类型、字符串、运算符","能读懂并编写简单的顺序执行程序"],["阶段 2 容器","列表、元组、集合、字典及常用操作","能组织、查找和批量处理数据"],["阶段 3 控制流","条件判断、循环、输入输出、格式化","能编写带分支和重复逻辑的完整脚本"],["阶段 4 函数与对象","函数、作用域、类、继承、迭代器","能封装代码并设计简单的对象模型"],["阶段 5 标准库","模块、文件、异常、日期、正则、JSON、pip","能使用官方模块解决实际问题"],["阶段 6 数据可视化","Matplotlib 与 Seaborn 基础","能把数据绘制成常见统计图表"]]}},{heading:"示例与运行方式",text:"教程中的代码块都可以载入编辑器运行。示例默认使用 Python 3 语法，包括 `print()` 函数、`f-string` 格式化和真正的除法。运行结果会显示在终端面板；出现报错时，先阅读异常类型和最后一行提示，再定位到对应代码行。\n\n阅读示例时建议先预测输出，再运行核对。修改参数、替换数据、故意制造错误，都是理解语法规则的有效方式。",code:`# 第一个可运行示例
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
print(f"应付: {payable:.2f}")`,takeaways:["运算符分为算术、比较、赋值、逻辑、成员、身份和位运算","/ 返回浮点数，`//` 返回整除结果，`%` 的符号与除数一致","`and` 和 `or` 返回操作数本身，并具有短路特性","优先级不确定时使用括号，既安全又易读"],tips:["不要用 `is` 比较数值或字符串，`is` 只适合判断 `None` 和单例对象。","复合赋值运算符会先计算右侧，再与左侧当前值运算。"]}}]},gb={id:"stage2",title:"Python 容器",icon:"dataset",topics:[{id:"p2_list",title:"列表 list",stage:"Python 容器",summary:"列表的创建、切片、增删改查、排序与嵌套结构。",content:{overview:"列表是有序、可变的序列，用方括号创建，元素之间用逗号分隔。列表可以保存任意类型的对象，支持索引、切片、增删改查、排序和推导式，是 Python 中使用频率最高的容器。",sections:[{heading:"创建、索引与切片",text:"列表按位置编号，索引从 0 开始，负数索引从末尾计数。切片语法与字符串一致，区间左闭右开，返回一个新列表。切片可以读取子列表，也可以批量替换或删除元素；省略起止位置时分别表示从头和到尾。",table:{headers:["写法","含义","示例 nums = [10, 20, 30, 40]","结果"],rows:[["`nums[0]`","第一个元素","`nums[0]`","10"],["`nums[-1]`","最后一个元素","`nums[-1]`","40"],["`nums[1:3]`","索引 1 到 2","`nums[1:3]`","[20, 30]"],["`nums[:2]`","前两个元素","`nums[:2]`","[10, 20]"],["`nums[::2]`","隔一个取一个","`nums[::2]`","[10, 30]"],["`nums[::-1]`","反转列表","`nums[::-1]`","[40, 30, 20, 10]"]]},code:`nums = [10, 20, 30, 40]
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
print(inventory)`,takeaways:["`del` 删除名称绑定或容器元素，不保证立即释放对象","空值、零值和空容器判定为 `False`","条件判断直接使用容器本身，比比较长度更简洁","区分 `None` 与空容器时使用 `is None`"],tips:["遍历字典并删除键时，先复制键列表或使用字典推导式生成新字典。","`del` 列表切片会直接修改原列表，操作前确认是否需要保留原数据。"]}}]},vb={id:"stage3",title:"Python 控制流",icon:"alt_route",topics:[{id:"p3_ifelse",title:"条件判断 if / else",stage:"Python 控制流",summary:"`if`、`elif`、`else` 的分支结构、条件表达式与模式匹配。",content:{overview:"条件判断让程序根据表达式的真假选择执行路径。`if` 语句检查一个条件，条件成立时执行对应代码块；`elif` 提供额外分支；`else` 处理所有条件都不成立的情况。多个分支互斥，只有第一个成立的分支会被执行。",sections:[{heading:"基本语法与执行顺序",text:"`if`、`elif`、`else` 后面必须写冒号，子代码块通过缩进划分。解释器自上而下依次判断条件，遇到第一个为真的分支就执行该分支，并跳过其余分支。`elif` 可以出现多次，`else` 最多一次且必须放在最后。条件表达式可以是比较运算、逻辑运算，也可以直接使用对象本身。",code:`score = 88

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
print("value is None:", value is None)`,takeaways:["`==` 比较值，`is` 比较是否为同一个对象","判断 `None`、`True`、`False` 使用 `is`","小整数缓存和字符串驻留属于实现细节，不能依赖","重写 `__eq__` 时应同时考虑 `__hash__`"],tips:["不要用 `is` 比较数值或字符串，结果依赖解释器实现。","判断容器是否为空使用 `if not items:`，不要与 `None` 混用。"]}}]},yb={id:"stage4",title:"Python 函数与对象",icon:"code_off",topics:[{id:"p4_functions",title:"函数定义",stage:"Python 函数与对象",summary:"函数的定义、参数类型、参数传递、默认值与返回值。",content:{overview:"函数是把一段完成特定任务的代码封装起来的结构。定义一次后可以在不同位置反复调用，通过参数接收输入，通过返回值输出结果。函数让程序可以拆分、复用和单独测试，是组织代码的基本单位。",sections:[{heading:"定义与调用",text:"函数以 `def` 开头，后接函数名、圆括号和冒号，函数体缩进。函数名应使用小写加下划线的动词或动宾短语。函数第一行的字符串是文档字符串，可以通过 `__doc__` 或 `help()` 查看。`return` 结束函数并返回结果，没有 `return` 或 `return` 后没有表达式时返回 `None`。",code:`def greet(name):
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
print(average([]))`,takeaways:["类型注解标注预期类型，运行时不会强制检查","`Optional` 表示可为 `None`，`Union` 表示多种类型之一","`list[int]`、`dict[str, int]`、`Callable` 用于容器和函数","静态检查工具才能发现注解与实际使用不一致的问题"],tips:["公开函数优先标注参数和返回值，内部短函数可以酌情省略。","注解使用具体类型，避免大量 `Any` 让检查失去意义。"]}}]},bb={id:"stage5",title:"Python 标准库",icon:"folder_zip",topics:[{id:"p5_modules",title:"模块与 import",stage:"Python 标准库",summary:"模块与包的导入方式、`__name__`、搜索路径和常用标准库。",content:{overview:"模块是包含 Python 代码的 `.py` 文件，包是包含多个模块的目录。通过 `import` 语句可以把模块中的函数、类和变量引入当前命名空间，实现代码拆分和复用。标准库、第三方库和自己编写的文件都以模块的形式组织。",sections:[{heading:"import 的几种写法",text:"`import module` 导入整个模块，通过模块名访问其中的成员；`from module import name` 只导入指定成员，使用时不需要模块前缀；`as` 可以为模块或成员起别名，常用于缩短长名称或避免冲突。导入多个成员时用逗号分隔，不建议使用 `from module import *`，因为它会污染命名空间且难以追踪来源。",code:`import math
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
    print("目录文件:", [p.name for p in root.rglob("*") if p.is_file()])`,takeaways:["`os.path.join` 按平台拼接路径，`pathlib` 使用 / 运算符","`os.walk` 递归遍历目录，`pathlib` 的 `rglob` 更简洁","删除操作不可恢复，执行前确认路径","调用外部程序使用 `subprocess`，而不是 `os.system`"],tips:["新代码优先使用 `pathlib`，路径拼接和状态判断更直观。","处理用户提供的路径时使用 `resolve()` 并校验是否在预期目录内。"]}}]},_b={id:"stage6",title:"Python 数据可视化",icon:"analytics",subcategories:[{id:"matplotlib_sub",title:"Python Matplotlib",topics:[{id:"p6_mpl_intro",title:"Matplotlib 概览",stage:"Python 数据可视化 > Python Matplotlib",summary:"Matplotlib 是 Python 最常用的绘图库，用函数调用把数据转换为折线图、柱状图等图表。",content:{overview:"Matplotlib 是 Python 最常用的绘图库，能把数据画成折线图、柱状图、饼图等。绘图过程不需要了解底层图形学，通过函数调用即可把数据转换为图形。",sections:[{heading:"Matplotlib 核心优势",text:`记录一周每天的气温后，折线图能直接呈现变化趋势：哪一天升温、哪一天降温。Matplotlib 负责把数据转换为图形。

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
print("seaborn 默认样式更简洁")`,tips:["Seaborn 依赖 Matplotlib，掌握本节的 plt 写法后再使用 Seaborn 更顺畅。"]}}]}]},xb=[hb,gb,vb,yb,bb,_b],wb={id:"ref_stage1",title:"语言速查",icon:"menu_book",topics:[{id:"ref_operators",title:"运算符与优先级",stage:"Python 参考手册 > 运算符",kind:"reference",summary:"算术、比较、逻辑、位运算一表查全，附优先级高到低。",content:{overview:"运算符按功能分几类：算数、比较、逻辑、位运算与赋值。查用法看下表，表达式里分不清先算哪个就看优先级（同一行内从左到右，括号优先）。",sections:[{text:"算术与赋值运算符：",table:{headers:["运算符","写法示例","说明"],rows:[["+ - * /","a + b","加、减、乘、除（结果是浮点数）"],["//","7 // 2 → 3","整除，向下取整"],["%","7 % 2 → 1","取余数"],["**","2 ** 10 → 1024","幂运算"],["+= -= *= /=","a += 1","运算后赋值；另有 //= %= **="],[":=","`if (n := len(a)) > 2:`","海象运算符：赋值并返回该值（3.8+）"]]}},{text:"比较与逻辑运算符（结果都是 `True` / `False`）：",table:{headers:["运算符","写法示例","说明"],rows:[["== !=","`a == b`","相等 / 不相等（比较值）"],["> < >= <=","`a >= b`","大小比较（可用于字符串、列表按字典序）"],["is / is not","a is None","是否是同一个对象（判断 None 一律用 is）"],["in / not in","x in [1, 2]","成员检测：元素在容器 / 字符串里"],["and or not","a and b","逻辑与 / 或 / 非，支持短路求值"]]}},{text:"位运算符（把整数当二进制处理）：",table:{headers:["运算符","说明"],rows:[["&","按位与：同为 1 才是 1"],["|","按位或：有一个 1 就是 1"],["^","按位异或：不同为 1"],["~","按位取反：~x 等于 -x - 1"],["<< >>","左移 / 右移，x << 1 相当于 x * 2"]]}},{text:"优先级从高到低（只列常用）：括号 `()` → 幂 `**` → 一元 `~ + -` → 乘除 `* / // %` → 加减 `+ -` → 移位 `<< >>` → 位与 `&` → 位异或 `^` → 位或 `|` → 比较 `== != < > <= >= in is` → 逻辑非 `not` → 逻辑与 `and` → 逻辑或 `or` → 赋值 `= += …`。记不住就加括号，可读性也更好。"}]}},{id:"cmd_keywords",title:"关键字速查",stage:"Python 参考手册 > 保留关键字",kind:"reference",summary:"关键字是 Python 的「规定动作」，37 个词先混个眼熟。",content:{overview:"关键字（Keywords）是 Python 预留的特殊单词，比如 `if`、`for`、`while`、`def`。它们有固定的语法含义，不能拿来当变量名或函数名。按下方分类合计共有 37 个。",sections:[{text:"通过 `import keyword; print(keyword.kwlist)` 可实时获取完整列表，按功能分类如下：",table:{headers:["功能分类","包含关键字","功能简述"],rows:[["逻辑与单例","False, True, None","布尔真值与空对象单例"],["条件控制","if, elif, else","多分支流程控制"],["循环控制","for, while, break, continue, pass","循环、跳出与空占位"],["函数与类","def, return, lambda, class","定义函数、匿名函数与类"],["异常处理","try, except, finally, raise, assert","捕获异常、抛出错误、断言"],["模块导入","import, from, as","导入模块、提取符号与别名"],["作用域","global, nonlocal, del","声明作用域与删除引用"],["逻辑运算","and, or, not, in, is","布尔运算、成员与身份检测"],["上下文管理","with","自动资源清理释放"],["协程生成","async, await, yield","异步协程、生成器产出"],["模式匹配","match, case","结构模式匹配（3.10+）"]]}},{text:"关键字是 Python 保留词，不能当变量名；常用关键字：`if`、`for`、`while`、`def`、`return`、`import`、`class`；用 `keyword.kwlist` 可以查看全部 37 个。"}]}},{id:"cmd_builtins",title:"内建函数速查",stage:"Python 参考手册 > 内置函数全集",kind:"reference",summary:"内建函数是 Python 自带的「常用工具」，开箱即用。",content:{overview:"内置函数（Built-in Functions）是 Python 启动时就准备好的工具函数，不用 `import` 直接用，比如 `print()`、`len()`、`int()`、`max()`。",sections:[{text:"按功能领域分类整理最常用的内置函数：",table:{headers:["分类","内置函数","功能说明"],rows:[["数值计算","abs, divmod, pow, round, sum, max, min","绝对值、商余、乘方、四舍五入、求和、极值"],["类型转换","int, float, str, bool, list, tuple, set, dict, bytes, chr, ord, hex, oct, bin","标量与容器类型转换、进制转换"],["对象反射","type, isinstance, issubclass, id, hash, getattr, setattr, hasattr, dir, vars, callable, repr","类型检测、内存地址、动态属性访问"],["迭代容器","len, range, enumerate, zip, map, filter, iter, next, sorted, reversed, all, any, slice","容器长度、索引配对、迭代器创建与取下一个、映射过滤、排序"],["输入输出","print, input, open, help, format","控制台打印、输入、文件、格式化"],["代码执行","eval, exec, compile, globals, locals, super, breakpoint","动态执行、作用域、继承调用"],["类与描述符","property, classmethod, staticmethod","把方法当属性访问、定义类方法与静态方法"]]}},{text:"易混淆函数对比：`sorted()` 返回新列表、不修改原数据，`list.sort()` 原位修改；`map()` 与列表推导式相比后者可读性更好，多数场景推荐推导式；类型判断优先用 `isinstance()`，它会考虑继承关系。"},{text:"安全警告：`eval()` 和 `exec()` 会把字符串当作 Python 代码直接执行。不要对不可信输入使用，有代码注入风险——只要字符串来自用户、文件或网络，攻击者就可以借它执行任意代码。学习调试时只在自己写死的字符串上使用。"},{text:"`print()` 输出、`len()` 长度、`type()` 查类型、`int()` / `str()` 转换、`max()` / `min()` 求最值；全部内置函数用 `dir(builtins)` 或 `help()` 查看。"}]}},{id:"ref_exceptions",title:"内建异常速查",stage:"Python 参考手册 > 异常类型",kind:"reference",summary:"报错信息里的异常名在这里查：是什么错、通常由什么引起。",content:{overview:"程序报错时，最后一行给出异常类型和说明。所有内建异常都继承自 `BaseException`，平时捕获用的是它的子类 `Exception`。下表按出现频率列出常见异常。",sections:[{text:"最常遇到的异常：",table:{headers:["异常类型","典型触发","处理建议"],rows:[["SyntaxError","代码写法不合法，如括号没闭合、缺冒号","按提示行号改语法，无法被 try 捕获"],["IndentationError","缩进不一致或多/少空格","统一用 4 个空格，检查报错行的上一行"],["NameError","用了未定义的变量或函数名","检查拼写、是否忘记赋值或 import"],["TypeError",'类型不匹配，如 "1" + 1','先转换类型：`int("1")` + 1'],["ValueError",'类型对但值不对，如 `int("abc")`',"校验输入内容，或改用带默认值的转换"],["KeyError","字典取了不存在的键","用 `dict.get(key, 默认值)` 或先 in 判断"],["IndexError","列表下标越界","检查长度，或用切片 / 负索引"],["AttributeError","对象没有这个属性或方法","检查对象类型与方法名拼写"],["ZeroDivisionError","除以 0 或取余 0","计算前判断分母是否为 0"],["FileNotFoundError","打开不存在的文件","先检查路径，或用 `os.path.exists` 判断"],["ModuleNotFoundError","import 了未安装的模块","pip install 对应包，或检查模块名"],["ImportError","模块存在但导入的成员不存在","检查 from … import 的成员名"],["PermissionError","没有权限读写目标文件","换路径、以管理员运行或检查文件占用"],["UnicodeDecodeError","解码文本时编码不符",'`open(..., encoding="utf-8")` 明确指定编码'],["`json.JSONDecodeError`","JSON 字符串解析失败（ValueError 子类）","先校验字符串，或用 try 包住解析"],["KeyboardInterrupt","用户按 Ctrl+C 中断程序","一般不必捕获，交给程序退出"]]}},{text:"异常层级（常用部分）：`BaseException` → `Exception` → （`ArithmeticError` → `ZeroDivisionError`、`LookupError` → `IndexError` / `KeyError`、`OSError` → `FileNotFoundError` / `PermissionError`、`ValueError` → `UnicodeError`）。捕获时优先写具体异常名，最后才用 `except Exception` 兜底。"}]}}]},kb={id:"ref_stage2",title:"容器方法速查",icon:"category",topics:[{id:"ref_str_methods",title:"字符串方法",stage:"Python 参考手册 > 字符串方法",kind:"reference",summary:"`str` 的查找、切分、拼接、大小写与格式方法一表查全。",content:{overview:"字符串一旦创建就不能改，所有「修改」方法都返回新字符串（原字符串不动）。下表按用途分组，示例里的 s 是任意字符串。",sections:[{text:"查找与判断：",table:{headers:["方法","示例","说明"],rows:[["`s.find(sub)`",'"abc".find("b") → 1',"返回首次出现的下标，找不到返回 -1"],["`s.index(sub)`",'"abc".index("b") → 1',"同 find，但找不到会抛 ValueError"],["`s.count(sub)`",'"aab".count("a") → 2',"统计子串出现次数"],["`s.startswith(x)`",'"abc".startswith("ab") → True',"是否以 x 开头（可传元组匹配多个）"],["`s.endswith(x)`",'"a.py".endswith(".py") → True',"是否以 x 结尾"],["`s.isdigit()`",'"123".isdigit() → True',"是否全是数字字符（还有 isalpha / isalnum / isspace）"]]}},{text:"切分、拼接与清理：",table:{headers:["方法","示例","说明"],rows:[["`s.split(sep)`",'"a,b".split(",") → ["a", "b"]',"按分隔符切分成列表；不传参数按任意空白切"],["`s.rsplit(sep, n)`",'"a,b,c".rsplit(",", 1) → ["a,b", "c"]',"从右侧切分，最多切 n 次"],["`s.splitlines()`",'"a\\nb".splitlines() → ["a", "b"]',"按行切分，不保留换行符"],["`sep.join(iter)`",'",".join(["a","b"]) → "a,b"',"用 sep 把字符串序列拼成一个字符串（元素必须都是字符串）"],["`s.strip()`",'" x ".strip() → "x"',"去掉两端空白；还有 lstrip / rstrip"],["`s.strip(chars)`",'"xxaxx".strip("x") → "a"',"去掉两端出现的指定字符集合"],["`s.replace(a, b)`",'"aXa".replace("X", "-") → "a-a"',"替换全部；第三参数可限制次数"]]}},{text:"大小写与对齐：",table:{headers:["方法","示例","说明"],rows:[["`s.upper()` / `s.lower()`",'"aB".upper() → "AB"',"转大写 / 转小写"],["`s.title()`",'"hello world".title() → "Hello World"',"每个单词首字母大写"],["`s.capitalize()`",'"hello".capitalize() → "Hello"',"仅首字母大写，其余变小写"],["`s.casefold()`",'"STRASSE".casefold()',"更彻底的小写（比较时用，可配 ==）"],["`s.zfill(n)`",'"7".zfill(3) → "007"',"左侧补 0 到总长 n"],["`s.center(n)` / ljust / rjust",'"x".center(3, "-") → "-x-"',"居中 / 左对齐 / 右对齐填充"],["`s.removeprefix(x)` / `removesuffix(x)`",'"a.py".removesuffix(".py") → "a"',"去前缀 / 去后缀（3.9+）"]]}},{text:'格式化：`f-string` 里 `{值:格式}` 冒号后可跟格式符 —— 保留小数 `f"{3.14159:.2f}" → "3.14"`、百分比 `f"{0.256:.1%}" → "25.6%"`、千分位 `f"{1234567:,}" → "1,234,567"`、补零对齐 `f"{7:03d}" → "007"`、进制 `f"{255:x}" → "ff"`。旧的 `%` 格式化和 `str.format()` 写法在旧代码里常见，新代码统一用 `f-string`。'}]}},{id:"ref_list_methods",title:"列表与元组方法",stage:"Python 参考手册 > 列表 / 元组方法",kind:"reference",summary:"列表增删改查与排序、元组的两个方法，附切片写法。",content:{overview:"列表（`list`）可增删改，方法都是「原位修改」不返回新列表（返回 `None`）；元组（`tuple`）不可变，只有 `count` 与 `index` 两个方法。下表里的 lst 指任意列表。",sections:[{text:"增删改：",table:{headers:["方法","示例","说明"],rows:[["`lst.append(x)`","`lst.append(4)`","在末尾追加一个元素"],["`lst.extend(it)`","`lst.extend([4, 5])`","把另一个可迭代对象的元素逐个追加"],["`lst.insert(i, x)`",'`lst.insert(0, "a")`',"在下标 i 处插入 x"],["`lst.remove(x)`","`lst.remove(3)`","删除第一个等于 x 的元素，没有则报 ValueError"],["`lst.pop(i)`","`lst.pop()` / `lst.pop(0)`","弹出并返回下标 i 的元素（默认最后一个）"],["`lst.clear()`","`lst.clear()`","清空列表"],["`del lst[i]`","`del lst[1:3]`","按切片删除（del 语句，不是方法）"]]}},{text:"查找、统计与排序：",table:{headers:["方法 / 函数","示例","说明"],rows:[["`lst.index(x)`","`lst.index(3)`","返回 x 的下标，找不到抛 ValueError"],["`lst.count(x)`","`lst.count(3)`","统计出现次数"],["x in lst","3 in lst → True","成员判断（比 index 更适合只判断有无）"],["`lst.sort()`","`lst.sort(reverse=True)`","原位排序；key= 指定比较依据，如 `key=len`"],["`sorted(lst)`","`sorted(lst, key=str.lower)`","返回排序后的新列表，原列表不动"],["`lst.reverse()`","`lst.reverse()`","原地反转；重新排序用 `lst[::-1]` 拿新列表"],["`lst.copy()`","`b = lst.copy()`","浅拷贝（b 与 lst 是两份独立列表）"],["len / sum / min / max","`sum(lst)`, `max(lst)`","内置函数：长度、求和、极值（数值序列）"]]}},{text:"元组的方法只有两个：`t.count(x)` 统计出现次数、`t.index(x)` 返回下标。元组不可变，但可以整体解包 `a, b = t`、用 `tuple(lst)` / `list(t)` 与列表互转；单元素元组要写 `(x,)`（逗号不能省）。"},{text:"切片写法 `seq[start:stop:step]`：`lst[1:3]` 取下标 1、2；`lst[:3]` 前三个；`lst[-2:]` 最后两个；`lst[::2]` 隔一个取一个；`lst[::-1]` 反转。切片返回新序列，越界不报错（自动截断）。"}]}},{id:"ref_dict_methods",title:"字典方法",stage:"Python 参考手册 > 字典方法",kind:"reference",summary:"字典取值、遍历、合并与删除的常用方法与安全写法。",content:{overview:"字典（`dict`）是键值对集合，键必须可哈希（数字、字符串、元组；列表不行）。取不存在的键会抛 `KeyError`，遍历时的顺序与插入顺序一致（3.7+）。下表里的 d 指任意字典。",sections:[{text:"取值与安全访问：",table:{headers:["方法 / 写法","示例","说明"],rows:[["`d[key]`",'`d["name"]`',"按键取值，键不存在抛 KeyError"],["`d.get(key)`",'`d.get("age", 0)`',"取值，不存在返回 None（或指定的默认值）"],["key in d",'"age" in d → True',"判断键是否存在"],["`d.setdefault(k, v)`",'`d.setdefault("tags", [])`',"键存在就返回其值；不存在先写入 v 再返回"],["`d.keys()`","list(d.keys())","所有键的视图（可直接遍历，也能转列表）"],["`d.values()`","sum(d.values())","所有值的视图"],["`d.items()`","`for k, v in d.items():`","键值对视图，遍历字典的标准写法"]]}},{text:"增删改与合并：",table:{headers:["方法 / 写法","示例","说明"],rows:[["`d[k]` = v",'`d["age"]` = 18',"新增或覆盖键值"],["`d.update(other)`",'`d.update({"a": 1})`',"把另一个字典（或键值对序列）并入，同键覆盖"],["`d.pop(key)`",'`d.pop("age", None)`',"弹出并返回该键的值；给默认值可避免 KeyError"],["`d.popitem()`","`d.popitem()`","弹出最后一个插入的键值对（3.7+ 后进先出）"],["`del d[key]`",'`del d["age"]`',"按键删除，不存在抛 KeyError"],["`d.clear()`","`d.clear()`","清空字典"],["`d.copy()`","`b = d.copy()`","浅拷贝（内层对象仍是同一个）"],["`{**d1, **d2}`","`merged = {**d1, **d2}`","合并成新字典（不修改原字典）；3.9+ 也可写 `d1 | d2`"],["`dict.fromkeys(it, v)`",'`dict.fromkeys("ab", 0)`',"用序列做键批量建字典，值默认为 None"]]}},{text:'嵌套取值链：`data.get("user", {}).get("name", "")` —— 对可能缺字段的接口数据，逐层 `get` 比层层判断更简洁。需要修改嵌套结构时要先取出再改，直接对 `d.get(k)` 的结果赋值不会写回字典。'}]}},{id:"ref_set_methods",title:"集合方法",stage:"Python 参考手册 > 集合方法",kind:"reference",summary:"去重、交并差与子集判断：集合方法和对应的运算符写法。",content:{overview:"集合（`set`）是一组无序、不重复的元素，适合去重和集合运算；要判断「有没有」比列表快得多。元素必须可哈希。表里的 s 指任意集合，每个方法都有对应的运算符写法。",sections:[{text:"增删：",table:{headers:["方法","示例","说明"],rows:[["`s.add(x)`","`s.add(3)`","添加一个元素"],["`s.update(it)`","`s.update([4, 5])`","批量添加可迭代对象里的元素"],["`s.discard(x)`","`s.discard(3)`","删除元素，不存在也不报错（推荐）"],["`s.remove(x)`","`s.remove(3)`","删除元素，不存在抛 KeyError"],["`s.pop()`","`s.pop()`","随机弹出一个元素（集合无序，别依赖具体是哪个）"],["`s.clear()`","`s.clear()`","清空集合"]]}},{text:"集合运算（方法与运算符等价）：",table:{headers:["方法","运算符","说明"],rows:[["`s.union(t)`","s | t","并集：两边的元素合在一起"],["`s.intersection(t)`","s & t","交集：两边都有的元素"],["`s.difference(t)`","s - t","差集：在 s 里但不在 t 里"],["`s.symmetric_difference(t)`","s ^ t","对称差：只在其中一边出现的元素"],["`s.issubset(t)`","`s <= t`","s 是不是 t 的子集"],["`s.issuperset(t)`","`s >= t`","s 是不是 t 的超集（包含 t 全部元素）"],["`s.isdisjoint(t)`","—","两边有没有交集（无交集为 True）"],["`s.update(t)` / intersection_update 等","s |= t 等","带 _update 后缀的是「原位更新」版本，直接改 s"]]}},{text:"常见用法：去重 `set(lst)`（顺序会变，要保序用 `dict.fromkeys(lst)`）；快速判断交集 `if set(a) & set(b):`；集合推导式 `{x * 2 for x in range(5)}`。不可变版本是 `frozenset`，可以当字典的键。"}]}}]},Tb={id:"ref_stage3",title:"标准库 API",icon:"library_books",topics:[{id:"ref_file_io",title:"文件与路径",stage:"Python 参考手册 > 文件与路径",kind:"reference",summary:"`open` 模式、文件对象方法、`os.path` 与 `pathlib` 常用接口。",content:{overview:"文件操作三步：`open` 打开 → 读或写 → 关闭。用 `with` 语句可以自动关闭，出错也不漏。路径用 `pathlib` 或 `os.path` 处理，别手拼斜杠。",sections:[{text:'`open` 的常用模式（`open(路径, 模式, encoding="utf-8")`，读写文本一律显式写 `utf-8`）：',table:{headers:["模式","含义","文件不存在时"],rows:[['"r"',"只读文本（默认）","抛 FileNotFoundError"],['"w"',"只写文本，清空原内容","新建文件"],['"a"',"追加文本，写到末尾","新建文件"],['"x"',"独占创建，已存在则报错","新建文件"],['"rb" / "wb"',"二进制读 / 写（图片、压缩包等）","同 r / w"],['"r+"',"读写，不清空（谨慎用，写入位置与长度都会影响原文件）","抛 FileNotFoundError"]]}},{text:"文件对象的方法：",table:{headers:["方法","说明"],rows:[["`f.read()`","读入全部内容返回字符串（大文件慎用）"],["`f.read(n)`","读入最多 n 个字符"],["`f.readline()`","读一行（含换行符），到末尾返回空字符串"],["`f.readlines()`","读入所有行，返回列表（每行含换行符）"],["`for line in f:`","逐行迭代 —— 处理大文件的标准写法，内存友好"],["`f.write(s)`","写入字符串，返回写入的字符数"],["`f.writelines(lines)`","把字符串序列依次写入（不自动加换行）"],["`f.seek(pos)` / `f.tell()`","移动读写位置 / 返回当前位置（按字节计）"],["`f.flush()`","立刻把缓冲区写入磁盘"],["`f.closed` / `f.name`","是否已关闭 / 文件名"]]}},{text:"`os.path` 常用（返回字符串路径）：",table:{headers:["接口","说明"],rows:[["`os.path.join(a, b)`","按当前系统拼接路径，自动处理分隔符"],["`os.path.exists(p)`","路径（文件或目录）是否存在"],["`os.path.isfile(p)` / `isdir(p)`","是不是文件 / 是不是目录"],["`os.path.basename(p)` / `dirname(p)`","取文件名 / 取所在目录"],["`os.path.splitext(p)`",'拆扩展名：("a.py" → ("a", ".py"))'],["`os.path.abspath(p)`","转成绝对路径"],["`os.path.getsize(p)` / `getmtime(p)`","文件大小（字节）/ 最后修改时间戳"]]}},{text:"`pathlib` 常用（面向对象的 `Path`，推荐新代码使用）：",table:{headers:["写法","说明"],rows:[['`Path("data")` / "a.txt"',"用 / 拼路径，跨平台"],["`p.exists()` / `is_file()` / `is_dir()`","判断存在与类型"],['`p.read_text(encoding="utf-8")`',"一次读入全文（同理 write_text）"],["`p.read_bytes()` / `write_bytes(b)`","二进制读写"],["`p.name` / `p.stem` / `p.suffix`","文件名 / 去扩展名 / 扩展名"],["`p.parent`","上级目录（Path 对象）"],["`p.iterdir()`","遍历目录内容（文件与子目录）"],['`p.glob("*.csv")`',"按通配符找文件（rglob 递归）"],["`p.mkdir(parents=True, exist_ok=True)`","建目录，父目录一并建、已存在不报错"],["`p.unlink()` / `p.rename(new)`","删除文件 / 重命名或移动"]]}}]}},{id:"ref_data_formats",title:"JSON 与日期时间",stage:"Python 参考手册 > 数据格式",kind:"reference",summary:"`json` 编解码接口与 `datetime` 常用方法。",content:{overview:"`json` 模块负责在「JSON 文本」和「Python 字典/列表」之间转换；`datetime` 模块处理日期时间。两个模块都要先 `import`。",sections:[{text:"`json` 模块（`json` 与 Python 类型对应：对象↔`dict`、数组↔`list`、字符串↔`str`、数字↔`int/float`、`true/false`↔`True/False`、`null`↔`None`）：",table:{headers:["接口","说明"],rows:[["`json.loads(s)`","把 JSON 字符串解析成 Python 对象"],["`json.dumps(obj)`","把 Python 对象序列化成 JSON 字符串"],["`json.dumps(obj, ensure_ascii=False)`","保留中文原文（默认会把中文转成 \\uXXXX）"],["`json.dumps(obj, indent=2)`","缩进美化，便于阅读与调试"],["`json.load(f)` / `json.dump(obj, f)`","直接读写文件对象（配合 open 使用）"],["`json.dumps(obj, sort_keys=True)`","键排序输出，方便对比两次结果"]]}},{text:"`datetime` 常用（`from datetime import datetime, date, timedelta`）：",table:{headers:["接口","说明"],rows:[["`datetime.now()`","当前本地日期时间"],["`datetime(2026, 10, 8, 9, 30)`","按年月日时分秒构造"],["`datetime.strptime(s, fmt)`","按格式解析字符串 → 时间对象"],['`dt.strftime("%Y-%m-%d %H:%M")`',"时间对象 → 格式化字符串"],["`dt.year` / month / day / hour / minute / second","取各字段；`dt.weekday()` 周几（周一 0）"],["`dt.date()` / `dt.time()`","取出日期部分 / 时间部分"],["`timedelta(days=3, hours=2)`","时间差对象；dt ± timedelta 直接算前后时间"],["dt2 - dt1","两个时间相减得到 timedelta（.days / .total_seconds()）"],["`dt.isoformat()`","转成 ISO 8601 字符串（接口常用）"],["`date.today()`","只要日期时用 date"]]}},{text:"常用格式符：`%Y` 四位年、`%m` 月、`%d` 日、`%H` 时（24 制）、`%M` 分、`%S` 秒、`%A` 星期全名、`%j` 一年第几天。解析用户输入或接口时间时先 `strptime`，输出给人看再 `strftime`；只要时间的先后比较，直接比较 `datetime` 对象即可，不要比字符串。"}]}},{id:"ref_re_module",title:"正则表达式 re",stage:"Python 参考手册 > 正则表达式",kind:"reference",summary:"`re` 的匹配接口与常用元字符速查。",content:{overview:'`re` 模块按「模式字符串」在文本里查找、替换。接口分两类：模块级函数（`re.match` 等，缓存编译结果）与预编译对象（`re.compile` 后复用，循环里更快）。模式串建议一律写 r"..." 原始字符串，避免反斜杠被转义。',sections:[{text:"匹配接口：",table:{headers:["接口","说明"],rows:[["`re.match(p, s)`","只从开头匹配，返回 Match 或 None"],["`re.search(p, s)`","扫描全文，返回第一个匹配"],["`re.findall(p, s)`","返回所有匹配（无分组时是字符串列表）"],["`re.finditer(p, s)`","返回匹配对象的迭代器（要取位置信息时用）"],["`re.sub(p, repl, s)`","替换全部匹配；repl 可以是字符串或函数"],["`re.split(p, s)`","按模式切分字符串"],["`re.compile(p)`","预编译：`pat = re.compile(p)` 后 `pat.search(s)` / `pat.findall(s)`"],["`m.group(n)` / `m.groups()`","取第 n 个分组 / 全部组；`m.group(0)` 是整个匹配"],["`m.start()` / `m.end()` / `m.span()`","匹配在原串中的起止下标"]]}},{text:"常用元字符与语法（模式串里写这些）：",table:{headers:["写法","含义"],rows:[[".","任意字符（默认不含换行）"],["^ / $","行首 / 行尾（配合 `re.M` 可匹配每行）"],["* + ?","前一项 0 次或多次 / 1 次或多次 / 0 或 1 次"],["{n} {n,} {n,m}","恰好 n 次 / 至少 n 次 / n 到 m 次"],["[]","字符集合：[abc]、[a-z0-9]、[^0-9]（取反）"],["|","或：cat|dog"],["()","分组，也是捕获（?:...) 只分组不捕获"],["\\d \\D","数字 / 非数字"],["\\w \\W","字母数字下划线 / 其反集"],["\\s \\S","空白（空格、制表、换行）/ 非空白"],["\\b","单词边界（\\bword\\b 精确匹配单词）"],["\\. \\\\","转义：匹配字面量 . 与 \\"]]}},{text:"常用修饰符（写成 `re.search(p, s, re.I | re.M)` 或在模式开头 `(?i)(?m)`）：`re.I` 忽略大小写、`re.M` 多行（^ $ 匹配每行）、`re.S` 让 . 匹配换行、`re.X` 允许模式串里写注释。重复使用的模式记得先 `re.compile` 一次。"}]}},{id:"ref_math_random",title:"数学、随机与统计",stage:"Python 参考手册 > 数学与统计",kind:"reference",summary:"`math` 计算、`random` 随机数与 `statistics` 统计接口。",content:{overview:"`math` 处理常规数学计算，`random` 生成随机数与随机选择，`statistics` 做均值方差这类统计（小数据量够用，大规模统计交给第三方库）。",sections:[{text:"`math` 常用（`import math`）：",table:{headers:["接口","说明"],rows:[["`math.sqrt(x)` / `math.pow(x, y)`","开平方 / 乘方（返回浮点）"],["`math.ceil(x)` / `math.floor(x)`","向上取整 / 向下取整（返回整数）"],["`math.trunc(x)` / `round(x, n)`","去掉小数部分 / 四舍五入到 n 位"],["`math.fabs(x)`","绝对值（返回浮点；整数用内置 abs）"],["`math.factorial(n)`","阶乘"],["`math.gcd(a, b)` / `math.lcm(a, b)`","最大公约数 / 最小公倍数"],["`math.pi` / `math.e`","圆周率 / 自然常数"],["`math.sin()` / `math.cos()` / `math.tan()`","三角函数，参数为弧度；用 `math.radians(角度)` 转换"],["`math.log(x, base)` / `math.log10(x)` / `math.exp(x)`","对数与指数"],["`math.isclose(a, b)`","浮点近似相等（别直接 == 比浮点）"]]}},{text:"`random` 常用（`import random`，涉及安全场景请改用 `secrets` 模块）：",table:{headers:["接口","说明"],rows:[["`random.random()`","0 ≤ `x < 1` 的随机浮点数"],["`random.randint(a, b)`","闭区间 [a, b] 的随机整数"],["`random.randrange(a, b, step)`","类似 range 取随机数（含 a 不含 b）"],["`random.uniform(a, b)`","区间内的随机浮点数"],["`random.choice(seq)` / `random.choices(seq, k=n)`","随机取一个 / 取 n 个（可重复、可带权重 weights=）"],["`random.sample(seq, k)`","不重复地取 k 个（seq 需可迭代）"],["`random.shuffle(lst)`","原地打乱列表"],["`random.seed(n)`","固定随机种子，让结果可复现（测试用）"]]}},{text:"`statistics` 常用（`import statistics`）：`mean` 平均值、`median` 中位数、`mode` 众数、`stdev` 样本标准差、`pstdev` 总体标准差、`variance` 方差、`quantiles` 分位数。数据量特别大或需要 `DataFrame` 运算时用 NumPy / `pandas`。"}]}},{id:"ref_sys_os",title:"系统与进程 sys / os",stage:"Python 参考手册 > 系统接口",kind:"reference",summary:"`sys` 解释器信息与 `os` 系统交互的常用接口。",content:{overview:"`sys` 提供解释器自身的信息（版本、参数、标准流），`os` 提供与操作系统打交道的能力（目录、环境变量、命令）。平台相关代码建议加判断（`sys.platform`）。",sections:[{text:"`sys` 常用：",table:{headers:["接口","说明"],rows:[["`sys.version`","解释器版本字符串；`sys.version_info` 可比较（如 >= (3, 11)）"],["`sys.executable`","当前解释器的可执行文件路径"],["`sys.platform`",'"win32" / "darwin" / "linux" 平台判断'],["`sys.argv`","命令行参数列表：`argv[0]` 是脚本名"],["`sys.path`","模块搜索路径列表（可临时插入目录）"],["`sys.stdout` / `sys.stderr`","标准输出 / 错误流（可重定向输出）"],["`sys.exit(code)`","结束程序，code 为 0 表示成功"],["`sys.setrecursionlimit(n)`","调整递归深度上限（默认 1000）"]]}},{text:"`os` 常用：",table:{headers:["接口","说明"],rows:[["`os.getcwd()`","当前工作目录"],["`os.chdir(path)`","切换工作目录"],["`os.listdir(path)`","列出目录内容（只返回名字）"],["`os.makedirs(path, exist_ok=True)`","递归建目录，已存在不报错"],["`os.remove(f)` / `os.rmdir(d)`","删除文件 / 删除空目录"],["`os.rename(a, b)` / `os.replace(a, b)`","重命名 / 移动（replace 覆盖已存在的目标）"],['`os.environ.get("PATH")`',"读环境变量（`os.environ` 是类似字典的映射）"],["`os.system(cmd)`","执行系统命令（简单场景；复杂场景用 subprocess）"],["`os.cpu_count()`","CPU 核心数"]]}},{text:'执行外部命令推荐 `subprocess.run(["git", "status"], capture_output=True, text=True)` —— 列表传参不经过 shell，避免拼接注入；结果取 `result.stdout` / `result.returncode`。要按文件通配批量操作时用 `glob.glob("data/*.csv")` 或 `pathlib` 的 `glob`。'}]}}]},Eb={id:"ref_stage4",title:"命令行与工具",icon:"terminal",topics:[{id:"cmd_cli_flags",title:"命令行用法",stage:"Python 参考手册 > CLI 参数",kind:"reference",summary:"在终端里给 `python` 命令加「开关」，控制它怎么运行。",content:{overview:"在终端里输入 `python` 命令时，可以加一些「开关」来控制行为：直接运行一段代码、运行某个文件、或者运行完不退出。",sections:[{text:"以下是 CPython 原生支持的标准命令行选项：",table:{headers:["命令开关","示例","核心功能说明"],rows:[["-c cmd",'python -c "import sys; `print(sys.version)`"',"将字符串作为 Python 代码直接执行"],["-m mod","python -m `http.server` 8000","以主脚本方式运行指定模块"],["-i","python -i `script.py`","脚本运行完不退出，进入交互模式"],["-v","python -v `script.py`","详细模式，打印模块导入全过程"],["-O","python -O `script.py`","基础优化，移除 assert 语句"],["-OO","python -OO `script.py`","深度优化，移除 assert 和文档字符串"],["-B","python -B `script.py`","禁止生成 .pyc 字节码缓存文件"],["-s","python -s `script.py`","不添加用户 site-packages 到检索路径"],["-E","python -E `script.py`","忽略所有 Python 环境变量"],["-q","python -q","静默启动，不打印版权信息"],["-W arg","python -W ignore `script.py`","设置警告处理策略"],["-u","python -u `script.py`","标准输出采用无缓冲模式"],["-V / --version","python -V","打印 Python 版本号"],["-h / --help","python -h","输出完整命令行帮助"]]}},{text:'`python 文件名.py` 运行文件；`python -c "代码"` 直接执行一行代码；`python -m 模块名` 运行模块；`python -i` 运行完进入交互模式，方便调试。'}]}},{id:"cmd_m_modules",title:"-m 运行模块",stage:"Python 参考手册 > 内置模块 CLI",kind:"reference",summary:"`python -m` 能运行内置小工具，比如开个网页服务器。",content:{overview:"Python 自带了很多能直接命令行运行的工具模块，用 `python -m 模块名` 就能启动，不用安装任何东西。比如 `python -m` `http.server` 就能开一个本地网页服务器。",sections:[{text:"最常用的内置命令行工具模块：",table:{headers:["模块","启动命令","功能说明"],rows:[["`http.server`","python -m `http.server` 8000","快速启动静态 HTTP 文件服务器"],["`json.tool`","python -m `json.tool` `data.json`","格式化、校验 JSON 文件"],["venv","python -m venv .venv","创建虚拟环境"],["pip","python -m `pip install pkg`","官方包管理器"],["timeit",'python -m timeit "代码"',"代码性能基准测试"],["cProfile","python -m cProfile `script.py`","性能剖析，统计函数耗时"],["pydoc","python -m pydoc -p 8080","启动本地 API 文档服务器"],["unittest","python -m unittest discover","自动运行单元测试"],["doctest","python -m doctest -v `script.py`","运行文档字符串中的测试"],["zipfile","python -m zipfile -c `a.zip` f1 f2","命令行创建/解压 ZIP"],["dis","python -m dis `script.py`","反汇编查看字节码指令"],["ast","python -m ast `script.py`","查看抽象语法树结构"]]}},{text:"`python -m` `http.server` 开网页服务器；`python -m pip` 管理第三方包；`python -m` `json.tool` 格式化 JSON；`python -m venv` 创建虚拟环境。"}]}},{id:"cmd_pip",title:"pip 命令速查",stage:"Python 参考手册 > 包管理",kind:"reference",summary:"用 `pip` 安装、卸载、查看第三方包。",content:{overview:"`pip` 是 Python 自带的包管理器，用来从网上下载别人写好的第三方库，比如 `pip install requests` 就能装上 `requests` 库。用法是 `pip` 后面跟一个子命令，再跟上包名。",sections:[{text:"最常用的 `pip` 子命令：",table:{headers:["子命令","示例","功能说明"],rows:[["install","`pip install requests`","安装第三方包；加 `==版本号` 可指定版本"],["uninstall","`pip uninstall requests`","卸载已安装的包"],["list","`pip list`","列出当前环境里已安装的所有包"],["show","`pip show requests`","查看某个包的详情：版本、安装位置、依赖"],["freeze","`pip freeze > requirements.txt`","把当前环境已装的包导出成依赖清单文件"],["install -r","`pip install -r requirements.txt`","按依赖清单批量安装，换电脑时还原环境用"],["install -U","`pip install -U requests`","把已装的包升级到最新版"]]}},{text:"日常流程：`pip install` 装包、`pip list` 看装了啥、`pip show` 查详情、`pip freeze` 导出清单，换环境时用 `pip install -r` 还原。"}]}},{id:"cmd_repl",title:"REPL 交互模式",stage:"Python 参考手册 > 交互模式",kind:"reference",summary:"直接敲 `python` 进入 >>>，一行一行试代码。",content:{overview:"在终端里直接输入 `python`（不带文件名）回车，就进入 REPL 交互模式：屏幕上出现 >>> 提示符，输入一行代码后立即执行，适合临时验证语法或查看函数用法。",sections:[{text:"REPL 常用操作：",table:{headers:["操作","做法","说明"],rows:[["进入交互模式","终端输入 python 回车","出现 >>> 提示符，等待输入"],["执行一行","在 >>> 后输入表达式回车","立刻打印结果，比如输入 1+2 回车显示 3"],["退出交互模式","输入 `exit()` 回车","Windows / Mac / Linux 通用"],["快捷键退出","Windows 按 Ctrl+Z 再回车；Mac/Linux 按 Ctrl+D","不想敲 `exit()` 时用快捷键"],["多行代码","输完以冒号结尾后自动出现 ...","for、if、def 等块语句续行，空行结束"]]}},{text:"记住：终端里只敲 `python` 就是交互模式；用 `exit()` 或 Ctrl+Z（Windows）退出。写正式程序请保存成 `.py` 文件再运行。"}]}}]},Ib=[wb,kb,Tb,Eb],Sb={id:"db_stage1",title:"入门与 SQLite",icon:"database",topics:[{id:"db_what",title:"什么是数据库",stage:"数据库 > 入门与 SQLite",summary:"数据库把数据长期保存到硬盘，支持按条件查询，比 Excel 和 Python 字典更适合管理结构化数据。",content:{overview:"列表和字典可以保存程序运行期间的数据，但程序结束后数据就消失。数据库（Database）把数据长期保存到硬盘，并能按条件快速查找。本节先建立概念：什么时候该用数据库，以及它和已有工具有什么区别。",sections:[{heading:"数据库和文件、字典的区别",text:`管理一个班级 50 名同学的姓名、年龄和成绩时，不同存储方式各有局限。Python 字典存在内存里，程序结束数据就消失；写到 Excel 里，程序自动读取和计算比较麻烦。数据库把数据存成表格长期保存，又能用 SQL 快速查询、统计。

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
conn.close()`,takeaways:["UPDATE 表 SET 字段=新值 WHERE 条件 修改符合条件的行","DELETE FROM 表 WHERE 条件 删除符合条件的行","UPDATE / DELETE 不写 WHERE 会影响全表，这是最危险的错误","修改和删除后都要 `commit()` 才生效"],tips:["执行删除前，先用同样的 WHERE 跑一次 SELECT 确认命中范围。","DELETE 删错无法恢复，重要数据库文件操作前先复制一份备份。"]}}]},Pb={id:"db_stage2",title:"进阶查询",icon:"query_stats",topics:[{id:"db_sort_agg",title:"排序与聚合统计",stage:"数据库 > 进阶查询",summary:"用 ORDER BY 排序，用 COUNT / SUM / AVG 做统计，用 GROUP BY 分组汇总。",content:{overview:"存了数据之后，最常见的需求不是把数据全部列出来，而是统计平均分、最高分，或按班级分组统计人数。排序和聚合函数让数据库直接完成这些计算。",sections:[{heading:"排序 ORDER BY",text:`排序、聚合和分组是数据库最常用的统计操作。例如按分数从高到低排列、计算全班总分和平均分、按小组统计每组平均成绩。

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
conn.close()`,takeaways:["事务把多条写操作绑成一个整体，要么全成功要么全撤销","`commit()` 提交生效，`rollback()` 撤销本次事务","多步修改用 `try/except` 包裹，异常时 rollback","银行转账这类场景必须用事务保证一致性"],tips:["一个连接默认一个事务，commit 之后下一条写操作会开启新事务。","练习时用 :memory: 库，rollback 后数据不会真的改动，放心试。"]}},{id:"db_reference",title:"SQL 常用语句速查",stage:"数据库 > 进阶查询 > 速查",kind:"reference",summary:"把最常用的 SQL 语句和聚合函数列成表，写代码时翻一翻。",content:{overview:"这一页是查阅手册，把前面学过的 SQL 语句按用途整理成表，写代码时忘了语法可以直接来查。不需要背，混个眼熟即可。",sections:[{text:"按用途分类的常用 SQL 语句：",table:{headers:["用途","语句模板","说明"],rows:[["建表","`CREATE TABLE 表 (id INTEGER PRIMARY KEY, 字段 TEXT)`","定义表结构，主键自增"],["插入","`INSERT INTO 表 (字段) VALUES (?, ?)`","? 为占位符，参数按元组传入"],["查全部","`SELECT * FROM 表`","读取所有列所有行"],["查指定列","`SELECT 字段1, 字段2 FROM 表`","只取需要的列"],["条件筛选","`SELECT * FROM 表 WHERE 字段 > 值`","支持 = > < >= <= != AND OR"],["模糊匹配","`SELECT * FROM 表 WHERE 字段 LIKE '张%'`","% 匹配任意若干字符"],["排序","`SELECT * FROM 表 ORDER BY 字段 DESC`","DESC 降序，ASC 升序"],["取前几条","`SELECT * FROM 表 ORDER BY 字段 DESC LIMIT 3`","常配排序取 Top N"],["改数据","`UPDATE 表 SET 字段 = 值 WHERE 条件`","务必带 WHERE"],["删数据","`DELETE FROM 表 WHERE 条件`","务必带 WHERE"],["计数","`SELECT COUNT(*) FROM 表`","统计行数"],["求和/平均","`SELECT SUM(字段), AVG(字段) FROM 表`","聚合函数"],["最值","`SELECT MAX(字段), MIN(字段) FROM 表`","最大、最小值"],["分组","`SELECT 字段, COUNT(*) FROM 表 GROUP BY 字段`","分组后聚合"],["提交","`conn.commit()`","写入才真正落盘"],["回滚","`conn.rollback()`","撤销本次事务"]]}},{text:'Python 侧常用操作：`sqlite3.connect(":memory:")` 建临时库；`conn.cursor()` 拿游标；`cur.execute(sql, 参数元组)` 执行；`cur.fetchone()` 取一行，`cur.fetchall()` 取全部。'}]}}]},Cb=[Sb,Pb],$b={id:"sp_stage1",title:"用 pandas 处理数据",icon:"table_chart",topics:[{id:"sp_what",title:"什么是爬虫和数据分析",stage:"爬虫和数据分析 > pandas 入门",summary:"爬虫负责从网上收集数据，数据分析负责把一堆数字变成结论。先看全貌再动手。",content:{overview:"「爬虫和数据分析」其实是两件事：爬虫（Web Spider）自动从网页上收集数据，数据分析（Data Analysis）把收集来的杂乱数据清洗、统计，最后变成能看懂的图表和结论。先建立整体认识，知道数据是怎么从网页变成结论的。",sections:[{heading:"数据分析的完整流程",text:`以全市 20 家奶茶店的价格排名为例：手动逐家打开网页记录价格耗时且容易出错，爬虫可以自动抓取价格表格；数据分析则对抓取到的价格排序、求平均、绘制柱状图，从而看出哪家最贵。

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
    print("平均销售额:", df["销售额"].mean())`,takeaways:["CSV 是逗号分隔的纯文本表格，跨软件通用","`pd.read_csv(path)` 把 CSV 读成 `DataFrame`","`df.to_csv(path)` 把表格存成 CSV","读文件时注意编码，中文 CSV 常用 utf-8 或 gbk"],tips:["从网上下载的 CSV 常有表头缺失或编码问题，先用记事本打开看一眼内容。","保存时用 `index=False` 可以避免把行号写进 CSV。"]}}]},qb={id:"sp_stage2",title:"网络与网页基础",icon:"travel_explore",topics:[{id:"sp_http",title:"HTTP 请求与响应",stage:"爬虫和数据分析 > 网络与网页",summary:"浏览器和服务器之间一问一答：客户端发送请求，服务器返回响应。爬虫就是自动完成这件事。",content:{overview:"打开网页时，浏览器向服务器发送一个请求（Request），服务器处理后返回一个响应（Response）。爬虫的原理就在这个「一问一答」上：用程序代替浏览器自动发送请求、接收返回内容。",sections:[{heading:"请求里有什么",text:`HTTP 请求由请求方法、URL 和请求头等部分组成。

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
    time.sleep(1)   # 每次请求后等 1 秒，减轻服务器压力`,takeaways:["控制请求频率，两次之间加延时，别压垮服务器","遵守网站 `robots.txt` 的抓取约定","不抓取个人隐私数据，不绕过登录和付费墙","公开发布数据时注明来源"],tips:["`time.sleep(1)` 是最简单的礼貌做法，实际可根据网站承受力调整。","拿不准能不能抓时，优先看网站的服务条款和 `robots.txt`。"]}}]},Rb=[$b,qb],Ab={id:"web_stage1",title:"Web 与 HTTP 基础",icon:"language",topics:[{id:"web_what",title:"什么是 Web",stage:"Web > Web 基础",summary:"Web 就是浏览器和服务器之间通过 HTTP 交换数据的系统，理解一次访问发生了什么。",content:{overview:"浏览器是客户端，服务器存着网页和数据，两者通过 HTTP 协议一问一答。先建立整体图景，后面写后端、调接口会更容易理解。",sections:[{heading:"客户端与服务器",text:`浏览器每次打开网页都要向服务器请求内容，服务器只负责把数据发回来。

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
print("返回内容:", resp.text)`,takeaways:["API 是服务器开放给程序调用的接口，返回 JSON","REST 用 URL 表示资源（/users/1）","用 HTTP 方法表示操作：GET 查、POST 增、PUT 改、DELETE 删","看懂这套约定就能读懂大多数 API 文档"],tips:["`requests` 首次运行会提示安装，接口需要联网。","接口文档通常列出每个端点的 URL、方法、参数和返回示例。"]}}]},Lb={id:"web_stage2",title:"调用接口与数据",icon:"data_object",topics:[{id:"web_json_module",title:"json 编解码",stage:"Web > 处理 Web 数据",summary:"`json` 模块把 JSON 文本转成 Python 字典，也能把字典转回 JSON，是处理接口数据的必备工具。",content:{overview:"上一课知道 JSON 长什么样了，但 Python 不能直接用字符串。标准库 `json` 负责两件事：把 JSON 文本解析成 Python 字典（`loads`），把 Python 字典转成 JSON 文本（`dumps`）。处理 Web 数据几乎离不开它。",sections:[{heading:"解析 JSON：json.loads",text:"`json.loads` 把 JSON 文本解析为 Python 字典或列表，`json.dumps` 把 Python 对象编码为 JSON 文本。\n\n`json.loads(字符串)` 返回字典或列表，之后按普通容器的方式取值。",code:`import json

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
print(resp.text)`,takeaways:["GET 用于查询，POST 用于提交数据","POST 数据放在请求体，不在 URL 上","登录、发帖、下单都用 POST","`requests.post(url, json=字典)` 提交 JSON 数据"],tips:["密码、身份证等敏感信息绝不要放在 URL 参数里。","提交 JSON 时 Content-Type 会自动设为 application/json。"]}},{id:"web_reference",title:"HTTP 速查表",stage:"Web > 处理 Web 数据 > 速查",kind:"reference",summary:"把 HTTP 方法、状态码、请求头和 JSON 操作整理成一张表，写 Web 代码时查阅。",content:{overview:"这一页是查阅手册，把 Web 基础里出现过的方法、状态码、请求头和 Python `json` 操作汇总成表，写代码忘了就来翻。",sections:[{text:"REST 常用 HTTP 方法：",callouts:[{variant:"tertiary",label:"小技巧",content:"PUT 是整体替换，PATCH 是部分更新；实际接口里 PATCH 比 PUT 更常见，注意区分。"}],table:{headers:["方法","操作","示例"],rows:[["GET","查询资源","GET /users 获取用户列表"],["POST","新建资源","POST /users 创建用户"],["PUT","更新资源","PUT /users/1 更新 1 号用户"],["DELETE","删除资源","DELETE /users/1 删除 1 号用户"]]}},{text:"常见状态码：",table:{headers:["状态码","含义"],rows:[["200","成功"],["301/302","重定向跳转"],["400","请求参数错误"],["403","无权限"],["404","资源不存在"],["500","服务器内部错误"],["503","服务暂不可用"]]}},{text:"Python `json` 模块常用操作：",callouts:[{variant:"tertiary",label:"小技巧",content:"`loads/dumps` 处理字符串，`load/dump` 处理文件对象；带 s 的版本多一步字符串转换。"}],table:{headers:["操作","写法","作用"],rows:[["解析 JSON","`json.loads(字符串)`","JSON 文本 → Python 字典"],["生成 JSON","`json.dumps(对象, ensure_ascii=False)`","字典 → JSON 文本"],["美化输出","`json.dumps(d, indent=2)`","带缩进的易读格式"],["请求解析","`resp.json()`","requests 响应直接转字典"]]}}]}}]},zb=[Ab,Lb],Ob={id:"auto_stage1",title:"文件与文件夹",icon:"folder",topics:[{id:"auto_what",title:"什么是自动化",stage:"自动化 > 文件与文件夹",summary:"自动化让程序完成重复、有规律的工作：批量改名、整理文件、定时汇总。",content:{overview:"下载文件夹里堆了几百张图，手动逐张改名耗时；每天下班前还要把日报汇总成一张表。这类重复、有规律的工作，可以写一次脚本交给电脑完成。",sections:[{heading:"自动化适合做什么",text:`自动化适合处理重复、规则明确、数量多的任务。脚本按固定流程批量处理文件和数据，不需要人工逐项操作。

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
    print("总销量:", df["数量"].sum())`,takeaways:["`pd.concat([df1, df2])` 合并多张表","批量报表读取后先合并再 `groupby` 汇总","`pd.read_csv(path)` 直接读取磁盘上的 CSV 文件","结果可以用 `df.to_csv(path)` 存回文件"],tips:["合并时 `ignore_index=True` 让行号重新连续。","文件很多时用 `glob` 找出所有 CSV 路径再循环读取。"]}}]},Db={id:"auto_stage2",title:"定时与任务自动化",icon:"schedule",topics:[{id:"auto_datetime",title:"时间计算与定时",stage:"自动化 > 定时任务",summary:"`datetime` 获取当前时间，`timedelta` 做时间推算，是定时脚本的基础。",content:{overview:"自动化脚本经常要和时间打交道：今天日期是多少、七天后是几号、程序运行了多久。标准库 `datetime` 提供日期时间的表示和计算，是定时任务的基础。",sections:[{heading:"获取当前日期",text:"`datetime` 可以获取当前日期，也能通过 `timedelta` 推算未来或过去的日期。\n\n`datetime.date.today()` 拿到今天的日期；`datetime.datetime.now()` 拿到日期加时间。下面的输出会随运行当天变化。",code:`from datetime import date, timedelta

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
    print(df.groupby("商品")["数量"].sum())`,takeaways:["完整自动化脚本：读取 → 统计 → 输出","可把示例改成读取自己的 CSV 文件","`groupby` 按维度汇总，再打印或保存","配 `logging` 记录运行过程，便于排查"],tips:["替换数据源和统计维度后，即可得到可用的自动化报表脚本。","先在小数据上跑通，再接到真实文件上。"]}},{id:"auto_reference",title:"自动化常用操作速查",stage:"自动化 > 定时任务 > 速查",kind:"reference",summary:"把 `pathlib`、文件读写、`shutil`、`datetime`、`logging` 的常用操作列成表备查。",content:{overview:"这一页是查阅手册，把自动化系列用到的模块和常用操作整理成表，写脚本时忘了语法直接来查。",sections:[{text:"路径与文件遍历：",table:{headers:["操作","写法","作用"],rows:[["拼接路径",'`Path("a")` / "b.txt"',"用 / 拼接路径，自动适配系统"],["文件名","`p.name` / `p.stem` / `p.suffix`","完整名 / 不含后缀 / 扩展名"],["父目录","`p.parent`","所在文件夹"],["遍历目录",'`Path("dir").iterdir()`',"列出文件夹下每一项"],["按后缀筛选",'`p.glob("*.txt")`',"找出所有 txt 文件"]]}},{text:"文件读写与系统操作：",table:{headers:["操作","写法","作用"],rows:[["写文件",'`open(f, "w", encoding="utf-8")`',"覆盖写入文本"],["读文件",'`open(f, "r", encoding="utf-8")`',"读取文本"],["追加",'`open(f, "a", encoding="utf-8")`',"在末尾追加"],["复制文件","`shutil.copy(源, 目标)`","复制单个文件"],["移动文件","`shutil.move(源, 目标)`","移动或重命名"],["打包",'`shutil.make_archive(名, "zip", 目录)`',"目录打成 zip"]]}},{text:"时间与日志：",table:{headers:["操作","写法","作用"],rows:[["今天日期","`date.today()`","获取当前日期"],["时间差","`timedelta(days=7)`","表示 7 天，可加减"],["格式化",'`d.strftime("%Y-%m-%d")`',"日期转字符串"],["记日志",'`logging.info("...")`',"记录普通信息"],["日志配置","`logging.basicConfig(level=...)`","设置输出级别与格式"]]}}]}}]},Nb=[Ob,Db],Mb=xb,Fb=[{id:"python",title:"Python教程",icon:"code",summary:"Python 从零到进阶：语法、容器、控制流、函数与对象、标准库、数据可视化。",stages:Mb},{id:"reference",title:"Python 参考手册",icon:"menu_book",summary:"写法速查：关键字、内建函数与异常、容器方法、标准库 API、命令行工具，按用途分类随查随用。",stages:Ib},{id:"database",title:"数据库",icon:"database",summary:"SQL 基础、常见数据库与 Python 连接方式。",stages:Cb},{id:"scraping",title:"爬虫和数据分析",icon:"travel_explore",summary:"网络请求、网页解析、数据清洗与可视化分析。",stages:Rb},{id:"web",title:"Web",icon:"language",summary:"HTTP 基础、接口与前后端协作。",stages:zb},{id:"automation",title:"自动化",icon:"smart_toy",summary:"用脚本处理重复工作：文件、表格、定时任务。",stages:Nb}];let pr=null,gc=-1;function Os(){const e=ko.value;return(!pr||gc!==e)&&(pr=[...Fb,...Kf()],gc=e),pr}function ks(e){if(e)return Os().find(t=>t.id===e)}function mo(e){return Os().find(t=>t.stages.some(n=>{var i,o;return((i=n.topics)==null?void 0:i.some(a=>a.id===e))||((o=n.subcategories)==null?void 0:o.some(a=>a.topics.some(d=>d.id===e)))}))}const Wb=[{topicId:"p1_syntax",questions:[{id:"p1_syntax_q1",type:"choice",question:"Python 中靠什么表示代码块的层级关系？",options:["花括号 {}","缩进","分号 ;","中括号 []"],answerIndex:1,explanation:"Python 用缩进表示代码块，同一层级的代码缩进必须一致。"},{id:"p1_syntax_q2",type:"choice",question:"下面哪一行是合法的 Python 注释？",options:["// 这是注释","# 这是注释","<!-- 这是注释 -->","/* 这是注释 */"],answerIndex:1,explanation:"Python 用 # 开头写注释，这一行的内容不会被执行。"},{id:"p1_syntax_q3",type:"multi",question:"下面哪些是合法的 Python 变量名？（多选，少选或多选都算错）",options:["name","2name","my_var","class"],answerIndexes:[0,2],explanation:"变量名不能以数字开头（2name 不合法），也不能用关键字（class 不合法）。"},{id:"p1_syntax_q4",type:"blank",question:"补全：给变量 x 赋值 1 的写法是 ____ = 1；把它打印出来要用 ____(x)。",blanks:[["x"],["print"]],explanation:"赋值用 变量名 = 值；打印用内置函数 print()。"},{id:"p1_syntax_q5",type:"order",question:"把下面三行按「定义函数并调用」的正确顺序排列。",items:['    print("hi")',"greet()","def greet():"],correctOrder:[2,0,1],explanation:"先 def 定义函数，再写函数体（缩进），最后调用。"},{id:"p1_syntax_q6",type:"code",question:"用 print() 输出两行文本：第一行 Python，第二行 真好学。",starterCode:"# 任务：输出两行文本，第一行 Python，第二行 真好学",expectedOutput:`Python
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
# 提示：import matplotlib 后先 matplotlib.use("Agg")，再导入 pyplot`,expectedOutput:"绘图完成"}]}],Ub=[{topicId:"db_what",questions:[{id:"db_what_q1",type:"choice",question:"和 Python 字典相比，数据库最主要的优势是？",options:["语法更简单","数据长期保存且能按条件快速查找","不需要写代码","只能存数字"],answerIndex:1,explanation:"字典里的数据一关程序就消失；数据库能把数据存到硬盘，并支持索引快速查询。"},{id:"db_what_q2",type:"choice",question:"关系型数据库里，一行记录通常对应？",options:["一个字段","一条完整的数据（如一个同学）","一张表","一个程序"],answerIndex:1,explanation:"表中每一行是一条记录，每一列是一个字段（如姓名、年龄）。"},{id:"db_what_q3",type:"code",question:"给定书目列表，用列表推导式挑出价格大于等于 40 元的书名并逐行打印。",starterCode:`# 任务：打印价格 >= 40 的书名，每行一个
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
乙 150.0`},{id:"db_transaction_q4",type:"order",question:"把下面「使用 SQLite 连接」的完整生命周期排正确。",items:["用 sqlite3.connect 连接数据库","用 cursor.execute 执行 SQL 语句","一切正常时调用 commit() 提交","用完后调用 close() 关闭连接"],correctOrder:[0,1,2,3],explanation:"先连接，再执行 SQL，正常就 commit，最后 close 关闭；出错时改用 rollback。"}]}],Bb=[{topicId:"sp_what",questions:[{id:"sp_what_q1",type:"choice",question:"在数据分析流程里，爬虫的主要作用是？",options:["画图表","自动从网页收集数据","设计网页布局","编译程序"],answerIndex:1,explanation:"爬虫负责获取数据，pandas 负责清洗和统计，matplotlib 负责画图。"},{id:"sp_what_q2",type:"choice",question:"pandas 中一整张表叫什么？",options:["Series","DataFrame","List","Dict"],answerIndex:1,explanation:"DataFrame 是二维表格；Series 只是其中一列。"},{id:"sp_what_q3",type:"code",question:"用 pandas 建一张水果价格表（苹果 5.5、香蕉 3.0、橙子 4.2），打印平均价格。",starterCode:`# 任务：建表后打印 价格 列的平均值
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
共 3 个地址`}]}],jb=[{topicId:"web_what",questions:[{id:"web_what_q1",type:"choice",question:"在 Web 架构中，浏览器属于？",options:["客户端","服务器","数据库","路由器"],answerIndex:0,explanation:"浏览器是客户端，负责发请求和渲染；远方服务器存数据、回响应。"},{id:"web_what_q2",type:"choice",question:"客户端和服务器之间通过什么协议通信？",options:["FTP","HTTP","SMTP","SSH"],answerIndex:1,explanation:"Web 基于 HTTP（超文本传输协议）交换数据。"},{id:"web_what_q3",type:"code",question:'模拟一次请求响应：请求 "GET /users/profile"，响应 "200 OK, 用户资料数据"，分两行打印。',starterCode:"# 任务：打印客户端发送与服务器返回两行",expectedOutput:`客户端发送: GET /users/profile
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
新笔记编号: 101`},{id:"web_post_q4",type:"multi",question:"关于 GET 和 POST 的区别，下面哪些说法正确？（多选）",options:["GET 的参数放在 URL 里","POST 的数据放在请求体里","提交密码应该用 POST，不要放 URL","GET 和 POST 完全一样，随便用"],answerIndexes:[0,1,2],explanation:"GET 参数在 URL、POST 数据在请求体；敏感信息（如密码）不能暴露在 URL。"}]}],Hb=[{topicId:"auto_what",questions:[{id:"auto_what_q1",type:"choice",question:"下面哪项最适合用自动化脚本完成？",options:["写一篇作文","给 200 个文件按规则批量改名","画一幅画","和朋友聊天"],answerIndex:1,explanation:"重复、有规律、数量大的工作最适合自动化。"},{id:"auto_what_q2",type:"multi",question:"自动化常见的应用场景包括？（多选）",options:["批量重命名和整理文件","汇总多个 CSV 报表","定时备份文件夹","手动逐字输入文档"],answerIndexes:[0,1,2],explanation:"前三项都是重复规律的任务；手动输入不在其列。"},{id:"auto_what_q3",type:"code",question:'给定文件列表 ["照片.jpg","报告.pdf","笔记.txt"]，用 enumerate 从 1 开始加两位序号，逐行打印。',starterCode:`# 任务：输出 01_照片.jpg 这种格式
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
df = pd.DataFrame({"商品": ["笔", "笔", "本", "本"], "数量": [10, 7, 5, 9]})`,expectedOutput:{mode:"regex",pattern:"本\\s+14\\s*笔\\s+17",flags:"s"}}]}],Jr=[1,3,7,15],Lu="python_you_quiz_wrong_book",Gb=1,Vb=864e5,Kb=["choice","multi","blank","order","code"],Xr=E(0),Qb=(e,t)=>`${e}#${t}`,_s=e=>typeof e=="number"&&Number.isFinite(e),vc=e=>typeof e=="string"&&e.length>0,qr=e=>Jr[e]*Vb;function Yb(e,t){if(!e||typeof e!="object")return null;const n=e;if(!vc(n.topicId)||!vc(n.questionId))return null;const i=Kb.includes(n.type)?n.type:"choice",o=_s(n.scheduleStep)?Math.min(Math.max(Math.floor(n.scheduleStep),0),Jr.length-1):0,a=_s(n.lastWrongAt)?n.lastWrongAt:t,d={topicId:n.topicId,questionId:n.questionId,type:i,wrongCount:_s(n.wrongCount)?Math.max(1,Math.floor(n.wrongCount)):1,firstWrongAt:_s(n.firstWrongAt)?n.firstWrongAt:a,lastWrongAt:a,scheduleStep:o,dueAt:_s(n.dueAt)?n.dueAt:a+qr(o),lastResult:n.lastResult==="pass"||n.lastResult==="fail"?n.lastResult:"fail"};return _s(n.masteredAt)&&(d.masteredAt=n.masteredAt),typeof n.lastAnswer=="string"&&(d.lastAnswer=n.lastAnswer),d}let ua=null;function os(){if(ua)return ua;let e=null;try{const o=Oe.getItem(Lu);o&&(e=JSON.parse(o))}catch{e=null}const t=Array.isArray(e)?e:e&&typeof e=="object"&&Array.isArray(e.records)?e.records:[],n=new Set,i=[];for(const o of t){const a=Yb(o,Date.now());if(!a)continue;const d=Qb(a.topicId,a.questionId);n.has(d)||(n.add(d),i.push(a))}return ua=i,i}function Ca(e){ua=e;try{Oe.setItem(Lu,JSON.stringify({version:Gb,records:e}))}catch{}Xr.value++}function zu(e,t=Date.now()){const n=i=>i.masteredAt?2:i.dueAt<=t?0:1;return[...e].sort((i,o)=>{const a=n(i)-n(o);return a!==0?a:i.dueAt!==o.dueAt?i.dueAt-o.dueAt:o.lastWrongAt-i.lastWrongAt})}function Jb(e,t){return os().find(n=>n.topicId===e&&n.questionId===t)||null}function Xb(e,t=Date.now()){return!e.masteredAt&&e.dueAt<=t}function Ou(e,t,n,i,o,a){const d=e.find(u=>u.topicId===t&&u.questionId===n);if(d){d.wrongCount+=1,d.scheduleStep=Math.min(d.scheduleStep+1,Jr.length-1),d.lastWrongAt=o,d.dueAt=o+qr(d.scheduleStep),d.lastResult="fail",d.lastAnswer=a,delete d.masteredAt;return}e.push({topicId:t,questionId:n,type:i,wrongCount:1,firstWrongAt:o,lastWrongAt:o,scheduleStep:0,dueAt:o+qr(0),lastResult:"fail",lastAnswer:a})}function Du(e,t,n,i){const o=e.find(a=>a.topicId===t&&a.questionId===n);return!o||o.masteredAt?!1:(o.masteredAt=i,o.scheduleStep=0,o.dueAt=i,o.lastResult="pass",!0)}function Zb(e,t,n,i=Date.now()){if(!e||!t)return;const o=os();Ou(o,e,t,n,i),Ca(o)}function e1(e,t,n=Date.now()){if(!e||!t)return!1;const i=os();return Du(i,e,t,n)?(Ca(i),!0):!1}function Nu(e,t=Date.now()){if(e.length===0)return 0;const n=os();let i=0;for(const o of e){const a=n.find(d=>d.topicId===o.topicId&&d.questionId===o.questionId);if(o.verdict===null){a&&a.lastResult!==null&&(a.lastResult=null,i++);continue}if(o.verdict==="fail"){const d=!!a&&o.answer!==void 0&&a.lastAnswer!==o.answer;(!a||a.lastResult!=="fail"||d)&&(Ou(n,o.topicId,o.questionId,o.type,t,o.answer),i++);continue}a&&a.lastResult!=="pass"&&Du(n,o.topicId,o.questionId,t)&&i++}return i>0&&Ca(n),i}function t1(e){const t=os(),n=t.filter(i=>i.topicId!==e);n.length!==t.length&&Ca(n)}const yc=new Map;function n1(e){const t=yc.get(e.id);if(t)return[...t];const n=e.items.map((i,o)=>o);for(let i=0;i<8;i++){for(let o=n.length-1;o>0;o--){const a=Math.floor(Math.random()*(o+1));[n[o],n[a]]=[n[a],n[o]]}if(n.some((o,a)=>o!==e.correctOrder[a]))break}return yc.set(e.id,n),[...n]}const Mu="python_you_quiz_answers";let Hi=null;function $a(){if(Hi)return Hi;try{const e=localStorage.getItem(Mu);if(e){const t=JSON.parse(e);if(t&&typeof t=="object")return Hi=t,Hi}}catch{}return Hi={},Hi}function Fu(e){Hi=e;try{localStorage.setItem(Mu,JSON.stringify(e))}catch{}}function Wu(e){return{...$a()[e]||{}}}function i1(e,t,n){const i=$a();i[e]||(i[e]={}),i[e][t]=n,Fu(i)}function s1(e){const t=$a();t[e]&&(delete t[e],Fu(t))}const Uu="python_you_quiz_results";let Gi=null;function Ds(){if(Gi)return Gi;try{const e=localStorage.getItem(Uu);if(e){const t=JSON.parse(e);if(t&&typeof t=="object")return Gi=t,Gi}}catch{}return Gi={},Gi}function Zr(e){Gi=e;try{localStorage.setItem(Uu,JSON.stringify(e))}catch{}}function Bu(e,t,n){const i=Ds();i[e]||(i[e]={}),i[e][t]=n,Zr(i),ju(e,t,n)}function ju(e,t,n){const i=o1(e,t);if(!i||i.type==="code")return;const o=JSON.stringify(($a()[e]||{})[t]??null);Nu([{topicId:e,questionId:t,type:i.type,verdict:n,answer:o}])}function o1(e,t){var n;return(n=Hu().get(e))==null?void 0:n.questions.find(i=>i.id===t)}function Vi(e,t){var i;return((i=Ds()[e])==null?void 0:i[t])??null}function a1(e,t){var i;const n=Ds();(i=n[e])!=null&&i[t]&&(delete n[e][t],Object.keys(n[e]).length===0&&delete n[e],Zr(n),ju(e,t,null))}function qs(e){const t=On(e);if(!t)return{correct:0,total:0,answered:0};const i=Ds()[e]||{};let o=0,a=0;for(const d of t.questions){const u=i[d.id];u&&(a++,u==="pass"&&o++)}return{correct:o,total:t.questions.length,answered:a}}let lo=null,bc=-1;const Hu=()=>{const e=ko.value;if(!lo||e!==bc){lo=new Map;for(const t of c1)lo.set(t.topicId,t);for(const t of Qf())lo.set(t.topicId,t);bc=e}return lo};function On(e){return Hu().get(e)||null}function r1(e,t){if(t===void 0)return!1;switch(e.type){case"choice":return t===e.answerIndex;case"multi":{if(!Array.isArray(t))return!1;const n=[...t].sort((o,a)=>o-a),i=[...e.answerIndexes].sort((o,a)=>o-a);return n.length===i.length&&n.every((o,a)=>o===i[a])}case"blank":{if(!Array.isArray(t))return!1;const n=t;return n.length!==e.blanks.length?!1:e.blanks.every((i,o)=>{const a=String(n[o]??"").trim().toLowerCase();return a.length>0&&i.some(d=>d.trim().toLowerCase()===a)})}case"order":{if(!Array.isArray(t))return!1;const n=t;return n.length===e.correctOrder.length&&n.every((i,o)=>i===e.correctOrder[o])}default:return!1}}function Gu(e){const t=qs(e);return t.total>0&&t.correct===t.total}const _c="python_you_completed_topics";function l1(e){try{const t=localStorage.getItem(_c);let n=[];if(t){const i=JSON.parse(t);Array.isArray(i)&&(n=i)}n.includes(e)||(n.push(e),localStorage.setItem(_c,JSON.stringify(n)))}catch{}}function Rr(e){return Gu(e)?(l1(e),!0):!1}const c1=[...Wb,...Ub,...Bb,...jb,...Hb],u1=e=>e.includes("方法")?"method":e.includes("函数")?"function":e.includes("关键字")?"keyword":e.includes("异常")?"exception":e.includes("模块")?"module":e.includes("命令")||e.includes("子命令")||e.includes("开关")?"command":"api",fo=e=>e.replace(/`/g,"").trim(),d1=/^[\w.[\](){}'"<>=+\-*/%:,!?|&^~@ ]{1,42}$/,p1=e=>d1.test(e)&&/[A-Za-z_]/.test(e)&&!/[一-鿿]/.test(e),m1=/^[A-Za-z_][\w.]*$/,f1=e=>{const t=e.split(",").map(n=>n.trim()).filter(Boolean);return t.length<2?[]:t.every(n=>m1.test(n))?t:[]},xc=e=>fo(e).replace(/\s+/g," ").trim(),h1=()=>{const e=[],t=[],n=[],i=new Set,o=(a,d,u,m,_,k)=>{const R=m.topicId+"|"+a.toLowerCase();i.has(R)||(i.add(R),e.push({name:a,kind:d,detail:u,topicId:m.topicId,topicTitle:m.title,seriesTitle:m.seriesTitle,sectionIndex:_,rowIndex:k}))};for(const a of Os())for(const d of a.stages){const u=[...d.topics||[]];for(const m of d.subcategories||[])u.push(...m.topics);for(const m of u){const _={topicId:m.id,title:m.title,summary:m.summary,seriesTitle:a.title,stageTitle:d.title};t.push(_);const k=xc([m.content.overview||"",...m.content.tips||[],...m.content.takeaways||[]].join(`
`));k&&n.push({topicId:_.topicId,topicTitle:_.title,seriesTitle:_.seriesTitle,stageTitle:_.stageTitle,heading:"",text:k}),m.content.sections.forEach((R,M)=>{const v=[],W=R.table;W&&v.push(...W.headers,...W.rows.flat());const J=xc([R.heading||"",R.text||"",R.notes||"",...(R.callouts||[]).flatMap(O=>[O.label||"",O.content]),...v,R.code||""].join(`
`));if(J&&n.push({topicId:_.topicId,topicTitle:_.title,seriesTitle:_.seriesTitle,stageTitle:_.stageTitle,sectionIndex:M,heading:fo(R.heading||""),text:J}),!W||W.rows.length===0)return;const re=u1(W.headers[0]||"");W.rows.forEach((O,C)=>{const N=fo(O[0]||""),K=fo(O[O.length-1]||"");if(p1(N)){o(N,re,K,_,M,C);return}const be=f1(fo(O[1]||""));for(const Ie of be)o(Ie,re,K,_,M,C)})})}}return{apis:e,topics:t,sections:n}};let mr=null,wc=-1;const g1=()=>{const e=ko.value;return(!mr||wc!==e)&&(mr=h1(),wc=e),mr},v1=(e,t)=>{const n=e.toLowerCase();return n===t?0:n.startsWith(t)?1:n.includes(t)?2:-1},y1=(e,t,n=46)=>{const i=e.toLowerCase().indexOf(t);if(i<0)return e.slice(0,n*2);const o=Math.max(0,i-n),a=Math.min(e.length,i+t.length+n);return`${o>0?"…":""}${e.slice(o,a)}${a<e.length?"…":""}`},b1=(e,t=80)=>{const n=e.trim(),i=n.toLowerCase();if(!i)return{topics:[],apis:[],sections:[],total:0};const o=g1(),a=o.apis.map(m=>({e:m,score:v1(m.name,i)})).filter(m=>m.score>=0).sort((m,_)=>m.score-_.score||m.e.name.length-_.e.name.length).slice(0,t).map(m=>m.e),d=o.topics.map(m=>{const _=m.title.toLowerCase();let k=_.includes(i)?_.startsWith(i)?0:1:-1;return k<0&&m.summary.toLowerCase().includes(i)&&(k=2),k<0&&(m.seriesTitle.toLowerCase().includes(i)||m.stageTitle.toLowerCase().includes(i))&&(k=3),{t:m,score:k}}).filter(m=>m.score>=0).sort((m,_)=>m.score-_.score||m.t.title.length-_.t.title.length).slice(0,t).map(m=>m.t),u=o.sections.map(m=>{const _=!!m.heading&&m.heading.toLowerCase().includes(i),k=m.text.toLowerCase().includes(i);if(!_&&!k)return null;const R=_?0:m.sectionIndex===void 0?3:1;return{entry:m,score:R,snippet:y1(m.heading?`${m.heading} · ${m.text}`:m.text,i)}}).filter(m=>!!m).sort((m,_)=>m.score-_.score||m.entry.text.length-_.entry.text.length).slice(0,t).map(({entry:m,snippet:_})=>({topicId:m.topicId,topicTitle:m.topicTitle,seriesTitle:m.seriesTitle,stageTitle:m.stageTitle,sectionIndex:m.sectionIndex,heading:m.heading,snippet:_,term:n}));return{topics:d,apis:a,sections:u,total:a.length+d.length+u.length}},_1=ft({__name:"TutorialFormattedText",props:{text:{default:""},tag:{default:"span"},variant:{default:"surface"}},setup(e){const t=e,n=q(()=>{if(!t.text)return[];const o=t.text.replace(/```[a-z]*\n?/gi,"").replace(/```/g,"").split("`"),a=[];for(let d=0;d<o.length;d++){const u=o[d];u&&(d%2===1?a.push({type:"code",content:u}):a.push({type:"text",content:u}))}return a});return(i,o)=>(h(),ot(jd(e.tag),{class:"formatted-tutorial-text"},{default:Cn(()=>[(h(!0),g(ge,null,Ne(n.value,(a,d)=>(h(),g(ge,{key:d},[a.type==="code"?(h(),g("code",{key:0,class:De(["inline-code-badge",`code-${e.variant}`])},p(a.content),3)):(h(),g(ge,{key:1},[ye(p(a.content),1)],64))],64))),128))]),_:1}))}}),kt=mt(_1,[["__scopeId","data-v-b1e6f946"]]),x1={class:"tutor-search"},w1={key:0,class:"search-empty"},k1={key:0,class:"tab-break","aria-hidden":"true"},T1=["value","selected"],E1={class:"group-body"},I1=["onClick"],S1={class:"row-main"},P1={class:"kind-chip chip-section"},C1={class:"row-name is-topic"},$1={class:"row-snippet"},q1={key:0},R1={class:"row-where"},A1={class:"group-body"},L1=["onClick"],z1={class:"row-main"},O1={class:"kind-chip"},D1={class:"row-name"},N1={class:"row-detail"},M1={class:"row-where"},F1={class:"group-body"},W1=["onClick"],U1={class:"row-main"},B1={class:"row-name is-topic"},j1={class:"row-detail"},H1={class:"row-where"},G1=ft({__name:"TutorSearchResults",props:{query:{}},emits:["open-topic","close"],setup(e,{emit:t}){const n=e,i=t,{t:o,tf:a}=Ct(),d=q(()=>b1(n.query)),u={function:"searchKindFunction",method:"searchKindMethod",module:"searchKindModule",keyword:"searchKindKeyword",exception:"searchKindException",command:"searchKindCommand",api:"searchKindApi"},m=U=>o(u[U]),_=U=>U.replace(/`/g,""),k=U=>`s|${U.topicId}|${U.sectionIndex??"article"}|${U.heading}`,R=U=>`a|${U.topicId}|${U.name}`,M=U=>`t|${U.topicId}`,v=["topics","sections","apis"],W=["sections","apis","topics"],J=q(()=>({sections:d.value.sections.length,apis:d.value.apis.length,topics:d.value.topics.length})),re=()=>W.find(U=>J.value[U]>0)||"",O=q(()=>{const U=[];for(const se of v)J.value[se]!==0&&(se==="sections"&&U.push({id:se,label:a("searchGroupSection",{count:J.value[se]})}),se==="apis"&&U.push({id:se,label:a("searchGroupApi",{count:J.value[se]})}),se==="topics"&&U.push({id:se,label:a("searchGroupTopic",{count:J.value[se]})}));return U}),C=E(re()),N=E(-1),K=U=>{var _e;const se=(_e=U.currentTarget)==null?void 0:_e.value;if(N.value=-1,typeof se=="string"&&v.includes(se)){C.value=se;return}const fe=re();C.value="",it(()=>{C.value=fe})},be=q(()=>{const U=[];if(C.value==="sections")for(const se of d.value.sections)U.push({key:k(se),target:{topicId:se.topicId,sectionIndex:se.sectionIndex,term:se.term}});if(C.value==="apis")for(const se of d.value.apis)U.push({key:R(se),target:{topicId:se.topicId,sectionIndex:se.sectionIndex,rowIndex:se.rowIndex}});if(C.value==="topics")for(const se of d.value.topics)U.push({key:M(se),target:{topicId:se.topicId}});return U}),Ie=q(()=>be.value.map(U=>U.target)),qe=q(()=>{var U;return((U=be.value[N.value])==null?void 0:U.key)||""}),Se=U=>{const se=Ie.value[U];se&&i("open-topic",se)},he=U=>{if(U.key==="Escape"){U.preventDefault(),i("close");return}const se=Ie.value.length;se!==0&&(U.key==="ArrowDown"?(U.preventDefault(),N.value=(N.value+1)%se,X()):U.key==="ArrowUp"?(U.preventDefault(),N.value=N.value<=0?se-1:N.value-1,X()):U.key==="Enter"&&(U.preventDefault(),Se(N.value<0?0:N.value)))},X=async()=>{await it();const U=document.querySelector(".result-row.is-keyboard-active");U==null||U.scrollIntoView({block:"nearest"})};ze(()=>n.query,()=>{N.value=-1,(!C.value||J.value[C.value]===0)&&(C.value=re())}),Zt(()=>window.addEventListener("keydown",he,!0)),un(()=>window.removeEventListener("keydown",he,!0));const L=(U,se)=>{const fe=se.trim().toLowerCase();if(!fe)return[{text:U,hit:!1}];const _e=U.toLowerCase(),Re=[];let ie=0,j=_e.indexOf(fe);for(;j>=0;)j>ie&&Re.push({text:U.slice(ie,j),hit:!1}),Re.push({text:U.slice(j,j+fe.length),hit:!0}),ie=j+fe.length,j=_e.indexOf(fe,ie);return ie<U.length&&Re.push({text:U.slice(ie),hit:!1}),Re};return(U,se)=>(h(),g("div",x1,[d.value.total===0?(h(),g("div",w1,[se[0]||(se[0]=s("span",{class:"material-symbols-rounded empty-icon"},"search_off",-1)),s("p",null,p(l(o)("searchNoResult")),1)])):(h(),g(ge,{key:1},[s("m3e-filter-chip-set",{class:"group-tabs","aria-label":"搜索结果分组",onChange:K},[(h(!0),g(ge,null,Ne(O.value,(fe,_e)=>(h(),g(ge,{key:fe.id},[fe.id==="apis"&&_e>0?(h(),g("span",k1)):H("",!0),s("m3e-filter-chip",{value:fe.id,selected:C.value===fe.id},p(fe.label),9,T1)],64))),128))],32),Lt(s("div",E1,[(h(!0),g(ge,null,Ne(d.value.sections,fe=>(h(),g("button",{key:k(fe),type:"button",class:De(["result-row",{"is-keyboard-active":qe.value===k(fe)}]),onClick:_e=>i("open-topic",{topicId:fe.topicId,sectionIndex:fe.sectionIndex,term:fe.term})},[s("span",S1,[s("span",P1,p(l(o)("searchKindSection")),1),s("span",C1,[Ve(kt,{text:fe.heading||_(fe.topicTitle)},null,8,["text"])])]),s("span",$1,[(h(!0),g(ge,null,Ne(L(fe.snippet,fe.term),(_e,Re)=>(h(),g(ge,{key:Re},[_e.hit?(h(),g("mark",q1,p(_e.text),1)):(h(),g(ge,{key:1},[ye(p(_e.text),1)],64))],64))),128))]),s("span",R1,p(fe.seriesTitle)+" · "+p(_(fe.topicTitle)),1)],10,I1))),128))],512),[[Bn,C.value==="sections"]]),Lt(s("div",A1,[(h(!0),g(ge,null,Ne(d.value.apis,fe=>(h(),g("button",{key:fe.topicId+"|"+fe.name,type:"button",class:De(["result-row",{"is-keyboard-active":qe.value===R(fe)}]),onClick:_e=>i("open-topic",{topicId:fe.topicId,sectionIndex:fe.sectionIndex,rowIndex:fe.rowIndex})},[s("span",z1,[s("span",O1,p(m(fe.kind)),1),s("span",D1,p(fe.name),1)]),s("span",N1,p(fe.detail),1),s("span",M1,p(fe.seriesTitle)+" · "+p(_(fe.topicTitle)),1)],10,L1))),128))],512),[[Bn,C.value==="apis"]]),Lt(s("div",F1,[(h(!0),g(ge,null,Ne(d.value.topics,fe=>(h(),g("button",{key:fe.topicId,type:"button",class:De(["result-row",{"is-keyboard-active":qe.value===M(fe)}]),onClick:_e=>i("open-topic",{topicId:fe.topicId})},[s("span",U1,[s("span",B1,[Ve(kt,{text:fe.title},null,8,["text"])])]),s("span",j1,[Ve(kt,{text:fe.summary},null,8,["text"])]),s("span",H1,p(fe.seriesTitle)+" · "+p(_(fe.stageTitle)),1)],10,W1))),128))],512),[[Bn,C.value==="topics"]])],64))]))}}),Vu=mt(G1,[["__scopeId","data-v-492e4648"]]),V1=["title"],K1={class:"material-symbols-rounded-fill"},Q1={key:0,class:"tree-content"},Y1={class:"tree-header"},J1=["value"],X1=["value","selected"],Z1={class:"search-box"},e_=["placeholder"],t_={key:0,variant:"connected",size:"small",class:"view-switch density-2"},n_=["selected"],i_=["selected","disabled"],s_={key:1,class:"tree-action-list"},o_=["open","onOpening","onClosing"],a_={class:"stage-title-text"},r_={slot:"items",class:"topic-items"},l_=["disabled","onClick"],c_={class:"topic-title-text"},u_={key:0,class:"material-symbols-rounded chip-icon"},d_=["open","onOpening","onClosing"],p_={class:"stage-title-text"},m_={slot:"items",class:"topic-items"},f_=["onClick"],h_={class:"topic-title-text"},g_={key:0,slot:"trailing",class:"topic-trailing"},v_={key:0,class:"material-symbols-rounded completed-check"},y_=["title","aria-label","onClick"],b_=["open","onOpening","onClosing"],__={class:"subcat-title-text"},x_={slot:"items",class:"topic-items"},w_=["onClick"],k_={class:"topic-title-text"},T_={key:0,slot:"trailing",class:"topic-trailing"},E_={key:0,class:"material-symbols-rounded completed-check"},I_=["title","aria-label","onClick"],S_={class:"material-symbols-rounded"},P_={key:1,class:"progress-summary"},C_=["title"],$_=["title"],q_=["title"],R_=["title"],A_=ft({__name:"TutorialTree",props:{activeTopicId:{},collapsed:{type:Boolean},completedTopics:{},quizStats:{},stages:{},seriesId:{},mode:{},mobile:{type:Boolean}},emits:["select-topic","open-topic","open-quiz","open-quiz-directory","select-series","toggle-collapse","back-to-tutorial"],setup(e,{emit:t}){const{t:n,tf:i}=Ct(),o=E(null);du(o,"--tree-scrollbar-width");const a=e,d=t,u=q(()=>a.mode==="quiz"),m=ce=>{var ve;const ue=(ve=a.quizStats)==null?void 0:ve[ce];return!!ue&&ue.total>0&&ue.correct===ue.total},_=q(()=>a.stages||[]),k=q(()=>Os().filter(ce=>ce.stages.length>0)),R=ce=>{const ue=ce.target.value;!ue||ue===a.seriesId||d("select-series",ue)},M=q(()=>{var ue,ve;const ce=[];for(const xe of _.value)(ue=xe.topics)==null||ue.forEach(Pe=>ce.push(Pe.id)),(ve=xe.subcategories)==null||ve.forEach(Pe=>{var Ue;return(Ue=Pe.topics)==null?void 0:Ue.forEach(Ge=>ce.push(Ge.id))});return ce}),v=q(()=>M.value.filter(ce=>{var ue;return(ue=a.completedTopics)==null?void 0:ue.has(ce)}).length),W=q(()=>{const ce=Object.values(a.quizStats||{}).filter(ve=>ve.total>0);if(ce.length===0)return null;const ue=ce.reduce((ve,xe)=>ve+xe.correct/xe.total,0);return Math.round(ue/ce.length*100)}),J=ce=>(a.quizStats,qs(ce)),re=q(()=>_.value.map(ce=>{var xe;const ue=Pe=>(Pe||[]).filter(Ue=>Ue.kind!=="reference"),ve=ue(ce.topics);return(xe=ce.subcategories)==null||xe.forEach(Pe=>ve.push(...ue(Pe.topics))),{stage:ce,rows:ve}}).filter(ce=>ce.rows.length>0)),O=q(()=>re.value.reduce((ce,{rows:ue})=>ce+ue.filter(ve=>{const xe=J(ve.id);return xe.total>0&&xe.correct===xe.total}).length,0)),C=q(()=>re.value.reduce((ce,{rows:ue})=>ce+ue.length,0)),N=q(()=>{const ce=new Set;for(const ue of _.value){for(const ve of ue.topics||[])On(ve.id)&&ce.add(ve.id);for(const ve of ue.subcategories||[])for(const xe of ve.topics)On(xe.id)&&ce.add(xe.id)}return ce}),K=q(()=>N.value.size>0),be=ce=>{ce==="quiz"&&L.value||(ce==="article"&&u.value?d("back-to-tutorial"):ce==="quiz"&&!u.value&&d("open-quiz-directory"))},Ie=ce=>{const ue=ce.target,ve=ue.dataset.view;if(ve){if(!ue.selected){ue.selected=ve==="quiz"?u.value:!u.value;return}be(ve)}},qe=q(()=>_.value.some(ce=>_e(ce).some(ue=>ue.kind!=="reference"))),Se=ce=>{J(ce).total!==0&&d("open-quiz",ce)},he=E(""),X=E(null);Zt(()=>{it(()=>{var ce;return(ce=X.value)==null?void 0:ce.focus()})});const L=q(()=>he.value.trim().length>0),U=ce=>{he.value="",d("open-topic",ce)},se=E({}),fe=E({}),_e=ce=>{const ue=[...ce.topics||[]];for(const ve of ce.subcategories||[])ue.push(...ve.topics);return ue},Re=ce=>{const ue=_.value.findIndex(xe=>xe.id===ce);if(ue<0)return!1;if(ue<2)return!0;const ve=_e(_.value[ue]);return ve.length>0&&ve.every(xe=>xe.kind==="reference")},ie=ce=>{if(he.value)return!0;const ue=se.value[ce];return ue===void 0?Re(ce):!ue},j=ce=>!!he.value||!fe.value[ce],Y=ce=>{L.value||ie(ce)||(se.value[ce]=!1)},de=ce=>{L.value||ie(ce)&&(se.value[ce]=!0)},D=ce=>{L.value||j(ce)||(fe.value[ce]=!1)},ee=ce=>{L.value||j(ce)&&(fe.value[ce]=!0)},le=()=>{var ce,ue;if(a.activeTopicId){for(const ve of _.value)if((ce=ve.topics)!=null&&ce.some(xe=>xe.id===a.activeTopicId)&&(se.value[ve.id]=!1),ve.subcategories)for(const xe of ve.subcategories)(ue=xe.topics)!=null&&ue.some(Pe=>Pe.id===a.activeTopicId)&&(se.value[ve.id]=!1,fe.value[xe.id]=!1);it(()=>{setTimeout(()=>{const ve=o.value,xe=ve==null?void 0:ve.querySelector(".topic-item.is-active");if(!xe||!ve)return;const Pe=xe.getBoundingClientRect().top-ve.getBoundingClientRect().top;ve.scrollTo({top:ve.scrollTop+Pe-(ve.clientHeight-xe.clientHeight)/2,behavior:"smooth"})},80)})}};ze(()=>a.activeTopicId,ce=>{ce&&le()},{immediate:!0}),ze(()=>a.collapsed,ce=>{ce||le()});const He=q(()=>{if(!he.value.trim())return _.value;const ce=he.value.toLowerCase().trim();return _.value.map(ue=>{let ve=[];ue.topics&&(ve=ue.topics.filter(Ue=>Ue.title.toLowerCase().includes(ce)||Ue.summary.toLowerCase().includes(ce)));let xe=[];ue.subcategories&&(xe=ue.subcategories.map(Ue=>({...Ue,topics:Ue.topics.filter(Ge=>Ge.title.toLowerCase().includes(ce)||Ge.summary.toLowerCase().includes(ce))})).filter(Ue=>Ue.topics.length>0||Ue.title.toLowerCase().includes(ce)));const Pe=ue.title.toLowerCase().includes(ce);return Pe||ve.length>0||xe.length>0?{...ue,topics:Pe?ue.topics:ve,subcategories:Pe?ue.subcategories:xe}:null}).filter(Boolean)});return(ce,ue)=>(h(),g("div",{class:De(["tutorial-tree-container",{"is-collapsed":e.collapsed}])},[s("div",{class:"tree-collapse-toggle",title:e.collapsed?l(n)("tutorialExpandCatalog"):l(n)("tutorialCollapseCatalog")},[s("m3e-icon-button",{size:"extra-small",onClick:ue[0]||(ue[0]=ve=>d("toggle-collapse")),width:"narrow"},[s("span",K1,p(e.collapsed?"chevron_right":"chevron_left"),1)])],8,V1),e.collapsed?H("",!0):(h(),g("div",Q1,[s("div",Y1,[ye(p(l(n)("tutorUrl"))+" ",1),s("m3e-select",{class:"series-select density-3",value:e.seriesId||"",onChange:R},[(h(!0),g(ge,null,Ne(k.value,ve=>(h(),g("m3e-option",{key:ve.id,value:ve.id,selected:ve.id===e.seriesId},p(ve.title),9,X1))),128))],40,J1)]),s("div",Z1,[s("m3e-search-bar",{class:"tree-search-bar",clearable:"",onClear:ue[2]||(ue[2]=ve=>he.value="")},[ue[6]||(ue[6]=s("span",{slot:"leading",class:"material-symbols-rounded"},"search",-1)),Lt(s("input",{ref_key:"searchInputRef",ref:X,slot:"input","onUpdate:modelValue":ue[1]||(ue[1]=ve=>he.value=ve),placeholder:l(n)("tutorialSearchPlaceholder")},null,8,e_),[[xn,he.value]])],32)]),K.value&&!e.mobile?(h(),g("m3e-button-group",t_,[s("m3e-button",{toggle:"",variant:"tonal",shape:"square",size:"small","data-view":"article",selected:!u.value,onChange:Ie},[ue[7]||(ue[7]=s("span",{class:"material-symbols-rounded",slot:"icon"},"article",-1)),ye(" "+p(l(n)("viewArticles")),1)],40,n_),s("m3e-button",{toggle:"",variant:"tonal",shape:"square",size:"small","data-view":"quiz",selected:u.value,disabled:L.value,onChange:Ie},[ue[8]||(ue[8]=s("span",{class:"material-symbols-rounded",slot:"icon"},"fact_check",-1)),ye(" "+p(l(n)("quizShort")),1)],40,i_)])):H("",!0),s("div",{ref_key:"treeListRef",ref:o,class:"tree-nodes-scroll"},[he.value.trim()?(h(),ot(Vu,{key:0,query:he.value,onOpenTopic:U,onClose:ue[3]||(ue[3]=ve=>he.value="")},null,8,["query"])):(h(),g("m3e-action-list",s_,[u.value?(h(),g(ge,{key:0},[(h(!0),g(ge,null,Ne(re.value,({stage:ve,rows:xe})=>(h(),g("m3e-expandable-list-item",{key:ve.id,class:"stage-item",open:ie(ve.id),onOpening:Pe=>Y(ve.id),onClosing:Pe=>de(ve.id)},[ue[10]||(ue[10]=s("span",{slot:"leading",class:"material-symbols-rounded-fill"},"folder",-1)),s("span",a_,p(ve.title),1),s("div",r_,[(h(!0),g(ge,null,Ne(xe,Pe=>(h(),g("m3e-list-action",{key:Pe.id,class:De(["topic-item",{"is-active":e.activeTopicId===Pe.id}]),disabled:J(Pe.id).total===0,onClick:Ue=>Se(Pe.id)},[ue[9]||(ue[9]=s("span",{slot:"leading",class:"material-symbols-rounded"},"fact_check",-1)),s("span",c_,p(Pe.title),1),s("span",{slot:"trailing",class:De(["quiz-score-chip",{"chip-none":J(Pe.id).total===0,"chip-done":J(Pe.id).total>0&&J(Pe.id).correct===J(Pe.id).total}])},[J(Pe.id).total===0?(h(),g(ge,{key:0},[ye(p(l(n)("scoreNone")),1)],64)):(h(),g(ge,{key:1},[J(Pe.id).correct===J(Pe.id).total?(h(),g("span",u_,"check_circle")):H("",!0),ye(" "+p(J(Pe.id).correct)+"/"+p(J(Pe.id).total),1)],64))],2)],10,l_))),128))])],40,o_))),128)),re.value.length===0?(h(),ot(qn,{key:0,icon:"search_off",text:l(n)("noTutorialMatch")},null,8,["text"])):H("",!0)],64)):(h(),g(ge,{key:1},[(h(!0),g(ge,null,Ne(He.value,ve=>(h(),g("m3e-expandable-list-item",{key:ve.id,class:"stage-item",open:ie(ve.id),onOpening:xe=>Y(ve.id),onClosing:xe=>de(ve.id)},[ue[12]||(ue[12]=s("span",{slot:"leading",class:"material-symbols-rounded-fill"},"folder",-1)),s("span",p_,p(ve.title),1),s("div",m_,[(h(!0),g(ge,null,Ne(ve.topics,xe=>{var Pe,Ue;return h(),g("m3e-list-action",{key:xe.id,class:De(["topic-item",{"is-active":e.activeTopicId===xe.id}]),onClick:Ge=>d("select-topic",xe.id)},[s("span",{slot:"leading",class:De(e.activeTopicId===xe.id?"material-symbols-rounded-fill":"material-symbols-rounded")},"article",2),s("span",h_,p(xe.title),1),(Pe=e.completedTopics)!=null&&Pe.has(xe.id)||N.value.has(xe.id)&&!e.mobile?(h(),g("div",g_,[(Ue=e.completedTopics)!=null&&Ue.has(xe.id)?(h(),g("span",v_,"check_circle")):H("",!0),N.value.has(xe.id)&&!e.mobile?(h(),g("button",{key:1,type:"button",class:De(["quiz-entry-btn",{"is-done":m(xe.id)}]),title:m(xe.id)?l(n)("quizDoneTitle"):l(n)("completeQuizTitle"),"aria-label":m(xe.id)?l(n)("quizDoneTitle"):l(n)("completeQuizTitle"),onClick:rt(Ge=>Se(xe.id),["stop","prevent"]),onKeydown:ue[4]||(ue[4]=rt(()=>{},["stop"]))},[s("span",{class:De(m(xe.id)?"material-symbols-rounded-fill":"material-symbols-rounded")},p(m(xe.id)?"done_all":"quiz"),3)],42,y_)):H("",!0)])):H("",!0)],10,f_)}),128)),(h(!0),g(ge,null,Ne(ve.subcategories,xe=>(h(),g("m3e-expandable-list-item",{key:xe.id,class:"subcat-item",open:j(xe.id),onOpening:Pe=>D(xe.id),onClosing:Pe=>ee(xe.id)},[ue[11]||(ue[11]=s("span",{slot:"leading",class:"material-symbols-rounded-fill"},"folder_special",-1)),s("span",__,p(xe.title),1),s("div",x_,[(h(!0),g(ge,null,Ne(xe.topics,Pe=>{var Ue,Ge;return h(),g("m3e-list-action",{key:Pe.id,class:De(["topic-item",{"is-active":e.activeTopicId===Pe.id}]),onClick:ct=>d("select-topic",Pe.id)},[s("span",{slot:"leading",class:De(e.activeTopicId===Pe.id?"material-symbols-rounded-fill":"material-symbols-rounded")},"article",2),s("span",k_,p(Pe.title),1),(Ue=e.completedTopics)!=null&&Ue.has(Pe.id)||N.value.has(Pe.id)&&!e.mobile?(h(),g("div",T_,[(Ge=e.completedTopics)!=null&&Ge.has(Pe.id)?(h(),g("span",E_,"check_circle")):H("",!0),N.value.has(Pe.id)&&!e.mobile?(h(),g("button",{key:1,type:"button",class:De(["quiz-entry-btn",{"is-done":m(Pe.id)}]),title:m(Pe.id)?l(n)("quizDoneTitle"):l(n)("completeQuizTitle"),"aria-label":m(Pe.id)?l(n)("quizDoneTitle"):l(n)("completeQuizTitle"),onClick:rt(ct=>Se(Pe.id),["stop","prevent"]),onKeydown:ue[5]||(ue[5]=rt(()=>{},["stop"]))},[s("span",S_,p(m(Pe.id)?"done_all":"quiz"),1)],42,I_)):H("",!0)])):H("",!0)],10,w_)}),128))])],40,b_))),128))])],40,d_))),128)),He.value.length===0?(h(),ot(qn,{key:0,icon:"search_off",text:l(n)("noTutorialMatch")},null,8,["text"])):H("",!0)],64))]))],512),u.value||qe.value||K.value?(h(),g("div",P_,[u.value?(h(),g("span",{key:0,class:"progress-chip is-score",title:l(n)("progressQuizTooltip")},[ue[13]||(ue[13]=s("span",{class:"material-symbols-rounded"},"scoreboard",-1)),s("span",null,p(l(i)("progressQuizPassed",{done:O.value,total:C.value})),1)],8,C_)):(h(),g(ge,{key:1},[qe.value?(h(),g("span",{key:0,class:"progress-chip",title:l(n)("progressTopicsTooltip")},[ue[14]||(ue[14]=s("span",{class:"material-symbols-rounded"},"task_alt",-1)),s("span",null,p(l(i)("progressTopicsDone",{done:v.value,total:M.value.length})),1)],8,$_)):H("",!0),K.value&&!e.mobile?(h(),g("span",{key:1,class:De(["progress-chip is-score",{"is-empty":W.value===null}]),title:l(n)("progressQuizTooltip")},[ue[15]||(ue[15]=s("span",{class:"material-symbols-rounded"},"scoreboard",-1)),s("span",null,p(W.value===null?l(n)("progressNoQuiz"):l(i)("progressQuizAverage",{score:W.value})),1)],10,q_)):H("",!0)],64))])):H("",!0),s("m3e-fab",{class:"locate-fab",size:"small",title:l(n)("locateCurrentTopic"),onClick:le},[...ue[16]||(ue[16]=[s("span",{class:"material-symbols-rounded"},"my_location",-1)])],8,R_)]))],2))}}),L_=mt(A_,[["__scopeId","data-v-b18e966a"]]),z_={class:"content-wrapper"},O_={class:"main-content"},D_={key:0,class:"article-header"},N_=["title"],M_={class:"material-symbols-rounded"},F_={class:"article-breadcrumb density-3"},W_={disabled:""},U_={class:"meta-info-bar"},B_={class:"meta-item"},j_={class:"meta-item"},H_={class:"article-title","m3e-toc-ignore":""},G_={class:"article-summary"},V_={key:2,variant:"surface",class:"tutorial-callout overview-callout"},K_={key:3,class:"code-example-card"},Q_={class:"card-header"},Y_={class:"header-left"},J_={class:"code-title"},X_={class:"header-actions"},Z_={class:"material-symbols-rounded"},ex=["innerHTML"],tx=["id"],nx={key:0,class:"section-heading"},ix={class:"section-text"},sx={key:1,class:"md3-table-wrapper"},ox={class:"md3-tutorial-table"},ax=["id"],rx={key:2,class:"code-example-card sub-card"},lx={class:"card-header"},cx={class:"code-title"},ux={class:"header-actions"},dx=["onClick"],px={class:"material-symbols-rounded"},mx=["onClick"],fx=["innerHTML"],hx={key:3,variant:"secondary",class:"tutorial-callout"},gx=["variant"],vx={slot:"icon",class:"material-symbols-rounded"},yx={key:0,slot:"label"},bx={key:4,variant:"surface",class:"tutorial-callout"},_x={slot:"label"},xx={class:"callout-list"},wx={key:5,variant:"primary",class:"tutorial-callout"},kx={slot:"label"},Tx={class:"callout-list"},Ex={key:6,class:"completed-bar"},Ix=["selected"],Sx={slot:"icon",class:"material-symbols-rounded"},Px=["title"],Cx={class:"tutorial-nav-footer"},$x={class:"nav-text-group"},qx={class:"nav-direction"},Rx={class:"nav-title"},Ax={key:1,class:"nav-placeholder"},Lx={class:"nav-text-group right-align"},zx={class:"nav-direction"},Ox={class:"nav-title"},Dx=["title"],Nx=["title"],Mx={key:0,class:"toc-sidebar"},Fx={for:"tutorial-article","max-depth":"2",class:"toc-nav"},Wx={slot:"overline"},Ux={slot:"title"},Bx={class:"toc-drawer"},jx={class:"toc-drawer-head"},Hx={class:"toc-drawer-title"},Gx=["title"],Vx={for:"tutorial-article","max-depth":"2",class:"toc-nav"},Kx={slot:"overline"},Qx={slot:"title"},Yx=232,kc="tutorial-search",Jx=ft({__name:"TutorialContent",props:{topic:{},isCompleted:{type:Boolean},stages:{},seriesTitle:{},codeTheme:{},searchTarget:{},returnToQuizTopicId:{},backMode:{default:"home"},showTocDrawer:{type:Boolean,default:!0},embedded:{type:Boolean,default:!1},mobile:{type:Boolean,default:!1}},emits:["select-topic","back","back-to-home","load-code-to-editor","toggle-completed","open-quiz","return-to-quiz","contextmenu-tutorial"],setup(e,{emit:t}){const n=e,i=q(()=>`theme-${n.codeTheme||"github-dark"}`),o=F=>{switch(F){case"primary":return"psychology";case"secondary":return"info";case"tertiary":return"lightbulb";case"error":return"warning"}},a=t,d=E(null),u=E(""),m=E(!1),{t:_}=Ct(),k=q(()=>!!On(n.topic.id)),R=()=>a("toggle-completed"),M=()=>a("open-quiz"),v=()=>{n.backMode==="previous"?a("back"):a("back-to-home")},W=()=>{m.value=!0},J=()=>{m.value=!1},re=E(!1),O=E(!1),C=650+Yx,N=C-60;let K=null;const be=()=>{const F=d.value;if(!F)return;const b=F.clientWidth-64;O.value?b<N&&(O.value=!1):b>=C&&(O.value=!0)},Ie=F=>F.split(`
`).filter(b=>b.trim()).length,qe=q(()=>{const F=n.topic.content;let b=(n.topic.summary||"").length+(F.overview||"").length,y=0,B=0,we=0;for(const Je of F.sections){b+=(Je.heading||"").length+(Je.text||"").length+(Je.notes||"").length;for(const Ke of Je.callouts||[])b+=(Ke.label||"").length+Ke.content.length;Je.table&&(b+=Je.table.headers.join("").length+Je.table.rows.flat().join("").length,B+=Je.table.rows.length),Je.code&&(y+=Ie(Je.code)),Je.heading&&we++}b+=(F.takeaways||[]).join("").length+(F.tips||[]).join("").length,F.codeExample&&(y+=Ie(F.codeExample));const Fe=b/300+(y+B+we)*5/60;return Math.max(1,Math.ceil(Fe))}),Se=q(()=>n.topic.kind==="reference"),he=q(()=>!Se.value&&n.topic.content.sections.some(F=>F.heading)),X=q(()=>{const F=xe.value.length,b=Pe.value+1;return F>0?`${b} / ${F}`:""}),L=()=>{var F;(F=cn(d.value))==null||F.scrollTo({top:0,behavior:"smooth"})},U=F=>`python_you_tutorial_scroll_${F}`,se=F=>{var B;const b=F||((B=n.topic)==null?void 0:B.id);if(!b)return;const y=cn(d.value);y&&Oe.setItem(U(b),y.scrollTop.toString())},fe=()=>{var b;V();const F=cn(d.value);!F||!((b=n.topic)!=null&&b.id)||(Oe.setItem(U(n.topic.id),F.scrollTop.toString()),re.value=F.scrollTop>400)},_e=F=>{ns(d.value,b=>{if(n.searchTarget&&n.searchTarget.topicId===n.topic.id){ee();return}if(F){b.scrollTop=0;return}const y=Oe.getItem(U(n.topic.id));b.scrollTop=y===null?0:parseFloat(y)||0})};let Re=0,ie=null,j=null;const Y=F=>F.sectionIndex===void 0?null:F.rowIndex!==void 0?`api-${n.topic.id}-${F.sectionIndex}-${F.rowIndex}`:`section-${n.topic.id}-${F.sectionIndex}`,de=()=>{var b;(b=CSS.highlights)==null||b.delete(kc),j!==null&&(window.clearTimeout(j),j=null)},D=(F,b)=>{de();const y=(b||"").trim();if(!F||!y)return;const B=window.Highlight,we=CSS;if(!B||!we.highlights)return;const Fe=y.toLowerCase(),Je=document.createTreeWalker(F,NodeFilter.SHOW_TEXT,{acceptNode(wt){const Et=wt.parentElement;return!Et||Et.closest("script, style")?NodeFilter.FILTER_REJECT:(wt.nodeValue||"").toLowerCase().includes(Fe)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}}),Ke=[];for(;Je.nextNode()&&Ke.length<30;){const wt=Je.currentNode,Wt=(wt.nodeValue||"").toLowerCase();let Hn=0,dn=Wt.indexOf(Fe);for(;dn>=0&&Ke.length<30;){const An=document.createRange();An.setStart(wt,dn),An.setEnd(wt,dn+y.length),Ke.push(An),Hn=dn+y.length,dn=Wt.indexOf(Fe,Hn)}}Ke.length>0&&(we.highlights.set(kc,new B(...Ke)),j=window.setTimeout(de,5e3))},ee=()=>{const F=n.searchTarget;if(!F||F.topicId!==n.topic.id)return;const b=++Re,y=Y(F),B=y?`#${CSS.escape(y)}`:".main-content";if(!y&&!F.term)return;const we=Fe=>{var wt;if(b!==Re)return;const Je=(wt=d.value)==null?void 0:wt.querySelector(B),Ke=cn(d.value);if(Je&&Ke&&Je.getBoundingClientRect().height>0){const Et=Je.getBoundingClientRect().top-Ke.getBoundingClientRect().top-24;Math.abs(Et)>1&&(Ke.scrollTop=Math.max(0,Ke.scrollTop+Et)),y&&(document.querySelectorAll(".is-search-target").forEach(Wt=>Wt.classList.remove("is-search-target")),Je.offsetWidth,Je.classList.add("is-search-target"),ie!==null&&window.clearTimeout(ie),ie=window.setTimeout(()=>{Je.classList.remove("is-search-target"),ie=null},2400)),D(Je,F.term);return}Fe>0&&requestAnimationFrame(()=>we(Fe-1))};we(120)},le=F=>{const b=d.value;b&&(Object.defineProperty(b,"scrollTop",{configurable:!0,get:()=>F.scrollTop,set:y=>{F.scrollTop=y}}),F.addEventListener("scroll",()=>b.dispatchEvent(new Event("scroll"))))};let He=null,ce=null;Zt(()=>{ce=ns(d.value,F=>{F.addEventListener("scroll",fe),He=()=>F.removeEventListener("scroll",fe),le(F)}),_e(!1),be(),K=new ResizeObserver(be),d.value&&K.observe(d.value)}),un(()=>{se()}),Lr(()=>{ce==null||ce(),ce=null,He==null||He(),He=null,K==null||K.disconnect(),K=null,Re++,de(),ie!==null&&(window.clearTimeout(ie),ie=null)}),ze(()=>{var F;return(F=n.topic)==null?void 0:F.id},(F,b)=>{F!==b&&(b&&se(b),de(),m.value=!1,_e(!0))}),ze(()=>{var F;return(F=n.searchTarget)==null?void 0:F.nonce},()=>{n.searchTarget&&n.searchTarget.topicId===n.topic.id&&ee()});const ue=F=>{if(!F)return"";try{return $n.highlight(F,{language:"python"}).value}catch{return F.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}},ve=q(()=>n.stages||[]),xe=q(()=>{const F=[];for(const b of ve.value)if(b.topics&&F.push(...b.topics),b.subcategories)for(const y of b.subcategories)y.topics&&F.push(...y.topics);return F}),Pe=q(()=>xe.value.findIndex(F=>F.id===n.topic.id)),Ue=q(()=>Pe.value>0?xe.value[Pe.value-1]:null),Ge=q(()=>Pe.value>=0&&Pe.value<xe.value.length-1?xe.value[Pe.value+1]:null),ct=async(F,b)=>{await $s(F)&&(u.value=b,setTimeout(()=>{u.value===b&&(u.value="")},2e3))},Tt=F=>{a("load-code-to-editor",{code:F,topicId:n.topic.id,topicTitle:n.topic.title})},ne=E({visible:!1,syntax:"",description:"",x:0,y:0});let te=0;const V=()=>{ne.value.visible&&(ne.value.visible=!1)},A=(F,b,y)=>{var Je;const B=document,we=(Je=B.caretRangeFromPoint)==null?void 0:Je.call(B,F,b);if(!we||we.startContainer.nodeType!==Node.TEXT_NODE||!y.contains(we.startContainer))return null;const Fe=document.createRange();return Fe.setStart(y,0),Fe.setEnd(we.startContainer,we.startOffset),Fe.toString().length},S=F=>{const b=F.currentTarget;cancelAnimationFrame(te),te=requestAnimationFrame(()=>{const y=A(F.clientX,F.clientY,b);if(y===null){V();return}const{word:B}=_a(b.textContent||"",y),we=B?Iu(B):null;if(!we){V();return}const Fe=we.split(`
`);ne.value={visible:!0,syntax:Fe[0],description:Fe.slice(1).join(`
`),x:F.clientX,y:F.clientY}})};return(F,b)=>(h(),g("m3e-content-pane",{ref_key:"contentViewRef",ref:d,id:"tutorial-article",class:"tutorial-content-view",onContextmenu:b[6]||(b[6]=rt(y=>a("contextmenu-tutorial",y),["prevent"]))},[s("div",z_,[Ve($u,{visible:ne.value.visible,syntax:ne.value.syntax,description:ne.value.description,x:ne.value.x,y:ne.value.y},null,8,["visible","syntax","description","x","y"]),s("div",O_,[e.embedded?H("",!0):(h(),g("div",D_,[s("m3e-icon-button",{class:"article-back-btn",variant:"outlined",title:e.backMode==="previous"?l(_)("backToPrevious"):l(_)("backToLearnHome"),onClick:v},[s("span",M_,p(e.backMode==="previous"?"arrow_back":"home"),1)],8,N_),s("m3e-breadcrumb",F_,[s("m3e-breadcrumb-item",{onClick:b[0]||(b[0]=y=>a("back-to-home"))},p(l(_)("navTutorial")),1),s("m3e-breadcrumb-item",W_,p(e.seriesTitle||e.topic.stage),1),s("m3e-breadcrumb-item",null,p(e.topic.title),1)])])),e.returnToQuizTopicId?(h(),g("m3e-button",{key:1,class:"quiz-return-btn",variant:"tonal",size:"small",onClick:b[1]||(b[1]=y=>a("return-to-quiz"))},[b[7]||(b[7]=s("span",{slot:"icon",class:"material-symbols-rounded"},"arrow_back",-1)),ye(" "+p(l(_)("returnToQuiz")),1)])):H("",!0),s("div",U_,[s("span",B_,[b[8]||(b[8]=s("span",{class:"material-symbols-rounded",style:{"font-size":"16px"}},"schedule",-1)),s("span",null,p(l(_)("readingTimeText").replace("{time}",String(qe.value))),1)]),b[10]||(b[10]=s("span",{class:"meta-separator"},"·",-1)),s("span",j_,[b[9]||(b[9]=s("span",{class:"material-symbols-rounded",style:{"font-size":"16px"}},"format_list_numbered",-1)),s("span",null,p(X.value),1)])]),s("h1",H_,[Ve(kt,{text:e.topic.title},null,8,["text"])]),s("p",G_,[Ve(kt,{text:e.topic.summary},null,8,["text"])]),e.topic.content.overview?(h(),g("m3e-callout",V_,[Ve(kt,{text:e.topic.content.overview,tag:"p",variant:"tertiary"},null,8,["text"])])):H("",!0),e.topic.content.codeExample?(h(),g("div",K_,[s("div",Q_,[s("div",Y_,[b[11]||(b[11]=s("span",{class:"material-symbols-rounded"},"terminal",-1)),s("span",J_,p(l(_)("tutorialInteractiveExample")),1)]),s("div",X_,[s("m3e-icon-button",{variant:"tonal",size:"extra-small",onClick:b[2]||(b[2]=y=>ct(e.topic.content.codeExample,"main"))},[s("span",Z_,p(u.value==="main"?"check":"content_copy"),1)]),s("m3e-button",{class:"tutorial-run-btn",variant:"filled",size:"extra-small",onClick:b[3]||(b[3]=y=>Tt(e.topic.content.codeExample))},[b[12]||(b[12]=s("span",{slot:"icon",class:"material-symbols-rounded"},"play_arrow",-1)),ye(" "+p(l(_)("tutorialRunInIDE")),1)])])]),s("pre",{class:De(["code-block",i.value])},[s("code",{class:"hljs",innerHTML:ue(e.topic.content.codeExample),onMousemove:S,onMouseleave:V},null,40,ex)],2)])):H("",!0),(h(!0),g(ge,null,Ne(e.topic.content.sections,(y,B)=>(h(),g("div",{key:B,id:`section-${e.topic.id}-${B}`,class:"section-block"},[y.heading&&!Se.value?(h(),g("h2",nx,[Ve(kt,{text:y.heading},null,8,["text"])])):H("",!0),s("p",ix,[Ve(kt,{text:y.text},null,8,["text"])]),y.table?(h(),g("div",sx,[s("table",ox,[s("thead",null,[s("tr",null,[(h(!0),g(ge,null,Ne(y.table.headers,(we,Fe)=>(h(),g("th",{key:Fe},[Ve(kt,{text:we},null,8,["text"])]))),128))])]),s("tbody",null,[(h(!0),g(ge,null,Ne(y.table.rows,(we,Fe)=>(h(),g("tr",{key:Fe,id:`api-${e.topic.id}-${B}-${Fe}`},[(h(!0),g(ge,null,Ne(we,(Je,Ke)=>(h(),g("td",{key:Ke},[Ve(kt,{text:Je},null,8,["text"])]))),128))],8,ax))),128))])])])):H("",!0),y.code?(h(),g("div",rx,[s("div",lx,[s("span",cx,p(l(_)("tutorialCodeSnippet")),1),s("div",ux,[s("m3e-icon-button",{variant:"tonal",size:"extra-small",onClick:we=>ct(y.code,`section-${B}`)},[s("span",px,p(u.value===`section-${B}`?"check":"content_copy"),1)],8,dx),s("m3e-button",{class:"tutorial-run-btn",variant:"filled",size:"extra-small",onClick:we=>Tt(y.code)},[b[13]||(b[13]=s("span",{slot:"icon",class:"material-symbols-rounded"},"play_arrow",-1)),ye(" "+p(l(_)("tutorialRunInIDE")),1)],8,mx)])]),s("pre",{class:De(["code-block",i.value])},[s("code",{class:"hljs",innerHTML:ue(y.code),onMousemove:S,onMouseleave:V},null,40,fx)],2)])):H("",!0),y.notes?(h(),g("m3e-callout",hx,[b[14]||(b[14]=s("span",{slot:"icon",class:"material-symbols-rounded"},"info",-1)),Ve(kt,{text:y.notes,variant:"secondary"},null,8,["text"])])):H("",!0),(h(!0),g(ge,null,Ne(y.callouts,(we,Fe)=>(h(),g("m3e-callout",{key:`callout-${Fe}`,variant:we.variant,class:"tutorial-callout"},[s("span",vx,p(o(we.variant)),1),we.label?(h(),g("span",yx,p(we.label),1)):H("",!0),Ve(kt,{text:we.content,variant:we.variant},null,8,["text","variant"])],8,gx))),128))],8,tx))),128)),e.topic.content.tips&&e.topic.content.tips.length>0?(h(),g("m3e-callout",bx,[b[15]||(b[15]=s("span",{slot:"icon",class:"material-symbols-rounded"},"lightbulb",-1)),s("span",_x,p(l(_)("tutorialTipsTitle")),1),s("ul",xx,[(h(!0),g(ge,null,Ne(e.topic.content.tips,(y,B)=>(h(),g("li",{key:B},[Ve(kt,{text:y,variant:"surface"},null,8,["text"])]))),128))])])):H("",!0),e.topic.content.takeaways&&e.topic.content.takeaways.length>0?(h(),g("m3e-callout",wx,[b[16]||(b[16]=s("span",{slot:"icon",class:"material-symbols-rounded"},"psychology",-1)),s("span",kx,p(l(_)("keyTakeaways")),1),s("ul",Tx,[(h(!0),g(ge,null,Ne(e.topic.content.takeaways,(y,B)=>(h(),g("li",{key:B},[Ve(kt,{text:y,variant:"primary"},null,8,["text"])]))),128))])])):H("",!0),Se.value?H("",!0):(h(),g("div",Ex,[s("m3e-button",{toggle:"",variant:"filled",size:"medium",selected:!!e.isCompleted,onChange:R},[s("span",Sx,p(e.isCompleted?"check_circle":"radio_button_unchecked"),1),ye(" "+p(e.isCompleted?l(_)("markedComplete"):l(_)("markComplete")),1)],40,Ix),k.value&&!e.mobile?(h(),g("m3e-button",{key:0,variant:"filled",size:"medium",title:l(_)("completeQuizTitle"),onClick:M},[b[17]||(b[17]=s("span",{slot:"icon",class:"material-symbols-rounded"},"fact_check",-1)),ye(" "+p(l(_)("quizBtn")),1)],8,Px)):H("",!0)])),s("div",Cx,[Ue.value?(h(),g("m3e-button",{key:0,class:"nav-page-btn prev-btn",onClick:b[4]||(b[4]=y=>a("select-topic",Ue.value.id)),variant:"text",size:"medium"},[b[18]||(b[18]=s("span",{slot:"icon",class:"material-symbols-rounded"},"arrow_back",-1)),s("div",$x,[s("span",qx,p(l(_)("tutorialPrevious")),1),s("span",Rx,p(Ue.value.title),1)])])):(h(),g("div",Ax)),Ge.value?(h(),g("m3e-button",{key:2,class:"nav-page-btn next-btn",onClick:b[5]||(b[5]=y=>a("select-topic",Ge.value.id)),variant:"text",size:"medium"},[s("div",Lx,[s("span",zx,p(l(_)("tutorialNext")),1),s("span",Ox,p(Ge.value.title),1)]),b[19]||(b[19]=s("span",{slot:"trailing-icon",class:"material-symbols-rounded"},"arrow_forward",-1))])):H("",!0)]),Lt(s("m3e-fab",{class:"tutorial-back-to-top",size:"small",variant:"secondary",title:l(_)("backToTop"),onClick:L},[...b[20]||(b[20]=[s("span",{class:"material-symbols-rounded"},"arrow_upward",-1)])],8,Dx),[[Bn,re.value]]),he.value&&!O.value&&e.showTocDrawer!==!1&&!e.mobile?(h(),g("m3e-fab",{key:7,class:"tutorial-toc-fab",size:"small",variant:"tonal",title:l(_)("tocOpen"),onClick:W},[...b[21]||(b[21]=[s("span",{class:"material-symbols-rounded"},"toc",-1)])],8,Nx)):H("",!0)]),Ve(es,{name:"toc-slide"},{default:Cn(()=>[he.value&&O.value?(h(),g("aside",Mx,[s("m3e-toc",Fx,[s("span",Wx,[Ve(kt,{text:e.topic.stage},null,8,["text"])]),s("span",Ux,p(l(_)("tocTitle")),1)])])):H("",!0)]),_:1})]),(h(),ot(Rs,{to:"body"},[Ve(es,{name:"toc-drawer"},{default:Cn(()=>[m.value?(h(),g("div",{key:0,class:"toc-drawer-layer",onClick:rt(J,["self"])},[s("aside",Bx,[s("div",jx,[s("span",Hx,p(l(_)("tocTitle")),1),s("m3e-icon-button",{size:"extra-small",title:l(_)("close"),onClick:J},[...b[22]||(b[22]=[s("span",{class:"material-symbols-rounded"},"close",-1)])],8,Gx)]),s("m3e-toc",Vx,[s("span",Kx,[Ve(kt,{text:e.topic.stage},null,8,["text"])]),s("span",Qx,p(l(_)("tocTitle")),1)])])])):H("",!0)]),_:1})]))],544))}}),Ku=mt(Jx,[["__scopeId","data-v-f038b2bd"]]),Xx={class:"quiz-dir-wrapper"},Zx={class:"dir-breadcrumb density-3"},ew={class:"quiz-dir-header"},tw=["title"],nw={class:"dir-title"},iw={class:"dir-stages"},sw={class:"dir-stage-header"},ow={class:"dir-stage-title"},aw=["onClick","onKeydown"],rw={class:"dir-topic-title"},lw={key:0,class:"dir-score-chip chip-none"},cw={key:1,class:"dir-score-chip chip-done"},uw={key:2,class:"dir-score-chip"},dw=ft({__name:"QuizDirectory",props:{stages:{},seriesTitle:{},seriesId:{},activeTopicId:{}},emits:["open-quiz","back","back-to-tutorial","back-to-home"],setup(e,{emit:t}){const{t:n}=Ct(),i=e,o=t,a=q(()=>i.stages||[]),d=E(0);ze(()=>i.activeTopicId,()=>{d.value++},{immediate:!0});const u=re=>(d.value,qs(re)),m=(re,O)=>{re.key!=="Enter"&&re.key!==" "||(re.preventDefault(),u(O).total>0&&o("open-quiz",O))},_=re=>{const O=N=>(N||[]).filter(K=>K.kind!=="reference"),C=O(re.topics);if(re.subcategories)for(const N of re.subcategories)C.push(...O(N.topics));return C},k=q(()=>a.value.map(re=>({stage:re,rows:_(re)})).filter(re=>re.rows.length>0)),R=E(null),M=re=>`python_you_quizdir_scroll_${re||"default"}`,v=re=>{const O=cn(R.value);O&&Oe.setItem(M(re),O.scrollTop.toString())},W=re=>{ns(R.value,O=>{const C=Oe.getItem(M(re)),N=C?Number(C):0;O.scrollTop=Number.isFinite(N)?Math.max(0,N):0})};let J=i.seriesId||"";return ze(()=>i.seriesId,re=>{const O=re||"";J&&v(J),J=O,it(()=>W(O))}),Zt(()=>W(J)),un(()=>v(J)),(re,O)=>(h(),g("m3e-content-pane",{ref_key:"viewRef",ref:R,class:"quiz-directory"},[s("div",Xx,[s("m3e-breadcrumb",Zx,[s("m3e-breadcrumb-item",{onClick:O[0]||(O[0]=C=>o("back-to-home"))},p(l(n)("navTutorial")),1),s("m3e-breadcrumb-item",{onClick:O[1]||(O[1]=C=>o("back-to-tutorial"))},p(e.seriesTitle),1),s("m3e-breadcrumb-item",null,p(l(n)("breadcrumbQuizCatalog")),1)]),s("div",ew,[s("m3e-icon-button",{class:"dir-back-btn",variant:"outlined",title:l(n)("backToPrevious"),onClick:O[2]||(O[2]=C=>o("back"))},[...O[3]||(O[3]=[s("span",{class:"material-symbols-rounded"},"arrow_back",-1)])],8,tw),s("div",null,[s("div",nw,p(l(n)("quizDirectoryTitle")),1)])]),s("div",iw,[(h(!0),g(ge,null,Ne(k.value,({stage:C,rows:N})=>(h(),g("div",{key:C.id,class:"dir-stage-block"},[s("div",sw,[O[4]||(O[4]=s("span",{class:"material-symbols-rounded-fill dir-stage-icon"},"folder",-1)),s("span",ow,p(C.title),1)]),(h(!0),g(ge,null,Ne(N,K=>(h(),g("div",{key:K.id,class:De(["dir-topic-row",{"is-active":e.activeTopicId===K.id,"is-disabled":u(K.id).total===0}]),role:"button",tabindex:"0",onClick:be=>u(K.id).total>0&&o("open-quiz",K.id),onKeydown:be=>m(be,K.id)},[O[6]||(O[6]=s("span",{class:"material-symbols-rounded dir-topic-icon"},"fact_check",-1)),s("span",rw,[Ve(kt,{text:K.title},null,8,["text"])]),u(K.id).total===0?(h(),g("span",lw,p(l(n)("scoreNone")),1)):u(K.id).correct===u(K.id).total&&u(K.id).total>0?(h(),g("span",cw,[O[5]||(O[5]=s("span",{class:"material-symbols-rounded"},"check_circle",-1)),ye(" "+p(u(K.id).correct)+"/"+p(u(K.id).total),1)])):(h(),g("span",uw,p(u(K.id).correct)+"/"+p(u(K.id).total),1)),O[7]||(O[7]=s("span",{class:"material-symbols-rounded dir-arrow"},"chevron_right",-1))],42,aw))),128))]))),128))])])],512))}}),pw=mt(dw,[["__scopeId","data-v-0163e841"]]),Qu="python_you_quiz_code_drafts",el=()=>{try{const e=Oe.getItem(Qu);if(e){const t=JSON.parse(e);if(t&&typeof t=="object")return t}}catch{}return{}},Yu=e=>{try{Oe.setItem(Qu,JSON.stringify(e))}catch{}};function mw(e,t){var n;return!e||!t?"":((n=el()[e])==null?void 0:n[t])||""}function fr(e,t,n){if(!e||!t)return;const i=el();i[e]||(i[e]={}),n?i[e][t]=n:delete i[e][t],Object.keys(i[e]).length===0&&delete i[e],Yu(i)}function fw(e){const t=el();t[e]&&(delete t[e],Yu(t))}const hw={class:"quiz-wrapper"},gw={class:"quiz-breadcrumb density-3"},vw={class:"quiz-header"},yw=["title"],bw={class:"quiz-title-group"},_w={class:"quiz-title"},xw={class:"quiz-topic-title"},ww={key:0,class:"quiz-progress"},kw={class:"quiz-progress-text"},Tw=["value"],Ew=["id"],Iw={slot:"header",class:"quiz-card-header"},Sw={class:"quiz-card-title"},Pw={class:"q-index"},Cw={slot:"content",class:"quiz-card-content"},$w={class:"question-text"},qw={key:0,class:"option-list"},Rw=["checked","disabled","data-qid","data-oi"],Aw={class:"option-text"},Lw={key:1,class:"option-list"},zw=["checked","disabled","data-qid","data-oi"],Ow={class:"option-text"},Dw={key:2,class:"blank-list"},Nw={class:"blank-label"},Mw=["disabled","placeholder","value","onInput"],Fw={key:3,class:"order-list"},Ww={class:"order-pos"},Uw={class:"order-text"},Bw={class:"order-actions"},jw=["disabled","title","onClick"],Hw=["disabled","title","onClick"],Gw={key:4,class:"explanation-box"},Vw=["id"],Kw={slot:"header",class:"quiz-card-header"},Qw={class:"quiz-card-title"},Yw={class:"q-index"},Jw={class:"q-type-chip chip-code"},Xw={key:1,class:"q-result-chip chip-pending"},Zw={slot:"content",class:"quiz-card-content"},e0={class:"question-text"},t0={key:0,class:"code-question-hint"},n0={class:"code-question-block"},i0={class:"code-preview"},s0={class:"code-question-actions"},o0=["onClick"],a0={class:"quiz-actions"},r0=["disabled","title"],Tc="python_you_quiz_focus_topic",l0=ft({__name:"QuizView",props:{topicId:{},stages:{},seriesTitle:{}},emits:["back","back-to-tutorial","back-to-home","load-code-to-editor","results-changed","next-topic"],setup(e,{emit:t}){const{t:n,tf:i}=Ct(),o=e,a=t,d=q(()=>{var te,V;const ne=[];for(const A of o.stages||[])(te=A.topics)==null||te.forEach(S=>ne.push(S)),(V=A.subcategories)==null||V.forEach(S=>S.topics.forEach(F=>ne.push(F)));return ne}),u=q(()=>d.value.find(ne=>ne.id===o.topicId)),m=q(()=>On(o.topicId)),_=q(()=>{var ne;return((ne=m.value)==null?void 0:ne.questions.filter(te=>te.type!=="code"))||[]}),k=q(()=>{var ne;return((ne=m.value)==null?void 0:ne.questions.filter(te=>te.type==="code"))||[]}),R=E({}),M=E(!1),v=E(0),W=()=>{M.value=_.value.some(ne=>Vi(o.topicId,ne.id))};ze(()=>o.topicId,()=>{R.value=Wu(o.topicId),v.value++,W(),Rr(o.topicId)},{immediate:!0});const J=E(null),re=ne=>`python_you_quiz_scroll_${ne}`,O=ne=>{const te=cn(J.value);te&&ne&&Oe.setItem(re(ne),te.scrollTop.toString())},C=ne=>{ns(J.value,te=>{const V=Oe.getItem(re(ne)),A=V?Number(V):0;te.scrollTop=Number.isFinite(A)?Math.max(0,A):0})},N=ne=>{ns(J.value,te=>{const V=k.value.find(F=>Vi(ne,F.id)!=="pass")||[..._.value,...k.value].find(F=>Vi(ne,F.id)!=="pass");if(!V)return;let A=60;const S=()=>{var b;const F=(b=J.value)==null?void 0:b.querySelector(`#quiz-q-${CSS.escape(V.id)}`);if(F&&F.getBoundingClientRect().height>0){const y=F.getBoundingClientRect().top-te.getBoundingClientRect().top-24;Math.abs(y)>1&&(te.scrollTop=Math.max(0,te.scrollTop+y));return}A-- >0&&requestAnimationFrame(S)};S()})};let K=o.topicId;ze(()=>o.topicId,(ne,te)=>{te&&O(te),K=ne,it(()=>C(ne))});const be=()=>{v.value++,W()};Zt(()=>{Oe.getItem(Tc)===o.topicId?(Oe.removeItem(Tc),it(()=>N(o.topicId))):C(o.topicId),window.addEventListener("focus",be)}),un(()=>{O(K),window.removeEventListener("focus",be)});const Ie=q(()=>(v.value,Gu(o.topicId))),qe=q(()=>_.value.length+k.value.length),Se=q(()=>(v.value,[..._.value,...k.value].filter(ne=>Vi(o.topicId,ne.id)==="pass").length)),he=q(()=>{const ne=d.value,te=ne.findIndex(V=>V.id===o.topicId);return te>=0&&te<ne.length-1?ne[te+1]:null}),X=ne=>{const te=R.value[ne.id];switch(ne.type){case"choice":return typeof te=="number";case"multi":return Array.isArray(te)&&te.length>0;case"blank":return Array.isArray(te)&&te.some(V=>String(V??"").trim().length>0);case"order":return!0}},L=q(()=>_.value.filter(X).length),U=q(()=>_.value.length===0?0:Math.round(L.value/_.value.length*100)),se=q(()=>_.value.length>0&&_.value.every(X)),fe=ne=>{switch(ne.type){case"choice":return n("questionTypeChoice");case"multi":return n("questionTypeMulti");case"blank":return n("questionTypeBlank");default:return n("questionTypeOrder")}},_e=ne=>(v.value,Vi(o.topicId,ne.id)),Re=ne=>_e(ne)==="pass",ie=(ne,te)=>{R.value[ne.id]=te,i1(o.topicId,ne.id,te),Vi(o.topicId,ne.id)==="fail"&&a1(o.topicId,ne.id),v.value++,W()},j=(ne,te)=>{Re(ne)||ie(ne,te)},Y=(ne,te)=>{const V=R.value[ne.id];return Array.isArray(V)&&V.includes(te)},de=ne=>{const te=ne.currentTarget,V=_.value.find(S=>S.id===te.dataset.qid),A=Number(te.dataset.oi);!V||Number.isNaN(A)||(V.type==="choice"?j(V,A):V.type==="multi"&&D(V,A))},D=(ne,te)=>{if(Re(ne))return;const V=Array.isArray(R.value[ne.id])?[...R.value[ne.id]]:[],A=V.indexOf(te);A>=0?V.splice(A,1):V.push(te),ie(ne,V.sort((S,F)=>S-F))},ee=ne=>{const te=R.value[ne.id];return Array.isArray(te)?[...te]:[]},le=(ne,te,V)=>{if(Re(ne))return;const A=ee(ne);A[te]=V,ie(ne,A)},He=ne=>{const te=R.value[ne.id];return Array.isArray(te)?[...te]:n1(ne)},ce=(ne,te,V)=>{if(Re(ne))return;const A=He(ne),S=te+V;S<0||S>=A.length||([A[te],A[S]]=[A[S],A[te]],ie(ne,A))},ue=ne=>{Sa(ne)},ve=()=>{if(!se.value)return;let ne=0;const te=_.value.length;for(const V of _.value){const A=r1(V,R.value[V.id]);A&&ne++,Bu(o.topicId,V.id,A?"pass":"fail")}W(),Rr(o.topicId),v.value++,a("results-changed"),ue(ne===te?n("quizSubmitPassed"):i("quizSubmitScore",{correct:ne,total:te}))},xe=()=>{const ne=Ds();delete ne[o.topicId],Zr(ne),s1(o.topicId),fw(o.topicId),t1(o.topicId),R.value={},M.value=!1,v.value++,a("results-changed"),ue(n("quizResetDone"))},Pe=ne=>typeof ne=="string"?ne:Array.isArray(ne)?ne.join(`
`):ne.mode==="include"?ne.lines.join(`
`):ne.pattern,Ue=ne=>{var te;ne.type==="code"&&a("load-code-to-editor",{code:ne.starterCode,topicId:o.topicId,topicTitle:((te=u.value)==null?void 0:te.title)||"",isQuiz:!0,questionId:ne.id,expectedOutput:Pe(ne.expectedOutput),question:ne.question,hint:ne.hint})},Ge=ne=>_e(ne),ct=ne=>_e(ne)==="pass",Tt=q(()=>_.value.filter(ne=>_e(ne)!=="pass").length);return(ne,te)=>{var V,A;return h(),g("m3e-content-pane",{ref_key:"viewRef",ref:J,class:"quiz-view"},[s("div",hw,[s("m3e-breadcrumb",gw,[s("m3e-breadcrumb-item",{onClick:te[0]||(te[0]=S=>a("back-to-home"))},p(l(n)("navTutorial")),1),s("m3e-breadcrumb-item",{onClick:te[1]||(te[1]=S=>a("back-to-tutorial"))},p(e.seriesTitle),1),s("m3e-breadcrumb-item",null,p(((V=u.value)==null?void 0:V.title)||e.topicId),1)]),s("div",vw,[s("m3e-icon-button",{class:"quiz-back-btn",variant:"tonal",title:l(n)("backToPrevious"),onClick:te[2]||(te[2]=S=>a("back"))},[...te[4]||(te[4]=[s("span",{class:"material-symbols-rounded"},"arrow_back",-1)])],8,yw),s("div",bw,[s("div",null,[s("div",_w,p(l(n)("quizAfterClass")),1),s("div",xw,[Ve(kt,{text:((A=u.value)==null?void 0:A.title)||e.topicId},null,8,["text"])])])])]),m.value&&m.value.questions.length>0?(h(),g("div",ww,[s("div",kw,[s("span",null,p(l(i)("quizProgressAnswered",{answered:L.value,total:_.value.length})),1),te[5]||(te[5]=s("span",{class:"quiz-progress-sep"},"·",-1)),s("span",null,p(l(i)("quizProgressPassed",{passed:Se.value,total:qe.value})),1)]),s("m3e-linear-progress-indicator",{class:"quiz-progress-bar",value:U.value},null,8,Tw)])):H("",!0),!m.value||m.value.questions.length===0?(h(),ot(qn,{key:1,icon:"quiz",text:l(n)("quizEmpty")},null,8,["text"])):(h(),g(ge,{key:2},[(h(!0),g(ge,null,Ne(_.value,(S,F)=>(h(),g("m3e-card",{id:`quiz-q-${S.id}`,key:S.id,variant:"outlined",class:De(["quiz-question-card",{"is-passed":ct(S),"is-failed":_e(S)==="fail"}])},[s("div",Iw,[s("h4",Sw,[s("span",Pw,p(l(n)("questionIndexText").replace("{n}",String(F+1))),1),s("span",{class:De(["q-type-chip",`chip-${S.type}`])},p(fe(S)),3)]),_e(S)?(h(),g("span",{key:0,class:De(["q-result-chip",ct(S)?"chip-pass":"chip-fail"])},p(ct(S)?l(n)("answerCorrect"):l(n)("answerWrong")),3)):H("",!0)]),s("div",Cw,[s("p",$w,[Ve(kt,{text:S.question},null,8,["text"])]),S.type==="choice"?(h(),g("div",qw,[(h(!0),g(ge,null,Ne(S.options,(b,y)=>(h(),g("label",{key:y,class:De(["option-item",{"is-selected":R.value[S.id]===y,"is-correct":_e(S)==="pass"&&y===S.answerIndex,"is-wrong":_e(S)==="fail"&&R.value[S.id]===y&&y!==S.answerIndex,"is-locked":Re(S)}])},[s("m3e-radio",{class:"option-control",checked:R.value[S.id]===y,disabled:Re(S),"data-qid":S.id,"data-oi":y,onChange:de},null,40,Rw),s("span",Aw,[Ve(kt,{text:b},null,8,["text"])])],2))),128))])):S.type==="multi"?(h(),g("div",Lw,[(h(!0),g(ge,null,Ne(S.options,(b,y)=>(h(),g("label",{key:y,class:De(["option-item",{"is-selected":Y(S,y),"is-correct":_e(S)==="pass"&&S.answerIndexes.includes(y),"is-wrong":_e(S)==="fail"&&Y(S,y)&&!S.answerIndexes.includes(y),"is-locked":Re(S)}])},[s("m3e-checkbox",{class:"option-control",checked:Y(S,y),disabled:Re(S),"data-qid":S.id,"data-oi":y,onChange:de},null,40,zw),s("span",Ow,[Ve(kt,{text:b},null,8,["text"])])],2))),128))])):S.type==="blank"?(h(),g("div",Dw,[(h(!0),g(ge,null,Ne(S.blanks,(b,y)=>(h(),g("label",{key:y,class:"blank-row"},[s("span",Nw,p(l(i)("blankLabel",{n:y+1})),1),s("input",{class:"blank-input",type:"text",spellcheck:"false",autocomplete:"off",disabled:Re(S),placeholder:l(n)("blankPlaceholder"),value:ee(S)[y]||"",onInput:B=>le(S,y,B.target.value)},null,40,Mw)]))),128))])):(h(),g("div",Fw,[(h(!0),g(ge,null,Ne(He(S),(b,y)=>(h(),g("div",{key:b,class:"order-item"},[s("span",Ww,p(y+1),1),s("code",Uw,p(S.items[b]),1),s("span",Bw,[s("m3e-icon-button",{size:"extra-small",disabled:Re(S)||y===0,title:l(n)("moveUp"),onClick:B=>ce(S,y,-1)},[...te[6]||(te[6]=[s("span",{class:"material-symbols-rounded"},"keyboard_arrow_up",-1)])],8,jw),s("m3e-icon-button",{size:"extra-small",disabled:Re(S)||y===He(S).length-1,title:l(n)("moveDown"),onClick:B=>ce(S,y,1)},[...te[7]||(te[7]=[s("span",{class:"material-symbols-rounded"},"keyboard_arrow_down",-1)])],8,Hw)])]))),128))])),_e(S)&&S.explanation?(h(),g("div",Gw,[te[8]||(te[8]=s("span",{class:"material-symbols-rounded"},"lightbulb",-1)),s("span",null,[Ve(kt,{text:S.explanation},null,8,["text"])])])):H("",!0)])],10,Ew))),128)),(h(!0),g(ge,null,Ne(k.value,(S,F)=>(h(),g("m3e-card",{id:`quiz-q-${S.id}`,key:S.id,variant:"outlined",class:De(["quiz-question-card",{"is-passed":Ge(S)==="pass"}])},[s("div",Kw,[s("h4",Qw,[s("span",Yw,p(l(n)("questionIndexText").replace("{n}",String(_.value.length+F+1))),1),s("span",Jw,p(l(n)("questionTypeCode")),1)]),Ge(S)?(h(),g("span",{key:0,class:De(["q-result-chip",Ge(S)==="pass"?"chip-pass":"chip-fail"])},p(Ge(S)==="pass"?l(n)("codePassed"):l(n)("codeFailed")),3)):(h(),g("span",Xw,p(l(n)("notAnswered")),1))]),s("div",Zw,[s("p",e0,[Ve(kt,{text:S.question},null,8,["text"])]),S.hint?(h(),g("p",t0,[Ve(kt,{text:S.hint},null,8,["text"])])):H("",!0),s("div",n0,[s("pre",i0,[s("code",null,p(S.starterCode),1)]),s("div",s0,[s("m3e-button",{class:"quiz-run-btn",variant:"filled",size:"extra-small",onClick:b=>Ue(S)},[te[9]||(te[9]=s("span",{slot:"icon",class:"material-symbols-rounded"},"open_in_new",-1)),ye(" "+p(l(n)("putInEditor")),1)],8,o0)])])])],10,Vw))),128)),s("div",a0,[_.value.length>0?(h(),g("m3e-button",{key:0,variant:"filled",size:"medium",disabled:!se.value||M.value&&Tt.value===0,title:se.value?"":l(n)("quizNeedAllAnswers"),onClick:ve},[te[10]||(te[10]=s("span",{slot:"icon",class:"material-symbols-rounded"},"task_alt",-1)),ye(" "+p(M.value?Tt.value===0?l(n)("choiceSubmitted"):l(n)("quizResubmit"):l(n)("submitQuizText")),1)],8,r0)):H("",!0),s("m3e-button",{variant:"tonal",size:"medium",onClick:xe},[te[11]||(te[11]=s("span",{slot:"icon",class:"material-symbols-rounded"},"restart_alt",-1)),ye(" "+p(l(n)("retakeQuiz")),1)]),Ie.value&&he.value?(h(),g("m3e-button",{key:1,variant:"filled",size:"medium",onClick:te[3]||(te[3]=S=>a("next-topic",he.value.id))},[te[12]||(te[12]=s("span",{slot:"icon",class:"material-symbols-rounded"},"arrow_forward",-1)),ye(" "+p(l(n)("nextSectionBtn")),1)])):H("",!0)])],64))])],512)}}}),c0=mt(l0,[["__scopeId","data-v-6198df65"]]),u0={class:"learn-home"},d0={class:"home-wrapper"},p0={class:"home-hero"},m0={class:"home-hero-title"},f0={class:"home-search"},h0=["placeholder"],g0={class:"home-resume-list",variant:"segmented"},v0={slot:"overline",class:"next-label"},y0={slot:"supporting-text"},b0={key:1},_0={slot:"overline",class:"next-label"},x0={slot:"supporting-text"},w0={key:2},k0={slot:"overline",class:"next-label"},T0={key:0,variant:"outlined",class:"wrong-card"},E0={slot:"header",class:"wrong-head"},I0={class:"wrong-head-text"},S0={class:"card-meta"},P0={slot:"trailing-icon",class:"material-symbols-rounded"},C0={key:0,slot:"content",class:"wrong-list"},$0={class:"wrong-text"},q0={class:"wrong-label"},R0={class:"wrong-topic"},A0={class:"wrong-meta"},L0=["onClick"],z0={key:2,class:"series-grid"},O0={slot:"header",class:"card-head"},D0={class:"material-symbols-rounded-fill card-icon"},N0={class:"card-head-text"},M0={class:"card-title"},F0={class:"card-meta"},W0={slot:"content",class:"card-body"},U0={class:"card-summary"},B0={key:0,class:"card-progress"},j0=["value"],H0={class:"progress-text"},G0={slot:"actions",end:"",class:"card-actions"},V0={key:0,class:"card-chip chip-pending"},K0={key:0,class:"quiz-avg"},Q0=["title","onClick"],Y0=["title","onClick"],Ec="python_you_last_series",J0=ft({__name:"LearningHome",props:{completedTopics:{},mobile:{type:Boolean}},emits:["open-series","open-quiz-directory","open-topic","open-quiz-topic"],setup(e,{emit:t}){const n=e,i=t,{t:o,tf:a}=Ct(),d=q(()=>Os()),u=X=>{var U,se;const L=[];for(const fe of X.stages)(U=fe.topics)==null||U.forEach(_e=>L.push(_e)),(se=fe.subcategories)==null||se.forEach(_e=>_e.topics.forEach(Re=>L.push(Re)));return L},m=X=>u(X).map(L=>L.id),_=X=>{const L=m(X),U=L.filter(_e=>{var Re;return(Re=n.completedTopics)==null?void 0:Re.has(_e)}).length,se=L.map(_e=>qs(_e)).filter(_e=>_e.answered>0),fe=se.reduce((_e,Re)=>_e+Re.correct/Re.total,0);return{total:L.length,done:U,percent:L.length===0?0:Math.round(U/L.length*100),quizAverage:se.length===0?null:Math.round(fe/se.length*100)}},k=q(()=>{const X={};for(const L of d.value)X[L.id]=_(L);return X}),R=X=>{const L=k.value[X.id].quizAverage;return L===null?o("learnSeriesQuizNone"):a("learnSeriesQuizAvg",{score:L})},M=X=>m(X).some(L=>!!On(L)),v=q(()=>{const X=Oe.getItem(Ec);if(!X)return null;const L=ks(X);if(!L||L.stages.length===0)return null;const U=u(L),se=Oe.getItem(`python_you_last_series_topic_${X}`)||Oe.getItem("python_you_last_tutorial_topic")||"",fe=U.find(_e=>_e.id===se)||U[0];return fe?{seriesId:X,seriesTitle:L.title,topicTitle:fe.title}:null}),W=X=>u(X).some(L=>L.kind!=="reference"),J=q(()=>{const X=Oe.getItem(Ec),L=[...d.value].sort((U,se)=>U.id===X?-1:se.id===X?1:0);for(const U of L){const se=u(U).find(fe=>{var _e;return fe.kind!=="reference"&&!((_e=n.completedTopics)!=null&&_e.has(fe.id))});if(se)return{seriesId:U.id,seriesTitle:U.title,topicId:se.id,topicTitle:se.title,hasQuiz:!!On(se.id)}}for(const U of L){const se=u(U).find(fe=>{const _e=qs(fe.id);return _e.total>0&&_e.answered>0&&_e.correct<_e.total});if(se)return{seriesId:U.id,seriesTitle:U.title,topicId:se.id,topicTitle:se.title,hasQuiz:!0}}return null});(()=>{const X=Ds(),L=[];for(const[U,se]of Object.entries(X)){const fe=On(U);if(!fe)continue;const _e=Wu(U);for(const Re of fe.questions){const ie=se[Re.id];L.push({topicId:U,questionId:Re.id,type:Re.type,verdict:ie==="pass"||ie==="fail"?ie:null,answer:Re.type==="code"?void 0:JSON.stringify(_e[Re.id]??null)})}}Nu(L)})();const O={choice:"单选题",multi:"多选题",blank:"填空题",order:"排序题",code:"代码题"},C=E(!1),N=q(()=>{const X={};for(const L of d.value)for(const U of u(L))X[U.id]=U.title;return X}),K=q(()=>{Xr.value;const X=Date.now(),L=[];for(const U of zu(os(),X)){if(U.masteredAt)continue;const se=On(U.topicId),fe=se?se.questions.findIndex(ie=>ie.id===U.questionId):-1,_e=Xb(U,X),Re=Math.max(Math.ceil((U.dueAt-X)/864e5),1);L.push({key:`${U.topicId}#${U.questionId}`,topicId:U.topicId,topicTitle:N.value[U.topicId]||U.topicId,label:`${fe>=0?`第 ${fe+1} 题`:"题目"} · ${O[U.type]}`,due:_e,meta:`错 ${U.wrongCount} 次 · ${_e?"今天到期":`${Re} 天后复习`}`})}return L}),be=q(()=>K.value.filter(X=>X.due).length),Ie=q(()=>C.value?K.value:K.value.slice(0,3)),qe=q(()=>Math.max(K.value.length-Ie.value.length,0)),Se=E(""),he=X=>{Se.value="",i("open-topic",X)};return(X,L)=>(h(),g("m3e-content-pane",u0,[s("div",d0,[s("header",p0,[L[9]||(L[9]=s("span",{class:"material-symbols-rounded-fill home-hero-icon"},"school",-1)),s("h2",m0,p(l(o)("learnWelcomeTitle")),1)]),s("div",f0,[s("m3e-search-bar",{class:"home-search-bar",clearable:"",onClear:L[1]||(L[1]=U=>Se.value="")},[L[10]||(L[10]=s("span",{slot:"leading",class:"material-symbols-rounded"},"search",-1)),Lt(s("input",{slot:"input","onUpdate:modelValue":L[0]||(L[0]=U=>Se.value=U),placeholder:l(o)("learnSearchPlaceholder")},null,8,h0),[[xn,Se.value]])],32)]),s("m3e-list",g0,[v.value?(h(),g("m3e-list-item",{key:0,onClick:L[3]||(L[3]=U=>i("open-series",v.value.seriesId))},[L[12]||(L[12]=s("span",{slot:"leading",class:"material-symbols-rounded"},"history",-1)),s("span",v0,p(l(o)("learnResumeLabel")),1),Ve(kt,{text:v.value.topicTitle},null,8,["text"]),s("span",y0,p(v.value.seriesTitle),1),s("m3e-button",{slot:"trailing",variant:"filled",size:"small",onClick:L[2]||(L[2]=rt(U=>i("open-series",v.value.seriesId),["stop"]))},[ye(p(l(o)("learnResumeContinue"))+" ",1),L[11]||(L[11]=s("span",{slot:"trailing-icon",class:"material-symbols-rounded"},"arrow_forward",-1))])])):H("",!0),J.value?(h(),g("m3e-list-item",b0,[L[15]||(L[15]=s("span",{slot:"leading",class:"material-symbols-rounded"},"route",-1)),s("span",_0,p(l(o)("learnNextStepLabel")),1),Ve(kt,{text:J.value.topicTitle},null,8,["text"]),s("span",x0,p(J.value.seriesTitle),1),J.value.hasQuiz&&!e.mobile?(h(),g("m3e-icon-button",{key:0,slot:"trailing",variant:"outlined",size:"small",style:{"margin-right":"8px"},onClick:L[4]||(L[4]=U=>i("open-quiz-directory",J.value.seriesId))},[...L[13]||(L[13]=[s("span",{class:"material-symbols-rounded"},"fact_check",-1)])])):H("",!0),s("m3e-button",{slot:"trailing",variant:"filled",size:"small",onClick:L[5]||(L[5]=U=>i("open-topic",{topicId:J.value.topicId}))},[ye(p(l(o)("learnNextStepRead"))+" ",1),L[14]||(L[14]=s("span",{slot:"trailing-icon",class:"material-symbols-rounded"},"arrow_forward",-1))])])):(h(),g("m3e-list-item",w0,[L[16]||(L[16]=s("span",{slot:"leading",class:"material-symbols-rounded"},"verified",-1)),s("span",k0,p(l(o)("learnNextStepLabel")),1),ye(" "+p(l(o)("learnNextStepDone")),1)]))]),e.mobile?H("",!0):(h(),g("m3e-card",T0,[s("div",E0,[L[18]||(L[18]=s("span",{class:"material-symbols-rounded-fill wrong-icon"},"history_edu",-1)),s("div",I0,[L[17]||(L[17]=s("div",{class:"card-title"},"错题本",-1)),s("div",S0,p(K.value.length===0?"暂无错题":`${K.value.length} 道待复习 · 今天到期 ${be.value} 道`),1)]),K.value.length>3?(h(),g("m3e-button",{key:0,variant:"text",size:"small",onClick:L[6]||(L[6]=U=>C.value=!C.value)},[ye(p(C.value?"收起":"展开")+" ",1),s("span",P0,p(C.value?"expand_less":"expand_more"),1)])):H("",!0)]),K.value.length>0?(h(),g("div",C0,[(h(!0),g(ge,null,Ne(Ie.value,U=>(h(),g("div",{key:U.key,class:De(["wrong-row",{"is-due":U.due}])},[L[19]||(L[19]=s("span",{class:"wrong-dot","aria-hidden":"true"},null,-1)),s("div",$0,[s("div",q0,p(U.label),1),s("div",R0,p(U.topicTitle),1)]),s("span",A0,p(U.meta),1),s("m3e-button",{variant:"outlined",size:"small",onClick:se=>i("open-quiz-topic",U.topicId)}," 重新作答 ",8,L0)],2))),128)),qe.value>0?(h(),g("button",{key:0,class:"wrong-more",onClick:L[7]||(L[7]=U=>C.value=!0)}," 还有 "+p(qe.value)+" 道待复习 ",1)):H("",!0)])):H("",!0)])),Se.value.trim()?(h(),ot(Vu,{key:1,class:"home-search-results",query:Se.value,onOpenTopic:he,onClose:L[8]||(L[8]=U=>Se.value="")},null,8,["query"])):(h(),g("div",z0,[(h(!0),g(ge,null,Ne(d.value,U=>(h(),g("m3e-card",{key:U.id,variant:"outlined",class:De(["series-card",{"is-pending":U.stages.length===0}])},[s("div",O0,[s("span",D0,p(U.icon),1),s("div",N0,[s("div",M0,p(U.title),1),s("div",F0,p(l(a)("learnSeriesStageCount",{count:U.stages.length})),1)])]),s("div",W0,[s("p",U0,p(U.summary),1),W(U)?(h(),g("div",B0,[s("m3e-linear-progress-indicator",{class:"progress-bar",value:k.value[U.id].percent},null,8,j0),s("span",H0,p(l(a)("learnSeriesProgress",{done:k.value[U.id].done,total:k.value[U.id].total})),1)])):H("",!0)]),s("div",G0,[U.stages.length===0?(h(),g("span",V0,p(l(o)("learnSeriesPending")),1)):(h(),g(ge,{key:1},[M(U)&&!e.mobile?(h(),g("span",K0,p(R(U)),1)):H("",!0),M(U)&&!e.mobile?(h(),g("m3e-button",{key:1,variant:"outlined",size:"small",title:l(o)("toggleQuizCatalog"),onClick:se=>i("open-quiz-directory",U.id)},[L[20]||(L[20]=s("span",{slot:"icon",class:"material-symbols-rounded"},"fact_check",-1)),ye(" "+p(l(o)("quizShort")),1)],8,Q0)):H("",!0),s("m3e-icon-button",{variant:"tonal",title:l(o)("learnEnterSeries"),onClick:se=>i("open-series",U.id)},[...L[21]||(L[21]=[s("span",{class:"material-symbols-rounded"},"arrow_forward",-1)])],8,Y0)],64))])],2))),128))]))])]))}}),X0=mt(J0,[["__scopeId","data-v-69318c03"]]),Z0={key:0,class:"tutorial-mobile-topbar"},ek=["title"],tk={class:"tutorial-mobile-brand"},nk=["title"],ik={class:"material-symbols-rounded"},sk={class:"tutorial-body"},ok={key:3,class:"tutorial-open-split-fab-wrap"},ak=["title"],rk={slot:"label"},Ic="python_you_tutorial_session",lk="python_you_last_series",Sc="python_you_completed_topics",ck=ft({__name:"TutorialView",props:{activeTopicIdProp:{},codeTheme:{},mobile:{type:Boolean},dark:{type:Boolean}},emits:["load-code-to-editor","contextmenu-tutorial","update-active-topic","open-editor-pane","toggle-theme"],setup(e,{expose:t,emit:n}){const i=e,o=n,{t:a}=Ct(),d=V=>`python_you_last_series_topic_${V}`,u=V=>{var S,F;const A=[];for(const b of V.stages)(S=b.topics)==null||S.forEach(y=>A.push(y.id)),(F=b.subcategories)==null||F.forEach(y=>y.topics.forEach(B=>A.push(B.id)));return A},m=V=>{var A,S,F;for(const b of V.stages){const y=((A=b.topics)==null?void 0:A[0])||((F=(S=b.subcategories)==null?void 0:S[0])==null?void 0:F.topics[0]);if(y)return y.id}return null},_=V=>{const A=Oe.getItem(d(V.id));return A&&u(V).includes(A)?A:m(V)},R=(()=>{try{const V=Oe.getItem(Ic);if(V){const A=JSON.parse(V),S=A.seriesId?ks(A.seriesId):void 0;if(S&&S.stages.length>0)return{seriesId:S.id,mode:A.mode==="quiz-directory"||A.mode==="quiz"?A.mode:"article",topicId:A.topicId}}}catch{}return{seriesId:null,mode:"article",topicId:""}})(),M=R.seriesId?ks(R.seriesId):void 0,v=i.activeTopicIdProp?mo(i.activeTopicIdProp):void 0,W=Oe.getItem("python_you_last_tutorial_topic"),J=E(i.activeTopicIdProp||(M&&u(M).includes(R.topicId)?R.topicId:"")||W||"p1_home"),re=E(!!i.mobile),O=E(null);let C=0;const N=E(""),K=E((v==null?void 0:v.id)??(M==null?void 0:M.id)??null),be=q(()=>ks(K.value)),Ie=q(()=>{var V;return((V=be.value)==null?void 0:V.stages)||[]}),qe=q(()=>{var V;return((V=be.value)==null?void 0:V.title)||""}),Se=V=>{const A=ks(V);if(!A||A.stages.length===0)return;K.value=V,Y.value="article",O.value=null,N.value="";const S=_(A);S&&(J.value=S,Oe.setItem("python_you_last_tutorial_topic",S),o("update-active-topic",S))},he=()=>{K.value=null,Y.value="article",He.value=[],O.value=null,N.value=""},X=V=>{const A=mo(V.topicId);A&&(Y.value!=="article"&&de.value&&(N.value=de.value),K.value=A.id,Ue(V.topicId),O.value=V.sectionIndex===void 0&&!V.term?null:{...V,nonce:++C})},L=V=>{i.mobile||(K.value&&ue(),Se(V),K.value===V&&(de.value=J.value,N.value="",Y.value="quiz-directory",le()))},U=()=>{i.mobile||K.value&&L(K.value)},se=E(new Set),fe=()=>{try{const V=Oe.getItem(Sc);if(V){const A=JSON.parse(V);Array.isArray(A)&&(se.value=new Set(A))}}catch{}};fe();const _e=V=>{se.value.has(V)?se.value.delete(V):se.value.add(V),Oe.setItem(Sc,JSON.stringify(Array.from(se.value)))};ze(()=>i.activeTopicIdProp,V=>{if(!V)return;const A=mo(V);A&&A.id!==K.value&&(K.value=A.id,Y.value="article",de.value=""),J.value=V}),t({openQuizExternally:V=>{i.mobile||Ge(V)}}),ze(K,V=>{V&&Oe.setItem(lk,V)},{immediate:!0}),ze(J,V=>{V&&(Oe.setItem("python_you_last_tutorial_topic",V),K.value&&Oe.setItem(d(K.value),V))});const ie=q(()=>{const V=[];for(const A of Ie.value)if(A.topics&&V.push(...A.topics),A.subcategories)for(const S of A.subcategories)S.topics&&V.push(...S.topics);return V}),j=q(()=>{const V=ie.value.find(A=>A.id===J.value);return V||ie.value[0]}),Y=E(i.mobile?"article":R.mode),de=E(!i.mobile&&R.mode!=="article"?R.topicId:""),D=E(0);ze(Y,V=>{V!=="article"&&(O.value=null)}),ze([K,Y,()=>J.value,de],()=>{const V={seriesId:K.value,mode:Y.value,topicId:Y.value==="article"?J.value:de.value};Oe.setItem(Ic,JSON.stringify(V))},{immediate:!0});const ee=q(()=>{D.value;const V={};for(const A of ie.value){const S=qs(A.id);S.answered>0&&(V[A.id]={correct:S.correct,total:S.total})}return V}),le=()=>{D.value++,fe()},He=E([]),ce=()=>({seriesId:K.value,mode:Y.value,topicId:Y.value==="article"?J.value:de.value}),ue=()=>{if(!K.value)return;const V=ce(),A=He.value[He.value.length-1];A&&A.seriesId===V.seriesId&&A.mode===V.mode&&A.topicId===V.topicId||(He.value.push(V),He.value.length>50&&He.value.shift())},ve=V=>{const A=V.seriesId?ks(V.seriesId):void 0;A&&(K.value=A.id),V.topicId&&(J.value=V.topicId,Oe.setItem("python_you_last_tutorial_topic",V.topicId),o("update-active-topic",V.topicId)),V.mode!=="article"&&(de.value=V.topicId),Y.value=V.mode,O.value=null,N.value="",le()},xe=()=>{const V=He.value.pop();if(V){ve(V);return}Y.value!=="article"?Tt():he()},Pe=V=>{!V||V===K.value||Y.value!=="article"&&!window.confirm(a("confirmLeaveQuiz"))||(ue(),Se(V))},Ue=V=>{(V!==J.value||Y.value!=="article")&&ue(),O.value=null,J.value=V,Y.value="article",re.value=!!i.mobile,Oe.setItem("python_you_last_tutorial_topic",V),o("update-active-topic",V)},Ge=V=>{i.mobile||(ue(),V&&(de.value=V,J.value=V,Oe.setItem("python_you_last_tutorial_topic",V),o("update-active-topic",V)),N.value="",Y.value="quiz",le())},ct=V=>{if(i.mobile)return;const A=mo(V);A&&(K.value=A.id,Ge(V),He.value=[])},Tt=()=>{de.value&&(J.value=de.value,Oe.setItem("python_you_last_tutorial_topic",de.value),o("update-active-topic",de.value)),Y.value="article",le()},ne=()=>{if(i.mobile)return;const V=N.value;V&&(N.value="",Ge(V))},te=V=>{o("load-code-to-editor",V)};return(V,A)=>(h(),g("div",{class:De(["tutorial-main-view",{"is-mobile":e.mobile}])},[e.mobile?(h(),g("header",Z0,[s("m3e-icon-button",{size:"small",variant:"standard",title:re.value?l(a)("tutorialExpandCatalog"):l(a)("tutorialCollapseCatalog"),onClick:A[0]||(A[0]=S=>re.value=!re.value)},[...A[8]||(A[8]=[s("span",{class:"material-symbols-rounded"},"menu",-1)])],8,ek),s("div",tk,[A[9]||(A[9]=ye("Python You ",-1)),s("em",null,p(l(a)("tutorialBrand")),1)]),s("m3e-icon-button",{size:"small",variant:"standard",title:e.dark?l(a)("themeLight"):l(a)("themeDark"),onClick:A[1]||(A[1]=S=>o("toggle-theme"))},[s("span",ik,p(e.dark?"light_mode":"dark_mode"),1)],8,nk)])):H("",!0),s("div",sk,[K.value?(h(),g(ge,{key:1},[Ve(L_,{"active-topic-id":Y.value==="article"?J.value:de.value,collapsed:re.value,"completed-topics":se.value,"quiz-stats":ee.value,stages:Ie.value,"series-id":K.value||"",mode:Y.value==="article"?"article":"quiz",mobile:e.mobile,onSelectTopic:Ue,onOpenTopic:X,onOpenQuiz:Ge,onOpenQuizDirectory:U,onSelectSeries:Pe,onToggleCollapse:A[2]||(A[2]=S=>re.value=!re.value),onBackToTutorial:Tt},null,8,["active-topic-id","collapsed","completed-topics","quiz-stats","stages","series-id","mode","mobile"]),Y.value==="article"?(h(),ot(Ku,{key:0,topic:j.value,"is-completed":se.value.has(J.value),stages:Ie.value,"series-title":qe.value,"code-theme":e.codeTheme,"search-target":O.value,"return-to-quiz-topic-id":N.value,mobile:e.mobile,"back-mode":"previous",onSelectTopic:Ue,onLoadCodeToEditor:te,onToggleCompleted:A[3]||(A[3]=S=>_e(J.value)),onOpenQuiz:A[4]||(A[4]=S=>Ge(J.value)),onReturnToQuiz:ne,onContextmenuTutorial:A[5]||(A[5]=S=>o("contextmenu-tutorial",S)),onBackToHome:he,onBack:xe},null,8,["topic","is-completed","stages","series-title","code-theme","search-target","return-to-quiz-topic-id","mobile"])):!e.mobile&&Y.value==="quiz-directory"?(h(),ot(pw,{key:1,stages:Ie.value,"series-title":qe.value,"series-id":K.value||"","active-topic-id":de.value,onOpenQuiz:Ge,onBack:xe,onBackToTutorial:Tt,onBackToHome:he},null,8,["stages","series-title","series-id","active-topic-id"])):e.mobile?H("",!0):(h(),ot(c0,{key:2,"topic-id":de.value,stages:Ie.value,"series-title":qe.value,onBack:xe,onBackToTutorial:Tt,onBackToHome:he,onLoadCodeToEditor:te,onResultsChanged:le,onNextTopic:Ue},null,8,["topic-id","stages","series-title"]))],64)):(h(),ot(X0,{key:0,"completed-topics":se.value,mobile:e.mobile,onOpenSeries:Se,onOpenQuizDirectory:L,onOpenTopic:X,onOpenQuizTopic:ct},null,8,["completed-topics","mobile"])),e.mobile&&!re.value?(h(),g("div",{key:2,class:"tutorial-tree-backdrop",onClick:A[6]||(A[6]=S=>re.value=!0)})):H("",!0),e.mobile?H("",!0):(h(),g("div",ok,[s("m3e-fab",{class:"tutorial-open-split-fab",size:"small",variant:"secondary-container",extended:"",title:Y.value==="article"?l(a)("openTutorialPane"):l(a)("openQuizPane"),onClick:A[7]||(A[7]=S=>o("open-editor-pane"))},[A[10]||(A[10]=s("span",{class:"material-symbols-rounded"},"open_in_new",-1)),s("span",rk,p(Y.value==="article"?l(a)("openTutorialPane"):l(a)("openQuizPane")),1)],8,ak)]))])],2))}}),uk=mt(ck,[["__scopeId","data-v-ef9b90ae"]]),dk={class:"task-scroll"},pk={class:"task-heading"},mk={class:"task-number"},fk={key:0,class:"task-status"},hk={class:"task-question"},gk={key:0,class:"task-hint"},vk={key:1,class:"task-code-block"},yk={class:"task-block-title"},bk={class:"task-code"},_k={key:2,class:"task-expected-block"},xk={class:"task-block-title"},wk={class:"task-expected"},kk={key:3,class:"task-review"},Tk={class:"task-block-title"},Ek={key:0,class:"review-chip"},Ik={key:0,class:"review-text"},Sk={class:"review-list"},Pk={class:"review-item-label"},Ck={class:"review-item-meta"},$k={class:"task-footer"},qk={class:"task-actions"},Rk={slot:"icon",class:"material-symbols-rounded"},Pc=864e5,Ak=ft({__name:"QuizTaskPanel",props:{topicId:{},topicTitle:{},questionId:{},questionNumber:{},question:{},hint:{},starterCode:{},expectedOutput:{},passed:{type:Boolean}},emits:["return-to-quiz","check-answer"],setup(e,{emit:t}){const n=e,i=t,{t:o,tf:a}=Ct(),d=q(()=>{Xr.value;const u=Date.now(),m=Jb(n.topicId,n.questionId),_=On(n.topicId),k=v=>{const W=_?_.questions.findIndex(J=>J.id===v):-1;return W>=0?W+1:null},R=zu(os(),u).filter(v=>v.topicId===n.topicId&&!v.masteredAt).map(v=>{const W=k(v.questionId),J=v.dueAt<=u,re=Math.max(Math.ceil((v.dueAt-u)/Pc),1);return{key:`${v.topicId}#${v.questionId}`,label:W===null?"题目":`第 ${W} 题`,current:v.questionId===n.questionId,due:J,meta:`错 ${v.wrongCount} 次 · ${J?"今天到期":`${re} 天后复习`}`}});return{current:m&&!m.masteredAt?{wrongCount:m.wrongCount,due:m.dueAt<=u,meta:m.dueAt<=u?"今天到期":`${Math.max(Math.ceil((m.dueAt-u)/Pc),1)} 天后复习`}:null,rows:R,dueCount:R.filter(v=>v.due).length}});return(u,m)=>(h(),g("section",{class:De(["quiz-task-pane",{"is-passed":e.passed}])},[s("div",dk,[s("div",pk,[s("span",mk,p(e.questionNumber?l(a)("questionIndexText",{n:e.questionNumber}):l(o)("quizTaskTitle")),1),e.passed?(h(),g("span",fk,[m[2]||(m[2]=s("span",{class:"material-symbols-rounded"},"check_circle",-1)),ye(" "+p(l(o)("codePassed")),1)])):H("",!0)]),s("p",hk,[Ve(kt,{text:e.question},null,8,["text"])]),e.hint?(h(),g("p",gk,[Ve(kt,{text:e.hint},null,8,["text"])])):H("",!0),e.starterCode?(h(),g("div",vk,[s("div",yk,[m[3]||(m[3]=s("span",{class:"material-symbols-rounded"},"code",-1)),ye(" "+p(l(o)("quizTaskCode")),1)]),s("pre",bk,[s("code",null,p(e.starterCode),1)])])):H("",!0),e.expectedOutput?(h(),g("div",_k,[s("div",xk,[m[4]||(m[4]=s("span",{class:"material-symbols-rounded"},"output",-1)),ye(" "+p(l(o)("quizTaskExpected")),1)]),s("pre",wk,[s("code",null,p(e.expectedOutput),1)])])):H("",!0),d.value.rows.length>0?(h(),g("div",kk,[s("div",Tk,[m[5]||(m[5]=s("span",{class:"material-symbols-rounded"},"history_edu",-1)),m[6]||(m[6]=ye(" 错题复习 ",-1)),d.value.dueCount>0?(h(),g("span",Ek,p(d.value.dueCount)+" 道今天到期",1)):H("",!0)]),d.value.current?(h(),g("p",Ik," 这道题已错 "+p(d.value.current.wrongCount)+" 次 · "+p(d.value.current.meta),1)):H("",!0),s("ul",Sk,[(h(!0),g(ge,null,Ne(d.value.rows,_=>(h(),g("li",{key:_.key,class:De(["review-item",{"is-current":_.current,"is-due":_.due}])},[s("span",Pk,p(_.label),1),s("span",Ck,p(_.meta),1)],2))),128))])])):H("",!0)]),s("footer",$k,[s("div",qk,[s("m3e-button",{variant:"text",size:"small",onClick:m[0]||(m[0]=_=>i("return-to-quiz"))},[m[7]||(m[7]=s("span",{slot:"icon",class:"material-symbols-rounded"},"arrow_back",-1)),ye(" "+p(l(o)("returnToQuiz")),1)]),m[8]||(m[8]=s("span",{class:"task-actions-spacer"},null,-1)),s("m3e-button",{variant:"filled",size:"small",class:De(["task-check",{"is-passed":e.passed}]),onClick:m[1]||(m[1]=_=>i("check-answer"))},[s("span",Rk,p(e.passed?"check_circle":"task_alt"),1),ye(" "+p(e.passed?l(o)("quizAnswerCorrectDesc"):l(o)("checkAnswer")),1)],2)])])],2))}}),Lk=mt(Ak,[["__scopeId","data-v-81ab27e3"]]),zk={class:"tutorial-editor-header"},Ok={class:"tutorial-breadcrumb-series"},Dk={class:"tutorial-breadcrumb-topic"},Nk={key:1,class:"tutorial-task-heading"},Mk={class:"tutorial-breadcrumb-series"},Fk={class:"tutorial-breadcrumb-topic"},Wk=["title"],Uk={slot:"icon",class:"material-symbols-rounded"},Bk=["for"],jk=["id"],Hk=["onClick"],Gk={key:2,class:"tutorial-editor-empty"},Cc="python_you_completed_topics",Vk=ft({__name:"TutorialReaderPane",props:{topicId:{},codeTheme:{},collapsed:{type:Boolean},quizTask:{}},emits:["collapse","return-to-quiz","check-answer","load-code-to-editor","open-quiz","select-topic","contextmenu-tutorial"],setup(e,{emit:t}){const n=e,i=t,{t:o}=Ct(),a=E(new Set),d=E(null),u=E(null),m=()=>{try{const C=Oe.getItem(Cc);if(!C)return;const N=JSON.parse(C);Array.isArray(N)&&(a.value=new Set(N))}catch{}},_=C=>{a.value.has(C)?a.value.delete(C):a.value.add(C),Oe.setItem(Cc,JSON.stringify(Array.from(a.value)))};m();const k=q(()=>n.topicId?mo(n.topicId):void 0),M=q(()=>{var C;if(!k.value||!n.topicId)return null;for(const N of k.value.stages){const K=(C=N.topics)==null?void 0:C.find(be=>be.id===n.topicId);if(K)return K;for(const be of N.subcategories||[]){const Ie=be.topics.find(qe=>qe.id===n.topicId);if(Ie)return Ie}}return null}),v=q(()=>!!n.topicId&&a.value.has(n.topicId)),W=C=>{var K,be;const N=[];for(const Ie of C.stages)(K=Ie.topics)==null||K.forEach(qe=>N.push(qe)),(be=Ie.subcategories)==null||be.forEach(qe=>qe.topics.forEach(Se=>N.push(Se)));return N},J=q(()=>Os().filter(C=>W(C).length>0)),re=()=>{var K;const C=u.value,N=d.value;if(!(!C||!N||!C.show)){if(C.isOpen){(K=C.hide)==null||K.call(C);return}window.setTimeout(()=>{var be;(be=C.show)==null||be.call(C,N)},0)}},O=C=>{var N,K;(K=(N=u.value)==null?void 0:N.hideAll)==null||K.call(N,!0),i("select-topic",C)};return(C,N)=>{var K,be,Ie;return h(),g("div",{class:De(["tutorial-editor-pane",{"is-collapsed":e.collapsed}])},[s("div",zk,[e.quizTask?(h(),g("div",Nk,[N[10]||(N[10]=s("span",{class:"material-symbols-rounded tutorial-task-icon"},"fact_check",-1)),s("span",Mk,p(l(o)("quizTaskTitle")),1),N[11]||(N[11]=s("span",{class:"tutorial-breadcrumb-sep"},"/",-1)),s("span",Fk,p(e.quizTask.topicTitle),1)])):(h(),g("button",{key:0,ref_key:"breadcrumbRef",ref:d,class:"tutorial-breadcrumb",type:"button",onClick:rt(re,["stop"])},[N[9]||(N[9]=s("span",{class:"material-symbols-rounded tutorial-breadcrumb-arrow"},"menu",-1)),s("span",Ok,p(((K=k.value)==null?void 0:K.title)||l(o)("tutorialEditorPaneEmptyTitle")),1),M.value?(h(),g(ge,{key:0},[N[8]||(N[8]=s("span",{class:"tutorial-breadcrumb-sep"},"/",-1)),s("span",Dk,p(M.value.title),1)],64)):H("",!0)],512)),s("m3e-icon-button",{class:"tutorial-collapse-btn",size:"extra-small",title:l(o)("collapseTutorialPane"),onClick:N[0]||(N[0]=qe=>i("collapse"))},[...N[12]||(N[12]=[s("span",{class:"material-symbols-rounded-fill"},"right_panel_close",-1)])],8,Wk)]),s("m3e-menu",{ref_key:"pickerMenuRef",ref:u,id:"tutorialPickerMenu",class:"tutorial-picker-menu","position-x":"after","position-y":"below"},[(h(!0),g(ge,null,Ne(J.value,qe=>(h(),g("m3e-menu-item",{key:qe.id},[s("span",Uk,p(qe.icon||"school"),1),s("m3e-menu-trigger",{for:`tutorial-picker-${qe.id}`},p(qe.title),9,Bk)]))),128))],512),(h(!0),g(ge,null,Ne(J.value,qe=>(h(),g("m3e-menu",{key:`sub-${qe.id}`,id:`tutorial-picker-${qe.id}`,class:"tutorial-picker-menu","position-x":"after","position-y":"below"},[(h(!0),g(ge,null,Ne(W(qe),Se=>(h(),g("m3e-menu-item",{key:Se.id,onClick:he=>O(Se.id)},[s("span",null,p(Se.title),1)],8,Hk))),128))],8,jk))),128)),e.quizTask?(h(),ot(Lk,{key:0,"topic-id":e.quizTask.topicId,"topic-title":e.quizTask.topicTitle,"question-id":e.quizTask.questionId,"question-number":e.quizTask.questionNumber,question:e.quizTask.question,hint:e.quizTask.hint,"starter-code":e.quizTask.starterCode,"expected-output":e.quizTask.expectedOutput,passed:e.quizTask.passed,onReturnToQuiz:N[1]||(N[1]=qe=>i("return-to-quiz")),onCheckAnswer:N[2]||(N[2]=qe=>i("check-answer"))},null,8,["topic-id","topic-title","question-id","question-number","question","hint","starter-code","expected-output","passed"])):M.value?(h(),ot(Ku,{key:1,topic:M.value,"is-completed":v.value,stages:((be=k.value)==null?void 0:be.stages)||[],"series-title":((Ie=k.value)==null?void 0:Ie.title)||"","code-theme":e.codeTheme,"search-target":null,"return-to-quiz-topic-id":"","show-toc-drawer":!1,embedded:"",onSelectTopic:N[3]||(N[3]=qe=>i("select-topic",qe)),onLoadCodeToEditor:N[4]||(N[4]=qe=>i("load-code-to-editor",qe)),onToggleCompleted:N[5]||(N[5]=qe=>n.topicId&&_(n.topicId)),onOpenQuiz:N[6]||(N[6]=()=>n.topicId&&i("open-quiz",n.topicId)),onReturnToQuiz:()=>{},onContextmenuTutorial:N[7]||(N[7]=qe=>i("contextmenu-tutorial",qe)),onBackToHome:()=>{}},null,8,["topic","is-completed","stages","series-title","code-theme"])):(h(),g("div",Gk,[N[13]||(N[13]=s("span",{class:"material-symbols-rounded tutorial-editor-empty-icon"},"menu_book",-1)),s("h3",null,p(l(o)("tutorialEditorPaneEmptyTitle")),1),s("p",null,p(l(o)("tutorialEditorPaneEmptyText")),1)]))],2)}}}),Kk=mt(Vk,[["__scopeId","data-v-d6b84c32"]]),Ju=window.matchMedia("(prefers-color-scheme: dark)"),Xu=E(Ju.matches);Ju.addEventListener("change",e=>{Xu.value=e.matches});function Zu(e,t){return e==="system"?t==="dark"||t==="system"&&Xu.value?"github-dark":"github-light":e||"github-dark"}const Ki={available(){return ae.available()},check(){return ae.checkUpdate()},download(e,t){return ae.downloadUpdate(e,t)},cancelDownload(){return ae.cancelUpdateDownload()},replaceAndRestart(){return ae.replaceAndRestart()},onProgress(e){return ae.onUpdateProgress(e)}},ui=Si({checking:!1,info:null});async function Qk(){if(!(!Ki.available()||ui.checking)){ui.checking=!0;try{ui.info=await Ki.check()}catch{}finally{ui.checking=!1}}}const Yk={class:"editor-preview-container"},Jk={key:0,class:"preview-line-numbers"},Xk={class:"preview-code-area"},Zk=["innerHTML"],$c=`# Python You 实时编辑器配置预览
def calculate_factorial(n: int) -> int:
    """计算非负整数的阶乘示例"""
    if n <= 1:
        return 1
    return n * calculate_factorial(n - 1)

result = calculate_factorial(5)
print(f"5! = {result}")`,eT=ft({__name:"EditorPreview",props:{config:{},codeTheme:{}},setup(e){const t=e,n=q(()=>{try{return $n.highlight($c,{language:"python"}).value}catch{return $c}}),i=q(()=>`theme-${t.codeTheme||t.config.codeTheme||"github-dark"}`);return(o,a)=>(h(),g("div",Yk,[s("div",{class:De(["preview-editor-body",i.value])},[e.config.showLineNumbers!==!1?(h(),g("div",Jk)):H("",!0),s("div",Xk,[s("pre",{class:"preview-code-pre",style:Ft({fontSize:`${e.config.fontSize||14}px`,tabSize:e.config.tabSize||4})},[s("code",{class:"hljs",innerHTML:n.value},null,8,Zk)],4)])],2)]))}}),tT=mt(eT,[["__scopeId","data-v-752a7bfd"]]),nT=["open"],iT={slot:"header",class:"permission-title-row"},sT={class:"permission-title"},oT={class:"permission-body"},aT={class:"permission-lead"},rT={key:0,variant:"segmented",class:"permission-list"},lT={slot:"leading",class:"material-symbols-rounded permission-item-icon"},cT={slot:"supporting-text"},uT={variant:"error",class:"permission-warning"},dT={slot:"label"},pT={slot:"actions",class:"permission-actions"},mT=ft({__name:"PluginPermissionDialog",props:{open:{type:Boolean},plugin:{}},emits:["confirm","cancel"],setup(e,{emit:t}){const n=e,i=t,{t:o}=Ct(),a=q(()=>{var m;return((m=n.plugin)==null?void 0:m.manifest.permissions)||[]}),d=m=>o(`pluginPerm_${m.replace(":","_")}`),u=m=>m.startsWith("workspace:")?"folder":m.startsWith("editor:")?"edit_note":m.startsWith("ui:")?"widgets":m.startsWith("theme:")?"palette":m.startsWith("tutorials:")?"school":m==="python:run"?"play_circle":m==="storage"?"database":"extension";return(m,_)=>{var k;return h(),g("m3e-dialog",{class:"permission-dialog",open:e.open,onCancel:_[2]||(_[2]=R=>i("cancel")),onClosed:_[3]||(_[3]=R=>i("cancel"))},[s("span",iT,[_[4]||(_[4]=s("span",{class:"material-symbols-rounded permission-title-icon"},"shield_person",-1)),s("span",sT,p(l(o)("pluginEnableTitle")),1)]),s("div",oT,[s("p",aT,p(l(o)("pluginEnableMessage").replace("{name}",((k=e.plugin)==null?void 0:k.manifest.name)||"")),1),a.value.length>0?(h(),g("m3e-list",rT,[(h(!0),g(ge,null,Ne(a.value,R=>(h(),g("m3e-list-item",{key:R},[s("span",lT,p(u(R)),1),s("span",null,p(d(R)),1),s("span",cT,p(R),1)]))),128))])):(h(),ot(qn,{key:1,icon:"lock_open",text:l(o)("pluginNoPermissions")},null,8,["text"])),s("m3e-callout",uT,[_[5]||(_[5]=s("span",{slot:"icon",class:"material-symbols-rounded"},"warning",-1)),s("span",dT,p(l(o)("pluginTrustedWarningTitle")),1),ye(" "+p(l(o)("pluginTrustedWarning")),1)])]),s("div",pT,[s("m3e-button",{variant:"text",size:"small",onClick:_[0]||(_[0]=R=>i("cancel"))},p(l(o)("cancel")),1),s("m3e-button",{variant:"filled",size:"small",onClick:_[1]||(_[1]=R=>i("confirm"))},p(l(o)("pluginEnableConfirm")),1)])],40,nT)}}}),fT=mt(mT,[["__scopeId","data-v-6ca2afd8"]]),hT={class:"plugin-settings"},gT={class:"plugin-header"},vT={class:"plugin-title"},yT={class:"plugin-subtitle"},bT={class:"plugin-header-actions"},_T=["disabled"],xT={slot:"icon",class:"material-symbols-rounded"},wT={class:"plugin-tabs density-3",variant:"primary"},kT=["selected","onClick"],TT=["placeholder"],ET={key:1,class:"plugin-list"},IT={slot:"leading",class:"material-symbols-rounded plugin-row-icon"},ST={class:"plugin-row-title-line"},PT={class:"plugin-row-title"},CT={class:"plugin-version"},$T={class:"plugin-row-desc"},qT={slot:"supporting-text",class:"plugin-row-support"},RT={class:"plugin-row-meta"},AT={key:0},LT={class:"plugin-perm-count"},zT={key:0,class:"plugin-row-details"},OT={class:"plugin-detail-line"},DT={key:0,class:"plugin-detail-line"},NT={class:"plugin-detail-key"},MT={key:1,class:"plugin-perm-chips"},FT={key:2,class:"plugin-muted"},WT={key:3,class:"plugin-note"},UT={key:4,class:"plugin-detail-actions"},BT=["onClick"],jT={class:"plugin-subheading"},HT={variant:"outlined",class:"plugin-theme-field"},GT=["selected"],VT=["value","selected"],KT={class:"plugin-subheading"},QT={class:"plugin-setting-list"},YT={key:0,slot:"supporting-text",class:"plugin-setting-hint"},JT={slot:"trailing",class:"plugin-setting-control"},XT=["checked","onChange"],ZT=["onChange"],eE=["value","selected"],tE={key:2,variant:"outlined",class:"plugin-setting-field"},nE=["value","aria-label","min","max","step","onChange"],iE={key:3,variant:"outlined",class:"plugin-setting-field"},sE=["value","placeholder","aria-label","onChange"],oE=["title","onClick"],aE={slot:"trailing",class:"plugin-row-actions"},rE=["checked","onChange"],lE=["title","onClick"],cE=["title","onClick"],uE=["title","onClick"],dE=["title","onClick"],pE={class:"material-symbols-rounded"},mE=["open"],fE={slot:"header",class:"plugin-dialog-title-row"},hE={class:"plugin-dialog-title"},gE={class:"plugin-dialog-text"},vE={slot:"actions",class:"plugin-dialog-actions"},yE=ft({__name:"PluginSettingsView",props:{config:{}},setup(e){const t=e,{t:n,tf:i}=Ct(),o=E("all"),a=E(""),d=E(new Set),u=E(!1),m=E(null),_=E(null),k=j=>Sa(j),R=q(()=>Hf.value),M=q(()=>R.value.filter(j=>j.enabled).length),v=q(()=>_u()),W=q(()=>Xf()),J=q(()=>[{id:"all",label:`${n("pluginFilterAll")} ${R.value.length}`},{id:"active",label:`${n("pluginFilterActive")} ${M.value}`},{id:"inactive",label:`${n("pluginFilterInactive")} ${R.value.length-M.value}`}]),re=q(()=>{const j=a.value.trim().toLowerCase();return R.value.filter(Y=>o.value==="active"&&!Y.enabled||o.value==="inactive"&&Y.enabled?!1:j?Y.manifest.name.toLowerCase().includes(j)||Y.manifest.description.toLowerCase().includes(j)||Y.manifest.id.toLowerCase().includes(j):!0)}),O=j=>v.value.filter(Y=>Y.pluginId===j),C=j=>{var Y;return((Y=W.value.find(de=>de.pluginId===j))==null?void 0:Y.schema)||[]},N=j=>(lf.value[j.manifest.id]||0)>0?"error":j.enabled?"active":la(j).length>0?"pending":"disabled",K=j=>n(j==="active"?"pluginStatusActive":j==="error"?"pluginStatusError":j==="pending"?"pluginStatusPending":"pluginStatusDisabled"),be=j=>{const Y=new Set(d.value);Y.has(j)?Y.delete(j):Y.add(j),d.value=Y},Ie=async()=>{if(!u.value){u.value=!0;try{const j=await ca();k(j.ok?j.skipped>0?i("pluginScannedWithSkipped",{count:j.count,skipped:j.skipped}):i("pluginScanned",{count:j.count}):i("pluginScanFailed",{error:j.error||""}))}finally{u.value=!1}}},qe=(j,Y)=>{if(!Y){ur(j.manifest.id,!1),k(i("pluginDisabledToast",{name:j.manifest.name}));return}if(la(j).length>0){m.value=j;return}ur(j.manifest.id,!0)&&k(i("pluginEnabledToast",{name:j.manifest.name}))},Se=()=>{const j=m.value;j&&(ic(j.manifest.id),ur(j.manifest.id,!0)&&k(i("pluginEnabledToast",{name:j.manifest.name})),m.value=null)},he=()=>{const j=_.value;j&&(Vf(j.manifest.id)&&k(i("pluginUninstalled",{name:j.manifest.name})),_.value=null)},X=async j=>{await Ie(),k(`${n("pluginReloadedToast")} · ${j.manifest.name}`)},L=async j=>{const Y=(j==null?void 0:j.dir)||Pf();if(!Y){k(n("pluginFolderUnavailable"));return}try{await ae.openPath(Y)}catch{k(n("pluginFolderUnavailable"))}},U=j=>{const Y=String(j.target.value||"");t.config.pluginThemeId=!Y||Y==="__system__"?void 0:Y},se=(j,Y)=>fu(j,Y.key,Y.default),fe=(j,Y,de)=>{const D=de.target;let ee=D.checked;Y.type==="number"?ee=Number(D.value):(Y.type==="select"||Y.type==="string")&&(ee=D.value),Sr(j,Y.key,ee)},_e=(j,Y)=>{Sr(j,Y.key,Y.default)},Re=j=>n(`pluginPerm_${j.replace(":","_")}`),ie=j=>{ic(j.manifest.id),k(i("pluginEnabledToast",{name:j.manifest.name}))};return(j,Y)=>{var de;return h(),g("div",hT,[s("header",gT,[s("div",null,[s("h2",vT,p(l(n)("pluginSettings")),1),s("p",yT,p(l(n)("pluginSettingsSubtitle")),1)]),s("div",bT,[s("m3e-button",{variant:"outlined",size:"small",disabled:u.value,onClick:Ie},[s("span",xT,p(u.value?"progress_activity":"refresh"),1),ye(" "+p(l(n)("pluginActionScan")),1)],8,_T),s("m3e-button",{variant:"outlined",size:"small",onClick:Y[0]||(Y[0]=D=>L())},[Y[7]||(Y[7]=s("span",{slot:"icon",class:"material-symbols-rounded"},"folder_open",-1)),ye(" "+p(l(n)("pluginActionOpenFolder")),1)])])]),s("m3e-tabs",wT,[(h(!0),g(ge,null,Ne(J.value,D=>(h(),g("m3e-tab",{key:D.id,selected:o.value===D.id,onClick:ee=>o.value=D.id},p(D.label),9,kT))),128))]),s("m3e-search-bar",{class:"plugin-search",clearable:"",onClear:Y[2]||(Y[2]=D=>a.value="")},[Y[8]||(Y[8]=s("span",{slot:"leading",class:"material-symbols-rounded"},"search",-1)),Lt(s("input",{slot:"input","onUpdate:modelValue":Y[1]||(Y[1]=D=>a.value=D),placeholder:l(n)("pluginSearchPlaceholder")},null,8,TT),[[xn,a.value]])],32),re.value.length===0?(h(),ot(qn,{key:0,icon:R.value.length===0?"extension_off":"search_off",text:R.value.length===0?l(n)("pluginEmptyHint"):l(n)("pluginEmptyPluginList")},null,8,["icon","text"])):(h(),g("m3e-list",ET,[(h(!0),g(ge,null,Ne(re.value,D=>(h(),g("m3e-list-item",{key:D.manifest.id,class:De(["plugin-row",{"is-disabled":!D.enabled}])},[s("span",IT,p(D.manifest.icon||"extension"),1),s("div",ST,[s("span",PT,p(D.manifest.name),1),s("span",CT,"v"+p(D.manifest.version),1),s("span",{class:De(["plugin-status",`is-${N(D)}`])},p(K(N(D))),3)]),s("div",$T,p(D.manifest.description||"—"),1),s("div",qT,[s("div",RT,[D.manifest.author?(h(),g("span",AT,p(D.manifest.author),1)):H("",!0),s("span",LT,p(l(i)("pluginPermissionsCount",{count:(D.manifest.permissions||[]).length})),1)]),d.value.has(D.manifest.id)?(h(),g("div",zT,[s("div",OT,[Y[9]||(Y[9]=s("span",{class:"plugin-detail-key"},"id",-1)),s("code",null,p(D.manifest.id),1)]),D.dir?(h(),g("div",DT,[s("span",NT,p(l(n)("pluginSourceDir")),1),s("code",null,p(D.dir),1)])):H("",!0),(D.manifest.permissions||[]).length>0?(h(),g("m3e-chip-set",MT,[(h(!0),g(ge,null,Ne(D.manifest.permissions||[],ee=>(h(),g("m3e-chip",{key:ee,class:De({"is-missing":!D.grantedPermissions.includes(ee)})},p(Re(ee)),3))),128))])):(h(),g("span",FT,p(l(n)("pluginNoPermissions")),1)),D.manifest.runtime==="isolated"?(h(),g("div",WT,p(l(n)("pluginIsolatedNote")),1)):H("",!0),l(la)(D).length>0?(h(),g("div",UT,[s("m3e-button",{variant:"tonal",size:"small",onClick:ee=>ie(D)},p(l(n)("pluginActionRegrant")),9,BT)])):H("",!0),O(D.manifest.id).length>0?(h(),g(ge,{key:5},[s("div",jT,p(l(n)("pluginSectionThemes")),1),s("m3e-form-field",HT,[s("m3e-select",{"panel-class":"theme-select-panel",onChange:U},[s("m3e-option",{value:"__system__",selected:!e.config.pluginThemeId},p(l(n)("themeSystem")),9,GT),(h(!0),g(ge,null,Ne(O(D.manifest.id),ee=>(h(),g("m3e-option",{key:ee.theme.id,value:`${ee.pluginId}:${ee.theme.id}`,selected:e.config.pluginThemeId===`${ee.pluginId}:${ee.theme.id}`},p(ee.theme.name),9,VT))),128))],32)])],64)):H("",!0),C(D.manifest.id).length>0?(h(),g(ge,{key:6},[s("div",KT,p(l(n)("pluginSectionSettings")),1),s("m3e-list",QT,[(h(!0),g(ge,null,Ne(C(D.manifest.id),ee=>(h(),g("m3e-list-item",{key:ee.key,class:"plugin-setting-row"},[s("div",null,p(ee.label),1),ee.description?(h(),g("div",YT,p(ee.description),1)):H("",!0),s("span",JT,[ee.type==="boolean"?(h(),g("m3e-switch",{key:0,checked:!!se(D.manifest.id,ee),onChange:le=>fe(D.manifest.id,ee,le)},null,40,XT)):ee.type==="select"?(h(),g("m3e-select",{key:1,onChange:le=>fe(D.manifest.id,ee,le)},[(h(!0),g(ge,null,Ne(ee.options||[],le=>(h(),g("m3e-option",{key:le.value,value:le.value,selected:se(D.manifest.id,ee)===le.value},p(le.label),9,eE))),128))],40,ZT)):ee.type==="number"?(h(),g("m3e-form-field",tE,[s("input",{type:"number",value:se(D.manifest.id,ee),"aria-label":ee.label,min:ee.min,max:ee.max,step:ee.step,onChange:le=>fe(D.manifest.id,ee,le)},null,40,nE)])):(h(),g("m3e-form-field",iE,[s("input",{type:"text",value:se(D.manifest.id,ee),placeholder:ee.placeholder,"aria-label":ee.label,onChange:le=>fe(D.manifest.id,ee,le)},null,40,sE)])),s("m3e-icon-button",{size:"extra-small",title:l(n)("pluginSettingReset"),onClick:le=>_e(D.manifest.id,ee)},[...Y[10]||(Y[10]=[s("span",{class:"material-symbols-rounded"},"restart_alt",-1)])],8,oE)])]))),128))])],64)):H("",!0)])):H("",!0)]),s("span",aE,[s("m3e-switch",{checked:D.enabled,onChange:ee=>qe(D,!!ee.target.checked)},null,40,rE),d.value.has(D.manifest.id)?H("",!0):(h(),g("m3e-icon-button",{key:0,size:"extra-small",title:l(n)("pluginActionReloadOne"),onClick:ee=>X(D)},[...Y[11]||(Y[11]=[s("span",{class:"material-symbols-rounded"},"refresh",-1)])],8,lE)),d.value.has(D.manifest.id)?H("",!0):(h(),g("m3e-icon-button",{key:1,size:"extra-small",title:l(n)("pluginActionReveal"),onClick:ee=>L(D)},[...Y[12]||(Y[12]=[s("span",{class:"material-symbols-rounded"},"folder_open",-1)])],8,cE)),d.value.has(D.manifest.id)?H("",!0):(h(),g("m3e-icon-button",{key:2,size:"extra-small",title:l(n)("pluginActionRemove"),onClick:ee=>_.value=D},[...Y[13]||(Y[13]=[s("span",{class:"material-symbols-rounded"},"delete",-1)])],8,uE)),s("m3e-icon-button",{size:"extra-small",title:d.value.has(D.manifest.id)?l(n)("pluginActionCollapse"):l(n)("pluginActionDetails"),onClick:ee=>be(D.manifest.id)},[s("span",pE,p(d.value.has(D.manifest.id)?"expand_less":"expand_more"),1)],8,dE)])],2))),128))])),Ve(fT,{open:!!m.value,plugin:m.value,onConfirm:Se,onCancel:Y[3]||(Y[3]=D=>m.value=null)},null,8,["open","plugin"]),s("m3e-dialog",{open:!!_.value,onCancel:Y[5]||(Y[5]=D=>_.value=null),onClosed:Y[6]||(Y[6]=D=>_.value=null)},[s("span",fE,[Y[14]||(Y[14]=s("span",{class:"material-symbols-rounded plugin-dialog-icon"},"extension_off",-1)),s("span",hE,p(l(n)("pluginRemoveTitle")),1)]),s("p",gE,p(l(i)("pluginRemoveConfirm",{name:((de=_.value)==null?void 0:de.manifest.name)||""})),1),s("div",vE,[s("m3e-button",{variant:"text",size:"small",onClick:Y[4]||(Y[4]=D=>_.value=null)},p(l(n)("cancel")),1),s("m3e-button",{variant:"filled",size:"small",onClick:he},p(l(n)("pluginRemove")),1)])],40,mE)])}}}),bE=mt(yE,[["__scopeId","data-v-ce8c0e56"]]),_E={class:"settings-shell"},xE={class:"settings-main-view"},wE={class:"settings-nav"},kE={class:"settings-nav-header"},TE={class:"settings-nav-scroll"},EE={class:"settings-action-list"},IE=["onClick"],SE={class:"settings-nav-label"},PE={class:"settings-content-pane"},CE={class:"settings-content-wrapper"},$E={key:0,class:"settings-page settings-page--editor"},qE={class:"settings-group"},RE={class:"settings-group-title"},AE={variant:"segmented"},LE={slot:"supporting-text"},zE={slot:"trailing",class:"settings-trailing font-size-trailing"},OE={min:12,max:24,step:1,discrete:"",labelled:""},DE=["value"],NE={slot:"supporting-text"},ME={slot:"trailing",class:"settings-trailing"},FE=["checked"],WE={slot:"supporting-text"},UE={slot:"trailing",class:"settings-trailing"},BE={variant:"connected",size:"small",class:"settings-btn-group"},jE=["selected"],HE=["selected"],GE={class:"settings-group"},VE={class:"settings-group-title"},KE={variant:"segmented"},QE={slot:"supporting-text"},YE={slot:"trailing",class:"settings-trailing"},JE=["checked"],XE={slot:"supporting-text"},ZE={slot:"trailing",class:"settings-trailing"},e2=["selected"],t2=["selected"],n2={class:"settings-group"},i2={class:"settings-group-title"},s2={variant:"segmented"},o2={slot:"supporting-text"},a2={slot:"trailing",class:"settings-trailing"},r2=["selected"],l2={slot:"label"},c2=["selected"],u2=["selected"],d2=["selected"],p2=["selected"],m2={slot:"label"},f2=["selected"],h2=["selected"],g2=["selected"],v2=["selected"],y2={key:1,class:"settings-page settings-page--application"},b2={class:"settings-group"},_2={class:"settings-group-title"},x2={variant:"segmented"},w2={slot:"supporting-text"},k2={slot:"trailing",class:"settings-trailing"},T2={variant:"connected",size:"small",class:"settings-btn-group"},E2=["selected"],I2=["selected"],S2=["selected"],P2={slot:"supporting-text"},C2={slot:"trailing",class:"settings-trailing"},$2={variant:"connected",size:"small",class:"settings-btn-group"},q2=["selected"],R2=["selected"],A2=["selected"],L2={key:0,class:"settings-group"},z2={class:"settings-group-title"},O2={variant:"segmented"},D2={slot:"supporting-text"},N2={slot:"trailing",class:"settings-trailing"},M2=["checked"],F2={key:2,class:"settings-page settings-page--runtime"},W2={class:"settings-group"},U2={class:"settings-group-title"},B2={variant:"segmented"},j2={slot:"supporting-text"},H2={slot:"trailing",class:"settings-trailing interpreter-trailing"},G2=["selected"],V2=["selected"],K2={slot:"label"},Q2=["value","selected"],Y2={class:"interp-option"},J2={key:0,class:"interp-path"},X2=["title"],Z2={key:1,class:"interpreter-fixed"},e3={class:"settings-group"},t3={class:"settings-group-title"},n3={variant:"segmented"},i3={slot:"supporting-text"},s3={slot:"trailing",class:"settings-trailing"},o3=["checked"],a3={key:3,class:"settings-page settings-page--plugins"},r3={key:4,class:"settings-page settings-page--about"},l3={class:"settings-group"},c3={class:"settings-group-title"},u3={variant:"segmented"},d3={slot:"supporting-text"},p3={slot:"trailing",class:"settings-trailing"},m3={key:0,class:"settings-group"},f3={class:"settings-group-title"},h3={variant:"segmented"},g3={slot:"supporting-text"},v3={slot:"trailing",class:"settings-trailing"},y3=["variant","disabled"],b3={slot:"icon",class:"material-symbols-rounded"},_3={slot:"supporting-text"},x3={slot:"trailing",class:"settings-trailing"},w3=["checked"],k3={key:5,class:"settings-page settings-page--data"},T3={class:"settings-group"},E3={class:"settings-group-title"},I3={variant:"segmented"},S3=["open"],P3={slot:"overline",class:"data-usage-overline"},C3={slot:"supporting-text"},$3={slot:"items",class:"data-usage-categories"},q3={class:"data-usage-row-head"},R3={class:"material-symbols-rounded data-usage-row-icon"},A3={class:"data-usage-row-label"},L3={class:"data-usage-row-meta"},z3=["value"],O3={class:"settings-group"},D3={class:"settings-group-title"},N3={variant:"segmented"},M3={slot:"supporting-text"},F3={slot:"trailing",class:"settings-trailing"},W3=["open"],U3={slot:"header",class:"settings-dialog-title-row"},B3={class:"settings-dialog-title"},j3={class:"settings-dialog-desc"},H3={slot:"actions",class:"settings-dialog-actions"},G3=["open","aria-label"],V3={class:"update-dialog-body"},K3={class:"update-dialog-status"},Q3={class:"update-dialog-title"},Y3={class:"settings-dialog-desc"},J3={class:"update-dialog-bottom"},X3={key:0,class:"update-progress"},Z3={class:"update-progress-text"},eI=["value"],tI={key:1,class:"update-progress-bar",mode:"indeterminate"},nI={class:"density-3 update-repo-list",variant:"segmented"},iI={slot:"supporting-text"},sI={class:"update-notes"},oI={class:"update-notes-title"},aI={key:0,class:"update-notes-body"},rI={slot:"actions",class:"settings-dialog-actions"},lI={key:1,variant:"text",size:"small",disabled:""},qc="python_you_settings_page",ki="app-update",cI=ft({__name:"SettingsView",props:{config:{},updateDialogTrigger:{}},setup(e){var F;const t=e,{t:n}=Ct(),o=E((()=>{const b=Oe.getItem(qc);return b==="theme"||b==="plugins"&&!ae.available()?"editor":b&&["editor","application","runtime","plugins","about","data"].includes(b)?b:"application"})()),a=q(()=>[{id:"application",icon:"apps",label:n("settingsNavApplication"),subtitle:ae.available()?n("settingsPageApplicationSubtitle"):n("settingsPageApplicationSubtitleWeb")},{id:"editor",icon:"edit_note",label:n("settingsNavEditor"),subtitle:n("settingsPageEditorSubtitle")},{id:"runtime",icon:"terminal",label:n("settingsNavRuntime"),subtitle:n("settingsPageRuntimeSubtitle")},...ae.available()?[{id:"plugins",icon:"extension",label:n("settingsNavPlugins"),subtitle:n("settingsPagePluginsSubtitle")}]:[],{id:"about",icon:"info",label:n("settingsNavAbout"),subtitle:ae.available()?n("settingsPageAboutSubtitle"):n("settingsPageAboutSubtitleWeb")},{id:"data",icon:"database",label:n("settingsNavData"),subtitle:n("settingsPageDataSubtitle")}]),d=q(()=>a.value.find(b=>b.id===o.value)||a.value[0]),u=E(0);ze(o,b=>{Oe.setItem(qc,b),b==="data"&&u.value++});const m=b=>{const y=b.target;if(!y.selected){y.selected=!0;return}t.config.themeMode=y.dataset.mode},_=b=>{const y=b.target;if(!y.selected){y.selected=!0;return}t.config.contrastLevel=y.dataset.contrast},k=b=>{const y=b.target;if(!y.selected){y.selected=!0;return}t.config.tabSize=Number(y.dataset.size)},R=b=>{t.config.codeTheme=b.target.value},M=b=>{const y=b.target.value;typeof y=="number"&&!Number.isNaN(y)&&(t.config.fontSize=y)},v=q(()=>Zu(t.config.codeTheme,t.config.themeMode)),W=q(()=>{var y;const b=t.config.interpreter||"auto";return b==="auto"?n("interpreterAuto"):b==="pyodide"?n("interpreterPyodide"):((y=ut.versions.value.find(B=>B.id===b))==null?void 0:y.label)||b}),J=async b=>{const y=b.target.value;t.config.interpreter=y,await ut.applyInterpreter(y)},re=(b,y)=>{t.config[y]=!!b.target.checked},O=b=>re(b,"enableWheelZoom"),C=b=>re(b,"demoMode"),N=b=>re(b,"disableUpdateCheck"),K=b=>re(b,"detachedKeepLayout"),be=b=>re(b,"diagnosticsEnabled"),Ie=b=>{t.config.diagnosticsLevel=b.target.value==="full"?"full":"syntax"},qe=q(()=>{u.value;const b=[];try{const Ke=new TextEncoder;for(let wt=0;wt<localStorage.length;wt++){const Et=localStorage.key(wt);if(!Et||!Et.startsWith("python_you_"))continue;const Wt=localStorage.getItem(Et)??"";b.push({key:Et,bytes:Ke.encode(Et+Wt).length})}}catch{}const y=[{id:"tutorial",icon:"school",label:n("dataUsageTutorial"),description:n("dataUsageTutorialDesc"),prefixes:["python_you_completed_topics","python_you_last_tutorial_topic","python_you_last_series","python_you_tutorial_scroll_","python_you_tutorial_session"]},{id:"quiz",icon:"fact_check",label:n("dataUsageQuiz"),description:n("dataUsageQuizDesc"),prefixes:["python_you_quiz_answers","python_you_quiz_results","python_you_quiz_wrong_book","python_you_quiz_code_drafts"]},{id:"workspace",icon:"folder",label:n("dataUsageWorkspace"),description:n("dataUsageWorkspaceDesc"),prefixes:["python_you_workspace"]},{id:"session",icon:"edit_note",label:n("dataUsageSession"),description:n("dataUsageSessionDesc"),prefixes:["python_you_session"]},{id:"config",icon:"tune",label:n("dataUsageConfig"),description:n("dataUsageConfigDesc"),prefixes:["python_you_config","python_you_settings_page","python_you_welcome_shown"]},{id:"packages",icon:"package_2",label:n("dataUsagePackages"),description:n("dataUsagePackagesDesc"),prefixes:["python_you_installed_packages","python_you_recent_packages"]},{id:"plugins",icon:"extension",label:n("dataUsagePlugins"),description:n("dataUsagePluginsDesc"),prefixes:["python_you_plugins","python_you_plugin_config_","python_you_plugin_storage_"]}],B=new Set,we=y.map(Ke=>{const wt=b.filter(Et=>!B.has(Et.key)&&Ke.prefixes.some(Wt=>Et.key.startsWith(Wt)));return wt.forEach(Et=>B.add(Et.key)),{id:Ke.id,icon:Ke.icon,label:Ke.label,description:Ke.description,bytes:wt.reduce((Et,Wt)=>Et+Wt.bytes,0),percent:0}}),Fe=b.filter(Ke=>!B.has(Ke.key));Fe.length>0&&we.push({id:"other",icon:"more_horiz",label:n("dataUsageOther"),description:n("dataUsageOtherDesc"),bytes:Fe.reduce((Ke,wt)=>Ke+wt.bytes,0),percent:0});const Je=b.reduce((Ke,wt)=>Ke+wt.bytes,0);for(const Ke of we)Ke.percent=Je>0?Ke.bytes/Je*100:0;return{rows:we,total:Je,count:b.length}}),Se=E(!1),he=()=>{Se.value=!0},X=()=>{Se.value=!1},L=b=>{if(b<1024)return`${b} B`;const y=["KB","MB","GB"];let B=b/1024,we=0;for(;B>=1024&&we<y.length-1;)B/=1024,we++;return`${B>=10?Math.round(B):B.toFixed(1)} ${y[we]}`},U=b=>b===0?"0%":b<1?"<1%":`${Math.round(b)}%`,se=E(""),fe=async()=>{se.value="";const b=await ae.pickFile();if(b)try{const y=await ut.addInterpreter(b);t.config.interpreter=y.id,await ut.applyInterpreter(y.id)}catch(y){se.value=n("interpreterAddFailed")+((y==null?void 0:y.message)||y)}},_e=ae.available(),Re=E("0.5.12"),ie=E(!1),j=E((F=ui.info)!=null&&F.hasUpdate?"available":"idle"),Y=E(ui.info),de=E(""),D=E(null);let ee=0,le=!1,He=null;_e&&ae.appVersion().then(b=>{Re.value=b}).catch(()=>{});const ce=q(()=>{var y;const b=(((y=Y.value)==null?void 0:y.downloadUrl)||"").match(/^https:\/\/github\.com\/([^/]+)\/([^/]+)/);return b?`https://github.com/${b[1]}/${b[2]}`:"https://github.com/FlyGues2889/Python-You"}),ue=async()=>{try{await ae.openUrl(ce.value)}catch{}},ve=q(()=>{var y;const b=(((y=Y.value)==null?void 0:y.notes)||"").split(`
`);return/^\s*sha256:/i.test(b[0]||"")&&b.shift(),b.join(`
`).trim()}),xe=q(()=>{if(j.value==="checking")return n("updateChecking");if(j.value==="latest")return n("updateLatest");if(j.value==="preparing")return n("updatePreparing");if(j.value==="error")return de.value;const b=Y.value;return b?n("updateAvailable").replace("{version}",b.latestVersion):""}),Pe=q(()=>{var b;return _e?j.value==="checking"?n("updateChecking"):j.value==="latest"?n("updateLatest"):j.value==="downloading"?D.value===null?n("updateDownloadingPlain"):n("updateDownloading").replace("{percent}",String(D.value)):j.value==="preparing"?n("updatePreparing"):(b=Y.value)!=null&&b.hasUpdate?n("updateAvailable").replace("{version}",Y.value.latestVersion):n("updateCurrentVersion").replace("{version}",Re.value):n("updateUnsupported")}),Ue=()=>{He==null||He(),He=null},Ge=()=>{j.value==="downloading"||j.value==="preparing"||(ie.value=!1,Ue())},ct=async()=>{if(!_e){j.value="error",de.value=n("updateUnsupported"),ie.value=!0;return}de.value="",D.value=null,j.value="checking",ie.value=!0,Pn(ki,n("updateChecking"));try{const b=await Ki.check();Y.value=b,ui.info=b,j.value=b.hasUpdate?"available":"latest",Jt(ki,"done")}catch(b){j.value="error",de.value=String((b==null?void 0:b.message)||b||n("updateFailed")),Jt(ki,"failed")}},Tt=async()=>{const b=Y.value;if(!b)return;const y=++ee;le=!1,j.value="downloading",D.value=null,Ue(),Pn(ki,n("statusDownloadingUpdate"));try{if(He=await Ki.onProgress(B=>{if(y!==ee)return;const we=Math.min(100,Math.max(0,Math.round(B)));D.value!==null&&we<D.value||(D.value=we,go(ki,{progress:we}))}),await Ki.download(b.downloadUrl,b.expectedSha256),y!==ee)return;Ue(),Jt(ki,"done"),j.value="preparing",await Ki.replaceAndRestart()}catch(B){if(Ue(),y!==ee)return;if(le){le=!1,D.value=null,j.value="available",Jt(ki,"done");return}Jt(ki,"failed"),j.value="error",de.value=String((B==null?void 0:B.message)||B||n("updateFailed"))}},ne=async()=>{if(j.value==="downloading"){le=!0;try{await Ki.cancelDownload()}catch{}}},te=q(()=>{var b;return j.value==="available"&&!!((b=Y.value)!=null&&b.hasUpdate)});ze(()=>ui.info,b=>{!b||j.value!=="idle"||(Y.value=b,b.hasUpdate&&(j.value="available"))});const V=()=>{te.value?(ie.value=!0,Tt()):ct()};ze(()=>t.updateDialogTrigger,b=>{b&&b>0&&V()}),un(()=>{Ue(),ee++});const A=E(!1),S=()=>{for(const b of Object.keys(localStorage))b.startsWith("python_you_")&&localStorage.removeItem(b);A.value=!1,window.location.reload()};return(b,y)=>(h(),g("div",_E,[s("div",xE,[s("aside",wE,[s("div",kE,[s("span",null,p(l(n)("navSettings")),1)]),s("div",TE,[s("m3e-action-list",EE,[(h(!0),g(ge,null,Ne(a.value,B=>(h(),g("m3e-list-action",{key:B.id,class:De(["settings-nav-item",{"is-active":o.value===B.id}]),onClick:we=>o.value=B.id},[s("span",{slot:"leading",class:De(o.value===B.id?"material-symbols-rounded-fill":"material-symbols-rounded")},p(B.icon),3),s("span",SE,p(B.label),1)],10,IE))),128))])])]),s("m3e-content-pane",PE,[s("div",CE,[Ve(Yr,{title:d.value.label,subtitle:d.value.subtitle},null,8,["title","subtitle"]),o.value==="editor"?(h(),g("div",$E,[s("section",qE,[Ve(tT,{config:e.config,"code-theme":v.value},null,8,["config","code-theme"]),s("h3",RE,p(l(n)("settingsGroupEditor")),1),s("m3e-list",AE,[s("m3e-list-item",null,[y[4]||(y[4]=s("span",{slot:"leading",class:"material-symbols-rounded"},"format_size",-1)),ye(" "+p(l(n)("fontSize"))+": "+p(e.config.fontSize)+"px ",1),s("span",LE,p(l(n)("fontSizeSubtitle")),1),s("div",zE,[s("m3e-slider",OE,[s("m3e-slider-thumb",{value:e.config.fontSize,onInput:M},null,40,DE)])])]),s("m3e-list-item",null,[y[5]||(y[5]=s("span",{slot:"leading",class:"material-symbols-rounded"},"zoom_in",-1)),ye(" "+p(l(n)("enableWheelZoom"))+" ",1),s("span",NE,p(l(n)("enableWheelZoomSubtitle")),1),s("div",ME,[s("m3e-switch",{checked:e.config.enableWheelZoom,onChange:O},null,40,FE)])]),s("m3e-list-item",null,[y[6]||(y[6]=s("span",{slot:"leading",class:"material-symbols-rounded"},"keyboard_tab",-1)),ye(" "+p(l(n)("tabSize"))+" ",1),s("span",WE,p(l(n)("tabSizeSubtitle")),1),s("div",UE,[s("m3e-button-group",BE,[s("m3e-button",{toggle:"",variant:"tonal",shape:"square",size:"small","data-size":"2",selected:e.config.tabSize===2,onChange:k},"2 Spaces",40,jE),s("m3e-button",{toggle:"",variant:"tonal",shape:"square",size:"small","data-size":"4",selected:e.config.tabSize===4,onChange:k},"4 Spaces",40,HE)])])])])]),s("section",GE,[s("h3",VE,p(l(n)("settingsGroupDiagnostics")),1),s("m3e-list",KE,[s("m3e-list-item",null,[y[7]||(y[7]=s("span",{slot:"leading",class:"material-symbols-rounded"},"rule",-1)),ye(" "+p(l(n)("diagnosticsEnabled"))+" ",1),s("span",QE,p(l(n)("diagnosticsEnabledSubtitle")),1),s("div",YE,[s("m3e-switch",{checked:e.config.diagnosticsEnabled!==!1,onChange:be},null,40,JE)])]),s("m3e-list-item",null,[y[8]||(y[8]=s("span",{slot:"leading",class:"material-symbols-rounded"},"tune",-1)),ye(" "+p(l(n)("diagnosticsLevel"))+" ",1),s("span",XE,p(l(n)("diagnosticsLevelSubtitle")),1),s("div",ZE,[s("m3e-select",{class:"theme-select","panel-class":"theme-select-panel",onChange:Ie},[s("m3e-option",{value:"syntax",selected:e.config.diagnosticsLevel!=="full"},p(l(n)("diagnosticsLevelSyntax")),9,e2),s("m3e-option",{value:"full",selected:e.config.diagnosticsLevel==="full"},p(l(n)("diagnosticsLevelFull")),9,t2)],32)])])])]),s("section",n2,[s("h3",i2,p(l(n)("settingsGroupCodeTheme")),1),s("m3e-list",s2,[s("m3e-list-item",null,[y[9]||(y[9]=s("span",{slot:"leading",class:"material-symbols-rounded"},"palette",-1)),ye(" "+p(l(n)("codeTheme"))+" ",1),s("span",o2,p(l(n)("codeThemeSubtitle")),1),s("div",a2,[s("m3e-select",{class:"theme-select","panel-class":"theme-select-panel",onChange:R},[s("m3e-option",{value:"system",selected:e.config.codeTheme==="system"},p(l(n)("followSystemTheme")),9,r2),s("m3e-optgroup",null,[s("span",l2,p(l(n)("themeDark")),1),s("m3e-option",{value:"github-dark",selected:e.config.codeTheme==="github-dark"},"GitHub Dark",8,c2),s("m3e-option",{value:"monokai",selected:e.config.codeTheme==="monokai"},"Monokai",8,u2),s("m3e-option",{value:"one-dark",selected:e.config.codeTheme==="one-dark"},"One Dark",8,d2),s("m3e-option",{value:"vs-code",selected:e.config.codeTheme==="vs-code"},"VS Code",8,p2)]),s("m3e-optgroup",null,[s("span",m2,p(l(n)("themeLight")),1),s("m3e-option",{value:"github-light",selected:e.config.codeTheme==="github-light"},"GitHub Light",8,f2),s("m3e-option",{value:"one-light",selected:e.config.codeTheme==="one-light"},"One Light",8,h2),s("m3e-option",{value:"vs-code-light",selected:e.config.codeTheme==="vs-code-light"},"VS Code Light",8,g2),s("m3e-option",{value:"solarized-light",selected:e.config.codeTheme==="solarized-light"},"Solarized Light",8,v2)])],32)])])])])])):o.value==="application"?(h(),g("div",y2,[s("section",b2,[s("h3",_2,p(l(n)("settingsGroupAppearance")),1),s("m3e-list",x2,[s("m3e-list-item",null,[y[10]||(y[10]=s("span",{slot:"leading",class:"material-symbols-rounded"},"contrast",-1)),ye(" "+p(l(n)("themeMode"))+" ",1),s("span",w2,p(l(n)("themeModeSubtitle")),1),s("div",k2,[s("m3e-button-group",T2,[s("m3e-button",{toggle:"",variant:"tonal",shape:"square",size:"small","data-mode":"system",selected:e.config.themeMode==="system",onChange:m},p(l(n)("themeSystem")),41,E2),s("m3e-button",{toggle:"",variant:"tonal",shape:"square",size:"small","data-mode":"light",selected:e.config.themeMode==="light",onChange:m},p(l(n)("themeLight")),41,I2),s("m3e-button",{toggle:"",variant:"tonal",shape:"square",size:"small","data-mode":"dark",selected:e.config.themeMode==="dark",onChange:m},p(l(n)("themeDark")),41,S2)])])]),s("m3e-list-item",null,[y[11]||(y[11]=s("span",{slot:"leading",class:"material-symbols-rounded"},"tonality",-1)),ye(" "+p(l(n)("contrastLevel"))+" ",1),s("span",P2,p(l(n)("contrastLevelSubtitle")),1),s("div",C2,[s("m3e-button-group",$2,[s("m3e-button",{toggle:"",variant:"tonal",shape:"square",size:"small","data-contrast":"low",selected:(e.config.contrastLevel||"low")==="low",onChange:_},p(l(n)("contrastLow")),41,q2),s("m3e-button",{toggle:"",variant:"tonal",shape:"square",size:"small","data-contrast":"medium",selected:e.config.contrastLevel==="medium",onChange:_},p(l(n)("contrastMedium")),41,R2),s("m3e-button",{toggle:"",variant:"tonal",shape:"square",size:"small","data-contrast":"high",selected:e.config.contrastLevel==="high",onChange:_},p(l(n)("contrastHigh")),41,A2)])])])])]),l(_e)?(h(),g("section",L2,[s("h3",z2,p(l(n)("settingsGroupDetachedWindow")),1),s("m3e-list",O2,[s("m3e-list-item",null,[y[12]||(y[12]=s("span",{slot:"leading",class:"material-symbols-rounded"},"open_in_new",-1)),ye(" "+p(l(n)("detachedKeepLayout"))+" ",1),s("span",D2,p(l(n)("detachedKeepLayoutSubtitle")),1),s("div",N2,[s("m3e-switch",{checked:!!e.config.detachedKeepLayout,onChange:K},null,40,M2)])])])])):H("",!0)])):o.value==="runtime"?(h(),g("div",F2,[s("section",W2,[s("h3",U2,p(l(n)("settingsGroupInterpreter")),1),s("m3e-list",B2,[s("m3e-list-item",null,[y[14]||(y[14]=s("span",{slot:"leading",class:"material-symbols-rounded"},"terminal",-1)),ye(" "+p(l(n)("interpreter"))+" ",1),s("span",j2,[ye(p(se.value||(l(_e)?l(n)("interpreterSubtitle"):l(n)("interpreterWebOnly")))+" ",1),se.value?H("",!0):(h(),g(ge,{key:0},[ye(" · "+p(l(n)("interpreterCurrent"))+p(W.value),1)],64))]),s("div",H2,[l(_e)?(h(),g(ge,{key:0},[s("m3e-select",{class:"theme-select interpreter-select",onChange:J},[s("m3e-option",{value:"auto",selected:!e.config.interpreter||e.config.interpreter==="auto"},p(l(n)("interpreterAuto")),9,G2),s("m3e-option",{value:"pyodide",selected:e.config.interpreter==="pyodide"},p(l(n)("interpreterPyodide")),9,V2),s("m3e-optgroup",null,[s("span",K2,p(l(n)("interpreterLocal")),1),(h(!0),g(ge,null,Ne(l(ut).versions.value,B=>(h(),g("m3e-option",{key:B.id,value:B.id,selected:e.config.interpreter===B.id},[s("span",Y2,[s("span",null,p(B.label),1),B.path?(h(),g("span",J2,p(B.path),1)):H("",!0)])],8,Q2))),128))])],32),s("m3e-icon-button",{width:"narrow",title:l(n)("interpreterAdd"),onClick:fe},[...y[13]||(y[13]=[s("span",{class:"material-symbols-rounded"},"add",-1)])],8,X2)],64)):(h(),g("span",Z2,p(l(n)("interpreterWasmFixed")),1))])])])]),s("section",e3,[s("h3",t3,p(l(n)("settingsGroupRuntime")),1),s("m3e-list",n3,[s("m3e-list-item",null,[y[15]||(y[15]=s("span",{slot:"leading",class:"material-symbols-rounded"},"play_circle",-1)),ye(" "+p(l(n)("demoMode"))+" ",1),s("span",i3,p(l(n)("demoModeSubtitle")),1),s("div",s3,[s("m3e-switch",{checked:e.config.demoMode,onChange:C},null,40,o3)])])])])])):o.value==="plugins"?(h(),g("div",a3,[Ve(bE,{config:e.config},null,8,["config"])])):o.value==="about"?(h(),g("div",r3,[s("section",l3,[s("h3",c3,p(l(n)("settingsGroupAppInfo")),1),s("m3e-list",u3,[s("m3e-list-item",null,[y[16]||(y[16]=s("span",{slot:"leading",class:"material-symbols-rounded"},"info",-1)),ye(" "+p(l(n)("aboutApp"))+" ",1),s("span",d3,p(l(n)("aboutAppDesc")),1),s("div",p3," v"+p(Re.value),1)])])]),l(_e)?(h(),g("section",m3,[s("h3",f3,p(l(n)("settingsGroupUpdate")),1),s("m3e-list",h3,[s("m3e-list-item",null,[y[17]||(y[17]=s("span",{slot:"leading",class:"material-symbols-rounded"},"system_update_alt",-1)),ye(" "+p(l(n)("checkUpdate"))+" ",1),s("span",g3,p(Pe.value),1),s("div",v3,[s("m3e-button",{variant:te.value?"filled":"outlined",size:"small",disabled:j.value==="checking"||j.value==="downloading"||j.value==="preparing",onClick:V},[s("span",b3,p(te.value?"system_update_alt":"refresh"),1),ye(" "+p(te.value?l(n)("updateNow"):l(n)("checkUpdate")),1)],8,y3)])]),s("m3e-list-item",null,[y[18]||(y[18]=s("span",{slot:"leading",class:"material-symbols-rounded"},"update_disabled",-1)),ye(" "+p(l(n)("disableUpdateCheck"))+" ",1),s("span",_3,p(l(n)("disableUpdateCheckSubtitle")),1),s("div",x3,[s("m3e-switch",{checked:!!e.config.disableUpdateCheck,onChange:N},null,40,w3)])])])])):H("",!0)])):(h(),g("div",k3,[s("section",T3,[s("h3",E3,p(l(n)("settingsGroupDataUsage")),1),s("m3e-list",I3,[s("m3e-expandable-list-item",{class:"data-usage-accordion",open:Se.value,onOpening:he,onClosing:X},[y[19]||(y[19]=s("span",{slot:"leading",class:"material-symbols-rounded"},"storage",-1)),s("span",P3,p(L(qe.value.total)),1),ye(" "+p(l(n)("dataUsageTotal"))+" ",1),s("span",C3,p(l(n)("dataUsageTotalDesc").replace("{count}",String(qe.value.count))),1),s("div",$3,[(h(!0),g(ge,null,Ne(qe.value.rows,B=>(h(),g("div",{key:B.id,class:"data-usage-row"},[s("div",q3,[s("span",R3,p(B.icon),1),s("span",A3,p(B.label),1),s("span",L3,p(L(B.bytes))+" · "+p(U(B.percent)),1)]),s("m3e-linear-progress-indicator",{class:"data-usage-bar",value:B.percent,"aria-hidden":"true"},null,8,z3)]))),128))])],40,S3)])]),s("section",O3,[s("h3",D3,p(l(n)("settingsGroupLocalData")),1),s("m3e-list",N3,[s("m3e-list-item",null,[y[21]||(y[21]=s("span",{slot:"leading",class:"material-symbols-rounded"},"delete_forever",-1)),ye(" "+p(l(n)("clearData"))+" ",1),s("span",M3,p(l(n)("clearDataSubtitle")),1),s("div",F3,[s("m3e-button",{variant:"outlined",size:"small",onClick:y[0]||(y[0]=B=>A.value=!0)},[y[20]||(y[20]=s("span",{slot:"icon",class:"material-symbols-rounded"},"delete",-1)),ye(" "+p(l(n)("clearData")),1)])])])])])]))])])]),s("m3e-dialog",{open:A.value,onCancel:y[2]||(y[2]=B=>A.value=!1),onClosed:y[3]||(y[3]=B=>A.value=!1)},[s("span",U3,[y[22]||(y[22]=s("span",{class:"material-symbols-rounded settings-dialog-icon is-danger"},"delete_forever",-1)),s("span",B3,p(l(n)("clearDataConfirmTitle")),1)]),s("p",j3,p(l(n)("clearDataConfirmMsg")),1),s("div",H3,[s("m3e-button",{variant:"text",size:"small",onClick:y[1]||(y[1]=B=>A.value=!1)},p(l(n)("cancel")),1),s("m3e-button",{class:"settings-danger-btn",variant:"filled",size:"small",onClick:S},p(l(n)("clearDataConfirm")),1)])],40,W3),s("m3e-dialog",{class:"update-dialog",open:ie.value,"aria-label":l(n)("checkUpdate"),onCancel:Ge,onClosed:Ge},[s("div",V3,[s("div",K3,[s("h2",Q3,p(l(n)("checkUpdate")),1),s("p",Y3,p(xe.value),1),s("div",J3,[j.value==="downloading"?(h(),g("div",X3,[s("span",Z3,p(Pe.value),1),D.value!==null?(h(),g("m3e-linear-progress-indicator",{key:0,class:"update-progress-bar",value:D.value},null,8,eI)):(h(),g("m3e-linear-progress-indicator",tI))])):H("",!0),s("m3e-list",nI,[s("m3e-list-action",{onClick:ue},[y[23]||(y[23]=s("span",{slot:"leading",class:"material-symbols-rounded"},"code",-1)),ye(" "+p(l(n)("updateRepoLabel"))+" ",1),s("span",iI,p(ce.value),1),y[24]||(y[24]=s("span",{slot:"trailing",class:"material-symbols-rounded"},"open_in_new",-1))])])])]),s("div",sI,[s("div",oI,p(l(n)("updateReleaseNotes")),1),ve.value?(h(),g("pre",aI,p(ve.value),1)):(h(),ot(qn,{key:1,icon:"notes",text:l(n)("updateNoNotes")},null,8,["text"]))])]),s("div",rI,[j.value==="downloading"?(h(),g("m3e-button",{key:0,variant:"text",size:"small",onClick:ne},p(l(n)("updateCancelDownload")),1)):j.value==="preparing"?(h(),g("m3e-button",lI,p(l(n)("updatePreparing")),1)):te.value?(h(),g(ge,{key:2},[s("m3e-button",{variant:"text",size:"small",onClick:Ge},p(l(n)("updateLater")),1),s("m3e-button",{variant:"filled",size:"small",onClick:Tt},p(l(n)("updateNow")),1)],64)):(h(),g("m3e-button",{key:3,variant:"filled",size:"small",onClick:Ge},p(l(n)("updateConfirm")),1))])],40,G3)]))}}),uI=mt(cI,[["__scopeId","data-v-ce15890a"]]),dI={class:"plugin-panel-container"},pI=["innerHTML"],mI=ft({__name:"PluginPanel",props:{pluginId:{},panelId:{},title:{},icon:{}},setup(e){const t=e,{t:n}=Ct(),i=q(()=>nh(t.pluginId,t.panelId)||"");return(o,a)=>(h(),g("m3e-content-pane",dI,[Ve(Yr,{title:e.title,subtitle:l(n)("pluginPanelSubtitle")},null,8,["title","subtitle"]),s("div",{class:"plugin-panel-content",innerHTML:i.value},null,8,pI)]))}}),fI=mt(mI,[["__scopeId","data-v-b294b8a2"]]),hI={class:"status-left"},gI=["title"],vI={class:"status-text"},yI=["title","aria-expanded"],bI={key:0,class:"status-spinner"},_I={key:1,class:"material-symbols-rounded status-icon"},xI={class:"status-text"},wI=["title"],kI={class:"status-text"},TI=["title"],EI={class:"status-text"},II=["title","onClick"],SI={key:0,class:"material-symbols-rounded status-icon"},PI={key:1,class:"status-text"},CI={class:"status-right"},$I=["title"],qI=["title","onClick"],RI={key:0,class:"material-symbols-rounded status-icon"},AI={key:1,class:"status-text"},LI=["title"],zI={class:"status-text status-engine"},OI=["title"],DI={class:"status-text"},NI=["title","aria-expanded"],MI={class:"status-icon-wrap"},FI={key:0,class:"status-badge"},WI=["aria-label"],UI={class:"status-panel-header"},BI={class:"status-panel-title"},jI={class:"status-panel-body"},HI={class:"task-main"},GI={class:"task-line"},VI={class:"task-label"},KI={class:"task-status"},QI=["value"],YI=["aria-label"],JI={class:"status-panel-header"},XI={class:"status-panel-title"},ZI=["disabled","title","aria-label"],eS={class:"status-panel-body"},tS=["disabled","title","onClick"],nS={class:"notify-content"},iS={class:"notify-text"},sS={class:"notify-time"},oS={key:0,class:"notify-action"},aS={class:"status-toast-text"},rS=ft({__name:"StatusBar",props:{engineLabel:{},hasUpdate:{type:Boolean},cursorLine:{},cursorCol:{},showCursor:{type:Boolean},pluginItems:{}},emits:["open-interpreter","navigate-to-update","open-command-palette","plugin-item-click"],setup(e,{emit:t}){const n=e,i=t,{t:o,tf:a}=Ct(),d=E(null),u=E(null),m=q(()=>jn.value.filter(he=>he.status==="running")),_=q(()=>m.value[0]??null),k=q(()=>(n.pluginItems||[]).filter(he=>he.alignment==="left")),R=q(()=>(n.pluginItems||[]).filter(he=>he.alignment!=="left")),M=q(()=>a("diagnosticsErrorsHint",{count:Ii.value.errors})),v=q(()=>a("diagnosticsWarningsHint",{count:Ii.value.warnings})),W=q(()=>{const he=_.value;if(!he)return o("statusIdle");const X=typeof he.progress=="number"?` ${he.progress}%`:"",L=m.value.length>1?` +${m.value.length-1}`:"";return`${he.label}${X}${L}`}),J=q(()=>o("cursorPositionText").replace("{line}",String(n.cursorLine)).replace("{col}",String(n.cursorCol))),re=he=>he.status==="running"?o("backendTaskRunning"):he.status==="done"?o("backendTaskDone"):o("backendTaskFailed"),O=he=>{if(u.value===he){u.value=null;return}u.value=he,he==="notifications"&&Kl()},C=()=>{u.value=null};ze(Qi,()=>{u.value==="notifications"&&Kl()});const N=he=>{he.action&&(Yl(he),C())},K=he=>{Yl(he),Vl()},be=he=>new Date(he).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"}),Ie=he=>{var X;u.value&&((X=d.value)!=null&&X.contains(he.target)||C())},qe=he=>{he.key==="Escape"&&C()};let Se=null;return Zt(()=>{document.addEventListener("mousedown",Ie,!0),document.addEventListener("keydown",qe),Se=setInterval(()=>hm(12e3),4e3)}),un(()=>{document.removeEventListener("mousedown",Ie,!0),document.removeEventListener("keydown",qe),Se!==null&&clearInterval(Se)}),(he,X)=>(h(),g("footer",{ref_key:"rootEl",ref:d,class:"status-bar"},[s("div",hI,[s("button",{class:"status-item status-command",title:l(o)("commandPaletteTitle"),onClick:X[0]||(X[0]=L=>i("open-command-palette"))},[X[10]||(X[10]=s("span",{class:"material-symbols-rounded status-icon"},"keyboard_command_key",-1)),s("span",vI,p(l(o)("commandPaletteTitle")),1)],8,gI),s("button",{class:De(["status-item status-task",{"is-active":u.value==="tasks"}]),title:m.value.length>0?W.value:l(o)("backendTasksTitle"),"aria-expanded":u.value==="tasks",onClick:X[1]||(X[1]=L=>O("tasks"))},[m.value.length>0?(h(),g("m3e-loading-indicator",bI)):(h(),g("span",_I,"sync")),s("span",xI,p(W.value),1)],10,yI),s("button",{class:De(["status-item status-problems status-problems-errors",{"is-zero":l(Ii).errors===0}]),title:M.value,onClick:X[2]||(X[2]=L=>l($l)())},[X[11]||(X[11]=s("span",{class:"material-symbols-rounded status-icon"},"error",-1)),s("span",kI,p(l(Ii).errors),1)],10,wI),s("button",{class:De(["status-item status-problems status-problems-warnings",{"is-zero":l(Ii).warnings===0}]),title:v.value,onClick:X[3]||(X[3]=L=>l($l)())},[X[12]||(X[12]=s("span",{class:"material-symbols-rounded status-icon"},"warning",-1)),s("span",EI,p(l(Ii).warnings),1)],10,TI),(h(!0),g(ge,null,Ne(k.value,L=>(h(),g("button",{key:L.id,class:"status-item",title:L.tooltip||L.text,onClick:U=>i("plugin-item-click",L.id)},[L.icon?(h(),g("span",SI,p(L.icon),1)):H("",!0),L.text?(h(),g("span",PI,p(L.text),1)):H("",!0)],8,II))),128))]),s("div",CI,[e.showCursor?(h(),g("span",{key:0,class:"status-item status-cursor",title:J.value},p(J.value),9,$I)):H("",!0),(h(!0),g(ge,null,Ne(R.value,L=>(h(),g("button",{key:L.id,class:"status-item",title:L.tooltip||L.text,onClick:U=>i("plugin-item-click",L.id)},[L.icon?(h(),g("span",RI,p(L.icon),1)):H("",!0),L.text?(h(),g("span",AI,p(L.text),1)):H("",!0)],8,qI))),128)),s("button",{class:"status-item",title:l(o)("interpreterSubtitle"),onClick:X[4]||(X[4]=L=>i("open-interpreter"))},[X[13]||(X[13]=s("span",{class:"material-symbols-rounded status-icon"},"terminal",-1)),s("span",zI,p(e.engineLabel||l(o)("engineLabelDefault")),1),X[14]||(X[14]=s("span",{class:"material-symbols-rounded status-caret"},"keyboard_arrow_up",-1))],8,LI),e.hasUpdate?(h(),g("button",{key:1,class:"status-item is-update",title:l(o)("updateAvailableShort"),onClick:X[5]||(X[5]=L=>i("navigate-to-update"))},[X[15]||(X[15]=s("span",{class:"material-symbols-rounded status-icon"},"install_desktop",-1)),s("span",DI,p(l(o)("updateAvailableShort")),1)],8,OI)):H("",!0),s("button",{class:De(["status-item status-bell",{"is-active":u.value==="notifications"}]),title:l(o)("notificationSectionTitle"),"aria-expanded":u.value==="notifications",onClick:X[6]||(X[6]=L=>O("notifications"))},[s("span",MI,[X[16]||(X[16]=s("span",{class:"material-symbols-rounded status-icon"},"notifications",-1)),l(Qi)>0?(h(),g("span",FI,p(l(Qi)>99?"99+":l(Qi)),1)):H("",!0)])],10,NI)]),Ve(es,{name:"panel-pop"},{default:Cn(()=>[u.value==="tasks"?(h(),g("section",{key:0,class:"status-panel status-panel-left",role:"region","aria-label":l(o)("backendTasksTitle")},[s("m3e-list-item",UI,[X[17]||(X[17]=s("span",{slot:"leading",class:"material-symbols-rounded"},"sync",-1)),s("span",BI,p(l(o)("backendTasksTitle")),1)]),X[18]||(X[18]=s("m3e-divider",null,null,-1)),s("div",jI,[l(jn).length===0?(h(),ot(qn,{key:0,icon:"task_alt",text:l(o)("backendTasksEmpty")},null,8,["text"])):H("",!0),(h(!0),g(ge,null,Ne(l(jn),L=>(h(),g("div",{key:`task-${L.id}`,class:"task-row"},[s("span",{class:De(["task-dot",`is-${L.status}`])},null,2),s("div",HI,[s("div",GI,[s("span",VI,p(L.label),1),s("span",KI,p(L.status==="running"&&typeof L.progress=="number"?`${L.progress}%`:re(L)),1)]),L.status==="running"&&typeof L.progress=="number"?(h(),g("m3e-linear-progress-indicator",{key:0,class:"task-progress",value:L.progress},null,8,QI)):H("",!0)])]))),128))])],8,WI)):H("",!0)]),_:1}),Ve(es,{name:"panel-pop"},{default:Cn(()=>[u.value==="notifications"?(h(),g("section",{key:0,class:"status-panel status-panel-right",role:"region","aria-label":l(o)("notificationSectionTitle")},[s("m3e-list-item",JI,[X[20]||(X[20]=s("span",{slot:"leading",class:"material-symbols-rounded"},"notifications",-1)),s("span",XI,p(l(o)("notificationSectionTitle")),1),s("button",{slot:"trailing",class:"panel-clear-btn",disabled:l(ri).length===0,title:l(o)("clearNotifications"),"aria-label":l(o)("clearNotifications"),onClick:X[7]||(X[7]=(...L)=>l(Ql)&&l(Ql)(...L))},[...X[19]||(X[19]=[s("span",{class:"material-symbols-rounded"},"delete_sweep",-1)])],8,ZI)]),X[22]||(X[22]=s("m3e-divider",null,null,-1)),s("div",eS,[l(ri).length===0?(h(),ot(qn,{key:0,icon:"notifications_off",text:l(o)("notificationsEmpty")},null,8,["text"])):H("",!0),(h(!0),g(ge,null,Ne(l(ri).slice(0,20),L=>(h(),g("button",{key:`notif-${L.id}`,class:De(["notify-row",{"has-action":L.action}]),disabled:!L.action,title:L.message,onClick:U=>N(L)},[X[21]||(X[21]=s("span",{class:"material-symbols-rounded notify-icon"},"notifications",-1)),s("span",nS,[s("span",iS,p(L.message),1),s("span",sS,p(be(L.timestamp)),1)]),L.action?(h(),g("span",oS,p(L.action),1)):H("",!0)],10,tS))),128))])],8,YI)):H("",!0)]),_:1}),Ve(es,{name:"toast-fade"},{default:Cn(()=>[l(oi)?(h(),g("div",{key:0,class:"status-toast",role:"status",onClick:X[9]||(X[9]=L=>l(Vl)())},[s("span",aS,p(l(oi).message),1),l(oi).action?(h(),g("button",{key:0,class:"status-toast-action",onClick:X[8]||(X[8]=rt(L=>K(l(oi)),["stop"]))},p(l(oi).action),1)):H("",!0)])):H("",!0)]),_:1})],512))}}),lS=mt(rS,[["__scopeId","data-v-f13fd23b"]]),cS=["open","inert"],uS={slot:"header",class:"palette-title"},dS={class:"palette-body"},pS={class:"palette-search"},mS=["placeholder"],fS={class:"palette-list-inner"},hS=["data-palette-index","onMouseenter","onClick"],gS={slot:"leading",class:"material-symbols-rounded palette-item-icon"},vS={class:"palette-item-title"},yS={slot:"supporting-text",class:"palette-item-sub"},bS={slot:"trailing",class:"palette-item-trailing"},_S={variant:"outlined",class:"palette-item-group"},xS={key:0,variant:"outlined",class:"palette-item-key"},wS={class:"palette-footer"},kS=ft({__name:"CommandPalette",props:{open:{type:Boolean},commands:{}},emits:["close"],setup(e,{emit:t}){const n=e,i=t,{t:o}=Ct(),a=E(""),d=E(0),u=E(null),m=E(null),_=q(()=>{const W=a.value.trim().toLowerCase();return W?n.commands.filter(re=>re.title.toLowerCase().includes(W)||re.group.toLowerCase().includes(W)||(re.subtitle||"").toLowerCase().includes(W)):n.commands});ze(()=>n.open,async W=>{W&&(a.value="",d.value=0,await it(),requestAnimationFrame(()=>requestAnimationFrame(()=>{var J;return(J=u.value)==null?void 0:J.focus()})))}),ze(_,()=>{d.value>=_.value.length&&(d.value=Math.max(0,_.value.length-1))});const k=()=>{it(()=>{var J;const W=(J=m.value)==null?void 0:J.querySelector(`[data-palette-index="${d.value}"]`);W==null||W.scrollIntoView({block:"nearest"})})},R=W=>{_.value.length!==0&&(d.value=(d.value+W+_.value.length)%_.value.length,k())},M=W=>{W&&(i("close"),W.run())},v=W=>{W.key==="ArrowDown"?(W.preventDefault(),R(1)):W.key==="ArrowUp"?(W.preventDefault(),R(-1)):W.key==="Enter"?(W.preventDefault(),M(_.value[d.value])):W.key==="Escape"&&(W.preventDefault(),i("close"))};return(W,J)=>(h(),ot(Rs,{to:"body"},[s("m3e-bottom-sheet",{class:"palette-sheet",open:e.open,inert:!e.open,modal:"",hideable:"",detents:"fit full",detent:"0",onClosed:J[1]||(J[1]=re=>i("close"))},[s("span",uS,p(l(o)("commandPaletteTitle")),1),s("div",dS,[s("div",pS,[J[2]||(J[2]=s("span",{class:"material-symbols-rounded palette-search-icon"},"search",-1)),Lt(s("input",{ref_key:"inputRef",ref:u,"onUpdate:modelValue":J[0]||(J[0]=re=>a.value=re),class:"palette-input",placeholder:l(o)("commandPalettePlaceholder"),onKeydown:v},null,40,mS),[[xn,a.value]]),J[3]||(J[3]=s("kbd",{class:"palette-kbd"},"Esc",-1))]),s("div",{ref_key:"listRef",ref:m,class:"palette-list"},[s("m3e-list",fS,[(h(!0),g(ge,null,Ne(_.value,(re,O)=>(h(),g("m3e-list-item-button",{key:re.id,class:De(["palette-item",{"is-selected":O===d.value}]),"data-palette-index":O,onMouseenter:C=>d.value=O,onClick:C=>M(re)},[s("span",gS,p(re.icon||"chevron_right"),1),s("span",vS,p(re.title),1),s("span",yS,p(re.subtitle||re.group),1),s("span",bS,[s("m3e-chip",_S,p(re.group),1),re.keybinding?(h(),g("m3e-chip",xS,p(re.keybinding),1)):H("",!0)])],42,hS))),128))]),_.value.length===0?(h(),ot(qn,{key:0,icon:"search_off",text:l(o)("commandPaletteEmpty")},null,8,["text"])):H("",!0)],512),s("footer",wS,[s("span",null,[J[4]||(J[4]=s("kbd",{class:"palette-kbd"},"↑",-1)),J[5]||(J[5]=s("kbd",{class:"palette-kbd"},"↓",-1)),ye(" "+p(l(o)("commandPaletteNavigate")),1)]),s("span",null,[J[6]||(J[6]=s("kbd",{class:"palette-kbd"},"Enter",-1)),ye(" "+p(l(o)("commandPaletteRun")),1)])])])],40,cS)]))}}),TS=mt(kS,[["__scopeId","data-v-8390c78a"]]);function ES(e,t){const n=t.toLowerCase().split("+").map(d=>d.trim()).filter(Boolean);if(n.length===0)return!1;const i=n[n.length-1],o=new Set(n.slice(0,-1).map(d=>d==="control"?"ctrl":d==="cmd"||d==="command"?"meta":d));if(e.ctrlKey!==o.has("ctrl")||e.altKey!==o.has("alt")||e.shiftKey!==o.has("shift")||e.metaKey!==o.has("meta"))return!1;const a=e.key.toLowerCase();return i==="space"?e.code==="Space":i==="escape"||i==="esc"?a==="escape":i==="enter"||i==="return"?a==="enter":i==="tab"?a==="tab":(i.startsWith("f")&&/^f\d{1,2}$/.test(i),a===i)}const IS={key:0,class:"m3-loading-modal-overlay",role:"dialog","aria-modal":"true"},SS={class:"m3-loading-content"},PS={key:0,class:"m3-loading-status"},CS=ft({__name:"loadingModal",props:{show:{type:Boolean},status:{}},setup(e){return(t,n)=>(h(),ot(es,{name:"fade"},{default:Cn(()=>[e.show?(h(),g("div",IS,[s("div",SS,[n[0]||(n[0]=s("m3e-loading-indicator",{variant:"contained"},null,-1)),e.status?(h(),g("p",PS,p(e.status),1)):H("",!0)])])):H("",!0)]),_:1}))}}),$S=mt(CS,[["__scopeId","data-v-cba976b5"]]);async function Rc(){if(ae.available())try{await ae.windowMinimize();return}catch(e){console.error("Tauri minimize error:",e)}console.log("Window minimize triggered (Web fallback)")}async function qS(){if(ae.available())try{await ae.windowToggleMaximize();return}catch(e){console.error("Tauri maximize error:",e)}document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.documentElement.requestFullscreen().catch(()=>{})}async function ed(){if(typeof document<"u"&&document.fullscreenElement)return!0;if(!ae.available())return!1;try{return await ae.windowIsMaximized()}catch(e){return console.error("Tauri isMaximized error:",e),!1}}async function RS(e){const t=()=>{ed().then(e)};if(ae.available())try{return await ae.onWindowResized(t)}catch(i){console.error("Tauri window resize listener error:",i)}const n=()=>t();return window.addEventListener("resize",n),document.addEventListener("fullscreenchange",n),()=>{window.removeEventListener("resize",n),document.removeEventListener("fullscreenchange",n)}}async function Ac(){if(ae.available())try{await ae.windowClose();return}catch(e){console.error("Tauri close error:",e)}console.log("Window close triggered (Web fallback)")}const AS=["disabled"],LS={class:"ctx-item"},zS={for:"tabSplitMenu"},OS={key:2},DS=["onClick"],NS={slot:"icon",class:"material-symbols-rounded"},MS={id:"tabSplitMenu",class:"context-menu context-submenu"},FS=ft({__name:"ContextMenu",props:{visible:{type:Boolean},x:{},y:{},type:{},targetItem:{},tabTarget:{},tabGroupId:{},formatDisabled:{type:Boolean},pluginItems:{},webMode:{type:Boolean}},emits:["close","copy","cut","paste","find","replace","format","command-palette","new-file","new-folder","rename","reveal-in-explorer","delete","run","tab-save","tab-close","tab-detach","tab-split","group-detach","group-split","group-close","plugin-action"],setup(e,{emit:t}){const n=e,i=t,{t:o}=Ct(),a=E(null),d=E(null),u=E({left:0,top:0}),m=async()=>{u.value={left:n.x,top:n.y},await it();const M=a.value;M!=null&&M.show&&d.value&&await M.show(d.value)};ze(()=>n.visible,M=>{M&&m()},{immediate:!0});const _=M=>{M.newState==="closed"&&i("close")},k=M=>{M==="copy"?i("copy"):M==="cut"?i("cut"):M==="paste"?i("paste"):M==="find"?i("find"):M==="replace"?i("replace"):M==="format"?i("format"):M==="command-palette"?i("command-palette"):M==="new-file"?i("new-file"):M==="new-folder"?i("new-folder"):M==="tab-save"?i("tab-save"):M==="tab-close"?i("tab-close"):M==="tab-detach"?i("tab-detach"):M==="tab-split-horizontal"?i("tab-split","horizontal"):M==="tab-split-vertical"?i("tab-split","vertical"):M==="group-detach"?i("group-detach"):M==="group-split-horizontal"?i("group-split","horizontal"):M==="group-split-vertical"?i("group-split","vertical"):M==="group-close"?i("group-close"):M==="rename"&&n.targetItem?i("rename",n.targetItem):M==="reveal-in-explorer"&&n.targetItem?i("reveal-in-explorer",n.targetItem):M==="delete"&&n.targetItem?i("delete",n.targetItem):M==="run"&&n.targetItem&&i("run",n.targetItem),i("close")},R=M=>{i("plugin-action",M),i("close")};return(M,v)=>(h(),ot(Rs,{to:"body"},[e.visible?(h(),g("div",{key:0,ref_key:"anchorRef",ref:d,class:"context-menu-anchor",style:Ft({left:u.value.left+"px",top:u.value.top+"px"})},null,4)):H("",!0),s("m3e-menu",{ref_key:"menuRef",ref:a,class:"context-menu","position-x":"after","position-y":"below",onToggle:_},[e.type==="terminal"?(h(),g("m3e-menu-item",{key:0,class:"ctx-item",onClick:v[0]||(v[0]=W=>k("copy"))},[v[28]||(v[28]=s("span",{slot:"icon",class:"material-symbols-rounded"},"content_copy",-1)),s("span",null,p(l(o)("copyTerminalInfo")),1)])):e.type==="tutorial"?(h(),g("m3e-menu-item",{key:1,class:"ctx-item",onClick:v[1]||(v[1]=W=>k("copy"))},[v[29]||(v[29]=s("span",{slot:"icon",class:"material-symbols-rounded"},"content_copy",-1)),s("span",null,p(l(o)("copy")),1)])):e.type==="editor"?(h(),g(ge,{key:2},[s("m3e-menu-item",{class:"ctx-item",disabled:e.formatDisabled,onClick:v[2]||(v[2]=W=>k("format"))},[v[30]||(v[30]=s("span",{slot:"icon",class:"material-symbols-rounded"},"bolt_boost",-1)),s("span",null,p(l(o)("formatDoc")),1)],8,AS),v[37]||(v[37]=s("m3e-divider",null,null,-1)),s("m3e-menu-item",{class:"ctx-item",onClick:v[3]||(v[3]=W=>k("cut"))},[v[31]||(v[31]=s("span",{slot:"icon",class:"material-symbols-rounded"},"content_cut",-1)),s("span",null,p(l(o)("cut")),1)]),s("m3e-menu-item",{class:"ctx-item",onClick:v[4]||(v[4]=W=>k("copy"))},[v[32]||(v[32]=s("span",{slot:"icon",class:"material-symbols-rounded"},"content_copy",-1)),s("span",null,p(l(o)("copy")),1)]),s("m3e-menu-item",{class:"ctx-item",onClick:v[5]||(v[5]=W=>k("paste"))},[v[33]||(v[33]=s("span",{slot:"icon",class:"material-symbols-rounded"},"content_paste",-1)),s("span",null,p(l(o)("paste")),1)]),v[38]||(v[38]=s("m3e-divider",null,null,-1)),s("m3e-menu-item",{class:"ctx-item",onClick:v[6]||(v[6]=W=>k("find"))},[v[34]||(v[34]=s("span",{slot:"icon",class:"material-symbols-rounded"},"search",-1)),s("span",null,p(l(o)("find")),1)]),s("m3e-menu-item",{class:"ctx-item",onClick:v[7]||(v[7]=W=>k("replace"))},[v[35]||(v[35]=s("span",{slot:"icon",class:"material-symbols-rounded"},"find_replace",-1)),s("span",null,p(l(o)("replace")),1)]),v[39]||(v[39]=s("m3e-divider",null,null,-1)),s("m3e-menu-item",{class:"ctx-item",onClick:v[8]||(v[8]=W=>k("command-palette"))},[v[36]||(v[36]=s("span",{slot:"icon",class:"material-symbols-rounded"},"keyboard_command_key",-1)),s("span",null,p(l(o)("commandPaletteTitle")),1)])],64)):e.type==="tabbar"&&e.tabGroupId?(h(),g(ge,{key:3},[e.webMode?H("",!0):(h(),g(ge,{key:0},[s("m3e-menu-item",{class:"ctx-item",onClick:v[9]||(v[9]=W=>k("group-detach"))},[v[40]||(v[40]=s("span",{slot:"icon",class:"material-symbols-rounded"},"open_in_new",-1)),s("span",null,p(l(o)("detachGroup")),1)]),v[41]||(v[41]=s("m3e-divider",null,null,-1))],64)),s("m3e-menu-item",{class:"ctx-item",onClick:v[10]||(v[10]=W=>k("group-split-horizontal"))},[v[42]||(v[42]=s("span",{slot:"icon",class:"material-symbols-rounded"},"splitscreen_right",-1)),s("span",null,p(l(o)("splitEditorRight")),1)]),s("m3e-menu-item",{class:"ctx-item",onClick:v[11]||(v[11]=W=>k("group-split-vertical"))},[v[43]||(v[43]=s("span",{slot:"icon",class:"material-symbols-rounded"},"splitscreen_bottom",-1)),s("span",null,p(l(o)("splitEditorDown")),1)]),v[45]||(v[45]=s("m3e-divider",null,null,-1)),s("m3e-menu-item",{class:"ctx-item",onClick:v[12]||(v[12]=W=>k("group-close"))},[v[44]||(v[44]=s("span",{slot:"icon",class:"material-symbols-rounded"},"close",-1)),s("span",null,p(l(o)("closeEditorGroup")),1)])],64)):e.type==="tab"&&e.tabTarget?(h(),g(ge,{key:4},[e.tabTarget.isDirty?(h(),g("m3e-menu-item",{key:0,class:"ctx-item",onClick:v[13]||(v[13]=W=>k("tab-save"))},[v[46]||(v[46]=s("span",{slot:"icon",class:"material-symbols-rounded"},"save",-1)),s("span",null,p(l(o)("save")),1)])):H("",!0),s("m3e-menu-item",{class:"ctx-item",onClick:v[14]||(v[14]=W=>k("tab-close"))},[v[47]||(v[47]=s("span",{slot:"icon",class:"material-symbols-rounded"},"close",-1)),s("span",null,p(l(o)("close")),1)]),v[55]||(v[55]=s("m3e-divider",null,null,-1)),s("m3e-menu-item",LS,[v[48]||(v[48]=s("span",{slot:"icon",class:"material-symbols-rounded"},"splitscreen_right",-1)),s("m3e-menu-trigger",zS,p(l(o)("split")),1)]),e.webMode?H("",!0):(h(),g("m3e-menu-item",{key:1,class:"ctx-item",onClick:v[15]||(v[15]=W=>k("tab-detach"))},[v[49]||(v[49]=s("span",{slot:"icon",class:"material-symbols-rounded"},"open_in_new",-1)),s("span",null,p(l(o)("detachGroup")),1)])),e.webMode?H("",!0):(h(),g("m3e-divider",OS)),e.webMode?H("",!0):(h(),g("m3e-menu-item",{key:3,class:"ctx-item",onClick:v[16]||(v[16]=W=>k("reveal-in-explorer"))},[v[50]||(v[50]=s("span",{slot:"icon",class:"material-symbols-rounded"},"folder_open",-1)),s("span",null,p(l(o)("openInExplorer")),1)])),s("m3e-menu-item",{class:"ctx-item",onClick:v[17]||(v[17]=W=>k("rename"))},[v[51]||(v[51]=s("span",{slot:"icon",class:"material-symbols-rounded"},"edit",-1)),s("span",null,p(l(o)("rename")),1)]),s("m3e-menu-item",{class:"ctx-item delete-item",onClick:v[18]||(v[18]=W=>k("delete"))},[v[52]||(v[52]=s("span",{slot:"icon",class:"material-symbols-rounded"},"delete",-1)),s("span",null,p(l(o)("delete")),1)]),e.tabTarget.isPython?(h(),g(ge,{key:4},[v[54]||(v[54]=s("m3e-divider",null,null,-1)),s("m3e-menu-item",{class:"ctx-item run-item",onClick:v[19]||(v[19]=W=>k("run"))},[v[53]||(v[53]=s("span",{slot:"icon",class:"material-symbols-rounded"},"play_arrow",-1)),s("span",null,p(l(o)("run")),1)])],64)):H("",!0)],64)):e.type==="filetree"?(h(),g(ge,{key:5},[e.targetItem?(h(),g(ge,{key:0},[!e.targetItem.isFolder&&e.targetItem.name.endsWith(".py")?(h(),g("m3e-menu-item",{key:0,class:"ctx-item run-item",onClick:v[20]||(v[20]=W=>k("run"))},[v[56]||(v[56]=s("span",{slot:"icon",class:"material-symbols-rounded"},"play_arrow",-1)),s("span",null,p(l(o)("run")),1)])):H("",!0),s("m3e-menu-item",{class:"ctx-item",onClick:v[21]||(v[21]=W=>k("rename"))},[v[57]||(v[57]=s("span",{slot:"icon",class:"material-symbols-rounded"},"edit",-1)),s("span",null,p(l(o)("rename")),1)]),e.webMode?H("",!0):(h(),g("m3e-menu-item",{key:1,class:"ctx-item",onClick:v[22]||(v[22]=W=>k("reveal-in-explorer"))},[v[58]||(v[58]=s("span",{slot:"icon",class:"material-symbols-rounded"},"folder_open",-1)),s("span",null,p(l(o)("openInExplorer")),1)])),s("m3e-menu-item",{class:"ctx-item delete-item",onClick:v[23]||(v[23]=W=>k("delete"))},[v[59]||(v[59]=s("span",{slot:"icon",class:"material-symbols-rounded"},"delete",-1)),s("span",null,p(l(o)("delete")),1)]),v[60]||(v[60]=s("m3e-divider",null,null,-1))],64)):H("",!0),s("m3e-menu-item",{class:"ctx-item",onClick:v[24]||(v[24]=W=>k("new-file"))},[v[61]||(v[61]=s("span",{slot:"icon",class:"material-symbols-rounded"},"note_add",-1)),s("span",null,p(l(o)("newFile")),1)]),s("m3e-menu-item",{class:"ctx-item",onClick:v[25]||(v[25]=W=>k("new-folder"))},[v[62]||(v[62]=s("span",{slot:"icon",class:"material-symbols-rounded"},"create_new_folder",-1)),s("span",null,p(l(o)("newFolder")),1)])],64)):H("",!0),e.pluginItems&&e.pluginItems.length>0?(h(),g(ge,{key:6},[v[63]||(v[63]=s("m3e-divider",null,null,-1)),(h(!0),g(ge,null,Ne(e.pluginItems,W=>(h(),g("m3e-menu-item",{key:W.id,class:"ctx-item",onClick:J=>R(W.id)},[s("span",NS,p(W.icon||"extension"),1),s("span",null,p(W.title),1)],8,DS))),128))],64)):H("",!0)],544),s("m3e-menu",MS,[s("m3e-menu-item",{class:"ctx-item",onClick:v[26]||(v[26]=W=>k("tab-split-horizontal"))},[v[64]||(v[64]=s("span",{slot:"icon",class:"material-symbols-rounded"},"splitscreen_right",-1)),s("span",null,p(l(o)("splitEditorRight")),1)]),s("m3e-menu-item",{class:"ctx-item",onClick:v[27]||(v[27]=W=>k("tab-split-vertical"))},[v[65]||(v[65]=s("span",{slot:"icon",class:"material-symbols-rounded"},"splitscreen_bottom",-1)),s("span",null,p(l(o)("splitEditorDown")),1)])])]))}}),WS=mt(FS,[["__scopeId","data-v-c0e32bdb"]]),US=3e4,BS=()=>({added:[],removed:[],modified:[]}),hr=e=>e.added.length>0||e.removed.length>0||e.modified.length>0,Lc=(e,t)=>{const n=BS();for(const[i,o]of t){const a=e.get(i);a?!o.isFolder&&(a.mtime!==o.mtime||a.size!==o.size)&&n.modified.push(i):n.added.push(o)}for(const i of e.keys())t.has(i)||n.removed.push(i);return n};class jS{constructor(t,n=()=>[]){Be(this,"unlisten",[]);Be(this,"snapshot",new Map);Be(this,"dirSnapshots",new Map);Be(this,"primed",!1);Be(this,"degraded",!1);Be(this,"degradedTimer",null);Be(this,"candidateDirs");this.onChange=t,this.candidateDirs=n}async start(){if(this.stop(),!!ae.available())try{this.unlisten.push(await ae.onWorkspaceDiff(t=>this.handleDiff(t))),this.unlisten.push(await ae.onWorkspaceStale(t=>this.enterDegraded(t.reason))),this.unlisten.push(await ae.onWorkspaceIndexReady(()=>{this.degraded&&this.recover()})),await ae.startWorkspaceWatch()}catch{this.enterDegraded("监听启动失败")}}stop(){for(const t of this.unlisten)t();this.unlisten=[],this.stopDegradedTimer(),ae.available()&&ae.stopWorkspaceWatch().catch(()=>{})}async prime(){if(ae.available())try{const t=await ae.scanWorkspace(!0);this.snapshot=new Map(t.map(n=>[n.path,n])),this.primed=!0}catch{}}async checkNow(){if(!this.primed){await this.prime();return}try{const t=await ae.scanWorkspace(!0),n=new Map(t.map(o=>[o.path,o])),i=Lc(this.snapshot,n);this.snapshot=n,hr(i)&&this.onChange(i),this.degraded&&await this.recover()}catch{}}handleDiff(t){const n={added:t.added||[],removed:t.removed||[],modified:t.modified||[]};if(hr(n)){for(const i of n.added)this.snapshot.set(i.path,i);for(const i of n.removed)this.snapshot.delete(i);this.onChange(n)}}enterDegraded(t){this.degraded||(this.degraded=!0,this.startDegradedTimer(),console.warn("[workspace] 监听退化，改为 30s 对账候选目录：",t))}async recover(){try{await this.prime(),this.degraded=!1,this.dirSnapshots.clear(),this.stopDegradedTimer(),await ae.startWorkspaceWatch()}catch{this.degraded=!0,this.startDegradedTimer()}}startDegradedTimer(){this.stopDegradedTimer(),this.degradedTimer=setInterval(()=>void this.pollCandidates(),US)}stopDegradedTimer(){this.degradedTimer!==null&&clearInterval(this.degradedTimer),this.degradedTimer=null}async pollCandidates(){if(document.visibilityState!=="visible")return;const t=Array.from(new Set(["/",...this.candidateDirs()]));for(const n of t)try{const i=await ae.scanDirs([n]),o=new Map(i.map(u=>[u.path,u])),a=this.dirSnapshots.get(n)||new Map,d=Lc(a,o);this.dirSnapshots.set(n,o),hr(d)&&this.onChange(d)}catch{}}}const HS=8*1024*1024;class GS{constructor(t=HS){Be(this,"entries",new Map);Be(this,"bytes",0);this.limitBytes=t}get size(){return this.bytes}get count(){return this.entries.size}set(t,n){if(n.content.length>this.limitBytes)return;const i=this.entries.get(t);for(i&&(this.bytes-=i.content.length,this.entries.delete(t)),this.entries.set(t,n),this.bytes+=n.content.length;this.bytes>this.limitBytes&&this.entries.size>1;){const o=this.entries.keys().next().value;if(o===void 0)break;const a=this.entries.get(o);a&&(this.bytes-=a.content.length),this.entries.delete(o)}}take(t,n={}){const i=this.entries.get(t);return i?n.mtime!==void 0&&n.mtime!==i.mtime||n.size!==void 0&&n.size!==0&&n.size!==i.size?(this.bytes-=i.content.length,this.entries.delete(t),null):(this.entries.delete(t),this.entries.set(t,i),i):null}peek(t){return this.entries.get(t)??null}delete(t){const n=this.entries.get(t);n&&(this.bytes-=n.content.length,this.entries.delete(t))}clear(){this.entries.clear(),this.bytes=0}}const wa=new GS;let co=null,gr=null;const ea=new Set;function VS(e,t,n=120){!e||wa.peek(e)||ea.has(e)||gr===e&&co!==null||(co!==null&&clearTimeout(co),gr=e,co=setTimeout(()=>{co=null,gr=null,!ea.has(e)&&(ea.add(e),t().then(i=>wa.set(e,i)).catch(()=>{}).finally(()=>ea.delete(e)))},n))}const KS="python-you-editor-windows",Ar="__python_you_editor_window_bus__",td="python-you:editor-window";let ai=null;if(typeof BroadcastChannel<"u")try{ai=new BroadcastChannel(KS)}catch{ai=null}async function ta(e){let t;try{t=JSON.parse(JSON.stringify(e))}catch{t=e}if(ae.available())try{await ae.emitEvent(td,t);return}catch{}if(ai){ai.postMessage(t);return}try{const n=`${Date.now()}-${Math.random().toString(36).slice(2)}`;window.localStorage.setItem(Ar,JSON.stringify({...t,nonce:n})),window.localStorage.removeItem(Ar)}catch{}}async function QS(e){if(ae.available())try{return await ae.listenEvent(td,e)}catch{}if(ai){const n=i=>e(i.data);return ai.addEventListener("message",n),()=>ai==null?void 0:ai.removeEventListener("message",n)}const t=n=>{if(!(n.key!==Ar||!n.newValue))try{const i=JSON.parse(n.newValue);e(i)}catch{}};return window.addEventListener("storage",t),()=>window.removeEventListener("storage",t)}const YS=e=>`index.html?detachedGroup=${encodeURIComponent(e)}`;function JS(e,t){const n=`${window.location.pathname}?detachedGroup=${encodeURIComponent(e)}`;return!!window.open(n,`editor-${e}`,`popup,width=1000,height=720,title=${encodeURIComponent(t)}`)}async function XS(e,t){if(ae.available())try{const n=`editor-${e}-${Date.now().toString(36)}`;return await ae.openDetachedWindow(n,{url:YS(e),title:t,width:1e3,height:720,minWidth:480,minHeight:360,center:!0,decorations:!1,transparent:!0}),!0}catch(n){console.error("Failed to create detached editor window:",n)}return JS(e,t)}const zc="python_you_session";function ZS(e){const t=E([]),n=E(null),i=E({}),o=E({isOpen:!1,tabId:null,tabName:"",groupId:null}),a=E(null),d=E([{id:"group-1",tabIds:[],activeTabId:null}]),u=E({type:"leaf",groupId:"group-1"}),m=E("group-1");let _=2,k=1;const R=q(()=>t.value.find(T=>T.id===n.value)||null),M=q(()=>d.value.find(T=>T.id===m.value)||d.value[0]||null),v=T=>d.value.find(G=>G.tabIds.includes(T))||null,W=()=>`group-${_++}`,J=(T,G,z)=>{const pe=d.value.find(Le=>Le.id===G)||d.value[0];if(pe){if(!pe.tabIds.includes(T)){const Le=z===void 0?pe.tabIds.length:Math.max(0,Math.min(z,pe.tabIds.length));pe.tabIds.splice(Le,0,T)}pe.activeTabId=T,m.value=pe.id,n.value=T}},re=(T,G)=>{const z=d.value.find(pe=>pe.id===G);z&&(z.tabIds.includes(T)||z.tabIds.push(T),z.activeTabId=T,m.value=z.id,n.value=T)},O=T=>{const G=d.value.find(z=>z.id===T);G&&(m.value=G.id,n.value=G.activeTabId)},C=(T,G)=>{T.activeTabId=T.tabIds.length>0?T.tabIds[Math.max(0,Math.min(G,T.tabIds.length-1))]:null},N=T=>T.type==="leaf"?[T.groupId]:[...N(T.first),...N(T.second)],K=(T,G,z)=>T.type==="leaf"?T.groupId===G?z:T:{...T,first:K(T.first,G,z),second:K(T.second,G,z)},be=(T,G,z)=>T.type==="leaf"?T:T.id===G?z:{...T,first:be(T.first,G,z),second:be(T.second,G,z)},Ie=(T,G)=>T.type==="leaf"?null:T.id===G?T:Ie(T.first,G)||Ie(T.second,G),qe=(T,G)=>T.type==="leaf"?null:T.first.type==="leaf"&&T.first.groupId===G?{parent:T,side:"first"}:T.second.type==="leaf"&&T.second.groupId===G?{parent:T,side:"second"}:qe(T.first,G)||qe(T.second,G),Se=(T,G)=>T.length===G.length&&T.every((z,pe)=>z===G[pe]),he=(T,G)=>Se(N(T),G)?T:T.type==="leaf"?null:he(T.first,G)||he(T.second,G),X=(T,G)=>T.type==="leaf"?T.groupId===G?T:null:X(T.first,G)||X(T.second,G),L=(T,G,z)=>Se(N(T),G)?z:T.type==="leaf"?T:{...T,first:L(T.first,G,z),second:L(T.second,G,z)},U=T=>{const G=qe(u.value,T);if(!G)return null;const z=G.side==="first"?G.parent.second:G.parent.first,pe={groupId:T,siblingLeafIds:N(z),orientation:G.parent.orientation,ratio:G.parent.ratio,position:G.side==="first"?"before":"after"};return u.value=be(u.value,G.parent.id,z),pe},se=T=>{if(X(u.value,T.groupId))return;const G={type:"leaf",groupId:T.groupId};let z=he(u.value,T.siblingLeafIds);if(!z&&T.siblingLeafIds.length>0&&(z=X(u.value,T.siblingLeafIds[0])),!z){const $e={type:"split",id:`split-${k++}`,orientation:T.orientation,ratio:50,first:u.value,second:G};u.value=$e;return}const pe=N(z),Le={type:"split",id:`split-${k++}`,orientation:T.orientation,ratio:T.ratio,first:T.position==="before"?G:z,second:T.position==="before"?z:G};u.value=L(u.value,pe,Le)},fe=(T,G)=>{if(T.type==="leaf")return T.groupId===G?null:T;const z=fe(T.first,G),pe=fe(T.second,G);return z?pe?{...T,first:z,second:pe}:z:pe},_e=(T,G,z)=>T.type==="leaf"?T:T.id===G?{...T,ratio:Math.max(0,Math.min(100,z))}:{...T,first:_e(T.first,G,z),second:_e(T.second,G,z)},Re=()=>{let T={type:"leaf",groupId:d.value[0].id};for(let G=1;G<d.value.length;G++)T={type:"split",id:`split-${k++}`,orientation:"horizontal",ratio:50,first:T,second:{type:"leaf",groupId:d.value[G].id}};return T},ie=T=>{if(d.value.length<=1)return;const G=d.value.findIndex($e=>$e.id===T);if(G===-1)return;const z=d.value[G],pe=d.value[G-1]||d.value[G+1];if(pe){for(const $e of z.tabIds)!d.value.some(Ce=>Ce.id!==T&&Ce.tabIds.includes($e))&&!pe.tabIds.includes($e)&&pe.tabIds.push($e);pe.activeTabId||(pe.activeTabId=pe.tabIds[0]??null)}d.value=d.value.filter($e=>$e.id!==T);const Le=fe(u.value,T);if(Le&&(u.value=Le),m.value===T){const $e=pe||d.value[0];m.value=$e.id,n.value=$e.activeTabId}},j=()=>{if(d.value.length<=1)return;let T=0;for(;d.value.length>1&&T++<20;){const G=d.value.find(z=>z.tabIds.length===0);if(!G)break;ie(G.id)}};let Y=null;const de=()=>{var T;try{const G=z=>{var pe;return((pe=t.value.find(Le=>Le.id===z))==null?void 0:pe.path)||""};Oe.setItem(zc,JSON.stringify({version:2,tabs:t.value.map(z=>z.path),active:((T=R.value)==null?void 0:T.path)||null,cursors:i.value,groups:d.value.map(z=>({id:z.id,tabs:z.tabIds.map(G).filter(Boolean),active:z.activeTabId&&G(z.activeTabId)||null})),layout:u.value,activeGroupId:m.value}))}catch{}},D=()=>{Y!==null&&(clearTimeout(Y),Y=null),de()},ee=()=>{Y!==null&&clearTimeout(Y),Y=setTimeout(()=>{Y=null,de()},300)},le=T=>{T!=null&&T.path&&(i.value[T.path]={line:T.line,col:T.col},ee())},He=()=>{_=d.value.reduce((G,z)=>{const pe=Number(z.id.split("-").pop());return Number.isFinite(pe)?Math.max(G,pe):G},1)+1},ce=(T,G)=>{if(T.type==="leaf")return G.has(T.groupId)?T:null;const z=ce(T.first,G),pe=ce(T.second,G);return z?pe?{...T,first:z,second:pe}:z:pe},ue=async()=>{var T;try{const G=Oe.getItem(zc);if(!G)return;const z=JSON.parse(G);if(z.cursors&&(i.value=z.cursors),d.value=[{id:"group-1",tabIds:[],activeTabId:null}],u.value={type:"leaf",groupId:"group-1"},m.value="group-1",n.value=null,Array.isArray(z.tabs)&&z.tabs.length>0){const pe=e.getWorkspaceRoot(),Le=[];for(const $e of z.tabs){const $t=pe?await e.findOrLoadFileByPath(e.getWorkspaceItems(),$e,pe):e.findFileByPath(e.getWorkspaceItems(),$e);$t&&Le.push($t)}t.value=[],await Promise.all(Le.map($e=>e.ensureFileContent($e)));for(const $e of Le)ve($e)}if(Array.isArray(z.groups)&&z.groups.length>0){const pe=new Map(t.value.map($e=>[$e.path,$e.id])),Le=[];for(const $e of z.groups){const $t=new Set,Ce=[];for(const ht of Array.isArray($e.tabs)?$e.tabs:[]){if(typeof ht!="string")continue;const It=pe.get(ht);It&&!$t.has(It)&&($t.add(It),Ce.push(It))}const Me=typeof $e.active=="string"&&pe.get($e.active)||null;Le.push({id:typeof $e.id=="string"&&$e.id?$e.id:W(),tabIds:Ce,activeTabId:Me||Ce[0]||null})}if(Le.length>0){const $e=new Set;d.value=Le.map(yt=>($e.has(yt.id)&&(yt.id=W()),$e.add(yt.id),yt)),He();const $t=new Set(d.value.map(yt=>yt.id)),Ce=z.layout&&typeof z.layout=="object"?ce(z.layout,$t):null,Me=Ce?N(Ce):[],ht=Me.length===d.value.length&&d.value.every(yt=>Me.includes(yt.id));u.value=Ce&&ht?Ce:Re();const It=typeof z.activeGroupId=="string"?z.activeGroupId:"",gt=d.value.find(yt=>yt.id===It)||d.value[0];m.value=gt.id,n.value=gt.activeTabId}}else{const pe=d.value[0];pe.tabIds=t.value.map(Le=>Le.id),pe.activeTabId=z.active?((T=t.value.find(Le=>Le.path===z.active))==null?void 0:T.id)||pe.tabIds[0]||null:pe.tabIds[0]||null,n.value=pe.activeTabId,u.value={type:"leaf",groupId:pe.id}}}catch{}};function ve(T){const G=t.value.find(z=>z.fileId===T.id||z.path===T.path);if(G){const z=d.value.find(pe=>pe.id===m.value&&pe.tabIds.includes(G.id))||v(G.id);z?re(G.id,z.id):J(G.id,m.value)}else{const z={id:`tab-${T.id}`,fileId:T.id,name:T.name,path:T.path,content:T.content||"",savedContent:T.content||"",isDirty:!1,language:T.name.endsWith(".py")?"python":"plaintext"};t.value.push(z),J(z.id,m.value)}e.setActiveNavTab("explorer")}const xe=(T,G)=>{if(G){re(T,G);return}const z=v(T);z?re(T,z.id):n.value=T},Pe=(T,G)=>{const z=d.value.find(Le=>Le.id===T);if(!z)return!1;const pe=z.tabIds.indexOf(G);return pe===-1?!1:(z.tabIds.splice(pe,1),z.activeTabId===G&&C(z,pe),!0)},Ue=(T,G)=>{const z=t.value.find(pe=>pe.id===T);z&&(z.isDirty?o.value={isOpen:!0,tabId:z.id,tabName:z.name,groupId:G||null}:Ge(T,G))},Ge=(T,G)=>{if(G){if(Pe(G,T),d.value.some(Le=>Le.tabIds.includes(T))||(t.value=t.value.filter(Le=>Le.id!==T),Pi(T)),m.value===G){const Le=d.value.find($e=>$e.id===G);n.value=(Le==null?void 0:Le.activeTabId)??null}j();return}let z=null;for(const pe of d.value){const Le=pe.tabIds.indexOf(T);Le!==-1&&(pe.tabIds.splice(Le,1),pe.activeTabId===T&&C(pe,Le),!z&&pe.activeTabId&&(z=pe.activeTabId))}t.value=t.value.filter(pe=>pe.id!==T),Pi(T),n.value===T&&(n.value=z),j()},ct=async()=>{const T=o.value.tabId,G=o.value.groupId;o.value.isOpen=!1,T&&(await A(T),a.value||Ge(T,G))},Tt=()=>{o.value.tabId&&Ge(o.value.tabId,o.value.groupId),o.value.isOpen=!1},ne=()=>{o.value.isOpen=!1},te=(T,G)=>{const z=t.value.find(pe=>pe.id===T);if(z){if(z.content=G,z.readOnly){z.savedContent=G,z.isDirty=!1;return}z.isDirty=z.content!==z.savedContent}},V=async T=>{var z;T.savedContent=T.content,T.isDirty=!1;const G=e.findItemById(e.getWorkspaceItems(),T.fileId);if(G&&(G.content=T.content),e.getWorkspaceRoot()){const pe=St(e.getWorkspaceRoot(),T.path);G?await e.writeDiskFile(G,pe,T.content):ae.writeFile(pe,T.content).catch(()=>{})}e.showToast(je("toastFileSaved").replace("{name}",T.name)),(z=e.onDidSave)==null||z.call(e,T.path,T.content)},A=async T=>{const G=t.value.find(pe=>pe.id===T);if(!G)return;const z=e.findItemById(e.getWorkspaceItems(),G.fileId);if(e.getWorkspaceRoot()&&(z==null?void 0:z.mtime)!==void 0){const pe=St(e.getWorkspaceRoot(),G.path);try{if(await ae.statMtime(pe)!==z.mtime){a.value={tabId:T,name:G.name};return}}catch{}}await V(G)},S=async()=>{const T=a.value;if(a.value=null,!T)return;const G=t.value.find(z=>z.id===T.tabId);G&&await V(G)},F=()=>{a.value=null},b=(T,G,z,pe=!1,Le="after",$e)=>{var gt;if(!d.value.find(yt=>yt.id===T))return;const Ce={id:W(),tabIds:[],activeTabId:null};d.value=[...d.value,Ce];let Me;if(z){if(pe){const yt=$e||((gt=d.value.find(wn=>wn.id!==Ce.id&&wn.tabIds.includes(z)))==null?void 0:gt.id);Me=yt?d.value.find(wn=>wn.id===yt):void 0,Me&&Pe(Me.id,z)}Ce.tabIds=[z],Ce.activeTabId=z}const ht={type:"leaf",groupId:T},It={type:"leaf",groupId:Ce.id};u.value=K(u.value,T,{type:"split",id:`split-${k++}`,orientation:G,ratio:50,first:Le==="before"?It:ht,second:Le==="before"?ht:It}),m.value=Ce.id,n.value=Ce.activeTabId,pe&&Me&&Me.id!==Ce.id&&Me.tabIds.length===0&&d.value.length>1&&ie(Me.id)},y=T=>{var G;b(m.value,T,((G=R.value)==null?void 0:G.id)||null,!1)},B=(T,G,z,pe)=>{const Le=d.value.find(Ce=>Ce.id===G);if(!Le)return;if(pe===G||!pe&&Le.tabIds.includes(T)){const Ce=Le.tabIds.indexOf(T);if(Ce===-1)return;Le.tabIds.splice(Ce,1);const Me=z===void 0?Le.tabIds.length:Math.max(0,Math.min(z,Le.tabIds.length));Le.tabIds.splice(Me,0,T),Le.activeTabId=T,m.value=Le.id,n.value=T;return}const $t=(pe?d.value.find(Ce=>Ce.id===pe&&Ce.tabIds.includes(T)):void 0)||d.value.find(Ce=>Ce.id!==G&&Ce.tabIds.includes(T));if($t&&Pe($t.id,T),Le.tabIds.includes(T)){if(z!==void 0){const Ce=Le.tabIds.indexOf(T);Le.tabIds.splice(Ce,1);const Me=Math.max(0,Math.min(z,Le.tabIds.length));Le.tabIds.splice(Me,0,T)}Le.activeTabId=T,m.value=Le.id,n.value=T,j();return}J(T,G,z),j()},we=(T,G,z)=>{B(G,T,z,T)},Fe=T=>{ie(T)},Je=(T,G)=>{const z=Ie(u.value,T);if(!z)return;const pe=G==="start"?z.first:z.second,Le=G==="start"?z.second:z.first,$e=N(pe),$t=N(Le);if($t.length===0)return;const Ce=d.value.find(Me=>Me.id===$t[0]);if(Ce){for(const Me of $e){const ht=d.value.find(It=>It.id===Me);if(ht)for(const It of ht.tabIds)Ce.tabIds.includes(It)||Ce.tabIds.push(It)}Ce.activeTabId||(Ce.activeTabId=Ce.tabIds[0]??null),d.value=d.value.filter(Me=>!$e.includes(Me.id)),u.value=be(u.value,T,Le),$e.includes(m.value)&&(m.value=Ce.id,n.value=Ce.activeTabId)}},Ke=()=>{const T=d.value[0];if(!T)return;const G=new Set,z=[];for(const Le of d.value)for(const $e of Le.tabIds)G.has($e)||(G.add($e),z.push($e));const pe=n.value&&G.has(n.value)?n.value:z[0]??null;d.value=[{id:T.id,tabIds:z,activeTabId:pe}],u.value={type:"leaf",groupId:T.id},m.value=T.id,n.value=pe},wt=T=>T.type==="leaf"?T:{...T,ratio:50,first:wt(T.first),second:wt(T.second)},Et=()=>{u.value=wt(u.value)},Wt=T=>{var z;const G=t.value.find(pe=>pe.fileId===T);if(G){for(const pe of d.value){const Le=pe.tabIds.indexOf(G.id);Le!==-1&&(pe.tabIds.splice(Le,1),pe.activeTabId===G.id&&C(pe,Le))}t.value=t.value.filter(pe=>pe.id!==G.id),Pi(G.id),n.value===G.id&&(n.value=((z=M.value)==null?void 0:z.activeTabId)??null),j()}},Hn=()=>{t.value=[],Pi(),n.value=null,d.value=[{id:"group-1",tabIds:[],activeTabId:null}],u.value={type:"leaf",groupId:"group-1"},m.value="group-1",_=2,k=1},dn=(T,G)=>{const z=t.value.find(pe=>pe.fileId===T.id);z&&(z.name=G,z.path=T.path)},An=(T,G,z=!1)=>{const pe=t.value.find(Le=>Le.fileId===T.id||Le.path===T.path);pe&&(!pe.isDirty||z)&&(pe.content=G,pe.savedContent=G,z&&(pe.isDirty=!1))};return ze(m,T=>{const G=d.value.find(z=>z.id===T);G&&(n.value=G.activeTabId)}),ze(t,ee,{deep:!0}),ze(d,ee,{deep:!0}),ze(u,ee,{deep:!0}),ze(m,ee),ze(n,ee),{openTabs:t,activeEditorTabId:n,sessionCursors:i,unsavedDialogState:o,conflictState:a,activeTabObject:R,groups:d,layout:u,activeGroupId:m,activeGroup:M,saveSession:D,handleCursorChange:le,restoreSession:ue,openFileInTab:ve,handleSelectTab:xe,handleCloseTab:Ue,forceCloseTab:Ge,handleUnsavedSave:ct,handleUnsavedDontSave:Tt,handleUnsavedCancel:ne,handleContentChange:te,commitSave:V,handleSaveTab:A,handleConflictOverwrite:S,handleConflictCancel:F,closeTabForFileId:Wt,resetTabs:Hn,renameTabForFile:dn,refreshTabContent:An,findGroupOfTab:v,setActiveGroup:O,splitGroup:b,splitActiveGroup:y,moveTab:B,reorderTab:we,closeGroup:Fe,collapseSplit:Je,detachGroupFromLayout:U,reattachGroupToLayout:se,resetLayout:Ke,resetSplitRatios:Et,setSplitRatio:(T,G)=>{u.value=_e(u.value,T,G)}}}function vr(e){const t=[];for(const n of e){const i=n.replace(/\r\n/g,`
`).split(`
`);for(const o of i){const a=o.trim();a.length>0&&t.push(a)}}return t}function nd(e,t){const n=vr(e);if(Array.isArray(t)){let a=[];for(const d of t){const u=nd(e,d);if(u.passed)return{...u,mode:"multi-case"};a.length===0&&(a=u.expectedLines)}return{passed:!1,mode:"multi-case",expectedLines:a,actualLines:n}}if(typeof t=="object"){if(t.mode==="regex"){let u=!1;try{u=new RegExp(t.pattern,t.flags??"m").test(n.join(`
`))}catch{u=!1}return{passed:u,mode:"regex",expectedLines:[`/${t.pattern}/`],actualLines:n}}const a=vr([t.lines.join(`
`)]);let d=0;for(const u of n)d<a.length&&u===a[d]&&d++;return{passed:d===a.length,mode:"include",expectedLines:a,actualLines:n}}const i=vr([String(t)]);return{passed:n.length===i.length&&n.every((a,d)=>a===i[d]),mode:"exact",expectedLines:i,actualLines:n}}const yr="python_you_last_tutorial_topic",eP="python_you_quiz_focus_topic";function tP(e){const t=E(null),n=E(Oe.getItem(yr)||"p1_home"),i=E(!1),o=E(null),a=E({isOpen:!1,expected:"",actual:""}),d=q(()=>{const O=a.value,C=O.expected.split(`
`),N=O.actual.split(`
`),K=Math.max(C.length,N.length);return Array.from({length:K},(be,Ie)=>({i:Ie,expected:C[Ie]||"",actual:N[Ie]||"",diff:(C[Ie]||"")!==(N[Ie]||"")}))}),u=q(()=>{var O;return!!(t.value&&((O=e.getActiveTab())==null?void 0:O.name)==="tutorial_demo.py")}),m=q(()=>{var O;return u.value&&!((O=t.value)!=null&&O.isQuiz)}),_=O=>{n.value=O,Oe.setItem(yr,O)},k=()=>{t.value=null},R=O=>{let C="",N="",K="",be=!1,Ie="",qe="",Se="",he="";typeof O=="string"?C=O:O&&typeof O=="object"&&(C=O.code||"",N=O.topicId||"",K=O.topicTitle||"",be=!!O.isQuiz,Ie=O.questionId||"",qe=O.expectedOutput||"",Se=O.question||"",he=O.hint||""),N&&(t.value={id:N,title:(K||je("correspondingTutorial"))+(be?je("quizSuffix"):""),isQuiz:be||void 0,questionId:Ie||void 0,expectedOutput:qe||void 0,question:Se||void 0,hint:he||void 0},n.value=N),be&&Ie?i.value=e.quizData.getResult(N,Ie)==="pass":i.value=!1;const X=be&&Ie?`${N}#${Ie}`:`topic:${N}`,L=o.value;return o.value=X,{code:C,topicId:N,isQuiz:be,questionId:Ie,bufferKey:X,prevBufferKey:L}},M=O=>{e.setActiveNavTab("tutorial"),O?n.value=O:n.value=Oe.getItem(yr)||"p1_home"},v=O=>{e.setActiveNavTab("tutorial"),O&&(n.value=O),it(()=>{e.openQuizExternally(n.value)})},W=async()=>{const O=t.value;if(!(O!=null&&O.isQuiz)){e.showToast(je("toastNotQuizCode"));return}const C=e.getActiveTab();if(!C){e.showToast(je("toastOpenQuizCode"));return}const N=C.content||"",K=[],be=await e.runCode(N,e.getWorkspaceItems(),X=>{e.pushConsole(X),X.type==="stdout"&&K.push(X.text)},e.getDemoMode());if(be.busy){e.showToast(je("toastRunnerBusy"));return}if(!be.success){if(be.failureKind==="unsupportedSyntax"){e.showToast(je("toastDemoUnsupported"));return}e.showToast(je("toastRunError"));return}const{passed:Ie,expectedLines:qe,actualLines:Se}=nd(K,O.expectedOutput||"");i.value=Ie;const he=e.quizData.getResult(O.id,O.questionId||"")==="pass";e.quizData.setResult(O.id,O.questionId||"",Ie||he?"pass":"fail"),O.questionId&&!he&&(Ie?e1(O.id,O.questionId):Zb(O.id,O.questionId,"code")),Ie?(e.quizData.syncCompletion(O.id),e.showToast(je("toastQuizPassed")),O.isQuiz&&O.questionId&&(Oe.setItem(eP,O.id),window.setTimeout(()=>{t.value===O&&v(O.id)},1200))):(a.value={isOpen:!0,expected:qe.join(`
`),actual:Se.join(`
`)},e.showToast(je("toastQuizFailed")))};return{activeTutorialSource:t,activeTutorialTopicId:n,activeQuizPassed:i,demoBufferKey:o,quizCompareDialog:a,quizCompareRows:d,isTutorialQuizMode:u,canReturnToTutorial:m,setTutorialTopicId:_,clearTutorialSource:k,beginTutorialLoad:R,handleReturnToTutorial:M,handleReturnToQuiz:v,handleQuizSubmit:W,handleCheckAnswerClick:()=>{const O=t.value;if(!O||!u.value)return;const C=O.questionId?e.quizData.getResult(O.id,O.questionId)==="pass":!1;i.value=C,C?(e.showToast(je("toastQuizPassed")),v(O.id)):W()},handleTutorialBtnClick:()=>{const O=t.value;!O||!m.value||M(O.id)}}}function nP(e){const t=E(null),n=(u,m)=>{var _;t.value={cmd:u,arg:m,seq:(((_=t.value)==null?void 0:_.seq)??0)+1}},i=E({canUndo:!1,canRedo:!1}),o=E({line:1,col:1});return{editorCommand:t,sendEditorCommand:n,editorUndoState:i,editorCursor:o,onEditorCursorChange:u=>{o.value={line:u.line,col:u.col},e.onCursorChange(u)},handleEditorCopyResult:u=>{e.showToast(je(u?"toastCopiedToClipboard":"toastSelectEditorText"))}}}const iP=["data-env","data-size"],sP={key:0,id:"nav-rail"},oP=["selected"],aP=["selected"],rP=["selected"],lP=["selected"],cP=["data-tab","selected","onClick"],uP={slot:"icon",class:"material-symbols-rounded"},dP={slot:"selected-icon",class:"material-symbols-rounded-fill"},pP=["data-tab","onClick"],mP={slot:"icon",class:"material-symbols-rounded"},fP=["selected"],hP=["data-tauri-drag-region"],gP={id:"fileMenu"},vP={id:"editMenu"},yP={id:"layoutMenu"},bP=["disabled"],_P=["disabled"],xP={size:"extra-small"},wP={for:"fileMenu"},kP={size:"extra-small"},TP={for:"editMenu"},EP={size:"extra-small"},IP={for:"layoutMenu"},SP={key:1,class:"title-bar-brand"},PP={key:2,class:"web-env-banner"},CP={class:"web-env-text"},$P={class:"windows-controls"},qP=["title"],RP={class:"material-symbols-rounded"},AP=["title"],LP=["title"],zP={class:"material-symbols-rounded"},OP=["title"],DP={class:"app-layout-wrapper"},NP={key:0,class:"editor-toolbar"},MP={class:"toolbar-group"},FP=["title"],WP={class:"material-symbols-rounded"},UP=["title"],BP=["title"],jP=["disabled","title"],HP=["disabled","title"],GP=["disabled","title"],VP={class:"toolbar-group is-secondary"},KP=["disabled","title"],QP=["disabled","title"],YP=["disabled","title"],JP=["disabled","title"],XP=["disabled","title"],ZP={key:0,class:"toolbar-group"},eC=["title","onClick"],tC={class:"material-symbols-rounded"},nC={class:"run-group"},iC=["title"],sC=["disabled","title"],oC={class:"toolbar-group toolbar-group-end"},aC=["disabled","title"],rC=["title"],lC={key:2,class:"main-workspace"},cC=["open"],uC={slot:"header",class:"m3e-dialog-title-row"},dC={class:"m3e-dialog-title"},pC={class:"m3e-dialog-desc"},mC={slot:"actions",class:"m3e-dialog-actions"},fC=["open"],hC={slot:"header",class:"m3e-dialog-title-row"},gC={class:"m3e-dialog-title"},vC={class:"m3e-dialog-desc"},yC={slot:"actions",class:"m3e-dialog-actions"},bC=["open"],_C={slot:"header",class:"m3e-dialog-title-row"},xC={class:"m3e-dialog-title"},wC={class:"m3e-dialog-desc"},kC={slot:"actions",class:"m3e-dialog-actions"},TC=["open"],EC={slot:"header",class:"m3e-dialog-title-row"},IC={class:"material-symbols-rounded m3e-dialog-icon"},SC={class:"m3e-dialog-title"},PC={class:"m3e-dialog-desc"},CC={class:"m3e-dialog-desc"},$C={class:"m3e-dialog-desc"},qC={class:"m3e-dialog-desc"},RC={slot:"actions",class:"m3e-dialog-actions"},AC=["open"],LC={slot:"header",class:"m3e-dialog-title-row"},zC={class:"m3e-dialog-title"},OC={class:"interpreter-dialog-body"},DC={class:"interpreter-current-status"},NC={key:0,class:"interpreter-current-status"},MC=["selected"],FC=["selected"],WC={slot:"label"},UC=["value","selected"],BC={class:"interp-option"},jC={key:0,class:"interp-path"},HC={key:2,class:"python-guide-card"},GC={class:"python-guide"},VC={slot:"supporting-text"},KC={class:"python-guide-actions"},QC=["disabled"],YC=["value","selected"],JC=["disabled"],XC={key:2,class:"python-guide-status"},ZC={slot:"actions",class:"m3e-dialog-actions"},e$=["open"],t$={slot:"header",class:"m3e-dialog-title-row"},n$={class:"m3e-dialog-title"},i$={class:"quiz-compare-body"},s$={class:"quiz-compare-col"},o$={class:"quiz-compare-col-title"},a$={class:"quiz-compare-lines"},r$={class:"quiz-compare-ln"},l$={class:"quiz-compare-txt"},c$={class:"quiz-compare-col"},u$={class:"quiz-compare-col-title"},d$={class:"quiz-compare-lines"},p$={class:"quiz-compare-ln"},m$={class:"quiz-compare-txt"},f$={slot:"actions",class:"m3e-dialog-actions"},h$=["open"],g$={slot:"header",class:"m3e-dialog-title-row"},v$={class:"m3e-dialog-title"},y$={class:"help-dialog-body"},b$={class:"help-dialog-inner"},_$={class:"m3e-dialog-desc"},x$={slot:"actions",class:"m3e-dialog-actions"},w$=["open"],k$={slot:"header",class:"m3e-dialog-title-row"},T$={class:"m3e-dialog-title"},E$={class:"help-dialog-body"},I$={class:"help-dialog-inner"},S$={class:"help-section-title"},P$={class:"help-section-text"},C$={class:"help-section-title"},$$={class:"help-section-text"},q$={key:0},R$={class:"help-section-title"},A$={class:"help-section-text"},L$={key:1},z$={class:"help-section-title"},O$={class:"help-section-text"},D$={class:"help-section-title"},N$={class:"help-section-text"},M$={class:"help-section-title"},F$={class:"help-section-text"},W$={slot:"actions",class:"m3e-dialog-actions"},xs=170,Bi=18,Oc="python_you_editor_tree_layout",U$="python_you_editor_tree_ratio",Dc="python_you_editor_tutorial_ratio",B$=420,Nc="python_you_detached_groups",Mc="python_you_detached_placements",na="python-install",j$=ft({__name:"App",setup(e){const{t,tf:n}=Ct(),i=Si({}),{editorCommand:o,sendEditorCommand:a,editorUndoState:d,editorCursor:u,onEditorCursorChange:m,handleEditorCopyResult:_}=nP({onCursorChange:c=>Fs(c),showToast:Ce}),k=E(null),R=E(null),M=E(null),v=E(!1);let W=null;const J=async()=>{v.value=await ed()},re=async()=>{await qS(),await J()},O=q(()=>!ae.available()),{sizeClass:C}=tf(),N=q(()=>O.value&&C.value==="compact"),K=q(()=>O.value&&(C.value==="medium"||C.value==="expanded")),be=Si({tree:!1,tutorial:!1});ze(K,c=>{c||(be.tree=!1,be.tutorial=!1)});const Ie=c=>Math.min(55,Math.max(0,c)),Se=(()=>{const c=Oe.getItem(Oc);if(c)try{const w=JSON.parse(c);if(w&&typeof w.ratio=="number"&&Number.isFinite(w.ratio))return{ratio:Ie(w.ratio),collapsed:w.collapsed===!0,recorded:!0}}catch{}const r=Number(Oe.getItem(U$));return Number.isFinite(r)&&r>0?{ratio:Ie(r),collapsed:!1,recorded:!0}:{ratio:Bi,collapsed:!1,recorded:!1}})(),he=E(null),X=E(Se.collapsed?0:Se.ratio),L=E(Se.ratio>0?Se.ratio:Bi),U=E(Se.collapsed),se=E(Se.recorded),fe=q(()=>K.value&&!be.tree?!0:X.value<=0),_e=q(()=>fe.value?0:X.value),Re=()=>{se.value=!0,Oe.setItem(Oc,JSON.stringify({ratio:L.value>0?L.value:Bi,collapsed:U.value}))},ie=c=>{var P;const r=(P=he.value)==null?void 0:P.closest(".resizable-pane"),w=(r==null?void 0:r.clientWidth)??0;return w>0?Math.max(0,c/100*w-4):0},j=c=>{X.value=c,c>0&&(U.value=!1,ie(c)>=xs&&(L.value=c),Re())},Y=(c,r,w="user")=>{if(c==="start"){if(w==="constraint"){const P=D();!se.value&&ie(P)>=xs&&(X.value=P);return}r&&r>0&&r<=55&&(L.value=r),X.value=0,U.value=!0,be.tree=!1,Re()}},de=()=>{X.value>0&&ie(X.value)>=xs&&(L.value=X.value),X.value=0,U.value=!0,be.tree=!1,Re()},D=()=>{var w;const c=(w=he.value)==null?void 0:w.closest(".resizable-pane"),r=(c==null?void 0:c.clientWidth)??0;return r>0?Math.min(55,(xs+4.5)/r*100):Bi},ee=()=>{const c=L.value>0?L.value:Bi;X.value=ie(c)>=xs?c:D(),U.value=!1,be.tree=!0,Re()},le=()=>{fe.value?ee():de()},He=c=>{c==="start"&&ee()},ce=()=>{fe.value&&ee(),it(()=>{var c;return(c=k.value)==null?void 0:c.startCreateFile(null)})},ue=()=>{fe.value&&ee(),it(()=>{var c;return(c=k.value)==null?void 0:c.startCreateFolder(null)})},ve=E(75),xe=E(null);let Pe=null,Ue=null,Ge=null;const ct=()=>{const c=xe.value;if(!c)return;const r=c.clientHeight;if(r<=0)return;const w=Math.max(0,r-8);Pe===null&&(Pe=Math.max(28,(100-ve.value)/100*w));const P=Math.min(Pe,w);ve.value=Math.max(0,Math.min(100,(w-P)/r*100))},Tt=c=>{var w;ve.value=c;const r=((w=xe.value)==null?void 0:w.clientHeight)||0;r>0&&(Pe=Math.max(0,(100-c)/100*Math.max(0,r-8)))},ne=()=>{const c=xe.value;if(!c)return;Ue||(Ue=new ResizeObserver(ct)),Ue.disconnect(),Ue.observe(c);const r=c.closest(".workbench-tutorial-split");r&&(Ge||(Ge=new ResizeObserver(hi)),Ge.disconnect(),Ge.observe(r)),hi(),ct()},te=E({visible:!1,x:0,y:0,type:"editor",targetItem:null,tabTarget:null,tabGroupId:null,source:null}),V=(c,r,w=null,P=null)=>{c.preventDefault(),c.stopPropagation(),Ke(),te.value={visible:!0,x:c.clientX,y:c.clientY,type:r,targetItem:w,tabTarget:null,tabGroupId:null,source:P}},A=c=>{const r=gt.value.find(P=>P.id===c.tabId);if(!r)return;const w=Mi(Me.value,r.fileId);V(c.event,"tab",w),te.value.tabTarget={tabId:r.id,groupId:c.groupId,name:r.name,path:r.path,isDirty:r.isDirty,isPython:r.name.endsWith(".py")}},S=c=>{Ut.value.some(r=>r.id===c.groupId)&&(V(c.event,"tabbar"),te.value.tabGroupId=c.groupId)},F=async()=>{var r;const c=te.value.type;if(c==="terminal"){const P=(te.value.source==="repl"?vi.value:ht.value).map(ke=>ke.text).join(`
`).trim();if(!P){Ce(t("toastNoTerminalOutput"));return}const Ee=await $s(P);Ce(t(Ee?"toastCopiedTerminalInfo":"toastCopyFailed"));return}if(c==="tutorial"){const w=(((r=window.getSelection())==null?void 0:r.toString())||"").trim();if(!w){Ce(t("toastSelectTutorialText"));return}const P=await $s(w);Ce(t(P?"toastCopiedSelection":"toastCopyFailed"));return}a("copySelection")},b=()=>{te.value.visible=!1},y=async c=>{if(!Ze.value){Ce(t("toastOpenWorkspaceFirst"));return}const r=St(Ze.value,c.path);try{c.isFolder?await ae.openPath(r):await ae.revealItemInDir(r)}catch(w){Ce(t("toastRevealFailed")+((w==null?void 0:w.message)||w))}},B=E(!1),we=E(null),Fe=q(()=>{const c=we.value;return c?c.isFolder?n("confirmDeleteFolderMsg",{name:c.name}):n("confirmDeleteMsg",{name:c.name}):""}),Je=c=>{we.value=c,B.value=!0},Ke=()=>{let c=!1;return document.querySelectorAll("m3e-menu").forEach(r=>{var P;const w=r;w.matches(":popover-open")&&(c=!0,(P=w.hide)==null||P.call(w))}),c},wt=()=>{Ke()&&setTimeout(()=>{const c=document.activeElement;c!=null&&c.closest(".terminal-pane")||(!c||c.tagName!=="INPUT"&&c.tagName!=="TEXTAREA")&&a("focus")},60)},Et=c=>{const r=c.target;r&&(r.closest("m3e-menu, m3e-menu-trigger")||Ke())},Wt=async()=>{var c;if(ae.available()){const r=await ae.pickFile();if(r)try{const w=await ae.readFile(r),P=r.split(/[\\/]/).pop()||"imported.py",Ee={id:`file-${Date.now()}-${Math.random().toString(36).substring(2,7)}`,name:P,path:`/${P}`,isFolder:!1,content:w,parentId:null};Me.value.push(Ee),Ce(t("toastImported")),en(Ee)}catch(w){Ce(t("toastImportFailed")+((w==null?void 0:w.message)||w))}return}(c=R.value)==null||c.click()},Hn=async()=>{var c;if(ae.available()){const r=await ae.pickFolder();r&&await dn(r);return}(c=M.value)==null||c.click()},dn=async c=>{try{await ae.setWorkspaceRoot(c);const r=await ae.readDirectory(c);Ze.value=c,nt.workspaceRoot=c,Me.value=ji(r),Eo(),Oe.setItem("python_you_workspace_root",c),await jo();const w=to(Me.value,"/main.py");w&&(await Ni(w),en(w)),Ce(t("toastWorkspaceOpened"))}catch(r){Ce(t("toastWorkspaceOpenFailed")+((r==null?void 0:r.message)||r))}},An=c=>{const r=c.target.files;!r||r.length===0||yd(r)},T=E(!0),G=E("loadingStart"),z=E("explorer"),pe=E(0),Le=q(()=>!ae.available());ze(()=>z.value,async c=>{c==="explorer"&&(await it(),ne())});const $e=E({themeMode:"dark",fontSize:15,tabSize:4,wordWrap:!0,autoSave:!0,showLineNumbers:!0,codeTheme:"github-dark",contrastLevel:"low",enableWheelZoom:!0,autoPairQuotes:!0,demoMode:!1,disableUpdateCheck:!1,detachedKeepLayout:!1,interpreter:"auto",diagnosticsEnabled:!0,diagnosticsLevel:"syntax"}),$t=q(()=>Zu($e.value.codeTheme,$e.value.themeMode));function Ce(c,r,w){Sa(c,r,w)}const Me=E([]),ht=E([]),It=ZS({getWorkspaceItems:()=>Me.value,getWorkspaceRoot:()=>Ze.value,findItemById:(c,r)=>Mi(c,r),findFileByPath:(c,r)=>to(c,r),findOrLoadFileByPath:(c,r,w)=>Ka(c,r,w),ensureFileContent:(c,r)=>Ni(c,r),writeDiskFile:(c,r,w)=>Ya(c,r,w),showToast:c=>Ce(c),setActiveNavTab:c=>{z.value=c},onDidSave:(c,r)=>{const w=gt.value.find(P=>P.path===c);Mo(gs,{path:c,name:(w==null?void 0:w.name)||c.split("/").filter(Boolean).pop()||c,content:r,isDirty:!1})}}),{openTabs:gt,activeEditorTabId:yt,sessionCursors:wn,unsavedDialogState:Ns,conflictState:Ms,activeTabObject:qt,saveSession:qa,handleCursorChange:Fs,restoreSession:pn,openFileInTab:en,handleSelectTab:as,handleCloseTab:Ws,forceCloseTab:Us,handleUnsavedSave:Bs,handleUnsavedDontSave:kn,handleUnsavedCancel:Gn,handleContentChange:mn,handleSaveTab:pi,handleConflictOverwrite:To,handleConflictCancel:mi,closeTabForFileId:Ra,resetTabs:Eo,renameTabForFile:Aa,refreshTabContent:Io,groups:Ut,layout:So,activeGroupId:fn,setActiveGroup:qi,splitActiveGroup:Ri,splitGroup:rs,moveTab:on,closeGroup:fi,setSplitRatio:La,collapseSplit:za,detachGroupFromLayout:Po,reattachGroupToLayout:ls,resetLayout:js,resetSplitRatios:Oa}=It,Ht=q(()=>i[fn.value]||null);ze(()=>Yt.jumpSeq,async()=>{var w,P;const c=Yt.jumpTabId;if(!c)return;const r=Ut.value.find(Ee=>Ee.tabIds.includes(c));r&&(r.id!==fn.value&&qi(r.id),yt.value!==c&&as(c,r.id),await it(),(P=(w=i[r.id])==null?void 0:w.jumpTo)==null||P.call(w,Yt.jumpLine,Yt.jumpCol))});const hn=E("editor"),Mt=()=>{hn.value="terminal"},Ai={compact:360,medium:360,expanded:360,large:412,xlarge:412},Nn=q(()=>Ai[C.value]??400),Ln=()=>{const c=Oe.getItem(Dc);if(!c)return{};const r=Number(c);if(Number.isFinite(r))return r>=100?{collapsed:!0}:{ratio:Math.max(45,r)};try{const w=JSON.parse(c);if(w&&typeof w=="object")return{ratio:typeof w.ratio=="number"&&Number.isFinite(w.ratio)?Math.min(99,Math.max(45,w.ratio)):void 0,collapsed:w.collapsed===!0}}catch{}return{}},Bt=E(Ln().ratio??null),Vn=E(Ln().collapsed===!0),Li=E(0),hi=()=>{var r;const c=(r=xe.value)==null?void 0:r.closest(".workbench-tutorial-split");Li.value=(c==null?void 0:c.clientWidth)??0},Co=q(()=>{const c=Li.value;return c<=0?68:Math.min(99,Math.max(45,(c-Nn.value-8+4.5)/c*100))}),$o=q(()=>K.value&&(C.value==="medium"||Li.value-Nn.value<B$)),zi=q(()=>$o.value&&!be.tutorial?!0:Vn.value),Hs=q(()=>zi.value?100:Bt.value??Co.value),cs=()=>{Oe.setItem(Dc,JSON.stringify({ratio:Bt.value??void 0,collapsed:Vn.value}))},Da=c=>{const r=Li.value;return r<=0?Number.POSITIVE_INFINITY:r-Math.max(0,c/100*r-4)-8},Na=c=>{if(c>=100)Vn.value=!0;else{Vn.value=!1;const r=Math.abs(Da(c)-Nn.value)<=12;Bt.value=r?null:c}cs()},Ma=()=>{Vn.value=!0,cs(),it(()=>{ne(),ct()})},Kn=()=>{if(N.value){Ce(t("mobileTutorialOnly"));return}be.tutorial=!0,Vn.value=!1,cs(),z.value="explorer",it(()=>{ne(),ct()})},Fa=c=>{c==="end"&&Kn()},Gs=c=>{tr(c),z.value="tutorial",it(()=>{var r;return(r=nr.value)==null?void 0:r.openQuizExternally(c)})},qo=()=>{X.value=Bi,L.value=Bi,U.value=!1,be.tree=!1,be.tutorial=!1,Re(),ve.value=75,Pe=null,Bt.value=null,Vn.value=!1,cs(),it(ct)},Wa=()=>{js(),qo()},us=()=>{Oa(),qo()},Ua=Qe(),Ba=()=>{try{const c=window.sessionStorage.getItem(Nc);return c?JSON.parse(c):[]}catch{return[]}},Qn=()=>{try{const c=window.sessionStorage.getItem(Mc);return c?JSON.parse(c):{}}catch{return{}}},an=E(Ba()),tn=E(Qn()),gi=()=>{try{window.sessionStorage.setItem(Nc,JSON.stringify(an.value))}catch{}},ds=()=>{try{window.sessionStorage.setItem(Mc,JSON.stringify(tn.value))}catch{}},Tn=c=>an.value.includes(c),ps=c=>{const r=Ut.value.find(P=>P.id===c);if(!r)return null;const w=r.tabIds.map(P=>gt.value.find(Ee=>Ee.id===P)).filter(Boolean).map(P=>({...P}));return{groupId:c,tabs:w,activeTabId:r.activeTabId,cursors:{...wn.value}}},Mn=async c=>{if(!ae.available()){Ce(t("detachUnsupportedWeb"));return}const r=Ut.value.find(st=>st.id===c);if(!r||Tn(c))return;an.value=an.value.filter(st=>Ut.value.some(zt=>zt.id===st)).concat(c),gi();const w=$e.value.detachedKeepLayout===!0,P={...tn.value};if(w)delete P[c];else{const st=Po(c);st?P[c]=st:delete P[c]}if(tn.value=P,ds(),fn.value===c){const st=Ut.value.find(zt=>zt.id!==c);st&&(hn.value="editor",qi(st.id))}const Ee=gt.value.find(st=>st.id===r.activeTabId),ke=(Ee==null?void 0:Ee.name)||"Python You";if(!await XS(c,ke)){an.value=an.value.filter(zt=>zt!==c),gi();const st=tn.value[c];if(st){ls(st);const zt={...tn.value};delete zt[c],tn.value=zt,ds()}Ce(t("toastDetachWindowFailed"));return}Ce(t("toastDetachedWindow"))},ms=(c,r=!0)=>{if(!Tn(c))return;const w=tn.value[c];if(w){ls(w);const P={...tn.value};delete P[c],tn.value=P,ds()}an.value=an.value.filter(P=>P!==c),gi(),r&&ta({type:"main:reattach",payload:{groupId:c}}),hn.value="editor",qi(c),Ce(t("toastReattachedWindow"))},Oi=new Set,Vs=new Map,ja=c=>{var r,w,P,Ee;if(!(!c||!c.type)){if(c.type==="detached:request"){const ke=(r=c.payload)==null?void 0:r.groupId;if(!ke||!c.source)return;const Xe=ps(ke);Xe&&ta({type:"main:snapshot",target:c.source,payload:Xe});return}if(c.type==="detached:content"){const{groupId:ke,tabId:Xe,content:st}=c.payload||{};if(typeof ke!="string"||typeof Xe!="string"||typeof st!="string")return;const zt=Ut.value.find(Q=>Q.id===ke),Fi=gt.value.find(Q=>Q.id===Xe);if(!zt||!Fi||!zt.tabIds.includes(Xe)||Fi.content===st)return;Oi.add(Xe),mn(Xe,st),window.setTimeout(()=>Oi.delete(Xe),0);return}if(c.type==="detached:cursor"){(w=c.payload)!=null&&w.path&&Fs(c.payload);return}if(c.type==="detached:select-tab"){const{groupId:ke,tabId:Xe}=c.payload||{},st=Ut.value.find(zt=>zt.id===ke);if(!st||!st.tabIds.includes(Xe))return;st.activeTabId=Xe,fn.value===ke&&(yt.value=Xe);return}if(c.type==="detached:save-tab"){const ke=(P=c.payload)==null?void 0:P.tabId;typeof ke=="string"&&pi(ke);return}if(c.type==="detached:close-tab"){const{groupId:ke,tabId:Xe}=c.payload||{};typeof ke=="string"&&typeof Xe=="string"&&Us(Xe,ke);return}if(c.type==="detached:reattach"){const ke=(Ee=c.payload)==null?void 0:Ee.groupId;typeof ke=="string"&&ms(ke,!1)}}};ze(gt,()=>{if(an.value.length!==0)for(const c of an.value){const r=Ut.value.find(w=>w.id===c);if(r)for(const w of r.tabIds){if(Oi.has(w))continue;const P=gt.value.find(ke=>ke.id===w);if(!P)continue;const Ee=Vs.get(w);Ee&&Ee.content===P.content&&Ee.savedContent===P.savedContent&&Ee.isDirty===P.isDirty||(Vs.set(w,{content:P.content,savedContent:P.savedContent,isDirty:P.isDirty}),ta({type:"main:content",payload:{groupId:c,tabId:w,content:P.content,savedContent:P.savedContent,isDirty:P.isDirty}}))}}},{deep:!0});const Ro=Si({});ze(fn,c=>{d.value=Ro[c]||{canUndo:!1,canRedo:!1}});const vi=E([]),Ze=E(null),Ao=q(()=>{const c=ut.statusLabel.value;if(c&&c!=="Pyodide")return c;const r=nt.pyodideVersion.value;return r?n("enginePyodide",{version:r}):c}),yi=E(!1),Ha=q(()=>O.value&&!N.value&&!!document.documentElement.requestFullscreen),fs=()=>{yi.value=document.fullscreenElement!==null},Ga=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{}fs()};ze(N,c=>{c&&(z.value="tutorial")},{immediate:!0}),ze(z,c=>{if(N.value&&c!=="tutorial"){z.value="tutorial";return}O.value&&(c==="console"||c==="packages")&&(z.value="explorer")});const Va=q(()=>{var c;return!!((c=ui.info)!=null&&c.hasUpdate)}),Lo=()=>{z.value="settings",pe.value++},Yn=q(()=>bu()),bi=q(()=>{const c=z.value;if(!c.startsWith("plugin:"))return;const r=c.slice(6);return Yn.value.find(w=>`${w.pluginId}:${w.panel.id}`===r)});let _i=null,hs;const xi=async()=>{_i||(_i=document.createElement("style"),_i.id="plugin-css",document.head.appendChild(_i)),_i.textContent=await Zf(),await th()},zo=()=>{window.clearTimeout(hs),hs=window.setTimeout(()=>{xi()},300)},gn=c=>{const r=c.replace(/\\/g,"/").toLowerCase();return r==="@plugins"||r.startsWith("@plugins/")};let Oo;const jt=()=>{Ze.value&&(window.clearTimeout(Oo),Oo=window.setTimeout(()=>{ca()},500))};ze(ko,zo),ze(Ze,async c=>{if(!c){Sf(null);return}await cr(),await ca()},{immediate:!0}),ze(Yn,c=>{const r=z.value;if(!r.startsWith("plugin:"))return;const w=r.slice(6);c.some(P=>`${P.pluginId}:${P.panel.id}`===w)||(z.value="explorer")});const Ks=q(()=>_u()),Qs=new Set,Do=()=>{const c=document.documentElement;for(const r of Qs)c.style.removeProperty(r);Qs.clear()};ze(()=>[$e.value.pluginThemeId,Ks.value],([c,r])=>{if(Do(),!c)return;const w=r.find(Ee=>`${Ee.pluginId}:${Ee.theme.id}`===c);if(!w)return;const P=document.documentElement;for(const[Ee,ke]of Object.entries(w.theme.colors))!Ee.startsWith("--")||typeof ke!="string"||(P.style.setProperty(Ee,ke),Qs.add(Ee))},{immediate:!0,flush:"post"});const Ys=new Set,gs=new Set,Jn=new Map,No=()=>{const c=qt.value;return c?{path:c.path,name:c.name,content:c.content,isDirty:c.isDirty}:null},Mo=(c,r)=>{for(const w of c)try{w(r)}catch(P){console.warn("[plugin] editor listener failed",P)}},Fn=()=>{if(!Ze.value)throw new Error(t("toastOpenWorkspaceFirst"));return Ze.value},En=c=>c.startsWith("/")?c:`/${c}`;Jl({toast:(c,r)=>Ce(c,r),confirm:async(c,r)=>window.confirm(r?`${r}

${c}`:c),executeAppCommand:async c=>{const r=Zn.value.find(w=>w.id===c);return r?(await r.run(),!0):!1},editor:{getActiveFile:No,getText(c){var r,w;return c?((w=gt.value.find(P=>P.path===c))==null?void 0:w.content)??null:((r=No())==null?void 0:r.content)??null},setText(c){yt.value&&mn(yt.value,c)},insertText(c){a("pluginInsertText",c)},replaceSelection(c){a("pluginReplaceSelection",c)},async openFile(c){if(!Ze.value)return!1;const r=await Ka(Me.value,En(c),Ze.value);return r?(en(r),!0):!1},onDidChange:c=>(Ys.add(c),()=>Ys.delete(c)),onDidSave:c=>(gs.add(c),()=>gs.delete(c))},workspace:{async list(c){return(await ae.readDirectory(St(Fn(),En(c||"/")))).map(w=>({name:w.name,isFolder:w.isFolder}))},readFile(c){return ae.readFile(St(Fn(),En(c)))},writeFile(c,r){return ae.writeFile(St(Fn(),En(c)),r)},createFile(c,r){return ae.writeFile(St(Fn(),En(c)),r??"")},createDir(c){const r=En(c),w=r.slice(0,r.lastIndexOf("/"))||"/",P=r.split("/").filter(Boolean).pop()||"plugin-folder";return ae.createDir(St(Fn(),w),P).then(()=>{})},deletePath(c){return ae.deletePath(St(Fn(),En(c)))},renamePath(c,r){return ae.renamePath(St(Fn(),En(c)),r).then(()=>{})},getRoot:()=>Ze.value},applyTheme:c=>{$e.value.pluginThemeId=c||void 0},python:{async run(c){const r=[];return{success:(await nt.runCode(c,Me.value,P=>{r.push({type:P.type,text:P.text}),ht.value.push(P)},!!$e.value.demoMode)).success,outputs:r}}}}),ze(gt,c=>{const r=new Set;for(const w of c){r.add(w.id);const P=Jn.get(w.id);P!==void 0&&P!==w.content&&Mo(Ys,{path:w.path,name:w.name,content:w.content,isDirty:w.isDirty}),Jn.set(w.id,w.content)}for(const w of Jn.keys())r.has(w)||Jn.delete(w)},{deep:!0});const Xn=E(!1),Zn=q(()=>[{id:"view.explorer",title:t("explorer"),group:t("commandGroupView"),icon:"code",run:()=>{z.value="explorer"}},{id:"view.tutorial",title:t("navTutorial"),group:t("commandGroupView"),icon:"school",run:()=>{z.value="tutorial"}},{id:"view.console",title:t("navConsole"),group:t("commandGroupView"),icon:"terminal",run:()=>{z.value="console"}},{id:"view.packages",title:t("navPackages"),group:t("commandGroupView"),icon:"package_2",run:()=>{z.value="packages"}},{id:"view.settings",title:t("navSettings"),group:t("commandGroupView"),icon:"settings",run:()=>{z.value="settings"}},{id:"file.new",title:t("newFile"),group:t("commandGroupFile"),icon:"note_add",keybinding:"Ctrl+N",run:()=>Go(null,"untitled.py")},{id:"file.newFolder",title:t("newFolder"),group:t("commandGroupFile"),icon:"create_new_folder",run:()=>Vo(null,"new_folder")},{id:"file.open",title:t("openFile"),group:t("commandGroupFile"),icon:"file_open",run:()=>Wt()},{id:"file.openFolder",title:t("openFolder"),group:t("commandGroupFile"),icon:"folder_open",run:()=>Hn()},{id:"file.save",title:t("save"),group:t("commandGroupFile"),icon:"save",keybinding:"Ctrl+S",run:()=>{if(yt.value)return pi(yt.value)}},{id:"editor.find",title:t("find"),group:t("commandGroupEditor"),icon:"search",keybinding:"Ctrl+F",run:()=>a("find")},{id:"editor.replace",title:t("replace"),group:t("commandGroupEditor"),icon:"find_replace",keybinding:"Ctrl+H",run:()=>a("replace")},{id:"editor.format",title:t("formatDoc"),group:t("commandGroupEditor"),icon:"bolt_boost",run:()=>{var c;return(c=Ht.value)==null?void 0:c.formatDocument()}},{id:"run.start",title:t("runCode"),group:t("commandGroupRun"),icon:"play_arrow",keybinding:"F5",run:()=>{var c;return(c=Ht.value)==null?void 0:c.runCode()}},{id:"run.stop",title:t("stopCode"),group:t("commandGroupRun"),icon:"stop",run:()=>{var c;return(c=Ht.value)==null?void 0:c.stopCode()}},...ae.available()?[{id:"plugin.reload",title:t("commandReloadPlugins"),group:t("commandGroupPlugin"),icon:"refresh",run:async()=>{const c=await ca();Ce(c.ok?c.skipped>0?n("pluginScannedWithSkipped",{count:c.count,skipped:c.skipped}):n("pluginScanned",{count:c.count}):n("pluginScanFailed",{error:c.error||""}))}}]:[]]),ei=q(()=>{var r;const c=new Map;for(const w of Jf()){const P=li.value.find(Ee=>Ee.pluginId===w.pluginId&&(Ee.id===w.command.id||Ee.id===`${w.pluginId}:${w.command.id}`));P&&c.set(P.id,{id:P.id,title:P.title,group:((r=yu(w.pluginId))==null?void 0:r.manifest.name)||w.pluginId,icon:P.icon,keybinding:P.keybinding,run:P.run})}for(const w of li.value)c.has(w.id)||c.set(w.id,{id:w.id,title:w.title,group:w.pluginName,icon:w.icon,keybinding:w.keybinding,run:w.run});return[...c.values()]}),Fo=q(()=>{const c=[...Zn.value,...ei.value];return O.value?c.filter(r=>r.id!=="view.console"&&r.id!=="view.packages"):c}),Js=c=>{if((c.ctrlKey||c.metaKey)&&c.shiftKey&&c.key.toLowerCase()==="p"){c.preventDefault(),Xn.value=!Xn.value;return}if(!Xn.value){if(z.value==="explorer"&&(c.ctrlKey||c.metaKey)&&c.code==="Backslash"){c.preventDefault(),Ri(c.shiftKey?"vertical":"horizontal");return}if(z.value==="explorer"&&c.altKey&&!c.ctrlKey&&!c.metaKey&&/^[1-9]$/.test(c.key)){const r=Ut.value[Number(c.key)-1];r&&(c.preventDefault(),qi(r.id));return}for(const r of li.value)if(!(!r.keybinding||!ES(c,r.keybinding))){c.preventDefault(),ws(r,n("pluginActivityShortcut",{name:r.title}),r.run);return}}},Wo=q(()=>Yi.value),Xs=q(()=>Xi.value),f=q(()=>Ji.value.map(({id:c,text:r,icon:w,tooltip:P,alignment:Ee})=>({id:c,text:r,icon:w,tooltip:P,alignment:Ee}))),x=q(()=>Zi.value.filter(c=>c.types.includes(te.value.type)).map(c=>({id:c.id,title:c.title,icon:c.icon}))),I=c=>{const r=Yi.value.find(w=>w.id===c);r&&ws(r,n("pluginActivityNav",{name:r.title}),r.run)},$=c=>{const r=Xi.value.find(w=>w.id===c);r&&ws(r,n("pluginActivityToolbar",{name:r.title}),r.run)},oe=c=>{const r=Ji.value.find(w=>w.id===c);r!=null&&r.run&&ws(r,n("pluginActivityStatusBar",{id:c}),r.run)},me=c=>{const r=Zi.value.find(w=>w.id===c);r&&ws(r,n("pluginActivityContextMenu",{name:r.title}),()=>{var w;return r.run({type:te.value.type,path:(w=te.value.targetItem)==null?void 0:w.path})}),te.value.visible=!1},Te=async c=>{$e.value.interpreter=c,Pn("apply-interpreter",t("statusApplyingInterpreter"));try{await ut.applyInterpreter(c)}finally{Jt("apply-interpreter")}},Ae=E(!1),We=E(""),at=async()=>{We.value="";const c=await ae.pickFile();if(c){Pn("add-interpreter",t("statusAddingInterpreter"));try{const r=await ut.addInterpreter(c);await Te(r.id),Ce(n("interpreterAdded",{label:r.label}))}catch(r){We.value=t("interpreterAddFailed")+((r==null?void 0:r.message)||r),Ce(We.value)}finally{Jt("add-interpreter")}}},et=async c=>{await Te(c.target.value)},bt=()=>{ao(!1),Ae.value=!0},_t=E("idle"),Rt=E(null),Gt=E("");let nn=null;const vn=q(()=>ae.available()&&ut.versions.value.length===0),ti=E([]),yn=E(""),Di=async()=>{if(!(ti.value.length>0))try{ti.value=await ae.listPythonInstallers(),yn.value=ti.value[0]||""}catch{}},wi=c=>{yn.value=String(c.target.value||"")};ze(Ae,c=>{c&&Di()});const Zs=q(()=>_t.value==="downloading"?Rt.value===null?t("pythonGuideDownloading"):n("pythonGuideDownloadingPercent",{percent:Rt.value}):_t.value==="installing"?t("pythonGuideInstalling"):t("pythonGuideDesc")),Vt=async()=>{try{await ae.runPythonInstaller(Gt.value),_t.value="installing"}catch(c){_t.value="idle",Ce(String((c==null?void 0:c.message)||c))}},Uo=async()=>{if(_t.value==="idle"){_t.value="downloading",Rt.value=null,Pn(na,t("pythonGuideDownloading"));try{nn=await ae.onPythonDownloadProgress(c=>{const r=Math.min(100,Math.max(0,Math.round(c)));Rt.value!==null&&r<Rt.value||(Rt.value=r,go(na,{progress:r}))}),Gt.value=await ae.downloadPythonInstaller(yn.value),Jt(na,"done"),Ce(t("pythonGuideDownloadedToast")),await Vt()}catch(c){Jt(na,"failed"),_t.value="idle",Ce(t("pythonGuideFailedToast")+((c==null?void 0:c.message)||c))}finally{nn==null||nn(),nn=null}}},id=async()=>{await ut.applyInterpreter($e.value.interpreter);const c=ut.versions.value.length;Ce(c>0?n("pythonGuideDetected",{count:c}):t("pythonGuideStillMissing"))},Ka=async(c,r,w)=>{for(const P of c){if(P.path===r&&!P.isFolder)return P;if(P.isFolder&&(r.startsWith(P.path+"/")||r.startsWith(P.path+"\\"))){if(P.children===void 0)try{const ke=await ae.readDirectory(St(w,P.path));P.children=ji(ke,P.id,P.path)}catch{P.children=[]}const Ee=await Ka(P.children||[],r,w);if(Ee)return Ee}}return null};Zt(async()=>{ae.available()&&(Pn("detect-python",t("statusDetectingPython")),ut.detect().finally(()=>{Jt("detect-python")})),nt.onEngineLoading=ke=>{ke?Pn("load-pyodide",t("statusLoadingPyodide")):Jt("load-pyodide")},$e.value.demoMode||nt.warmUpPyodide(),ut.onNotice=ke=>Ce(ke);const c=()=>{const ke=Oe.getItem("python_you_workspace");if(ke)try{Me.value=JSON.parse(ke);return}catch{}Me.value=rp},r=Oe.getItem("python_you_workspace_root");if(ae.available()){let ke=!1;if(r)try{await ae.setWorkspaceRoot(r),G.value="loadingEnsuringPluginDir",await cr(),G.value="loadingScanningWorkspace";const Xe=await ae.readDirectory(r);Ze.value=r,nt.workspaceRoot=r,Me.value=ji(Xe),Oe.setItem("python_you_workspace_root",r),await jo(),ke=!0}catch{}if(!ke)try{G.value="loadingCreatingWorkspace";const Xe=await ae.ensureDefaultWorkspace();await ae.setWorkspaceRoot(Xe),G.value="loadingEnsuringPluginDir",await cr(),G.value="loadingScanningWorkspace";const st=await ae.readDirectory(Xe);Ze.value=Xe,nt.workspaceRoot=Xe,Me.value=ji(st),Oe.setItem("python_you_workspace_root",Xe),await jo()}catch{c()}}else G.value="loadingCreatingVirtualWorkspace",c(),await new Promise(ke=>setTimeout(ke,16));const w=Oe.getItem("python_you_config");if(w)try{$e.value={...$e.value,...JSON.parse(w)}}catch{}$e.value.fontSize=Math.min(24,Math.max(12,Number($e.value.fontSize)||15)),!ae.available()&&$e.value.interpreter!=="pyodide"&&($e.value.interpreter="pyodide");const P=to(Me.value,"/main.py");P&&(await Ni(P),en(P)),G.value="loadingRestoringSession",await pn(),Bo(),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",Bo),window.addEventListener("beforeunload",qa),T.value=!1,ta({type:"main:ready",source:Ua}),Oe.getItem("python_you_welcome_shown")||(vs.value=!0,Oe.setItem("python_you_welcome_shown","1")),ut.applyInterpreter($e.value.interpreter),ae.available()&&!$e.value.disableUpdateCheck&&Qk()}),ze(Me,c=>{Ze.value||Oe.setItem("python_you_workspace",JSON.stringify(c))},{deep:!0}),ze($e,c=>{Oe.setItem("python_you_config",JSON.stringify(c)),Bo()},{deep:!0});const tl=c=>{const r=$e.value.fontSize||15;$e.value.fontSize=Math.min(24,Math.max(12,r+c))},sd=async c=>{await al(c.file),window.setTimeout(()=>a("reveal",c.line),60)},vs=E(!1),od=()=>{vs.value=!1,z.value="tutorial"},eo=E(!1),Qa=E(!1),Bo=()=>{const c=window.document.documentElement,r=$e.value.themeMode==="dark"||$e.value.themeMode==="system"&&window.matchMedia("(prefers-color-scheme: dark)").matches;Qa.value=r,r?c.classList.add("dark"):c.classList.remove("dark"),c.dataset.contrast=$e.value.contrastLevel||"low"},ad=()=>{$e.value.themeMode=Qa.value?"light":"dark",Bo()};function to(c,r){for(const w of c){if(w.path===r&&!w.isFolder)return w;if(w.isFolder&&w.children){const P=to(w.children,r);if(P)return P}}return null}const Ya=async(c,r,w)=>{try{await ae.writeFile(r,w),c.mtime=await ae.statMtime(r),no(r),gn(c.path)&&jt()}catch{}},nl=(c,r)=>{c.content=r.content,c.mtime=r.mtime,c.size=r.size,c.readOnly=r.truncated,Io(c,r.content);const w=gt.value.find(P=>P.fileId===c.id||P.path===c.path);w&&(w.readOnly=r.truncated,w.truncatedBytes=r.truncated?r.size:void 0,w.size=r.size)},Ni=async(c,r=!1)=>{if(!(!Ze.value||c.isFolder)&&!(!r&&c.content&&c.content.length>0))try{const w=St(Ze.value,c.path);const P=wa.take(w,{mtime:c.mtime,size:c.size});if(P){nl(c,P);return}const Ee=await ae.readFileEx(w);nl(c,Ee)}catch{}};let ni=null,Ja=!1;const rd=()=>{ni==null||ni.stop(),ni=null},ld=()=>{const c=new Set,r=w=>{for(const P of w)if(P.isFolder&&(c.add(P.path),P.isOpen&&P.children&&r(P.children),c.size>=40))return};r(Me.value);for(const w of gt.value){const P=w.path.lastIndexOf("/");c.add(P<=0?"/":w.path.slice(0,P))}return Array.from(c)},jo=async()=>{if(rd(),!Ze.value)return;const c=new jS(r=>{dd(r)},ld);ni=c,await c.start(),c.prime()},no=c=>{c&&wa.delete(c)},cd=async()=>{if(!Ze.value){Ce(t("workspaceRefreshVirtual"));return}ni||await jo(),await(ni==null?void 0:ni.checkNow())},Ho=c=>{c.sort((r,w)=>r.isFolder!==w.isFolder?r.isFolder?-1:1:r.name.toLowerCase().localeCompare(w.name.toLowerCase()))},il=(c,r)=>{for(const w of c)if(w.isFolder){if(w.path===r)return w;if(w.children){const P=il(w.children,r);if(P)return P}}return null},sl=(c,r)=>{const w=c.findIndex(P=>P.path===r);if(w>=0)return c.splice(w,1),!0;for(const P of c)if(P.isFolder&&P.children&&sl(P.children,r))return!0;return!1},ol=(c,r)=>{for(const w of c){if(w.path===r)return w;if(w.isFolder&&w.children){const P=ol(w.children,r);if(P)return P}}return null},ud=c=>{const r=ol(Me.value,c.path);if(r){c.isFolder||(r.mtime=c.mtime,r.size=c.size);return}const w=c.path.split("/").filter(Boolean).pop()||c.path,P=c.path.slice(0,c.path.lastIndexOf("/")),Ee={id:Nr(c.path),name:w,path:c.path,isFolder:c.isFolder,parentId:null,isOpen:!1};if(c.isFolder?Ee.children=[]:(Ee.mtime=c.mtime,Ee.size=c.size),!P||P==="/"){Me.value.push(Ee),Ho(Me.value);return}const ke=il(Me.value,P);!ke||!Array.isArray(ke.children)||(Ee.parentId=ke.id,ke.children.push(Ee),Ho(ke.children))},dd=async c=>{if(!Ja){Ja=!0;try{[...c.added.map(ke=>ke.path),...c.removed,...c.modified].some(gn)&&jt();const w=c.added.filter(ke=>!gn(ke.path)),P=c.removed.filter(ke=>!gn(ke)),Ee=c.modified.filter(ke=>!gn(ke));uf({added:w.map(ke=>ke.path),removed:P,modified:Ee});for(const ke of P)sl(Me.value,ke);for(const ke of w)ud(ke);for(const ke of P){const Xe=gt.value.find(st=>st.path===ke);Xe&&!Xe.isDirty&&Us(Xe.id)}for(const ke of Ee){const Xe=to(Me.value,ke);Xe&&gt.value.some(st=>st.fileId===Xe.id)&&await Ni(Xe,!0)}}finally{Ja=!1}}},pd=c=>{if(!c||c.isFolder||!Ze.value)return;const r=St(Ze.value,c.path);VS(r,async()=>{const w=await ae.readFileEx(r);return{content:w.content,mtime:w.mtime,size:w.size,truncated:w.truncated,readOnly:w.readOnly}})},al=async c=>{wd(),await Ni(c,!0),en(c)},md=async c=>{if(c.isFolder&&!c.isOpen&&Ze.value&&c.children===void 0)try{const r=await ae.listDirFromIndex(c.path);c.children=bp(r,c.id)}catch{try{const w=await ae.readDirectory(St(Ze.value,c.path));c.children=ji(w,c.id,c.path)}catch{c.children=[]}}c.isOpen=!c.isOpen},Go=(c,r)=>{const w={id:`file-${Date.now()}-${Math.random().toString(36).substring(2,7)}`,name:r,path:c?`${io(c)}/${r}`:`/${r}`,isFolder:!1,content:`# ${r}

def main():
    print("Hello from ${r}!")

if __name__ == "__main__":
    main()
`,parentId:c};if(c){const P=Mi(Me.value,c);P&&P.isFolder&&(P.children||(P.children=[]),P.children.push(w),P.isOpen=!0)}else Me.value.push(w);if(Ze.value){const P=c?St(Ze.value,io(c)):Ze.value;Ya(w,St(P,`/${r}`),w.content||"")}en(w)},Vo=(c,r)=>{const w={id:`folder-${Date.now()}-${Math.random().toString(36).substring(2,7)}`,name:r,path:c?`${io(c)}/${r}`:`/${r}`,isFolder:!0,parentId:c,isOpen:!0,children:[]};if(c){const P=Mi(Me.value,c);P&&P.isFolder&&(P.children||(P.children=[]),P.children.push(w),P.isOpen=!0)}else Me.value.push(w);if(Ze.value){const P=c?St(Ze.value,io(c)):Ze.value;ae.createDir(P,r).then(()=>{no(),gn(w.path)&&jt()}).catch(()=>{})}},fd=(c,r)=>{const w=c.path;c.name=r,c.path=c.parentId?`${io(c.parentId)}/${r}`:`/${r}`,c.isFolder&&c.children&&Za(c,w,c.path),Aa(c,r),Ze.value&&ae.renamePath(St(Ze.value,w),r).then(()=>{no(),(gn(w)||gn(c.path))&&jt()}).catch(()=>{})},hd=()=>{if(we.value){const c=we.value;if(Ze.value){const r=c.path;ae.deletePath(St(Ze.value,r)).then(()=>{no(),gn(r)&&jt()}).catch(()=>{})}Xa(Me.value,c.id),Ra(c.id),nt.syncFileSystem(Me.value)}B.value=!1,we.value=null},gd=async c=>{await Ni(c,!0),en(c),z.value="explorer",ht.value.push({id:Qe(),type:"system",text:n("infoExtractingFile",{name:c.name}),timestamp:new Date().toLocaleTimeString()}),(await nt.runCode(c.content||"",Me.value,w=>{ht.value.push(w)},$e.value.demoMode)).busy&&Ce(t("toastRunnerBusy"))},vd=async c=>{"isFolder"in c&&await Ni(c,!0);const r=c.content||"";if(ae.available())try{const ke=await ae.exportFile(c.name,r);Ce(n("toastExportedPath",{name:c.name,path:ke}),t("openFolder"),()=>{ae.revealItemInDir(ke).catch(()=>ae.openPath(ke.substring(0,Math.max(ke.lastIndexOf("/"),ke.lastIndexOf("\\")))))});return}catch(ke){Ce(t("toastExportFailed")+((ke==null?void 0:ke.message)||ke))}const w=new Blob([r],{type:"text/plain;charset=utf-8"}),P=URL.createObjectURL(w),Ee=document.createElement("a");Ee.href=P,Ee.download=c.name,document.body.appendChild(Ee),Ee.click(),document.body.removeChild(Ee),URL.revokeObjectURL(P),Ce(t("toastExportedBrowser"))},yd=async c=>{for(let r=0;r<c.length;r++){const w=c[r],P=await w.text(),Ee={id:`file-${Date.now()}-${r}`,name:w.name,path:`/${w.name}`,isFolder:!1,content:P,parentId:null};Me.value.push(Ee)}Ce(t("toastImported"))};function Mi(c,r){for(const w of c){if(w.id===r)return w;if(w.isFolder&&w.children){const P=Mi(w.children,r);if(P)return P}}return null}function io(c){const r=Mi(Me.value,c);return r?r.path:""}function Xa(c,r){const w=c.findIndex(P=>P.id===r);if(w!==-1)return c.splice(w,1),!0;for(const P of c)if(P.isFolder&&P.children&&Xa(P.children,r))return!0;return!1}function Za(c,r,w){if(c.children)for(const P of c.children)P.path=P.path.replace(r,w),P.isFolder&&Za(P,r,w)}function rl(c,r){return c.children?c.children.some(w=>w.id===r||rl(w,r)):!1}function ll(c){var w;const r=gt.value.find(P=>P.fileId===c.id);r&&(r.path=c.path,r.name=c.name),(w=c.children)==null||w.forEach(ll)}const bd=async(c,r)=>{if(c.parentId===r)return;const w=r?Mi(Me.value,r):null;if(r&&(!w||!w.isFolder)||w&&(w.id===c.id||c.isFolder&&rl(c,w.id)))return;if(w&&w.children===void 0&&(w.children=[],Ze.value))try{const ke=await ae.readDirectory(St(Ze.value,w.path));w.children=ji(ke,w.id,w.path)}catch{}if((w?w.children??[]:Me.value).some(ke=>ke.id!==c.id&&ke.name.toLowerCase()===c.name.toLowerCase())){Ce(t("moveNameConflict"));return}const Ee=c.path;if(Xa(Me.value,c.id)){if(c.parentId=w?w.id:null,c.path=w?`${w.path}/${c.name}`:`/${c.name}`,Za(c,Ee,c.path),w?(w.children||(w.children=[]),w.children.push(c),w.isOpen=!0,Ho(w.children)):(Me.value.push(c),Ho(Me.value)),ll(c),Ze.value){const ke=w?St(Ze.value,w.path):Ze.value;ae.movePath(St(Ze.value,Ee),ke).then(()=>{no(),(gn(Ee)||gn(c.path))&&jt()}).catch(()=>{})}nt.syncFileSystem(Me.value)}},_d=tP({getActiveTab:()=>qt.value,runCode:(c,r,w,P)=>nt.runCode(c,r,w,P),getWorkspaceItems:()=>Me.value,getDemoMode:()=>!!$e.value.demoMode,pushConsole:c=>{ht.value.push(c)},showToast:Ce,setActiveNavTab:c=>{z.value=c},openQuizExternally:c=>{var r;(r=nr.value)==null||r.openQuizExternally(c)},quizData:{getResult:(c,r)=>Vi(c,r),setResult:(c,r,w)=>Bu(c,r,w),syncCompletion:c=>Rr(c)}}),{activeTutorialTopicId:cl,activeTutorialSource:er,activeQuizPassed:xd,quizCompareDialog:Ko,quizCompareRows:ul,setTutorialTopicId:tr,clearTutorialSource:wd,beginTutorialLoad:kd,handleCheckAnswerClick:Td}=_d,dl=()=>{const c=er.value,r=qt.value;!(c!=null&&c.isQuiz)||!c.questionId||!r||r.name!=="tutorial_demo.py"||fr(c.id,c.questionId,r.content||"")};let Qo=null;ze(()=>{var c;return(c=qt.value)==null?void 0:c.content},c=>{var w;const r=er.value;!(r!=null&&r.isQuiz)||!r.questionId||((w=qt.value)==null?void 0:w.name)!=="tutorial_demo.py"||(Qo!==null&&window.clearTimeout(Qo),Qo=window.setTimeout(()=>{fr(r.id,r.questionId||"",c||""),Qo=null},400))});const Yo=q(()=>{var ke,Xe;const c=er.value;if(!(c!=null&&c.isQuiz)||!c.question||!c.questionId||((ke=qt.value)==null?void 0:ke.name)!=="tutorial_demo.py")return null;const r=((Xe=On(c.id))==null?void 0:Xe.questions)||[],w=r.filter(st=>st.type==="code"),P=w.findIndex(st=>st.id===c.questionId),Ee=P>=0?w[P]:null;return{topicId:c.id,topicTitle:c.title.replace(t("quizSuffix"),""),questionId:c.questionId,questionNumber:P>=0?r.length-w.length+P+1:void 0,question:c.question,hint:c.hint,starterCode:(Ee==null?void 0:Ee.type)==="code"?Ee.starterCode:void 0,expectedOutput:c.expectedOutput,passed:xd.value}}),Ed=()=>{dl(),Td()},Id=()=>{Yo.value&&(Oe.setItem("python_you_quiz_focus_topic",Yo.value.topicId),Gs(Yo.value.topicId))},pl=c=>{if(N.value){Ce(t("mobileTutorialOnly"));return}const r=typeof c=="string"?null:c,w=!!(r!=null&&r.isQuiz);dl();let P=Me.value.find(bn=>bn.name==="tutorial_demo.py");const Ee=gt.value.find(bn=>P&&(bn.fileId===P.id||bn.path===P.path)||bn.path==="/tutorial_demo.py");if(!w){const bn=((Ee==null?void 0:Ee.content)??(P==null?void 0:P.content)??"").trim(),bs=(typeof c=="string"?c:c.code).trim();if(bn&&bn!==bs&&!window.confirm(t("confirmOverwriteDemo")))return}const{code:ke,topicId:Xe,isQuiz:st,questionId:zt,bufferKey:Fi,prevBufferKey:Q}=kd(c);let Ye=null;if(Ee){const bn=Ut.value.find(bs=>bs.id===fn.value);if(bn!=null&&bn.tabIds.includes(Ee.id))Ye={tabId:Ee.id,groupId:bn.id};else{const bs=Ut.value.find(Dd=>Dd.activeTabId===Ee.id);if(!bs)return;Ye={tabId:Ee.id,groupId:bs.id}}}const oo=st&&!!zt&&!!Ee&&Q===Fi,ys=(st&&zt?mw(Xe,zt):"")||ke;P||(P={id:"tutorial_demo_"+Date.now(),name:"tutorial_demo.py",path:"/tutorial_demo.py",isFolder:!1,parentId:null,content:ys},Me.value.push(P)),oo||(P.content=ys,Ze.value&&Ya(P,St(Ze.value,"/tutorial_demo.py"),ys),Ee&&Io(P,ys,!0)),st&&zt&&fr(Xe,zt,oo&&(Ee==null?void 0:Ee.content)||ys),z.value="explorer",Ye?as(Ye.tabId,Ye.groupId):en(P),w&&zi.value&&Kn(),Ce(t(oo?"toastTutorialCodeKept":"toastTutorialCodeLoaded"))},nr=E(null),ml=q(()=>{var c;return!!((c=qt.value)!=null&&c.name.endsWith(".py"))});let ii=null;const Sd=c=>{for(const r of c)if(r instanceof HTMLElement){const w=getComputedStyle(r);if((w.overflowY==="auto"||w.overflowY==="scroll")&&(r.scrollHeight>r.clientHeight+1||r.scrollWidth>r.clientWidth+1)){const Ee=r.getRootNode();return Ee instanceof ShadowRoot&&Ee.host instanceof HTMLElement?Ee.host:r}}return null},Pd=c=>{const r=Sd(c.composedPath());r!==ii&&(ii==null||ii.classList.remove("scroll-hover"),ii=r,r==null||r.classList.add("scroll-hover"))},Cd=()=>{ii==null||ii.classList.remove("scroll-hover"),ii=null},$d=(c,r)=>{r&&(i[c]=r)},qd=c=>{delete i[c]},Rd=(c,r)=>{Ro[c]=r,c===fn.value&&(d.value=r)},Ad=c=>{const{tabId:r,fromGroupId:w,target:P}=c;if(P.kind==="tab"){on(r,P.groupId,P.index,w);return}if(P.edge==="center"){w!==P.groupId&&on(r,P.groupId,void 0,w);return}const Ee=P.edge==="left"||P.edge==="right"?"horizontal":"vertical",ke=P.edge==="left"||P.edge==="top"?"before":"after";rs(P.groupId,Ee,r,!0,ke,w)},Ld=c=>{const r=te.value.tabTarget;r&&rs(r.groupId,c,r.tabId,!1,"after")},zd=c=>{const r=te.value.tabGroupId;if(!r)return;const w=Ut.value.find(P=>P.id===r);rs(r,c,(w==null?void 0:w.activeTabId)||null,!1,"after")},Od=Si({openTabs:gt,groups:Ut,layout:So,activeGroupId:fn,detachedGroupIds:an,focusedArea:hn,config:$e,codeTheme:$t,workspaceItems:Me,workspaceRoot:Ze,sessionCursors:wn,editorCommand:o,actions:{registerEditor:$d,unregisterEditor:qd,setActiveGroup:c=>{hn.value="editor",qi(c)},selectTab:(c,r)=>as(r,c),closeTab:(c,r)=>Ws(c,r),contentChange:mn,saveTab:pi,cursorChange:m,addConsoleOutput:c=>ht.value.push(c),contextmenuEditor:c=>V(c,"editor"),contextmenuTab:A,contextmenuTabBar:S,jumpToFile:sd,showToast:Ce,undoState:Rd,copyResult:_,dropTab:Ad,setRatio:La,collapseSplit:za,splitActive:Ri,splitGroupAt:(c,r,w="after")=>{const P=Ut.value.find(Ee=>Ee.id===c);rs(c,r,(P==null?void 0:P.activeTabId)||null,!1,w)},detachGroup:Mn,reattachGroup:ms,closeGroup:fi}});Hd("editorCtx",Od);const fl=c=>{const r=c.target;r!=null&&r.closest(".terminal-pane")?hn.value="terminal":r!=null&&r.closest(".editor-group-wrap")&&(hn.value="editor")};let so=null;return Zt(async()=>{document.addEventListener("contextmenu",c=>{c.preventDefault()}),document.addEventListener("focusin",fl,!0),document.addEventListener("mousedown",Et,!0),document.addEventListener("mouseover",Pd),document.addEventListener("mouseleave",Cd),document.addEventListener("keydown",Js),document.addEventListener("fullscreenchange",fs),fs(),so=await QS(ja),await J(),W=await RS(c=>{v.value=c}),z.value==="explorer"&&it(ne)}),un(()=>{so==null||so(),so=null,W==null||W(),W=null,document.removeEventListener("focusin",fl,!0),document.removeEventListener("keydown",Js),document.removeEventListener("fullscreenchange",fs),Ue==null||Ue.disconnect(),Ge==null||Ge.disconnect(),Ue=null,Jl(null)}),(c,r)=>{var w,P,Ee,ke,Xe,st,zt,Fi;return h(),g("div",{class:De(["app-container",{"is-mobile-tutorial":N.value}]),"data-env":O.value?"web":"desktop","data-size":l(C)},[N.value?H("",!0):(h(),g("m3e-nav-rail",sP,[s("m3e-nav-item",{"data-tab":"explorer",selected:z.value==="explorer",onClick:r[0]||(r[0]=Q=>z.value="explorer")},[r[92]||(r[92]=s("span",{slot:"icon",class:"material-symbols-rounded"},"code",-1)),r[93]||(r[93]=s("span",{slot:"selected-icon",class:"material-symbols-rounded-fill"},"code",-1)),ye(" "+p(l(t)("explorer")),1)],8,oP),s("m3e-nav-item",{"data-tab":"tutorial",selected:z.value==="tutorial",onClick:r[1]||(r[1]=Q=>z.value="tutorial")},[r[94]||(r[94]=s("span",{slot:"icon",class:"material-symbols-rounded"},"school",-1)),r[95]||(r[95]=s("span",{slot:"selected-icon",class:"material-symbols-rounded-fill"},"school",-1)),ye(" "+p(l(t)("navTutorial")),1)],8,aP),O.value?H("",!0):(h(),g("m3e-nav-item",{key:0,"data-tab":"console",selected:z.value==="console",onClick:r[2]||(r[2]=Q=>z.value="console")},[r[96]||(r[96]=s("span",{slot:"icon",class:"material-symbols-rounded"},"terminal",-1)),r[97]||(r[97]=s("span",{slot:"selected-icon",class:"material-symbols-rounded-fill"},"terminal",-1)),ye(" "+p(l(t)("navConsole")),1)],8,rP)),O.value?H("",!0):(h(),g("m3e-nav-item",{key:1,"data-tab":"packages",selected:z.value==="packages",onClick:r[3]||(r[3]=Q=>z.value="packages")},[r[98]||(r[98]=s("span",{slot:"icon",class:"material-symbols-rounded"},"package_2",-1)),r[99]||(r[99]=s("span",{slot:"selected-icon",class:"material-symbols-rounded-fill"},"package_2",-1)),ye(" "+p(l(t)("navPackages")),1)],8,lP)),(h(!0),g(ge,null,Ne(Yn.value,Q=>(h(),g("m3e-nav-item",{key:`plugin-nav-${Q.pluginId}-${Q.panel.id}`,"data-tab":`plugin:${Q.pluginId}:${Q.panel.id}`,selected:z.value===`plugin:${Q.pluginId}:${Q.panel.id}`,onClick:Ye=>z.value=`plugin:${Q.pluginId}:${Q.panel.id}`},[s("span",uP,p(Q.panel.icon||"extension"),1),s("span",dP,p(Q.panel.icon||"extension"),1),ye(" "+p(Q.panel.title),1)],8,cP))),128)),(h(!0),g(ge,null,Ne(Wo.value,Q=>(h(),g("m3e-nav-item",{key:`plugin-action-nav-${Q.id}`,"data-tab":Q.id,onClick:Ye=>I(Q.id)},[s("span",mP,p(Q.icon||"extension"),1),ye(" "+p(Q.title),1)],8,pP))),128)),s("m3e-nav-item",{class:"nav-rail-settings","data-tab":"settings",selected:z.value==="settings",onClick:r[4]||(r[4]=Q=>z.value="settings")},[r[100]||(r[100]=s("span",{slot:"icon",class:"material-symbols-rounded"},"settings",-1)),r[101]||(r[101]=s("span",{slot:"selected-icon",class:"material-symbols-rounded-fill"},"settings",-1)),ye(" "+p(l(t)("navSettings")),1)],8,fP)])),s("div",{class:"app-main-column",onClick:wt},[N.value?H("",!0):(h(),g("div",{key:0,class:"windows-title-bar","data-tauri-drag-region":O.value?null:""},[z.value==="explorer"?(h(),g("div",{key:0,class:"app-top-menu-bar",onClick:r[18]||(r[18]=rt(()=>{},["stop"]))},[s("m3e-menu",gP,[s("m3e-menu-item",{onClick:r[5]||(r[5]=Q=>Go(null,"untitled.py"))},[r[102]||(r[102]=s("span",{slot:"icon",class:"material-symbols-rounded"},"note_add",-1)),ye(" "+p(l(t)("newFile")),1)]),s("m3e-menu-item",{onClick:r[6]||(r[6]=Q=>Vo(null,"new_folder"))},[r[103]||(r[103]=s("span",{slot:"icon",class:"material-symbols-rounded"},"create_new_folder",-1)),ye(" "+p(l(t)("newFolder")),1)]),r[108]||(r[108]=s("m3e-divider",null,null,-1)),s("m3e-menu-item",{onClick:Wt},[r[104]||(r[104]=s("span",{slot:"icon",class:"material-symbols-rounded"},"file_open",-1)),ye(" "+p(l(t)("openFile")),1)]),s("m3e-menu-item",{onClick:Hn},[r[105]||(r[105]=s("span",{slot:"icon",class:"material-symbols-rounded"},"folder_open",-1)),ye(" "+p(l(t)("openFolder")),1)]),r[109]||(r[109]=s("m3e-divider",null,null,-1)),s("m3e-menu-item",{onClick:r[7]||(r[7]=Q=>l(yt)&&l(pi)(l(yt)))},[r[106]||(r[106]=s("span",{slot:"icon",class:"material-symbols-rounded"},"save",-1)),ye(" "+p(l(t)("save")),1)]),Le.value?(h(),g("m3e-menu-item",{key:0,onClick:r[8]||(r[8]=Q=>l(qt)&&vd(l(qt)))},[r[107]||(r[107]=s("span",{slot:"icon",class:"material-symbols-rounded"},"download",-1)),ye(" "+p(l(t)("downloadFile")),1)])):H("",!0)]),s("m3e-menu",vP,[s("m3e-menu-item",{onClick:r[9]||(r[9]=Q=>l(a)("copy"))},[r[110]||(r[110]=s("span",{slot:"icon",class:"material-symbols-rounded"},"content_copy",-1)),ye(" "+p(l(t)("copy")),1)]),s("m3e-menu-item",{onClick:r[10]||(r[10]=Q=>l(a)("cut"))},[r[111]||(r[111]=s("span",{slot:"icon",class:"material-symbols-rounded"},"content_cut",-1)),ye(" "+p(l(t)("cut")),1)]),s("m3e-menu-item",{onClick:r[11]||(r[11]=Q=>l(a)("paste"))},[r[112]||(r[112]=s("span",{slot:"icon",class:"material-symbols-rounded"},"content_paste",-1)),ye(" "+p(l(t)("paste")),1)]),r[115]||(r[115]=s("m3e-divider",null,null,-1)),s("m3e-menu-item",{onClick:r[12]||(r[12]=Q=>l(a)("find"))},[r[113]||(r[113]=s("span",{slot:"icon",class:"material-symbols-rounded"},"search",-1)),ye(" "+p(l(t)("find")),1)]),s("m3e-menu-item",{onClick:r[13]||(r[13]=Q=>l(a)("replace"))},[r[114]||(r[114]=s("span",{slot:"icon",class:"material-symbols-rounded"},"find_replace",-1)),ye(" "+p(l(t)("replace")),1)])]),s("m3e-menu",yP,[s("m3e-menu-item",{onClick:Wa},[r[116]||(r[116]=s("span",{slot:"icon",class:"material-symbols-rounded"},"restart_alt",-1)),ye(" "+p(l(t)("resetLayout")),1)]),r[122]||(r[122]=s("m3e-divider",null,null,-1)),s("m3e-menu-item",{onClick:r[14]||(r[14]=Q=>l(Ri)("horizontal"))},[r[117]||(r[117]=s("span",{slot:"icon",class:"material-symbols-rounded"},"splitscreen_right",-1)),ye(" "+p(l(t)("splitEditorRight")),1)]),s("m3e-menu-item",{onClick:r[15]||(r[15]=Q=>l(Ri)("vertical"))},[r[118]||(r[118]=s("span",{slot:"icon",class:"material-symbols-rounded"},"splitscreen_bottom",-1)),ye(" "+p(l(t)("splitEditorDown")),1)]),O.value?H("",!0):(h(),g("m3e-menu-item",{key:0,disabled:Tn(l(fn)),onClick:r[16]||(r[16]=Q=>Mn(l(fn)))},[r[119]||(r[119]=s("span",{slot:"icon",class:"material-symbols-rounded"},"open_in_new",-1)),ye(" "+p(l(t)("detachGroupFromLayout")),1)],8,bP)),r[123]||(r[123]=s("m3e-divider",null,null,-1)),s("m3e-menu-item",{disabled:l(Ut).length<=1,onClick:r[17]||(r[17]=Q=>l(fi)(l(fn)))},[r[120]||(r[120]=s("span",{slot:"icon",class:"material-symbols-rounded"},"close",-1)),ye(" "+p(l(t)("closeEditorGroup")),1)],8,_P),s("m3e-menu-item",{onClick:us},[r[121]||(r[121]=s("span",{slot:"icon",class:"material-symbols-rounded"},"grid_view",-1)),ye(" "+p(l(t)("resetPaneSizes")),1)])]),s("m3e-button",xP,[s("m3e-menu-trigger",wP,p(l(t)("fileMenu")),1)]),s("m3e-button",kP,[s("m3e-menu-trigger",TP,p(l(t)("editMenu")),1)]),s("m3e-button",EP,[s("m3e-menu-trigger",IP,p(l(t)("layoutMenu")),1)])])):(h(),g("div",SP,[...r[124]||(r[124]=[s("span",null,"Python You",-1)])])),O.value&&!N.value?(h(),g("div",PP,[r[125]||(r[125]=s("span",{class:"material-symbols-rounded web-env-icon"},"info",-1)),s("span",CP,p(l(t)("webEnvBanner")),1)])):H("",!0),s("div",$P,[Ha.value?(h(),g("m3e-icon-button",{key:0,id:"titlebar-fullscreen",size:"extra-small",title:yi.value?l(t)("exitFullscreen"):l(t)("enterFullscreen"),onClick:Ga},[s("span",RP,p(yi.value?"fullscreen_exit":"fullscreen"),1)],8,qP)):H("",!0),O.value?H("",!0):(h(),g("m3e-icon-button",{key:1,id:"titlebar-minimize",size:"extra-small",title:l(t)("minimize"),onClick:r[19]||(r[19]=(...Q)=>l(Rc)&&l(Rc)(...Q))},[...r[126]||(r[126]=[s("span",{class:"material-symbols-rounded"},"minimize",-1)])],8,AP)),O.value?H("",!0):(h(),g("m3e-icon-button",{key:2,id:"titlebar-maximize",size:"extra-small",title:v.value?l(t)("restoreWindow"):l(t)("maximize"),onClick:re},[s("span",zP,p(v.value?"select_window":"crop_7_5"),1)],8,LP)),O.value?H("",!0):(h(),g("m3e-icon-button",{key:3,id:"titlebar-close",size:"extra-small",title:l(t)("close"),onClick:r[20]||(r[20]=(...Q)=>l(Ac)&&l(Ac)(...Q))},[...r[127]||(r[127]=[s("span",{class:"material-symbols-rounded"},"close",-1)])],8,OP))])],8,hP)),s("div",DP,[z.value==="explorer"?(h(),g("div",NP,[s("div",MP,[K.value?(h(),g("m3e-icon-button",{key:0,size:"extra-small",title:l(t)("toggleFileTree"),onClick:le},[s("span",WP,p(fe.value?"left_panel_open":"left_panel_close"),1)],8,FP)):H("",!0),s("m3e-icon-button",{variant:"standard",size:"extra-small",title:l(t)("newFileTooltip"),onClick:ce},[...r[128]||(r[128]=[s("span",{class:"material-symbols-rounded"},"note_add",-1)])],8,UP),s("m3e-icon-button",{variant:"standard",size:"extra-small",title:l(t)("newFolderTooltip"),onClick:ue},[...r[129]||(r[129]=[s("span",{class:"material-symbols-rounded"},"create_new_folder",-1)])],8,BP),s("m3e-icon-button",{size:"extra-small",disabled:!((w=l(qt))!=null&&w.isDirty),title:`${l(t)("save")} (Ctrl+S)`,onClick:r[21]||(r[21]=Q=>l(qt)&&l(pi)(l(qt).id))},[...r[130]||(r[130]=[s("span",{class:"material-symbols-rounded"},"save",-1)])],8,jP),s("m3e-icon-button",{size:"extra-small",class:"marginBtn",disabled:!l(d).canUndo,title:l(t)("undoTitle"),onClick:r[22]||(r[22]=Q=>{var Ye;return(Ye=Ht.value)==null?void 0:Ye.undo()})},[...r[131]||(r[131]=[s("span",{class:"material-symbols-rounded"},"undo",-1)])],8,HP),s("m3e-icon-button",{size:"extra-small",disabled:!l(d).canRedo,title:l(t)("redoTitle"),onClick:r[23]||(r[23]=Q=>{var Ye;return(Ye=Ht.value)==null?void 0:Ye.redo()})},[...r[132]||(r[132]=[s("span",{class:"material-symbols-rounded"},"redo",-1)])],8,GP)]),s("div",VP,[s("m3e-icon-button",{size:"extra-small",disabled:!l(qt),title:l(t)("fontSizeIncrease"),onClick:r[24]||(r[24]=Q=>tl(1))},[...r[133]||(r[133]=[s("span",{class:"material-symbols-rounded"},"text_increase",-1)])],8,KP),s("m3e-icon-button",{size:"extra-small",disabled:!l(qt),title:l(t)("fontSizeDecrease"),onClick:r[25]||(r[25]=Q=>tl(-1))},[...r[134]||(r[134]=[s("span",{class:"material-symbols-rounded"},"text_decrease",-1)])],8,QP),s("m3e-icon-button",{class:"marginBtn",size:"extra-small",disabled:!l(qt),title:l(t)("find"),onClick:r[26]||(r[26]=Q=>l(a)("find"))},[...r[135]||(r[135]=[s("span",{class:"material-symbols-rounded"},"search",-1)])],8,YP),s("m3e-icon-button",{size:"extra-small",disabled:!l(qt),title:l(t)("replace"),onClick:r[27]||(r[27]=Q=>l(a)("replace"))},[...r[136]||(r[136]=[s("span",{class:"material-symbols-rounded"},"find_replace",-1)])],8,JP),s("m3e-icon-button",{size:"extra-small",disabled:!ml.value,title:l(t)("formatDoc"),onClick:r[28]||(r[28]=Q=>{var Ye;return(Ye=Ht.value)==null?void 0:Ye.formatDocument()})},[...r[137]||(r[137]=[s("span",{class:"material-symbols-rounded"},"bolt_boost",-1)])],8,XP)]),Xs.value.length?(h(),g("div",ZP,[(h(!0),g(ge,null,Ne(Xs.value,Q=>(h(),g("m3e-icon-button",{key:Q.id,size:"extra-small",title:Q.title,onClick:Ye=>$(Q.id)},[s("span",tC,p(Q.icon),1)],8,eC))),128))])):H("",!0),s("div",nC,[l(nt).isRunning.value&&l(nt).capabilities.value.interrupt!=="none"?(h(),g("m3e-button",{key:0,variant:"outlined",size:"extra-small",class:"stopBtn",width:"wide",title:l(t)("stopCode"),onClick:r[29]||(r[29]=Q=>{var Ye;return(Ye=Ht.value)==null?void 0:Ye.stopCode()})},[r[138]||(r[138]=s("span",{slot:"icon",class:"material-symbols-rounded-fill"},"stop",-1)),ye(" "+p(l(t)("stopCode")),1)],8,iC)):(h(),g("m3e-button",{key:1,variant:"filled",size:"extra-small",class:"runBtn",width:"wide",disabled:!l(qt),title:l(t)("runCode"),onClick:r[30]||(r[30]=Q=>{var Ye;return(Ye=Ht.value)==null?void 0:Ye.runCode()})},[r[139]||(r[139]=s("span",{slot:"icon",class:"material-symbols-rounded-fill"},"play_arrow",-1)),ye(" "+p(l(t)("runCode")),1)],8,sC))]),s("div",oC,[s("m3e-icon-button",{size:"extra-small",disabled:!zi.value,title:l(t)("openTutorialPane"),onClick:Kn},[...r[140]||(r[140]=[s("span",{class:"material-symbols-rounded"},"school",-1)])],8,aC),s("m3e-icon-button",{size:"extra-small",class:"marginBtn",title:l(t)("helpTitle"),onClick:r[31]||(r[31]=Q=>eo.value=!0)},[...r[141]||(r[141]=[s("span",{class:"material-symbols-rounded"},"help",-1)])],8,rC)])])):H("",!0),z.value==="explorer"?(h(),ot(ra,{key:1,class:"workspace-split-pane",value:_e.value,min:0,max:55,"start-min-px":xs,animated:"","onUpdate:value":j,onCollapse:Y,onExpand:He},{default:Cn(()=>{var Q;return[s("div",{ref_key:"treePaneRef",ref:he,class:De(["tree-pane",{"is-collapsed":fe.value}])},[Ve(Xm,{ref_key:"fileTreeRef",ref:k,"workspace-items":Me.value,"active-file-id":((Q=l(qt))==null?void 0:Q.fileId)||null,"workspace-root":Ze.value,onSelectFile:al,onToggleFolder:md,onCreateFile:Go,onPrefetchFile:pd,onCreateFolder:Vo,onRenameItem:fd,onDeleteItem:Je,onMoveItem:bd,onRefreshWorkspace:cd,onShowToast:Ce,onContextmenuFiletree:r[32]||(r[32]=(Ye,oo)=>V(Ye,"filetree",oo))},null,8,["workspace-items","active-file-id","workspace-root"])],2),Ve(ra,{class:"workbench-tutorial-split",orientation:"horizontal",value:Hs.value,min:45,max:100,"end-min-px":Nn.value,animated:"","onUpdate:value":Na,onExpand:Fa},{default:Cn(()=>[s("div",{ref_key:"workbenchSplitRef",ref:xe,class:"workbench-split-host"},[Ve(ra,{orientation:"vertical",value:ve.value,max:100,"onUpdate:value":Tt},{default:Cn(()=>[Ve(Vg,{node:l(So)},null,8,["node"]),s("div",{class:De(["terminal-pane",{"is-focused":hn.value==="terminal"}]),onPointerdownCapture:Mt,onFocusin:Mt},[Ve(Av,{outputs:ht.value,"code-theme":$t.value,"demo-mode":!!$e.value.demoMode,onClear:r[33]||(r[33]=Ye=>ht.value=[]),onAddConsoleOutput:r[34]||(r[34]=Ye=>ht.value.push(Ye)),onAddLog:r[35]||(r[35]=Ye=>vi.value.push(Ye)),onContextmenuTerminal:r[36]||(r[36]=Ye=>V(Ye,"terminal",null,"run"))},null,8,["outputs","code-theme","demo-mode"]),r[142]||(r[142]=s("div",{class:"terminal-focus-ring","aria-hidden":"true"},null,-1))],34)]),_:1},8,["value"])],512),Ve(Kk,{"topic-id":l(cl),"code-theme":$t.value,"quiz-task":Yo.value,collapsed:zi.value,onCollapse:Ma,onReturnToQuiz:Id,onCheckAnswer:Ed,onLoadCodeToEditor:pl,onOpenQuiz:Gs,onSelectTopic:l(tr),onContextmenuTutorial:r[37]||(r[37]=Ye=>V(Ye,"tutorial"))},null,8,["topic-id","code-theme","quiz-task","collapsed","onSelectTopic"])]),_:1},8,["value","end-min-px"])]}),_:1},8,["value"])):(h(),g("main",lC,[z.value==="tutorial"?(h(),ot(uk,{key:0,ref_key:"tutorialViewRef",ref:nr,"active-topic-id-prop":l(cl),"code-theme":$t.value,mobile:N.value,dark:Qa.value,onToggleTheme:ad,onUpdateActiveTopic:l(tr),onLoadCodeToEditor:pl,onOpenEditorPane:Kn,onContextmenuTutorial:r[38]||(r[38]=Q=>V(Q,"tutorial"))},null,8,["active-topic-id-prop","code-theme","mobile","dark","onUpdateActiveTopic"])):z.value==="console"?(h(),ot(ty,{key:1,config:$e.value,logs:vi.value,"code-theme":$t.value,onAddLog:r[39]||(r[39]=Q=>vi.value.push(Q)),onClearLogs:r[40]||(r[40]=Q=>vi.value=[]),onAddConsoleOutput:r[41]||(r[41]=Q=>ht.value.push(Q)),onContextmenuTerminal:r[42]||(r[42]=Q=>V(Q,"terminal",null,"repl"))},null,8,["config","logs","code-theme"])):z.value==="packages"?(h(),ot(fb,{key:2,"workspace-files":Me.value,onAddConsoleOutput:r[43]||(r[43]=Q=>ht.value.push(Q)),onShowToast:Ce},null,8,["workspace-files"])):z.value==="settings"?(h(),ot(uI,{key:3,config:$e.value,"update-dialog-trigger":pe.value},null,8,["config","update-dialog-trigger"])):bi.value?(h(),ot(fI,{key:4,"plugin-id":bi.value.pluginId,"panel-id":bi.value.panel.id,title:bi.value.panel.title,icon:bi.value.panel.icon},null,8,["plugin-id","panel-id","title","icon"])):H("",!0)]))]),N.value?H("",!0):(h(),ot(lS,{key:1,"engine-label":Ao.value,"has-update":Va.value,"cursor-line":l(u).line,"cursor-col":l(u).col,"show-cursor":z.value==="explorer"&&!!l(qt),"plugin-items":f.value,onOpenInterpreter:r[44]||(r[44]=Q=>Ae.value=!0),onNavigateToUpdate:Lo,onOpenCommandPalette:r[45]||(r[45]=Q=>Xn.value=!0),onPluginItemClick:oe,onClick:r[46]||(r[46]=rt(()=>{},["stop"]))},null,8,["engine-label","has-update","cursor-line","cursor-col","show-cursor","plugin-items"]))]),Ve($S,{show:T.value,status:l(t)(G.value)},null,8,["show","status"]),s("m3e-dialog",{open:B.value,onCancel:r[48]||(r[48]=Q=>B.value=!1),onClosed:r[49]||(r[49]=Q=>B.value=!1)},[s("span",uC,[r[143]||(r[143]=s("span",{class:"material-symbols-rounded m3e-dialog-icon is-danger"},"warning",-1)),s("span",dC,p(l(t)("confirmDeleteTitle")),1)]),s("p",pC,p(Fe.value),1),s("div",mC,[s("m3e-button",{variant:"text",size:"small",onClick:r[47]||(r[47]=Q=>B.value=!1)},p(l(t)("cancel")),1),s("m3e-button",{class:"dialog-danger-btn",variant:"filled",size:"small",onClick:hd},p(l(t)("delete")),1)])],40,cC),s("m3e-dialog",{open:l(Ns).isOpen,onCancel:r[53]||(r[53]=(...Q)=>l(Gn)&&l(Gn)(...Q)),onClosed:r[54]||(r[54]=(...Q)=>l(Gn)&&l(Gn)(...Q))},[s("span",hC,[r[144]||(r[144]=s("span",{class:"material-symbols-rounded m3e-dialog-icon"},"save",-1)),s("span",gC,p(l(t)("unsavedChangesTitle")),1)]),s("p",vC,p(l(t)("unsavedChangesMsg").replace("{name}",l(Ns).tabName)),1),s("div",yC,[s("m3e-button",{variant:"text",size:"small",onClick:r[50]||(r[50]=(...Q)=>l(Gn)&&l(Gn)(...Q))},p(l(t)("cancel")),1),s("m3e-button",{variant:"outlined",size:"small",onClick:r[51]||(r[51]=(...Q)=>l(kn)&&l(kn)(...Q))},p(l(t)("dontSave")),1),s("m3e-button",{variant:"filled",size:"small",onClick:r[52]||(r[52]=(...Q)=>l(Bs)&&l(Bs)(...Q))},p(l(t)("save")),1)])],40,fC),s("m3e-dialog",{open:!!l(Ms),onCancel:r[57]||(r[57]=(...Q)=>l(mi)&&l(mi)(...Q)),onClosed:r[58]||(r[58]=(...Q)=>l(mi)&&l(mi)(...Q))},[s("span",_C,[r[145]||(r[145]=s("span",{class:"material-symbols-rounded m3e-dialog-icon is-danger"},"sync_problem",-1)),s("span",xC,p(l(t)("conflictTitle")),1)]),s("p",wC,p(l(n)("conflictMsg",{name:((P=l(Ms))==null?void 0:P.name)||""})),1),s("div",kC,[s("m3e-button",{variant:"text",size:"small",onClick:r[55]||(r[55]=(...Q)=>l(mi)&&l(mi)(...Q))},p(l(t)("cancel")),1),s("m3e-button",{variant:"filled",size:"small",onClick:r[56]||(r[56]=(...Q)=>l(To)&&l(To)(...Q))},p(l(t)("conflictOverwrite")),1)])],40,bC),s("m3e-dialog",{open:!!l(Un),onCancel:r[61]||(r[61]=Q=>l(ao)(!1)),onClosed:r[62]||(r[62]=Q=>l(ao)(!1))},[s("span",EC,[s("span",IC,p((Ee=l(Un))!=null&&Ee.canInstall?"download":"block"),1),s("span",SC,p((ke=l(Un))!=null&&ke.canInstall?l(t)("depsConfirmTitle"):l(t)("depsUnsupportedTitle")),1)]),(Xe=l(Un))!=null&&Xe.canInstall?(h(),g(ge,{key:0},[s("p",PC,p(l(n)("depsConfirmMsg",{packages:l(Un).packages.join("、")})),1),s("p",CC,p(l(t)("pkgConfirmRisk")),1)],64)):(h(),g(ge,{key:1},[s("p",$C,p(l(t)("depsUnsupportedMsg").replace("{packages}",((st=l(Un))==null?void 0:st.packages.join("、"))||"")),1),s("p",qC,p(O.value?l(t)("depsUnsupportedHintWeb"):l(t)("depsUnsupportedHint")),1)],64)),s("div",RC,[s("m3e-button",{variant:"text",size:"small",onClick:r[59]||(r[59]=Q=>l(ao)(!1))},p((zt=l(Un))!=null&&zt.canInstall?l(t)("cancel"):l(t)("helpGotIt")),1),(Fi=l(Un))!=null&&Fi.canInstall?(h(),g("m3e-button",{key:0,variant:"filled",size:"small",onClick:r[60]||(r[60]=Q=>l(ao)(!0))},p(l(t)("depsConfirmInstall")),1)):l(ae).available()?(h(),g("m3e-button",{key:1,variant:"outlined",size:"small",onClick:bt},[r[146]||(r[146]=s("span",{slot:"icon",class:"material-symbols-rounded"},"download",-1)),ye(" "+p(l(t)("depsInstallPython")),1)])):H("",!0)])],40,TC),s("m3e-dialog",{class:"interpreter-dialog",open:Ae.value,onCancel:r[64]||(r[64]=Q=>Ae.value=!1),onClosed:r[65]||(r[65]=Q=>Ae.value=!1)},[s("span",LC,[r[147]||(r[147]=s("span",{class:"material-symbols-rounded m3e-dialog-icon"},"terminal",-1)),s("span",zC,p(l(t)("interpreter")),1)]),s("div",OC,[s("p",DC,p(We.value||Ao.value||l(t)("engineLabelDefault")),1),O.value?(h(),g("p",NC,p(l(t)("interpreterWebOnly")),1)):H("",!0),O.value?H("",!0):(h(),g("m3e-select",{key:1,class:"theme-select",onChange:et},[s("m3e-option",{value:"auto",selected:!$e.value.interpreter||$e.value.interpreter==="auto"},p(l(t)("interpreterAuto")),9,MC),s("m3e-option",{value:"pyodide",selected:$e.value.interpreter==="pyodide"},p(l(t)("interpreterPyodide")),9,FC),s("m3e-optgroup",null,[s("span",WC,p(l(t)("interpreterLocal")),1),(h(!0),g(ge,null,Ne(l(ut).versions.value,Q=>(h(),g("m3e-option",{key:Q.id,value:Q.id,selected:$e.value.interpreter===Q.id},[s("span",BC,[s("span",null,p(Q.label),1),Q.path?(h(),g("span",jC,p(Q.path),1)):H("",!0)])],8,UC))),128))])],32)),vn.value?(h(),g("div",HC,[s("m3e-list",GC,[s("m3e-list-item",null,[r[148]||(r[148]=s("span",{slot:"leading",class:"material-symbols-rounded"},"warning",-1)),ye(" "+p(l(t)("pythonGuideTitle"))+" ",1),s("span",VC,p(Zs.value),1)]),s("div",KC,[s("m3e-select",{class:"python-guide-select",disabled:_t.value!=="idle",onChange:wi},[(h(!0),g(ge,null,Ne(ti.value,Q=>(h(),g("m3e-option",{key:Q,value:Q,selected:yn.value===Q}," Python "+p(Q),9,YC))),128))],40,QC),_t.value==="idle"?(h(),g("m3e-button",{key:0,class:"python-guide-primary",variant:"filled",size:"small",disabled:!yn.value,onClick:Uo},[r[149]||(r[149]=s("span",{slot:"icon",class:"material-symbols-rounded"},"download",-1)),ye(" "+p(l(t)("pythonGuideDownload")),1)],8,JC)):_t.value==="installing"?(h(),g("m3e-button",{key:1,class:"python-guide-secondary",variant:"outlined",size:"small",onClick:id},p(l(t)("pythonGuideRescan")),1)):(h(),g("span",XC,p(Rt.value===null?l(t)("pythonGuideDownloading"):Rt.value+"%"),1))])])])):H("",!0)]),s("div",ZC,[l(ae).available()?(h(),g("m3e-button",{key:0,variant:"outlined",size:"small",onClick:at},[r[150]||(r[150]=s("span",{slot:"icon",class:"material-symbols-rounded"},"add",-1)),ye(" "+p(l(t)("interpreterAdd")),1)])):H("",!0),s("m3e-button",{variant:"filled",size:"small",onClick:r[63]||(r[63]=Q=>Ae.value=!1)},p(l(t)("helpGotIt")),1)])],40,AC),s("m3e-dialog",{open:l(Ko).isOpen,onCancel:r[67]||(r[67]=Q=>l(Ko).isOpen=!1),onClosed:r[68]||(r[68]=Q=>l(Ko).isOpen=!1)},[s("span",t$,[r[151]||(r[151]=s("span",{class:"material-symbols-rounded m3e-dialog-icon"},"task_alt",-1)),s("span",n$,p(l(t)("quizCompareTitle")),1)]),s("div",i$,[s("div",s$,[s("p",o$,p(l(t)("quizExpectedTitle")),1),s("div",a$,[(h(!0),g(ge,null,Ne(l(ul),Q=>(h(),g("div",{key:Q.i,class:De(["quiz-compare-line",{diff:Q.diff}])},[s("span",r$,p(Q.i+1),1),s("span",l$,p(Q.expected),1)],2))),128))])]),s("div",c$,[s("p",u$,p(l(t)("quizActualTitle")),1),s("div",d$,[(h(!0),g(ge,null,Ne(l(ul),Q=>(h(),g("div",{key:Q.i,class:De(["quiz-compare-line",{diff:Q.diff}])},[s("span",p$,p(Q.i+1),1),s("span",m$,p(Q.actual),1)],2))),128))])])]),s("div",f$,[s("m3e-button",{variant:"filled",size:"small",onClick:r[66]||(r[66]=Q=>l(Ko).isOpen=!1)},p(l(t)("helpGotIt")),1)])],40,e$),s("m3e-dialog",{open:vs.value,onCancel:r[70]||(r[70]=Q=>vs.value=!1),onClosed:r[71]||(r[71]=Q=>vs.value=!1)},[s("span",g$,[r[152]||(r[152]=s("span",{class:"material-symbols-rounded m3e-dialog-icon"},"school",-1)),s("span",v$,p(l(t)("welcomeDialogTitle")),1)]),s("m3e-content-pane",y$,[s("div",b$,[s("p",_$,p(l(t)("welcomeDialogText")),1)])]),s("div",x$,[s("m3e-button",{variant:"text",size:"small",onClick:r[69]||(r[69]=Q=>vs.value=!1)},p(l(t)("enterWorkspace")),1),s("m3e-button",{variant:"filled",size:"small",onClick:od},p(l(t)("startLearning")),1)])],40,h$),s("m3e-dialog",{open:eo.value,onCancel:r[73]||(r[73]=Q=>eo.value=!1),onClosed:r[74]||(r[74]=Q=>eo.value=!1)},[s("span",k$,[r[153]||(r[153]=s("span",{class:"material-symbols-rounded m3e-dialog-icon"},"help",-1)),s("span",T$,p(l(t)("helpTitle")),1)]),s("m3e-content-pane",E$,[s("div",I$,[s("section",null,[s("h4",S$,p(l(t)("helpBasicsTitle")),1),s("p",P$,p(l(t)("helpBasicsText")),1)]),s("section",null,[s("h4",C$,p(l(t)("helpShortcutsTitle")),1),s("p",$$,p(l(t)("helpShortcutsText")),1)]),O.value?H("",!0):(h(),g("section",q$,[s("h4",R$,p(l(t)("helpConsoleTitle")),1),s("p",A$,p(l(t)("helpConsoleText")),1)])),O.value?H("",!0):(h(),g("section",L$,[s("h4",z$,p(l(t)("helpPackagesTitle")),1),s("p",O$,p(l(t)("helpPackagesText")),1)])),s("section",null,[s("h4",D$,p(l(t)("helpTutorialTitle")),1),s("p",N$,p(l(t)("helpTutorialText")),1)]),s("section",null,[s("h4",M$,p(l(t)("helpSettingsTitle")),1),s("p",F$,p(l(t)("helpSettingsText")),1)])])]),s("div",W$,[s("m3e-button",{variant:"filled",size:"small",onClick:r[72]||(r[72]=Q=>eo.value=!1)},p(l(t)("helpGotIt")),1)])],40,w$),Ve(WS,{visible:te.value.visible,x:te.value.x,y:te.value.y,type:te.value.type,"target-item":te.value.targetItem,"tab-target":te.value.tabTarget,"tab-group-id":te.value.tabGroupId,"format-disabled":!ml.value,"web-mode":O.value,"plugin-items":x.value,onClose:b,onCopy:F,onCut:r[75]||(r[75]=Q=>l(a)("cut")),onPaste:r[76]||(r[76]=Q=>l(a)("paste")),onFind:r[77]||(r[77]=Q=>l(a)("find")),onReplace:r[78]||(r[78]=Q=>l(a)("replace")),onFormat:r[79]||(r[79]=Q=>{var Ye;return(Ye=Ht.value)==null?void 0:Ye.formatDocument()}),onCommandPalette:r[80]||(r[80]=Q=>Xn.value=!0),onTabSave:r[81]||(r[81]=Q=>te.value.tabTarget&&l(pi)(te.value.tabTarget.tabId)),onTabClose:r[82]||(r[82]=Q=>te.value.tabTarget&&l(Ws)(te.value.tabTarget.tabId,te.value.tabTarget.groupId)),onTabDetach:r[83]||(r[83]=Q=>te.value.tabTarget&&Mn(te.value.tabTarget.groupId)),onTabSplit:Ld,onGroupDetach:r[84]||(r[84]=Q=>te.value.tabGroupId&&Mn(te.value.tabGroupId)),onGroupSplit:zd,onGroupClose:r[85]||(r[85]=Q=>te.value.tabGroupId&&l(fi)(te.value.tabGroupId)),onNewFile:r[86]||(r[86]=Q=>{var Ye;return Go((Ye=te.value.targetItem)!=null&&Ye.isFolder?te.value.targetItem.id:null,"untitled.py")}),onNewFolder:r[87]||(r[87]=Q=>{var Ye;return Vo((Ye=te.value.targetItem)!=null&&Ye.isFolder?te.value.targetItem.id:null,"new_folder")}),onRename:r[88]||(r[88]=Q=>{var Ye;return(Ye=k.value)==null?void 0:Ye.startRename(Q)}),onDelete:r[89]||(r[89]=Q=>Je(Q)),onRun:r[90]||(r[90]=Q=>gd(Q)),onRevealInExplorer:y,onPluginAction:me},null,8,["visible","x","y","type","target-item","tab-target","tab-group-id","format-disabled","web-mode","plugin-items"]),Ve(TS,{open:Xn.value,commands:Fo.value,onClose:r[91]||(r[91]=Q=>Xn.value=!1)},null,8,["open","commands"]),s("input",{ref_key:"openFileInputRef",ref:R,type:"file",accept:".py,.txt,.json,.md",style:{display:"none"},onChange:An},null,544),s("input",{ref_key:"openFolderInputRef",ref:M,type:"file",style:{display:"none"},webkitdirectory:"",directory:"",onChange:An},null,544)],10,iP)}}}),H$=mt(j$,[["__scopeId","data-v-31903a64"]]);Gd(H$).mount("#root");
