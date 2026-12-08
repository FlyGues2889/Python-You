import{_ as X,p as Z}from"./index.web-D_LJN8s9.js";import{d as K,r as tt,w as D,o as i,c as l,a as t,b as et,v as ot,n as b,t as u,e as $,F as A,f as V,g as P,h as v,i as st,j as dt,k as at,l as M,u as Y,m as it,p as lt}from"./vendor-vue-Cn1SzmX_.js";import"./vendor-m3e-Ael20cWA.js";const nt={class:"doc-tree","aria-label":"文档目录"},rt={class:"tree-search"},ct={class:"tree-scroll"},ut={key:0,class:"tree-list"},pt=["aria-current"],ht={class:"tree-name"},mt=["open","onOpening","onClosing"],bt={slot:"leading",class:"material-symbols-rounded-fill"},vt={class:"tree-name"},yt={slot:"items",class:"tree-children"},gt=["aria-current","onClick"],ft={class:"tree-name"},kt={key:0,class:"tree-list"},wt=["aria-current"],Pt={class:"tree-name"},$t={class:"result-label"},_t={class:"tree-list"},Ct=["aria-current","onClick"],St={class:"tree-name"},Et={key:1,class:"tree-empty"},F="python_you_doc_tree",It=K({__name:"DocTree",props:{groups:{},pages:{},activeId:{}},emits:["select"],setup(n,{emit:S}){const y=n,f=S,g=P(""),k=tt(p());function p(){try{const a=localStorage.getItem(F);if(!a)return{};const s=JSON.parse(a);if(!s||typeof s!="object")return{};const o={};for(const[r,m]of Object.entries(s))typeof m=="boolean"&&(o[r]=m);return o}catch{return{}}}const T=()=>{try{localStorage.setItem(F,JSON.stringify({...k}))}catch{}},w=a=>k[a]??!0,_=(a,s)=>{w(a)!==s&&(k[a]=s,T())};D(()=>y.activeId,()=>{var s;const a=(s=y.pages.find(o=>o.id===y.activeId))==null?void 0:s.group;a&&!w(a)&&_(a,!0)},{immediate:!0});const x=v(()=>{const a=g.value.trim().toLowerCase();return y.groups.map(s=>({...s,pages:y.pages.filter(o=>o.group===s.id&&(!a||`${o.title} ${o.summary}`.toLowerCase().includes(a)))})).filter(s=>s.pages.length>0)}),c=v(()=>y.pages.find(a=>a.id==="home")??null),C=v(()=>{if(!c.value)return!1;const a=g.value.trim().toLowerCase();return!a||`${c.value.title} ${c.value.summary}`.toLowerCase().includes(a)});return(a,s)=>(i(),l("nav",nt,[t("div",rt,[t("m3e-search-bar",{clearable:"",onClear:s[1]||(s[1]=o=>g.value="")},[s[4]||(s[4]=t("span",{slot:"leading",class:"material-symbols-rounded"},"search",-1)),et(t("input",{slot:"input","onUpdate:modelValue":s[0]||(s[0]=o=>g.value=o),placeholder:"搜索文档","aria-label":"搜索文档"},null,512),[[ot,g.value]])],32)]),t("div",ct,[g.value.trim()?(i(),l(A,{key:1},[c.value&&C.value?(i(),l("m3e-action-list",kt,[t("m3e-list-action",{class:b(["tree-row is-root",{"is-active":n.activeId===c.value.id}]),"aria-current":n.activeId===c.value.id?"page":void 0,onClick:s[3]||(s[3]=o=>f("select",c.value.id))},[t("span",{slot:"leading",class:b(n.activeId===c.value.id?"material-symbols-rounded-fill":"material-symbols-rounded")}," home ",2),t("span",Pt,u(c.value.title),1)],10,wt)])):$("",!0),(i(!0),l(A,null,V(x.value,o=>(i(),l("div",{key:o.id,class:"tree-result"},[t("p",$t,u(o.label),1),t("m3e-action-list",_t,[(i(!0),l(A,null,V(o.pages,r=>(i(),l("m3e-list-action",{key:r.id,class:b(["tree-row",{"is-active":r.id===n.activeId}]),"aria-current":r.id===n.activeId?"page":void 0,onClick:m=>f("select",r.id)},[t("span",{slot:"leading",class:b(r.id===n.activeId?"material-symbols-rounded-fill":"material-symbols-rounded")}," text_snippet ",2),t("span",St,u(r.title),1)],10,Ct))),128))])]))),128)),x.value.length===0&&!(c.value&&C.value)?(i(),l("p",Et,"没有匹配的页面")):$("",!0)],64)):(i(),l("m3e-action-list",ut,[c.value&&C.value?(i(),l("m3e-list-action",{key:0,class:b(["tree-row is-root",{"is-active":n.activeId===c.value.id}]),"aria-current":n.activeId===c.value.id?"page":void 0,onClick:s[2]||(s[2]=o=>f("select",c.value.id))},[t("span",{slot:"leading",class:b(n.activeId===c.value.id?"material-symbols-rounded-fill":"material-symbols-rounded")}," home ",2),t("span",ht,u(c.value.title),1)],10,pt)):$("",!0),(i(!0),l(A,null,V(x.value,o=>(i(),l("m3e-expandable-list-item",{key:o.id,class:"tree-group",open:w(o.id),onOpening:r=>_(o.id,!0),onClosing:r=>_(o.id,!1)},[t("span",bt,u(w(o.id)?"folder_open":"folder"),1),t("span",vt,u(o.label),1),t("div",yt,[(i(!0),l(A,null,V(o.pages,r=>(i(),l("m3e-list-action",{key:r.id,class:b(["tree-row",{"is-active":r.id===n.activeId}]),"aria-current":r.id===n.activeId?"page":void 0,onClick:m=>f("select",r.id)},[t("span",{slot:"leading",class:b(r.id===n.activeId?"material-symbols-rounded-fill":"material-symbols-rounded")}," text_snippet ",2),t("span",ft,u(r.title),1)],10,gt))),128))])],40,mt))),128))]))])]))}}),xt=X(It,[["__scopeId","data-v-f489ffae"]]),Q="https://github.com/flygues2889/Python-You",U=`${Q}/releases/latest`,W=(n,S)=>`<a href="${n}">${S}</a>`,At="/Python-You/web/screenshoot1.png",Lt=[{id:"start",label:"开始"},{id:"usage",label:"使用"},{id:"extend",label:"扩展"},{id:"reference",label:"参考"}],Tt=[{name:"Python 教程",stages:6,topics:65},{name:"Python 参考手册",stages:4,topics:17},{name:"数据库",stages:2,topics:10},{name:"爬虫和数据分析",stages:2,topics:11},{name:"Web",stages:2,topics:11},{name:"自动化",stages:2,topics:11}],L=[{id:"home",group:"root",title:"首页",summary:"Python You 是什么，从哪里开始。",body:`
<section>
  <p>Python You 是 Windows 上的 Python 学习工具。编辑器、终端、教程和测验在同一个窗口，装完直接写，不用自己配解释器。</p>
  <p>桌面端负责本机文件、解释器与自更新；网页端复用同一套界面，在浏览器里读教程、跑示例。</p>
</section>

<div class="doc-actions">
  <a class="doc-action is-filled" href="#/quickstart">快速开始</a>
  <a class="doc-action" href="${U}" target="_blank" rel="noreferrer">
    下载桌面端
    <span class="material-symbols-rounded">open_in_new</span>
  </a>
</div>
<p class="doc-secondary">${W("./web/","进入网页端")}<span class="material-symbols-rounded">arrow_forward</span></p>

<figure class="doc-figure">
  <img src="${At}" alt="桌面端主界面：左侧文件树、中间编辑器、底部输出终端" loading="lazy" />
  <figcaption>桌面端主界面：左侧文件树，中间编辑器，底部输出终端。</figcaption>
</figure>
`},{id:"download",group:"start",title:"下载与安装",summary:"桌面端安装包、网页端入口，以及首次启动会生成什么。",body:`
<section>
  <h2>桌面端</h2>
  <p>在 ${W(U,"GitHub Releases")} 下载最新安装包，按向导安装。只提供 Windows 10 / 11 64 位构建，Tauri 2 打包，安装包内含 Pyodide 运行时。</p>
  <p>启动后自动检查更新。有新版本时给出说明与下载进度，下载完成由批处理替换 exe 并重启，不需要手动卸载。</p>
</section>

<section>
  <h2>网页端</h2>
  <p>打开${W("./web/","网页端")}，不需要安装。首次加载要下载 WebAssembly 运行时，之后走浏览器缓存。</p>
  <m3e-callout variant="surface">
    <p>工作区是浏览器内的虚拟工作区，代码存在 localStorage，清理站点数据会一并删除。重要代码用「文件 → 导出」下载到本地。</p>
  </m3e-callout>
</section>

<section>
  <h2>首次启动</h2>
  <ul>
    <li>在应用数据目录创建默认工作区，生成示例文件，打开即可运行。</li>
    <li>与工作区同级的 <code>plugins/</code> 目录用于存放插件，首次创建时自动建立。</li>
    <li>「文件 → 打开文件夹」可切换到自己的目录，切换不会清空原工作区。</li>
  </ul>
</section>

<section>
  <h2>系统要求</h2>
  <table class="doc-table">
    <thead><tr><th>项目</th><th>要求</th></tr></thead>
    <tbody>
      <tr><td>桌面端</td><td>Windows 10 / 11（64 位）</td></tr>
      <tr><td>本机解释器</td><td>可选，Python 3.x；不装则用 Pyodide</td></tr>
      <tr><td>网页端</td><td>支持 WebAssembly 与 ES Module 的现代浏览器</td></tr>
      <tr><td>磁盘</td><td>需容纳内置 Pyodide 运行时与已安装的包</td></tr>
    </tbody>
  </table>
</section>
`},{id:"quickstart",group:"start",title:"快速开始",summary:"跑起第一个脚本，弄清本机 Python 与 Pyodide 的关系。",body:`
<section>
  <h2>打开应用</h2>
  <p>桌面端启动后进入默认工作区；网页端先创建虚拟工作区。左侧导航依次是学习、文件、扩展包（仅桌面端）、输出终端（仅桌面端）、设置。</p>
</section>

<section>
  <h2>运行脚本</h2>
  <ol>
    <li>在文件树里选中 <code>main.py</code>，或用工具栏「新建文件」。</li>
    <li>输入代码。</li>
    <li>点工具栏「执行」，输出出现在下方终端。</li>
  </ol>
  <pre class="code-block"><code>for i in range(3):
    print(i, "Python You")</code></pre>
  <p><code>input()</code> 的输入行在终端底部，先点进输入框再输入。</p>
</section>

<section>
  <h2>引擎</h2>
  <p>不需要手动选引擎，按顺序降级：</p>
  <ul>
    <li><strong>本机 Python</strong>：检测到解释器时使用，支持完整标准库与 pip 包，输入走子进程 stdin。</li>
    <li><strong>Pyodide</strong>：浏览器内 WebAssembly CPython，随应用发布，不联网也能运行。</li>
    <li><strong>演示模式</strong>：两者都不可用时兜底，只保证教程示例有输出，不真实执行。</li>
  </ul>
  <p>当前引擎显示在状态栏和设置页「Python 引擎」；桌面端可指定解释器路径或安装新的 Python。</p>
</section>

<section>
  <h2>接着读教程</h2>
  <p>切到「学习」选系列。代码块可复制，也可点「在编辑器中打开」直接运行，文末有对应测验。</p>
</section>
`},{id:"workspace",group:"usage",title:"工作区与文件",summary:"文件树操作、拖拽移动、外部改动同步与会话恢复。",body:`
<section>
  <h2>两种工作区</h2>
  <ul>
    <li><strong>磁盘工作区</strong>（桌面端）：「文件 → 打开文件夹」选择真实目录，读写直接落盘，并监听外部改动。</li>
    <li><strong>虚拟工作区</strong>（网页端）：固定在浏览器里，代码存 localStorage，不接触磁盘。</li>
  </ul>
</section>

<section>
  <h2>文件操作</h2>
  <p>文件树支持新建、重命名、删除、拖拽移动；右键菜单另有运行、导出和资源管理器中显示（仅桌面端）。</p>
  <table class="doc-table">
    <thead><tr><th>操作</th><th>行为</th></tr></thead>
    <tbody>
      <tr><td>新建</td><td>落在当前选中的文件夹内；不带扩展名时自动补 <code>.py</code></td></tr>
      <tr><td>拖拽</td><td>拖到目标文件夹完成移动，拖到空白处移回根目录</td></tr>
      <tr><td>删除</td><td>二次确认；磁盘工作区删除后不可恢复</td></tr>
      <tr><td>导出</td><td>桌面端写入「下载」目录；网页端触发浏览器下载</td></tr>
    </tbody>
  </table>
</section>

<section>
  <h2>外部改动</h2>
  <p>桌面端每 5 秒扫描工作区，文件在应用外被修改、新增或删除时刷新文件树。正在编辑且有未保存修改的文件，保存时比对 mtime 并提示冲突，不直接覆盖磁盘内容。</p>
  <m3e-callout variant="surface">
    <p>虚拟工作区没有磁盘可监听，「刷新」只提示当前是浏览器虚拟工作区。</p>
  </m3e-callout>
</section>

<section>
  <h2>会话</h2>
  <p>打开的标签、活动文件、光标、分栏比例与编辑器组跟随工作区恢复，下次启动回到上次的位置。</p>
</section>
`},{id:"editor",group:"usage",title:"编辑器与运行",summary:"编辑、拆分、格式化、问题面板、快捷键与输出终端。",body:`
<section>
  <h2>编辑</h2>
  <ul>
    <li>语法高亮、词法级补全、括号与引号自动配对；中文标点与多余括号实时画下划线（仅 <code>.py</code>）。</li>
    <li>查找替换、行号点选整行、撤销与重做。</li>
    <li>多标签可拖拽；支持左右或上下拆分编辑器组，也能把编辑器放进独立窗口。</li>
  </ul>
</section>

<section>
  <h2>格式化与检查</h2>
  <p>输入时补空格；<kbd>Shift+Alt+F</kbd> 或「格式文档」按语法树重排缩进与空行，只对 <code>.py</code> 生效。语法检查实时画错误下划线，「问题」页按文件分组，点击跳到对应行列。</p>
</section>

<section>
  <h2>快捷键</h2>
  <table class="doc-table">
    <thead><tr><th>快捷键</th><th>作用</th></tr></thead>
    <tbody>
      <tr><td><kbd>Ctrl+S</kbd></td><td>保存当前文件</td></tr>
      <tr><td><kbd>Ctrl+Z</kbd> / <kbd>Ctrl+Y</kbd></td><td>撤销 / 重做</td></tr>
      <tr><td><kbd>Shift+Alt+F</kbd></td><td>格式化当前文件</td></tr>
      <tr><td><kbd>Ctrl+Shift+P</kbd></td><td>命令面板</td></tr>
      <tr><td><kbd>Ctrl+\\</kbd></td><td>折叠或展开文件树</td></tr>
      <tr><td><kbd>Alt+1</kbd> … <kbd>Alt+9</kbd></td><td>切换到第 1～9 个标签</td></tr>
      <tr><td><kbd>Ctrl+滚轮</kbd></td><td>调整字号（10～24px）</td></tr>
      <tr><td><kbd>Tab</kbd> / <kbd>Shift+Tab</kbd></td><td>增加 / 减少选中行缩进</td></tr>
    </tbody>
  </table>
</section>

<section>
  <h2>输出终端</h2>
  <p>脚本输出与程序输入在同一个终端面板：本机引擎走子进程 stdin，Pyodide 通过输入行回传。matplotlib 图表直接显示在终端里，可点开放大；中文不会变成方框。桌面端另有持久会话的交互终端 REPL。</p>
  <m3e-callout variant="surface">
    <p>网页端不提供 REPL 与扩展包页面，运行与输入仍然可用。</p>
  </m3e-callout>
</section>
`},{id:"tutorial",group:"usage",title:"教程与测验",summary:"学习首页、目录进度、测验判分与搜索。",body:`
<section>
  <h2>内容规模</h2>
  <table class="doc-table is-metrics">
    <thead><tr><th>系列</th><th>阶段</th><th>主题</th></tr></thead>
    <tbody>
      ${Tt.map(n=>`<tr><td>${n.name}</td><td>${n.stages}</td><td>${n.topics}</td></tr>`).join(`
      `)}
      <tr><td><strong>合计</strong></td><td><strong>18</strong></td><td><strong>125</strong></td></tr>
    </tbody>
  </table>
  <p>题库 75 组、283 题：单选 145、多选 23、填空 22、排序 22、代码 71。</p>
</section>

<section>
  <h2>结构</h2>
  <p>「学习」首页给出继续阅读、系列卡片与教程搜索。进入系列后，左侧是阶段与主题目录，中间是正文，宽屏时最右侧是本页目录。</p>
  <ul>
    <li>正文由概览、分节、代码块、表格与要点组成；代码块可复制或导入编辑器。</li>
    <li>「标记完成」记录进度，目录完成标记与系列进度条同步更新。</li>
    <li>切到其他页面再回来，仍停在上次的系列与文章。</li>
  </ul>
</section>

<section>
  <h2>测验</h2>
  <p>每个系列有独立测验目录，按阶段列出题组。五种题型：</p>
  <table class="doc-table">
    <thead><tr><th>题型</th><th>判分</th></tr></thead>
    <tbody>
      <tr><td>单选 / 多选</td><td>与标准答案集合比对</td></tr>
      <tr><td>填空</td><td>按可接受答案列表匹配，忽略首尾空白</td></tr>
      <tr><td>排序</td><td>顺序完全一致</td></tr>
      <tr><td>代码</td><td>运行输出与期望输出逐行比对，支持多组答案、包含匹配与正则</td></tr>
    </tbody>
  </table>
  <p>作答即时判分并给解析，分数按主题记录。代码题用当前引擎执行，本机 Python 与 Pyodide 的判分口径一致；草稿按「主题 + 题目」分别保存。</p>
</section>

<section>
  <h2>搜索</h2>
  <p>覆盖系列、阶段、主题标题与正文小节，命中可直接跳到文章位置；API 条目从主题表格派生。从测验跳到文章时，文章顶部提供「返回测验」。</p>
</section>
`},{id:"python",group:"usage",title:"Python 环境",summary:"引擎顺序、解释器设置、扩展包安装与运行限制。",body:`
<section>
  <h2>引擎顺序</h2>
  <p>优先本机 Python，没有可用解释器时切到 Pyodide，两者都不可用时进入演示模式。当前引擎显示在状态栏与设置页，运行中可以中止。</p>
</section>

<section>
  <h2>解释器</h2>
  <ul>
    <li>桌面端自动检测常见安装位置，也可在设置里手动添加解释器路径。</li>
    <li>脚本以工作区根目录为 cwd，<code>open("data.txt")</code> 这类相对路径指向工作区。</li>
    <li>Pyodide 执行前把工作区文件同步进浏览器内的虚拟文件系统。</li>
  </ul>
</section>

<section>
  <h2>扩展包</h2>
  <p>「扩展包」页可搜索、安装、卸载 pip 包，也能从本地 <code>.whl</code> 或源码包安装。装进哪个环境取决于当前引擎：本机解释器，或浏览器运行时（重新打开页面后需要重装）。</p>
  <p>Pyodide 自带的常用包（numpy、pandas、matplotlib、pillow）随运行时一起发布，不走 CDN。</p>
</section>

<section>
  <h2>限制</h2>
  <table class="doc-table">
    <thead><tr><th>限制</th><th>说明</th></tr></thead>
    <tbody>
      <tr><td>网络</td><td>Pyodide 的网络能力受浏览器与站点配置限制，爬虫示例优先用本机 Python</td></tr>
      <tr><td>图形界面</td><td>只支持 matplotlib 等绘图输出，不能打开桌面窗口</td></tr>
      <tr><td>子进程</td><td>WebAssembly 环境不能启动子进程或调用系统命令</td></tr>
      <tr><td>安装持久化</td><td>网页端安装的包刷新页面后需要重装</td></tr>
    </tbody>
  </table>
</section>
`},{id:"settings",group:"usage",title:"设置与外观",summary:"主题、对比度、字号、更新与本地数据。",body:`
<section>
  <h2>外观</h2>
  <p>外观选择随配置文件保存，重启后保持。</p>
  <ul>
    <li>主题：亮色、暗色、跟随系统。</li>
    <li>对比度：标准、中、高，影响文字与背景的色阶。</li>
    <li>代码主题：编辑器与教程代码块共用一套高亮配色。</li>
    <li>编辑器字号：10～24px，也可用 <kbd>Ctrl+滚轮</kbd> 临时调整。</li>
  </ul>
</section>

<section>
  <h2>更新</h2>
  <p>桌面端在设置里检查更新，有新版本时给出说明、下载进度与安装入口。网页端没有自更新，刷新页面即最新构建。</p>
</section>

<section>
 <h2>本地数据</h2>
  <p>「本地数据」按类别列出教程进度、测验记录、工作区、编辑器会话、配置、扩展包与插件记录占用的存储。「清空所有数据」一次性重置为初始状态，不可撤销。</p>
  <m3e-callout variant="surface">
    <p>网页端的数据只在当前浏览器内，换浏览器或清理站点数据后不会恢复。</p>
  </m3e-callout>
</section>
`},{id:"plugins",group:"extend",title:"插件",summary:"插件目录、权限模型、清单格式与可扩展的位置。",body:`
<section>
  <h2>安装</h2>
  <ol>
    <li>把插件文件夹放进与工作区同级的 <code>plugins/</code> 目录，目录内需有 <code>plugin.json</code>。</li>
    <li>打开「设置 → 插件」，在「全部」分类点「扫描插件」。</li>
    <li>新插件默认禁用；启用前会列出声明与推断出的权限，确认后才执行脚本。</li>
  </ol>
  <p>列表可筛选、启停、重载、打开目录，或从列表移除（不删文件夹）。改动清单、CSS 或脚本后自动重扫并重新加载。</p>
</section>

<section>
  <h2>权限</h2>
  <p>权限是能力契约与误用防护，不是安全沙箱：<code>trusted</code> 插件仍运行在主窗口，只安装可信来源的插件。清单新增权限时插件自动停用，需要重新确认。</p>
  <table class="doc-table">
    <thead><tr><th>权限</th><th>能力</th></tr></thead>
    <tbody>
      <tr><td><code>ui:*</code></td><td>通知、状态栏、工具栏、导航、右键菜单、命令、面板、插件设置</td></tr>
      <tr><td><code>editor:read</code> / <code>editor:write</code></td><td>读取编辑器内容与事件 / 修改内容或选区</td></tr>
      <tr><td><code>workspace:read</code> / <code>workspace:write</code></td><td>读取 / 修改工作区文件</td></tr>
      <tr><td><code>theme:apply</code></td><td>主题与 CSS 变量</td></tr>
      <tr><td><code>tutorials:register</code></td><td>注入教程系列与测验</td></tr>
      <tr><td><code>storage</code></td><td>插件私有存储</td></tr>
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
  <h2>扩展点</h2>
  <p>教程系列、测验、导航面板、主题、代码片段、命令、插件设置、全局 CSS 与脚本都可由插件提供。字段说明、扩展点示例与 Host API 表格见仓库 ${W(`${Q}#扩展插件`,"README · 扩展插件")}。</p>
  <m3e-callout variant="surface">
    <p>网页端不扫描插件目录，插件只在桌面端生效。</p>
  </m3e-callout>
</section>
`},{id:"web",group:"reference",title:"网页版说明",summary:"虚拟工作区、数据保存位置，以及与桌面端的差异。",body:`
<section>
  <h2>实现</h2>
  <p>复用桌面端的 Vue 前端（入口 <code>web/main.ts</code>），教程、测验、编辑器、终端、设置与命令面板来自同一份源码。</p>
</section>

<section>
  <h2>虚拟工作区</h2>
  <p>启动时创建浏览器内的虚拟工作区，文件读写走 localStorage，不支持打开本机文件夹；文件树的新建、重命名、删除、拖拽移动照常可用。</p>
  <m3e-callout variant="surface">
    <p>没有自动备份。重要代码用「文件 → 导出」下载到本地。</p>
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
  <h2>Pyodide 运行时</h2>
  <p>运行时随站点发布在 <code>pyodide/</code>，不使用 CDN。首次打开要下载较大的 WebAssembly 文件，之后由浏览器缓存。</p>
</section>
`},{id:"faq",group:"reference",title:"常见问题",summary:"中文变方框、输入卡住、装包失败等常见情况。",body:`
<section>
  <h2>图表里的中文是方框</h2>
  <p>Pyodide 环境没有系统字体。桌面端写入完整的 HarmonyOS Sans SC，网页端使用按教程字符集裁剪的子集；生僻字在网页端可能缺字，切到本机 Python 可解决。</p>
</section>

<section>
  <h2>程序等待输入没有反应</h2>
  <p><code>input()</code> 的输入框在终端底部，需要先点进去再输入。本机引擎经子进程 stdin 传递，Pyodide 经 worker 回传；「中止」可结束当前运行。</p>
</section>

<section>
  <h2>安装扩展包失败</h2>
  <ul>
    <li>确认当前引擎：Pyodide 只能装纯 Python 包或预编译 wheel。</li>
    <li>检查能否访问 PyPI；离线环境只能用本地 <code>.whl</code>。</li>
    <li>网页端安装的包刷新后失效，需在页面内重装。</li>
  </ul>
</section>

<section>
  <h2>网页端打开是空白</h2>
  <p>先强制刷新清缓存。站点部署在子路径下，直接双击本地文件无法运行，需要用静态服务器按子路径访问。</p>
</section>

<section>
  <h2>手机上只有教程</h2>
  <p>网页端在窄屏（≤900px）固定为教程阅读模式，隐藏编辑器、终端与测验。写代码请用桌面端或桌面浏览器。</p>
</section>
`},{id:"dev",group:"reference",title:"本地开发",summary:"技术栈、常用命令、目录结构与两条构建链。",body:`
<section>
  <h2>技术栈</h2>
  <p>Tauri 2 + Vue 3 + TypeScript + Vite 6 + <code>@m3e/web</code>。编辑器是 textarea + highlight.js 叠层，不是 CodeMirror / Monaco；Python 由本机解释器或 Pyodide 执行。</p>
</section>

<section>
  <h2>常用命令</h2>
  <pre class="code-block"><code>pnpm install      # 安装依赖
pnpm dev          # 桌面端前端开发服务器（1420）
pnpm dev:site     # 官网、文档与网页端开发服务器（1422）
pnpm build        # 桌面端前端构建到 dist/
pnpm build:site   # 官网/文档到 docs/，网页端到 docs/web/
pnpm preview:site # 按 /Python-You/ 子路径预览 docs/（4174）
pnpm tauri dev    # 带 Tauri 外壳启动
pnpm tauri build  # 打包桌面安装包</code></pre>
</section>

<section>
  <h2>目录</h2>
  <table class="doc-table">
    <thead><tr><th>路径</th><th>内容</th></tr></thead>
    <tbody>
      <tr><td><code>src/</code></td><td>桌面端与网页端共用的 Vue 源码</td></tr>
      <tr><td><code>src-tauri/</code></td><td>Rust 外壳：文件系统、解释器、pip、更新</td></tr>
      <tr><td><code>web/</code></td><td>网页端入口与静态资源</td></tr>
      <tr><td><code>doc/</code></td><td>官网与使用文档，复用 <code>src/</code> 的主题与 m3e 组件</td></tr>
      <tr><td><code>docs/</code></td><td>GitHub Pages 发布目录（构建产物）</td></tr>
      <tr><td><code>tests/</code></td><td><code>node tests/run.mjs</code> 运行的回归用例</td></tr>
    </tbody>
  </table>
</section>

<section>
  <h2>站点构建</h2>
  <p><code>pnpm build:site</code> 用一次多页构建：<code>doc/index.html</code> 生成到站点根，<code>web/</code> 生成到 <code>docs/web/</code>，Pyodide 运行时复制到 <code>docs/pyodide/</code>。构建会清空 <code>docs/</code>，不要手改产物。</p>
  <p>站点按仓库名部署在 <code>/Python-You/</code> 子路径，换仓库或自定义域名时用 <code>VITE_BASE</code> 覆盖。</p>
</section>

<section>
  <h2>检查</h2>
  <pre class="code-block"><code>pnpm typecheck
node tests/run.mjs
node tests/invariants.mjs
cargo test --manifest-path src-tauri/Cargo.toml</code></pre>
</section>
`}],Ot={key:0,class:"mobile-bar"},Rt=["title"],Vt={class:"material-symbols-rounded"},Mt={class:"brand-version"},Yt={class:"doc-sidebar","aria-label":"文档目录"},Wt={class:"side-head"},Nt={class:"side-foot"},jt={class:"doc-main"},Dt={class:"doc-article"},Ht={class:"article-head"},Gt={class:"article-title","m3e-toc-ignore":""},zt={class:"article-summary"},qt=["innerHTML"],Bt={class:"page-nav","aria-label":"翻页"},Ft={key:1},Ut={key:0,class:"toc-sidebar"},J=1180,Jt=K({__name:"App",setup(n){const S="0.4.11",y="/Python-You/appIcon.ico",f=L,g=()=>{const d=location.hash.replace(/^#\/?/,""),[e=""]=d.split("/");return e||"home"},k=P(g()),p=v(()=>L.find(d=>d.id===k.value)??L[0]),T=v(()=>f.indexOf(p.value)),w=v(()=>f[T.value-1]),_=v(()=>f[T.value+1]),N=v(()=>/<h[23]>/i.test(p.value.body)),x=v(()=>{let d=0;return p.value.body.replace(/<h([23])>/g,(e,I)=>`<h${I} id="${p.value.id}-${++d}">`)}),c=v(()=>`${p.value.title} · Python You 文档`),C=d=>{h.value=!1,d!==k.value&&(location.hash=`#/${d}`)},a=()=>{const d=g();L.some(e=>e.id===d)?k.value=d:(location.replace("#/home"),k.value="home"),h.value=!1},s=P(!1),o=window.matchMedia("(max-width: 900px)"),r=window.matchMedia("(prefers-color-scheme: dark)"),m=P(o.matches),h=P(!1),j=P(window.innerWidth>=J),H=d=>{s.value=d,document.documentElement.classList.toggle("dark",d);const e=document.querySelector('meta[name="theme-color"]');e&&e.setAttribute("content",d?"#1a1c1e":"#fdfcff")},O=()=>{m.value=o.matches,j.value=window.innerWidth>=J,o.matches||(h.value=!1)},G=d=>{d.key==="Escape"&&h.value&&(h.value=!1)},E=P(p.value.id==="home");let R=!1;const z=()=>{E.value=!E.value,R=!0};D(()=>p.value.id,(d,e)=>{e&&e!=="home"&&d==="home"&&!R?E.value=!0:e==="home"&&d!=="home"&&!R&&(E.value=!1),R=!1});const q=P(null),B=(d=0)=>{const e=Z(q.value);if(e){e.scrollTop=0;return}d<10&&requestAnimationFrame(()=>B(d+1))};return D(()=>p.value.id,async()=>{document.title=c.value,await st(),B()}),dt(()=>{H(r.matches),location.hash||history.replaceState(null,"",`${location.pathname}${location.search}#/home`),a(),document.title=c.value,window.addEventListener("hashchange",a),o.addEventListener("change",O),window.addEventListener("resize",O),window.addEventListener("keydown",G),r.addEventListener("change",d=>H(d.matches))}),at(()=>{window.removeEventListener("hashchange",a),o.removeEventListener("change",O),window.removeEventListener("resize",O),window.removeEventListener("keydown",G)}),(d,e)=>(i(),l("div",{class:b(["doc-app",{"is-mobile":m.value,"is-drawer-open":h.value,"is-sidebar-collapsed":E.value&&!m.value}])},[m.value?(i(),l("header",Ot,[t("m3e-icon-button",{size:"small",variant:"standard",title:h.value?"关闭目录":"打开目录",onClick:e[0]||(e[0]=I=>h.value=!h.value)},[t("span",Vt,u(h.value?"close":"menu"),1)],8,Rt),t("a",{class:"brand mobile-brand",href:"#/home"},[t("img",{class:"brand-logo",src:y,alt:""}),e[5]||(e[5]=t("span",null,[M("Python You"),t("em",null,"文档")],-1))]),t("span",Mt,"v"+u(Y(S)),1)])):$("",!0),t("aside",Yt,[t("div",Wt,[t("a",{class:"brand",href:"#/home"},[t("img",{class:"brand-logo",src:y,alt:""}),e[6]||(e[6]=t("span",null,[M("Python You"),t("em",null,"文档")],-1))]),m.value?(i(),l("m3e-icon-button",{key:1,size:"small",variant:"standard",title:"关闭目录",onClick:e[1]||(e[1]=I=>h.value=!1)},[...e[8]||(e[8]=[t("span",{class:"material-symbols-rounded"},"close",-1)])])):(i(),l("m3e-icon-button",{key:0,size:"small",variant:"standard",title:"收起目录",onClick:z},[...e[7]||(e[7]=[t("span",{class:"material-symbols-rounded"},"menu_open",-1)])]))]),it(xt,{groups:Y(Lt),pages:Y(L),"active-id":p.value.id,onSelect:C},null,8,["groups","pages","active-id"]),t("p",Nt,"v"+u(Y(S))+" · MIT",1)]),E.value&&!m.value?(i(),l("button",{key:1,type:"button",class:"menu-fab",title:"打开目录","aria-label":"打开目录",onClick:z},[...e[9]||(e[9]=[t("span",{class:"material-symbols-rounded"},"menu",-1)])])):$("",!0),m.value&&h.value?(i(),l("button",{key:2,type:"button",class:"drawer-backdrop","aria-label":"关闭目录",onClick:e[2]||(e[2]=I=>h.value=!1)})):$("",!0),t("main",jt,[t("m3e-content-pane",{ref_key:"paneRef",ref:q,id:"doc-article",class:"doc-pane"},[t("div",{class:b(["content-wrapper",{"no-toc":!(j.value&&N.value)}])},[t("article",Dt,[t("header",Ht,[t("h1",Gt,u(p.value.title),1),t("p",zt,u(p.value.summary),1)]),t("div",{class:"doc-body",innerHTML:x.value},null,8,qt),t("nav",Bt,[w.value?(i(),l("button",{key:0,type:"button",class:"page-link",onClick:e[3]||(e[3]=I=>C(w.value.id))},[e[10]||(e[10]=t("span",{class:"material-symbols-rounded"},"arrow_back",-1)),M(" "+u(w.value.title),1)])):(i(),l("span",Ft)),_.value?(i(),l("button",{key:2,type:"button",class:"page-link is-next",onClick:e[4]||(e[4]=I=>C(_.value.id))},[M(u(_.value.title)+" ",1),e[11]||(e[11]=t("span",{class:"material-symbols-rounded"},"arrow_forward",-1))])):$("",!0)])]),j.value&&N.value?(i(),l("aside",Ut,[...e[12]||(e[12]=[t("m3e-toc",{for:"doc-article","max-depth":"2",class:"doc-toc"},[t("span",{slot:"title"},"本页目录")],-1)])])):$("",!0)],2)],512)])],2))}});lt(Jt).mount("#root");
