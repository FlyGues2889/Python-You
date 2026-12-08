import{_ as Z,p as tt}from"./index.web-Bf6U6Asq.js";import{d as Q,r as et,w as K,o as i,c as n,a as t,b as ot,v as st,F as x,e as R,f as P,g as w,h as b,t as l,n as H,i as dt,j as it,k as nt,l as g,u as E,m as at,p as lt}from"./vendor-vue-DCdGAw9m.js";import"./vendor-m3e-Ael20cWA.js";const ct={class:"doc-tree","aria-label":"文档目录"},rt={class:"tree-search"},ht={class:"tree-scroll"},pt={key:0,class:"tree-list"},ut=["open","onOpening","onClosing"],mt={slot:"leading",class:"material-symbols-rounded-fill"},bt={class:"tree-name"},yt={slot:"items",class:"tree-children"},vt=["aria-current","onClick"],gt={class:"tree-name"},_t={class:"result-label"},kt={class:"tree-list"},ft=["aria-current","onClick"],Pt={class:"tree-name"},wt={key:0,class:"tree-empty"},U="python_you_doc_tree",St=Q({__name:"DocTree",props:{groups:{},pages:{},activeId:{}},emits:["select"],setup(h,{emit:S}){const y=h,I=S,u=w(""),r=et(T());function T(){try{const c=localStorage.getItem(U);if(!c)return{};const d=JSON.parse(c);if(!d||typeof d!="object")return{};const s={};for(const[a,$]of Object.entries(d))typeof $=="boolean"&&(s[a]=$);return s}catch{return{}}}const O=()=>{try{localStorage.setItem(U,JSON.stringify({...r}))}catch{}},v=c=>r[c]??!0,_=(c,d)=>{v(c)!==d&&(r[c]=d,O())};K(()=>y.activeId,()=>{var d;const c=(d=y.pages.find(s=>s.id===y.activeId))==null?void 0:d.group;c&&!v(c)&&_(c,!0)},{immediate:!0});const A=b(()=>{const c=u.value.trim().toLowerCase();return y.groups.map(d=>({...d,pages:y.pages.filter(s=>s.group===d.id&&(!c||`${s.title} ${s.summary}`.toLowerCase().includes(c)))})).filter(d=>d.pages.length>0)});return(c,d)=>(i(),n("nav",ct,[t("div",rt,[t("m3e-search-bar",{clearable:"",onClear:d[1]||(d[1]=s=>u.value="")},[d[2]||(d[2]=t("span",{slot:"leading",class:"material-symbols-rounded"},"search",-1)),ot(t("input",{slot:"input","onUpdate:modelValue":d[0]||(d[0]=s=>u.value=s),placeholder:"搜索文档","aria-label":"搜索文档"},null,512),[[st,u.value]])],32)]),t("div",ht,[u.value.trim()?(i(),n(x,{key:1},[(i(!0),n(x,null,R(A.value,s=>(i(),n("div",{key:s.id,class:"tree-result"},[t("p",_t,l(s.label),1),t("m3e-action-list",kt,[(i(!0),n(x,null,R(s.pages,a=>(i(),n("m3e-list-action",{key:a.id,class:H(["tree-row",{"is-active":a.id===h.activeId}]),"aria-current":a.id===h.activeId?"page":void 0,onClick:$=>I("select",a.id)},[t("span",{slot:"leading",class:H(a.id===h.activeId?"material-symbols-rounded-fill":"material-symbols-rounded")},l(a.icon),3),t("span",Pt,l(a.title),1)],10,ft))),128))])]))),128)),A.value.length===0?(i(),n("p",wt,"没有匹配的页面")):P("",!0)],64)):(i(),n("m3e-action-list",pt,[(i(!0),n(x,null,R(A.value,s=>(i(),n("m3e-expandable-list-item",{key:s.id,class:"tree-group",open:v(s.id),onOpening:a=>_(s.id,!0),onClosing:a=>_(s.id,!1)},[t("span",mt,l(v(s.id)?"folder_open":"folder"),1),t("span",bt,l(s.label),1),t("div",yt,[(i(!0),n(x,null,R(s.pages,a=>(i(),n("m3e-list-action",{key:a.id,class:H(["tree-row",{"is-active":a.id===h.activeId}]),"aria-current":a.id===h.activeId?"page":void 0,onClick:$=>I("select",a.id)},[t("span",{slot:"leading",class:H(a.id===h.activeId?"material-symbols-rounded-fill":"material-symbols-rounded")},l(a.icon),3),t("span",gt,l(a.title),1)],10,vt))),128))])],40,ut))),128))]))])]))}}),$t=Z(St,[["__scopeId","data-v-3bb2c357"]]),Y="https://github.com/flygues2889/Python-You",X=`${Y}/releases/latest`,k=(h,S)=>`<a href="${h}">${S}</a>`,Ct=[{id:"start",label:"开始"},{id:"usage",label:"使用"},{id:"extend",label:"扩展"},{id:"reference",label:"参考"}],Et=[{name:"Python 教程",stages:6,topics:65,desc:"基础语法、容器、控制流、函数与对象、标准库、数据可视化"},{name:"Python 参考手册",stages:4,topics:17,desc:"语言速查、容器方法、标准库 API、命令行与工具"},{name:"数据库",stages:2,topics:10,desc:"SQLite 入门、建表与增删改查、参数化查询、排序聚合"},{name:"爬虫和数据分析",stages:2,topics:11,desc:"pandas 的 Series / DataFrame、CSV 读写、HTTP 请求与解析"},{name:"Web",stages:2,topics:11,desc:"HTTP 基础、URL 与状态码、JSON 与 REST、调用接口"},{name:"自动化",stages:2,topics:11,desc:"pathlib 与文件批处理、CSV 汇总、定时任务、日志"}],xt=[{icon:"rocket_launch",title:"打开即用",text:"Pyodide 随安装包发布，不装 CPython、不配环境变量也能运行示例。"},{icon:"memory",title:"引擎自动选择",text:"本机 Python → Pyodide，都不可用时明确提示；演示模式需在设置中手动开启。"},{icon:"menu_book",title:"教程与测验绑定",text:"6 个系列 125 个主题、283 道题，代码片段可一键带进编辑器运行。"},{icon:"extension",title:"可扩展",text:"插件可注入教程、题库、主题、命令、面板与受权限约束的宿主 API。"}],f=[{id:"home",group:"start",title:"概览",icon:"home",summary:"Windows 桌面端 Python IDE，内置教程、测验与代码运行；另有浏览器内直接使用的网页端。",body:`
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
      ${Et.map(h=>`<tr><td>${h.name}</td><td>${h.stages}</td><td>${h.topics}</td><td>${h.desc}</td></tr>`).join("")}
    </tbody>
  </table>
  <p>课后测验共 75 组 283 题，覆盖单选、多选、填空、排序与代码五种题型。</p>
</section>

<section>
  <h2>从哪开始</h2>
  <ul>
    <li>第一次用：${k("#/download","下载与安装")} → ${k("#/quickstart","快速开始")}。</li>
    <li>想先看界面：直接${k("./web/","打开网页端")}，教程、测验和编辑器都在浏览器里。</li>
    <li>要写插件：${k("#/plugins","插件")} 里有清单、权限与扩展点说明。</li>
  </ul>
</section>
`},{id:"download",group:"start",title:"下载与安装",icon:"download",summary:"桌面端安装包、网页端入口，以及首次启动会生成什么。",body:`
<section>
  <h2>桌面端</h2>
  <p>在 ${k(X,"GitHub Releases")} 下载最新安装包，运行后按向导安装。应用为 Windows 10 / 11 64 位构建，使用 Tauri 2 打包，安装体积主要来自内置的 Pyodide 运行时。</p>
  <p>应用内置检查更新：有新版本时会弹出说明，可直接下载并在下次启动时替换，不需要手动卸载。</p>
</section>

<section>
  <h2>网页端</h2>
  <p>直接打开${k("./web/","网页端")}即可使用，无需安装。推荐较新版本的 Chrome、Edge、Firefox 或 Safari；首次加载需要下载 WebAssembly 运行时，之后走浏览器缓存。</p>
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
  <p>${k(`${Y}#扩展插件`,"README · 扩展插件")}</p>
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
`}],It={key:0,class:"mobile-bar"},Tt=["title"],At={class:"material-symbols-rounded"},Lt=["title"],Rt={class:"material-symbols-rounded"},Ht={class:"doc-sidebar","aria-label":"文档目录"},Ot={class:"side-head"},Mt={class:"brand-version"},Vt={class:"side-foot"},Wt=["title"],Dt={class:"material-symbols-rounded"},Nt=["href"],Yt={class:"doc-main"},Gt={class:"content-wrapper"},Ft={class:"doc-article"},zt={class:"article-head"},jt={class:"article-title","m3e-toc-ignore":""},qt={class:"article-summary"},Bt={key:0,class:"home-actions"},Ut={class:"meta-bar"},Jt={class:"meta-item"},Qt={class:"meta-item"},Kt={key:0,class:"home-highlights"},Xt={class:"highlight-body"},Zt={class:"highlight-head"},te={class:"material-symbols-rounded"},ee=["innerHTML"],oe={class:"page-nav","aria-label":"翻页"},se={key:1},de={key:0,class:"toc-sidebar"},ie={for:"doc-article","max-depth":"2",class:"doc-toc"},ne={slot:"overline"},N="python_you_doc_theme",J=1180,ae=Q({__name:"App",setup(h){const S="0.4.11",y="/Python-You/appIcon.ico",I=()=>{const o=location.hash.replace(/^#\/?/,""),[e=""]=o.split("/");return e||"home"},u=w(I()),r=b(()=>f.find(o=>o.id===u.value)??f[0]),T=b(()=>r.value.id==="home"),O=b(()=>f.indexOf(r.value)),v=b(()=>f[O.value-1]),_=b(()=>f[O.value+1]),G=b(()=>{let o=0;return r.value.body.replace(/<h([23])>/g,(e,p)=>`<h${p} id="${r.value.id}-${++o}">`)}),A=b(()=>{const o=r.value.body.replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim();return Math.max(1,Math.round(o.length/320))}),c=b(()=>T.value?"Python You · 文档":`${r.value.title} · Python You 文档`),d=o=>{m.value=!1,o!==u.value&&(location.hash=`#/${o}`)},s=()=>{const o=I();if(!f.some(e=>e.id===o)){location.replace("#/home"),u.value="home";return}u.value=o},a=()=>{location.href="./web/"},$=()=>{window.open(X,"_blank","noreferrer")},C=w(!1),L=window.matchMedia("(max-width: 900px)"),W=window.matchMedia("(prefers-color-scheme: dark)"),M=w(L.matches),m=w(!1),F=w(window.innerWidth>=J),D=(o,e=!1)=>{C.value=o,document.documentElement.classList.toggle("dark",o);const p=document.querySelector('meta[name="theme-color"]');if(p&&p.setAttribute("content",o?"#1a1c1e":"#fdfcff"),e)try{localStorage.setItem(N,o?"dark":"light")}catch{}},z=()=>D(!C.value,!0),j=o=>{let e=null;try{e=localStorage.getItem(N)}catch{}e||D(o.matches)},V=()=>{M.value=L.matches,F.value=window.innerWidth>=J,L.matches||(m.value=!1)},q=w(null),B=(o=0)=>{const e=tt(q.value);if(e){e.scrollTop=0;return}o<10&&requestAnimationFrame(()=>B(o+1))};return K(()=>r.value.id,async()=>{document.title=c.value,await dt(),B()}),it(()=>{let o=null;try{o=localStorage.getItem(N)}catch{}D(o?o==="dark":W.matches),location.hash||history.replaceState(null,"",`${location.pathname}${location.search}#/home`),s(),document.title=c.value,window.addEventListener("hashchange",s),L.addEventListener("change",V),W.addEventListener("change",j),window.addEventListener("resize",V)}),nt(()=>{window.removeEventListener("hashchange",s),L.removeEventListener("change",V),W.removeEventListener("change",j),window.removeEventListener("resize",V)}),(o,e)=>(i(),n("div",{class:H(["doc-app",{"is-mobile":M.value,"is-drawer-open":m.value}])},[M.value?(i(),n("header",It,[t("m3e-icon-button",{size:"small",variant:"standard",title:m.value?"关闭目录":"打开目录",onClick:e[0]||(e[0]=p=>m.value=!m.value)},[t("span",At,l(m.value?"close":"menu"),1)],8,Tt),t("a",{class:"brand mobile-brand",href:"#/home"},[t("img",{class:"brand-logo",src:y,alt:""}),e[4]||(e[4]=t("span",null,[g("Python You"),t("em",null,"文档")],-1))]),t("m3e-icon-button",{size:"small",variant:"standard",title:C.value?"切换到亮色":"切换到暗色",onClick:z},[t("span",Rt,l(C.value?"light_mode":"dark_mode"),1)],8,Lt)])):P("",!0),t("aside",Ht,[t("div",Ot,[t("a",{class:"brand",href:"#/home"},[t("img",{class:"brand-logo",src:y,alt:""}),e[5]||(e[5]=t("span",null,[g("Python You"),t("em",null,"文档")],-1))]),t("span",Mt,"v"+l(E(S)),1)]),at($t,{groups:E(Ct),pages:E(f),"active-id":r.value.id,onSelect:d},null,8,["groups","pages","active-id"]),t("div",Vt,[t("m3e-icon-button",{size:"small",variant:"standard",title:C.value?"切换到亮色":"切换到暗色",onClick:z},[t("span",Dt,l(C.value?"light_mode":"dark_mode"),1)],8,Wt),t("m3e-icon-button",{size:"small",variant:"standard",title:"打开网页端",onClick:a},[...e[6]||(e[6]=[t("span",{class:"material-symbols-rounded"},"open_in_new",-1)])]),t("a",{href:E(Y),target:"_blank",rel:"noreferrer",class:"foot-link",title:"GitHub 仓库"},[...e[7]||(e[7]=[t("m3e-icon-button",{size:"small",variant:"standard",title:"GitHub 仓库"},[t("span",{class:"material-symbols-rounded"},"code")],-1)])],8,Nt)])]),M.value&&m.value?(i(),n("button",{key:1,type:"button",class:"drawer-backdrop","aria-label":"关闭目录",onClick:e[1]||(e[1]=p=>m.value=!1)})):P("",!0),t("main",Yt,[t("m3e-content-pane",{ref_key:"paneRef",ref:q,id:"doc-article",class:"doc-pane"},[t("div",Gt,[t("article",Ft,[t("header",zt,[t("h1",jt,l(r.value.title),1),t("p",qt,l(r.value.summary),1),T.value?(i(),n("div",Bt,[t("m3e-button",{variant:"filled",onClick:a},[...e[8]||(e[8]=[t("span",{slot:"icon",class:"material-symbols-rounded"},"open_in_new",-1),g(" 打开网页端 ",-1)])]),t("m3e-button",{variant:"outlined",onClick:$},[...e[9]||(e[9]=[t("span",{slot:"icon",class:"material-symbols-rounded"},"download",-1),g(" 下载桌面端 ",-1)])])])):P("",!0),t("div",Ut,[t("span",Jt,[e[10]||(e[10]=t("span",{class:"material-symbols-rounded"},"schedule",-1)),g(" 阅读约 "+l(A.value)+" 分钟 ",1)]),e[12]||(e[12]=t("span",{class:"meta-sep"},"·",-1)),t("span",Qt,[e[11]||(e[11]=t("span",{class:"material-symbols-rounded"},"new_releases",-1)),g(" v"+l(E(S)),1)])])]),T.value?(i(),n("div",Kt,[(i(!0),n(x,null,R(E(xt),p=>(i(),n("m3e-card",{key:p.title,variant:"outlined",class:"highlight-card"},[t("div",Xt,[t("div",Zt,[t("span",te,l(p.icon),1),t("h3",null,l(p.title),1)]),t("p",null,l(p.text),1)])]))),128))])):P("",!0),t("div",{class:"doc-body",innerHTML:G.value},null,8,ee),t("nav",oe,[v.value?(i(),n("button",{key:0,type:"button",class:"page-link",onClick:e[2]||(e[2]=p=>d(v.value.id))},[e[13]||(e[13]=t("span",{class:"material-symbols-rounded"},"arrow_back",-1)),g(" "+l(v.value.title),1)])):(i(),n("span",se)),_.value?(i(),n("button",{key:2,type:"button",class:"page-link is-next",onClick:e[3]||(e[3]=p=>d(_.value.id))},[g(l(_.value.title)+" ",1),e[14]||(e[14]=t("span",{class:"material-symbols-rounded"},"arrow_forward",-1))])):P("",!0)])]),F.value?(i(),n("aside",de,[t("m3e-toc",ie,[t("span",ne,l(r.value.title==="概览"?"本站":r.value.title),1),e[15]||(e[15]=t("span",{slot:"title"},"本页目录",-1))])])):P("",!0)])],512)])],2))}});lt(ae).mount("#root");
