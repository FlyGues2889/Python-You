// 文档站英文内容源：与 content.zh.ts 的段落、表格、列表结构一一对应。
import { RELEASES, REPO } from './repo';
import type { DocGroup, DocPage, Highlight, SeriesEntry } from './content';

const link = (href: string, text: string) => `<a href="${href}">${text}</a>`;

export const GROUPS: DocGroup[] = [
  { id: 'start', label: 'Start' },
  { id: 'usage', label: 'Usage' },
  { id: 'extend', label: 'Extend' },
  { id: 'reference', label: 'Reference' },
];

export const SERIES: SeriesEntry[] = [
  { name: 'Python Tutorials', stages: 6, topics: 65, desc: 'Syntax basics, containers, control flow, functions and objects, standard library, data visualization' },
  { name: 'Python Reference', stages: 4, topics: 17, desc: 'Language cheat sheet, container methods, standard library API, command line and tools' },
  { name: 'Databases', stages: 2, topics: 10, desc: 'SQLite basics, creating tables and CRUD, parameterized queries, sorting and aggregation' },
  { name: 'Web Scraping and Data Analysis', stages: 2, topics: 11, desc: 'pandas Series / DataFrame, reading and writing CSV, HTTP requests and parsing' },
  { name: 'Web', stages: 2, topics: 11, desc: 'HTTP basics, URLs and status codes, JSON and REST, calling APIs' },
  { name: 'Automation', stages: 2, topics: 11, desc: 'pathlib and batch file processing, CSV summaries, scheduled tasks, logging' },
];

export const HIGHLIGHTS: Highlight[] = [
  { icon: 'rocket_launch', title: 'Runs out of the box', text: 'Pyodide ships with the installer, so examples run without installing Python.' },
  { icon: 'memory', title: 'Picks the interpreter for you', text: 'Uses your local Python when it is installed, the built-in engine otherwise; if neither works, it says why.' },
  { icon: 'menu_book', title: 'Tutorials and quizzes', text: '6 series with 125 topics, each article followed by its own quiz.' },
  { icon: 'extension', title: 'Plugins', text: 'Add tutorials, quizzes, themes, and commands; every permission a plugin needs is declared in its manifest.' },
];

export const PAGES: DocPage[] = [
  {
    id: 'home',
    group: 'start',
    title: 'Overview',
    icon: 'home',
    summary: 'A Windows desktop Python IDE with tutorials, quizzes, and code execution built in; there is also a web app you can use straight in the browser.',
    body: `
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
      ${SERIES.map((series) => `<tr><td>${series.name}</td><td>${series.stages}</td><td>${series.topics}</td><td>${series.desc}</td></tr>`).join('')}
    </tbody>
  </table>
  <p>The quizzes total 75 sets and 283 questions, covering single choice, multiple choice, fill-in-the-blank, ordering, and code questions.</p>
</section>

<section>
  <h2>Where to start</h2>
  <ul>
    <li>First time here: ${link('#/download', 'Download and install')} → ${link('#/quickstart', 'Quick start')}.</li>
    <li>Want to see the interface first: ${link('./web/', 'open the web app')} — tutorials, quizzes, and the editor all run in the browser.</li>
    <li>Writing plugins: ${link('#/plugins', 'Plugins')} covers manifests, permissions, and extension points.</li>
  </ul>
</section>
`,
  },
  {
    id: 'download',
    group: 'start',
    title: 'Download and install',
    icon: 'download',
    summary: 'The desktop installer, the web app entry point, and what gets created on first launch.',
    body: `
<section>
  <h2>Desktop</h2>
  <p>Download the latest installer from ${link(RELEASES, 'GitHub Releases')} and run it through the wizard. The app is a 64-bit Windows 10 / 11 build packaged with Tauri 2; most of the installed size is the bundled Pyodide runtime.</p>
  <p>Update checks are built in: when a new version exists the app shows the release notes, downloads it, and swaps it in on the next launch — no manual uninstall.</p>
</section>

<section>
  <h2>Web app</h2>
  <p>Just open the ${link('./web/', 'web app')}; nothing to install. A reasonably recent Chrome, Edge, Firefox, or Safari is recommended. The first load downloads the WebAssembly runtime; after that the browser cache takes over.</p>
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
`,
  },
  {
    id: 'quickstart',
    group: 'start',
    title: 'Quick start',
    icon: 'rocket_launch',
    summary: 'Run your first script in three minutes and see how local Python and Pyodide relate.',
    body: `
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
`,
  },
  {
    id: 'workspace',
    group: 'usage',
    title: 'Workspace and files',
    icon: 'folder',
    summary: 'Creating, renaming, moving, and deleting files in the File Tree, reacting to external changes, and exporting.',
    body: `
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
`,
  },
  {
    id: 'editor',
    group: 'usage',
    title: 'Editor and running code',
    icon: 'code',
    summary: 'Editing, splitting, formatting, the Diagnostics panel, shortcuts, and the Console.',
    body: `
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
`,
  },
  {
    id: 'tutorial',
    group: 'usage',
    title: 'Tutorials and quizzes',
    icon: 'menu_book',
    summary: 'The Learn home, table-of-contents progress, article content, quiz grading, and search.',
    body: `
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
`,
  },
  {
    id: 'python',
    group: 'usage',
    title: 'Python environment',
    icon: 'memory',
    summary: 'Engine order, interpreter settings, package installation, and runtime limits.',
    body: `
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
`,
  },
  {
    id: 'settings',
    group: 'usage',
    title: 'Settings and appearance',
    icon: 'palette',
    summary: 'Theme, contrast, font size, code theme, updates, and local data.',
    body: `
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
`,
  },
  {
    id: 'plugins',
    group: 'extend',
    title: 'Plugins',
    icon: 'extension',
    summary: 'The plugin directory, the permission model, the manifest format, and the extension points.',
    body: `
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
  <p>${link(`${REPO}#扩展插件`, 'README · Extending with plugins')}</p>
  <m3e-callout variant="surface">
    <p>The web app does not scan the plugin directory; plugins only take effect on the desktop.</p>
  </m3e-callout>
</section>
`,
  },
  {
    id: 'web',
    group: 'reference',
    title: 'About the web app',
    icon: 'public',
    summary: 'The virtual workspace, where data is saved, what works, and how it differs from the desktop app.',
    body: `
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
`,
  },
  {
    id: 'faq',
    group: 'reference',
    title: 'FAQ',
    icon: 'help',
    summary: 'Chinese text as boxes, input that seems stuck, package install failures, no editor on phones, and similar cases.',
    body: `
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
`,
  },
  {
    id: 'dev',
    group: 'reference',
    title: 'Local development',
    icon: 'terminal',
    summary: 'Stack, common commands, directory layout, and how the site is built.',
    body: `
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
`,
  },
  {
    id: 'privacy',
    group: 'reference',
    title: 'Privacy',
    icon: 'policy',
    summary: 'Where data is stored, when the app goes online, and what is never collected.',
    body: `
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
  <p>This page is updated whenever privacy behaviour changes. For questions, open an issue on the ${link(REPO, 'GitHub repository')}.</p>
</section>
`,
  },
];
