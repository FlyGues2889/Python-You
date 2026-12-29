var Op=Object.defineProperty;var Dp=(e,t,n)=>t in e?Op(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var He=(e,t,n)=>Dp(e,typeof t!="symbol"?t+"":t,n);import{_ as pt,w as mi,p as vn,a as Ou}from"./index.web-BUd7hiPa.js";import{d as mt,w as Fe,l as ot,p as Ht,o as f,q as at,T as Ws,j as je,x as ss,y as Xe,c as g,e as o,z as Mp,A as Pr,n as Be,h as U,r as C,B as Xa,i as L,a as Np,b as Ds,C as lt,t as p,f as Rt,v as bn,u as r,D as Pn,m as Kt,E as $t,F as Ee,g as Ue,G as Xs,H as Fp,I as Wp,k as Se,J as Du,K as Bp,L as fl,M as is,N as Mu,O as Up,P as ma,Q as jp,s as Hp,R as Gp}from"./vendor-vue-CqtVXZKg.js";import{s as Vp,i as Kp,E as Qp,p as Yp,a as Jp,g as Xp,I as Zp}from"./vendor-python-indent-DLzq97ir.js";import{H as Dn,p as em,j as tm,t as nm,a as sm,x as im,c as om,m as am}from"./vendor-highlight-BmE_BPZP.js";import"./vendor-m3e-Ael20cWA.js";const rm={key:0,class:"app-dialog-layer"},lm={class:"app-dialog-header"},cm={key:0,class:"app-dialog-actions"},Zs=[],um=mt({inheritAttrs:!1,__name:"AppDialog",props:{open:{type:Boolean},dismissible:{type:Boolean,default:!1},disableClose:{type:Boolean,default:!1}},emits:["cancel","closed"],setup(e,{emit:t}){const n=e,s=t,i=Symbol("app-dialog"),a=C(null);let c=null;const l=["a[href]","button:not([disabled])",'input:not([disabled]):not([type="hidden"])',"select:not([disabled])","textarea:not([disabled])","m3e-button:not([disabled])","m3e-icon-button:not([disabled])","m3e-fab:not([disabled])","m3e-switch:not([disabled])","m3e-checkbox:not([disabled])","m3e-radio:not([disabled])","m3e-select:not([disabled])","m3e-text-field:not([disabled])","m3e-chip:not([disabled])",'[tabindex]:not([tabindex="-1"])'].join(","),u=()=>{const T=a.value;return T?Array.from(T.querySelectorAll(l)).filter(y=>{if(y.hasAttribute("disabled")||y.getAttribute("aria-disabled")==="true")return!1;const M=y.getBoundingClientRect();return M.width>0&&M.height>0}):[]},v=T=>{var te;const y=u();if(y.length===0){T.preventDefault(),(te=a.value)==null||te.focus({preventScroll:!0});return}const M=y.indexOf(document.activeElement);let j;M===-1?j=T.shiftKey?y.length-1:0:j=(M+(T.shiftKey?-1:1)+y.length)%y.length,T.preventDefault(),y[j].focus({preventScroll:!0})},b=T=>{if(Zs[Zs.length-1]===i){if(T.key==="Escape"){T.preventDefault(),T.stopPropagation(),n.disableClose||s("cancel");return}T.key==="Tab"&&(T.stopPropagation(),v(T))}},I=()=>{!n.open||n.disableClose||s("cancel")};return Fe(()=>n.open,async T=>{if(T){Zs.push(i),c=document.activeElement instanceof HTMLElement?document.activeElement:null,window.addEventListener("keydown",b,!0),await ot();const y=a.value;if(!y)return;(u()[0]||y).focus({preventScroll:!0})}else{window.removeEventListener("keydown",b,!0);const y=Zs.indexOf(i);y!==-1&&Zs.splice(y,1),c&&c.isConnected&&c.focus({preventScroll:!0}),c=null}},{immediate:!0}),Ht(()=>{window.removeEventListener("keydown",b,!0);const T=Zs.indexOf(i);T!==-1&&Zs.splice(T,1)}),(T,y)=>(f(),at(Ws,{to:"body"},[je(ss,{name:"app-dialog",onAfterLeave:y[0]||(y[0]=M=>s("closed"))},{default:Xe(()=>[e.open?(f(),g("div",rm,[o("div",{class:"app-dialog-backdrop","aria-hidden":"true",onClick:I}),o("div",Mp({ref_key:"cardRef",ref:a},T.$attrs,{class:"app-dialog-card",role:"dialog","aria-modal":"true",tabindex:"-1"}),[o("header",lm,[Pr(T.$slots,"header",{},void 0,!0)]),o("div",{class:Be(["app-dialog-content",{"has-actions":!!T.$slots.actions}])},[Pr(T.$slots,"default",{},void 0,!0)],2),T.$slots.actions?(f(),g("footer",cm,[Pr(T.$slots,"actions",{},void 0,!0)])):U("",!0)],16)])):U("",!0)]),_:3})]))}}),gn=pt(um,[["__scopeId","data-v-159472f6"]]);class dm{constructor(){He(this,"store",{})}get length(){return Object.keys(this.store).length}clear(){this.store={}}getItem(t){return Object.prototype.hasOwnProperty.call(this.store,t)?this.store[t]:null}key(t){return Object.keys(this.store)[t]||null}removeItem(t){delete this.store[t]}setItem(t,n){this.store[t]=String(n)}}function pm(){try{if(typeof window<"u"&&window.localStorage){const e="__python_you_storage_test__";return window.localStorage.setItem(e,e),window.localStorage.removeItem(e),window.localStorage}}catch{}return new dm}const We=pm();function mm(e,t,n,s){if(typeof t=="function"?e!==t||!s:!t.has(e))throw new TypeError("Cannot read private member from an object whose class did not declare it");return n==="m"?s:n==="a"?s.call(e):s?s.value:t.get(e)}function fm(e,t,n,s,i){if(typeof t=="function"?e!==t||!0:!t.has(e))throw new TypeError("Cannot write private member to an object whose class did not declare it");return t.set(e,n),n}var wa;const Mn="__TAURI_TO_IPC_KEY__";function hm(e,t=!1){return window.__TAURI_INTERNALS__.transformCallback(e,t)}async function ee(e,t={},n){return window.__TAURI_INTERNALS__.invoke(e,t,n)}class gm{get rid(){return mm(this,wa,"f")}constructor(t){wa.set(this,void 0),fm(this,wa,t)}async close(){return ee("plugin:resources|close",{rid:this.rid})}}wa=new WeakMap;let vm=class xa extends gm{constructor(t){super(t)}static async new(t,n,s){return ee("plugin:image|new",{rgba:za(t),width:n,height:s}).then(i=>new xa(i))}static async fromBytes(t){return ee("plugin:image|from_bytes",{bytes:za(t)}).then(n=>new xa(n))}static async fromPath(t){return ee("plugin:image|from_path",{path:t}).then(n=>new xa(n))}async rgba(){return ee("plugin:image|rgba",{rid:this.rid}).then(t=>new Uint8Array(t))}async size(){return ee("plugin:image|size",{rid:this.rid})}};function za(e){return e==null?null:typeof e=="string"?e:e instanceof vm?e.rid:e}var Yl;(function(e){e.Nsis="nsis",e.Msi="msi",e.Deb="deb",e.Rpm="rpm",e.AppImage="appimage",e.App="app"})(Yl||(Yl={}));async function ym(){return ee("plugin:app|version")}var sn;(function(e){e.WINDOW_RESIZED="tauri://resize",e.WINDOW_MOVED="tauri://move",e.WINDOW_CLOSE_REQUESTED="tauri://close-requested",e.WINDOW_DESTROYED="tauri://destroyed",e.WINDOW_FOCUS="tauri://focus",e.WINDOW_BLUR="tauri://blur",e.WINDOW_SCALE_FACTOR_CHANGED="tauri://scale-change",e.WINDOW_THEME_CHANGED="tauri://theme-changed",e.WINDOW_CREATED="tauri://window-created",e.WINDOW_SUSPENDED="tauri://suspended",e.WINDOW_RESUMED="tauri://resumed",e.WEBVIEW_CREATED="tauri://webview-created",e.DRAG_ENTER="tauri://drag-enter",e.DRAG_OVER="tauri://drag-over",e.DRAG_DROP="tauri://drag-drop",e.DRAG_LEAVE="tauri://drag-leave"})(sn||(sn={}));async function Nu(e,t){window.__TAURI_EVENT_PLUGIN_INTERNALS__.unregisterListener(e,t),await ee("plugin:event|unlisten",{event:e,eventId:t})}async function Un(e,t,n){var s;const i=typeof(n==null?void 0:n.target)=="string"?{kind:"AnyLabel",label:n.target}:(s=n==null?void 0:n.target)!==null&&s!==void 0?s:{kind:"Any"};return ee("plugin:event|listen",{event:e,target:i,handler:hm(t)}).then(a=>async()=>Nu(e,a))}async function hl(e,t,n){return Un(e,s=>{Nu(e,s.id),t(s)},n)}async function gl(e,t){await ee("plugin:event|emit",{event:e,payload:t})}async function Fu(e,t,n){await ee("plugin:event|emit_to",{target:typeof e=="string"?{kind:"AnyLabel",label:e}:e,event:t,payload:n})}class Wu{constructor(...t){this.type="Logical",t.length===1?"Logical"in t[0]?(this.width=t[0].Logical.width,this.height=t[0].Logical.height):(this.width=t[0].width,this.height=t[0].height):(this.width=t[0],this.height=t[1])}toPhysical(t){return new Gi(this.width*t,this.height*t)}[Mn](){return{width:this.width,height:this.height}}toJSON(){return this[Mn]()}}class Gi{constructor(...t){this.type="Physical",t.length===1?"Physical"in t[0]?(this.width=t[0].Physical.width,this.height=t[0].Physical.height):(this.width=t[0].width,this.height=t[0].height):(this.width=t[0],this.height=t[1])}toLogical(t){return new Wu(this.width/t,this.height/t)}[Mn](){return{width:this.width,height:this.height}}toJSON(){return this[Mn]()}}class Ls{constructor(t){this.size=t}toLogical(t){return this.size instanceof Wu?this.size:this.size.toLogical(t)}toPhysical(t){return this.size instanceof Gi?this.size:this.size.toPhysical(t)}[Mn](){return{[`${this.size.type}`]:{width:this.size.width,height:this.size.height}}}toJSON(){return this[Mn]()}}class Bu{constructor(...t){this.type="Logical",t.length===1?"Logical"in t[0]?(this.x=t[0].Logical.x,this.y=t[0].Logical.y):(this.x=t[0].x,this.y=t[0].y):(this.x=t[0],this.y=t[1])}toPhysical(t){return new zn(this.x*t,this.y*t)}[Mn](){return{x:this.x,y:this.y}}toJSON(){return this[Mn]()}}class zn{constructor(...t){this.type="Physical",t.length===1?"Physical"in t[0]?(this.x=t[0].Physical.x,this.y=t[0].Physical.y):(this.x=t[0].x,this.y=t[0].y):(this.x=t[0],this.y=t[1])}toLogical(t){return new Bu(this.x/t,this.y/t)}[Mn](){return{x:this.x,y:this.y}}toJSON(){return this[Mn]()}}class Wi{constructor(t){this.position=t}toLogical(t){return this.position instanceof Bu?this.position:this.position.toLogical(t)}toPhysical(t){return this.position instanceof zn?this.position:this.position.toPhysical(t)}[Mn](){return{[`${this.position.type}`]:{x:this.position.x,y:this.position.y}}}toJSON(){return this[Mn]()}}var Yr;(function(e){e[e.Critical=1]="Critical",e[e.Informational=2]="Informational"})(Yr||(Yr={}));class bm{constructor(t){this._preventDefault=!1,this.event=t.event,this.id=t.id}preventDefault(){this._preventDefault=!0}isPreventDefault(){return this._preventDefault}}var Jl;(function(e){e.None="none",e.Normal="normal",e.Indeterminate="indeterminate",e.Paused="paused",e.Error="error"})(Jl||(Jl={}));function zs(){return new Za(window.__TAURI_INTERNALS__.metadata.currentWindow.label,{skip:!0})}async function Cr(){return ee("plugin:window|get_all_windows").then(e=>e.map(t=>new Za(t,{skip:!0})))}const $r=["tauri://created","tauri://error"];class Za{constructor(t,n={}){var s;this.label=t,this.listeners=Object.create(null),n!=null&&n.skip||ee("plugin:window|create",{options:{...n,parent:typeof n.parent=="string"?n.parent:(s=n.parent)===null||s===void 0?void 0:s.label,label:t}}).then(async()=>this.emit("tauri://created")).catch(async i=>this.emit("tauri://error",i))}static async getByLabel(t){var n;return(n=(await Cr()).find(s=>s.label===t))!==null&&n!==void 0?n:null}static getCurrent(){return zs()}static async getAll(){return Cr()}static async getFocusedWindow(){for(const t of await Cr())if(await t.isFocused())return t;return null}async listen(t,n){return this._handleTauriEvent(t,n)?()=>{const s=this.listeners[t];s.splice(s.indexOf(n),1)}:Un(t,n,{target:{kind:"Window",label:this.label}})}async once(t,n){return this._handleTauriEvent(t,n)?()=>{const s=this.listeners[t];s.splice(s.indexOf(n),1)}:hl(t,n,{target:{kind:"Window",label:this.label}})}async emit(t,n){if($r.includes(t)){for(const s of this.listeners[t]||[])s({event:t,id:-1,payload:n});return}return gl(t,n)}async emitTo(t,n,s){if($r.includes(n)){for(const i of this.listeners[n]||[])i({event:n,id:-1,payload:s});return}return Fu(t,n,s)}_handleTauriEvent(t,n){return $r.includes(t)?(t in this.listeners?this.listeners[t].push(n):this.listeners[t]=[n],!0):!1}async scaleFactor(){return ee("plugin:window|scale_factor",{label:this.label})}async innerPosition(){return ee("plugin:window|inner_position",{label:this.label}).then(t=>new zn(t))}async outerPosition(){return ee("plugin:window|outer_position",{label:this.label}).then(t=>new zn(t))}async innerSize(){return ee("plugin:window|inner_size",{label:this.label}).then(t=>new Gi(t))}async outerSize(){return ee("plugin:window|outer_size",{label:this.label}).then(t=>new Gi(t))}async isFullscreen(){return ee("plugin:window|is_fullscreen",{label:this.label})}async isMinimized(){return ee("plugin:window|is_minimized",{label:this.label})}async isMaximized(){return ee("plugin:window|is_maximized",{label:this.label})}async isFocused(){return ee("plugin:window|is_focused",{label:this.label})}async isDecorated(){return ee("plugin:window|is_decorated",{label:this.label})}async isResizable(){return ee("plugin:window|is_resizable",{label:this.label})}async isMaximizable(){return ee("plugin:window|is_maximizable",{label:this.label})}async isMinimizable(){return ee("plugin:window|is_minimizable",{label:this.label})}async isClosable(){return ee("plugin:window|is_closable",{label:this.label})}async isVisible(){return ee("plugin:window|is_visible",{label:this.label})}async title(){return ee("plugin:window|title",{label:this.label})}async theme(){return ee("plugin:window|theme",{label:this.label})}async isAlwaysOnTop(){return ee("plugin:window|is_always_on_top",{label:this.label})}async activityName(){return ee("plugin:window|activity_name",{label:this.label})}async sceneIdentifier(){return ee("plugin:window|scene_identifier",{label:this.label})}async center(){return ee("plugin:window|center",{label:this.label})}async requestUserAttention(t){let n=null;return t&&(t===Yr.Critical?n={type:"Critical"}:n={type:"Informational"}),ee("plugin:window|request_user_attention",{label:this.label,value:n})}async setResizable(t){return ee("plugin:window|set_resizable",{label:this.label,value:t})}async setEnabled(t){return ee("plugin:window|set_enabled",{label:this.label,value:t})}async isEnabled(){return ee("plugin:window|is_enabled",{label:this.label})}async setMaximizable(t){return ee("plugin:window|set_maximizable",{label:this.label,value:t})}async setMinimizable(t){return ee("plugin:window|set_minimizable",{label:this.label,value:t})}async setClosable(t){return ee("plugin:window|set_closable",{label:this.label,value:t})}async setTitle(t){return ee("plugin:window|set_title",{label:this.label,value:t})}async maximize(){return ee("plugin:window|maximize",{label:this.label})}async unmaximize(){return ee("plugin:window|unmaximize",{label:this.label})}async toggleMaximize(){return ee("plugin:window|toggle_maximize",{label:this.label})}async minimize(){return ee("plugin:window|minimize",{label:this.label})}async unminimize(){return ee("plugin:window|unminimize",{label:this.label})}async show(){return ee("plugin:window|show",{label:this.label})}async hide(){return ee("plugin:window|hide",{label:this.label})}async close(){return ee("plugin:window|close",{label:this.label})}async destroy(){return ee("plugin:window|destroy",{label:this.label})}async setDecorations(t){return ee("plugin:window|set_decorations",{label:this.label,value:t})}async setShadow(t){return ee("plugin:window|set_shadow",{label:this.label,value:t})}async setEffects(t){return ee("plugin:window|set_effects",{label:this.label,value:t})}async clearEffects(){return ee("plugin:window|set_effects",{label:this.label,value:null})}async setAlwaysOnTop(t){return ee("plugin:window|set_always_on_top",{label:this.label,value:t})}async setAlwaysOnBottom(t){return ee("plugin:window|set_always_on_bottom",{label:this.label,value:t})}async setContentProtected(t){return ee("plugin:window|set_content_protected",{label:this.label,value:t})}async setSize(t){return ee("plugin:window|set_size",{label:this.label,value:t instanceof Ls?t:new Ls(t)})}async setMinSize(t){return ee("plugin:window|set_min_size",{label:this.label,value:t instanceof Ls?t:t?new Ls(t):null})}async setMaxSize(t){return ee("plugin:window|set_max_size",{label:this.label,value:t instanceof Ls?t:t?new Ls(t):null})}async setSizeConstraints(t){function n(s){return s?{Logical:s}:null}return ee("plugin:window|set_size_constraints",{label:this.label,value:{minWidth:n(t==null?void 0:t.minWidth),minHeight:n(t==null?void 0:t.minHeight),maxWidth:n(t==null?void 0:t.maxWidth),maxHeight:n(t==null?void 0:t.maxHeight)}})}async setPosition(t){return ee("plugin:window|set_position",{label:this.label,value:t instanceof Wi?t:new Wi(t)})}async setFullscreen(t){return ee("plugin:window|set_fullscreen",{label:this.label,value:t})}async setSimpleFullscreen(t){return ee("plugin:window|set_simple_fullscreen",{label:this.label,value:t})}async setFocus(){return ee("plugin:window|set_focus",{label:this.label})}async setFocusable(t){return ee("plugin:window|set_focusable",{label:this.label,value:t})}async setIcon(t){return ee("plugin:window|set_icon",{label:this.label,value:za(t)})}async setSkipTaskbar(t){return ee("plugin:window|set_skip_taskbar",{label:this.label,value:t})}async setCursorGrab(t){return ee("plugin:window|set_cursor_grab",{label:this.label,value:t})}async setCursorVisible(t){return ee("plugin:window|set_cursor_visible",{label:this.label,value:t})}async setCursorIcon(t){return ee("plugin:window|set_cursor_icon",{label:this.label,value:t})}async setBackgroundColor(t){return ee("plugin:window|set_background_color",{color:t})}async setCursorPosition(t){return ee("plugin:window|set_cursor_position",{label:this.label,value:t instanceof Wi?t:new Wi(t)})}async setIgnoreCursorEvents(t){return ee("plugin:window|set_ignore_cursor_events",{label:this.label,value:t})}async startDragging(){return ee("plugin:window|start_dragging",{label:this.label})}async startResizeDragging(t){return ee("plugin:window|start_resize_dragging",{label:this.label,value:t})}async setBadgeCount(t){return ee("plugin:window|set_badge_count",{label:this.label,value:t})}async setBadgeLabel(t){return ee("plugin:window|set_badge_label",{label:this.label,value:t})}async setOverlayIcon(t){return ee("plugin:window|set_overlay_icon",{label:this.label,value:t?za(t):void 0})}async setProgressBar(t){return ee("plugin:window|set_progress_bar",{label:this.label,value:t})}async setVisibleOnAllWorkspaces(t){return ee("plugin:window|set_visible_on_all_workspaces",{label:this.label,value:t})}async setTitleBarStyle(t){return ee("plugin:window|set_title_bar_style",{label:this.label,value:t})}async setTheme(t){return ee("plugin:window|set_theme",{label:this.label,value:t})}async onResized(t){return this.listen(sn.WINDOW_RESIZED,n=>{n.payload=new Gi(n.payload),t(n)})}async onMoved(t){return this.listen(sn.WINDOW_MOVED,n=>{n.payload=new zn(n.payload),t(n)})}async onCloseRequested(t){return this.listen(sn.WINDOW_CLOSE_REQUESTED,async n=>{const s=new bm(n);await t(s),s.isPreventDefault()||await this.destroy()})}async onDragDropEvent(t){const n=await this.listen(sn.DRAG_ENTER,c=>{t({...c,payload:{type:"enter",paths:c.payload.paths,position:new zn(c.payload.position)}})}),s=await this.listen(sn.DRAG_OVER,c=>{t({...c,payload:{type:"over",position:new zn(c.payload.position)}})}),i=await this.listen(sn.DRAG_DROP,c=>{t({...c,payload:{type:"drop",paths:c.payload.paths,position:new zn(c.payload.position)}})}),a=await this.listen(sn.DRAG_LEAVE,c=>{t({...c,payload:{type:"leave"}})});return()=>{n(),i(),s(),a()}}async onFocusChanged(t){const n=await this.listen(sn.WINDOW_FOCUS,i=>{t({...i,payload:!0})}),s=await this.listen(sn.WINDOW_BLUR,i=>{t({...i,payload:!1})});return()=>{n(),s()}}async onScaleChanged(t){return this.listen(sn.WINDOW_SCALE_FACTOR_CHANGED,t)}async onThemeChanged(t){return this.listen(sn.WINDOW_THEME_CHANGED,t)}}var Xl;(function(e){e.Disabled="disabled",e.Throttle="throttle",e.Suspend="suspend"})(Xl||(Xl={}));var Zl;(function(e){e.Default="default",e.FluentOverlay="fluentOverlay"})(Zl||(Zl={}));var ec;(function(e){e.AppearanceBased="appearanceBased",e.Light="light",e.Dark="dark",e.MediumLight="mediumLight",e.UltraDark="ultraDark",e.Titlebar="titlebar",e.Selection="selection",e.Menu="menu",e.Popover="popover",e.Sidebar="sidebar",e.HeaderView="headerView",e.Sheet="sheet",e.WindowBackground="windowBackground",e.HudWindow="hudWindow",e.FullScreenUI="fullScreenUI",e.Tooltip="tooltip",e.ContentBackground="contentBackground",e.UnderWindowBackground="underWindowBackground",e.UnderPageBackground="underPageBackground",e.Mica="mica",e.Blur="blur",e.Acrylic="acrylic",e.Tabbed="tabbed",e.TabbedDark="tabbedDark",e.TabbedLight="tabbedLight"})(ec||(ec={}));var tc;(function(e){e.FollowsWindowActiveState="followsWindowActiveState",e.Active="active",e.Inactive="inactive"})(tc||(tc={}));function Uu(){return new vl(zs(),window.__TAURI_INTERNALS__.metadata.currentWebview.label,{skip:!0})}async function nc(){return ee("plugin:webview|get_all_webviews").then(e=>e.map(t=>new vl(new Za(t.windowLabel,{skip:!0}),t.label,{skip:!0})))}const qr=["tauri://created","tauri://error"];class vl{constructor(t,n,s){this.window=t,this.label=n,this.listeners=Object.create(null),s!=null&&s.skip||ee("plugin:webview|create_webview",{windowLabel:t.label,options:{...s,label:n}}).then(async()=>this.emit("tauri://created")).catch(async i=>this.emit("tauri://error",i))}static async getByLabel(t){var n;return(n=(await nc()).find(s=>s.label===t))!==null&&n!==void 0?n:null}static getCurrent(){return Uu()}static async getAll(){return nc()}async listen(t,n){return this._handleTauriEvent(t,n)?()=>{const s=this.listeners[t];s.splice(s.indexOf(n),1)}:Un(t,n,{target:{kind:"Webview",label:this.label}})}async once(t,n){return this._handleTauriEvent(t,n)?()=>{const s=this.listeners[t];s.splice(s.indexOf(n),1)}:hl(t,n,{target:{kind:"Webview",label:this.label}})}async emit(t,n){if(qr.includes(t)){for(const s of this.listeners[t]||[])s({event:t,id:-1,payload:n});return}return gl(t,n)}async emitTo(t,n,s){if(qr.includes(n)){for(const i of this.listeners[n]||[])i({event:n,id:-1,payload:s});return}return Fu(t,n,s)}_handleTauriEvent(t,n){return qr.includes(t)?(t in this.listeners?this.listeners[t].push(n):this.listeners[t]=[n],!0):!1}async position(){return ee("plugin:webview|webview_position",{label:this.label}).then(t=>new zn(t))}async size(){return ee("plugin:webview|webview_size",{label:this.label}).then(t=>new Gi(t))}async close(){return ee("plugin:webview|webview_close",{label:this.label})}async setSize(t){return ee("plugin:webview|set_webview_size",{label:this.label,value:t instanceof Ls?t:new Ls(t)})}async setPosition(t){return ee("plugin:webview|set_webview_position",{label:this.label,value:t instanceof Wi?t:new Wi(t)})}async setFocus(){return ee("plugin:webview|set_webview_focus",{label:this.label})}async setAutoResize(t){return ee("plugin:webview|set_webview_auto_resize",{label:this.label,value:t})}async hide(){return ee("plugin:webview|webview_hide",{label:this.label})}async show(){return ee("plugin:webview|webview_show",{label:this.label})}async setZoom(t){return ee("plugin:webview|set_webview_zoom",{label:this.label,value:t})}async reparent(t){return ee("plugin:webview|reparent",{label:this.label,window:typeof t=="string"?t:t.label})}async clearAllBrowsingData(){return ee("plugin:webview|clear_all_browsing_data")}async setBackgroundColor(t){return ee("plugin:webview|set_webview_background_color",{color:t})}async onDragDropEvent(t){const n=await this.listen(sn.DRAG_ENTER,c=>{t({...c,payload:{type:"enter",paths:c.payload.paths,position:new zn(c.payload.position)}})}),s=await this.listen(sn.DRAG_OVER,c=>{t({...c,payload:{type:"over",position:new zn(c.payload.position)}})}),i=await this.listen(sn.DRAG_DROP,c=>{t({...c,payload:{type:"drop",paths:c.payload.paths,position:new zn(c.payload.position)}})}),a=await this.listen(sn.DRAG_LEAVE,c=>{t({...c,payload:{type:"leave"}})});return()=>{n(),i(),s(),a()}}}function _m(){const e=Uu();return new Qi(e.label,{skip:!0})}async function sc(){return ee("plugin:window|get_all_windows").then(e=>e.map(t=>new Qi(t,{skip:!0})))}class Qi{constructor(t,n={}){var s;this.label=t,this.listeners=Object.create(null),n!=null&&n.skip||ee("plugin:webview|create_webview_window",{options:{...n,parent:typeof n.parent=="string"?n.parent:(s=n.parent)===null||s===void 0?void 0:s.label,label:t}}).then(async()=>this.emit("tauri://created")).catch(async i=>this.emit("tauri://error",i))}static async getByLabel(t){var n;const s=(n=(await sc()).find(i=>i.label===t))!==null&&n!==void 0?n:null;return s?new Qi(s.label,{skip:!0}):null}static getCurrent(){return _m()}static async getAll(){return sc()}async listen(t,n){return this._handleTauriEvent(t,n)?()=>{const s=this.listeners[t];s.splice(s.indexOf(n),1)}:Un(t,n,{target:{kind:"WebviewWindow",label:this.label}})}async once(t,n){return this._handleTauriEvent(t,n)?()=>{const s=this.listeners[t];s.splice(s.indexOf(n),1)}:hl(t,n,{target:{kind:"WebviewWindow",label:this.label}})}async setBackgroundColor(t){return ee("plugin:window|set_background_color",{color:t}).then(()=>ee("plugin:webview|set_webview_background_color",{color:t}))}}wm(Qi,[Za,vl]);function wm(e,t){(Array.isArray(t)?t:[t]).forEach(n=>{Object.getOwnPropertyNames(n.prototype).forEach(s=>{var i;typeof e.prototype=="object"&&e.prototype&&s in e.prototype||Object.defineProperty(e.prototype,s,(i=Object.getOwnPropertyDescriptor(n.prototype,s))!==null&&i!==void 0?i:Object.create(null))})})}async function ic(e={}){return typeof e=="object"&&Object.freeze(e),await ee("plugin:dialog|open",{options:e})}async function xm(e={}){return typeof e=="object"&&Object.freeze(e),await ee("plugin:dialog|save",{options:e})}async function km(e,t){await ee("plugin:opener|open_url",{url:e,with:t})}const me={available(){return typeof window<"u"&&"__TAURI_INTERNALS__"in window},appVersion(){return ym()},pickFolder(){return ic({directory:!0,multiple:!1})},pickFile(e){return ic({multiple:!1,filters:e})},openUrl(e){return this.available()?km(e):(window.open(e,"_blank","noopener,noreferrer"),Promise.resolve())},openPath(e){return this.available()?ee("open_local_path",{path:e,reveal:!1}):Promise.resolve()},revealItemInDir(e){return this.available()?ee("open_local_path",{path:e,reveal:!0}):Promise.resolve()},windowMinimize(){return zs().minimize()},windowToggleMaximize(){return zs().toggleMaximize()},windowIsMaximized(){return zs().isMaximized()},windowSetTitle(e){return zs().setTitle(e)},windowClose(){return zs().close()},onWindowResized(e){return zs().onResized(()=>e())},emitEvent(e,t){return gl(e,t)},listenEvent(e,t){return Un(e,n=>t(n.payload))},openDetachedWindow(e,t){const n=new Qi(e,t);return new Promise((s,i)=>{n.once("tauri://created",()=>s()),n.once("tauri://error",a=>i(a))})},checkUpdate(){return ee("check_update")},downloadUpdate(e,t){return ee("download_update",{urls:e,expectedSha256:t})},cancelUpdateDownload(){return ee("cancel_update_download")},replaceAndRestart(){return ee("replace_and_restart")},onUpdateProgress(e){return Un("download-progress",t=>e(t.payload))},readDirectory(e){return ee("fs_read_directory",{path:e})},listPluginFolders(e){return ee("fs_list_plugin_folders",{path:e})},readFile(e){return ee("fs_read_file",{path:e})},readFileEx(e){return ee("fs_read_file_ex",{path:e})},readFileChunk(e,t){return ee("fs_read_file_chunk",{path:e,offset:t})},writeFile(e,t){return ee("fs_write_file",{path:e,content:t})},statMtime(e){return ee("fs_stat_mtime",{path:e})},scanWorkspace(e=!1){return ee("fs_scan_workspace",{refresh:e})},scanDirs(e){return ee("fs_scan_dirs",{dirs:e})},startWorkspaceWatch(){return ee("workspace_watch_start")},stopWorkspaceWatch(){return ee("workspace_watch_stop")},workspaceIndexState(){return ee("workspace_index_state")},listDirFromIndex(e){return ee("workspace_list_dir",{rel:e})},onWorkspaceDiff(e){return Un("workspace-diff",t=>e(t.payload))},onWorkspaceStale(e){return Un("workspace-stale",t=>e(t.payload))},onWorkspaceIndexReady(e){return Un("workspace-index-ready",t=>e(t.payload))},createDir(e,t){return ee("fs_create_dir",{parentPath:e,name:t})},renamePath(e,t){return ee("fs_rename",{path:e,newName:t})},movePath(e,t){return ee("fs_move",{path:e,targetDir:t})},deletePath(e){return ee("fs_delete",{path:e})},materializeWorkspace(e){return ee("fs_materialize_workspace",{items:e})},exportFile(e,t){return ee("fs_export_file",{name:e,content:t})},saveAs(e,t,n){return xm({defaultPath:e,filters:[{name:n,extensions:t}]})},ensureDefaultWorkspace(){return ee("ensure_default_workspace")},setWorkspaceRoot(e){return ee("set_workspace_root",{path:e})},ensurePluginsDir(){return ee("ensure_plugins_dir")},openPluginDir(e){return ee("open_plugin_dir",{path:e??null})},detectPython(){return ee("python_detect")},selectPython(e){return ee("python_select",{id:e})},runPython(e,t){return ee("python_run",{code:e,cwd:t||null})},checkPython(e){return ee("python_check",{code:e})},lintPython(e){return ee("python_lint",{code:e})},stopPython(){return ee("python_stop")},stopRepl(e="repl"){return ee("python_repl_stop",{session:e})},replStart(e,t,n="repl"){return ee("python_repl_start",{cwd:e||null,hook:t||null,session:n})},replInput(e,t="repl"){return ee("python_repl_input",{line:e,session:t})},runPythonInput(e){return ee("python_run_input",{line:e})},interruptPython(e,t){return ee("python_interrupt",{session:e,nudge:t})},pipInstall(e){return ee("python_pip_install",{pkg:e})},pipUninstall(e){return ee("python_pip_uninstall",{pkg:e})},pipList(){return ee("python_pip_list")},pipInstallFile(e){return ee("python_pip_install_file",{path:e})},addInterpreter(e){return ee("python_add_interpreter",{path:e})},listPythonInstallers(){return ee("list_python_installers")},downloadPythonInstaller(e){return ee("download_python_installer",{version:e})},runPythonInstaller(e){return ee("run_python_installer",{path:e})},onPythonDownloadProgress(e){return Un("python-download-progress",t=>e(t.payload))},onPythonEvent(e){return Un("py-output",t=>e(t.payload))}};function ii(e,t=null,n=""){return e.map(s=>{const i=`${n}/${s.name}`,a=yl(i);return s.isFolder?{id:a,name:s.name,path:i,isFolder:!0,parentId:t,isOpen:!1,children:s.children?ii(s.children,a,i):void 0}:{id:a,name:s.name,path:i,isFolder:!1,content:s.content??"",parentId:t}})}function yl(e){return`n:${e}`}function Tm(e,t=null){return e.map(n=>{const s=n.path.split("/").filter(Boolean).pop()||n.path,i={id:yl(n.path),name:s,path:n.path,isFolder:n.isFolder,parentId:t};return n.isFolder||(i.content="",i.mtime=n.mtime),i})}function Pt(e,t){return e.replace(/[\\/]+$/,"")+t}const Sm=C(!1);function ju(e,t){return e==="system"?t==="dark"||t==="system"&&Sm.value?"github-dark":"github-light":e||"github-dark"}const oc="python_you_config",Rr={themeMode:"dark",fontSize:15,tabSize:4,wordWrap:!0,autoSave:!0,showLineNumbers:!0,codeTheme:"github-dark",contrastLevel:"low",enableWheelZoom:!0,autoPairQuotes:!0,demoMode:!1,disableUpdateCheck:!1,updateSource:"auto",detachedKeepLayout:!1,interpreter:"auto",diagnosticsEnabled:!0,diagnosticsLevel:"syntax"},Em=Xa("config",()=>{const e=C({...Rr}),t=C(!1),n=L(()=>ju(e.value.codeTheme,e.value.themeMode)),s=()=>{var I;const l=typeof window<"u"&&typeof window.matchMedia=="function",u=l&&window.matchMedia("(prefers-color-scheme: dark)").matches,v=e.value.themeMode==="dark"||e.value.themeMode==="system"&&u;if(t.value=v,!l||!((I=window.document)!=null&&I.documentElement))return;const b=window.document.documentElement;b.classList.toggle("dark",v),b.dataset.contrast=e.value.contrastLevel||"low"},i=()=>{const l=We.getItem(oc);if(l)try{e.value={...e.value,...JSON.parse(l)}}catch{}e.value.fontSize=Math.min(24,Math.max(12,Number(e.value.fontSize)||Rr.fontSize)),!me.available()&&e.value.interpreter!=="pyodide"&&(e.value.interpreter="pyodide"),s()};return Fe(e,l=>{We.setItem(oc,JSON.stringify(l)),s()},{deep:!0}),{config:e,isDarkAppearance:t,resolvedCodeTheme:n,hydrate:i,applyTheme:s,toggleAppTheme:()=>{e.value.themeMode=t.value?"light":"dark"},changeFontSize:l=>{const u=e.value.fontSize||Rr.fontSize;e.value.fontSize=Math.min(24,Math.max(12,u+l))}}}),ac=50,Im=4e3,bs=C([]),vs=C(null),ri=C(0);let Pm=1,Ns=null;const Oa=[],bl=()=>{if(Oa.length===0){vs.value=null;return}const e=Oa.shift();vs.value=e,!e.action&&(Ns=setTimeout(()=>{Ns=null,bl()},Im))},ns=(e,t,n)=>{const s={id:Pm++,message:e,timestamp:Date.now(),action:t||void 0,actionCallback:n||null};bs.value.unshift(s),ri.value+=1,bs.value.length>ac&&(bs.value=bs.value.slice(0,ac)),Oa.push(s),vs.value===null&&bl()},rc=()=>{Ns!==null&&(clearTimeout(Ns),Ns=null),bl()},lc=()=>{ri.value=0},cc=()=>{bs.value=[],ri.value=0,Oa.length=0,Ns!==null&&(clearTimeout(Ns),Ns=null),vs.value=null},uc=e=>{e.actionCallback&&e.actionCallback()},Hu=Xa("ui",()=>{const e=C("explorer"),t=C("editor");return{activeNavTab:e,focusedArea:t,setActiveNavTab:a=>{e.value=a},showToast:(a,c,l)=>{ns(a,c,l)},focusTerminal:()=>{t.value="terminal"}}}),Cm="python_you_workspace",Gu=Xa("workspace",()=>{const e=C([]),t=C(null),n=C([]);return Fe(e,s=>{t.value||We.setItem(Cm,JSON.stringify(s))},{deep:!0}),{workspaceItems:e,workspaceRootPath:t,consoleOutputs:n}});function oi(e,t){for(const n of e){if(n.id===t)return n;if(n.isFolder&&n.children){const s=oi(n.children,t);if(s)return s}}return null}function Ao(e,t){for(const n of e){if(n.path===t&&!n.isFolder)return n;if(n.isFolder&&n.children){const s=Ao(n.children,t);if(s)return s}}return null}async function _l(e,t,n){for(const s of e){if(s.path===t&&!s.isFolder)return s;if(s.isFolder&&(t.startsWith(s.path+"/")||t.startsWith(s.path+"\\"))){if(s.children===void 0)try{const a=await me.readDirectory(Pt(n,s.path));s.children=ii(a,s.id,s.path)}catch{s.children=[]}const i=await _l(s.children||[],t,n);if(i)return i}}return null}const $m=8*1024*1024;class qm{constructor(t=$m){He(this,"entries",new Map);He(this,"bytes",0);this.limitBytes=t}get size(){return this.bytes}get count(){return this.entries.size}set(t,n){if(n.content.length>this.limitBytes)return;const s=this.entries.get(t);for(s&&(this.bytes-=s.content.length,this.entries.delete(t)),this.entries.set(t,n),this.bytes+=n.content.length;this.bytes>this.limitBytes&&this.entries.size>1;){const i=this.entries.keys().next().value;if(i===void 0)break;const a=this.entries.get(i);a&&(this.bytes-=a.content.length),this.entries.delete(i)}}take(t,n={}){const s=this.entries.get(t);return s?n.mtime!==void 0&&n.mtime!==s.mtime||n.size!==void 0&&n.size!==0&&n.size!==s.size?(this.bytes-=s.content.length,this.entries.delete(t),null):(this.entries.delete(t),this.entries.set(t,s),s):null}peek(t){return this.entries.get(t)??null}delete(t){const n=this.entries.get(t);n&&(this.bytes-=n.content.length,this.entries.delete(t))}clear(){this.entries.clear(),this.bytes=0}}const Da=new qm;let Eo=null,Ar=null;const fa=new Set;function Rm(e,t,n=120){!e||Da.peek(e)||fa.has(e)||Ar===e&&Eo!==null||(Eo!==null&&clearTimeout(Eo),Ar=e,Eo=setTimeout(()=>{Eo=null,Ar=null,!fa.has(e)&&(fa.add(e),t().then(s=>Da.set(e,s)).catch(()=>{}).finally(()=>fa.delete(e)))},n))}const wl={navTutorial:"学习",navConsole:"交互终端",navPackages:"扩展包",navSettings:"设置",explorer:"代码编辑",minimize:"最小化",maximize:"最大化",restoreWindow:"还原",close:"关闭",enterFullscreen:"进入全屏",exitFullscreen:"退出全屏",fileMenu:"文件",editMenu:"编辑",layoutMenu:"布局",newFile:"新建文件",newFolder:"新建文件夹",openFile:"打开文件",openFolder:"打开文件夹",save:"保存",downloadFile:"导出文件",copy:"复制",copyTerminalInfo:"复制终端信息",cut:"剪切",paste:"粘贴",find:"查找",replace:"替换",settingsNavEditor:"编辑器",settingsNavApplication:"应用程序",settingsNavRuntime:"Python 引擎",settingsNavPlugins:"插件",settingsNavAbout:"关于",settingsNavData:"数据",settingsPageEditorSubtitle:"字号、缩放与缩进",settingsPageApplicationSubtitle:"外观主题、界面对比度与分离窗口",settingsPageApplicationSubtitleWeb:"外观主题与界面对比度",settingsPageRuntimeSubtitle:"管理解释器与演示模式",settingsPagePluginsSubtitle:"管理插件",settingsPageAboutSubtitle:"版本信息与更新",settingsPageAboutSubtitleWeb:"版本信息",settingsPageDataSubtitle:"清除保存在本机保存的所有数据",contrastLevel:"对比度",contrastLevelSubtitle:"调整文字与边框的对比度",contrastLow:"低",contrastMedium:"中",contrastHigh:"高",settingsGroupDataUsage:"数据存储占比",dataUsageTotal:"本地数据",dataUsageTotalDesc:"共 {count} 项记录",dataUsageTutorial:"教程进度",dataUsageTutorialDesc:"完成记录与阅读位置",dataUsageQuiz:"测验记录",dataUsageQuizDesc:"作答与判分",dataUsageWorkspace:"工作区数据",dataUsageWorkspaceDesc:"浏览器内的虚拟工作区",dataUsageSession:"编辑器会话",dataUsageSessionDesc:"打开的标签与光标位置",dataUsageConfig:"应用配置",dataUsageConfigDesc:"外观、编辑器与偏好",dataUsagePackages:"扩展包记录",dataUsagePackagesDesc:"已安装与最近使用的包",dataUsagePlugins:"插件记录",dataUsagePluginsDesc:"已安装插件、启用状态、设置与存储",dataUsageOther:"其他数据",dataUsageOtherDesc:"未归类的数据",settingsGroupAppearance:"外观与配色",settingsGroupCodeTheme:"代码主题",settingsGroupDetachedWindow:"分离窗口",settingsGroupEditor:"字体与缩进",settingsGroupInterpreter:"解释器",settingsGroupRuntime:"运行模式",settingsGroupAppInfo:"关于应用",settingsGroupUpdate:"更新",settingsGroupLocalData:"本地数据",themeMode:"外观",themeModeSubtitle:"切换深色或浅色外观",themeSystem:"跟随系统",themeLight:"浅色",themeDark:"深色",codeTheme:"代码颜色风格",codeThemeSubtitle:"选择配色主题",followSystemTheme:"跟随系统主题",fontSize:"字体大小",fontSizeSubtitle:"调整编辑器中的文字大小",enableWheelZoom:"启用缩放",enableWheelZoomSubtitle:"开启后可在代码编辑器中按住 Ctrl 键滚动鼠标滚轮调整字号",detachedKeepLayout:"分离窗口保留布局",detachedKeepLayoutSubtitle:"开启后编辑器组分离到新窗口时，主窗口仍保留该组的位置布局",tabSize:"Tab 缩进空格数",tabSizeSubtitle:"按 Tab 键自动插入的空格数",settingsGroupDiagnostics:"代码诊断",diagnosticsEnabled:"开启代码诊断",diagnosticsEnabledSubtitle:"在编辑时检查代码语法与潜在问题",diagnosticsLevel:"严格度",diagnosticsLevelSubtitle:"管理代码审查限度",diagnosticsLevelSyntax:"仅语法",diagnosticsLevelFull:"语法 + 静态",interpreter:"Python 解释器",interpreterSubtitle:"选择用于运行代码的 Python 解释器",interpreterCurrent:"当前：",interpreterAuto:"自动选择",interpreterPyodide:"Pyodide (WASM)",interpreterLocal:"本机 Python 解释器",interpreterWebOnly:" WASM 引擎",interpreterWasmFixed:"内置 WASM 引擎（Pyodide）",interpreterAdd:"添加自定义解释器",pythonGuideTitle:"未检测到本机 Python 解释器",pythonGuideDesc:"没有本地安装的 Python 解释器可能会使 IDE 部分区域无法正常工作，点击下载 Python 解释器。",pythonGuideDownload:"下载并安装",pythonGuideDownloading:"正在下载安装包…",pythonGuideDownloadingPercent:"正在下载安装包… {percent}%",pythonGuideInstalling:"安装程序已启动。请按提示完成后请点击「重新检测」。",pythonGuideRescan:"重新检测",pythonGuideDownloadedToast:"安装包下载完成，正在启动安装程序",pythonGuideFailedToast:"安装包下载失败：",pythonGuideStillMissing:"未检测到本机 Python 解释器，请检查并重试操作。",pythonGuideDetected:"检测到 {count} 个本机 Python 解释器",interpreterAdded:"已添加解释器：{label}",interpreterAddFailed:"添加解释器失败：",statusAddingInterpreter:"正在检测解释器…",aboutApp:"Python You",aboutAppDesc:"基于浏览器 WASM 与 Pyodide 的本地 Python 集成开发环境",demoMode:"演示模式",demoModeSubtitle:"开启后使用轻量演示引擎",checkUpdate:"检查更新",updateCurrentVersion:"当前版本 v{version}",updateChecking:"正在检查更新…",updateLatest:"已是最新版本",updateAvailable:"发现新版本 v{version}",updateAvailableShort:"有更新可用",updateReleaseNotes:"更新说明",updateNoNotes:"暂无更新说明",updateRepoLabel:"访问更新仓库",updateDownloading:"正在下载… {percent}%",updateDownloadingPlain:"正在下载，请稍候…",statusDownloadingUpdate:"正在下载更新…",updatePreparing:"下载完成，即将重启以完成更新…",updateNow:"立即更新",updateLater:"稍后",updateConfirm:"确定",updateCancelDownload:"取消下载",updateFailed:"检查更新失败，请检查网络",updateUnsupported:"当前环境不支持自动更新，请手动下载新版本",updateSourceLabel:"更新源",updateSourceSubtitle:"自动按延迟选择，也可固定某一个下载源",updateSourceAuto:"自动（延迟最低）",updateSourceUnavailable:"不可用",updateSourceNoHash:"该版本未提供校验信息，仅可使用 GitHub 源",updateSourceFixed:"当前固定为 {source}",updateSourceNone:"没有可用的下载源，请检查网络或在「更新源」中更换",disableUpdateCheck:"不检查更新",disableUpdateCheckSubtitle:"启动时不再自动检查新版本",welcomeTitle:"工作区为空",welcomeSubtitle:"请 选择一个 Python 文件 或 点击“新建文件” 开始编码",runCode:"执行",stopCode:"停止",clearTerminal:"清空终端记录",findPlaceholder:"查找内容...",replacePlaceholder:"替换为...",replaceBtn:"替换",replaceAllBtn:"全部替换",noMatches:"无匹配",workspace:"WorkSpace",explorerLabel:"资源管理器",refreshWorkspace:"刷新工作区",workspaceRefreshVirtual:"当前是浏览器虚拟工作区，没有外部磁盘更改可检测",newFileTooltip:"新建文件",newFolderTooltip:"新建文件夹",folderNamePlaceholder:"文件夹名称...",fileNamePlaceholder:"文件名.py",noMatchingFiles:"暂无匹配文件",rename:"重命名",openInExplorer:"在文件资源管理器中打开",delete:"删除",run:"运行",replTitle:"交互式 REPL 终端",clearTerminalTooltip:"清空控制台记录",terminalInputAria:"终端输入",replRunningBadge:"REPL 正在运行",scrollToLatest:"回到最新输出",pkgTitle:"Python 拓展包管理",pkgSubtitle:"搜索并安装 Python 扩展或 Pyodide 包",pkgSearchPlaceholder:"输入包名称...",installPkg:"安装",installing:"正在安装...",loadPkg:"安装",uninstall:"卸载",pkgTabRecent:"最近安装",pkgTabRecommended:"推荐安装",pkgTabInstalled:"已安装",pkgInstalledAt:"安装于 {time}",pkgRecentEmpty:"还没有通过本应用安装过扩展包",pkgShowBuiltin:"显示环境自带的包",pkgListLoading:"正在读取扩展包列表…",pkgHideBuiltin:"隐藏环境自带的包",pkgInstalledAllHidden:"无通过应用程序已安装的包，可点右上角“显示环境自带的包”查看",pkgCountText:"{count} 个",pkgNoInstalled:"暂无已安装的扩展包",pkgNoAvailable:"暂无可载入的拓展包",pkgUninstalledListOnly:"[包管理] 已将 {name} 移出已安装列表",pipUninstalledOk:"[Pip] 已卸载 {name}",pipUninstallFailed:"[Pip] 卸载 {name} 失败（退出码 {code}）",statusUninstallingPkg:"正在卸载 {name}…",pkgUninstalledReal:"已卸载 {name}",pkgUninstalledListOnlyToast:"已将 {name} 移出列表",pkgUninstallFailedMsg:"卸载 {name} 失败，详情见终端输出",pkgConfirmTitle:"确认安装扩展包",pkgConfirmTargetLocal:"即将通过本机 pip 安装“{name}”（来源:PyPI）。",pkgConfirmTargetWasm:"即将通过 Pyodide（WASM）安装“{name}”：内置包来自 Pyodide 仓库，纯 Python 包来自 PyPI。",pkgConfirmTargetPypi:"即将通过 Pyodide 的 micropip 从 PyPI 安装“{name}”（仅支持纯 Python 包）。",pkgSourceBuiltin:"内置",pkgSourcePypi:"PyPI",pkgSourceUnsupported:"不支持",pkgUnsupportedHint:"该包依赖 WASM 无法提供的系统能力，请在本机 Python 下安装。",pkgSearchHint:"在全量目录中搜索（含 Pyodide 内置 {count} 个包）",pkgSearchTruncated:"只显示前 {count} 个匹配结果，请输入更具体的关键词。",pkgBuiltinDescription:"Pyodide 内置包",pkgBuiltinDescriptionNoVersion:"Pyodide 内置包",pkgConfirmRisk:"安装会联网下载并执行该包提供的安装代码，请在下载前确认包名无误。",pkgConfirmInstall:"确认安装",importPkgTooltip:"从本地文件安装扩展包（.whl / .tar.gz）",pythonInstallerFilter:"Python 安装包",refreshPackagesTooltip:"扫描本机已安装的扩展包",statusScanningPackages:"正在扫描已安装的扩展包…",scanPackagesDone:"已扫描到 {count} 个已安装的扩展包",scanPackagesUnsupported:"当前引擎不支持扫描本机已安装的扩展包，请切换到本机 Python 解释器。",importPkgInstalled:"已从本地文件安装：{name}",importPkgUnsupported:"[INFO] 该引擎不支持从本地文件安装，请切换到本机 Python 解释器。",depsConfirmTitle:"运行前需要安装依赖",depsConfirmMsg:"代码引用了尚未安装的包：{packages}",depsConfirmInstall:"安装并运行",depsUnsupportedTitle:"当前引擎无法安装外部库",depsUnsupportedMsg:"代码引用了尚未安装的包：{packages}",depsUnsupportedHint:"Pyodide 引擎只能使用内置的常用库，安装本机 Python 解释器后即可用 pip 安装。",depsUnsupportedHintWeb:"受限于 Pyodide 引擎限制，当前网页端只能使用自带的常用库。若需要使用更多第三方包，请改用桌面版。",depsInstallPython:"安装本机 Python 解释器",pkgReferencedHint:"代码中已引用",confirmDeleteTitle:"确认删除",confirmDeleteMsg:"确定要删除 {name} 吗？此操作无法撤销。",confirmDeleteFolderMsg:"确定要删除文件夹 {name} 及其全部内容吗？此操作无法撤销。",unsavedChangesTitle:"未保存的更改",conflictTitle:"文件已被外部修改",conflictMsg:"“{name}”在磁盘上已被其他程序修改。继续保存将覆盖这些修改。",conflictOverwrite:"覆盖保存",unsavedChangesMsg:"文件 {name} 存在未保存的更改。是否在关闭前保存？",dontSave:"不保存",cancel:"取消",toastFileSaved:"已保存文件 {name}",largeFileReadOnly:"文件 {size}，已加载 {loaded}（只读）",largeFileLoadRest:"加载剩余内容",largeFileLoaded:"已加载剩余内容（仍为只读）",largeFileLoadFailed:"读取文件失败",toastExportedPath:"{name} 已导出",toastExportedBrowser:"已导出到下载文件夹",toastExportFailed:"导出失败：",tempWorkspaceSaved:"运行用的临时工作区已保存到：{path}",toastImported:"已成功打开文件",loadingStart:"正在启动应用程序",loadingScanningWorkspace:"扫描工作区…",loadingCreatingWorkspace:"创建本地工作区文件夹…",loadingCreatingVirtualWorkspace:"创建虚拟工作区…",loadingEnsuringPluginDir:"创建插件目录…",loadingRestoringSession:"恢复上次会话…",toastSelectTutorialText:"请先选中要复制的文本",toastCopiedSelection:"已复制选中文本",toastCopiedToClipboard:"已复制到剪贴板",toastNoTerminalOutput:"终端暂无输出",toastCopiedTerminalInfo:"已复制终端信息",toastCopyFailed:"复制失败，请重试",toastSelectEditorText:"请先选中要复制的文本",toastOpenWorkspaceFirst:"请先打开一个本地工作区",toastRevealFailed:"无法打开资源管理器: ",toastImportFailed:"导入失败: ",toastWorkspaceOpened:"已打开本地工作区",toastWorkspaceOpenFailed:"打开工作区失败: ",toastTutorialCodeLoaded:"已加载教程代码至编辑器",toastTutorialCodeKept:"已保留编辑器中的作答内容",toastNotQuizCode:"当前不是测验代码，无法检查",toastOpenQuizCode:"请先打开测验代码",toastRunError:"运行出错，请查看终端中的错误信息",toastRunnerBusy:"已有程序在运行，请先停止再试",toastDemoUnsupported:"演示模式无法执行这段代码，请查看终端中的提示",toastQuizPassed:"测验通过，输出完全正确！",toastQuizFailed:"输出与预期不符，已加入错题本",correspondingTutorial:"对应教程",quizSuffix:"（测验）",kindKeyword:"关键字",kindBuiltin:"内置",kindModule:"模块",kindSnippet:"片段",kindIdentifier:"标识符",completionDetailIfMain:"程序入口",completionDetailDef:"定义函数",completionDetailClass:"定义类",completionDetailFor:"for 循环",completionDetailIf:"if 分支",completionDetailReadFile:"读取文件",completionDetailTry:"异常处理",completionDetailCallable:"函数/类",completionDetailVariable:"变量",completionDetailKeyword:"关键字",completionDetailBuiltin:"内置函数",completionDetailModule:"标准库模块",completionDetailPluginSnippet:"插件片段",toastCopiedAll:"已复制全部内容",toastSelectToCut:"请先选中要剪切的内容",toastClipboardUnavailable:"无法读取剪贴板，请使用 Ctrl+V 粘贴",tabUnsavedTitle:"未保存修改",tabCloseTitle:"关闭标签页",tabScrollLeft:"向左滚动标签列表",tabScrollRight:"向右滚动标签列表",undoTitle:"撤销",redoTitle:"重做",splitEditorRight:"左右拆分编辑器",splitEditorDown:"上下拆分编辑器",split:"拆分",resetLayout:"恢复默认布局",resetPaneSizes:"重置分栏比例",detachGroup:"将标签组分离为窗口",detachGroupFromLayout:"将标签组分离为窗口",openTutorialPane:"打开教程分栏",toggleFileTree:"显示/隐藏文件树",openQuizPane:"打开测验分栏",collapseTutorialPane:"折叠教程分栏",tutorialEditorPaneEmptyTitle:"教程分栏",tutorialEditorPaneEmptyText:"在教程中选择一篇文章后，这里会显示正文。",groupDetachedTitle:"编辑器组已分离",groupDetachedText:"这个编辑器组正在独立窗口中编辑，主窗口保留布局位置。",reattachGroup:"停靠",detachedWindowTitle:"独立编辑器",detachedConnecting:"正在连接主窗口…",detachedConnectFailed:"无法连接主窗口，请从主窗口重新分离。",detachedCloseUnsaved:"该文件有未保存修改，仍要关闭吗？",toastDetachedWindow:"已在新窗口中打开编辑器组",toastDetachWindowFailed:"无法创建窗口，已恢复原布局",toastReattachedWindow:"编辑器组已重新停靠",closeEditorGroup:"关闭当前编辑组",cursorPositionText:"第 {line} 行，第 {col} 列",engineLabelDefault:"Pyodide",findPrevTitle:"上一个",findNextTitle:"下一个",closeTitle:"关闭",chartPreviewTitle:"图表预览",chartZoomOut:"缩小",chartZoomIn:"放大",chartZoomFit:"适应窗口",chartZoomActual:"实际大小 (1:1)",completionConfirm:"补全",completionInvoke:"唤起",quizAnswerCorrectDesc:"已通过，返回测验",checkAnswer:"检查答案",outputTerminalTitle:"输出",fontSizeIncrease:"增大编辑器字体",fontSizeDecrease:"减小编辑器字体",tracebackExpand:"展开完整错误信息",tracebackCollapse:"收起完整错误信息",diagnosticsProblems:"问题",diagnosticsNoProblems:"没有发现问题",diagnosticsLine:"行 {line}:{col}",diagnosticsErrorsTitle:"代码检查：{count} 个错误",diagnosticsWarningsTitle:"代码检查：{count} 个警告",diagnosticsErrorsHint:"代码检查：{count} 个错误，点击查看问题",diagnosticsWarningsHint:"代码检查：{count} 个警告，点击查看问题",editorGroupUnavailable:"编辑器组不可用",tutorialBrand:"教程",chartPreviewOpen:"点击查看大图",infoExtractingFile:"[INFO] 提取文件树中的文件：{name}",helpTitle:"使用帮助",helpGotIt:"确定",helpBasicsTitle:"基础操作",helpBasicsText:`通过左侧文件树或工具栏“新建文件 / 新建文件夹”创建项目文件；右键文件可重命名、删除、运行或导出。
打开文件后在编辑区编写代码，点击工具栏“执行”按钮运行当前脚本，输出显示在下方终端面板。`,helpShortcutsTitle:"常用快捷键",helpShortcutsText:`Ctrl+S 保存当前文件
Ctrl+Z / Ctrl+Y 撤销与重做
Shift+Alt+F 格式化当前文档（补空格 + 按语法重排缩进）
Tab / Shift+Tab 缩进 / 反缩进当前行或选中行
回车按语法结构自动缩进，退格一次删掉一级缩进
工具栏查找 / 替换按钮可搜索与批量替换文本
Ctrl+滚轮 调节编辑器字号（需在设置中开启）`,helpConsoleTitle:"交互式终端",helpConsoleText:"侧边栏“交互终端”进入 REPL：直接在显示区输入 Python 语句并按回车执行；↑ / ↓ 翻阅历史命令；输出可选中复制，右上角按钮清空记录。",helpPackagesTitle:"扩展包管理",helpPackagesText:"“扩展包”页面搜索 PyPI / Pyodide 包名，一键安装纯 Python 扩展包，安装后即可在代码中 import 使用。",helpTutorialTitle:"教程与测验",helpTutorialText:"“教程”页面内置 Python 入门课程与课后测验；测验代码通过“检查答案”按钮自动校验输出。",helpSettingsTitle:"偏好设置",helpSettingsText:"“设置”页面可调整外观主题、代码配色、字号、Tab 宽度等，所有修改即时生效并自动保存。",backToLearnHome:"返回学习首页",backToPrevious:"返回上一步",confirmLeaveQuiz:"当前测验还没做完，确定离开吗？已作答的进度会保留。",confirmOverwriteDemo:"编辑器中的 tutorial_demo.py 已有内容，载入新示例会覆盖它。是否继续？",progressQuizPassed:"测验已通过 {done}/{total}",quizAfterClass:"课后测验",quizEmpty:"该章节暂无测验题目。",questionIndexText:"第 {n} 题",questionTypeChoice:"选择题",questionTypeMulti:"多选题",questionTypeBlank:"填空题",questionTypeOrder:"排序题",questionTypeCode:"代码题",blankLabel:"第 {n} 空",blankPlaceholder:"填写答案",moveUp:"上移",moveDown:"下移",answerCorrect:"回答正确",answerWrong:"回答错误",codePassed:"已通过",codeFailed:"未通过",notAnswered:"未作答",putInEditor:"放入编辑器作答",choiceSubmitted:"选择题已全部通过",submitQuizText:"提交测验",quizNeedAllAnswers:"先把每道题都答完再提交",quizResubmit:"重新提交",quizProgressAnswered:"进度： {answered}/{total}",quizProgressPassed:"已通过： {passed}/{total}",quizSubmitPassed:"测验已全部通过",quizSubmitScore:"测验已全部提交（答对 {correct} / {total}）",quizResetDone:"测验已重置，可重新作答；文章完成状态保留",retakeQuiz:"重新测验",nextSectionBtn:"下一节",breadcrumbQuizCatalog:"目录",quizDirectoryTitle:"测验目录",scoreNone:"暂无",quizDoneTitle:"测验已完成",toggleQuizCatalog:"切换测验目录",quizShort:"测验",noTutorialMatch:"未找到匹配的教程内容",locateCurrentTopic:"定位当前课程在目录中的位置",progressTopicsDone:"完成 {done}/{total}",progressTopicsTooltip:"已完成主题数 / 课程主题总数",progressQuizAverage:"测验均分 {score}%",progressNoQuiz:"暂未测验",progressQuizTooltip:"已作答测验的平均得分",tocTitle:"目录",tocOpen:"打开目录",readingTimeText:"{time} 分钟",keyTakeaways:"核心要点",markComplete:"标记为完成",markedComplete:"已完成",completeQuizTitle:"完成本节测验",quizBtn:"测验",quizTaskTitle:"代码题",quizTaskCode:"起始代码",quizTaskExpected:"期望输出",returnToQuiz:"返回测验",returnToArticle:"返回文章",backToTop:"回到顶部",tutorUrl:"学习 / ",tutorialSearchPlaceholder:"搜索主题、函数或方法…",learnSearchPlaceholder:"搜索主题、函数或 API",searchGroupSection:"正文（{count}）",searchGroupApi:"函数 / 方法 / API（{count}）",searchGroupTopic:"主题（{count}）",searchKindSection:"正文",searchNoResult:"没有找到匹配的内容",searchKindFunction:"函数",searchKindMethod:"方法",searchKindModule:"模块",searchKindKeyword:"关键字",searchKindException:"异常",searchKindCommand:"命令",searchKindApi:"API",tutorialTipsTitle:"学习小贴士",viewArticles:"文章",learnWelcomeTitle:"开始学习",learnResumeLabel:"继续学习",learnResumeContinue:"继续",learnNextStepLabel:"建议文章",learnNextStepRead:"阅读",learnNextStepDone:"所有系列都已完成，可以挑一篇做测验巩固，或重读感兴趣的内容。",learnSeriesStageCount:"{count} 个阶段",learnSeriesProgress:"{done}/{total} 篇",learnSeriesQuizAvg:"测验平均 {score}%",learnSeriesQuizNone:"暂无测验成绩",learnEnterSeries:"进入系列",learnSeriesPending:"内容整理中",homeSeriesSection:"课程系列",homeProgressLabel:"学习进度",homeQuizAccuracy:"测验正确率 {percent}%",homeStreak:"连续 {days} 天",homeGoReview:"去复习",tutorialExpandCatalog:"展开教程大纲",tutorialCollapseCatalog:"收起教程大纲",tutorialInteractiveExample:"交互式示例代码",tutorialCodeSnippet:"代码片段",tutorialRunInIDE:"在 IDE 中运行代码",tutorialPrevious:"上一页",tutorialNext:"下一页",engineLocal:"Python {version}",enginePyodide:"Pyodide · Python {version}",runLocalPython:"调用本机解释器 {version} 执行...",processExited:"[INFO] 进程已结束，退出码 {code}，耗时 {duration}ms",replSessionEnded:"[INFO] REPL 会话已结束",replStartFailed:"无法启动本地 REPL: {err}",pipInstalledOk:"[Pip] 已通过 pip 安装 {name}",pipInstallFailed:"[Pip] 安装 {name} 失败（退出码 {code}）",pipError:"[Pip] {err}",pyodideLoading:"[INFO] 尝试加载本地 Pyodide WASM 引擎...",pyodideCdnUnavailable:"Pyodide 引擎加载失败",pyodideInitTimeout:"Pyodide WASM 引擎初始化超时，检查你的网络",pyodideNotInitialized:"Pyodide 未初始化",pyodideImageCaptureFailed:"[ERROR] 图片采集失败：",pyodideBackendPrepareFailed:"[ERROR] 绘图后端准备失败：",pyodideHelpHint:"帮助：使用 help(对象) 查看对象的文档。",missingCjkFontHint:"[提示] 系统里没有找到中文字体，图上的中文会显示成方框",pyodideStopped:"[INFO] 已停止 WASM 引擎执行，Python 会话已重置（变量与已加载的包需重新执行 / 加载）。",pyodideInputCanceled:"[INFO] 已取消输入，本次执行中止。",pyodideInputTooMany:"输入次数超过上限，已自动中止执行。",pyodideReplInputUnsupported:"[INFO] WASM 引擎的交互终端暂不支持 input()，请把代码放入编辑器运行。",runnerBusy:"[INFO] 已有程序在运行，请先停止当前运行再试。",demoModeRunning:"[演示模式] 正在以演示引擎执行（非真实 Python 运行）...",demoExecuted:"[演示模式] 演示引擎执行结束（非真实 Python 运行，结果仅供演示）。",demoUnsupportedWarning:"[演示模式] 警告：代码中有 {count} 处语句无法由演示引擎执行（第 {lines} 行），这些语句运行结果不完整。",replErrorMsg:"[REPL Error] {err}",pyodideInstallingPkg:"[INFO] 正在通过 Pyodide 安装包 '{name}'",pyodideInstalledPkg:"[INFO] 成功安装包 '{name}'",pyodideInstalledVersion:"[INFO] {name} 当前版本 {version}",pyodideInstallFail:"[ERROR] 安装包 '{name}'失败。错误: {err}",pyodideVersionPinned:"[INFO] {name} 使用 Pyodide 锁定版本 {version}，已忽略指定的其他版本。",pyodideInstallNoWheel:"没有可用的安装包：该包可能不是纯 Python 包，或没有 wasm 版本。",pyodideInstallNetwork:"下载失败：请检查网络，或稍后重试。",pyodideInvalidPackage:"无法识别的包名或路径。",pyodideInstallVerifyFail:"安装后自检失败：包没有真正进入当前运行环境。",pyodideHttpPatched:"[INFO] 已启用 Pyodide 网络兼容层（pyodide-http），requests / urllib3 现在可以联网。",demoPkgRegistered:"[演示模式] 包 '{name}' 仅登记记录，未真实安装；代码中 import 该包仍会失败。",demoUnsupportedDetail:"[演示模式] 无法执行：{details}",demoLineReason:"第 {line} 行（{reason}）",demoRuntimeError:"[演示模式] 第 {line} 行执行出错：{err}",demoReplUnsupported:"[演示模式] 无法执行这条语句：{reason}",engineUnavailable:"[ERROR] 没有可用的 Python 引擎：本机未检测到 Python，内置 WASM 引擎加载失败。请检查网络后重试、安装 Python，或在设置中开启演示模式。",engineUnavailableDetail:"（WASM 引擎：{err}）",pkgInstallBusy:"[INFO] 引擎正在执行代码，无法同时安装扩展包，请等运行结束后重试。",pkgInstallNoEngine:"[ERROR] 没有可用的 Python 引擎，无法安装扩展包。请检查网络后重试，或安装本机 Python。",errorSummaryPrefix:"错误摘要：",syntaxError:"语法错误",diagnosticsErrorLabel:"错误",diagnosticsWarningLabel:"警告",lintFullwidthPunct:"代码里不能使用中文标点「{char}」，请改成半角 {ascii}",lintFullwidthPunctNoAscii:"代码里不能使用中文标点「{char}」，请改成等价的半角符号",lintUnmatchedBracket:"右括号「{char}」没有对应的左括号",lintUnclosedBracket:"左括号「{char}」没有闭合",lintUnusedImport:"导入了 {name}，但全文没有用到",lintMixedIndent:"这一行的缩进混用了 Tab 与空格",errorLocation:"（{file} 第 {line} 行）",processFinishedCode:"[INFO] 进程已完成并退出，代码 0 ，完成时间 {duration}ms",invalidFileName:'文件名不能包含 \\ / : * ? " < > | 或 .. 等字符',moveNameConflict:"目标文件夹中已存在同名文件或文件夹",pkgInstallFailedMsg:"安装 {name} 失败，详情见终端输出",replWelcomeDemo:`[演示模式] Python 3.11 演示引擎
Type "help" for more information.`,replWelcomePyodide:`Python (Pyodide WASM Runtime)
Type "help", "copyright", "credits" or "license" for more information.`,replWelcomePyodideVersioned:`Python {version} (Pyodide WASM Runtime)
Type "help", "copyright", "credits" or "license" for more information.`,replWelcomeLocal:'{label} — Type "help", "copyright", "credits" or "license" for more information.',quizCompareTitle:"输出对比",quizExpectedTitle:"期望输出",quizActualTitle:"目前输出",welcomeDialogTitle:"欢迎使用 Python You",welcomeDialogText:`无需安装 Python 即可开始学习与运行代码。

同时，教程板块内置 7 大阶段系统课程与课后测验，方便一键导入编辑器运行。`,enterWorkspace:"进入工作区",startLearning:"转到教程",webEnvBanner:"网页模式：代码与学习进度将保存在本地。",mobileTutorialOnly:"手机端仅支持阅读教程，编辑与运行请使用桌面端浏览器。",detachUnsupportedWeb:"网页端不支持独立窗口。",clearData:"清除本地数据",clearDataSubtitle:"删除工作区、设置、会话与教程进度等所有本地数据，并重置为首次启动状态",clearDataConfirmTitle:"确认清除本地数据",clearDataConfirmMsg:`将删除工作区、配置、会话与教程进度等所有本地数据，并重置为首次启动状态。
此操作无法撤销。`,clearDataConfirm:"确认清除",statusIdle:"就绪",statusDetectingPython:"检测本机 Python 解释器…",statusLoadingPyodide:"加载 Pyodide 引擎…",statusApplyingInterpreter:"正在应用解释器设置…",statusInstallingPkg:"正在安装 {name}…",backendTasksTitle:"后台任务",backendTasksEmpty:"无任务",backendTaskRunning:"进行中",backendTaskDone:"完成",backendTaskFailed:"失败",notificationsEmpty:"暂无通知",notificationSectionTitle:"通知",clearNotifications:"清除通知",otherFilesMatches:"其他文件：{count} 处匹配",jump:"跳转",formatDoc:"格式化文档",formattedDoc:"已格式化文档",formatDocPythonOnly:"格式化仅支持 Python 文件（.py）",pluginSearchPlaceholder:"搜索插件...",pluginScanned:"已扫描到 {count} 个插件",pluginScannedWithSkipped:"已扫描到 {count} 个插件，跳过 {skipped} 个无效插件",pluginScanFailed:"扫描插件失败：{error}",pluginScanNoRoot:"未找到插件目录（应用根目录不可写？）",pluginUninstalled:"已移除插件：{name}",pluginRemove:"移除",pluginRemoveTitle:"移除插件",pluginRemoveConfirm:"从列表中移除「{name}」？插件文件夹会保留，可再次扫描添加。",pluginEmptyHint:"暂无已安装的插件，请将插件文件夹放入与 WorkSpace 同级的 plugins/ 目录后点击「扫描插件」",pluginSettings:"插件管理",pluginSettingsSubtitle:"管理已安装的插件，扩展应用功能",pluginPanelSubtitle:"由插件提供的自定义面板",pluginSectionThemes:"主题",pluginSectionSettings:"插件设置",pluginActionScan:"扫描插件",pluginActionOpenFolder:"打开插件目录",pluginActionRemove:"移除",pluginActionDetails:"详情",pluginActionCollapse:"收起",pluginActionReloadOne:"重载",pluginActionReveal:"打开目录",pluginActionRegrant:"重新授权",pluginStatusActive:"运行中",pluginStatusDisabled:"已禁用",pluginStatusError:"有错误",pluginStatusPending:"待启用",pluginPermissionsCount:"{count} 项权限",pluginNoPermissions:"该插件未声明额外权限",pluginEnableTitle:"启用插件",pluginEnableMessage:"「{name}」正在请求以下能力：",pluginEnableConfirm:"启用并授权",pluginEnabledToast:"已启用插件：{name}",pluginDisabledToast:"已禁用插件：{name}",pluginReloadedToast:"已重新加载插件",pluginTrustedWarning:"插件脚本运行在主窗口中，可访问页面与本地能力。请确认只启用你信任的插件。",pluginTrustedWarningTitle:"请确认插件来源",pluginIsolatedNote:"isolated 运行时尚不可用，当前按 trusted 加载。",pluginEmptyPluginList:"没有匹配的插件",pluginFilterAll:"全部",pluginFilterActive:"已激活",pluginFilterInactive:"未激活",pluginFolderUnavailable:"当前没有打开本地工作区，无法定位插件目录",pluginSourceDir:"目录",pluginSettingReset:"恢复默认",pluginDiagnosticMissingId:"清单缺少 id / name",pluginDiagnosticInvalidManifest:"插件清单无效，已跳过",pluginDiagnosticDuplicateId:"id「{id}」重复，已忽略 {folder}",pluginDiagnosticQuizIssue:"测验「{topic}」中有 {count} 道题不符合契约（{detail}），已忽略",pluginDiagnosticIsolatedFallback:"isolated 运行时尚不可用，本次按 trusted 加载",pluginDiagnosticPermissionAdded:"清单新增权限 {permissions}，插件已停用，需要重新启用并确认",pluginDiagnosticScanName:"插件扫描",pluginDiagnosticScanFailed:"扫描插件失败",pluginDiagnosticCssReadFailed:"样式文件读取失败：{file}",pluginDiagnosticScriptPathInvalid:"脚本路径不合法：{file}",pluginDiagnosticScriptReadFailed:"脚本读取失败：{file}",pluginDiagnosticScriptActivateFailed:"脚本激活失败：{file}",pluginDiagnosticScriptInitFailed:"插件脚本初始化失败",pluginHostNotReady:"插件宿主尚未就绪",pluginHostRunCommand:"执行命令「{name}」",pluginHostPermissionUndeclared:"未声明权限 {permission}，调用已被拒绝",pluginHostPermissionDenied:"插件「{name}」没有 {permission} 权限",pluginActivityShortcut:"快捷键执行「{name}」",pluginActivityNav:"运行导航项「{name}」",pluginActivityToolbar:"运行工具栏按钮「{name}」",pluginActivityStatusBar:"运行状态栏项「{id}」",pluginActivityContextMenu:"运行右键菜单项「{name}」",pluginPerm_ui_toast:"显示通知与确认框",pluginPerm_ui_statusbar:"添加状态栏项",pluginPerm_ui_toolbar:"添加工具栏按钮",pluginPerm_ui_nav:"添加导航项",pluginPerm_ui_commands:"注册命令与快捷键",pluginPerm_ui_contextmenu:"添加右键菜单项",pluginPerm_ui_panel:"注册导航面板",pluginPerm_ui_settings:"注册插件设置",pluginPerm_editor_read:"读取当前编辑器内容",pluginPerm_editor_write:"修改编辑器内容",pluginPerm_workspace_read:"读取工作区文件",pluginPerm_workspace_write:"写入、删除或重命名工作区文件",pluginPerm_theme_apply:"切换主题或设置 CSS 变量",pluginPerm_tutorials_register:"注册教程与测验",pluginPerm_storage:"保存插件私有数据",pluginPerm_python_run:"运行 Python 代码",commandPaletteTitle:"命令面板",commandPalettePlaceholder:"搜索命令…",commandPaletteEmpty:"没有匹配的命令",commandPaletteNavigate:"选择",commandPaletteRun:"执行",commandGroupView:"导航",commandGroupFile:"文件",commandGroupEditor:"编辑器",commandGroupRun:"运行",commandGroupPlugin:"插件",commandReloadPlugins:"重新扫描插件",navWrongBook:"错题本",wrongBookDueToday:"今天到期",wrongBookUpcoming:"待复习",wrongBookStatusPending:"未复习",wrongBookMastered:"已掌握",wrongBookTotal:"错题总数",wrongBookStartReview:"开始今日复习",wrongBookViewAll:"查看全部",wrongBookFilterSeries:"全部系列",wrongBookFilterType:"全部题型",wrongBookFilterStatus:"全部状态",wrongBookWrongCount:"错过 {count} 次",wrongBookLastWrong:"上次答错 {date}",wrongBookDueDate:"下次复习 {date}",wrongBookLastAnswer:"上次错答",wrongBookReviewStep:"间隔 {days} 天",wrongBookGroupDue:"{count} 道 · 今天到期 {due} 道",wrongBookSearchPlaceholder:"搜索错题",wrongBookUngrouped:"未归类",wrongBookRemoveTitle:"移除错题",wrongBookReanswer:"重新作答",wrongBookMasterAction:"标记掌握",wrongBookRemove:"移除",wrongBookRemoveConfirm:"错题记录与错次数会清空，无法恢复。",wrongBookEmpty:"还没有错题",wrongBookEmptyFiltered:"没有符合条件的错题",reportButton:"学习报告",reportTitle:"学习报告",reportBrand:"Python You · 学习报告",reportGeneratedAt:"生成于 {date}",reportKpiCompletion:"教程完成度",reportKpiTopics:"{done}/{total} 篇",reportKpiQuiz:"测验通过率",reportKpiQuizHint:"{done}/{total} 题通过",reportKpiWrong:"待复习错题",reportKpiWrongHint:"今天到期 {due} 道 · 已掌握 {mastered} 道",reportKpiStreak:"连续学习",reportDays:"{days} 天",reportSectionSeries:"各系列完成度",reportSeriesLine:"{done}/{total} 篇 · {percent}%",reportSeriesQuiz:"测验 {passed}/{total}",reportSectionWrong:"错题分布",reportWrongByType:"按题型",reportWrongBySeries:"按系列",reportNoWrong:"暂无待复习错题",reportNoSeries:"还没有可统计的系列",reportFooter:"共 {days} 天有学习记录 · 累计 {time}",reportDurationMinutes:"{minutes} 分钟",reportDurationHours:"{hours} 小时 {minutes} 分",reportExportPng:"导出图片",reportExportHtml:"导出 HTML",reportPrint:"打印 / PDF",reportBack:"返回",reportExportFailed:"当前环境无法生成图片，请改用导出 HTML 或打印",reportExportDone:"已导出 {name}",exportStudyTitle:"导出学习成果",exportStudyDesc:"进度、测验正确率与错题清单",exportStudyMarkdown:"Markdown",exportStudyJson:"JSON",exportStudyEmpty:"还没有可导出的学习数据：先读完一篇教程，或做一次测验",exportStudySaved:"已保存到 {path}",exportStudyDownloaded:"已开始下载 {name}",exportStudyFailed:"导出失败：{error}",exportDocTitle:"学习成果",exportDocGeneratedAt:"生成时间：{time}",exportDocSummary:"总体",exportDocTopics:"教程完成：{done} / {total}（{percent}%）",exportDocQuiz:"测验正确率：{passed} / {total}（{percent}%）",exportDocWrong:"错题：{pending} 道待复习 · {mastered} 道已掌握",exportDocSeries:"各系列",exportDocWrongList:"错题清单",exportDocNoWrong:"暂无错题。",exportDocStemMissing:"（题库已移除）",exportDocStudy:"学习时长：{duration} · 连续学习 {days} 天",exportColSeries:"系列",exportColCompletion:"完成",exportColAccuracy:"正确率",exportColWrong:"错题",exportColTopic:"主题",exportColStem:"题干",exportColTimes:"错次",exportColStatus:"状态",wrongBookEmptyAction:"去学习",reviewSessionLabel:"错题复习",reviewRoundDone:"本轮复习 {total} 题，答对 {passed} 题",onboardingTitle:"三步开始",onboardingProgress:"已完成 {done}/3",onboardingStepPick:"选一个系列",onboardingStepRead:"打开第一篇教程",onboardingStepRun:"跑一个示例",onboardingSkip:"跳过",onboardingReplay:"重看引导",onboardingShortcut:"Ctrl+Shift+P 打开命令面板"},dc={zh:wl},Vu="zh",er=C(Vu),Am=["zh"];function Ku(){return dc[er.value]||dc[Vu]}function Lm(){return er.value}function zm(e){Am.includes(e)&&(er.value=e,typeof document<"u"&&(document.documentElement.lang=e==="zh"?"zh-CN":e))}function Ce(e){return Ku()[e]||wl[e]||e}function Ke(e,t){let n=Ku()[e]||wl[e]||e;for(const[s,i]of Object.entries(t))n=n.split(`{${s}}`).join(String(i));return n}function It(){return{t:Ce,tf:Ke,locale:Np(er),setLocale:zm,getLocale:Lm}}function Qu(e){const t=(e||"").trim();if(!t)return[];try{const n=JSON.parse(t),s=Math.max(1,Math.trunc(Number(n.line)||1)),i=Math.max(1,Math.trunc(Number(n.col)||1)),a=Math.max(s,Math.trunc(Number(n.endLine)||s));let c=Math.max(1,Math.trunc(Number(n.endCol)||i+1));return a===s&&c<=i&&(c=i+1),[{line:s,col:i,endLine:a,endCol:c,message:String(n.message||Ce("syntaxError")),severity:"error",source:"syntax"}]}catch{return[{line:1,col:1,endLine:1,endCol:2,message:t.slice(0,300),severity:"error",source:"syntax"}]}}function Om(e){const t=(e||"").trim();if(!t)return{engine:"none",items:[]};try{const n=JSON.parse(t),s=n.engine==="ruff"?"ruff":"none",i=[];for(const a of Array.isArray(n.items)?n.items:[]){const c=Math.max(1,Math.trunc(Number(a.line)||1)),l=Math.max(1,Math.trunc(Number(a.col)||1)),u=Math.max(c,Math.trunc(Number(a.endLine)||c));let v=Math.max(1,Math.trunc(Number(a.endCol)||l+1));u===c&&v<=l&&(v=l+1);const b=a.severity==="error"?"error":"warning";i.push({line:c,col:l,endLine:u,endCol:v,message:String(a.message||Ce("syntaxError")),severity:b,source:b==="error"?"syntax":"lint",code:a.code?String(a.code):void 0})}return{engine:s,items:i}}catch{return{engine:"none",items:[]}}}const an=Ds({byTab:{},jumpSeq:0,jumpTabId:"",jumpLine:1,jumpCol:1,problemsSeq:0}),Dm=L(()=>Object.values(an.byTab).filter(e=>e.list.length>0).sort((e,t)=>e.name.localeCompare(t.name))),Os=L(()=>{let e=0,t=0;for(const n of Object.values(an.byTab))for(const s of n.list)s.severity==="error"?e+=1:s.severity==="warning"&&(t+=1);return{errors:e,warnings:t,total:e+t}});function Mm(e,t,n,s){if(e){if(!n.length){delete an.byTab[e];return}an.byTab[e]={tabId:e,name:t,path:s,list:n}}}function Ms(e){if(!e){an.byTab={};return}delete an.byTab[e]}function Nm(e,t,n){e&&(an.jumpTabId=e,an.jumpLine=t,an.jumpCol=n,an.jumpSeq+=1)}function pc(){an.problemsSeq+=1}const wt=Ds({active:!1,tabId:"",fromGroupId:"",label:"",x:0,y:0,target:null}),Fm=()=>{wt.active=!1,wt.tabId="",wt.fromGroupId="",wt.label="",wt.x=0,wt.y=0,wt.target=null},Jr=(e,t,n)=>{if(t<0||t>=e.length)return!1;const[s]=e.splice(t,1),i=n===void 0?e.length:Math.max(0,Math.min(n>t?n-1:n,e.length));return e.splice(i,0,s),!0},mc="python_you_session";function Wm(e){const t=C([]),n=C(null),s=C({}),i=C({isOpen:!1,tabId:null,tabName:"",groupId:null}),a=C(null),c=C([{id:"group-1",tabIds:[],activeTabId:null}]),l=C({type:"leaf",groupId:"group-1"}),u=C("group-1");let v=2,b=1;const I=L(()=>t.value.find(E=>E.id===n.value)||null),T=L(()=>c.value.find(E=>E.id===u.value)||c.value[0]||null),y=E=>c.value.find(H=>H.tabIds.includes(E))||null,M=()=>`group-${v++}`,j=(E,H,Q)=>{const xe=c.value.find(De=>De.id===H)||c.value[0];if(xe){if(!xe.tabIds.includes(E)){const De=Q===void 0?xe.tabIds.length:Math.max(0,Math.min(Q,xe.tabIds.length));xe.tabIds.splice(De,0,E)}xe.activeTabId=E,u.value=xe.id,n.value=E}},te=(E,H)=>{const Q=c.value.find(xe=>xe.id===H);Q&&(Q.tabIds.includes(E)||Q.tabIds.push(E),Q.activeTabId=E,u.value=Q.id,n.value=E)},S=E=>{const H=c.value.find(Q=>Q.id===E);H&&(u.value=H.id,n.value=H.activeTabId)},W=(E,H)=>{E.activeTabId=E.tabIds.length>0?E.tabIds[Math.max(0,Math.min(H,E.tabIds.length-1))]:null},P=E=>E.type==="leaf"?[E.groupId]:[...P(E.first),...P(E.second)],ne=(E,H,Q)=>E.type==="leaf"?E.groupId===H?Q:E:{...E,first:ne(E.first,H,Q),second:ne(E.second,H,Q)},ie=(E,H,Q)=>E.type==="leaf"?E:E.id===H?Q:{...E,first:ie(E.first,H,Q),second:ie(E.second,H,Q)},re=(E,H)=>E.type==="leaf"?null:E.id===H?E:re(E.first,H)||re(E.second,H),ge=(E,H)=>E.type==="leaf"?null:E.first.type==="leaf"&&E.first.groupId===H?{parent:E,side:"first"}:E.second.type==="leaf"&&E.second.groupId===H?{parent:E,side:"second"}:ge(E.first,H)||ge(E.second,H),qe=(E,H)=>E.length===H.length&&E.every((Q,xe)=>Q===H[xe]),Le=(E,H)=>qe(P(E),H)?E:E.type==="leaf"?null:Le(E.first,H)||Le(E.second,H),Te=(E,H)=>E.type==="leaf"?E.groupId===H?E:null:Te(E.first,H)||Te(E.second,H),de=(E,H,Q)=>qe(P(E),H)?Q:E.type==="leaf"?E:{...E,first:de(E.first,H,Q),second:de(E.second,H,Q)},V=E=>{const H=ge(l.value,E);if(!H)return null;const Q=H.side==="first"?H.parent.second:H.parent.first,xe={groupId:E,siblingLeafIds:P(Q),orientation:H.parent.orientation,ratio:H.parent.ratio,position:H.side==="first"?"before":"after"};return l.value=ie(l.value,H.parent.id,Q),xe},Pe=E=>{if(Te(l.value,E.groupId))return;const H={type:"leaf",groupId:E.groupId};let Q=Le(l.value,E.siblingLeafIds);if(!Q&&E.siblingLeafIds.length>0&&(Q=Te(l.value,E.siblingLeafIds[0])),!Q){const Ge={type:"split",id:`split-${b++}`,orientation:E.orientation,ratio:50,first:l.value,second:H};l.value=Ge;return}const xe=P(Q),De={type:"split",id:`split-${b++}`,orientation:E.orientation,ratio:E.ratio,first:E.position==="before"?H:Q,second:E.position==="before"?Q:H};l.value=de(l.value,xe,De)},be=(E,H)=>{if(E.type==="leaf")return E.groupId===H?null:E;const Q=be(E.first,H),xe=be(E.second,H);return Q?xe?{...E,first:Q,second:xe}:Q:xe},Me=(E,H,Q)=>E.type==="leaf"?E:E.id===H?{...E,ratio:Math.max(0,Math.min(100,Q))}:{...E,first:Me(E.first,H,Q),second:Me(E.second,H,Q)},Ye=()=>{let E={type:"leaf",groupId:c.value[0].id};for(let H=1;H<c.value.length;H++)E={type:"split",id:`split-${b++}`,orientation:"horizontal",ratio:50,first:E,second:{type:"leaf",groupId:c.value[H].id}};return E},Y=E=>{if(c.value.length<=1)return;const H=c.value.findIndex(Ge=>Ge.id===E);if(H===-1)return;const Q=c.value[H],xe=c.value[H-1]||c.value[H+1];if(xe){for(const Ge of Q.tabIds)!c.value.some(tt=>tt.id!==E&&tt.tabIds.includes(Ge))&&!xe.tabIds.includes(Ge)&&xe.tabIds.push(Ge);xe.activeTabId||(xe.activeTabId=xe.tabIds[0]??null)}c.value=c.value.filter(Ge=>Ge.id!==E);const De=be(l.value,E);if(De&&(l.value=De),u.value===E){const Ge=xe||c.value[0];u.value=Ge.id,n.value=Ge.activeTabId}},$=()=>{if(c.value.length<=1)return;let E=0;for(;c.value.length>1&&E++<20;){const H=c.value.find(Q=>Q.tabIds.length===0);if(!H)break;Y(H.id)}};let B=null;const N=()=>{var E;try{const H=Q=>{var xe;return((xe=t.value.find(De=>De.id===Q))==null?void 0:xe.path)||""};We.setItem(mc,JSON.stringify({version:2,tabs:t.value.map(Q=>Q.path),active:((E=I.value)==null?void 0:E.path)||null,cursors:s.value,groups:c.value.map(Q=>({id:Q.id,tabs:Q.tabIds.map(H).filter(Boolean),active:Q.activeTabId&&H(Q.activeTabId)||null})),layout:l.value,activeGroupId:u.value}))}catch{}},G=()=>{B!==null&&(clearTimeout(B),B=null),N()},J=()=>{B!==null&&clearTimeout(B),B=setTimeout(()=>{B=null,N()},300)},ve=E=>{E!=null&&E.path&&(s.value[E.path]={line:E.line,col:E.col},J())},ke=()=>{v=c.value.reduce((H,Q)=>{const xe=Number(Q.id.split("-").pop());return Number.isFinite(xe)?Math.max(H,xe):H},1)+1},Z=(E,H)=>{if(E.type==="leaf")return H.has(E.groupId)?E:null;const Q=Z(E.first,H),xe=Z(E.second,H);return Q?xe?{...E,first:Q,second:xe}:Q:xe},X=async()=>{var E;try{const H=We.getItem(mc);if(!H)return;const Q=JSON.parse(H);if(Q.cursors&&(s.value=Q.cursors),c.value=[{id:"group-1",tabIds:[],activeTabId:null}],l.value={type:"leaf",groupId:"group-1"},u.value="group-1",n.value=null,Array.isArray(Q.tabs)&&Q.tabs.length>0){const xe=e.getWorkspaceRoot(),De=[];for(const Ge of Q.tabs){const vt=xe?await e.findOrLoadFileByPath(e.getWorkspaceItems(),Ge,xe):e.findFileByPath(e.getWorkspaceItems(),Ge);vt&&De.push(vt)}t.value=[],await Promise.all(De.map(Ge=>e.ensureFileContent(Ge)));for(const Ge of De)_e(Ge)}if(Array.isArray(Q.groups)&&Q.groups.length>0){const xe=new Map(t.value.map(Ge=>[Ge.path,Ge.id])),De=[];for(const Ge of Q.groups){const vt=new Set,tt=[];for(const _t of Array.isArray(Ge.tabs)?Ge.tabs:[]){if(typeof _t!="string")continue;const Yt=xe.get(_t);Yt&&!vt.has(Yt)&&(vt.add(Yt),tt.push(Yt))}const At=typeof Ge.active=="string"&&xe.get(Ge.active)||null;De.push({id:typeof Ge.id=="string"&&Ge.id?Ge.id:M(),tabIds:tt,activeTabId:At||tt[0]||null})}if(De.length>0){const Ge=new Set;c.value=De.map(Gt=>(Ge.has(Gt.id)&&(Gt.id=M()),Ge.add(Gt.id),Gt)),ke();const vt=new Set(c.value.map(Gt=>Gt.id)),tt=Q.layout&&typeof Q.layout=="object"?Z(Q.layout,vt):null,At=tt?P(tt):[],_t=At.length===c.value.length&&c.value.every(Gt=>At.includes(Gt.id));l.value=tt&&_t?tt:Ye();const Yt=typeof Q.activeGroupId=="string"?Q.activeGroupId:"",_n=c.value.find(Gt=>Gt.id===Yt)||c.value[0];u.value=_n.id,n.value=_n.activeTabId}}else{const xe=c.value[0];xe.tabIds=t.value.map(De=>De.id),xe.activeTabId=Q.active?((E=t.value.find(De=>De.path===Q.active))==null?void 0:E.id)||xe.tabIds[0]||null:xe.tabIds[0]||null,n.value=xe.activeTabId,l.value={type:"leaf",groupId:xe.id}}}catch{}};function _e(E){const H=t.value.find(Q=>Q.fileId===E.id||Q.path===E.path);if(H){const Q=c.value.find(xe=>xe.id===u.value&&xe.tabIds.includes(H.id))||y(H.id);Q?te(H.id,Q.id):j(H.id,u.value)}else{const Q={id:`tab-${E.id}`,fileId:E.id,name:E.name,path:E.path,content:E.content||"",savedContent:E.content||"",isDirty:!1,language:E.name.endsWith(".py")?"python":"plaintext"};t.value.push(Q),j(Q.id,u.value)}e.setActiveNavTab("explorer")}const Re=(E,H)=>{if(H){te(E,H);return}const Q=y(E);Q?te(E,Q.id):n.value=E},ue=(E,H)=>{const Q=c.value.find(De=>De.id===E);if(!Q)return!1;const xe=Q.tabIds.indexOf(H);return xe===-1?!1:(Q.tabIds.splice(xe,1),Q.activeTabId===H&&W(Q,xe),!0)},ze=(E,H)=>{const Q=t.value.find(xe=>xe.id===E);Q&&(Q.isDirty?i.value={isOpen:!0,tabId:Q.id,tabName:Q.name,groupId:H||null}:q(E,H))},q=(E,H)=>{if(H){if(ue(H,E),c.value.some(De=>De.tabIds.includes(E))||(t.value=t.value.filter(De=>De.id!==E),Ms(E)),u.value===H){const De=c.value.find(Ge=>Ge.id===H);n.value=(De==null?void 0:De.activeTabId)??null}$();return}let Q=null;for(const xe of c.value){const De=xe.tabIds.indexOf(E);De!==-1&&(xe.tabIds.splice(De,1),xe.activeTabId===E&&W(xe,De),!Q&&xe.activeTabId&&(Q=xe.activeTabId))}t.value=t.value.filter(xe=>xe.id!==E),Ms(E),n.value===E&&(n.value=Q),$()},K=async()=>{const E=i.value.tabId,H=i.value.groupId;i.value.isOpen=!1,E&&(await he(E),a.value||q(E,H))},we=()=>{i.value.tabId&&q(i.value.tabId,i.value.groupId),i.value.isOpen=!1},Ie=()=>{i.value.isOpen=!1},Je=(E,H)=>{const Q=t.value.find(xe=>xe.id===E);if(Q){if(Q.content=H,Q.readOnly){Q.savedContent=H,Q.isDirty=!1;return}Q.isDirty=Q.content!==Q.savedContent}},et=async E=>{var Q;E.savedContent=E.content,E.isDirty=!1;const H=e.findItemById(e.getWorkspaceItems(),E.fileId);if(H&&(H.content=E.content),e.getWorkspaceRoot()){const xe=Pt(e.getWorkspaceRoot(),E.path);H?await e.writeDiskFile(H,xe,E.content):me.writeFile(xe,E.content).catch(()=>{})}e.showToast(Ce("toastFileSaved").replace("{name}",E.name)),(Q=e.onDidSave)==null||Q.call(e,E.path,E.content)},he=async E=>{const H=t.value.find(xe=>xe.id===E);if(!H)return;const Q=e.findItemById(e.getWorkspaceItems(),H.fileId);if(e.getWorkspaceRoot()&&(Q==null?void 0:Q.mtime)!==void 0){const xe=Pt(e.getWorkspaceRoot(),H.path);try{if(await me.statMtime(xe)!==Q.mtime){a.value={tabId:E,name:H.name};return}}catch{}}await et(H)},ce=async()=>{const E=a.value;if(a.value=null,!E)return;const H=t.value.find(Q=>Q.id===E.tabId);H&&await et(H)},F=()=>{a.value=null},R=(E,H,Q,xe=!1,De="after",Ge)=>{var _n;if(!c.value.find(Gt=>Gt.id===E))return;const tt={id:M(),tabIds:[],activeTabId:null};c.value=[...c.value,tt];let At;if(Q){if(xe){const Gt=Ge||((_n=c.value.find(Gn=>Gn.id!==tt.id&&Gn.tabIds.includes(Q)))==null?void 0:_n.id);At=Gt?c.value.find(Gn=>Gn.id===Gt):void 0,At&&ue(At.id,Q)}tt.tabIds=[Q],tt.activeTabId=Q}const _t={type:"leaf",groupId:E},Yt={type:"leaf",groupId:tt.id};l.value=ne(l.value,E,{type:"split",id:`split-${b++}`,orientation:H,ratio:50,first:De==="before"?Yt:_t,second:De==="before"?_t:Yt}),u.value=tt.id,n.value=tt.activeTabId,xe&&At&&At.id!==tt.id&&At.tabIds.length===0&&c.value.length>1&&Y(At.id)},k=E=>{var H;R(u.value,E,((H=I.value)==null?void 0:H.id)||null,!1)},x=(E,H,Q,xe)=>{const De=c.value.find(tt=>tt.id===H);if(!De)return;if(xe===H||!xe&&De.tabIds.includes(E)){const tt=De.tabIds.indexOf(E);if(tt===-1)return;Jr(De.tabIds,tt,Q),De.activeTabId=E,u.value=De.id,n.value=E;return}const vt=(xe?c.value.find(tt=>tt.id===xe&&tt.tabIds.includes(E)):void 0)||c.value.find(tt=>tt.id!==H&&tt.tabIds.includes(E));if(vt&&ue(vt.id,E),De.tabIds.includes(E)){Q!==void 0&&Jr(De.tabIds,De.tabIds.indexOf(E),Q),De.activeTabId=E,u.value=De.id,n.value=E,$();return}j(E,H,Q),$()},D=(E,H,Q)=>{x(H,E,Q,E)},fe=E=>{Y(E)},Oe=(E,H)=>{const Q=re(l.value,E);if(!Q)return;const xe=H==="start"?Q.first:Q.second,De=H==="start"?Q.second:Q.first,Ge=P(xe),vt=P(De);if(vt.length===0)return;const tt=c.value.find(At=>At.id===vt[0]);if(tt){for(const At of Ge){const _t=c.value.find(Yt=>Yt.id===At);if(_t)for(const Yt of _t.tabIds)tt.tabIds.includes(Yt)||tt.tabIds.push(Yt)}tt.activeTabId||(tt.activeTabId=tt.tabIds[0]??null),c.value=c.value.filter(At=>!Ge.includes(At.id)),l.value=ie(l.value,E,De),Ge.includes(u.value)&&(u.value=tt.id,n.value=tt.activeTabId)}},oe=()=>{const E=c.value[0];if(!E)return;const H=new Set,Q=[];for(const De of c.value)for(const Ge of De.tabIds)H.has(Ge)||(H.add(Ge),Q.push(Ge));const xe=n.value&&H.has(n.value)?n.value:Q[0]??null;c.value=[{id:E.id,tabIds:Q,activeTabId:xe}],l.value={type:"leaf",groupId:E.id},u.value=E.id,n.value=xe},st=E=>E.type==="leaf"?E:{...E,ratio:50,first:st(E.first),second:st(E.second)},bt=()=>{l.value=st(l.value)},rt=E=>{var Q;const H=t.value.find(xe=>xe.fileId===E);if(H){for(const xe of c.value){const De=xe.tabIds.indexOf(H.id);De!==-1&&(xe.tabIds.splice(De,1),xe.activeTabId===H.id&&W(xe,De))}t.value=t.value.filter(xe=>xe.id!==H.id),Ms(H.id),n.value===H.id&&(n.value=((Q=T.value)==null?void 0:Q.activeTabId)??null),$()}},Qt=()=>{t.value=[],Ms(),n.value=null,c.value=[{id:"group-1",tabIds:[],activeTabId:null}],l.value={type:"leaf",groupId:"group-1"},u.value="group-1",v=2,b=1},le=(E,H)=>{const Q=t.value.find(xe=>xe.fileId===E.id);Q&&(Q.name=H,Q.path=E.path)},pe=(E,H,Q=!1)=>{const xe=t.value.find(De=>De.fileId===E.id||De.path===E.path);xe&&(!xe.isDirty||Q)&&(xe.content=H,xe.savedContent=H,Q&&(xe.isDirty=!1))};return Fe(u,E=>{const H=c.value.find(Q=>Q.id===E);H&&(n.value=H.activeTabId)}),Fe(t,J,{deep:!0}),Fe(c,J,{deep:!0}),Fe(l,J,{deep:!0}),Fe(u,J),Fe(n,J),{openTabs:t,activeEditorTabId:n,sessionCursors:s,unsavedDialogState:i,conflictState:a,activeTabObject:I,groups:c,layout:l,activeGroupId:u,activeGroup:T,saveSession:G,handleCursorChange:ve,restoreSession:X,openFileInTab:_e,handleSelectTab:Re,handleCloseTab:ze,forceCloseTab:q,handleUnsavedSave:K,handleUnsavedDontSave:we,handleUnsavedCancel:Ie,handleContentChange:Je,commitSave:et,handleSaveTab:he,handleConflictOverwrite:ce,handleConflictCancel:F,closeTabForFileId:rt,resetTabs:Qt,renameTabForFile:le,refreshTabContent:pe,findGroupOfTab:y,setActiveGroup:S,splitGroup:R,splitActiveGroup:k,moveTab:x,reorderTab:D,closeGroup:fe,collapseSplit:Oe,detachGroupFromLayout:V,reattachGroupToLayout:Pe,resetLayout:oe,resetSplitRatios:bt,setSplitRatio:(E,H)=>{l.value=Me(l.value,E,H)}}}let ka=null,Ta=null;const Bm=e=>{ka=e},Um=e=>{Ta=e},jm=Xa("editor",()=>{const e=Gu(),t=Hu();function n(c,l){c.content=l.content,c.mtime=l.mtime,c.size=l.size,c.readOnly=l.truncated,a.refreshTabContent(c,l.content);const u=a.openTabs.value.find(v=>v.fileId===c.id||v.path===c.path);u&&(u.readOnly=l.truncated,u.truncatedBytes=l.truncated?l.size:void 0,u.size=l.size)}async function s(c,l=!1){const u=e.workspaceRootPath;if(!(!u||c.isFolder)&&!(!l&&c.content&&c.content.length>0))try{const v=Pt(u,c.path);const b=Da.take(v,{mtime:c.mtime,size:c.size});if(b){n(c,b);return}const I=await me.readFileEx(v);n(c,I)}catch{}}async function i(c,l,u){try{await me.writeFile(l,u),c.mtime=await me.statMtime(l),Da.delete(l),ka==null||ka(c.path)}catch{}}const a=Wm({getWorkspaceItems:()=>e.workspaceItems,getWorkspaceRoot:()=>e.workspaceRootPath,findItemById:oi,findFileByPath:Ao,findOrLoadFileByPath:_l,ensureFileContent:(c,l)=>s(c,l),writeDiskFile:(c,l,u)=>i(c,l,u),showToast:c=>t.showToast(c),setActiveNavTab:c=>t.setActiveNavTab(c),onDidSave:(c,l)=>Ta==null?void 0:Ta(c,l)});return{...a,ensureFileContent:s,writeDiskFile:i}}),Hm=[{id:"f-main",name:"main.py",path:"/main.py",isFolder:!1,parentId:null,content:`# Python You Python IDE - Main Entry Point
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
`}],Yu=/(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)\s*(kB|MB|GB)/i,Ju=/(\d{1,3})\s*%/,Gm=/eta\s+\d+:\d{2}/;function Vm(e){return e?e.includes("━")||e.includes("╸")||Yu.test(e)||Gm.test(e)?!0:Ju.test(e)&&e.trim().length<=24:!1}function Km(e){const t=e.match(Yu);if(t){const s=parseFloat(t[1]),i=parseFloat(t[2]);if(i>0)return Math.max(0,Math.min(100,Math.round(s/i*100)))}const n=e.match(Ju);if(n){const s=parseInt(n[1],10);if(s>=0&&s<=100)return s}return null}const Ze=()=>Math.random().toString(36).substring(2),Qm=/^([A-Za-z_][A-Za-z0-9_.]*)\s*:\s*(.+)$/,Ym=/^([A-Za-z_][A-Za-z0-9_.]*)$/;function Xu(e){const t=e.split(/\r?\n/).map(n=>n.trimEnd());for(let n=t.length-1;n>=0;n--){const s=t[n].match(Qm),i=s?null:t[n].match(Ym);if(!s&&!i)continue;let a="";for(let l=n-1;l>=0;l--){const u=t[l].match(/File "([^"]+)".*line (\d+)/);if(!u||/^<(?:string|frozen [^>]+)>$/.test(u[1]))continue;const v=u[1].split(/[\\/]/).pop()||u[1];a=Ke("errorLocation",{file:v,line:u[2]});break}return i&&!a?null:`${(s||i)[1]}${s?`：${s[2]}`:""}${a}`}return null}function Ma(e,t){const n=Xu(t);e({id:Ze(),type:"error",text:n?`${Ce("errorSummaryPrefix")}${n}`:t,timestamp:new Date().toLocaleTimeString()}),n&&n!==t&&e({id:Ze(),type:"error",text:t,collapsible:!0,timestamp:new Date().toLocaleTimeString()})}const Zu=e=>{let t="";const n=()=>{t&&(Ma(e,t.replace(/\n$/,"")),t="")},s=/^(Traceback \(most recent call last\):|\s+File ")/,i=c=>{const l=/^(?:>>>|\.\.\.)[ \t]+/.exec(c);return l&&s.test(c.slice(l[0].length))?c.slice(l[0].length):c};return{push:(c,l=!1)=>{const u=i(c);if(!t&&!s.test(u)){e({id:Ze(),type:"stderr",text:l?u:u+`
`,partial:l||void 0,timestamp:new Date().toLocaleTimeString()});return}t+=l?u:u+`
`,!l&&Xu(t)&&n()},flush:n}},Jm="@@PYSTUDIO_IMG@@",ed=e=>{const t=[];for(const n of e){const s=t[t.length-1],i=(s==null?void 0:s.open)&&s.out.type===n.type&&!s.out.image&&!n.image&&!n.collapsible;if(i&&n.partial){s.text+=n.text;continue}if(i&&!n.partial){s.text+=n.text,s.open=!1;continue}t.push({key:n.id,out:n,text:n.text,open:!!n.partial})}return t},Xm=e=>{const t=[[]];let n=0,s=0,i=0;const a=e.length;for(;i<a;){const c=e[i];if(c==="\x1B"){const l=e[i+1];if(l==="["){let u=i+2;for(;u<a&&!(e.charCodeAt(u)>=64&&e.charCodeAt(u)<=126);)u++;i=u<a?u+1:a}else if(l==="]"){let u=i+2;for(;u<a&&e[u]!=="\x07"&&!(e[u]==="\x1B"&&e[u+1]==="\\");)u++;i=u<a?e[u]==="\x07"?u+1:u+2:a}else i+=2;continue}if(c==="\r"){s=0,i++;continue}if(c==="\b"){s>0&&(t[n].splice(s-1,1),s--),i++;continue}if(c===`
`){t.push([]),n++,s=0,i++;continue}t[n][s]=c,s++,i++}return t.map(c=>c.join("")).join(`
`)},Lo=e=>Xm(e.text),Na=(e={})=>{const t=e.emitPartial!==!1;let n="",s=0;return{push(i,a){const c=n+i,l=[];let u="";if(a){const v=c.split(`
`),b=v.pop()??"";v.forEach((I,T)=>l.push(T===0?I.slice(s):I)),n=b,v.length>0&&(s=0),t&&!n.startsWith(Jm)&&(u=n.slice(s),v.length===0&&(s=n.length))}else{if(n===""){const v=c.split(`
`),b=v.pop()??"";v.forEach((I,T)=>l.push(T===0?I.slice(s):I)),l.push(b.slice(s))}else if(s===0){let v=c;v.endsWith(`
`)&&(v=v.slice(0,-1)),l.push(v)}else l.push(c.slice(s));n="",s=0}return{completeLines:l,partialText:u}}}},td="python_you_installed_packages";function nd(e){return`${td}:${e}`}const fc=new Set(["sys","os","math","random","time","datetime","json","re","string","collections","functools","itertools","typing","io","pathlib","copy","struct","enum","dataclasses","abc","ast","asyncio","base64","hashlib","unittest","logging","traceback","inspect","threading","queue","subprocess","csv","xml","urllib","http","socket","sqlite3","tempfile","shutil","glob","select","signal","errno","getpass","platform","types","weakref","gc"]),hc={sklearn:"scikit-learn",bs4:"beautifulsoup4",PIL:"pillow",cv2:"opencv-python",yaml:"pyyaml",requests_mock:"requests-mock"};function xl(e){if(!e)return[];const t=new Set,n=e.split(`
`);for(const s of n){const i=s.trim();if(!i||i.startsWith("#"))continue;let a=i.match(/^import\s+([a-zA-Z0-9_,\s.]+)/);if(a&&a[1]){const c=a[1].split(",");for(const l of c){const u=l.trim().split(".")[0].split(/\s+as\s+/)[0].trim();if(u&&!fc.has(u)){const v=hc[u]||u;t.add(v)}}continue}if(a=i.match(/^from\s+([a-zA-Z0-9_.]+)\s+import/),a&&a[1]){const c=a[1].split(".")[0].trim();if(c&&!fc.has(c)){const l=hc[c]||c;t.add(l)}}}return Array.from(t)}function Zm(e){const t=new Set;function n(s){for(const i of s)i.isFolder&&i.children?n(i.children):!i.isFolder&&i.name.endsWith(".py")&&i.content&&xl(i.content).forEach(c=>t.add(c))}return n(e),Array.from(t)}function Fo(e="native"){try{const t=We.getItem(nd(e));if(t){const n=JSON.parse(t);if(Array.isArray(n))return n}if(e==="native"){const n=We.getItem(td);if(n){const s=JSON.parse(n);if(Array.isArray(s))return s}}}catch{}return[]}function kl(e,t="native"){try{We.setItem(nd(t),JSON.stringify(Array.from(new Set(e))))}catch{}}function Xr(e,t){const n=Array.from(new Set([...Fo(t),e]));return kl(n,t),n}function ef(e,t){const n=Fo(t).filter(s=>s!==e);return kl(n,t),n}function tf(e){const t=new Set,n=s=>{for(const i of s)i.isFolder?i.children&&n(i.children):i.name.endsWith(".py")&&t.add(i.name.slice(0,-3))};return n(e),t}const sd="python_you_recent_packages",nf=20;function Co(){try{const e=We.getItem(sd);if(e){const t=JSON.parse(e);if(Array.isArray(t))return t.filter(n=>n&&typeof n.name=="string"&&typeof n.at=="number")}}catch{}return[]}function gc(e){const t=e.trim().toLowerCase();if(!t)return;const n=Co().filter(s=>s.name!==t);n.unshift({name:t,at:Date.now()});try{We.setItem(sd,JSON.stringify(n.slice(0,nf)))}catch{}}function vc(e,t){const n=Zm(e),s=[];return Array.from(new Set([...n,...s]))}const ln=()=>new Date().toLocaleTimeString(),sf=(e,t)=>{const n=/\.plot\(|plt\.|pyplot|savefig|\.bar\(|\.scatter\(|\.hist\(/,s=a=>n.test(a)||xl(a).some(c=>c==="matplotlib"||c==="pylab");if(s(e))return!0;const i=a=>a.some(c=>c.isFolder?!!c.children&&i(c.children):c.name.endsWith(".py")&&s(c.content||""));return i(t)},id=()=>`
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
                print(${JSON.stringify(Ce("missingCjkFontHint"))})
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
`,yc="@@PYSTUDIO_IMG@@",od=e=>e.startsWith(yc)?"data:image/png;base64,"+e.slice(yc.length):null,of=/^[>.\s]+$/;function af(e){const t=e.trim();return!t||t===">>>"||t==="..."?"":e.replace(/^\s*(>>>|\.\.\.)\s*/,"")}class bc{constructor(t,n){He(this,"awaitingInput",C(!1));He(this,"started",!1);He(this,"stderrSink",null);He(this,"stdout",Na());He(this,"output",null);He(this,"openLine",!1);He(this,"promptBuf","");He(this,"ready",!1);He(this,"readyWaiters",[]);He(this,"busy",!1);He(this,"suiteSubmitted",!1);He(this,"done",null);this.host=t,this.key=n}resetBuffers(){var n;(n=this.stderrSink)==null||n.sink.flush(),this.stderrSink=null,this.stdout=Na(),this.awaitingInput.value=!1,this.promptBuf="",this.openLine=!1,this.ready=!1,this.busy=!1,this.suiteSubmitted=!1,this.readyWaiters.splice(0).forEach(s=>s()),this.finishStatement()}hardReset(){this.resetBuffers(),this.started=!1}finishStatement(){const t=this.done;this.done=null,t&&t()}pushStdout(t,n,s){const{completeLines:i,partialText:a}=this.stdout.push(t,n),c=this.openLine;let l=!1;for(const u of i){const v=od(u);if(v){s({id:Ze(),type:"stdout",text:"",image:v,timestamp:ln()}),l=!0;continue}const b=af(u.replace(/\n+$/,""));b?(s({id:Ze(),type:"stdout",text:b+`
`,timestamp:ln()}),l=!0):c&&(s({id:Ze(),type:"stdout",text:`
`,timestamp:ln()}),l=!0)}l&&(this.openLine=!1),a&&!/^[>.\s]+$/.test(a)&&(this.openLine=!0,s({id:Ze(),type:"stdout",text:a,partial:!0,timestamp:ln()}))}pumpPrompt(){for(;;){const t=this.promptBuf.replace(/^\s+/,"");if(!t){this.promptBuf="";return}if(t.startsWith(">>>")){this.promptBuf=t.slice(3),this.onPrimaryPrompt();continue}if(t.startsWith("...")){this.promptBuf=t.slice(3),this.onContinuationPrompt();continue}if(">>>".startsWith(t)||"...".startsWith(t)){this.promptBuf=t;return}this.promptBuf="";return}}onPrimaryPrompt(){if(this.suiteSubmitted=!1,this.awaitingInput.value=!1,!this.ready){this.ready=!0,this.readyWaiters.splice(0).forEach(t=>t());return}this.busy&&(this.busy=!1,this.openLine&&this.output&&this.pushStdout(`
`,!1,this.output),this.finishStatement())}onContinuationPrompt(){!this.busy||this.awaitingInput.value||this.suiteSubmitted||(this.suiteSubmitted=!0,me.replInput("",this.key).catch(()=>{}))}forward(t,n,s,i=!1){if(this.output=s,t==="stdout")this.pushStdout(n,i,s);else if(t==="stderr"){let a=n;if(a.includes("")&&(a=a.replace(/\x1e/g,""),this.awaitingInput.value=!0,!a))return;if(of.test(a)){this.promptBuf+=a,this.pumpPrompt();return}this.promptBuf="",(!this.stderrSink||this.stderrSink.onOutput!==s)&&(this.stderrSink={sink:Zu(s),onOutput:s}),this.stderrSink.sink.push(a,i)}else t==="done"&&(this.resetBuffers(),this.started=!1,this.host.setListener(this.key,null),s({id:Ze(),type:"system",text:Ce("replSessionEnded"),timestamp:ln()}))}async run(t,n,s){if(await this.host.ensureListener(),this.host.setListener(this.key,(a,c,l)=>this.forward(a,c,n,l)),!this.started)try{await me.replStart(s,id(),this.key),this.started=!0,this.ready=!1,this.busy=!1}catch(a){this.started=!1,this.host.setListener(this.key,null),n({id:Ze(),type:"error",text:Ke("replStartFailed",{err:(a==null?void 0:a.message)||a}),timestamp:ln()});return}if(this.ready||await new Promise(a=>this.readyWaiters.push(a)),!this.started||!this.ready)return;this.busy=!0,this.suiteSubmitted=!1;const i=new Promise(a=>{this.done=a});try{await me.replInput(t,this.key)}catch(a){this.done=null,this.busy=!1,n({id:Ze(),type:"error",text:String((a==null?void 0:a.message)||a),timestamp:ln()});return}await i}writeInput(t){return this.awaitingInput.value=!1,this.output&&this.pushStdout(t+`
`,!1,this.output),me.replInput(t,this.key)}beginInterrupt(){this.awaitingInput.value&&(this.awaitingInput.value=!1,this.openLine&&this.output&&this.pushStdout(`
`,!1,this.output))}}class rf{constructor(){He(this,"detected",null);He(this,"pythonAvailable",!1);He(this,"pythonVersion","");He(this,"listenerRegistered",!1);He(this,"listeners",{run:null,repl:null,term:null,pip:null});He(this,"repl",new bc(this,"repl"));He(this,"term",new bc(this,"term"));He(this,"runStdout",Na());He(this,"runOutput",null);He(this,"runOpenLine",!1);He(this,"runAwaitingPrompt",!1);He(this,"tempWorkspacePath",null);He(this,"runActive",C(!1));He(this,"capabilities",{streaming:!0,images:!0,stdin:!0,replStdin:!0,interrupt:"process",valueEcho:"repr"});He(this,"statusLabel",C(Ce("engineLabelDefault")));He(this,"versions",C([]));He(this,"enabled",!0);He(this,"onNotice");He(this,"pipListCache",null)}get replAwaitingInput(){return this.repl.awaitingInput}get termAwaitingInput(){return this.term.awaitingInput}get runPromptAwaiting(){return this.runAwaitingPrompt}pushRunStdout(t,n){const s=this.runOutput;if(!s)return;const{completeLines:i,partialText:a}=this.runStdout.push(t,n);for(const c of i){const l=od(c);s(l?{id:Ze(),type:"stdout",text:"",image:l,timestamp:ln()}:{id:Ze(),type:"stdout",text:c+`
`,timestamp:ln()})}i.length>0&&(this.runAwaitingPrompt=!1,this.runOpenLine=!1),a&&(this.runAwaitingPrompt=!0,this.runOpenLine=!0,s({id:Ze(),type:"stdout",text:a,partial:!0,timestamp:ln()}))}get supported(){return me.available()}shortVersion(t){const n=t.match(/(\d+\.\d+)/);return n?n[1]:t}async detect(){if(this.detected!==null)return{available:this.pythonAvailable,version:this.pythonVersion};try{const t=await me.detectPython();this.pythonAvailable=!!t.available,this.pythonVersion=t.version||"",this.versions.value=t.versions||[]}catch{this.pythonAvailable=!1}return this.detected=!0,this.statusLabel.value=this.pythonAvailable?Ke("engineLocal",{version:this.shortVersion(this.pythonVersion)}):Ce("engineLabelDefault"),{available:this.pythonAvailable,version:this.pythonVersion}}async applyInterpreter(t){if(this.enabled=t!=="pyodide",t&&t!=="auto")try{await me.selectPython(t)}catch{}this.detected=null,await this.detect(),t==="pyodide"&&(this.statusLabel.value=Ce("engineLabelDefault"))}async ensureListener(){this.listenerRegistered||(await me.onPythonEvent(t=>{const n=this.listeners[t.session];n&&n(t.kind,t.text,t.partial)}),this.listenerRegistered=!0)}setListener(t,n){this.listeners[t]=n}async resolveCwd(t,n){var a;if(n)return n;if(this.tempWorkspacePath)return this.tempWorkspacePath;const s=t.map(c=>({path:c.path,content:c.content||"",isFolder:c.isFolder})),i=await me.materializeWorkspace(s);return this.tempWorkspacePath=i,(a=this.onNotice)==null||a.call(this,Ke("tempWorkspaceSaved",{path:i})),i}async runCode(t,n,s,i){if(this.listeners.run)return{success:!1,busy:!0,durationMs:0,failureKind:"interrupted"};const a=performance.now(),c="run";return await this.ensureListener(),s({id:Ze(),type:"system",text:Ke("runLocalPython",{version:this.pythonVersion||""}),timestamp:ln()}),new Promise(async l=>{this.runActive.value=!0,this.runAwaitingPrompt=!1;const u=Zu(s);this.runOutput=s,this.runStdout=Na(),this.listeners[c]=(v,b,I=!1)=>{if(v==="stdout")this.pushRunStdout(b,I);else if(v==="stderr")u.push(b,I);else if(v==="done"){this.runOpenLine&&this.pushRunStdout(`
`,!1),u.flush(),this.listeners[c]=null,this.runActive.value=!1,this.runAwaitingPrompt=!1,this.runOpenLine=!1;const T=Math.round(performance.now()-a);s({id:Ze(),type:"system",text:Ke("processExited",{code:b,duration:T}),timestamp:ln()}),l({success:b==="0",durationMs:T,failureKind:b==="0"?void 0:"exitCode"})}else v==="error"&&(this.runOpenLine&&this.pushRunStdout(`
`,!1),u.flush(),this.listeners[c]=null,this.runActive.value=!1,this.runAwaitingPrompt=!1,this.runOpenLine=!1,Ma(s,b),l({success:!1,durationMs:Math.round(performance.now()-a),failureKind:"exception"}))};try{const v=await this.resolveCwd(n,i),b=sf(t,n)?id()+`
`:"";await me.runPython(b+t,v)}catch(v){this.listeners[c]=null,this.runActive.value=!1,this.runAwaitingPrompt=!1,s({id:Ze(),type:"error",text:(v==null?void 0:v.message)||String(v),timestamp:ln()}),l({success:!1,durationMs:Math.round(performance.now()-a),failureKind:"exception"})}})}writeRunInput(t){return this.pushRunStdout(t+`
`,!1),me.runPythonInput(t)}writeReplInput(t,n="repl"){return(n==="term"?this.term:this.repl).writeInput(t)}async runREPL(t,n,s,i="repl"){return(i==="term"?this.term:this.repl).run(t,n,s)}async interrupt(t,n){if(!this.supported)return!1;t==="repl"?this.repl.beginInterrupt():t==="term"&&this.term.beginInterrupt();try{return await me.interruptPython(t,n)}catch{return!1}}runPipSession(t,n,s,i,a="install"){return new Promise(l=>{this.listeners.pip=(u,v)=>{if(u==="stdout"||u==="stderr"){if(Vm(v)){i==null||i(Km(v));return}/Installing collected packages/i.test(v)&&(i==null||i(null)),s({id:Ze(),type:u==="stdout"?"stdout":"stderr",text:v+`
`,timestamp:ln()})}else if(u==="done"){this.listeners.pip=null;const b=v==="0",I=a==="uninstall"?b?Ke("pipUninstalledOk",{name:n}):Ke("pipUninstallFailed",{name:n,code:v}):b?Ke("pipInstalledOk",{name:n}):Ke("pipInstallFailed",{name:n,code:v});s({id:Ze(),type:"system",text:I,timestamp:ln()}),this.pipListCache=null,l(b)}},t().catch(u=>{this.listeners.pip=null,s({id:Ze(),type:"error",text:Ke("pipError",{err:(u==null?void 0:u.message)||u}),timestamp:ln()}),l(!1)})})}async uninstallPackage(t,n,s){return await this.ensureListener(),this.runPipSession(()=>me.pipUninstall(t),t,n,s,"uninstall")}async check(t){return Qu(await me.checkPython(t))}async lint(t){return Om(await me.lintPython(t))}async loadPackage(t,n,s){return await this.ensureListener(),this.runPipSession(()=>me.pipInstall(t),t,n,s)}async installFromFile(t,n,s,i){return await this.ensureListener(),this.runPipSession(()=>me.pipInstallFile(t),n,s,i)}async installedPackages(t=!1){if(!t&&this.pipListCache)return this.pipListCache;try{const n=await me.pipList();return this.pipListCache=new Set(n.map(s=>s.toLowerCase())),this.pipListCache}catch{return null}}async addInterpreter(t){const n=await me.addInterpreter(t);return this.versions.value.some(s=>s.id===n.id)||(this.versions.value=[...this.versions.value,n]),n}async stop(t){if(t==="run"){try{await me.stopPython()}catch{}this.runActive.value=!1,this.runAwaitingPrompt=!1,this.runOpenLine=!1;return}try{await me.stopRepl(t)}catch{}(t==="term"?this.term:this.repl).hardReset()}}const it=new rf,lf={streaming:!0,images:!0,stdin:!0,replStdin:!0,interrupt:"process",valueEcho:"repr"};class ad{constructor(t="run"){He(this,"id","native");He(this,"capabilities",lf);He(this,"workspaceRootProvider",()=>null);this.session=t}get runActive(){return it.runActive.value}get replAwaitingInput(){return it.replAwaitingInput.value}get termAwaitingInput(){return it.termAwaitingInput.value}get runPromptAwaiting(){return it.runPromptAwaiting}get supported(){return it.supported}async available(){return!it.supported||!it.enabled?!1:(await it.detect()).available}runScript(t,n,s){return it.runCode(t,n,s,this.workspaceRootProvider())}check(t){return it.check(t)}lint(t){return it.lint(t)}runStatement(t,n){return it.runREPL(t,n,this.workspaceRootProvider(),this.session==="repl"?"repl":"term")}requestInput(t){if(t===null)return;let n;this.session==="repl"?n=it.writeReplInput(t,"repl"):it.runActive.value?n=it.writeRunInput(t):n=it.writeReplInput(t,"term"),n.catch(()=>{})}interrupt(t){return this.session==="repl"?it.interrupt("repl",t):it.interrupt(it.runActive.value?"run":"term",t)}loadPackage(t,n,s){return n?it.loadPackage(t,n,s):Promise.resolve(!1)}uninstall(t,n,s){return n?it.uninstallPackage(t,n,s).then(i=>i?"done":"failed"):Promise.resolve("failed")}listInstalled(t=!1){return it.installedPackages(t)}installFromFile(t,n,s,i){return it.installFromFile(t,n,s,i)}stop(){return it.supported?this.session==="repl"?it.stop("repl"):it.stop("run").then(()=>it.stop("term")):Promise.resolve()}}function _c(e){const t=[],n=s=>{for(const i of s)i.isFolder?i.children&&n(i.children):t.push({path:i.path,content:i.content||""})};return n(e),t}const cf="python_you_pyodide_base",Jn=()=>new Date().toLocaleTimeString(),uf={streaming:!0,images:!0,stdin:!0,replStdin:!1,interrupt:"worker-reset",valueEcho:"string"},Ja=class Ja{constructor(t,n){He(this,"id","pyodide");He(this,"capabilities",uf);He(this,"worker",null);He(this,"workerReady",!1);He(this,"workerLoading",!1);He(this,"initResolve",null);He(this,"initTimer",null);He(this,"lastInitError","");He(this,"checkResolve",null);He(this,"lintResolve",null);He(this,"runtimePythonVersion","");He(this,"currentOp",null);this.stdinWaiting=t,this.stdinPrompt=n}get ready(){return this.workerReady}get loading(){return this.workerLoading}get lastError(){return this.lastInitError}get pythonVersion(){return this.runtimePythonVersion}available(){return Promise.resolve(this.workerReady)}ensureWorker(){if(this.worker)return this.worker;const t=new Worker(new URL("/Python-You/assets/pyodideWorker-CDHNI5eQ.js",import.meta.url),{type:"module"});return t.onmessage=n=>this.handleWorkerMessage(n.data),t.onerror=n=>{const s=n.message||Ce("pyodideCdnUnavailable"),i=this.currentOp;this.currentOp=null,i&&(Ma(i.onOutput,s),i.resolve({success:!1})),this.failInit(s)},this.worker=t,t}terminateWorker(){var t;(t=this.worker)==null||t.terminate(),this.worker=null,this.workerReady=!1,this.workerLoading=!1,this.runtimePythonVersion=""}clearInitTimer(){this.initTimer!==null&&(clearTimeout(this.initTimer),this.initTimer=null)}failInit(t){var n;this.lastInitError=t,this.clearInitTimer(),this.workerLoading=!1,(n=this.initResolve)==null||n.call(this,!1),this.initResolve=null,this.terminateWorker()}handleWorkerMessage(t){var n,s,i,a,c,l;switch(t.type){case"ready":this.workerReady=!0,this.workerLoading=!1,this.runtimePythonVersion=t.pythonVersion||"",this.clearInitTimer(),(n=this.initResolve)==null||n.call(this,!0),this.initResolve=null;break;case"init-error":this.failInit(t.text);break;case"stdout":case"stderr":case"system":(s=this.currentOp)==null||s.onOutput({id:Ze(),type:t.type,text:t.text,partial:t.partial,timestamp:Jn()});break;case"error":this.currentOp&&Ma(this.currentOp.onOutput,t.text);break;case"image":(i=this.currentOp)==null||i.onOutput({id:Ze(),type:"stdout",text:"",image:t.dataUrl,timestamp:Jn()});break;case"need-input":{this.stdinWaiting.value=!0,this.stdinPrompt.value=t.prompt||"";break}case"check-result":(a=this.checkResolve)==null||a.call(this,t.result),this.checkResolve=null;break;case"lint-result":(c=this.lintResolve)==null||c.call(this,t.items),this.lintResolve=null;break;case"done":(l=this.currentOp)==null||l.resolve({success:t.success,value:t.value??null}),this.currentOp=null;break}}runInWorker(t,n){return new Promise(s=>{if(!this.worker){s({success:!1});return}if(this.currentOp){s({success:!1});return}this.currentOp={onOutput:n,resolve:s},this.worker.postMessage(t)})}init(t){if(this.workerReady)return Promise.resolve(!0);if(this.workerLoading)return Promise.resolve(!1);this.workerLoading=!0,this.lastInitError="",t==null||t({id:Ze(),type:"system",text:Ce("pyodideLoading"),timestamp:Jn()});const n=this.ensureWorker();return new Promise(s=>{this.initResolve=s,this.initTimer=setTimeout(()=>this.failInit(Ce("pyodideInitTimeout")),Ja.PYODIDE_TIMEOUT_MS);let i="";try{i=We.getItem(cf)||""}catch{}n.postMessage({type:"init",packageBaseUrl:i})})}syncFileSystem(t){!this.workerReady||!this.worker||this.worker.postMessage({type:"sync-fs",files:_c(t)})}check(t){if(!this.workerReady||!this.worker)return Promise.resolve([]);if(this.currentOp)return Promise.resolve([]);const n=this.worker;return new Promise(s=>{const i=setTimeout(()=>{this.checkResolve===a&&(this.checkResolve=null),s([])},4e3),a=c=>{clearTimeout(i),s(Qu(c))};this.checkResolve=a,n.postMessage({type:"check",code:t})})}lint(t,n){if(!this.workerReady||!this.worker||this.currentOp)return Promise.resolve(null);const s=this.worker;return new Promise(i=>{const a=setTimeout(()=>{this.lintResolve===c&&(this.lintResolve=null),i(null)},4e3),c=l=>{clearTimeout(a),i(l)};this.lintResolve=c,s.postMessage({type:"lint",code:t,unusedImports:n})})}async runScript(t,n,s){const i=performance.now();s({id:Ze(),type:"stdout",text:`
`,timestamp:Jn()});const a=await this.runInWorker({type:"run",code:t,files:_c(n)},s),c=Math.round(performance.now()-i);return s({id:Ze(),type:"stdout",text:`
`,timestamp:Jn()}),a.success&&s({id:Ze(),type:"system",text:Ke("processFinishedCode",{duration:c}),timestamp:Jn()}),{success:a.success,durationMs:c}}async runStatement(t,n){const s=await this.runInWorker({type:"repl",statement:t},n);return s.value&&n({id:Ze(),type:"stdout",text:s.value,timestamp:Jn()}),s.value??void 0}requestInput(t){var n;(n=this.worker)==null||n.postMessage({type:"input",value:t})}async loadPackage(t,n,s){return this.currentOp?(n==null||n({id:Ze(),type:"system",text:Ce("pkgInstallBusy"),timestamp:Jn()}),!1):(await this.runInWorker({type:"install",pkg:t},n??(()=>{}))).success}uninstall(t,n){return n==null||n({id:Ze(),type:"system",text:Ke("pkgUninstalledListOnly",{name:t}),timestamp:Jn()}),Promise.resolve("list-only")}listInstalled(){return Promise.resolve(null)}async stop(){if(this.initResolve){const t=this.initResolve;this.initResolve=null,this.clearInitTimer(),this.workerLoading=!1,this.lastInitError=Ce("pyodideStopped"),this.terminateWorker(),t(!1);return}if(this.worker&&this.currentOp){const t=this.currentOp;this.currentOp=null,this.terminateWorker(),t.onOutput({id:Ze(),type:"system",text:Ce("pyodideStopped"),timestamp:Jn()}),t.resolve({success:!1})}}};He(Ja,"PYODIDE_TIMEOUT_MS",15e3);let Fa=Ja;class St extends Error{constructor(t){super(t),this.name="DemoUnsupportedError"}}class ht extends Error{constructor(t){super(t),this.name="DemoRuntimeError"}}class un{constructor(t){this.value=t}}const jn=e=>e instanceof un,qt=e=>typeof e=="number"||e instanceof un,Ot=e=>typeof e=="number"?e:e.value,rd=(e,t,n)=>jn(e)||jn(t)?new un(n):n,Ts=e=>typeof e=="object"&&e!==null&&!Array.isArray(e)&&!(e instanceof un),Sa=e=>e==null?!1:typeof e=="boolean"?e:qt(e)?Ot(e)!==0:typeof e=="string"||Array.isArray(e)?e.length>0:Ts(e)?Object.keys(e).length>0:!0,df=e=>{if(!Number.isFinite(e))return e>0?"inf":e<0?"-inf":"nan";const t=String(e);return Number.isInteger(e)?`${t}.0`:t},Do=e=>`'${e.replace(/\\/g,"\\\\").replace(/'/g,"\\'").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/\t/g,"\\t")}'`,Wa=e=>typeof e=="string"?Do(e):Dt(e),Dt=e=>e==null?"None":typeof e=="boolean"?e?"True":"False":typeof e=="number"?String(e):jn(e)?df(e.value):typeof e=="string"?e:Array.isArray(e)?`[${e.map(Wa).join(", ")}]`:Ts(e)?`{${Object.entries(e).map(([n,s])=>`${Do(n)}: ${Wa(s)}`).join(", ")}}`:String(e),Zr=e=>{if(e instanceof un)return e.value;if(Array.isArray(e))return e.map(Zr);if(Ts(e)){const t={};for(const[n,s]of Object.entries(e))t[n]=Zr(s);return t}return e},fi=(e,t)=>{if(qt(e)&&qt(t))return Ot(e)===Ot(t);if(Array.isArray(e)&&Array.isArray(t))return e.length===t.length&&e.every((n,s)=>fi(n,t[s]));if(Ts(e)&&Ts(t)){const n=Object.keys(e);return n.length===Object.keys(t).length&&n.every(s=>Object.prototype.hasOwnProperty.call(t,s)&&fi(e[s],t[s]))}return e===t},on=(e,t)=>{if(!qt(e))throw new ht(`${t} 需要数字，实际是 ${Dt(e)}`);return Ot(e)},hs=(e,t)=>{if(typeof e!="string")throw new ht(`${t} 需要字符串，实际是 ${Dt(e)}`);return e},Ea=(e,t)=>{if(!Array.isArray(e))throw new ht(`${t} 需要列表，实际是 ${Dt(e)}`);return e},Fs=(e,t)=>{const n=on(e,t);if(!Number.isInteger(n))throw new ht(`${t} 需要整数，实际是 ${Dt(e)}`);return n},wc=(e,t)=>{if(qt(e)&&qt(t))return rd(e,t,Ot(e)+Ot(t));if(typeof e=="string"&&typeof t=="string")return e+t;if(Array.isArray(e)&&Array.isArray(t))return[...e,...t];throw new ht(`不支持相加：${Dt(e)} + ${Dt(t)}`)},ld=(e,t)=>{if(qt(e)&&qt(t))return rd(e,t,Ot(e)*Ot(t));if(typeof e=="string"&&qt(t))return e.repeat(Math.max(0,Math.trunc(Ot(t))));if(typeof t=="string"&&qt(e))return t.repeat(Math.max(0,Math.trunc(Ot(e))));if(Array.isArray(e)&&qt(t)){const n=[];for(let s=0;s<Math.max(0,Math.trunc(Ot(t)));s++)n.push(...e);return n}if(Array.isArray(t)&&qt(e))return ld(t,e);throw new ht(`不支持相乘：${Dt(e)} * ${Dt(t)}`)},pf=(e,t)=>{const n=on(t,"除法");if(n===0)throw new ht("division by zero");return new un(on(e,"除法")/n)},mf=(e,t)=>{const n=on(t,"整除");if(n===0)throw new ht("integer division or modulo by zero");const s=Math.floor(on(e,"整除")/n);return jn(e)||jn(t)?new un(s):s},ff=(e,t)=>{const n=on(e,"取模"),s=on(t,"取模");if(s===0)throw new ht("integer division or modulo by zero");const i=n-Math.floor(n/s)*s;return jn(e)||jn(t)?new un(i):i},hf=(e,t)=>{const n=on(e,"幂运算"),s=on(t,"幂运算"),i=Math.pow(n,s);return jn(e)||jn(t)||s<0?new un(i):i},xc=e=>{const t=on(e,"一元负号");return jn(e)?new un(-t):-t},gf=e=>{const t=on(e,"一元加号");return jn(e)?new un(t):t},vf=(e,t,n)=>{if(qt(t)&&qt(n)){const s=Ot(t),i=Ot(n);switch(e){case"<":return s<i;case"<=":return s<=i;case">":return s>i;case">=":return s>=i}}if(typeof t=="string"&&typeof n=="string")switch(e){case"<":return t<n;case"<=":return t<=n;case">":return t>n;case">=":return t>=n}throw new ht(`不支持比较：${Dt(t)} ${e} ${Dt(n)}`)},kc=(e,t)=>{if(typeof e=="string"){if(typeof t!="string")throw new ht("'in <string>' requires string as left operand");return e.includes(t)}if(Array.isArray(e))return e.some(n=>fi(n,t));if(Ts(e)){if(typeof t!="string")throw new St("字典的 in 只支持字符串键");return Object.prototype.hasOwnProperty.call(e,t)}throw new ht(`不支持 in：${Dt(e)}`)},yf=(e,t)=>{const n=on(e,"round"),s=t===void 0?0:Fs(t,"round"),i=Math.pow(10,s),a=n*i,c=Math.floor(a),l=a-c,v=(Math.abs(l-.5)<1e-9?c%2===0?c:c+1:Math.round(a))/i;return s>0?new un(v):v},bf=/^(?:\d[\d_]*(?:\.[\d_]*)?|\.\d[\d_]*)(?:[eE][+-]?\d+)?/,_f=/^[\p{L}_][\p{L}\p{N}_]*/u,wf=new Set(["**","//","==","!=","<=",">="]),xf=new Set(Array.from("+-*/%<>()[]{},.:=")),cd=e=>{switch(e){case"n":return`
`;case"t":return"	";case"r":return"\r";case"0":return"\0";case"a":return"\x07";case"b":return"\b";case"f":return"\f";case"v":return"\v";case"\\":return"\\";case"'":return"'";case'"':return'"';default:return"\\"+e}};function ud(e){const t=[];let n=0;for(;n<e.length;){const s=e[n];if(/\s/.test(s)){n++;continue}if((s==="f"||s==="F")&&(e[n+1]==='"'||e[n+1]==="'")){const c=e[n+1];let l=n+2,u="";for(;l<e.length;){if(e[l]==="\\"){u+=e[l]+(e[l+1]??""),l+=2;continue}if(e[l]===c)break;u+=e[l++]}if(l>=e.length)throw new St("f-string 没有闭合");t.push({kind:"fstring",value:u}),n=l+1;continue}if(s==='"'||s==="'"){const c=e.startsWith(s.repeat(3),n),l=c?s.repeat(3):s;let u=n+l.length,v="";for(;u<e.length&&!(c&&e.startsWith(l,u)||!c&&e[u]===s);){if(e[u]==="\\"){v+=cd(e[u+1]??""),u+=2;continue}v+=e[u++]}if(u>=e.length)throw new St("字符串没有闭合");t.push({kind:"string",value:v}),n=u+l.length;continue}if(/[0-9]/.test(s)||s==="."&&/[0-9]/.test(e[n+1]??"")){const c=bf.exec(e.slice(n));if(!c)throw new St("无法识别的数字");const l=c[0],u=l.replace(/_/g,"");t.push({kind:"number",value:/[.eE]/.test(u)?new un(Number(u)):Number(u)}),n+=l.length;continue}const i=_f.exec(e.slice(n));if(i){t.push({kind:"name",value:i[0]}),n+=i[0].length;continue}const a=e.slice(n,n+2);if(wf.has(a)){t.push({kind:"op",value:a}),n+=2;continue}if(xf.has(s)){t.push({kind:"op",value:s}),n++;continue}throw new St(`无法识别的字符 ${s}`)}return t.push({kind:"eof"}),t}function kf(e,t){const n=t.trim();if(!n)return Dt(e);let s=n,i=" ",a="";s.length>=2&&"<>^".includes(s[1])?(i=s[0],a=s[1],s=s.slice(2)):s&&"<>^".includes(s[0])&&(a=s[0],s=s.slice(1));const c=/^([+\- ])?(0)?(\d+)?(?:\.(\d+))?([dfeE%gG])?$/.exec(s);if(!c)throw new St(`不支持的格式说明符 :${t}`);const[,l,u,v,b,I]=c,T=v?parseInt(v,10):0;let y;if(!I||I==="s")y=Dt(e);else if(qt(e)){const j=Ot(e);if(I==="d")y=String(Math.trunc(j));else if(I==="f")y=j.toFixed(b?parseInt(b,10):6);else if(I==="%")y=(j*100).toFixed(b?parseInt(b,10):6)+"%";else if(I==="e"||I==="E"){const te=b?parseInt(b,10):6;y=j.toExponential(te),I==="E"&&(y=y.toUpperCase())}else y=String(j)}else throw new ht(`格式说明符 :${t} 只支持数字`);if(l==="+"&&qt(e)&&Ot(e)>=0&&(y="+"+y),y.length>=T)return y;const M=T-y.length;if(a==="<")return y+i.repeat(M);if(a==="^"){const j=Math.floor(M/2);return i.repeat(j)+y+i.repeat(M-j)}if(a===">"||!a&&qt(e)){if(u&&!a){const j=y.startsWith("-")||y.startsWith("+")?y[0]:"";return j+"0".repeat(M)+(j?y.slice(1):y)}return i.repeat(M)+y}return y+i.repeat(M)}const Tf=new Set(["lambda","for","if","elif","else","while","def","class","import","from","return","yield","with","as","try","except","finally","raise","assert","del","global","nonlocal","async","await","break","continue","pass"]);class Tl{constructor(t,n,s){He(this,"pos",0);this.tokens=t,this.scope=n,this.builtins=s}parse(){const t=this.parseOr(),n=this.peek();if(n.kind!=="eof")throw new St(n.kind==="op"||n.kind==="name"?`不支持的运算符/语法 ${n.value}`:"表达式后还有多余内容");return t}parseFragment(t){return new Tl(ud(t),this.scope,this.builtins).parse()}peek(){return this.tokens[this.pos]}eatOp(t){const n=this.peek();return n.kind==="op"&&n.value===t?(this.pos++,!0):!1}expectOp(t){if(!this.eatOp(t))throw new St(`缺少 ${t}`)}eatName(t){const n=this.peek();return n.kind==="name"&&n.value===t?(this.pos++,!0):!1}parseOr(){let t=this.parseAnd();for(;this.eatName("or");){const n=this.parseAnd();t=Sa(t)?t:n}return t}parseAnd(){let t=this.parseNot();for(;this.eatName("and");){const n=this.parseNot();t=Sa(t)?n:t}return t}parseNot(){return this.eatName("not")?!Sa(this.parseNot()):this.parseComparison()}parseComparison(){var s;const t=[this.parseAdditive()],n=[];for(;;){const i=this.peek();if(i.kind==="op"&&["==","!=","<","<=",">",">="].includes(i.value)){this.pos++,n.push(i.value),t.push(this.parseAdditive());continue}if(i.kind==="name"&&i.value==="in"){this.pos++,n.push("in"),t.push(this.parseAdditive());continue}if(i.kind==="name"&&i.value==="is"){this.pos++,n.push(this.eatName("not")?"is not":"is"),t.push(this.parseAdditive());continue}if(i.kind==="name"&&i.value==="not"&&((s=this.tokens[this.pos+1])==null?void 0:s.kind)==="name"&&this.tokens[this.pos+1].value==="in"){this.pos+=2,n.push("not in"),t.push(this.parseAdditive());continue}break}if(n.length===0)return t[0];for(let i=0;i<n.length;i++){const a=t[i],c=t[i+1];let l;switch(n[i]){case"==":l=fi(a,c);break;case"!=":l=!fi(a,c);break;case"<":case"<=":case">":case">=":l=vf(n[i],a,c);break;case"in":l=kc(c,a);break;case"not in":l=!kc(c,a);break;case"is":case"is not":{const u=qt(a)&&qt(c)?Ot(a)===Ot(c):a===c;l=n[i]==="is"?u:!u;break}default:l=!1}if(!l)return!1}return!0}parseAdditive(){let t=this.parseMultiplicative();for(;;)if(this.eatOp("+"))t=wc(t,this.parseMultiplicative());else if(this.eatOp("-")){const n=this.parseMultiplicative();t=wc(t,xc(n))}else return t}parseMultiplicative(){let t=this.parseUnary();for(;;)if(this.eatOp("*"))t=ld(t,this.parseUnary());else if(this.eatOp("/"))t=pf(t,this.parseUnary());else if(this.eatOp("//"))t=mf(t,this.parseUnary());else if(this.eatOp("%"))t=ff(t,this.parseUnary());else return t}parseUnary(){return this.eatOp("-")?xc(this.parseUnary()):this.eatOp("+")?gf(this.parseUnary()):this.parsePower()}parsePower(){const t=this.parsePostfix();return this.eatOp("**")?hf(t,this.parseUnary()):t}parsePostfix(){let t=this.parsePrimary();for(;;){if(this.eatOp(".")){const n=this.peek();if(n.kind!=="name")throw new St("属性名缺失");this.pos++;const s=this.getAttribute(t,n.value);this.eatOp("(")?t=this.callValue(s,this.parseArgs(")")):t=s;continue}if(this.eatOp("(")){t=this.callValue(t,this.parseArgs(")"));continue}if(this.eatOp("[")){t=this.parseIndex(t);continue}return t}}parsePrimary(){const t=this.peek();if(t.kind==="number"||t.kind==="string")return this.pos++,t.value;if(t.kind==="fstring")return this.pos++,this.evaluateFString(t.value);if(t.kind==="name"){if(this.pos++,t.value==="True")return!0;if(t.value==="False")return!1;if(t.value==="None")return null;if(Tf.has(t.value))throw new St(`暂不支持 ${t.value} 语法`);if(Object.prototype.hasOwnProperty.call(this.scope,t.value))return this.scope[t.value];if(Object.prototype.hasOwnProperty.call(this.builtins,t.value))return this.builtins[t.value];throw new ht(`name '${t.value}' is not defined`)}if(this.eatOp("(")){this.rejectComprehension(")");const n=this.parseOr();if(this.eatOp(","))throw new St("不支持元组字面量");return this.expectOp(")"),n}if(this.eatOp("["))return this.rejectComprehension("]"),this.parseArgs("]");if(this.eatOp("{"))return this.rejectComprehension("}"),this.parseDict();throw t.kind==="op"?new St(`不支持的语法 ${t.value}`):new St("表达式不完整")}rejectComprehension(t){let n=0;for(let s=this.pos;s<this.tokens.length;s++){const i=this.tokens[s];if(i.kind==="op"){if(i.value==="("||i.value==="["||i.value==="{"){n++;continue}if(i.value===")"||i.value==="]"||i.value==="}"){if(n===0)return i.value===t,void 0;n--;continue}continue}if(i.kind==="name"&&n===0&&i.value==="for")throw new St("推导式 / 生成器表达式暂不支持")}}parseArgs(t){var s;this.rejectComprehension(t);const n=[];if(this.eatOp(t))return n;for(;;){if(this.peek().kind==="name"&&((s=this.tokens[this.pos+1])==null?void 0:s.kind)==="op"&&this.tokens[this.pos+1].value==="=")throw new St("不支持关键字参数");if(n.push(this.parseOr()),this.eatOp(",")){if(this.eatOp(t))return n;continue}return this.expectOp(t),n}}parseDict(){const t=Object.create(null);if(this.eatOp("}"))return t;for(;;){const n=this.parseOr();if(typeof n!="string")throw new St("字典键只支持字符串");if(this.expectOp(":"),t[n]=this.parseOr(),this.eatOp(",")){if(this.eatOp("}"))return t;continue}return this.expectOp("}"),t}}parseIndex(t){const n=this.peek(),i=n.kind==="op"&&n.value===":"?void 0:this.parseOr();if(this.eatOp(":")){const a=this.peek(),l=a.kind==="op"&&(a.value==="]"||a.value===":")?void 0:this.parseOr();let u;return this.eatOp(":")&&(u=this.parseOr()),this.expectOp("]"),this.applySlice(t,i,l,u)}return this.expectOp("]"),this.applyIndex(t,i)}applyIndex(t,n){if(Array.isArray(t)||typeof t=="string"){const s=Fs(n,"索引"),i=t.length,a=s<0?i+s:s;if(a<0||a>=i)throw new ht("index out of range");return t[a]}if(Ts(t)){if(typeof n!="string")throw new St("字典只支持字符串键索引");if(!Object.prototype.hasOwnProperty.call(t,n))throw new ht(`KeyError: ${Do(n)}`);return t[n]}throw new ht(`不支持索引：${Dt(t)}`)}applySlice(t,n,s,i){if(!Array.isArray(t)&&typeof t!="string")throw new ht(`不支持切片：${Dt(t)}`);if(i!==void 0&&Fs(i,"切片步长")!==1)throw new St("切片暂不支持非 1 的步长");const a=t.length,c=(v,b)=>{if(v===void 0)return b;const I=Fs(v,"切片下标");return I<0?Math.max(a+I,0):Math.min(I,a)},l=c(n,0),u=c(s,a);return t.slice(l,u)}callValue(t,n){if(typeof t!="function")throw new ht(`${Dt(t)} object is not callable`);return t(...n)}getAttribute(t,n){if(typeof t=="string"){const s=Sf(t,n);if(s)return s}else if(Array.isArray(t)){const s=Ef(t,n);if(s)return s}else if(Ts(t)){if(Object.prototype.hasOwnProperty.call(t,n))return t[n];const s=If(t,n);if(s)return s}throw new St(`不支持访问属性 .${n}`)}evaluateFString(t){let n="",s=0;for(;s<t.length;){const i=t[s];if(i==="{"){if(t[s+1]==="{"){n+="{",s+=2;continue}let a=1,c=s+1,l="";for(;c<t.length;c++){const j=t[c];if(l){if(j==="\\"){c++;continue}j===l&&(l="");continue}if(j==='"'||j==="'"){l=j;continue}if(j==="{")a++;else if(j==="}"&&(a--,a===0))break}if(c>=t.length)throw new St("f-string 花括号没有闭合");const u=t.slice(s+1,c),v=this.topLevelColon(u);let b=v<0?u:u.slice(0,v);const I=v<0?"":u.slice(v+1);let T="";b.endsWith("!r")?(T="r",b=b.slice(0,-2)):b.endsWith("!s")&&(T="s",b=b.slice(0,-2));const y=this.parseFragment(b),M=T==="r"?Wa(y):T==="s"?Dt(y):y;n+=kf(M,I),s=c+1;continue}if(i==="}"){if(t[s+1]==="}"){n+="}",s+=2;continue}throw new St("f-string 出现单独的 }")}if(i==="\\"){n+=cd(t[s+1]??""),s+=2;continue}n+=i,s++}return n}topLevelColon(t){let n=0,s="";for(let i=0;i<t.length;i++){const a=t[i];if(s){if(a==="\\"){i++;continue}a===s&&(s="");continue}if(a==='"'||a==="'"){s=a;continue}if(a==="("||a==="["||a==="{")n++;else if(a===")"||a==="]"||a==="}")n--;else if(a===":"&&n===0)return i}return-1}}function Sf(e,t){switch(t){case"upper":return()=>e.toUpperCase();case"lower":return()=>e.toLowerCase();case"strip":return()=>e.trim();case"lstrip":return()=>e.replace(/^\s+/,"");case"rstrip":return()=>e.replace(/\s+$/,"");case"capitalize":return()=>e?e[0].toUpperCase()+e.slice(1).toLowerCase():"";case"title":return()=>e.replace(new RegExp("\\p{L}[\\p{L}\\p{N}]*","gu"),n=>n[0].toUpperCase()+n.slice(1).toLowerCase());case"split":return(...n)=>{if(n.length===0){const i=e.trim();return i?i.split(/\s+/):[]}const s=hs(n[0],"split");return s===""?[e]:e.split(s)};case"replace":return(...n)=>{const[s,i]=n;return e.split(hs(s,"replace")).join(hs(i,"replace"))};case"startswith":return(...n)=>e.startsWith(hs(n[0],"startswith"));case"endswith":return(...n)=>e.endsWith(hs(n[0],"endswith"));case"find":return(...n)=>{const s=hs(n[0],"find"),i=n[1]===void 0?0:Fs(n[1],"find");return e.indexOf(s,i)};case"count":return(...n)=>{const s=hs(n[0],"count");if(!s)throw new ht("count 的子串不能为空");return e.split(s).length-1};case"join":return(...n)=>Ea(n[0],"join").map(s=>hs(s,"join")).join(e);default:return null}}function Ef(e,t){switch(t){case"append":return(...n)=>{if(n.length!==1)throw new ht("append 需要 1 个参数");return e.push(n[0]),null};case"pop":return(...n)=>{if(e.length===0)throw new ht("pop from empty list");const s=n[0]===void 0?e.length-1:Fs(n[0],"pop"),i=s<0?e.length+s:s;if(i<0||i>=e.length)throw new ht("pop index out of range");return e.splice(i,1)[0]};case"reverse":return()=>(e.reverse(),null);case"sort":return()=>(e.sort((n,s)=>{if(qt(n)&&qt(s))return Ot(n)-Ot(s);if(typeof n=="string"&&typeof s=="string")return n<s?-1:n>s?1:0;throw new ht("list.sort 只支持全数字或全字符串")}),null);case"count":return(...n)=>e.filter(s=>fi(s,n[0])).length;case"index":return(...n)=>{const s=e.findIndex(i=>fi(i,n[0]));if(s<0)throw new ht(`${Dt(n[0])} is not in list`);return s};default:return null}}function If(e,t){switch(t){case"get":return(...n)=>{const s=hs(n[0],"get");return Object.prototype.hasOwnProperty.call(e,s)?e[s]:n.length>1?n[1]:null};case"keys":return()=>Object.keys(e);case"values":return()=>Object.values(e);case"items":return()=>Object.entries(e);default:return null}}function el(e){return{print:(...n)=>(e==null||e.write(n.map(Dt).join(" ")),null),input:()=>{throw new St("input()（演示引擎不支持交互输入）")},help:()=>(e==null||e.write("演示模式不支持 help；请使用真实 Python 引擎。"),null),len:n=>{if(typeof n=="string"||Array.isArray(n))return n.length;if(Ts(n))return Object.keys(n).length;throw new ht(`object of type ${typeof n} has no len()`)},abs:n=>Math.abs(on(n,"abs")),sum:(...n)=>{const s=Ea(n[0],"sum");let i=n[1]===void 0?0:on(n[1],"sum");for(const a of s)i+=on(a,"sum");return i},min:(...n)=>Tc(n,-1),max:(...n)=>Tc(n,1),sorted:(...n)=>{const i=[...typeof n[0]=="string"?Array.from(n[0]):Ea(n[0],"sorted")];return i.sort((a,c)=>{if(qt(a)&&qt(c))return Ot(a)-Ot(c);if(typeof a=="string"&&typeof c=="string")return a<c?-1:a>c?1:0;throw new ht("sorted 只支持全数字或全字符串")}),i},list:n=>typeof n=="string"?Array.from(n):[...Ea(n,"list")],dict:()=>({}),int:(n,s)=>{if(typeof n=="boolean")return n?1:0;if(typeof n=="string"){const i=s===void 0?Number(n.trim()):parseInt(n.trim(),Fs(s,"int"));if(!Number.isFinite(i))throw new ht(`invalid literal for int(): ${Do(n)}`);return Math.trunc(i)}return Math.trunc(on(n,"int"))},float:n=>{if(typeof n=="boolean")return new un(n?1:0);if(typeof n=="string"){const s=Number(n.trim());if(!Number.isFinite(s))throw new ht(`could not convert string to float: ${Do(n)}`);return new un(s)}return new un(on(n,"float"))},str:n=>Dt(n),repr:n=>Wa(n),bool:n=>Sa(n),round:(n,s)=>yf(n,s),range:(...n)=>{if(n.length===0||n.length>3)throw new ht("range 需要 1 到 3 个参数");const s=n.map(u=>Fs(u,"range")),[i,a,c]=s.length===1?[0,s[0],1]:[s[0],s[1],s[2]??1];if(c===0)throw new ht("range() arg 3 must not be zero");const l=[];if(c>0)for(let u=i;u<a;u+=c)l.push(u);else for(let u=i;u>a;u+=c)l.push(u);return l}}}function Tc(e,t){const n=e.length===1&&Array.isArray(e[0])?e[0]:e;if(n.length===0)throw new ht(`${t>0?"max":"min"}() arg is an empty sequence`);const s=(a,c)=>{if(qt(a)&&qt(c))return Ot(a)-Ot(c);if(typeof a=="string"&&typeof c=="string")return a<c?-1:a>c?1:0;throw new ht(`${t>0?"max":"min"} 不支持混合类型比较`)};let i=n[0];for(const a of n.slice(1)){const c=s(a,i);(t>0?c>0:c<0)&&(i=a)}return i}class Sc{constructor(t,n=el()){this.scope=t,this.builtins=n}evaluate(t){const n=t.trim();if(!n)throw new St("空表达式");return new Tl(ud(n),this.scope,this.builtins).parse()}}const Ln=()=>new Date().toLocaleTimeString(),Pf={streaming:!1,images:!1,stdin:!1,replStdin:!1,interrupt:"none",valueEcho:"string"},Ec=/^(?:import|from|def|class|for|while|if|elif|else|try|except|finally|with|return|yield|break|continue|pass|del|global|nonlocal|assert|lambda|raise|async|await)\b/,Ic=/^([\p{L}_][\p{L}\p{N}_]*)\s*=(?!=)(.*)$/u,Cf=3,Pc=()=>({math:{pi:Math.PI,e:Math.E,sqrt:Math.sqrt,sin:Math.sin,cos:Math.cos,floor:Math.floor,ceil:Math.ceil,pow:Math.pow,factorial:e=>{const t=Number(e);let n=1;for(let s=2;s<=t;s++)n*=s;return n},gcd:(e,t)=>{let n=Math.abs(Number(e)),s=Math.abs(Number(t));for(;s!==0;)[n,s]=[s,n%s];return n}},sys:{version:"3.11.0 (Demo Mode)",platform:"browser"},json:{dumps:(e,...t)=>JSON.stringify(Zr(e),null,2),loads:e=>JSON.parse(String(e))},random:{randint:(e,t)=>{const n=Math.ceil(Number(e)),s=Math.floor(Number(t));return Math.floor(Math.random()*(s-n+1))+n}}}),Lr=(e,t)=>{e({id:Ze(),type:"stdout",text:t,timestamp:Ln()})};class dd{constructor(){He(this,"id","demo");He(this,"capabilities",Pf);He(this,"demoScope",Pc())}available(){return Promise.resolve(!0)}async runScript(t,n,s){const i=performance.now();s({id:Ze(),type:"info",text:Ce("demoModeRunning"),timestamp:Ln()});const a=Pc(),c=new Sc(a,el({write:v=>Lr(s,v)})),l=[];for(const[v,b]of t.split(`
`).entries()){const I=b.trim();if(!(!I||I.startsWith("#")))try{const T=Ec.exec(I);if(T)throw new St(`暂不支持 ${T[0]} 语句`);if(I.endsWith(":"))throw new St("暂不支持代码块");const y=Ic.exec(I);if(y){a[y[1]]=c.evaluate(y[2]);continue}c.evaluate(I)}catch(T){if(T instanceof St){l.push({line:v+1,reason:T.message});continue}if(T instanceof ht){const y=Math.round(performance.now()-i);return s({id:Ze(),type:"error",text:Ke("demoRuntimeError",{line:v+1,err:T.message}),timestamp:Ln()}),{success:!1,durationMs:y,failureKind:"exception"}}if(T instanceof Error){const y=Math.round(performance.now()-i);return s({id:Ze(),type:"error",text:Ke("demoRuntimeError",{line:v+1,err:T.message}),timestamp:Ln()}),{success:!1,durationMs:y,failureKind:"exception"}}throw T}}const u=Math.round(performance.now()-i);if(l.length>0){s({id:Ze(),type:"warning",text:Ke("demoUnsupportedWarning",{count:l.length,lines:l.map(b=>b.line).join(", ")}),timestamp:Ln()});const v=l.slice(0,Cf).map(b=>Ke("demoLineReason",{line:b.line,reason:b.reason})).join("；");return s({id:Ze(),type:"warning",text:Ke("demoUnsupportedDetail",{details:v}),timestamp:Ln()}),{success:!1,durationMs:u,failureKind:"unsupportedSyntax"}}return s({id:Ze(),type:"system",text:Ce("demoExecuted"),timestamp:Ln()}),{success:!0,durationMs:u}}async runStatement(t,n){const s=t.trim();if(!s)return;const i=new Sc(this.demoScope,el({write:a=>Lr(n,a)}));try{const a=Ec.exec(s);if(a)throw new St(`暂不支持 ${a[0]} 语句`);if(s.endsWith(":"))throw new St("交互终端不支持代码块");const c=Ic.exec(s);if(c){const u=i.evaluate(c[2]);return this.demoScope[c[1]]=u,u}const l=i.evaluate(s);return l!=null&&Lr(n,Dt(l)),l}catch(a){if(a instanceof St){n({id:Ze(),type:"error",text:Ke("demoReplUnsupported",{reason:a.message}),timestamp:Ln()});return}if(a instanceof ht){n({id:Ze(),type:"error",text:Ke("replErrorMsg",{err:a.message}),timestamp:Ln()});return}if(a instanceof Error){n({id:Ze(),type:"error",text:Ke("replErrorMsg",{err:a.message}),timestamp:Ln()});return}throw a}}loadPackage(t,n){return n==null||n({id:Ze(),type:"system",text:Ke("demoPkgRegistered",{name:t}),timestamp:Ln()}),Promise.resolve(!0)}uninstall(t,n){return n==null||n({id:Ze(),type:"system",text:Ke("pkgUninstalledListOnly",{name:t}),timestamp:Ln()}),Promise.resolve("list-only")}listInstalled(){return Promise.resolve(new Set(Fo("demo").map(t=>t.toLowerCase())))}stop(){return Promise.resolve()}}const es=C(null);let $o=null;function $f(e,t=!0){return es.value={packages:e,canInstall:t},new Promise(n=>{$o=n})}function qo(e){es.value=null,$o==null||$o(e),$o=null}const os=C([]),On=(e,t)=>{const n=os.value.find(s=>s.id===e);n?(n.status="running",n.label=t,n.settledAt=void 0):os.value.push({id:e,label:t,status:"running",progress:null})},Vi=(e,t)=>{const n=os.value.find(s=>s.id===e);n&&(t.label!==void 0&&(n.label=t.label),t.progress!==void 0&&(n.progress=t.progress))},cn=(e,t="done")=>{const n=os.value.find(s=>s.id===e);n&&(n.status=t,n.settledAt=Date.now())},qf=e=>{const t=Date.now(),n=os.value.filter(s=>s.status==="running"?!0:t-(s.settledAt??0)<e);n.length!==os.value.length&&(os.value=n)},Cc={"，":",","。":".","；":";","：":":","！":"!","？":"?","（":"(","）":")","【":"[","】":"]","《":"<","》":">","〈":"<","〉":">","“":'"',"”":'"',"‘":"'","’":"'","、":",","…":"...","·":""},Rf={")":"(","]":"[","}":"{"},$c=200;function Af(e){const t=[],n=e.length;let s=0;for(;s<n;){const i=e[s];if(i==="#"){const u=s;for(;s<n&&e[s]!==`
`;)s+=1;t.push({from:u,to:s});continue}if(i!=='"'&&i!=="'"){s+=1;continue}const a=s,c=e.startsWith(i+i+i,s)?i+i+i:i,l=c.length===3;for(s+=c.length;s<n;){if(e[s]==="\\"){s+=2;continue}if(e.startsWith(c,s)){s+=c.length;break}if(!l&&e[s]===`
`)break;s+=1}t.push({from:a,to:Math.min(s,n)})}return t}const Lf=e=>{const t=[0];for(let n=0;n<e.length;n+=1)e[n]===`
`&&t.push(n+1);return t},zf=(e,t)=>{let n=0,s=e.length-1;for(;n<s;){const i=n+s+1>>1;e[i]<=t?n=i:s=i-1}return{line:n+1,col:t-e[n]+1}},pd=(e,t)=>{let n=0,s=e.length-1;for(;n<=s;){const i=n+s>>1;if(t<e[i].from)s=i-1;else if(t>=e[i].to)n=i+1;else return!0}return!1},zo=(e,t,n,s,i,a)=>{const{line:c,col:l}=zf(e,t);return{line:c,col:l,endLine:c,endCol:l+Math.max(1,n),message:a,severity:s,source:"lint",code:i}},Of=e=>e.replace(/[()]/g,"").split(",").map(t=>t.trim()).filter(Boolean).map(t=>{const n=/\bas\s+([A-Za-z_]\w*)\s*$/.exec(t);return n?n[1]:t}),Df=/^[ \t]*(?:import[ \t]+(.+)|from[ \t]+([\w.]+)[ \t]+import[ \t]+(.+?))[ \t]*$/,Mf=(e,t,n)=>{const s=[];for(let i=0;i<t.length;i+=1){const a=t[i],c=i+1<t.length?t[i+1]-1:e.length,l=e.slice(a,c).replace(/\r$/,"");if(!/^\s*(import|from)\b/.test(l)||/noqa/i.test(l))continue;const u=Df.exec(l);if(!u||u[2]==="__future__")continue;const v=u[1]??u[3]??"";if(!(!v||v.includes("*")))for(const b of Of(v)){const I=u[1]?b.split(".")[0]:b;if(!/^[A-Za-z_]\w*$/.test(I))continue;const T=new RegExp(`\\b${I}\\b`,"g");let y,M=!1;for(;(y=T.exec(e))!==null;)if(!(y.index>=a&&y.index<c)&&!pd(n,y.index)){M=!0;break}M||s.push(zo(t,a+l.length-l.trimStart().length,I.length,"warning","unused-import",Ke("lintUnusedImport",{name:I})))}}return s},Nf=(e,t,n)=>{var i;const s=[];for(let a=0;a<t.length;a+=1){const c=t[a],l=a+1<t.length?t[a+1]-1:e.length,u=e.slice(c,l).replace(/\r$/,""),v=(i=/^[ \t]+/.exec(u))==null?void 0:i[0];!v||!v.includes("	")||!v.includes(" ")||pd(n,c)||s.push(zo(t,c,v.length,"warning","mixed-indent",Ce("lintMixedIndent")))}return s};function Ff(e,t={}){if(!e)return[];const n=Lf(e),s=Af(e),i=[],a=[];let c=0;for(let l=0;l<e.length;l+=1){for(;c<s.length&&s[c].to<=l;)c+=1;if(c<s.length&&s[c].from<=l){l=s[c].to-1;continue}const u=e[l];if(u==="("||u==="["||u==="{"){a.push({ch:u,pos:l});continue}if(u===")"||u==="]"||u==="}"){const v=a.pop();(!v||v.ch!==Rf[u])&&i.push(zo(n,l,1,"error","unmatched-bracket",Ke("lintUnmatchedBracket",{char:u})));continue}if(u in Cc){const v=Cc[u],b=v?Ke("lintFullwidthPunct",{char:u,ascii:v}):Ke("lintFullwidthPunctNoAscii",{char:u});i.push(zo(n,l,1,"warning","fullwidth-punct",b))}}for(const l of a)i.push(zo(n,l.pos,1,"error","unclosed-bracket",Ke("lintUnclosedBracket",{char:l.ch})));return t.unusedImports&&i.push(...Mf(e,n,s)),i.push(...Nf(e,n,s)),tl(i)}const tl=e=>{const t=[...e].sort((n,s)=>n.line!==s.line?n.line-s.line:n.col!==s.col?n.col-s.col:n.severity===s.severity?0:n.severity==="error"?-1:1);return t.length>$c?t.slice(0,$c):t};function zr(e,t){if(t.length===0)return tl(e);const n=new Set;for(const s of e){n.add(s.line);for(let i=s.line+1;i<=s.endLine;i+=1)n.add(i)}return tl([...e,...t.filter(s=>!n.has(s.line))])}const ei=()=>new Date().toLocaleTimeString();let Ba=null,Or=[];const qc=[];class md{constructor(t,n,s,i="workspace",a,c){He(this,"stdinWaiting");He(this,"stdinPrompt");He(this,"isRunning",C(!1));He(this,"awaitingInput");He(this,"stopRequested",!1);He(this,"activeBackendId",null);He(this,"capabilities");He(this,"pyodideVersion",C(""));He(this,"onEngineLoading");He(this,"analysisQueue",Promise.resolve());this.native=t,this.pyodide=n,this.demo=s,this.lane=i,this.stdinWaiting=a??C(!1),this.stdinPrompt=c??C(""),this.capabilities=C(s.capabilities),this.awaitingInput=L(()=>this.stdinWaiting.value||(this.lane==="repl"?this.native.replAwaitingInput:this.native.runActive||this.native.termAwaitingInput)),qc.push(this)}get workspaceRoot(){return Ba}set workspaceRoot(t){Ba=t}async pick(t=!1){return t?this.demo:await this.native.available()?this.native:this.pyodide.ready?this.pyodide:null}async resolveBackend(t,n){if(t)return this.demo;const s=await this.pick(!1);return s||(this.pyodide.loading?await this.waitForPyodide():await this.initPyodide(n),this.pick(!1))}reportUnavailable(t,n){if(!t)return;const s=this.pyodide.lastError?Ke("engineUnavailableDetail",{err:this.pyodide.lastError}):"";t({id:Ze(),type:"error",text:n+s,timestamp:ei()})}analyze(t,n="syntax"){const s=()=>this.analyzeNow(t,n),i=this.analysisQueue.then(s,s);return this.analysisQueue=i.then(()=>{},()=>{}),i}async analyzeNow(t,n){if(this.isRunning.value||this.awaitingInput.value)return null;const s=()=>Ff(t,{unusedImports:n==="full"});try{if(await this.native.available())try{if(n==="full"){const i=await this.native.lint(t);if(i.engine==="ruff")return zr(i.items,s())}return zr(await this.native.check(t),s())}catch(i){console.warn("[diagnostics] 本机静态检查失败，尝试 Pyodide",i)}else if(n==="full"&&this.native.supported)try{const i=await this.native.lint(t);if(i.engine==="ruff")return zr(i.items,s())}catch{}if(!this.pyodide.ready){if(this.pyodide.loading){if(!await this.waitForPyodide())return s()}else if(!await this.initPyodide()&&!await this.waitForPyodide())return s()}if(this.isRunning.value||this.awaitingInput.value)return null;if(this.pyodide.ready){const i=await this.pyodide.lint(t,n==="full");if(i)return i}}catch(i){console.warn("[diagnostics] 分析失败",i)}return s()}async waitForPyodide(t=2e4){const n=Date.now();for(;!this.pyodide.ready&&this.pyodide.loading&&Date.now()-n<t;)await new Promise(s=>setTimeout(s,200));return this.pyodide.ready}async runCode(t,n,s,i=!1){if(this.isRunning.value)return s({id:Ze(),type:"system",text:Ce("runnerBusy"),timestamp:ei()}),{success:!1,busy:!0,durationMs:0,failureKind:"interrupted"};this.stopRequested=!1,this.activeBackendId=null,this.isRunning.value=!0;try{i||await this.ensureImports(t,n,s);const a=await this.resolveBackend(i,s);if(!a)return this.reportUnavailable(s,Ce("engineUnavailable")),{success:!1,durationMs:0,failureKind:"engineUnavailable"};this.activeBackendId=a.id,this.capabilities.value=a.capabilities;const c=await a.runScript(t,n,s);return!c.success&&(this.stopRequested||this.stdinWaiting.value)?c.failureKind="canceled":!c.success&&!c.failureKind&&(c.failureKind="exception"),c}finally{this.isRunning.value=!1,this.activeBackendId=null}}async runREPL(t,n,s=!1,i){if(this.isRunning.value){n({id:Ze(),type:"system",text:Ce("runnerBusy"),timestamp:ei()});return}(i==null?void 0:i.echo)!==!1&&n({id:Ze(),type:"input",text:`>>> ${t}`,timestamp:ei()}),this.activeBackendId=null,this.isRunning.value=!0;try{const a=await this.resolveBackend(s,n);if(!a){this.reportUnavailable(n,Ce("engineUnavailable"));return}return this.activeBackendId=a.id,this.capabilities.value=a.capabilities,await a.runStatement(t,n)}finally{this.isRunning.value=!1,this.activeBackendId=null}}warmUpPyodide(){this.pyodide.ready||this.pyodide.loading||this.native.available().then(t=>{t||this.initPyodide()})}async initPyodide(t){var n,s;(n=this.onEngineLoading)==null||n.call(this,!0);try{const i=await this.pyodide.init(t);return i&&(this.capabilities.value=this.pyodide.capabilities,this.pyodideVersion.value=this.pyodide.pythonVersion,Or.length>0&&this.pyodide.syncFileSystem(Or)),i}finally{(s=this.onEngineLoading)==null||s.call(this,!1)}}syncFileSystem(t){Or=t;for(const n of qc)n.pyodide.syncFileSystem(t)}submitRunInput(t){var n,s,i,a;this.stdinWaiting.value?(this.stdinWaiting.value=!1,this.stdinPrompt.value="",(s=(n=this.pyodide).requestInput)==null||s.call(n,t)):t!==null&&((a=(i=this.native).requestInput)==null||a.call(i,t))}async interrupt(){if(!this.isRunning.value)return;const t=this.activeBackendId;if(this.stopRequested=!0,t==="pyodide"){this.stdinWaiting.value=!1,this.stdinPrompt.value="",await this.pyodide.stop();return}if(t==="native"){const n=this.lane==="repl"?this.native.replAwaitingInput:this.native.runActive?this.native.runPromptAwaiting:this.native.termAwaitingInput;await this.native.interrupt(n)||await this.native.stop()}}async stop(){this.stopRequested=!0,this.stdinWaiting.value=!1,this.stdinPrompt.value="",await this.native.stop(),await this.pyodide.stop(),this.pyodideVersion.value=""}async loadPackage(t,n,s,i=!1){if(i)return this.demo.loadPackage(t,n);if(await this.native.available())return this.native.loadPackage(t,n,s);const a=await this.resolveBackend(!1,n);return!a||a.id!=="pyodide"?(n==null||n({id:Ze(),type:"error",text:Ce("pkgInstallNoEngine"),timestamp:ei()}),!1):this.pyodide.loadPackage(t,n,s)}async packageStorageEngine(){return await this.native.available()?"native":"pyodide"}async installPackageFile(t,n,s,i){return await this.native.available()?this.native.installFromFile(t,n,s,i):(s({id:Ze(),type:"system",text:Ce("importPkgUnsupported"),timestamp:ei()}),!1)}async scanInstalledPackages(){return await this.native.available()?this.native.listInstalled(!0):null}async uninstallPackage(t,n,s){return await this.native.available()?this.native.uninstall(t,n,s):(n({id:Ze(),type:"system",text:Ke("pkgUninstalledListOnly",{name:t}),timestamp:ei()}),"list-only")}async ensureImports(t,n,s){const i=xl(t);if(i.length===0)return;const a=tf(n),c=i.filter(I=>!a.has(I));if(c.length===0)return;const l=await this.installedPackages();if(!l)return;const u=c.filter(I=>!l.has(I.toLowerCase()));if(u.length===0)return;const v=await this.packageStorageEngine();if(await $f(u,!0)){On("run-deps",Ke("statusInstallingPkg",{name:u.join(", ")}));try{for(const I of u)await this.loadPackage(I,s)&&v!=="native"&&Xr(I.trim().toLowerCase(),v)}finally{cn("run-deps")}}}async installedPackages(){if(await this.native.available())return this.native.listInstalled(!1);const t=await this.packageStorageEngine();return new Set(Fo(t).map(n=>n.toLowerCase()))}}const Rc=C(!1),Ac=C(""),Lc=C(!1),zc=C(""),fd=new ad("run"),hd=new ad("repl");fd.workspaceRootProvider=()=>Ba;hd.workspaceRootProvider=()=>Ba;const xt=new md(fd,new Fa(Rc,Ac),new dd,"workspace",Rc,Ac),Xn=new md(hd,new Fa(Lc,zc),new dd,"repl",Lc,zc);let Sl=0;const Oc=()=>{Sl++};let Dc=!1;const Wf=()=>{Dc||(Dc=!0,document.addEventListener("pointerdown",Oc,!0),document.addEventListener("keydown",Oc,!0))},pi=e=>{Wf(),e.__inlineEditSeqAtMount=Sl,e.focus(),e instanceof HTMLInputElement&&e.select()},tr=e=>e.__inlineEditSeqAtMount===Sl,nl={mounted:e=>{pi(e),document.activeElement!==e&&setTimeout(()=>{document.activeElement!==e&&tr(e)&&pi(e)},0)}},Bf=["data-fs-item-id","open"],Uf={slot:"leading",class:"material-symbols-rounded-fill node-leading-icon"},jf=["title"],Hf=["data-fs-item-id"],Gf=["title"],Vf=mt({__name:"FileTreeNode",props:{item:{},activeFileId:{},editingItemId:{},dropTargetId:{},draggingItemId:{}},emits:["select-file","toggle-folder","start-create-file","start-create-folder","start-rename","confirm-rename","cancel-inline","delete-item","contextmenu-item"],setup(e,{emit:t}){const n=e,s=t,i=C(n.item.name);Fe(()=>n.item.name,T=>{i.value=T}),Fe(()=>n.editingItemId,T=>{T===n.item.id&&(i.value=n.item.name)});const a=(T,y)=>{const M=T.toLowerCase();return M.endsWith(".py")||M.endsWith(".js")||M.endsWith(".ts")||M.endsWith(".json")||M.endsWith(".html")||M.endsWith(".css")?"code_blocks":"text_snippet"},c=()=>{n.editingItemId!==n.item.id&&(n.item.isFolder?s("toggle-folder",n.item):s("select-file",n.item))},l=()=>{n.editingItemId!==n.item.id&&n.item.isOpen!==!0&&s("toggle-folder",n.item)},u=()=>{n.editingItemId!==n.item.id&&n.item.isOpen!==!1&&s("toggle-folder",n.item)},v=()=>{const T=i.value.trim();T&&T!==n.item.name?s("confirm-rename",n.item,T):s("cancel-inline")},b=T=>{const y=T.target;if(tr(y)){pi(y);return}v()},I=()=>{i.value=n.item.name,s("cancel-inline")};return(T,y)=>e.item.isFolder?(f(),g("m3e-expandable-list-item",{key:0,class:Be(["tree-item tree-folder-item",{"is-drop-target":e.dropTargetId===e.item.id,"is-fs-dragging":e.draggingItemId===e.item.id}]),"data-fs-item-id":e.item.id,open:e.item.isOpen,tabindex:"0",onOpening:l,onClosing:u,onContextmenu:y[4]||(y[4]=lt(M=>s("contextmenu-item",M,e.item),["prevent","stop"]))},[o("span",Uf,p(e.item.isOpen?"folder_open":"folder"),1),e.editingItemId===e.item.id?Rt((f(),g("input",{key:0,"onUpdate:modelValue":y[0]||(y[0]=M=>i.value=M),type:"text",class:"node-inline-input",onKeyup:[Pn(v,["enter"]),Pn(I,["esc"])],onBlur:b,onClick:y[1]||(y[1]=lt(()=>{},["stop"])),onMousedown:y[2]||(y[2]=lt(()=>{},["stop"])),onKeydown:y[3]||(y[3]=lt(()=>{},["stop"]))},null,544)),[[r(nl)],[bn,i.value]]):(f(),g("span",{key:1,class:"node-name",title:e.item.path},p(e.item.name),9,jf))],42,Bf)):(f(),g("m3e-list-action",{key:1,class:Be(["tree-item tree-file-item",{"is-active":e.activeFileId===e.item.id,"is-fs-dragging":e.draggingItemId===e.item.id}]),"data-fs-item-id":e.item.id,tabindex:"0",onClick:c,onContextmenu:y[9]||(y[9]=lt(M=>s("contextmenu-item",M,e.item),["prevent","stop"]))},[o("span",{slot:"leading",class:Be(["node-leading-icon",e.activeFileId===e.item.id?"material-symbols-rounded-fill":"material-symbols-rounded"])},p(a(e.item.name)),3),e.editingItemId===e.item.id?Rt((f(),g("input",{key:0,"onUpdate:modelValue":y[5]||(y[5]=M=>i.value=M),type:"text",class:"node-inline-input",onKeyup:[Pn(v,["enter"]),Pn(I,["esc"])],onBlur:b,onClick:y[6]||(y[6]=lt(()=>{},["stop"])),onMousedown:y[7]||(y[7]=lt(()=>{},["stop"])),onKeydown:y[8]||(y[8]=lt(()=>{},["stop"]))},null,544)),[[r(nl)],[bn,i.value]]):(f(),g("span",{key:1,class:"node-name",title:e.item.path},p(e.item.name),9,Gf))],42,Hf))}}),Kf=pt(Vf,[["__scopeId","data-v-e37c2fef"]]);function gd(e,t){const n=()=>{const i=e.value;i&&i.style.setProperty(t,`${Math.max(0,i.offsetWidth-i.clientWidth)}px`)};let s=null;Kt(()=>{n();const i=e.value;i&&(s=new ResizeObserver(n),s.observe(i)),window.addEventListener("resize",n)}),Ht(()=>{s==null||s.disconnect(),s=null,window.removeEventListener("resize",n)})}const Qf={class:"attached-file-tree"},Yf={class:"tree-content"},Jf={class:"tree-header-item"},Xf={slot:"overline",class:"tree-root-overline"},Zf={class:"tree-root-name"},eh=["title"],th={class:"search-box"},nh={class:"tree-action-list"},sh=["onMouseenter","onFocusin"],ih={key:0,class:"tree-inline-create"},oh=["placeholder","onKeyup"],ah={key:0,class:"empty-tree-state"},rh={class:"material-symbols-rounded"},lh={class:"fs-drag-ghost-name"},ha=32,Mc=12,ch=mt({__name:"FileTree",props:{workspaceItems:{},activeFileId:{},workspaceRoot:{}},emits:["select-file","toggle-folder","create-file","create-folder","rename-item","delete-item","move-item","refresh-workspace","contextmenu-filetree","show-toast","prefetch-file"],setup(e,{expose:t,emit:n}){const s=e,i=n,{t:a}=It(),c=C(""),l=C(null);gd(l,"--tree-scrollbar-width");const u=Ds({active:!1,item:null,x:0,y:0,overRoot:!1}),v=C(null),b=C(null),I=C(!1);let T=null,y=null;const M=L(()=>{const he=new Map,ce=F=>{for(const R of F)he.set(R.id,R),R.children&&ce(R.children)};return ce(s.workspaceItems),he}),j=(he,ce)=>he.children?he.children.some(F=>F.id===ce||j(F,ce)):!1,te=()=>{window.removeEventListener("pointermove",P),window.removeEventListener("pointerup",ne),window.removeEventListener("pointercancel",ie)},S=()=>{T=null,te(),document.body.classList.remove("is-fs-dragging"),u.active=!1,u.item=null,u.x=0,u.y=0,u.overRoot=!1,v.value=null,b.value=null},W=(he,ce)=>{u.x=he,u.y=ce;const F=u.item,R=l.value;if(!F||!R){v.value=null,b.value=null,u.overRoot=!1;return}const k=document.elementFromPoint(he,ce);if(!k||!R.contains(k)){v.value=null,b.value=null,u.overRoot=!1;return}const x=k.closest("[data-fs-item-id]");if(x){const D=M.value.get(x.dataset.fsItemId||"")||null,fe=!!D&&D.isFolder&&D.id!==F.id&&F.parentId!==D.id&&!(F.isFolder&&j(F,D.id));if(v.value=fe?D.id:null,u.overRoot=!1,fe){const Oe=R.getBoundingClientRect(),oe=x.getBoundingClientRect();b.value={left:oe.left-Oe.left+R.scrollLeft+24,top:oe.top-Oe.top+R.scrollTop+32,width:Math.max(0,oe.width-24-12)}}else b.value=null;return}v.value=null,b.value=null,u.overRoot=F.parentId!==null},P=he=>{if(T){if(!T.dragging){if(Math.hypot(he.clientX-T.startX,he.clientY-T.startY)<T.threshold)return;const ce=M.value.get(T.itemId);if(!ce){S();return}T.dragging=!0,u.active=!0,u.item=ce,document.body.classList.add("is-fs-dragging")}he.preventDefault(),W(he.clientX,he.clientY)}},ne=()=>{const he=T,ce=u.item,F=v.value,R=u.overRoot,k=!!(he!=null&&he.dragging),x=k&&!!(F||R);S(),!(!k||!ce)&&x&&(I.value=!0,y&&clearTimeout(y),y=setTimeout(()=>{I.value=!1,y=null},0),F?i("move-item",ce,F):R&&i("move-item",ce,null))},ie=()=>S(),re=he=>{he.key==="Escape"&&T&&(he.preventDefault(),S())},ge=he=>{if(he.button!==0)return;const ce=he.target;if(!ce||ce.closest(".node-actions, input, button, .node-inline-input")||he.pointerType!=="mouse"&&!ce.closest(".node-leading-icon"))return;const F=ce.closest("[data-fs-item-id]"),R=(F==null?void 0:F.dataset.fsItemId)||"";!R||!M.value.has(R)||(T={itemId:R,startX:he.clientX,startY:he.clientY,dragging:!1,threshold:he.pointerType==="mouse"?5:12},window.addEventListener("pointermove",P),window.addEventListener("pointerup",ne),window.addEventListener("pointercancel",ie))},qe=he=>{I.value&&(he.preventDefault(),he.stopPropagation(),I.value=!1)},Le=he=>{he.isFolder||i("prefetch-file",he)},Te=L(()=>{if(!s.workspaceRoot)return null;const he=s.workspaceRoot.split(/[\\/]/).filter(Boolean);return he[he.length-1]||s.workspaceRoot}),de=C(null),V=C(null),Pe=C(""),be=he=>{const ce=F=>{for(const R of F){if(R.id===he&&R.isFolder)return R.isOpen||i("toggle-folder",R),!0;if(R.children&&ce(R.children))return!0}return!1};ce(s.workspaceItems)},Me=(he=null)=>{V.value=null,de.value={parentId:he,isFolder:!1},Pe.value="",he&&be(he)},Ye=(he=null)=>{V.value=null,de.value={parentId:he,isFolder:!0},Pe.value="",he&&be(he)},Y=he=>{de.value=null,V.value=he.id},$=/[/\\:*?"<>|]/,B=he=>[...he].some(ce=>ce.charCodeAt(0)<32),N=he=>{const ce=he.trim();return ce!==""&&ce!=="."&&ce!==".."&&!ce.includes("..")&&!B(ce)&&!$.test(ce)},G=(he,ce,F)=>{let R=ce.trim();if(!R){Z();return}if(!F&&!R.includes(".")&&(R+=".py"),!N(R)){i("show-toast",a("invalidFileName"));return}i(F?"create-folder":"create-file",he,R),Z()},J=he=>{const ce=he.target;if(tr(ce)){pi(ce);return}de.value&&G(de.value.parentId,Pe.value,de.value.isFolder)},ve=()=>{Pe.value="",Z()},ke=(he,ce)=>{const F=ce.trim();if(F===he.name){V.value=null;return}if(!F){V.value=null;return}if(!N(F)){i("show-toast",a("invalidFileName"));return}i("rename-item",he,F),V.value=null},Z=()=>{de.value=null,V.value=null,Pe.value=""},X=he=>{if(!de.value)return;const ce=he.target;if(ce!=null&&ce.closest(".tree-inline-create"))return;const F=document.activeElement;F instanceof HTMLInputElement&&F.classList.contains("node-inline-input")?(F.blur(),setTimeout(()=>{de.value&&Z()},0)):Z()};Kt(()=>{document.addEventListener("pointerdown",X,!0),window.addEventListener("keydown",re),K(),window.addEventListener("resize",K)}),Ht(()=>{document.removeEventListener("pointerdown",X,!0),window.removeEventListener("keydown",re),window.removeEventListener("resize",K),S(),y&&clearTimeout(y),document.body.classList.remove("is-fs-dragging")}),t({startRename:Y,startCreateFile:Me,startCreateFolder:Ye});const _e=L(()=>{if(!c.value.trim())return s.workspaceItems;const he=c.value.toLowerCase().trim(),ce=F=>F.reduce((R,k)=>{if(k.isFolder&&k.children){const x=ce(k.children);(x.length>0||k.name.toLowerCase().includes(he))&&R.push({...k,isOpen:!0,children:x})}else k.name.toLowerCase().includes(he)&&R.push(k);return R},[]);return ce(s.workspaceItems)}),Re=L(()=>{const he=[];de.value&&de.value.parentId===null&&he.push({kind:"create",key:"create:root",parentId:null,depth:0,isFolder:de.value.isFolder});const ce=(F,R)=>{for(const k of F)he.push({kind:"item",key:k.id,item:k,depth:R}),de.value&&de.value.parentId===k.id&&he.push({kind:"create",key:`create:${k.id}`,parentId:k.id,depth:R+1,isFolder:de.value.isFolder}),k.isFolder&&k.isOpen&&k.children&&ce(k.children,R+1)};return ce(_e.value,0),he}),ue=C(0),ze=C(0);let q=0;function K(){var he;ze.value=((he=l.value)==null?void 0:he.clientHeight)||0}const we=()=>{const he=l.value;he&&(q||(q=requestAnimationFrame(()=>{q=0,ue.value=he.scrollTop,ze.value!==he.clientHeight&&(ze.value=he.clientHeight)})))},Ie=L(()=>{const he=Re.value.length,ce=Math.floor(Math.max(0,ue.value)/ha),F=Math.ceil(Math.max(0,ze.value)/ha)+1,R=Math.max(0,ce-Mc),k=Math.min(he,ce+F+Mc);return{start:R,end:k,topPad:R*ha,bottomPad:Math.max(0,(he-k)*ha)}}),Je=L(()=>Re.value.slice(Ie.value.start,Ie.value.end)),et=()=>{l.value&&(l.value.scrollTop=0),ue.value=0};return Ht(()=>{q&&cancelAnimationFrame(q),et()}),(he,ce)=>(f(),g("div",Qf,[o("div",Yf,[o("m3e-list-item",Jf,[o("span",Xf,p(r(a)("explorerLabel")),1),o("span",Zf,p(Te.value||r(a)("workspace")),1),o("m3e-icon-button",{slot:"trailing",class:"tree-refresh-btn",size:"extra-small",title:r(a)("refreshWorkspace"),onClick:ce[0]||(ce[0]=F=>i("refresh-workspace"))},[...ce[16]||(ce[16]=[o("span",{class:"material-symbols-rounded"},"refresh",-1)])],8,eh)]),o("div",th,[o("m3e-search-bar",{class:"tree-search-bar",clearable:"",onClear:ce[2]||(ce[2]=F=>c.value="")},[ce[17]||(ce[17]=o("span",{slot:"leading",class:"material-symbols-rounded"},"search",-1)),Rt(o("input",{slot:"input","onUpdate:modelValue":ce[1]||(ce[1]=F=>c.value=F)},null,512),[[bn,c.value]])],32)]),o("div",{ref_key:"listRef",ref:l,class:Be(["tree-node-list",{"is-drop-root":u.overRoot}]),onScrollPassive:we,onPointerdown:ge,onClickCapture:qe,onContextmenu:ce[15]||(ce[15]=lt(F=>i("contextmenu-filetree",F,null),["prevent"]))},[Ie.value.topPad>0?(f(),g("div",{key:0,class:"tree-spacer",style:$t({height:`${Ie.value.topPad}px`}),"aria-hidden":"true"},null,4)):U("",!0),o("m3e-action-list",nh,[(f(!0),g(Ee,null,Ue(Je.value,F=>{var R;return f(),g("div",{key:F.key,class:"tree-row",style:$t({paddingLeft:`${F.depth*24}px`}),onMouseenter:k=>F.kind==="item"&&Le(F.item),onFocusin:k=>F.kind==="item"&&Le(F.item)},[F.kind==="create"?(f(),g("m3e-list-item",ih,[o("span",{slot:"leading",class:"material-symbols-rounded-fill",style:$t({color:F.isFolder?"var(--accent-amber-text)":"var(--text-secondary)"})},p(F.isFolder?"folder":"code_blocks"),5),Rt(o("input",{"onUpdate:modelValue":ce[3]||(ce[3]=k=>Pe.value=k),type:"text",class:"node-inline-input",placeholder:F.isFolder?r(a)("folderNamePlaceholder"):r(a)("fileNamePlaceholder"),onKeyup:[Pn(k=>G(F.parentId,Pe.value,F.isFolder),["enter"]),Pn(ve,["esc"])],onBlur:J,onClick:ce[4]||(ce[4]=lt(()=>{},["stop"])),onMousedown:ce[5]||(ce[5]=lt(()=>{},["stop"])),onKeydown:ce[6]||(ce[6]=lt(()=>{},["stop"]))},null,40,oh),[[r(nl)],[bn,Pe.value]])])):(f(),at(Kf,{key:1,item:F.item,"active-file-id":e.activeFileId,"editing-item-id":V.value,"drop-target-id":v.value,"dragging-item-id":u.active&&((R=u.item)==null?void 0:R.id)||null,onSelectFile:ce[7]||(ce[7]=k=>i("select-file",k)),onToggleFolder:ce[8]||(ce[8]=k=>i("toggle-folder",k)),onStartCreateFile:ce[9]||(ce[9]=k=>Me(k)),onStartCreateFolder:ce[10]||(ce[10]=k=>Ye(k)),onStartRename:ce[11]||(ce[11]=k=>Y(k)),onConfirmRename:ce[12]||(ce[12]=(k,x)=>ke(k,x)),onCancelInline:Z,onDeleteItem:ce[13]||(ce[13]=k=>i("delete-item",k)),onContextmenuItem:ce[14]||(ce[14]=(k,x)=>i("contextmenu-filetree",k,x))},null,8,["item","active-file-id","editing-item-id","drop-target-id","dragging-item-id"]))],44,sh)}),128)),Re.value.length===0?(f(),g("div",ah,[ce[18]||(ce[18]=o("span",{class:"material-symbols-rounded empty-icon"},"folder_off",-1)),o("p",null,p(r(a)("noMatchingFiles")),1)])):U("",!0)]),Ie.value.bottomPad>0?(f(),g("div",{key:1,class:"tree-spacer",style:$t({height:`${Ie.value.bottomPad}px`}),"aria-hidden":"true"},null,4)):U("",!0),b.value?(f(),g("div",{key:2,class:"tree-drop-line","aria-hidden":"true",style:$t({left:`${b.value.left}px`,top:`${b.value.top}px`,width:`${b.value.width}px`})},null,4)):U("",!0)],34)]),(f(),at(Ws,{to:"body"},[u.active&&u.item?(f(),g("div",{key:0,class:"fs-drag-ghost",style:$t({left:`${u.x+14}px`,top:`${u.y+14}px`})},[o("span",rh,p(u.item.isFolder?"folder":"description"),1),o("span",lh,p(u.item.name),1)],4)):U("",!0)]))]))}}),uh=pt(ch,[["__scopeId","data-v-4c122c37"]]),dh=mt({name:"ResizablePane",props:{orientation:{type:String,default:"horizontal"},value:{type:Number,required:!0},min:{type:Number,default:0},max:{type:Number,default:100},collapseThreshold:{type:Number,default:6},endMinPx:{type:Number,default:0},startMinPx:{type:Number,default:0},animated:{type:Boolean,default:!1}},emits:{"update:value":e=>!0,collapse:(e,t,n)=>!0,expand:e=>!0},setup(e,{emit:t,slots:n}){const s=C(null),i=C(!1);let a=null;const c=.2,l=Y=>Math.min(e.max,Math.max(e.min,Y)),u=L(()=>e.orientation==="horizontal"),v=4,b=8,I=()=>{const Y=s.value;return Y?u.value?Y.clientWidth:Y.clientHeight:0},T=(Y,$=I())=>{if($<=0)return Number.POSITIVE_INFINITY;const B=Math.max(0,Y/100*$-v);return $-B-b},y=Y=>{const $=I();if($<=0)return e.max;const B=($-b-Y+v)/$*100;return Math.min(e.max,Math.max(e.min,B))},M=()=>e.endMinPx>0?y(e.endMinPx+.5):e.max,j=(Y,$=I())=>$<=0?0:Math.max(0,Y/100*$-v),te=Y=>{const $=I();if($<=0)return e.min;const B=(Y+v)/$*100;return Math.min(e.max,Math.max(e.min,B))},S=()=>e.startMinPx>0?te(e.startMinPx+.5):e.min,W=Y=>{var B,N;if(Y.button!==0)return;const $=s.value;if($){if(a={start:u.value?Y.clientX:Y.clientY,startValue:e.value,size:u.value?$.clientWidth:$.clientHeight,lastValue:e.value,lastValidValue:e.value,lastDelta:0},a.size<=0){a=null;return}i.value=!0;try{(N=(B=Y.currentTarget).setPointerCapture)==null||N.call(B,Y.pointerId)}catch{}window.addEventListener("pointermove",P),window.addEventListener("pointerup",ie),window.addEventListener("pointercancel",ie),Y.preventDefault()}},P=Y=>{if(!a)return;const B=((u.value?Y.clientX:Y.clientY)-a.start)/a.size*100,N=l(a.startValue+B);Math.abs(N-a.lastValue)>1e-6&&(a.lastDelta=N-a.lastValue),a.lastValue=N,e.startMinPx>0&&j(N,a.size)>=e.startMinPx&&(a.lastValidValue=N),t("update:value",N)},ne=()=>{a=null,i.value=!1,window.removeEventListener("pointermove",P),window.removeEventListener("pointerup",ie),window.removeEventListener("pointercancel",ie)},ie=()=>{const Y=a;if(Y&&Y.size>0){const $=j(Y.lastValue,Y.size),B=T(Y.lastValue,Y.size),N=Y.lastDelta>0,G=Y.lastDelta<0;if(e.startMinPx>0&&Y.lastValue>0&&$<e.startMinPx){const J=$/e.startMinPx;if(N&&J>=c){ne(),t("expand","start");return}t("update:value",0),t("collapse","start",Math.max(Y.lastValidValue,S()),"user")}else if(e.endMinPx>0&&Y.lastValue<100&&B<e.endMinPx){const J=B/e.endMinPx;if(G&&J>=c){ne(),t("expand","end");return}t("update:value",100),t("collapse","end",void 0,"user")}else Y.lastValue<=e.collapseThreshold?(t("update:value",0),t("collapse","start",Y.lastValue,"user")):Y.lastValue>=100-e.collapseThreshold&&(t("update:value",100),t("collapse","end",void 0,"user"))}ne()},re=Y=>{const $=Y.shiftKey?10:2,B=u.value?"ArrowLeft":"ArrowUp",N=u.value?"ArrowRight":"ArrowDown";if(Y.key===B){if(e.endMinPx>0&&e.value>=100){t("update:value",M()),Y.preventDefault();return}const G=l(e.value-$);e.startMinPx>0&&G>0&&j(G)<e.startMinPx?(t("update:value",0),t("collapse","start",Math.max(e.value,S()),"user")):t("update:value",G),Y.preventDefault()}else if(Y.key===N){if(e.startMinPx>0&&e.value<=0){t("update:value",S()),Y.preventDefault();return}const G=l(e.value+$);e.endMinPx>0&&e.value<100&&T(G)<e.endMinPx?(t("update:value",100),t("collapse","end",void 0,"user")):t("update:value",G),Y.preventDefault()}else if(Y.key==="Home"){const G=l(e.min);t("update:value",G),G<=e.collapseThreshold&&t("collapse","start",e.value,"user"),Y.preventDefault()}else if(Y.key==="End"){const G=l(e.max);t("update:value",G),G>=100-e.collapseThreshold&&t("collapse","end",void 0,"user"),Y.preventDefault()}},ge=()=>t("update:value",l(50));let qe=null,Le=null;const Te=()=>{if(!e.endMinPx||i.value||e.value>=100||I()<=0||T(e.value)>=e.endMinPx)return;const Y=M();T(Y)>=e.endMinPx?t("update:value",Y):(t("update:value",100),t("collapse","end",void 0,"constraint"))},de=()=>{!e.startMinPx||i.value||e.value<=0||I()<=0||j(e.value)>=e.startMinPx||(t("update:value",0),t("collapse","start",S(),"constraint"))},V=()=>{Le!==null&&clearTimeout(Le),Le=setTimeout(()=>{Le=null,de(),Te()},200)},Pe=()=>{qe||!e.endMinPx&&!e.startMinPx||!s.value||(qe=new ResizeObserver(()=>{V()}),qe.observe(s.value))};Kt(()=>{Pe(),V()}),Fe(()=>e.endMinPx,Y=>{if(!Y&&!e.startMinPx){qe==null||qe.disconnect(),qe=null;return}Pe(),V()}),Fe(()=>e.startMinPx,Y=>{if(!Y&&!e.endMinPx){qe==null||qe.disconnect(),qe=null;return}Pe(),V()}),Fe(()=>e.value,()=>{V()}),Ht(()=>{ne(),qe==null||qe.disconnect(),qe=null,Le!==null&&(clearTimeout(Le),Le=null)});const be=()=>{var Y;return(((Y=n.default)==null?void 0:Y.call(n))??[]).filter($=>$.type!==Fp&&$.type!==Wp)},Me=L(()=>{if(!i.value)return null;const Y=(a==null?void 0:a.size)??I();return e.startMinPx>0&&e.value>0&&j(e.value,Y)<e.startMinPx?"start":e.endMinPx>0&&e.value<100&&T(e.value,Y)<e.endMinPx?"end":null}),Ye=L(()=>{const Y=Me.value;if(!Y)return 0;const $=(a==null?void 0:a.size)??I();return Y==="start"?e.startMinPx>0?Math.min(1,Math.max(0,j(e.value,$)/e.startMinPx)):0:e.endMinPx>0?Math.min(1,Math.max(0,T(e.value,$)/e.endMinPx)):0});return()=>{const Y=be(),$=Me.value,B=$&&a?$==="start"?a.lastDelta>0?"open":"close":a.lastDelta<0?"open":"close":"close",N=$==="start"?B==="open"?"left_panel_open":"left_panel_close":B==="open"?"right_panel_open":"right_panel_close",G=Ye.value;return Xs("div",{ref:s,class:["resizable-pane",`is-${e.orientation}`,{"is-animated":e.animated,"is-dragging":i.value}],style:{"--pane-value":`${e.value}%`}},[Xs("div",{class:["pane-start",{"is-collapse-preview":$==="start"}]},Y[0]?[Y[0]]:[]),Xs("div",{class:"pane-handle",role:"separator",tabindex:0,"aria-orientation":u.value?"vertical":"horizontal","aria-valuemin":e.min,"aria-valuemax":e.max,"aria-valuenow":Math.round(e.value),"aria-label":"Resize panes",onPointerdown:W,onKeydown:re,onDblclick:ge},[Xs("span",{class:"handle-line"})]),Xs("div",{class:["pane-end",{"is-collapse-preview":$==="end"}]},Y[1]?[Y[1]]:[]),$?Xs("div",{class:["pane-collapse-hint",`is-${$}`],style:{"--collapse-progress":String(G)},"aria-hidden":"true"},[Xs("span",{class:"material-symbols-rounded"},N)]):null])}}}),Ia=pt(dh,[["__scopeId","data-v-7f71fe13"]]),ph=[{name:"compact",query:"(max-width: 599.98px)"},{name:"medium",query:"(min-width: 600px) and (max-width: 839.98px)"},{name:"expanded",query:"(min-width: 840px) and (max-width: 1199.98px)"},{name:"large",query:"(min-width: 1200px) and (max-width: 1599.98px)"},{name:"xlarge",query:"(min-width: 1600px)"}],mh=()=>{const e=ph.map(({name:i,query:a})=>({name:i,list:window.matchMedia(a)})),t=()=>{var i;return((i=e.find(({list:a})=>a.matches))==null?void 0:i.name)??"large"},n=C(t()),s=()=>{n.value=t()};return e.forEach(({list:i})=>i.addEventListener("change",s)),Ht(()=>{e.forEach(({list:i})=>i.removeEventListener("change",s))}),{sizeClass:n}};async function Ki(e){if(!e)return!1;try{if(navigator.clipboard&&window.isSecureContext)return await navigator.clipboard.writeText(e),!0}catch{}try{const t=document.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.position="fixed",t.style.top="0",t.style.left="0",t.style.opacity="0",document.body.appendChild(t),t.focus(),t.select();const n=document.execCommand("copy");return document.body.removeChild(t),n}catch{return!1}}async function fh(){try{if(navigator.clipboard&&window.isSecureContext)return await navigator.clipboard.readText()}catch{}return null}const hh=["ui:toast","ui:statusbar","ui:toolbar","ui:nav","ui:commands","ui:contextmenu","ui:panel","ui:settings","editor:read","editor:write","workspace:read","workspace:write","theme:apply","tutorials:register","storage","python:run"];function vd(e){return hh.includes(e)}const gh=200,hi=C([]),vh=L(()=>{const e={};for(const t of hi.value)t.level==="error"&&(e[t.pluginId]=(e[t.pluginId]||0)+1);return e});function pn(e,t){const n=t instanceof Error?t.message:t?String(t):"",s=n&&!e.message.includes(n)?`${e.message}：${n}`:e.message,i={id:Ze(),pluginId:e.pluginId,pluginName:e.pluginName||e.pluginId,level:e.level||"error",phase:e.phase,message:s,timestamp:Date.now()},a=hi.value.filter(c=>!(c.pluginId===i.pluginId&&c.phase===i.phase&&c.message===s));if(a.unshift(i),hi.value=a.slice(0,gh),!e.silent&&typeof window<"u"&&i.level!=="info"){const c=`[${i.pluginName}] ${i.message}`;bs.value.some(l=>l.message===c)||ns(c)}return i}function yh(e){hi.value=e?hi.value.filter(t=>t.pluginId!==e):[]}function yd(e){hi.value=hi.value.filter(t=>t.phase!==e)}let sl=null;function Nc(e){sl=e}function Wt(){if(!sl)throw new Error(Ce("pluginHostNotReady"));return sl}const Bi=C([]),Ui=C([]),ji=C([]),_s=C([]),li=C([]),ci=C([]),ui=C([]),di=C([]),Ua=C([]),ja=C([]),Hi=C([]),Ha=new Map,Oo=new Map,Ga=new Set;function bh(e){for(const t of Ga)try{t(e)}catch(n){console.warn("[plugin] workspace listener failed",n)}}function _h(){Bi.value=[],Ui.value=[],ji.value=[],_s.value=[],li.value=[],ci.value=[],ui.value=[],di.value=[],Ua.value=[],ja.value=[],Hi.value=[],Ha.clear(),Ga.clear();for(const[e,t]of Oo.entries()){for(const n of t)document.documentElement.style.removeProperty(n);Oo.delete(e)}}function Mi(e,t,n){try{const s=n();if(s instanceof Promise)return s.catch(i=>{pn({pluginId:e.pluginId,pluginName:e.pluginName,phase:"runtime",message:t},i)})}catch(s){pn({pluginId:e.pluginId,pluginName:e.pluginName,phase:"runtime",message:t},s)}}function Fc(e){const t=_s.value.find(n=>n.id===e||`${n.pluginId}:${n.id}`===e);return t?(Mi(t,Ke("pluginHostRunCommand",{name:t.title}),t.run),!0):!1}const El="python_you_plugin_config_",Il="python_you_plugin_storage_",ws=C({});function Pl(e){if(ws.value[e])return ws.value[e];let t={};try{const n=We.getItem(El+e);if(n){const s=JSON.parse(n);s&&typeof s=="object"&&!Array.isArray(s)&&(t=s)}}catch{}return ws.value={...ws.value,[e]:t},t}function wh(e){return Pl(e)}function bd(e,t,n){const s=Pl(e)[t];return s===void 0?n:s}function il(e,t,n){const s={...Pl(e),[t]:n};ws.value={...ws.value,[e]:s},We.setItem(El+e,JSON.stringify(s));for(const i of Ha.get(e)||[])try{i(t,n)}catch{}}function Dr(e){try{const t=We.getItem(Il+e);if(!t)return{};const n=JSON.parse(t);return n&&typeof n=="object"&&!Array.isArray(n)?n:{}}catch{return{}}}function Wc(e,t){We.setItem(Il+e,JSON.stringify(t))}function xh(e){if(We.removeItem(El+e),ws.value[e]){const t={...ws.value};delete t[e],ws.value=t}}function kh(e){We.removeItem(Il+e)}function Th(e,t){var n;return!!((n=e.manifest.permissions)!=null&&n.includes(t))}function dt(e,t){if(!Th(e,t))throw pn({pluginId:e.manifest.id,pluginName:e.manifest.name,phase:"permission",message:Ke("pluginHostPermissionUndeclared",{permission:t})}),new Error(Ke("pluginHostPermissionDenied",{name:e.manifest.name,permission:t}))}const Sh=/^[a-zA-Z0-9_-]+:/;function Eh(e,t){const n=e.manifest.id,s=e.manifest.name,i=l=>Sh.test(l)?l:`${n}:${l}`,a=l=>t.push(l);return _d({id:n,onCleanup:l=>a(l),commands:{register(l){var b,I;dt(e,"ui:commands");const u=(I=(b=e.manifest.contributes)==null?void 0:b.commands)==null?void 0:I.find(T=>T.id===l.id),v=i(l.id);_s.value=[..._s.value.filter(T=>T.id!==v),{pluginId:n,pluginName:s,id:v,title:l.title||(u==null?void 0:u.title)||l.id,icon:l.icon||(u==null?void 0:u.icon),keybinding:l.keybinding||(u==null?void 0:u.keybinding),run:l.run}],a(()=>{_s.value=_s.value.filter(T=>T.id!==v)})},async execute(l){var u,v;return dt(e,"ui:commands"),Fc(l)||Fc(i(l))?!0:await((v=(u=Wt()).executeAppCommand)==null?void 0:v.call(u,l))||!1}},editor:{getActiveFile(){return dt(e,"editor:read"),Wt().editor.getActiveFile()},getText(l){return dt(e,"editor:read"),Wt().editor.getText(l)},setText(l){dt(e,"editor:write"),Wt().editor.setText(l)},insertText(l){dt(e,"editor:write"),Wt().editor.insertText(l)},replaceSelection(l){dt(e,"editor:write"),Wt().editor.replaceSelection(l)},openFile(l){return dt(e,"editor:read"),Wt().editor.openFile(l)},onDidChange(l){dt(e,"editor:read");const u=Wt().editor.onDidChange(l);return a(u),u},onDidSave(l){dt(e,"editor:read");const u=Wt().editor.onDidSave(l);return a(u),u}},workspace:{list(l){return dt(e,"workspace:read"),Wt().workspace.list(l)},readFile(l){return dt(e,"workspace:read"),Wt().workspace.readFile(l)},writeFile(l,u){return dt(e,"workspace:write"),Wt().workspace.writeFile(l,u)},createFile(l,u){return dt(e,"workspace:write"),Wt().workspace.createFile(l,u)},createDir(l){return dt(e,"workspace:write"),Wt().workspace.createDir(l)},deletePath(l){return dt(e,"workspace:write"),Wt().workspace.deletePath(l)},rename(l,u){return dt(e,"workspace:write"),Wt().workspace.renamePath(l,u)},getRoot(){return dt(e,"workspace:read"),Wt().workspace.getRoot()},onDidChange(l){dt(e,"workspace:read"),Ga.add(l);const u=()=>Ga.delete(l);return a(u),u}},ui:{toast(l,u){dt(e,"ui:toast"),Wt().toast(l,u)},confirm(l,u){return dt(e,"ui:toast"),Wt().confirm(l,u)},addPanel(l){dt(e,"ui:panel"),Bi.value=[...Bi.value,{pluginId:n,pluginName:s,...l}],a(()=>{Bi.value=Bi.value.filter(u=>!(u.pluginId===n&&u.id===l.id))})},addNavItem(l){dt(e,"ui:nav");const u=`${n}:${l.id}`;li.value=[...li.value,{pluginId:n,pluginName:s,...l,id:u}],a(()=>{li.value=li.value.filter(v=>v.id!==u)})},addStatusBarItem(l){dt(e,"ui:statusbar");const u=`${n}:${l.id}`;ci.value=[...ci.value,{pluginId:n,pluginName:s,alignment:"right",...l,id:u}],a(()=>{ci.value=ci.value.filter(v=>v.id!==u)})},addToolbarButton(l){dt(e,"ui:toolbar");const u=`${n}:${l.id}`;ui.value=[...ui.value,{pluginId:n,pluginName:s,...l,id:u}],a(()=>{ui.value=ui.value.filter(v=>v.id!==u)})},addContextMenuItem(l){dt(e,"ui:contextmenu");const u=`${n}:${l.id}`;di.value=[...di.value,{pluginId:n,pluginName:s,...l,id:u}],a(()=>{di.value=di.value.filter(v=>v.id!==u)})},addSettings(l){dt(e,"ui:settings"),Hi.value=[...Hi.value.filter(u=>u.pluginId!==n),{pluginId:n,schema:l}],a(()=>{Hi.value=Hi.value.filter(u=>u.pluginId!==n)})}},theme:{register(l){Ui.value=[...Ui.value.filter(u=>!(u.pluginId===n&&u.theme.id===l.id)),{pluginId:n,pluginName:s,theme:l}],a(()=>{Ui.value=Ui.value.filter(u=>!(u.pluginId===n&&u.theme.id===l.id))})},apply(l){dt(e,"theme:apply"),Wt().applyTheme(l?`${n}:${l}`:null)},setCssVars(l){dt(e,"theme:apply");const u=Oo.get(n)||new Set;for(const[v,b]of Object.entries(l))!v.startsWith("--")||typeof b!="string"||(document.documentElement.style.setProperty(v,b),u.add(v));Oo.set(n,u),a(()=>{for(const v of u)document.documentElement.style.removeProperty(v);Oo.delete(n)})}},snippets:{register(l){dt(e,"editor:read"),ji.value=[...ji.value,{pluginId:n,pluginName:s,...l}],a(()=>{ji.value=ji.value.filter(u=>!(u.pluginId===n&&u.label===l.label))})}},tutorials:{registerSeries(l){dt(e,"tutorials:register"),Ua.value=[...Ua.value.filter(u=>!(u.pluginId===n&&u.series.id===l.id)),{pluginId:n,series:l}]},registerQuizzes(l){dt(e,"tutorials:register");for(const u of l)ja.value=[...ja.value.filter(v=>!(v.pluginId===n&&v.quiz.topicId===u.topicId)),{pluginId:n,quiz:u}]}},config:{get(l,u){return bd(n,l,u)},getAll(){return{...wh(n)}},set(l,u){il(n,l,u)},onDidChange(l){const u=Ha.get(n)||new Set;u.add(l),Ha.set(n,u),a(()=>u.delete(l))}},storage:{get(l,u){dt(e,"storage");const v=Dr(n)[l];return v===void 0?u:v},set(l,u){dt(e,"storage"),Wc(n,{...Dr(n),[l]:u})},remove(l){dt(e,"storage");const u={...Dr(n)};delete u[l],Wc(n,u)}},python:{run(l){return dt(e,"python:run"),Wt().python.run(l)}},log(...l){console.log(`[plugin:${n}]`,...l)}})}const Ih=["globalThis","window","self","top","parent","frames","opener","document","location","history","navigator","screen","cookieStore","localStorage","sessionStorage","indexedDB","caches","fetch","XMLHttpRequest","WebSocket","EventSource","RTCPeerConnection","Worker","SharedWorker","importScripts","postMessage","Image","Blob","File","FileReader","URL","URLSearchParams","requestAnimationFrame","cancelAnimationFrame","performance","getComputedStyle","matchMedia","devicePixelRatio","innerWidth","innerHeight","Node","Element","HTMLElement","MutationObserver","ResizeObserver","IntersectionObserver","CanvasRenderingContext2D","WebGLRenderingContext","CSSFontFaceRule","Function","WebAssembly","__TAURI__","__TAURI_INTERNALS__","require"],Ph=[{pattern:/\bimport\b/,reason:"禁止 import（静态与动态模块加载都不允许）"},{pattern:/\beval\s*\(/,reason:"禁止 eval"},{pattern:/\bFunction\s*\(/,reason:"禁止 Function 构造函数"},{pattern:/\bimportScripts\s*\(/,reason:"禁止 importScripts"}];function Ch(e){const t=[],n=["code"],s=[];let i=0,a=0;const c=l=>t.push(l===`
`?`
`:" ");for(;a<e.length;){const l=e[a];if(n[n.length-1]==="template"){if(l==="\\"){c(l),a+1<e.length&&c(e[a+1]),a+=2;continue}if(l==="`"){t.push("`"),a++,n.pop();continue}if(l==="$"&&e[a+1]==="{"){t.push("${"),a+=2,n.push("code"),s.push(i);continue}c(l),a++;continue}if(l==="/"&&e[a+1]==="/"){for(;a<e.length&&e[a]!==`
`;)c(e[a]),a++;continue}if(l==="/"&&e[a+1]==="*"){for(c(l),c(e[a+1]),a+=2;a<e.length&&!(e[a]==="*"&&e[a+1]==="/");)c(e[a]),a++;a<e.length&&(c("*"),c("/"),a+=2);continue}if(l==='"'||l==="'"){const u=l;for(t.push(u),a++;a<e.length&&e[a]!==u;){if(e[a]==="\\"){c(e[a]),a+1<e.length&&c(e[a+1]),a+=2;continue}c(e[a]),a++}a<e.length&&(t.push(u),a++);continue}if(l==="`"){t.push("`"),a++,n.push("template");continue}if(l==="{"&&i++,l==="}"){if(n.length>1&&i===s[s.length-1]){t.push("}"),a++,n.pop(),s.pop();continue}i=Math.max(0,i-1)}t.push(l),a++}return t.join("")}function $h(e){const t=e.replace(/\r\n/g,`
`).replace(/^[ \t]*export\s+default\s+(?=(?:async\s+)?function\s+[\w$])/gm,"").replace(/^[ \t]*export\s+(?=(?:async\s+)?function\s+[\w$]|const\s|let\s|var\s|class\s)/gm,"").replace(/^[ \t]*export\s*\{[^}\n]*\}\s*;?[ \t]*$/gm,""),n=Ch(t);if(/\bexport\b/.test(n))return{ok:!1,reason:"不支持的 export 形式，只允许导出 activate(host)"};for(const a of Ph)if(a.pattern.test(n))return{ok:!1,reason:a.reason};return{ok:!0,source:["// 由插件宿主生成：下列全局在插件作用域内被遮蔽，__host 是唯一能力入口","export function __boot(__host) {","  return (function () {",`    const ${Ih.map(a=>`${a} = undefined`).join(", ")};`,"    return (function () {",t,"      return typeof activate === 'function' ? activate(__host) : undefined;","    })();","  })();","}",""].join(`
`)}}function _d(e,t=new Set){if(e===null||typeof e!="object"&&typeof e!="function"||t.has(e))return e;t.add(e);for(const n of Reflect.ownKeys(e)){let s;try{s=e[n]}catch{continue}_d(s,t)}return Object.freeze(e)}const qh=/<\s*script\b[^>]*>[\s\S]*?<\s*\/\s*script\s*>/gi,Rh=/<\s*\/?\s*(?:script|iframe|frame|object|embed|link|meta|base|form)\b[^>]*>/gi,Ah=/[\s"'/]on[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi,Lh=new RegExp(`(?<![\\w-])(?:href|src|action|xlink:href|formaction|srcdoc)\\s*=\\s*(?:"[^"]*"|'[^']*'|[^\\s>]+)`,"gi");function zh(e){return e.replace(qh,"").replace(Rh,"").replace(Ah," ").replace(Lh,t=>/(?:javascript|vbscript|data)\s*:/i.test(t)?" ":t)}const Cl="python_you_plugins";let Va=null;function Oh(e){Va=e}function ol(){return Va}function Dh(){return ol()}function Ct(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}function gt(e){return typeof e=="string"&&e.trim()?e.trim():void 0}function Mh(e){if(!Ct(e))return null;const t=gt(e.id),n=gt(e.title);return!t||!n?null:{id:t,title:n,icon:gt(e.icon),html:typeof e.html=="string"?e.html:void 0}}function Nh(e){if(!Ct(e)||!Ct(e.colors))return null;const t=gt(e.id),n=gt(e.name);if(!t||!n)return null;const s={};for(const[i,a]of Object.entries(e.colors))typeof a=="string"&&(s[i]=a);return{id:t,name:n,colors:s}}function Fh(e){if(!Ct(e))return null;const t=gt(e.label);return!t||typeof e.body!="string"?null:{label:t,body:e.body,description:typeof e.description=="string"?e.description:void 0}}function Wh(e){if(!Ct(e))return null;const t=gt(e.id),n=gt(e.title);return!t||!n?null:{id:t,title:n,icon:gt(e.icon),keybinding:gt(e.keybinding)}}const Bh=["boolean","string","number","select"];function Uh(e){if(!Ct(e))return null;const t=gt(e.key),n=gt(e.label),s=Bh.includes(e.type)?e.type:void 0;if(!t||!n||!s)return null;const i=Array.isArray(e.options)?e.options.filter(Ct).map(a=>({value:String(a.value??""),label:gt(a.label)||String(a.value??"")})).filter(a=>a.value!==""):void 0;return{key:t,label:n,description:typeof e.description=="string"?e.description:void 0,type:s,default:typeof e.default=="string"||typeof e.default=="number"||typeof e.default=="boolean"?e.default:void 0,options:i,min:typeof e.min=="number"?e.min:void 0,max:typeof e.max=="number"?e.max:void 0,step:typeof e.step=="number"?e.step:void 0,placeholder:typeof e.placeholder=="string"?e.placeholder:void 0}}const jh=["choice","multi","blank","order","code"];function wd(e){return typeof e=="string"&&jh.includes(e)}function Hh(e){if(!Ct(e))return null;const t=gt(e.topicId);if(!t||!Array.isArray(e.questions))return null;const n=e.questions.filter(s=>Ct(s)&&gt(s.id)&&wd(s.type));return n.length?{topicId:t,questions:n}:null}function Gh(e){const t=Ct(e)&&Ct(e.contributes)?e.contributes:null,n=t&&Array.isArray(t.quizzes)?t.quizzes:[],s=[];for(const i of n){if(!Ct(i)||!Array.isArray(i.questions))continue;let a=0;const c=new Set;for(const l of i.questions){const u=Ct(l)?gt(l.id)?wd(l.type)?null:typeof l.type=="string"&&l.type?l.type:"(缺少 type)":"(缺少 id)":"(格式错误)";u&&(a++,c.add(u))}a&&s.push({topicId:gt(i.topicId)||"(未命名)",count:a,detail:[...c].join(", ")})}return s}function Vh(e){if(!Ct(e)||!Array.isArray(e.headers)||!Array.isArray(e.rows))return;const t=n=>typeof n=="string"?n:String(n??"");return{headers:e.headers.map(t),rows:e.rows.filter(n=>Array.isArray(n)).map(n=>n.map(t))}}function Kh(e){return!Ct(e)||typeof e.content!="string"?null:{variant:e.variant==="secondary"||e.variant==="tertiary"||e.variant==="error"?e.variant:"primary",label:typeof e.label=="string"?e.label:void 0,content:e.content}}function Qh(e){if(!Ct(e)||typeof e.text!="string")return null;const t=Array.isArray(e.callouts)?e.callouts.map(Kh).filter(n=>!!n):void 0;return{heading:typeof e.heading=="string"?e.heading:void 0,text:e.text,table:Vh(e.table),code:typeof e.code=="string"?e.code:void 0,notes:typeof e.notes=="string"?e.notes:void 0,callouts:t!=null&&t.length?t:void 0}}function Bc(e){if(!Array.isArray(e))return;const t=e.filter(n=>typeof n=="string");return t.length?t:void 0}function Uc(e){if(!Ct(e))return null;const t=gt(e.id),n=gt(e.title);if(!t||!n||!Ct(e.content)||!Array.isArray(e.content.sections))return null;const s=e.content.sections.map(Qh).filter(i=>!!i);return{id:t,title:n,stage:typeof e.stage=="string"?e.stage:"",kind:e.kind==="reference"?"reference":void 0,summary:typeof e.summary=="string"?e.summary:"",content:{overview:typeof e.content.overview=="string"?e.content.overview:"",sections:s,codeExample:typeof e.content.codeExample=="string"?e.content.codeExample:void 0,takeaways:Bc(e.content.takeaways),tips:Bc(e.content.tips)}}}function Yh(e){if(!Ct(e))return null;const t=gt(e.id),n=gt(e.title);if(!t||!n)return null;const s=Array.isArray(e.topics)?e.topics.map(Uc).filter(a=>!!a):void 0,i=Array.isArray(e.subcategories)?e.subcategories.filter(Ct).map(a=>({id:gt(a.id)||"",title:gt(a.title)||"",topics:Array.isArray(a.topics)?a.topics.map(Uc).filter(c=>!!c):[]})).filter(a=>a.id&&a.title):void 0;return{id:t,title:n,icon:gt(e.icon),topics:s,subcategories:i}}function Jh(e){if(!Ct(e))return null;const t=gt(e.id);return!t||!Array.isArray(e.stages)?null:{id:t,title:gt(e.title)||t,icon:gt(e.icon)||"menu_book",summary:typeof e.summary=="string"?e.summary:"",stages:e.stages.map(Yh).filter(n=>!!n)}}function Xh(e){if(!Ct(e))return;const t={},n=[["panels",Array.isArray(e.panels)?e.panels:[],Mh],["themes",Array.isArray(e.themes)?e.themes:[],Nh],["snippets",Array.isArray(e.snippets)?e.snippets:[],Fh],["commands",Array.isArray(e.commands)?e.commands:[],Wh],["settings",Array.isArray(e.settings)?e.settings:[],Uh],["quizzes",Array.isArray(e.quizzes)?e.quizzes:[],Hh]];for(const[i,a,c]of n){const l=a.map(c).filter(u=>!!u);l.length&&(t[i]=l)}typeof e.css=="string"&&e.css.trim()&&(t.css=e.css);const s=gt(e.cssFile);if(s&&(t.cssFile=s),Array.isArray(e.scripts)){const i=e.scripts.map(a=>gt(a)).filter(a=>!!a);i.length&&(t.scripts=i)}return Object.keys(t).length?t:void 0}function xd(e){var c,l,u,v,b,I;if(!Ct(e))return null;const t=gt(e.id),n=gt(e.name);if(!t||!n)return null;const s=Array.isArray(e.tutorials)?e.tutorials.map(Jh).filter(T=>!!T):[],i=new Set(Array.isArray(e.permissions)?e.permissions.filter(T=>typeof T=="string"&&vd(T)):[]),a=Xh(e.contributes);return(c=a==null?void 0:a.panels)!=null&&c.length&&i.add("ui:panel"),(l=a==null?void 0:a.themes)!=null&&l.length&&i.add("theme:apply"),(u=a==null?void 0:a.commands)!=null&&u.length&&i.add("ui:commands"),(v=a==null?void 0:a.snippets)!=null&&v.length&&i.add("editor:read"),(b=a==null?void 0:a.settings)!=null&&b.length&&i.add("ui:settings"),((I=a==null?void 0:a.quizzes)!=null&&I.length||s.length)&&i.add("tutorials:register"),{id:t,name:n,version:gt(e.version)||"0.0.0",description:typeof e.description=="string"?e.description:"",author:gt(e.author),icon:gt(e.icon),apiVersion:typeof e.apiVersion=="number"?e.apiVersion:void 0,runtime:e.runtime==="trusted"?"trusted":"isolated",permissions:[...i],tutorials:s.length?s:void 0,contributes:a}}function Zh(e){if(!Ct(e))return null;const t=e,n=Ct(t.manifest)?t.manifest:t,s=xd(n);if(!s)return null;const i=s.permissions||[],a=Array.isArray(t.grantedPermissions)?t.grantedPermissions.filter(c=>typeof c=="string"&&vd(c)):i;return{manifest:s,enabled:t.enabled!==!1,installedAt:typeof t.installedAt=="number"?t.installedAt:Date.now(),dir:typeof t.dir=="string"?t.dir:void 0,grantedPermissions:a}}const Wo=C(0);function Mo(){Wo.value+=1}const mn=C(eg());function eg(){try{const e=We.getItem(Cl);if(!e)return[];const t=JSON.parse(e);return Array.isArray(t)?t.map(Zh).filter(n=>!!n):[]}catch{return[]}}function nr(){const e=mn.value.map(t=>({id:t.manifest.id,name:t.manifest.name,version:t.manifest.version,description:t.manifest.description,author:t.manifest.author,icon:t.manifest.icon,enabled:t.enabled,dir:t.dir,permissions:t.manifest.permissions||[],grantedPermissions:t.grantedPermissions,installedAt:t.installedAt,runtime:t.manifest.runtime}));We.setItem(Cl,JSON.stringify(e))}function tg(){const e=new Map;try{const t=We.getItem(Cl);if(!t)return e;const n=JSON.parse(t);if(!Array.isArray(n))return e;for(const s of n){if(!Ct(s))continue;const i=gt(s.id);i&&e.set(i,s.runtime)}}catch{}return e}const ng=L(()=>mn.value);function kd(e){return mn.value.find(t=>t.manifest.id===e)}function Yi(e){return mn.value.some(t=>t.manifest.id===e&&t.enabled)}function jc(e){return e.replace(/\\/g,"/").replace(/\/+$/,"").toLowerCase()}function sg(e,t){return!!e&&!!t&&jc(e)===jc(t)}function Pa(e){return(e.manifest.permissions||[]).filter(n=>!e.grantedPermissions.includes(n))}async function Ca(){ol()||await $a();const e=ol();if(!e)return{ok:!1,count:0,skipped:0,error:Ce("pluginScanNoRoot")};try{yd("scan");const t=tg(),n=await me.listPluginFolders(e),s=[],i=new Set;let a=0,c=0;for(const v of n){const b=Pt(e,`/${v}`),I=mn.value.find(P=>sg(P.dir,b));let T;try{T=await me.readFile(Pt(b,"/plugin.json"))}catch{I&&s.push(I);continue}let y=null,M=null;try{if(M=JSON.parse(T),y=xd(M),!y)throw new Error(Ce("pluginDiagnosticMissingId"))}catch(P){c++,pn({pluginId:(I==null?void 0:I.manifest.id)||`folder:${v}`,pluginName:(I==null?void 0:I.manifest.name)||v,phase:"scan",message:Ce("pluginDiagnosticInvalidManifest")},P),I&&s.push(I);continue}if(i.has(y.id)){pn({pluginId:y.id,pluginName:y.name,level:"warning",phase:"scan",message:Ke("pluginDiagnosticDuplicateId",{id:y.id,folder:v})});continue}i.add(y.id);const j=mn.value.find(P=>P.manifest.id===y.id)||I,te=y.permissions||[],S=t.get(y.id),W=S===void 0||S==="trusted";for(const P of Gh(M))pn({pluginId:y.id,pluginName:y.name,level:"warning",phase:"scan",message:Ke("pluginDiagnosticQuizIssue",{topic:P.topicId,count:P.count,detail:P.detail}),silent:!(j!=null&&j.enabled)});if(j){const P=te.filter(re=>!j.grantedPermissions.includes(re)),ie=y.runtime==="trusted"&&!W?[...P,"runtime: trusted"]:P;j.enabled&&ie.length>0&&(j.enabled=!1,pn({pluginId:y.id,pluginName:y.name,level:"warning",phase:"scan",message:Ke("pluginDiagnosticPermissionAdded",{permissions:ie.join(", ")})})),j.manifest=y,j.dir=b,s.push(j)}else s.push({manifest:y,enabled:!1,installedAt:Date.now(),dir:b,grantedPermissions:[]});a++}const l=[],u=new Set;for(const v of s)u.has(v.manifest.id)||(u.add(v.manifest.id),l.push(v));return mn.value=l,nr(),Mo(),{ok:!0,count:a,skipped:c}}catch(t){return pn({pluginId:"__scan__",pluginName:Ce("pluginDiagnosticScanName"),phase:"scan",message:Ce("pluginDiagnosticScanFailed")},t),Mo(),{ok:!1,count:0,skipped:0,error:String((t==null?void 0:t.message)||t)}}}async function $a(){if(!me.available()){Va=null;return}try{Va=await me.ensurePluginsDir()}catch{}}function ig(e){const t=mn.value.findIndex(n=>n.manifest.id===e);return t<0?!1:(mn.value.splice(t,1),nr(),xh(e),kh(e),yh(e),Mo(),!0)}function Mr(e,t){const n=mn.value.find(s=>s.manifest.id===e);return!n||t&&Pa(n).length>0?!1:(n.enabled===t||(n.enabled=t,nr(),Mo()),!0)}function Hc(e){const t=mn.value.find(n=>n.manifest.id===e);return t?(t.grantedPermissions=[...t.manifest.permissions||[]],nr(),Mo(),!0):!1}function Ji(){return mn.value.filter(e=>e.enabled)}function Ka(e,t){const n=`${e}:`;return t.startsWith(n)?t:n+t}function Gc(e,t){const n=s=>({...s,id:Ka(e,s.id)});return{...t,id:Ka(e,t.id),stages:t.stages.map(s=>{var i,a;return{...s,topics:(i=s.topics)==null?void 0:i.map(n),subcategories:(a=s.subcategories)==null?void 0:a.map(c=>({...c,topics:c.topics.map(n)}))}})}}function og(){const e=mn.value.filter(n=>n.enabled&&n.manifest.tutorials).flatMap(n=>(n.manifest.tutorials||[]).map(s=>Gc(n.manifest.id,s))),t=Ua.value.filter(n=>Yi(n.pluginId)).map(n=>Gc(n.pluginId,n.series));return[...e,...t]}function ag(){const e=mn.value.filter(n=>{var s;return n.enabled&&((s=n.manifest.contributes)==null?void 0:s.quizzes)}).flatMap(n=>{var s;return(((s=n.manifest.contributes)==null?void 0:s.quizzes)||[]).map(i=>({...i,topicId:Ka(n.manifest.id,i.topicId)}))}),t=ja.value.filter(n=>Yi(n.pluginId)).map(n=>({...n.quiz,topicId:Ka(n.pluginId,n.quiz.topicId)}));return[...e,...t]}function Vc(e,t){if(!t.html)return t;const n=kd(e);return!n||n.manifest.runtime==="trusted"?t:{...t,html:zh(t.html)}}function Td(){var t;const e=new Map;for(const n of Ji())for(const s of((t=n.manifest.contributes)==null?void 0:t.panels)||[])e.set(`${n.manifest.id}:${s.id}`,{pluginId:n.manifest.id,panel:Vc(n.manifest.id,s)});for(const n of Bi.value)Yi(n.pluginId)&&e.set(`${n.pluginId}:${n.id}`,{pluginId:n.pluginId,panel:Vc(n.pluginId,{id:n.id,title:n.title,icon:n.icon,html:n.html})});return[...e.values()]}function Sd(){var t;const e=new Map;for(const n of Ji())for(const s of((t=n.manifest.contributes)==null?void 0:t.themes)||[])e.set(`${n.manifest.id}:${s.id}`,{pluginId:n.manifest.id,theme:s});for(const n of Ui.value)Yi(n.pluginId)&&e.set(`${n.pluginId}:${n.theme.id}`,{pluginId:n.pluginId,theme:n.theme});return[...e.values()]}function rg(){const e=mn.value.filter(n=>{var s;return n.enabled&&((s=n.manifest.contributes)==null?void 0:s.snippets)}).flatMap(n=>{var s;return((s=n.manifest.contributes)==null?void 0:s.snippets)||[]}),t=ji.value.filter(n=>Yi(n.pluginId)).map(n=>({label:n.label,body:n.body,description:n.description}));return[...e,...t]}function lg(){return Ji().filter(e=>{var t;return(t=e.manifest.contributes)==null?void 0:t.commands}).flatMap(e=>(e.manifest.contributes.commands||[]).map(t=>({pluginId:e.manifest.id,command:t})))}function cg(){var t;const e=new Map;for(const n of Ji()){const s=((t=n.manifest.contributes)==null?void 0:t.settings)||[];s.length&&e.set(n.manifest.id,{pluginId:n.manifest.id,schema:s})}for(const n of Hi.value){if(!Yi(n.pluginId))continue;const s=e.get(n.pluginId);e.set(n.pluginId,{pluginId:n.pluginId,schema:[...(s==null?void 0:s.schema)||[],...n.schema]})}return[...e.values()]}function Ed(e,t){const n=t.replace(/\\/g,"/").trim();return!n||n.includes("\0")||/^[A-Za-z]:/.test(n)||n.split("/").includes("..")?null:Pt(e,n.startsWith("/")?n:`/${n}`)}async function ug(){const e=[];for(const t of Ji()){const n=t.manifest.contributes;if(n&&(n.css&&e.push(`/* plugin: ${t.manifest.id} */
${n.css}`),n.cssFile&&t.dir)){const s=Ed(t.dir,n.cssFile);if(!s)continue;try{const i=await me.readFile(s);e.push(`/* plugin: ${t.manifest.id} */
${i}`)}catch(i){pn({pluginId:t.manifest.id,pluginName:t.manifest.name,level:"warning",phase:"css",message:Ke("pluginDiagnosticCssReadFailed",{file:n.cssFile||""})},i)}}}return e.join(`
`)}let al=[];function dg(){for(const e of al)try{e.dispose()}catch{}al=[],_h(),yd("activation")}async function pg(){var e,t,n;if(dg(),!!me.available())for(const s of Ji()){const i=(e=s.manifest.contributes)==null?void 0:e.scripts;if(!(i!=null&&i.length)||!s.dir)continue;const a=[],c=Eh(s,a),l=s.manifest.runtime!=="trusted";l||pn({pluginId:s.manifest.id,pluginName:s.manifest.name,level:"warning",phase:"activation",message:Ce("pluginTrustedWarning")});try{for(const u of i){const v=Ed(s.dir,u);if(!v){pn({pluginId:s.manifest.id,pluginName:s.manifest.name,level:"warning",phase:"activation",message:Ke("pluginDiagnosticScriptPathInvalid",{file:u})});continue}let b;try{b=await me.readFile(v)}catch(y){pn({pluginId:s.manifest.id,pluginName:s.manifest.name,phase:"activation",message:Ke("pluginDiagnosticScriptReadFailed",{file:u})},y);continue}const I=l?$h(b):null;if(I&&!I.ok){pn({pluginId:s.manifest.id,pluginName:s.manifest.name,phase:"activation",message:Ke("pluginDiagnosticScriptActivateFailed",{file:u})},`沙箱拒绝：${I.reason}`);continue}const T=URL.createObjectURL(new Blob([(I==null?void 0:I.source)??b],{type:"text/javascript"}));try{const y=await import(T),M=await(l?(t=y.__boot)==null?void 0:t.call(y,c):(n=y.activate)==null?void 0:n.call(y,c));typeof M=="function"&&a.push(M)}catch(y){pn({pluginId:s.manifest.id,pluginName:s.manifest.name,phase:"activation",message:Ke("pluginDiagnosticScriptActivateFailed",{file:u})},y)}finally{URL.revokeObjectURL(T)}}al.push({id:s.manifest.id,dispose:()=>{for(const u of a.reverse())try{u()}catch{}}})}catch(u){pn({pluginId:s.manifest.id,pluginName:s.manifest.name,phase:"activation",message:Ce("pluginDiagnosticScriptInitFailed")},u)}}}function mg(e,t){var n;return(n=Td().find(s=>s.pluginId===e&&s.panel.id===t))==null?void 0:n.panel.html}function fg(e){const t=/\$\{(\d+):([^}]*)\}|\$(\d+)/g;let n="",s=0,i=-1,a;for(;a=t.exec(e);)n+=e.slice(s,a.index),Number(a[1]??a[3])===1&&i<0&&(i=n.length),n+=a[2]??"",s=t.lastIndex;return n+=e.slice(s),{insertText:n,caretOffset:i>=0?i:n.length}}function hg(){return rg().map(e=>{const t=fg(e.body);return{label:e.label,insertText:t.insertText,kind:"snippet",detail:e.description||Ce("completionDetailPluginSnippet"),usage:e.description||e.body,caretOffset:t.caretOffset}})}const Id={abs:`abs(数字)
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
把多个序列按位置配对`},Pd={assert:`assert 条件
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
生成器：每调用一次产出一个值`},Cd={collections:`collections.Counter(序列)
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
画折线图`},gg=["False","None","True","and","as","assert","async","await","break","class","continue","def","del","elif","else","except","finally","for","from","global","if","import","in","is","lambda","nonlocal","not","or","pass","raise","return","try","while","with","yield"],vg=["abs","all","any","bin","bool","bytearray","bytes","callable","chr","classmethod","compile","complex","delattr","dict","dir","divmod","enumerate","eval","exec","filter","float","format","frozenset","getattr","globals","hasattr","hash","help","hex","id","input","int","isinstance","issubclass","iter","len","list","locals","map","max","memoryview","min","next","object","oct","open","ord","pow","print","property","range","repr","reversed","round","set","setattr","slice","sorted","staticmethod","str","sum","super","tuple","type","vars","zip"],yg=["math","random","json","datetime","time","os","sys","re","string","collections","functools","itertools","typing","io","pathlib","copy","struct","enum","dataclasses","abc","ast","base64","hashlib","unittest","logging","traceback","inspect","threading","queue","subprocess","csv","xml","urllib","http","socket","sqlite3","tempfile","shutil","glob","signal","errno","getpass","platform","types","weakref","gc","matplotlib","numpy","pandas","scipy","sympy"],$d=[{label:"ifmain",insertText:`if __name__ == "__main__":
    pass`,kind:"snippet",detail:Ce("completionDetailIfMain"),usage:`if __name__ == "__main__":
程序主入口：只有直接运行本文件时才执行`},{label:"def",insertText:`def name():
    pass`,kind:"snippet",detail:Ce("completionDetailDef"),usage:`def 函数名(参数):
函数模板：定义一段可重复用的代码`},{label:"class",insertText:`class Name:
    def __init__(self):
        pass`,kind:"snippet",detail:Ce("completionDetailClass"),usage:`class 类名:
类模板：定义对象蓝图`},{label:"for",insertText:`for item in items:
    `,kind:"snippet",detail:Ce("completionDetailFor"),usage:`for 变量 in 序列:
循环模板：遍历每个元素`},{label:"if",insertText:`if condition:
    `,kind:"snippet",detail:Ce("completionDetailIf"),usage:`if 条件:
条件模板：成立时执行`},{label:"withopen",insertText:`with open("file.txt", "r", encoding="utf-8") as f:
    content = f.read()`,kind:"snippet",detail:Ce("completionDetailReadFile"),usage:`with open(文件名, "r") as 变量:
读文件模板：用完全自动关闭文件`},{label:"try",insertText:`try:
    pass
except Exception as e:
    print(e)`,kind:"snippet",detail:Ce("completionDetailTry"),usage:`try: ... except 异常类型:
异常处理模板：出错时不崩溃`}],bg={...Pd,...Id,...Cd,...Object.fromEntries($d.filter(e=>e.usage).map(e=>[e.label,e.usage]))};function qd(e){return bg[e]||null}function _g(e){const t=new Set,n=new Set,s=a=>{if(!a)return;const c=/(?:def|class)\s+([\p{ID_Start}_][\p{ID_Continue}]*)/gu;let l;for(;l=c.exec(a);)n.add(l[1]);const u=/(?:import|from)\s+([\p{ID_Start}_][\p{ID_Continue}]*)|^([\p{ID_Start}_][\p{ID_Continue}]*)\s*=/gmu;for(;l=u.exec(a);)l[1]&&t.add(l[1]),l[2]&&t.add(l[2])},i=a=>{for(const c of a)c.isFolder&&c.children?i(c.children):!c.isFolder&&c.name.endsWith(".py")&&s(c.content||"")};return i(e),{names:Array.from(t),callables:Array.from(n)}}const Kc=/[\p{ID_Continue}.]/u;function Qa(e,t){let n=t;for(;n>0&&Kc.test(e[n-1]);)n--;let s=t;for(;s<e.length&&Kc.test(e[s]);)s++;return{word:e.slice(n,s),start:n,end:s}}function wg(e,t,n){const{word:s}=Qa(e,t),i=s.toLowerCase(),a=new Set(n.callables),l=Array.from(new Set([...n.names,...n.callables])).map(y=>{const M=a.has(y);return{label:y,insertText:M?`${y}()`:y,kind:"identifier",detail:Ce(M?"completionDetailCallable":"completionDetailVariable"),caretOffset:M?y.length+1:y.length}}),u=[...$d,...hg(),...gg.map(y=>({label:y,insertText:y,kind:"keyword",detail:Ce("completionDetailKeyword"),usage:Pd[y],caretOffset:y.length})),...vg.map(y=>({label:y,insertText:`${y}()`,kind:"builtin",detail:Ce("completionDetailBuiltin"),usage:Id[y],caretOffset:y.length+1})),...yg.map(y=>({label:y,insertText:y,kind:"module",detail:Ce("completionDetailModule"),usage:Cd[y],caretOffset:y.length})),...l],v=new Set,b=[];for(const y of u)v.has(y.label)||(v.add(y.label),b.push(y));if(!i)return b;const I=b.filter(y=>y.label.toLowerCase().startsWith(i)),T=b.filter(y=>!y.label.toLowerCase().startsWith(i)&&y.label.toLowerCase().includes(i));return[...I,...T]}const xg=e=>{var t;return((t=e.match(/^[ \t]*/))==null?void 0:t[0])??""},kg=new Set(["and","as","assert","async","await","break","class","continue","def","del","elif","else","except","finally","for","from","global","if","import","in","is","lambda","nonlocal","not","or","pass","raise","return","try","while","with","yield"]),Tg=["**=","//=",">>=","<<=","->","**","//","<<",">>","<=",">=","==","!=","+=","-=","*=","/=","%=","@=","&=","|=","^=","+","-","*","/","%","@","&","|","^","~","<",">","="],Qc=e=>e>="0"&&e<="9",Sg=/[\p{ID_Start}_]/u,Eg=/[\p{ID_Continue}]/u,Ig=e=>Sg.test(e),Pg=e=>Eg.test(e),Cg=(e,t)=>{var i;const n=e.slice(t),s=/^0[xX][0-9a-fA-F_]+|^0[oO][0-7_]+|^0[bB][01_]+/.exec(n);return s?s[0]:((i=/^(?:\d[\d_]*(?:\.[\d_]*)?|\.[\d_]+)(?:[eE][+-]?\d[\d_]*)?[jJ]?/.exec(n))==null?void 0:i[0])??n[0]},$g=(e,t)=>{let n=1,s=t;for(;s<e.length&&n>0;){const i=e[s];if(i==="{"){n++,s++;continue}if(i==="}"){n--,s++;continue}const a=Rd(e,s);if(a){s+=a.text.length;continue}s++}return s},Rd=(e,t)=>{let n=t;for(;n<e.length&&/[rRbBuUfF]/.test(e[n]);)n++;const s=e[n];if(s!=='"'&&s!=="'")return null;const i=/[fF]/.test(e.slice(t,n));if(e.startsWith(s.repeat(3),n)){const c=e.indexOf(s.repeat(3),n+3);return c===-1?{text:e.slice(t),openTriple:s}:{text:e.slice(t,c+3),openTriple:null}}let a=n+1;for(;a<e.length;){const c=e[a];if(c==="\\"){a+=2;continue}if(c===s)return{text:e.slice(t,a+1),openTriple:null};if(i&&c==="{"){if(e[a+1]==="{"){a+=2;continue}a=$g(e,a+1);continue}if(i&&c==="}"&&e[a+1]==="}"){a+=2;continue}a++}return{text:e.slice(t),openTriple:null}},qg=e=>{const t=[];let n=null,s=0;for(;s<e.length;){const i=e[s];if(i===" "||i==="	"||i==="\r"){s++;continue}if(i==="#"){t.push({kind:"comment",text:e.slice(s)});break}const a=Rd(e,s);if(a){t.push({kind:"string",text:a.text}),a.openTriple&&(n=a.openTriple),s+=a.text.length;continue}if(e.startsWith("...",s)){t.push({kind:"name",text:"..."}),s+=3;continue}if(Qc(i)||i==="."&&Qc(e[s+1]??"")){const l=Cg(e,s);t.push({kind:"number",text:l}),s+=l.length;continue}if(Ig(i)){let l=s;for(;l<e.length&&Pg(e[l]);)l++;t.push({kind:"name",text:e.slice(s,l)}),s=l;continue}if(i==="("||i==="["||i==="{"){t.push({kind:"open",text:i}),s++;continue}if(i===")"||i==="]"||i==="}"){t.push({kind:"close",text:i}),s++;continue}if(i===","||i===";"){t.push({kind:"sep",text:i}),s++;continue}if(i===":"){if(e[s+1]==="="){t.push({kind:"op",text:":="}),s+=2;continue}t.push({kind:"colon",text:":"}),s++;continue}if(i==="."){t.push({kind:"dot",text:"."}),s++;continue}const c=Tg.find(l=>e.startsWith(l,s));t.push({kind:"op",text:c??i}),s+=(c??i).length}return{tokens:t,openTriple:n}},Yc=e=>!!e&&(e.kind==="number"||e.kind==="string"||e.kind==="close"||e.kind==="name"&&!kg.has(e.text)),Rg=e=>!!e&&(e.kind==="name"||e.kind==="number"||e.kind==="string"||e.kind==="close"),Ag=(e,t=!1)=>{let n="",s=null,i=!1,a=!1;const c=[];for(const l of e){if(l.kind==="comment"){n+=(n?"  ":"")+l.text;break}let u=!1,v=!1;l.kind==="op"?(v=!Yc(s)&&!(t&&!s),u=v?a||(s==null?void 0:s.kind)==="name":!0):l.kind==="open"?u=a||!Yc(s)&&!!s&&s.kind!=="open"&&s.kind!=="dot"&&!i:l.kind==="name"||l.kind==="number"||l.kind==="string"?u=a||Rg(s)&&!i:l.kind==="dot"&&(u=(s==null?void 0:s.kind)==="number"&&/^\d[\d_]*$/.test(s.text));const b=c[c.length-1],I=l.kind==="op"&&l.text==="="&&!!b&&!b.sawColon&&(b.bracket==="("||b.bracket==="[");if(I&&(u=!1),u&&n&&(n+=" "),n+=l.text,l.kind==="sep")a=!0;else if(l.kind==="colon"){const T=(b==null?void 0:b.bracket)==="[";b&&(b.sawColon=!0),a=!T}else l.kind==="open"?(c.push({bracket:l.text,sawColon:!1}),a=!1):l.kind==="close"?(c.pop(),a=!1):l.kind==="op"?a=!v&&!I:a=!1;s=l,i=l.kind==="op"&&v}return n},Jc=(e,t=!1)=>{const n=qg(e);return{text:Ag(n.tokens,t),openTriple:n.openTriple}},Lg=e=>{let t=null,n=!1;return e.split(`
`).map(s=>{const i=s.endsWith("\r")?"\r":"",a=i?s.slice(0,-1):s;if(t){n=!1;const u=t.repeat(3),v=a.indexOf(u);if(v===-1)return s;const b=a.slice(0,v+u.length),I=Jc(a.slice(v+u.length));return t=I.openTriple,(I.text?b+" "+I.text:b)+i}const c=xg(a),l=Jc(a.slice(c.length),n);return n=/\\$/.test(a.trimEnd()),t=l.openTriple,c+l.text+i}).join(`
`)};let Io=null;const $l=(e,t)=>{if(Io&&Io.doc===e&&Io.tabSize===t)return Io.state;const n=Qp.create({doc:e,extensions:[Yp,Jp.of(" ".repeat(t))]});return Io={doc:e,tabSize:t,state:n},n},zg=(e,t,n)=>Xp(new Zp($l(e,n)),Math.max(0,Math.min(t,e.length))),Xc=(e,t,n)=>{if(t<=0)return!1;const i=Vp($l(e,n)).resolveInner(Math.min(t,e.length)-1,1);for(let a=i;a;a=a.parent)if(a.name==="String"||a.name==="FormatString")return a.to>=t;return!1},Og=(e,t,n)=>{var a;const s=zg(e,t,n);if(s!==null)return s;const i=e.slice(e.lastIndexOf(`
`,t-1)+1,t);return((a=/^ */.exec(i))==null?void 0:a[0].length)??0},Dg=(e,t)=>{const n=e.includes(`\r
`)&&!e.replace(/\r\n/g,"").includes(`
`),s=n?e.replace(/\r\n/g,`
`):e,i=$l(s,t),a=[];Kp(i,0,i.doc.length).iterChanges((u,v,b,I,T)=>{a.push({from:u,to:v,insert:T.toString()})});const c=a.filter(u=>s[u.from-2]!=="\\"),l=i.update({changes:i.changes(c)}).state.doc.toString();return n?l.replace(/\n/g,`\r
`):l},Ad=(e,t,n)=>{let s=e.lastIndexOf(`
`,t-1)+1;const i=n>t&&e[n-1]===`
`?n-1:n,a=[];for(;;){a.push(s);const c=e.indexOf(`
`,s);if(c===-1||c>=i)break;s=c+1}return a},Zc=(e,t)=>{let n=0;for(const s of t)if(s.at<e){if(s.remove>0&&e<s.at+s.remove)return s.at+n;n+=s.insert.length-s.remove}else if(s.at===e&&s.remove===0)n+=s.insert.length;else break;return e+n},Ld=(e,t,n,s)=>{let i="",a=0;for(const c of t)i+=e.slice(a,c.at)+c.insert,a=c.at+c.remove;return{content:i+e.slice(a),start:Zc(n,t),end:Zc(s,t)}},Mg=(e,t,n,s)=>{const i=" ".repeat(s),a=t===n,c=e.lastIndexOf(`
`,t-1)+1,l=Ad(e,t,n).filter(u=>{const v=e.indexOf(`
`,u);return e.slice(u,v===-1?e.length:v).trim()!==""||a&&u===c}).map(u=>({at:u,remove:0,insert:i}));return Ld(e,l,t,n)},Ng=(e,t,n,s)=>{const i=Ad(e,t,n).flatMap(a=>{var u;const c=e.slice(a);if(c.startsWith("	"))return[{at:a,remove:1,insert:""}];const l=((u=/^ */.exec(c))==null?void 0:u[0].length)??0;return l?[{at:a,remove:Math.min(l,s),insert:""}]:[]});return Ld(e,i,t,n)},Fg=(e,t,n,s)=>{if(t!==n)return null;const i=e.lastIndexOf(`
`,t-1)+1,a=e.slice(i,t);if(!a||!/^ +$/.test(a))return null;const c=a.length%s||s,l=t-c;return{content:e.slice(0,l)+e.slice(t),start:l,end:l}},Wg={class:"hover-syntax"},Bg={key:0,class:"hover-desc"},Ug=mt({__name:"CodeUsageTooltip",props:{visible:{type:Boolean},syntax:{},description:{},x:{},y:{},fontSize:{}},setup(e){const t=e,n=L(()=>{const s=t.fontSize||14,i=s/15;return{fontSize:`${s}px`,left:`${t.x+12*i}px`,top:t.y>44*i?`${t.y-34*i}px`:`${t.y+16*i}px`}});return(s,i)=>(f(),at(Ws,{to:"body"},[e.visible?(f(),g("div",{key:0,class:"code-hover-tooltip",style:$t(n.value)},[o("div",Wg,p(e.syntax),1),e.description?(f(),g("div",Bg,p(e.description),1)):U("",!0)],4)):U("",!0)]))}}),zd=pt(Ug,[["__scopeId","data-v-25d67de1"]]);Dn.registerLanguage("python",em);Dn.registerLanguage("javascript",tm);Dn.registerLanguage("typescript",nm);Dn.registerLanguage("json",sm);Dn.registerLanguage("xml",im);Dn.registerLanguage("css",om);Dn.registerLanguage("markdown",am);const jg=200,eu=500;function Ya(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function Od(e){let t=0;for(const n of e){const s=n.codePointAt(0)||0,i=s>=4352&&s<=4447||s>=11904&&s<=42191||s>=44032&&s<=55203||s>=63744&&s<=64255||s>=65072&&s<=65135||s>=65280&&s<=65376||s>=65504&&s<=65510;t+=i?2:1}return t}function Hg(e){const t=[],n=[];let s="",i=0;for(;i<e.length;){const a=e[i];if(a==="<"){const c=e.indexOf(">",i);if(c===-1){s+=e.slice(i);break}const l=e.slice(i,c+1);l.startsWith("</")?n.pop():l.endsWith("/>")||n.push(l),s+=l,i=c+1;continue}if(a===`
`){const c=n.map(l=>`</${l.slice(1).split(/[\s>]/)[0]}>`).reverse().join("");t.push(s+c),s=n.join(""),i+=1;continue}s+=a,i+=1}return t.push(s),t}function Dd(e){let t=0;for(const n of e.split(`
`)){const s=Od(n);s>t&&(t=s)}return t}function Gg(e){return{lines:e.split(`
`).map(Ya),maxWidth:Dd(e)}}function Vg(e,t){let n;try{n=Dn.getLanguage(t)?Dn.highlight(e,{language:t}).value:Dn.highlightAuto(e).value}catch{n=Ya(e)}const s=Hg(n),i=e.split(`
`);for(;s.length<i.length;)s.push("");return s.length>i.length&&(s.length=i.length),{lines:s,maxWidth:Dd(e)}}function Kg(e,t,n,s,i=jg){const a=Math.floor(Math.max(0,e)/n),c=Math.ceil(Math.max(0,t)/n)+1,l=Math.max(0,a-i),u=Math.min(s,a+c+i);return{start:l,end:u,topPad:l*n,bottomPad:Math.max(0,(s-u)*n)}}function Qg(e,t,n){return e.slice(t,n).join(`
`)}class Yg{constructor(t=8){He(this,"entries",new Map);this.maxEntries=t}get(t){const n=this.entries.get(t);return n?(this.entries.delete(t),this.entries.set(t,n),n):null}set(t,n){for(this.entries.has(t)&&this.entries.delete(t),this.entries.set(t,n);this.entries.size>this.maxEntries;){const s=this.entries.keys().next().value;if(s===void 0)break;this.entries.delete(s)}}delete(t){this.entries.delete(t)}clear(){this.entries.clear()}}const tu=new Yg,Jg=64;async function Xg(e,t,n){let s=t,i=new TextEncoder().encode(s).length;for(let a=0;a<Jg;a+=1){const c=await me.readFileChunk(e,i);if(!c.content)return{content:s,complete:!0};if(s+=c.content,c.nextOffset<=i)return{content:s,complete:!0};if(i=c.nextOffset,n!==void 0&&i>=n)return{content:s,complete:!0}}return{content:s,complete:!1}}function Zg(e){return!Number.isFinite(e)||e<=0?"0 B":e<1024?`${e} B`:e<1024*1024?`${(e/1024).toFixed(1)} KB`:`${(e/1024/1024).toFixed(1)} MB`}const ev=["data-editor-group-id"],tv=["disabled","title"],nv=["data-group-id"],sv={key:0,class:"tab-drop-line","aria-hidden":"true"},iv=["onClick","onPointerdown","onContextmenu","onKeydown"],ov={class:"material-symbols-rounded tab-icon"},av={class:"tab-name"},rv={class:"tab-action-slot"},lv=["title"],cv=["title","onClick"],uv={key:0,class:"tab-drop-line","aria-hidden":"true"},dv=["disabled","title"],pv=["title"],mv={class:"empty-editor-content"},fv={key:2,class:"active-editor-view"},hv={key:0,class:"readonly-banner"},gv={class:"readonly-text"},vv={key:1,class:"find-replace-widget"},yv={class:"find-row"},bv={class:"find-search-bar"},_v=["placeholder","onKeydown"],wv={key:0,size:"medium",class:"find-badge"},xv=["title"],kv=["title"],Tv=["title"],Sv={key:0,class:"replace-row"},Ev={class:"find-search-bar"},Iv=["placeholder","onKeydown"],Pv=["disabled","title"],Cv={slot:"icon",class:"material-symbols-rounded"},$v=["disabled","title"],qv={slot:"icon",class:"material-symbols-rounded"},Rv={key:1,class:"other-files-row"},Av={class:"other-files-label"},Lv=["disabled"],zv=["title","onMousedown"],Ov=["innerHTML"],Dv=["innerHTML"],Mv=["value","readonly"],Nv=["onMouseenter","onMousedown","title"],Fv={class:"completion-kind"},Wv={class:"completion-label"},Bv={class:"completion-detail"},Uv={class:"completion-footer"},jv=12,Hv=120,nu=120,Gv=24,ga=.25,Vv=mt({__name:"CodeEditor",props:{tabs:{},activeTabId:{},groupId:{},focused:{type:Boolean},showSplit:{type:Boolean,default:!0},tabDropSplit:{type:Boolean,default:!0},tabDragEnabled:{type:Boolean,default:!0},splitHorizontal:{},splitVertical:{},config:{},workspaceFiles:{},workspaceRoot:{},codeTheme:{},initialCursors:{},command:{},commandActive:{type:Boolean}},emits:["select-tab","close-tab","split-group","contextmenu-tab","contextmenu-tabbar","tab-drop","content-change","save-tab","add-console-output","contextmenu-editor","cursor-change","show-toast","jump-to-file","undo-state","copy-result"],setup(e,{expose:t,emit:n}){var ra;const{t:s,tf:i}=It(),a=e,c=n,l=C(null),u=C(null),v=C(null),b=C(null),I=C(null),T=C(0),y=L(()=>T.value>0?{width:`${T.value}px`}:{}),M=L(()=>xt.isRunning.value),j=C(1),te=C(1),S=L(()=>a.tabs.find(m=>m.id===a.activeTabId)||null),W=C(!1),P=L(()=>a.showSplit&&a.workspaceFiles.length>0),ne=L(()=>W.value?{orientation:"vertical",position:a.splitVertical||"after",title:s("splitEditorDown"),icon:a.splitVertical==="before"?"splitscreen_top":"splitscreen_bottom"}:{orientation:"horizontal",position:a.splitHorizontal||"after",title:s("splitEditorRight"),icon:a.splitHorizontal==="before"?"splitscreen_left":"splitscreen_right"}),ie=m=>!m||m.endsWith(".py")?"python":m.endsWith(".js")?"javascript":m.endsWith(".ts")?"typescript":m.endsWith(".json")?"json":m.endsWith(".html")||m.endsWith(".htm")?"xml":m.endsWith(".css")?"css":m.endsWith(".md")?"markdown":"python",re=m=>{if(!m)return"code_blocks";const w=m.toLowerCase();return w.endsWith(".py")||w.endsWith(".js")||w.endsWith(".ts")||w.endsWith(".json")||w.endsWith(".html")||w.endsWith(".css")?"code_blocks":"text_snippet"},ge=C(0);Fe(()=>{var m;return(m=S.value)==null?void 0:m.content},()=>{ge.value+=1});const qe=L(()=>{var m;return Gg(((m=S.value)==null?void 0:m.content)||"")}),Le=L(()=>{const m=S.value;return m?`${m.id}|${m.size??0}|${ge.value}`:""}),Te=C(null),de=L(()=>{const m=Te.value;return m&&m.key===Le.value?m.blocks:null}),V=C(null),Pe=L(()=>{const m=S.value,w=V.value;if(!m||!w||w.tabId!==m.id)return null;const O=qe.value.lines,z=new Array(O.length);let ae=0;for(let ye=0;ye<O.length;ye+=1){const $e=w.blocks.lines[ye];$e!==void 0&&w.escaped[ye]===O[ye]?(z[ye]=$e,ae+=1):z[ye]=O[ye]}return ae>0?{lines:z,maxWidth:qe.value.maxWidth}:null}),be=L(()=>de.value||Pe.value||qe.value),Me=L(()=>S.value&&qe.value.lines.length||1),Ye=L(()=>{var m;return Math.max(1,(((m=a.config)==null?void 0:m.fontSize)||15)*1.5)}),Y=L(()=>Me.value>eu),$=C(0),B=C(0),N=L(()=>{const m=Me.value;return Y.value?Kg($.value,B.value,Ye.value,m):{start:0,end:m,topPad:0,bottomPad:0}}),G=L(()=>Qg(be.value.lines,N.value.start,N.value.end)),J=L(()=>{const m=N.value,w=` style="height:${Math.max(1,m.end-m.start)*Ye.value}px"`,O=m.topPad>0?`<div class="hl-spacer" style="height:${m.topPad}px"></div>`:"",z=m.bottomPad>0?`<div class="hl-spacer" style="height:${m.bottomPad}px"></div>`:"";return`${O}<div class="hl-block"${w}>${G.value}</div>${z}`}),ve=L(()=>{var w;if(!Y.value)return{};const m=(((w=a.config)==null?void 0:w.fontSize)||15)*.66;return{minWidth:`${Math.ceil(be.value.maxWidth*m)+240}px`}}),ke=L(()=>{const{start:m,end:w}=N.value,O=[];for(let z=m+1;z<=w;z+=1)O.push(z);return O});let Z=null,X=0,_e=0;const Re=(m,w)=>{const O=S.value,z=Vg(w,ie((O==null?void 0:O.name)||""));tu.set(m,z),Te.value={key:m,blocks:z},V.value=O?{tabId:O.id,escaped:w.split(`
`).map(Ya),blocks:z}:null,ot(()=>void 0)},ue=m=>{const w=S.value;if(!w)return;const O=Le.value,z=tu.get(O);if(z){Te.value={key:O,blocks:z},V.value={tabId:w.id,escaped:w.content.split(`
`).map(Ya),blocks:z},ot(()=>void 0);return}const ae=++X;if(Z!==null&&clearTimeout(Z),Me.value<=eu&&_e<=jv){const ye=performance.now();Re(O,w.content),_e=performance.now()-ye;return}_e*=.5,Z=setTimeout(()=>{Z=null,(typeof requestAnimationFrame=="function"?requestAnimationFrame:$e=>setTimeout($e,0))(()=>{if(ae!==X)return;const $e=S.value;!$e||Le.value!==O||Re(O,$e.content)})},m?0:40)};Fe(()=>Le.value,(m,w)=>{if(!m)return;const O=w?w.split("|")[0]:"";ue(!w||O!==m.split("|")[0])},{immediate:!0});const ze=L(()=>{const m=Math.max(2,String(Me.value).length),w=(a.config.fontSize||15)*.6;return`${Math.max(48,Math.ceil(m*w)+14)}px`}),q=L(()=>{const m=new Set;if(!Kn.value||!Vt.value||!S.value)return m;const w=S.value.content.split(`
`),O=Vt.value.toLowerCase();return w.forEach((z,ae)=>{z.toLowerCase().includes(O)&&m.add(ae+1)}),m}),K=C(null),we=C(null),Ie=C(null),Je=C(null);let et=null;const he=()=>{const m=l.value;if(!m)return;const w=K.value,O=we.value;if(w&&O){const $e=m.scrollHeight>m.clientHeight;if(w.style.visibility=$e?"visible":"hidden",$e){const Ne=w.clientHeight,Ve=Math.max(32,m.clientHeight/m.scrollHeight*Ne),Qe=m.scrollHeight-m.clientHeight;O.style.height=`${Ve}px`,O.style.top=`${m.scrollTop/Qe*(Ne-Ve)}px`}}const z=Ie.value,ae=Je.value,ye=I.value;if(z&&ae&&ye){const $e=ye.scrollWidth>ye.clientWidth+.5;if(z.style.visibility=$e?"visible":"hidden",$e){const Ne=z.clientWidth,Ve=Math.max(32,ye.clientWidth/ye.scrollWidth*Ne),Qe=ye.scrollWidth-ye.clientWidth;ae.style.width=`${Ve}px`,ae.style.left=`${ye.scrollLeft/Qe*(Ne-Ve)}px`}}},ce=()=>{var m,w;(m=K.value)==null||m.classList.add("is-visible"),(w=Ie.value)==null||w.classList.add("is-visible"),clearTimeout(et),et=setTimeout(()=>{var O,z;(O=K.value)==null||O.classList.remove("is-visible"),(z=Ie.value)==null||z.classList.remove("is-visible")},800)},F=(m,w)=>{const O=l.value,z=I.value,ae=w==="vertical"?K.value:Ie.value,ye=w==="vertical"?we.value:Je.value;if(!ae||!ye||(w==="vertical"?!O:!z))return;m.preventDefault();const $e=Qe=>{const nt=ae.getBoundingClientRect();if(w==="vertical"){const ft=ye.offsetHeight,Tt=O.scrollHeight-O.clientHeight,Lt=Tt>0?(Qe.clientY-nt.top-ft/2)/(nt.height-ft):0;O.scrollTop=Math.max(0,Math.min(1,Lt))*Tt}else{const ft=ye.offsetWidth,Tt=z.scrollWidth-z.clientWidth,Lt=Tt>0?(Qe.clientX-nt.left-ft/2)/(nt.width-ft):0;z.scrollLeft=Math.max(0,Math.min(1,Lt))*Tt}};$e(m);const Ne=Qe=>$e(Qe),Ve=()=>{ae.classList.remove("is-dragging"),window.removeEventListener("pointermove",Ne),window.removeEventListener("pointerup",Ve),window.removeEventListener("pointercancel",Ve)};ae.classList.add("is-dragging"),window.addEventListener("pointermove",Ne),window.addEventListener("pointerup",Ve),window.addEventListener("pointercancel",Ve)},R=()=>{const m=l.value;m&&(B.value=m.clientHeight,$.value=m.scrollTop)};Fe(()=>[Le.value,Me.value],()=>ot(()=>R()));const k=()=>{const m=l.value;if(!m)return;const w=m.scrollTop;u.value&&(u.value.scrollTop=w),v.value&&(v.value.scrollTop=w),Wn.value&&(Wn.value.scrollTop=w)},x=()=>{kn(),qn.value&&l.value&&(Mt.value=bi(l.value.selectionStart)),l.value&&($.value=l.value.scrollTop,B.value!==l.value.clientHeight&&(B.value=l.value.clientHeight),k(),he(),ce())};Fe(()=>{var m;return[N.value,Me.value,be.value,(m=S.value)==null?void 0:m.id,$.value,B.value,Ye.value]},()=>k(),{flush:"post"}),Fe(()=>{var m,w,O,z,ae;return[(m=a.config)==null?void 0:m.fontSize,(w=a.config)==null?void 0:w.tabSize,a.codeTheme||((O=a.config)==null?void 0:O.codeTheme),(z=S.value)==null?void 0:z.id,(ae=S.value)==null?void 0:ae.content]},()=>ot(()=>{so(),he()}));const D=()=>{if(!l.value)return;const m=l.value.value,w=l.value.selectionStart,O=m.substring(0,w).split(`
`);j.value=O.length,te.value=O[O.length-1].length+1;const z=S.value;z&&(xe.value[z.path]={line:j.value,col:te.value},Ge(z.path,j.value,te.value)),qn.value&&!gi()&&fn(),Fn(),yi()},fe=(m,w,O,z=O)=>{const ae=l.value;if(ae){const ye=ae.scrollTop;ae.value=w,ae.setSelectionRange(O,z),ae.scrollTop=ye,D()}c("content-change",m,w)},Oe=(m,w)=>{const O=Math.min(m.length,w.length);let z=0;for(;z<O&&m[z]===w[z];)z++;let ae=0;for(;ae<O-z&&m[m.length-1-ae]===w[w.length-1-ae];)ae++;return w.length-ae},oe=(m,w,O)=>{const z=m.substring(0,O),ae=z.split(`
`).length-1,ye=O-(z.lastIndexOf(`
`)+1),$e=Qt(w),Ne=$e[Math.min(ae,$e.length-1)],Ve=ae+1<$e.length?$e[ae+1]-1:w.length;return Math.min(Ne+ye,Ve)};let st=0,bt=!1;const rt=()=>(a.config.fontSize||15)*1.5,Qt=m=>{const w=[0];for(let O=0;O<m.length;O++)m[O]===`
`&&w.push(O+1);return w},le=(m,w)=>{const O=l.value;if(!O)return;const z=O.value,ae=Qt(z),ye=ae.length,$e=Math.min(Math.max(1,Math.min(m,w)),ye),Ne=Math.min(Math.max(1,Math.max(m,w)),ye),Ve=ae[$e-1],Qe=Ne<ye?ae[Ne]:z.length;O.focus(),O.setSelectionRange(Ve,Qe),D()},pe=m=>{const w=u.value;if(!w)return 1;const O=w.getBoundingClientRect(),z=parseFloat(getComputedStyle(w).paddingTop)||0,ae=m-O.top-z+w.scrollTop,ye=Math.floor(ae/rt())+1;return Math.min(Math.max(1,ye),Me.value)},E=m=>{bt&&(m.preventDefault(),le(st,pe(m.clientY)))},H=()=>{bt=!1,document.removeEventListener("mousemove",E),document.removeEventListener("mouseup",H)},Q=(m,w)=>{if(m.button===0){if(m.preventDefault(),m.shiftKey){st=j.value,le(st,w);return}st=w,bt=!0,le(w,w),document.addEventListener("mousemove",E),document.addEventListener("mouseup",H)}},xe=C({});let De=null;Fe(()=>a.initialCursors,m=>{m&&Object.assign(xe.value,m)},{deep:!0,immediate:!0});const Ge=(m,w,O)=>{clearTimeout(De),De=setTimeout(()=>{c("cursor-change",{path:m,line:w,col:O})},400)},vt=(m,w)=>{var nt,ft;const O=l.value;if(!O)return;const z=O.value.split(`
`),ae=Math.max(1,Math.min(m,z.length));let ye=0;for(let Tt=0;Tt<ae-1;Tt++)ye+=(((nt=z[Tt])==null?void 0:nt.length)??0)+1;const $e=Math.max(1,w),Ne=Math.min($e-1,((ft=z[ae-1])==null?void 0:ft.length)??0);ye+=Ne,O.setSelectionRange(ye,ye);const Ve=getComputedStyle(O),Qe=parseFloat(Ve.fontSize)||15;O.scrollTop=Math.max(0,(ae-3)*Qe*1.5),D()},tt=m=>Zg(m||0),At=L(()=>{const m=S.value;return!m||!m.readOnly?"":i("largeFileReadOnly",{size:tt(m.truncatedBytes),loaded:tt(new TextEncoder().encode(m.content).length)})}),_t=L(()=>{const m=S.value;return!m||!m.readOnly||!m.truncatedBytes?!1:new TextEncoder().encode(m.content).length<m.truncatedBytes}),Yt=async()=>{const m=S.value,w=a.workspaceRoot;if(!(!m||!w))try{const O=`${w.replace(/[\\/]+$/,"")}${m.path}`,z=await Xg(O,m.content,m.truncatedBytes);z.content.length!==m.content.length&&(fe(m.id,z.content,0,0),c("show-toast",s("largeFileLoaded")))}catch{c("show-toast",s("largeFileLoadFailed"))}},_n=m=>{const w=xe.value[m];ot(()=>{const O=()=>vt((w==null?void 0:w.line)??1,(w==null?void 0:w.col)??1);typeof requestAnimationFrame=="function"?requestAnimationFrame(O):setTimeout(O,0)})};Fe(()=>a.activeTabId,()=>{const m=S.value;m&&_n(m.path)},{immediate:!0});const Gt=m=>{if(!S.value||!l.value||m.isComposing)return;if(qn.value){const ye=!m.shiftKey&&!m.ctrlKey&&!m.metaKey&&!m.altKey;if(Vn.value.length===0||!gi())fn();else if(ye&&(m.key==="ArrowDown"||m.key==="ArrowUp")){m.preventDefault();const Ne=Vn.value.length,Ve=m.key==="ArrowDown"?1:-1;$n.value=($n.value+Ve+Ne)%Ne;return}else if(ye&&(m.key==="Enter"||m.key==="Tab")){m.preventDefault(),Bs();return}else if(m.key==="Escape"){m.preventDefault(),fn();return}}if((m.ctrlKey||m.metaKey)&&!m.altKey){const ye=m.key.toLowerCase();if(ye==="z"){m.preventDefault(),m.shiftKey?Tn():ro();return}if(ye==="y"){m.preventDefault(),Tn();return}}if((m.ctrlKey||m.metaKey)&&m.code==="Space"){m.preventDefault(),oo(!0);return}if(lr.has(m.key)||cr.has(m.key)){m.preventDefault(),wi(m.key);return}if((m.ctrlKey||m.metaKey)&&m.key==="s"){m.preventDefault(),c("save-tab",S.value.id);return}if((m.ctrlKey||m.metaKey)&&m.key.toLowerCase()==="f"){m.preventDefault(),co();return}if((m.ctrlKey||m.metaKey)&&m.key.toLowerCase()==="h"){m.preventDefault(),Ei();return}if((m.ctrlKey||m.metaKey)&&m.key==="Enter"){m.preventDefault(),Ho();return}if(m.shiftKey&&m.altKey&&!m.ctrlKey&&!m.metaKey&&m.key.toLowerCase()==="f"){m.preventDefault(),Is();return}const w=l.value,O=w.selectionStart,z=w.selectionEnd,ae=w.value;if(!(!m.shiftKey&&xi.has(m.key)&&O===z&&!Xc(ae,O,Sn())&&ao(m,ae,O))){if(m.key==="Backspace"){const ye=Fg(ae,O,z,Sn());if(ye){m.preventDefault(),fe(S.value.id,ye.content,ye.start);return}}if(m.key==="Tab"){m.preventDefault();const ye=m.shiftKey?Ng(ae,O,z,Sn()):Mg(ae,O,z,Sn());fe(S.value.id,ye.content,ye.start,ye.end);return}if(m.key==="Enter"){m.preventDefault();const ye=O===z?ae:ae.substring(0,O)+ae.substring(z),$e=" ".repeat(Og(ye,O,Sn())),Ne=ae.substring(0,O)+`
`+$e+ae.substring(z);fe(S.value.id,Ne,O+1+$e.length);return}}},Gn=m=>{if(!S.value)return;const w=m.target;c("content-change",S.value.id,w.value),D(),oo(!1)},Vn=C([]),$n=C(0),qn=C(!1),Mt=C({left:0,top:0}),wn=C({start:0,end:0}),eo=C(null),to=C(null),gi=()=>{const m=l.value;return!!m&&m.selectionStart===wn.value.end&&m.selectionEnd===wn.value.end},Nt=(m,w)=>{m&&w===$n.value&&(to.value=m)},Ut=()=>{const m=eo.value,w=to.value;if(!m||!w)return;const O=m.scrollTop,z=w.offsetTop,ae=z+w.offsetHeight;z<O?m.scrollTop=z:ae>O+m.clientHeight&&(m.scrollTop=ae-m.clientHeight)};Fe($n,()=>{ot(Ut)});const fn=()=>{qn.value=!1,Vn.value=[]};Fe(()=>{var m;return(m=a.config)==null?void 0:m.fontSize},()=>{qn.value&&fn()});let Jt=null;const vi=(m,w)=>{if(!m)return 0;if(typeof document>"u")return m.length*9;Jt||(Jt=document.createElement("canvas"));const O=Jt.getContext("2d");return O?(O.font=w,O.measureText(m).width):m.length*9},no=(m,w)=>{if(!m.includes("	"))return m;let O="";for(const z of m)z==="	"?O+=" ".repeat(w-O.length%w):O+=z;return O},so=()=>{var Lt;const m=l.value,w=b.value;if(!m||!w)return;const O=w.clientWidth,z=getComputedStyle(m),ae=parseFloat(z.paddingLeft)||12,ye=parseFloat(z.paddingRight)||Hv,$e=((Lt=a.config)==null?void 0:Lt.tabSize)||4,Ne=m.value;let Ve=0,Qe="",nt=0;for(;nt<=Ne.length;){const Ft=Ne.indexOf(`
`,nt),dn=Ne.slice(nt,Ft===-1?Ne.length:Ft),tn=dn.includes("	")?no(dn,$e):dn,us=Od(tn);if(us>Ve&&(Ve=us,Qe=tn),Ft===-1)break;nt=Ft+1}const ft=vi(Qe,z.font),Tt=Math.max(O,Math.ceil(ae+ft+Gv+ye));Tt!==T.value&&(T.value=Tt,ot(he))},Fn=()=>{var nt;const m=l.value,w=I.value;if(!m||!w)return;const O=getComputedStyle(m),z=parseFloat(O.paddingLeft)||12,ae=m.value.substring(0,m.selectionStart),ye=ae.slice(ae.lastIndexOf(`
`)+1),$e=z+vi(no(ye,((nt=a.config)==null?void 0:nt.tabSize)||4),O.font),Ne=w.clientWidth,Ve=Math.max(0,w.scrollWidth-Ne);let Qe=w.scrollLeft;$e-Qe>Ne-nu&&(Qe=$e-Ne+nu),$e-Qe<z&&(Qe=$e-z),Qe=Math.max(0,Math.min(Qe,Ve)),Math.abs(Qe-w.scrollLeft)>.5&&(w.scrollLeft=Qe)},yi=()=>{var Lt;const m=l.value;if(!m)return;const w=getComputedStyle(m),O=parseFloat(w.lineHeight)||(((Lt=a.config)==null?void 0:Lt.fontSize)||15)*1.5,z=parseFloat(w.paddingTop)||12,ae=m.selectionDirection==="backward"?m.selectionStart:m.selectionEnd,ye=m.value.substring(0,ae);let $e=1;for(let Ft=0;Ft<ye.length;Ft+=1)ye.charCodeAt(Ft)===10&&($e+=1);const Ne=z+($e-1)*O,Ve=Ne+O,Qe=m.scrollTop,nt=Qe+m.clientHeight;let ft=Qe;if(Ne<Qe?ft=Ne:Ve>nt&&(ft=Ve-m.clientHeight),Math.abs(ft-Qe)<=.5)return;const Tt=Math.max(0,m.scrollHeight-m.clientHeight);m.scrollTop=Math.max(0,Math.min(ft,Tt)),x()},io=()=>{const m=l.value;!m||document.activeElement!==m||(Fn(),yi())},Bo=()=>{kn(),qn.value&&l.value&&(Mt.value=bi(l.value.selectionStart)),he(),ce()},bi=m=>{var Js;const w=l.value,O=b.value;if(!w||!O)return{left:12,top:12};const ye=w.value.slice(0,m).split(`
`),$e=ye.length-1,Ne=ye[$e].length,Ve=getComputedStyle(w),nt=(parseFloat(Ve.fontSize)||15)*1.5,ft=Ve.font,Tt=parseFloat(Ve.paddingTop)||12,Ft=(parseFloat(Ve.paddingLeft)||12)+vi(ye[$e].slice(0,Ne),ft)-(((Js=I.value)==null?void 0:Js.scrollLeft)||0),dn=Tt+$e*nt-w.scrollTop,tn=O.clientHeight,us=O.clientWidth,An=300,Yn=Math.min(Math.max(Vn.value.length,1),8)*30+10;let As=dn+nt+4;return As+Yn>tn-8&&(As=Math.max(4,dn-Yn-4)),{left:Math.max(4,Math.min(Ft,us-An-4)),top:As}},oo=(m=!1)=>{const w=l.value;if(!w||!S.value)return;const O=w.selectionStart,{word:z,start:ae,end:ye}=Qa(w.value,O);if(!m&&!z){fn();return}if(!m&&Xc(w.value,O,Sn())){fn();return}const $e=_g(a.workspaceFiles),Ne=wg(w.value,O,$e);if(Ne.length===0){fn();return}Vn.value=Ne,$n.value=0,qn.value=!0,wn.value={start:ae,end:ye},ot(()=>{Mt.value=bi(O),Ut()})},Bs=()=>{const m=l.value,w=Vn.value[$n.value],O=gi();if(fn(),!m||!w||!S.value||!O)return;const{start:z,end:ae}=wn.value,ye=m.value.slice(0,z)+w.insertText+m.value.slice(ae);m.focus(),fe(S.value.id,ye,z+(w.caretOffset??w.insertText.length))},xn=C({visible:!1,syntax:"",description:"",x:0,y:0});let as=0;const kn=()=>{xn.value.visible&&(xn.value.visible=!1)},_i=m=>{cancelAnimationFrame(as),as=requestAnimationFrame(()=>rr(m))},rr=m=>{var Js;const w=l.value,O=b.value;if(!w||!O||!S.value){kn();return}if(qn.value){kn();return}const z=getComputedStyle(w),ye=(parseFloat(z.fontSize)||15)*1.5,$e=parseFloat(z.paddingTop)||12,Ne=parseFloat(z.paddingLeft)||12,Ve=O.getBoundingClientRect(),Qe=m.clientY-Ve.top-$e+w.scrollTop,nt=m.clientX-Ve.left-Ne+(((Js=I.value)==null?void 0:Js.scrollLeft)||0),ft=Math.floor(Qe/ye),Tt=w.value.split(`
`);if(ft<0||ft>=Tt.length){kn();return}const Lt=Tt[ft];if(!Lt){kn();return}Jt||(Jt=document.createElement("canvas"));const Ft=Jt.getContext("2d");if(!Ft){kn();return}Ft.font=z.font;const dn=Ft.measureText(" ").width*(a.config.tabSize||4);let tn=0,us=0;for(let nn=0;nn<Lt.length;nn++){const la=Lt[nn]==="	"?dn:Ft.measureText(Lt[nn]).width;if(nt<us+la/2){tn=nn;break}us+=la,tn=nn+1}if(tn>=Lt.length){kn();return}const An=Ps.value.find(nn=>nn.line===ft+1&&tn+1>=nn.col&&(nn.endLine>nn.line||tn+1<=nn.endCol));if(An){const nn=An.severity==="error"?s("diagnosticsErrorLabel"):s("diagnosticsWarningLabel");xn.value={visible:!0,syntax:An.code?`${nn} · ${An.code}`:nn,description:An.message,x:m.clientX,y:m.clientY};return}const{word:Yn}=Qa(Lt,tn),As=Yn?qd(Yn):null;if(!As){kn();return}const wo=As.split(`
`);xn.value={visible:!0,syntax:wo[0],description:wo.slice(1).join(`
`),x:m.clientX,y:m.clientY}},lr=new Set(["(","[","{",'"',"'","`"]),cr=new Set([")","]","}"]),Uo={"(":")","[":"]","{":"}",'"':'"',"'":"'","`":"`"},Us={")":"(","]":"[","}":"{"},wi=m=>{fn();const w=l.value;if(!w||!S.value)return;const O=w.value,z=w.selectionStart,ae=w.selectionEnd;if(z!==ae){const Ne=Uo[m]??m,Ve=O.slice(z,ae),Qe=O.slice(0,z)+m+Ve+Ne+O.slice(ae);w.focus(),fe(S.value.id,Qe,ae+m.length+Ne.length);return}if(Us[m]&&O[z]===m){w.setSelectionRange(z+1,z+1),D();return}if((m==='"'||m==="'"||m==="`")&&O[z]===m){w.setSelectionRange(z+1,z+1),D();return}const ye=Uo[m]??m,$e=O.slice(0,z)+m+ye+O.slice(ae);w.focus(),fe(S.value.id,$e,z+1)},xi=new Set(["=","+","-","*","/","%","<",">","!","&","|","^",",",":"]),jo=new Set(["=","+","-","*","/","%","<",">","!","&","|","^"]),ao=(m,w,O)=>{const z=l.value;if(!z||!S.value)return!1;const ae=m.key,ye=w[O-1]||"",$e=w[O]||"";let Ne="",Ve="";if(ae===",")$e&&!/[\s)\]}]/.test($e)&&(Ve=" ");else if(ae===":")$e&&!/[\s)\]}#]/.test($e)&&(Ve=" ");else{const ft=!ye||ye===`
`||ye===" "||ye==="	"||ye==="("||ye==="["||ye==="{"||ye===","||ye===":"||jo.has(ye),Tt=!$e||$e===`
`||$e===" "||$e==="	"||$e===")"||$e==="]"||$e==="}"||$e===","||$e===";";ft||(Ne=" "),Tt||(Ve=" ")}if(!Ne&&!Ve)return!1;m.preventDefault();const Qe=Ne+ae+Ve,nt=w.slice(0,O)+Qe+w.slice(O);return z.focus(),fe(S.value.id,nt,O+Ne.length+1),!0},ur=m=>{switch(m){case"keyword":return s("kindKeyword");case"builtin":return s("kindBuiltin");case"module":return s("kindModule");case"snippet":return s("kindSnippet");default:return s("kindIdentifier")}};Fe(()=>a.activeTabId,fn);const Ho=async()=>{var w;if(!S.value||M.value)return;c("add-console-output",{id:Ze(),type:"system",text:i("infoExtractingFile",{name:`${S.value.name}...`}),timestamp:new Date().toLocaleTimeString()});const m=S.value.content;await xt.runCode(m,a.workspaceFiles,O=>{c("add-console-output",O)},(w=a.config)==null?void 0:w.demoMode)},dr=async()=>{await xt.stop()},hn=C({});let ki=null;const pr=L(()=>{if(!a.activeTabId)return!1;const m=hn.value[a.activeTabId];return!!m&&m.index>0}),Ss=L(()=>{if(!a.activeTabId)return!1;const m=hn.value[a.activeTabId];return!!m&&m.index<m.stack.length-1}),ro=()=>{var w;if(!S.value)return;Es();const m=hn.value[S.value.id];m&&m.index>0&&(m.index--,(w=l.value)==null||w.focus(),fe(S.value.id,m.stack[m.index],Oe(S.value.content,m.stack[m.index])))},Tn=()=>{var w;if(!S.value)return;Es();const m=hn.value[S.value.id];m&&m.index<m.stack.length-1&&(m.index++,(w=l.value)==null||w.focus(),fe(S.value.id,m.stack[m.index],Oe(S.value.content,m.stack[m.index])))},Es=()=>{var ae;clearTimeout(ki),ki=null;const m=a.activeTabId,w=(ae=S.value)==null?void 0:ae.content;if(!m||w===void 0)return;const O=hn.value[m];if(!O){hn.value[m]={stack:[w],index:0};return}if(w===O.stack[O.index])return;const z=O.stack.slice(0,O.index+1);z.push(w),z.length>50&&z.shift(),hn.value[m]={stack:z,index:z.length-1}};Fe(()=>{var m;return[a.activeTabId,(m=S.value)==null?void 0:m.content]},([m,w])=>{if(!m||w===void 0)return;const O=m,z=w;if(!hn.value[O]){hn.value[O]={stack:[z],index:0};return}z!==hn.value[O].stack[hn.value[O].index]&&(clearTimeout(ki),ki=setTimeout(Es,250))},{immediate:!0});const mr=m=>{if(a.config.enableWheelZoom!==!1&&(m.ctrlKey||m.metaKey)){m.preventDefault();const w=a.config.fontSize||15;m.deltaY<0?a.config.fontSize=Math.min(24,w+1):m.deltaY>0&&(a.config.fontSize=Math.max(12,w-1))}},Kn=C(!1),Ti=C(!1),Vt=C(""),js=C(""),Zt=C(null),Xt=C(0),en=L(()=>{if(!Vt.value||!S.value)return[];const m=S.value.content,w=Vt.value.toLowerCase(),O=[];let z=0;for(;(z=m.toLowerCase().indexOf(w,z))!==-1;)O.push(z),z+=Math.max(1,w.length);return O}),lo=L(()=>en.value.length===0?0:Xt.value+1),Si=L(()=>{if(!Kn.value||!Vt.value||en.value.length===0)return null;const m=en.value[Xt.value];return m===void 0||!S.value?null:S.value.content.substring(0,m).split(`
`).length});Fe([Vt,()=>{var m;return(m=S.value)==null?void 0:m.id}],()=>{Xt.value=0,en.value.length>0&&Hs(0,!1)});const Hs=(m,w=!1)=>{if(!l.value||en.value.length===0)return;const O=en.value.length,z=(m%O+O)%O;Xt.value=z;const ae=en.value[z],ye=Vt.value.length;w&&l.value.focus(),l.value.setSelectionRange(ae,ae+ye),D();const Ne=l.value.value.substring(0,ae).split(`
`).length,Qe=(a.config.fontSize||15)*1.5,nt=Math.max(0,(Ne-4)*Qe);l.value.scrollTop=nt,x()},Gs=m=>{const w=m.target;tr(w)&&pi(w)},co=()=>{Kn.value=!0,Ti.value=!1,ot(()=>{Zt.value&&pi(Zt.value),en.value.length>0&&Hs(Xt.value)})},Ei=()=>{Kn.value=!0,Ti.value=!0,ot(()=>{Zt.value&&pi(Zt.value),en.value.length>0&&Hs(Xt.value)})},Ii=()=>{Kn.value=!1,Ti.value=!1},fr=async()=>{if(!l.value||!S.value)return;const m=l.value,w=m.selectionStart,O=m.selectionEnd,z=m.value.substring(w,O),ae=await Ki(z||m.value);c("show-toast",s(ae?z?"toastCopiedSelection":"toastCopiedAll":"toastCopyFailed"))},Go=async()=>{if(!l.value)return!1;const m=l.value,w=m.selectionStart,O=m.selectionEnd;return w===O?!1:Ki(m.value.substring(w,O))},Pi=async()=>{if(!l.value||!S.value)return;const m=l.value,w=m.selectionStart,O=m.selectionEnd;if(w!==O){const z=m.value;if(!await Ki(z.substring(w,O))){c("show-toast",s("toastCopyFailed"));return}const ye=z.substring(0,w)+z.substring(O);fe(S.value.id,ye,w)}else c("show-toast",s("toastSelectToCut"))},hr=async()=>{if(!l.value||!S.value)return;const m=l.value,w=await fh();if(w!==null){if(w.length===0)return;const O=m.selectionStart,z=m.selectionEnd,ae=m.value,ye=ae.substring(0,O)+w+ae.substring(z);fe(S.value.id,ye,O+w.length);return}try{m.focus(),document.execCommand("paste")||c("show-toast",s("toastClipboardUnavailable"))}catch{c("show-toast",s("toastClipboardUnavailable"))}},Vs=()=>{en.value.length!==0&&Hs(Xt.value+1)},uo=()=>{en.value.length!==0&&Hs(Xt.value-1)},Vo=()=>{if(!l.value||!S.value||!Vt.value)return;const m=l.value,w=m.selectionStart,O=m.selectionEnd;if(m.value.substring(w,O).toLowerCase()===Vt.value.toLowerCase()){const ae=m.value.substring(0,w)+js.value+m.value.substring(O);fe(S.value.id,ae,w+js.value.length),Vs()}else Vs()},Ci=()=>{if(!S.value||!Vt.value)return;const m=new RegExp(Vt.value.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),"gi"),w=S.value.content,O=w.replace(m,js.value),z=l.value;fe(S.value.id,O,z?oe(w,O,z.selectionStart):0)},gr=[".py",".txt",".md",".json",".js",".ts"],$i=L(()=>{const m={count:0,first:null};if(!Vt.value||!Kn.value||!S.value)return m;const w=Vt.value.toLowerCase(),O=S.value.path;let z=0,ae=null;const ye=$e=>{for(const Ne of $e){if(Ne.isFolder){Ne.children&&ye(Ne.children);continue}if(Ne.path===O)continue;const Ve=Ne.name.toLowerCase();if(!gr.some(nt=>Ve.endsWith(nt)))continue;(Ne.content||"").split(`
`).forEach((nt,ft)=>{nt.toLowerCase().includes(w)&&(z++,ae||(ae={file:Ne,line:ft+1}))})}};return ye(a.workspaceFiles),{count:z,first:ae}}),vr=()=>{const{first:m}=$i.value;m&&c("jump-to-file",{file:m.file,line:m.line})},po=m=>{const w=l.value;w&&ot(()=>{var $e;const O=w.value.split(`
`),z=Math.max(1,Math.min(m,O.length));let ae=0;for(let Ne=0;Ne<z-1;Ne++)ae+=((($e=O[Ne])==null?void 0:$e.length)??0)+1;w.focus(),w.setSelectionRange(ae,ae);const ye=a.config.fontSize||15;w.scrollTop=Math.max(0,(z-4)*ye*1.5),D(),x()})},Sn=()=>a.config.tabSize||4,Is=()=>{if(!S.value)return;if(!S.value.name.endsWith(".py")){c("show-toast",s("formatDocPythonOnly"));return}const m=S.value.content,w=Dg(Lg(m),Sn());if(w!==m){const O=l.value;fe(S.value.id,w,O?oe(m,w,O.selectionStart):0)}c("show-toast",s("formattedDoc"))},Ps=L(()=>{var w;const m=a.activeTabId;return m?((w=an.byTab[m])==null?void 0:w.list)??[]:[]}),qi=L(()=>a.config.diagnosticsEnabled!==!1),Ko=L(()=>a.config.diagnosticsLevel==="full"?"full":"syntax");let jt=null;const Ks=new Map,Rn=new Map,mo=new Map,Qs=async m=>{if(!m.id)return;if(!m.name.endsWith(".py")||!qi.value){Ks.delete(m.id),Ms(m.id);return}if(Ks.get(m.id)===m.content||Rn.get(m.id)===m.content)return;const w=(mo.get(m.id)??0)+1;mo.set(m.id,w),Rn.set(m.id,m.content);const O=await xt.analyze(m.content,Ko.value);Rn.get(m.id)===m.content&&Rn.delete(m.id),mo.get(m.id)===w&&O&&(Ks.set(m.id,m.content),Mm(m.id,m.name,O,m.path))},Qo=()=>{for(const m of a.tabs)Qs(m)},fo=()=>{jt!==null&&(clearTimeout(jt),jt=null);const m=S.value;if(m){if(!m.name.endsWith(".py")||!qi.value){Ms(m.id);return}jt=setTimeout(()=>{jt=null,Qs(m)},480)}},ho=(m,w)=>{ot(()=>{var z;vt(m,w),(z=l.value)==null||z.focus();const O=S.value;O&&c("cursor-change",{path:O.path,line:m,col:w})})},Ys=L(()=>{const m=new Map;for(const w of Ps.value)w.severity==="error"?m.set(w.line,"error"):m.has(w.line)||m.set(w.line,w.severity);return m}),Yo=m=>Ps.value.filter(O=>O.line===m).map(O=>O.code?`[${O.code}] ${O.message}`:O.message).join(`
`),Jo=L(()=>{var ye;const m=((ye=S.value)==null?void 0:ye.content)||"",w=new Uint8Array(m.length);if(!Ps.value.length||!m)return w;const O=[0];for(let $e=0;$e<m.length;$e+=1)m[$e]===`
`&&O.push($e+1);const z=($e,Ne)=>{const Ve=O[Math.min(Math.max($e-1,0),O.length-1)]??m.length;return Math.min(m.length,Ve+Math.max(0,Ne-1))},ae=$e=>{const Ne=O[$e];if(Ne===void 0)return m.length;let Ve=Ne-1;return Ve>0&&m[Ve-1]==="\r"&&(Ve-=1),Math.max(0,Ve)};for(const $e of Ps.value){const Ne=$e.severity==="error"?2:1,Ve=z($e.line,$e.col);if($e.endLine<=$e.line){const nt=Math.min(Math.max(Ve+1,z($e.line,$e.endCol)),ae($e.line));w.fill(Ne,Ve,nt);continue}w.fill(Ne,Ve,ae($e.line));const Qe=Math.min($e.endLine,$e.line+2);for(let nt=$e.line+1;nt<=Qe;nt+=1){const ft=z(nt,1),Tt=nt===$e.endLine?Math.min(z(nt,$e.endCol),ae(nt)):ae(nt);Tt>ft&&w.fill(Ne,ft,Tt)}}return w});Fe(()=>a.tabs.map(m=>m.id).join("|"),()=>Qo(),{immediate:!0}),Fe(()=>a.activeTabId,()=>{const m=S.value;m&&Qs(m)},{immediate:!0}),Fe(()=>{var m;return(m=S.value)==null?void 0:m.content},()=>fo()),Fe([qi,Ko],()=>{if(Ks.clear(),Rn.clear(),!qi.value){for(const m of a.tabs)Ms(m.id);return}Qo()});const Wn=C(null),Qn=L(()=>{var O;const m=((O=S.value)==null?void 0:O.content)||"",w=[0];for(let z=0;z<m.length;z+=1)m[z]===`
`&&w.push(z+1);return{code:m,marks:Jo.value,starts:w}}),rs=L(()=>{const{code:m,marks:w,starts:O}=Qn.value;if(!m)return"";const{start:z,end:ae}=N.value,ye=O[z]??m.length,$e=Math.min(m.length,O[ae]??m.length);let Ne="";for(let Ve=ye;Ve<$e;Ve+=1){let Qe=m[Ve];Qe==="&"?Qe="&amp;":Qe==="<"?Qe="&lt;":Qe===">"&&(Qe="&gt;"),w[Ve]===2?Ne+=`<span class="diag-mark diag-error">${Qe}</span>`:w[Ve]===1?Ne+=`<span class="diag-mark diag-warning">${Qe}</span>`:Ne+=Qe}return Ne}),Xo=L(()=>{const m=N.value,w=` style="height:${Math.max(1,m.end-m.start)*Ye.value}px"`,O=m.topPad>0?`<div class="hl-spacer" style="height:${m.topPad}px"></div>`:"",z=m.bottomPad>0?`<div class="hl-spacer" style="height:${m.bottomPad}px"></div>`:"";return`${O}<div class="hl-block"${w}>${rs.value}</div>${z}`}),yr=(m,w)=>{var O;switch(m){case"find":co();break;case"replace":Ei();break;case"copy":fr();break;case"cut":Pi();break;case"paste":hr();break;case"copySelection":Go().then(z=>c("copy-result",z));break;case"focus":(O=l.value)==null||O.focus();break;case"reveal":typeof w=="number"&&po(w);break;case"pluginInsertText":case"pluginReplaceSelection":{if(typeof w!="string"||!S.value)break;const z=l.value,ae=S.value.content,ye=z?z.selectionStart:ae.length,$e=z?z.selectionEnd:ae.length,Ne=ae.slice(0,ye)+w+ae.slice($e);fe(S.value.id,Ne,ye+w.length);break}}};let Zo=((ra=a.command)==null?void 0:ra.seq)??0;Fe(()=>{var m;return(m=a.command)==null?void 0:m.seq},m=>{!m||m===Zo||!a.command||(Zo=m,a.commandActive!==!1&&yr(a.command.cmd,a.command.arg))}),Fe([pr,Ss],([m,w])=>c("undo-state",{canUndo:m,canRedo:w}),{immediate:!0}),t({runCode:Ho,stopCode:dr,undo:ro,redo:Tn,formatDocument:Is,jumpTo:ho});const Cs=C(null),ea=C(!1),go=C(!1),vo=C(!1),$s=()=>{const m=Cs.value;m&&(vo.value=m.scrollWidth>m.clientWidth+1,ea.value=m.scrollLeft>1,go.value=m.scrollLeft<m.scrollWidth-m.clientWidth-1)},ta=m=>{var w;(w=Cs.value)==null||w.scrollBy({left:m*240,behavior:"smooth"})},br=m=>{if(m.ctrlKey||m.metaKey)return;const w=Cs.value;if(!w)return;const O=Math.abs(m.deltaY)>=Math.abs(m.deltaX)?m.deltaY:m.deltaX;if(!O)return;m.preventDefault();const z=m.deltaMode===1?16:m.deltaMode===2?w.clientWidth:1;w.scrollLeft+=O*z,$s()},_r=(m,w)=>{m.target===m.currentTarget&&(m.key!=="Enter"&&m.key!==" "||(m.preventDefault(),c("select-tab",w)))};let En=null;const ls=C(!1),wr=(m,w)=>{for(const Ve of document.querySelectorAll(".editor-tabs-wrap")){const Qe=Ve.getBoundingClientRect();if(m<Qe.left||m>Qe.right||w<Qe.top||w>Qe.bottom)continue;const nt=Ve.querySelector(".editor-tabs-bar"),ft=(nt==null?void 0:nt.dataset.groupId)||"";if(!nt||!ft)continue;const Tt=nt.getBoundingClientRect(),Lt=[...nt.querySelectorAll(".editor-tab-item")];let Ft=Lt.length;for(let dn=0;dn<Lt.length;dn++){const tn=Lt[dn].getBoundingClientRect();if(m<tn.left+tn.width/2){Ft=dn;break}}return m<Tt.left-8&&(Ft=0),{kind:"tab",groupId:ft,index:Ft}}if(a.tabDropSplit===!1)return null;const O=document.elementFromPoint(m,w),z=O==null?void 0:O.closest("[data-editor-group-id]"),ae=(z==null?void 0:z.dataset.editorGroupId)||"";if(!z||!ae)return null;if(ae===a.groupId&&a.tabs.length<=1)return{kind:"group",groupId:ae,edge:"center"};const ye=z.getBoundingClientRect(),$e=(m-ye.left)/Math.max(1,ye.width),Ne=(w-ye.top)/Math.max(1,ye.height);return $e<ga?{kind:"group",groupId:ae,edge:"left"}:$e>1-ga?{kind:"group",groupId:ae,edge:"right"}:Ne<ga?{kind:"group",groupId:ae,edge:"top"}:Ne>1-ga?{kind:"group",groupId:ae,edge:"bottom"}:{kind:"group",groupId:ae,edge:"center"}},yo=()=>{window.removeEventListener("pointermove",bo),window.removeEventListener("pointerup",qs),window.removeEventListener("pointercancel",qs)},na=m=>{const w=En,O=wt.target,z=wt.fromGroupId;En=null,yo(),document.body.classList.remove("is-tab-dragging");const ae=!!(w!=null&&w.dragging);Fm(),!(!ae||m||!w||!O)&&(ls.value=!0,setTimeout(()=>{ls.value=!1},0),c("tab-drop",{tabId:w.tabId,fromGroupId:z,target:O}))},bo=m=>{if(!En)return;const w=m.clientX-En.startX,O=m.clientY-En.startY;if(!En.dragging){if(Math.hypot(w,O)<En.threshold)return;En.dragging=!0,wt.active=!0,wt.tabId=En.tabId,wt.fromGroupId=a.groupId,wt.label=En.label,document.body.classList.add("is-tab-dragging")}wt.x=m.clientX,wt.y=m.clientY,wt.target=wr(m.clientX,m.clientY),m.preventDefault()},qs=()=>na(!1),sa=(m,w)=>{m.button===0&&(m.target.closest(".tab-close-btn")||(c("select-tab",w.id),a.tabDragEnabled!==!1&&(En={tabId:w.id,label:w.name,startX:m.clientX,startY:m.clientY,dragging:!1,threshold:m.pointerType==="mouse"?5:12},window.addEventListener("pointermove",bo),window.addEventListener("pointerup",qs),window.addEventListener("pointercancel",qs))))},xr=m=>{ls.value||c("select-tab",m)},ia=m=>{var w;return wt.active&&((w=wt.target)==null?void 0:w.kind)==="tab"&&wt.target.groupId===a.groupId&&wt.target.index===m},Ri=L(()=>{var m;return wt.active&&((m=wt.target)==null?void 0:m.kind)==="group"&&wt.target.groupId===a.groupId?wt.target.edge:null}),oa=L(()=>{switch(Ri.value){case"left":return{left:"0%",top:"0%",width:"50%",height:"100%"};case"right":return{left:"50%",top:"0%",width:"50%",height:"100%"};case"top":return{left:"0%",top:"0%",width:"100%",height:"50%"};case"bottom":return{left:"0%",top:"50%",width:"100%",height:"50%"};case"center":return{left:"0%",top:"0%",width:"100%",height:"100%"};default:return null}});Fe(()=>[a.tabs.length,a.activeTabId],()=>{ot($s)},{deep:!0}),Fe(()=>a.tabs.map(m=>`${m.id}:${m.name}`).join("|"),()=>ot($s));let Rs=null,Bn=null;const _o=m=>{m.key==="Alt"&&(W.value=!0)},aa=m=>{m.key==="Alt"&&(W.value=!1)},cs=()=>{W.value=!1};return Kt(()=>{$s(),window.addEventListener("keydown",_o),window.addEventListener("keyup",aa),window.addEventListener("blur",cs);const m=Cs.value;m&&(Rs=new ResizeObserver($s),Rs.observe(m)),document.addEventListener("selectionchange",io),ot(()=>{so(),he(),R(),l.value&&!Bn&&(Bn=new ResizeObserver(()=>{so(),he(),R()}),Bn.observe(l.value),b.value&&Bn.observe(b.value))})}),Ht(()=>{jt!==null&&(clearTimeout(jt),jt=null);for(const m of a.tabs)Ms(m.id);window.removeEventListener("keydown",_o),window.removeEventListener("keyup",aa),window.removeEventListener("blur",cs),document.removeEventListener("selectionchange",io),Rs==null||Rs.disconnect(),Rs=null,Bn==null||Bn.disconnect(),Bn=null,clearTimeout(et),H(),yo(),document.body.classList.remove("is-tab-dragging")}),(m,w)=>{var O;return f(),g("div",{class:"code-editor-container","data-editor-group-id":e.groupId},[e.tabs.length>0?(f(),g("div",{key:0,class:"editor-tabs-wrap",onContextmenu:w[3]||(w[3]=lt(z=>c("contextmenu-tabbar",{event:z,groupId:e.groupId}),["prevent","stop"])),onWheel:br},[vo.value?(f(),g("m3e-icon-button",{key:0,class:"tabs-scroll-btn",variant:"standard",width:"narrow",size:"extra-small",disabled:!ea.value,title:r(s)("tabScrollLeft"),onClick:w[0]||(w[0]=z=>ta(-1))},[...w[11]||(w[11]=[o("span",{class:"material-symbols-rounded"},"keyboard_double_arrow_left",-1)])],8,tv)):U("",!0),o("div",{ref_key:"tabsBarRef",ref:Cs,class:"editor-tabs-bar","data-group-id":e.groupId,onScroll:$s},[(f(!0),g(Ee,null,Ue(e.tabs,(z,ae)=>(f(),g(Ee,{key:z.id},[ia(ae)?(f(),g("span",sv)):U("",!0),o("div",{class:Be(["editor-tab-item",{"is-active":z.id===e.activeTabId,"is-dragging":r(wt).active&&r(wt).tabId===z.id}]),role:"button",tabindex:"0",onClick:ye=>xr(z.id),onPointerdown:ye=>sa(ye,z),onContextmenu:lt(ye=>c("contextmenu-tab",{event:ye,tabId:z.id,groupId:e.groupId}),["prevent","stop"]),onKeydown:ye=>_r(ye,z.id)},[o("span",ov,p(re(z.name)),1),o("span",av,p(z.name),1),o("span",rv,[z.isDirty?(f(),g("span",{key:0,class:"dirty-dot",title:r(s)("tabUnsavedTitle")},null,8,lv)):U("",!0),o("m3e-icon-button",{class:"tab-close-btn",variant:"standard",width:"narrow",size:"extra-small",title:r(s)("tabCloseTitle"),onClick:lt(ye=>c("close-tab",z.id),["stop"])},[...w[12]||(w[12]=[o("span",{class:"material-symbols-rounded"},"close",-1)])],8,cv)])],42,iv)],64))),128)),ia(e.tabs.length)?(f(),g("span",uv)):U("",!0)],40,nv),vo.value?(f(),g("m3e-icon-button",{key:1,class:"tabs-scroll-btn",variant:"standard",width:"narrow",size:"extra-small",disabled:!go.value,title:r(s)("tabScrollRight"),onClick:w[1]||(w[1]=z=>ta(1))},[...w[13]||(w[13]=[o("span",{class:"material-symbols-rounded"},"keyboard_double_arrow_right",-1)])],8,dv)):U("",!0),P.value?(f(),g("m3e-icon-button",{key:2,class:Be(["group-split-btn",{"is-unfocused":!e.focused}]),variant:"standard",width:"narrow",size:"extra-small",title:ne.value.title,onClick:w[2]||(w[2]=z=>c("split-group",ne.value.orientation,ne.value.position))},[(f(),g("span",{key:ne.value.icon,class:"material-symbols-rounded split-icon"},p(ne.value.icon),1))],10,pv)):U("",!0)],32)):U("",!0),je(ss,{name:"drop-preview"},{default:Xe(()=>[Ri.value?(f(),g("div",{key:0,class:Be(["tab-drop-edge",`edge-${Ri.value}`]),style:$t(oa.value),"aria-hidden":"true"},null,6)):U("",!0)]),_:1}),(f(),at(Ws,{to:"body"},[r(wt).active&&r(wt).fromGroupId===e.groupId?(f(),g("div",{key:0,class:"tab-drag-ghost",style:$t({left:`${r(wt).x+14}px`,top:`${r(wt).y+14}px`})},p(r(wt).label),5)):U("",!0)])),S.value?(f(),g("div",fv,[o("div",{class:Be(["editor-focus-ring",{"is-visible":e.focused}]),"aria-hidden":"true"},null,2),S.value.readOnly?(f(),g("div",hv,[w[15]||(w[15]=o("span",{class:"material-symbols-rounded"},"lock",-1)),o("span",gv,p(At.value),1),_t.value?(f(),g("m3e-button",{key:0,variant:"text",size:"extra-small",onClick:Yt},p(r(s)("largeFileLoadRest")),1)):U("",!0)])):U("",!0),Kn.value?(f(),g("div",vv,[o("div",yv,[o("m3e-search-bar",bv,[w[16]||(w[16]=o("span",{slot:"leading",class:"material-symbols-rounded"},"search",-1)),Rt(o("input",{slot:"input",ref_key:"findInputRef",ref:Zt,"onUpdate:modelValue":w[5]||(w[5]=z=>Vt.value=z),placeholder:r(s)("findPlaceholder"),onKeydown:[Pn(lt(Vs,["prevent"]),["enter"]),Pn(Ii,["esc"])],onBlur:Gs},null,40,_v),[[bn,Vt.value]])]),Vt.value?(f(),g("m3e-badge",wv,p(en.value.length>0?lo.value+"/"+en.value.length:r(s)("noMatches")),1)):U("",!0),o("m3e-icon-button",{size:"extra-small",title:r(s)("findPrevTitle"),onClick:uo},[...w[17]||(w[17]=[o("span",{class:"material-symbols-rounded"},"keyboard_arrow_up",-1)])],8,xv),o("m3e-icon-button",{size:"extra-small",title:r(s)("findNextTitle"),onClick:Vs},[...w[18]||(w[18]=[o("span",{class:"material-symbols-rounded"},"keyboard_arrow_down",-1)])],8,kv),o("m3e-icon-button",{size:"extra-small",title:r(s)("closeTitle"),onClick:Ii},[...w[19]||(w[19]=[o("span",{class:"material-symbols-rounded"},"close",-1)])],8,Tv)]),Ti.value?(f(),g("div",Sv,[o("m3e-search-bar",Ev,[w[20]||(w[20]=o("span",{slot:"leading",class:"material-symbols-rounded"},"find_replace",-1)),Rt(o("input",{slot:"input","onUpdate:modelValue":w[6]||(w[6]=z=>js.value=z),placeholder:r(s)("replacePlaceholder"),onKeydown:[Pn(lt(Vo,["prevent"]),["enter"]),Pn(Ii,["esc"])],onBlur:Gs},null,40,Iv),[[bn,js.value]])]),o("m3e-button",{class:"replace-btn",variant:"tonal",size:"extra-small",disabled:M.value,title:`${r(s)("runCode")} (Ctrl+Enter)`,onClick:Vo},[o("span",Cv,p(M.value?"sync":"check"),1),Se(" "+p(r(s)("replaceBtn")),1)],8,Pv),o("m3e-button",{class:"replace-btn",variant:"text",size:"extra-small",disabled:M.value,title:`${r(s)("runCode")} (Ctrl+Enter)`,onClick:Ci},[o("span",qv,p(M.value?"sync":"done_all"),1),Se(" "+p(r(s)("replaceAllBtn")),1)],8,$v)])):U("",!0),Vt.value&&$i.value.count>0?(f(),g("div",Rv,[o("span",Av,p(r(i)("otherFilesMatches",{count:$i.value.count})),1),o("m3e-button",{size:"extra-small",variant:"text",disabled:!$i.value.first,onClick:vr},[w[21]||(w[21]=o("span",{slot:"icon",class:"material-symbols-rounded"},"arrow_forward",-1)),Se(" "+p(r(s)("jump")),1)],8,Lv)])):U("",!0)])):U("",!0),o("div",{class:Be(["editor-workspace-body",`theme-${e.codeTheme||e.config.codeTheme||"github-dark"}`]),onContextmenu:w[10]||(w[10]=lt(z=>c("contextmenu-editor",z),["prevent"]))},[o("div",{ref_key:"lineNumbersRef",ref:u,class:Be(["line-numbers-column",`theme-${e.codeTheme||e.config.codeTheme||"github-dark"}`]),style:$t({fontSize:`${e.config.fontSize||15}px`,width:ze.value})},[N.value.topPad?(f(),g("div",{key:0,class:"ln-spacer",style:$t({height:`${N.value.topPad}px`}),"aria-hidden":"true"},null,4)):U("",!0),(f(!0),g(Ee,null,Ue(ke.value,z=>(f(),g("div",{key:z,class:Be(["line-num",{"active-line-num":z===j.value,"matched-line-num":q.value.has(z)&&z!==Si.value,"current-matched-line-num":z===Si.value,"line-has-error":Ys.value.get(z)==="error","line-has-warning":Ys.value.get(z)==="warning"}]),title:Yo(z)||void 0,onMousedown:ae=>Q(ae,z)},p(z),43,zv))),128)),N.value.bottomPad?(f(),g("div",{key:1,class:"ln-spacer",style:$t({height:`${N.value.bottomPad}px`}),"aria-hidden":"true"},null,4)):U("",!0)],6),o("div",{ref_key:"codeAreaRef",ref:b,class:"code-area-wrapper"},[o("div",{ref_key:"codeScrollRef",ref:I,class:"code-scroll-view",onScroll:Bo},[o("div",{class:"code-scroll-content",style:$t(y.value)},[o("pre",{ref_key:"codeHighlightRef",ref:v,class:"code-highlight-overlay","aria-hidden":"true",style:$t({fontSize:`${e.config.fontSize||15}px`,tabSize:e.config.tabSize||4})},[o("code",{class:"hljs",style:$t(ve.value),innerHTML:J.value},null,12,Ov)],4),o("pre",{ref_key:"warningRef",ref:Wn,class:"warning-overlay","aria-hidden":"true",style:$t({fontSize:`${e.config.fontSize||15}px`,tabSize:e.config.tabSize||4})},[o("code",{style:$t(ve.value),innerHTML:Xo.value},null,12,Dv)],4),o("textarea",{ref_key:"textareaRef",ref:l,value:S.value.content,wrap:"off",class:"code-textarea",readonly:!!S.value.readOnly,style:$t({fontSize:`${e.config.fontSize||15}px`,tabSize:e.config.tabSize||4}),spellcheck:"false",autocomplete:"off",autocorrect:"off",autocapitalize:"off",onInput:Gn,onKeydown:Gt,onScroll:x,onWheel:mr,onClick:D,onKeyup:D,onBlur:fn,onMousemove:_i,onMouseleave:kn},null,44,Mv)],4)],544),je(zd,{visible:xn.value.visible,syntax:xn.value.syntax,description:xn.value.description,x:xn.value.x,y:xn.value.y,"font-size":((O=e.config)==null?void 0:O.fontSize)||15},null,8,["visible","syntax","description","x","y","font-size"]),qn.value&&Vn.value.length>0?(f(),g("div",{key:0,class:"completion-popup",style:$t({left:`${Mt.value.left}px`,top:`${Mt.value.top}px`}),onMousedown:w[7]||(w[7]=lt(()=>{},["prevent"]))},[o("div",{ref_key:"completionListRef",ref:eo,class:"completion-list"},[(f(!0),g(Ee,null,Ue(Vn.value,(z,ae)=>(f(),g("div",{key:z.label+ae,class:Be(["completion-item",{"is-active":ae===$n.value}]),ref_for:!0,ref:ye=>Nt(ye,ae),onMouseenter:ye=>$n.value=ae,onMousedown:lt(ye=>{$n.value=ae,Bs()},["prevent","stop"]),title:z.usage||z.detail},[o("span",Fv,p(ur(z.kind)),1),o("span",Wv,p(z.label),1),o("span",Bv,p(z.detail),1)],42,Nv))),128))],512),o("div",Uv,[w[22]||(w[22]=o("kbd",null,"Enter",-1)),o("span",null,p(r(s)("completionConfirm")),1),w[23]||(w[23]=o("span",{class:"footer-sep"},"·",-1)),w[24]||(w[24]=o("kbd",null,"Ctrl+Space",-1)),o("span",null,p(r(s)("completionInvoke")),1)])],36)):U("",!0),o("div",{ref_key:"vScrollbarRef",ref:K,class:"custom-scrollbar vertical",onPointerdown:w[8]||(w[8]=z=>F(z,"vertical"))},[o("div",{ref_key:"vScrollThumbRef",ref:we,class:"custom-scrollbar-thumb"},null,512)],544),o("div",{ref_key:"hScrollbarRef",ref:Ie,class:"custom-scrollbar horizontal",onPointerdown:w[9]||(w[9]=z=>F(z,"horizontal"))},[o("div",{ref_key:"hScrollThumbRef",ref:Je,class:"custom-scrollbar-thumb"},null,512)],544)],512)],34)])):(f(),g("div",{key:1,class:"empty-editor-view",onContextmenu:w[4]||(w[4]=lt(z=>c("contextmenu-editor",z),["prevent"]))},[o("div",mv,[w[14]||(w[14]=o("span",{class:"material-symbols-rounded empty-editor-icon"},"code",-1)),o("h2",null,p(r(s)("welcomeTitle")),1),o("p",null,p(r(s)("welcomeSubtitle")),1)])],32))],8,ev)}}}),Kv=pt(Vv,[["__scopeId","data-v-750ae7ae"]]),Qv={class:"editor-group-surface"},Yv={key:0,class:"detached-group-empty"},Jv={key:1,class:"detached-group-placeholder"},Xv=mt({__name:"EditorGroupPane",props:{group:{}},setup(e){const t=e,{t:n}=It(),s=Du("editorCtx"),i=C(null),a=C(null),c=C({horizontal:"after",vertical:"after"}),l=L(()=>t.group.tabIds.map(S=>s.openTabs.find(W=>W.id===S)).filter(Boolean)),u=L(()=>t.group.activeTabId),v=L(()=>s.focusedArea==="editor"&&s.activeGroupId===t.group.id),b=L(()=>{var S;return((S=s.groups[s.groups.length-1])==null?void 0:S.id)===t.group.id}),I=L(()=>s.detachedGroupIds.includes(t.group.id)),T=L(()=>!I.value||s.config.detachedKeepLayout?!1:s.groups.every(S=>S.id===t.group.id||s.detachedGroupIds.includes(S.id)));let y=null;const M=S=>{y&&y!==t.group.id&&(s.actions.unregisterEditor(y),y=null),S&&(s.actions.registerEditor(t.group.id,S),y=t.group.id)};Fe([i,()=>t.group.id],([S])=>M(S),{immediate:!0}),Ht(()=>s.actions.unregisterEditor(y||t.group.id));const j=()=>{v.value||s.actions.setActiveGroup(t.group.id)},te=()=>{const S=a.value;if(!S)return;let W="after",P="after",ne=!1,ie=!1,re=S.parentElement;for(;re&&!(ne&&ie);){if(re.classList.contains("editor-layout-split")){const ge=re.classList.contains("is-vertical"),qe=re.querySelector(":scope > .pane-end"),Le=!!qe&&qe.contains(S);ge&&!ie?(P=Le?"before":"after",ie=!0):!ge&&!ne&&(W=Le?"before":"after",ne=!0)}re=re.parentElement}c.value={horizontal:W,vertical:P}};return Kt(()=>ot(te)),Fe(()=>s.layout,()=>ot(te),{deep:!0}),(S,W)=>(f(),g("div",{ref_key:"wrapRef",ref:a,class:"editor-group-wrap",onPointerdownCapture:j,onFocusin:j},[o("m3e-content-pane",Qv,[T.value?(f(),g("div",Yv,[W[16]||(W[16]=o("span",{class:"material-symbols-rounded empty-group-icon"},"code",-1)),o("h2",null,p(r(n)("welcomeTitle")),1),o("p",null,p(r(n)("welcomeSubtitle")),1)])):I.value?(f(),g("div",Jv,[W[17]||(W[17]=o("span",{class:"material-symbols-rounded detached-group-icon"},"open_in_new",-1)),o("h2",null,p(r(n)("groupDetachedTitle")),1),o("p",null,p(r(n)("groupDetachedText")),1),o("m3e-button",{variant:"tonal",size:"small",onClick:W[0]||(W[0]=P=>r(s).actions.reattachGroup(e.group.id))},p(r(n)("reattachGroup")),1)])):(f(),at(Kv,{key:2,ref_key:"editorRef",ref:i,"group-id":e.group.id,tabs:l.value,"active-tab-id":u.value,focused:v.value,onFocusin:j,"show-split":b.value,"split-horizontal":c.value.horizontal,"split-vertical":c.value.vertical,config:r(s).config,"workspace-files":r(s).workspaceItems,"workspace-root":r(s).workspaceRoot,"code-theme":r(s).codeTheme,"initial-cursors":r(s).sessionCursors,command:r(s).editorCommand,"command-active":r(s).activeGroupId===e.group.id,onSelectTab:W[1]||(W[1]=P=>r(s).actions.selectTab(e.group.id,P)),onCloseTab:W[2]||(W[2]=P=>r(s).actions.closeTab(P,e.group.id)),onSplitGroup:W[3]||(W[3]=(P,ne)=>r(s).actions.splitGroupAt(e.group.id,P,ne)),onContextmenuTab:W[4]||(W[4]=P=>r(s).actions.contextmenuTab(P)),onContextmenuTabbar:W[5]||(W[5]=P=>r(s).actions.contextmenuTabBar(P)),onTabDrop:W[6]||(W[6]=P=>r(s).actions.dropTab(P)),onContentChange:W[7]||(W[7]=(P,ne)=>r(s).actions.contentChange(P,ne)),onSaveTab:W[8]||(W[8]=P=>r(s).actions.saveTab(P)),onCursorChange:W[9]||(W[9]=P=>r(s).actions.cursorChange(P)),onAddConsoleOutput:W[10]||(W[10]=P=>r(s).actions.addConsoleOutput(P)),onContextmenuEditor:W[11]||(W[11]=P=>r(s).actions.contextmenuEditor(P)),onJumpToFile:W[12]||(W[12]=P=>r(s).actions.jumpToFile(P)),onShowToast:W[13]||(W[13]=P=>r(s).actions.showToast(P)),onUndoState:W[14]||(W[14]=P=>r(s).actions.undoState(e.group.id,P)),onCopyResult:W[15]||(W[15]=P=>r(s).actions.copyResult(P))},null,8,["group-id","tabs","active-tab-id","focused","show-split","split-horizontal","split-vertical","config","workspace-files","workspace-root","code-theme","initial-cursors","command","command-active"]))])],544))}}),Zv=pt(Xv,[["__scopeId","data-v-e45ddeb7"]]),ey={key:1,class:"editor-layout-leaf"},ty={key:1,class:"editor-layout-missing"},ny=mt({name:"EditorLayoutNode",__name:"EditorLayoutNode",props:{node:{}},setup(e){const t=e,{t:n}=It(),s=Du("editorCtx"),i=L(()=>{const l=t.node;return l.type==="leaf"?s.groups.find(u=>u.id===l.groupId):null}),a=l=>{const u=t.node;u.type==="split"&&s.actions.setRatio(u.id,l)},c=l=>{const u=t.node;u.type==="split"&&s.actions.collapseSplit(u.id,l)};return(l,u)=>{const v=Bp("EditorLayoutNode",!0);return e.node.type==="split"?(f(),at(Ia,{key:0,class:"editor-layout-split",orientation:e.node.orientation,value:e.node.ratio,min:0,max:100,"onUpdate:value":a,onCollapse:c},{default:Xe(()=>[je(v,{node:e.node.first},null,8,["node"]),je(v,{node:e.node.second},null,8,["node"])]),_:1},8,["orientation","value"])):(f(),g("div",ey,[i.value?(f(),at(Zv,{key:0,group:i.value},null,8,["group"])):(f(),g("div",ty,p(r(n)("editorGroupUnavailable")),1))]))}}}),sy=pt(ny,[["__scopeId","data-v-cbbbb730"]]),rl=e=>{const t=e.text||"";return e.type==="error"||e.type==="stderr"||t.includes("[ERROR]")||t.includes("Error:")||t.includes("Traceback")?"log-error":e.type==="warning"||t.includes("[WARN]")||t.includes("Warning:")?"log-warning":e.type==="system"||e.type==="info"||t.includes("[INFO]")||t.startsWith("▶")?"log-system":e.type==="input"?"log-input":"log-stdout"},ll=e=>!!e.collapsible,Md=e=>!!e.image,su=new Map,iu=()=>({input:C(""),history:C([]),historyIndex:C(-1),pendingLines:C([]),suiteOpen:C(!1)}),iy=e=>{if(!e)return iu();const t=su.get(e);if(t)return t;const n=iu();return su.set(e,n),n},oy=e=>{let t=0,n=null,s=null;for(let i=0;i<e.length;i++){const a=e[i];if(n){e.startsWith(n,i)&&(i+=n.length-1,n=null);continue}if(s){a==="\\"?i++:a===s&&(s=null);continue}if(a==="#"){const c=e.indexOf(`
`,i);if(c===-1)break;i=c;continue}if(a==='"'||a==="'"){const c=a.repeat(3);if(e.startsWith(c,i)){n=c,i+=2;continue}s=a;continue}a==="("||a==="["||a==="{"?t++:(a===")"||a==="]"||a==="}")&&(t=Math.max(0,t-1))}return{depth:t,tripleQuote:n}},ay=e=>/\\\s*$/.test(e),ry=e=>{let t=null,n=e;for(let s=0;s<e.length;s++){const i=e[s];if(t){i==="\\"?s++:i===t&&(t=null);continue}if(i==='"'||i==="'"){t=i;continue}if(i==="#"){n=e.slice(0,s);break}}return n.trim().endsWith(":")},ou=(e,t)=>{const{depth:n,tripleQuote:s}=oy(e);return n>0||!!s||ay(e)||t},ly=()=>{const e=document.activeElement;if((e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement)&&(e.selectionStart??0)!==(e.selectionEnd??0))return!0;const t=window.getSelection();return!!t&&t.rangeCount>0&&!t.isCollapsed},Nd=e=>{const t=e.runner??xt,{input:n,history:s,historyIndex:i,pendingLines:a,suiteOpen:c}=iy(e.stateKey),l=L(()=>a.value.length>0),u=L(()=>l.value?"...":">>>"),v=L(()=>t.isRunning.value),b=P=>{s.value.push(P),i.value=s.value.length},I=()=>{a.value=[],c.value=!1},T=async(P,ne=!0)=>{var ie;await t.runREPL(P,e.onOutput,(ie=e.demoMode)==null?void 0:ie.call(e),{echo:ne})},y=async()=>{const P=a.value.join(`
`);I(),n.value="",b(P),await T(P,!1)},M=async()=>{var ne;const P=n.value;if((ne=e.onIntercept)!=null&&ne.call(e,P)){n.value="",P&&b(P);return}if(a.value.length===0&&!P.trim()){n.value="";return}if(!t.isRunning.value){if(a.value.length>0){if(!P.trim()){await y();return}a.value.push(P),n.value="";const ie=a.value.join(`
`);if(e.onLog("input",`... ${P}`),ou(ie,c.value))return;I(),b(ie),await T(ie,!1);return}if(n.value="",P.includes(`
`)){b(P),await T(P);return}if(c.value=ry(P),c.value||ou(P,!1)){a.value=[P],e.onLog("input",`>>> ${P}`);return}b(P),await T(P)}};return{input:n,prompt:u,isContinuation:l,running:v,submit:M,handleEnter:P=>{P.isComposing||M()},handleKeyDown:P=>{var ie;if(P.isComposing)return;const ne=P.ctrlKey&&!P.altKey&&!P.metaKey;if(ne&&(P.key==="c"||P.key==="C")){if(ly())return;P.preventDefault();const re=n.value,ge=a.value.length>0;n.value="",I(),t.isRunning.value?(t.capabilities.value.interrupt!=="none"&&t.interrupt(),e.onLog("input",`${re}^C`)):e.onLog("input",`${ge?"...":">>>"} ${re}^C`);return}if(ne&&(P.key==="l"||P.key==="L")){P.preventDefault(),(ie=e.onClear)==null||ie.call(e);return}if(P.key==="Escape"){if(a.value.length>0)I();else if(n.value)n.value="";else return;P.preventDefault();return}P.key==="ArrowUp"?(P.preventDefault(),i.value>0&&(i.value--,n.value=s.value[i.value]||"")):P.key==="ArrowDown"&&(P.preventDefault(),i.value<s.value.length-1?(i.value++,n.value=s.value[i.value]||""):(i.value=s.value.length,n.value=""))},handleInput:()=>{i.value=s.value.length},handlePaste:P=>{var ie;const ne=(ie=P.clipboardData)==null?void 0:ie.getData("text");ne&&ne.includes(`
`)&&(P.preventDefault(),n.value=ne.replace(/\r\n/g,`
`),M())}}},cy=["aria-label"],uy=["src"],dy={class:"chart-viewer-controls"},py={class:"chart-viewer-toolbar",shape:"rounded"},my=["title","aria-label","disabled"],fy={class:"chart-zoom-label"},hy=["title","aria-label","disabled"],gy=["title","aria-label"],vy=["title"],yy=["title","aria-label"],Nr=.02,au=8,va=1.25,Fr=84,by=mt({__name:"ChartPreviewDialog",props:{open:{type:Boolean},src:{}},emits:["close"],setup(e,{emit:t}){const n=e,s=t,{t:i}=It(),a=Fr/2,c=C(null),l=C(null),u=C(null),v=C({w:0,h:0}),b=C(1),I=C(0),T=C(0),y=C(!0),M=C(!1),j=C(0),te=L(()=>`${Math.round(b.value*100)}%`),S=L(()=>b.value>Nr+.001),W=L(()=>b.value<au-.001),P=L(()=>{const{w:q,h:K}=v.value;return!q||!K?{opacity:"0"}:{width:`${q}px`,height:`${K}px`,transform:`translate(${I.value-q*b.value/2}px, ${T.value-K*b.value/2}px) scale(${b.value})`}}),ne=()=>{const q=l.value,{w:K,h:we}=v.value;if(!q||!K||!we)return;const Ie=q.clientWidth,Je=q.clientHeight;if(!Ie||!Je)return;const et=K*b.value,he=we*b.value,ce=et/2,F=he/2,R=Je/2-a;if(et<=Ie)I.value=0;else{const k=ce-Ie/2;I.value=Math.min(k,Math.max(-k,I.value))}if(he<=Je-Fr)T.value=0;else{let k=Je-R-F,x=F-R;if(k>x){const D=k;k=x,x=D}T.value=Math.min(x,Math.max(k,T.value))}},ie=()=>{const q=l.value,{w:K,h:we}=v.value;if(!q||!K||!we)return;const Ie=q.clientWidth,Je=q.clientHeight;if(!Ie||!Je)return;const et=Math.max(1,Ie-48),he=Math.max(1,Je-Fr-24);b.value=Math.min(1,Math.max(Nr,Math.min(et/K,he/we))),I.value=0,T.value=0,y.value=!0},re=()=>{const q=document.querySelector(".windows-title-bar");if(!q){j.value=0;return}const K=getComputedStyle(q);if(K.display==="none"||K.visibility==="hidden"){j.value=0;return}const we=q.getBoundingClientRect();j.value=we.height>0?Math.max(0,Math.round(we.bottom)):0},ge=(q,K,we)=>{const Ie=l.value,Je=Math.min(au,Math.max(Nr,q));if(Math.abs(Je-b.value)<1e-4)return;const et=Je/b.value;if(Ie&&K!==void 0&&we!==void 0){const he=Ie.getBoundingClientRect(),ce=K-(he.left+he.width/2),F=we-(he.top+he.height/2-a);I.value=ce-(ce-I.value)*et,T.value=F-(F-T.value)*et}else I.value*=et,T.value*=et;b.value=Je,y.value=!1,ne()},qe=q=>ge(b.value*q),Le=()=>ge(1),Te=()=>{y.value?Le():ie()},de=q=>{const K=Math.exp(-q.deltaY*.002),we=Math.min(1.6,Math.max(.625,K));ge(b.value*we,q.clientX,q.clientY)},V=new Map;let Pe=null,be=null,Me=null,Ye=!1;const Y=(q,K)=>{const we=u.value;if(!we)return!1;const Ie=we.getBoundingClientRect();return q>=Ie.left&&q<=Ie.right&&K>=Ie.top&&K<=Ie.bottom},$=()=>{const q=[...V.values()];if(q.length<2)return;Pe={dist:Math.hypot(q[0].x-q[1].x,q[0].y-q[1].y)||1,zoom:b.value},be=null},B=()=>{if(!Pe)return;const q=[...V.values()];if(q.length<2)return;const K=Math.hypot(q[0].x-q[1].x,q[0].y-q[1].y)||1,we=(q[0].x+q[1].x)/2,Ie=(q[0].y+q[1].y)/2;ge(Pe.zoom*(K/Pe.dist),we,Ie)},N=q=>{var we;if(!v.value.w||q.pointerType==="mouse"&&q.button!==0)return;V.set(q.pointerId,{x:q.clientX,y:q.clientY});const K=q.currentTarget;(we=K.setPointerCapture)==null||we.call(K,q.pointerId),V.size===1?(Me={pointerId:q.pointerId,x:q.clientX,y:q.clientY,moved:!1},Ye=!1,be={pointerId:q.pointerId,startX:q.clientX,startY:q.clientY,tx:I.value,ty:T.value},M.value=!0):V.size===2&&(Ye=!0,Me=null,$())},G=q=>{if(!V.has(q.pointerId))return;if(V.set(q.pointerId,{x:q.clientX,y:q.clientY}),V.size>=2){B();return}if(!be||be.pointerId!==q.pointerId)return;const K=q.clientX-be.startX,we=q.clientY-be.startY;Me&&Me.pointerId===q.pointerId&&(Math.abs(K)>4||Math.abs(we)>4)&&(Me.moved=!0),(K!==0||we!==0)&&(y.value=!1),I.value=be.tx+K,T.value=be.ty+we,ne()},J=q=>{if(!V.has(q.pointerId))return;if(V.delete(q.pointerId),V.size<2&&(Pe=null),V.size===1){const[we,Ie]=[...V.entries()][0];be={pointerId:we,startX:Ie.x,startY:Ie.y,tx:I.value,ty:T.value},M.value=!0;return}if(V.size>1)return;be=null,M.value=!1;const K=q.type==="pointerup"&&Me&&Me.pointerId===q.pointerId&&!Me.moved&&!Ye;Me=null,Ye=!1,K&&!Y(q.clientX,q.clientY)&&s("close")},ve=()=>{const q=u.value;q&&(v.value={w:q.naturalWidth,h:q.naturalHeight},ie())},ke=()=>{const q=c.value;return q?Array.from(q.querySelectorAll("m3e-icon-button, m3e-button, m3e-fab")).filter(K=>!(K.hasAttribute("disabled")||K.getAttribute("aria-disabled")==="true")):[]},Z=q=>{var Je;const K=ke();if(K.length===0){q.preventDefault(),(Je=c.value)==null||Je.focus({preventScroll:!0});return}const we=K.indexOf(document.activeElement);let Ie;we===-1?Ie=q.shiftKey?K.length-1:0:Ie=(we+(q.shiftKey?-1:1)+K.length)%K.length,q.preventDefault(),K[Ie].focus({preventScroll:!0})},X=q=>{if(q.key==="Escape"){q.preventDefault(),q.stopPropagation(),s("close");return}if(q.key==="Tab"){Z(q);return}q.ctrlKey||q.metaKey||q.altKey||(q.key==="+"||q.key==="="?(q.preventDefault(),q.stopPropagation(),qe(va)):q.key==="-"||q.key==="_"?(q.preventDefault(),q.stopPropagation(),qe(1/va)):q.key==="0"?(q.preventDefault(),q.stopPropagation(),ie()):q.key==="1"&&(q.preventDefault(),q.stopPropagation(),Le()))};let _e=null,Re=null;const ue=()=>{!l.value||_e||(_e=new ResizeObserver(()=>{y.value?ie():ne()}),_e.observe(l.value))},ze=()=>{_e==null||_e.disconnect(),_e=null};return Fe(()=>n.src,()=>{v.value={w:0,h:0},b.value=1,I.value=0,T.value=0,y.value=!0,n.open&&ot(()=>{const q=u.value;q&&q.complete&&q.naturalWidth&&ve()})}),Fe(()=>n.open,async q=>{var K;if(q){Re=document.activeElement instanceof HTMLElement?document.activeElement:null,v.value={w:0,h:0},b.value=1,I.value=0,T.value=0,y.value=!0,window.addEventListener("keydown",X,!0),window.addEventListener("resize",re),re(),await ot();const we=u.value;we&&we.complete&&we.naturalWidth&&ve(),(K=c.value)==null||K.focus({preventScroll:!0}),ue()}else window.removeEventListener("keydown",X,!0),window.removeEventListener("resize",re),ze(),V.clear(),Pe=null,be=null,Me=null,Ye=!1,M.value=!1,Re&&Re.isConnected&&Re.focus({preventScroll:!0}),Re=null},{immediate:!0}),Ht(()=>{window.removeEventListener("keydown",X,!0),window.removeEventListener("resize",re),ze()}),(q,K)=>(f(),at(Ws,{to:"body"},[je(ss,{name:"chart-viewer"},{default:Xe(()=>[e.open?(f(),g("div",{key:0,ref_key:"rootRef",ref:c,class:"chart-viewer",role:"dialog","aria-modal":"true","aria-label":r(i)("chartPreviewTitle"),tabindex:"-1"},[o("div",{class:"chart-viewer-backdrop","aria-hidden":"true",onClick:K[0]||(K[0]=we=>s("close"))}),j.value>0?(f(),g("div",{key:0,class:"chart-viewer-titlebar",style:$t({height:`${j.value}px`}),"data-tauri-drag-region":""},null,4)):U("",!0),o("div",{ref_key:"stageRef",ref:l,class:Be(["chart-viewer-stage",{"is-dragging":M.value}]),style:$t({top:`${j.value}px`}),onWheel:lt(de,["prevent"]),onPointerdown:N,onPointermove:G,onPointerup:J,onPointercancel:J,onDblclick:Te},[e.src?(f(),g("img",{key:0,ref_key:"imgRef",ref:u,class:"chart-viewer-image",src:e.src,alt:"matplotlib chart",draggable:"false",style:$t(P.value),onLoad:ve,onDragstart:K[1]||(K[1]=lt(()=>{},["prevent"]))},null,44,uy)):U("",!0)],38),o("div",dy,[o("m3e-toolbar",py,[o("m3e-icon-button",{size:"small",title:r(i)("chartZoomOut"),"aria-label":r(i)("chartZoomOut"),disabled:!S.value,onClick:K[2]||(K[2]=we=>qe(1/va))},[...K[5]||(K[5]=[o("span",{class:"material-symbols-rounded"},"zoom_out",-1)])],8,my),o("span",fy,p(te.value),1),o("m3e-icon-button",{size:"small",title:r(i)("chartZoomIn"),"aria-label":r(i)("chartZoomIn"),disabled:!W.value,onClick:K[3]||(K[3]=we=>qe(va))},[...K[6]||(K[6]=[o("span",{class:"material-symbols-rounded"},"zoom_in",-1)])],8,hy),o("m3e-icon-button",{size:"small",title:r(i)("chartZoomFit"),"aria-label":r(i)("chartZoomFit"),onClick:ie},[...K[7]||(K[7]=[o("span",{class:"material-symbols-rounded"},"fit_screen",-1)])],8,gy),o("m3e-button",{variant:"text",size:"small",title:r(i)("chartZoomActual"),onClick:Le},"1:1",8,vy)]),o("m3e-fab",{size:"small",title:r(i)("closeTitle"),"aria-label":r(i)("closeTitle"),onClick:K[4]||(K[4]=we=>s("close"))},[...K[8]||(K[8]=[o("span",{class:"material-symbols-rounded"},"close",-1)])],8,yy)])],8,cy)):U("",!0)]),_:1})]))}}),Fd=pt(by,[["__scopeId","data-v-550a7594"]]),_y={class:"terminal-header"},wy={class:"terminal-tabs",role:"tablist"},xy=["aria-selected"],ky={key:0,class:"logs-count"},Ty=["aria-selected"],Sy={key:0,class:"logs-count"},Ey={class:"terminal-actions"},Iy=["title"],Py=["onClick"],Cy={slot:"icon",class:"material-symbols-rounded"},$y={key:0,class:"log-text"},qy=["src","title","onClick"],Ry={key:0,class:"terminal-input-tail"},Ay={key:1,class:"terminal-input-prompt"},Ly=["aria-label"],zy=["title"],Oy={key:0,class:"problems-body"},Dy={key:0,class:"problems-list problems-empty-list"},My={class:"problem-empty-item"},Ny={key:1,class:"problems-list"},Fy={class:"problem-group-title"},Wy=["title"],By={class:"problem-group-count"},Uy={slot:"items",class:"problem-items"},jy=["title","onClick"],Hy={class:"problem-msg"},Gy={slot:"trailing",class:"problem-loc"},Vy=mt({__name:"TerminalPanel",props:{outputs:{},codeTheme:{},demoMode:{type:Boolean}},emits:["clear","contextmenu-terminal","add-console-output"],setup(e,{emit:t}){const n=e,s=t,{t:i,tf:a}=It(),c=C("output");Fe(()=>an.problemsSeq,()=>{c.value="problems"});const l=L(()=>Dm.value.map(N=>({...N,items:N.list.filter(G=>G.severity==="error"||G.severity==="warning")})).filter(N=>N.items.length>0)),u=C(null),v=C(null),b=C(null),I=()=>xt.awaitingInput.value&&xt.capabilities.value.stdin,T=L(()=>xt.capabilities.value.images),y=(N,G)=>{const J={id:Ze(),type:N,text:G,timestamp:new Date().toLocaleTimeString()};s("add-console-output",J)},{input:M,prompt:j,handleEnter:te,handleKeyDown:S,handleInput:W,handlePaste:P}=Nd({onLog:y,onOutput:N=>s("add-console-output",N),onIntercept:N=>I()?(xt.submitRunInput(N),!0):!1,onClear:()=>{de.value=!1,s("clear")},demoMode:()=>n.demoMode,stateKey:"output-terminal"}),ne=L(()=>ed(n.outputs)),ie=L(()=>{const N=ne.value[ne.value.length-1];return N!=null&&N.open&&I()?N:null}),re=L(()=>ie.value?ne.value.slice(0,-1):ne.value),ge=L(()=>ne.value.length),qe=C(null),Le=C(new Set),Te=N=>{Le.value.has(N)?Le.value.delete(N):Le.value.add(N)},de=C(!1),V=()=>{const N=vn(qe.value);N&&(de.value=N.scrollHeight-N.scrollTop-N.clientHeight>=40)},Pe=()=>{if(de.value)return;const N=vn(qe.value);N&&(N.scrollTop=N.scrollHeight)},be=()=>{var G;de.value=!1;const N=vn(qe.value);N&&(N.scrollTop=N.scrollHeight),(G=v.value)==null||G.focus({preventScroll:!0})},Me=()=>{ot(()=>{const N=vn(qe.value),G=b.value;if(!N||!G)return;const J=G.getBoundingClientRect().bottom-N.getBoundingClientRect().bottom;J<=0||(N.scrollTop+=J,de.value=!1)})},Ye=()=>{W(),Me()},Y=N=>{var J;if(N.button!==0)return;const G=N.target;G!=null&&G.closest("button, a, input, pre, img, .log-text, .terminal-img, .log-toggle")||(J=v.value)==null||J.focus({preventScroll:!0})};Fe(()=>n.outputs.length,()=>{ot(Pe)});let $=null,B=null;return Kt(()=>{B=mi(qe.value,N=>{$=Ou(qe.value,V),N.scrollTop=N.scrollHeight})}),fl(()=>{B==null||B(),B=null,$==null||$(),$=null}),(N,G)=>(f(),g("div",{class:"terminal-panel",onContextmenu:G[8]||(G[8]=lt(J=>s("contextmenu-terminal",J),["prevent"])),onClick:Y},[o("div",_y,[o("div",wy,[o("button",{type:"button",class:Be(["terminal-tab",{"is-active":c.value==="output"}]),role:"tab","aria-selected":c.value==="output",onClick:G[0]||(G[0]=J=>c.value="output")},[G[9]||(G[9]=o("span",{class:"material-symbols-rounded tab-icon"},"terminal",-1)),o("span",null,p(r(i)("outputTerminalTitle")),1),ge.value>0?(f(),g("m3e-badge",ky,p(ge.value),1)):U("",!0)],10,xy),o("button",{type:"button",class:Be(["terminal-tab",{"is-active":c.value==="problems"}]),role:"tab","aria-selected":c.value==="problems",onClick:G[1]||(G[1]=J=>c.value="problems")},[G[10]||(G[10]=o("span",{class:"material-symbols-rounded tab-icon"},"error",-1)),o("span",null,p(r(i)("diagnosticsProblems")),1),r(Os).total>0?(f(),g("m3e-badge",Sy,p(r(Os).total),1)):U("",!0)],10,Ty)]),o("div",Ey,[c.value==="output"?(f(),g("m3e-icon-button",{key:0,size:"extra-small",title:r(i)("clearTerminal"),onClick:G[2]||(G[2]=J=>s("clear"))},[...G[11]||(G[11]=[o("span",{class:"material-symbols-rounded"},"clear_all",-1)])],8,Iy)):U("",!0)])]),Rt(o("div",{class:Be(["terminal-card",`theme-${n.codeTheme||"github-dark"}`])},[o("m3e-content-pane",{ref_key:"terminalContainerRef",ref:qe,class:Be(["terminal-logs-body",`theme-${n.codeTheme||"github-dark"}`])},[(f(!0),g(Ee,null,Ue(re.value,J=>(f(),g(Ee,{key:J.key},[r(ll)(J.out)?(f(),g("div",{key:0,class:Be(["log-line log-collapsible",r(rl)(J.out)])},[o("m3e-button",{class:"log-toggle",variant:"text",size:"extra-small",onClick:ve=>Te(J.out.id)},[o("span",Cy,p(Le.value.has(J.out.id)?"expand_less":"expand_more"),1),Se(" "+p(Le.value.has(J.out.id)?r(i)("tracebackCollapse"):r(i)("tracebackExpand")),1)],8,Py),Rt(o("pre",{class:"log-text"},p(r(Lo)(J)),513),[[is,Le.value.has(J.out.id)]])],2)):(f(),g("div",{key:1,class:Be(["log-line",r(rl)(J.out)])},[!r(Md)(J.out)||!T.value?(f(),g("pre",$y,p(r(Lo)(J)),1)):(f(),g("img",{key:1,class:"terminal-img",src:J.out.image,alt:"matplotlib chart",title:r(i)("chartPreviewOpen"),onClick:ve=>u.value=J.out.image??null},null,8,qy))],2))],64))),128)),o("div",{ref_key:"inputRowRef",ref:b,class:"log-line terminal-input-line"},[ie.value?(f(),g("span",Ry,p(r(Lo)(ie.value)),1)):(f(),g("span",Ay,p(r(j)),1)),Rt(o("input",{ref_key:"inputRef",ref:v,"onUpdate:modelValue":G[3]||(G[3]=J=>Mu(M)?M.value=J:null),class:"terminal-input",type:"text","aria-label":r(i)("terminalInputAria"),autocomplete:"off",autocapitalize:"off",spellcheck:"false",onKeydown:[G[4]||(G[4]=Pn(lt((...J)=>r(te)&&r(te)(...J),["prevent"]),["enter"])),G[5]||(G[5]=(...J)=>r(S)&&r(S)(...J))],onFocus:Me,onInput:Ye,onPaste:G[6]||(G[6]=(...J)=>r(P)&&r(P)(...J))},null,40,Ly),[[bn,r(M)]])],512)],2),de.value?(f(),g("m3e-icon-button",{key:0,type:"button",class:"terminal-jump-latest",title:r(i)("scrollToLatest"),variant:"outlined",size:"extra-small",width:"wide",onClick:be},[...G[12]||(G[12]=[o("span",{class:"material-symbols-rounded"},"arrow_downward",-1)])],8,zy)):U("",!0)],2),[[is,c.value==="output"]]),c.value==="problems"?(f(),g("div",Oy,[l.value.length===0?(f(),g("m3e-action-list",Dy,[o("m3e-list-item",My,[G[13]||(G[13]=o("span",{slot:"leading",class:"material-symbols-rounded"},"check_circle",-1)),o("span",null,p(r(i)("diagnosticsNoProblems")),1)])])):(f(),g("m3e-action-list",Ny,[(f(!0),g(Ee,null,Ue(l.value,J=>(f(),g("m3e-expandable-list-item",{key:J.tabId,class:"problem-file-group",open:""},[G[14]||(G[14]=o("span",{slot:"leading",class:"material-symbols-rounded"},"description",-1)),o("div",Fy,[o("span",{class:"problem-group-name",title:J.path||J.name},p(J.name),9,Wy),o("m3e-badge",By,p(J.items.length),1)]),o("div",Uy,[(f(!0),g(Ee,null,Ue(J.items,(ve,ke)=>(f(),g("m3e-list-action",{key:`${J.tabId}-${ve.line}-${ve.col}-${ke}`,class:"problem-row",title:ve.message,onClick:Z=>r(Nm)(J.tabId,ve.line,ve.col)},[o("span",{slot:"leading",class:Be(["material-symbols-rounded problem-sev",`is-${ve.severity}`])},p(ve.severity==="error"?"error":"warning"),3),o("span",Hy,p(ve.message),1),o("span",Gy,p(r(a)("diagnosticsLine",{line:ve.line,col:ve.col})),1)],8,jy))),128))])]))),128))]))])):U("",!0),je(Fd,{open:!!u.value,src:u.value,onClose:G[7]||(G[7]=J=>u.value=null)},null,8,["open","src"])],32))}}),Ky=pt(Vy,[["__scopeId","data-v-1f4451f2"]]),Qy={class:"repl-header"},Yy={class:"repl-title"},Jy={class:"repl-actions"},Xy=["title"],Zy=["title"],eb={class:"repl-console-main"},tb={key:0,class:"repl-welcome"},nb=["onClick"],sb={class:"material-symbols-rounded"},ib=["src","title","onClick"],ob={key:0,class:"repl-input-tail"},ab={key:1,class:"prompt-symbol"},rb=["aria-label"],lb=["title"],cb=mt({__name:"REPLConsole",props:{config:{},logs:{},codeTheme:{}},emits:["add-log","clear-logs","contextmenu-terminal"],setup(e,{emit:t}){const n=e,s=t,{t:i,tf:a}=It(),c=L(()=>{var Z;if((Z=n.config)!=null&&Z.demoMode)return i("replWelcomeDemo");const ve=it.statusLabel.value;if(ve&&ve!=="Pyodide")return a("replWelcomeLocal",{label:ve});const ke=Xn.pyodideVersion.value||xt.pyodideVersion.value;return ke?a("replWelcomePyodideVersioned",{version:ke}):i("replWelcomePyodide")}),l=C(null),u=C(null),v=C(null),b=C(null),I=L(()=>n.logs||[]),T=C(new Set),y=ve=>{T.value.has(ve)?T.value.delete(ve):T.value.add(ve)},M=C(!1),j=()=>{const ve=vn(l.value);ve&&(M.value=ve.scrollHeight-ve.scrollTop-ve.clientHeight>=40)},te=()=>{if(M.value)return;const ve=vn(l.value);ve&&(ve.scrollTop=ve.scrollHeight)},S=()=>{ot(()=>{const ve=vn(l.value),ke=v.value;!ve||!ke||(ve.scrollTop+=ke.getBoundingClientRect().bottom-ve.getBoundingClientRect().bottom)})},W=(ve,ke)=>{const Z={id:Ze(),type:ve,text:ke,timestamp:new Date().toLocaleTimeString()};s("add-log",Z)},P=L(()=>ed(I.value)),ne=()=>Xn.awaitingInput.value&&Xn.capabilities.value.stdin,ie=L(()=>{const ve=P.value[P.value.length-1];return ve!=null&&ve.open&&ne()?ve:null}),re=L(()=>ie.value?P.value.slice(0,-1):P.value),{input:ge,isContinuation:qe,handleEnter:Le,handleKeyDown:Te,handleInput:de,handlePaste:V}=Nd({onLog:W,onOutput:ve=>s("add-log",ve),onIntercept:ve=>ne()?(Xn.submitRunInput(ve),!0):!1,onClear:()=>{s("clear-logs"),M.value=!1},demoMode:()=>{var ve;return(ve=n.config)==null?void 0:ve.demoMode},stateKey:"repl",runner:Xn}),Pe=L(()=>Xn.isRunning.value),be=L(()=>Pe.value&&!Xn.awaitingInput.value),Me=L(()=>Pe.value&&Xn.capabilities.value.interrupt!=="none"),Ye=()=>{de(),S()},Y=()=>{Me.value&&Xn.stop()},$=()=>{var ke;M.value=!1;const ve=vn(l.value);ve&&(ve.scrollTop=ve.scrollHeight),(ke=u.value)==null||ke.focus()},B=ve=>{var Z,X;ve.target.closest(".repl-log-line")||(((Z=window.getSelection())==null?void 0:Z.isCollapsed)??!0)&&((X=u.value)==null||X.focus())};Fe(()=>I.value.length,()=>ot(te));let N=null,G=null;Kt(()=>{var ve;G=mi(l.value,ke=>{N=Ou(l.value,j),ke.scrollTop=ke.scrollHeight}),(ve=u.value)==null||ve.focus()}),fl(()=>{G==null||G(),G=null,N==null||N(),N=null});const J=()=>{s("clear-logs"),M.value=!1};return(ve,ke)=>{var Z;return f(),g("div",{class:"repl-console-container",onContextmenu:ke[5]||(ke[5]=lt(X=>s("contextmenu-terminal",X),["prevent"]))},[o("div",Qy,[o("div",Yy,[o("span",{class:Be(["material-symbols-rounded",{"repl-icon-busy":be.value}])},"terminal",2),o("span",null,p(r(i)("replTitle")),1)]),o("div",Jy,[Me.value?(f(),g("m3e-icon-button",{key:0,size:"extra-small",title:r(i)("stopCode"),onClick:Y},[...ke[6]||(ke[6]=[o("span",{class:"material-symbols-rounded"},"stop",-1)])],8,Xy)):U("",!0),o("m3e-button",{variant:"tonal",size:"extra-small",title:r(i)("clearTerminalTooltip"),onClick:J},[ke[7]||(ke[7]=o("span",{slot:"icon",class:"material-symbols-rounded"},"clear_all",-1)),Se(" "+p(r(i)("clearTerminal")),1)],8,Zy)])]),o("div",eb,[o("m3e-content-pane",{ref_key:"consoleContainerRef",ref:l,class:Be(["repl-body",`theme-${e.codeTheme||((Z=e.config)==null?void 0:Z.codeTheme)||"github-dark"}`]),onClick:B},[I.value.length===0?(f(),g("div",tb,[o("pre",null,p(c.value),1)])):U("",!0),(f(!0),g(Ee,null,Ue(re.value,X=>(f(),g("div",{key:X.key,class:Be(["repl-log-line",r(rl)(X.out)])},[r(ll)(X.out)?(f(),g("button",{key:0,class:"repl-detail-toggle",type:"button",onClick:_e=>y(X.out.id)},[o("span",sb,p(T.value.has(X.out.id)?"expand_less":"expand_more"),1),o("span",null,p(T.value.has(X.out.id)?r(i)("tracebackCollapse"):r(i)("tracebackExpand")),1)],8,nb)):U("",!0),r(Md)(X.out)?(f(),g("img",{key:2,class:"repl-img",src:X.out.image,title:r(i)("chartPreviewTitle"),alt:"matplotlib chart",onClick:_e=>b.value=X.out.image??null},null,8,ib)):Rt((f(),g("pre",{key:1},p(r(Lo)(X)),513)),[[is,!r(ll)(X.out)||T.value.has(X.out.id)]])],2))),128)),o("div",{ref_key:"promptRowRef",ref:v,class:"repl-inline-prompt"},[ie.value?(f(),g("span",ob,p(r(Lo)(ie.value)),1)):(f(),g("span",ab,p(r(qe)?"...":">>>"),1)),Rt(o("input",{ref_key:"replInputRef",ref:u,"onUpdate:modelValue":ke[0]||(ke[0]=X=>Mu(ge)?ge.value=X:null),class:"repl-inline-input",type:"text","aria-label":r(i)("terminalInputAria"),autocomplete:"off",autocapitalize:"off",spellcheck:"false",onKeydown:[ke[1]||(ke[1]=Pn(lt((...X)=>r(Le)&&r(Le)(...X),["prevent"]),["enter"])),ke[2]||(ke[2]=(...X)=>r(Te)&&r(Te)(...X))],onFocus:S,onInput:Ye,onPaste:ke[3]||(ke[3]=(...X)=>r(V)&&r(V)(...X))},null,40,rb),[[bn,r(ge)]])],512)],2),M.value?(f(),g("m3e-icon-button",{key:0,type:"button",class:"repl-jump-latest",title:r(i)("scrollToLatest"),variant:"outlined",size:"medium",width:"wide",onClick:$},[...ke[8]||(ke[8]=[o("span",{class:"material-symbols-rounded"},"arrow_downward",-1)])],8,lb)):U("",!0)]),je(Fd,{open:!!b.value,src:b.value,onClose:ke[4]||(ke[4]=X=>b.value=null)},null,8,["open","src"])],32)}}}),ub=pt(cb,[["__scopeId","data-v-3f1c96b4"]]),db={class:"page-header"},pb={class:"header-inner"},mb={class:"header-text-group"},fb={class:"header-title-text"},hb={key:0,class:"header-subtitle-text"},gb=mt({__name:"PageHeader",props:{title:{},subtitle:{}},setup(e){return(t,n)=>(f(),g("header",db,[o("div",pb,[o("div",mb,[o("h2",fb,p(e.title),1),e.subtitle?(f(),g("p",hb,p(e.subtitle),1)):U("",!0)])])]))}}),ql=pt(gb,[["__scopeId","data-v-597a1337"]]),vb={class:"empty-state"},yb={class:"material-symbols-rounded empty-state-icon"},bb={class:"empty-state-text"},_b={key:0,class:"empty-state-hint"},wb=mt({__name:"emptyState",props:{icon:{default:"inbox"},text:{},hint:{}},setup(e){return(t,n)=>(f(),g("div",vb,[o("span",yb,p(e.icon),1),o("p",bb,p(e.text),1),e.hint?(f(),g("p",_b,p(e.hint),1)):U("",!0)]))}}),yn=pt(wb,[["__scopeId","data-v-8aa74171"]]),xb={class:"package-manager-container"},kb={class:"install-section"},Tb={class:"install-bar-card"},Sb={class:"input-flex-grow"},Eb=["placeholder"],Ib=["disabled"],Pb=["title"],Cb=["title"],$b={key:0,class:"install-error"},qb={class:"pkg-tabs density-3",variant:"primary"},Rb={id:"pkg-recent"},Ab={key:0,class:"pkg-tab-body"},Lb={class:"pkg-tab-summary"},zb={class:"count-tag"},Ob={key:0,class:"pkg-loading"},Db={key:0,variant:"segmented"},Mb={slot:"supporting-text"},Nb={slot:"trailing",class:"item-actions"},Fb=["onClick"],Wb={id:"pkg-recommended"},Bb={key:0,class:"pkg-tab-body"},Ub={class:"pkg-tab-summary"},jb={class:"count-tag"},Hb={key:0,class:"pkg-catalog-hint"},Gb={key:0,class:"pkg-loading"},Vb={key:0,variant:"segmented"},Kb={class:"pkg-name-line"},Qb={key:0,class:"pkg-version"},Yb={slot:"supporting-text"},Jb={slot:"trailing",class:"item-actions"},Xb={key:0,class:"pkg-ref-tag"},Zb=["disabled","onClick"],e1=["title"],t1={key:2,class:"pkg-catalog-hint pkg-search-truncated"},n1={id:"pkg-installed"},s1={key:0,class:"pkg-tab-body"},i1={class:"pkg-tab-summary"},o1={slot:"icon",class:"material-symbols-rounded"},a1={class:"count-tag"},r1={key:0,class:"pkg-loading"},l1={key:0,variant:"segmented"},c1={class:"pkg-name-line"},u1={key:0,class:"pkg-version"},d1={key:1,class:"pkg-source is-pypi"},p1={slot:"supporting-text"},m1={slot:"trailing",class:"item-actions"},f1=["onClick"],h1={class:"pkg-dialog-title-row"},g1={class:"pkg-dialog-title"},v1={class:"pkg-dialog-desc"},y1={class:"pkg-dialog-desc is-risk"},b1={class:"pkg-dialog-actions"},Wr=120,_1=1e3,w1=mt({__name:"PackageManager",props:{workspaceFiles:{}},emits:["add-console-output","show-toast"],setup(e,{emit:t}){const n=e,s=t,{t:i,tf:a,locale:c}=It(),l=C(""),u=C(""),v=C(new Set),b=R=>R.trim().toLowerCase().replace(/[_\s.]+/g,"-"),I=C("pyodide"),T=C(new Set),y=C(new Set),M=async()=>{I.value=await xt.packageStorageEngine(),T.value=new Set(Fo(I.value).map(b))},j=async()=>{await M(),y.value=new Set(vc(n.workspaceFiles||[]).map(b)),W.value=Co()},te=C("recent"),S=C(new Set(["recent"]));Fe(te,R=>{S.value.add(R)});const W=C(Co()),P=L(()=>{const R=u.value.trim().toLowerCase();return W.value.filter(k=>!R||k.name.toLowerCase().includes(R)).map(k=>({name:k.name,time:new Date(k.at).toLocaleString()}))});Kt(()=>{j(),Le()}),Fe(()=>n.workspaceFiles,()=>{y.value=new Set(vc(n.workspaceFiles||[]).map(b))},{deep:!0});const ne={numpy:{zh:"用于多维数组科学计算的基础库。",en:"Fundamental package for scientific computing with multi-dimensional arrays.",category:"数据处理"},pandas:{zh:"用于高性能数据分析和操作的结构（数据框）。",en:"High-performance data analysis and manipulation structures (DataFrames).",category:"数据处理"},polars:{zh:"基于 Rust 的高性能数据框库。",en:"Fast DataFrame library backed by Rust.",category:"数据处理"},pyarrow:{zh:"Apache Arrow 的 Python 绑定。",en:"Python bindings for Apache Arrow.",category:"数据处理"},openpyxl:{zh:"读写 Excel .xlsx 文件。",en:"Read and write Excel .xlsx files.",category:"数据处理"},matplotlib:{zh:"用于创建静态、动画和交互式可视化的综合库。",en:"Comprehensive library for creating static, animated, and interactive visualizations.",category:"绘图"},seaborn:{zh:"基于 matplotlib 的统计绘图库。",en:"Statistical data visualization built on matplotlib.",category:"绘图"},plotly:{zh:"交互式图表库，可导出 HTML。",en:"Interactive graphing library.",category:"绘图"},bokeh:{zh:"浏览器端交互式可视化库。",en:"Interactive visualization for modern browsers.",category:"绘图"},altair:{zh:"声明式统计可视化库。",en:"Declarative statistical visualization.",category:"绘图"},pillow:{zh:"图像处理库（PIL 分支）。",en:"Imaging library (Pillow fork of PIL).",category:"绘图"},imageio:{zh:"读写图像与视频数据。",en:"Read and write image and video data.",category:"绘图"},scipy:{zh:"用于优化、积分、插值、线性代数和统计的算法库。",en:"Algorithms for optimization, integration, interpolation, linear algebra, and statistics.",category:"科学计算"},sympy:{zh:"用于符号数学和计算机代数系统的 Python 库。",en:"Python library for symbolic mathematics and computer algebra systems.",category:"科学计算"},"scikit-learn":{zh:"用于预测数据分析和机器学习的简单高效工具。",en:"Simple and efficient tools for predictive data analysis and machine learning.",category:"科学计算"},statsmodels:{zh:"统计建模与计量经济学工具。",en:"Statistical modeling and econometrics.",category:"科学计算"},networkx:{zh:"图与网络分析。",en:"Graph and network analysis.",category:"科学计算"},"opencv-python":{zh:"计算机视觉库 OpenCV。",en:"OpenCV computer vision bindings.",category:"科学计算"},geopandas:{zh:"地理空间数据框。",en:"Geospatial DataFrame library.",category:"科学计算"},shapely:{zh:"平面几何运算。",en:"Planar geometry operations.",category:"科学计算"},requests:{zh:"常用 HTTP 客户端。",en:"Popular HTTP client.",category:"网络"},httpx:{zh:"支持同步/异步的 HTTP 客户端。",en:"Sync and async HTTP client.",category:"网络"},aiohttp:{zh:"异步 HTTP 客户端与服务端。",en:"Async HTTP client and server.",category:"网络"},fastapi:{zh:"高性能 Web API 框架。",en:"High-performance API framework.",category:"网络"},pydantic:{zh:"数据校验与设置管理。",en:"Data validation and settings management.",category:"网络"},flask:{zh:"轻量 Web 框架。",en:"Lightweight web framework.",category:"网络"},"requests-mock":{zh:"requests 的测试替身，可在离线环境模拟 HTTP 响应。",en:"Mock transport for requests; simulate HTTP responses offline.",category:"网络"},"pyodide-http":{zh:"让 urllib3 / requests 在 Pyodide 里联网的兼容层。",en:"HTTP compatibility layer for urllib3 and requests in Pyodide.",category:"网络"},beautifulsoup4:{zh:"HTML / XML 解析。",en:"HTML and XML parsing.",category:"文本"},lxml:{zh:"高性能 XML / HTML 处理。",en:"High-performance XML and HTML processing.",category:"文本"},nltk:{zh:"自然语言处理工具包。",en:"Natural language toolkit.",category:"文本"},rich:{zh:"终端富文本与表格。",en:"Rich text and tables in the terminal.",category:"文本"},sqlalchemy:{zh:"SQL 工具包与 ORM。",en:"SQL toolkit and ORM.",category:"数据库"},pymongo:{zh:"MongoDB 客户端。",en:"MongoDB driver.",category:"数据库"},pytest:{zh:"测试框架。",en:"Testing framework.",category:"工具"},ipython:{zh:"增强的交互式 Python。",en:"Enhanced interactive Python.",category:"工具"},tqdm:{zh:"进度条。",en:"Progress bars.",category:"工具"}},ie={torch:{zh:"PyTorch 深度学习框架（需要原生库）。",en:"PyTorch deep learning framework (requires native libraries)."},tensorflow:{zh:"TensorFlow 深度学习框架（需要原生库）。",en:"TensorFlow deep learning framework (requires native libraries)."},jax:{zh:"JAX 数值计算框架（需要原生库）。",en:"JAX numerical computing framework (requires native libraries)."},pygame:{zh:"游戏与多媒体库（依赖 SDL 与窗口系统）。",en:"Games and multimedia (requires SDL and a window system)."},psycopg2:{zh:"PostgreSQL 驱动（C 扩展 + 原生 socket）。",en:"PostgreSQL driver (C extension and raw sockets)."},redis:{zh:"Redis 客户端（需要原生 socket）。",en:"Redis client (requires raw sockets)."},numba:{zh:"JIT 编译器（依赖 LLVM）。",en:"JIT compiler (requires LLVM)."},cython:{zh:"C 扩展编译工具链。",en:"C extension build toolchain."},tkinter:{zh:"Tk 图形界面（WASM 里没有窗口系统）。",en:"Tk GUI (no window system in WASM)."},onnxruntime:{zh:"ONNX 推理引擎（需要原生库）。",en:"ONNX inference engine (requires native libraries)."},gdal:{zh:"地理空间数据处理（需要原生库）。",en:"Geospatial data processing (requires native libraries)."},pymysql:{zh:"MySQL 客户端（需要原生 socket）。",en:"MySQL client (requires raw sockets)."}},re=["numpy","pandas","matplotlib","seaborn","scipy","scikit-learn","sympy","statsmodels","networkx","polars","pyarrow","openpyxl","pillow","plotly","bokeh","altair","imageio","opencv-python","geopandas","requests","httpx","aiohttp","beautifulsoup4","lxml","nltk","sqlalchemy","pymongo","fastapi","pydantic","rich","tqdm","pytest","ipython","requests-mock","flask"],ge=C({}),qe=C(!1),Le=async()=>{try{const R=await fetch("/Python-You/pyodide/pyodide-lock.json",{cache:"no-cache"});if(R.ok){const k=await R.json();k!=null&&k.packages&&typeof k.packages=="object"&&(ge.value=k.packages)}}catch{}finally{qe.value=!0}},Te=L(()=>{const R=new Map,k=x=>{const D=b(x.name),fe=R.get(D);fe&&fe.name.toLowerCase()===D||R.set(D,x)};for(const[x,D]of Object.entries(ge.value)){const fe=ne[x.toLowerCase()];k({name:x,version:D.version,descZh:(fe==null?void 0:fe.zh)||a("pkgBuiltinDescription",{version:D.version||""}),descEn:(fe==null?void 0:fe.en)||i("pkgBuiltinDescriptionNoVersion"),source:"builtin",category:(fe==null?void 0:fe.category)||"其他",depends:D.depends||[]})}for(const[x,D]of Object.entries(ne))R.has(b(x))||k({name:x,descZh:D.zh,descEn:D.en,source:"pypi",category:D.category,depends:[]});for(const[x,D]of Object.entries(ie))k({name:x,descZh:D.zh,descEn:D.en,source:"unsupported",category:"不支持",depends:[]});return R}),de=R=>Te.value.get(b(R)),V=L(()=>re.map(R=>de(R)).filter(R=>!!R)),Pe=R=>T.value.has(b(R));function be(R){return c.value==="zh"?R.descZh:R.descEn}function Me(R){const k=u.value.trim().toLowerCase();return k?R.name.toLowerCase().includes(k)||R.descZh.toLowerCase().includes(k)||R.descEn.toLowerCase().includes(k)||(R.category||"").toLowerCase().includes(k):!0}function Ye(R){return i(R.source==="builtin"?"pkgSourceBuiltin":R.source==="pypi"?"pkgSourcePypi":"pkgSourceUnsupported")}function Y(R){return R.version?`v${R.version}`:""}const $=C(!1),B=L(()=>{const R=new Set(W.value.map(k=>b(k.name)));for(const k of y.value)R.add(b(k));return R}),N=R=>B.value.has(b(R)),G=L(()=>Array.from(T.value).map(R=>de(R)||{name:R,descZh:`已安装扩展包 '${R}'`,descEn:`Installed extension package '${R}'`,source:"builtin",category:"",depends:[]})),J=L(()=>G.value.filter(R=>Me(R)&&($.value||N(R.name)))),ve=L(()=>G.value.filter(R=>Me(R)&&!N(R.name)).length),ke=L(()=>(u.value.trim()?Array.from(Te.value.values()).filter(Me).sort((x,D)=>x.name.localeCompare(D.name)).slice(0,Wr):V.value).filter(x=>!Pe(x.name))),Z=L(()=>u.value.trim()?Array.from(Te.value.values()).filter(R=>Me(R)&&!Pe(R.name)).length>Wr:!1),X=C(""),_e=C(null),Re=R=>{var D;const k=R.trim(),x=b(k);if(!(!x||v.value.has(x))){if(((D=de(x))==null?void 0:D.source)==="unsupported"){s("show-toast",i("pkgUnsupportedHint"));return}_e.value=k}},ue=L(()=>{var k;const R=_e.value||"";return it.supported&&it.enabled&&it.versions.value.length>0?a("pkgConfirmTargetLocal",{name:R}):((k=de(R))==null?void 0:k.source)==="pypi"?a("pkgConfirmTargetPypi",{name:R}):a("pkgConfirmTargetWasm",{name:R})}),ze=async()=>{const R=_e.value;_e.value=null,R&&await q(R)},q=async R=>{var Oe;const k=R.trim(),x=b(k);if(!x||v.value.has(x))return;if(((Oe=de(x))==null?void 0:Oe.source)==="unsupported"){s("show-toast",i("pkgUnsupportedHint"));return}X.value="",v.value.add(x);const D=`install-pkg-${x}`;On(D,a("statusInstallingPkg",{name:k}));const fe=await xt.loadPackage(k,oe=>{s("add-console-output",oe)},oe=>{Vi(D,{progress:oe})});if(cn(D,fe?"done":"failed"),fe)I.value=await xt.packageStorageEngine(),T.value=new Set(Xr(x,I.value).map(b)),gc(x),W.value=Co(),l.value="";else{const oe=a("pkgInstallFailedMsg",{name:x});X.value=oe,s("show-toast",oe),l.value=""}v.value.delete(x)},K=C(!1);let we=0,Ie=null;const Je=()=>{Ie!==null&&(clearTimeout(Ie),Ie=null),we=Date.now(),K.value=!0},et=()=>{const R=Math.max(0,_1-(Date.now()-we));if(R===0){K.value=!1;return}Ie!==null&&clearTimeout(Ie),Ie=setTimeout(()=>{K.value=!1,Ie=null},R)},he=async()=>{const R="scan-packages";On(R,i("statusScanningPackages")),Je();try{const k=await xt.scanInstalledPackages();if(!k){s("show-toast",i("scanPackagesUnsupported"));return}I.value="native",T.value=new Set([...T.value,...Array.from(k).map(b)]),kl(Array.from(T.value),I.value),s("show-toast",a("scanPackagesDone",{count:String(k.size)}))}finally{et(),cn(R)}},ce=async()=>{const R=await me.pickFile([{name:i("pythonInstallerFilter"),extensions:["whl","gz","zip","tar"]}]);if(!R)return;const k=R.split(/[\\/]/).pop()||R,x=`install-file-${k}`;On(x,a("statusInstallingPkg",{name:k}));const D=await xt.installPackageFile(R,k,fe=>{s("add-console-output",fe)},fe=>{Vi(x,{progress:fe})});if(cn(x,D?"done":"failed"),D){const fe=b(k.replace(/\.(whl|tar\.gz|zip)$/i,"").split("-")[0]);fe&&(I.value=await xt.packageStorageEngine(),T.value=new Set(Xr(fe,I.value).map(b)),gc(fe),W.value=Co()),s("show-toast",a("importPkgInstalled",{name:k}))}else s("show-toast",a("pkgInstallFailedMsg",{name:k}))},F=async R=>{const k=R.trim();if(!k)return;I.value=await xt.packageStorageEngine();const x=`uninstall-pkg-${k}`;On(x,a("statusUninstallingPkg",{name:k}));const D=await xt.uninstallPackage(k,fe=>{s("add-console-output",fe)},fe=>{Vi(x,{progress:fe})});if(cn(x,D==="failed"?"failed":"done"),D==="failed"){s("show-toast",a("pkgUninstallFailedMsg",{name:k}));return}T.value=new Set(ef(b(k),I.value).map(b)),s("show-toast",D==="done"?a("pkgUninstalledReal",{name:k}):a("pkgUninstalledListOnlyToast",{name:k}))};return(R,k)=>(f(),g("m3e-content-pane",xb,[je(ql,{title:r(i)("pkgTitle"),subtitle:r(i)("pkgSubtitle")},null,8,["title","subtitle"]),o("div",kb,[o("div",Tb,[o("div",Sb,[o("m3e-search-bar",{clearable:"",onClear:k[3]||(k[3]=x=>{l.value="",u.value=""})},[k[12]||(k[12]=o("span",{slot:"leading",class:"material-symbols-rounded"},"search",-1)),Rt(o("input",{slot:"input","onUpdate:modelValue":k[0]||(k[0]=x=>l.value=x),placeholder:r(i)("pkgSearchPlaceholder"),onInput:k[1]||(k[1]=x=>u.value=l.value),onKeydown:k[2]||(k[2]=Pn(lt(x=>Re(l.value),["prevent"]),["enter"]))},null,40,Eb),[[bn,l.value]])],32)]),o("m3e-button",{variant:"filled",size:"small",disabled:v.value.has(l.value.trim().toLowerCase())||!l.value.trim(),onClick:k[4]||(k[4]=x=>Re(l.value))},[k[13]||(k[13]=o("span",{slot:"icon",class:"material-symbols-rounded"},"download",-1)),Se(" "+p(v.value.has(l.value.trim().toLowerCase())?r(i)("installing"):r(i)("installPkg")),1)],8,Ib),o("m3e-icon-button",{class:"pkg-icon-btn",size:"extra-small",title:r(i)("refreshPackagesTooltip"),onClick:he},[...k[14]||(k[14]=[o("span",{class:"material-symbols-rounded"},"refresh",-1)])],8,Pb),r(me).available()?(f(),g("m3e-icon-button",{key:0,class:"pkg-icon-btn",size:"extra-small",title:r(i)("importPkgTooltip"),onClick:ce},[...k[15]||(k[15]=[o("span",{class:"material-symbols-rounded"},"upload_file",-1)])],8,Cb)):U("",!0)]),X.value?(f(),g("p",$b,p(X.value),1)):U("",!0)]),o("m3e-tabs",qb,[o("m3e-tab",{selected:"",for:"pkg-recent",onClick:k[5]||(k[5]=x=>te.value="recent")},p(r(i)("pkgTabRecent")),1),o("m3e-tab",{for:"pkg-recommended",onClick:k[6]||(k[6]=x=>te.value="recommended")},p(r(i)("pkgTabRecommended")),1),o("m3e-tab",{for:"pkg-installed",onClick:k[7]||(k[7]=x=>te.value="installed")},p(r(i)("pkgTabInstalled")),1),o("m3e-tab-panel",Rb,[S.value.has("recent")?Rt((f(),g("div",Ab,[o("div",Lb,[o("m3e-badge",zb,p(r(a)("pkgCountText",{count:P.value.length})),1)]),K.value?(f(),g("div",Ob,[k[16]||(k[16]=o("m3e-loading-indicator",null,null,-1)),o("span",null,p(r(i)("pkgListLoading")),1)])):(f(),g(Ee,{key:1},[P.value.length>0?(f(),g("m3e-list",Db,[(f(!0),g(Ee,null,Ue(P.value,x=>(f(),g("m3e-list-item",{key:x.name},[k[18]||(k[18]=o("span",{slot:"leading",class:"material-symbols-rounded"},"extension",-1)),Se(" "+p(x.name)+" ",1),o("span",Mb,p(r(a)("pkgInstalledAt",{time:x.time})),1),o("div",Nb,[Pe(x.name)?U("",!0):(f(),g("m3e-button",{key:0,variant:"filled",size:"extra-small",onClick:D=>Re(x.name)},[k[17]||(k[17]=o("span",{slot:"icon",class:"material-symbols-rounded"},"download",-1)),Se(" "+p(r(i)("loadPkg")),1)],8,Fb))])]))),128))])):(f(),at(yn,{key:1,icon:"history",text:r(i)("pkgRecentEmpty")},null,8,["text"]))],64))],512)),[[is,te.value==="recent"]]):U("",!0)]),o("m3e-tab-panel",Wb,[S.value.has("recommended")?Rt((f(),g("div",Bb,[o("div",Ub,[o("m3e-badge",jb,p(r(a)("pkgCountText",{count:ke.value.length})),1),u.value.trim()&&qe.value&&Object.keys(ge.value).length>0?(f(),g("span",Hb,p(r(a)("pkgSearchHint",{count:String(Object.keys(ge.value).length)})),1)):U("",!0)]),K.value?(f(),g("div",Gb,[k[19]||(k[19]=o("m3e-loading-indicator",null,null,-1)),o("span",null,p(r(i)("pkgListLoading")),1)])):(f(),g(Ee,{key:1},[ke.value.length>0?(f(),g("m3e-list",Vb,[(f(!0),g(Ee,null,Ue(ke.value,x=>(f(),g("m3e-list-item",{key:x.name},[k[21]||(k[21]=o("span",{slot:"leading",class:"material-symbols-rounded"},"extension",-1)),o("span",Kb,[Se(p(x.name)+" ",1),o("span",{class:Be(["pkg-source",`is-${x.source}`])},p(Ye(x)),3),x.version?(f(),g("span",Qb,p(Y(x)),1)):U("",!0)]),o("span",Yb,p(be(x)),1),o("div",Jb,[y.value.has(b(x.name))?(f(),g("span",Xb,p(r(i)("pkgReferencedHint")),1)):U("",!0),x.source!=="unsupported"?(f(),g("m3e-button",{key:1,variant:"filled",size:"extra-small",disabled:v.value.has(b(x.name)),onClick:D=>Re(x.name)},[k[20]||(k[20]=o("span",{slot:"icon",class:"material-symbols-rounded"},"download",-1)),Se(" "+p(v.value.has(b(x.name))?r(i)("installing"):r(i)("loadPkg")),1)],8,Zb)):(f(),g("span",{key:2,class:"pkg-unsupported",title:r(i)("pkgUnsupportedHint")},p(r(i)("pkgSourceUnsupported")),9,e1))])]))),128))])):(f(),at(yn,{key:1,icon:"inventory_2",text:r(i)("pkgNoAvailable")},null,8,["text"])),Z.value?(f(),g("p",t1,p(r(a)("pkgSearchTruncated",{count:String(Wr)})),1)):U("",!0)],64))],512)),[[is,te.value==="recommended"]]):U("",!0)]),o("m3e-tab-panel",n1,[S.value.has("installed")?Rt((f(),g("div",s1,[o("div",i1,[o("m3e-button",{variant:"text",size:"extra-small",onClick:k[8]||(k[8]=x=>$.value=!$.value)},[o("span",o1,p($.value?"visibility_off":"visibility"),1),Se(" "+p($.value?r(i)("pkgHideBuiltin"):r(i)("pkgShowBuiltin")),1)]),o("m3e-badge",a1,p(r(a)("pkgCountText",{count:J.value.length})),1)]),K.value?(f(),g("div",r1,[k[22]||(k[22]=o("m3e-loading-indicator",null,null,-1)),o("span",null,p(r(i)("pkgListLoading")),1)])):(f(),g(Ee,{key:1},[J.value.length>0?(f(),g("m3e-list",l1,[(f(!0),g(Ee,null,Ue(J.value,x=>(f(),g("m3e-list-item",{key:x.name},[k[24]||(k[24]=o("span",{slot:"leading",class:"material-symbols-rounded"},"extension",-1)),o("span",c1,[Se(p(x.name)+" ",1),x.version?(f(),g("span",u1,p(Y(x)),1)):U("",!0),x.source==="pypi"?(f(),g("span",d1,p(Ye(x)),1)):U("",!0)]),o("span",p1,p(be(x)),1),o("div",m1,[o("m3e-button",{variant:"outlined",size:"extra-small",onClick:D=>F(x.name)},[k[23]||(k[23]=o("span",{slot:"icon",class:"material-symbols-rounded"},"delete",-1)),Se(" "+p(r(i)("uninstall")),1)],8,f1)])]))),128))])):(f(),at(yn,{key:1,icon:"extension_off",text:ve.value>0?r(i)("pkgInstalledAllHidden"):r(i)("pkgNoInstalled")},null,8,["text"]))],64))],512)),[[is,te.value==="installed"]]):U("",!0)])]),je(gn,{open:!!_e.value,onCancel:k[10]||(k[10]=x=>_e.value=null),onClosed:k[11]||(k[11]=x=>_e.value=null)},{header:Xe(()=>[o("span",h1,[k[25]||(k[25]=o("span",{class:"material-symbols-rounded pkg-dialog-icon"},"download",-1)),o("span",g1,p(r(i)("pkgConfirmTitle")),1)])]),actions:Xe(()=>[o("div",b1,[o("m3e-button",{variant:"text",size:"small",onClick:k[9]||(k[9]=x=>_e.value=null)},p(r(i)("cancel")),1),o("m3e-button",{variant:"filled",size:"small",onClick:ze},p(r(i)("pkgConfirmInstall")),1)])]),default:Xe(()=>[o("p",v1,p(ue.value),1),o("p",y1,p(r(i)("pkgConfirmRisk")),1)]),_:1},8,["open"])]))}}),x1=pt(w1,[["__scopeId","data-v-41ac9b85"]]),k1={id:"stage1",title:"Python 基础语法",icon:"auto_stories",topics:[{id:"p1_home",title:"教程导览",stage:"Python 基础语法",summary:"教程的阶段划分、学习顺序与示例运行方式。",content:{overview:"本教程以 Python 3 为基准，面向没有编程基础的读者，内容按语法、容器、控制流、函数与对象、标准库、数据可视化六个阶段组织。每一节包含概念说明、语法规则、可运行示例和常见错误，建议按顺序学习，并在编辑器中修改示例、观察输出变化。",sections:[{heading:"教程结构与学习路径",text:"六个阶段按知识依赖关系排列。前一阶段的内容会在后一阶段反复使用，跳过基础部分容易在后续示例中遇到无法理解的语法。",table:{headers:["阶段","主要内容","学习目标"],rows:[["阶段 1 基础语法","解释器、变量、数据类型、字符串、运算符","能读懂并编写简单的顺序执行程序"],["阶段 2 容器","列表、元组、集合、字典及常用操作","能组织、查找和批量处理数据"],["阶段 3 控制流","条件判断、循环、输入输出、格式化","能编写带分支和重复逻辑的完整脚本"],["阶段 4 函数与对象","函数、作用域、类、继承、迭代器","能封装代码并设计简单的对象模型"],["阶段 5 标准库","模块、文件、异常、日期、正则、JSON、pip","能使用官方模块解决实际问题"],["阶段 6 数据可视化","Matplotlib 与 Seaborn 基础","能把数据绘制成常见统计图表"]]}},{heading:"示例与运行方式",text:"教程中的代码块都可以载入编辑器运行。示例默认使用 Python 3 语法，包括 `print()` 函数、`f-string` 格式化和真正的除法。运行结果会显示在终端面板；出现报错时，先阅读异常类型和最后一行提示，再定位到对应代码行。\n\n阅读示例时建议先预测输出，再运行核对。修改参数、替换数据、故意制造错误，都是理解语法规则的有效方式。",code:`# 第一个可运行示例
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
print(f"应付: {payable:.2f}")`,takeaways:["运算符分为算术、比较、赋值、逻辑、成员、身份和位运算","/ 返回浮点数，`//` 返回整除结果，`%` 的符号与除数一致","`and` 和 `or` 返回操作数本身，并具有短路特性","优先级不确定时使用括号，既安全又易读"],tips:["不要用 `is` 比较数值或字符串，`is` 只适合判断 `None` 和单例对象。","复合赋值运算符会先计算右侧，再与左侧当前值运算。"]}}]},T1={id:"stage2",title:"Python 容器",icon:"dataset",topics:[{id:"p2_list",title:"列表 list",stage:"Python 容器",summary:"列表的创建、切片、增删改查、排序与嵌套结构。",content:{overview:"列表是有序、可变的序列，用方括号创建，元素之间用逗号分隔。列表可以保存任意类型的对象，支持索引、切片、增删改查、排序和推导式，是 Python 中使用频率最高的容器。",sections:[{heading:"创建、索引与切片",text:"列表按位置编号，索引从 0 开始，负数索引从末尾计数。切片语法与字符串一致，区间左闭右开，返回一个新列表。切片可以读取子列表，也可以批量替换或删除元素；省略起止位置时分别表示从头和到尾。",table:{headers:["写法","含义","示例 nums = [10, 20, 30, 40]","结果"],rows:[["`nums[0]`","第一个元素","`nums[0]`","10"],["`nums[-1]`","最后一个元素","`nums[-1]`","40"],["`nums[1:3]`","索引 1 到 2","`nums[1:3]`","[20, 30]"],["`nums[:2]`","前两个元素","`nums[:2]`","[10, 20]"],["`nums[::2]`","隔一个取一个","`nums[::2]`","[10, 30]"],["`nums[::-1]`","反转列表","`nums[::-1]`","[40, 30, 20, 10]"]]},code:`nums = [10, 20, 30, 40]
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
print(inventory)`,takeaways:["`del` 删除名称绑定或容器元素，不保证立即释放对象","空值、零值和空容器判定为 `False`","条件判断直接使用容器本身，比比较长度更简洁","区分 `None` 与空容器时使用 `is None`"],tips:["遍历字典并删除键时，先复制键列表或使用字典推导式生成新字典。","`del` 列表切片会直接修改原列表，操作前确认是否需要保留原数据。"]}}]},S1={id:"stage3",title:"Python 控制流",icon:"alt_route",topics:[{id:"p3_ifelse",title:"条件判断 if / else",stage:"Python 控制流",summary:"`if`、`elif`、`else` 的分支结构、条件表达式与模式匹配。",content:{overview:"条件判断让程序根据表达式的真假选择执行路径。`if` 语句检查一个条件，条件成立时执行对应代码块；`elif` 提供额外分支；`else` 处理所有条件都不成立的情况。多个分支互斥，只有第一个成立的分支会被执行。",sections:[{heading:"基本语法与执行顺序",text:"`if`、`elif`、`else` 后面必须写冒号，子代码块通过缩进划分。解释器自上而下依次判断条件，遇到第一个为真的分支就执行该分支，并跳过其余分支。`elif` 可以出现多次，`else` 最多一次且必须放在最后。条件表达式可以是比较运算、逻辑运算，也可以直接使用对象本身。",code:`score = 88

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
print("value is None:", value is None)`,takeaways:["`==` 比较值，`is` 比较是否为同一个对象","判断 `None`、`True`、`False` 使用 `is`","小整数缓存和字符串驻留属于实现细节，不能依赖","重写 `__eq__` 时应同时考虑 `__hash__`"],tips:["不要用 `is` 比较数值或字符串，结果依赖解释器实现。","判断容器是否为空使用 `if not items:`，不要与 `None` 混用。"]}}]},E1={id:"stage4",title:"Python 函数与对象",icon:"code_off",topics:[{id:"p4_functions",title:"函数定义",stage:"Python 函数与对象",summary:"函数的定义、参数类型、参数传递、默认值与返回值。",content:{overview:"函数是把一段完成特定任务的代码封装起来的结构。定义一次后可以在不同位置反复调用，通过参数接收输入，通过返回值输出结果。函数让程序可以拆分、复用和单独测试，是组织代码的基本单位。",sections:[{heading:"定义与调用",text:"函数以 `def` 开头，后接函数名、圆括号和冒号，函数体缩进。函数名应使用小写加下划线的动词或动宾短语。函数第一行的字符串是文档字符串，可以通过 `__doc__` 或 `help()` 查看。`return` 结束函数并返回结果，没有 `return` 或 `return` 后没有表达式时返回 `None`。",code:`def greet(name):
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
print(average([]))`,takeaways:["类型注解标注预期类型，运行时不会强制检查","`Optional` 表示可为 `None`，`Union` 表示多种类型之一","`list[int]`、`dict[str, int]`、`Callable` 用于容器和函数","静态检查工具才能发现注解与实际使用不一致的问题"],tips:["公开函数优先标注参数和返回值，内部短函数可以酌情省略。","注解使用具体类型，避免大量 `Any` 让检查失去意义。"]}}]},I1={id:"stage5",title:"Python 标准库",icon:"folder_zip",topics:[{id:"p5_modules",title:"模块与 import",stage:"Python 标准库",summary:"模块与包的导入方式、`__name__`、搜索路径和常用标准库。",content:{overview:"模块是包含 Python 代码的 `.py` 文件，包是包含多个模块的目录。通过 `import` 语句可以把模块中的函数、类和变量引入当前命名空间，实现代码拆分和复用。标准库、第三方库和自己编写的文件都以模块的形式组织。",sections:[{heading:"import 的几种写法",text:"`import module` 导入整个模块，通过模块名访问其中的成员；`from module import name` 只导入指定成员，使用时不需要模块前缀；`as` 可以为模块或成员起别名，常用于缩短长名称或避免冲突。导入多个成员时用逗号分隔，不建议使用 `from module import *`，因为它会污染命名空间且难以追踪来源。",code:`import math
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
    print("目录文件:", [p.name for p in root.rglob("*") if p.is_file()])`,takeaways:["`os.path.join` 按平台拼接路径，`pathlib` 使用 / 运算符","`os.walk` 递归遍历目录，`pathlib` 的 `rglob` 更简洁","删除操作不可恢复，执行前确认路径","调用外部程序使用 `subprocess`，而不是 `os.system`"],tips:["新代码优先使用 `pathlib`，路径拼接和状态判断更直观。","处理用户提供的路径时使用 `resolve()` 并校验是否在预期目录内。"]}}]},P1={id:"stage6",title:"Python 数据可视化",icon:"analytics",subcategories:[{id:"matplotlib_sub",title:"Python Matplotlib",topics:[{id:"p6_mpl_intro",title:"Matplotlib 概览",stage:"Python 数据可视化 > Python Matplotlib",summary:"Matplotlib 是 Python 最常用的绘图库，用函数调用把数据转换为折线图、柱状图等图表。",content:{overview:"Matplotlib 是 Python 最常用的绘图库，能把数据画成折线图、柱状图、饼图等。绘图过程不需要了解底层图形学，通过函数调用即可把数据转换为图形。",sections:[{heading:"Matplotlib 核心优势",text:`记录一周每天的气温后，折线图能直接呈现变化趋势：哪一天升温、哪一天降温。Matplotlib 负责把数据转换为图形。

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
print("seaborn 默认样式更简洁")`,tips:["Seaborn 依赖 Matplotlib，掌握本节的 plt 写法后再使用 Seaborn 更顺畅。"]}}]}]},C1=[k1,T1,S1,E1,I1,P1],$1={id:"ref_stage1",title:"语言速查",icon:"menu_book",topics:[{id:"ref_operators",title:"运算符与优先级",stage:"Python 参考手册 > 运算符",kind:"reference",summary:"算术、比较、逻辑、位运算一表查全，附优先级高到低。",content:{overview:"运算符按功能分几类：算数、比较、逻辑、位运算与赋值。查用法看下表，表达式里分不清先算哪个就看优先级（同一行内从左到右，括号优先）。",sections:[{text:"算术与赋值运算符：",table:{headers:["运算符","写法示例","说明"],rows:[["+ - * /","a + b","加、减、乘、除（结果是浮点数）"],["//","7 // 2 → 3","整除，向下取整"],["%","7 % 2 → 1","取余数"],["**","2 ** 10 → 1024","幂运算"],["+= -= *= /=","a += 1","运算后赋值；另有 //= %= **="],[":=","`if (n := len(a)) > 2:`","海象运算符：赋值并返回该值（3.8+）"]]}},{text:"比较与逻辑运算符（结果都是 `True` / `False`）：",table:{headers:["运算符","写法示例","说明"],rows:[["== !=","`a == b`","相等 / 不相等（比较值）"],["> < >= <=","`a >= b`","大小比较（可用于字符串、列表按字典序）"],["is / is not","a is None","是否是同一个对象（判断 None 一律用 is）"],["in / not in","x in [1, 2]","成员检测：元素在容器 / 字符串里"],["and or not","a and b","逻辑与 / 或 / 非，支持短路求值"]]}},{text:"位运算符（把整数当二进制处理）：",table:{headers:["运算符","说明"],rows:[["&","按位与：同为 1 才是 1"],["|","按位或：有一个 1 就是 1"],["^","按位异或：不同为 1"],["~","按位取反：~x 等于 -x - 1"],["<< >>","左移 / 右移，x << 1 相当于 x * 2"]]}},{text:"优先级从高到低（只列常用）：括号 `()` → 幂 `**` → 一元 `~ + -` → 乘除 `* / // %` → 加减 `+ -` → 移位 `<< >>` → 位与 `&` → 位异或 `^` → 位或 `|` → 比较 `== != < > <= >= in is` → 逻辑非 `not` → 逻辑与 `and` → 逻辑或 `or` → 赋值 `= += …`。记不住就加括号，可读性也更好。"}]}},{id:"cmd_keywords",title:"关键字速查",stage:"Python 参考手册 > 保留关键字",kind:"reference",summary:"关键字是 Python 的「规定动作」，37 个词先混个眼熟。",content:{overview:"关键字（Keywords）是 Python 预留的特殊单词，比如 `if`、`for`、`while`、`def`。它们有固定的语法含义，不能拿来当变量名或函数名。按下方分类合计共有 37 个。",sections:[{text:"通过 `import keyword; print(keyword.kwlist)` 可实时获取完整列表，按功能分类如下：",table:{headers:["功能分类","包含关键字","功能简述"],rows:[["逻辑与单例","False, True, None","布尔真值与空对象单例"],["条件控制","if, elif, else","多分支流程控制"],["循环控制","for, while, break, continue, pass","循环、跳出与空占位"],["函数与类","def, return, lambda, class","定义函数、匿名函数与类"],["异常处理","try, except, finally, raise, assert","捕获异常、抛出错误、断言"],["模块导入","import, from, as","导入模块、提取符号与别名"],["作用域","global, nonlocal, del","声明作用域与删除引用"],["逻辑运算","and, or, not, in, is","布尔运算、成员与身份检测"],["上下文管理","with","自动资源清理释放"],["协程生成","async, await, yield","异步协程、生成器产出"],["模式匹配","match, case","结构模式匹配（3.10+）"]]}},{text:"关键字是 Python 保留词，不能当变量名；常用关键字：`if`、`for`、`while`、`def`、`return`、`import`、`class`；用 `keyword.kwlist` 可以查看全部 37 个。"}]}},{id:"cmd_builtins",title:"内建函数速查",stage:"Python 参考手册 > 内置函数全集",kind:"reference",summary:"内建函数是 Python 自带的「常用工具」，开箱即用。",content:{overview:"内置函数（Built-in Functions）是 Python 启动时就准备好的工具函数，不用 `import` 直接用，比如 `print()`、`len()`、`int()`、`max()`。",sections:[{text:"按功能领域分类整理最常用的内置函数：",table:{headers:["分类","内置函数","功能说明"],rows:[["数值计算","abs, divmod, pow, round, sum, max, min","绝对值、商余、乘方、四舍五入、求和、极值"],["类型转换","int, float, str, bool, list, tuple, set, dict, bytes, chr, ord, hex, oct, bin","标量与容器类型转换、进制转换"],["对象反射","type, isinstance, issubclass, id, hash, getattr, setattr, hasattr, dir, vars, callable, repr","类型检测、内存地址、动态属性访问"],["迭代容器","len, range, enumerate, zip, map, filter, iter, next, sorted, reversed, all, any, slice","容器长度、索引配对、迭代器创建与取下一个、映射过滤、排序"],["输入输出","print, input, open, help, format","控制台打印、输入、文件、格式化"],["代码执行","eval, exec, compile, globals, locals, super, breakpoint","动态执行、作用域、继承调用"],["类与描述符","property, classmethod, staticmethod","把方法当属性访问、定义类方法与静态方法"]]}},{text:"易混淆函数对比：`sorted()` 返回新列表、不修改原数据，`list.sort()` 原位修改；`map()` 与列表推导式相比后者可读性更好，多数场景推荐推导式；类型判断优先用 `isinstance()`，它会考虑继承关系。"},{text:"安全警告：`eval()` 和 `exec()` 会把字符串当作 Python 代码直接执行。不要对不可信输入使用，有代码注入风险——只要字符串来自用户、文件或网络，攻击者就可以借它执行任意代码。学习调试时只在自己写死的字符串上使用。"},{text:"`print()` 输出、`len()` 长度、`type()` 查类型、`int()` / `str()` 转换、`max()` / `min()` 求最值；全部内置函数用 `dir(builtins)` 或 `help()` 查看。"}]}},{id:"ref_exceptions",title:"内建异常速查",stage:"Python 参考手册 > 异常类型",kind:"reference",summary:"报错信息里的异常名在这里查：是什么错、通常由什么引起。",content:{overview:"程序报错时，最后一行给出异常类型和说明。所有内建异常都继承自 `BaseException`，平时捕获用的是它的子类 `Exception`。下表按出现频率列出常见异常。",sections:[{text:"最常遇到的异常：",table:{headers:["异常类型","典型触发","处理建议"],rows:[["SyntaxError","代码写法不合法，如括号没闭合、缺冒号","按提示行号改语法，无法被 try 捕获"],["IndentationError","缩进不一致或多/少空格","统一用 4 个空格，检查报错行的上一行"],["NameError","用了未定义的变量或函数名","检查拼写、是否忘记赋值或 import"],["TypeError",'类型不匹配，如 "1" + 1','先转换类型：`int("1")` + 1'],["ValueError",'类型对但值不对，如 `int("abc")`',"校验输入内容，或改用带默认值的转换"],["KeyError","字典取了不存在的键","用 `dict.get(key, 默认值)` 或先 in 判断"],["IndexError","列表下标越界","检查长度，或用切片 / 负索引"],["AttributeError","对象没有这个属性或方法","检查对象类型与方法名拼写"],["ZeroDivisionError","除以 0 或取余 0","计算前判断分母是否为 0"],["FileNotFoundError","打开不存在的文件","先检查路径，或用 `os.path.exists` 判断"],["ModuleNotFoundError","import 了未安装的模块","pip install 对应包，或检查模块名"],["ImportError","模块存在但导入的成员不存在","检查 from … import 的成员名"],["PermissionError","没有权限读写目标文件","换路径、以管理员运行或检查文件占用"],["UnicodeDecodeError","解码文本时编码不符",'`open(..., encoding="utf-8")` 明确指定编码'],["`json.JSONDecodeError`","JSON 字符串解析失败（ValueError 子类）","先校验字符串，或用 try 包住解析"],["KeyboardInterrupt","用户按 Ctrl+C 中断程序","一般不必捕获，交给程序退出"]]}},{text:"异常层级（常用部分）：`BaseException` → `Exception` → （`ArithmeticError` → `ZeroDivisionError`、`LookupError` → `IndexError` / `KeyError`、`OSError` → `FileNotFoundError` / `PermissionError`、`ValueError` → `UnicodeError`）。捕获时优先写具体异常名，最后才用 `except Exception` 兜底。"}]}}]},q1={id:"ref_stage2",title:"容器方法速查",icon:"category",topics:[{id:"ref_str_methods",title:"字符串方法",stage:"Python 参考手册 > 字符串方法",kind:"reference",summary:"`str` 的查找、切分、拼接、大小写与格式方法一表查全。",content:{overview:"字符串一旦创建就不能改，所有「修改」方法都返回新字符串（原字符串不动）。下表按用途分组，示例里的 s 是任意字符串。",sections:[{text:"查找与判断：",table:{headers:["方法","示例","说明"],rows:[["`s.find(sub)`",'"abc".find("b") → 1',"返回首次出现的下标，找不到返回 -1"],["`s.index(sub)`",'"abc".index("b") → 1',"同 find，但找不到会抛 ValueError"],["`s.count(sub)`",'"aab".count("a") → 2',"统计子串出现次数"],["`s.startswith(x)`",'"abc".startswith("ab") → True',"是否以 x 开头（可传元组匹配多个）"],["`s.endswith(x)`",'"a.py".endswith(".py") → True',"是否以 x 结尾"],["`s.isdigit()`",'"123".isdigit() → True',"是否全是数字字符（还有 isalpha / isalnum / isspace）"]]}},{text:"切分、拼接与清理：",table:{headers:["方法","示例","说明"],rows:[["`s.split(sep)`",'"a,b".split(",") → ["a", "b"]',"按分隔符切分成列表；不传参数按任意空白切"],["`s.rsplit(sep, n)`",'"a,b,c".rsplit(",", 1) → ["a,b", "c"]',"从右侧切分，最多切 n 次"],["`s.splitlines()`",'"a\\nb".splitlines() → ["a", "b"]',"按行切分，不保留换行符"],["`sep.join(iter)`",'",".join(["a","b"]) → "a,b"',"用 sep 把字符串序列拼成一个字符串（元素必须都是字符串）"],["`s.strip()`",'" x ".strip() → "x"',"去掉两端空白；还有 lstrip / rstrip"],["`s.strip(chars)`",'"xxaxx".strip("x") → "a"',"去掉两端出现的指定字符集合"],["`s.replace(a, b)`",'"aXa".replace("X", "-") → "a-a"',"替换全部；第三参数可限制次数"]]}},{text:"大小写与对齐：",table:{headers:["方法","示例","说明"],rows:[["`s.upper()` / `s.lower()`",'"aB".upper() → "AB"',"转大写 / 转小写"],["`s.title()`",'"hello world".title() → "Hello World"',"每个单词首字母大写"],["`s.capitalize()`",'"hello".capitalize() → "Hello"',"仅首字母大写，其余变小写"],["`s.casefold()`",'"STRASSE".casefold()',"更彻底的小写（比较时用，可配 ==）"],["`s.zfill(n)`",'"7".zfill(3) → "007"',"左侧补 0 到总长 n"],["`s.center(n)` / ljust / rjust",'"x".center(3, "-") → "-x-"',"居中 / 左对齐 / 右对齐填充"],["`s.removeprefix(x)` / `removesuffix(x)`",'"a.py".removesuffix(".py") → "a"',"去前缀 / 去后缀（3.9+）"]]}},{text:'格式化：`f-string` 里 `{值:格式}` 冒号后可跟格式符 —— 保留小数 `f"{3.14159:.2f}" → "3.14"`、百分比 `f"{0.256:.1%}" → "25.6%"`、千分位 `f"{1234567:,}" → "1,234,567"`、补零对齐 `f"{7:03d}" → "007"`、进制 `f"{255:x}" → "ff"`。旧的 `%` 格式化和 `str.format()` 写法在旧代码里常见，新代码统一用 `f-string`。'}]}},{id:"ref_list_methods",title:"列表与元组方法",stage:"Python 参考手册 > 列表 / 元组方法",kind:"reference",summary:"列表增删改查与排序、元组的两个方法，附切片写法。",content:{overview:"列表（`list`）可增删改，方法都是「原位修改」不返回新列表（返回 `None`）；元组（`tuple`）不可变，只有 `count` 与 `index` 两个方法。下表里的 lst 指任意列表。",sections:[{text:"增删改：",table:{headers:["方法","示例","说明"],rows:[["`lst.append(x)`","`lst.append(4)`","在末尾追加一个元素"],["`lst.extend(it)`","`lst.extend([4, 5])`","把另一个可迭代对象的元素逐个追加"],["`lst.insert(i, x)`",'`lst.insert(0, "a")`',"在下标 i 处插入 x"],["`lst.remove(x)`","`lst.remove(3)`","删除第一个等于 x 的元素，没有则报 ValueError"],["`lst.pop(i)`","`lst.pop()` / `lst.pop(0)`","弹出并返回下标 i 的元素（默认最后一个）"],["`lst.clear()`","`lst.clear()`","清空列表"],["`del lst[i]`","`del lst[1:3]`","按切片删除（del 语句，不是方法）"]]}},{text:"查找、统计与排序：",table:{headers:["方法 / 函数","示例","说明"],rows:[["`lst.index(x)`","`lst.index(3)`","返回 x 的下标，找不到抛 ValueError"],["`lst.count(x)`","`lst.count(3)`","统计出现次数"],["x in lst","3 in lst → True","成员判断（比 index 更适合只判断有无）"],["`lst.sort()`","`lst.sort(reverse=True)`","原位排序；key= 指定比较依据，如 `key=len`"],["`sorted(lst)`","`sorted(lst, key=str.lower)`","返回排序后的新列表，原列表不动"],["`lst.reverse()`","`lst.reverse()`","原地反转；重新排序用 `lst[::-1]` 拿新列表"],["`lst.copy()`","`b = lst.copy()`","浅拷贝（b 与 lst 是两份独立列表）"],["len / sum / min / max","`sum(lst)`, `max(lst)`","内置函数：长度、求和、极值（数值序列）"]]}},{text:"元组的方法只有两个：`t.count(x)` 统计出现次数、`t.index(x)` 返回下标。元组不可变，但可以整体解包 `a, b = t`、用 `tuple(lst)` / `list(t)` 与列表互转；单元素元组要写 `(x,)`（逗号不能省）。"},{text:"切片写法 `seq[start:stop:step]`：`lst[1:3]` 取下标 1、2；`lst[:3]` 前三个；`lst[-2:]` 最后两个；`lst[::2]` 隔一个取一个；`lst[::-1]` 反转。切片返回新序列，越界不报错（自动截断）。"}]}},{id:"ref_dict_methods",title:"字典方法",stage:"Python 参考手册 > 字典方法",kind:"reference",summary:"字典取值、遍历、合并与删除的常用方法与安全写法。",content:{overview:"字典（`dict`）是键值对集合，键必须可哈希（数字、字符串、元组；列表不行）。取不存在的键会抛 `KeyError`，遍历时的顺序与插入顺序一致（3.7+）。下表里的 d 指任意字典。",sections:[{text:"取值与安全访问：",table:{headers:["方法 / 写法","示例","说明"],rows:[["`d[key]`",'`d["name"]`',"按键取值，键不存在抛 KeyError"],["`d.get(key)`",'`d.get("age", 0)`',"取值，不存在返回 None（或指定的默认值）"],["key in d",'"age" in d → True',"判断键是否存在"],["`d.setdefault(k, v)`",'`d.setdefault("tags", [])`',"键存在就返回其值；不存在先写入 v 再返回"],["`d.keys()`","list(d.keys())","所有键的视图（可直接遍历，也能转列表）"],["`d.values()`","sum(d.values())","所有值的视图"],["`d.items()`","`for k, v in d.items():`","键值对视图，遍历字典的标准写法"]]}},{text:"增删改与合并：",table:{headers:["方法 / 写法","示例","说明"],rows:[["`d[k]` = v",'`d["age"]` = 18',"新增或覆盖键值"],["`d.update(other)`",'`d.update({"a": 1})`',"把另一个字典（或键值对序列）并入，同键覆盖"],["`d.pop(key)`",'`d.pop("age", None)`',"弹出并返回该键的值；给默认值可避免 KeyError"],["`d.popitem()`","`d.popitem()`","弹出最后一个插入的键值对（3.7+ 后进先出）"],["`del d[key]`",'`del d["age"]`',"按键删除，不存在抛 KeyError"],["`d.clear()`","`d.clear()`","清空字典"],["`d.copy()`","`b = d.copy()`","浅拷贝（内层对象仍是同一个）"],["`{**d1, **d2}`","`merged = {**d1, **d2}`","合并成新字典（不修改原字典）；3.9+ 也可写 `d1 | d2`"],["`dict.fromkeys(it, v)`",'`dict.fromkeys("ab", 0)`',"用序列做键批量建字典，值默认为 None"]]}},{text:'嵌套取值链：`data.get("user", {}).get("name", "")` —— 对可能缺字段的接口数据，逐层 `get` 比层层判断更简洁。需要修改嵌套结构时要先取出再改，直接对 `d.get(k)` 的结果赋值不会写回字典。'}]}},{id:"ref_set_methods",title:"集合方法",stage:"Python 参考手册 > 集合方法",kind:"reference",summary:"去重、交并差与子集判断：集合方法和对应的运算符写法。",content:{overview:"集合（`set`）是一组无序、不重复的元素，适合去重和集合运算；要判断「有没有」比列表快得多。元素必须可哈希。表里的 s 指任意集合，每个方法都有对应的运算符写法。",sections:[{text:"增删：",table:{headers:["方法","示例","说明"],rows:[["`s.add(x)`","`s.add(3)`","添加一个元素"],["`s.update(it)`","`s.update([4, 5])`","批量添加可迭代对象里的元素"],["`s.discard(x)`","`s.discard(3)`","删除元素，不存在也不报错（推荐）"],["`s.remove(x)`","`s.remove(3)`","删除元素，不存在抛 KeyError"],["`s.pop()`","`s.pop()`","随机弹出一个元素（集合无序，别依赖具体是哪个）"],["`s.clear()`","`s.clear()`","清空集合"]]}},{text:"集合运算（方法与运算符等价）：",table:{headers:["方法","运算符","说明"],rows:[["`s.union(t)`","s | t","并集：两边的元素合在一起"],["`s.intersection(t)`","s & t","交集：两边都有的元素"],["`s.difference(t)`","s - t","差集：在 s 里但不在 t 里"],["`s.symmetric_difference(t)`","s ^ t","对称差：只在其中一边出现的元素"],["`s.issubset(t)`","`s <= t`","s 是不是 t 的子集"],["`s.issuperset(t)`","`s >= t`","s 是不是 t 的超集（包含 t 全部元素）"],["`s.isdisjoint(t)`","—","两边有没有交集（无交集为 True）"],["`s.update(t)` / intersection_update 等","s |= t 等","带 _update 后缀的是「原位更新」版本，直接改 s"]]}},{text:"常见用法：去重 `set(lst)`（顺序会变，要保序用 `dict.fromkeys(lst)`）；快速判断交集 `if set(a) & set(b):`；集合推导式 `{x * 2 for x in range(5)}`。不可变版本是 `frozenset`，可以当字典的键。"}]}}]},R1={id:"ref_stage3",title:"标准库 API",icon:"library_books",topics:[{id:"ref_file_io",title:"文件与路径",stage:"Python 参考手册 > 文件与路径",kind:"reference",summary:"`open` 模式、文件对象方法、`os.path` 与 `pathlib` 常用接口。",content:{overview:"文件操作三步：`open` 打开 → 读或写 → 关闭。用 `with` 语句可以自动关闭，出错也不漏。路径用 `pathlib` 或 `os.path` 处理，别手拼斜杠。",sections:[{text:'`open` 的常用模式（`open(路径, 模式, encoding="utf-8")`，读写文本一律显式写 `utf-8`）：',table:{headers:["模式","含义","文件不存在时"],rows:[['"r"',"只读文本（默认）","抛 FileNotFoundError"],['"w"',"只写文本，清空原内容","新建文件"],['"a"',"追加文本，写到末尾","新建文件"],['"x"',"独占创建，已存在则报错","新建文件"],['"rb" / "wb"',"二进制读 / 写（图片、压缩包等）","同 r / w"],['"r+"',"读写，不清空（谨慎用，写入位置与长度都会影响原文件）","抛 FileNotFoundError"]]}},{text:"文件对象的方法：",table:{headers:["方法","说明"],rows:[["`f.read()`","读入全部内容返回字符串（大文件慎用）"],["`f.read(n)`","读入最多 n 个字符"],["`f.readline()`","读一行（含换行符），到末尾返回空字符串"],["`f.readlines()`","读入所有行，返回列表（每行含换行符）"],["`for line in f:`","逐行迭代 —— 处理大文件的标准写法，内存友好"],["`f.write(s)`","写入字符串，返回写入的字符数"],["`f.writelines(lines)`","把字符串序列依次写入（不自动加换行）"],["`f.seek(pos)` / `f.tell()`","移动读写位置 / 返回当前位置（按字节计）"],["`f.flush()`","立刻把缓冲区写入磁盘"],["`f.closed` / `f.name`","是否已关闭 / 文件名"]]}},{text:"`os.path` 常用（返回字符串路径）：",table:{headers:["接口","说明"],rows:[["`os.path.join(a, b)`","按当前系统拼接路径，自动处理分隔符"],["`os.path.exists(p)`","路径（文件或目录）是否存在"],["`os.path.isfile(p)` / `isdir(p)`","是不是文件 / 是不是目录"],["`os.path.basename(p)` / `dirname(p)`","取文件名 / 取所在目录"],["`os.path.splitext(p)`",'拆扩展名：("a.py" → ("a", ".py"))'],["`os.path.abspath(p)`","转成绝对路径"],["`os.path.getsize(p)` / `getmtime(p)`","文件大小（字节）/ 最后修改时间戳"]]}},{text:"`pathlib` 常用（面向对象的 `Path`，推荐新代码使用）：",table:{headers:["写法","说明"],rows:[['`Path("data")` / "a.txt"',"用 / 拼路径，跨平台"],["`p.exists()` / `is_file()` / `is_dir()`","判断存在与类型"],['`p.read_text(encoding="utf-8")`',"一次读入全文（同理 write_text）"],["`p.read_bytes()` / `write_bytes(b)`","二进制读写"],["`p.name` / `p.stem` / `p.suffix`","文件名 / 去扩展名 / 扩展名"],["`p.parent`","上级目录（Path 对象）"],["`p.iterdir()`","遍历目录内容（文件与子目录）"],['`p.glob("*.csv")`',"按通配符找文件（rglob 递归）"],["`p.mkdir(parents=True, exist_ok=True)`","建目录，父目录一并建、已存在不报错"],["`p.unlink()` / `p.rename(new)`","删除文件 / 重命名或移动"]]}}]}},{id:"ref_data_formats",title:"JSON 与日期时间",stage:"Python 参考手册 > 数据格式",kind:"reference",summary:"`json` 编解码接口与 `datetime` 常用方法。",content:{overview:"`json` 模块负责在「JSON 文本」和「Python 字典/列表」之间转换；`datetime` 模块处理日期时间。两个模块都要先 `import`。",sections:[{text:"`json` 模块（`json` 与 Python 类型对应：对象↔`dict`、数组↔`list`、字符串↔`str`、数字↔`int/float`、`true/false`↔`True/False`、`null`↔`None`）：",table:{headers:["接口","说明"],rows:[["`json.loads(s)`","把 JSON 字符串解析成 Python 对象"],["`json.dumps(obj)`","把 Python 对象序列化成 JSON 字符串"],["`json.dumps(obj, ensure_ascii=False)`","保留中文原文（默认会把中文转成 \\uXXXX）"],["`json.dumps(obj, indent=2)`","缩进美化，便于阅读与调试"],["`json.load(f)` / `json.dump(obj, f)`","直接读写文件对象（配合 open 使用）"],["`json.dumps(obj, sort_keys=True)`","键排序输出，方便对比两次结果"]]}},{text:"`datetime` 常用（`from datetime import datetime, date, timedelta`）：",table:{headers:["接口","说明"],rows:[["`datetime.now()`","当前本地日期时间"],["`datetime(2026, 10, 8, 9, 30)`","按年月日时分秒构造"],["`datetime.strptime(s, fmt)`","按格式解析字符串 → 时间对象"],['`dt.strftime("%Y-%m-%d %H:%M")`',"时间对象 → 格式化字符串"],["`dt.year` / month / day / hour / minute / second","取各字段；`dt.weekday()` 周几（周一 0）"],["`dt.date()` / `dt.time()`","取出日期部分 / 时间部分"],["`timedelta(days=3, hours=2)`","时间差对象；dt ± timedelta 直接算前后时间"],["dt2 - dt1","两个时间相减得到 timedelta（.days / .total_seconds()）"],["`dt.isoformat()`","转成 ISO 8601 字符串（接口常用）"],["`date.today()`","只要日期时用 date"]]}},{text:"常用格式符：`%Y` 四位年、`%m` 月、`%d` 日、`%H` 时（24 制）、`%M` 分、`%S` 秒、`%A` 星期全名、`%j` 一年第几天。解析用户输入或接口时间时先 `strptime`，输出给人看再 `strftime`；只要时间的先后比较，直接比较 `datetime` 对象即可，不要比字符串。"}]}},{id:"ref_re_module",title:"正则表达式 re",stage:"Python 参考手册 > 正则表达式",kind:"reference",summary:"`re` 的匹配接口与常用元字符速查。",content:{overview:'`re` 模块按「模式字符串」在文本里查找、替换。接口分两类：模块级函数（`re.match` 等，缓存编译结果）与预编译对象（`re.compile` 后复用，循环里更快）。模式串建议一律写 r"..." 原始字符串，避免反斜杠被转义。',sections:[{text:"匹配接口：",table:{headers:["接口","说明"],rows:[["`re.match(p, s)`","只从开头匹配，返回 Match 或 None"],["`re.search(p, s)`","扫描全文，返回第一个匹配"],["`re.findall(p, s)`","返回所有匹配（无分组时是字符串列表）"],["`re.finditer(p, s)`","返回匹配对象的迭代器（要取位置信息时用）"],["`re.sub(p, repl, s)`","替换全部匹配；repl 可以是字符串或函数"],["`re.split(p, s)`","按模式切分字符串"],["`re.compile(p)`","预编译：`pat = re.compile(p)` 后 `pat.search(s)` / `pat.findall(s)`"],["`m.group(n)` / `m.groups()`","取第 n 个分组 / 全部组；`m.group(0)` 是整个匹配"],["`m.start()` / `m.end()` / `m.span()`","匹配在原串中的起止下标"]]}},{text:"常用元字符与语法（模式串里写这些）：",table:{headers:["写法","含义"],rows:[[".","任意字符（默认不含换行）"],["^ / $","行首 / 行尾（配合 `re.M` 可匹配每行）"],["* + ?","前一项 0 次或多次 / 1 次或多次 / 0 或 1 次"],["{n} {n,} {n,m}","恰好 n 次 / 至少 n 次 / n 到 m 次"],["[]","字符集合：[abc]、[a-z0-9]、[^0-9]（取反）"],["|","或：cat|dog"],["()","分组，也是捕获（?:...) 只分组不捕获"],["\\d \\D","数字 / 非数字"],["\\w \\W","字母数字下划线 / 其反集"],["\\s \\S","空白（空格、制表、换行）/ 非空白"],["\\b","单词边界（\\bword\\b 精确匹配单词）"],["\\. \\\\","转义：匹配字面量 . 与 \\"]]}},{text:"常用修饰符（写成 `re.search(p, s, re.I | re.M)` 或在模式开头 `(?i)(?m)`）：`re.I` 忽略大小写、`re.M` 多行（^ $ 匹配每行）、`re.S` 让 . 匹配换行、`re.X` 允许模式串里写注释。重复使用的模式记得先 `re.compile` 一次。"}]}},{id:"ref_math_random",title:"数学、随机与统计",stage:"Python 参考手册 > 数学与统计",kind:"reference",summary:"`math` 计算、`random` 随机数与 `statistics` 统计接口。",content:{overview:"`math` 处理常规数学计算，`random` 生成随机数与随机选择，`statistics` 做均值方差这类统计（小数据量够用，大规模统计交给第三方库）。",sections:[{text:"`math` 常用（`import math`）：",table:{headers:["接口","说明"],rows:[["`math.sqrt(x)` / `math.pow(x, y)`","开平方 / 乘方（返回浮点）"],["`math.ceil(x)` / `math.floor(x)`","向上取整 / 向下取整（返回整数）"],["`math.trunc(x)` / `round(x, n)`","去掉小数部分 / 四舍五入到 n 位"],["`math.fabs(x)`","绝对值（返回浮点；整数用内置 abs）"],["`math.factorial(n)`","阶乘"],["`math.gcd(a, b)` / `math.lcm(a, b)`","最大公约数 / 最小公倍数"],["`math.pi` / `math.e`","圆周率 / 自然常数"],["`math.sin()` / `math.cos()` / `math.tan()`","三角函数，参数为弧度；用 `math.radians(角度)` 转换"],["`math.log(x, base)` / `math.log10(x)` / `math.exp(x)`","对数与指数"],["`math.isclose(a, b)`","浮点近似相等（别直接 == 比浮点）"]]}},{text:"`random` 常用（`import random`，涉及安全场景请改用 `secrets` 模块）：",table:{headers:["接口","说明"],rows:[["`random.random()`","0 ≤ `x < 1` 的随机浮点数"],["`random.randint(a, b)`","闭区间 [a, b] 的随机整数"],["`random.randrange(a, b, step)`","类似 range 取随机数（含 a 不含 b）"],["`random.uniform(a, b)`","区间内的随机浮点数"],["`random.choice(seq)` / `random.choices(seq, k=n)`","随机取一个 / 取 n 个（可重复、可带权重 weights=）"],["`random.sample(seq, k)`","不重复地取 k 个（seq 需可迭代）"],["`random.shuffle(lst)`","原地打乱列表"],["`random.seed(n)`","固定随机种子，让结果可复现（测试用）"]]}},{text:"`statistics` 常用（`import statistics`）：`mean` 平均值、`median` 中位数、`mode` 众数、`stdev` 样本标准差、`pstdev` 总体标准差、`variance` 方差、`quantiles` 分位数。数据量特别大或需要 `DataFrame` 运算时用 NumPy / `pandas`。"}]}},{id:"ref_sys_os",title:"系统与进程 sys / os",stage:"Python 参考手册 > 系统接口",kind:"reference",summary:"`sys` 解释器信息与 `os` 系统交互的常用接口。",content:{overview:"`sys` 提供解释器自身的信息（版本、参数、标准流），`os` 提供与操作系统打交道的能力（目录、环境变量、命令）。平台相关代码建议加判断（`sys.platform`）。",sections:[{text:"`sys` 常用：",table:{headers:["接口","说明"],rows:[["`sys.version`","解释器版本字符串；`sys.version_info` 可比较（如 >= (3, 11)）"],["`sys.executable`","当前解释器的可执行文件路径"],["`sys.platform`",'"win32" / "darwin" / "linux" 平台判断'],["`sys.argv`","命令行参数列表：`argv[0]` 是脚本名"],["`sys.path`","模块搜索路径列表（可临时插入目录）"],["`sys.stdout` / `sys.stderr`","标准输出 / 错误流（可重定向输出）"],["`sys.exit(code)`","结束程序，code 为 0 表示成功"],["`sys.setrecursionlimit(n)`","调整递归深度上限（默认 1000）"]]}},{text:"`os` 常用：",table:{headers:["接口","说明"],rows:[["`os.getcwd()`","当前工作目录"],["`os.chdir(path)`","切换工作目录"],["`os.listdir(path)`","列出目录内容（只返回名字）"],["`os.makedirs(path, exist_ok=True)`","递归建目录，已存在不报错"],["`os.remove(f)` / `os.rmdir(d)`","删除文件 / 删除空目录"],["`os.rename(a, b)` / `os.replace(a, b)`","重命名 / 移动（replace 覆盖已存在的目标）"],['`os.environ.get("PATH")`',"读环境变量（`os.environ` 是类似字典的映射）"],["`os.system(cmd)`","执行系统命令（简单场景；复杂场景用 subprocess）"],["`os.cpu_count()`","CPU 核心数"]]}},{text:'执行外部命令推荐 `subprocess.run(["git", "status"], capture_output=True, text=True)` —— 列表传参不经过 shell，避免拼接注入；结果取 `result.stdout` / `result.returncode`。要按文件通配批量操作时用 `glob.glob("data/*.csv")` 或 `pathlib` 的 `glob`。'}]}}]},A1={id:"ref_stage4",title:"命令行与工具",icon:"terminal",topics:[{id:"cmd_cli_flags",title:"命令行用法",stage:"Python 参考手册 > CLI 参数",kind:"reference",summary:"在终端里给 `python` 命令加「开关」，控制它怎么运行。",content:{overview:"在终端里输入 `python` 命令时，可以加一些「开关」来控制行为：直接运行一段代码、运行某个文件、或者运行完不退出。",sections:[{text:"以下是 CPython 原生支持的标准命令行选项：",table:{headers:["命令开关","示例","核心功能说明"],rows:[["-c cmd",'python -c "import sys; `print(sys.version)`"',"将字符串作为 Python 代码直接执行"],["-m mod","python -m `http.server` 8000","以主脚本方式运行指定模块"],["-i","python -i `script.py`","脚本运行完不退出，进入交互模式"],["-v","python -v `script.py`","详细模式，打印模块导入全过程"],["-O","python -O `script.py`","基础优化，移除 assert 语句"],["-OO","python -OO `script.py`","深度优化，移除 assert 和文档字符串"],["-B","python -B `script.py`","禁止生成 .pyc 字节码缓存文件"],["-s","python -s `script.py`","不添加用户 site-packages 到检索路径"],["-E","python -E `script.py`","忽略所有 Python 环境变量"],["-q","python -q","静默启动，不打印版权信息"],["-W arg","python -W ignore `script.py`","设置警告处理策略"],["-u","python -u `script.py`","标准输出采用无缓冲模式"],["-V / --version","python -V","打印 Python 版本号"],["-h / --help","python -h","输出完整命令行帮助"]]}},{text:'`python 文件名.py` 运行文件；`python -c "代码"` 直接执行一行代码；`python -m 模块名` 运行模块；`python -i` 运行完进入交互模式，方便调试。'}]}},{id:"cmd_m_modules",title:"-m 运行模块",stage:"Python 参考手册 > 内置模块 CLI",kind:"reference",summary:"`python -m` 能运行内置小工具，比如开个网页服务器。",content:{overview:"Python 自带了很多能直接命令行运行的工具模块，用 `python -m 模块名` 就能启动，不用安装任何东西。比如 `python -m` `http.server` 就能开一个本地网页服务器。",sections:[{text:"最常用的内置命令行工具模块：",table:{headers:["模块","启动命令","功能说明"],rows:[["`http.server`","python -m `http.server` 8000","快速启动静态 HTTP 文件服务器"],["`json.tool`","python -m `json.tool` `data.json`","格式化、校验 JSON 文件"],["venv","python -m venv .venv","创建虚拟环境"],["pip","python -m `pip install pkg`","官方包管理器"],["timeit",'python -m timeit "代码"',"代码性能基准测试"],["cProfile","python -m cProfile `script.py`","性能剖析，统计函数耗时"],["pydoc","python -m pydoc -p 8080","启动本地 API 文档服务器"],["unittest","python -m unittest discover","自动运行单元测试"],["doctest","python -m doctest -v `script.py`","运行文档字符串中的测试"],["zipfile","python -m zipfile -c `a.zip` f1 f2","命令行创建/解压 ZIP"],["dis","python -m dis `script.py`","反汇编查看字节码指令"],["ast","python -m ast `script.py`","查看抽象语法树结构"]]}},{text:"`python -m` `http.server` 开网页服务器；`python -m pip` 管理第三方包；`python -m` `json.tool` 格式化 JSON；`python -m venv` 创建虚拟环境。"}]}},{id:"cmd_pip",title:"pip 命令速查",stage:"Python 参考手册 > 包管理",kind:"reference",summary:"用 `pip` 安装、卸载、查看第三方包。",content:{overview:"`pip` 是 Python 自带的包管理器，用来从网上下载别人写好的第三方库，比如 `pip install requests` 就能装上 `requests` 库。用法是 `pip` 后面跟一个子命令，再跟上包名。",sections:[{text:"最常用的 `pip` 子命令：",table:{headers:["子命令","示例","功能说明"],rows:[["install","`pip install requests`","安装第三方包；加 `==版本号` 可指定版本"],["uninstall","`pip uninstall requests`","卸载已安装的包"],["list","`pip list`","列出当前环境里已安装的所有包"],["show","`pip show requests`","查看某个包的详情：版本、安装位置、依赖"],["freeze","`pip freeze > requirements.txt`","把当前环境已装的包导出成依赖清单文件"],["install -r","`pip install -r requirements.txt`","按依赖清单批量安装，换电脑时还原环境用"],["install -U","`pip install -U requests`","把已装的包升级到最新版"]]}},{text:"日常流程：`pip install` 装包、`pip list` 看装了啥、`pip show` 查详情、`pip freeze` 导出清单，换环境时用 `pip install -r` 还原。"}]}},{id:"cmd_repl",title:"REPL 交互模式",stage:"Python 参考手册 > 交互模式",kind:"reference",summary:"直接敲 `python` 进入 >>>，一行一行试代码。",content:{overview:"在终端里直接输入 `python`（不带文件名）回车，就进入 REPL 交互模式：屏幕上出现 >>> 提示符，输入一行代码后立即执行，适合临时验证语法或查看函数用法。",sections:[{text:"REPL 常用操作：",table:{headers:["操作","做法","说明"],rows:[["进入交互模式","终端输入 python 回车","出现 >>> 提示符，等待输入"],["执行一行","在 >>> 后输入表达式回车","立刻打印结果，比如输入 1+2 回车显示 3"],["退出交互模式","输入 `exit()` 回车","Windows / Mac / Linux 通用"],["快捷键退出","Windows 按 Ctrl+Z 再回车；Mac/Linux 按 Ctrl+D","不想敲 `exit()` 时用快捷键"],["多行代码","输完以冒号结尾后自动出现 ...","for、if、def 等块语句续行，空行结束"]]}},{text:"记住：终端里只敲 `python` 就是交互模式；用 `exit()` 或 Ctrl+Z（Windows）退出。写正式程序请保存成 `.py` 文件再运行。"}]}}]},L1=[$1,q1,R1,A1],z1={id:"db_stage1",title:"入门与 SQLite",icon:"database",topics:[{id:"db_what",title:"什么是数据库",stage:"数据库 > 入门与 SQLite",summary:"数据库把数据长期保存到硬盘，支持按条件查询，比 Excel 和 Python 字典更适合管理结构化数据。",content:{overview:"列表和字典可以保存程序运行期间的数据，但程序结束后数据就消失。数据库（Database）把数据长期保存到硬盘，并能按条件快速查找。本节先建立概念：什么时候该用数据库，以及它和已有工具有什么区别。",sections:[{heading:"数据库和文件、字典的区别",text:`管理一个班级 50 名同学的姓名、年龄和成绩时，不同存储方式各有局限。Python 字典存在内存里，程序结束数据就消失；写到 Excel 里，程序自动读取和计算比较麻烦。数据库把数据存成表格长期保存，又能用 SQL 快速查询、统计。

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
conn.close()`,takeaways:["UPDATE 表 SET 字段=新值 WHERE 条件 修改符合条件的行","DELETE FROM 表 WHERE 条件 删除符合条件的行","UPDATE / DELETE 不写 WHERE 会影响全表，这是最危险的错误","修改和删除后都要 `commit()` 才生效"],tips:["执行删除前，先用同样的 WHERE 跑一次 SELECT 确认命中范围。","DELETE 删错无法恢复，重要数据库文件操作前先复制一份备份。"]}}]},O1={id:"db_stage2",title:"进阶查询",icon:"query_stats",topics:[{id:"db_sort_agg",title:"排序与聚合统计",stage:"数据库 > 进阶查询",summary:"用 ORDER BY 排序，用 COUNT / SUM / AVG 做统计，用 GROUP BY 分组汇总。",content:{overview:"存了数据之后，最常见的需求不是把数据全部列出来，而是统计平均分、最高分，或按班级分组统计人数。排序和聚合函数让数据库直接完成这些计算。",sections:[{heading:"排序 ORDER BY",text:`排序、聚合和分组是数据库最常用的统计操作。例如按分数从高到低排列、计算全班总分和平均分、按小组统计每组平均成绩。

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
conn.close()`,takeaways:["事务把多条写操作绑成一个整体，要么全成功要么全撤销","`commit()` 提交生效，`rollback()` 撤销本次事务","多步修改用 `try/except` 包裹，异常时 rollback","银行转账这类场景必须用事务保证一致性"],tips:["一个连接默认一个事务，commit 之后下一条写操作会开启新事务。","练习时用 :memory: 库，rollback 后数据不会真的改动，放心试。"]}},{id:"db_reference",title:"SQL 常用语句速查",stage:"数据库 > 进阶查询 > 速查",kind:"reference",summary:"把最常用的 SQL 语句和聚合函数列成表，写代码时翻一翻。",content:{overview:"这一页是查阅手册，把前面学过的 SQL 语句按用途整理成表，写代码时忘了语法可以直接来查。不需要背，混个眼熟即可。",sections:[{text:"按用途分类的常用 SQL 语句：",table:{headers:["用途","语句模板","说明"],rows:[["建表","`CREATE TABLE 表 (id INTEGER PRIMARY KEY, 字段 TEXT)`","定义表结构，主键自增"],["插入","`INSERT INTO 表 (字段) VALUES (?, ?)`","? 为占位符，参数按元组传入"],["查全部","`SELECT * FROM 表`","读取所有列所有行"],["查指定列","`SELECT 字段1, 字段2 FROM 表`","只取需要的列"],["条件筛选","`SELECT * FROM 表 WHERE 字段 > 值`","支持 = > < >= <= != AND OR"],["模糊匹配","`SELECT * FROM 表 WHERE 字段 LIKE '张%'`","% 匹配任意若干字符"],["排序","`SELECT * FROM 表 ORDER BY 字段 DESC`","DESC 降序，ASC 升序"],["取前几条","`SELECT * FROM 表 ORDER BY 字段 DESC LIMIT 3`","常配排序取 Top N"],["改数据","`UPDATE 表 SET 字段 = 值 WHERE 条件`","务必带 WHERE"],["删数据","`DELETE FROM 表 WHERE 条件`","务必带 WHERE"],["计数","`SELECT COUNT(*) FROM 表`","统计行数"],["求和/平均","`SELECT SUM(字段), AVG(字段) FROM 表`","聚合函数"],["最值","`SELECT MAX(字段), MIN(字段) FROM 表`","最大、最小值"],["分组","`SELECT 字段, COUNT(*) FROM 表 GROUP BY 字段`","分组后聚合"],["提交","`conn.commit()`","写入才真正落盘"],["回滚","`conn.rollback()`","撤销本次事务"]]}},{text:'Python 侧常用操作：`sqlite3.connect(":memory:")` 建临时库；`conn.cursor()` 拿游标；`cur.execute(sql, 参数元组)` 执行；`cur.fetchone()` 取一行，`cur.fetchall()` 取全部。'}]}}]},D1=[z1,O1],M1={id:"sp_stage1",title:"用 pandas 处理数据",icon:"table_chart",topics:[{id:"sp_what",title:"什么是爬虫和数据分析",stage:"爬虫和数据分析 > pandas 入门",summary:"爬虫负责从网上收集数据，数据分析负责把一堆数字变成结论。先看全貌再动手。",content:{overview:"「爬虫和数据分析」其实是两件事：爬虫（Web Spider）自动从网页上收集数据，数据分析（Data Analysis）把收集来的杂乱数据清洗、统计，最后变成能看懂的图表和结论。先建立整体认识，知道数据是怎么从网页变成结论的。",sections:[{heading:"数据分析的完整流程",text:`以全市 20 家奶茶店的价格排名为例：手动逐家打开网页记录价格耗时且容易出错，爬虫可以自动抓取价格表格；数据分析则对抓取到的价格排序、求平均、绘制柱状图，从而看出哪家最贵。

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
    print("平均销售额:", df["销售额"].mean())`,takeaways:["CSV 是逗号分隔的纯文本表格，跨软件通用","`pd.read_csv(path)` 把 CSV 读成 `DataFrame`","`df.to_csv(path)` 把表格存成 CSV","读文件时注意编码，中文 CSV 常用 utf-8 或 gbk"],tips:["从网上下载的 CSV 常有表头缺失或编码问题，先用记事本打开看一眼内容。","保存时用 `index=False` 可以避免把行号写进 CSV。"]}}]},N1={id:"sp_stage2",title:"网络与网页基础",icon:"travel_explore",topics:[{id:"sp_http",title:"HTTP 请求与响应",stage:"爬虫和数据分析 > 网络与网页",summary:"浏览器和服务器之间一问一答：客户端发送请求，服务器返回响应。爬虫就是自动完成这件事。",content:{overview:"打开网页时，浏览器向服务器发送一个请求（Request），服务器处理后返回一个响应（Response）。爬虫的原理就在这个「一问一答」上：用程序代替浏览器自动发送请求、接收返回内容。",sections:[{heading:"请求里有什么",text:`HTTP 请求由请求方法、URL 和请求头等部分组成。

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
    time.sleep(1)   # 每次请求后等 1 秒，减轻服务器压力`,takeaways:["控制请求频率，两次之间加延时，别压垮服务器","遵守网站 `robots.txt` 的抓取约定","不抓取个人隐私数据，不绕过登录和付费墙","公开发布数据时注明来源"],tips:["`time.sleep(1)` 是最简单的礼貌做法，实际可根据网站承受力调整。","拿不准能不能抓时，优先看网站的服务条款和 `robots.txt`。"]}}]},F1=[M1,N1],W1={id:"web_stage1",title:"Web 与 HTTP 基础",icon:"language",topics:[{id:"web_what",title:"什么是 Web",stage:"Web > Web 基础",summary:"Web 就是浏览器和服务器之间通过 HTTP 交换数据的系统，理解一次访问发生了什么。",content:{overview:"浏览器是客户端，服务器存着网页和数据，两者通过 HTTP 协议一问一答。先建立整体图景，后面写后端、调接口会更容易理解。",sections:[{heading:"客户端与服务器",text:`浏览器每次打开网页都要向服务器请求内容，服务器只负责把数据发回来。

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
print("返回内容:", resp.text)`,takeaways:["API 是服务器开放给程序调用的接口，返回 JSON","REST 用 URL 表示资源（/users/1）","用 HTTP 方法表示操作：GET 查、POST 增、PUT 改、DELETE 删","看懂这套约定就能读懂大多数 API 文档"],tips:["`requests` 首次运行会提示安装，接口需要联网。","接口文档通常列出每个端点的 URL、方法、参数和返回示例。"]}}]},B1={id:"web_stage2",title:"调用接口与数据",icon:"data_object",topics:[{id:"web_json_module",title:"json 编解码",stage:"Web > 处理 Web 数据",summary:"`json` 模块把 JSON 文本转成 Python 字典，也能把字典转回 JSON，是处理接口数据的必备工具。",content:{overview:"上一课知道 JSON 长什么样了，但 Python 不能直接用字符串。标准库 `json` 负责两件事：把 JSON 文本解析成 Python 字典（`loads`），把 Python 字典转成 JSON 文本（`dumps`）。处理 Web 数据几乎离不开它。",sections:[{heading:"解析 JSON：json.loads",text:"`json.loads` 把 JSON 文本解析为 Python 字典或列表，`json.dumps` 把 Python 对象编码为 JSON 文本。\n\n`json.loads(字符串)` 返回字典或列表，之后按普通容器的方式取值。",code:`import json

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
print(resp.text)`,takeaways:["GET 用于查询，POST 用于提交数据","POST 数据放在请求体，不在 URL 上","登录、发帖、下单都用 POST","`requests.post(url, json=字典)` 提交 JSON 数据"],tips:["密码、身份证等敏感信息绝不要放在 URL 参数里。","提交 JSON 时 Content-Type 会自动设为 application/json。"]}},{id:"web_reference",title:"HTTP 速查表",stage:"Web > 处理 Web 数据 > 速查",kind:"reference",summary:"把 HTTP 方法、状态码、请求头和 JSON 操作整理成一张表，写 Web 代码时查阅。",content:{overview:"这一页是查阅手册，把 Web 基础里出现过的方法、状态码、请求头和 Python `json` 操作汇总成表，写代码忘了就来翻。",sections:[{text:"REST 常用 HTTP 方法：",callouts:[{variant:"tertiary",label:"小技巧",content:"PUT 是整体替换，PATCH 是部分更新；实际接口里 PATCH 比 PUT 更常见，注意区分。"}],table:{headers:["方法","操作","示例"],rows:[["GET","查询资源","GET /users 获取用户列表"],["POST","新建资源","POST /users 创建用户"],["PUT","更新资源","PUT /users/1 更新 1 号用户"],["DELETE","删除资源","DELETE /users/1 删除 1 号用户"]]}},{text:"常见状态码：",table:{headers:["状态码","含义"],rows:[["200","成功"],["301/302","重定向跳转"],["400","请求参数错误"],["403","无权限"],["404","资源不存在"],["500","服务器内部错误"],["503","服务暂不可用"]]}},{text:"Python `json` 模块常用操作：",callouts:[{variant:"tertiary",label:"小技巧",content:"`loads/dumps` 处理字符串，`load/dump` 处理文件对象；带 s 的版本多一步字符串转换。"}],table:{headers:["操作","写法","作用"],rows:[["解析 JSON","`json.loads(字符串)`","JSON 文本 → Python 字典"],["生成 JSON","`json.dumps(对象, ensure_ascii=False)`","字典 → JSON 文本"],["美化输出","`json.dumps(d, indent=2)`","带缩进的易读格式"],["请求解析","`resp.json()`","requests 响应直接转字典"]]}}]}}]},U1=[W1,B1],j1={id:"auto_stage1",title:"文件与文件夹",icon:"folder",topics:[{id:"auto_what",title:"什么是自动化",stage:"自动化 > 文件与文件夹",summary:"自动化让程序完成重复、有规律的工作：批量改名、整理文件、定时汇总。",content:{overview:"下载文件夹里堆了几百张图，手动逐张改名耗时；每天下班前还要把日报汇总成一张表。这类重复、有规律的工作，可以写一次脚本交给电脑完成。",sections:[{heading:"自动化适合做什么",text:`自动化适合处理重复、规则明确、数量多的任务。脚本按固定流程批量处理文件和数据，不需要人工逐项操作。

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
    print("总销量:", df["数量"].sum())`,takeaways:["`pd.concat([df1, df2])` 合并多张表","批量报表读取后先合并再 `groupby` 汇总","`pd.read_csv(path)` 直接读取磁盘上的 CSV 文件","结果可以用 `df.to_csv(path)` 存回文件"],tips:["合并时 `ignore_index=True` 让行号重新连续。","文件很多时用 `glob` 找出所有 CSV 路径再循环读取。"]}}]},H1={id:"auto_stage2",title:"定时与任务自动化",icon:"schedule",topics:[{id:"auto_datetime",title:"时间计算与定时",stage:"自动化 > 定时任务",summary:"`datetime` 获取当前时间，`timedelta` 做时间推算，是定时脚本的基础。",content:{overview:"自动化脚本经常要和时间打交道：今天日期是多少、七天后是几号、程序运行了多久。标准库 `datetime` 提供日期时间的表示和计算，是定时任务的基础。",sections:[{heading:"获取当前日期",text:"`datetime` 可以获取当前日期，也能通过 `timedelta` 推算未来或过去的日期。\n\n`datetime.date.today()` 拿到今天的日期；`datetime.datetime.now()` 拿到日期加时间。下面的输出会随运行当天变化。",code:`from datetime import date, timedelta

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
    print(df.groupby("商品")["数量"].sum())`,takeaways:["完整自动化脚本：读取 → 统计 → 输出","可把示例改成读取自己的 CSV 文件","`groupby` 按维度汇总，再打印或保存","配 `logging` 记录运行过程，便于排查"],tips:["替换数据源和统计维度后，即可得到可用的自动化报表脚本。","先在小数据上跑通，再接到真实文件上。"]}},{id:"auto_reference",title:"自动化常用操作速查",stage:"自动化 > 定时任务 > 速查",kind:"reference",summary:"把 `pathlib`、文件读写、`shutil`、`datetime`、`logging` 的常用操作列成表备查。",content:{overview:"这一页是查阅手册，把自动化系列用到的模块和常用操作整理成表，写脚本时忘了语法直接来查。",sections:[{text:"路径与文件遍历：",table:{headers:["操作","写法","作用"],rows:[["拼接路径",'`Path("a")` / "b.txt"',"用 / 拼接路径，自动适配系统"],["文件名","`p.name` / `p.stem` / `p.suffix`","完整名 / 不含后缀 / 扩展名"],["父目录","`p.parent`","所在文件夹"],["遍历目录",'`Path("dir").iterdir()`',"列出文件夹下每一项"],["按后缀筛选",'`p.glob("*.txt")`',"找出所有 txt 文件"]]}},{text:"文件读写与系统操作：",table:{headers:["操作","写法","作用"],rows:[["写文件",'`open(f, "w", encoding="utf-8")`',"覆盖写入文本"],["读文件",'`open(f, "r", encoding="utf-8")`',"读取文本"],["追加",'`open(f, "a", encoding="utf-8")`',"在末尾追加"],["复制文件","`shutil.copy(源, 目标)`","复制单个文件"],["移动文件","`shutil.move(源, 目标)`","移动或重命名"],["打包",'`shutil.make_archive(名, "zip", 目录)`',"目录打成 zip"]]}},{text:"时间与日志：",table:{headers:["操作","写法","作用"],rows:[["今天日期","`date.today()`","获取当前日期"],["时间差","`timedelta(days=7)`","表示 7 天，可加减"],["格式化",'`d.strftime("%Y-%m-%d")`',"日期转字符串"],["记日志",'`logging.info("...")`',"记录普通信息"],["日志配置","`logging.basicConfig(level=...)`","设置输出级别与格式"]]}}]}}]},G1=[j1,H1],V1=C1,K1=[{id:"python",title:"Python教程",icon:"code",summary:"Python 从零到进阶：语法、容器、控制流、函数与对象、标准库、数据可视化。",stages:V1},{id:"reference",title:"Python 参考手册",icon:"menu_book",summary:"写法速查：关键字、内建函数与异常、容器方法、标准库 API、命令行工具，按用途分类随查随用。",stages:L1},{id:"database",title:"数据库",icon:"database",summary:"SQL 基础、常见数据库与 Python 连接方式。",stages:D1},{id:"scraping",title:"爬虫和数据分析",icon:"travel_explore",summary:"网络请求、网页解析、数据清洗与可视化分析。",stages:F1},{id:"web",title:"Web",icon:"language",summary:"HTTP 基础、接口与前后端协作。",stages:U1},{id:"automation",title:"自动化",icon:"smart_toy",summary:"用脚本处理重复工作：文件、表格、定时任务。",stages:G1}];let Br=null,ru=-1;function Hn(){const e=Wo.value;return(!Br||ru!==e)&&(Br=[...K1,...og()],ru=e),Br}function Ni(e){if(e)return Hn().find(t=>t.id===e)}function qa(e){return Hn().find(t=>t.stages.some(n=>{var s,i;return((s=n.topics)==null?void 0:s.some(a=>a.id===e))||((i=n.subcategories)==null?void 0:i.some(a=>a.topics.some(c=>c.id===e)))}))}const Q1=[{topicId:"p1_syntax",questions:[{id:"p1_syntax_q1",type:"choice",question:"Python 中靠什么表示代码块的层级关系？",options:["花括号 {}","缩进","分号 ;","中括号 []"],answerIndex:1,explanation:"Python 用缩进表示代码块，同一层级的代码缩进必须一致。"},{id:"p1_syntax_q2",type:"choice",question:"下面哪一行是合法的 Python 注释？",options:["// 这是注释","# 这是注释","<!-- 这是注释 -->","/* 这是注释 */"],answerIndex:1,explanation:"Python 用 # 开头写注释，这一行的内容不会被执行。"},{id:"p1_syntax_q3",type:"multi",question:"下面哪些是合法的 Python 变量名？（多选，少选或多选都算错）",options:["name","2name","my_var","class"],answerIndexes:[0,2],explanation:"变量名不能以数字开头（2name 不合法），也不能用关键字（class 不合法）。"},{id:"p1_syntax_q4",type:"blank",question:"补全：给变量 x 赋值 1 的写法是 ____ = 1；把它打印出来要用 ____(x)。",blanks:[["x"],["print"]],explanation:"赋值用 变量名 = 值；打印用内置函数 print()。"},{id:"p1_syntax_q5",type:"order",question:"把下面三行按「定义函数并调用」的正确顺序排列。",items:['    print("hi")',"greet()","def greet():"],correctOrder:[2,0,1],explanation:"先 def 定义函数，再写函数体（缩进），最后调用。"},{id:"p1_syntax_q6",type:"code",question:"用 print() 输出两行文本：第一行 Python，第二行 真好学。",starterCode:"# 任务：输出两行文本，第一行 Python，第二行 真好学",expectedOutput:`Python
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
# 提示：import matplotlib 后先 matplotlib.use("Agg")，再导入 pyplot`,expectedOutput:"绘图完成"}]}],Y1=[{topicId:"db_what",questions:[{id:"db_what_q1",type:"choice",question:"和 Python 字典相比，数据库最主要的优势是？",options:["语法更简单","数据长期保存且能按条件快速查找","不需要写代码","只能存数字"],answerIndex:1,explanation:"字典里的数据一关程序就消失；数据库能把数据存到硬盘，并支持索引快速查询。"},{id:"db_what_q2",type:"choice",question:"关系型数据库里，一行记录通常对应？",options:["一个字段","一条完整的数据（如一个同学）","一张表","一个程序"],answerIndex:1,explanation:"表中每一行是一条记录，每一列是一个字段（如姓名、年龄）。"},{id:"db_what_q3",type:"code",question:"给定书目列表，用列表推导式挑出价格大于等于 40 元的书名并逐行打印。",starterCode:`# 任务：打印价格 >= 40 的书名，每行一个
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
乙 150.0`},{id:"db_transaction_q4",type:"order",question:"把下面「使用 SQLite 连接」的完整生命周期排正确。",items:["用 sqlite3.connect 连接数据库","用 cursor.execute 执行 SQL 语句","一切正常时调用 commit() 提交","用完后调用 close() 关闭连接"],correctOrder:[0,1,2,3],explanation:"先连接，再执行 SQL，正常就 commit，最后 close 关闭；出错时改用 rollback。"}]}],J1=[{topicId:"sp_what",questions:[{id:"sp_what_q1",type:"choice",question:"在数据分析流程里，爬虫的主要作用是？",options:["画图表","自动从网页收集数据","设计网页布局","编译程序"],answerIndex:1,explanation:"爬虫负责获取数据，pandas 负责清洗和统计，matplotlib 负责画图。"},{id:"sp_what_q2",type:"choice",question:"pandas 中一整张表叫什么？",options:["Series","DataFrame","List","Dict"],answerIndex:1,explanation:"DataFrame 是二维表格；Series 只是其中一列。"},{id:"sp_what_q3",type:"code",question:"用 pandas 建一张水果价格表（苹果 5.5、香蕉 3.0、橙子 4.2），打印平均价格。",starterCode:`# 任务：建表后打印 价格 列的平均值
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
共 3 个地址`}]}],X1=[{topicId:"web_what",questions:[{id:"web_what_q1",type:"choice",question:"在 Web 架构中，浏览器属于？",options:["客户端","服务器","数据库","路由器"],answerIndex:0,explanation:"浏览器是客户端，负责发请求和渲染；远方服务器存数据、回响应。"},{id:"web_what_q2",type:"choice",question:"客户端和服务器之间通过什么协议通信？",options:["FTP","HTTP","SMTP","SSH"],answerIndex:1,explanation:"Web 基于 HTTP（超文本传输协议）交换数据。"},{id:"web_what_q3",type:"code",question:'模拟一次请求响应：请求 "GET /users/profile"，响应 "200 OK, 用户资料数据"，分两行打印。',starterCode:"# 任务：打印客户端发送与服务器返回两行",expectedOutput:`客户端发送: GET /users/profile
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
新笔记编号: 101`},{id:"web_post_q4",type:"multi",question:"关于 GET 和 POST 的区别，下面哪些说法正确？（多选）",options:["GET 的参数放在 URL 里","POST 的数据放在请求体里","提交密码应该用 POST，不要放 URL","GET 和 POST 完全一样，随便用"],answerIndexes:[0,1,2],explanation:"GET 参数在 URL、POST 数据在请求体；敏感信息（如密码）不能暴露在 URL。"}]}],Z1=[{topicId:"auto_what",questions:[{id:"auto_what_q1",type:"choice",question:"下面哪项最适合用自动化脚本完成？",options:["写一篇作文","给 200 个文件按规则批量改名","画一幅画","和朋友聊天"],answerIndex:1,explanation:"重复、有规律、数量大的工作最适合自动化。"},{id:"auto_what_q2",type:"multi",question:"自动化常见的应用场景包括？（多选）",options:["批量重命名和整理文件","汇总多个 CSV 报表","定时备份文件夹","手动逐字输入文档"],answerIndexes:[0,1,2],explanation:"前三项都是重复规律的任务；手动输入不在其列。"},{id:"auto_what_q3",type:"code",question:'给定文件列表 ["照片.jpg","报告.pdf","笔记.txt"]，用 enumerate 从 1 开始加两位序号，逐行打印。',starterCode:`# 任务：输出 01_照片.jpg 这种格式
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
df = pd.DataFrame({"商品": ["笔", "笔", "本", "本"], "数量": [10, 7, 5, 9]})`,expectedOutput:{mode:"regex",pattern:"本\\s+14\\s*笔\\s+17",flags:"s"}}]}],No=[1,3,7,15],Wd="python_you_quiz_wrong_book",e_=1,t_=864e5,n_=["choice","multi","blank","order","code"],sr=C(0),s_=(e,t)=>`${e}#${t}`,Di=e=>typeof e=="number"&&Number.isFinite(e),lu=e=>typeof e=="string"&&e.length>0,cl=e=>No[e]*t_;function i_(e,t){if(!e||typeof e!="object")return null;const n=e;if(!lu(n.topicId)||!lu(n.questionId))return null;const s=n_.includes(n.type)?n.type:"choice",i=Di(n.scheduleStep)?Math.min(Math.max(Math.floor(n.scheduleStep),0),No.length-1):0,a=Di(n.lastWrongAt)?n.lastWrongAt:t,c={topicId:n.topicId,questionId:n.questionId,type:s,wrongCount:Di(n.wrongCount)?Math.max(1,Math.floor(n.wrongCount)):1,firstWrongAt:Di(n.firstWrongAt)?n.firstWrongAt:a,lastWrongAt:a,scheduleStep:i,dueAt:Di(n.dueAt)?n.dueAt:a+cl(i),lastResult:n.lastResult==="pass"||n.lastResult==="fail"?n.lastResult:"fail"};return Di(n.masteredAt)&&(c.masteredAt=n.masteredAt),typeof n.lastAnswer=="string"&&(c.lastAnswer=n.lastAnswer),c}let Ra=null;function Nn(){if(Ra)return Ra;let e=null;try{const i=We.getItem(Wd);i&&(e=JSON.parse(i))}catch{e=null}const t=Array.isArray(e)?e:e&&typeof e=="object"&&Array.isArray(e.records)?e.records:[],n=new Set,s=[];for(const i of t){const a=i_(i,Date.now());if(!a)continue;const c=s_(a.topicId,a.questionId);n.has(c)||(n.add(c),s.push(a))}return Ra=s,s}function Xi(e){Ra=e;try{We.setItem(Wd,JSON.stringify({version:e_,records:e}))}catch{}sr.value++}function Bd(e,t=Date.now()){const n=s=>s.masteredAt?2:s.dueAt<=t?0:1;return[...e].sort((s,i)=>{const a=n(s)-n(i);return a!==0?a:s.dueAt!==i.dueAt?s.dueAt-i.dueAt:i.lastWrongAt-s.lastWrongAt})}function o_(e,t){return Nn().find(n=>n.topicId===e&&n.questionId===t)||null}function a_(e=Date.now()){const t={due:0,upcoming:0,mastered:0,total:0};for(const n of Nn())t.total++,n.masteredAt?t.mastered++:n.dueAt<=e?t.due++:t.upcoming++;return t}function r_(e,t){const n=new Map;for(const s of e){const i=t(s.topicId),a=(i==null?void 0:i.id)||"",c=n.get(a);if(c){c.records.push(s);continue}n.set(a,{seriesId:a,seriesTitle:(i==null?void 0:i.title)||"",records:[s]})}return[...n.values()]}function l_(e,t,n=Date.now()){if(!e||!t)return!1;const s=Nn();return Rl(s,e,t,n)?(Xi(s),!0):!1}function c_(e,t){const n=Nn(),s=n.filter(i=>!(i.topicId===e&&i.questionId===t));return s.length===n.length?!1:(Xi(s),!0)}function Ud(e,t,n,s,i,a){const c=e.find(l=>l.topicId===t&&l.questionId===n);if(c){c.wrongCount+=1,c.scheduleStep=Math.min(c.scheduleStep+1,No.length-1),c.lastWrongAt=i,c.dueAt=i+cl(c.scheduleStep),c.lastResult="fail",c.lastAnswer=a,delete c.masteredAt;return}e.push({topicId:t,questionId:n,type:s,wrongCount:1,firstWrongAt:i,lastWrongAt:i,scheduleStep:0,dueAt:i+cl(0),lastResult:"fail",lastAnswer:a})}function Rl(e,t,n,s){const i=e.find(a=>a.topicId===t&&a.questionId===n);return!i||i.masteredAt?!1:(i.masteredAt=s,i.scheduleStep=0,i.dueAt=s,i.lastResult="pass",!0)}function u_(e,t,n,s=Date.now()){if(!e||!t)return;const i=Nn();Ud(i,e,t,n,s),Xi(i)}function d_(e,t,n=Date.now()){if(!e||!t)return!1;const s=Nn();return Rl(s,e,t,n)?(Xi(s),!0):!1}function jd(e,t=Date.now()){if(e.length===0)return 0;const n=Nn();let s=0;for(const i of e){const a=n.find(c=>c.topicId===i.topicId&&c.questionId===i.questionId);if(i.verdict===null){a&&a.lastResult!==null&&(a.lastResult=null,s++);continue}if(i.verdict==="fail"){const c=!!a&&i.answer!==void 0&&a.lastAnswer!==i.answer;(!a||a.lastResult!=="fail"||c)&&(Ud(n,i.topicId,i.questionId,i.type,t,i.answer),s++);continue}a&&a.lastResult!=="pass"&&Rl(n,i.topicId,i.questionId,t)&&s++}return s>0&&Xi(n),s}function p_(e){const t=Nn(),n=t.filter(s=>s.topicId!==e);n.length!==t.length&&Xi(n)}const cu=new Map;function m_(e){const t=cu.get(e.id);if(t)return[...t];const n=e.items.map((s,i)=>i);for(let s=0;s<8;s++){for(let i=n.length-1;i>0;i--){const a=Math.floor(Math.random()*(i+1));[n[i],n[a]]=[n[a],n[i]]}if(n.some((i,a)=>i!==e.correctOrder[a]))break}return cu.set(e.id,n),[...n]}const Hd="python_you_quiz_answers";let ti=null;function ir(){if(ti)return ti;try{const e=localStorage.getItem(Hd);if(e){const t=JSON.parse(e);if(t&&typeof t=="object")return ti=t,ti}}catch{}return ti={},ti}function Gd(e){ti=e;try{localStorage.setItem(Hd,JSON.stringify(e))}catch{}}function Vd(e){return{...ir()[e]||{}}}function f_(e,t,n){const s=ir();s[e]||(s[e]={}),s[e][t]=n,Gd(s)}function h_(e){const t=ir();t[e]&&(delete t[e],Gd(t))}const Kd="python_you_quiz_results";let ni=null;function Zi(){if(ni)return ni;try{const e=localStorage.getItem(Kd);if(e){const t=JSON.parse(e);if(t&&typeof t=="object")return ni=t,ni}}catch{}return ni={},ni}function Al(e){ni=e;try{localStorage.setItem(Kd,JSON.stringify(e))}catch{}}function Qd(e,t,n){const s=Zi();s[e]||(s[e]={}),s[e][t]=n,Al(s),Yd(e,t,n)}function Yd(e,t,n){const s=g_(e,t);if(!s||s.type==="code")return;const i=JSON.stringify((ir()[e]||{})[t]??null);jd([{topicId:e,questionId:t,type:s.type,verdict:n,answer:i}])}function g_(e,t){var n;return(n=Jd().get(e))==null?void 0:n.questions.find(s=>s.id===t)}function gs(e,t){var s;return((s=Zi()[e])==null?void 0:s[t])??null}function v_(e,t){var s;const n=Zi();(s=n[e])!=null&&s[t]&&(delete n[e][t],Object.keys(n[e]).length===0&&delete n[e],Al(n),Yd(e,t,null))}function ks(e){const t=Cn(e);if(!t)return{correct:0,total:0,answered:0};const s=Zi()[e]||{};let i=0,a=0;for(const c of t.questions){const l=s[c.id];l&&(a++,l==="pass"&&i++)}return{correct:i,total:t.questions.length,answered:a}}let Po=null,uu=-1;const Jd=()=>{const e=Wo.value;if(!Po||e!==uu){Po=new Map;for(const t of __)Po.set(t.topicId,t);for(const t of ag())Po.set(t.topicId,t);uu=e}return Po};function Cn(e){return Jd().get(e)||null}function y_(e,t){if(t===void 0)return!1;switch(e.type){case"choice":return t===e.answerIndex;case"multi":{if(!Array.isArray(t))return!1;const n=[...t].sort((i,a)=>i-a),s=[...e.answerIndexes].sort((i,a)=>i-a);return n.length===s.length&&n.every((i,a)=>i===s[a])}case"blank":{if(!Array.isArray(t))return!1;const n=t;return n.length!==e.blanks.length?!1:e.blanks.every((s,i)=>{const a=String(n[i]??"").trim().toLowerCase();return a.length>0&&s.some(c=>c.trim().toLowerCase()===a)})}case"order":{if(!Array.isArray(t))return!1;const n=t;return n.length===e.correctOrder.length&&n.every((s,i)=>s===e.correctOrder[i])}default:return!1}}function Xd(e){const t=ks(e);return t.total>0&&t.correct===t.total}const du="python_you_completed_topics";function b_(e){try{const t=localStorage.getItem(du);let n=[];if(t){const s=JSON.parse(t);Array.isArray(s)&&(n=s)}n.includes(e)||(n.push(e),localStorage.setItem(du,JSON.stringify(n)))}catch{}}function ul(e){return Xd(e)?(b_(e),!0):!1}const __=[...Q1,...Y1,...J1,...X1,...Z1],w_=e=>e.includes("方法")?"method":e.includes("函数")?"function":e.includes("关键字")?"keyword":e.includes("异常")?"exception":e.includes("模块")?"module":e.includes("命令")||e.includes("子命令")||e.includes("开关")?"command":"api",Ro=e=>e.replace(/`/g,"").trim(),x_=/^[\w.[\](){}'"<>=+\-*/%:,!?|&^~@ ]{1,42}$/,k_=e=>x_.test(e)&&/[A-Za-z_]/.test(e)&&!/[一-鿿]/.test(e),T_=/^[A-Za-z_][\w.]*$/,S_=e=>{const t=e.split(",").map(n=>n.trim()).filter(Boolean);return t.length<2?[]:t.every(n=>T_.test(n))?t:[]},pu=e=>Ro(e).replace(/\s+/g," ").trim(),E_=()=>{const e=[],t=[],n=[],s=new Set,i=(a,c,l,u,v,b)=>{const I=u.topicId+"|"+a.toLowerCase();s.has(I)||(s.add(I),e.push({name:a,kind:c,detail:l,topicId:u.topicId,topicTitle:u.title,seriesTitle:u.seriesTitle,sectionIndex:v,rowIndex:b}))};for(const a of Hn())for(const c of a.stages){const l=[...c.topics||[]];for(const u of c.subcategories||[])l.push(...u.topics);for(const u of l){const v={topicId:u.id,title:u.title,summary:u.summary,seriesTitle:a.title,stageTitle:c.title};t.push(v);const b=pu([u.content.overview||"",...u.content.tips||[],...u.content.takeaways||[]].join(`
`));b&&n.push({topicId:v.topicId,topicTitle:v.title,seriesTitle:v.seriesTitle,stageTitle:v.stageTitle,heading:"",text:b}),u.content.sections.forEach((I,T)=>{const y=[],M=I.table;M&&y.push(...M.headers,...M.rows.flat());const j=pu([I.heading||"",I.text||"",I.notes||"",...(I.callouts||[]).flatMap(S=>[S.label||"",S.content]),...y,I.code||""].join(`
`));if(j&&n.push({topicId:v.topicId,topicTitle:v.title,seriesTitle:v.seriesTitle,stageTitle:v.stageTitle,sectionIndex:T,heading:Ro(I.heading||""),text:j}),!M||M.rows.length===0)return;const te=w_(M.headers[0]||"");M.rows.forEach((S,W)=>{const P=Ro(S[0]||""),ne=Ro(S[S.length-1]||"");if(k_(P)){i(P,te,ne,v,T,W);return}const ie=S_(Ro(S[1]||""));for(const re of ie)i(re,te,ne,v,T,W)})})}}return{apis:e,topics:t,sections:n}};let Ur=null,mu=-1;const I_=()=>{const e=Wo.value;return(!Ur||mu!==e)&&(Ur=E_(),mu=e),Ur},P_=(e,t)=>{const n=e.toLowerCase();return n===t?0:n.startsWith(t)?1:n.includes(t)?2:-1},C_=(e,t,n=46)=>{const s=e.toLowerCase().indexOf(t);if(s<0)return e.slice(0,n*2);const i=Math.max(0,s-n),a=Math.min(e.length,s+t.length+n);return`${i>0?"…":""}${e.slice(i,a)}${a<e.length?"…":""}`},$_=(e,t=80)=>{const n=e.trim(),s=n.toLowerCase();if(!s)return{topics:[],apis:[],sections:[],total:0};const i=I_(),a=i.apis.map(u=>({e:u,score:P_(u.name,s)})).filter(u=>u.score>=0).sort((u,v)=>u.score-v.score||u.e.name.length-v.e.name.length).slice(0,t).map(u=>u.e),c=i.topics.map(u=>{const v=u.title.toLowerCase();let b=v.includes(s)?v.startsWith(s)?0:1:-1;return b<0&&u.summary.toLowerCase().includes(s)&&(b=2),b<0&&(u.seriesTitle.toLowerCase().includes(s)||u.stageTitle.toLowerCase().includes(s))&&(b=3),{t:u,score:b}}).filter(u=>u.score>=0).sort((u,v)=>u.score-v.score||u.t.title.length-v.t.title.length).slice(0,t).map(u=>u.t),l=i.sections.map(u=>{const v=!!u.heading&&u.heading.toLowerCase().includes(s),b=u.text.toLowerCase().includes(s);if(!v&&!b)return null;const I=v?0:u.sectionIndex===void 0?3:1;return{entry:u,score:I,snippet:C_(u.heading?`${u.heading} · ${u.text}`:u.text,s)}}).filter(u=>!!u).sort((u,v)=>u.score-v.score||u.entry.text.length-v.entry.text.length).slice(0,t).map(({entry:u,snippet:v})=>({topicId:u.topicId,topicTitle:u.topicTitle,seriesTitle:u.seriesTitle,stageTitle:u.stageTitle,sectionIndex:u.sectionIndex,heading:u.heading,snippet:v,term:n}));return{topics:c,apis:a,sections:l,total:a.length+c.length+l.length}},q_=mt({__name:"TutorialFormattedText",props:{text:{default:""},tag:{default:"span"},variant:{default:"surface"}},setup(e){const t=e,n=L(()=>{if(!t.text)return[];const i=t.text.replace(/```[a-z]*\n?/gi,"").replace(/```/g,"").split("`"),a=[];for(let c=0;c<i.length;c++){const l=i[c];l&&(c%2===1?a.push({type:"code",content:l}):a.push({type:"text",content:l}))}return a});return(s,i)=>(f(),at(Up(e.tag),{class:"formatted-tutorial-text"},{default:Xe(()=>[(f(!0),g(Ee,null,Ue(n.value,(a,c)=>(f(),g(Ee,{key:c},[a.type==="code"?(f(),g("code",{key:0,class:Be(["inline-code-badge",`code-${e.variant}`])},p(a.content),3)):(f(),g(Ee,{key:1},[Se(p(a.content),1)],64))],64))),128))]),_:1}))}}),kt=pt(q_,[["__scopeId","data-v-b1e6f946"]]),R_={class:"tutor-search"},A_={key:0,class:"search-empty"},L_={key:0,class:"tab-break","aria-hidden":"true"},z_=["value","selected"],O_={class:"group-body"},D_=["onClick"],M_={class:"row-main"},N_={class:"kind-chip chip-section"},F_={class:"row-name is-topic"},W_={class:"row-snippet"},B_={key:0},U_={class:"row-where"},j_={class:"group-body"},H_=["onClick"],G_={class:"row-main"},V_={class:"kind-chip"},K_={class:"row-name"},Q_={class:"row-detail"},Y_={class:"row-where"},J_={class:"group-body"},X_=["onClick"],Z_={class:"row-main"},ew={class:"row-name is-topic"},tw={class:"row-detail"},nw={class:"row-where"},sw=mt({__name:"TutorSearchResults",props:{query:{}},emits:["open-topic","close"],setup(e,{emit:t}){const n=e,s=t,{t:i,tf:a}=It(),c=L(()=>$_(n.query)),l={function:"searchKindFunction",method:"searchKindMethod",module:"searchKindModule",keyword:"searchKindKeyword",exception:"searchKindException",command:"searchKindCommand",api:"searchKindApi"},u=V=>i(l[V]),v=V=>V.replace(/`/g,""),b=V=>`s|${V.topicId}|${V.sectionIndex??"article"}|${V.heading}`,I=V=>`a|${V.topicId}|${V.name}`,T=V=>`t|${V.topicId}`,y=["topics","sections","apis"],M=["sections","apis","topics"],j=L(()=>({sections:c.value.sections.length,apis:c.value.apis.length,topics:c.value.topics.length})),te=()=>M.find(V=>j.value[V]>0)||"",S=L(()=>{const V=[];for(const Pe of y)j.value[Pe]!==0&&(Pe==="sections"&&V.push({id:Pe,label:a("searchGroupSection",{count:j.value[Pe]})}),Pe==="apis"&&V.push({id:Pe,label:a("searchGroupApi",{count:j.value[Pe]})}),Pe==="topics"&&V.push({id:Pe,label:a("searchGroupTopic",{count:j.value[Pe]})}));return V}),W=C(te()),P=C(-1),ne=V=>{var Me;const Pe=(Me=V.currentTarget)==null?void 0:Me.value;if(P.value=-1,typeof Pe=="string"&&y.includes(Pe)){W.value=Pe;return}const be=te();W.value="",ot(()=>{W.value=be})},ie=L(()=>{const V=[];if(W.value==="sections")for(const Pe of c.value.sections)V.push({key:b(Pe),target:{topicId:Pe.topicId,sectionIndex:Pe.sectionIndex,term:Pe.term}});if(W.value==="apis")for(const Pe of c.value.apis)V.push({key:I(Pe),target:{topicId:Pe.topicId,sectionIndex:Pe.sectionIndex,rowIndex:Pe.rowIndex}});if(W.value==="topics")for(const Pe of c.value.topics)V.push({key:T(Pe),target:{topicId:Pe.topicId}});return V}),re=L(()=>ie.value.map(V=>V.target)),ge=L(()=>{var V;return((V=ie.value[P.value])==null?void 0:V.key)||""}),qe=V=>{const Pe=re.value[V];Pe&&s("open-topic",Pe)},Le=V=>{if(V.key==="Escape"){V.preventDefault(),s("close");return}const Pe=re.value.length;Pe!==0&&(V.key==="ArrowDown"?(V.preventDefault(),P.value=(P.value+1)%Pe,Te()):V.key==="ArrowUp"?(V.preventDefault(),P.value=P.value<=0?Pe-1:P.value-1,Te()):V.key==="Enter"&&(V.preventDefault(),qe(P.value<0?0:P.value)))},Te=async()=>{await ot();const V=document.querySelector(".result-row.is-keyboard-active");V==null||V.scrollIntoView({block:"nearest"})};Fe(()=>n.query,()=>{P.value=-1,(!W.value||j.value[W.value]===0)&&(W.value=te())}),Kt(()=>window.addEventListener("keydown",Le,!0)),Ht(()=>window.removeEventListener("keydown",Le,!0));const de=(V,Pe)=>{const be=Pe.trim().toLowerCase();if(!be)return[{text:V,hit:!1}];const Me=V.toLowerCase(),Ye=[];let Y=0,$=Me.indexOf(be);for(;$>=0;)$>Y&&Ye.push({text:V.slice(Y,$),hit:!1}),Ye.push({text:V.slice($,$+be.length),hit:!0}),Y=$+be.length,$=Me.indexOf(be,Y);return Y<V.length&&Ye.push({text:V.slice(Y),hit:!1}),Ye};return(V,Pe)=>(f(),g("div",R_,[c.value.total===0?(f(),g("div",A_,[Pe[0]||(Pe[0]=o("span",{class:"material-symbols-rounded empty-icon"},"search_off",-1)),o("p",null,p(r(i)("searchNoResult")),1)])):(f(),g(Ee,{key:1},[o("m3e-filter-chip-set",{class:"group-tabs","aria-label":"搜索结果分组",onChange:ne},[(f(!0),g(Ee,null,Ue(S.value,(be,Me)=>(f(),g(Ee,{key:be.id},[be.id==="apis"&&Me>0?(f(),g("span",L_)):U("",!0),o("m3e-filter-chip",{value:be.id,selected:W.value===be.id},p(be.label),9,z_)],64))),128))],32),Rt(o("div",O_,[(f(!0),g(Ee,null,Ue(c.value.sections,be=>(f(),g("button",{key:b(be),type:"button",class:Be(["result-row",{"is-keyboard-active":ge.value===b(be)}]),onClick:Me=>s("open-topic",{topicId:be.topicId,sectionIndex:be.sectionIndex,term:be.term})},[o("span",M_,[o("span",N_,p(r(i)("searchKindSection")),1),o("span",F_,[je(kt,{text:be.heading||v(be.topicTitle)},null,8,["text"])])]),o("span",W_,[(f(!0),g(Ee,null,Ue(de(be.snippet,be.term),(Me,Ye)=>(f(),g(Ee,{key:Ye},[Me.hit?(f(),g("mark",B_,p(Me.text),1)):(f(),g(Ee,{key:1},[Se(p(Me.text),1)],64))],64))),128))]),o("span",U_,p(be.seriesTitle)+" · "+p(v(be.topicTitle)),1)],10,D_))),128))],512),[[is,W.value==="sections"]]),Rt(o("div",j_,[(f(!0),g(Ee,null,Ue(c.value.apis,be=>(f(),g("button",{key:be.topicId+"|"+be.name,type:"button",class:Be(["result-row",{"is-keyboard-active":ge.value===I(be)}]),onClick:Me=>s("open-topic",{topicId:be.topicId,sectionIndex:be.sectionIndex,rowIndex:be.rowIndex})},[o("span",G_,[o("span",V_,p(u(be.kind)),1),o("span",K_,p(be.name),1)]),o("span",Q_,p(be.detail),1),o("span",Y_,p(be.seriesTitle)+" · "+p(v(be.topicTitle)),1)],10,H_))),128))],512),[[is,W.value==="apis"]]),Rt(o("div",J_,[(f(!0),g(Ee,null,Ue(c.value.topics,be=>(f(),g("button",{key:be.topicId,type:"button",class:Be(["result-row",{"is-keyboard-active":ge.value===T(be)}]),onClick:Me=>s("open-topic",{topicId:be.topicId})},[o("span",Z_,[o("span",ew,[je(kt,{text:be.title},null,8,["text"])])]),o("span",tw,[je(kt,{text:be.summary},null,8,["text"])]),o("span",nw,p(be.seriesTitle)+" · "+p(v(be.stageTitle)),1)],10,X_))),128))],512),[[is,W.value==="topics"]])],64))]))}}),Zd=pt(sw,[["__scopeId","data-v-492e4648"]]),iw=["title"],ow={class:"material-symbols-rounded-fill"},aw={key:0,class:"tree-content"},rw={class:"tree-header"},lw=["value"],cw=["value","selected"],uw={class:"search-box"},dw=["placeholder"],pw={key:0,variant:"connected",size:"small",class:"view-switch density-2"},mw=["selected"],fw=["selected","disabled"],hw={key:1,class:"tree-action-list"},gw=["open","onOpening","onClosing"],vw={class:"stage-title-text"},yw={slot:"items",class:"topic-items"},bw=["disabled","onClick"],_w={class:"topic-title-text"},ww={key:0,class:"material-symbols-rounded chip-icon"},xw=["open","onOpening","onClosing"],kw={class:"stage-title-text"},Tw={slot:"items",class:"topic-items"},Sw=["onClick"],Ew={class:"topic-title-text"},Iw={key:0,slot:"trailing",class:"topic-trailing"},Pw={key:0,class:"material-symbols-rounded completed-check"},Cw=["title","aria-label","onClick"],$w=["open","onOpening","onClosing"],qw={class:"subcat-title-text"},Rw={slot:"items",class:"topic-items"},Aw=["onClick"],Lw={class:"topic-title-text"},zw={key:0,slot:"trailing",class:"topic-trailing"},Ow={key:0,class:"material-symbols-rounded completed-check"},Dw=["title","aria-label","onClick"],Mw={class:"material-symbols-rounded"},Nw={key:1,class:"progress-summary"},Fw=["title"],Ww=["title"],Bw=["title"],Uw=["title"],jw=mt({__name:"TutorialTree",props:{activeTopicId:{},collapsed:{type:Boolean},completedTopics:{},quizStats:{},stages:{},seriesId:{},mode:{},mobile:{type:Boolean}},emits:["select-topic","open-topic","open-quiz","open-quiz-directory","select-series","toggle-collapse","back-to-tutorial"],setup(e,{emit:t}){const{t:n,tf:s}=It(),i=C(null);gd(i,"--tree-scrollbar-width");const a=e,c=t,l=L(()=>a.mode==="quiz"),u=Z=>{var _e;const X=(_e=a.quizStats)==null?void 0:_e[Z];return!!X&&X.total>0&&X.correct===X.total},v=L(()=>a.stages||[]),b=L(()=>Hn().filter(Z=>Z.stages.length>0)),I=Z=>{const X=Z.target.value;!X||X===a.seriesId||c("select-series",X)},T=L(()=>{var X,_e;const Z=[];for(const Re of v.value)(X=Re.topics)==null||X.forEach(ue=>Z.push(ue.id)),(_e=Re.subcategories)==null||_e.forEach(ue=>{var ze;return(ze=ue.topics)==null?void 0:ze.forEach(q=>Z.push(q.id))});return Z}),y=L(()=>T.value.filter(Z=>{var X;return(X=a.completedTopics)==null?void 0:X.has(Z)}).length),M=L(()=>{const Z=Object.values(a.quizStats||{}).filter(_e=>_e.total>0);if(Z.length===0)return null;const X=Z.reduce((_e,Re)=>_e+Re.correct/Re.total,0);return Math.round(X/Z.length*100)}),j=Z=>(a.quizStats,ks(Z)),te=L(()=>v.value.map(Z=>{var Re;const X=ue=>(ue||[]).filter(ze=>ze.kind!=="reference"),_e=X(Z.topics);return(Re=Z.subcategories)==null||Re.forEach(ue=>_e.push(...X(ue.topics))),{stage:Z,rows:_e}}).filter(Z=>Z.rows.length>0)),S=L(()=>te.value.reduce((Z,{rows:X})=>Z+X.filter(_e=>{const Re=j(_e.id);return Re.total>0&&Re.correct===Re.total}).length,0)),W=L(()=>te.value.reduce((Z,{rows:X})=>Z+X.length,0)),P=L(()=>{const Z=new Set;for(const X of v.value){for(const _e of X.topics||[])Cn(_e.id)&&Z.add(_e.id);for(const _e of X.subcategories||[])for(const Re of _e.topics)Cn(Re.id)&&Z.add(Re.id)}return Z}),ne=L(()=>P.value.size>0),ie=Z=>{Z==="quiz"&&de.value||(Z==="article"&&l.value?c("back-to-tutorial"):Z==="quiz"&&!l.value&&c("open-quiz-directory"))},re=Z=>{const X=Z.target,_e=X.dataset.view;if(_e){if(!X.selected){X.selected=_e==="quiz"?l.value:!l.value;return}ie(_e)}},ge=L(()=>v.value.some(Z=>Me(Z).some(X=>X.kind!=="reference"))),qe=Z=>{j(Z).total!==0&&c("open-quiz",Z)},Le=C(""),Te=C(null);Kt(()=>{ot(()=>{var Z;return(Z=Te.value)==null?void 0:Z.focus()})});const de=L(()=>Le.value.trim().length>0),V=Z=>{Le.value="",c("open-topic",Z)},Pe=C({}),be=C({}),Me=Z=>{const X=[...Z.topics||[]];for(const _e of Z.subcategories||[])X.push(..._e.topics);return X},Ye=Z=>{const X=v.value.findIndex(Re=>Re.id===Z);if(X<0)return!1;if(X<2)return!0;const _e=Me(v.value[X]);return _e.length>0&&_e.every(Re=>Re.kind==="reference")},Y=Z=>{if(Le.value)return!0;const X=Pe.value[Z];return X===void 0?Ye(Z):!X},$=Z=>!!Le.value||!be.value[Z],B=Z=>{de.value||Y(Z)||(Pe.value[Z]=!1)},N=Z=>{de.value||Y(Z)&&(Pe.value[Z]=!0)},G=Z=>{de.value||$(Z)||(be.value[Z]=!1)},J=Z=>{de.value||$(Z)&&(be.value[Z]=!0)},ve=()=>{var Z,X;if(a.activeTopicId){for(const _e of v.value)if((Z=_e.topics)!=null&&Z.some(Re=>Re.id===a.activeTopicId)&&(Pe.value[_e.id]=!1),_e.subcategories)for(const Re of _e.subcategories)(X=Re.topics)!=null&&X.some(ue=>ue.id===a.activeTopicId)&&(Pe.value[_e.id]=!1,be.value[Re.id]=!1);ot(()=>{setTimeout(()=>{const _e=i.value,Re=_e==null?void 0:_e.querySelector(".topic-item.is-active");if(!Re||!_e)return;const ue=Re.getBoundingClientRect().top-_e.getBoundingClientRect().top;_e.scrollTo({top:_e.scrollTop+ue-(_e.clientHeight-Re.clientHeight)/2,behavior:"smooth"})},80)})}};Fe(()=>a.activeTopicId,Z=>{Z&&ve()},{immediate:!0}),Fe(()=>a.collapsed,Z=>{Z||ve()});const ke=L(()=>{if(!Le.value.trim())return v.value;const Z=Le.value.toLowerCase().trim();return v.value.map(X=>{let _e=[];X.topics&&(_e=X.topics.filter(ze=>ze.title.toLowerCase().includes(Z)||ze.summary.toLowerCase().includes(Z)));let Re=[];X.subcategories&&(Re=X.subcategories.map(ze=>({...ze,topics:ze.topics.filter(q=>q.title.toLowerCase().includes(Z)||q.summary.toLowerCase().includes(Z))})).filter(ze=>ze.topics.length>0||ze.title.toLowerCase().includes(Z)));const ue=X.title.toLowerCase().includes(Z);return ue||_e.length>0||Re.length>0?{...X,topics:ue?X.topics:_e,subcategories:ue?X.subcategories:Re}:null}).filter(Boolean)});return(Z,X)=>(f(),g("div",{class:Be(["tutorial-tree-container",{"is-collapsed":e.collapsed}])},[o("div",{class:"tree-collapse-toggle",title:e.collapsed?r(n)("tutorialExpandCatalog"):r(n)("tutorialCollapseCatalog")},[o("m3e-icon-button",{size:"extra-small",onClick:X[0]||(X[0]=_e=>c("toggle-collapse")),width:"narrow"},[o("span",ow,p(e.collapsed?"chevron_right":"chevron_left"),1)])],8,iw),e.collapsed?U("",!0):(f(),g("div",aw,[o("div",rw,[Se(p(r(n)("tutorUrl"))+" ",1),o("m3e-select",{class:"series-select density-3",value:e.seriesId||"",onChange:I},[(f(!0),g(Ee,null,Ue(b.value,_e=>(f(),g("m3e-option",{key:_e.id,value:_e.id,selected:_e.id===e.seriesId},p(_e.title),9,cw))),128))],40,lw)]),o("div",uw,[o("m3e-search-bar",{class:"tree-search-bar",clearable:"",onClear:X[2]||(X[2]=_e=>Le.value="")},[X[6]||(X[6]=o("span",{slot:"leading",class:"material-symbols-rounded"},"search",-1)),Rt(o("input",{ref_key:"searchInputRef",ref:Te,slot:"input","onUpdate:modelValue":X[1]||(X[1]=_e=>Le.value=_e),placeholder:r(n)("tutorialSearchPlaceholder")},null,8,dw),[[bn,Le.value]])],32)]),ne.value&&!e.mobile?(f(),g("m3e-button-group",pw,[o("m3e-button",{toggle:"",variant:"tonal",shape:"square",size:"small","data-view":"article",selected:!l.value,onChange:re},[X[7]||(X[7]=o("span",{class:"material-symbols-rounded",slot:"icon"},"article",-1)),Se(" "+p(r(n)("viewArticles")),1)],40,mw),o("m3e-button",{toggle:"",variant:"tonal",shape:"square",size:"small","data-view":"quiz",selected:l.value,disabled:de.value,onChange:re},[X[8]||(X[8]=o("span",{class:"material-symbols-rounded",slot:"icon"},"fact_check",-1)),Se(" "+p(r(n)("quizShort")),1)],40,fw)])):U("",!0),o("div",{ref_key:"treeListRef",ref:i,class:"tree-nodes-scroll"},[Le.value.trim()?(f(),at(Zd,{key:0,query:Le.value,onOpenTopic:V,onClose:X[3]||(X[3]=_e=>Le.value="")},null,8,["query"])):(f(),g("m3e-action-list",hw,[l.value?(f(),g(Ee,{key:0},[(f(!0),g(Ee,null,Ue(te.value,({stage:_e,rows:Re})=>(f(),g("m3e-expandable-list-item",{key:_e.id,class:"stage-item",open:Y(_e.id),onOpening:ue=>B(_e.id),onClosing:ue=>N(_e.id)},[X[10]||(X[10]=o("span",{slot:"leading",class:"material-symbols-rounded-fill"},"folder",-1)),o("span",vw,p(_e.title),1),o("div",yw,[(f(!0),g(Ee,null,Ue(Re,ue=>(f(),g("m3e-list-action",{key:ue.id,class:Be(["topic-item",{"is-active":e.activeTopicId===ue.id}]),disabled:j(ue.id).total===0,onClick:ze=>qe(ue.id)},[X[9]||(X[9]=o("span",{slot:"leading",class:"material-symbols-rounded"},"fact_check",-1)),o("span",_w,p(ue.title),1),o("span",{slot:"trailing",class:Be(["quiz-score-chip",{"chip-none":j(ue.id).total===0,"chip-done":j(ue.id).total>0&&j(ue.id).correct===j(ue.id).total}])},[j(ue.id).total===0?(f(),g(Ee,{key:0},[Se(p(r(n)("scoreNone")),1)],64)):(f(),g(Ee,{key:1},[j(ue.id).correct===j(ue.id).total?(f(),g("span",ww,"check_circle")):U("",!0),Se(" "+p(j(ue.id).correct)+"/"+p(j(ue.id).total),1)],64))],2)],10,bw))),128))])],40,gw))),128)),te.value.length===0?(f(),at(yn,{key:0,icon:"search_off",text:r(n)("noTutorialMatch")},null,8,["text"])):U("",!0)],64)):(f(),g(Ee,{key:1},[(f(!0),g(Ee,null,Ue(ke.value,_e=>(f(),g("m3e-expandable-list-item",{key:_e.id,class:"stage-item",open:Y(_e.id),onOpening:Re=>B(_e.id),onClosing:Re=>N(_e.id)},[X[12]||(X[12]=o("span",{slot:"leading",class:"material-symbols-rounded-fill"},"folder",-1)),o("span",kw,p(_e.title),1),o("div",Tw,[(f(!0),g(Ee,null,Ue(_e.topics,Re=>{var ue,ze;return f(),g("m3e-list-action",{key:Re.id,class:Be(["topic-item",{"is-active":e.activeTopicId===Re.id}]),onClick:q=>c("select-topic",Re.id)},[o("span",{slot:"leading",class:Be(e.activeTopicId===Re.id?"material-symbols-rounded-fill":"material-symbols-rounded")},"article",2),o("span",Ew,p(Re.title),1),(ue=e.completedTopics)!=null&&ue.has(Re.id)||P.value.has(Re.id)&&!e.mobile?(f(),g("div",Iw,[(ze=e.completedTopics)!=null&&ze.has(Re.id)?(f(),g("span",Pw,"check_circle")):U("",!0),P.value.has(Re.id)&&!e.mobile?(f(),g("button",{key:1,type:"button",class:Be(["quiz-entry-btn",{"is-done":u(Re.id)}]),title:u(Re.id)?r(n)("quizDoneTitle"):r(n)("completeQuizTitle"),"aria-label":u(Re.id)?r(n)("quizDoneTitle"):r(n)("completeQuizTitle"),onClick:lt(q=>qe(Re.id),["stop","prevent"]),onKeydown:X[4]||(X[4]=lt(()=>{},["stop"]))},[o("span",{class:Be(u(Re.id)?"material-symbols-rounded-fill":"material-symbols-rounded")},p(u(Re.id)?"done_all":"quiz"),3)],42,Cw)):U("",!0)])):U("",!0)],10,Sw)}),128)),(f(!0),g(Ee,null,Ue(_e.subcategories,Re=>(f(),g("m3e-expandable-list-item",{key:Re.id,class:"subcat-item",open:$(Re.id),onOpening:ue=>G(Re.id),onClosing:ue=>J(Re.id)},[X[11]||(X[11]=o("span",{slot:"leading",class:"material-symbols-rounded-fill"},"folder_special",-1)),o("span",qw,p(Re.title),1),o("div",Rw,[(f(!0),g(Ee,null,Ue(Re.topics,ue=>{var ze,q;return f(),g("m3e-list-action",{key:ue.id,class:Be(["topic-item",{"is-active":e.activeTopicId===ue.id}]),onClick:K=>c("select-topic",ue.id)},[o("span",{slot:"leading",class:Be(e.activeTopicId===ue.id?"material-symbols-rounded-fill":"material-symbols-rounded")},"article",2),o("span",Lw,p(ue.title),1),(ze=e.completedTopics)!=null&&ze.has(ue.id)||P.value.has(ue.id)&&!e.mobile?(f(),g("div",zw,[(q=e.completedTopics)!=null&&q.has(ue.id)?(f(),g("span",Ow,"check_circle")):U("",!0),P.value.has(ue.id)&&!e.mobile?(f(),g("button",{key:1,type:"button",class:Be(["quiz-entry-btn",{"is-done":u(ue.id)}]),title:u(ue.id)?r(n)("quizDoneTitle"):r(n)("completeQuizTitle"),"aria-label":u(ue.id)?r(n)("quizDoneTitle"):r(n)("completeQuizTitle"),onClick:lt(K=>qe(ue.id),["stop","prevent"]),onKeydown:X[5]||(X[5]=lt(()=>{},["stop"]))},[o("span",Mw,p(u(ue.id)?"done_all":"quiz"),1)],42,Dw)):U("",!0)])):U("",!0)],10,Aw)}),128))])],40,$w))),128))])],40,xw))),128)),ke.value.length===0?(f(),at(yn,{key:0,icon:"search_off",text:r(n)("noTutorialMatch")},null,8,["text"])):U("",!0)],64))]))],512),l.value||ge.value||ne.value?(f(),g("div",Nw,[l.value?(f(),g("span",{key:0,class:"progress-chip is-score",title:r(n)("progressQuizTooltip")},[X[13]||(X[13]=o("span",{class:"material-symbols-rounded"},"scoreboard",-1)),o("span",null,p(r(s)("progressQuizPassed",{done:S.value,total:W.value})),1)],8,Fw)):(f(),g(Ee,{key:1},[ge.value?(f(),g("span",{key:0,class:"progress-chip",title:r(n)("progressTopicsTooltip")},[X[14]||(X[14]=o("span",{class:"material-symbols-rounded"},"task_alt",-1)),o("span",null,p(r(s)("progressTopicsDone",{done:y.value,total:T.value.length})),1)],8,Ww)):U("",!0),ne.value&&!e.mobile?(f(),g("span",{key:1,class:Be(["progress-chip is-score",{"is-empty":M.value===null}]),title:r(n)("progressQuizTooltip")},[X[15]||(X[15]=o("span",{class:"material-symbols-rounded"},"scoreboard",-1)),o("span",null,p(M.value===null?r(n)("progressNoQuiz"):r(s)("progressQuizAverage",{score:M.value})),1)],10,Bw)):U("",!0)],64))])):U("",!0),o("m3e-fab",{class:"locate-fab",size:"small",title:r(n)("locateCurrentTopic"),onClick:ve},[...X[16]||(X[16]=[o("span",{class:"material-symbols-rounded"},"my_location",-1)])],8,Uw)]))],2))}}),Hw=pt(jw,[["__scopeId","data-v-c802443f"]]),ep="python_you_study_days",Gw="python_you_completed_topics",fu=1,hu=864e5,dl=e=>{const t=new Date(e),n=s=>String(s).padStart(2,"0");return`${t.getFullYear()}-${n(t.getMonth()+1)}-${n(t.getDate())}`};let Aa=null;function tp(){if(Aa)return Aa;let e={version:fu,days:{}};try{const t=We.getItem(ep);if(t){const n=JSON.parse(t),s=n&&typeof n=="object"&&"days"in n?n.days:n;if(s&&typeof s=="object")for(const[i,a]of Object.entries(s))/^\d{4}-\d{2}-\d{2}$/.test(i)&&(typeof a!="number"||!Number.isFinite(a)||a<0||(e.days[i]=a))}}catch{e={version:fu,days:{}}}return Aa=e,e}function Vw(e){Aa=e;try{We.setItem(ep,JSON.stringify(e))}catch{}}function gu(e=0,t=Date.now()){const n=tp(),s=dl(t),i=n.days[s]||0,a=i+Math.max(e,0);a===i&&i>0||(n.days[s]=a,Vw(n))}function Ll(e=Date.now()){const t=tp(),n=Object.keys(t.days).sort(),s=n.length,i=n.reduce((v,b)=>v+t.days[b],0),a=t.days[dl(e)]||0;let c=0;const l=new Date(e),u=v=>t.days[dl(v)]!==void 0;for(u(e)||l.setTime(l.getTime()-hu);u(l.getTime());)c++,l.setTime(l.getTime()-hu);return{streak:c,activeDays:s,totalSeconds:i,todaySeconds:a}}function zl(){try{const e=We.getItem(Gw);if(e){const t=JSON.parse(e);if(Array.isArray(t))return new Set(t.filter(n=>typeof n=="string"))}}catch{}return new Set}const jr=e=>{var n,s;const t=[];for(const i of e.stages)(n=i.topics)==null||n.forEach(a=>t.push(a)),(s=i.subcategories)==null||s.forEach(a=>a.topics.forEach(c=>t.push(c)));return t};function Kw(e=Date.now()){const t=zl(),n=[];for(const T of Hn()){const y=jr(T).filter(S=>S.kind!=="reference"),M=y.filter(S=>t.has(S.id)).length;let j=0,te=0;for(const S of jr(T)){if(!Cn(S.id))continue;const W=ks(S.id);j+=W.correct,te+=W.total}n.push({id:T.id,title:T.title,total:y.length,done:M,percent:y.length===0?0:Math.round(M/y.length*100),quizPassed:j,quizTotal:te})}const s=n.reduce((T,y)=>T+y.total,0),i=n.reduce((T,y)=>T+y.done,0),a=n.reduce((T,y)=>T+y.quizPassed,0),c=n.reduce((T,y)=>T+y.quizTotal,0),l=new Map;for(const T of Hn())for(const y of jr(T))l.set(y.id,T.title);const u=Nn(),v=u.filter(T=>!T.masteredAt),b=new Map,I=new Map;for(const T of v){b.set(T.type,(b.get(T.type)||0)+1);const y=l.get(T.topicId)||"未归类";I.set(y,(I.get(y)||0)+1)}return{generatedAt:e,series:n,overall:{total:s,done:i,percent:s===0?0:Math.round(i/s*100),quizPassed:a,quizTotal:c,quizPercent:c===0?0:Math.round(a/c*100)},wrong:{pending:v.length,due:v.filter(T=>T.dueAt<=e).length,mastered:u.length-v.length,byType:[...b.entries()].map(([T,y])=>({type:T,count:y})).sort((T,y)=>y.count-T.count),bySeries:[...I.entries()].map(([T,y])=>({title:T,count:y})).sort((T,y)=>y.count-T.count)},study:Ll(e)}}const np="python_you_onboarding";function or(){try{const e=We.getItem(np);if(e){const t=JSON.parse(e);return{dismissed:!!t.dismissed,ranExample:!!t.ranExample}}}catch{}return{dismissed:!1,ranExample:!1}}function Ol(e){try{We.setItem(np,JSON.stringify(e))}catch{}}function Hr(){const e=or(),t=!!We.getItem("python_you_last_series"),n=We.getItem("python_you_last_tutorial_topic")||"",s=zl().size>0||!!n&&n!=="p1_home",i=[t,s,e.ranExample].filter(Boolean).length;return{picked:t,read:s,ran:e.ranExample,dismissed:e.dismissed,done:i}}function Qw(){const e=or();e.ranExample||Ol({...e,ranExample:!0})}function Yw(){const e=or();Ol({...e,dismissed:!0})}function Jw(){const e=or();Ol({...e,dismissed:!1})}const Xw={class:"content-wrapper"},Zw={class:"main-content"},ex={key:0,class:"article-header"},tx=["title"],nx={class:"material-symbols-rounded"},sx={class:"article-breadcrumb density-3"},ix={disabled:""},ox={class:"meta-info-bar"},ax={class:"meta-item"},rx={class:"meta-item"},lx={class:"article-title","m3e-toc-ignore":""},cx={class:"article-summary"},ux={key:2,variant:"surface",class:"tutorial-callout overview-callout"},dx={key:3,class:"code-example-card"},px={class:"card-header"},mx={class:"header-left"},fx={class:"code-title"},hx={class:"header-actions"},gx={class:"material-symbols-rounded"},vx=["innerHTML"],yx=["id"],bx={key:0,class:"section-heading"},_x={class:"section-text"},wx={key:1,class:"md3-table-wrapper"},xx={class:"md3-tutorial-table"},kx=["id"],Tx={key:2,class:"code-example-card sub-card"},Sx={class:"card-header"},Ex={class:"code-title"},Ix={class:"header-actions"},Px=["onClick"],Cx={class:"material-symbols-rounded"},$x=["onClick"],qx=["innerHTML"],Rx={key:3,variant:"secondary",class:"tutorial-callout"},Ax=["variant"],Lx={slot:"icon",class:"material-symbols-rounded"},zx={key:0,slot:"label"},Ox={key:4,variant:"surface",class:"tutorial-callout"},Dx={slot:"label"},Mx={class:"callout-list"},Nx={key:5,variant:"primary",class:"tutorial-callout"},Fx={slot:"label"},Wx={class:"callout-list"},Bx={key:6,class:"completed-bar"},Ux=["selected"],jx={slot:"icon",class:"material-symbols-rounded"},Hx=["title"],Gx={class:"tutorial-nav-footer"},Vx={class:"nav-text-group"},Kx={class:"nav-direction"},Qx={class:"nav-title"},Yx={key:1,class:"nav-placeholder"},Jx={class:"nav-text-group right-align"},Xx={class:"nav-direction"},Zx={class:"nav-title"},e0=["title"],t0=["title"],n0={key:0,class:"toc-sidebar"},s0={for:"tutorial-article","max-depth":"2",class:"toc-nav"},i0={slot:"overline"},o0={slot:"title"},a0={class:"toc-drawer"},r0={class:"toc-drawer-head"},l0={class:"toc-drawer-title"},c0=["title"],u0={for:"tutorial-article","max-depth":"2",class:"toc-nav"},d0={slot:"overline"},p0={slot:"title"},m0=232,vu="tutorial-search",f0=mt({__name:"TutorialContent",props:{topic:{},isCompleted:{type:Boolean},stages:{},seriesTitle:{},codeTheme:{},searchTarget:{},returnToQuizTopicId:{},backMode:{default:"home"},showTocDrawer:{type:Boolean,default:!0},embedded:{type:Boolean,default:!1},mobile:{type:Boolean,default:!1}},emits:["select-topic","back","back-to-home","load-code-to-editor","toggle-completed","open-quiz","return-to-quiz","contextmenu-tutorial"],setup(e,{emit:t}){const n=e,s=L(()=>`theme-${n.codeTheme||"github-dark"}`),i=F=>{switch(F){case"primary":return"psychology";case"secondary":return"info";case"tertiary":return"lightbulb";case"error":return"warning"}},a=t,c=C(null),l=C(""),u=C(!1),{t:v}=It(),b=L(()=>!!Cn(n.topic.id)),I=()=>a("toggle-completed"),T=()=>a("open-quiz"),y=()=>{n.backMode==="previous"?a("back"):a("back-to-home")},M=()=>{u.value=!0},j=()=>{u.value=!1},te=C(!1),S=C(!1),W=650+m0,P=W-60;let ne=null;const ie=()=>{const F=c.value;if(!F)return;const R=F.clientWidth-64;S.value?R<P&&(S.value=!1):R>=W&&(S.value=!0)},re=F=>F.split(`
`).filter(R=>R.trim()).length,ge=L(()=>{const F=n.topic.content;let R=(n.topic.summary||"").length+(F.overview||"").length,k=0,x=0,D=0;for(const Oe of F.sections){R+=(Oe.heading||"").length+(Oe.text||"").length+(Oe.notes||"").length;for(const oe of Oe.callouts||[])R+=(oe.label||"").length+oe.content.length;Oe.table&&(R+=Oe.table.headers.join("").length+Oe.table.rows.flat().join("").length,x+=Oe.table.rows.length),Oe.code&&(k+=re(Oe.code)),Oe.heading&&D++}R+=(F.takeaways||[]).join("").length+(F.tips||[]).join("").length,F.codeExample&&(k+=re(F.codeExample));const fe=R/300+(k+x+D)*5/60;return Math.max(1,Math.ceil(fe))}),qe=L(()=>n.topic.kind==="reference"),Le=L(()=>!qe.value&&n.topic.content.sections.some(F=>F.heading)),Te=L(()=>{const F=Re.value.length,R=ue.value+1;return F>0?`${R} / ${F}`:""}),de=()=>{var F;(F=vn(c.value))==null||F.scrollTo({top:0,behavior:"smooth"})},V=F=>`python_you_tutorial_scroll_${F}`,Pe=F=>{var x;const R=F||((x=n.topic)==null?void 0:x.id);if(!R)return;const k=vn(c.value);k&&We.setItem(V(R),k.scrollTop.toString())},be=()=>{var R;et();const F=vn(c.value);!F||!((R=n.topic)!=null&&R.id)||(We.setItem(V(n.topic.id),F.scrollTop.toString()),te.value=F.scrollTop>400)},Me=F=>{mi(c.value,R=>{if(n.searchTarget&&n.searchTarget.topicId===n.topic.id){J();return}if(F){R.scrollTop=0;return}const k=We.getItem(V(n.topic.id));R.scrollTop=k===null?0:parseFloat(k)||0})};let Ye=0,Y=null,$=null;const B=F=>F.sectionIndex===void 0?null:F.rowIndex!==void 0?`api-${n.topic.id}-${F.sectionIndex}-${F.rowIndex}`:`section-${n.topic.id}-${F.sectionIndex}`,N=()=>{var R;(R=CSS.highlights)==null||R.delete(vu),$!==null&&(window.clearTimeout($),$=null)},G=(F,R)=>{N();const k=(R||"").trim();if(!F||!k)return;const x=window.Highlight,D=CSS;if(!x||!D.highlights)return;const fe=k.toLowerCase(),Oe=document.createTreeWalker(F,NodeFilter.SHOW_TEXT,{acceptNode(st){const bt=st.parentElement;return!bt||bt.closest("script, style")?NodeFilter.FILTER_REJECT:(st.nodeValue||"").toLowerCase().includes(fe)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}}),oe=[];for(;Oe.nextNode()&&oe.length<30;){const st=Oe.currentNode,rt=(st.nodeValue||"").toLowerCase();let Qt=0,le=rt.indexOf(fe);for(;le>=0&&oe.length<30;){const pe=document.createRange();pe.setStart(st,le),pe.setEnd(st,le+k.length),oe.push(pe),Qt=le+k.length,le=rt.indexOf(fe,Qt)}}oe.length>0&&(D.highlights.set(vu,new x(...oe)),$=window.setTimeout(N,5e3))},J=()=>{const F=n.searchTarget;if(!F||F.topicId!==n.topic.id)return;const R=++Ye,k=B(F),x=k?`#${CSS.escape(k)}`:".main-content";if(!k&&!F.term)return;const D=fe=>{var st;if(R!==Ye)return;const Oe=(st=c.value)==null?void 0:st.querySelector(x),oe=vn(c.value);if(Oe&&oe&&Oe.getBoundingClientRect().height>0){const bt=Oe.getBoundingClientRect().top-oe.getBoundingClientRect().top-24;Math.abs(bt)>1&&(oe.scrollTop=Math.max(0,oe.scrollTop+bt)),k&&(document.querySelectorAll(".is-search-target").forEach(rt=>rt.classList.remove("is-search-target")),Oe.offsetWidth,Oe.classList.add("is-search-target"),Y!==null&&window.clearTimeout(Y),Y=window.setTimeout(()=>{Oe.classList.remove("is-search-target"),Y=null},2400)),G(Oe,F.term);return}fe>0&&requestAnimationFrame(()=>D(fe-1))};D(120)},ve=F=>{const R=c.value;R&&(Object.defineProperty(R,"scrollTop",{configurable:!0,get:()=>F.scrollTop,set:k=>{F.scrollTop=k}}),F.addEventListener("scroll",()=>R.dispatchEvent(new Event("scroll"))))};let ke=null,Z=null;Kt(()=>{Z=mi(c.value,F=>{F.addEventListener("scroll",be),ke=()=>F.removeEventListener("scroll",be),ve(F)}),Me(!1),ie(),ne=new ResizeObserver(ie),c.value&&ne.observe(c.value)}),Ht(()=>{Pe()}),fl(()=>{Z==null||Z(),Z=null,ke==null||ke(),ke=null,ne==null||ne.disconnect(),ne=null,Ye++,N(),Y!==null&&(window.clearTimeout(Y),Y=null)}),Fe(()=>{var F;return(F=n.topic)==null?void 0:F.id},(F,R)=>{F!==R&&(R&&Pe(R),N(),u.value=!1,Me(!0))}),Fe(()=>{var F;return(F=n.searchTarget)==null?void 0:F.nonce},()=>{n.searchTarget&&n.searchTarget.topicId===n.topic.id&&J()});const X=F=>{if(!F)return"";try{return Dn.highlight(F,{language:"python"}).value}catch{return F.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}},_e=L(()=>n.stages||[]),Re=L(()=>{const F=[];for(const R of _e.value)if(R.topics&&F.push(...R.topics),R.subcategories)for(const k of R.subcategories)k.topics&&F.push(...k.topics);return F}),ue=L(()=>Re.value.findIndex(F=>F.id===n.topic.id)),ze=L(()=>ue.value>0?Re.value[ue.value-1]:null),q=L(()=>ue.value>=0&&ue.value<Re.value.length-1?Re.value[ue.value+1]:null),K=async(F,R)=>{await Ki(F)&&(l.value=R,setTimeout(()=>{l.value===R&&(l.value="")},2e3))},we=F=>{Qw(),a("load-code-to-editor",{code:F,topicId:n.topic.id,topicTitle:n.topic.title})},Ie=C({visible:!1,syntax:"",description:"",x:0,y:0});let Je=0;const et=()=>{Ie.value.visible&&(Ie.value.visible=!1)},he=(F,R,k)=>{var Oe;const x=document,D=(Oe=x.caretRangeFromPoint)==null?void 0:Oe.call(x,F,R);if(!D||D.startContainer.nodeType!==Node.TEXT_NODE||!k.contains(D.startContainer))return null;const fe=document.createRange();return fe.setStart(k,0),fe.setEnd(D.startContainer,D.startOffset),fe.toString().length},ce=F=>{const R=F.currentTarget;cancelAnimationFrame(Je),Je=requestAnimationFrame(()=>{const k=he(F.clientX,F.clientY,R);if(k===null){et();return}const{word:x}=Qa(R.textContent||"",k),D=x?qd(x):null;if(!D){et();return}const fe=D.split(`
`);Ie.value={visible:!0,syntax:fe[0],description:fe.slice(1).join(`
`),x:F.clientX,y:F.clientY}})};return(F,R)=>(f(),g("m3e-content-pane",{ref_key:"contentViewRef",ref:c,id:"tutorial-article",class:"tutorial-content-view",onContextmenu:R[6]||(R[6]=lt(k=>a("contextmenu-tutorial",k),["prevent"]))},[o("div",Xw,[je(zd,{visible:Ie.value.visible,syntax:Ie.value.syntax,description:Ie.value.description,x:Ie.value.x,y:Ie.value.y},null,8,["visible","syntax","description","x","y"]),o("div",Zw,[e.embedded?U("",!0):(f(),g("div",ex,[o("m3e-icon-button",{class:"article-back-btn",variant:"outlined",title:e.backMode==="previous"?r(v)("backToPrevious"):r(v)("backToLearnHome"),onClick:y},[o("span",nx,p(e.backMode==="previous"?"arrow_back":"home"),1)],8,tx),o("m3e-breadcrumb",sx,[o("m3e-breadcrumb-item",{onClick:R[0]||(R[0]=k=>a("back-to-home"))},p(r(v)("navTutorial")),1),o("m3e-breadcrumb-item",ix,p(e.seriesTitle||e.topic.stage),1),o("m3e-breadcrumb-item",null,p(e.topic.title),1)])])),e.returnToQuizTopicId?(f(),g("m3e-button",{key:1,class:"quiz-return-btn",variant:"tonal",size:"small",onClick:R[1]||(R[1]=k=>a("return-to-quiz"))},[R[7]||(R[7]=o("span",{slot:"icon",class:"material-symbols-rounded"},"arrow_back",-1)),Se(" "+p(r(v)("returnToQuiz")),1)])):U("",!0),o("div",ox,[o("span",ax,[R[8]||(R[8]=o("span",{class:"material-symbols-rounded",style:{"font-size":"16px"}},"schedule",-1)),o("span",null,p(r(v)("readingTimeText").replace("{time}",String(ge.value))),1)]),R[10]||(R[10]=o("span",{class:"meta-separator"},"·",-1)),o("span",rx,[R[9]||(R[9]=o("span",{class:"material-symbols-rounded",style:{"font-size":"16px"}},"format_list_numbered",-1)),o("span",null,p(Te.value),1)])]),o("h1",lx,[je(kt,{text:e.topic.title},null,8,["text"])]),o("p",cx,[je(kt,{text:e.topic.summary},null,8,["text"])]),e.topic.content.overview?(f(),g("m3e-callout",ux,[je(kt,{text:e.topic.content.overview,tag:"p",variant:"tertiary"},null,8,["text"])])):U("",!0),e.topic.content.codeExample?(f(),g("div",dx,[o("div",px,[o("div",mx,[R[11]||(R[11]=o("span",{class:"material-symbols-rounded"},"terminal",-1)),o("span",fx,p(r(v)("tutorialInteractiveExample")),1)]),o("div",hx,[o("m3e-icon-button",{variant:"tonal",size:"extra-small",onClick:R[2]||(R[2]=k=>K(e.topic.content.codeExample,"main"))},[o("span",gx,p(l.value==="main"?"check":"content_copy"),1)]),o("m3e-button",{class:"tutorial-run-btn",variant:"filled",size:"extra-small",onClick:R[3]||(R[3]=k=>we(e.topic.content.codeExample))},[R[12]||(R[12]=o("span",{slot:"icon",class:"material-symbols-rounded"},"play_arrow",-1)),Se(" "+p(r(v)("tutorialRunInIDE")),1)])])]),o("pre",{class:Be(["code-block",s.value])},[o("code",{class:"hljs",innerHTML:X(e.topic.content.codeExample),onMousemove:ce,onMouseleave:et},null,40,vx)],2)])):U("",!0),(f(!0),g(Ee,null,Ue(e.topic.content.sections,(k,x)=>(f(),g("div",{key:x,id:`section-${e.topic.id}-${x}`,class:"section-block"},[k.heading&&!qe.value?(f(),g("h2",bx,[je(kt,{text:k.heading},null,8,["text"])])):U("",!0),o("p",_x,[je(kt,{text:k.text},null,8,["text"])]),k.table?(f(),g("div",wx,[o("table",xx,[o("thead",null,[o("tr",null,[(f(!0),g(Ee,null,Ue(k.table.headers,(D,fe)=>(f(),g("th",{key:fe},[je(kt,{text:D},null,8,["text"])]))),128))])]),o("tbody",null,[(f(!0),g(Ee,null,Ue(k.table.rows,(D,fe)=>(f(),g("tr",{key:fe,id:`api-${e.topic.id}-${x}-${fe}`},[(f(!0),g(Ee,null,Ue(D,(Oe,oe)=>(f(),g("td",{key:oe},[je(kt,{text:Oe},null,8,["text"])]))),128))],8,kx))),128))])])])):U("",!0),k.code?(f(),g("div",Tx,[o("div",Sx,[o("span",Ex,p(r(v)("tutorialCodeSnippet")),1),o("div",Ix,[o("m3e-icon-button",{variant:"tonal",size:"extra-small",onClick:D=>K(k.code,`section-${x}`)},[o("span",Cx,p(l.value===`section-${x}`?"check":"content_copy"),1)],8,Px),o("m3e-button",{class:"tutorial-run-btn",variant:"filled",size:"extra-small",onClick:D=>we(k.code)},[R[13]||(R[13]=o("span",{slot:"icon",class:"material-symbols-rounded"},"play_arrow",-1)),Se(" "+p(r(v)("tutorialRunInIDE")),1)],8,$x)])]),o("pre",{class:Be(["code-block",s.value])},[o("code",{class:"hljs",innerHTML:X(k.code),onMousemove:ce,onMouseleave:et},null,40,qx)],2)])):U("",!0),k.notes?(f(),g("m3e-callout",Rx,[R[14]||(R[14]=o("span",{slot:"icon",class:"material-symbols-rounded"},"info",-1)),je(kt,{text:k.notes,variant:"secondary"},null,8,["text"])])):U("",!0),(f(!0),g(Ee,null,Ue(k.callouts,(D,fe)=>(f(),g("m3e-callout",{key:`callout-${fe}`,variant:D.variant,class:"tutorial-callout"},[o("span",Lx,p(i(D.variant)),1),D.label?(f(),g("span",zx,p(D.label),1)):U("",!0),je(kt,{text:D.content,variant:D.variant},null,8,["text","variant"])],8,Ax))),128))],8,yx))),128)),e.topic.content.tips&&e.topic.content.tips.length>0?(f(),g("m3e-callout",Ox,[R[15]||(R[15]=o("span",{slot:"icon",class:"material-symbols-rounded"},"lightbulb",-1)),o("span",Dx,p(r(v)("tutorialTipsTitle")),1),o("ul",Mx,[(f(!0),g(Ee,null,Ue(e.topic.content.tips,(k,x)=>(f(),g("li",{key:x},[je(kt,{text:k,variant:"surface"},null,8,["text"])]))),128))])])):U("",!0),e.topic.content.takeaways&&e.topic.content.takeaways.length>0?(f(),g("m3e-callout",Nx,[R[16]||(R[16]=o("span",{slot:"icon",class:"material-symbols-rounded"},"psychology",-1)),o("span",Fx,p(r(v)("keyTakeaways")),1),o("ul",Wx,[(f(!0),g(Ee,null,Ue(e.topic.content.takeaways,(k,x)=>(f(),g("li",{key:x},[je(kt,{text:k,variant:"primary"},null,8,["text"])]))),128))])])):U("",!0),qe.value?U("",!0):(f(),g("div",Bx,[o("m3e-button",{toggle:"",variant:"filled",size:"medium",selected:!!e.isCompleted,onChange:I},[o("span",jx,p(e.isCompleted?"check_circle":"radio_button_unchecked"),1),Se(" "+p(e.isCompleted?r(v)("markedComplete"):r(v)("markComplete")),1)],40,Ux),b.value&&!e.mobile?(f(),g("m3e-button",{key:0,variant:"filled",size:"medium",title:r(v)("completeQuizTitle"),onClick:T},[R[17]||(R[17]=o("span",{slot:"icon",class:"material-symbols-rounded"},"fact_check",-1)),Se(" "+p(r(v)("quizBtn")),1)],8,Hx)):U("",!0)])),o("div",Gx,[ze.value?(f(),g("m3e-button",{key:0,class:"nav-page-btn prev-btn",onClick:R[4]||(R[4]=k=>a("select-topic",ze.value.id)),variant:"text",size:"medium"},[R[18]||(R[18]=o("span",{slot:"icon",class:"material-symbols-rounded"},"arrow_back",-1)),o("div",Vx,[o("span",Kx,p(r(v)("tutorialPrevious")),1),o("span",Qx,p(ze.value.title),1)])])):(f(),g("div",Yx)),q.value?(f(),g("m3e-button",{key:2,class:"nav-page-btn next-btn",onClick:R[5]||(R[5]=k=>a("select-topic",q.value.id)),variant:"text",size:"medium"},[o("div",Jx,[o("span",Xx,p(r(v)("tutorialNext")),1),o("span",Zx,p(q.value.title),1)]),R[19]||(R[19]=o("span",{slot:"trailing-icon",class:"material-symbols-rounded"},"arrow_forward",-1))])):U("",!0)]),Rt(o("m3e-fab",{class:"tutorial-back-to-top",size:"small",variant:"secondary",title:r(v)("backToTop"),onClick:de},[...R[20]||(R[20]=[o("span",{class:"material-symbols-rounded"},"arrow_upward",-1)])],8,e0),[[is,te.value]]),Le.value&&!S.value&&e.showTocDrawer!==!1&&!e.mobile?(f(),g("m3e-fab",{key:7,class:"tutorial-toc-fab",size:"small",variant:"tonal",title:r(v)("tocOpen"),onClick:M},[...R[21]||(R[21]=[o("span",{class:"material-symbols-rounded"},"toc",-1)])],8,t0)):U("",!0)]),je(ss,{name:"toc-slide"},{default:Xe(()=>[Le.value&&S.value?(f(),g("aside",n0,[o("m3e-toc",s0,[o("span",i0,[je(kt,{text:e.topic.stage},null,8,["text"])]),o("span",o0,p(r(v)("tocTitle")),1)])])):U("",!0)]),_:1})]),(f(),at(Ws,{to:"body"},[je(ss,{name:"toc-drawer"},{default:Xe(()=>[u.value?(f(),g("div",{key:0,class:"toc-drawer-layer",onClick:lt(j,["self"])},[o("aside",a0,[o("div",r0,[o("span",l0,p(r(v)("tocTitle")),1),o("m3e-icon-button",{size:"extra-small",title:r(v)("close"),onClick:j},[...R[22]||(R[22]=[o("span",{class:"material-symbols-rounded"},"close",-1)])],8,c0)]),o("m3e-toc",u0,[o("span",d0,[je(kt,{text:e.topic.stage},null,8,["text"])]),o("span",p0,p(r(v)("tocTitle")),1)])])])):U("",!0)]),_:1})]))],544))}}),sp=pt(f0,[["__scopeId","data-v-baf8d700"]]),h0={class:"quiz-dir-wrapper"},g0={class:"dir-breadcrumb density-3"},v0={class:"quiz-dir-header"},y0=["title"],b0={class:"dir-title"},_0={class:"dir-stages"},w0={class:"dir-stage-header"},x0={class:"dir-stage-title"},k0=["onClick","onKeydown"],T0={class:"dir-topic-title"},S0={key:0,class:"dir-score-chip chip-none"},E0={key:1,class:"dir-score-chip chip-done"},I0={key:2,class:"dir-score-chip"},P0=mt({__name:"QuizDirectory",props:{stages:{},seriesTitle:{},seriesId:{},activeTopicId:{}},emits:["open-quiz","back","back-to-tutorial","back-to-home"],setup(e,{emit:t}){const{t:n}=It(),s=e,i=t,a=L(()=>s.stages||[]),c=C(0);Fe(()=>s.activeTopicId,()=>{c.value++},{immediate:!0});const l=te=>(c.value,ks(te)),u=(te,S)=>{te.key!=="Enter"&&te.key!==" "||(te.preventDefault(),l(S).total>0&&i("open-quiz",S))},v=te=>{const S=P=>(P||[]).filter(ne=>ne.kind!=="reference"),W=S(te.topics);if(te.subcategories)for(const P of te.subcategories)W.push(...S(P.topics));return W},b=L(()=>a.value.map(te=>({stage:te,rows:v(te)})).filter(te=>te.rows.length>0)),I=C(null),T=te=>`python_you_quizdir_scroll_${te||"default"}`,y=te=>{const S=vn(I.value);S&&We.setItem(T(te),S.scrollTop.toString())},M=te=>{mi(I.value,S=>{const W=We.getItem(T(te)),P=W?Number(W):0;S.scrollTop=Number.isFinite(P)?Math.max(0,P):0})};let j=s.seriesId||"";return Fe(()=>s.seriesId,te=>{const S=te||"";j&&y(j),j=S,ot(()=>M(S))}),Kt(()=>M(j)),Ht(()=>y(j)),(te,S)=>(f(),g("m3e-content-pane",{ref_key:"viewRef",ref:I,class:"quiz-directory"},[o("div",h0,[o("m3e-breadcrumb",g0,[o("m3e-breadcrumb-item",{onClick:S[0]||(S[0]=W=>i("back-to-home"))},p(r(n)("navTutorial")),1),o("m3e-breadcrumb-item",{onClick:S[1]||(S[1]=W=>i("back-to-tutorial"))},p(e.seriesTitle),1),o("m3e-breadcrumb-item",null,p(r(n)("breadcrumbQuizCatalog")),1)]),o("div",v0,[o("m3e-icon-button",{class:"dir-back-btn",variant:"outlined",title:r(n)("backToLearnHome"),onClick:S[2]||(S[2]=W=>i("back-to-home"))},[...S[3]||(S[3]=[o("span",{class:"material-symbols-rounded"},"home",-1)])],8,y0),o("div",null,[o("div",b0,p(r(n)("quizDirectoryTitle")),1)])]),o("div",_0,[(f(!0),g(Ee,null,Ue(b.value,({stage:W,rows:P})=>(f(),g("div",{key:W.id,class:"dir-stage-block"},[o("div",w0,[S[4]||(S[4]=o("span",{class:"material-symbols-rounded-fill dir-stage-icon"},"folder",-1)),o("span",x0,p(W.title),1)]),(f(!0),g(Ee,null,Ue(P,ne=>(f(),g("div",{key:ne.id,class:Be(["dir-topic-row",{"is-active":e.activeTopicId===ne.id,"is-disabled":l(ne.id).total===0}]),role:"button",tabindex:"0",onClick:ie=>l(ne.id).total>0&&i("open-quiz",ne.id),onKeydown:ie=>u(ie,ne.id)},[S[6]||(S[6]=o("span",{class:"material-symbols-rounded dir-topic-icon"},"fact_check",-1)),o("span",T0,[je(kt,{text:ne.title},null,8,["text"])]),l(ne.id).total===0?(f(),g("span",S0,p(r(n)("scoreNone")),1)):l(ne.id).correct===l(ne.id).total&&l(ne.id).total>0?(f(),g("span",E0,[S[5]||(S[5]=o("span",{class:"material-symbols-rounded"},"check_circle",-1)),Se(" "+p(l(ne.id).correct)+"/"+p(l(ne.id).total),1)])):(f(),g("span",I0,p(l(ne.id).correct)+"/"+p(l(ne.id).total),1)),S[7]||(S[7]=o("span",{class:"material-symbols-rounded dir-arrow"},"chevron_right",-1))],42,k0))),128))]))),128))])])],512))}}),C0=pt(P0,[["__scopeId","data-v-4a52bcbd"]]),ip="python_you_quiz_code_drafts",Dl=()=>{try{const e=We.getItem(ip);if(e){const t=JSON.parse(e);if(t&&typeof t=="object")return t}}catch{}return{}},op=e=>{try{We.setItem(ip,JSON.stringify(e))}catch{}};function $0(e,t){var n;return!e||!t?"":((n=Dl()[e])==null?void 0:n[t])||""}function Gr(e,t,n){if(!e||!t)return;const s=Dl();s[e]||(s[e]={}),n?s[e][t]=n:delete s[e][t],Object.keys(s[e]).length===0&&delete s[e],op(s)}function q0(e){const t=Dl();t[e]&&(delete t[e],op(t))}const R0={class:"quiz-wrapper"},A0={key:0,class:"quiz-breadcrumb density-3"},L0={class:"quiz-header"},z0=["title"],O0={class:"quiz-title-group"},D0={class:"quiz-title"},M0={class:"quiz-topic-title"},N0={key:1,class:"quiz-progress"},F0={class:"quiz-progress-text"},W0=["value"],B0={key:2,class:"quiz-empty"},U0=["id"],j0={slot:"header",class:"quiz-card-header"},H0={class:"quiz-card-title"},G0={class:"q-index"},V0={slot:"content",class:"quiz-card-content"},K0={class:"question-text"},Q0={key:0,class:"option-list"},Y0=["checked","disabled","data-qid","data-oi"],J0={class:"option-text"},X0={key:1,class:"option-list"},Z0=["checked","disabled","data-qid","data-oi"],ek={class:"option-text"},tk={key:2,class:"blank-list"},nk={class:"blank-label"},sk=["disabled","placeholder","value","onInput"],ik={key:3,class:"order-list"},ok={class:"order-pos"},ak={class:"order-text"},rk={class:"order-actions"},lk=["disabled","title","onClick"],ck=["disabled","title","onClick"],uk={key:4,class:"explanation-box"},dk=["id"],pk={slot:"header",class:"quiz-card-header"},mk={class:"quiz-card-title"},fk={class:"q-index"},hk={class:"q-type-chip chip-code"},gk={key:1,class:"q-result-chip chip-pending"},vk={slot:"content",class:"quiz-card-content"},yk={class:"question-text"},bk={key:0,class:"code-question-hint"},_k={class:"code-question-block"},wk={class:"code-preview"},xk={class:"code-question-actions"},kk=["onClick"],Tk={class:"quiz-actions"},Sk=["disabled","title"],yu="python_you_quiz_focus_topic",Ek=mt({__name:"QuizView",props:{topicId:{},stages:{},seriesTitle:{},questionIds:{}},emits:["back","back-to-tutorial","back-to-home","load-code-to-editor","results-changed","next-topic","review-finished"],setup(e,{emit:t}){const{t:n,tf:s}=It(),i=e,a=t,c=L(()=>{var D,fe;const x=[];for(const Oe of i.stages||[])(D=Oe.topics)==null||D.forEach(oe=>x.push(oe)),(fe=Oe.subcategories)==null||fe.forEach(oe=>oe.topics.forEach(st=>x.push(st)));return x}),l=L(()=>c.value.find(x=>x.id===i.topicId)),u=L(()=>Cn(i.topicId)),v=L(()=>i.questionIds&&i.questionIds.length>0?[...i.questionIds]:null),b=L(()=>v.value!==null),I=x=>{const D=v.value;if(!D)return x;const fe=new Map(D.map((Oe,oe)=>[Oe,oe]));return x.filter(Oe=>fe.has(Oe.id)).sort((Oe,oe)=>(fe.get(Oe.id)??0)-(fe.get(oe.id)??0))},T=L(()=>{var x;return I(((x=u.value)==null?void 0:x.questions.filter(D=>D.type!=="code"))||[])}),y=L(()=>{var x;return I(((x=u.value)==null?void 0:x.questions.filter(D=>D.type==="code"))||[])}),M=C({}),j=C(!1),te=C(0),S=()=>{j.value=T.value.some(x=>gs(i.topicId,x.id))},W=new Map,P=C(!1),ne=C(!1),ie=()=>{if(W.clear(),P.value=!1,ne.value=!1,!!v.value)for(const x of[...T.value,...y.value])W.set(x.id,gs(i.topicId,x.id)??null)};Fe(()=>i.topicId,()=>{M.value=Vd(i.topicId),te.value++,S(),ul(i.topicId),ie()},{immediate:!0}),Fe(()=>i.questionIds,()=>ie());const re=C(null),ge=x=>`python_you_quiz_scroll_${x}`,qe=x=>{const D=vn(re.value);D&&x&&We.setItem(ge(x),D.scrollTop.toString())},Le=x=>{mi(re.value,D=>{const fe=We.getItem(ge(x)),Oe=fe?Number(fe):0;D.scrollTop=Number.isFinite(Oe)?Math.max(0,Oe):0})},Te=x=>{mi(re.value,D=>{const fe=y.value.find(st=>gs(x,st.id)!=="pass")||[...T.value,...y.value].find(st=>gs(x,st.id)!=="pass");if(!fe)return;let Oe=60;const oe=()=>{var bt;const st=(bt=re.value)==null?void 0:bt.querySelector(`#quiz-q-${CSS.escape(fe.id)}`);if(st&&st.getBoundingClientRect().height>0){const rt=st.getBoundingClientRect().top-D.getBoundingClientRect().top-24;Math.abs(rt)>1&&(D.scrollTop=Math.max(0,D.scrollTop+rt));return}Oe-- >0&&requestAnimationFrame(oe)};oe()})};let de=i.topicId;Fe(()=>i.topicId,(x,D)=>{D&&qe(D),de=x,ot(()=>Le(x))});const V=()=>{te.value++,S()};Kt(()=>{We.getItem(yu)===i.topicId?(We.removeItem(yu),ot(()=>Te(i.topicId))):Le(i.topicId),window.addEventListener("focus",V)}),Ht(()=>{qe(de),window.removeEventListener("focus",V)});const Pe=L(()=>(te.value,Xd(i.topicId))),be=L(()=>T.value.length+y.value.length),Me=L(()=>(te.value,[...T.value,...y.value].filter(x=>gs(i.topicId,x.id)==="pass").length)),Ye=L(()=>{const x=c.value,D=x.findIndex(fe=>fe.id===i.topicId);return D>=0&&D<x.length-1?x[D+1]:null}),Y=x=>{const D=M.value[x.id];switch(x.type){case"choice":return typeof D=="number";case"multi":return Array.isArray(D)&&D.length>0;case"blank":return Array.isArray(D)&&D.some(fe=>String(fe??"").trim().length>0);case"order":return!0}},$=L(()=>T.value.filter(Y).length),B=L(()=>T.value.length===0?0:Math.round($.value/T.value.length*100)),N=L(()=>T.value.length>0&&T.value.every(Y)),G=x=>{switch(x.type){case"choice":return n("questionTypeChoice");case"multi":return n("questionTypeMulti");case"blank":return n("questionTypeBlank");default:return n("questionTypeOrder")}},J=x=>(te.value,gs(i.topicId,x.id)),ve=x=>J(x)==="pass",ke=(x,D)=>{M.value[x.id]=D,f_(i.topicId,x.id,D),gs(i.topicId,x.id)==="fail"&&v_(i.topicId,x.id),te.value++,S()},Z=(x,D)=>{ve(x)||ke(x,D)},X=(x,D)=>{const fe=M.value[x.id];return Array.isArray(fe)&&fe.includes(D)},_e=x=>{const D=x.currentTarget,fe=T.value.find(oe=>oe.id===D.dataset.qid),Oe=Number(D.dataset.oi);!fe||Number.isNaN(Oe)||(fe.type==="choice"?Z(fe,Oe):fe.type==="multi"&&Re(fe,Oe))},Re=(x,D)=>{if(ve(x))return;const fe=Array.isArray(M.value[x.id])?[...M.value[x.id]]:[],Oe=fe.indexOf(D);Oe>=0?fe.splice(Oe,1):fe.push(D),ke(x,fe.sort((oe,st)=>oe-st))},ue=x=>{const D=M.value[x.id];return Array.isArray(D)?[...D]:[]},ze=(x,D,fe)=>{if(ve(x))return;const Oe=ue(x);Oe[D]=fe,ke(x,Oe)},q=x=>{const D=M.value[x.id];return Array.isArray(D)?[...D]:m_(x)},K=(x,D,fe)=>{if(ve(x))return;const Oe=q(x),oe=D+fe;oe<0||oe>=Oe.length||([Oe[D],Oe[oe]]=[Oe[oe],Oe[D]],ke(x,Oe))},we=x=>{ns(x)},Ie=()=>{if(!N.value)return;let x=0;const D=T.value.length;for(const fe of T.value){const Oe=y_(fe,M.value[fe.id]);Oe&&x++,Qd(i.topicId,fe.id,Oe?"pass":"fail")}S(),ul(i.topicId),te.value++,b.value&&(ne.value=!0),a("results-changed"),we(x===D?n("quizSubmitPassed"):s("quizSubmitScore",{correct:x,total:D}))},Je=()=>{const x=Zi();delete x[i.topicId],Al(x),h_(i.topicId),q0(i.topicId),p_(i.topicId),M.value={},j.value=!1,te.value++,a("results-changed"),we(n("quizResetDone"))},et=x=>typeof x=="string"?x:Array.isArray(x)?x.join(`
`):x.mode==="include"?x.lines.join(`
`):x.pattern,he=x=>{var D;x.type==="code"&&a("load-code-to-editor",{code:x.starterCode,topicId:i.topicId,topicTitle:((D=l.value)==null?void 0:D.title)||"",isQuiz:!0,questionId:x.id,expectedOutput:et(x.expectedOutput),question:x.question,hint:x.hint})},ce=x=>J(x),F=x=>J(x)==="pass",R=L(()=>T.value.filter(x=>J(x)!=="pass").length),k=L(()=>{if(te.value,!v.value)return null;const x=[...T.value,...y.value];let D=0,fe=0,Oe=0;for(const oe of x){const st=gs(i.topicId,oe.id)??null;st&&D++,st==="pass"&&fe++,st!==(W.get(oe.id)??null)&&Oe++}return{total:x.length,judged:D,passed:fe,changed:Oe}});return Fe(k,x=>{!x||P.value||x.total===0||!ne.value&&x.changed===0||x.judged<x.total||(P.value=!0,a("review-finished",{total:x.total,passed:x.passed}))},{immediate:!0}),(x,D)=>{var fe,Oe;return f(),g("m3e-content-pane",{ref_key:"viewRef",ref:re,class:"quiz-view"},[o("div",R0,[b.value?U("",!0):(f(),g("m3e-breadcrumb",A0,[o("m3e-breadcrumb-item",{onClick:D[0]||(D[0]=oe=>a("back-to-home"))},p(r(n)("navTutorial")),1),o("m3e-breadcrumb-item",{onClick:D[1]||(D[1]=oe=>a("back-to-tutorial"))},p(e.seriesTitle),1),o("m3e-breadcrumb-item",null,p(((fe=l.value)==null?void 0:fe.title)||e.topicId),1)])),o("div",L0,[b.value?U("",!0):(f(),g("m3e-icon-button",{key:0,class:"quiz-back-btn",variant:"tonal",title:r(n)("backToLearnHome"),onClick:D[2]||(D[2]=oe=>a("back-to-home"))},[...D[5]||(D[5]=[o("span",{class:"material-symbols-rounded"},"home",-1)])],8,z0)),o("div",O0,[o("div",null,[o("div",D0,p(b.value?r(n)("reviewSessionLabel"):r(n)("quizAfterClass")),1),o("div",M0,[je(kt,{text:((Oe=l.value)==null?void 0:Oe.title)||e.topicId},null,8,["text"])])])])]),u.value&&u.value.questions.length>0?(f(),g("div",N0,[o("div",F0,[o("span",null,p(r(s)("quizProgressAnswered",{answered:$.value,total:T.value.length})),1),D[6]||(D[6]=o("span",{class:"quiz-progress-sep"},"·",-1)),o("span",null,p(r(s)("quizProgressPassed",{passed:Me.value,total:be.value})),1)]),o("m3e-linear-progress-indicator",{class:"quiz-progress-bar",value:B.value},null,8,W0)])):U("",!0),!u.value||u.value.questions.length===0?(f(),g("div",B0,[je(yn,{icon:"quiz",text:r(n)("quizEmpty")},null,8,["text"]),o("m3e-button",{variant:"tonal",size:"small",onClick:D[3]||(D[3]=oe=>a("back"))},[D[7]||(D[7]=o("span",{slot:"icon",class:"material-symbols-rounded"},"arrow_back",-1)),Se(" "+p(r(n)("returnToArticle")),1)])])):(f(),g(Ee,{key:3},[(f(!0),g(Ee,null,Ue(T.value,(oe,st)=>(f(),g("m3e-card",{id:`quiz-q-${oe.id}`,key:oe.id,variant:"outlined",class:Be(["quiz-question-card",{"is-passed":F(oe),"is-failed":J(oe)==="fail"}])},[o("div",j0,[o("h4",H0,[o("span",G0,p(r(n)("questionIndexText").replace("{n}",String(st+1))),1),o("span",{class:Be(["q-type-chip",`chip-${oe.type}`])},p(G(oe)),3)]),J(oe)?(f(),g("span",{key:0,class:Be(["q-result-chip",F(oe)?"chip-pass":"chip-fail"])},p(F(oe)?r(n)("answerCorrect"):r(n)("answerWrong")),3)):U("",!0)]),o("div",V0,[o("p",K0,[je(kt,{text:oe.question},null,8,["text"])]),oe.type==="choice"?(f(),g("div",Q0,[(f(!0),g(Ee,null,Ue(oe.options,(bt,rt)=>(f(),g("label",{key:rt,class:Be(["option-item",{"is-selected":M.value[oe.id]===rt,"is-correct":J(oe)==="pass"&&rt===oe.answerIndex,"is-wrong":J(oe)==="fail"&&M.value[oe.id]===rt&&rt!==oe.answerIndex,"is-locked":ve(oe)}])},[o("m3e-radio",{class:"option-control",checked:M.value[oe.id]===rt,disabled:ve(oe),"data-qid":oe.id,"data-oi":rt,onChange:_e},null,40,Y0),o("span",J0,[je(kt,{text:bt},null,8,["text"])])],2))),128))])):oe.type==="multi"?(f(),g("div",X0,[(f(!0),g(Ee,null,Ue(oe.options,(bt,rt)=>(f(),g("label",{key:rt,class:Be(["option-item",{"is-selected":X(oe,rt),"is-correct":J(oe)==="pass"&&oe.answerIndexes.includes(rt),"is-wrong":J(oe)==="fail"&&X(oe,rt)&&!oe.answerIndexes.includes(rt),"is-locked":ve(oe)}])},[o("m3e-checkbox",{class:"option-control",checked:X(oe,rt),disabled:ve(oe),"data-qid":oe.id,"data-oi":rt,onChange:_e},null,40,Z0),o("span",ek,[je(kt,{text:bt},null,8,["text"])])],2))),128))])):oe.type==="blank"?(f(),g("div",tk,[(f(!0),g(Ee,null,Ue(oe.blanks,(bt,rt)=>(f(),g("label",{key:rt,class:"blank-row"},[o("span",nk,p(r(s)("blankLabel",{n:rt+1})),1),o("input",{class:"blank-input",type:"text",spellcheck:"false",autocomplete:"off",disabled:ve(oe),placeholder:r(n)("blankPlaceholder"),value:ue(oe)[rt]||"",onInput:Qt=>ze(oe,rt,Qt.target.value)},null,40,sk)]))),128))])):(f(),g("div",ik,[(f(!0),g(Ee,null,Ue(q(oe),(bt,rt)=>(f(),g("div",{key:bt,class:"order-item"},[o("span",ok,p(rt+1),1),o("code",ak,p(oe.items[bt]),1),o("span",rk,[o("m3e-icon-button",{size:"extra-small",disabled:ve(oe)||rt===0,title:r(n)("moveUp"),onClick:Qt=>K(oe,rt,-1)},[...D[8]||(D[8]=[o("span",{class:"material-symbols-rounded"},"keyboard_arrow_up",-1)])],8,lk),o("m3e-icon-button",{size:"extra-small",disabled:ve(oe)||rt===q(oe).length-1,title:r(n)("moveDown"),onClick:Qt=>K(oe,rt,1)},[...D[9]||(D[9]=[o("span",{class:"material-symbols-rounded"},"keyboard_arrow_down",-1)])],8,ck)])]))),128))])),J(oe)&&oe.explanation?(f(),g("div",uk,[D[10]||(D[10]=o("span",{class:"material-symbols-rounded"},"lightbulb",-1)),o("span",null,[je(kt,{text:oe.explanation},null,8,["text"])])])):U("",!0)])],10,U0))),128)),(f(!0),g(Ee,null,Ue(y.value,(oe,st)=>(f(),g("m3e-card",{id:`quiz-q-${oe.id}`,key:oe.id,variant:"outlined",class:Be(["quiz-question-card",{"is-passed":ce(oe)==="pass"}])},[o("div",pk,[o("h4",mk,[o("span",fk,p(r(n)("questionIndexText").replace("{n}",String(T.value.length+st+1))),1),o("span",hk,p(r(n)("questionTypeCode")),1)]),ce(oe)?(f(),g("span",{key:0,class:Be(["q-result-chip",ce(oe)==="pass"?"chip-pass":"chip-fail"])},p(ce(oe)==="pass"?r(n)("codePassed"):r(n)("codeFailed")),3)):(f(),g("span",gk,p(r(n)("notAnswered")),1))]),o("div",vk,[o("p",yk,[je(kt,{text:oe.question},null,8,["text"])]),oe.hint?(f(),g("p",bk,[je(kt,{text:oe.hint},null,8,["text"])])):U("",!0),o("div",_k,[o("pre",wk,[o("code",null,p(oe.starterCode),1)]),o("div",xk,[o("m3e-button",{class:"quiz-run-btn",variant:"filled",size:"extra-small",onClick:bt=>he(oe)},[D[11]||(D[11]=o("span",{slot:"icon",class:"material-symbols-rounded"},"open_in_new",-1)),Se(" "+p(r(n)("putInEditor")),1)],8,kk)])])])],10,dk))),128)),o("div",Tk,[T.value.length>0?(f(),g("m3e-button",{key:0,variant:"filled",size:"medium",disabled:!N.value||j.value&&R.value===0,title:N.value?"":r(n)("quizNeedAllAnswers"),onClick:Ie},[D[12]||(D[12]=o("span",{slot:"icon",class:"material-symbols-rounded"},"task_alt",-1)),Se(" "+p(j.value?R.value===0?r(n)("choiceSubmitted"):r(n)("quizResubmit"):r(n)("submitQuizText")),1)],8,Sk)):U("",!0),b.value?U("",!0):(f(),g("m3e-button",{key:1,variant:"tonal",size:"medium",onClick:Je},[D[13]||(D[13]=o("span",{slot:"icon",class:"material-symbols-rounded"},"restart_alt",-1)),Se(" "+p(r(n)("retakeQuiz")),1)])),!b.value&&Pe.value&&Ye.value?(f(),g("m3e-button",{key:2,variant:"filled",size:"medium",onClick:D[4]||(D[4]=oe=>a("next-topic",Ye.value.id))},[D[14]||(D[14]=o("span",{slot:"icon",class:"material-symbols-rounded"},"arrow_forward",-1)),Se(" "+p(r(n)("nextSectionBtn")),1)])):U("",!0)])],64))])],512)}}}),Ik=pt(Ek,[["__scopeId","data-v-3dc87466"]]),Zn=900,Et=40,ap="'Microsoft YaHei', 'PingFang SC', 'Segoe UI', system-ui, sans-serif",bu="'JetBrains Mono', 'Cascadia Mono', Consolas, monospace",ps={bg:"#f6f8fb",card:"#ffffff",border:"#e2e8f0",text:"#0f172a",muted:"#64748b",accent:"#3b5bdb",accentSoft:"#e7ecfd",warn:"#ba1a1a",track:"#eef2f7"},ms=(e,t)=>typeof document>"u"?t:getComputedStyle(document.documentElement).getPropertyValue(e).trim()||t,ar=()=>({bg:ms("--bg-color",ps.bg),card:ms("--surface-color",ps.card),border:ms("--outline-variant",ps.border),text:ms("--text-color",ps.text),muted:ms("--text-secondary",ps.muted),accent:ms("--primary",ps.accent),accentSoft:ms("--md-sys-color-primary-container",ps.accentSoft),warn:ms("--md-sys-color-error",ps.warn),track:ms("--md-sys-color-surface-variant",ps.track)});let yt=ar();const pl=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),Bt=(e,t,n,s)=>{const i=s.anchor?` text-anchor="${s.anchor}"`:"";return`<text x="${e}" y="${t}" font-family="${s.family||ap}" font-size="${s.size}" font-weight="${s.weight||400}" fill="${s.fill}"${i}>${pl(n)}</text>`},_u=(e,t,n,s,i=yt.accent)=>{const a=Math.max(0,Math.min(100,s))/100*n;return`<rect x="${e}" y="${t}" width="${n}" height="8" rx="4" fill="${yt.track}"/><rect x="${e}" y="${t}" width="${a.toFixed(1)}" height="8" rx="4" fill="${i}"/>`},Pk=e=>{switch(e){case"choice":return Ce("questionTypeChoice");case"multi":return Ce("questionTypeMulti");case"blank":return Ce("questionTypeBlank");case"order":return Ce("questionTypeOrder");default:return Ce("questionTypeCode")}},wu=e=>{const t=Math.round(e/60);return t<60?Ke("reportDurationMinutes",{minutes:t}):Ke("reportDurationHours",{hours:Math.floor(t/60),minutes:t%60})},rp=e=>{const t=new Date(e);return`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`};function lp(e){yt=ar();const t=e.series.filter(I=>I.total>0||I.quizTotal>0),n=e.wrong.byType.slice(0,5),s=e.wrong.bySeries.slice(0,5),i=[];let a=Et;i.push(`<rect x="${Et}" y="${a}" width="44" height="44" rx="12" fill="${yt.accentSoft}"/>`),i.push(Bt(Et+13,a+30,"PY",{size:16,fill:yt.accent,weight:800})),i.push(Bt(Et+60,a+22,Ce("reportTitle"),{size:22,fill:yt.text,weight:800})),i.push(Bt(Et+60,a+42,Ke("reportGeneratedAt",{date:rp(e.generatedAt)}),{size:12,fill:yt.muted})),i.push(Bt(Zn-Et,a+42,Ce("reportBrand"),{size:12,fill:yt.muted,anchor:"end"})),a+=74;const c=[{label:Ce("reportKpiCompletion"),value:`${e.overall.percent}%`,hint:Ke("reportKpiTopics",{done:e.overall.done,total:e.overall.total})},{label:Ce("reportKpiQuiz"),value:`${e.overall.quizPercent}%`,hint:e.overall.quizTotal===0?Ce("learnSeriesQuizNone"):Ke("reportKpiQuizHint",{done:e.overall.quizPassed,total:e.overall.quizTotal})},{label:Ce("reportKpiWrong"),value:String(e.wrong.pending),hint:Ke("reportKpiWrongHint",{due:e.wrong.due,mastered:e.wrong.mastered})},{label:Ce("reportKpiStreak"),value:Ke("reportDays",{days:e.study.streak}),hint:wu(e.study.totalSeconds)}],l=(Zn-Et*2-36)/4;if(c.forEach((I,T)=>{const y=Et+T*(l+12);i.push(`<rect x="${y}" y="${a}" width="${l}" height="88" rx="16" fill="${yt.card}" stroke="${yt.border}"/>`),i.push(Bt(y+16,a+24,I.label,{size:12,fill:yt.muted,weight:600})),i.push(Bt(y+16,a+52,I.value,{size:24,fill:yt.text,weight:800})),i.push(Bt(y+16,a+72,I.hint,{size:11,fill:yt.muted}))}),a+=114,i.push(Bt(Et,a+14,Ce("reportSectionSeries"),{size:14,fill:yt.text,weight:700})),a+=30,t.length===0)i.push(Bt(Et,a+12,Ce("reportNoSeries"),{size:12,fill:yt.muted})),a+=24;else for(const I of t){i.push(Bt(Et,a+12,I.title,{size:13,fill:yt.text,weight:600}));const T=I.quizTotal>0?`${Ke("reportSeriesLine",{done:I.done,total:I.total,percent:I.percent})} · ${Ke("reportSeriesQuiz",{passed:I.quizPassed,total:I.quizTotal})}`:Ke("reportSeriesLine",{done:I.done,total:I.total,percent:I.percent});i.push(Bt(Zn-Et,a+12,T,{size:12,fill:yt.muted,anchor:"end"})),i.push(_u(Et,a+18,Zn-Et*2,I.percent)),a+=44}a+=14,i.push(Bt(Et,a+14,Ce("reportSectionWrong"),{size:14,fill:yt.text,weight:700})),a+=30;const u=a;i.push(Bt(Et,u,Ce("reportWrongByType"),{size:12,fill:yt.muted,weight:600})),i.push(Bt(Et+470,u,Ce("reportWrongBySeries"),{size:12,fill:yt.muted,weight:600})),n.length===0?i.push(Bt(Et,u+24,Ce("reportNoWrong"),{size:12,fill:yt.muted})):n.forEach((I,T)=>{const y=u+20+T*30;i.push(Bt(Et,y+12,Pk(I.type),{size:12,fill:yt.text})),i.push(_u(Et+76,y+6,320,I.count/Math.max(e.wrong.pending,1)*100,yt.warn)),i.push(Bt(Et+408,y+12,String(I.count),{size:12,fill:yt.muted,weight:600,family:bu}))}),s.length===0?i.push(Bt(Et+470,u+24,Ce("reportNoWrong"),{size:12,fill:yt.muted})):s.forEach((I,T)=>{const y=u+20+T*26;i.push(Bt(Et+470,y+12,I.title,{size:12,fill:yt.text})),i.push(Bt(Zn-Et,y+12,String(I.count),{size:12,fill:yt.muted,weight:600,anchor:"end",family:bu}))});const v=Math.max(n.length===0?24:n.length*30,s.length===0?24:s.length*26);a=u+20+v+10,i.push(`<line x1="${Et}" y1="${a}" x2="${Zn-Et}" y2="${a}" stroke="${yt.border}" stroke-width="1"/>`),i.push(Bt(Et,a+20,Ke("reportFooter",{days:e.study.activeDays,time:wu(e.study.totalSeconds)}),{size:11,fill:yt.muted})),a+=44;const b=Math.round(a);return`<svg xmlns="http://www.w3.org/2000/svg" width="${Zn}" height="${b}" viewBox="0 0 ${Zn} ${b}"><rect width="${Zn}" height="${b}" fill="${yt.bg}"/>`+i.join("")+"</svg>"}const cp=()=>`python-you-report-${new Date().toISOString().slice(0,10)}`;function up(e,t){const n=URL.createObjectURL(e),s=document.createElement("a");s.href=n,s.download=t,document.body.appendChild(s),s.click(),s.remove(),window.setTimeout(()=>URL.revokeObjectURL(n),4e3)}async function Ck(e){var c;yt=ar();const t=lp(e),n=2,s=Number(((c=/height="(\d+)"/.exec(t))==null?void 0:c[1])||1200),i=`<?xml version="1.0" encoding="UTF-8"?>${t}`,a=URL.createObjectURL(new Blob([i],{type:"image/svg+xml;charset=utf-8"}));try{const l=await new Promise((T,y)=>{const M=new Image;M.onload=()=>T(M),M.onerror=()=>y(new Error("svg load failed")),M.src=a}),u=document.createElement("canvas");u.width=Zn*n,u.height=s*n;const v=u.getContext("2d");if(!v)throw new Error("canvas unavailable");v.fillStyle=yt.bg,v.fillRect(0,0,u.width,u.height),v.drawImage(l,0,0,u.width,u.height);const b=await new Promise(T=>u.toBlob(T,"image/png"));if(!b)return null;const I=`${cp()}.png`;return up(b,I),I}finally{URL.revokeObjectURL(a)}}function xu(e){yt=ar();const t=lp(e),n=`<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${pl(Ce("reportTitle"))} · ${pl(rp(e.generatedAt))}</title>
<style>
  html, body { margin: 0; background: ${yt.bg}; }
  body { display: flex; justify-content: center; padding: 24px 12px; font-family: ${ap}; }
  .sheet { width: min(900px, 100%); }
  .sheet svg { width: 100%; height: auto; display: block; border-radius: 16px; }
  @media print { body { padding: 0; } .sheet svg { border-radius: 0; } }
</style>
</head>
<body><div class="sheet">${t}</div></body>
</html>`,s=`${cp()}.html`;return up(new Blob([n],{type:"text/html;charset=utf-8"}),s),s}const $k={class:"report-view"},qk={class:"report-toolbar"},Rk={class:"report-sheet"},Ak={class:"sheet-head"},Lk={class:"head-text"},zk={class:"sheet-title"},Ok={class:"sheet-meta"},Dk={class:"sheet-brand"},Mk={class:"kpi-grid"},Nk={class:"kpi"},Fk={class:"kpi-label"},Wk={class:"kpi-value"},Bk={class:"kpi-hint"},Uk={class:"kpi"},jk={class:"kpi-label"},Hk={class:"kpi-value"},Gk={class:"kpi-hint"},Vk={class:"kpi"},Kk={class:"kpi-label"},Qk={class:"kpi-value"},Yk={class:"kpi-hint"},Jk={class:"kpi"},Xk={class:"kpi-label"},Zk={class:"kpi-value"},eT={class:"kpi-hint"},tT={class:"sheet-section"},nT={class:"section-title"},sT={class:"series-line"},iT={class:"series-name"},oT={class:"series-meta"},aT=["value"],rT={key:0,class:"section-empty"},lT={class:"sheet-section"},cT={class:"section-title"},uT={class:"wrong-columns"},dT={class:"wrong-col"},pT={class:"col-title"},mT={class:"type-name"},fT={class:"type-track"},hT={class:"type-count"},gT={key:0,class:"section-empty"},vT={class:"wrong-col"},yT={class:"col-title"},bT={class:"type-name"},_T={class:"type-count"},wT={key:0,class:"section-empty"},xT={class:"sheet-foot"},kT=mt({__name:"StudyReport",emits:["back"],setup(e,{emit:t}){const n=t,{t:s,tf:i}=It(),a=L(()=>Kw()),c=L(()=>a.value.series.filter(j=>j.total>0||j.quizTotal>0).map(j=>({...j,meta:j.quizTotal>0?`${i("reportSeriesLine",{done:j.done,total:j.total,percent:j.percent})} · ${i("reportSeriesQuiz",{passed:j.quizPassed,total:j.quizTotal})}`:i("reportSeriesLine",{done:j.done,total:j.total,percent:j.percent})}))),l=j=>{switch(j){case"choice":return s("questionTypeChoice");case"multi":return s("questionTypeMulti");case"blank":return s("questionTypeBlank");case"order":return s("questionTypeOrder");default:return s("questionTypeCode")}},u=j=>{const te=Math.round(j/60);return te<60?i("reportDurationMinutes",{minutes:te}):i("reportDurationHours",{hours:Math.floor(te/60),minutes:te%60})},v=j=>{const te=new Date(j);return`${te.getFullYear()}-${String(te.getMonth()+1).padStart(2,"0")}-${String(te.getDate()).padStart(2,"0")}`};Kt(()=>document.body.classList.add("is-printing-report")),Ht(()=>document.body.classList.remove("is-printing-report"));const b=L(()=>Math.max(...a.value.wrong.byType.map(j=>j.count),1)),I=j=>{ns(j?i("reportExportDone",{name:j}):s("reportExportFailed"))},T=async()=>{try{I(await Ck(a.value))}catch{I(null)}},y=()=>{I(xu(a.value))},M=()=>{typeof window.print=="function"?window.print():xu(a.value)};return(j,te)=>(f(),g("div",$k,[o("div",qk,[o("m3e-button",{variant:"text",size:"small",onClick:te[0]||(te[0]=S=>n("back"))},[te[1]||(te[1]=o("span",{slot:"icon",class:"material-symbols-rounded"},"arrow_back",-1)),Se(" "+p(r(s)("reportBack")),1)]),te[5]||(te[5]=o("span",{class:"toolbar-spacer"},null,-1)),o("m3e-button",{variant:"outlined",size:"small",onClick:y},[te[2]||(te[2]=o("span",{slot:"icon",class:"material-symbols-rounded"},"html",-1)),Se(" "+p(r(s)("reportExportHtml")),1)]),o("m3e-button",{variant:"outlined",size:"small",onClick:T},[te[3]||(te[3]=o("span",{slot:"icon",class:"material-symbols-rounded"},"image",-1)),Se(" "+p(r(s)("reportExportPng")),1)]),o("m3e-button",{variant:"filled",size:"small",onClick:M},[te[4]||(te[4]=o("span",{slot:"icon",class:"material-symbols-rounded"},"print",-1)),Se(" "+p(r(s)("reportPrint")),1)])]),o("section",Rk,[o("header",Ak,[o("div",Lk,[o("h2",zk,p(r(s)("reportTitle")),1),o("p",Ok,p(r(i)("reportGeneratedAt",{date:v(a.value.generatedAt)})),1)]),o("span",Dk,p(r(s)("reportBrand")),1)]),o("div",Mk,[o("div",Nk,[o("span",Fk,p(r(s)("reportKpiCompletion")),1),o("span",Wk,p(a.value.overall.percent)+"%",1),o("span",Bk,p(r(i)("reportKpiTopics",{done:a.value.overall.done,total:a.value.overall.total})),1)]),o("div",Uk,[o("span",jk,p(r(s)("reportKpiQuiz")),1),o("span",Hk,p(a.value.overall.quizPercent)+"%",1),o("span",Gk,p(a.value.overall.quizTotal===0?r(s)("learnSeriesQuizNone"):r(i)("reportKpiQuizHint",{done:a.value.overall.quizPassed,total:a.value.overall.quizTotal})),1)]),o("div",Vk,[o("span",Kk,p(r(s)("reportKpiWrong")),1),o("span",Qk,p(a.value.wrong.pending),1),o("span",Yk,p(r(i)("reportKpiWrongHint",{due:a.value.wrong.due,mastered:a.value.wrong.mastered})),1)]),o("div",Jk,[o("span",Xk,p(r(s)("reportKpiStreak")),1),o("span",Zk,p(r(i)("reportDays",{days:a.value.study.streak})),1),o("span",eT,p(u(a.value.study.totalSeconds)),1)])]),o("section",tT,[o("h3",nT,p(r(s)("reportSectionSeries")),1),(f(!0),g(Ee,null,Ue(c.value,S=>(f(),g("div",{key:S.id,class:"series-row"},[o("div",sT,[o("span",iT,p(S.title),1),o("span",oT,p(S.meta),1)]),o("m3e-linear-progress-indicator",{class:"series-bar",value:S.percent,"aria-hidden":"true"},null,8,aT)]))),128)),c.value.length===0?(f(),g("p",rT,p(r(s)("reportNoSeries")),1)):U("",!0)]),o("section",lT,[o("h3",cT,p(r(s)("reportSectionWrong")),1),o("div",uT,[o("div",dT,[o("div",pT,p(r(s)("reportWrongByType")),1),(f(!0),g(Ee,null,Ue(a.value.wrong.byType,S=>(f(),g("div",{key:S.type,class:"type-row"},[o("span",mT,p(l(S.type)),1),o("span",fT,[o("span",{class:"type-fill",style:$t({width:S.count/b.value*100+"%"})},null,4)]),o("span",hT,p(S.count),1)]))),128)),a.value.wrong.byType.length===0?(f(),g("p",gT,p(r(s)("reportNoWrong")),1)):U("",!0)]),o("div",vT,[o("div",yT,p(r(s)("reportWrongBySeries")),1),(f(!0),g(Ee,null,Ue(a.value.wrong.bySeries,S=>(f(),g("div",{key:S.title,class:"serie-wrong-row"},[o("span",bT,p(S.title),1),o("span",_T,p(S.count),1)]))),128)),a.value.wrong.bySeries.length===0?(f(),g("p",wT,p(r(s)("reportNoWrong")),1)):U("",!0)])])]),o("footer",xT,p(r(i)("reportFooter",{days:a.value.study.activeDays,time:u(a.value.study.totalSeconds)})),1)])]))}}),TT=pt(kT,[["__scopeId","data-v-a07187ab"]]),ST={class:"learn-home"},ET={key:1,class:"home-wrapper"},IT={class:"home-top"},PT={class:"home-title"},CT={class:"home-search"},$T=["placeholder"],qT={key:0,variant:"outlined",class:"onboarding-card"},RT={slot:"header",class:"onboarding-head"},AT={class:"onboarding-head-text"},LT={class:"card-title"},zT={class:"card-meta"},OT={slot:"content",class:"onboarding-body"},DT={variant:"segmented",class:"onboarding-list home-segmented"},MT=["onClick"],NT={slot:"leading",class:"material-symbols-rounded step-icon"},FT={class:"step-label"},WT={key:2,class:"home-layout"},BT={class:"home-main"},UT={variant:"segmented",class:"continue-list home-segmented"},jT={slot:"overline",class:"continue-label"},HT={slot:"supporting-text",class:"continue-meta"},GT={slot:"overline",class:"continue-label"},VT={slot:"supporting-text",class:"continue-meta"},KT={key:2,disabled:""},QT={class:"home-section-title"},YT={variant:"segmented",class:"home-series-list home-segmented"},JT=["disabled","title","onClick"],XT={slot:"leading",class:"material-symbols-rounded-fill series-icon"},ZT={class:"series-name"},eS={slot:"supporting-text",class:"series-support"},tS={class:"series-meta"},nS={key:0,class:"series-meta"},sS={key:1,class:"series-meta"},iS={key:1,class:"series-meta"},oS={slot:"trailing",class:"series-trailing"},aS={key:0,class:"series-percent"},rS={class:"home-rail"},lS={variant:"segmented",class:"rail-links home-segmented"},cS={class:"rail-value"},uS={class:"rail-sub"},dS=["value"],pS={class:"rail-foot"},mS={key:0},fS={key:1},hS={slot:"supporting-text"},gS={key:0,class:"rail-badge"},ku="python_you_last_series",vS=mt({__name:"LearningHome",props:{completedTopics:{},mobile:{type:Boolean}},emits:["open-series","open-quiz-directory","open-topic","open-wrongbook"],setup(e,{emit:t}){const n=e,s=t,{t:i,tf:a}=It(),c=L(()=>Hn()),l=Y=>{var B,N;const $=[];for(const G of Y.stages)(B=G.topics)==null||B.forEach(J=>$.push(J)),(N=G.subcategories)==null||N.forEach(J=>J.topics.forEach(ve=>$.push(ve)));return $},u=Y=>l(Y).map($=>$.id),v=Y=>{const $=u(Y),B=$.filter(J=>{var ve;return(ve=n.completedTopics)==null?void 0:ve.has(J)}).length,N=$.map(J=>ks(J)).filter(J=>J.answered>0),G=N.reduce((J,ve)=>J+ve.correct/ve.total,0);return{total:$.length,done:B,percent:$.length===0?0:Math.round(B/$.length*100),quizAverage:N.length===0?null:Math.round(G/N.length*100)}},b=L(()=>{const Y={};for(const $ of c.value)Y[$.id]=v($);return Y}),I=Y=>{const $=b.value[Y.id].quizAverage;return $===null?"":a("learnSeriesQuizAvg",{score:$})},T=L(()=>{var G;let Y=0,$=0,B=0,N=0;for(const J of c.value)for(const ve of l(J)){if(ve.kind==="reference")continue;Y++,(G=n.completedTopics)!=null&&G.has(ve.id)&&$++;const ke=ks(ve.id);ke.answered>0&&(B+=ke.correct,N+=ke.total)}return{total:Y,done:$,percent:Y===0?0:Math.round($/Y*100),quizPercent:N===0?null:Math.round(B/N*100)}}),y=Ll(),M=L(()=>{const Y={};for(const $ of c.value){const B=l($);Y[$.id]={hasQuiz:B.some(N=>!!Cn(N.id)),completable:B.some(N=>N.kind!=="reference")}}return Y}),j=L(()=>{const Y=We.getItem(ku);if(!Y)return null;const $=Ni(Y);if(!$||$.stages.length===0)return null;const B=l($),N=We.getItem(`python_you_last_series_topic_${Y}`)||We.getItem("python_you_last_tutorial_topic")||"",G=B.find(J=>J.id===N)||B[0];return G?{seriesId:Y,seriesTitle:$.title,topicTitle:G.title}:null}),te=Y=>{var $;return(($=M.value[Y.id])==null?void 0:$.completable)??!1},S=L(()=>{const Y=We.getItem(ku),$=[...c.value].sort((B,N)=>B.id===Y?-1:N.id===Y?1:0);for(const B of $){const N=l(B).find(G=>{var J;return G.kind!=="reference"&&!((J=n.completedTopics)!=null&&J.has(G.id))});if(N)return{seriesId:B.id,seriesTitle:B.title,topicId:N.id,topicTitle:N.title,hasQuiz:!!Cn(N.id)}}for(const B of $){const N=l(B).find(G=>{const J=ks(G.id);return J.total>0&&J.answered>0&&J.correct<J.total});if(N)return{seriesId:B.id,seriesTitle:B.title,topicId:N.id,topicTitle:N.title,hasQuiz:!0}}return null});(()=>{const Y=Zi(),$=[];for(const[B,N]of Object.entries(Y)){const G=Cn(B);if(!G)continue;const J=Vd(B);for(const ve of G.questions){const ke=N[ve.id];$.push({topicId:B,questionId:ve.id,type:ve.type,verdict:ke==="pass"||ke==="fail"?ke:null,answer:ve.type==="code"?void 0:JSON.stringify(J[ve.id]??null)})}}jd($)})();const P=L(()=>(sr.value,a_())),ne=L(()=>{const Y=[];return P.value.upcoming>0&&Y.push(`${P.value.upcoming} ${i("wrongBookUpcoming")}`),P.value.mastered>0&&Y.push(`${P.value.mastered} ${i("wrongBookMastered")}`),Y.join(" · ")}),ie=C(!1),re=C(Hr()),ge=C(!1),qe=L(()=>ge.value||!re.value.dismissed&&re.value.done<3),Le=L(()=>[{key:"pick",done:re.value.picked,label:i("onboardingStepPick")},{key:"read",done:re.value.read,label:i("onboardingStepRead")},{key:"run",done:re.value.ran,label:i("onboardingStepRun")}]),Te=L(()=>{var Y;return((Y=c.value.find($=>$.stages.length>0))==null?void 0:Y.id)||""}),de=L(()=>{var $;const Y=c.value.find(B=>B.stages.length>0);return Y&&(($=l(Y).find(B=>B.kind!=="reference"))==null?void 0:$.id)||""}),V=Y=>{Y==="pick"&&Te.value?s("open-series",Te.value):de.value&&s("open-topic",{topicId:de.value})},Pe=()=>{Yw(),ge.value=!1,re.value=Hr()},be=()=>{Jw(),ge.value=!0,re.value=Hr()},Me=C(""),Ye=Y=>{Me.value="",s("open-topic",Y)};return(Y,$)=>(f(),g("m3e-content-pane",ST,[ie.value?(f(),at(TT,{key:0,onBack:$[0]||($[0]=B=>ie.value=!1)})):(f(),g("div",ET,[o("header",IT,[o("h2",PT,p(r(i)("learnWelcomeTitle")),1),o("div",CT,[o("m3e-search-bar",{class:"home-search-bar",clearable:"",onClear:$[2]||($[2]=B=>Me.value="")},[$[7]||($[7]=o("span",{slot:"leading",class:"material-symbols-rounded"},"search",-1)),Rt(o("input",{slot:"input","onUpdate:modelValue":$[1]||($[1]=B=>Me.value=B),placeholder:r(i)("learnSearchPlaceholder")},null,8,$T),[[bn,Me.value]])],32)])]),qe.value?(f(),g("m3e-card",qT,[o("div",RT,[$[8]||($[8]=o("span",{class:"material-symbols-rounded-fill onboarding-icon"},"rocket_launch",-1)),o("div",AT,[o("div",LT,p(r(i)("onboardingTitle")),1),o("div",zT,p(r(a)("onboardingProgress",{done:re.value.done})),1)]),o("m3e-button",{variant:"text",size:"small",onClick:Pe},p(r(i)("onboardingSkip")),1)]),o("div",OT,[o("m3e-action-list",DT,[(f(!0),g(Ee,null,Ue(Le.value,B=>(f(),g("m3e-list-action",{key:B.key,class:Be(["onboarding-step",{"is-done":B.done}]),onClick:N=>V(B.key)},[o("span",NT,p(B.done?"check_circle":"radio_button_unchecked"),1),o("span",FT,p(B.label),1),$[9]||($[9]=o("span",{slot:"trailing",class:"material-symbols-rounded step-go"},"chevron_right",-1))],10,MT))),128))])])])):U("",!0),Me.value.trim()?(f(),at(Zd,{key:1,class:"home-search-results",query:Me.value,onOpenTopic:Ye,onClose:$[3]||($[3]=B=>Me.value="")},null,8,["query"])):(f(),g("div",WT,[o("div",BT,[o("m3e-action-list",UT,[j.value?(f(),g("m3e-list-action",{key:0,class:"continue-row",onClick:$[4]||($[4]=B=>s("open-series",j.value.seriesId))},[$[10]||($[10]=o("span",{slot:"leading",class:"material-symbols-rounded continue-icon"},"history",-1)),o("span",jT,p(r(i)("learnResumeLabel")),1),je(kt,{text:j.value.topicTitle},null,8,["text"]),o("span",HT,p(j.value.seriesTitle),1),$[11]||($[11]=o("m3e-icon-button",{width:"wide",slot:"trailing",variant:"filled"},[o("span",{class:"material-symbols-rounded"},"arrow_forward")],-1))])):U("",!0),S.value?(f(),g("m3e-list-action",{key:1,class:"continue-row",onClick:$[5]||($[5]=B=>s("open-topic",{topicId:S.value.topicId}))},[$[12]||($[12]=o("span",{slot:"leading",class:"material-symbols-rounded continue-icon"},"route",-1)),o("span",GT,p(r(i)("learnNextStepLabel")),1),je(kt,{text:S.value.topicTitle},null,8,["text"]),o("span",VT,p(S.value.seriesTitle),1),$[13]||($[13]=o("m3e-icon-button",{width:"wide",slot:"trailing",variant:"tonal"},[o("span",{class:"material-symbols-rounded"},"arrow_forward")],-1))])):U("",!0),!j.value&&!S.value?(f(),g("m3e-list-action",KT,[$[14]||($[14]=o("span",{slot:"leading",class:"material-symbols-rounded continue-icon"},"verified",-1)),Se(" "+p(r(i)("learnNextStepDone")),1)])):U("",!0)]),o("h3",QT,p(r(i)("homeSeriesSection")),1),o("m3e-action-list",YT,[(f(!0),g(Ee,null,Ue(c.value,B=>(f(),g("m3e-list-action",{key:B.id,class:"series-row",disabled:B.stages.length===0,title:B.summary,onClick:N=>s("open-series",B.id)},[o("span",XT,p(B.icon),1),o("span",ZT,p(B.title),1),o("span",eS,[o("span",tS,p(r(a)("learnSeriesStageCount",{count:B.stages.length})),1),B.stages.length>0?(f(),g(Ee,{key:0},[te(B)?(f(),g("span",nS,p(r(a)("learnSeriesProgress",{done:b.value[B.id].done,total:b.value[B.id].total})),1)):U("",!0),I(B)?(f(),g("span",sS,p(I(B)),1)):U("",!0)],64)):(f(),g("span",iS,p(r(i)("learnSeriesPending")),1))]),o("span",oS,[te(B)?(f(),g("span",aS,p(b.value[B.id].percent)+"%",1)):U("",!0),$[15]||($[15]=o("span",{class:"material-symbols-rounded series-go"},"chevron_right",-1))])],8,JT))),128))])]),o("aside",rS,[o("m3e-action-list",lS,[o("m3e-list-item",null,[Se(p(r(i)("homeProgressLabel"))+" ",1),o("div",cS,p(T.value.percent)+"%",1),o("div",uS,p(r(a)("learnSeriesProgress",{done:T.value.done,total:T.value.total})),1),o("m3e-linear-progress-indicator",{class:"rail-bar",value:T.value.percent},null,8,dS),o("div",pS,[T.value.quizPercent!==null?(f(),g("span",mS,p(r(a)("homeQuizAccuracy",{percent:T.value.quizPercent})),1)):U("",!0),r(y).streak>0?(f(),g("span",fS,p(r(a)("homeStreak",{days:r(y).streak})),1)):U("",!0)])]),o("m3e-list-action",{onClick:$[6]||($[6]=B=>ie.value=!0)},[$[16]||($[16]=o("span",{slot:"leading",class:"material-symbols-rounded"},"insights",-1)),Se(" "+p(r(i)("reportButton"))+" ",1),$[17]||($[17]=o("span",{slot:"trailing",class:"material-symbols-rounded rail-go"},"chevron_right",-1))]),o("m3e-list-action",null,[$[18]||($[18]=o("span",{slot:"leading",class:"material-symbols-rounded"},"history_edu",-1)),Se(" "+p(r(i)("navWrongBook"))+" ",1),o("span",hS,[Se(p(ne.value)+" ",1),P.value.due>0?(f(),g("span",gS," · "+p(r(i)("wrongBookDueToday"))+" "+p(P.value.due),1)):U("",!0)]),$[19]||($[19]=o("span",{slot:"trailing",class:"material-symbols-rounded"},"open_in_new",-1))]),qe.value?U("",!0):(f(),g("m3e-list-action",{key:0,onClick:be},[$[20]||($[20]=o("span",{slot:"leading",class:"material-symbols-rounded"},"replay",-1)),Se(" "+p(r(i)("onboardingReplay"))+" ",1),$[21]||($[21]=o("span",{slot:"trailing",class:"material-symbols-rounded"},"chevron_right",-1))]))])])]))]))]))}}),yS=pt(vS,[["__scopeId","data-v-cecf8f4b"]]),bS={key:0,class:"tutorial-mobile-topbar"},_S=["title"],wS={class:"tutorial-mobile-brand"},xS=["title"],kS={class:"material-symbols-rounded"},TS={class:"tutorial-body"},SS={key:3,class:"tutorial-open-split-fab-wrap"},ES=["title"],IS={slot:"label"},Tu="python_you_tutorial_session",PS="python_you_last_series",Su="python_you_completed_topics",CS=3e4,$S=mt({__name:"TutorialView",props:{activeTopicIdProp:{},codeTheme:{},mobile:{type:Boolean},dark:{type:Boolean}},emits:["load-code-to-editor","contextmenu-tutorial","update-active-topic","open-editor-pane","toggle-theme","open-wrongbook","review-finished"],setup(e,{expose:t,emit:n}){const s=e,i=n,{t:a}=It(),c=k=>`python_you_last_series_topic_${k}`,l=k=>{var D,fe;const x=[];for(const Oe of k.stages)(D=Oe.topics)==null||D.forEach(oe=>x.push(oe.id)),(fe=Oe.subcategories)==null||fe.forEach(oe=>oe.topics.forEach(st=>x.push(st.id)));return x},u=k=>{var x,D,fe;for(const Oe of k.stages){const oe=((x=Oe.topics)==null?void 0:x[0])||((fe=(D=Oe.subcategories)==null?void 0:D[0])==null?void 0:fe.topics[0]);if(oe)return oe.id}return null},v=k=>{const x=We.getItem(c(k.id));return x&&l(k).includes(x)?x:u(k)},I=(()=>{try{const k=We.getItem(Tu);if(k){const x=JSON.parse(k);if((x==null?void 0:x.home)===!0)return{seriesId:null,mode:"article",topicId:x.topicId||"",home:!0};const D=x.seriesId?Ni(x.seriesId):void 0;if(D&&D.stages.length>0)return{seriesId:D.id,mode:x.mode==="quiz-directory"||x.mode==="quiz"?x.mode:"article",topicId:x.topicId}}}catch{}return{seriesId:null,mode:"article",topicId:""}})(),T=I.seriesId?Ni(I.seriesId):void 0,y=s.activeTopicIdProp?qa(s.activeTopicIdProp):void 0,M=We.getItem("python_you_last_tutorial_topic"),j=C(s.activeTopicIdProp||(T&&l(T).includes(I.topicId)?I.topicId:"")||M||"p1_home"),te=C(!!s.mobile),S=C(null);let W=0;const P=C(""),ne=I.home===!0&&!s.mobile,ie=C(ne?null:(y==null?void 0:y.id)??(T==null?void 0:T.id)??null),re=L(()=>Ni(ie.value)),ge=L(()=>{var k;return((k=re.value)==null?void 0:k.stages)||[]}),qe=L(()=>{var k;return((k=re.value)==null?void 0:k.title)||""}),Le=k=>{const x=Ni(k);if(!x||x.stages.length===0)return;ie.value=k,ke.value="article",S.value=null,P.value="";const D=v(x);D&&(j.value=D,We.setItem("python_you_last_tutorial_topic",D),i("update-active-topic",D))},Te=()=>{ie.value=null,ke.value="article",ze.value=[],S.value=null,P.value=""},de=k=>{const x=qa(k.topicId);x&&(ke.value!=="article"&&Z.value&&(P.value=Z.value),ie.value=x.id,et(k.topicId),S.value=k.sectionIndex===void 0&&!k.term?null:{...k,nonce:++W})},V=k=>{s.mobile||(ie.value&&K(),Le(k),ie.value===k&&(Z.value=j.value,P.value="",ke.value="quiz-directory",ue()))},Pe=()=>{s.mobile||ie.value&&V(ie.value)},be=C(new Set),Me=()=>{try{const k=We.getItem(Su);if(k){const x=JSON.parse(k);Array.isArray(x)&&(be.value=new Set(x))}}catch{}};Me();const Ye=k=>{be.value.has(k)?be.value.delete(k):be.value.add(k),We.setItem(Su,JSON.stringify(Array.from(be.value)))};Fe(()=>s.activeTopicIdProp,k=>{if(!k)return;const x=qa(k);x&&x.id!==ie.value&&(ie.value=x.id,ke.value="article",Z.value=""),j.value=k}),t({openQuizExternally:(k,x)=>{s.mobile||he(k,x)}});let $,B=0;const N=()=>{if(!B)return;const k=Math.round((Date.now()-B)/1e3);B=0,k>0&&gu(k)},G=()=>{if(document.visibilityState==="hidden"){N();return}B||(B=Date.now())};Kt(()=>{gu(0),B=Date.now(),$=window.setInterval(N,CS),document.addEventListener("visibilitychange",G),window.addEventListener("blur",N),window.addEventListener("focus",G)}),Ht(()=>{N(),$!==void 0&&window.clearInterval($),$=void 0,document.removeEventListener("visibilitychange",G),window.removeEventListener("blur",N),window.removeEventListener("focus",G)}),Fe(ie,k=>{k&&We.setItem(PS,k)},{immediate:!0}),Fe(j,k=>{k&&(We.setItem("python_you_last_tutorial_topic",k),ie.value&&We.setItem(c(ie.value),k))});const J=L(()=>{const k=[];for(const x of ge.value)if(x.topics&&k.push(...x.topics),x.subcategories)for(const D of x.subcategories)D.topics&&k.push(...D.topics);return k}),ve=L(()=>{const k=J.value.find(x=>x.id===j.value);return k||J.value[0]}),ke=C(s.mobile?"article":I.mode),Z=C(!s.mobile&&I.mode!=="article"?I.topicId:""),X=C(null),_e=C(0);Fe(ke,k=>{k!=="article"&&(S.value=null)}),Fe([ie,ke,()=>j.value,Z],()=>{const k={seriesId:ie.value,mode:ke.value,topicId:ke.value==="article"?j.value:Z.value,home:ie.value===null};We.setItem(Tu,JSON.stringify(k))},{immediate:!0});const Re=L(()=>{_e.value;const k={};for(const x of J.value){const D=ks(x.id);D.answered>0&&(k[x.id]={correct:D.correct,total:D.total})}return k}),ue=()=>{_e.value++,Me()},ze=C([]),q=()=>({seriesId:ie.value,mode:ke.value,topicId:ke.value==="article"?j.value:Z.value}),K=()=>{if(!ie.value)return;const k=q(),x=ze.value[ze.value.length-1];x&&x.seriesId===k.seriesId&&x.mode===k.mode&&x.topicId===k.topicId||(ze.value.push(k),ze.value.length>50&&ze.value.shift())},we=k=>{const x=k.seriesId?Ni(k.seriesId):void 0;x&&(ie.value=x.id),k.topicId&&(j.value=k.topicId,We.setItem("python_you_last_tutorial_topic",k.topicId),i("update-active-topic",k.topicId)),k.mode!=="article"&&(Z.value=k.topicId),ke.value=k.mode,S.value=null,P.value="",ue()},Ie=()=>{const k=ze.value.pop();if(k){we(k);return}ke.value!=="article"?ce():Te()},Je=k=>{!k||k===ie.value||ke.value!=="article"&&!window.confirm(a("confirmLeaveQuiz"))||(K(),Le(k))},et=k=>{(k!==j.value||ke.value!=="article")&&K(),S.value=null,j.value=k,ke.value="article",te.value=!!s.mobile,We.setItem("python_you_last_tutorial_topic",k),i("update-active-topic",k)},he=(k,x)=>{s.mobile||(K(),k&&(Z.value=k,j.value=k,We.setItem("python_you_last_tutorial_topic",k),i("update-active-topic",k)),P.value="",X.value=x&&x.length>0?[...x]:null,ke.value="quiz",ue())},ce=()=>{Z.value&&(j.value=Z.value,We.setItem("python_you_last_tutorial_topic",Z.value),i("update-active-topic",Z.value)),ke.value="article",ue()},F=()=>{if(s.mobile)return;const k=P.value;k&&(P.value="",he(k))},R=k=>{i("load-code-to-editor",k)};return(k,x)=>(f(),g("div",{class:Be(["tutorial-main-view",{"is-mobile":e.mobile}])},[e.mobile?(f(),g("header",bS,[o("m3e-icon-button",{size:"small",variant:"standard",title:te.value?r(a)("tutorialExpandCatalog"):r(a)("tutorialCollapseCatalog"),onClick:x[0]||(x[0]=D=>te.value=!te.value)},[...x[10]||(x[10]=[o("span",{class:"material-symbols-rounded"},"menu",-1)])],8,_S),o("div",wS,[x[11]||(x[11]=Se("Python You ",-1)),o("em",null,p(r(a)("tutorialBrand")),1)]),o("m3e-icon-button",{size:"small",variant:"standard",title:e.dark?r(a)("themeLight"):r(a)("themeDark"),onClick:x[1]||(x[1]=D=>i("toggle-theme"))},[o("span",kS,p(e.dark?"light_mode":"dark_mode"),1)],8,xS)])):U("",!0),o("div",TS,[ie.value?(f(),g(Ee,{key:1},[je(Hw,{"active-topic-id":ke.value==="article"?j.value:Z.value,collapsed:te.value,"completed-topics":be.value,"quiz-stats":Re.value,stages:ge.value,"series-id":ie.value||"",mode:ke.value==="article"?"article":"quiz",mobile:e.mobile,onSelectTopic:et,onOpenTopic:de,onOpenQuiz:he,onOpenQuizDirectory:Pe,onSelectSeries:Je,onToggleCollapse:x[3]||(x[3]=D=>te.value=!te.value),onBackToTutorial:ce},null,8,["active-topic-id","collapsed","completed-topics","quiz-stats","stages","series-id","mode","mobile"]),ke.value==="article"?(f(),at(sp,{key:0,topic:ve.value,"is-completed":be.value.has(j.value),stages:ge.value,"series-title":qe.value,"code-theme":e.codeTheme,"search-target":S.value,"return-to-quiz-topic-id":P.value,mobile:e.mobile,"back-mode":"home",onSelectTopic:et,onLoadCodeToEditor:R,onToggleCompleted:x[4]||(x[4]=D=>Ye(j.value)),onOpenQuiz:x[5]||(x[5]=D=>he(j.value)),onReturnToQuiz:F,onContextmenuTutorial:x[6]||(x[6]=D=>i("contextmenu-tutorial",D)),onBackToHome:Te,onBack:Ie},null,8,["topic","is-completed","stages","series-title","code-theme","search-target","return-to-quiz-topic-id","mobile"])):!e.mobile&&ke.value==="quiz-directory"?(f(),at(C0,{key:1,stages:ge.value,"series-title":qe.value,"series-id":ie.value||"","active-topic-id":Z.value,onOpenQuiz:he,onBack:Ie,onBackToTutorial:ce,onBackToHome:Te},null,8,["stages","series-title","series-id","active-topic-id"])):e.mobile?U("",!0):(f(),at(Ik,{key:2,"topic-id":Z.value,stages:ge.value,"series-title":qe.value,"question-ids":X.value||void 0,onBack:Ie,onBackToTutorial:ce,onBackToHome:Te,onLoadCodeToEditor:R,onResultsChanged:ue,onNextTopic:et,onReviewFinished:x[7]||(x[7]=D=>i("review-finished",D))},null,8,["topic-id","stages","series-title","question-ids"]))],64)):(f(),at(yS,{key:0,"completed-topics":be.value,mobile:e.mobile,onOpenSeries:Le,onOpenQuizDirectory:V,onOpenTopic:de,onOpenWrongbook:x[2]||(x[2]=D=>i("open-wrongbook"))},null,8,["completed-topics","mobile"])),e.mobile&&!te.value?(f(),g("div",{key:2,class:"tutorial-tree-backdrop",onClick:x[8]||(x[8]=D=>te.value=!0)})):U("",!0),e.mobile?U("",!0):(f(),g("div",SS,[o("m3e-fab",{class:"tutorial-open-split-fab",size:"small",variant:"secondary-container",extended:"",title:ke.value==="article"?r(a)("openTutorialPane"):r(a)("openQuizPane"),onClick:x[9]||(x[9]=D=>i("open-editor-pane"))},[x[12]||(x[12]=o("span",{class:"material-symbols-rounded"},"open_in_new",-1)),o("span",IS,p(ke.value==="article"?r(a)("openTutorialPane"):r(a)("openQuizPane")),1)],8,ES)]))])],2))}}),qS=pt($S,[["__scopeId","data-v-f83fcfe8"]]),RS={class:"task-scroll"},AS={class:"task-heading"},LS={class:"task-number"},zS={key:0,class:"task-status"},OS={class:"task-question"},DS={key:0,class:"task-hint"},MS={key:1,class:"task-code-block"},NS={class:"task-block-title"},FS={class:"task-code"},WS={key:2,class:"task-expected-block"},BS={class:"task-block-title"},US={class:"task-expected"},jS={key:3,class:"task-review"},HS={class:"task-block-title"},GS={key:0,class:"review-chip"},VS={key:0,class:"review-text"},KS={class:"review-list"},QS={class:"review-item-label"},YS={class:"review-item-meta"},JS={class:"task-footer"},XS={class:"task-actions"},ZS={slot:"icon",class:"material-symbols-rounded"},Eu=864e5,eE=mt({__name:"QuizTaskPanel",props:{topicId:{},topicTitle:{},questionId:{},questionNumber:{},question:{},hint:{},starterCode:{},expectedOutput:{},passed:{type:Boolean}},emits:["return-to-quiz","check-answer"],setup(e,{emit:t}){const n=e,s=t,{t:i,tf:a}=It(),c=L(()=>{sr.value;const l=Date.now(),u=o_(n.topicId,n.questionId),v=Cn(n.topicId),b=y=>{const M=v?v.questions.findIndex(j=>j.id===y):-1;return M>=0?M+1:null},I=Bd(Nn(),l).filter(y=>y.topicId===n.topicId&&!y.masteredAt).map(y=>{const M=b(y.questionId),j=y.dueAt<=l,te=Math.max(Math.ceil((y.dueAt-l)/Eu),1);return{key:`${y.topicId}#${y.questionId}`,label:M===null?"题目":`第 ${M} 题`,current:y.questionId===n.questionId,due:j,meta:`错 ${y.wrongCount} 次 · ${j?"今天到期":`${te} 天后复习`}`}});return{current:u&&!u.masteredAt?{wrongCount:u.wrongCount,due:u.dueAt<=l,meta:u.dueAt<=l?"今天到期":`${Math.max(Math.ceil((u.dueAt-l)/Eu),1)} 天后复习`}:null,rows:I,dueCount:I.filter(y=>y.due).length}});return(l,u)=>(f(),g("section",{class:Be(["quiz-task-pane",{"is-passed":e.passed}])},[o("div",RS,[o("div",AS,[o("span",LS,p(e.questionNumber?r(a)("questionIndexText",{n:e.questionNumber}):r(i)("quizTaskTitle")),1),e.passed?(f(),g("span",zS,[u[2]||(u[2]=o("span",{class:"material-symbols-rounded"},"check_circle",-1)),Se(" "+p(r(i)("codePassed")),1)])):U("",!0)]),o("p",OS,[je(kt,{text:e.question},null,8,["text"])]),e.hint?(f(),g("p",DS,[je(kt,{text:e.hint},null,8,["text"])])):U("",!0),e.starterCode?(f(),g("div",MS,[o("div",NS,[u[3]||(u[3]=o("span",{class:"material-symbols-rounded"},"code",-1)),Se(" "+p(r(i)("quizTaskCode")),1)]),o("pre",FS,[o("code",null,p(e.starterCode),1)])])):U("",!0),e.expectedOutput?(f(),g("div",WS,[o("div",BS,[u[4]||(u[4]=o("span",{class:"material-symbols-rounded"},"output",-1)),Se(" "+p(r(i)("quizTaskExpected")),1)]),o("pre",US,[o("code",null,p(e.expectedOutput),1)])])):U("",!0),c.value.rows.length>0?(f(),g("div",jS,[o("div",HS,[u[5]||(u[5]=o("span",{class:"material-symbols-rounded"},"history_edu",-1)),u[6]||(u[6]=Se(" 错题复习 ",-1)),c.value.dueCount>0?(f(),g("span",GS,p(c.value.dueCount)+" 道今天到期",1)):U("",!0)]),c.value.current?(f(),g("p",VS," 这道题已错 "+p(c.value.current.wrongCount)+" 次 · "+p(c.value.current.meta),1)):U("",!0),o("ul",KS,[(f(!0),g(Ee,null,Ue(c.value.rows,v=>(f(),g("li",{key:v.key,class:Be(["review-item",{"is-current":v.current,"is-due":v.due}])},[o("span",QS,p(v.label),1),o("span",YS,p(v.meta),1)],2))),128))])])):U("",!0)]),o("footer",JS,[o("div",XS,[o("m3e-button",{variant:"text",size:"small",onClick:u[0]||(u[0]=v=>s("return-to-quiz"))},[u[7]||(u[7]=o("span",{slot:"icon",class:"material-symbols-rounded"},"arrow_back",-1)),Se(" "+p(r(i)("returnToQuiz")),1)]),u[8]||(u[8]=o("span",{class:"task-actions-spacer"},null,-1)),o("m3e-button",{variant:"filled",size:"small",class:Be(["task-check",{"is-passed":e.passed}]),onClick:u[1]||(u[1]=v=>s("check-answer"))},[o("span",ZS,p(e.passed?"check_circle":"task_alt"),1),Se(" "+p(e.passed?r(i)("quizAnswerCorrectDesc"):r(i)("checkAnswer")),1)],2)])])],2))}}),tE=pt(eE,[["__scopeId","data-v-81ab27e3"]]),nE={class:"tutorial-editor-header"},sE={class:"tutorial-breadcrumb-series"},iE={class:"tutorial-breadcrumb-topic"},oE={key:1,class:"tutorial-task-heading"},aE={class:"tutorial-breadcrumb-series"},rE={class:"tutorial-breadcrumb-topic"},lE=["title"],cE={slot:"icon",class:"material-symbols-rounded"},uE=["for"],dE=["id"],pE=["onClick"],mE={key:2,class:"tutorial-editor-empty"},Iu="python_you_completed_topics",fE=mt({__name:"TutorialReaderPane",props:{topicId:{},codeTheme:{},collapsed:{type:Boolean},quizTask:{}},emits:["collapse","return-to-quiz","check-answer","load-code-to-editor","open-quiz","select-topic","contextmenu-tutorial"],setup(e,{emit:t}){const n=e,s=t,{t:i}=It(),a=C(new Set),c=C(null),l=C(null),u=()=>{try{const W=We.getItem(Iu);if(!W)return;const P=JSON.parse(W);Array.isArray(P)&&(a.value=new Set(P))}catch{}},v=W=>{a.value.has(W)?a.value.delete(W):a.value.add(W),We.setItem(Iu,JSON.stringify(Array.from(a.value)))};u();const b=L(()=>n.topicId?qa(n.topicId):void 0),T=L(()=>{var W;if(!b.value||!n.topicId)return null;for(const P of b.value.stages){const ne=(W=P.topics)==null?void 0:W.find(ie=>ie.id===n.topicId);if(ne)return ne;for(const ie of P.subcategories||[]){const re=ie.topics.find(ge=>ge.id===n.topicId);if(re)return re}}return null}),y=L(()=>!!n.topicId&&a.value.has(n.topicId)),M=W=>{var ne,ie;const P=[];for(const re of W.stages)(ne=re.topics)==null||ne.forEach(ge=>P.push(ge)),(ie=re.subcategories)==null||ie.forEach(ge=>ge.topics.forEach(qe=>P.push(qe)));return P},j=L(()=>Hn().filter(W=>M(W).length>0)),te=()=>{var ne;const W=l.value,P=c.value;if(!(!W||!P||!W.show)){if(W.isOpen){(ne=W.hide)==null||ne.call(W);return}window.setTimeout(()=>{var ie;(ie=W.show)==null||ie.call(W,P)},0)}},S=W=>{var P,ne;(ne=(P=l.value)==null?void 0:P.hideAll)==null||ne.call(P,!0),s("select-topic",W)};return(W,P)=>{var ne,ie,re;return f(),g("div",{class:Be(["tutorial-editor-pane",{"is-collapsed":e.collapsed}])},[o("div",nE,[e.quizTask?(f(),g("div",oE,[P[10]||(P[10]=o("span",{class:"material-symbols-rounded tutorial-task-icon"},"fact_check",-1)),o("span",aE,p(r(i)("quizTaskTitle")),1),P[11]||(P[11]=o("span",{class:"tutorial-breadcrumb-sep"},"/",-1)),o("span",rE,p(e.quizTask.topicTitle),1)])):(f(),g("button",{key:0,ref_key:"breadcrumbRef",ref:c,class:"tutorial-breadcrumb",type:"button",onClick:lt(te,["stop"])},[P[9]||(P[9]=o("span",{class:"material-symbols-rounded tutorial-breadcrumb-arrow"},"menu",-1)),o("span",sE,p(((ne=b.value)==null?void 0:ne.title)||r(i)("tutorialEditorPaneEmptyTitle")),1),T.value?(f(),g(Ee,{key:0},[P[8]||(P[8]=o("span",{class:"tutorial-breadcrumb-sep"},"/",-1)),o("span",iE,p(T.value.title),1)],64)):U("",!0)],512)),o("m3e-icon-button",{class:"tutorial-collapse-btn",size:"extra-small",title:r(i)("collapseTutorialPane"),onClick:P[0]||(P[0]=ge=>s("collapse"))},[...P[12]||(P[12]=[o("span",{class:"material-symbols-rounded-fill"},"right_panel_close",-1)])],8,lE)]),o("m3e-menu",{ref_key:"pickerMenuRef",ref:l,id:"tutorialPickerMenu",class:"tutorial-picker-menu","position-x":"after","position-y":"below"},[(f(!0),g(Ee,null,Ue(j.value,ge=>(f(),g("m3e-menu-item",{key:ge.id},[o("span",cE,p(ge.icon||"school"),1),o("m3e-menu-trigger",{for:`tutorial-picker-${ge.id}`},p(ge.title),9,uE)]))),128))],512),(f(!0),g(Ee,null,Ue(j.value,ge=>(f(),g("m3e-menu",{key:`sub-${ge.id}`,id:`tutorial-picker-${ge.id}`,class:"tutorial-picker-menu","position-x":"after","position-y":"below"},[(f(!0),g(Ee,null,Ue(M(ge),qe=>(f(),g("m3e-menu-item",{key:qe.id,onClick:Le=>S(qe.id)},[o("span",null,p(qe.title),1)],8,pE))),128))],8,dE))),128)),e.quizTask?(f(),at(tE,{key:0,"topic-id":e.quizTask.topicId,"topic-title":e.quizTask.topicTitle,"question-id":e.quizTask.questionId,"question-number":e.quizTask.questionNumber,question:e.quizTask.question,hint:e.quizTask.hint,"starter-code":e.quizTask.starterCode,"expected-output":e.quizTask.expectedOutput,passed:e.quizTask.passed,onReturnToQuiz:P[1]||(P[1]=ge=>s("return-to-quiz")),onCheckAnswer:P[2]||(P[2]=ge=>s("check-answer"))},null,8,["topic-id","topic-title","question-id","question-number","question","hint","starter-code","expected-output","passed"])):T.value?(f(),at(sp,{key:1,topic:T.value,"is-completed":y.value,stages:((ie=b.value)==null?void 0:ie.stages)||[],"series-title":((re=b.value)==null?void 0:re.title)||"","code-theme":e.codeTheme,"search-target":null,"return-to-quiz-topic-id":"","show-toc-drawer":!1,embedded:"",onSelectTopic:P[3]||(P[3]=ge=>s("select-topic",ge)),onLoadCodeToEditor:P[4]||(P[4]=ge=>s("load-code-to-editor",ge)),onToggleCompleted:P[5]||(P[5]=ge=>n.topicId&&v(n.topicId)),onOpenQuiz:P[6]||(P[6]=()=>n.topicId&&s("open-quiz",n.topicId)),onReturnToQuiz:()=>{},onContextmenuTutorial:P[7]||(P[7]=ge=>s("contextmenu-tutorial",ge)),onBackToHome:()=>{}},null,8,["topic","is-completed","stages","series-title","code-theme"])):(f(),g("div",mE,[P[13]||(P[13]=o("span",{class:"material-symbols-rounded tutorial-editor-empty-icon"},"menu_book",-1)),o("h3",null,p(r(i)("tutorialEditorPaneEmptyTitle")),1),o("p",null,p(r(i)("tutorialEditorPaneEmptyText")),1)]))],2)}}}),hE=pt(fE,[["__scopeId","data-v-d6b84c32"]]),gE={class:"wrongbook-view"},vE={class:"wrongbook-wrapper"},yE={class:"wrongbook-head"},bE={class:"head-title"},_E=["disabled"],wE={class:"wrongbook-stats"},xE={class:"stat-tile is-due"},kE={class:"stat-value"},TE={class:"stat-label"},SE={class:"stat-tile"},EE={class:"stat-value"},IE={class:"stat-label"},PE={class:"stat-tile"},CE={class:"stat-value"},$E={class:"stat-label"},qE={class:"stat-tile"},RE={class:"stat-value"},AE={class:"stat-label"},LE={key:0,class:"wrongbook-toolbar"},zE=["placeholder"],OE=["value"],DE=["selected"],ME=["value","selected"],NE=["value"],FE=["selected"],WE=["value","selected"],BE=["value"],UE=["selected"],jE=["selected"],HE=["selected"],GE=["selected"],VE=["selected"],KE={key:1,class:"wrongbook-empty"},QE={key:3,class:"wrongbook-list"},YE=["open","onOpening","onClosing"],JE={class:"group-name"},XE={slot:"supporting-text",class:"group-meta"},ZE={slot:"items",class:"group-items"},e2={slot:"overline",class:"item-overline"},t2={class:"overline-topic"},n2={key:0,class:"item-stem"},s2={slot:"supporting-text",class:"item-support"},i2={class:"item-answer"},o2={class:"answer-label"},a2={class:"item-meta"},r2={key:0,class:"schedule"},l2={slot:"trailing",class:"item-actions"},c2=["title","onClick"],u2={class:"action-text"},d2=["title","onClick"],p2={class:"action-text"},m2=["title","onClick"],f2={class:"dialog-title"},h2={class:"dialog-desc"},g2={class:"dialog-actions"},rn="—",v2=mt({__name:"WrongBookView",emits:["open-quiz-topic","open-tutorial"],setup(e,{emit:t}){const n=t,{t:s,tf:i}=It(),a={choice:"questionTypeChoice",multi:"questionTypeMulti",blank:"questionTypeBlank",order:"questionTypeOrder",code:"questionTypeCode"},c=["choice","multi","blank","order","code"],l=["pending","due","upcoming","mastered","all"],u=C(""),v=C("all"),b=C("all"),I=C("pending"),T=L(()=>(sr.value,Nn())),y=L(()=>{const q=new Map;for(const K of Hn())for(const we of K.stages){const Ie=[...we.topics||[],...(we.subcategories||[]).flatMap(Je=>Je.topics)];for(const Je of Ie)q.set(Je.id,{seriesId:K.id,seriesTitle:K.title,topicTitle:Je.title})}return q}),M=L(()=>{const q=new Map;for(const K of T.value)q.has(K.topicId)||q.set(K.topicId,Cn(K.topicId));return q}),j=(q,K,we)=>{if(q.type==="code")return rn;const Ie=we>=0?K==null?void 0:K.questions[we]:void 0;if(!Ie)return rn;const Je=q.lastAnswer;if(!Je)return rn;let et;try{et=JSON.parse(Je)}catch{return rn}switch(Ie.type){case"choice":return typeof et!="number"?rn:Ie.options[et]||rn;case"multi":{if(!Array.isArray(et))return rn;const he=et.map(ce=>typeof ce=="number"?Ie.options[ce]:"").filter(ce=>!!ce);return he.length>0?he.join("、"):rn}case"blank":{if(!Array.isArray(et))return rn;const he=et.map(ce=>typeof ce=="string"?ce.trim():"").filter(ce=>!!ce);return he.length>0?he.join("、"):rn}case"order":{if(!Array.isArray(et))return rn;const he=et.map(ce=>typeof ce=="number"?Ie.items[ce]:"").filter(ce=>!!ce);return he.length>0?he.join(" → "):rn}default:return rn}},te=(q,K)=>{const we=y.value.get(q.topicId),Ie=M.value.get(q.topicId)||null,Je=Ie?Ie.questions.findIndex(he=>he.id===q.questionId):-1,et=Je>=0?Ie==null?void 0:Ie.questions[Je]:void 0;return{key:`${q.topicId}#${q.questionId}`,record:q,seriesId:(we==null?void 0:we.seriesId)||"",seriesTitle:(we==null?void 0:we.seriesTitle)||"",topicTitle:(we==null?void 0:we.topicTitle)||q.topicId,stem:(et==null?void 0:et.question)||"",typeLabel:s(a[q.type])+(Je>=0?` · 第 ${Je+1} 题`:""),answerText:j(q,Ie,Je),type:q.type,wrongCount:q.wrongCount,lastWrongAt:q.lastWrongAt,dueAt:q.dueAt,scheduleStep:Math.min(Math.max(q.scheduleStep,0),No.length-1),due:!q.masteredAt&&q.dueAt<=K,mastered:!!q.masteredAt}},S=q=>{if(b.value!=="all"&&q.type!==b.value||v.value!=="all"&&q.seriesId!==v.value)return!1;const K=u.value.trim().toLowerCase();return K?`${q.stem} ${q.topicTitle} ${q.seriesTitle}`.toLowerCase().includes(K):!0},W=q=>{switch(I.value){case"pending":return!q.mastered;case"due":return q.due;case"upcoming":return!q.due&&!q.mastered;case"mastered":return q.mastered;default:return!0}},P=C(Date.now()),ne=L(()=>{const q=P.value;return Bd(T.value,q).map(K=>te(K,q))}),ie=L(()=>ne.value.filter(S)),re=L(()=>ie.value.filter(W)),ge=L(()=>{let q=0,K=0,we=0;for(const Ie of ie.value)Ie.mastered?we++:Ie.due?q++:K++;return{due:q,upcoming:K,mastered:we,total:ie.value.length}}),qe=L(()=>{const q=new Map;for(const K of ne.value)q.set(K.key,K);return q}),Le=L(()=>r_(re.value.map(q=>q.record),q=>{const K=y.value.get(q);return K?{id:K.seriesId,title:K.seriesTitle}:null}).map(q=>{const K=q.records.map(we=>qe.value.get(`${we.topicId}#${we.questionId}`)).filter(we=>!!we);return{id:q.seriesId||"__ungrouped__",title:q.seriesTitle||s("wrongBookUngrouped"),due:K.filter(we=>we.due).length,rows:K}})),Te=C(new Set),de=q=>Te.value.has(q),V=(q,K)=>{const we=new Set(Te.value);K?we.add(q):we.delete(q),Te.value=we},Pe=q=>V(q,!1),be=q=>V(q,!0),Me=L(()=>{const q=new Set(ne.value.map(K=>K.seriesId).filter(Boolean));return Hn().filter(K=>q.has(K.id)).map(K=>({id:K.id,title:K.title}))}),Ye=L(()=>{const q=[];for(const K of Le.value){const we=new Map;for(const Ie of K.rows){if(!Ie.due)continue;const Je=we.get(Ie.record.topicId)||{topicId:Ie.record.topicId,topicTitle:Ie.topicTitle,seriesTitle:Ie.seriesTitle,questionIds:[]};Je.questionIds.push(Ie.record.questionId),we.set(Ie.record.topicId,Je)}q.push(...we.values())}return q}),Y=L(()=>Ye.value[0]||null),$=()=>{const q=Y.value;q&&n("open-quiz-topic",{topicId:q.topicId,questionIds:[...q.questionIds]})},B=q=>q.mastered?s("wrongBookMastered"):q.due?s("wrongBookDueToday"):s("wrongBookUpcoming"),N=q=>{v.value=q.target.value||"all"},G=q=>{const K=q.target.value||"all";b.value=c.includes(K)?K:"all"},J=q=>{const K=q.target.value||"pending";I.value=l.includes(K)?K:"pending"},ve=q=>{l_(q.record.topicId,q.record.questionId)},ke=C(null),Z=q=>{ke.value=q},X=()=>{ke.value=null},_e=()=>{const q=ke.value;ke.value=null,q&&c_(q.record.topicId,q.record.questionId)},Re=L(()=>T.value.length>0);let ue;const ze=()=>{P.value=Date.now()};return Kt(()=>{ue=window.setInterval(ze,6e4),document.addEventListener("visibilitychange",ze),window.addEventListener("focus",ze)}),Ht(()=>{ue!==void 0&&window.clearInterval(ue),ue=void 0,document.removeEventListener("visibilitychange",ze),window.removeEventListener("focus",ze)}),(q,K)=>(f(),g("m3e-content-pane",gE,[o("div",vE,[o("header",yE,[o("h2",bE,p(r(s)("navWrongBook")),1),o("m3e-button",{variant:"filled",size:"small",disabled:!Y.value,onClick:$},[K[3]||(K[3]=o("span",{slot:"icon",class:"material-symbols-rounded"},"play_arrow",-1)),Se(" "+p(r(s)("wrongBookStartReview")),1)],8,_E)]),o("div",wE,[o("div",xE,[o("span",kE,p(ge.value.due),1),o("span",TE,p(r(s)("wrongBookDueToday")),1)]),o("div",SE,[o("span",EE,p(ge.value.upcoming),1),o("span",IE,p(r(s)("wrongBookUpcoming")),1)]),o("div",PE,[o("span",CE,p(ge.value.mastered),1),o("span",$E,p(r(s)("wrongBookMastered")),1)]),o("div",qE,[o("span",RE,p(ge.value.total),1),o("span",AE,p(r(s)("wrongBookTotal")),1)])]),Re.value?(f(),g("div",LE,[o("m3e-search-bar",{class:"wb-search",clearable:"",onClear:K[1]||(K[1]=we=>u.value="")},[K[4]||(K[4]=o("span",{slot:"leading",class:"material-symbols-rounded"},"search",-1)),Rt(o("input",{slot:"input","onUpdate:modelValue":K[0]||(K[0]=we=>u.value=we),placeholder:r(s)("wrongBookSearchPlaceholder")},null,8,zE),[[bn,u.value]])],32),o("m3e-select",{class:"filter-select density-2",value:v.value,onChange:N},[o("m3e-option",{value:"all",selected:v.value==="all"},p(r(s)("wrongBookFilterSeries")),9,DE),(f(!0),g(Ee,null,Ue(Me.value,we=>(f(),g("m3e-option",{key:we.id,value:we.id,selected:v.value===we.id},p(we.title),9,ME))),128))],40,OE),o("m3e-select",{class:"filter-select density-2",value:b.value,onChange:G},[o("m3e-option",{value:"all",selected:b.value==="all"},p(r(s)("wrongBookFilterType")),9,FE),(f(),g(Ee,null,Ue(c,we=>o("m3e-option",{key:we,value:we,selected:b.value===we},p(r(s)(a[we])),9,WE)),64))],40,NE),o("m3e-select",{class:"filter-select density-2",value:I.value,onChange:J},[o("m3e-option",{value:"pending",selected:I.value==="pending"},p(r(s)("wrongBookStatusPending")),9,UE),o("m3e-option",{value:"due",selected:I.value==="due"},p(r(s)("wrongBookDueToday")),9,jE),o("m3e-option",{value:"upcoming",selected:I.value==="upcoming"},p(r(s)("wrongBookUpcoming")),9,HE),o("m3e-option",{value:"mastered",selected:I.value==="mastered"},p(r(s)("wrongBookMastered")),9,GE),o("m3e-option",{value:"all",selected:I.value==="all"},p(r(s)("wrongBookFilterStatus")),9,VE)],40,BE)])):U("",!0),Re.value?re.value.length===0?(f(),at(yn,{key:2,icon:"filter_alt_off",text:r(s)("wrongBookEmptyFiltered")},null,8,["text"])):(f(),g("m3e-list",QE,[(f(!0),g(Ee,null,Ue(Le.value,we=>(f(),g("m3e-expandable-list-item",{key:we.id,open:!de(we.id),onOpening:Ie=>Pe(we.id),onClosing:Ie=>be(we.id)},[K[10]||(K[10]=o("span",{slot:"leading",class:"material-symbols-rounded group-icon"},"folder_open",-1)),o("span",JE,p(we.title),1),o("span",XE,p(r(i)("wrongBookGroupDue",{count:we.rows.length,due:we.due})),1),o("m3e-list",ZE,[(f(!0),g(Ee,null,Ue(we.rows,Ie=>(f(),g("m3e-list-item",{key:Ie.key,class:"wrong-item"},[o("span",e2,[o("m3e-chip",{variant:"outlined",class:Be(["row-chip",{"is-due":Ie.due,"is-mastered":Ie.mastered}])},p(B(Ie)),3),o("span",t2,p(Ie.topicTitle)+" · "+p(Ie.typeLabel),1)]),Ie.stem?(f(),g("p",n2,[je(kt,{text:Ie.stem},null,8,["text"])])):U("",!0),o("div",s2,[o("p",i2,[o("span",o2,p(r(i)("wrongBookWrongCount",{count:Ie.wrongCount}))+" · "+p(r(s)("wrongBookLastAnswer")),1),o("span",{class:Be(["answer-text",{"is-empty":Ie.answerText===rn}])},[Ie.answerText!==rn?(f(),at(kt,{key:0,text:Ie.answerText},null,8,["text"])):(f(),g(Ee,{key:1},[Se(p(rn))],64))],2)]),o("p",a2,[K[6]||(K[6]=o("span",null,null,-1)),Ie.mastered?U("",!0):(f(),g("span",r2,[(f(!0),g(Ee,null,Ue(r(No).length,Je=>(f(),g("span",{key:Je,class:Be(["schedule-dot",{"is-on":Je<=Ie.scheduleStep+1}])},null,2))),128))]))])]),o("div",l2,[o("m3e-button",{variant:"tonal",size:"small",title:r(s)("wrongBookReanswer"),onClick:Je=>n("open-quiz-topic",{topicId:Ie.record.topicId})},[K[7]||(K[7]=o("span",{slot:"icon",class:"material-symbols-rounded"},"refresh",-1)),o("span",u2,p(r(s)("wrongBookReanswer")),1)],8,c2),Ie.mastered?U("",!0):(f(),g("m3e-button",{key:0,variant:"text",size:"small",title:r(s)("wrongBookMasterAction"),onClick:Je=>ve(Ie)},[K[8]||(K[8]=o("span",{slot:"icon",class:"material-symbols-rounded"},"task_alt",-1)),o("span",p2,p(r(s)("wrongBookMasterAction")),1)],8,d2)),o("m3e-icon-button",{variant:"text",size:"small",title:r(s)("wrongBookRemove"),onClick:Je=>Z(Ie)},[...K[9]||(K[9]=[o("span",{class:"material-symbols-rounded"},"delete",-1)])],8,m2)])]))),128))])],40,YE))),128))])):(f(),g("div",KE,[je(yn,{icon:"fact_check",text:r(s)("wrongBookEmpty")},null,8,["text"]),o("m3e-button",{variant:"tonal",size:"small",onClick:K[2]||(K[2]=we=>n("open-tutorial"))},[K[5]||(K[5]=o("span",{slot:"icon",class:"material-symbols-rounded"},"school",-1)),Se(" "+p(r(s)("wrongBookEmptyAction")),1)])]))]),je(gn,{open:!!ke.value,onCancel:X,onClosed:X},{header:Xe(()=>[o("span",f2,[K[11]||(K[11]=o("span",{class:"material-symbols-rounded dialog-icon is-danger"},"delete_forever",-1)),Se(" "+p(r(s)("wrongBookRemoveTitle")),1)])]),actions:Xe(()=>[o("div",g2,[o("m3e-button",{variant:"text",size:"small",onClick:X},p(r(s)("cancel")),1),o("m3e-button",{variant:"filled",size:"small",onClick:_e},p(r(s)("wrongBookRemove")),1)])]),default:Xe(()=>[o("p",h2,p(r(s)("wrongBookRemoveConfirm")),1)]),_:1},8,["open"])]))}}),y2=pt(v2,[["__scopeId","data-v-52526e97"]]),ai={available(){return me.available()},check(){return me.checkUpdate()},download(e,t){return me.downloadUpdate(e,t)},cancelDownload(){return me.cancelUpdateDownload()},replaceAndRestart(){return me.replaceAndRestart()},onProgress(e){return me.onUpdateProgress(e)}},ts="auto";function b2(e){const t=typeof e=="string"?e:(e==null?void 0:e.url)||"";return/^https:\/\/(?:www\.)?github\.com\//i.test(t)}function Ml(e,t){return t||b2(e)}function _2(e,t,n){const s=(Array.isArray(e)?e:[]).filter(a=>!!a&&typeof a.url=="string"&&a.url.length>0&&Ml(a,n));if(!t||t===ts)return s.map(a=>a.url);const i=s.find(a=>a.id===t);return i?[i.url]:[]}function w2(e,t,n){return!t||t===ts?ts:(Array.isArray(e)?e:[]).filter(i=>!!i&&Ml(i,n)).some(i=>i.id===t)?t:ts}const xs=Ds({checking:!1,info:null});async function x2(){if(!(!ai.available()||xs.checking)){xs.checking=!0;try{xs.info=await ai.check()}catch{}finally{xs.checking=!1}}}const k2={class:"editor-preview-container"},T2={key:0,class:"preview-line-numbers"},S2={class:"preview-code-area"},E2=["innerHTML"],Pu=`# Python You 实时编辑器配置预览
def calculate_factorial(n: int) -> int:
    """计算非负整数的阶乘示例"""
    if n <= 1:
        return 1
    return n * calculate_factorial(n - 1)

result = calculate_factorial(5)
print(f"5! = {result}")`,I2=mt({__name:"EditorPreview",props:{config:{},codeTheme:{}},setup(e){const t=e,n=L(()=>{try{return Dn.highlight(Pu,{language:"python"}).value}catch{return Pu}}),s=L(()=>`theme-${t.codeTheme||t.config.codeTheme||"github-dark"}`);return(i,a)=>(f(),g("div",k2,[o("div",{class:Be(["preview-editor-body",s.value])},[e.config.showLineNumbers!==!1?(f(),g("div",T2)):U("",!0),o("div",S2,[o("pre",{class:"preview-code-pre",style:$t({fontSize:`${e.config.fontSize||14}px`,tabSize:e.config.tabSize||4})},[o("code",{class:"hljs",innerHTML:n.value},null,8,E2)],4)])],2)]))}}),P2=pt(I2,[["__scopeId","data-v-752a7bfd"]]),C2={class:"permission-title-row"},$2={class:"permission-title"},q2={class:"permission-body"},R2={class:"permission-lead"},A2={key:0,variant:"segmented",class:"permission-list"},L2={slot:"leading",class:"material-symbols-rounded permission-item-icon"},z2={slot:"supporting-text"},O2={variant:"error",class:"permission-warning"},D2={slot:"label"},M2={class:"permission-actions"},N2=mt({__name:"PluginPermissionDialog",props:{open:{type:Boolean},plugin:{}},emits:["confirm","cancel"],setup(e,{emit:t}){const n=e,s=t,{t:i}=It(),a=L(()=>{var u;return((u=n.plugin)==null?void 0:u.manifest.permissions)||[]}),c=u=>i(`pluginPerm_${u.replace(":","_")}`),l=u=>u.startsWith("workspace:")?"folder":u.startsWith("editor:")?"edit_note":u.startsWith("ui:")?"widgets":u.startsWith("theme:")?"palette":u.startsWith("tutorials:")?"school":u==="python:run"?"play_circle":u==="storage"?"database":"extension";return(u,v)=>(f(),at(gn,{class:"permission-dialog",open:e.open,onCancel:v[2]||(v[2]=b=>s("cancel")),onClosed:v[3]||(v[3]=b=>s("cancel"))},{header:Xe(()=>[o("span",C2,[v[4]||(v[4]=o("span",{class:"material-symbols-rounded permission-title-icon"},"shield_person",-1)),o("span",$2,p(r(i)("pluginEnableTitle")),1)])]),actions:Xe(()=>[o("div",M2,[o("m3e-button",{variant:"text",size:"small",onClick:v[0]||(v[0]=b=>s("cancel"))},p(r(i)("cancel")),1),o("m3e-button",{variant:"filled",size:"small",onClick:v[1]||(v[1]=b=>s("confirm"))},p(r(i)("pluginEnableConfirm")),1)])]),default:Xe(()=>{var b;return[o("div",q2,[o("p",R2,p(r(i)("pluginEnableMessage").replace("{name}",((b=e.plugin)==null?void 0:b.manifest.name)||"")),1),a.value.length>0?(f(),g("m3e-list",A2,[(f(!0),g(Ee,null,Ue(a.value,I=>(f(),g("m3e-list-item",{key:I},[o("span",L2,p(l(I)),1),o("span",null,p(c(I)),1),o("span",z2,p(I),1)]))),128))])):(f(),at(yn,{key:1,icon:"lock_open",text:r(i)("pluginNoPermissions")},null,8,["text"])),o("m3e-callout",O2,[v[5]||(v[5]=o("span",{slot:"icon",class:"material-symbols-rounded"},"warning",-1)),o("span",D2,p(r(i)("pluginTrustedWarningTitle")),1),Se(" "+p(r(i)("pluginTrustedWarning")),1)])])]}),_:1},8,["open"]))}}),F2=pt(N2,[["__scopeId","data-v-3b83a878"]]),W2={class:"plugin-settings"},B2={class:"plugin-header"},U2={class:"plugin-title"},j2={class:"plugin-subtitle"},H2={class:"plugin-header-actions"},G2=["disabled"],V2={slot:"icon",class:"material-symbols-rounded"},K2={class:"plugin-tabs density-3",variant:"primary"},Q2=["selected","onClick"],Y2={class:"plugin-tab-badge"},J2=["placeholder"],X2={key:1,class:"plugin-list"},Z2={slot:"leading",class:"material-symbols-rounded plugin-row-icon"},eI={class:"plugin-row-title-line"},tI={class:"plugin-row-title"},nI={class:"plugin-version"},sI={class:"plugin-row-desc"},iI={slot:"supporting-text",class:"plugin-row-support"},oI={class:"plugin-row-meta"},aI={key:0},rI={class:"plugin-perm-count"},lI={key:0,class:"plugin-row-details"},cI={class:"plugin-detail-line"},uI={key:0,class:"plugin-detail-line"},dI={class:"plugin-detail-key"},pI={key:1,class:"plugin-perm-chips"},mI={key:2,class:"plugin-muted"},fI={key:3,class:"plugin-note"},hI={key:4,class:"plugin-detail-actions"},gI=["onClick"],vI={class:"plugin-subheading"},yI={variant:"outlined",class:"plugin-theme-field"},bI=["selected"],_I=["value","selected"],wI={class:"plugin-subheading"},xI={class:"plugin-setting-list"},kI={key:0,slot:"supporting-text",class:"plugin-setting-hint"},TI={slot:"trailing",class:"plugin-setting-control"},SI=["checked","onChange"],EI=["onChange"],II=["value","selected"],PI={key:2,variant:"outlined",class:"plugin-setting-field"},CI=["value","aria-label","min","max","step","onChange"],$I={key:3,variant:"outlined",class:"plugin-setting-field"},qI=["value","placeholder","aria-label","onChange"],RI=["title","onClick"],AI={slot:"trailing",class:"plugin-row-actions"},LI=["checked","onChange"],zI=["title","onClick"],OI=["title","onClick"],DI=["title","onClick"],MI=["title","onClick"],NI={class:"material-symbols-rounded"},FI={class:"plugin-dialog-title-row"},WI={class:"plugin-dialog-title"},BI={class:"plugin-dialog-text"},UI={class:"plugin-dialog-actions"},jI=mt({__name:"PluginSettingsView",props:{config:{}},setup(e){const t=e,{t:n,tf:s}=It(),i=C("all"),a=C(""),c=C(new Set),l=C(!1),u=C(null),v=C(null),b=$=>ns($),I=L(()=>ng.value),T=L(()=>I.value.filter($=>$.enabled).length),y=L(()=>Sd()),M=L(()=>cg()),j=L(()=>[{id:"all",label:n("pluginFilterAll"),count:I.value.length},{id:"active",label:n("pluginFilterActive"),count:T.value},{id:"inactive",label:n("pluginFilterInactive"),count:I.value.length-T.value}]),te=L(()=>{const $=a.value.trim().toLowerCase();return I.value.filter(B=>i.value==="active"&&!B.enabled||i.value==="inactive"&&B.enabled?!1:$?B.manifest.name.toLowerCase().includes($)||B.manifest.description.toLowerCase().includes($)||B.manifest.id.toLowerCase().includes($):!0)}),S=$=>y.value.filter(B=>B.pluginId===$),W=$=>{var B;return((B=M.value.find(N=>N.pluginId===$))==null?void 0:B.schema)||[]},P=$=>(vh.value[$.manifest.id]||0)>0?"error":$.enabled?"active":Pa($).length>0?"pending":"disabled",ne=$=>n($==="active"?"pluginStatusActive":$==="error"?"pluginStatusError":$==="pending"?"pluginStatusPending":"pluginStatusDisabled"),ie=$=>{const B=new Set(c.value);B.has($)?B.delete($):B.add($),c.value=B},re=async()=>{if(!l.value){l.value=!0;try{const $=await Ca();b($.ok?$.skipped>0?s("pluginScannedWithSkipped",{count:$.count,skipped:$.skipped}):s("pluginScanned",{count:$.count}):s("pluginScanFailed",{error:$.error||""}))}finally{l.value=!1}}},ge=($,B)=>{if(!B){Mr($.manifest.id,!1),b(s("pluginDisabledToast",{name:$.manifest.name}));return}if(Pa($).length>0){u.value=$;return}Mr($.manifest.id,!0)&&b(s("pluginEnabledToast",{name:$.manifest.name}))},qe=()=>{const $=u.value;$&&(Hc($.manifest.id),Mr($.manifest.id,!0)&&b(s("pluginEnabledToast",{name:$.manifest.name})),u.value=null)},Le=()=>{const $=v.value;$&&(ig($.manifest.id)&&b(s("pluginUninstalled",{name:$.manifest.name})),v.value=null)},Te=async $=>{await re(),b(`${n("pluginReloadedToast")} · ${$.manifest.name}`)},de=async $=>{const B=($==null?void 0:$.dir)||Dh()||void 0;try{await me.openPluginDir(B)}catch{b(n("pluginFolderUnavailable"))}},V=$=>{const B=String($.target.value||"");t.config.pluginThemeId=!B||B==="__system__"?void 0:B},Pe=($,B)=>bd($,B.key,B.default),be=($,B,N)=>{const G=N.target;let J=G.checked;B.type==="number"?J=Number(G.value):(B.type==="select"||B.type==="string")&&(J=G.value),il($,B.key,J)},Me=($,B)=>{il($,B.key,B.default)},Ye=$=>n(`pluginPerm_${$.replace(":","_")}`),Y=$=>{Hc($.manifest.id),b(s("pluginEnabledToast",{name:$.manifest.name}))};return($,B)=>(f(),g("div",W2,[o("header",B2,[o("div",null,[o("h2",U2,p(r(n)("pluginSettings")),1),o("p",j2,p(r(n)("pluginSettingsSubtitle")),1)]),o("div",H2,[o("m3e-button",{variant:"outlined",size:"small",disabled:l.value,onClick:re},[o("span",V2,p(l.value?"progress_activity":"refresh"),1),Se(" "+p(r(n)("pluginActionScan")),1)],8,G2),o("m3e-button",{variant:"outlined",size:"small",onClick:B[0]||(B[0]=N=>de())},[B[7]||(B[7]=o("span",{slot:"icon",class:"material-symbols-rounded"},"folder_open",-1)),Se(" "+p(r(n)("pluginActionOpenFolder")),1)])])]),o("m3e-tabs",K2,[(f(!0),g(Ee,null,Ue(j.value,N=>(f(),g("m3e-tab",{key:N.id,selected:i.value===N.id,onClick:G=>i.value=N.id},[o("span",null,p(N.label),1),o("m3e-badge",Y2,p(N.count),1)],8,Q2))),128))]),o("m3e-search-bar",{class:"plugin-search",clearable:"",onClear:B[2]||(B[2]=N=>a.value="")},[B[8]||(B[8]=o("span",{slot:"leading",class:"material-symbols-rounded"},"search",-1)),Rt(o("input",{slot:"input","onUpdate:modelValue":B[1]||(B[1]=N=>a.value=N),placeholder:r(n)("pluginSearchPlaceholder")},null,8,J2),[[bn,a.value]])],32),te.value.length===0?(f(),at(yn,{key:0,icon:I.value.length===0?"extension_off":"search_off",text:I.value.length===0?r(n)("pluginEmptyHint"):r(n)("pluginEmptyPluginList")},null,8,["icon","text"])):(f(),g("m3e-list",X2,[(f(!0),g(Ee,null,Ue(te.value,N=>(f(),g("m3e-list-item",{key:N.manifest.id,class:Be(["plugin-row",{"is-disabled":!N.enabled}])},[o("span",Z2,p(N.manifest.icon||"extension"),1),o("div",eI,[o("span",tI,p(N.manifest.name),1),o("span",nI,"v"+p(N.manifest.version),1),o("span",{class:Be(["plugin-status",`is-${P(N)}`])},p(ne(P(N))),3)]),o("div",sI,p(N.manifest.description||"—"),1),o("div",iI,[o("div",oI,[N.manifest.author?(f(),g("span",aI,p(N.manifest.author),1)):U("",!0),o("span",rI,p(r(s)("pluginPermissionsCount",{count:(N.manifest.permissions||[]).length})),1)]),c.value.has(N.manifest.id)?(f(),g("div",lI,[o("div",cI,[B[9]||(B[9]=o("span",{class:"plugin-detail-key"},"id",-1)),o("code",null,p(N.manifest.id),1)]),N.dir?(f(),g("div",uI,[o("span",dI,p(r(n)("pluginSourceDir")),1),o("code",null,p(N.dir),1)])):U("",!0),(N.manifest.permissions||[]).length>0?(f(),g("m3e-chip-set",pI,[(f(!0),g(Ee,null,Ue(N.manifest.permissions||[],G=>(f(),g("m3e-chip",{key:G,class:Be({"is-missing":!N.grantedPermissions.includes(G)})},p(Ye(G)),3))),128))])):(f(),g("span",mI,p(r(n)("pluginNoPermissions")),1)),N.manifest.runtime==="isolated"?(f(),g("div",fI,p(r(n)("pluginIsolatedNote")),1)):U("",!0),r(Pa)(N).length>0?(f(),g("div",hI,[o("m3e-button",{variant:"tonal",size:"small",onClick:G=>Y(N)},p(r(n)("pluginActionRegrant")),9,gI)])):U("",!0),S(N.manifest.id).length>0?(f(),g(Ee,{key:5},[o("div",vI,p(r(n)("pluginSectionThemes")),1),o("m3e-form-field",yI,[o("m3e-select",{"panel-class":"theme-select-panel",onChange:V},[o("m3e-option",{value:"__system__",selected:!e.config.pluginThemeId},p(r(n)("themeSystem")),9,bI),(f(!0),g(Ee,null,Ue(S(N.manifest.id),G=>(f(),g("m3e-option",{key:G.theme.id,value:`${G.pluginId}:${G.theme.id}`,selected:e.config.pluginThemeId===`${G.pluginId}:${G.theme.id}`},p(G.theme.name),9,_I))),128))],32)])],64)):U("",!0),W(N.manifest.id).length>0?(f(),g(Ee,{key:6},[o("div",wI,p(r(n)("pluginSectionSettings")),1),o("m3e-list",xI,[(f(!0),g(Ee,null,Ue(W(N.manifest.id),G=>(f(),g("m3e-list-item",{key:G.key,class:"plugin-setting-row"},[o("div",null,p(G.label),1),G.description?(f(),g("div",kI,p(G.description),1)):U("",!0),o("span",TI,[G.type==="boolean"?(f(),g("m3e-switch",{key:0,checked:!!Pe(N.manifest.id,G),onChange:J=>be(N.manifest.id,G,J)},null,40,SI)):G.type==="select"?(f(),g("m3e-select",{key:1,onChange:J=>be(N.manifest.id,G,J)},[(f(!0),g(Ee,null,Ue(G.options||[],J=>(f(),g("m3e-option",{key:J.value,value:J.value,selected:Pe(N.manifest.id,G)===J.value},p(J.label),9,II))),128))],40,EI)):G.type==="number"?(f(),g("m3e-form-field",PI,[o("input",{type:"number",value:Pe(N.manifest.id,G),"aria-label":G.label,min:G.min,max:G.max,step:G.step,onChange:J=>be(N.manifest.id,G,J)},null,40,CI)])):(f(),g("m3e-form-field",$I,[o("input",{type:"text",value:Pe(N.manifest.id,G),placeholder:G.placeholder,"aria-label":G.label,onChange:J=>be(N.manifest.id,G,J)},null,40,qI)])),o("m3e-icon-button",{size:"extra-small",title:r(n)("pluginSettingReset"),onClick:J=>Me(N.manifest.id,G)},[...B[10]||(B[10]=[o("span",{class:"material-symbols-rounded"},"restart_alt",-1)])],8,RI)])]))),128))])],64)):U("",!0)])):U("",!0)]),o("span",AI,[o("m3e-switch",{checked:N.enabled,onChange:G=>ge(N,!!G.target.checked)},null,40,LI),c.value.has(N.manifest.id)?U("",!0):(f(),g("m3e-icon-button",{key:0,size:"extra-small",title:r(n)("pluginActionReloadOne"),onClick:G=>Te(N)},[...B[11]||(B[11]=[o("span",{class:"material-symbols-rounded"},"refresh",-1)])],8,zI)),c.value.has(N.manifest.id)?U("",!0):(f(),g("m3e-icon-button",{key:1,size:"extra-small",title:r(n)("pluginActionReveal"),onClick:G=>de(N)},[...B[12]||(B[12]=[o("span",{class:"material-symbols-rounded"},"folder_open",-1)])],8,OI)),c.value.has(N.manifest.id)?U("",!0):(f(),g("m3e-icon-button",{key:2,size:"extra-small",title:r(n)("pluginActionRemove"),onClick:G=>v.value=N},[...B[13]||(B[13]=[o("span",{class:"material-symbols-rounded"},"delete",-1)])],8,DI)),o("m3e-icon-button",{size:"extra-small",title:c.value.has(N.manifest.id)?r(n)("pluginActionCollapse"):r(n)("pluginActionDetails"),onClick:G=>ie(N.manifest.id)},[o("span",NI,p(c.value.has(N.manifest.id)?"expand_less":"expand_more"),1)],8,MI)])],2))),128))])),je(F2,{open:!!u.value,plugin:u.value,onConfirm:qe,onCancel:B[3]||(B[3]=N=>u.value=null)},null,8,["open","plugin"]),je(gn,{open:!!v.value,onCancel:B[5]||(B[5]=N=>v.value=null),onClosed:B[6]||(B[6]=N=>v.value=null)},{header:Xe(()=>[o("span",FI,[B[14]||(B[14]=o("span",{class:"material-symbols-rounded plugin-dialog-icon"},"extension_off",-1)),o("span",WI,p(r(n)("pluginRemoveTitle")),1)])]),actions:Xe(()=>[o("div",UI,[o("m3e-button",{variant:"text",size:"small",onClick:B[4]||(B[4]=N=>v.value=null)},p(r(n)("cancel")),1),o("m3e-button",{variant:"filled",size:"small",onClick:Le},p(r(n)("pluginRemove")),1)])]),default:Xe(()=>{var N;return[o("p",BI,p(r(s)("pluginRemoveConfirm",{name:((N=v.value)==null?void 0:N.manifest.name)||""})),1)]}),_:1},8,["open"])]))}}),HI=pt(jI,[["__scopeId","data-v-658da53f"]]),ya=(e,t)=>t>0?Math.round(e/t*100):0,Cu=e=>new Date(e).toISOString(),GI=e=>{const t=new Date(e),n=s=>String(s).padStart(2,"0");return`${t.getFullYear()}-${n(t.getMonth()+1)}-${n(t.getDate())} ${n(t.getHours())}:${n(t.getMinutes())}`};function VI(e){const t=new Map;for(const u of e.wrong)t.set(u.seriesTitle,(t.get(u.seriesTitle)||0)+1);const n=e.series.map(u=>{const v=u.topics.length,b=u.topics.filter(y=>y.completed).length,I=u.topics.reduce((y,M)=>y+M.quizTotal,0),T=u.topics.reduce((y,M)=>y+M.quizPassed,0);return{id:u.id,title:u.title,topicsTotal:v,topicsCompleted:b,completionPercent:ya(b,v),quizTotal:I,quizPassed:T,quizPercent:ya(T,I),wrongCount:t.get(u.title)||0}}),s=n.reduce((u,v)=>u+v.topicsTotal,0),i=n.reduce((u,v)=>u+v.topicsCompleted,0),a=n.reduce((u,v)=>u+v.quizTotal,0),c=n.reduce((u,v)=>u+v.quizPassed,0),l=[...e.wrong].sort((u,v)=>{const b=T=>T.mastered?2:T.due?0:1,I=b(u)-b(v);return I!==0?I:u.wrongCount!==v.wrongCount?v.wrongCount-u.wrongCount:v.lastWrongAt-u.lastWrongAt}).map(u=>({seriesTitle:u.seriesTitle,topicTitle:u.topicTitle,stem:u.stem,wrongCount:u.wrongCount,status:u.mastered?"mastered":"pending",due:u.due,lastWrongAt:Cu(u.lastWrongAt)}));return{version:1,generatedAt:Cu(e.generatedAt),generatedAtLocal:GI(e.generatedAt),study:e.study?{...e.study}:null,summary:{topicsTotal:s,topicsCompleted:i,completionPercent:ya(i,s),quizTotal:a,quizPassed:c,quizPercent:ya(c,a),wrongPending:e.wrong.filter(u=>!u.mastered).length,wrongMastered:e.wrong.filter(u=>u.mastered).length},series:n,wrong:l}}function KI(e){return e.summary.topicsCompleted>0||e.summary.quizPassed>0||e.wrong.length>0}const La=e=>(e||"").replace(/\s+/g," ").replace(/\|/g,"\\|").trim()||"—",QI=e=>e.trim()?La(e):Ce("exportDocStemMissing"),YI=e=>{const t=Math.round(e/60);return t<60?Ke("reportDurationMinutes",{minutes:t}):Ke("reportDurationHours",{hours:Math.floor(t/60),minutes:t%60})},JI=e=>e.status==="mastered"?Ce("wrongBookMastered"):e.due?Ce("wrongBookDueToday"):Ce("wrongBookUpcoming"),ba=e=>`| ${e.join(" | ")} |`;function XI(e){const t=[];t.push(`# ${Ce("exportDocTitle")}`),t.push(""),t.push(Ke("exportDocGeneratedAt",{time:e.generatedAtLocal})),t.push(""),t.push(`## ${Ce("exportDocSummary")}`),t.push(`- ${Ke("exportDocTopics",{done:String(e.summary.topicsCompleted),total:String(e.summary.topicsTotal),percent:String(e.summary.completionPercent)})}`),t.push(`- ${Ke("exportDocQuiz",{passed:String(e.summary.quizPassed),total:String(e.summary.quizTotal),percent:String(e.summary.quizPercent)})}`),t.push(`- ${Ke("exportDocWrong",{pending:String(e.summary.wrongPending),mastered:String(e.summary.wrongMastered)})}`),e.study&&t.push(`- ${Ke("exportDocStudy",{duration:YI(e.study.totalSeconds),days:String(e.study.streak)})}`),t.push(""),t.push(`## ${Ce("exportDocSeries")}`),t.push(""),t.push(ba([Ce("exportColSeries"),Ce("exportColCompletion"),Ce("exportColAccuracy"),Ce("exportColWrong")])),t.push("| --- | --- | --- | --- |");for(const n of e.series)t.push(ba([La(n.title),`${n.topicsCompleted} / ${n.topicsTotal}（${n.completionPercent}%）`,n.quizTotal>0?`${n.quizPassed} / ${n.quizTotal}（${n.quizPercent}%）`:"—",String(n.wrongCount)]));if(t.push(""),t.push(`## ${Ce("exportDocWrongList")}`),t.push(""),e.wrong.length===0)t.push(Ce("exportDocNoWrong"));else{t.push(ba([Ce("exportColSeries"),Ce("exportColTopic"),Ce("exportColStem"),Ce("exportColTimes"),Ce("exportColStatus")])),t.push("| --- | --- | --- | --- | --- |");for(const n of e.wrong)t.push(ba([La(n.seriesTitle),La(n.topicTitle),QI(n.stem),String(n.wrongCount),JI(n)]))}return t.push(""),t.join(`
`)}function ZI(e){return`${JSON.stringify(e,null,2)}
`}function e3(e,t=Date.now()){const n=new Date(t),s=a=>String(a).padStart(2,"0");return`python-you-study-${`${n.getFullYear()}-${s(n.getMonth()+1)}-${s(n.getDate())}`}.${e==="markdown"?"md":"json"}`}const t3=e=>e==="markdown"?{name:"Markdown",extensions:["md"]}:{name:"JSON",extensions:["json"]};function n3(e,t,n){const s=n==="markdown"?"text/markdown;charset=utf-8":"application/json;charset=utf-8",i=URL.createObjectURL(new Blob([t],{type:s})),a=document.createElement("a");a.href=i,a.download=e,document.body.appendChild(a),a.click(),a.remove(),window.setTimeout(()=>URL.revokeObjectURL(i),4e3)}async function s3(e,t,n){if(!me.available())return n3(e,t,n),{canceled:!1,downloaded:!0};const s=t3(n);try{const i=await me.saveAs(e,s.extensions,s.name);return i?(await me.writeFile(i,t),{canceled:!1,path:i,downloaded:!1}):{canceled:!0,downloaded:!1}}catch{return{canceled:!1,path:await me.exportFile(e,t),downloaded:!1}}}function i3(e=Date.now()){const t=zl(),n=[],s=new Map,i=new Map;for(const l of Hn()){const u=[];for(const v of l.stages){const b=[...v.topics||[],...(v.subcategories||[]).flatMap(I=>I.topics)];for(const I of b){if(I.kind==="reference")continue;s.set(I.id,{seriesTitle:l.title,topicTitle:I.title});const T=Cn(I.id);i.set(I.id,T);const y=T?ks(I.id):null;u.push({id:I.id,title:I.title,completed:t.has(I.id),quizTotal:y?y.total:0,quizPassed:y?y.correct:0})}}n.push({id:l.id,title:l.title,topics:u})}const a=Nn().map(l=>{const u=s.get(l.topicId),v=i.get(l.topicId)||null,b=v?v.questions.find(I=>I.id===l.questionId):void 0;return{topicId:l.topicId,questionId:l.questionId,seriesTitle:(u==null?void 0:u.seriesTitle)||"",topicTitle:(u==null?void 0:u.topicTitle)||l.topicId,stem:(b==null?void 0:b.question)||"",wrongCount:l.wrongCount,mastered:!!l.masteredAt,due:!l.masteredAt&&l.dueAt<=e,lastWrongAt:l.lastWrongAt}}),c=Ll(e);return{series:n,wrong:a,generatedAt:e,study:{streak:c.streak,activeDays:c.activeDays,totalSeconds:c.totalSeconds}}}const o3={class:"settings-shell"},a3={class:"settings-main-view"},r3={class:"settings-nav"},l3={class:"settings-nav-header"},c3={class:"settings-nav-scroll"},u3={class:"settings-action-list"},d3=["onClick"],p3={class:"settings-nav-label"},m3={class:"settings-content-pane"},f3={class:"settings-content-wrapper"},h3={key:0,class:"settings-page settings-page--editor"},g3={class:"settings-group"},v3={class:"settings-group-title"},y3={variant:"segmented"},b3={slot:"supporting-text"},_3={slot:"trailing",class:"settings-trailing font-size-trailing"},w3={min:12,max:24,step:1,discrete:"",labelled:""},x3=["value"],k3={slot:"supporting-text"},T3={slot:"trailing",class:"settings-trailing"},S3=["checked"],E3={slot:"supporting-text"},I3={slot:"trailing",class:"settings-trailing"},P3={variant:"connected",size:"small",class:"settings-btn-group"},C3=["selected"],$3=["selected"],q3={class:"settings-group"},R3={class:"settings-group-title"},A3={variant:"segmented"},L3={slot:"supporting-text"},z3={slot:"trailing",class:"settings-trailing"},O3=["checked"],D3={slot:"supporting-text"},M3={slot:"trailing",class:"settings-trailing"},N3=["selected"],F3=["selected"],W3={class:"settings-group"},B3={class:"settings-group-title"},U3={variant:"segmented"},j3={slot:"supporting-text"},H3={slot:"trailing",class:"settings-trailing"},G3=["selected"],V3={slot:"label"},K3=["selected"],Q3=["selected"],Y3=["selected"],J3=["selected"],X3={slot:"label"},Z3=["selected"],eP=["selected"],tP=["selected"],nP=["selected"],sP={key:1,class:"settings-page settings-page--application"},iP={class:"settings-group"},oP={class:"settings-group-title"},aP={variant:"segmented"},rP={slot:"supporting-text"},lP={slot:"trailing",class:"settings-trailing"},cP={variant:"connected",size:"small",class:"settings-btn-group"},uP=["selected"],dP=["selected"],pP=["selected"],mP={slot:"supporting-text"},fP={slot:"trailing",class:"settings-trailing"},hP={variant:"connected",size:"small",class:"settings-btn-group"},gP=["selected"],vP=["selected"],yP=["selected"],bP={key:0,class:"settings-group"},_P={class:"settings-group-title"},wP={variant:"segmented"},xP={slot:"supporting-text"},kP={slot:"trailing",class:"settings-trailing"},TP=["checked"],SP={key:2,class:"settings-page settings-page--runtime"},EP={class:"settings-group"},IP={class:"settings-group-title"},PP={variant:"segmented"},CP={slot:"supporting-text"},$P={slot:"trailing",class:"settings-trailing interpreter-trailing"},qP=["selected"],RP=["selected"],AP={slot:"label"},LP=["value","selected"],zP={class:"interp-option"},OP={key:0,class:"interp-path"},DP=["title"],MP={key:1,class:"interpreter-fixed"},NP={class:"settings-group"},FP={class:"settings-group-title"},WP={variant:"segmented"},BP={slot:"supporting-text"},UP={slot:"trailing",class:"settings-trailing"},jP=["checked"],HP={key:3,class:"settings-page settings-page--plugins"},GP={key:4,class:"settings-page settings-page--about"},VP={class:"settings-group"},KP={class:"settings-group-title"},QP={variant:"segmented"},YP={slot:"supporting-text"},JP={slot:"trailing",class:"settings-trailing"},XP={key:0,class:"settings-group"},ZP={class:"settings-group-title"},eC={variant:"segmented"},tC={slot:"supporting-text"},nC={slot:"trailing",class:"settings-trailing"},sC=["variant","disabled"],iC={slot:"icon",class:"material-symbols-rounded"},oC={slot:"supporting-text"},aC={slot:"trailing",class:"settings-trailing"},rC=["value","selected"],lC=["value","selected"],cC={slot:"supporting-text"},uC={slot:"trailing",class:"settings-trailing"},dC=["checked"],pC={key:5,class:"settings-page settings-page--data"},mC={class:"settings-group"},fC={class:"settings-group-title"},hC={variant:"segmented"},gC=["open"],vC={slot:"overline",class:"data-usage-overline"},yC={slot:"supporting-text"},bC={slot:"items",class:"data-usage-categories"},_C={class:"data-usage-row-head"},wC={class:"material-symbols-rounded data-usage-row-icon"},xC={class:"data-usage-row-label"},kC={class:"data-usage-row-meta"},TC=["value"],SC={class:"settings-group"},EC={class:"settings-group-title"},IC={variant:"segmented"},PC={slot:"supporting-text"},CC={slot:"trailing",class:"settings-trailing"},$C=["disabled"],qC=["disabled"],RC={slot:"supporting-text"},AC={slot:"trailing",class:"settings-trailing"},LC={class:"settings-dialog-title-row"},zC={class:"settings-dialog-title"},OC={class:"settings-dialog-desc"},DC={class:"settings-dialog-actions"},MC={class:"update-dialog-body"},NC={class:"update-dialog-status"},FC={class:"update-dialog-title"},WC={class:"settings-dialog-desc"},BC={class:"update-dialog-bottom"},UC={key:0,class:"update-progress"},jC={class:"update-progress-text"},HC=["value"],GC={key:1,class:"update-progress-bar",mode:"indeterminate"},VC={class:"density-3 update-repo-list",variant:"segmented"},KC={slot:"supporting-text"},QC={class:"update-notes"},YC={class:"update-notes-title"},JC={key:0,class:"update-notes-body"},XC={class:"settings-dialog-actions"},ZC={key:1,variant:"text",size:"small",disabled:""},$u="python_you_settings_page",fs="app-update",e$=mt({__name:"SettingsView",props:{config:{},updateDialogTrigger:{}},emits:["open-wrongbook"],setup(e,{emit:t}){var Qt;const n=e,s=t,{t:i,tf:a}=It(),l=C((()=>{const le=We.getItem($u);return le==="theme"||le==="plugins"&&!me.available()?"editor":le&&["editor","application","runtime","plugins","about","data"].includes(le)?le:"application"})()),u=L(()=>[{id:"application",icon:"apps",label:i("settingsNavApplication"),subtitle:me.available()?i("settingsPageApplicationSubtitle"):i("settingsPageApplicationSubtitleWeb")},{id:"editor",icon:"edit_note",label:i("settingsNavEditor"),subtitle:i("settingsPageEditorSubtitle")},{id:"runtime",icon:"terminal",label:i("settingsNavRuntime"),subtitle:i("settingsPageRuntimeSubtitle")},...me.available()?[{id:"plugins",icon:"extension",label:i("settingsNavPlugins"),subtitle:i("settingsPagePluginsSubtitle")}]:[],{id:"about",icon:"info",label:i("settingsNavAbout"),subtitle:me.available()?i("settingsPageAboutSubtitle"):i("settingsPageAboutSubtitleWeb")},{id:"data",icon:"database",label:i("settingsNavData"),subtitle:i("settingsPageDataSubtitle")}]),v=L(()=>u.value.find(le=>le.id===l.value)||u.value[0]),b=C(0);Fe(l,le=>{We.setItem($u,le),le==="data"&&b.value++});const I=le=>{const pe=le.target;if(!pe.selected){pe.selected=!0;return}n.config.themeMode=pe.dataset.mode},T=le=>{const pe=le.target;if(!pe.selected){pe.selected=!0;return}n.config.contrastLevel=pe.dataset.contrast},y=le=>{const pe=le.target;if(!pe.selected){pe.selected=!0;return}n.config.tabSize=Number(pe.dataset.size)},M=le=>{n.config.codeTheme=le.target.value},j=le=>{const pe=le.target.value;typeof pe=="number"&&!Number.isNaN(pe)&&(n.config.fontSize=pe)},te=L(()=>ju(n.config.codeTheme,n.config.themeMode)),S=L(()=>{var pe;const le=n.config.interpreter||"auto";return le==="auto"?i("interpreterAuto"):le==="pyodide"?i("interpreterPyodide"):((pe=it.versions.value.find(E=>E.id===le))==null?void 0:pe.label)||le}),W=async le=>{const pe=le.target.value;n.config.interpreter=pe,await it.applyInterpreter(pe)},P=(le,pe)=>{n.config[pe]=!!le.target.checked},ne=le=>P(le,"enableWheelZoom"),ie=le=>P(le,"demoMode"),re=le=>P(le,"disableUpdateCheck"),ge=le=>P(le,"detachedKeepLayout"),qe=le=>P(le,"diagnosticsEnabled"),Le=le=>{n.config.diagnosticsLevel=le.target.value==="full"?"full":"syntax"},Te=L(()=>{b.value;const le=[];try{const De=new TextEncoder;for(let Ge=0;Ge<localStorage.length;Ge++){const vt=localStorage.key(Ge);if(!vt||!vt.startsWith("python_you_"))continue;const tt=localStorage.getItem(vt)??"";le.push({key:vt,bytes:De.encode(vt+tt).length})}}catch{}const pe=[{id:"tutorial",icon:"school",label:i("dataUsageTutorial"),description:i("dataUsageTutorialDesc"),prefixes:["python_you_completed_topics","python_you_last_tutorial_topic","python_you_last_series","python_you_tutorial_scroll_","python_you_tutorial_session"]},{id:"quiz",icon:"fact_check",label:i("dataUsageQuiz"),description:i("dataUsageQuizDesc"),prefixes:["python_you_quiz_answers","python_you_quiz_results","python_you_quiz_wrong_book","python_you_quiz_code_drafts"]},{id:"workspace",icon:"folder",label:i("dataUsageWorkspace"),description:i("dataUsageWorkspaceDesc"),prefixes:["python_you_workspace"]},{id:"session",icon:"edit_note",label:i("dataUsageSession"),description:i("dataUsageSessionDesc"),prefixes:["python_you_session"]},{id:"config",icon:"tune",label:i("dataUsageConfig"),description:i("dataUsageConfigDesc"),prefixes:["python_you_config","python_you_settings_page","python_you_welcome_shown"]},{id:"packages",icon:"package_2",label:i("dataUsagePackages"),description:i("dataUsagePackagesDesc"),prefixes:["python_you_installed_packages","python_you_recent_packages"]},{id:"plugins",icon:"extension",label:i("dataUsagePlugins"),description:i("dataUsagePluginsDesc"),prefixes:["python_you_plugins","python_you_plugin_config_","python_you_plugin_storage_"]}],E=new Set,H=pe.map(De=>{const Ge=le.filter(vt=>!E.has(vt.key)&&De.prefixes.some(tt=>vt.key.startsWith(tt)));return Ge.forEach(vt=>E.add(vt.key)),{id:De.id,icon:De.icon,label:De.label,description:De.description,bytes:Ge.reduce((vt,tt)=>vt+tt.bytes,0),percent:0}}),Q=le.filter(De=>!E.has(De.key));Q.length>0&&H.push({id:"other",icon:"more_horiz",label:i("dataUsageOther"),description:i("dataUsageOtherDesc"),bytes:Q.reduce((De,Ge)=>De+Ge.bytes,0),percent:0});const xe=le.reduce((De,Ge)=>De+Ge.bytes,0);for(const De of H)De.percent=xe>0?De.bytes/xe*100:0;return{rows:H,total:xe,count:le.length}}),de=C(!1),V=()=>{de.value=!0},Pe=()=>{de.value=!1},be=le=>{if(le<1024)return`${le} B`;const pe=["KB","MB","GB"];let E=le/1024,H=0;for(;E>=1024&&H<pe.length-1;)E/=1024,H++;return`${E>=10?Math.round(E):E.toFixed(1)} ${pe[H]}`},Me=le=>le===0?"0%":le<1?"<1%":`${Math.round(le)}%`,Ye=C(""),Y=async()=>{Ye.value="";const le=await me.pickFile();if(le)try{const pe=await it.addInterpreter(le);n.config.interpreter=pe.id,await it.applyInterpreter(pe.id)}catch(pe){Ye.value=i("interpreterAddFailed")+((pe==null?void 0:pe.message)||pe)}},$=me.available(),B=C("0.10.18"),N=C(!1),G=C((Qt=xs.info)!=null&&Qt.hasUpdate?"available":"idle"),J=C(xs.info),ve=C(""),ke=C(null);let Z=0,X=!1,_e=null;$&&me.appVersion().then(le=>{B.value=le}).catch(()=>{});const Re=L(()=>{var le;return((le=J.value)==null?void 0:le.repoUrl)||"https://github.com/FlyGues2889/Python-You"}),ue=L(()=>{var le;return!!((le=J.value)!=null&&le.expectedSha256)}),ze=L(()=>{var le;return w2((le=J.value)==null?void 0:le.sources,n.config.updateSource,ue.value)}),q=L(()=>{var le;return(((le=J.value)==null?void 0:le.sources)||[]).filter(pe=>Ml(pe,ue.value))}),K=le=>{var E;if(!((E=J.value)!=null&&E.hasUpdate))return le.label;const pe=le.latencyMs===null?i("updateSourceUnavailable"):`${le.latencyMs} ms`;return`${le.label} · ${pe}`},we=L(()=>{var pe,E;if(J.value&&!ue.value)return i("updateSourceNoHash");const le=ze.value;if(le!==ts){const H=(E=(pe=J.value)==null?void 0:pe.sources)==null?void 0:E.find(Q=>Q.id===le);if(H)return i("updateSourceFixed").replace("{source}",K(H))}return i("updateSourceSubtitle")}),Ie=le=>{const pe=String(le.target.value||ts);n.config.updateSource=pe===ts?ts:pe},Je=async()=>{try{await me.openUrl(Re.value)}catch{}},et=L(()=>{var pe;const le=(((pe=J.value)==null?void 0:pe.notes)||"").split(`
`);return/^\s*(?:<!--\s*)?sha256:/i.test(le[0]||"")&&le.shift(),le.join(`
`).trim()}),he=L(()=>{if(G.value==="checking")return i("updateChecking");if(G.value==="latest")return i("updateLatest");if(G.value==="preparing")return i("updatePreparing");if(G.value==="error")return ve.value;const le=J.value;return le?i("updateAvailable").replace("{version}",le.latestVersion):""}),ce=L(()=>{var le;return $?G.value==="checking"?i("updateChecking"):G.value==="latest"?i("updateLatest"):G.value==="downloading"?ke.value===null?i("updateDownloadingPlain"):i("updateDownloading").replace("{percent}",String(ke.value)):G.value==="preparing"?i("updatePreparing"):(le=J.value)!=null&&le.hasUpdate?i("updateAvailable").replace("{version}",J.value.latestVersion):i("updateCurrentVersion").replace("{version}",B.value):i("updateUnsupported")}),F=()=>{_e==null||_e(),_e=null},R=()=>{G.value==="downloading"||G.value==="preparing"||(N.value=!1,F())},k=async()=>{if(!$){G.value="error",ve.value=i("updateUnsupported"),N.value=!0;return}ve.value="",ke.value=null,G.value="checking",N.value=!0,On(fs,i("updateChecking"));try{const le=await ai.check();J.value=le,xs.info=le,G.value=le.hasUpdate?"available":"latest",cn(fs,"done")}catch(le){G.value="error",ve.value=String((le==null?void 0:le.message)||le||i("updateFailed")),cn(fs,"failed")}},x=async()=>{const le=J.value;if(!le)return;const pe=_2(le.sources,n.config.updateSource,!!le.expectedSha256);if(pe.length===0){G.value="error",ve.value=i("updateSourceNone");return}const E=++Z;X=!1,G.value="downloading",ke.value=null,F(),On(fs,i("statusDownloadingUpdate"));try{if(_e=await ai.onProgress(H=>{if(E!==Z)return;const Q=Math.min(100,Math.max(0,Math.round(H)));if(Q===0){ke.value=0,Vi(fs,{progress:0});return}ke.value!==null&&Q<ke.value||(ke.value=Q,Vi(fs,{progress:Q}))}),await ai.download(pe,le.expectedSha256),E!==Z)return;F(),cn(fs,"done"),G.value="preparing",await ai.replaceAndRestart()}catch(H){if(F(),E!==Z)return;if(X){X=!1,ke.value=null,G.value="available",cn(fs,"done");return}cn(fs,"failed"),G.value="error",ve.value=String((H==null?void 0:H.message)||H||i("updateFailed"))}},D=async()=>{if(G.value==="downloading"){X=!0;try{await ai.cancelDownload()}catch{}}},fe=L(()=>{var le;return G.value==="available"&&!!((le=J.value)!=null&&le.hasUpdate)});Fe(()=>xs.info,le=>{!le||G.value!=="idle"||(J.value=le,le.hasUpdate&&(G.value="available"))});const Oe=()=>{fe.value?(N.value=!0,x()):k()};Fe(()=>n.updateDialogTrigger,le=>{le&&le>0&&Oe()}),Ht(()=>{F(),Z++});const oe=C(!1),st=async le=>{if(oe.value)return;const pe=VI(i3());if(!KI(pe)){ns(i("exportStudyEmpty"));return}const E=e3(le),H=le==="markdown"?XI(pe):ZI(pe);oe.value=!0;try{const Q=await s3(E,H,le);if(Q.canceled)return;Q.path?ns(a("exportStudySaved",{path:Q.path})):ns(a("exportStudyDownloaded",{name:E}))}catch(Q){ns(a("exportStudyFailed",{error:String(Q)}))}finally{oe.value=!1}},bt=C(!1),rt=()=>{for(const le of Object.keys(localStorage))le.startsWith("python_you_")&&localStorage.removeItem(le);bt.value=!1,window.location.reload()};return(le,pe)=>(f(),g("div",o3,[o("div",a3,[o("aside",r3,[o("div",l3,[o("span",null,p(r(i)("navSettings")),1)]),o("div",c3,[o("m3e-action-list",u3,[(f(!0),g(Ee,null,Ue(u.value,E=>(f(),g("m3e-list-action",{key:E.id,class:Be(["settings-nav-item",{"is-active":l.value===E.id}]),onClick:H=>l.value=E.id},[o("span",{slot:"leading",class:Be(l.value===E.id?"material-symbols-rounded-fill":"material-symbols-rounded")},p(E.icon),3),o("span",p3,p(E.label),1)],10,d3))),128))])])]),o("m3e-content-pane",m3,[o("div",f3,[je(ql,{title:v.value.label,subtitle:v.value.subtitle},null,8,["title","subtitle"]),l.value==="editor"?(f(),g("div",h3,[o("section",g3,[je(P2,{config:e.config,"code-theme":te.value},null,8,["config","code-theme"]),o("h3",v3,p(r(i)("settingsGroupEditor")),1),o("m3e-list",y3,[o("m3e-list-item",null,[pe[7]||(pe[7]=o("span",{slot:"leading",class:"material-symbols-rounded"},"format_size",-1)),Se(" "+p(r(i)("fontSize"))+": "+p(e.config.fontSize)+"px ",1),o("span",b3,p(r(i)("fontSizeSubtitle")),1),o("div",_3,[o("m3e-slider",w3,[o("m3e-slider-thumb",{value:e.config.fontSize,onInput:j},null,40,x3)])])]),o("m3e-list-item",null,[pe[8]||(pe[8]=o("span",{slot:"leading",class:"material-symbols-rounded"},"zoom_in",-1)),Se(" "+p(r(i)("enableWheelZoom"))+" ",1),o("span",k3,p(r(i)("enableWheelZoomSubtitle")),1),o("div",T3,[o("m3e-switch",{checked:e.config.enableWheelZoom,onChange:ne},null,40,S3)])]),o("m3e-list-item",null,[pe[9]||(pe[9]=o("span",{slot:"leading",class:"material-symbols-rounded"},"keyboard_tab",-1)),Se(" "+p(r(i)("tabSize"))+" ",1),o("span",E3,p(r(i)("tabSizeSubtitle")),1),o("div",I3,[o("m3e-button-group",P3,[o("m3e-button",{toggle:"",variant:"tonal",shape:"square",size:"small","data-size":"2",selected:e.config.tabSize===2,onChange:y},"2 Spaces",40,C3),o("m3e-button",{toggle:"",variant:"tonal",shape:"square",size:"small","data-size":"4",selected:e.config.tabSize===4,onChange:y},"4 Spaces",40,$3)])])])])]),o("section",q3,[o("h3",R3,p(r(i)("settingsGroupDiagnostics")),1),o("m3e-list",A3,[o("m3e-list-item",null,[pe[10]||(pe[10]=o("span",{slot:"leading",class:"material-symbols-rounded"},"rule",-1)),Se(" "+p(r(i)("diagnosticsEnabled"))+" ",1),o("span",L3,p(r(i)("diagnosticsEnabledSubtitle")),1),o("div",z3,[o("m3e-switch",{checked:e.config.diagnosticsEnabled!==!1,onChange:qe},null,40,O3)])]),o("m3e-list-item",null,[pe[11]||(pe[11]=o("span",{slot:"leading",class:"material-symbols-rounded"},"tune",-1)),Se(" "+p(r(i)("diagnosticsLevel"))+" ",1),o("span",D3,p(r(i)("diagnosticsLevelSubtitle")),1),o("div",M3,[o("m3e-select",{class:"theme-select","panel-class":"theme-select-panel",onChange:Le},[o("m3e-option",{value:"syntax",selected:e.config.diagnosticsLevel!=="full"},p(r(i)("diagnosticsLevelSyntax")),9,N3),o("m3e-option",{value:"full",selected:e.config.diagnosticsLevel==="full"},p(r(i)("diagnosticsLevelFull")),9,F3)],32)])])])]),o("section",W3,[o("h3",B3,p(r(i)("settingsGroupCodeTheme")),1),o("m3e-list",U3,[o("m3e-list-item",null,[pe[12]||(pe[12]=o("span",{slot:"leading",class:"material-symbols-rounded"},"palette",-1)),Se(" "+p(r(i)("codeTheme"))+" ",1),o("span",j3,p(r(i)("codeThemeSubtitle")),1),o("div",H3,[o("m3e-select",{class:"theme-select","panel-class":"theme-select-panel",onChange:M},[o("m3e-option",{value:"system",selected:e.config.codeTheme==="system"},p(r(i)("followSystemTheme")),9,G3),o("m3e-optgroup",null,[o("span",V3,p(r(i)("themeDark")),1),o("m3e-option",{value:"github-dark",selected:e.config.codeTheme==="github-dark"},"GitHub Dark",8,K3),o("m3e-option",{value:"monokai",selected:e.config.codeTheme==="monokai"},"Monokai",8,Q3),o("m3e-option",{value:"one-dark",selected:e.config.codeTheme==="one-dark"},"One Dark",8,Y3),o("m3e-option",{value:"vs-code",selected:e.config.codeTheme==="vs-code"},"VS Code",8,J3)]),o("m3e-optgroup",null,[o("span",X3,p(r(i)("themeLight")),1),o("m3e-option",{value:"github-light",selected:e.config.codeTheme==="github-light"},"GitHub Light",8,Z3),o("m3e-option",{value:"one-light",selected:e.config.codeTheme==="one-light"},"One Light",8,eP),o("m3e-option",{value:"vs-code-light",selected:e.config.codeTheme==="vs-code-light"},"VS Code Light",8,tP),o("m3e-option",{value:"solarized-light",selected:e.config.codeTheme==="solarized-light"},"Solarized Light",8,nP)])],32)])])])])])):l.value==="application"?(f(),g("div",sP,[o("section",iP,[o("h3",oP,p(r(i)("settingsGroupAppearance")),1),o("m3e-list",aP,[o("m3e-list-item",null,[pe[13]||(pe[13]=o("span",{slot:"leading",class:"material-symbols-rounded"},"contrast",-1)),Se(" "+p(r(i)("themeMode"))+" ",1),o("span",rP,p(r(i)("themeModeSubtitle")),1),o("div",lP,[o("m3e-button-group",cP,[o("m3e-button",{toggle:"",variant:"tonal",shape:"square",size:"small","data-mode":"system",selected:e.config.themeMode==="system",onChange:I},p(r(i)("themeSystem")),41,uP),o("m3e-button",{toggle:"",variant:"tonal",shape:"square",size:"small","data-mode":"light",selected:e.config.themeMode==="light",onChange:I},p(r(i)("themeLight")),41,dP),o("m3e-button",{toggle:"",variant:"tonal",shape:"square",size:"small","data-mode":"dark",selected:e.config.themeMode==="dark",onChange:I},p(r(i)("themeDark")),41,pP)])])]),o("m3e-list-item",null,[pe[14]||(pe[14]=o("span",{slot:"leading",class:"material-symbols-rounded"},"tonality",-1)),Se(" "+p(r(i)("contrastLevel"))+" ",1),o("span",mP,p(r(i)("contrastLevelSubtitle")),1),o("div",fP,[o("m3e-button-group",hP,[o("m3e-button",{toggle:"",variant:"tonal",shape:"square",size:"small","data-contrast":"low",selected:(e.config.contrastLevel||"low")==="low",onChange:T},p(r(i)("contrastLow")),41,gP),o("m3e-button",{toggle:"",variant:"tonal",shape:"square",size:"small","data-contrast":"medium",selected:e.config.contrastLevel==="medium",onChange:T},p(r(i)("contrastMedium")),41,vP),o("m3e-button",{toggle:"",variant:"tonal",shape:"square",size:"small","data-contrast":"high",selected:e.config.contrastLevel==="high",onChange:T},p(r(i)("contrastHigh")),41,yP)])])])])]),r($)?(f(),g("section",bP,[o("h3",_P,p(r(i)("settingsGroupDetachedWindow")),1),o("m3e-list",wP,[o("m3e-list-item",null,[pe[15]||(pe[15]=o("span",{slot:"leading",class:"material-symbols-rounded"},"open_in_new",-1)),Se(" "+p(r(i)("detachedKeepLayout"))+" ",1),o("span",xP,p(r(i)("detachedKeepLayoutSubtitle")),1),o("div",kP,[o("m3e-switch",{checked:!!e.config.detachedKeepLayout,onChange:ge},null,40,TP)])])])])):U("",!0)])):l.value==="runtime"?(f(),g("div",SP,[o("section",EP,[o("h3",IP,p(r(i)("settingsGroupInterpreter")),1),o("m3e-list",PP,[o("m3e-list-item",null,[pe[17]||(pe[17]=o("span",{slot:"leading",class:"material-symbols-rounded"},"terminal",-1)),Se(" "+p(r(i)("interpreter"))+" ",1),o("span",CP,[Se(p(Ye.value||(r($)?r(i)("interpreterSubtitle"):r(i)("interpreterWebOnly")))+" ",1),Ye.value?U("",!0):(f(),g(Ee,{key:0},[Se(" · "+p(r(i)("interpreterCurrent"))+p(S.value),1)],64))]),o("div",$P,[r($)?(f(),g(Ee,{key:0},[o("m3e-select",{class:"theme-select interpreter-select",onChange:W},[o("m3e-option",{value:"auto",selected:!e.config.interpreter||e.config.interpreter==="auto"},p(r(i)("interpreterAuto")),9,qP),o("m3e-option",{value:"pyodide",selected:e.config.interpreter==="pyodide"},p(r(i)("interpreterPyodide")),9,RP),o("m3e-optgroup",null,[o("span",AP,p(r(i)("interpreterLocal")),1),(f(!0),g(Ee,null,Ue(r(it).versions.value,E=>(f(),g("m3e-option",{key:E.id,value:E.id,selected:e.config.interpreter===E.id},[o("span",zP,[o("span",null,p(E.label),1),E.path?(f(),g("span",OP,p(E.path),1)):U("",!0)])],8,LP))),128))])],32),o("m3e-icon-button",{width:"narrow",title:r(i)("interpreterAdd"),onClick:Y},[...pe[16]||(pe[16]=[o("span",{class:"material-symbols-rounded"},"add",-1)])],8,DP)],64)):(f(),g("span",MP,p(r(i)("interpreterWasmFixed")),1))])])])]),o("section",NP,[o("h3",FP,p(r(i)("settingsGroupRuntime")),1),o("m3e-list",WP,[o("m3e-list-item",null,[pe[18]||(pe[18]=o("span",{slot:"leading",class:"material-symbols-rounded"},"play_circle",-1)),Se(" "+p(r(i)("demoMode"))+" ",1),o("span",BP,p(r(i)("demoModeSubtitle")),1),o("div",UP,[o("m3e-switch",{checked:e.config.demoMode,onChange:ie},null,40,jP)])])])])])):l.value==="plugins"?(f(),g("div",HP,[je(HI,{config:e.config},null,8,["config"])])):l.value==="about"?(f(),g("div",GP,[o("section",VP,[o("h3",KP,p(r(i)("settingsGroupAppInfo")),1),o("m3e-list",QP,[o("m3e-list-item",null,[pe[19]||(pe[19]=o("span",{slot:"leading",class:"material-symbols-rounded"},"info",-1)),Se(" "+p(r(i)("aboutApp"))+" ",1),o("span",YP,p(r(i)("aboutAppDesc")),1),o("div",JP," v"+p(B.value),1)])])]),r($)?(f(),g("section",XP,[o("h3",ZP,p(r(i)("settingsGroupUpdate")),1),o("m3e-list",eC,[o("m3e-list-item",null,[pe[20]||(pe[20]=o("span",{slot:"leading",class:"material-symbols-rounded"},"system_update_alt",-1)),Se(" "+p(r(i)("checkUpdate"))+" ",1),o("span",tC,p(ce.value),1),o("div",nC,[o("m3e-button",{variant:fe.value?"filled":"outlined",size:"small",disabled:G.value==="checking"||G.value==="downloading"||G.value==="preparing",onClick:Oe},[o("span",iC,p(fe.value?"system_update_alt":"refresh"),1),Se(" "+p(fe.value?r(i)("updateNow"):r(i)("checkUpdate")),1)],8,sC)])]),o("m3e-list-item",null,[pe[21]||(pe[21]=o("span",{slot:"leading",class:"material-symbols-rounded"},"cloud_download",-1)),Se(" "+p(r(i)("updateSourceLabel"))+" ",1),o("span",oC,p(we.value),1),o("div",aC,[o("m3e-select",{class:"theme-select update-source-select",onChange:Ie},[o("m3e-option",{value:r(ts),selected:ze.value===r(ts)},p(r(i)("updateSourceAuto")),9,rC),(f(!0),g(Ee,null,Ue(q.value,E=>(f(),g("m3e-option",{key:E.id,value:E.id,selected:ze.value===E.id},p(K(E)),9,lC))),128))],32)])]),o("m3e-list-item",null,[pe[22]||(pe[22]=o("span",{slot:"leading",class:"material-symbols-rounded"},"update_disabled",-1)),Se(" "+p(r(i)("disableUpdateCheck"))+" ",1),o("span",cC,p(r(i)("disableUpdateCheckSubtitle")),1),o("div",uC,[o("m3e-switch",{checked:!!e.config.disableUpdateCheck,onChange:re},null,40,dC)])])])])):U("",!0)])):(f(),g("div",pC,[o("section",mC,[o("h3",fC,p(r(i)("settingsGroupDataUsage")),1),o("m3e-list",hC,[o("m3e-expandable-list-item",{class:"data-usage-accordion",open:de.value,onOpening:V,onClosing:Pe},[pe[23]||(pe[23]=o("span",{slot:"leading",class:"material-symbols-rounded"},"storage",-1)),o("span",vC,p(be(Te.value.total)),1),Se(" "+p(r(i)("dataUsageTotal"))+" ",1),o("span",yC,p(r(i)("dataUsageTotalDesc").replace("{count}",String(Te.value.count))),1),o("div",bC,[(f(!0),g(Ee,null,Ue(Te.value.rows,E=>(f(),g("div",{key:E.id,class:"data-usage-row"},[o("div",_C,[o("span",wC,p(E.icon),1),o("span",xC,p(E.label),1),o("span",kC,p(be(E.bytes))+" · "+p(Me(E.percent)),1),E.id==="quiz"?(f(),g("m3e-button",{key:0,variant:"text",size:"small",onClick:pe[0]||(pe[0]=H=>s("open-wrongbook"))},p(r(i)("navWrongBook")),1)):U("",!0)]),o("m3e-linear-progress-indicator",{class:"data-usage-bar",value:E.percent,"aria-hidden":"true"},null,8,TC)]))),128))])],40,gC)])]),o("section",SC,[o("h3",EC,p(r(i)("settingsGroupLocalData")),1),o("m3e-list",IC,[o("m3e-list-item",null,[pe[26]||(pe[26]=o("span",{slot:"leading",class:"material-symbols-rounded"},"ios_share",-1)),Se(" "+p(r(i)("exportStudyTitle"))+" ",1),o("span",PC,p(r(i)("exportStudyDesc")),1),o("div",CC,[o("m3e-button",{variant:"outlined",size:"small",disabled:oe.value,onClick:pe[1]||(pe[1]=E=>st("markdown"))},[pe[24]||(pe[24]=o("span",{slot:"icon",class:"material-symbols-rounded"},"description",-1)),Se(" "+p(r(i)("exportStudyMarkdown")),1)],8,$C),o("m3e-button",{variant:"outlined",size:"small",disabled:oe.value,onClick:pe[2]||(pe[2]=E=>st("json"))},[pe[25]||(pe[25]=o("span",{slot:"icon",class:"material-symbols-rounded"},"data_object",-1)),Se(" "+p(r(i)("exportStudyJson")),1)],8,qC)])]),o("m3e-list-item",null,[pe[28]||(pe[28]=o("span",{slot:"leading",class:"material-symbols-rounded"},"delete_forever",-1)),Se(" "+p(r(i)("clearData"))+" ",1),o("span",RC,p(r(i)("clearDataSubtitle")),1),o("div",AC,[o("m3e-button",{variant:"outlined",size:"small",onClick:pe[3]||(pe[3]=E=>bt.value=!0)},[pe[27]||(pe[27]=o("span",{slot:"icon",class:"material-symbols-rounded"},"delete",-1)),Se(" "+p(r(i)("clearData")),1)])])])])])]))])])]),je(gn,{open:bt.value,onCancel:pe[5]||(pe[5]=E=>bt.value=!1),onClosed:pe[6]||(pe[6]=E=>bt.value=!1)},{header:Xe(()=>[o("span",LC,[pe[29]||(pe[29]=o("span",{class:"material-symbols-rounded settings-dialog-icon is-danger"},"delete_forever",-1)),o("span",zC,p(r(i)("clearDataConfirmTitle")),1)])]),actions:Xe(()=>[o("div",DC,[o("m3e-button",{variant:"text",size:"small",onClick:pe[4]||(pe[4]=E=>bt.value=!1)},p(r(i)("cancel")),1),o("m3e-button",{class:"settings-danger-btn",variant:"filled",size:"small",onClick:rt},p(r(i)("clearDataConfirm")),1)])]),default:Xe(()=>[o("p",OC,p(r(i)("clearDataConfirmMsg")),1)]),_:1},8,["open"]),je(gn,{class:"update-dialog",open:N.value,"aria-label":r(i)("checkUpdate"),onCancel:R,onClosed:R},{actions:Xe(()=>[o("div",XC,[G.value==="downloading"?(f(),g("m3e-button",{key:0,variant:"text",size:"small",onClick:D},p(r(i)("updateCancelDownload")),1)):G.value==="preparing"?(f(),g("m3e-button",ZC,p(r(i)("updatePreparing")),1)):fe.value?(f(),g(Ee,{key:2},[o("m3e-button",{variant:"text",size:"small",onClick:R},p(r(i)("updateLater")),1),o("m3e-button",{variant:"filled",size:"small",onClick:x},p(r(i)("updateNow")),1)],64)):(f(),g("m3e-button",{key:3,variant:"filled",size:"small",onClick:R},p(r(i)("updateConfirm")),1))])]),default:Xe(()=>[o("div",MC,[o("div",NC,[o("h2",FC,p(r(i)("checkUpdate")),1),o("p",WC,p(he.value),1),o("div",BC,[G.value==="downloading"?(f(),g("div",UC,[o("span",jC,p(ce.value),1),ke.value!==null?(f(),g("m3e-linear-progress-indicator",{key:0,class:"update-progress-bar",value:ke.value},null,8,HC)):(f(),g("m3e-linear-progress-indicator",GC))])):U("",!0),o("m3e-list",VC,[o("m3e-list-action",{onClick:Je},[pe[30]||(pe[30]=o("span",{slot:"leading",class:"material-symbols-rounded"},"code",-1)),Se(" "+p(r(i)("updateRepoLabel"))+" ",1),o("span",KC,p(Re.value),1),pe[31]||(pe[31]=o("span",{slot:"trailing",class:"material-symbols-rounded"},"open_in_new",-1))])])])]),o("div",QC,[o("div",YC,p(r(i)("updateReleaseNotes")),1),et.value?(f(),g("pre",JC,p(et.value),1)):(f(),at(yn,{key:1,icon:"notes",text:r(i)("updateNoNotes")},null,8,["text"]))])])]),_:1},8,["open","aria-label"])]))}}),t$=pt(e$,[["__scopeId","data-v-26f1a4ba"]]),n$={class:"plugin-panel-container"},s$=["innerHTML"],i$=mt({__name:"PluginPanel",props:{pluginId:{},panelId:{},title:{},icon:{}},setup(e){const t=e,{t:n}=It(),s=L(()=>mg(t.pluginId,t.panelId)||"");return(i,a)=>(f(),g("m3e-content-pane",n$,[je(ql,{title:e.title,subtitle:r(n)("pluginPanelSubtitle")},null,8,["title","subtitle"]),o("div",{class:"plugin-panel-content",innerHTML:s.value},null,8,s$)]))}}),o$=pt(i$,[["__scopeId","data-v-b294b8a2"]]),a$={class:"status-left"},r$=["title"],l$={class:"status-text"},c$=["title","aria-expanded"],u$=["value"],d$={key:1,class:"status-spinner"},p$={key:2,class:"material-symbols-rounded status-icon"},m$={class:"status-text"},f$=["title"],h$={class:"status-text"},g$=["title"],v$={class:"status-text"},y$=["title","onClick"],b$={key:0,class:"material-symbols-rounded status-icon"},_$={key:1,class:"status-text"},w$={class:"status-right"},x$=["title"],k$=["title","onClick"],T$={key:0,class:"material-symbols-rounded status-icon"},S$={key:1,class:"status-text"},E$=["title"],I$={class:"status-text status-engine"},P$=["title"],C$={class:"status-text"},$$=["title","aria-expanded"],q$={class:"status-icon-wrap"},R$={key:0,class:"status-badge"},A$=["aria-label"],L$={class:"status-panel-header"},z$={class:"status-panel-title"},O$={class:"status-panel-body"},D$={class:"task-main"},M$={class:"task-line"},N$={class:"task-label"},F$={class:"task-status"},W$=["value"],B$=["aria-label"],U$={class:"status-panel-header"},j$={class:"status-panel-title"},H$=["disabled","title","aria-label"],G$={class:"status-panel-body"},V$=["disabled","title","onClick"],K$={class:"notify-content"},Q$={class:"notify-text"},Y$={class:"notify-time"},J$={key:0,class:"notify-action"},X$={class:"status-toast-text"},Z$=mt({__name:"StatusBar",props:{engineLabel:{},hasUpdate:{type:Boolean},cursorLine:{},cursorCol:{},showCursor:{type:Boolean},pluginItems:{}},emits:["open-interpreter","navigate-to-update","open-command-palette","plugin-item-click"],setup(e,{emit:t}){const n=e,s=t,{t:i,tf:a}=It(),c=C(null),l=C(null),u=L(()=>os.value.filter(Te=>Te.status==="running")),v=L(()=>u.value[0]??null),b=L(()=>{var de;const Te=(de=v.value)==null?void 0:de.progress;return typeof Te=="number"?Te:null}),I=L(()=>(n.pluginItems||[]).filter(Te=>Te.alignment==="left")),T=L(()=>(n.pluginItems||[]).filter(Te=>Te.alignment!=="left")),y=L(()=>a("diagnosticsErrorsHint",{count:Os.value.errors})),M=L(()=>a("diagnosticsWarningsHint",{count:Os.value.warnings})),j=L(()=>{const Te=v.value;if(!Te)return i("statusIdle");const de=typeof Te.progress=="number"?` ${Te.progress}%`:"",V=u.value.length>1?` +${u.value.length-1}`:"";return`${Te.label}${de}${V}`}),te=L(()=>i("cursorPositionText").replace("{line}",String(n.cursorLine)).replace("{col}",String(n.cursorCol))),S=Te=>Te.status==="running"?i("backendTaskRunning"):Te.status==="done"?i("backendTaskDone"):i("backendTaskFailed"),W=Te=>{if(l.value===Te){l.value=null;return}l.value=Te,Te==="notifications"&&lc()},P=()=>{l.value=null};Fe(ri,()=>{l.value==="notifications"&&lc()});const ne=Te=>{Te.action&&(uc(Te),P())},ie=Te=>{uc(Te),rc()},re=Te=>new Date(Te).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"}),ge=Te=>{var de;l.value&&((de=c.value)!=null&&de.contains(Te.target)||P())},qe=Te=>{Te.key==="Escape"&&P()};let Le=null;return Kt(()=>{document.addEventListener("mousedown",ge,!0),document.addEventListener("keydown",qe),Le=setInterval(()=>qf(12e3),4e3)}),Ht(()=>{document.removeEventListener("mousedown",ge,!0),document.removeEventListener("keydown",qe),Le!==null&&clearInterval(Le)}),(Te,de)=>(f(),g("footer",{ref_key:"rootEl",ref:c,class:"status-bar"},[o("div",a$,[o("button",{class:"status-item status-command",title:r(i)("commandPaletteTitle"),onClick:de[0]||(de[0]=V=>s("open-command-palette"))},[de[10]||(de[10]=o("span",{class:"material-symbols-rounded status-icon"},"keyboard_command_key",-1)),o("span",l$,p(r(i)("commandPaletteTitle")),1)],8,r$),o("button",{class:Be(["status-item status-task",{"is-active":l.value==="tasks"}]),title:u.value.length>0?j.value:r(i)("backendTasksTitle"),"aria-expanded":l.value==="tasks",onClick:de[1]||(de[1]=V=>W("tasks"))},[b.value!==null?(f(),g("m3e-circular-progress-indicator",{key:0,class:"status-ring",value:b.value},null,8,u$)):u.value.length>0?(f(),g("m3e-loading-indicator",d$)):(f(),g("span",p$,"sync")),o("span",m$,p(j.value),1)],10,c$),o("button",{class:Be(["status-item status-problems status-problems-errors",{"is-zero":r(Os).errors===0}]),title:y.value,onClick:de[2]||(de[2]=V=>r(pc)())},[de[11]||(de[11]=o("span",{class:"material-symbols-rounded status-icon"},"error",-1)),o("span",h$,p(r(Os).errors),1)],10,f$),o("button",{class:Be(["status-item status-problems status-problems-warnings",{"is-zero":r(Os).warnings===0}]),title:M.value,onClick:de[3]||(de[3]=V=>r(pc)())},[de[12]||(de[12]=o("span",{class:"material-symbols-rounded status-icon"},"warning",-1)),o("span",v$,p(r(Os).warnings),1)],10,g$),(f(!0),g(Ee,null,Ue(I.value,V=>(f(),g("button",{key:V.id,class:"status-item",title:V.tooltip||V.text,onClick:Pe=>s("plugin-item-click",V.id)},[V.icon?(f(),g("span",b$,p(V.icon),1)):U("",!0),V.text?(f(),g("span",_$,p(V.text),1)):U("",!0)],8,y$))),128))]),o("div",w$,[e.showCursor?(f(),g("span",{key:0,class:"status-item status-cursor",title:te.value},p(te.value),9,x$)):U("",!0),(f(!0),g(Ee,null,Ue(T.value,V=>(f(),g("button",{key:V.id,class:"status-item",title:V.tooltip||V.text,onClick:Pe=>s("plugin-item-click",V.id)},[V.icon?(f(),g("span",T$,p(V.icon),1)):U("",!0),V.text?(f(),g("span",S$,p(V.text),1)):U("",!0)],8,k$))),128)),o("button",{class:"status-item",title:r(i)("interpreterSubtitle"),onClick:de[4]||(de[4]=V=>s("open-interpreter"))},[de[13]||(de[13]=o("span",{class:"material-symbols-rounded status-icon"},"terminal",-1)),o("span",I$,p(e.engineLabel||r(i)("engineLabelDefault")),1),de[14]||(de[14]=o("span",{class:"material-symbols-rounded status-caret"},"keyboard_arrow_up",-1))],8,E$),e.hasUpdate?(f(),g("button",{key:1,class:"status-item is-update",title:r(i)("updateAvailableShort"),onClick:de[5]||(de[5]=V=>s("navigate-to-update"))},[de[15]||(de[15]=o("span",{class:"material-symbols-rounded status-icon"},"install_desktop",-1)),o("span",C$,p(r(i)("updateAvailableShort")),1)],8,P$)):U("",!0),o("button",{class:Be(["status-item status-bell",{"is-active":l.value==="notifications"}]),title:r(i)("notificationSectionTitle"),"aria-expanded":l.value==="notifications",onClick:de[6]||(de[6]=V=>W("notifications"))},[o("span",q$,[de[16]||(de[16]=o("span",{class:"material-symbols-rounded status-icon"},"notifications",-1)),r(ri)>0?(f(),g("m3e-badge",R$,p(r(ri)>99?"99+":r(ri)),1)):U("",!0)])],10,$$)]),je(ss,{name:"panel-pop"},{default:Xe(()=>[l.value==="tasks"?(f(),g("section",{key:0,class:"status-panel status-panel-left",role:"region","aria-label":r(i)("backendTasksTitle")},[o("m3e-list-item",L$,[de[17]||(de[17]=o("span",{slot:"leading",class:"material-symbols-rounded"},"sync",-1)),o("span",z$,p(r(i)("backendTasksTitle")),1)]),de[18]||(de[18]=o("m3e-divider",null,null,-1)),o("div",O$,[r(os).length===0?(f(),at(yn,{key:0,icon:"task_alt",text:r(i)("backendTasksEmpty")},null,8,["text"])):U("",!0),(f(!0),g(Ee,null,Ue(r(os),V=>(f(),g("div",{key:`task-${V.id}`,class:"task-row"},[o("span",{class:Be(["task-dot",`is-${V.status}`])},null,2),o("div",D$,[o("div",M$,[o("span",N$,p(V.label),1),o("span",F$,p(V.status==="running"&&typeof V.progress=="number"?`${V.progress}%`:S(V)),1)]),V.status==="running"&&typeof V.progress=="number"?(f(),g("m3e-linear-progress-indicator",{key:0,class:"task-progress",value:V.progress},null,8,W$)):U("",!0)])]))),128))])],8,A$)):U("",!0)]),_:1}),je(ss,{name:"panel-pop"},{default:Xe(()=>[l.value==="notifications"?(f(),g("section",{key:0,class:"status-panel status-panel-right",role:"region","aria-label":r(i)("notificationSectionTitle")},[o("m3e-list-item",U$,[de[20]||(de[20]=o("span",{slot:"leading",class:"material-symbols-rounded"},"notifications",-1)),o("span",j$,p(r(i)("notificationSectionTitle")),1),o("button",{slot:"trailing",class:"panel-clear-btn",disabled:r(bs).length===0,title:r(i)("clearNotifications"),"aria-label":r(i)("clearNotifications"),onClick:de[7]||(de[7]=(...V)=>r(cc)&&r(cc)(...V))},[...de[19]||(de[19]=[o("span",{class:"material-symbols-rounded"},"delete_sweep",-1)])],8,H$)]),de[22]||(de[22]=o("m3e-divider",null,null,-1)),o("div",G$,[r(bs).length===0?(f(),at(yn,{key:0,icon:"notifications_off",text:r(i)("notificationsEmpty")},null,8,["text"])):U("",!0),(f(!0),g(Ee,null,Ue(r(bs).slice(0,20),V=>(f(),g("button",{key:`notif-${V.id}`,class:Be(["notify-row",{"has-action":V.action}]),disabled:!V.action,title:V.message,onClick:Pe=>ne(V)},[de[21]||(de[21]=o("span",{class:"material-symbols-rounded notify-icon"},"notifications",-1)),o("span",K$,[o("span",Q$,p(V.message),1),o("span",Y$,p(re(V.timestamp)),1)]),V.action?(f(),g("span",J$,p(V.action),1)):U("",!0)],10,V$))),128))])],8,B$)):U("",!0)]),_:1}),je(ss,{name:"toast-fade"},{default:Xe(()=>[r(vs)?(f(),g("div",{key:0,class:"status-toast",role:"status",onClick:de[9]||(de[9]=V=>r(rc)())},[o("span",X$,p(r(vs).message),1),r(vs).action?(f(),g("button",{key:0,class:"status-toast-action",onClick:de[8]||(de[8]=lt(V=>ie(r(vs)),["stop"]))},p(r(vs).action),1)):U("",!0)])):U("",!0)]),_:1})],512))}}),eq=pt(Z$,[["__scopeId","data-v-473d6abb"]]),tq=["open","inert"],nq={slot:"header",class:"palette-title"},sq={class:"palette-body"},iq={class:"palette-search"},oq=["placeholder"],aq={class:"palette-list-inner"},rq=["data-palette-index","onMouseenter","onClick"],lq={slot:"leading",class:"material-symbols-rounded palette-item-icon"},cq={class:"palette-item-title"},uq={slot:"supporting-text",class:"palette-item-sub"},dq={slot:"trailing",class:"palette-item-trailing"},pq={variant:"outlined",class:"palette-item-group"},mq={key:0,variant:"outlined",class:"palette-item-key"},fq={class:"palette-footer"},hq=mt({__name:"CommandPalette",props:{open:{type:Boolean},commands:{}},emits:["close"],setup(e,{emit:t}){const n=e,s=t,{t:i}=It(),a=C(""),c=C(0),l=C(null),u=C(null),v=C(null),b=L(()=>{const S=a.value.trim().toLowerCase();return S?n.commands.filter(P=>P.title.toLowerCase().includes(S)||P.group.toLowerCase().includes(S)||(P.subtitle||"").toLowerCase().includes(S)):n.commands}),I=()=>{const S=v.value,W=[];return l.value&&W.push(l.value),S&&S.querySelectorAll("m3e-list-item-button, m3e-button, button").forEach(P=>{const ne=P.getBoundingClientRect();ne.width>0&&ne.height>0&&W.push(P)}),W},T=S=>{if(S.key==="Escape"){S.preventDefault(),S.stopPropagation(),s("close");return}if(S.key!=="Tab")return;const W=I();if(W.length===0)return;const P=W.indexOf(document.activeElement);let ne;P===-1?ne=S.shiftKey?W.length-1:0:ne=(P+(S.shiftKey?-1:1)+W.length)%W.length,S.preventDefault(),W[ne].focus({preventScroll:!0})};Fe(()=>n.open,async S=>{if(!S){window.removeEventListener("keydown",T,!0);return}window.addEventListener("keydown",T,!0),a.value="",c.value=0,await ot(),requestAnimationFrame(()=>requestAnimationFrame(()=>{var W;return(W=l.value)==null?void 0:W.focus()}))}),Ht(()=>{window.removeEventListener("keydown",T,!0)}),Fe(b,()=>{c.value>=b.value.length&&(c.value=Math.max(0,b.value.length-1))});const y=()=>{ot(()=>{var W;const S=(W=u.value)==null?void 0:W.querySelector(`[data-palette-index="${c.value}"]`);S==null||S.scrollIntoView({block:"nearest"})})},M=S=>{b.value.length!==0&&(c.value=(c.value+S+b.value.length)%b.value.length,y())},j=S=>{S&&(s("close"),S.run())},te=S=>{S.key==="ArrowDown"?(S.preventDefault(),M(1)):S.key==="ArrowUp"?(S.preventDefault(),M(-1)):S.key==="Enter"?(S.preventDefault(),j(b.value[c.value])):S.key==="Escape"&&(S.preventDefault(),s("close"))};return(S,W)=>(f(),at(Ws,{to:"body"},[je(ss,{name:"palette-scrim"},{default:Xe(()=>[e.open?(f(),g("div",{key:0,class:"palette-scrim","aria-hidden":"true",onClick:W[0]||(W[0]=P=>s("close"))})):U("",!0)]),_:1}),o("m3e-bottom-sheet",{ref_key:"sheetRef",ref:v,class:"palette-sheet",open:e.open,inert:!e.open,hideable:"",detents:"fit full",detent:"0",onClosed:W[2]||(W[2]=P=>s("close"))},[o("span",nq,p(r(i)("commandPaletteTitle")),1),o("div",sq,[o("div",iq,[W[3]||(W[3]=o("span",{class:"material-symbols-rounded palette-search-icon"},"search",-1)),Rt(o("input",{ref_key:"inputRef",ref:l,"onUpdate:modelValue":W[1]||(W[1]=P=>a.value=P),class:"palette-input",placeholder:r(i)("commandPalettePlaceholder"),onKeydown:te},null,40,oq),[[bn,a.value]]),W[4]||(W[4]=o("kbd",{class:"palette-kbd"},"Esc",-1))]),o("div",{ref_key:"listRef",ref:u,class:"palette-list"},[o("m3e-list",aq,[(f(!0),g(Ee,null,Ue(b.value,(P,ne)=>(f(),g("m3e-list-item-button",{key:P.id,class:Be(["palette-item",{"is-selected":ne===c.value}]),"data-palette-index":ne,onMouseenter:ie=>c.value=ne,onClick:ie=>j(P)},[o("span",lq,p(P.icon||"chevron_right"),1),o("span",cq,p(P.title),1),o("span",uq,p(P.subtitle||P.group),1),o("span",dq,[o("m3e-chip",pq,p(P.group),1),P.keybinding?(f(),g("m3e-chip",mq,p(P.keybinding),1)):U("",!0)])],42,rq))),128))]),b.value.length===0?(f(),at(yn,{key:0,icon:"search_off",text:r(i)("commandPaletteEmpty")},null,8,["text"])):U("",!0)],512),o("footer",fq,[o("span",null,[W[5]||(W[5]=o("kbd",{class:"palette-kbd"},"↑",-1)),W[6]||(W[6]=o("kbd",{class:"palette-kbd"},"↓",-1)),Se(" "+p(r(i)("commandPaletteNavigate")),1)]),o("span",null,[W[7]||(W[7]=o("kbd",{class:"palette-kbd"},"Enter",-1)),Se(" "+p(r(i)("commandPaletteRun")),1)])])])],40,tq)]))}}),gq=pt(hq,[["__scopeId","data-v-03745a64"]]);function vq(e,t){const n=t.toLowerCase().split("+").map(c=>c.trim()).filter(Boolean);if(n.length===0)return!1;const s=n[n.length-1],i=new Set(n.slice(0,-1).map(c=>c==="control"?"ctrl":c==="cmd"||c==="command"?"meta":c));if(e.ctrlKey!==i.has("ctrl")||e.altKey!==i.has("alt")||e.shiftKey!==i.has("shift")||e.metaKey!==i.has("meta"))return!1;const a=e.key.toLowerCase();return s==="space"?e.code==="Space":s==="escape"||s==="esc"?a==="escape":s==="enter"||s==="return"?a==="enter":s==="tab"?a==="tab":(s.startsWith("f")&&/^f\d{1,2}$/.test(s),a===s)}const yq={key:0,class:"m3-loading-modal-overlay",role:"dialog","aria-modal":"true"},bq={class:"m3-loading-content"},_q={key:0,class:"m3-loading-status"},wq=mt({__name:"loadingModal",props:{show:{type:Boolean},status:{}},setup(e){return(t,n)=>(f(),at(ss,{name:"fade"},{default:Xe(()=>[e.show?(f(),g("div",yq,[o("div",bq,[n[0]||(n[0]=o("m3e-loading-indicator",{variant:"contained"},null,-1)),e.status?(f(),g("p",_q,p(e.status),1)):U("",!0)])])):U("",!0)]),_:1}))}}),xq=pt(wq,[["__scopeId","data-v-33514a86"]]);async function qu(){if(me.available())try{await me.windowMinimize();return}catch(e){console.error("Tauri minimize error:",e)}console.log("Window minimize triggered (Web fallback)")}async function kq(){if(me.available())try{await me.windowToggleMaximize();return}catch(e){console.error("Tauri maximize error:",e)}document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.documentElement.requestFullscreen().catch(()=>{})}async function dp(){if(typeof document<"u"&&document.fullscreenElement)return!0;if(!me.available())return!1;try{return await me.windowIsMaximized()}catch(e){return console.error("Tauri isMaximized error:",e),!1}}async function Tq(e){const t=()=>{dp().then(e)};if(me.available())try{return await me.onWindowResized(t)}catch(s){console.error("Tauri window resize listener error:",s)}const n=()=>t();return window.addEventListener("resize",n),document.addEventListener("fullscreenchange",n),()=>{window.removeEventListener("resize",n),document.removeEventListener("fullscreenchange",n)}}async function Ru(){if(me.available())try{await me.windowClose();return}catch(e){console.error("Tauri close error:",e)}console.log("Window close triggered (Web fallback)")}const Sq=["disabled"],Eq={class:"ctx-item"},Iq={for:"tabSplitMenu"},Pq={key:2},Cq=["onClick"],$q={slot:"icon",class:"material-symbols-rounded"},qq={id:"tabSplitMenu",class:"context-menu context-submenu"},Rq=mt({__name:"ContextMenu",props:{visible:{type:Boolean},x:{},y:{},type:{},targetItem:{},tabTarget:{},tabGroupId:{},formatDisabled:{type:Boolean},pluginItems:{},webMode:{type:Boolean}},emits:["close","copy","cut","paste","find","replace","format","command-palette","new-file","new-folder","rename","reveal-in-explorer","delete","run","tab-save","tab-close","tab-detach","tab-split","group-detach","group-split","group-close","plugin-action"],setup(e,{emit:t}){const n=e,s=t,{t:i}=It(),a=C(null),c=C(null),l=C({left:0,top:0}),u=async()=>{l.value={left:n.x,top:n.y},await ot();const T=a.value;T!=null&&T.show&&c.value&&await T.show(c.value)};Fe(()=>n.visible,T=>{T&&u()},{immediate:!0});const v=T=>{T.newState==="closed"&&s("close")},b=T=>{T==="copy"?s("copy"):T==="cut"?s("cut"):T==="paste"?s("paste"):T==="find"?s("find"):T==="replace"?s("replace"):T==="format"?s("format"):T==="command-palette"?s("command-palette"):T==="new-file"?s("new-file"):T==="new-folder"?s("new-folder"):T==="tab-save"?s("tab-save"):T==="tab-close"?s("tab-close"):T==="tab-detach"?s("tab-detach"):T==="tab-split-horizontal"?s("tab-split","horizontal"):T==="tab-split-vertical"?s("tab-split","vertical"):T==="group-detach"?s("group-detach"):T==="group-split-horizontal"?s("group-split","horizontal"):T==="group-split-vertical"?s("group-split","vertical"):T==="group-close"?s("group-close"):T==="rename"&&n.targetItem?s("rename",n.targetItem):T==="reveal-in-explorer"&&n.targetItem?s("reveal-in-explorer",n.targetItem):T==="delete"&&n.targetItem?s("delete",n.targetItem):T==="run"&&n.targetItem&&s("run",n.targetItem),s("close")},I=T=>{s("plugin-action",T),s("close")};return(T,y)=>(f(),at(Ws,{to:"body"},[e.visible?(f(),g("div",{key:0,ref_key:"anchorRef",ref:c,class:"context-menu-anchor",style:$t({left:l.value.left+"px",top:l.value.top+"px"})},null,4)):U("",!0),o("m3e-menu",{ref_key:"menuRef",ref:a,class:"context-menu","position-x":"after","position-y":"below",onToggle:v},[e.type==="terminal"?(f(),g("m3e-menu-item",{key:0,class:"ctx-item",onClick:y[0]||(y[0]=M=>b("copy"))},[y[28]||(y[28]=o("span",{slot:"icon",class:"material-symbols-rounded"},"content_copy",-1)),o("span",null,p(r(i)("copyTerminalInfo")),1)])):e.type==="tutorial"?(f(),g("m3e-menu-item",{key:1,class:"ctx-item",onClick:y[1]||(y[1]=M=>b("copy"))},[y[29]||(y[29]=o("span",{slot:"icon",class:"material-symbols-rounded"},"content_copy",-1)),o("span",null,p(r(i)("copy")),1)])):e.type==="editor"?(f(),g(Ee,{key:2},[o("m3e-menu-item",{class:"ctx-item",disabled:e.formatDisabled,onClick:y[2]||(y[2]=M=>b("format"))},[y[30]||(y[30]=o("span",{slot:"icon",class:"material-symbols-rounded"},"bolt_boost",-1)),o("span",null,p(r(i)("formatDoc")),1)],8,Sq),y[37]||(y[37]=o("m3e-divider",null,null,-1)),o("m3e-menu-item",{class:"ctx-item",onClick:y[3]||(y[3]=M=>b("cut"))},[y[31]||(y[31]=o("span",{slot:"icon",class:"material-symbols-rounded"},"content_cut",-1)),o("span",null,p(r(i)("cut")),1)]),o("m3e-menu-item",{class:"ctx-item",onClick:y[4]||(y[4]=M=>b("copy"))},[y[32]||(y[32]=o("span",{slot:"icon",class:"material-symbols-rounded"},"content_copy",-1)),o("span",null,p(r(i)("copy")),1)]),o("m3e-menu-item",{class:"ctx-item",onClick:y[5]||(y[5]=M=>b("paste"))},[y[33]||(y[33]=o("span",{slot:"icon",class:"material-symbols-rounded"},"content_paste",-1)),o("span",null,p(r(i)("paste")),1)]),y[38]||(y[38]=o("m3e-divider",null,null,-1)),o("m3e-menu-item",{class:"ctx-item",onClick:y[6]||(y[6]=M=>b("find"))},[y[34]||(y[34]=o("span",{slot:"icon",class:"material-symbols-rounded"},"search",-1)),o("span",null,p(r(i)("find")),1)]),o("m3e-menu-item",{class:"ctx-item",onClick:y[7]||(y[7]=M=>b("replace"))},[y[35]||(y[35]=o("span",{slot:"icon",class:"material-symbols-rounded"},"find_replace",-1)),o("span",null,p(r(i)("replace")),1)]),y[39]||(y[39]=o("m3e-divider",null,null,-1)),o("m3e-menu-item",{class:"ctx-item",onClick:y[8]||(y[8]=M=>b("command-palette"))},[y[36]||(y[36]=o("span",{slot:"icon",class:"material-symbols-rounded"},"keyboard_command_key",-1)),o("span",null,p(r(i)("commandPaletteTitle")),1)])],64)):e.type==="tabbar"&&e.tabGroupId?(f(),g(Ee,{key:3},[e.webMode?U("",!0):(f(),g(Ee,{key:0},[o("m3e-menu-item",{class:"ctx-item",onClick:y[9]||(y[9]=M=>b("group-detach"))},[y[40]||(y[40]=o("span",{slot:"icon",class:"material-symbols-rounded"},"open_in_new",-1)),o("span",null,p(r(i)("detachGroup")),1)]),y[41]||(y[41]=o("m3e-divider",null,null,-1))],64)),o("m3e-menu-item",{class:"ctx-item",onClick:y[10]||(y[10]=M=>b("group-split-horizontal"))},[y[42]||(y[42]=o("span",{slot:"icon",class:"material-symbols-rounded"},"splitscreen_right",-1)),o("span",null,p(r(i)("splitEditorRight")),1)]),o("m3e-menu-item",{class:"ctx-item",onClick:y[11]||(y[11]=M=>b("group-split-vertical"))},[y[43]||(y[43]=o("span",{slot:"icon",class:"material-symbols-rounded"},"splitscreen_bottom",-1)),o("span",null,p(r(i)("splitEditorDown")),1)]),y[45]||(y[45]=o("m3e-divider",null,null,-1)),o("m3e-menu-item",{class:"ctx-item",onClick:y[12]||(y[12]=M=>b("group-close"))},[y[44]||(y[44]=o("span",{slot:"icon",class:"material-symbols-rounded"},"close",-1)),o("span",null,p(r(i)("closeEditorGroup")),1)])],64)):e.type==="tab"&&e.tabTarget?(f(),g(Ee,{key:4},[e.tabTarget.isDirty?(f(),g("m3e-menu-item",{key:0,class:"ctx-item",onClick:y[13]||(y[13]=M=>b("tab-save"))},[y[46]||(y[46]=o("span",{slot:"icon",class:"material-symbols-rounded"},"save",-1)),o("span",null,p(r(i)("save")),1)])):U("",!0),o("m3e-menu-item",{class:"ctx-item",onClick:y[14]||(y[14]=M=>b("tab-close"))},[y[47]||(y[47]=o("span",{slot:"icon",class:"material-symbols-rounded"},"close",-1)),o("span",null,p(r(i)("close")),1)]),y[55]||(y[55]=o("m3e-divider",null,null,-1)),o("m3e-menu-item",Eq,[y[48]||(y[48]=o("span",{slot:"icon",class:"material-symbols-rounded"},"splitscreen_right",-1)),o("m3e-menu-trigger",Iq,p(r(i)("split")),1)]),e.webMode?U("",!0):(f(),g("m3e-menu-item",{key:1,class:"ctx-item",onClick:y[15]||(y[15]=M=>b("tab-detach"))},[y[49]||(y[49]=o("span",{slot:"icon",class:"material-symbols-rounded"},"open_in_new",-1)),o("span",null,p(r(i)("detachGroup")),1)])),e.webMode?U("",!0):(f(),g("m3e-divider",Pq)),e.webMode?U("",!0):(f(),g("m3e-menu-item",{key:3,class:"ctx-item",onClick:y[16]||(y[16]=M=>b("reveal-in-explorer"))},[y[50]||(y[50]=o("span",{slot:"icon",class:"material-symbols-rounded"},"folder_open",-1)),o("span",null,p(r(i)("openInExplorer")),1)])),o("m3e-menu-item",{class:"ctx-item",onClick:y[17]||(y[17]=M=>b("rename"))},[y[51]||(y[51]=o("span",{slot:"icon",class:"material-symbols-rounded"},"edit",-1)),o("span",null,p(r(i)("rename")),1)]),o("m3e-menu-item",{class:"ctx-item delete-item",onClick:y[18]||(y[18]=M=>b("delete"))},[y[52]||(y[52]=o("span",{slot:"icon",class:"material-symbols-rounded"},"delete",-1)),o("span",null,p(r(i)("delete")),1)]),e.tabTarget.isPython?(f(),g(Ee,{key:4},[y[54]||(y[54]=o("m3e-divider",null,null,-1)),o("m3e-menu-item",{class:"ctx-item run-item",onClick:y[19]||(y[19]=M=>b("run"))},[y[53]||(y[53]=o("span",{slot:"icon",class:"material-symbols-rounded"},"play_arrow",-1)),o("span",null,p(r(i)("run")),1)])],64)):U("",!0)],64)):e.type==="filetree"?(f(),g(Ee,{key:5},[e.targetItem?(f(),g(Ee,{key:0},[!e.targetItem.isFolder&&e.targetItem.name.endsWith(".py")?(f(),g("m3e-menu-item",{key:0,class:"ctx-item run-item",onClick:y[20]||(y[20]=M=>b("run"))},[y[56]||(y[56]=o("span",{slot:"icon",class:"material-symbols-rounded"},"play_arrow",-1)),o("span",null,p(r(i)("run")),1)])):U("",!0),o("m3e-menu-item",{class:"ctx-item",onClick:y[21]||(y[21]=M=>b("rename"))},[y[57]||(y[57]=o("span",{slot:"icon",class:"material-symbols-rounded"},"edit",-1)),o("span",null,p(r(i)("rename")),1)]),e.webMode?U("",!0):(f(),g("m3e-menu-item",{key:1,class:"ctx-item",onClick:y[22]||(y[22]=M=>b("reveal-in-explorer"))},[y[58]||(y[58]=o("span",{slot:"icon",class:"material-symbols-rounded"},"folder_open",-1)),o("span",null,p(r(i)("openInExplorer")),1)])),o("m3e-menu-item",{class:"ctx-item delete-item",onClick:y[23]||(y[23]=M=>b("delete"))},[y[59]||(y[59]=o("span",{slot:"icon",class:"material-symbols-rounded"},"delete",-1)),o("span",null,p(r(i)("delete")),1)]),y[60]||(y[60]=o("m3e-divider",null,null,-1))],64)):U("",!0),o("m3e-menu-item",{class:"ctx-item",onClick:y[24]||(y[24]=M=>b("new-file"))},[y[61]||(y[61]=o("span",{slot:"icon",class:"material-symbols-rounded"},"note_add",-1)),o("span",null,p(r(i)("newFile")),1)]),o("m3e-menu-item",{class:"ctx-item",onClick:y[25]||(y[25]=M=>b("new-folder"))},[y[62]||(y[62]=o("span",{slot:"icon",class:"material-symbols-rounded"},"create_new_folder",-1)),o("span",null,p(r(i)("newFolder")),1)])],64)):U("",!0),e.pluginItems&&e.pluginItems.length>0?(f(),g(Ee,{key:6},[y[63]||(y[63]=o("m3e-divider",null,null,-1)),(f(!0),g(Ee,null,Ue(e.pluginItems,M=>(f(),g("m3e-menu-item",{key:M.id,class:"ctx-item",onClick:j=>I(M.id)},[o("span",$q,p(M.icon||"extension"),1),o("span",null,p(M.title),1)],8,Cq))),128))],64)):U("",!0)],544),o("m3e-menu",qq,[o("m3e-menu-item",{class:"ctx-item",onClick:y[26]||(y[26]=M=>b("tab-split-horizontal"))},[y[64]||(y[64]=o("span",{slot:"icon",class:"material-symbols-rounded"},"splitscreen_right",-1)),o("span",null,p(r(i)("splitEditorRight")),1)]),o("m3e-menu-item",{class:"ctx-item",onClick:y[27]||(y[27]=M=>b("tab-split-vertical"))},[y[65]||(y[65]=o("span",{slot:"icon",class:"material-symbols-rounded"},"splitscreen_bottom",-1)),o("span",null,p(r(i)("splitEditorDown")),1)])])]))}}),Aq=pt(Rq,[["__scopeId","data-v-eb0d282c"]]),Fi=170,si=18,pp="python_you_editor_tree_layout",Lq="python_you_editor_tree_ratio",mp="python_you_editor_tutorial_ratio",fp="python_you_detached_groups",hp="python_you_detached_placements",Au=e=>Math.min(55,Math.max(0,e)),zq=()=>{const e=We.getItem(pp);if(e)try{const n=JSON.parse(e);if(n&&typeof n.ratio=="number"&&Number.isFinite(n.ratio))return{ratio:Au(n.ratio),collapsed:n.collapsed===!0,recorded:!0}}catch{}const t=Number(We.getItem(Lq));return Number.isFinite(t)&&t>0?{ratio:Au(t),collapsed:!1,recorded:!0}:{ratio:si,collapsed:!1,recorded:!1}},Lu=()=>{const e=We.getItem(mp);if(!e)return{};const t=Number(e);if(Number.isFinite(t))return t>=100?{collapsed:!0}:{ratio:Math.max(45,t)};try{const n=JSON.parse(e);if(n&&typeof n=="object")return{ratio:typeof n.ratio=="number"&&Number.isFinite(n.ratio)?Math.min(99,Math.max(45,n.ratio)):void 0,collapsed:n.collapsed===!0}}catch{}return{}},Oq=()=>{try{const e=window.sessionStorage.getItem(fp);return e?JSON.parse(e):[]}catch{return[]}},Dq=()=>{try{const e=window.sessionStorage.getItem(hp);return e?JSON.parse(e):{}}catch{return{}}};function Mq({isWebNarrowWorkbench:e,narrowPaneUserOpened:t,sizeClass:n}){const s=zq(),i=C(null),a=C(s.collapsed?0:s.ratio),c=C(s.ratio>0?s.ratio:si),l=C(s.collapsed),u=C(s.recorded),v=L(()=>e.value&&!t.tree?!0:a.value<=0),b=L(()=>v.value?0:a.value),I=()=>{u.value=!0,We.setItem(pp,JSON.stringify({ratio:c.value>0?c.value:si,collapsed:l.value}))},T=ue=>{var K;const ze=(K=i.value)==null?void 0:K.closest(".resizable-pane"),q=(ze==null?void 0:ze.clientWidth)??0;return q>0?Math.max(0,ue/100*q-4):0},y=ue=>{a.value=ue,ue>0&&(l.value=!1,T(ue)>=Fi&&(c.value=ue),I())},M=(ue,ze,q="user")=>{if(ue==="start"){if(q==="constraint"){const K=te();!u.value&&T(K)>=Fi&&(a.value=K);return}ze&&ze>0&&ze<=55&&(c.value=ze),a.value=0,l.value=!0,t.tree=!1,I()}},j=()=>{a.value>0&&T(a.value)>=Fi&&(c.value=a.value),a.value=0,l.value=!0,t.tree=!1,I()},te=()=>{var q;const ue=(q=i.value)==null?void 0:q.closest(".resizable-pane"),ze=(ue==null?void 0:ue.clientWidth)??0;return ze>0?Math.min(55,(Fi+4.5)/ze*100):si},S=()=>{const ue=c.value>0?c.value:si;a.value=T(ue)>=Fi?ue:te(),l.value=!1,t.tree=!0,I()},W=()=>{v.value?S():j()},P=ue=>{ue==="start"&&S()},ne=C(75),ie=C(null);let re=null,ge=null,qe=null;const Le=()=>{const ue=ie.value;if(!ue)return;const ze=ue.clientHeight;if(ze<=0)return;const q=Math.max(0,ze-8);re===null&&(re=Math.max(28,(100-ne.value)/100*q));const K=Math.min(re,q);ne.value=Math.max(0,Math.min(100,(q-K)/ze*100))},Te=ue=>{var q;ne.value=ue;const ze=((q=ie.value)==null?void 0:q.clientHeight)||0;ze>0&&(re=Math.max(0,(100-ue)/100*Math.max(0,ze-8)))},de={compact:360,medium:360,expanded:360,large:412,xlarge:412},V=L(()=>de[n.value]??400),Pe=C(Lu().ratio??null),be=C(Lu().collapsed===!0),Me=C(0),Ye=()=>{var ze;const ue=(ze=ie.value)==null?void 0:ze.closest(".workbench-tutorial-split");Me.value=(ue==null?void 0:ue.clientWidth)??0},Y=L(()=>{const ue=Me.value;return ue<=0?68:Math.min(99,Math.max(45,(ue-V.value-8+4.5)/ue*100))}),$=420,B=L(()=>e.value&&(n.value==="medium"||Me.value-V.value<$)),N=L(()=>B.value&&!t.tutorial?!0:be.value),G=L(()=>N.value?100:Pe.value??Y.value),J=()=>{We.setItem(mp,JSON.stringify({ratio:Pe.value??void 0,collapsed:be.value}))},ve=ue=>{const ze=Me.value;return ze<=0?Number.POSITIVE_INFINITY:ze-Math.max(0,ue/100*ze-4)-8},ke=ue=>{if(ue>=100)be.value=!0;else{be.value=!1;const ze=Math.abs(ve(ue)-V.value)<=12;Pe.value=ze?null:ue}J()},Z=()=>{const ue=ie.value;if(!ue)return;ge||(ge=new ResizeObserver(Le)),ge.disconnect(),ge.observe(ue);const ze=ue.closest(".workbench-tutorial-split");ze&&(qe||(qe=new ResizeObserver(Ye)),qe.disconnect(),qe.observe(ze)),Ye(),Le()};return{treePaneRef:i,treePaneValue:a,lastTreePaneValue:c,treePaneUserCollapsed:l,isTreePaneCollapsed:v,effectiveTreePaneValue:b,persistTreePaneLayout:I,treePaneWidthForValue:T,onTreePaneInput:y,onTreePaneCollapse:M,collapseTreePane:j,treePaneMinValue:te,openTreePane:S,toggleTreePane:W,onTreePaneExpand:P,editorPaneValue:ne,workbenchSplitRef:ie,updateEditorPane:Le,onEditorPaneInput:Te,attachWorkbenchObserver:Z,tutorialPaneFixedWidth:V,tutorialPaneUserRatio:Pe,tutorialPaneCollapsed:be,measureWorkbenchSplitWidth:Ye,tutorialPaneFixedValue:Y,isTutorialPaneCollapsed:N,effectiveWorkbenchValue:G,persistWorkbenchRatio:J,tutorialPaneWidthForValue:ve,onWorkbenchPaneInput:ke,collapseEditorTutorialPane:()=>{be.value=!0,J(),ot(()=>{Z(),Le()})},resetPaneSizes:()=>{a.value=si,c.value=si,l.value=!1,t.tree=!1,t.tutorial=!1,I(),ne.value=75,re=null,Pe.value=null,be.value=!1,J(),ot(Le)},disconnectObservers:()=>{ge==null||ge.disconnect(),qe==null||qe.disconnect(),ge=null,qe=null}}}function Nq({config:e,showToast:t}){const n=async re=>{e.value.interpreter=re,On("apply-interpreter",Ce("statusApplyingInterpreter"));try{await it.applyInterpreter(re)}finally{cn("apply-interpreter")}},s=C(!1),i=C(""),a=async()=>{i.value="";const re=await me.pickFile();if(re){On("add-interpreter",Ce("statusAddingInterpreter"));try{const ge=await it.addInterpreter(re);await n(ge.id),t(Ke("interpreterAdded",{label:ge.label}))}catch(ge){i.value=Ce("interpreterAddFailed")+((ge==null?void 0:ge.message)||ge),t(i.value)}finally{cn("add-interpreter")}}},c=async re=>{await n(re.target.value)},l=()=>{qo(!1),s.value=!0},u="python-install",v=C("idle"),b=C(null),I=C("");let T=null;const y=L(()=>me.available()&&it.versions.value.length===0),M=C([]),j=C(""),te=async()=>{if(!(M.value.length>0))try{M.value=await me.listPythonInstallers(),j.value=M.value[0]||""}catch{}},S=re=>{j.value=String(re.target.value||"")};Fe(s,re=>{re&&te()});const W=L(()=>v.value==="downloading"?b.value===null?Ce("pythonGuideDownloading"):Ke("pythonGuideDownloadingPercent",{percent:b.value}):v.value==="installing"?Ce("pythonGuideInstalling"):Ce("pythonGuideDesc")),P=async()=>{try{await me.runPythonInstaller(I.value),v.value="installing"}catch(re){v.value="idle",t(String((re==null?void 0:re.message)||re))}};return{selectInterpreter:n,isInterpreterOpen:s,interpreterError:i,handleAddInterpreter:a,onInterpreterDialogChange:c,openInterpreterGuide:l,pythonGuideState:v,pythonGuidePercent:b,showPythonGuide:y,pythonVersions:M,pythonVersion:j,loadPythonVersions:te,onPythonVersionChange:S,pythonGuideText:W,runPythonInstaller:P,downloadPythonInstaller:async()=>{if(v.value==="idle"){v.value="downloading",b.value=null,On(u,Ce("pythonGuideDownloading"));try{T=await me.onPythonDownloadProgress(re=>{const ge=Math.min(100,Math.max(0,Math.round(re)));b.value!==null&&ge<b.value||(b.value=ge,Vi(u,{progress:ge}))}),I.value=await me.downloadPythonInstaller(j.value),cn(u,"done"),t(Ce("pythonGuideDownloadedToast")),await P()}catch(re){cn(u,"failed"),v.value="idle",t(Ce("pythonGuideFailedToast")+((re==null?void 0:re.message)||re))}finally{T==null||T(),T=null}}},rescanInterpreters:async()=>{await it.applyInterpreter(e.value.interpreter);const re=it.versions.value.length;t(re>0?Ke("pythonGuideDetected",{count:re}):Ce("pythonGuideStillMissing"))}}}const Fq=3e4,Wq=()=>({added:[],removed:[],modified:[]}),Vr=e=>e.added.length>0||e.removed.length>0||e.modified.length>0,zu=(e,t)=>{const n=Wq();for(const[s,i]of t){const a=e.get(s);a?!i.isFolder&&(a.mtime!==i.mtime||a.size!==i.size)&&n.modified.push(s):n.added.push(i)}for(const s of e.keys())t.has(s)||n.removed.push(s);return n};class Bq{constructor(t,n=()=>[]){He(this,"unlisten",[]);He(this,"snapshot",new Map);He(this,"dirSnapshots",new Map);He(this,"primed",!1);He(this,"degraded",!1);He(this,"degradedTimer",null);He(this,"candidateDirs");this.onChange=t,this.candidateDirs=n}async start(){if(this.stop(),!!me.available())try{this.unlisten.push(await me.onWorkspaceDiff(t=>this.handleDiff(t))),this.unlisten.push(await me.onWorkspaceStale(t=>this.enterDegraded(t.reason))),this.unlisten.push(await me.onWorkspaceIndexReady(()=>{this.degraded&&this.recover()})),await me.startWorkspaceWatch()}catch{this.enterDegraded("监听启动失败")}}stop(){for(const t of this.unlisten)t();this.unlisten=[],this.stopDegradedTimer(),me.available()&&me.stopWorkspaceWatch().catch(()=>{})}async prime(){if(me.available())try{const t=await me.scanWorkspace(!0);this.snapshot=new Map(t.map(n=>[n.path,n])),this.primed=!0}catch{}}async checkNow(){if(!this.primed){await this.prime();return}try{const t=await me.scanWorkspace(!0),n=new Map(t.map(i=>[i.path,i])),s=zu(this.snapshot,n);this.snapshot=n,Vr(s)&&this.onChange(s),this.degraded&&await this.recover()}catch{}}handleDiff(t){const n={added:t.added||[],removed:t.removed||[],modified:t.modified||[]};if(Vr(n)){for(const s of n.added)this.snapshot.set(s.path,s);for(const s of n.removed)this.snapshot.delete(s);this.onChange(n)}}enterDegraded(t){this.degraded||(this.degraded=!0,this.startDegradedTimer(),console.warn("[workspace] 监听退化，改为 30s 对账候选目录：",t))}async recover(){try{await this.prime(),this.degraded=!1,this.dirSnapshots.clear(),this.stopDegradedTimer(),await me.startWorkspaceWatch()}catch{this.degraded=!0,this.startDegradedTimer()}}startDegradedTimer(){this.stopDegradedTimer(),this.degradedTimer=setInterval(()=>void this.pollCandidates(),Fq)}stopDegradedTimer(){this.degradedTimer!==null&&clearInterval(this.degradedTimer),this.degradedTimer=null}async pollCandidates(){if(document.visibilityState!=="visible")return;const t=Array.from(new Set(["/",...this.candidateDirs()]));for(const n of t)try{const s=await me.scanDirs([n]),i=new Map(s.map(l=>[l.path,l])),a=this.dirSnapshots.get(n)||new Map,c=zu(a,i);this.dirSnapshots.set(n,i),Vr(c)&&this.onChange(c)}catch{}}}const Uq="python-you-editor-windows",ml="__python_you_editor_window_bus__",gp="python-you:editor-window";let ys=null;if(typeof BroadcastChannel<"u")try{ys=new BroadcastChannel(Uq)}catch{ys=null}async function _a(e){let t;try{t=JSON.parse(JSON.stringify(e))}catch{t=e}if(me.available())try{await me.emitEvent(gp,t);return}catch{}if(ys){ys.postMessage(t);return}try{const n=`${Date.now()}-${Math.random().toString(36).slice(2)}`;window.localStorage.setItem(ml,JSON.stringify({...t,nonce:n})),window.localStorage.removeItem(ml)}catch{}}async function jq(e){if(me.available())try{return await me.listenEvent(gp,e)}catch{}if(ys){const n=s=>e(s.data);return ys.addEventListener("message",n),()=>ys==null?void 0:ys.removeEventListener("message",n)}const t=n=>{if(!(n.key!==ml||!n.newValue))try{const s=JSON.parse(n.newValue);e(s)}catch{}};return window.addEventListener("storage",t),()=>window.removeEventListener("storage",t)}const Hq=e=>`index.html?detachedGroup=${encodeURIComponent(e)}`;function Gq(e,t){const n=`${window.location.pathname}?detachedGroup=${encodeURIComponent(e)}`;return!!window.open(n,`editor-${e}`,`popup,width=1000,height=720,title=${encodeURIComponent(t)}`)}async function Vq(e,t){if(me.available())try{const n=`editor-${e}-${Date.now().toString(36)}`;return await me.openDetachedWindow(n,{url:Hq(e),title:t,width:1e3,height:720,minWidth:480,minHeight:360,center:!0,decorations:!1,transparent:!0}),!0}catch(n){console.error("Failed to create detached editor window:",n)}return Gq(e,t)}function Kr(e){const t=[];for(const n of e){const s=n.replace(/\r\n/g,`
`).split(`
`);for(const i of s){const a=i.trim();a.length>0&&t.push(a)}}return t}function vp(e,t){const n=Kr(e);if(Array.isArray(t)){let a=[];for(const c of t){const l=vp(e,c);if(l.passed)return{...l,mode:"multi-case"};a.length===0&&(a=l.expectedLines)}return{passed:!1,mode:"multi-case",expectedLines:a,actualLines:n}}if(typeof t=="object"){if(t.mode==="regex"){let l=!1;try{l=new RegExp(t.pattern,t.flags??"m").test(n.join(`
`))}catch{l=!1}return{passed:l,mode:"regex",expectedLines:[`/${t.pattern}/`],actualLines:n}}const a=Kr([t.lines.join(`
`)]);let c=0;for(const l of n)c<a.length&&l===a[c]&&c++;return{passed:c===a.length,mode:"include",expectedLines:a,actualLines:n}}const s=Kr([String(t)]);return{passed:n.length===s.length&&n.every((a,c)=>a===s[c]),mode:"exact",expectedLines:s,actualLines:n}}const Qr="python_you_last_tutorial_topic",Kq="python_you_quiz_focus_topic";function Qq(e){const t=C(null),n=C(We.getItem(Qr)||"p1_home"),s=C(!1),i=C(null),a=C({isOpen:!1,expected:"",actual:""}),c=L(()=>{const S=a.value,W=S.expected.split(`
`),P=S.actual.split(`
`),ne=Math.max(W.length,P.length);return Array.from({length:ne},(ie,re)=>({i:re,expected:W[re]||"",actual:P[re]||"",diff:(W[re]||"")!==(P[re]||"")}))}),l=L(()=>{var S;return!!(t.value&&((S=e.getActiveTab())==null?void 0:S.name)==="tutorial_demo.py")}),u=L(()=>{var S;return l.value&&!((S=t.value)!=null&&S.isQuiz)}),v=S=>{n.value=S,We.setItem(Qr,S)},b=()=>{t.value=null},I=S=>{let W="",P="",ne="",ie=!1,re="",ge="",qe="",Le="";typeof S=="string"?W=S:S&&typeof S=="object"&&(W=S.code||"",P=S.topicId||"",ne=S.topicTitle||"",ie=!!S.isQuiz,re=S.questionId||"",ge=S.expectedOutput||"",qe=S.question||"",Le=S.hint||""),P&&(t.value={id:P,title:(ne||Ce("correspondingTutorial"))+(ie?Ce("quizSuffix"):""),isQuiz:ie||void 0,questionId:re||void 0,expectedOutput:ge||void 0,question:qe||void 0,hint:Le||void 0},n.value=P),ie&&re?s.value=e.quizData.getResult(P,re)==="pass":s.value=!1;const Te=ie&&re?`${P}#${re}`:`topic:${P}`,de=i.value;return i.value=Te,{code:W,topicId:P,isQuiz:ie,questionId:re,bufferKey:Te,prevBufferKey:de}},T=S=>{e.setActiveNavTab("tutorial"),S?n.value=S:n.value=We.getItem(Qr)||"p1_home"},y=S=>{e.setActiveNavTab("tutorial"),S&&(n.value=S),ot(()=>{e.openQuizExternally(n.value)})},M=async()=>{const S=t.value;if(!(S!=null&&S.isQuiz)){e.showToast(Ce("toastNotQuizCode"));return}const W=e.getActiveTab();if(!W){e.showToast(Ce("toastOpenQuizCode"));return}const P=W.content||"",ne=[],ie=await e.runCode(P,e.getWorkspaceItems(),Te=>{e.pushConsole(Te),Te.type==="stdout"&&ne.push(Te.text)},e.getDemoMode());if(ie.busy){e.showToast(Ce("toastRunnerBusy"));return}if(!ie.success){if(ie.failureKind==="unsupportedSyntax"){e.showToast(Ce("toastDemoUnsupported"));return}e.showToast(Ce("toastRunError"));return}const{passed:re,expectedLines:ge,actualLines:qe}=vp(ne,S.expectedOutput||"");s.value=re;const Le=e.quizData.getResult(S.id,S.questionId||"")==="pass";e.quizData.setResult(S.id,S.questionId||"",re||Le?"pass":"fail"),S.questionId&&!Le&&(re?d_(S.id,S.questionId):u_(S.id,S.questionId,"code")),re?(e.quizData.syncCompletion(S.id),e.showToast(Ce("toastQuizPassed")),S.isQuiz&&S.questionId&&(We.setItem(Kq,S.id),window.setTimeout(()=>{t.value===S&&y(S.id)},1200))):(a.value={isOpen:!0,expected:ge.join(`
`),actual:qe.join(`
`)},e.showToast(Ce("toastQuizFailed")))};return{activeTutorialSource:t,activeTutorialTopicId:n,activeQuizPassed:s,demoBufferKey:i,quizCompareDialog:a,quizCompareRows:c,isTutorialQuizMode:l,canReturnToTutorial:u,setTutorialTopicId:v,clearTutorialSource:b,beginTutorialLoad:I,handleReturnToTutorial:T,handleReturnToQuiz:y,handleQuizSubmit:M,handleCheckAnswerClick:()=>{const S=t.value;if(!S||!l.value)return;const W=S.questionId?e.quizData.getResult(S.id,S.questionId)==="pass":!1;s.value=W,W?(e.showToast(Ce("toastQuizPassed")),y(S.id)):M()},handleTutorialBtnClick:()=>{const S=t.value;!S||!u.value||T(S.id)}}}function Yq(e){const t=C(null),n=(l,u)=>{var v;t.value={cmd:l,arg:u,seq:(((v=t.value)==null?void 0:v.seq)??0)+1}},s=C({canUndo:!1,canRedo:!1}),i=C({line:1,col:1});return{editorCommand:t,sendEditorCommand:n,editorUndoState:s,editorCursor:i,onEditorCursorChange:l=>{i.value={line:l.line,col:l.col},e.onCursorChange(l)},handleEditorCopyResult:l=>{e.showToast(Ce(l?"toastCopiedToClipboard":"toastSelectEditorText"))}}}const Jq=["data-env","data-size"],Xq={key:0,id:"nav-rail"},Zq=["selected"],eR=["selected"],tR=["selected"],nR=["selected"],sR=["title","aria-label"],iR=["selected"],oR=["data-tab","selected","onClick"],aR={slot:"icon",class:"material-symbols-rounded"},rR={slot:"selected-icon",class:"material-symbols-rounded-fill"},lR=["data-tab","onClick"],cR={slot:"icon",class:"material-symbols-rounded"},uR=["selected"],dR=["data-tauri-drag-region"],pR={id:"fileMenu"},mR={id:"editMenu"},fR={id:"layoutMenu"},hR=["disabled"],gR=["disabled"],vR={size:"extra-small"},yR={for:"fileMenu"},bR={size:"extra-small"},_R={for:"editMenu"},wR={size:"extra-small"},xR={for:"layoutMenu"},kR={key:1,class:"title-bar-brand"},TR={key:2,class:"web-env-banner"},SR={class:"web-env-text"},ER={class:"app-layout-wrapper"},IR={key:0,class:"editor-toolbar"},PR={class:"toolbar-group"},CR=["title"],$R={class:"material-symbols-rounded"},qR=["title"],RR=["title"],AR=["disabled","title"],LR=["disabled","title"],zR=["disabled","title"],OR={class:"toolbar-group is-secondary"},DR=["disabled","title"],MR=["disabled","title"],NR=["disabled","title"],FR=["disabled","title"],WR=["disabled","title"],BR={key:0,class:"toolbar-group"},UR=["title","onClick"],jR={class:"material-symbols-rounded"},HR={class:"run-group"},GR=["title"],VR=["disabled","title"],KR={class:"toolbar-group toolbar-group-end"},QR=["disabled","title"],YR=["title"],JR={key:2,class:"main-workspace"},XR={class:"windows-controls"},ZR=["title"],eA={class:"material-symbols-rounded"},tA=["title"],nA=["title"],sA={class:"material-symbols-rounded"},iA=["title"],oA={class:"m3e-dialog-title-row"},aA={class:"m3e-dialog-title"},rA={class:"m3e-dialog-desc"},lA={class:"m3e-dialog-actions"},cA={class:"m3e-dialog-title-row"},uA={class:"m3e-dialog-title"},dA={class:"m3e-dialog-desc"},pA={class:"m3e-dialog-actions"},mA={class:"m3e-dialog-title-row"},fA={class:"m3e-dialog-title"},hA={class:"m3e-dialog-desc"},gA={class:"m3e-dialog-actions"},vA={class:"m3e-dialog-title-row"},yA={class:"material-symbols-rounded m3e-dialog-icon"},bA={class:"m3e-dialog-title"},_A={class:"m3e-dialog-desc"},wA={class:"m3e-dialog-desc"},xA={class:"m3e-dialog-desc"},kA={class:"m3e-dialog-desc"},TA={class:"m3e-dialog-actions"},SA={class:"m3e-dialog-title-row"},EA={class:"m3e-dialog-title"},IA={class:"interpreter-dialog-body"},PA={class:"interpreter-current-status"},CA={key:0,class:"interpreter-current-status"},$A=["selected"],qA=["selected"],RA={slot:"label"},AA=["value","selected"],LA={class:"interp-option"},zA={key:0,class:"interp-path"},OA={key:2,class:"python-guide-card"},DA={class:"python-guide"},MA={slot:"supporting-text"},NA={class:"python-guide-actions"},FA=["disabled"],WA=["value","selected"],BA=["disabled"],UA={key:2,class:"python-guide-status"},jA={class:"m3e-dialog-actions"},HA={class:"m3e-dialog-title-row"},GA={class:"m3e-dialog-title"},VA={class:"quiz-compare-body"},KA={class:"quiz-compare-col"},QA={class:"quiz-compare-col-title"},YA={class:"quiz-compare-lines"},JA={class:"quiz-compare-ln"},XA={class:"quiz-compare-txt"},ZA={class:"quiz-compare-col"},eL={class:"quiz-compare-col-title"},tL={class:"quiz-compare-lines"},nL={class:"quiz-compare-ln"},sL={class:"quiz-compare-txt"},iL={class:"m3e-dialog-actions"},oL={class:"m3e-dialog-title-row"},aL={class:"m3e-dialog-title"},rL={class:"help-dialog-body"},lL={class:"help-dialog-inner"},cL={class:"m3e-dialog-desc"},uL={class:"m3e-dialog-actions"},dL={class:"m3e-dialog-title-row"},pL={class:"m3e-dialog-title"},mL={class:"help-dialog-body"},fL={class:"help-dialog-inner"},hL={class:"help-section-title"},gL={class:"help-section-text"},vL={class:"help-section-title"},yL={class:"help-section-text"},bL={key:0},_L={class:"help-section-title"},wL={class:"help-section-text"},xL={key:1},kL={class:"help-section-title"},TL={class:"help-section-text"},SL={class:"help-section-title"},EL={class:"help-section-text"},IL={class:"help-section-title"},PL={class:"help-section-text"},CL={class:"m3e-dialog-actions"},$L=mt({__name:"App",setup(e){const{t,tf:n}=It(),s=Hu(),{activeNavTab:i,focusedArea:a}=ma(s),{showToast:c,focusTerminal:l}=s,u=Gu(),{workspaceItems:v,workspaceRootPath:b,consoleOutputs:I}=ma(u),T=Ds({}),{editorCommand:y,sendEditorCommand:M,editorUndoState:j,editorCursor:te,onEditorCursorChange:S,handleEditorCopyResult:W}=Yq({onCursorChange:h=>no(h),showToast:c}),P=C(null),ne=C(null),ie=C(null),re=C(!1);let ge=null;const qe=async()=>{re.value=await dp()},Le=async()=>{await kq(),await qe()},Te=L(()=>!me.available()),{sizeClass:de}=mh(),V=L(()=>Te.value&&de.value==="compact"),Pe=L(()=>Te.value&&(de.value==="medium"||de.value==="expanded")),be=Ds({tree:!1,tutorial:!1});Fe(Pe,h=>{h||(be.tree=!1,be.tutorial=!1)});const{treePaneRef:Me,workbenchSplitRef:Ye,isTreePaneCollapsed:Y,effectiveTreePaneValue:$,onTreePaneInput:B,onTreePaneCollapse:N,onTreePaneExpand:G,openTreePane:J,toggleTreePane:ve,editorPaneValue:ke,updateEditorPane:Z,onEditorPaneInput:X,attachWorkbenchObserver:_e,tutorialPaneFixedWidth:Re,tutorialPaneCollapsed:ue,isTutorialPaneCollapsed:ze,effectiveWorkbenchValue:q,persistWorkbenchRatio:K,onWorkbenchPaneInput:we,collapseEditorTutorialPane:Ie,resetPaneSizes:Je,disconnectObservers:et}=Mq({isWebNarrowWorkbench:Pe,narrowPaneUserOpened:be,sizeClass:de}),he=()=>{Y.value&&J(),ot(()=>{var h;return(h=P.value)==null?void 0:h.startCreateFile(null)})},ce=()=>{Y.value&&J(),ot(()=>{var h;return(h=P.value)==null?void 0:h.startCreateFolder(null)})},F=C({visible:!1,x:0,y:0,type:"editor",targetItem:null,tabTarget:null,tabGroupId:null,source:null}),R=(h,d,A=null,_=null)=>{h.preventDefault(),h.stopPropagation(),Qt(),F.value={visible:!0,x:h.clientX,y:h.clientY,type:d,targetItem:A,tabTarget:null,tabGroupId:null,source:_}},k=h=>{const d=Mt.value.find(_=>_.id===h.tabId);if(!d)return;const A=oi(v.value,d.fileId);R(h.event,"tab",A),F.value.tabTarget={tabId:d.id,groupId:h.groupId,name:d.name,path:d.path,isDirty:d.isDirty,isPython:d.name.endsWith(".py")}},x=h=>{Ut.value.some(d=>d.id===h.groupId)&&(R(h.event,"tabbar"),F.value.tabGroupId=h.groupId)},D=async()=>{var d;const h=F.value.type;if(h==="terminal"){const _=(F.value.source==="repl"?Pi.value:I.value).map(Ae=>Ae.text).join(`
`).trim();if(!_){c(t("toastNoTerminalOutput"));return}const se=await Ki(_);c(t(se?"toastCopiedTerminalInfo":"toastCopyFailed"));return}if(h==="tutorial"){const A=(((d=window.getSelection())==null?void 0:d.toString())||"").trim();if(!A){c(t("toastSelectTutorialText"));return}const _=await Ki(A);c(t(_?"toastCopiedSelection":"toastCopyFailed"));return}M("copySelection")},fe=()=>{F.value.visible=!1},Oe=async h=>{if(!b.value){c(t("toastOpenWorkspaceFirst"));return}const d=Pt(b.value,h.path);try{h.isFolder?await me.openPath(d):await me.revealItemInDir(d)}catch(A){c(t("toastRevealFailed")+((A==null?void 0:A.message)||A))}},oe=C(!1),st=C(null),bt=L(()=>{const h=st.value;return h?h.isFolder?n("confirmDeleteFolderMsg",{name:h.name}):n("confirmDeleteMsg",{name:h.name}):""}),rt=h=>{st.value=h,oe.value=!0},Qt=()=>{let h=!1;return document.querySelectorAll("m3e-menu").forEach(d=>{var _;const A=d;A.matches(":popover-open")&&(h=!0,(_=A.hide)==null||_.call(A))}),h},le=()=>{Qt()&&setTimeout(()=>{const h=document.activeElement;h!=null&&h.closest(".terminal-pane")||(!h||h.tagName!=="INPUT"&&h.tagName!=="TEXTAREA")&&M("focus")},60)},pe=h=>{const d=h.target;d&&(d.closest("m3e-menu, m3e-menu-trigger")||Qt())},E=async()=>{var h;if(me.available()){const d=await me.pickFile();if(d)try{const A=await me.readFile(d),_=d.split(/[\\/]/).pop()||"imported.py",se={id:`file-${Date.now()}-${Math.random().toString(36).substring(2,7)}`,name:_,path:`/${_}`,isFolder:!1,content:A,parentId:null};v.value.push(se),c(t("toastImported")),Fn(se)}catch(A){c(t("toastImportFailed")+((A==null?void 0:A.message)||A))}return}(h=ne.value)==null||h.click()},H=async()=>{var h;if(me.available()){const d=await me.pickFolder();d&&await Q(d);return}(h=ie.value)==null||h.click()},Q=async h=>{try{await me.setWorkspaceRoot(h);const d=await me.readDirectory(h);b.value=h,xt.workspaceRoot=h,v.value=ii(d),lr(),We.setItem("python_you_workspace_root",h),await Ne();const A=Ao(v.value,"/main.py");A&&(await Ss(A),Fn(A)),c(t("toastWorkspaceOpened"))}catch(d){c(t("toastWorkspaceOpenFailed")+((d==null?void 0:d.message)||d))}},xe=h=>{const d=h.target.files;!d||d.length===0||la(d)},De=C(!0),Ge=C("loadingStart"),vt=C(0),tt=L(()=>!me.available());Fe(()=>i.value,async h=>{h==="explorer"&&(await ot(),_e())});const At=Em(),{config:_t,isDarkAppearance:Yt,resolvedCodeTheme:_n}=ma(At),{hydrate:Gt,applyTheme:Gn,toggleAppTheme:Vn,changeFontSize:$n}=At,qn=jm(),{openTabs:Mt,activeEditorTabId:wn,sessionCursors:eo,unsavedDialogState:to,conflictState:gi,activeTabObject:Nt,groups:Ut,layout:fn,activeGroupId:Jt}=ma(qn),{saveSession:vi,handleCursorChange:no,restoreSession:so,openFileInTab:Fn,handleSelectTab:yi,handleCloseTab:io,forceCloseTab:Bo,handleUnsavedSave:bi,handleUnsavedDontSave:oo,handleUnsavedCancel:Bs,handleContentChange:xn,handleSaveTab:as,handleConflictOverwrite:kn,handleConflictCancel:_i,closeTabForFileId:rr,resetTabs:lr,renameTabForFile:cr,refreshTabContent:Uo,setActiveGroup:Us,splitActiveGroup:wi,splitGroup:xi,moveTab:jo,closeGroup:ao,setSplitRatio:ur,collapseSplit:Ho,detachGroupFromLayout:dr,reattachGroupToLayout:hn,resetLayout:ki,resetSplitRatios:pr,ensureFileContent:Ss,writeDiskFile:ro}=qn,Tn=L(()=>T[Jt.value]||null);Fe(()=>an.jumpSeq,async()=>{var A,_;const h=an.jumpTabId;if(!h)return;const d=Ut.value.find(se=>se.tabIds.includes(h));d&&(d.id!==Jt.value&&Us(d.id),wn.value!==h&&yi(h,d.id),await ot(),(_=(A=T[d.id])==null?void 0:A.jumpTo)==null||_.call(A,an.jumpLine,an.jumpCol))});const Es=()=>{if(V.value){c(t("mobileTutorialOnly"));return}be.tutorial=!0,ue.value=!1,K(),i.value="explorer",ot(()=>{_e(),Z()})},mr=h=>{h==="end"&&Es()},Kn=h=>{Er(h),i.value="tutorial",ot(()=>{var d;return(d=pa.value)==null?void 0:d.openQuizExternally(h)})},Ti=()=>{ki(),Je()},Vt=()=>{pr(),Je()},js=Ze(),Zt=C(Oq()),Xt=C(Dq()),en=()=>{try{window.sessionStorage.setItem(fp,JSON.stringify(Zt.value))}catch{}},lo=()=>{try{window.sessionStorage.setItem(hp,JSON.stringify(Xt.value))}catch{}},Si=h=>Zt.value.includes(h),Hs=h=>{const d=Ut.value.find(_=>_.id===h);if(!d)return null;const A=d.tabIds.map(_=>Mt.value.find(se=>se.id===_)).filter(Boolean).map(_=>({..._}));return{groupId:h,tabs:A,activeTabId:d.activeTabId,cursors:{...eo.value}}},Gs=async h=>{if(!me.available()){c(t("detachUnsupportedWeb"));return}const d=Ut.value.find(ct=>ct.id===h);if(!d||Si(h))return;Zt.value=Zt.value.filter(ct=>Ut.value.some(zt=>zt.id===ct)).concat(h),en();const A=_t.value.detachedKeepLayout===!0,_={...Xt.value};if(A)delete _[h];else{const ct=dr(h);ct?_[h]=ct:delete _[h]}if(Xt.value=_,lo(),Jt.value===h){const ct=Ut.value.find(zt=>zt.id!==h);ct&&(a.value="editor",Us(ct.id))}const se=Mt.value.find(ct=>ct.id===d.activeTabId),Ae=(se==null?void 0:se.name)||"Python You";if(!await Vq(h,Ae)){Zt.value=Zt.value.filter(zt=>zt!==h),en();const ct=Xt.value[h];if(ct){hn(ct);const zt={...Xt.value};delete zt[h],Xt.value=zt,lo()}c(t("toastDetachWindowFailed"));return}c(t("toastDetachedWindow"))},co=(h,d=!0)=>{if(!Si(h))return;const A=Xt.value[h];if(A){hn(A);const _={...Xt.value};delete _[h],Xt.value=_,lo()}Zt.value=Zt.value.filter(_=>_!==h),en(),d&&_a({type:"main:reattach",payload:{groupId:h}}),a.value="editor",Us(h),c(t("toastReattachedWindow"))},Ei=new Set,Ii=new Map,fr=h=>{var d,A,_,se;if(!(!h||!h.type)){if(h.type==="detached:request"){const Ae=(d=h.payload)==null?void 0:d.groupId;if(!Ae||!h.source)return;const ut=Hs(Ae);ut&&_a({type:"main:snapshot",target:h.source,payload:ut});return}if(h.type==="detached:content"){const{groupId:Ae,tabId:ut,content:ct}=h.payload||{};if(typeof Ae!="string"||typeof ut!="string"||typeof ct!="string")return;const zt=Ut.value.find(To=>To.id===Ae),Li=Mt.value.find(To=>To.id===ut);if(!zt||!Li||!zt.tabIds.includes(ut)||Li.content===ct)return;Ei.add(ut),xn(ut,ct),window.setTimeout(()=>Ei.delete(ut),0);return}if(h.type==="detached:cursor"){(A=h.payload)!=null&&A.path&&no(h.payload);return}if(h.type==="detached:select-tab"){const{groupId:Ae,tabId:ut}=h.payload||{},ct=Ut.value.find(zt=>zt.id===Ae);if(!ct||!ct.tabIds.includes(ut))return;ct.activeTabId=ut,Jt.value===Ae&&(wn.value=ut);return}if(h.type==="detached:reorder-tab"){const{groupId:Ae,tabId:ut,index:ct}=h.payload||{},zt=Ut.value.find(Li=>Li.id===Ae);if(!zt||typeof ut!="string"||typeof ct!="number")return;Jr(zt.tabIds,zt.tabIds.indexOf(ut),ct);return}if(h.type==="detached:save-tab"){const Ae=(_=h.payload)==null?void 0:_.tabId;typeof Ae=="string"&&as(Ae);return}if(h.type==="detached:close-tab"){const{groupId:Ae,tabId:ut}=h.payload||{};typeof Ae=="string"&&typeof ut=="string"&&Bo(ut,Ae);return}if(h.type==="detached:reattach"){const Ae=(se=h.payload)==null?void 0:se.groupId;typeof Ae=="string"&&co(Ae,!1)}}};Fe(Mt,()=>{if(Zt.value.length!==0)for(const h of Zt.value){const d=Ut.value.find(A=>A.id===h);if(d)for(const A of d.tabIds){if(Ei.has(A))continue;const _=Mt.value.find(Ae=>Ae.id===A);if(!_)continue;const se=Ii.get(A);se&&se.content===_.content&&se.savedContent===_.savedContent&&se.isDirty===_.isDirty||(Ii.set(A,{content:_.content,savedContent:_.savedContent,isDirty:_.isDirty}),_a({type:"main:content",payload:{groupId:h,tabId:A,content:_.content,savedContent:_.savedContent,isDirty:_.isDirty}}))}}},{deep:!0});const Go=Ds({});Fe(Jt,h=>{j.value=Go[h]||{canUndo:!1,canRedo:!1}});const Pi=C([]),hr=L(()=>Xn.isRunning.value),Vs=L(()=>{const h=it.statusLabel.value;if(h&&h!=="Pyodide")return h;const d=xt.pyodideVersion.value;return d?n("enginePyodide",{version:d}):h}),uo=C(!1),Vo=L(()=>Te.value&&!V.value&&!!document.documentElement.requestFullscreen),Ci=()=>{uo.value=document.fullscreenElement!==null},gr=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{}Ci()};Fe(V,h=>{h&&(i.value="tutorial")},{immediate:!0}),Fe(i,h=>{if(V.value&&h!=="tutorial"){i.value="tutorial";return}Te.value&&(h==="console"||h==="packages")&&(i.value="explorer")});const $i=L(()=>{var h;return!!((h=xs.info)!=null&&h.hasUpdate)}),vr=()=>{i.value="settings",vt.value++},po=L(()=>Td()),Sn=L(()=>{const h=i.value;if(!h.startsWith("plugin:"))return;const d=h.slice(6);return po.value.find(A=>`${A.pluginId}:${A.panel.id}`===d)});let Is=null,Ps;const qi=async()=>{Is||(Is=document.createElement("style"),Is.id="plugin-css",document.head.appendChild(Is)),Is.textContent=await ug(),await pg()},Ko=()=>{window.clearTimeout(Ps),Ps=window.setTimeout(()=>{qi()},300)},jt=h=>{const d=h.replace(/\\/g,"/").toLowerCase();return d==="@plugins"||d.startsWith("@plugins/")};let Ks;const Rn=()=>{b.value&&(window.clearTimeout(Ks),Ks=window.setTimeout(()=>{Ca()},500))};Fe(Wo,Ko),Fe(b,async h=>{if(!h){Oh(null);return}await $a(),await Ca()},{immediate:!0}),Fe(po,h=>{const d=i.value;if(!d.startsWith("plugin:"))return;const A=d.slice(6);h.some(_=>`${_.pluginId}:${_.panel.id}`===A)||(i.value="explorer")});const mo=L(()=>Sd()),Qs=new Set,Qo=()=>{const h=document.documentElement;for(const d of Qs)h.style.removeProperty(d);Qs.clear()};Fe(()=>[_t.value.pluginThemeId,mo.value],([h,d])=>{if(Qo(),!h)return;const A=d.find(se=>`${se.pluginId}:${se.theme.id}`===h);if(!A)return;const _=document.documentElement;for(const[se,Ae]of Object.entries(A.theme.colors))!se.startsWith("--")||typeof Ae!="string"||(_.style.setProperty(se,Ae),Qs.add(se))},{immediate:!0,flush:"post"});const fo=new Set,ho=new Set,Ys=new Map,Yo=()=>{const h=Nt.value;return h?{path:h.path,name:h.name,content:h.content,isDirty:h.isDirty}:null},Jo=(h,d)=>{for(const A of h)try{A(d)}catch(_){console.warn("[plugin] editor listener failed",_)}},Wn=()=>{if(!b.value)throw new Error(t("toastOpenWorkspaceFirst"));return b.value},Qn=h=>h.startsWith("/")?h:`/${h}`;Nc({toast:(h,d)=>c(h,d),confirm:async(h,d)=>window.confirm(d?`${d}

${h}`:h),executeAppCommand:async h=>{const d=Xo.value.find(A=>A.id===h);return d?(await d.run(),!0):!1},editor:{getActiveFile:Yo,getText(h){var d,A;return h?((A=Mt.value.find(_=>_.path===h))==null?void 0:A.content)??null:((d=Yo())==null?void 0:d.content)??null},setText(h){wn.value&&xn(wn.value,h)},insertText(h){M("pluginInsertText",h)},replaceSelection(h){M("pluginReplaceSelection",h)},async openFile(h){if(!b.value)return!1;const d=await _l(v.value,Qn(h),b.value);return d?(Fn(d),!0):!1},onDidChange:h=>(fo.add(h),()=>fo.delete(h)),onDidSave:h=>(ho.add(h),()=>ho.delete(h))},workspace:{async list(h){return(await me.readDirectory(Pt(Wn(),Qn(h||"/")))).map(A=>({name:A.name,isFolder:A.isFolder}))},readFile(h){return me.readFile(Pt(Wn(),Qn(h)))},writeFile(h,d){return me.writeFile(Pt(Wn(),Qn(h)),d)},createFile(h,d){return me.writeFile(Pt(Wn(),Qn(h)),d??"")},createDir(h){const d=Qn(h),A=d.slice(0,d.lastIndexOf("/"))||"/",_=d.split("/").filter(Boolean).pop()||"plugin-folder";return me.createDir(Pt(Wn(),A),_).then(()=>{})},deletePath(h){return me.deletePath(Pt(Wn(),Qn(h)))},renamePath(h,d){return me.renamePath(Pt(Wn(),Qn(h)),d).then(()=>{})},getRoot:()=>b.value},applyTheme:h=>{_t.value.pluginThemeId=h||void 0},python:{async run(h){const d=[];return{success:(await xt.runCode(h,v.value,_=>{d.push({type:_.type,text:_.text}),I.value.push(_)},!!_t.value.demoMode)).success,outputs:d}}}}),Fe(Mt,h=>{const d=new Set;for(const A of h){d.add(A.id);const _=Ys.get(A.id);_!==void 0&&_!==A.content&&Jo(fo,{path:A.path,name:A.name,content:A.content,isDirty:A.isDirty}),Ys.set(A.id,A.content)}for(const A of Ys.keys())d.has(A)||Ys.delete(A)},{deep:!0});const rs=C(!1),Xo=L(()=>[{id:"view.explorer",title:t("explorer"),group:t("commandGroupView"),icon:"code",run:()=>{i.value="explorer"}},{id:"view.tutorial",title:t("navTutorial"),group:t("commandGroupView"),icon:"school",run:()=>{i.value="tutorial"}},{id:"view.wrongbook",title:t("navWrongBook"),group:t("commandGroupView"),icon:"history_edu",run:()=>{i.value="wrongbook"}},{id:"view.console",title:t("navConsole"),group:t("commandGroupView"),icon:"terminal",run:()=>{i.value="console"}},{id:"view.packages",title:t("navPackages"),group:t("commandGroupView"),icon:"package_2",run:()=>{i.value="packages"}},{id:"view.settings",title:t("navSettings"),group:t("commandGroupView"),icon:"settings",run:()=>{i.value="settings"}},{id:"file.new",title:t("newFile"),group:t("commandGroupFile"),icon:"note_add",keybinding:"Ctrl+N",run:()=>An(null,"untitled.py")},{id:"file.newFolder",title:t("newFolder"),group:t("commandGroupFile"),icon:"create_new_folder",run:()=>Yn(null,"new_folder")},{id:"file.open",title:t("openFile"),group:t("commandGroupFile"),icon:"file_open",run:()=>E()},{id:"file.openFolder",title:t("openFolder"),group:t("commandGroupFile"),icon:"folder_open",run:()=>H()},{id:"file.save",title:t("save"),group:t("commandGroupFile"),icon:"save",keybinding:"Ctrl+S",run:()=>{if(wn.value)return as(wn.value)}},{id:"editor.find",title:t("find"),group:t("commandGroupEditor"),icon:"search",keybinding:"Ctrl+F",run:()=>M("find")},{id:"editor.replace",title:t("replace"),group:t("commandGroupEditor"),icon:"find_replace",keybinding:"Ctrl+H",run:()=>M("replace")},{id:"editor.format",title:t("formatDoc"),group:t("commandGroupEditor"),icon:"bolt_boost",run:()=>{var h;return(h=Tn.value)==null?void 0:h.formatDocument()}},{id:"run.start",title:t("runCode"),group:t("commandGroupRun"),icon:"play_arrow",keybinding:"F5",run:()=>{var h;return(h=Tn.value)==null?void 0:h.runCode()}},{id:"run.stop",title:t("stopCode"),group:t("commandGroupRun"),icon:"stop",run:()=>{var h;return(h=Tn.value)==null?void 0:h.stopCode()}},...me.available()?[{id:"plugin.reload",title:t("commandReloadPlugins"),group:t("commandGroupPlugin"),icon:"refresh",run:async()=>{const h=await Ca();c(h.ok?h.skipped>0?n("pluginScannedWithSkipped",{count:h.count,skipped:h.skipped}):n("pluginScanned",{count:h.count}):n("pluginScanFailed",{error:h.error||""}))}}]:[]]),yr=L(()=>{var d;const h=new Map;for(const A of lg()){const _=_s.value.find(se=>se.pluginId===A.pluginId&&(se.id===A.command.id||se.id===`${A.pluginId}:${A.command.id}`));_&&h.set(_.id,{id:_.id,title:_.title,group:((d=kd(A.pluginId))==null?void 0:d.manifest.name)||A.pluginId,icon:_.icon,keybinding:_.keybinding,run:_.run})}for(const A of _s.value)h.has(A.id)||h.set(A.id,{id:A.id,title:A.title,group:A.pluginName,icon:A.icon,keybinding:A.keybinding,run:A.run});return[...h.values()]}),Zo=L(()=>{const h=[...Xo.value,...yr.value];return Te.value?h.filter(d=>d.id!=="view.console"&&d.id!=="view.packages"):h}),Cs=h=>{if((h.ctrlKey||h.metaKey)&&h.shiftKey&&h.key.toLowerCase()==="p"){h.preventDefault(),rs.value=!rs.value;return}if(!rs.value){if(i.value==="explorer"&&(h.ctrlKey||h.metaKey)&&h.code==="Backslash"){h.preventDefault(),wi(h.shiftKey?"vertical":"horizontal");return}if(i.value==="explorer"&&h.altKey&&!h.ctrlKey&&!h.metaKey&&/^[1-9]$/.test(h.key)){const d=Ut.value[Number(h.key)-1];d&&(h.preventDefault(),Us(d.id));return}for(const d of _s.value)if(!(!d.keybinding||!vq(h,d.keybinding))){h.preventDefault(),Mi(d,n("pluginActivityShortcut",{name:d.title}),d.run);return}}},ea=L(()=>li.value),go=L(()=>ui.value),vo=L(()=>ci.value.map(({id:h,text:d,icon:A,tooltip:_,alignment:se})=>({id:h,text:d,icon:A,tooltip:_,alignment:se}))),$s=L(()=>di.value.filter(h=>h.types.includes(F.value.type)).map(h=>({id:h.id,title:h.title,icon:h.icon}))),ta=h=>{const d=li.value.find(A=>A.id===h);d&&Mi(d,n("pluginActivityNav",{name:d.title}),d.run)},br=h=>{const d=ui.value.find(A=>A.id===h);d&&Mi(d,n("pluginActivityToolbar",{name:d.title}),d.run)},_r=h=>{const d=ci.value.find(A=>A.id===h);d!=null&&d.run&&Mi(d,n("pluginActivityStatusBar",{id:h}),d.run)},En=h=>{const d=di.value.find(A=>A.id===h);d&&Mi(d,n("pluginActivityContextMenu",{name:d.title}),()=>{var A;return d.run({type:F.value.type,path:(A=F.value.targetItem)==null?void 0:A.path})}),F.value.visible=!1},{isInterpreterOpen:ls,interpreterError:wr,handleAddInterpreter:yo,onInterpreterDialogChange:na,openInterpreterGuide:bo,pythonGuideState:qs,pythonGuidePercent:sa,showPythonGuide:xr,pythonVersions:ia,pythonVersion:Ri,onPythonVersionChange:oa,pythonGuideText:Rs,downloadPythonInstaller:Bn,rescanInterpreters:_o}=Nq({config:_t,showToast:c});Kt(async()=>{me.available()&&(On("detect-python",t("statusDetectingPython")),it.detect().finally(()=>{cn("detect-python")})),xt.onEngineLoading=se=>{se?On("load-pyodide",t("statusLoadingPyodide")):cn("load-pyodide")},_t.value.demoMode||xt.warmUpPyodide(),it.onNotice=se=>c(se);const h=()=>{const se=We.getItem("python_you_workspace");if(se)try{v.value=JSON.parse(se);return}catch{}v.value=Hm},d=We.getItem("python_you_workspace_root");if(me.available()){let se=!1;if(d)try{await me.setWorkspaceRoot(d),Ge.value="loadingEnsuringPluginDir",await $a(),Ge.value="loadingScanningWorkspace";const Ae=await me.readDirectory(d);b.value=d,xt.workspaceRoot=d,v.value=ii(Ae),We.setItem("python_you_workspace_root",d),await Ne(),se=!0}catch{}if(!se)try{Ge.value="loadingCreatingWorkspace";const Ae=await me.ensureDefaultWorkspace();await me.setWorkspaceRoot(Ae),Ge.value="loadingEnsuringPluginDir",await $a(),Ge.value="loadingScanningWorkspace";const ut=await me.readDirectory(Ae);b.value=Ae,xt.workspaceRoot=Ae,v.value=ii(ut),We.setItem("python_you_workspace_root",Ae),await Ne()}catch{h()}}else Ge.value="loadingCreatingVirtualWorkspace",h(),await new Promise(se=>setTimeout(se,16));Gt();const A=Ao(v.value,"/main.py");A&&(await Ss(A),Fn(A)),Ge.value="loadingRestoringSession",await so(),Gn(),Ai=window.matchMedia("(prefers-color-scheme: dark)"),Ai.addEventListener("change",Gn),window.addEventListener("beforeunload",vi),De.value=!1,_a({type:"main:ready",source:js}),We.getItem("python_you_welcome_shown")||(cs.value=!0,We.setItem("python_you_welcome_shown","1")),it.applyInterpreter(_t.value.interpreter),me.available()&&!_t.value.disableUpdateCheck&&x2()});const aa=async h=>{await tn(h.file),window.setTimeout(()=>M("reveal",h.line),60)},cs=C(!1),ra=()=>{cs.value=!1,i.value="tutorial"},m=h=>{if(!(h!=null&&h.topicId))return;i.value="tutorial";const d=A=>{const _=pa.value;if(_){_.openQuizExternally(h.topicId,h.questionIds);return}A>0&&window.setTimeout(()=>d(A-1),30)};ot(()=>d(20))},w=h=>{i.value="wrongbook",c(n("reviewRoundDone",{total:h.total,passed:h.passed}))},O=C(!1);Bm(h=>{jt(h)&&Rn()}),Um((h,d)=>{const A=Mt.value.find(_=>_.path===h);Jo(ho,{path:h,name:(A==null?void 0:A.name)||h.split("/").filter(Boolean).pop()||h,content:d,isDirty:!1})});let z=null,ae=!1;const ye=()=>{z==null||z.stop(),z=null},$e=()=>{const h=new Set,d=A=>{for(const _ of A)if(_.isFolder&&(h.add(_.path),_.isOpen&&_.children&&d(_.children),h.size>=40))return};d(v.value);for(const A of Mt.value){const _=A.path.lastIndexOf("/");h.add(_<=0?"/":A.path.slice(0,_))}return Array.from(h)},Ne=async()=>{if(ye(),!b.value)return;const h=new Bq(d=>{Ft(d)},$e);z=h,await h.start(),h.prime()},Ve=async()=>{if(!b.value){c(t("workspaceRefreshVirtual"));return}z||await Ne(),await(z==null?void 0:z.checkNow())},Qe=h=>{h.sort((d,A)=>d.isFolder!==A.isFolder?d.isFolder?-1:1:d.name.toLowerCase().localeCompare(A.name.toLowerCase()))},nt=(h,d)=>{for(const A of h)if(A.isFolder){if(A.path===d)return A;if(A.children){const _=nt(A.children,d);if(_)return _}}return null},ft=(h,d)=>{const A=h.findIndex(_=>_.path===d);if(A>=0)return h.splice(A,1),!0;for(const _ of h)if(_.isFolder&&_.children&&ft(_.children,d))return!0;return!1},Tt=(h,d)=>{for(const A of h){if(A.path===d)return A;if(A.isFolder&&A.children){const _=Tt(A.children,d);if(_)return _}}return null},Lt=h=>{const d=Tt(v.value,h.path);if(d){h.isFolder||(d.mtime=h.mtime,d.size=h.size);return}const A=h.path.split("/").filter(Boolean).pop()||h.path,_=h.path.slice(0,h.path.lastIndexOf("/")),se={id:yl(h.path),name:A,path:h.path,isFolder:h.isFolder,parentId:null,isOpen:!1};if(h.isFolder?se.children=[]:(se.mtime=h.mtime,se.size=h.size),!_||_==="/"){v.value.push(se),Qe(v.value);return}const Ae=nt(v.value,_);!Ae||!Array.isArray(Ae.children)||(se.parentId=Ae.id,Ae.children.push(se),Qe(Ae.children))},Ft=async h=>{if(!ae){ae=!0;try{[...h.added.map(Ae=>Ae.path),...h.removed,...h.modified].some(jt)&&Rn();const A=h.added.filter(Ae=>!jt(Ae.path)),_=h.removed.filter(Ae=>!jt(Ae)),se=h.modified.filter(Ae=>!jt(Ae));bh({added:A.map(Ae=>Ae.path),removed:_,modified:se});for(const Ae of _)ft(v.value,Ae);for(const Ae of A)Lt(Ae);for(const Ae of _){const ut=Mt.value.find(ct=>ct.path===Ae);ut&&!ut.isDirty&&Bo(ut.id)}for(const Ae of se){const ut=Ao(v.value,Ae);ut&&Mt.value.some(ct=>ct.fileId===ut.id)&&await Ss(ut,!0)}}finally{ae=!1}}},dn=h=>{if(!h||h.isFolder||!b.value)return;const d=Pt(b.value,h.path);Rm(d,async()=>{const A=await me.readFileEx(d);return{content:A.content,mtime:A.mtime,size:A.size,truncated:A.truncated,readOnly:A.readOnly}})},tn=async h=>{xp(),await Ss(h,!0),Fn(h)},us=async h=>{if(h.isFolder&&!h.isOpen&&b.value&&h.children===void 0)try{const d=await me.listDirFromIndex(h.path);h.children=Tm(d,h.id)}catch{try{const A=await me.readDirectory(Pt(b.value,h.path));h.children=ii(A,h.id,h.path)}catch{h.children=[]}}h.isOpen=!h.isOpen},An=(h,d)=>{const A={id:`file-${Date.now()}-${Math.random().toString(36).substring(2,7)}`,name:d,path:h?`${xo(h)}/${d}`:`/${d}`,isFolder:!1,content:`# ${d}

def main():
    print("Hello from ${d}!")

if __name__ == "__main__":
    main()
`,parentId:h};if(h){const _=oi(v.value,h);_&&_.isFolder&&(_.children||(_.children=[]),_.children.push(A),_.isOpen=!0)}else v.value.push(A);if(b.value){const _=h?Pt(b.value,xo(h)):b.value;ro(A,Pt(_,`/${d}`),A.content||"")}Fn(A)},Yn=(h,d)=>{const A={id:`folder-${Date.now()}-${Math.random().toString(36).substring(2,7)}`,name:d,path:h?`${xo(h)}/${d}`:`/${d}`,isFolder:!0,parentId:h,isOpen:!0,children:[]};if(h){const _=oi(v.value,h);_&&_.isFolder&&(_.children||(_.children=[]),_.children.push(A),_.isOpen=!0)}else v.value.push(A);if(b.value){const _=h?Pt(b.value,xo(h)):b.value;me.createDir(_,d).then(()=>{jt(A.path)&&Rn()}).catch(()=>{})}},As=(h,d)=>{const A=h.path;h.name=d,h.path=h.parentId?`${xo(h.parentId)}/${d}`:`/${d}`,h.isFolder&&h.children&&Tr(h,A,h.path),cr(h,d),b.value&&me.renamePath(Pt(b.value,A),d).then(()=>{(jt(A)||jt(h.path))&&Rn()}).catch(()=>{})},wo=()=>{if(st.value){const h=st.value;if(b.value){const d=h.path;me.deletePath(Pt(b.value,d)).then(()=>{jt(d)&&Rn()}).catch(()=>{})}kr(v.value,h.id),rr(h.id),xt.syncFileSystem(v.value)}oe.value=!1,st.value=null},Js=async h=>{await Ss(h,!0),Fn(h),i.value="explorer",I.value.push({id:Ze(),type:"system",text:n("infoExtractingFile",{name:h.name}),timestamp:new Date().toLocaleTimeString()}),(await xt.runCode(h.content||"",v.value,A=>{I.value.push(A)},_t.value.demoMode)).busy&&c(t("toastRunnerBusy"))},nn=async h=>{"isFolder"in h&&await Ss(h,!0);const d=h.content||"";if(me.available())try{const Ae=await me.exportFile(h.name,d);c(n("toastExportedPath",{name:h.name,path:Ae}),t("openFolder"),()=>{me.revealItemInDir(Ae).catch(()=>me.openPath(Ae.substring(0,Math.max(Ae.lastIndexOf("/"),Ae.lastIndexOf("\\")))))});return}catch(Ae){c(t("toastExportFailed")+((Ae==null?void 0:Ae.message)||Ae))}const A=new Blob([d],{type:"text/plain;charset=utf-8"}),_=URL.createObjectURL(A),se=document.createElement("a");se.href=_,se.download=h.name,document.body.appendChild(se),se.click(),document.body.removeChild(se),URL.revokeObjectURL(_),c(t("toastExportedBrowser"))},la=async h=>{for(let d=0;d<h.length;d++){const A=h[d],_=await A.text(),se={id:`file-${Date.now()}-${d}`,name:A.name,path:`/${A.name}`,isFolder:!1,content:_,parentId:null};v.value.push(se)}c(t("toastImported"))};function xo(h){const d=oi(v.value,h);return d?d.path:""}function kr(h,d){const A=h.findIndex(_=>_.id===d);if(A!==-1)return h.splice(A,1),!0;for(const _ of h)if(_.isFolder&&_.children&&kr(_.children,d))return!0;return!1}function Tr(h,d,A){if(h.children)for(const _ of h.children)_.path=_.path.replace(d,A),_.isFolder&&Tr(_,d,A)}function Nl(h,d){return h.children?h.children.some(A=>A.id===d||Nl(A,d)):!1}function Fl(h){var A;const d=Mt.value.find(_=>_.fileId===h.id);d&&(d.path=h.path,d.name=h.name),(A=h.children)==null||A.forEach(Fl)}const bp=async(h,d)=>{if(h.parentId===d)return;const A=d?oi(v.value,d):null;if(d&&(!A||!A.isFolder)||A&&(A.id===h.id||h.isFolder&&Nl(h,A.id)))return;if(A&&A.children===void 0&&(A.children=[],b.value))try{const Ae=await me.readDirectory(Pt(b.value,A.path));A.children=ii(Ae,A.id,A.path)}catch{}if((A?A.children??[]:v.value).some(Ae=>Ae.id!==h.id&&Ae.name.toLowerCase()===h.name.toLowerCase())){c(t("moveNameConflict"));return}const se=h.path;if(kr(v.value,h.id)){if(h.parentId=A?A.id:null,h.path=A?`${A.path}/${h.name}`:`/${h.name}`,Tr(h,se,h.path),A?(A.children||(A.children=[]),A.children.push(h),A.isOpen=!0,Qe(A.children)):(v.value.push(h),Qe(v.value)),Fl(h),b.value){const Ae=A?Pt(b.value,A.path):b.value;me.movePath(Pt(b.value,se),Ae).then(()=>{(jt(se)||jt(h.path))&&Rn()}).catch(()=>{})}xt.syncFileSystem(v.value)}},_p=Qq({getActiveTab:()=>Nt.value,runCode:(h,d,A,_)=>xt.runCode(h,d,A,_),getWorkspaceItems:()=>v.value,getDemoMode:()=>!!_t.value.demoMode,pushConsole:h=>{I.value.push(h)},showToast:c,setActiveNavTab:h=>{i.value=h},openQuizExternally:h=>{var d;(d=pa.value)==null||d.openQuizExternally(h)},quizData:{getResult:(h,d)=>gs(h,d),setResult:(h,d,A)=>Qd(h,d,A),syncCompletion:h=>ul(h)}}),{activeTutorialTopicId:Wl,activeTutorialSource:Sr,activeQuizPassed:wp,quizCompareDialog:ca,quizCompareRows:Bl,setTutorialTopicId:Er,clearTutorialSource:xp,beginTutorialLoad:kp,handleCheckAnswerClick:Tp}=_p,Ul=()=>{const h=Sr.value,d=Nt.value;!(h!=null&&h.isQuiz)||!h.questionId||!d||d.name!=="tutorial_demo.py"||Gr(h.id,h.questionId,d.content||"")};let ua=null;Fe(()=>{var h;return(h=Nt.value)==null?void 0:h.content},h=>{var A;const d=Sr.value;!(d!=null&&d.isQuiz)||!d.questionId||((A=Nt.value)==null?void 0:A.name)!=="tutorial_demo.py"||(ua!==null&&window.clearTimeout(ua),ua=window.setTimeout(()=>{Gr(d.id,d.questionId||"",h||""),ua=null},400))});const da=L(()=>{var Ae,ut;const h=Sr.value;if(!(h!=null&&h.isQuiz)||!h.question||!h.questionId||((Ae=Nt.value)==null?void 0:Ae.name)!=="tutorial_demo.py")return null;const d=((ut=Cn(h.id))==null?void 0:ut.questions)||[],A=d.filter(ct=>ct.type==="code"),_=A.findIndex(ct=>ct.id===h.questionId),se=_>=0?A[_]:null;return{topicId:h.id,topicTitle:h.title.replace(t("quizSuffix"),""),questionId:h.questionId,questionNumber:_>=0?d.length-A.length+_+1:void 0,question:h.question,hint:h.hint,starterCode:(se==null?void 0:se.type)==="code"?se.starterCode:void 0,expectedOutput:h.expectedOutput,passed:wp.value}}),Sp=()=>{Ul(),Tp()},Ep=()=>{da.value&&(We.setItem("python_you_quiz_focus_topic",da.value.topicId),Kn(da.value.topicId))},jl=h=>{if(V.value){c(t("mobileTutorialOnly"));return}const d=typeof h=="string"?null:h,A=!!(d!=null&&d.isQuiz);Ul();let _=v.value.find(In=>In.name==="tutorial_demo.py");const se=Mt.value.find(In=>_&&(In.fileId===_.id||In.path===_.path)||In.path==="/tutorial_demo.py");if(!A){const In=((se==null?void 0:se.content)??(_==null?void 0:_.content)??"").trim(),Oi=(typeof h=="string"?h:h.code).trim();if(In&&In!==Oi&&!window.confirm(t("confirmOverwriteDemo")))return}const{code:Ae,topicId:ut,isQuiz:ct,questionId:zt,bufferKey:Li,prevBufferKey:To}=kp(h);let So=null;if(se){const In=Ut.value.find(Oi=>Oi.id===Jt.value);if(In!=null&&In.tabIds.includes(se.id))So={tabId:se.id,groupId:In.id};else{const Oi=Ut.value.find(zp=>zp.activeTabId===se.id);if(!Oi)return;So={tabId:se.id,groupId:Oi.id}}}const Ir=ct&&!!zt&&!!se&&To===Li,zi=(ct&&zt?$0(ut,zt):"")||Ae;_||(_={id:"tutorial_demo_"+Date.now(),name:"tutorial_demo.py",path:"/tutorial_demo.py",isFolder:!1,parentId:null,content:zi},v.value.push(_)),Ir||(_.content=zi,b.value&&ro(_,Pt(b.value,"/tutorial_demo.py"),zi),se&&Uo(_,zi,!0)),ct&&zt&&Gr(ut,zt,Ir&&(se==null?void 0:se.content)||zi),i.value="explorer",So?yi(So.tabId,So.groupId):Fn(_),A&&ze.value&&Es(),c(t(Ir?"toastTutorialCodeKept":"toastTutorialCodeLoaded"))},pa=C(null),Hl=L(()=>{var h;return!!((h=Nt.value)!=null&&h.name.endsWith(".py"))});let ds=null;const Ip=h=>{for(const d of h)if(d instanceof HTMLElement){const A=getComputedStyle(d);if((A.overflowY==="auto"||A.overflowY==="scroll")&&(d.scrollHeight>d.clientHeight+1||d.scrollWidth>d.clientWidth+1)){const se=d.getRootNode();return se instanceof ShadowRoot&&se.host instanceof HTMLElement?se.host:d}}return null},Gl=h=>{const d=Ip(h.composedPath());d!==ds&&(ds==null||ds.classList.remove("scroll-hover"),ds=d,d==null||d.classList.add("scroll-hover"))},Vl=()=>{ds==null||ds.classList.remove("scroll-hover"),ds=null},Pp=(h,d)=>{d&&(T[h]=d)},Cp=h=>{delete T[h]},$p=(h,d)=>{Go[h]=d,h===Jt.value&&(j.value=d)},qp=h=>{const{tabId:d,fromGroupId:A,target:_}=h;if(_.kind==="tab"){jo(d,_.groupId,_.index,A);return}if(_.edge==="center"){A!==_.groupId&&jo(d,_.groupId,void 0,A);return}const se=_.edge==="left"||_.edge==="right"?"horizontal":"vertical",Ae=_.edge==="left"||_.edge==="top"?"before":"after";xi(_.groupId,se,d,!0,Ae,A)},Rp=h=>{const d=F.value.tabTarget;d&&xi(d.groupId,h,d.tabId,!1,"after")},Ap=h=>{const d=F.value.tabGroupId;if(!d)return;const A=Ut.value.find(_=>_.id===d);xi(d,h,(A==null?void 0:A.activeTabId)||null,!1,"after")},Lp=Ds({openTabs:Mt,groups:Ut,layout:fn,activeGroupId:Jt,detachedGroupIds:Zt,focusedArea:a,config:_t,codeTheme:_n,workspaceItems:v,workspaceRoot:b,sessionCursors:eo,editorCommand:y,actions:{registerEditor:Pp,unregisterEditor:Cp,setActiveGroup:h=>{a.value="editor",Us(h)},selectTab:(h,d)=>yi(d,h),closeTab:(h,d)=>io(h,d),contentChange:xn,saveTab:as,cursorChange:S,addConsoleOutput:h=>I.value.push(h),contextmenuEditor:h=>R(h,"editor"),contextmenuTab:k,contextmenuTabBar:x,jumpToFile:aa,showToast:c,undoState:$p,copyResult:W,dropTab:qp,setRatio:ur,collapseSplit:Ho,splitActive:wi,splitGroupAt:(h,d,A="after")=>{const _=Ut.value.find(se=>se.id===h);xi(h,d,(_==null?void 0:_.activeTabId)||null,!1,A)},detachGroup:Gs,reattachGroup:co,closeGroup:ao}});jp("editorCtx",Lp);const Kl=h=>{const d=h.target;d!=null&&d.closest(".terminal-pane")?a.value="terminal":d!=null&&d.closest(".editor-group-wrap")&&(a.value="editor")};let ko=null,Ai=null;const Ql=h=>h.preventDefault();return Kt(async()=>{document.addEventListener("contextmenu",Ql),document.addEventListener("focusin",Kl,!0),document.addEventListener("mousedown",pe,!0),document.addEventListener("mouseover",Gl),document.addEventListener("mouseleave",Vl),document.addEventListener("keydown",Cs),document.addEventListener("fullscreenchange",Ci),Ci(),ko=await jq(fr),await qe(),ge=await Tq(h=>{re.value=h}),i.value==="explorer"&&ot(_e)}),Ht(()=>{ko==null||ko(),ko=null,ge==null||ge(),ge=null,document.removeEventListener("contextmenu",Ql),document.removeEventListener("focusin",Kl,!0),document.removeEventListener("mousedown",pe,!0),document.removeEventListener("mouseover",Gl),document.removeEventListener("mouseleave",Vl),document.removeEventListener("keydown",Cs),document.removeEventListener("fullscreenchange",Ci),window.removeEventListener("beforeunload",vi),Ai==null||Ai.removeEventListener("change",Gn),Ai=null,et(),Nc(null)}),(h,d)=>{var A;return f(),g("div",{class:Be(["app-container",{"is-mobile-tutorial":V.value}]),"data-env":Te.value?"web":"desktop","data-size":r(de)},[V.value?U("",!0):(f(),g("m3e-nav-rail",Xq,[o("m3e-nav-item",{"data-tab":"explorer",selected:r(i)==="explorer",onClick:d[0]||(d[0]=_=>i.value="explorer")},[d[99]||(d[99]=o("span",{slot:"icon",class:"material-symbols-rounded"},"code",-1)),d[100]||(d[100]=o("span",{slot:"selected-icon",class:"material-symbols-rounded-fill"},"code",-1)),Se(" "+p(r(t)("explorer")),1)],8,Zq),o("m3e-nav-item",{"data-tab":"tutorial",selected:r(i)==="tutorial",onClick:d[1]||(d[1]=_=>i.value="tutorial")},[d[101]||(d[101]=o("span",{slot:"icon",class:"material-symbols-rounded"},"school",-1)),d[102]||(d[102]=o("span",{slot:"selected-icon",class:"material-symbols-rounded-fill"},"school",-1)),Se(" "+p(r(t)("navTutorial")),1)],8,eR),o("m3e-nav-item",{"data-tab":"wrongbook",selected:r(i)==="wrongbook",onClick:d[2]||(d[2]=_=>i.value="wrongbook")},[d[103]||(d[103]=o("span",{slot:"icon",class:"material-symbols-rounded"},"history_edu",-1)),d[104]||(d[104]=o("span",{slot:"selected-icon",class:"material-symbols-rounded-fill"},"history_edu",-1)),Se(" "+p(r(t)("navWrongBook")),1)],8,tR),Te.value?U("",!0):(f(),g("m3e-nav-item",{key:0,"data-tab":"console",selected:r(i)==="console",onClick:d[3]||(d[3]=_=>i.value="console")},[d[105]||(d[105]=o("span",{slot:"icon",class:"material-symbols-rounded"},"terminal",-1)),d[106]||(d[106]=o("span",{slot:"selected-icon",class:"material-symbols-rounded-fill"},"terminal",-1)),Se(" "+p(r(t)("navConsole")),1),hr.value?(f(),g("span",{key:0,class:"nav-repl-badge",role:"status",title:r(t)("replRunningBadge"),"aria-label":r(t)("replRunningBadge")},null,8,sR)):U("",!0)],8,nR)),Te.value?U("",!0):(f(),g("m3e-nav-item",{key:1,"data-tab":"packages",selected:r(i)==="packages",onClick:d[4]||(d[4]=_=>i.value="packages")},[d[107]||(d[107]=o("span",{slot:"icon",class:"material-symbols-rounded"},"package_2",-1)),d[108]||(d[108]=o("span",{slot:"selected-icon",class:"material-symbols-rounded-fill"},"package_2",-1)),Se(" "+p(r(t)("navPackages")),1)],8,iR)),(f(!0),g(Ee,null,Ue(po.value,_=>(f(),g("m3e-nav-item",{key:`plugin-nav-${_.pluginId}-${_.panel.id}`,"data-tab":`plugin:${_.pluginId}:${_.panel.id}`,selected:r(i)===`plugin:${_.pluginId}:${_.panel.id}`,onClick:se=>i.value=`plugin:${_.pluginId}:${_.panel.id}`},[o("span",aR,p(_.panel.icon||"extension"),1),o("span",rR,p(_.panel.icon||"extension"),1),Se(" "+p(_.panel.title),1)],8,oR))),128)),(f(!0),g(Ee,null,Ue(ea.value,_=>(f(),g("m3e-nav-item",{key:`plugin-action-nav-${_.id}`,"data-tab":_.id,onClick:se=>ta(_.id)},[o("span",cR,p(_.icon||"extension"),1),Se(" "+p(_.title),1)],8,lR))),128)),o("m3e-nav-item",{class:"nav-rail-settings","data-tab":"settings",selected:r(i)==="settings",onClick:d[5]||(d[5]=_=>i.value="settings")},[d[109]||(d[109]=o("span",{slot:"icon",class:"material-symbols-rounded"},"settings",-1)),d[110]||(d[110]=o("span",{slot:"selected-icon",class:"material-symbols-rounded-fill"},"settings",-1)),Se(" "+p(r(t)("navSettings")),1)],8,uR)])),o("div",{class:"app-main-column",onClick:le},[V.value?U("",!0):(f(),g("div",{key:0,class:"windows-title-bar","data-tauri-drag-region":Te.value?null:""},[r(i)==="explorer"?(f(),g("div",{key:0,class:"app-top-menu-bar",onClick:d[19]||(d[19]=lt(()=>{},["stop"]))},[o("m3e-menu",pR,[o("m3e-menu-item",{onClick:d[6]||(d[6]=_=>An(null,"untitled.py"))},[d[111]||(d[111]=o("span",{slot:"icon",class:"material-symbols-rounded"},"note_add",-1)),Se(" "+p(r(t)("newFile")),1)]),o("m3e-menu-item",{onClick:d[7]||(d[7]=_=>Yn(null,"new_folder"))},[d[112]||(d[112]=o("span",{slot:"icon",class:"material-symbols-rounded"},"create_new_folder",-1)),Se(" "+p(r(t)("newFolder")),1)]),d[117]||(d[117]=o("m3e-divider",null,null,-1)),o("m3e-menu-item",{onClick:E},[d[113]||(d[113]=o("span",{slot:"icon",class:"material-symbols-rounded"},"file_open",-1)),Se(" "+p(r(t)("openFile")),1)]),o("m3e-menu-item",{onClick:H},[d[114]||(d[114]=o("span",{slot:"icon",class:"material-symbols-rounded"},"folder_open",-1)),Se(" "+p(r(t)("openFolder")),1)]),d[118]||(d[118]=o("m3e-divider",null,null,-1)),o("m3e-menu-item",{onClick:d[8]||(d[8]=_=>r(wn)&&r(as)(r(wn)))},[d[115]||(d[115]=o("span",{slot:"icon",class:"material-symbols-rounded"},"save",-1)),Se(" "+p(r(t)("save")),1)]),tt.value?(f(),g("m3e-menu-item",{key:0,onClick:d[9]||(d[9]=_=>r(Nt)&&nn(r(Nt)))},[d[116]||(d[116]=o("span",{slot:"icon",class:"material-symbols-rounded"},"download",-1)),Se(" "+p(r(t)("downloadFile")),1)])):U("",!0)]),o("m3e-menu",mR,[o("m3e-menu-item",{onClick:d[10]||(d[10]=_=>r(M)("copy"))},[d[119]||(d[119]=o("span",{slot:"icon",class:"material-symbols-rounded"},"content_copy",-1)),Se(" "+p(r(t)("copy")),1)]),o("m3e-menu-item",{onClick:d[11]||(d[11]=_=>r(M)("cut"))},[d[120]||(d[120]=o("span",{slot:"icon",class:"material-symbols-rounded"},"content_cut",-1)),Se(" "+p(r(t)("cut")),1)]),o("m3e-menu-item",{onClick:d[12]||(d[12]=_=>r(M)("paste"))},[d[121]||(d[121]=o("span",{slot:"icon",class:"material-symbols-rounded"},"content_paste",-1)),Se(" "+p(r(t)("paste")),1)]),d[124]||(d[124]=o("m3e-divider",null,null,-1)),o("m3e-menu-item",{onClick:d[13]||(d[13]=_=>r(M)("find"))},[d[122]||(d[122]=o("span",{slot:"icon",class:"material-symbols-rounded"},"search",-1)),Se(" "+p(r(t)("find")),1)]),o("m3e-menu-item",{onClick:d[14]||(d[14]=_=>r(M)("replace"))},[d[123]||(d[123]=o("span",{slot:"icon",class:"material-symbols-rounded"},"find_replace",-1)),Se(" "+p(r(t)("replace")),1)])]),o("m3e-menu",fR,[o("m3e-menu-item",{onClick:Ti},[d[125]||(d[125]=o("span",{slot:"icon",class:"material-symbols-rounded"},"restart_alt",-1)),Se(" "+p(r(t)("resetLayout")),1)]),d[131]||(d[131]=o("m3e-divider",null,null,-1)),o("m3e-menu-item",{onClick:d[15]||(d[15]=_=>r(wi)("horizontal"))},[d[126]||(d[126]=o("span",{slot:"icon",class:"material-symbols-rounded"},"splitscreen_right",-1)),Se(" "+p(r(t)("splitEditorRight")),1)]),o("m3e-menu-item",{onClick:d[16]||(d[16]=_=>r(wi)("vertical"))},[d[127]||(d[127]=o("span",{slot:"icon",class:"material-symbols-rounded"},"splitscreen_bottom",-1)),Se(" "+p(r(t)("splitEditorDown")),1)]),Te.value?U("",!0):(f(),g("m3e-menu-item",{key:0,disabled:Si(r(Jt)),onClick:d[17]||(d[17]=_=>Gs(r(Jt)))},[d[128]||(d[128]=o("span",{slot:"icon",class:"material-symbols-rounded"},"open_in_new",-1)),Se(" "+p(r(t)("detachGroupFromLayout")),1)],8,hR)),d[132]||(d[132]=o("m3e-divider",null,null,-1)),o("m3e-menu-item",{disabled:r(Ut).length<=1,onClick:d[18]||(d[18]=_=>r(ao)(r(Jt)))},[d[129]||(d[129]=o("span",{slot:"icon",class:"material-symbols-rounded"},"close",-1)),Se(" "+p(r(t)("closeEditorGroup")),1)],8,gR),o("m3e-menu-item",{onClick:Vt},[d[130]||(d[130]=o("span",{slot:"icon",class:"material-symbols-rounded"},"grid_view",-1)),Se(" "+p(r(t)("resetPaneSizes")),1)])]),o("m3e-button",vR,[o("m3e-menu-trigger",yR,p(r(t)("fileMenu")),1)]),o("m3e-button",bR,[o("m3e-menu-trigger",_R,p(r(t)("editMenu")),1)]),o("m3e-button",wR,[o("m3e-menu-trigger",xR,p(r(t)("layoutMenu")),1)])])):(f(),g("div",kR,[...d[133]||(d[133]=[o("span",null,"Python You",-1)])])),Te.value&&!V.value?(f(),g("div",TR,[d[134]||(d[134]=o("span",{class:"material-symbols-rounded web-env-icon"},"info",-1)),o("span",SR,p(r(t)("webEnvBanner")),1)])):U("",!0)],8,dR)),o("div",ER,[r(i)==="explorer"?(f(),g("div",IR,[o("div",PR,[Pe.value?(f(),g("m3e-icon-button",{key:0,size:"extra-small",title:r(t)("toggleFileTree"),onClick:d[20]||(d[20]=(..._)=>r(ve)&&r(ve)(..._))},[o("span",$R,p(r(Y)?"left_panel_open":"left_panel_close"),1)],8,CR)):U("",!0),o("m3e-icon-button",{variant:"standard",size:"extra-small",title:r(t)("newFileTooltip"),onClick:he},[...d[135]||(d[135]=[o("span",{class:"material-symbols-rounded"},"note_add",-1)])],8,qR),o("m3e-icon-button",{variant:"standard",size:"extra-small",title:r(t)("newFolderTooltip"),onClick:ce},[...d[136]||(d[136]=[o("span",{class:"material-symbols-rounded"},"create_new_folder",-1)])],8,RR),o("m3e-icon-button",{size:"extra-small",disabled:!((A=r(Nt))!=null&&A.isDirty),title:`${r(t)("save")} (Ctrl+S)`,onClick:d[21]||(d[21]=_=>r(Nt)&&r(as)(r(Nt).id))},[...d[137]||(d[137]=[o("span",{class:"material-symbols-rounded"},"save",-1)])],8,AR),o("m3e-icon-button",{size:"extra-small",class:"marginBtn",disabled:!r(j).canUndo,title:r(t)("undoTitle"),onClick:d[22]||(d[22]=_=>{var se;return(se=Tn.value)==null?void 0:se.undo()})},[...d[138]||(d[138]=[o("span",{class:"material-symbols-rounded"},"undo",-1)])],8,LR),o("m3e-icon-button",{size:"extra-small",disabled:!r(j).canRedo,title:r(t)("redoTitle"),onClick:d[23]||(d[23]=_=>{var se;return(se=Tn.value)==null?void 0:se.redo()})},[...d[139]||(d[139]=[o("span",{class:"material-symbols-rounded"},"redo",-1)])],8,zR)]),o("div",OR,[o("m3e-icon-button",{size:"extra-small",disabled:!r(Nt),title:r(t)("fontSizeIncrease"),onClick:d[24]||(d[24]=_=>r($n)(1))},[...d[140]||(d[140]=[o("span",{class:"material-symbols-rounded"},"text_increase",-1)])],8,DR),o("m3e-icon-button",{size:"extra-small",disabled:!r(Nt),title:r(t)("fontSizeDecrease"),onClick:d[25]||(d[25]=_=>r($n)(-1))},[...d[141]||(d[141]=[o("span",{class:"material-symbols-rounded"},"text_decrease",-1)])],8,MR),o("m3e-icon-button",{class:"marginBtn",size:"extra-small",disabled:!r(Nt),title:r(t)("find"),onClick:d[26]||(d[26]=_=>r(M)("find"))},[...d[142]||(d[142]=[o("span",{class:"material-symbols-rounded"},"search",-1)])],8,NR),o("m3e-icon-button",{size:"extra-small",disabled:!r(Nt),title:r(t)("replace"),onClick:d[27]||(d[27]=_=>r(M)("replace"))},[...d[143]||(d[143]=[o("span",{class:"material-symbols-rounded"},"find_replace",-1)])],8,FR),o("m3e-icon-button",{size:"extra-small",disabled:!Hl.value,title:r(t)("formatDoc"),onClick:d[28]||(d[28]=_=>{var se;return(se=Tn.value)==null?void 0:se.formatDocument()})},[...d[144]||(d[144]=[o("span",{class:"material-symbols-rounded"},"bolt_boost",-1)])],8,WR)]),go.value.length?(f(),g("div",BR,[(f(!0),g(Ee,null,Ue(go.value,_=>(f(),g("m3e-icon-button",{key:_.id,size:"extra-small",title:_.title,onClick:se=>br(_.id)},[o("span",jR,p(_.icon),1)],8,UR))),128))])):U("",!0),o("div",HR,[r(xt).isRunning.value&&r(xt).capabilities.value.interrupt!=="none"?(f(),g("m3e-button",{key:0,variant:"outlined",size:"extra-small",class:"stopBtn",width:"wide",title:r(t)("stopCode"),onClick:d[29]||(d[29]=_=>{var se;return(se=Tn.value)==null?void 0:se.stopCode()})},[d[145]||(d[145]=o("span",{slot:"icon",class:"material-symbols-rounded-fill"},"stop",-1)),Se(" "+p(r(t)("stopCode")),1)],8,GR)):(f(),g("m3e-button",{key:1,variant:"filled",size:"extra-small",class:"runBtn",width:"wide",disabled:!r(Nt),title:r(t)("runCode"),onClick:d[30]||(d[30]=_=>{var se;return(se=Tn.value)==null?void 0:se.runCode()})},[d[146]||(d[146]=o("span",{slot:"icon",class:"material-symbols-rounded-fill"},"play_arrow",-1)),Se(" "+p(r(t)("runCode")),1)],8,VR))]),o("div",KR,[o("m3e-button",{size:"extra-small",disabled:!r(ze),title:r(t)("openTutorialPane"),onClick:Es},[d[147]||(d[147]=o("span",{class:"material-symbols-rounded",slot:"icon"},"school",-1)),Se(" "+p(r(t)("tutorialEditorPaneEmptyTitle")),1)],8,QR),o("m3e-icon-button",{size:"extra-small",class:"marginBtn",title:r(t)("helpTitle"),onClick:d[31]||(d[31]=_=>O.value=!0)},[...d[148]||(d[148]=[o("span",{class:"material-symbols-rounded"},"help",-1)])],8,YR)])])):U("",!0),r(i)==="explorer"?(f(),at(Ia,{key:1,class:"workspace-split-pane",value:r($),min:0,max:55,"start-min-px":r(Fi),animated:"","onUpdate:value":r(B),onCollapse:r(N),onExpand:r(G)},{default:Xe(()=>{var _;return[o("div",{ref_key:"treePaneRef",ref:Me,class:Be(["tree-pane",{"is-collapsed":r(Y)}])},[je(uh,{ref_key:"fileTreeRef",ref:P,"workspace-items":r(v),"active-file-id":((_=r(Nt))==null?void 0:_.fileId)||null,"workspace-root":r(b),onSelectFile:tn,onToggleFolder:us,onCreateFile:An,onPrefetchFile:dn,onCreateFolder:Yn,onRenameItem:As,onDeleteItem:rt,onMoveItem:bp,onRefreshWorkspace:Ve,onShowToast:r(c),onContextmenuFiletree:d[32]||(d[32]=(se,Ae)=>R(se,"filetree",Ae))},null,8,["workspace-items","active-file-id","workspace-root","onShowToast"])],2),je(Ia,{class:"workbench-tutorial-split",orientation:"horizontal",value:r(q),min:45,max:100,"end-min-px":r(Re),animated:"","onUpdate:value":r(we),onExpand:mr},{default:Xe(()=>[o("div",{ref_key:"workbenchSplitRef",ref:Ye,class:"workbench-split-host"},[je(Ia,{orientation:"vertical",value:r(ke),max:100,"onUpdate:value":r(X)},{default:Xe(()=>[je(sy,{node:r(fn)},null,8,["node"]),o("div",{class:Be(["terminal-pane",{"is-focused":r(a)==="terminal"}]),onPointerdownCapture:d[36]||(d[36]=(...se)=>r(l)&&r(l)(...se)),onFocusin:d[37]||(d[37]=(...se)=>r(l)&&r(l)(...se))},[je(Ky,{outputs:r(I),"code-theme":r(_n),"demo-mode":!!r(_t).demoMode,onClear:d[33]||(d[33]=se=>I.value=[]),onAddConsoleOutput:d[34]||(d[34]=se=>r(I).push(se)),onContextmenuTerminal:d[35]||(d[35]=se=>R(se,"terminal",null,"run"))},null,8,["outputs","code-theme","demo-mode"]),d[149]||(d[149]=o("div",{class:"terminal-focus-ring","aria-hidden":"true"},null,-1))],34)]),_:1},8,["value","onUpdate:value"])],512),je(hE,{"topic-id":r(Wl),"code-theme":r(_n),"quiz-task":da.value,collapsed:r(ze),onCollapse:r(Ie),onReturnToQuiz:Ep,onCheckAnswer:Sp,onLoadCodeToEditor:jl,onOpenQuiz:Kn,onSelectTopic:r(Er),onContextmenuTutorial:d[38]||(d[38]=se=>R(se,"tutorial"))},null,8,["topic-id","code-theme","quiz-task","collapsed","onCollapse","onSelectTopic"])]),_:1},8,["value","end-min-px","onUpdate:value"])]}),_:1},8,["value","start-min-px","onUpdate:value","onCollapse","onExpand"])):(f(),g("main",JR,[r(i)==="tutorial"?(f(),at(qS,{key:0,ref_key:"tutorialViewRef",ref:pa,"active-topic-id-prop":r(Wl),"code-theme":r(_n),mobile:V.value,dark:r(Yt),onToggleTheme:r(Vn),onUpdateActiveTopic:r(Er),onLoadCodeToEditor:jl,onOpenEditorPane:Es,onOpenWrongbook:d[39]||(d[39]=_=>i.value="wrongbook"),onReviewFinished:w,onContextmenuTutorial:d[40]||(d[40]=_=>R(_,"tutorial"))},null,8,["active-topic-id-prop","code-theme","mobile","dark","onToggleTheme","onUpdateActiveTopic"])):r(i)==="wrongbook"?(f(),at(y2,{key:1,onOpenQuizTopic:m,onOpenTutorial:d[41]||(d[41]=_=>i.value="tutorial")})):r(i)==="console"?(f(),at(ub,{key:2,config:r(_t),logs:Pi.value,"code-theme":r(_n),onAddLog:d[42]||(d[42]=_=>Pi.value.push(_)),onClearLogs:d[43]||(d[43]=_=>Pi.value=[]),onContextmenuTerminal:d[44]||(d[44]=_=>R(_,"terminal",null,"repl"))},null,8,["config","logs","code-theme"])):r(i)==="packages"?(f(),at(x1,{key:3,"workspace-files":r(v),onAddConsoleOutput:d[45]||(d[45]=_=>r(I).push(_)),onShowToast:r(c)},null,8,["workspace-files","onShowToast"])):r(i)==="settings"?(f(),at(t$,{key:4,config:r(_t),"update-dialog-trigger":vt.value,onOpenWrongbook:d[46]||(d[46]=_=>i.value="wrongbook")},null,8,["config","update-dialog-trigger"])):Sn.value?(f(),at(o$,{key:5,"plugin-id":Sn.value.pluginId,"panel-id":Sn.value.panel.id,title:Sn.value.panel.title,icon:Sn.value.panel.icon},null,8,["plugin-id","panel-id","title","icon"])):U("",!0)]))]),V.value?U("",!0):(f(),at(eq,{key:1,"engine-label":Vs.value,"has-update":$i.value,"cursor-line":r(te).line,"cursor-col":r(te).col,"show-cursor":r(i)==="explorer"&&!!r(Nt),"plugin-items":vo.value,onOpenInterpreter:d[47]||(d[47]=_=>ls.value=!0),onNavigateToUpdate:vr,onOpenCommandPalette:d[48]||(d[48]=_=>rs.value=!0),onPluginItemClick:_r,onClick:d[49]||(d[49]=lt(()=>{},["stop"]))},null,8,["engine-label","has-update","cursor-line","cursor-col","show-cursor","plugin-items"]))]),o("div",XR,[Vo.value?(f(),g("m3e-icon-button",{key:0,id:"titlebar-fullscreen",size:"extra-small",title:uo.value?r(t)("exitFullscreen"):r(t)("enterFullscreen"),onClick:gr},[o("span",eA,p(uo.value?"fullscreen_exit":"fullscreen"),1)],8,ZR)):U("",!0),Te.value?U("",!0):(f(),g("m3e-icon-button",{key:1,id:"titlebar-minimize",size:"extra-small",title:r(t)("minimize"),onClick:d[50]||(d[50]=(..._)=>r(qu)&&r(qu)(..._))},[...d[150]||(d[150]=[o("span",{class:"material-symbols-rounded"},"minimize",-1)])],8,tA)),Te.value?U("",!0):(f(),g("m3e-icon-button",{key:2,id:"titlebar-maximize",size:"extra-small",title:re.value?r(t)("restoreWindow"):r(t)("maximize"),onClick:Le},[o("span",sA,p(re.value?"select_window":"crop_7_5"),1)],8,nA)),Te.value?U("",!0):(f(),g("m3e-icon-button",{key:3,id:"titlebar-close",size:"extra-small",title:r(t)("close"),onClick:d[51]||(d[51]=(..._)=>r(Ru)&&r(Ru)(..._))},[...d[151]||(d[151]=[o("span",{class:"material-symbols-rounded"},"close",-1)])],8,iA))]),je(xq,{show:De.value,status:r(t)(Ge.value)},null,8,["show","status"]),je(gn,{open:oe.value,onCancel:d[53]||(d[53]=_=>oe.value=!1),onClosed:d[54]||(d[54]=_=>oe.value=!1)},{header:Xe(()=>[o("span",oA,[d[152]||(d[152]=o("span",{class:"material-symbols-rounded m3e-dialog-icon is-danger"},"warning",-1)),o("span",aA,p(r(t)("confirmDeleteTitle")),1)])]),actions:Xe(()=>[o("div",lA,[o("m3e-button",{variant:"text",size:"small",onClick:d[52]||(d[52]=_=>oe.value=!1)},p(r(t)("cancel")),1),o("m3e-button",{class:"dialog-danger-btn",variant:"filled",size:"small",onClick:wo},p(r(t)("delete")),1)])]),default:Xe(()=>[o("p",rA,p(bt.value),1)]),_:1},8,["open"]),je(gn,{open:r(to).isOpen,onCancel:r(Bs),onClosed:r(Bs)},{header:Xe(()=>[o("span",cA,[d[153]||(d[153]=o("span",{class:"material-symbols-rounded m3e-dialog-icon"},"save",-1)),o("span",uA,p(r(t)("unsavedChangesTitle")),1)])]),actions:Xe(()=>[o("div",pA,[o("m3e-button",{variant:"text",size:"small",onClick:d[55]||(d[55]=(..._)=>r(Bs)&&r(Bs)(..._))},p(r(t)("cancel")),1),o("m3e-button",{variant:"outlined",size:"small",onClick:d[56]||(d[56]=(..._)=>r(oo)&&r(oo)(..._))},p(r(t)("dontSave")),1),o("m3e-button",{variant:"filled",size:"small",onClick:d[57]||(d[57]=(..._)=>r(bi)&&r(bi)(..._))},p(r(t)("save")),1)])]),default:Xe(()=>[o("p",dA,p(r(t)("unsavedChangesMsg").replace("{name}",r(to).tabName)),1)]),_:1},8,["open","onCancel","onClosed"]),je(gn,{open:!!r(gi),onCancel:r(_i),onClosed:r(_i)},{header:Xe(()=>[o("span",mA,[d[154]||(d[154]=o("span",{class:"material-symbols-rounded m3e-dialog-icon is-danger"},"sync_problem",-1)),o("span",fA,p(r(t)("conflictTitle")),1)])]),actions:Xe(()=>[o("div",gA,[o("m3e-button",{variant:"text",size:"small",onClick:d[58]||(d[58]=(..._)=>r(_i)&&r(_i)(..._))},p(r(t)("cancel")),1),o("m3e-button",{variant:"filled",size:"small",onClick:d[59]||(d[59]=(..._)=>r(kn)&&r(kn)(..._))},p(r(t)("conflictOverwrite")),1)])]),default:Xe(()=>{var _;return[o("p",hA,p(r(n)("conflictMsg",{name:((_=r(gi))==null?void 0:_.name)||""})),1)]}),_:1},8,["open","onCancel","onClosed"]),je(gn,{open:!!r(es),onCancel:d[63]||(d[63]=_=>r(qo)(!1)),onClosed:d[64]||(d[64]=_=>r(qo)(!1))},{header:Xe(()=>{var _,se;return[o("span",vA,[o("span",yA,p((_=r(es))!=null&&_.canInstall?"download":"block"),1),o("span",bA,p((se=r(es))!=null&&se.canInstall?r(t)("depsConfirmTitle"):r(t)("depsUnsupportedTitle")),1)])]}),actions:Xe(()=>{var _,se;return[o("div",TA,[o("m3e-button",{variant:"text",size:"small",onClick:d[60]||(d[60]=Ae=>r(qo)(!1))},p((_=r(es))!=null&&_.canInstall?r(t)("cancel"):r(t)("helpGotIt")),1),(se=r(es))!=null&&se.canInstall?(f(),g("m3e-button",{key:0,variant:"filled",size:"small",onClick:d[61]||(d[61]=Ae=>r(qo)(!0))},p(r(t)("depsConfirmInstall")),1)):r(me).available()?(f(),g("m3e-button",{key:1,variant:"outlined",size:"small",onClick:d[62]||(d[62]=(...Ae)=>r(bo)&&r(bo)(...Ae))},[d[155]||(d[155]=o("span",{slot:"icon",class:"material-symbols-rounded"},"download",-1)),Se(" "+p(r(t)("depsInstallPython")),1)])):U("",!0)])]}),default:Xe(()=>{var _,se;return[(_=r(es))!=null&&_.canInstall?(f(),g(Ee,{key:0},[o("p",_A,p(r(n)("depsConfirmMsg",{packages:r(es).packages.join("、")})),1),o("p",wA,p(r(t)("pkgConfirmRisk")),1)],64)):(f(),g(Ee,{key:1},[o("p",xA,p(r(t)("depsUnsupportedMsg").replace("{packages}",((se=r(es))==null?void 0:se.packages.join("、"))||"")),1),o("p",kA,p(Te.value?r(t)("depsUnsupportedHintWeb"):r(t)("depsUnsupportedHint")),1)],64))]}),_:1},8,["open"]),je(gn,{class:"interpreter-dialog",open:r(ls),onCancel:d[71]||(d[71]=_=>ls.value=!1),onClosed:d[72]||(d[72]=_=>ls.value=!1)},{header:Xe(()=>[o("span",SA,[d[156]||(d[156]=o("span",{class:"material-symbols-rounded m3e-dialog-icon"},"terminal",-1)),o("span",EA,p(r(t)("interpreter")),1)])]),actions:Xe(()=>[o("div",jA,[r(me).available()?(f(),g("m3e-button",{key:0,variant:"outlined",size:"small",onClick:d[69]||(d[69]=(..._)=>r(yo)&&r(yo)(..._))},[d[159]||(d[159]=o("span",{slot:"icon",class:"material-symbols-rounded"},"add",-1)),Se(" "+p(r(t)("interpreterAdd")),1)])):U("",!0),o("m3e-button",{variant:"filled",size:"small",onClick:d[70]||(d[70]=_=>ls.value=!1)},p(r(t)("helpGotIt")),1)])]),default:Xe(()=>[o("div",IA,[o("p",PA,p(r(wr)||Vs.value||r(t)("engineLabelDefault")),1),Te.value?(f(),g("p",CA,p(r(t)("interpreterWebOnly")),1)):U("",!0),Te.value?U("",!0):(f(),g("m3e-select",{key:1,class:"theme-select",onChange:d[65]||(d[65]=(..._)=>r(na)&&r(na)(..._))},[o("m3e-option",{value:"auto",selected:!r(_t).interpreter||r(_t).interpreter==="auto"},p(r(t)("interpreterAuto")),9,$A),o("m3e-option",{value:"pyodide",selected:r(_t).interpreter==="pyodide"},p(r(t)("interpreterPyodide")),9,qA),o("m3e-optgroup",null,[o("span",RA,p(r(t)("interpreterLocal")),1),(f(!0),g(Ee,null,Ue(r(it).versions.value,_=>(f(),g("m3e-option",{key:_.id,value:_.id,selected:r(_t).interpreter===_.id},[o("span",LA,[o("span",null,p(_.label),1),_.path?(f(),g("span",zA,p(_.path),1)):U("",!0)])],8,AA))),128))])],32)),r(xr)?(f(),g("div",OA,[o("m3e-list",DA,[o("m3e-list-item",null,[d[157]||(d[157]=o("span",{slot:"leading",class:"material-symbols-rounded"},"warning",-1)),Se(" "+p(r(t)("pythonGuideTitle"))+" ",1),o("span",MA,p(r(Rs)),1)]),o("div",NA,[o("m3e-select",{class:"python-guide-select",disabled:r(qs)!=="idle",onChange:d[66]||(d[66]=(..._)=>r(oa)&&r(oa)(..._))},[(f(!0),g(Ee,null,Ue(r(ia),_=>(f(),g("m3e-option",{key:_,value:_,selected:r(Ri)===_}," Python "+p(_),9,WA))),128))],40,FA),r(qs)==="idle"?(f(),g("m3e-button",{key:0,class:"python-guide-primary",variant:"filled",size:"small",disabled:!r(Ri),onClick:d[67]||(d[67]=(..._)=>r(Bn)&&r(Bn)(..._))},[d[158]||(d[158]=o("span",{slot:"icon",class:"material-symbols-rounded"},"download",-1)),Se(" "+p(r(t)("pythonGuideDownload")),1)],8,BA)):r(qs)==="installing"?(f(),g("m3e-button",{key:1,class:"python-guide-secondary",variant:"outlined",size:"small",onClick:d[68]||(d[68]=(..._)=>r(_o)&&r(_o)(..._))},p(r(t)("pythonGuideRescan")),1)):(f(),g("span",UA,p(r(sa)===null?r(t)("pythonGuideDownloading"):r(sa)+"%"),1))])])])):U("",!0)])]),_:1},8,["open"]),je(gn,{open:r(ca).isOpen,onCancel:d[74]||(d[74]=_=>r(ca).isOpen=!1),onClosed:d[75]||(d[75]=_=>r(ca).isOpen=!1)},{header:Xe(()=>[o("span",HA,[d[160]||(d[160]=o("span",{class:"material-symbols-rounded m3e-dialog-icon"},"task_alt",-1)),o("span",GA,p(r(t)("quizCompareTitle")),1)])]),actions:Xe(()=>[o("div",iL,[o("m3e-button",{variant:"filled",size:"small",onClick:d[73]||(d[73]=_=>r(ca).isOpen=!1)},p(r(t)("helpGotIt")),1)])]),default:Xe(()=>[o("div",VA,[o("div",KA,[o("p",QA,p(r(t)("quizExpectedTitle")),1),o("div",YA,[(f(!0),g(Ee,null,Ue(r(Bl),_=>(f(),g("div",{key:_.i,class:Be(["quiz-compare-line",{diff:_.diff}])},[o("span",JA,p(_.i+1),1),o("span",XA,p(_.expected),1)],2))),128))])]),o("div",ZA,[o("p",eL,p(r(t)("quizActualTitle")),1),o("div",tL,[(f(!0),g(Ee,null,Ue(r(Bl),_=>(f(),g("div",{key:_.i,class:Be(["quiz-compare-line",{diff:_.diff}])},[o("span",nL,p(_.i+1),1),o("span",sL,p(_.actual),1)],2))),128))])])])]),_:1},8,["open"]),je(gn,{open:cs.value,onCancel:d[77]||(d[77]=_=>cs.value=!1),onClosed:d[78]||(d[78]=_=>cs.value=!1)},{header:Xe(()=>[o("span",oL,[d[161]||(d[161]=o("span",{class:"material-symbols-rounded m3e-dialog-icon"},"school",-1)),o("span",aL,p(r(t)("welcomeDialogTitle")),1)])]),actions:Xe(()=>[o("div",uL,[o("m3e-button",{variant:"text",size:"small",onClick:d[76]||(d[76]=_=>cs.value=!1)},p(r(t)("enterWorkspace")),1),o("m3e-button",{variant:"filled",size:"small",onClick:ra},p(r(t)("startLearning")),1)])]),default:Xe(()=>[o("m3e-content-pane",rL,[o("div",lL,[o("p",cL,p(r(t)("welcomeDialogText")),1)])])]),_:1},8,["open"]),je(gn,{open:O.value,onCancel:d[80]||(d[80]=_=>O.value=!1),onClosed:d[81]||(d[81]=_=>O.value=!1)},{header:Xe(()=>[o("span",dL,[d[162]||(d[162]=o("span",{class:"material-symbols-rounded m3e-dialog-icon"},"help",-1)),o("span",pL,p(r(t)("helpTitle")),1)])]),actions:Xe(()=>[o("div",CL,[o("m3e-button",{variant:"filled",size:"small",onClick:d[79]||(d[79]=_=>O.value=!1)},p(r(t)("helpGotIt")),1)])]),default:Xe(()=>[o("m3e-content-pane",mL,[o("div",fL,[o("section",null,[o("h4",hL,p(r(t)("helpBasicsTitle")),1),o("p",gL,p(r(t)("helpBasicsText")),1)]),o("section",null,[o("h4",vL,p(r(t)("helpShortcutsTitle")),1),o("p",yL,p(r(t)("helpShortcutsText")),1)]),Te.value?U("",!0):(f(),g("section",bL,[o("h4",_L,p(r(t)("helpConsoleTitle")),1),o("p",wL,p(r(t)("helpConsoleText")),1)])),Te.value?U("",!0):(f(),g("section",xL,[o("h4",kL,p(r(t)("helpPackagesTitle")),1),o("p",TL,p(r(t)("helpPackagesText")),1)])),o("section",null,[o("h4",SL,p(r(t)("helpTutorialTitle")),1),o("p",EL,p(r(t)("helpTutorialText")),1)]),o("section",null,[o("h4",IL,p(r(t)("helpSettingsTitle")),1),o("p",PL,p(r(t)("helpSettingsText")),1)])])])]),_:1},8,["open"]),je(Aq,{visible:F.value.visible,x:F.value.x,y:F.value.y,type:F.value.type,"target-item":F.value.targetItem,"tab-target":F.value.tabTarget,"tab-group-id":F.value.tabGroupId,"format-disabled":!Hl.value,"web-mode":Te.value,"plugin-items":$s.value,onClose:fe,onCopy:D,onCut:d[82]||(d[82]=_=>r(M)("cut")),onPaste:d[83]||(d[83]=_=>r(M)("paste")),onFind:d[84]||(d[84]=_=>r(M)("find")),onReplace:d[85]||(d[85]=_=>r(M)("replace")),onFormat:d[86]||(d[86]=_=>{var se;return(se=Tn.value)==null?void 0:se.formatDocument()}),onCommandPalette:d[87]||(d[87]=_=>rs.value=!0),onTabSave:d[88]||(d[88]=_=>F.value.tabTarget&&r(as)(F.value.tabTarget.tabId)),onTabClose:d[89]||(d[89]=_=>F.value.tabTarget&&r(io)(F.value.tabTarget.tabId,F.value.tabTarget.groupId)),onTabDetach:d[90]||(d[90]=_=>F.value.tabTarget&&Gs(F.value.tabTarget.groupId)),onTabSplit:Rp,onGroupDetach:d[91]||(d[91]=_=>F.value.tabGroupId&&Gs(F.value.tabGroupId)),onGroupSplit:Ap,onGroupClose:d[92]||(d[92]=_=>F.value.tabGroupId&&r(ao)(F.value.tabGroupId)),onNewFile:d[93]||(d[93]=_=>{var se;return An((se=F.value.targetItem)!=null&&se.isFolder?F.value.targetItem.id:null,"untitled.py")}),onNewFolder:d[94]||(d[94]=_=>{var se;return Yn((se=F.value.targetItem)!=null&&se.isFolder?F.value.targetItem.id:null,"new_folder")}),onRename:d[95]||(d[95]=_=>{var se;return(se=P.value)==null?void 0:se.startRename(_)}),onDelete:d[96]||(d[96]=_=>rt(_)),onRun:d[97]||(d[97]=_=>Js(_)),onRevealInExplorer:Oe,onPluginAction:En},null,8,["visible","x","y","type","target-item","tab-target","tab-group-id","format-disabled","web-mode","plugin-items"]),je(gq,{open:rs.value,commands:Zo.value,onClose:d[98]||(d[98]=_=>rs.value=!1)},null,8,["open","commands"]),o("input",{ref_key:"openFileInputRef",ref:ne,type:"file",accept:".py,.txt,.json,.md",style:{display:"none"},onChange:xe},null,544),o("input",{ref_key:"openFolderInputRef",ref:ie,type:"file",style:{display:"none"},webkitdirectory:"",directory:"",onChange:xe},null,544)],10,Jq)}}}),qL=pt($L,[["__scopeId","data-v-1a6a2199"]]),yp=Hp(qL);yp.use(Gp());yp.mount("#root");
