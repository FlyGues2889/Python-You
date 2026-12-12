import{_ as j,p as $e}from"./index.web-Bf6U6Asq.js";import{r as z,a as xe,d as G,b as Ce,w as se,o as r,c,u as t,e,f as Ae,v as De,F as R,g as H,t as s,h as x,i as f,n as W,j as q,k as P,l as Ee,m as Le,p as ze,q as pe,s as Ie}from"./vendor-vue-dSZUUT-1.js";import"./vendor-m3e-Ael20cWA.js";const Re=["zh","en"],be="python_you_locale",ie=n=>{const l=(n??"").trim().toLowerCase();return l?l.startsWith("en")?"en":l.startsWith("zh")?"zh":null:null},We=()=>{try{return ie(new URLSearchParams(location.search).get("lang"))}catch{return null}},He=()=>{try{return ie(localStorage.getItem(be))}catch{return null}},Oe=()=>We()??He()??ie(navigator.language)??"zh",O=z(Oe()),ye={docLabel:"文档",titleLanding:"Python You",titleDownload:"下载 · Python You",titleDocsHome:"Python You · 文档",titleDocsPage:"{page} · Python You 文档",toggleToDark:"切换到暗色",toggleToLight:"切换到亮色",switchLanguage:"切换语言",openWeb:"打开网页端",openWebTitle:"打开网页端",githubRepo:"GitHub 仓库",openDocs:"打开目录",closeDocs:"关闭目录",docsAria:"文档目录",drawerAria:"关闭目录",readingTime:"阅读约 {minutes} 分钟",pageNavAria:"翻页",tocHomeLabel:"本站",tocTitle:"本页目录",downloadDesktop:"下载桌面端",siteNavAria:"站点导航",navDocs:"文档",navDownload:"下载",navWeb:"网页端",heroSubtitle:"装完就能运行 Python 的编辑器",heroDesc:"内置 Pyodide，不装 Python 也能运行示例；装了 Python 就优先用本机的。教程、测验和编辑器在同一个窗口。",heroStartReading:"开始阅读文档",platform:"Windows 10 / 11（64 位）",heroAlt:"Python You 桌面端界面：左侧文件树、中间编辑器与终端、右侧教程正文",featuresAria:"主要特性",galleryAria:"界面预览",shotQuizAlt:"教程与测验界面：题目、选项与提交按钮",shotPluginsAlt:"插件与设置界面：插件列表、主题与解释器配置",shotQuizCaption:"教程与测验",shotPluginsCaption:"插件与设置",closingTitle:"先试试网页端在线编辑",closingText:"不用安装，浏览器打开就能运行示例、做测验。想装在电脑上，再去文档里看安装步骤。",closingRepoLink:"GitHub 仓库",license:"开源许可",downloadTitle:"下载 Python You",downloadLede:"安装包发布在 GitHub Releases，装完不用另外装 Python。",downloadGoGithub:"去 GitHub 下载",downloadUseWeb:"不想安装，用网页端",signingTitle:"代码签名",signingText:"桌面端安装包由 SignPath.io 提供免费代码签名，证书由 SignPath Foundation 签发。",otherWaysTitle:"其他获取方式",webEntryLabel:"网页端",webEntryText:"不用安装，浏览器打开就能用。",sourceEntryLabel:"源码",sourceEntryText:"仓库里有构建步骤，可以自己打包。",downloadNotePrefix:"安装步骤和首次启动的说明，在",downloadNoteSuffix:"里。",treeSearchPlaceholder:"搜索文档",treeSearchAria:"搜索文档",treeEmpty:"没有匹配的页面"},Ne={docLabel:"Docs",titleLanding:"Python You",titleDownload:"Download · Python You",titleDocsHome:"Python You · Docs",titleDocsPage:"{page} · Python You Docs",toggleToDark:"Switch to dark",toggleToLight:"Switch to light",switchLanguage:"Switch language",openWeb:"Open web app",openWebTitle:"Open the web app",githubRepo:"GitHub repository",openDocs:"Open the docs menu",closeDocs:"Close the docs menu",docsAria:"Documentation navigation",drawerAria:"Close the docs menu",readingTime:"About {minutes} min read",pageNavAria:"Page navigation",tocHomeLabel:"This site",tocTitle:"On this page",downloadDesktop:"Download for desktop",siteNavAria:"Site navigation",navDocs:"Docs",navDownload:"Download",navWeb:"Web app",heroSubtitle:"A Python editor that runs the moment you install it",heroDesc:"Pyodide is built in, so examples run without installing Python; when Python is installed, the local interpreter is used first. Tutorials, quizzes, and the editor share one window.",heroStartReading:"Read the docs",platform:"Windows 10 / 11 (64-bit)",heroAlt:"The Python You desktop interface: File Tree on the left, editor and console in the middle, tutorial article on the right",featuresAria:"Key features",galleryAria:"Interface previews",shotQuizAlt:"The tutorial and quiz interface: question, options, and submit button",shotPluginsAlt:"The plugins and settings interface: plugin list, themes, and interpreter configuration",shotQuizCaption:"Tutorials and quizzes",shotPluginsCaption:"Plugins and settings",closingTitle:"Try the editor in your browser first",closingText:"Nothing to install — open it in a browser to run examples and take quizzes. To put it on your machine, the docs walk through installation.",closingRepoLink:"GitHub repository",license:"Open-source license",downloadTitle:"Download Python You",downloadLede:"Installers are published on GitHub Releases, and you do not need to install Python separately.",downloadGoGithub:"Get it on GitHub",downloadUseWeb:"Skip the install — use the web app",signingTitle:"Code signing",signingText:"The desktop installer is code-signed for free by SignPath.io, with a certificate issued by the SignPath Foundation.",otherWaysTitle:"Other ways to get it",webEntryLabel:"Web app",webEntryText:"Nothing to install; it runs in any modern browser.",sourceEntryLabel:"Source",sourceEntryText:"The repository documents the build steps if you want to package it yourself.",downloadNotePrefix:"Setup steps and first-launch notes are in",downloadNoteSuffix:".",treeSearchPlaceholder:"Search docs",treeSearchAria:"Search docs",treeEmpty:"No matching pages"},qe={zh:ye,en:Ne},Ge={zh:{lang:"zh-CN",description:"Python You：Windows 上的 Python 编辑器与教程，装完就能运行示例；不想装，可以在浏览器里直接试用。",ogDescription:"Windows 上的 Python 编辑器：内置运行环境、教程与测验；也可以直接在浏览器里用。"},en:{lang:"en",description:"Python You: a Python editor and tutorial app for Windows — run examples right after install, or try it in the browser with nothing to set up.",ogDescription:"A Python editor for Windows with a built-in runtime, tutorials, and quizzes; or use it straight from your browser."}},fe=n=>{if(typeof document>"u")return;const l=Ge[n];document.documentElement.lang=l.lang;const h=document.querySelector('meta[name="description"]');h&&h.setAttribute("content",l.description);const w=document.querySelector('meta[property="og:description"]');w&&w.setAttribute("content",l.ogDescription);const b=document.querySelector('meta[property="og:locale"]');b&&b.setAttribute("content",n==="zh"?"zh_CN":"en_US")};function we(){return O.value}function ve(n,l=!0){if(Re.includes(n)){if(O.value=n,fe(n),l)try{localStorage.setItem(be,n)}catch{}try{const h=new URL(location.href);h.searchParams.set("lang",n),history.replaceState(history.state,"",`${h.pathname}${h.search}${h.hash}`)}catch{}}}function Fe(){ve(O.value==="zh"?"en":"zh")}function o(n){return qe[O.value][n]??ye[n]??n}function ne(n,l){return Object.entries(l).reduce((h,[w,b])=>h.split(`{${w}}`).join(String(b)),o(n))}fe(O.value);function Q(){return{locale:xe(O),t:o,tf:ne,setLocale:ve,toggleLocale:Fe,getLocale:we}}const Ye=["aria-label"],Me={class:"tree-search"},Ue=["placeholder","aria-label"],Ve={class:"tree-scroll"},je={key:0,class:"tree-list"},Qe=["open","onOpening","onClosing"],Be={slot:"leading",class:"material-symbols-rounded-fill"},Ke={class:"tree-name"},Je={slot:"items",class:"tree-children"},Ze=["aria-current","onClick"],Xe={class:"tree-name"},et={class:"result-label"},tt={class:"tree-list"},ot=["aria-current","onClick"],st={class:"tree-name"},nt={key:0,class:"tree-empty"},ue="python_you_doc_tree",it=G({__name:"DocTree",props:{groups:{},pages:{},activeId:{}},emits:["select"],setup(n,{emit:l}){const h=n,w=l,b=z(""),v=Ce(_());function _(){try{const y=localStorage.getItem(ue);if(!y)return{};const u=JSON.parse(y);if(!u||typeof u!="object")return{};const a={};for(const[g,I]of Object.entries(u))typeof I=="boolean"&&(a[g]=I);return a}catch{return{}}}const A=()=>{try{localStorage.setItem(ue,JSON.stringify({...v}))}catch{}},S=y=>v[y]??!0,m=(y,u)=>{S(y)!==u&&(v[y]=u,A())};se(()=>h.activeId,()=>{var u;const y=(u=h.pages.find(a=>a.id===h.activeId))==null?void 0:u.group;y&&!S(y)&&m(y,!0)},{immediate:!0});const k=f(()=>{const y=b.value.trim().toLowerCase();return h.groups.map(u=>({...u,pages:h.pages.filter(a=>a.group===u.id&&(!y||`${a.title} ${a.summary}`.toLowerCase().includes(y)))})).filter(u=>u.pages.length>0)});return(y,u)=>(r(),c("nav",{class:"doc-tree","aria-label":t(o)("docsAria")},[e("div",Me,[e("m3e-search-bar",{clearable:"",onClear:u[1]||(u[1]=a=>b.value="")},[u[2]||(u[2]=e("span",{slot:"leading",class:"material-symbols-rounded"},"search",-1)),Ae(e("input",{slot:"input","onUpdate:modelValue":u[0]||(u[0]=a=>b.value=a),placeholder:t(o)("treeSearchPlaceholder"),"aria-label":t(o)("treeSearchAria")},null,8,Ue),[[De,b.value]])],32)]),e("div",Ve,[b.value.trim()?(r(),c(R,{key:1},[(r(!0),c(R,null,H(k.value,a=>(r(),c("div",{key:a.id,class:"tree-result"},[e("p",et,s(a.label),1),e("m3e-action-list",tt,[(r(!0),c(R,null,H(a.pages,g=>(r(),c("m3e-list-action",{key:g.id,class:W(["tree-row",{"is-active":g.id===n.activeId}]),"aria-current":g.id===n.activeId?"page":void 0,onClick:I=>w("select",g.id)},[e("span",{slot:"leading",class:W(g.id===n.activeId?"material-symbols-rounded-fill":"material-symbols-rounded")},s(g.icon),3),e("span",st,s(g.title),1)],10,ot))),128))])]))),128)),k.value.length===0?(r(),c("p",nt,s(t(o)("treeEmpty")),1)):x("",!0)],64)):(r(),c("m3e-action-list",je,[(r(!0),c(R,null,H(k.value,a=>(r(),c("m3e-expandable-list-item",{key:a.id,class:"tree-group",open:S(a.id),onOpening:g=>m(a.id,!0),onClosing:g=>m(a.id,!1)},[e("span",Be,s(S(a.id)?"folder_open":"folder"),1),e("span",Ke,s(a.label),1),e("div",Je,[(r(!0),c(R,null,H(a.pages,g=>(r(),c("m3e-list-action",{key:g.id,class:W(["tree-row",{"is-active":g.id===n.activeId}]),"aria-current":g.id===n.activeId?"page":void 0,onClick:I=>w("select",g.id)},[e("span",{slot:"leading",class:W(g.id===n.activeId?"material-symbols-rounded-fill":"material-symbols-rounded")},s(g.icon),3),e("span",Xe,s(g.title),1)],10,Ze))),128))])],40,Qe))),128))]))])],8,Ye))}}),at=j(it,[["__scopeId","data-v-8575b06f"]]),dt=["aria-label"],rt=["aria-pressed"],lt=["aria-pressed"],ct=G({__name:"LangSwitch",setup(n){const{locale:l,setLocale:h,t:w}=Q();return(b,v)=>(r(),c("div",{class:"lang-switch",role:"group","aria-label":t(w)("switchLanguage")},[e("button",{type:"button",class:W(["lang-option",{"is-active":t(l)==="zh"}]),"aria-pressed":t(l)==="zh",onClick:v[0]||(v[0]=_=>t(h)("zh"))},"中文",10,rt),e("button",{type:"button",class:W(["lang-option",{"is-active":t(l)==="en"}]),"aria-pressed":t(l)==="en",onClick:v[1]||(v[1]=_=>t(h)("en"))},"English",10,lt)],8,dt))}}),V=j(ct,[["__scopeId","data-v-26527dd6"]]),$="https://github.com/flygues2889/Python-You",B=`${$}/releases/latest`,E=(n,l)=>`<a href="${n}">${l}</a>`,ht=[{id:"start",label:"Start"},{id:"usage",label:"Usage"},{id:"extend",label:"Extend"},{id:"reference",label:"Reference"}],ke=[{name:"Python Tutorials",stages:6,topics:65,desc:"Syntax basics, containers, control flow, functions and objects, standard library, data visualization"},{name:"Python Reference",stages:4,topics:17,desc:"Language cheat sheet, container methods, standard library API, command line and tools"},{name:"Databases",stages:2,topics:10,desc:"SQLite basics, creating tables and CRUD, parameterized queries, sorting and aggregation"},{name:"Web Scraping and Data Analysis",stages:2,topics:11,desc:"pandas Series / DataFrame, reading and writing CSV, HTTP requests and parsing"},{name:"Web",stages:2,topics:11,desc:"HTTP basics, URLs and status codes, JSON and REST, calling APIs"},{name:"Automation",stages:2,topics:11,desc:"pathlib and batch file processing, CSV summaries, scheduled tasks, logging"}],pt=[{icon:"rocket_launch",title:"Runs out of the box",text:"Pyodide ships with the installer, so examples run without installing Python."},{icon:"memory",title:"Picks the interpreter for you",text:"Uses your local Python when it is installed, the built-in engine otherwise; if neither works, it says why."},{icon:"menu_book",title:"Tutorials and quizzes",text:"6 series with 125 topics, each article followed by its own quiz."},{icon:"extension",title:"Plugins",text:"Add tutorials, quizzes, themes, and commands; every permission a plugin needs is declared in its manifest."}],ut=[{id:"home",group:"start",title:"Overview",icon:"home",summary:"A Windows desktop Python IDE with tutorials, quizzes, and code execution built in; there is also a web app you can use straight in the browser.",body:`
<section>
  <h2>What it is</h2>
  <p>A Windows desktop IDE for people learning Python. Tauri 2 + Vue 3 + TypeScript, with a hand-written editor: you can read tutorials, run examples, and take quizzes without installing Python on your machine.</p>
  <ul>
    <li><strong>Desktop</strong>: real file system, local interpreter, pip, plugins, self-update.</li>
    <li><strong>Web app</strong>: the same front end, running on Pyodide in the browser, with the workspace stored in localStorage.</li>
    <li><strong>This site</strong>: the product site and documentation, source in <code>docs/site/</code>, sharing the theme and components from <code>src/</code>.</li>
  </ul>
</section>

<section>
  <h2>Execution engine</h2>
  <p>Chosen in this order: local Python subprocess → Pyodide (WASM worker). If neither is available the app reports that no engine is available and does not drop into Demo Mode on its own (Demo Mode is turned on manually in Settings). Engine selection, the concurrency gate, stdin routing, and failure classification all live in <code>src/engine/orchestrator.ts</code>.</p>
</section>

<section>
  <h2>Built-in content</h2>
  <table class="doc-table">
    <thead><tr><th>Series</th><th>Stages</th><th>Topics</th><th>Content</th></tr></thead>
    <tbody>
      ${ke.map(n=>`<tr><td>${n.name}</td><td>${n.stages}</td><td>${n.topics}</td><td>${n.desc}</td></tr>`).join("")}
    </tbody>
  </table>
  <p>The quizzes total 75 sets and 283 questions, covering single choice, multiple choice, fill-in-the-blank, ordering, and code questions.</p>
</section>

<section>
  <h2>Where to start</h2>
  <ul>
    <li>First time here: ${E("#/download","Download and install")} → ${E("#/quickstart","Quick start")}.</li>
    <li>Want to see the interface first: ${E("./web/","open the web app")} — tutorials, quizzes, and the editor all run in the browser.</li>
    <li>Writing plugins: ${E("#/plugins","Plugins")} covers manifests, permissions, and extension points.</li>
  </ul>
</section>
`},{id:"download",group:"start",title:"Download and install",icon:"download",summary:"The desktop installer, the web app entry point, and what gets created on first launch.",body:`
<section>
  <h2>Desktop</h2>
  <p>Download the latest installer from ${E(B,"GitHub Releases")} and run it through the wizard. The app is a 64-bit Windows 10 / 11 build packaged with Tauri 2; most of the installed size is the bundled Pyodide runtime.</p>
  <p>Update checks are built in: when a new version exists the app shows the release notes, downloads it, and swaps it in on the next launch — no manual uninstall.</p>
</section>

<section>
  <h2>Web app</h2>
  <p>Just open the ${E("./web/","web app")}; nothing to install. A reasonably recent Chrome, Edge, Firefox, or Safari is recommended. The first load downloads the WebAssembly runtime; after that the browser cache takes over.</p>
  <m3e-callout variant="surface">
    <p>The web app's workspace is a virtual workspace inside the browser, with code kept in local machine localStorage — clearing browser data deletes it too. Export anything important to disk from the File menu.</p>
  </m3e-callout>
</section>

<section>
  <h2>First launch</h2>
  <ul>
    <li>The desktop app creates a default workspace in its app data directory and generates sample files, ready to run.</li>
    <li>A <code>plugins/</code> directory next to the workspace holds plugins and is created on first launch.</li>
    <li>To work in a folder of your own, use File → Open Folder; switching workspaces does not clear the previous directory.</li>
  </ul>
</section>

<section>
  <h2>System requirements</h2>
  <table class="doc-table">
    <thead><tr><th>Item</th><th>Requirement</th></tr></thead>
    <tbody>
      <tr><td>Desktop OS</td><td>Windows 10 / 11 (64-bit)</td></tr>
      <tr><td>Desktop, optional</td><td>An installed Python 3.x (for switching to the local interpreter)</td></tr>
      <tr><td>Web app browser</td><td>A modern browser with WebAssembly and ES module support</td></tr>
      <tr><td>Disk</td><td>The desktop app must hold the bundled Pyodide runtime and any installed packages</td></tr>
    </tbody>
  </table>
</section>

<section>
  <h2>Code signing</h2>
  <p>The desktop installer is code-signed for free by SignPath.io, with a certificate issued by the SignPath Foundation.</p>
</section>
`},{id:"quickstart",group:"start",title:"Quick start",icon:"rocket_launch",summary:"Run your first script in three minutes and see how local Python and Pyodide relate.",body:`
<section>
  <h2>Open the app</h2>
  <p>The desktop app opens into the default workspace; the web app creates a virtual workspace first. The left navigation runs Learn, File Tree, Packages (desktop only), Console (desktop only), then Settings.</p>
</section>

<section>
  <h2>Run your first script</h2>
  <ol>
    <li>Select <code>main.py</code> in the File Tree, or click New File in the toolbar.</li>
    <li>Type some code in the editor, for example <code>print("hello")</code>.</li>
    <li>Click Run in the toolbar or press <kbd>F5</kbd>; output appears in the console below. Programs that read input take it from the console directly.</li>
  </ol>
  <pre class="code-block"><code>for i in range(3):
    print(i, "Python You")</code></pre>
</section>

<section>
  <h2>How the engine is chosen</h2>
  <p>You never pick an engine before running; the app chooses in this order:</p>
  <ul>
    <li><strong>Local Python</strong>: used when an installed interpreter is detected; gives you the full standard library and pip packages, with program input going through subprocess stdin.</li>
    <li><strong>Pyodide</strong>: CPython compiled to WebAssembly, running in the browser, shipped with the app and usable offline.</li>
    <li><strong>Demo Mode</strong>: turned on manually in Settings when needed; it only covers print, assignments, and basic expressions, and marks unsupported syntax explicitly instead of pretending the run succeeded.</li>
  </ul>
  <p>The Interpreter group in Settings shows the current engine; on the desktop you can also point at a specific interpreter path or install another local Python.</p>
</section>

<section>
  <h2>Continue with the tutorials</h2>
  <p>Switch to Learn and pick a series to open its table of contents. Code blocks in an article can be copied or sent straight into the editor to run; every article ends with its own quiz.</p>
</section>
`},{id:"workspace",group:"usage",title:"Workspace and files",icon:"folder",summary:"Creating, renaming, moving, and deleting files in the File Tree, reacting to external changes, and exporting.",body:`
<section>
  <h2>Two kinds of workspace</h2>
  <ul>
    <li><strong>Disk workspace</strong> (desktop): File → Open Folder picks a real directory; reads and writes go to disk, and external changes are watched.</li>
    <li><strong>Virtual workspace</strong> (web app): lives inside the browser, with code in localStorage and no access to disk.</li>
  </ul>
</section>

<section>
  <h2>File operations</h2>
  <p>The File Tree supports creating files and folders, renaming, deleting, and drag-to-move; the context menu also offers run, export, and reveal in the OS file manager (desktop only).</p>
  <table class="doc-table">
    <thead><tr><th>Action</th><th>Behaviour</th></tr></thead>
    <tbody>
      <tr><td>Create</td><td>From the toolbar or context menu; the new file lands in the selected folder</td></tr>
      <tr><td>Drag</td><td>Drop on a folder to move, drop on empty tree space to move to the root</td></tr>
      <tr><td>Delete</td><td>Requires confirmation; deletions in a disk workspace cannot be undone</td></tr>
      <tr><td>Export</td><td>Desktop writes into the Downloads folder; the web app triggers a browser download</td></tr>
    </tbody>
  </table>
</section>

<section>
  <h2>External changes</h2>
  <p>The desktop app watches the workspace directory: files modified, added, or deleted outside the app refresh the File Tree. If that file is open with unsaved edits, saving prompts about the conflict instead of overwriting the disk copy.</p>
  <m3e-callout variant="surface">
    <p>A virtual workspace has no disk to watch, so Refresh only reports that the workspace is the browser's virtual one.</p>
  </m3e-callout>
</section>

<section>
  <h2>Session restore</h2>
  <p>Open tabs, the active file, the layout, and editor groups are saved per workspace, so the next launch continues where you left off.</p>
</section>
`},{id:"editor",group:"usage",title:"Editor and running code",icon:"code",summary:"Editing, splitting, formatting, the Diagnostics panel, shortcuts, and the Console.",body:`
<section>
  <h2>Editing</h2>
  <ul>
    <li>Syntax highlighting, token-level completion, automatic bracket and quote pairing, and live underlines for Chinese punctuation and stray brackets (<code>.py</code> only).</li>
    <li>Find and replace, line-number selection, undo and redo.</li>
    <li>Tabs can be dragged; editor groups split left/right or top/bottom, and a group can move into its own window.</li>
  </ul>
</section>

<section>
  <h2>Formatting and diagnostics</h2>
  <p>Spacing around operators is filled in as you type; <kbd>Shift+Alt+F</kbd> or Format Document re-indents and re-spaces from the syntax tree, for <code>.py</code> only. Syntax checking marks the offending lines live, and the Diagnostics page in the Console groups problems by file, jumping to the line and column on click.</p>
</section>

<section>
  <h2>Shortcuts</h2>
  <table class="doc-table">
    <thead><tr><th>Shortcut</th><th>Action</th></tr></thead>
    <tbody>
      <tr><td><kbd>F5</kbd></td><td>Run the current file</td></tr>
      <tr><td><kbd>Ctrl+S</kbd></td><td>Save the current file</td></tr>
      <tr><td><kbd>Ctrl+Z</kbd> / <kbd>Ctrl+Y</kbd></td><td>Undo / redo</td></tr>
      <tr><td><kbd>Shift+Alt+F</kbd></td><td>Format the current file</td></tr>
      <tr><td><kbd>Ctrl+Shift+P</kbd></td><td>Command palette</td></tr>
      <tr><td><kbd>Ctrl+\\</kbd></td><td>Collapse or expand the File Tree</td></tr>
      <tr><td><kbd>Alt+1</kbd> … <kbd>Alt+9</kbd></td><td>Switch to tab 1–9</td></tr>
      <tr><td><kbd>Ctrl+wheel</kbd></td><td>Adjust the editor font size (12–24px)</td></tr>
    </tbody>
  </table>
</section>

<section>
  <h2>Console</h2>
  <p>Script output and program input share one console panel: the local engine goes through subprocess stdin, Pyodide sends input lines back to the worker. matplotlib figures render right in the console and open larger on click, with Chinese text drawn as glyphs rather than boxes. The desktop app also has a persistent interactive console (REPL).</p>
  <m3e-callout variant="surface">
    <p>The web app offers no REPL and no Packages page; run, stop, and input still work.</p>
  </m3e-callout>
</section>
`},{id:"tutorial",group:"usage",title:"Tutorials and quizzes",icon:"menu_book",summary:"The Learn home, table-of-contents progress, article content, quiz grading, and search.",body:`
<section>
  <h2>Learn home</h2>
  <p>Learn opens on the home screen: resume the last article, a next-step suggestion, series cards, and tutorial search. Once a series is selected, stages and topics sit on the left, the article on the right, and on wide screens an on-page table of contents appears furthest right.</p>
</section>

<section>
  <h2>Reading and progress</h2>
  <ul>
    <li>Articles contain an overview, sectioned body text, code blocks, tables, and a key-takeaways summary; code blocks can be copied or imported into the editor.</li>
    <li>Mark complete records reading progress, and the checkmarks in the table of contents and the series progress bar update with it.</li>
    <li>Leaving for another page and coming back returns you to the same series and article rather than dropping you on the home screen.</li>
  </ul>
</section>

<section>
  <h2>Quizzes</h2>
  <p>Each series has its own quiz directory that lists question sets by stage. Question types are single choice, multiple choice, fill-in-the-blank, ordering, and code:</p>
  <table class="doc-table">
    <thead><tr><th>Type</th><th>How it is graded</th></tr></thead>
    <tbody>
      <tr><td>Single / multiple choice</td><td>Compared against the correct answer set</td></tr>
      <tr><td>Fill-in-the-blank</td><td>Matched against a list of accepted answers, ignoring surrounding whitespace</td></tr>
      <tr><td>Ordering</td><td>Only an exact order counts as correct</td></tr>
      <tr><td>Code</td><td>Program output compared with the expected output, supporting several accepted answers, contains matching, and regex matching</td></tr>
    </tbody>
  </table>
  <p>Answers are graded as you submit, with explanations, and scores are recorded per topic in the directory; code questions run on the current engine.</p>
</section>

<section>
  <h2>Search</h2>
  <p>Tutorial search covers series, stages, topic titles, and body sections, and results jump straight to that spot in the article. When you arrive from a quiz, the article keeps a Return to quiz action at the top so a half-finished quiz is not lost.</p>
</section>

<section>
  <h2>Narrow screens</h2>
  <p>At 900px and below the web app only offers tutorials: the directory becomes a drawer, and quizzes, the editor entry, and secondary buttons are hidden.</p>
</section>
`},{id:"python",group:"usage",title:"Python environment",icon:"memory",summary:"Engine order, interpreter settings, package installation, and runtime limits.",body:`
<section>
  <h2>Engine order</h2>
  <p>The app prefers local Python and falls back to Pyodide when no interpreter is available; if neither works it reports that no engine is available rather than entering Demo Mode automatically (Demo Mode is turned on manually in Settings). The current engine is shown in the status bar and in Settings, and a run can be stopped from either place.</p>
</section>

<section>
  <h2>Interpreter</h2>
  <ul>
    <li>The desktop app scans common install locations automatically, and you can add an interpreter path by hand in Settings.</li>
    <li>Scripts run with the workspace root as the working directory, so relative paths such as <code>open("data.txt")</code> point inside the workspace.</li>
    <li>Before running, Pyodide syncs the workspace files into the browser's virtual file system.</li>
  </ul>
</section>

<section>
  <h2>Packages</h2>
  <p>The desktop Packages page searches, installs, and uninstalls pip packages, and can also install from a local <code>.whl</code> or source archive. Where a package lands depends on the current engine: local Python installs into that interpreter, Pyodide into the browser runtime (reinstall after a page reload).</p>
  <p>Pyodide bundles a set of common packages (numpy, pandas, matplotlib, pillow, and others) that ship with the site and need no CDN.</p>
</section>

<section>
  <h2>Known limitations</h2>
  <table class="doc-table">
    <thead><tr><th>Limitation</th><th>Details</th></tr></thead>
    <tbody>
      <tr><td>Network access</td><td>Pyodide's networking is constrained by the browser and site configuration; scraping examples are better on local Python</td></tr>
      <tr><td>GUI</td><td>Only plotting output such as matplotlib is supported; desktop windows cannot be opened</td></tr>
      <tr><td>Subprocesses</td><td>A WebAssembly environment cannot spawn subprocesses or call system commands</td></tr>
      <tr><td>Install persistence</td><td>Packages installed in the web app must be reinstalled after a page reload</td></tr>
    </tbody>
  </table>
</section>
`},{id:"settings",group:"usage",title:"Settings and appearance",icon:"palette",summary:"Theme, contrast, font size, code theme, updates, and local data.",body:`
<section>
  <h2>Appearance</h2>
  <p>Settings switches between light, dark, and follow-system, adjusts the contrast level, and holds the interface scaling options. Appearance is saved in the config file and survives a restart.</p>
  <ul>
    <li>Theme: light, dark, or follow system.</li>
    <li>Contrast: standard, medium, high — changes the tonal steps between text and background.</li>
    <li>Code theme: the highlight palette shared by the editor and tutorial code blocks.</li>
    <li>Editor font size: 12–24px, also adjustable on the fly with <kbd>Ctrl+wheel</kbd>.</li>
  </ul>
</section>

<section>
  <h2>Layout</h2>
  <p>You can restore the default layout and reset split sizes; the desktop app additionally controls whether a detached window keeps the current layout.</p>
</section>

<section>
  <h2>Updates</h2>
  <p>On the desktop, updates are checked from Settings: a new version brings release notes, download progress, and an install entry. The web app has no self-update; reloading the page loads the latest build.</p>
</section>

<section>
  <h2>Local data</h2>
  <p>Local data lists the storage used by tutorial progress, quiz records, workspaces, editor sessions, app configuration, package records, and plugin records. Clear local data resets all of them at once, and the action cannot be undone.</p>
  <m3e-callout variant="surface">
    <p>In the web app everything lives in this browser; switching browsers or clearing site data loses it.</p>
  </m3e-callout>
</section>
`},{id:"plugins",group:"extend",title:"Plugins",icon:"extension",summary:"The plugin directory, the permission model, the manifest format, and the extension points.",body:`
<section>
  <h2>Installing</h2>
  <ol>
    <li>Put the plugin folder into the <code>plugins/</code> directory next to the workspace; it must contain a <code>plugin.json</code>.</li>
    <li>Open Settings → Plugins, pick the All filter, and click Scan plugins.</li>
    <li>New plugins start disabled; enabling one lists the declared and inferred permissions and only runs its script after you confirm.</li>
  </ol>
  <p>The list can be filtered, enabled or disabled, reloaded, revealed, or removed from the list (removing does not delete the folder). Changes to the manifest, CSS, or scripts trigger a rescan and reload.</p>
</section>

<section>
  <h2>Permissions</h2>
  <p>Permissions are a capability contract and a guard against misuse, not a security sandbox: <code>trusted</code> plugins still run inside the main window, so only install plugins you trust. When a manifest gains new permissions the plugin is disabled automatically and must be confirmed again.</p>
  <table class="doc-table">
    <thead><tr><th>Permission</th><th>Capability</th></tr></thead>
    <tbody>
      <tr><td><code>ui:toast</code></td><td>Notifications and confirmation dialogs</td></tr>
      <tr><td><code>ui:statusbar</code> / <code>ui:toolbar</code> / <code>ui:nav</code> / <code>ui:contextmenu</code></td><td>Status bar, toolbar, navigation, and context-menu items</td></tr>
      <tr><td><code>ui:commands</code></td><td>Register commands, the command palette, and shortcuts</td></tr>
      <tr><td><code>ui:panel</code> / <code>ui:settings</code></td><td>Register a navigation panel / plugin settings</td></tr>
      <tr><td><code>editor:read</code> / <code>editor:write</code></td><td>Read editor content and events / modify content or selection</td></tr>
      <tr><td><code>workspace:read</code> / <code>workspace:write</code></td><td>Read or modify workspace files</td></tr>
      <tr><td><code>theme:apply</code></td><td>Apply themes and write CSS variables</td></tr>
      <tr><td><code>tutorials:register</code></td><td>Inject tutorial series and quizzes</td></tr>
      <tr><td><code>storage</code></td><td>Read and write private plugin storage</td></tr>
      <tr><td><code>python:run</code></td><td>Execute Python code through the host</td></tr>
    </tbody>
  </table>
</section>

<section>
  <h2>Manifest</h2>
  <pre class="code-block"><code>{
  "id": "my-plugin",
  "name": "My plugin",
  "version": "1.0.0",
  "description": "What the plugin does",
  "icon": "extension",
  "apiVersion": 1,
  "permissions": ["ui:commands", "editor:read"],
  "contributes": {
    "commands": [{ "id": "hello", "title": "Say hello" }],
    "scripts": ["main.js"]
  }
}</code></pre>
</section>

<section>
  <h2>Extension points</h2>
  <p>Plugins can provide tutorial series, quizzes, navigation panels, themes, code snippets, commands, plugin settings, global CSS, and scripts. The full field list, extension point examples, and the Host API tables are in the repository README:</p>
  <p>${E(`${$}#扩展插件`,"README · Extending with plugins")}</p>
  <m3e-callout variant="surface">
    <p>The web app does not scan the plugin directory; plugins only take effect on the desktop.</p>
  </m3e-callout>
</section>
`},{id:"web",group:"reference",title:"About the web app",icon:"public",summary:"The virtual workspace, where data is saved, what works, and how it differs from the desktop app.",body:`
<section>
  <h2>Same interface</h2>
  <p>The web app reuses the desktop Vue front end: tutorials, quizzes, the editor, the Console, Settings, and the command palette all come from the same source, so a rebuild after a desktop update brings it in sync.</p>
</section>

<section>
  <h2>Virtual workspace</h2>
  <p>Launching creates a virtual workspace inside the browser; file reads and writes go through localStorage and local folders cannot be opened. Creating, renaming, deleting, and drag-to-move still work in the File Tree.</p>
  <m3e-callout variant="surface">
    <p>A virtual workspace has no automatic backup. Export important code to disk from File → Export, or copy it into your own project directory regularly.</p>
  </m3e-callout>
</section>

<section>
  <h2>Differences from the desktop app</h2>
  <table class="doc-table">
    <thead><tr><th>Feature</th><th>Desktop</th><th>Web app</th></tr></thead>
    <tbody>
      <tr><td>Local Python</td><td>Available</td><td>Not available, always Pyodide</td></tr>
      <tr><td>Packages</td><td>Available</td><td>Not offered</td></tr>
      <tr><td>Interactive console (REPL)</td><td>Available</td><td>Not offered</td></tr>
      <tr><td>Plugins</td><td>Available</td><td>Not offered</td></tr>
      <tr><td>Detached windows</td><td>Available</td><td>Not offered</td></tr>
      <tr><td>Automatic updates</td><td>Available</td><td>Reload the page for the latest build</td></tr>
      <tr><td>Phone / narrow screen</td><td>—</td><td>Tutorial reading only</td></tr>
    </tbody>
  </table>
</section>

<section>
  <h2>How assets load</h2>
  <p>The docs site and the web app come out of a single build: they share <code>@m3e/web</code>, the Material Symbols fonts, and page scripts from <code>assets/</code>, while the Pyodide runtime sits at the site root under <code>pyodide/</code> and needs no CDN.</p>
</section>
`},{id:"faq",group:"reference",title:"FAQ",icon:"help",summary:"Chinese text as boxes, input that seems stuck, package install failures, no editor on phones, and similar cases.",body:`
<section>
  <h2>Chinese text renders as boxes</h2>
  <p>The Pyodide environment has no system fonts. The desktop app writes the full HarmonyOS Sans SC; the web app uses a subset trimmed to the character set of the tutorials, so rare characters in your own plots may be missing there but usually render on the desktop. Switching to local Python also solves it.</p>
</section>

<section>
  <h2>The program waits for input but nothing happens</h2>
  <p>The <code>input()</code> field sits at the bottom of the Console — click into it before typing. The local engine passes input through subprocess stdin, Pyodide sends it back through the worker; Stop ends the current run.</p>
</section>

<section>
  <h2>Installing a package fails</h2>
  <ul>
    <li>Check the current engine: Pyodide only takes pure Python packages or prebuilt wheels.</li>
    <li>Make sure PyPI is reachable; offline setups can only use a local <code>.whl</code>.</li>
    <li>Packages installed in the web app are lost on reload and must be installed again in the page.</li>
  </ul>
</section>

<section>
  <h2>The web app opens blank</h2>
  <p>Force a reload first to clear the old cache. The site is deployed under a sub-path, so double-clicking a local file will not work; serve it from a static server under the repository sub-path.</p>
</section>

<section>
  <h2>Only tutorials on phones</h2>
  <p>On narrow screens (900px and below) the web app is fixed to tutorial reading and hides the editor, console, and quizzes. Use the desktop app or a desktop browser to write code.</p>
</section>

<section>
  <h2>Where the data lives</h2>
  <p>The desktop app keeps configuration, workspace files, and sessions in its app data directory; the web app keeps everything in this browser's localStorage. Local data in Settings shows the usage and clears it in one click.</p>
</section>
`},{id:"dev",group:"reference",title:"Local development",icon:"terminal",summary:"Stack, common commands, directory layout, and how the site is built.",body:`
<section>
  <h2>Stack</h2>
  <p>Tauri 2 + Vue 3 + TypeScript + Vite 6 + the <code>@m3e/web</code> component library, with Python executed by the local interpreter or Pyodide.</p>
</section>

<section>
  <h2>Common commands</h2>
  <pre class="code-block"><code>pnpm install      # install dependencies
pnpm dev          # desktop front-end dev server (1420)
pnpm dev:site     # docs site + web app dev server (1422)
pnpm build        # build the desktop front end into dist/
pnpm build:site   # build the docs site and web app into docs/
pnpm preview:site # preview docs/ under the /Python-You/ sub-path
pnpm tauri dev    # start with the Tauri shell
pnpm tauri build  # package the desktop installer</code></pre>
</section>

<section>
  <h2>Directories</h2>
  <table class="doc-table">
    <thead><tr><th>Path</th><th>Contents</th></tr></thead>
    <tbody>
      <tr><td><code>src/</code></td><td>Vue source shared by the desktop app, the web app, and this site</td></tr>
      <tr><td><code>src-tauri/</code></td><td>Rust shell: file system, interpreter, pip, updates</td></tr>
      <tr><td><code>web/</code></td><td>Web app entry point and static assets</td></tr>
      <tr><td><code>docs/site/</code></td><td>Docs site source (the site you are reading)</td></tr>
      <tr><td><code>docs/</code></td><td>GitHub Pages output: <code>index.html</code>, <code>assets/</code>, <code>pyodide/</code>, <code>web/</code></td></tr>
      <tr><td><code>tests/</code></td><td>Regression cases run by <code>node tests/run.mjs</code></td></tr>
    </tbody>
  </table>
</section>

<section>
  <h2>Site build</h2>
  <p><code>pnpm build:site</code> produces the docs site and the web app in one multi-page build: it builds into a temporary directory, then syncs <code>assets/</code>, <code>pyodide/</code>, <code>web/</code>, and the entry HTML into <code>docs/</code>, leaving the sources in <code>docs/site/</code> and <code>docs/public/</code>. The site deploys under the <code>/Python-You/</code> sub-path derived from the repository name; override it with <code>VITE_BASE</code> for a different repository or a custom domain.</p>
</section>
`},{id:"privacy",group:"reference",title:"Privacy",icon:"policy",summary:"Where data is stored, when the app goes online, and what is never collected.",body:`
<section>
  <h2>Summary</h2>
  <p>There are no accounts and your code is never uploaded. Data stays on your own device; the app only reaches the network to install packages, check for updates, or follow a link you click.</p>
</section>

<section>
  <h2>Where data is stored</h2>
  <table class="doc-table">
    <thead><tr><th>Kind</th><th>Location</th></tr></thead>
    <tbody>
      <tr><td>Desktop workspace</td><td>The default workspace in the app data directory, or the local folder you picked via File → Open Folder; your code is just normal files</td></tr>
      <tr><td>Desktop configuration</td><td>A local configuration file (theme, interpreter choice, layout, and toggles)</td></tr>
      <tr><td>Web app</td><td><code>python_you_*</code> keys in browser localStorage: virtual workspace, session, tutorial progress, and configuration</td></tr>
      <tr><td>Plugins</td><td>The <code>plugins/</code> directory next to the workspace, with permissions declared in each manifest</td></tr>
    </tbody>
  </table>
  <p>None of this is uploaded. The project has no backend service and no user database.</p>
</section>

<section>
  <h2>What is not collected</h2>
  <ul>
    <li>No accounts and no sign-in, so no names, email addresses, or phone numbers.</li>
    <li>No telemetry, tracking, crash reporting, or usage statistics.</li>
    <li>No ads, ad SDKs, or analytics scripts.</li>
    <li>Only the workspace and plugin directory you open are read; no other files.</li>
  </ul>
</section>

<section>
  <h2>When the app goes online</h2>
  <ul>
    <li><strong>Installing or updating packages</strong>: the desktop app downloads from PyPI through pip; the web app loads package files from PyPI on demand.</li>
    <li><strong>First web app load</strong>: the Pyodide runtime ships with the site and is cached by the browser. Only packages installed afterwards come from outside.</li>
    <li><strong>Update checks</strong>: the desktop app queries GitHub Releases once per launch, and this can be turned off in Settings; the web app does not check.</li>
  </ul>
</section>

<section>
  <h2>What you can delete</h2>
  <ul>
    <li>Clear local data in Settings removes every <code>python_you_*</code> local key (workspace, configuration, session, tutorial progress) and reloads the app.</li>
    <li>A desktop workspace is an ordinary folder — delete it directly. For plugins, delete the folder under <code>plugins/</code>.</li>
    <li>In the web app, clearing this site's browser data removes everything.</li>
  </ul>
</section>

<section>
  <h2>Third-party components</h2>
  <p>Open-source components in use: Pyodide, Vue, CodeMirror, @m3e/web, highlight.js, and Tauri. They are distributed under their own licenses and contain no ads or data collection; the licenses are in the repository.</p>
</section>

<section>
  <h2>Changes and feedback</h2>
  <p>This page is updated whenever privacy behaviour changes. For questions, open an issue on the ${E($,"GitHub repository")}.</p>
</section>
`}],L=(n,l)=>`<a href="${n}">${l}</a>`,gt=[{id:"start",label:"开始"},{id:"usage",label:"使用"},{id:"extend",label:"扩展"},{id:"reference",label:"参考"}],_e=[{name:"Python 教程",stages:6,topics:65,desc:"基础语法、容器、控制流、函数与对象、标准库、数据可视化"},{name:"Python 参考手册",stages:4,topics:17,desc:"语言速查、容器方法、标准库 API、命令行与工具"},{name:"数据库",stages:2,topics:10,desc:"SQLite 入门、建表与增删改查、参数化查询、排序聚合"},{name:"爬虫和数据分析",stages:2,topics:11,desc:"pandas 的 Series / DataFrame、CSV 读写、HTTP 请求与解析"},{name:"Web",stages:2,topics:11,desc:"HTTP 基础、URL 与状态码、JSON 与 REST、调用接口"},{name:"自动化",stages:2,topics:11,desc:"pathlib 与文件批处理、CSV 汇总、定时任务、日志"}],mt=[{icon:"rocket_launch",title:"自带运行环境",text:"Pyodide 随安装包发布，不装 Python 也能运行示例。"},{icon:"memory",title:"自动选解释器",text:"装了 Python 就用本机，没有就用内置的；都没有时会说明原因。"},{icon:"menu_book",title:"教程和测验",text:"6 个系列 125 个主题，每篇末尾有对应的测验。"},{icon:"extension",title:"插件",text:"可以加教程、题库、主题和命令；插件要用的权限写在清单里。"}],bt=[{id:"home",group:"start",title:"概览",icon:"home",summary:"Windows 桌面端 Python IDE，内置教程、测验与代码运行；另有浏览器内直接使用的网页端。",body:`
<section>
  <h2>是什么</h2>
  <p>面向 Python 初学者的 Windows 桌面 IDE。Tauri 2 + Vue 3 + TypeScript，编辑器自研，不要求本机装 Python 也能读教程、跑示例、做测验。</p>
  <ul>
    <li><strong>桌面端</strong>：真实文件系统、本机解释器、pip、插件、自更新。</li>
    <li><strong>网页端</strong>：复用同一套前端，浏览器内用 Pyodide 运行，工作区保存在 localStorage。</li>
    <li><strong>本站</strong>：官网与使用文档，源码在 <code>docs/site/</code>，与上面两者共用 <code>src/</code> 的主题和组件。</li>
  </ul>
</section>

<section>
  <h2>执行引擎</h2>
  <p>按顺序选择：本机 Python 子进程 → Pyodide（WASM Worker）；两者都不可用时提示引擎不可用，不会自动进入演示模式（演示模式需在设置中手动开启）。选引擎、并发闸门、stdin 分流与失败归类统一在 <code>src/engine/orchestrator.ts</code>。</p>
</section>

<section>
  <h2>内置内容</h2>
  <table class="doc-table">
    <thead><tr><th>系列</th><th>阶段</th><th>主题</th><th>内容</th></tr></thead>
    <tbody>
      ${_e.map(n=>`<tr><td>${n.name}</td><td>${n.stages}</td><td>${n.topics}</td><td>${n.desc}</td></tr>`).join("")}
    </tbody>
  </table>
  <p>课后测验共 75 组 283 题，覆盖单选、多选、填空、排序与代码五种题型。</p>
</section>

<section>
  <h2>从哪开始</h2>
  <ul>
    <li>第一次用：${L("#/download","下载与安装")} → ${L("#/quickstart","快速开始")}。</li>
    <li>想先看界面：直接${L("./web/","打开网页端")}，教程、测验和编辑器都在浏览器里。</li>
    <li>要写插件：${L("#/plugins","插件")} 里有清单、权限与扩展点说明。</li>
  </ul>
</section>
`},{id:"download",group:"start",title:"下载与安装",icon:"download",summary:"桌面端安装包、网页端入口，以及首次启动会生成什么。",body:`
<section>
  <h2>桌面端</h2>
  <p>在 ${L(B,"GitHub Releases")} 下载最新安装包，运行后按向导安装。应用为 Windows 10 / 11 64 位构建，使用 Tauri 2 打包，安装体积主要来自内置的 Pyodide 运行时。</p>
  <p>应用内置检查更新：有新版本时会弹出说明，可直接下载并在下次启动时替换，不需要手动卸载。</p>
</section>

<section>
  <h2>网页端</h2>
  <p>直接打开${L("./web/","网页端")}即可使用，无需安装。推荐较新版本的 Chrome、Edge、Firefox 或 Safari；首次加载需要下载 WebAssembly 运行时，之后走浏览器缓存。</p>
  <m3e-callout variant="surface">
    <p>网页端的工作区是浏览器内的虚拟工作区，代码保存在本机 localStorage，清理浏览器数据会一并删除。重要代码请在「文件」菜单里下载到本地。</p>
  </m3e-callout>
</section>

<section>
  <h2>首次启动</h2>
  <ul>
    <li>桌面端会在应用数据目录创建默认工作区并生成示例文件，打开即可运行。</li>
    <li>与工作区同级的 <code>plugins/</code> 目录用于存放插件，首次创建时自动建立。</li>
    <li>想改用自己电脑上的文件夹，用「文件 → 打开文件夹」切换工作区；切换不会清空原目录。</li>
  </ul>
</section>

<section>
  <h2>系统要求</h2>
  <table class="doc-table">
    <thead><tr><th>项目</th><th>要求</th></tr></thead>
    <tbody>
      <tr><td>桌面端系统</td><td>Windows 10 / 11（64 位）</td></tr>
      <tr><td>桌面端可选</td><td>已安装的 Python 3.x（用于切换本机解释器）</td></tr>
      <tr><td>网页端浏览器</td><td>支持 WebAssembly 与 ES Module 的现代浏览器</td></tr>
      <tr><td>磁盘</td><td>桌面端需容纳安装包内的 Pyodide 运行时与已安装的扩展包</td></tr>
    </tbody>
  </table>
</section>

<section>
  <h2>代码签名</h2>
  <p>桌面端安装包由 SignPath.io 提供免费代码签名，证书由 SignPath Foundation 签发。</p>
</section>
`},{id:"quickstart",group:"start",title:"快速开始",icon:"rocket_launch",summary:"三分钟跑起第一个脚本，弄清本机 Python 与 Pyodide 的关系。",body:`
<section>
  <h2>打开应用</h2>
  <p>桌面端启动后进入默认工作区，网页端启动后先创建虚拟工作区。左侧导航依次是学习、文件、扩展包（仅桌面端）、输出终端（仅桌面端）与设置。</p>
</section>

<section>
  <h2>运行第一个脚本</h2>
  <ol>
    <li>在文件树里选中 <code>main.py</code>，或在工具栏点「新建文件」。</li>
    <li>在编辑区输入代码，例如 <code>print("hello")</code>。</li>
    <li>点工具栏的「执行」或按 <kbd>F5</kbd>，输出出现在下方终端；需要输入的代码在终端里直接输入。</li>
  </ol>
  <pre class="code-block"><code>for i in range(3):
    print(i, "Python You")</code></pre>
</section>

<section>
  <h2>引擎怎么选</h2>
  <p>运行前不需要手动选择引擎，应用按以下顺序选择：</p>
  <ul>
    <li><strong>本机 Python</strong>：检测到已安装解释器时使用，支持完整标准库与 pip 包，程序输入走子进程 stdin。</li>
    <li><strong>Pyodide</strong>：浏览器内的 WebAssembly CPython，随应用发布，不联网也能运行。</li>
    <li><strong>演示模式</strong>：需要时在设置里手动开启，只覆盖 print、赋值与基础表达式；不支持的语法会明确标注，不会伪造成执行成功。</li>
  </ul>
  <p>设置页的「解释器」分组能看到当前引擎，桌面端还能手动指定解释器路径或安装新的本机 Python。</p>
</section>

<section>
  <h2>接着读教程</h2>
  <p>切到「学习」，选一个系列进入目录。文章里的代码块可以复制，也可以点「在编辑器中打开」直接带进编辑器运行；每篇文章末尾有对应的课后测验。</p>
</section>
`},{id:"workspace",group:"usage",title:"工作区与文件",icon:"folder",summary:"文件树的增删改查、拖拽移动、外部改动同步与导出。",body:`
<section>
  <h2>两种工作区</h2>
  <ul>
    <li><strong>磁盘工作区</strong>（桌面端）：「文件 → 打开文件夹」选择一个真实目录，读写直接落到磁盘，并监听外部改动。</li>
    <li><strong>虚拟工作区</strong>（网页端）：固定在浏览器里，代码存在 localStorage，不接触磁盘。</li>
  </ul>
</section>

<section>
  <h2>文件操作</h2>
  <p>文件树支持新建文件与文件夹、重命名、删除、拖拽移动；右键菜单里还有运行、导出和在资源管理器中显示（仅桌面端）。</p>
  <table class="doc-table">
    <thead><tr><th>操作</th><th>说明</th></tr></thead>
    <tbody>
      <tr><td>新建</td><td>在工具栏或右键菜单创建，新文件落在当前选中的文件夹内</td></tr>
      <tr><td>拖拽</td><td>拖到目标文件夹完成移动，拖到文件树空白处移到根目录</td></tr>
      <tr><td>删除</td><td>需要二次确认；磁盘工作区删除后不可恢复</td></tr>
      <tr><td>导出</td><td>桌面端写入「下载」目录；网页端触发浏览器下载</td></tr>
    </tbody>
  </table>
</section>

<section>
  <h2>外部改动</h2>
  <p>桌面端会监听工作区目录：文件在应用外被修改、新增或删除时刷新文件树。若该文件正在编辑器里且有未保存修改，保存时会提示冲突，避免直接覆盖磁盘内容。</p>
  <m3e-callout variant="surface">
    <p>虚拟工作区没有外部磁盘可监听，「刷新」只会提示当前是浏览器虚拟工作区。</p>
  </m3e-callout>
</section>

<section>
  <h2>会话恢复</h2>
  <p>打开的文件标签、当前文件、布局与编辑器组会跟随工作区保存，下次打开应用继续上次的位置。</p>
</section>
`},{id:"editor",group:"usage",title:"编辑器与运行",icon:"code",summary:"编辑、拆分、格式化、问题面板、快捷键与输出终端。",body:`
<section>
  <h2>编辑</h2>
  <ul>
    <li>语法高亮、词法级补全、括号与引号自动配对、中文标点与多余括号实时画下划线（仅 <code>.py</code>）。</li>
    <li>查找与替换、行号点选整行、撤销与重做。</li>
    <li>多标签可拖拽；支持左右或上下拆分编辑器组，也能把编辑器放进独立窗口。</li>
  </ul>
</section>

<section>
  <h2>格式化与检查</h2>
  <p>输入时自动补空格；<kbd>Shift+Alt+F</kbd> 或「格式文档」按语法树重排缩进与空行，只对 <code>.py</code> 生效。语法检查实时标出错误行，输出终端的「问题」页按文件分组，点击跳到对应行列。</p>
</section>

<section>
  <h2>快捷键</h2>
  <table class="doc-table">
    <thead><tr><th>快捷键</th><th>作用</th></tr></thead>
    <tbody>
      <tr><td><kbd>F5</kbd></td><td>运行当前文件</td></tr>
      <tr><td><kbd>Ctrl+S</kbd></td><td>保存当前文件</td></tr>
      <tr><td><kbd>Ctrl+Z</kbd> / <kbd>Ctrl+Y</kbd></td><td>撤销 / 重做</td></tr>
      <tr><td><kbd>Shift+Alt+F</kbd></td><td>格式化当前文件</td></tr>
      <tr><td><kbd>Ctrl+Shift+P</kbd></td><td>命令面板</td></tr>
      <tr><td><kbd>Ctrl+\\</kbd></td><td>折叠或展开文件树</td></tr>
      <tr><td><kbd>Alt+1</kbd> … <kbd>Alt+9</kbd></td><td>切换到第 1～9 个标签</td></tr>
      <tr><td><kbd>Ctrl+滚轮</kbd></td><td>调整编辑器字号（12～24px）</td></tr>
    </tbody>
  </table>
</section>

<section>
  <h2>输出终端</h2>
  <p>脚本输出与程序输入在同一个终端面板：本机引擎走子进程 stdin，Pyodide 通过输入行回传。matplotlib 图表直接显示在终端里，可以点开放大，中文不会变方框。桌面端另有持久会话的交互终端（REPL）。</p>
  <m3e-callout variant="surface">
    <p>网页端不提供 REPL 与扩展包页面；运行、中止与输入仍然可用。</p>
  </m3e-callout>
</section>
`},{id:"tutorial",group:"usage",title:"教程与测验",icon:"menu_book",summary:"学习首页、目录进度、文章正文、测验判分与搜索。",body:`
<section>
  <h2>学习首页</h2>
  <p>进入「学习」先看到学习首页：继续上次阅读、下一步建议、系列卡片与教程搜索。选定系列后，左侧是阶段与主题目录，右侧是文章正文，宽屏时最右侧还有本页目录。</p>
</section>

<section>
  <h2>阅读与进度</h2>
  <ul>
    <li>文章包含概览、分节正文、代码块、表格与要点小结；代码块可复制或导入编辑器。</li>
    <li>点「标记完成」记录阅读进度，目录里的完成标记与系列进度条同步更新。</li>
    <li>切到其他页面再回来会回到上次的系列与文章，不会掉回首页。</li>
  </ul>
</section>

<section>
  <h2>测验</h2>
  <p>每个系列有独立测验目录，按阶段列出题组，题型包括单选、多选、填空、排序与代码题：</p>
  <table class="doc-table">
    <thead><tr><th>题型</th><th>判分方式</th></tr></thead>
    <tbody>
      <tr><td>单选 / 多选</td><td>与标准答案集合比对</td></tr>
      <tr><td>填空</td><td>按可接受答案列表匹配，忽略首尾空白</td></tr>
      <tr><td>排序</td><td>顺序完全一致才算正确</td></tr>
      <tr><td>代码</td><td>运行输出与期望输出比对，支持多组答案、包含匹配与正则匹配</td></tr>
    </tbody>
  </table>
  <p>作答即时判分并给出解析，分数按主题记录在目录里；代码题会调用当前引擎执行。</p>
</section>

<section>
  <h2>搜索</h2>
  <p>教程搜索覆盖系列、阶段、主题标题与正文小节，结果直接跳到文章对应位置。从测验跳到文章时，文章页顶部会提供「返回测验」，不会丢掉做到一半的测验。</p>
</section>

<section>
  <h2>手机端</h2>
  <p>窄屏（≤900px）访问网页端时只开放教程：目录变成抽屉，隐藏测验、编辑器入口与多余按钮。</p>
</section>
`},{id:"python",group:"usage",title:"Python 环境",icon:"memory",summary:"引擎顺序、解释器设置、扩展包安装与运行限制。",body:`
<section>
  <h2>引擎顺序</h2>
  <p>应用优先使用本机 Python，没有可用解释器时切到 Pyodide；两者都不可用时提示引擎不可用，不会自动进入演示模式（演示模式需在设置中手动开启）。当前引擎显示在状态栏与设置页，运行中也可以中止。</p>
</section>

<section>
  <h2>解释器</h2>
  <ul>
    <li>桌面端自动检测常见安装位置，也可以在设置里手动添加解释器路径。</li>
    <li>脚本以工作区根目录为当前目录运行，<code>open("data.txt")</code> 这类相对路径指向工作区。</li>
    <li>Pyodide 运行时会把工作区文件同步进浏览器内的虚拟文件系统，再执行脚本。</li>
  </ul>
</section>

<section>
  <h2>扩展包</h2>
  <p>桌面端的「扩展包」页面可搜索、安装与卸载 pip 包，也能从本地 <code>.whl</code> 或源码包安装。安装到哪个环境取决于当前引擎：本机 Python 装进对应解释器，Pyodide 装进浏览器运行时（刷新页面后需要重装）。</p>
  <p>Pyodide 自带一批常用包（numpy、pandas、matplotlib、pillow 等），随站点一起发布，不依赖 CDN。</p>
</section>

<section>
  <h2>已知限制</h2>
  <table class="doc-table">
    <thead><tr><th>限制</th><th>说明</th></tr></thead>
    <tbody>
      <tr><td>网络访问</td><td>Pyodide 的网络能力受浏览器与站点配置限制，爬虫类示例优先用本机 Python</td></tr>
      <tr><td>图形界面</td><td>只支持 matplotlib 等绘图输出，不能打开桌面窗口</td></tr>
      <tr><td>子进程</td><td>WebAssembly 环境不能启动子进程或调用系统命令</td></tr>
      <tr><td>安装持久化</td><td>网页端安装的包在刷新页面后需要重新安装</td></tr>
    </tbody>
  </table>
</section>
`},{id:"settings",group:"usage",title:"设置与外观",icon:"palette",summary:"主题、对比度、字号、代码主题、更新与本地数据。",body:`
<section>
  <h2>外观</h2>
  <p>设置页可切换亮色 / 暗色 / 跟随系统，调整对比度等级，以及界面缩放相关选项。外观选择跟随配置文件保存，重启后保持。</p>
  <ul>
    <li>主题：亮色、暗色或跟随系统。</li>
    <li>对比度：标准、中、高，影响文字与背景的色阶。</li>
    <li>代码主题：编辑器与教程代码块共用的高亮配色。</li>
    <li>编辑器字号：12～24px，也可以用 <kbd>Ctrl+滚轮</kbd> 临时调整。</li>
  </ul>
</section>

<section>
  <h2>布局</h2>
  <p>可恢复默认布局、重置分栏尺寸；桌面端还能设置独立窗口是否保留当前布局。</p>
</section>

<section>
  <h2>更新</h2>
  <p>桌面端在设置里检查更新，有新版本时弹出说明、下载进度与安装入口。网页端没有自更新，刷新页面即加载最新构建。</p>
</section>

<section>
  <h2>本地数据</h2>
  <p>「本地数据」列出教程进度、测验记录、工作区、编辑器会话、应用配置、扩展包记录与插件记录占用的存储。「清空所有数据」会把它们一次性重置为初始状态，操作不可撤销。</p>
  <m3e-callout variant="surface">
    <p>网页端的数据全部在本浏览器内，换浏览器或清理站点数据后不会恢复。</p>
  </m3e-callout>
</section>
`},{id:"plugins",group:"extend",title:"插件",icon:"extension",summary:"插件目录、权限模型、清单格式与可扩展的位置。",body:`
<section>
  <h2>安装</h2>
  <ol>
    <li>把插件文件夹放进与工作区同级的 <code>plugins/</code> 目录，目录内需要有 <code>plugin.json</code>。</li>
    <li>打开「设置 → 插件」，在「全部」分类点「扫描插件」。</li>
    <li>新插件默认禁用；启用时会列出声明与推断出的权限，确认后才执行脚本。</li>
  </ol>
  <p>插件列表可筛选、启用 / 禁用、重载、打开目录或从列表移除（移除不删除文件夹）。改动清单、CSS 或脚本后会自动重扫并重新加载。</p>
</section>

<section>
  <h2>权限</h2>
  <p>权限是能力契约和误用防护，不是安全沙箱：<code>trusted</code> 插件仍运行在主窗口，请只安装可信来源的插件。清单新增权限时插件会自动停用，需要重新确认。</p>
  <table class="doc-table">
    <thead><tr><th>权限</th><th>对应能力</th></tr></thead>
    <tbody>
      <tr><td><code>ui:toast</code></td><td>通知与确认对话框</td></tr>
      <tr><td><code>ui:statusbar</code> / <code>ui:toolbar</code> / <code>ui:nav</code> / <code>ui:contextmenu</code></td><td>状态栏、工具栏、导航与右键菜单项</td></tr>
      <tr><td><code>ui:commands</code></td><td>注册命令、进入命令面板与快捷键</td></tr>
      <tr><td><code>ui:panel</code> / <code>ui:settings</code></td><td>注册导航面板 / 插件设置项</td></tr>
      <tr><td><code>editor:read</code> / <code>editor:write</code></td><td>读取编辑器内容与事件 / 修改内容或选区</td></tr>
      <tr><td><code>workspace:read</code> / <code>workspace:write</code></td><td>读取或修改工作区文件</td></tr>
      <tr><td><code>theme:apply</code></td><td>应用主题、写入 CSS 变量</td></tr>
      <tr><td><code>tutorials:register</code></td><td>注入教程系列与测验</td></tr>
      <tr><td><code>storage</code></td><td>读写插件私有存储</td></tr>
      <tr><td><code>python:run</code></td><td>通过宿主执行 Python 代码</td></tr>
    </tbody>
  </table>
</section>

<section>
  <h2>清单</h2>
  <pre class="code-block"><code>{
  "id": "my-plugin",
  "name": "我的插件",
  "version": "1.0.0",
  "description": "插件描述",
  "icon": "extension",
  "apiVersion": 1,
  "permissions": ["ui:commands", "editor:read"],
  "contributes": {
    "commands": [{ "id": "hello", "title": "打个招呼" }],
    "scripts": ["main.js"]
  }
}</code></pre>
</section>

<section>
  <h2>可扩展的位置</h2>
  <p>教程系列、测验、导航面板、主题、代码片段、命令、插件设置、全局 CSS 与脚本都可以由插件提供。完整字段、扩展点示例与 Host API 表格见仓库 README：</p>
  <p>${L(`${$}#扩展插件`,"README · 扩展插件")}</p>
  <m3e-callout variant="surface">
    <p>网页端不扫描插件目录，插件只在桌面端生效。</p>
  </m3e-callout>
</section>
`},{id:"web",group:"reference",title:"网页版说明",icon:"public",summary:"虚拟工作区、数据保存位置、可用功能与和桌面端的差异。",body:`
<section>
  <h2>同一套界面</h2>
  <p>网页端复用桌面端的 Vue 前端，教程、测验、编辑器、输出终端、设置与命令面板来自同一份源码，桌面端更新后重新构建即可同步。</p>
</section>

<section>
  <h2>虚拟工作区</h2>
  <p>启动时创建浏览器内的虚拟工作区，文件读写走 localStorage，不支持打开本机文件夹。文件树的新建、重命名、删除、拖拽移动照常可用。</p>
  <m3e-callout variant="surface">
    <p>虚拟工作区没有自动备份。重要代码用「文件 → 导出」下载到本地，或定期复制到自己的项目目录。</p>
  </m3e-callout>
</section>

<section>
  <h2>与桌面端的差异</h2>
  <table class="doc-table">
    <thead><tr><th>功能</th><th>桌面端</th><th>网页端</th></tr></thead>
    <tbody>
      <tr><td>本机 Python</td><td>可用</td><td>不可用，固定 Pyodide</td></tr>
      <tr><td>扩展包管理</td><td>可用</td><td>不提供</td></tr>
      <tr><td>交互终端 REPL</td><td>可用</td><td>不提供</td></tr>
      <tr><td>插件</td><td>可用</td><td>不提供</td></tr>
      <tr><td>独立窗口</td><td>可用</td><td>不提供</td></tr>
      <tr><td>自动更新</td><td>可用</td><td>刷新页面即最新</td></tr>
      <tr><td>手机 / 窄屏</td><td>—</td><td>只开放教程阅读</td></tr>
    </tbody>
  </table>
</section>

<section>
  <h2>资源加载</h2>
  <p>文档站与网页端由同一次构建产出：共用 <code>assets/</code> 里的 <code>@m3e/web</code>、Material Symbols 字体与页面脚本，Pyodide 运行时统一放在站点根的 <code>pyodide/</code>，不依赖 CDN。</p>
</section>
`},{id:"faq",group:"reference",title:"常见问题",icon:"help",summary:"中文变方框、输入卡住、装包失败、手机没有编辑器等常见情况。",body:`
<section>
  <h2>图表里的中文是方框</h2>
  <p>Pyodide 环境没有系统字体。桌面端会写入完整的 HarmonyOS Sans SC，网页端使用按教程字符集裁剪的子集；自己画图用到生僻字时，桌面端一般正常，网页端可能缺字。切换到本机 Python 也能解决。</p>
</section>

<section>
  <h2>程序等待输入没有反应</h2>
  <p><code>input()</code> 的输入框在输出终端底部，需要先点进去再输入。本机引擎通过子进程 stdin 传递，Pyodide 通过 worker 回传；点「中止」可以结束当前运行。</p>
</section>

<section>
  <h2>安装扩展包失败</h2>
  <ul>
    <li>确认当前引擎：Pyodide 只能装纯 Python 包或预编译 wheel。</li>
    <li>检查网络是否可访问 PyPI；离线环境只能用本地 <code>.whl</code>。</li>
    <li>网页端安装的包在刷新后失效，需要在页面内重新安装。</li>
  </ul>
</section>

<section>
  <h2>网页端打开是空白</h2>
  <p>先强制刷新清掉旧缓存。站点部署在子路径下，直接双击本地文件无法运行，需要用静态服务器按仓库子路径访问。</p>
</section>

<section>
  <h2>手机上只有教程</h2>
  <p>网页端在窄屏（≤900px）固定为教程阅读模式，隐藏编辑器、终端与测验。想写代码请用桌面端或桌面浏览器。</p>
</section>

<section>
  <h2>数据存在哪里</h2>
  <p>桌面端由应用数据目录保存配置、工作区文件与会话；网页端全部在本浏览器 localStorage。设置页的「本地数据」能查看占用并一键清空。</p>
</section>
`},{id:"dev",group:"reference",title:"本地开发",icon:"terminal",summary:"技术栈、常用命令、目录结构与站点构建。",body:`
<section>
  <h2>技术栈</h2>
  <p>Tauri 2 + Vue 3 + TypeScript + Vite 6 + <code>@m3e/web</code> 组件库，Python 由本机解释器或 Pyodide 执行。</p>
</section>

<section>
  <h2>常用命令</h2>
  <pre class="code-block"><code>pnpm install      # 安装依赖
pnpm dev          # 桌面端前端开发服务器（1420）
pnpm dev:site     # 文档站 + 网页端开发服务器（1422）
pnpm build        # 构建桌面端前端到 dist/
pnpm build:site   # 构建文档站与网页端到 docs/
pnpm preview:site # 按 /Python-You/ 子路径预览 docs/
pnpm tauri dev    # 带 Tauri 外壳启动
pnpm tauri build  # 打包桌面安装包</code></pre>
</section>

<section>
  <h2>目录</h2>
  <table class="doc-table">
    <thead><tr><th>路径</th><th>内容</th></tr></thead>
    <tbody>
      <tr><td><code>src/</code></td><td>桌面端、网页端与文档站共用的 Vue 源码</td></tr>
      <tr><td><code>src-tauri/</code></td><td>Rust 外壳：文件系统、解释器、pip、更新</td></tr>
      <tr><td><code>web/</code></td><td>网页端入口与静态资源</td></tr>
      <tr><td><code>docs/site/</code></td><td>文档站源码（本页所在站点）</td></tr>
      <tr><td><code>docs/</code></td><td>GitHub Pages 发布目录：<code>index.html</code>、<code>assets/</code>、<code>pyodide/</code>、<code>web/</code></td></tr>
      <tr><td><code>tests/</code></td><td><code>node tests/run.mjs</code> 运行的回归用例</td></tr>
    </tbody>
  </table>
</section>

<section>
  <h2>站点构建</h2>
  <p><code>pnpm build:site</code> 用一次多页构建同时产出文档站与网页端：先构建到临时目录，再把 <code>assets/</code>、<code>pyodide/</code>、<code>web/</code> 与入口 HTML 同步进 <code>docs/</code>，源码保留在 <code>docs/site/</code> 与 <code>docs/public/</code>。站点按仓库名部署在 <code>/Python-You/</code> 子路径，换仓库或自定义域名时用 <code>VITE_BASE</code> 覆盖。</p>
</section>
`},{id:"privacy",group:"reference",title:"隐私政策",icon:"policy",summary:"数据存储位置、联网行为与不收集的信息。",body:`
<section>
  <h2>概要</h2>
  <p>没有账号，也不上传你的代码。数据只存在你自己的设备上；只有装扩展包、检查更新或点外链时才会联网。</p>
</section>

<section>
  <h2>数据存在哪里</h2>
  <table class="doc-table">
    <thead><tr><th>形态</th><th>存储位置</th></tr></thead>
    <tbody>
      <tr><td>桌面端工作区</td><td>应用数据目录下的默认工作区，或你通过「文件 → 打开文件夹」选择的本地文件夹；代码就是普通文件</td></tr>
      <tr><td>桌面端配置</td><td>应用本地的配置文件（界面主题、解释器选择、布局与各开关）</td></tr>
      <tr><td>网页端</td><td>浏览器 localStorage 中的 <code>python_you_*</code> 键：虚拟工作区、会话、教程进度与配置</td></tr>
      <tr><td>插件</td><td>与工作区同级的 <code>plugins/</code> 目录，权限由插件清单声明</td></tr>
    </tbody>
  </table>
  <p>这些内容不上传。项目没有后端服务，也没有用户数据库。</p>
</section>

<section>
  <h2>不收集的信息</h2>
  <ul>
    <li>没有账号和登录，不收集姓名、邮箱、手机号。</li>
    <li>没有遥测、埋点、崩溃上报与使用统计。</li>
    <li>没有广告，也没有广告 SDK 和分析脚本。</li>
    <li>只访问你打开的工作区和插件目录，不读其他文件。</li>
  </ul>
</section>

<section>
  <h2>什么时候会联网</h2>
  <ul>
    <li><strong>安装或更新扩展包</strong>：桌面端经 pip 从 PyPI 下载；网页端按需从 PyPI 加载包文件。</li>
    <li><strong>网页端首次打开</strong>：Pyodide 运行时随站点提供，浏览器会缓存。之后装的包才从外部下载。</li>
    <li><strong>检查更新</strong>：桌面端每次启动查一次 GitHub Releases，可以在设置里关掉；网页端不查。</li>
  </ul>
</section>

<section>
  <h2>你可以删除什么</h2>
  <ul>
    <li>设置页「清除本地数据」会删除全部 <code>python_you_*</code> 本地键（工作区、配置、会话、教程进度）并重新加载应用。</li>
    <li>桌面端工作区是普通文件夹，直接删。插件删掉 <code>plugins/</code> 下的目录。</li>
    <li>网页端清掉浏览器里这个站点的数据，就删干净了。</li>
  </ul>
</section>

<section>
  <h2>第三方组件</h2>
  <p>用了这些开源组件：Pyodide、Vue、CodeMirror、@m3e/web、highlight.js、Tauri。按各自许可证分发，不含广告和数据收集；许可证在仓库里。</p>
</section>

<section>
  <h2>改动与反馈</h2>
  <p>隐私行为有变化就更新这页。有问题去 ${L($,"GitHub 仓库")} 提 Issue。</p>
</section>
`}],ge={zh:{GROUPS:gt,SERIES:_e,HIGHLIGHTS:mt,PAGES:bt},en:{GROUPS:ht,SERIES:ke,HIGHLIGHTS:pt,PAGES:ut}};function ae(n){return ge[n]??ge.zh}const yt={class:"landing"},ft={class:"landing-nav"},wt=["aria-label"],vt={class:"nav-link",href:"./web/"},kt=["href"],_t=["title"],Pt={class:"material-symbols-rounded"},St={class:"landing-main"},Tt={class:"hero"},$t={class:"hero-copy"},xt={class:"hero-subtitle"},Ct={class:"hero-desc"},At={class:"hero-actions"},Dt={class:"hero-meta"},Et={class:"hero-visual"},Lt=["src","alt"],zt=["aria-label"],It={class:"feature-body"},Rt={class:"feature-head"},Wt={class:"material-symbols-rounded"},Ht=["aria-label"],Ot={class:"shot"},Nt={class:"shot-frame"},qt=["src","alt"],Gt={class:"shot"},Ft={class:"shot-frame"},Yt=["src","alt"],Mt={class:"closing"},Ut={class:"closing-actions"},Vt={class:"closing-link",href:"#/home"},jt=["href"],Qt={class:"landing-foot"},Bt=["href"],Kt=G({__name:"Landing",props:{dark:{type:Boolean},version:{}},emits:["enter-docs","toggle-theme"],setup(n,{emit:l}){const h=l,{locale:w}=Q(),b=f(()=>ae(w.value).HIGHLIGHTS),v=m=>`/Python-You/web/${m}`,_="/Python-You/appIcon.ico",A=()=>{location.href="./web/"},S=()=>{location.hash="#/download-page"};return(m,p)=>(r(),c("div",yt,[e("header",ft,[e("button",{type:"button",class:"nav-brand",onClick:p[0]||(p[0]=k=>h("enter-docs"))},[e("img",{class:"nav-logo",src:_,alt:""}),p[4]||(p[4]=e("span",null,"Python You",-1))]),e("nav",{class:"nav-links","aria-label":t(o)("siteNavAria")},[e("button",{type:"button",class:"nav-link",onClick:p[1]||(p[1]=k=>h("enter-docs"))},s(t(o)("navDocs")),1),e("button",{type:"button",class:"nav-link",onClick:S},s(t(o)("navDownload")),1),e("a",vt,s(t(o)("navWeb")),1),e("a",{class:"nav-link",href:t($),target:"_blank",rel:"noreferrer"},"GitHub",8,kt),q(V,{class:"nav-lang"}),e("m3e-icon-button",{size:"small",variant:"standard",title:n.dark?t(o)("toggleToLight"):t(o)("toggleToDark"),onClick:p[2]||(p[2]=k=>h("toggle-theme"))},[e("span",Pt,s(n.dark?"light_mode":"dark_mode"),1)],8,_t)],8,wt)]),e("main",St,[e("section",Tt,[e("div",$t,[p[8]||(p[8]=e("h1",{class:"hero-title"},"Python You",-1)),e("p",xt,s(t(o)("heroSubtitle")),1),e("p",Ct,s(t(o)("heroDesc")),1),e("div",At,[e("m3e-button",{variant:"filled",onClick:p[3]||(p[3]=k=>h("enter-docs"))},[p[5]||(p[5]=e("span",{slot:"icon",class:"material-symbols-rounded"},"menu_book",-1)),P(" "+s(t(o)("heroStartReading")),1)]),e("m3e-button",{variant:"tonal",onClick:A},[p[6]||(p[6]=e("span",{slot:"icon",class:"material-symbols-rounded"},"open_in_new",-1)),P(" "+s(t(o)("openWeb")),1)]),e("m3e-button",{variant:"text",onClick:S},[p[7]||(p[7]=e("span",{slot:"icon",class:"material-symbols-rounded"},"download",-1)),P(" "+s(t(o)("downloadDesktop")),1)])]),e("p",Dt,[e("span",null,"v"+s(n.version),1),e("span",null,s(t(o)("platform")),1)])]),e("figure",Et,[e("img",{src:v("screenshoot1.png"),alt:t(o)("heroAlt")},null,8,Lt)])]),e("section",{class:"features","aria-label":t(o)("featuresAria")},[(r(!0),c(R,null,H(b.value,k=>(r(),c("m3e-card",{key:k.title,variant:"filled",class:"feature-card"},[e("div",It,[e("div",Rt,[e("span",Wt,s(k.icon),1),e("h2",null,s(k.title),1)]),e("p",null,s(k.text),1)])]))),128))],8,zt),e("section",{class:"gallery","aria-label":t(o)("galleryAria")},[e("figure",Ot,[e("div",Nt,[e("img",{src:v("screenshoot2.png"),alt:t(o)("shotQuizAlt")},null,8,qt)]),e("figcaption",null,s(t(o)("shotQuizCaption")),1)]),e("figure",Gt,[e("div",Ft,[e("img",{src:v("screenshoot3.png"),alt:t(o)("shotPluginsAlt")},null,8,Yt)]),e("figcaption",null,s(t(o)("shotPluginsCaption")),1)])],8,Ht),e("section",Mt,[e("h2",null,s(t(o)("closingTitle")),1),e("p",null,s(t(o)("closingText")),1),e("div",Ut,[e("m3e-button",{variant:"filled",onClick:A},s(t(o)("openWeb")),1),e("a",Vt,s(t(o)("heroStartReading")),1),e("a",{class:"closing-link",href:t($),target:"_blank",rel:"noreferrer"},s(t(o)("closingRepoLink")),9,jt)])])]),e("footer",Qt,[e("span",null,"Python You v"+s(n.version),1),e("a",{href:`${t($)}/blob/main/LICENSE`,target:"_blank",rel:"noreferrer"},s(t(o)("license")),9,Bt)])]))}}),Jt=j(Kt,[["__scopeId","data-v-eeb9cf89"]]),Zt={class:"download-page"},Xt={class:"download-nav"},eo=["aria-label"],to={class:"nav-link",href:"#/home"},oo=["href"],so=["title"],no={class:"material-symbols-rounded"},io={class:"download-main"},ao={class:"download-title"},ro={class:"download-lede"},lo={class:"download-actions"},co={class:"download-meta"},ho={class:"info-card signing"},po={class:"info-head"},uo={class:"info-card"},go={class:"info-head"},mo={class:"info-list"},bo={href:"./web/"},yo=["href"],fo={class:"download-note"},wo={href:"#/download"},vo={class:"download-foot"},ko=["href"],_o=G({__name:"DownloadPage",props:{dark:{type:Boolean},version:{}},emits:["toggle-theme"],setup(n,{emit:l}){const h=l,{locale:w}=Q(),b=f(()=>{var S;return((S=ae(w.value).PAGES.find(m=>m.id==="download"))==null?void 0:S.title)??""}),v="/Python-You/appIcon.ico",_=()=>{window.open(B,"_blank","noreferrer")},A=()=>{location.href="./web/"};return(S,m)=>(r(),c("div",Zt,[e("header",Xt,[e("a",{class:"nav-brand",href:"#/landing"},[e("img",{class:"nav-logo",src:v,alt:""}),m[1]||(m[1]=e("span",null,"Python You",-1))]),e("nav",{class:"nav-links","aria-label":t(o)("siteNavAria")},[e("a",to,s(t(o)("navDocs")),1),e("a",{class:"nav-link",href:t($),target:"_blank",rel:"noreferrer"},"GitHub",8,oo),q(V,{class:"nav-lang"}),e("m3e-icon-button",{size:"small",variant:"standard",title:n.dark?t(o)("toggleToLight"):t(o)("toggleToDark"),onClick:m[0]||(m[0]=p=>h("toggle-theme"))},[e("span",no,s(n.dark?"light_mode":"dark_mode"),1)],8,so)],8,eo)]),e("main",io,[e("h1",ao,s(t(o)("downloadTitle")),1),e("p",ro,s(t(o)("downloadLede")),1),e("div",lo,[e("m3e-button",{variant:"filled",onClick:_},[m[2]||(m[2]=e("span",{slot:"icon",class:"material-symbols-rounded"},"download",-1)),P(" "+s(t(o)("downloadGoGithub")),1)]),e("m3e-button",{variant:"tonal",onClick:A},[m[3]||(m[3]=e("span",{slot:"icon",class:"material-symbols-rounded"},"open_in_new",-1)),P(" "+s(t(o)("downloadUseWeb")),1)])]),e("p",co,[e("span",null,"v"+s(n.version),1),e("span",null,s(t(o)("platform")),1)]),e("section",ho,[e("div",po,[m[4]||(m[4]=e("span",{class:"material-symbols-rounded"},"verified_user",-1)),e("h2",null,s(t(o)("signingTitle")),1)]),e("p",null,s(t(o)("signingText")),1)]),e("section",uo,[e("div",go,[m[5]||(m[5]=e("span",{class:"material-symbols-rounded"},"alt_route",-1)),e("h2",null,s(t(o)("otherWaysTitle")),1)]),e("ul",mo,[e("li",null,[e("a",bo,s(t(o)("webEntryLabel")),1),e("span",null,s(t(o)("webEntryText")),1)]),e("li",null,[e("a",{href:t($),target:"_blank",rel:"noreferrer"},s(t(o)("sourceEntryLabel")),9,yo),e("span",null,s(t(o)("sourceEntryText")),1)])])]),e("p",fo,[P(s(t(o)("downloadNotePrefix"))+" ",1),e("a",wo,s(b.value),1),P(s(t(o)("downloadNoteSuffix")),1)])]),e("footer",vo,[e("span",null,"Python You v"+s(n.version),1),e("a",{href:`${t($)}/blob/main/LICENSE`,target:"_blank",rel:"noreferrer"},s(t(o)("license")),9,ko)])]))}}),Po=j(_o,[["__scopeId","data-v-f5d9b1ad"]]),So={key:2,class:"mobile-bar"},To=["title"],$o={class:"material-symbols-rounded"},xo={class:"brand mobile-brand",href:"#/landing"},Co=["title"],Ao={class:"material-symbols-rounded"},Do=["aria-label"],Eo={class:"side-head"},Lo={class:"brand",href:"#/landing"},zo={class:"brand-version"},Io={class:"side-foot"},Ro=["title"],Wo={class:"material-symbols-rounded"},Ho=["title"],Oo=["href","title"],No=["title"],qo=["aria-label"],Go={key:5,class:"doc-main"},Fo={class:"content-wrapper"},Yo={class:"doc-article"},Mo={class:"article-head"},Uo={class:"article-title","m3e-toc-ignore":""},Vo={class:"article-summary"},jo={key:0,class:"home-actions"},Qo={class:"meta-bar"},Bo={class:"meta-item"},Ko={class:"meta-item"},Jo={key:0,class:"home-highlights"},Zo={class:"highlight-body"},Xo={class:"highlight-head"},es={class:"material-symbols-rounded"},ts=["innerHTML"],os=["aria-label"],ss={key:1},ns={key:0,class:"toc-sidebar"},is={for:"doc-article","max-depth":"2",class:"doc-toc"},as={slot:"overline"},ds={slot:"title"},oe="python_you_doc_theme",me=1180,rs=G({__name:"App",setup(n){const l="0.9.15",h="/Python-You/appIcon.ico",{locale:w}=Q(),b=f(()=>ae(w.value)),v=f(()=>b.value.GROUPS),_=f(()=>b.value.PAGES),A=f(()=>b.value.HIGHLIGHTS),S=()=>{const d=location.hash.replace(/^#\/?/,""),[i=""]=d.split("/");return i||"landing"},m=["landing","download-page"],p=z(S()),k=f(()=>p.value==="landing"),y=f(()=>p.value==="download-page"),u=f(()=>k.value||y.value),a=f(()=>_.value.find(d=>d.id===p.value)??_.value[0]),g=f(()=>a.value.id==="home"),I=f(()=>_.value.indexOf(a.value)),K=f(()=>_.value[I.value-1]),J=f(()=>_.value[I.value+1]),Pe=f(()=>{let d=0;return a.value.body.replace(/<h([23])>/g,(i,T)=>`<h${T} id="${a.value.id}-${++d}">`)}),Se=f(()=>{const d=a.value.body.replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim();if(we()==="en"){const i=d.split(" ").filter(Boolean).length;return Math.max(1,Math.round(i/200))}return Math.max(1,Math.round(d.length/320))}),Z=f(()=>k.value?o("titleLanding"):y.value?o("titleDownload"):g.value?o("titleDocsHome"):ne("titleDocsPage",{page:a.value.title})),F=d=>{C.value=!1,d!==p.value&&(location.hash=`#/${d}`)},X=()=>{const d=S();if(!m.includes(d)&&!_.value.some(i=>i.id===d)){location.replace("#/landing"),p.value="landing";return}p.value=d},de=()=>{location.href="./web/"},Te=()=>{window.open(B,"_blank","noreferrer")},D=z(!1),N=window.matchMedia("(max-width: 900px)"),ee=window.matchMedia("(prefers-color-scheme: dark)"),Y=z(N.matches),C=z(!1),re=z(window.innerWidth>=me),te=(d,i=!1)=>{D.value=d,document.documentElement.classList.toggle("dark",d);const T=document.querySelector('meta[name="theme-color"]');if(T&&T.setAttribute("content",d?"#1a1c1e":"#fdfcff"),i)try{localStorage.setItem(oe,d?"dark":"light")}catch{}},M=()=>te(!D.value,!0),le=d=>{let i=null;try{i=localStorage.getItem(oe)}catch{}i||te(d.matches)},U=()=>{Y.value=N.matches,re.value=window.innerWidth>=me,N.matches||(C.value=!1)},ce=z(null),he=(d=0)=>{const i=$e(ce.value);if(i){i.scrollTop=0;return}d<10&&requestAnimationFrame(()=>he(d+1))};return se(p,async()=>{if(document.title=Z.value,await Ee(),u.value){const d=document.querySelector(".landing, .download-page");d&&(d.scrollTop=0);return}he()}),se(w,()=>{document.title=Z.value}),Le(()=>{let d=null;try{d=localStorage.getItem(oe)}catch{}te(d?d==="dark":ee.matches),X(),document.title=Z.value,window.addEventListener("hashchange",X),N.addEventListener("change",U),ee.addEventListener("change",le),window.addEventListener("resize",U)}),ze(()=>{window.removeEventListener("hashchange",X),N.removeEventListener("change",U),ee.removeEventListener("change",le),window.removeEventListener("resize",U)}),(d,i)=>(r(),c("div",{class:W(["doc-app",{"is-mobile":Y.value,"is-drawer-open":C.value,"is-standalone":u.value}])},[k.value?(r(),pe(Jt,{key:0,dark:D.value,version:t(l),onEnterDocs:i[0]||(i[0]=T=>F("home")),onToggleTheme:M},null,8,["dark","version"])):y.value?(r(),pe(Po,{key:1,dark:D.value,version:t(l),onToggleTheme:M},null,8,["dark","version"])):x("",!0),Y.value&&!u.value?(r(),c("header",So,[e("m3e-icon-button",{size:"small",variant:"standard",title:C.value?t(o)("closeDocs"):t(o)("openDocs"),onClick:i[1]||(i[1]=T=>C.value=!C.value)},[e("span",$o,s(C.value?"close":"menu"),1)],8,To),e("a",xo,[e("img",{class:"brand-logo",src:h,alt:""}),e("span",null,[i[5]||(i[5]=P("Python You",-1)),e("em",null,s(t(o)("docLabel")),1)])]),q(V,{class:"mobile-lang"}),e("m3e-icon-button",{size:"small",variant:"standard",title:D.value?t(o)("toggleToLight"):t(o)("toggleToDark"),onClick:M},[e("span",Ao,s(D.value?"light_mode":"dark_mode"),1)],8,Co)])):x("",!0),u.value?x("",!0):(r(),c("aside",{key:3,class:"doc-sidebar","aria-label":t(o)("docsAria")},[e("div",Eo,[e("a",Lo,[e("img",{class:"brand-logo",src:h,alt:""}),e("span",null,[i[6]||(i[6]=P("Python You",-1)),e("em",null,s(t(o)("docLabel")),1)])]),e("span",zo,"v"+s(t(l)),1)]),q(at,{groups:v.value,pages:_.value,"active-id":a.value.id,onSelect:F},null,8,["groups","pages","active-id"]),e("div",Io,[e("m3e-icon-button",{size:"small",variant:"standard",title:D.value?t(o)("toggleToLight"):t(o)("toggleToDark"),onClick:M},[e("span",Wo,s(D.value?"light_mode":"dark_mode"),1)],8,Ro),q(V,{class:"side-lang"}),e("m3e-icon-button",{size:"small",variant:"standard",title:t(o)("openWebTitle"),onClick:de},[...i[7]||(i[7]=[e("span",{class:"material-symbols-rounded"},"open_in_new",-1)])],8,Ho),e("a",{href:t($),target:"_blank",rel:"noreferrer",class:"foot-link",title:t(o)("githubRepo")},[e("m3e-icon-button",{size:"small",variant:"standard",title:t(o)("githubRepo")},[...i[8]||(i[8]=[e("span",{class:"material-symbols-rounded"},"code",-1)])],8,No)],8,Oo)])],8,Do)),Y.value&&C.value&&!u.value?(r(),c("button",{key:4,type:"button",class:"drawer-backdrop","aria-label":t(o)("drawerAria"),onClick:i[2]||(i[2]=T=>C.value=!1)},null,8,qo)):x("",!0),u.value?x("",!0):(r(),c("main",Go,[e("m3e-content-pane",{ref_key:"paneRef",ref:ce,id:"doc-article",class:"doc-pane"},[e("div",Fo,[e("article",Yo,[e("header",Mo,[e("h1",Uo,s(a.value.title),1),e("p",Vo,s(a.value.summary),1),g.value?(r(),c("div",jo,[e("m3e-button",{variant:"filled",onClick:de},[i[9]||(i[9]=e("span",{slot:"icon",class:"material-symbols-rounded"},"open_in_new",-1)),P(" "+s(t(o)("openWeb")),1)]),e("m3e-button",{variant:"tonal",onClick:Te},[i[10]||(i[10]=e("span",{slot:"icon",class:"material-symbols-rounded"},"download",-1)),P(" "+s(t(o)("downloadDesktop")),1)])])):x("",!0),e("div",Qo,[e("span",Bo,[i[11]||(i[11]=e("span",{class:"material-symbols-rounded"},"schedule",-1)),P(" "+s(t(ne)("readingTime",{minutes:Se.value})),1)]),i[13]||(i[13]=e("span",{class:"meta-sep"},"·",-1)),e("span",Ko,[i[12]||(i[12]=e("span",{class:"material-symbols-rounded"},"new_releases",-1)),P(" v"+s(t(l)),1)])])]),g.value?(r(),c("div",Jo,[(r(!0),c(R,null,H(A.value,T=>(r(),c("m3e-card",{key:T.title,variant:"filled",class:"highlight-card"},[e("div",Zo,[e("div",Xo,[e("span",es,s(T.icon),1),e("h3",null,s(T.title),1)]),e("p",null,s(T.text),1)])]))),128))])):x("",!0),e("div",{class:"doc-body",innerHTML:Pe.value},null,8,ts),e("nav",{class:"page-nav","aria-label":t(o)("pageNavAria")},[K.value?(r(),c("button",{key:0,type:"button",class:"page-link",onClick:i[3]||(i[3]=T=>F(K.value.id))},[i[14]||(i[14]=e("span",{class:"material-symbols-rounded"},"arrow_back",-1)),P(" "+s(K.value.title),1)])):(r(),c("span",ss)),J.value?(r(),c("button",{key:2,type:"button",class:"page-link is-next",onClick:i[4]||(i[4]=T=>F(J.value.id))},[P(s(J.value.title)+" ",1),i[15]||(i[15]=e("span",{class:"material-symbols-rounded"},"arrow_forward",-1))])):x("",!0)],8,os)]),re.value?(r(),c("aside",ns,[e("m3e-toc",is,[e("span",as,s(g.value?t(o)("tocHomeLabel"):a.value.title),1),e("span",ds,s(t(o)("tocTitle")),1)])])):x("",!0)])],512)]))],2))}});Ie(rs).mount("#root");
