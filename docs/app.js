/* ============================================================
   Python You 教程 · 网页版核心逻辑
   - 目录树 / 内容渲染 / 代码编辑器 / Pyodide 运行 / 测验
   - 仅依赖 Pyodide CDN（运行引擎），其余全部本地
   ============================================================ */
'use strict';

const SERIES = window.TUTORIAL_SERIES || [];
const STAGES = window.TUTORIAL_STAGES;
const QUIZZES = window.TOPIC_QUIZZES;
const PYODIDE_CDN = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/';

/* ---------- 工具 ---------- */
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => [...document.querySelectorAll(sel)];
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const load = (key, def) => { try { return JSON.parse(localStorage.getItem(key)) ?? def; } catch { return def; } };
const save = (key, v) => { try { localStorage.setItem(key, JSON.stringify(v)); } catch {} };

// 扁平化所有主题（含子分类）
function allTopics() {
  const out = [];
  for (const s of STAGES) {
    if (s.topics) out.push(...s.topics.map(t => ({ ...t, _stageId: s.id })));
    for (const sub of s.subcategories || []) {
      out.push(...sub.topics.map(t => ({ ...t, _stageId: s.id, _subId: sub.id })));
    }
  }
  return out;
}
const TOPICS = allTopics();
const topicById = (id) => TOPICS.find(t => t.id === id);

/* ---------- 教程搜索索引（主题 + 表格派生的函数 / 方法 / API，与桌面端 searchIndex 同一套规则） ---------- */
const KIND_LABELS = {
  function: '函数', method: '方法', module: '模块',
  keyword: '关键字', exception: '异常', command: '命令', api: 'API'
};

const kindFromHeader = (header) => {
  if (header.includes('方法')) return 'method';
  if (header.includes('函数')) return 'function';
  if (header.includes('关键字')) return 'keyword';
  if (header.includes('异常')) return 'exception';
  if (header.includes('模块')) return 'module';
  if (header.includes('命令') || header.includes('子命令') || header.includes('开关')) return 'command';
  return 'api';
};

const stripInlineCode = (s) => String(s || '').replace(/`/g, '').trim();
const NAME_LIKE = /^[\w.[\](){}'"<>=+\-*/%:,!?|&^~@ ]{1,42}$/;
const looksLikeName = (s) => NAME_LIKE.test(s) && /[A-Za-z_]/.test(s) && !/[一-鿿]/.test(s);
const TOKEN_LIKE = /^[A-Za-z_][\w.]*$/;
const splitNameList = (cell) => {
  const tokens = cell.split(',').map(t => t.trim()).filter(Boolean);
  return tokens.length >= 2 && tokens.every(t => TOKEN_LIKE.test(t)) ? tokens : [];
};

const buildSearchIndex = () => {
  const apis = [];
  const topics = [];
  const seen = new Set();
  for (const series of SERIES) {
    for (const stage of series.stages) {
      const list = [];
      if (stage.topics) list.push(...stage.topics);
      for (const sub of stage.subcategories || []) list.push(...sub.topics);
      for (const topic of list) {
        const entry = {
          topicId: topic.id,
          title: topic.title,
          summary: topic.summary || '',
          seriesTitle: series.title,
          stageTitle: stage.title
        };
        topics.push(entry);
        const addApi = (name, kind, detail, sectionIndex, rowIndex) => {
          const key = entry.topicId + '|' + name.toLowerCase();
          if (seen.has(key)) return;
          seen.add(key);
          apis.push({ name, kind, detail, ...entry, sectionIndex, rowIndex });
        };
        (topic.content?.sections || []).forEach((section, sectionIndex) => {
          const table = section.table;
          if (!table || !table.rows || !table.rows.length) return;
          const kind = kindFromHeader(table.headers?.[0] || '');
          table.rows.forEach((row, rowIndex) => {
            const first = stripInlineCode(row[0]);
            const detail = stripInlineCode(row[row.length - 1]);
            if (looksLikeName(first)) {
              addApi(first, kind, detail, sectionIndex, rowIndex);
              return;
            }
            for (const token of splitNameList(stripInlineCode(row[1] || ''))) {
              addApi(token, kind, detail, sectionIndex, rowIndex);
            }
          });
        });
      }
    }
  }
  return { apis, topics };
};

const SEARCH_INDEX = buildSearchIndex();

const nameScore = (name, q) => {
  const n = name.toLowerCase();
  if (n === q) return 0;
  if (n.startsWith(q)) return 1;
  if (n.includes(q)) return 2;
  return -1;
};

function searchTutor(query) {
  const q = query.trim().toLowerCase();
  if (!q) return { apis: [], topics: [], total: 0 };
  const apis = SEARCH_INDEX.apis
    .map(e => ({ e, score: nameScore(e.name, q) }))
    .filter(x => x.score >= 0)
    .sort((a, b) => a.score - b.score || a.e.name.length - b.e.name.length)
    .slice(0, 40)
    .map(x => x.e);
  const topics = SEARCH_INDEX.topics
    .map(t => {
      const title = t.title.toLowerCase();
      const summary = t.summary.toLowerCase();
      const score = title.startsWith(q) ? 0 : title.includes(q) ? 1 : summary.includes(q) ? 2 : -1;
      return { t, score };
    })
    .filter(x => x.score >= 0)
    .sort((a, b) => a.score - b.score || a.t.title.length - b.t.title.length)
    .slice(0, 40)
    .map(x => x.t);
  return { apis, topics, total: apis.length + topics.length };
}

/* ---------- 轻量 Python 语法高亮（正则，无外部依赖） ---------- */
const KEYWORDS = new Set(['and','as','assert','async','await','break','class','continue','def','del','elif','else','except','False','finally','for','from','global','if','import','in','is','lambda','None','nonlocal','not','or','pass','raise','return','True','try','while','with','yield']);
const BUILTINS = new Set(['abs','all','any','bin','bool','bytearray','bytes','chr','complex','dict','dir','divmod','enumerate','eval','exec','filter','float','format','frozenset','getattr','globals','hasattr','hash','help','hex','id','input','int','isinstance','issubclass','iter','len','list','locals','map','max','memoryview','min','next','object','oct','open','ord','pow','print','range','repr','reversed','round','set','setattr','slice','sorted','staticmethod','str','sum','super','tuple','type','vars','zip','__import__']);

function highlightPython(code) {
  const lines = code.split('\n');
  return lines.map((line) => {
    let html = '';
    let i = 0;
    while (i < line.length) {
      const rest = line.slice(i);
      // 注释
      if (rest.startsWith('#')) { html += `<span class="hl-comment">${esc(rest)}</span>`; break; }
      // 字符串（单双引号，含 f 前缀）
      const strM = rest.match(/^(f|r|b|fr|rf)?('{3}|"{3}|'|")/);
      if (strM) {
        const q = strM[2];
        const isTriple = q.length === 3;
        const endIdx = isTriple ? rest.indexOf(q, strM[0].length) : rest.indexOf(q, strM[0].length);
        if (isTriple && endIdx === -1) { html += `<span class="hl-string">${esc(rest)}</span>`; break; }
        const end = endIdx === -1 ? rest.length : endIdx + q.length;
        html += `<span class="hl-string">${esc(rest.slice(0, end))}</span>`;
        i += end;
        continue;
      }
      // 装饰器
      const decM = rest.match(/^@\w+/);
      if (decM) { html += `<span class="hl-decorator">${esc(decM[0])}</span>`; i += decM[0].length; continue; }
      // 标识符（关键字/内置/函数调用）
      const idM = rest.match(/^[A-Za-z_]\w*/);
      if (idM) {
        const word = idM[0];
        const after = line[i + word.length];
        if (KEYWORDS.has(word)) {
          html += `<span class="hl-keyword">${word}</span>`;
        } else if (after === '(') {
          html += `<span class="hl-function">${word}</span>`;
        } else if (BUILTINS.has(word)) {
          html += `<span class="hl-builtin">${word}</span>`;
        } else {
          html += word;
        }
        i += word.length;
        continue;
      }
      // 数字
      const numM = rest.match(/^\d+(\.\d+)?([eE][+-]?\d+)?/);
      if (numM) { html += `<span class="hl-number">${numM[0]}</span>`; i += numM[0].length; continue; }
      // 普通字符
      html += esc(line[i]);
      i++;
    }
    return html;
  }).join('\n');
}

/* ---------- 编辑器 ---------- */
const codeInput = $('#codeInput');
const lineNumbers = $('#lineNumbers');
const highlightCode = $('#highlightCode');
const highlightPre = $('#highlight');

function syncEditor() {
  const code = codeInput.value;
  highlightCode.innerHTML = highlightPython(code) || '&nbsp;';
  // 行号
  const lineCount = code.split('\n').length;
  let nums = '';
  for (let i = 1; i <= lineCount; i++) nums += i + '\n';
  lineNumbers.textContent = nums;
}
function syncScroll() {
  lineNumbers.scrollTop = codeInput.scrollTop;
  highlightPre.scrollTop = codeInput.scrollTop;
  highlightPre.scrollLeft = codeInput.scrollLeft;
}
codeInput.addEventListener('input', syncEditor);
codeInput.addEventListener('scroll', syncScroll);

function setEditorCode(code) {
  codeInput.value = code;
  syncEditor();
  codeInput.scrollTop = 0;
  codeInput.scrollLeft = 0;
  codeInput.focus();
}

/* ---------- 输出 ---------- */
const outputEl = $('#output');
function appendOutput(text, isErr) {
  const span = document.createElement('span');
  if (isErr) span.className = 'stderr';
  span.textContent = text;
  outputEl.appendChild(span);
  outputEl.scrollTop = outputEl.scrollHeight;
}
function clearOutput() { outputEl.innerHTML = ''; }

/* ---------- Pyodide 运行引擎 ---------- */
let pyodide = null;
const pyStatus = $('#pyStatus');
const runBtn = $('#runBtn');
// 顶栏下载状态（主题按钮左侧）：加载中显示 spinner + 状态文字
const pyDownloadStatus = $('#pyDownloadStatus');
const pyDownloadText = $('#pyDownloadText');

async function loadPyodideRuntime() {
  if (pyodide) return;
  pyStatus.textContent = '正在加载 Pyodide（首次需联网下载，约 15MB）…';
  pyStatus.className = 'py-status loading';
  runBtn.disabled = true;
  pyDownloadStatus.hidden = false;
  pyDownloadText.textContent = '正在下载 Pyodide 引擎…';
  try {
    if (!window.loadPyodide) {
      pyDownloadText.textContent = '正在下载 Pyodide 引擎…';
      await new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = PYODIDE_CDN + 'pyodide.js';
        s.onload = resolve;
        s.onerror = () => reject(new Error('Pyodide 加载失败，请检查网络'));
        document.head.appendChild(s);
      });
    }
    pyDownloadText.textContent = '正在初始化引擎…';
    pyodide = await window.loadPyodide({ indexURL: PYODIDE_CDN });
    pyDownloadStatus.hidden = true;
    pyStatus.textContent = 'Pyodide 就绪（Python 3.11）';
    pyStatus.className = 'py-status ready';
    runBtn.disabled = false;
  } catch (e) {
    pyDownloadStatus.hidden = true;
    pyStatus.textContent = '引擎加载失败：' + e.message;
    pyStatus.className = 'py-status error';
  }
}

// 第三方包按需加载：代码中出现 import numpy/matplotlib 等时懒加载（一次缓存）
const PACKAGE_HINTS = [
  ['numpy', /^\s*(import|from)\s+numpy/m],
  ['matplotlib', /^\s*(import|from)\s+matplotlib/m],
  ['pandas', /^\s*(import|from)\s+pandas/m],
  ['scipy', /^\s*(import|from)\s+scipy/m],
  ['sympy', /^\s*(import|from)\s+sympy/m],
];
const loadedPkgs = new Set();

async function ensurePackages(code) {
  if (!pyodide) return;
  for (const [pkg, re] of PACKAGE_HINTS) {
    if (re.test(code) && !loadedPkgs.has(pkg)) {
      appendOutput(`[系统] 正在加载 ${pkg}（首次需联网下载）…\n`);
      await pyodide.loadPackage(pkg);
      loadedPkgs.add(pkg);
    }
  }
}

async function runCode(code) {
  if (!pyodide) {
    appendOutput('[系统] 引擎尚未就绪，正在加载…\n');
    await loadPyodideRuntime();
    if (!pyodide) return;
  }
  clearOutput();
  try {
    await ensurePackages(code);
    pyodide.setStdout({ batched: (t) => appendOutput(t + '\n') });
    pyodide.setStderr({ batched: (t) => appendOutput(t + '\n', true) });
    const result = await pyodide.runPythonAsync(code);
    if (result !== undefined && result !== null) {
      appendOutput(String(result) + '\n');
    }
  } catch (e) {
    appendOutput(String(e && e.message || e) + '\n', true);
  }
}

runBtn.addEventListener('click', () => runCode(codeInput.value));

/* ---------- 内容渲染 ---------- */
// 行内格式化：反引号代码、**粗体**
function inline(text) {
  let out = esc(text);
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  out = out.replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');
  return out;
}

function codeBlockHtml(code, extraActions = '') {
  return `
  <div class="code-block">
    <div class="code-block-header">
      <span>Python</span>
      <div class="code-block-actions">
        <m3e-button size="extra-small" variant="tonal" data-action="load">
          <span slot="icon" class="material-symbols-rounded">upload</span>
          载入编辑器
        </m3e-button>
        <m3e-button size="extra-small" variant="filled" data-action="run">
          <span slot="icon" class="material-symbols-rounded">play_arrow</span>
          运行
        </m3e-button>
        ${extraActions}
      </div>
    </div>
    <pre><code>${highlightPython(code)}</code></pre>
  </div>`;
}

const plainText = (s) => String(s || '').replace(/`/g, '');
const CALLOUT_ICONS = { primary: 'psychology', secondary: 'info', tertiary: 'lightbulb', error: 'warning' };

function calloutHtml(callout) {
  const variant = CALLOUT_ICONS[callout.variant] ? callout.variant : 'primary';
  return `<div class="callout callout-${variant}">
    <span class="callout-icon material-symbols-rounded">${CALLOUT_ICONS[variant]}</span>
    <div class="callout-body">
      ${callout.label ? `<div class="callout-label">${inline(callout.label)}</div>` : ''}
      <div class="callout-text">${inline(callout.content || '')}</div>
    </div>
  </div>`;
}

function renderContent(topic) {
  const c = topic.content;
  let html = '';
  html += `<h1 class="topic-title" id="topic-title">${esc(topic.title)}</h1>`;
  html += `<p class="topic-summary">${esc(topic.summary)}</p>`;
  html += `<div class="sec-text">${inline(c.overview)}</div>`;

  // 标题带锚点 id（m3e-toc 扫描定位用）；参考手册（kind='reference'）只渲染正文与表格，不出小节标题
  const isReference = topic.kind === 'reference';
  for (let si = 0; si < c.sections.length; si++) {
    const sec = c.sections[si];
    html += `<div class="section-block" id="section-${topic.id}-${si}">`;
    if (sec.heading && !isReference) html += `<h2 class="sec-heading" id="sec-${si}">${esc(sec.heading)}</h2>`;
    if (sec.text) html += `<div class="sec-text">${inline(sec.text)}</div>`;
    if (sec.table) {
      html += `<div class="sec-table-wrap"><table class="sec-table"><thead><tr>${sec.table.headers.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>`;
      sec.table.rows.forEach((row, ri) => {
        html += `<tr id="api-${topic.id}-${si}-${ri}">${row.map(cell => `<td>${inline(cell)}</td>`).join('')}</tr>`;
      });
      html += `</tbody></table></div>`;
    }
    if (sec.code) html += codeBlockHtml(sec.code);
    if (sec.notes) html += `<div class="sec-notes">${inline(sec.notes)}</div>`;
    for (const callout of sec.callouts || []) html += calloutHtml(callout);
    html += `</div>`;
  }

  if (c.codeExample) {
    html += `<h2 class="sec-heading" id="sec-example">示例代码</h2>`;
    html += codeBlockHtml(c.codeExample);
  }

  if (c.takeaways && c.takeaways.length) {
    html += `<div class="takeaways"><div class="takeaways-title"><span class="material-symbols-rounded">star</span>核心要点</div><ul>${c.takeaways.map(t => `<li>${inline(t)}</li>`).join('')}</ul></div>`;
  }
  if (c.tips && c.tips.length) {
    html += `<div class="tips"><div class="tips-title"><span class="material-symbols-rounded">lightbulb</span>学习小贴士</div><ul>${c.tips.map(t => `<li>${inline(t)}</li>`).join('')}</ul></div>`;
  }

  // 测验
  html += renderQuiz(topic.id);

  // 上一节 / 下一节跳转卡片（按教程顺序）
  const topicIndex = TOPICS.findIndex(t => t.id === topic.id);
  const prevTopic = topicIndex > 0 ? TOPICS[topicIndex - 1] : null;
  const nextTopic = topicIndex < TOPICS.length - 1 ? TOPICS[topicIndex + 1] : null;
  html += `<div class="topic-nav">
    ${prevTopic ? `<div class="topic-nav-card prev" data-nav="${prevTopic.id}" title="${esc(prevTopic.title)}">
      <span class="topic-nav-label"><span class="material-symbols-rounded">chevron_left</span>上一节</span>
      <span class="topic-nav-title">${esc(prevTopic.title)}</span>
    </div>` : '<div class="topic-nav-card prev disabled"></div>'}
    ${nextTopic ? `<div class="topic-nav-card next" data-nav="${nextTopic.id}" title="${esc(nextTopic.title)}">
      <span class="topic-nav-label">下一节<span class="material-symbols-rounded">chevron_right</span></span>
      <span class="topic-nav-title">${esc(nextTopic.title)}</span>
    </div>` : '<div class="topic-nav-card next disabled"></div>'}
  </div>`;

  $('#tutorial-article').innerHTML = html;

  // 上一节/下一节点击跳转
  $$('.topic-nav-card[data-nav]').forEach((card) => {
    card.addEventListener('click', () => selectTopic(card.dataset.nav));
  });

  // 代码块按钮事件
  $$('[data-action]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const block = btn.closest('.code-block');
      const code = block.querySelector('code').textContent;
      setEditorCode(code);
      if (btn.dataset.action === 'run') runCode(code);
    });
  });
  bindQuizEvents(topic.id);

  // 正文区滚动到顶（content-inner 内部滚动）
  const inner = $('#contentInner');
  if (inner) inner.scrollTop = 0;

}

/* ---------- 测验 ---------- */
const QUIZ_RESULTS_KEY = 'tutor_quiz_results';
const QUIZ_ANSWERS_KEY = 'tutor_quiz_answers';

/* ---------- 判分（与桌面端 quizGrader / isAnswerCorrect 同一套规则） ---------- */
// 行序列比较：拆行、去空行、去首尾空格
function normalizeLines(chunks) {
  const out = [];
  for (const chunk of chunks) {
    for (const part of String(chunk).replace(/\r\n/g, '\n').split('\n')) {
      const trimmed = part.trim();
      if (trimmed.length > 0) out.push(trimmed);
    }
  }
  return out;
}

// 代码题期望输出：字符串（严格相等）/ 字符串数组（多组答案）/ {mode:'include'} / {mode:'regex'}
function gradeOutput(actualChunks, expected) {
  const actual = normalizeLines(actualChunks);
  if (Array.isArray(expected)) {
    // 本函数返回的是布尔值（桌面端 quizGrader 才返回 {passed,...} 对象），不能取 .passed
    return expected.some((candidate) => gradeOutput(actualChunks, candidate));
  }
  if (expected && typeof expected === 'object') {
    if (expected.mode === 'regex') {
      try {
        // 默认 flags 与桌面端 quizGrader 保持一致（'m'），否则同一道题两端判定不同
        return new RegExp(expected.pattern, expected.flags || 'm').test(actual.join('\n'));
      } catch {
        return false;
      }
    }
    // include：期望的每行按顺序出现（允许中间夹杂其他行）
    const wanted = normalizeLines(expected.lines || []);
    let cursor = 0;
    for (const line of actual) if (cursor < wanted.length && line === wanted[cursor]) cursor++;
    return cursor === wanted.length;
  }
  const wanted = normalizeLines([String(expected)]);
  return actual.length === wanted.length && actual.every((line, i) => line === wanted[i]);
}

// 页内作答的四种题型：多选需完全一致、填空忽略大小写与首尾空格、排序需顺序一致
function isAnswerCorrect(q, answer) {
  if (answer === undefined) return false;
  switch (q.type) {
    case 'choice':
      return answer === q.answerIndex;
    case 'multi': {
      if (!Array.isArray(answer)) return false;
      const chosen = [...answer].sort((a, b) => a - b);
      const correct = [...q.answerIndexes].sort((a, b) => a - b);
      return chosen.length === correct.length && chosen.every((v, i) => v === correct[i]);
    }
    case 'blank': {
      if (!Array.isArray(answer)) return false;
      if (answer.length !== q.blanks.length) return false;
      return q.blanks.every((accepted, i) => {
        const value = String(answer[i] ?? '').trim().toLowerCase();
        return value.length > 0 && accepted.some((a) => a.trim().toLowerCase() === value);
      });
    }
    case 'order': {
      if (!Array.isArray(answer)) return false;
      return answer.length === q.correctOrder.length && answer.every((v, i) => v === q.correctOrder[i]);
    }
    default:
      return false;
  }
}

// 排序题未作答时的展示顺序：与桌面端同一套规则（每道题摇一次并缓存，模板反复取用时保持稳定；
// 摇出来正好等于正确次序时重摇，避免"一打开就已经答对"）
const initialOrders = new Map();
function initialOrderFor(q) {
  const cached = initialOrders.get(q.id);
  if (cached) return cached.slice();
  const order = q.items.map((_, i) => i);
  for (let attempt = 0; attempt < 8; attempt++) {
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    if (order.some((v, i) => v !== q.correctOrder[i])) break;
  }
  initialOrders.set(q.id, order);
  return order.slice();
}

function renderQuiz(topicId) {
  const quiz = QUIZZES.find(q => q.topicId === topicId);
  if (!quiz || !quiz.questions.length) return '';
  const answers = load(QUIZ_ANSWERS_KEY, {})[topicId] || {};
  const results = load(QUIZ_RESULTS_KEY, {})[topicId] || {};

  let html = `<div class="quiz-section"><div class="quiz-title"><span class="material-symbols-rounded">edit_note</span>课后测验</div>`;
  for (const q of quiz.questions) {
    if (q.type === 'choice') {
      const saved = answers[q.id];
      const res = results[q.id];
      html += `<div class="quiz-item" data-qid="${q.id}">
        <div class="quiz-q">${esc(q.question)}</div>
        <div class="quiz-options">`;
      q.options.forEach((opt, idx) => {
        let cls = '';
        if (res === 'pass') cls = idx === q.answerIndex ? 'correct' : '';
        else if (res === 'fail' && saved === idx) cls = saved === q.answerIndex ? 'correct' : 'wrong';
        else if (res === 'fail' && idx === q.answerIndex) cls = 'correct';
        html += `<div class="quiz-option ${cls}${saved === idx ? ' selected' : ''}" data-idx="${idx}">${esc(opt)}</div>`;
      });
      html += `</div>`;
      if (res) {
        html += `<div class="quiz-result ${res === 'pass' ? 'ok' : 'no'}">${res === 'pass' ? '✅ 回答正确' : '❌ 回答错误'}</div>`;
        if (q.explanation) html += `<div class="quiz-explanation">${inline(q.explanation)}</div>`;
      }
      html += `</div>`;
    } else if (q.type === 'multi') {
      const saved = Array.isArray(answers[q.id]) ? answers[q.id] : [];
      const res = results[q.id];
      html += `<div class="quiz-item" data-qid="${q.id}">
        <div class="quiz-q">${esc(q.question)}<span class="quiz-type-tag">多选</span></div>
        <div class="quiz-options">`;
      q.options.forEach((opt, idx) => {
        const picked = saved.includes(idx);
        let cls = '';
        if (res === 'pass') cls = q.answerIndexes.includes(idx) ? 'correct' : '';
        else if (res === 'fail') {
          if (q.answerIndexes.includes(idx)) cls = 'correct';
          else if (picked) cls = 'wrong';
        }
        html += `<div class="quiz-option ${cls}${picked ? ' selected' : ''}" data-idx="${idx}">`
          + `<span class="quiz-check">${picked ? '☑' : '☐'}</span>${esc(opt)}</div>`;
      });
      html += `</div>`;
      if (res) {
        html += `<div class="quiz-result ${res === 'pass' ? 'ok' : 'no'}">${res === 'pass' ? '✅ 回答正确' : '❌ 回答错误'}</div>`;
        if (q.explanation) html += `<div class="quiz-explanation">${inline(q.explanation)}</div>`;
      } else {
        html += `<div class="quiz-actions"><m3e-button size="extra-small" variant="filled" data-quiz-submit>
          <span slot="icon" class="material-symbols-rounded">check</span>提交答案</m3e-button></div>`;
      }
      html += `</div>`;
    } else if (q.type === 'blank') {
      const saved = Array.isArray(answers[q.id]) ? answers[q.id] : [];
      const res = results[q.id];
      const parts = String(q.question).split('____');
      html += `<div class="quiz-item" data-qid="${q.id}">
        <div class="quiz-q">${esc(parts[0])}`;
      for (let bi = 0; bi < q.blanks.length; bi++) {
        const ok = res === 'pass' || (res === 'fail' && String(saved[bi] ?? '').trim().toLowerCase()
          && (q.blanks[bi] || []).some((a) => a.trim().toLowerCase() === String(saved[bi]).trim().toLowerCase()));
        html += `<input class="quiz-blank${res ? (ok ? ' correct' : ' wrong') : ''}" data-blank="${bi}"
          value="${esc(saved[bi] ?? '')}" ${res ? 'disabled' : ''} placeholder="第 ${bi + 1} 空" />`;
        html += esc(parts[bi + 1] ?? '');
      }
      html += `</div>`;
      if (res) {
        html += `<div class="quiz-result ${res === 'pass' ? 'ok' : 'no'}">${res === 'pass' ? '✅ 回答正确' : '❌ 回答错误'}</div>`;
        if (q.explanation) html += `<div class="quiz-explanation">${inline(q.explanation)}</div>`;
      }
      html += `</div>`;
    } else if (q.type === 'order') {
      const saved = Array.isArray(answers[q.id]) ? answers[q.id] : initialOrderFor(q);
      const res = results[q.id];
      html += `<div class="quiz-item" data-qid="${q.id}">
        <div class="quiz-q">${esc(q.question)}<span class="quiz-type-tag">排序</span></div>
        <div class="quiz-orders">`;
      saved.forEach((itemIdx, pos) => {
        const cls = res === 'pass' ? 'correct' : (res === 'fail' && itemIdx !== q.correctOrder[pos] ? 'wrong' : '');
        html += `<div class="quiz-order ${cls}" data-pos="${pos}">
          <span class="quiz-order-text">${esc(q.items[itemIdx])}</span>
          ${res ? '' : `<button class="quiz-order-btn" data-move="${pos}" data-delta="-1" title="上移">▲</button>
          <button class="quiz-order-btn" data-move="${pos}" data-delta="1" title="下移">▼</button>`}
        </div>`;
      });
      html += `</div>`;
      if (res) {
        html += `<div class="quiz-result ${res === 'pass' ? 'ok' : 'no'}">${res === 'pass' ? '✅ 顺序正确' : '❌ 顺序不对'}</div>`;
        if (q.explanation) html += `<div class="quiz-explanation">${inline(q.explanation)}</div>`;
      }
      html += `</div>`;
    } else {
      // 代码题
      const res = results[q.id];
      html += `<div class="quiz-item" data-qid="${q.id}">
        <div class="quiz-q">${esc(q.question)}</div>`;
      if (q.hint) html += `<div class="quiz-explanation"><span class="material-symbols-rounded" style="font-size: 1rem; vertical-align: -2px;">lightbulb</span> ${esc(q.hint)}</div>`;
      html += `<div class="quiz-code-actions">
        <m3e-button size="extra-small" variant="tonal" data-quiz-load="${q.id}">
          <span slot="icon" class="material-symbols-rounded">upload</span>
          载入题目代码
        </m3e-button>
        <m3e-button size="extra-small" variant="filled" data-quiz-run="${q.id}">
          <span slot="icon" class="material-symbols-rounded">play_arrow</span>
          运行并校验
        </m3e-button>
      </div>`;
      if (res) {
        html += `<div class="quiz-result ${res === 'pass' ? 'ok' : 'no'}">${res === 'pass' ? '✅ 输出正确，通过！' : '❌ 输出与预期不符，请再试'}</div>`;
      }
      html += `</div>`;
    }
  }
  html += `</div>`;
  return html;
}

function bindQuizEvents(topicId) {
  const quizOf = () => QUIZZES.find(q => q.topicId === topicId);
  const questionOf = (qid) => (quizOf()?.questions || []).find(x => x.id === qid);
  const answerOf = () => {
    const answers = load(QUIZ_ANSWERS_KEY, {});
    answers[topicId] = answers[topicId] || {};
    return answers;
  };
  // 存作答 + 判分 + 重绘测验区（页内作答的四种题型都走这里）
  const commit = (item, qid, value) => {
    const answers = answerOf();
    answers[topicId][qid] = value;
    save(QUIZ_ANSWERS_KEY, answers);
    const results = load(QUIZ_RESULTS_KEY, {});
    results[topicId] = results[topicId] || {};
    results[topicId][qid] = isAnswerCorrect(questionOf(qid), value) ? 'pass' : 'fail';
    save(QUIZ_RESULTS_KEY, results);
    const quizSection = item.closest('.quiz-section');
    quizSection.outerHTML = renderQuiz(topicId);
    bindQuizEvents(topicId);
    markTopicDone(topicId);
  };

  // 单选 / 多选
  $$('.quiz-option').forEach((opt) => {
    opt.addEventListener('click', () => {
      const item = opt.closest('.quiz-item');
      const qid = item.dataset.qid;
      const q = questionOf(qid);
      if (!q || item.querySelector('.quiz-result')) return; // 已判分不再改动
      const idx = Number(opt.dataset.idx);

      if (q.type === 'choice') {
        commit(item, qid, idx);
      } else if (q.type === 'multi') {
        const answers = answerOf();
        const current = Array.isArray(answers[topicId][qid]) ? [...answers[topicId][qid]] : [];
        const at = current.indexOf(idx);
        if (at >= 0) current.splice(at, 1);
        else current.push(idx);
        // 多选逐项勾选时先只存作答，全部选完点「提交答案」再判分
        answers[topicId][qid] = current.sort((a, b) => a - b);
        save(QUIZ_ANSWERS_KEY, answers);
        opt.classList.toggle('selected');
        opt.querySelector('.quiz-check').textContent = opt.classList.contains('selected') ? '☑' : '☐';
      }
    });
  });

  // 多选：提交后判分
  $$('[data-quiz-submit]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.quiz-item');
      const answers = answerOf();
      commit(item, item.dataset.qid, answers[topicId][item.dataset.qid] || []);
    });
  });

  // 填空：输入即存（不重绘，避免失焦），失焦时判分
  $$('.quiz-blank').forEach((input) => {
    input.addEventListener('input', () => {
      const item = input.closest('.quiz-item');
      const answers = answerOf();
      const values = [];
      item.querySelectorAll('.quiz-blank').forEach((el) => { values[Number(el.dataset.blank)] = el.value; });
      answers[topicId][item.dataset.qid] = values;
      save(QUIZ_ANSWERS_KEY, answers);
    });
    input.addEventListener('change', () => {
      const item = input.closest('.quiz-item');
      const answers = answerOf();
      commit(item, item.dataset.qid, answers[topicId][item.dataset.qid] || []);
    });
  });

  // 排序：上移 / 下移后重绘
  $$('[data-move]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.quiz-item');
      const q = questionOf(item.dataset.qid);
      const answers = answerOf();
      const order = Array.isArray(answers[topicId][q.id]) ? [...answers[topicId][q.id]] : initialOrderFor(q);
      const pos = Number(btn.dataset.move);
      const target = pos + Number(btn.dataset.delta);
      if (target < 0 || target >= order.length) return;
      [order[pos], order[target]] = [order[target], order[pos]];
      commit(item, q.id, order);
    });
  });

  // 代码题
  $$('[data-quiz-load]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const qid = btn.dataset.quizLoad;
      const quiz = QUIZZES.find(q => q.topicId === topicId);
      const q = quiz.questions.find(x => x.id === qid);
      setEditorCode(q.starterCode);
    });
  });
  $$('[data-quiz-run]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const qid = btn.dataset.quizRun;
      const quiz = QUIZZES.find(q => q.topicId === topicId);
      const q = quiz.questions.find(x => x.id === qid);
      const result = await runCodeCapture(codeInput.value);
      const pass = gradeOutput([result], q.expectedOutput);

      const results = load(QUIZ_RESULTS_KEY, {});
      results[topicId] = results[topicId] || {};
      results[topicId][qid] = pass ? 'pass' : 'fail';
      save(QUIZ_RESULTS_KEY, results);

      const item = btn.closest('.quiz-item');
      const resEl = item.querySelector('.quiz-result');
      if (resEl) {
        resEl.className = 'quiz-result ' + (pass ? 'ok' : 'no');
        resEl.textContent = pass ? '✅ 输出正确，通过！' : '❌ 输出与预期不符，请再试';
      } else {
        const div = document.createElement('div');
        div.className = 'quiz-result ' + (pass ? 'ok' : 'no');
        div.textContent = pass ? '✅ 输出正确，通过！' : '❌ 输出与预期不符，请再试';
        item.appendChild(div);
      }
      markTopicDone(topicId);
    });
  });
}

// 运行代码并捕获全部输出（用于代码题比对）
async function runCodeCapture(code) {
  if (!pyodide) {
    await loadPyodideRuntime();
    if (!pyodide) return '';
  }
  let captured = '';
  try {
    await ensurePackages(code);
    pyodide.setStdout({ batched: (t) => { captured += t + '\n'; } });
    pyodide.setStderr({ batched: (t) => { captured += t + '\n'; } });
    await pyodide.runPythonAsync(code);
  } catch (e) {
    captured += String(e && e.message || e) + '\n';
  }
  return captured;
}

/* ---------- 目录树（m3e-tree 组件） ---------- */
const DONE_KEY = 'tutor_done_topics';
const treeEl = $('#tree');

function markTopicDone(topicId) {
  // 选择题全部通过 + 代码题全部通过才标记完成
  const quiz = QUIZZES.find(q => q.topicId === topicId);
  if (!quiz || !quiz.questions.length) return;
  const results = load(QUIZ_RESULTS_KEY, {})[topicId] || {};
  const allPass = quiz.questions.every(q => results[q.id] === 'pass');
  if (allPass) {
    const done = load(DONE_KEY, []);
    if (!done.includes(topicId)) {
      done.push(topicId);
      save(DONE_KEY, done);
      refreshNav();
    }
  }
}

let currentTopicId = null;

// 生成一个 m3e-tree-item（label/icon/toggle 图标槽）
function treeItemHtml(icon, label, topicId) {
  const done = topicId ? load(DONE_KEY, []).includes(topicId) : false;
  return `
    <span slot="toggle-icon" class="material-symbols-rounded">chevron_right</span>
    <span slot="open-toggle-icon" class="material-symbols-rounded">expand_more</span>
    <span slot="icon" class="material-symbols-rounded">${icon}</span>
    <span slot="label">${esc(label)}${done ? ' ✓' : ''}</span>`;
}

function renderTree(filter = '') {
  const q = filter.trim().toLowerCase();
  treeEl.innerHTML = '';
  let any = false;

  // 目录按系列分组（与桌面端一致）：系列 → 阶段 → 主题
  for (const series of SERIES) {
    const seriesItem = document.createElement('m3e-tree-item');
    seriesItem.innerHTML = treeItemHtml(series.icon || 'school', series.title, null);
    seriesItem.open = true; // 默认展开

    for (const stage of series.stages) {
      const topics = [];
      if (stage.topics) topics.push(...stage.topics.map(t => ({ t, sub: null })));
      for (const sub of stage.subcategories || []) {
        topics.push(...sub.topics.map(t => ({ t, sub })));
      }
      const matched = topics.filter(({ t }) =>
        !q || t.title.toLowerCase().includes(q) || t.summary.toLowerCase().includes(q));
      if (q && !matched.length) continue;
      any = true;

      const stageItem = document.createElement('m3e-tree-item');
      stageItem.innerHTML = treeItemHtml('folder', stage.title, null);
      stageItem.open = true; // 默认展开

      let lastSub = null;
      for (const { t, sub } of matched) {
        if (sub && sub.id !== lastSub) {
          lastSub = sub.id;
          const subItem = document.createElement('m3e-tree-item');
          subItem.innerHTML = treeItemHtml('folder_special', sub.title, null);
          stageItem.appendChild(subItem);
        }
        const topicItem = document.createElement('m3e-tree-item');
        topicItem.dataset.topic = t.id;
        topicItem.innerHTML = treeItemHtml('article', t.title, t.id);
        if (t.id === currentTopicId) {
          topicItem.selected = true;
          // 等组件升级后应用源码风格（透明背景 + 全圆角）
          requestAnimationFrame(() => styleSelectedItem(topicItem));
        }
        stageItem.appendChild(topicItem);
      }
      seriesItem.appendChild(stageItem);
    }

    // 搜索时整段都没有命中就不显示这个系列
    if (q && !seriesItem.querySelector('m3e-tree-item[data-topic]')) continue;
    treeEl.appendChild(seriesItem);
  }
  if (!any) treeEl.innerHTML = '<div class="tree-empty">未找到匹配的教程内容</div>';
}

// 源码风格：选中项透明背景 + secondary 边框 + 全圆角（.topic-item.is-active 同款）。
// 组件的 selected 背景走内部规则（无公开变量）且边框只能加在内容行（.base）上，
// host 边框会落在整行容器上 → 经 shadow 直接覆盖 .base
function styleSelectedItem(item) {
  const base = item?.shadowRoot?.querySelector('.base');
  if (base) {
    base.style.background = 'transparent';
    base.style.borderRadius = '9999px';
    base.style.border = '1.4px solid var(--secondary)';
    base.style.boxSizing = 'border-box';
  }
}

// m3e-tree 点击：选中主题（组件已处理 selected 状态，此处仅路由）
treeEl.addEventListener('click', (e) => {
  const item = e.target.closest('m3e-tree-item');
  if (!item || !item.dataset.topic) return;
  item.selected = true;
  selectTopic(item.dataset.topic);
  styleSelectedItem(item);
});

const searchResultsEl = $('#searchResults');

function renderSearchResults(query) {
  const results = searchTutor(query);
  treeEl.style.display = 'none';
  searchResultsEl.hidden = false;

  if (!results.total) {
    searchResultsEl.innerHTML = `<div class="search-empty">
      <span class="material-symbols-rounded">search_off</span>
      <p>没有找到匹配的教程内容</p>
    </div>`;
    return;
  }

  let html = '';
  if (results.apis.length) {
    html += `<div class="search-group-title">函数 / 方法 / API（${results.apis.length}）</div>`;
    for (const entry of results.apis) {
      html += `<button type="button" class="search-result" data-topic="${esc(entry.topicId)}"
        data-sec="${entry.sectionIndex}" data-row="${entry.rowIndex}">
        <span class="search-result-main">
          <span class="kind-chip">${KIND_LABELS[entry.kind] || 'API'}</span>
          <span class="search-result-name">${esc(entry.name)}</span>
        </span>
        <span class="search-result-detail">${inline(entry.detail)}</span>
        <span class="search-result-where">${esc(entry.seriesTitle)} · ${esc(plainText(entry.topicTitle))}</span>
      </button>`;
    }
  }
  if (results.topics.length) {
    html += `<div class="search-group-title">主题（${results.topics.length}）</div>`;
    for (const entry of results.topics) {
      html += `<button type="button" class="search-result" data-topic="${esc(entry.topicId)}">
        <span class="search-result-main">
          <span class="search-result-name is-topic">${inline(entry.title)}</span>
        </span>
        <span class="search-result-detail">${inline(entry.summary)}</span>
        <span class="search-result-where">${esc(entry.seriesTitle)} · ${esc(plainText(entry.stageTitle))}</span>
      </button>`;
    }
  }
  searchResultsEl.innerHTML = html;
  searchResultsEl.querySelectorAll('.search-result').forEach((btn) => {
    btn.addEventListener('click', () => {
      const sectionIndex = btn.dataset.sec === undefined ? undefined : Number(btn.dataset.sec);
      const rowIndex = btn.dataset.row === undefined ? undefined : Number(btn.dataset.row);
      selectTopic(
        btn.dataset.topic,
        sectionIndex === undefined ? undefined : { sectionIndex, rowIndex }
      );
    });
  });
}

function refreshNav() {
  const q = $('#searchInput').value.trim();
  if (q) {
    renderSearchResults(q);
    return;
  }
  searchResultsEl.hidden = true;
  searchResultsEl.innerHTML = '';
  treeEl.style.display = '';
  renderTree();
}

function scrollToSearchTarget(topicId, target) {
  const rowId = target.rowIndex !== undefined ? `api-${topicId}-${target.sectionIndex}-${target.rowIndex}` : '';
  const el = (rowId && document.getElementById(rowId))
    || document.getElementById(`section-${topicId}-${target.sectionIndex}`);
  if (!el) return;
  el.scrollIntoView({ block: 'center', behavior: 'smooth' });
  el.classList.add('search-target');
  setTimeout(() => el.classList.remove('search-target'), 2400);
}

function selectTopic(id, target) {
  const topic = topicById(id);
  if (!topic) return;
  currentTopicId = id;
  save('tutor_last_topic', id);
  refreshNav();
  renderContent(topic);
  // 选中主题后自动收起目录抽屉
  closeDrawer();
  if (target && target.sectionIndex !== undefined) {
    setTimeout(() => scrollToSearchTarget(topic.id, target), 0);
  }
}

/* ---------- 顶栏交互 ---------- */
$('#searchInput').addEventListener('input', refreshNav);
// m3e-search-bar 的清除按钮事件
document.querySelector('m3e-search-bar').addEventListener('clear', () => {
  $('#searchInput').value = '';
  refreshNav();
});

// 主题切换（m3e-icon-button + material-symbols 图标）
const themeToggle = $('#themeToggle');
const themeIcon = $('#themeIcon');
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeIcon.textContent = theme === 'dark' ? 'light_mode' : 'dark_mode';
  save('tutor_theme', theme);
}
themeToggle.addEventListener('click', () => {
  applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
});

$('#clearOutput').addEventListener('click', clearOutput);

/* ---------- 双面板 split（大屏左右 / 手机上下，手柄调整） ---------- */
const mainSplit = $('#mainSplit');
const mqMobile = matchMedia('(max-width: 768px)');

// split-pane 兜底：组件的 .start/.end flex 规则依赖 --with-start/--with-end
// 自定义状态（slotchange 时序可能未设置）→ 手动注入内联 flex + min 约束
function fixSplitPane() {
  const sr = mainSplit.shadowRoot;
  if (!sr) return;
  const start = sr.querySelector('.start');
  const end = sr.querySelector('.end');
  const handle = sr.querySelector('.drag-handle');
  const v = Number(mainSplit.value) || 55;
  const isColumn = mainSplit.orientation === 'vertical';
  const main = isColumn ? 'height' : 'width';
  const size = `${v}%`;
  if (start) {
    start.style.flex = isColumn ? `0 1 ${size}` : `0 1 calc(${size} - 4px)`;
    start.style.minWidth = '0';
    start.style.minHeight = '0';
    start.style.overflow = 'hidden';
  }
  if (end) {
    end.style.flex = '1 1 auto';
    end.style.minWidth = '0';
    end.style.minHeight = '0';
    end.style.overflow = 'hidden';
  }
  if (handle) handle.style.flex = '0 0 auto';
}

function applyLayout() {
  mainSplit.orientation = mqMobile.matches ? 'vertical' : 'horizontal';
  mainSplit.value = 60; // 正文 60% / 编辑器 40%，桌面与手机一致
  fixSplitPane();
}
mainSplit.addEventListener('input', fixSplitPane);
mqMobile.addEventListener('change', applyLayout);
applyLayout();

/* ---------- 目录抽屉（统一抽屉形式） ---------- */
const treeDrawer = $('#treeDrawer');

function openDrawer() {
  treeDrawer.classList.add('open');
  document.body.classList.add('drawer-open');
}
function closeDrawer() {
  treeDrawer.classList.remove('open');
  document.body.classList.remove('drawer-open');
}
$('#menuBtn').addEventListener('click', () => {
  if (treeDrawer.classList.contains('open')) closeDrawer();
  else openDrawer();
});
$('#treeBackdrop').addEventListener('click', closeDrawer);

// 定位当前主题 FAB：若所在文件夹（stage）已折叠，先展开祖先再滚动定位
$('.locate-fab').addEventListener('click', () => {
  const target = treeEl.querySelector('m3e-tree-item[data-topic][selected]')
    || treeEl.querySelector('m3e-tree-item[data-topic]');
  if (!target) return;
  // 展开所有祖先（折叠状态下隐藏项无法定位）
  let anc = target.parentElement?.closest('m3e-tree-item');
  while (anc) {
    if (!anc.open && anc.hasChildItems) anc.open = true;
    anc = anc.parentElement?.closest('m3e-tree-item');
  }
  requestAnimationFrame(() => {
    target.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
});

/* ---------- 初始化 ---------- */
function init() {
  // 加载遮罩：与桌面版同款操作文字序列
  const statusEl = $('#loadingStatus');
  const steps = [
    '正在启动 Python You 教程…',
    '正在加载组件库…',
    '正在准备教程内容…',
  ];
  let step = 0;
  const stepTimer = setInterval(() => {
    step++;
    if (step < steps.length) statusEl.textContent = steps[step];
  }, 600);

  const theme = load('tutor_theme', 'dark');
  applyTheme(theme);
  setEditorCode(`# 欢迎来到 Python You 教程！
# 在左侧选择课程，或直接在这里编写代码运行。

print("Hello, Python You!")`);
  renderTree();
  // 恢复上次阅读的主题；没有记录时打开第一个主题
  const lastId = load('tutor_last_topic', null);
  const fallback = STAGES[0].topics?.[0] || STAGES[0].subcategories?.[0]?.topics?.[0];
  const first = (lastId && topicById(lastId)) ? { id: lastId } : fallback;
  if (first) selectTopic(first.id);

  // 初始化完成：淡出遮罩
  setTimeout(() => {
    clearInterval(stepTimer);
    const modal = $('#loadingModal');
    if (modal) {
      modal.classList.add('hidden');
      setTimeout(() => modal.remove(), 400);
    }
  }, 1800);

  // 预热引擎（用户进入后再加载，避免首屏阻塞）
  setTimeout(loadPyodideRuntime, 800);
}
init();
