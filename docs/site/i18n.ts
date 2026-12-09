// 官网语言状态与界面文案。内容正文在 content.zh.ts / content.en.ts，这里只管页面外壳（导航、
// 按钮、aria-label、标题）与 locale 的读取、切换、持久化。
import { readonly, ref } from 'vue';

export type SiteLocale = 'zh' | 'en';

export const SUPPORTED_LOCALES: readonly SiteLocale[] = ['zh', 'en'];

const LOCALE_KEY = 'python_you_locale';

/* ---------------- locale 解析：?lang= > localStorage > navigator.language ---------------- */

const matchLocale = (value: string | null | undefined): SiteLocale | null => {
  const lower = (value ?? '').trim().toLowerCase();
  if (!lower) return null;
  if (lower.startsWith('en')) return 'en';
  if (lower.startsWith('zh')) return 'zh';
  return null;
};

const readQuery = (): SiteLocale | null => {
  try {
    return matchLocale(new URLSearchParams(location.search).get('lang'));
  } catch {
    return null;
  }
};

const readStored = (): SiteLocale | null => {
  try {
    return matchLocale(localStorage.getItem(LOCALE_KEY));
  } catch {
    return null;
  }
};

const detectLocale = (): SiteLocale =>
  readQuery() ?? readStored() ?? (matchLocale(navigator.language) ?? 'zh');

const locale = ref<SiteLocale>(detectLocale());

/* ---------------- 界面文案 ---------------- */

const zhUi = {
  docLabel: '文档',
  titleLanding: 'Python You',
  titleDownload: '下载 · Python You',
  titleDocsHome: 'Python You · 文档',
  titleDocsPage: '{page} · Python You 文档',

  toggleToDark: '切换到暗色',
  toggleToLight: '切换到亮色',
  switchLanguage: '切换语言',
  openWeb: '打开网页端',
  openWebTitle: '打开网页端',
  githubRepo: 'GitHub 仓库',
  openDocs: '打开目录',
  closeDocs: '关闭目录',
  docsAria: '文档目录',
  drawerAria: '关闭目录',

  readingTime: '阅读约 {minutes} 分钟',
  pageNavAria: '翻页',
  tocHomeLabel: '本站',
  tocTitle: '本页目录',
  downloadDesktop: '下载桌面端',

  siteNavAria: '站点导航',
  navDocs: '文档',
  navDownload: '下载',
  navWeb: '网页端',
  heroSubtitle: '装完就能运行 Python 的编辑器',
  heroDesc: '内置 Pyodide，不装 Python 也能运行示例；装了 Python 就优先用本机的。教程、测验和编辑器在同一个窗口。',
  heroStartReading: '开始阅读文档',
  platform: 'Windows 10 / 11（64 位）',
  heroAlt: 'Python You 桌面端界面：左侧文件树、中间编辑器与终端、右侧教程正文',
  featuresAria: '主要特性',
  galleryAria: '界面预览',
  shotQuizAlt: '教程与测验界面：题目、选项与提交按钮',
  shotPluginsAlt: '插件与设置界面：插件列表、主题与解释器配置',
  shotQuizCaption: '教程与测验',
  shotPluginsCaption: '插件与设置',
  closingTitle: '先试试网页端在线编辑',
  closingText: '不用安装，浏览器打开就能运行示例、做测验。想装在电脑上，再去文档里看安装步骤。',
  closingRepoLink: 'GitHub 仓库',
  license: '开源许可',

  downloadTitle: '下载 Python You',
  downloadLede: '安装包发布在 GitHub Releases，装完不用另外装 Python。',
  downloadGoGithub: '去 GitHub 下载',
  downloadUseWeb: '不想安装，用网页端',
  signingTitle: '代码签名',
  signingText: '桌面端安装包由 SignPath.io 提供免费代码签名，证书由 SignPath Foundation 签发。',
  otherWaysTitle: '其他获取方式',
  webEntryLabel: '网页端',
  webEntryText: '不用安装，浏览器打开就能用。',
  sourceEntryLabel: '源码',
  sourceEntryText: '仓库里有构建步骤，可以自己打包。',
  downloadNotePrefix: '安装步骤和首次启动的说明，在',
  downloadNoteSuffix: '里。',

  treeSearchPlaceholder: '搜索文档',
  treeSearchAria: '搜索文档',
  treeEmpty: '没有匹配的页面',
};

export type UiKey = keyof typeof zhUi;

const enUi: Record<UiKey, string> = {
  docLabel: 'Docs',
  titleLanding: 'Python You',
  titleDownload: 'Download · Python You',
  titleDocsHome: 'Python You · Docs',
  titleDocsPage: '{page} · Python You Docs',

  toggleToDark: 'Switch to dark',
  toggleToLight: 'Switch to light',
  switchLanguage: 'Switch language',
  openWeb: 'Open web app',
  openWebTitle: 'Open the web app',
  githubRepo: 'GitHub repository',
  openDocs: 'Open the docs menu',
  closeDocs: 'Close the docs menu',
  docsAria: 'Documentation navigation',
  drawerAria: 'Close the docs menu',

  readingTime: 'About {minutes} min read',
  pageNavAria: 'Page navigation',
  tocHomeLabel: 'This site',
  tocTitle: 'On this page',
  downloadDesktop: 'Download for desktop',

  siteNavAria: 'Site navigation',
  navDocs: 'Docs',
  navDownload: 'Download',
  navWeb: 'Web app',
  heroSubtitle: 'A Python editor that runs the moment you install it',
  heroDesc: 'Pyodide is built in, so examples run without installing Python; when Python is installed, the local interpreter is used first. Tutorials, quizzes, and the editor share one window.',
  heroStartReading: 'Read the docs',
  platform: 'Windows 10 / 11 (64-bit)',
  heroAlt: 'The Python You desktop interface: File Tree on the left, editor and console in the middle, tutorial article on the right',
  featuresAria: 'Key features',
  galleryAria: 'Interface previews',
  shotQuizAlt: 'The tutorial and quiz interface: question, options, and submit button',
  shotPluginsAlt: 'The plugins and settings interface: plugin list, themes, and interpreter configuration',
  shotQuizCaption: 'Tutorials and quizzes',
  shotPluginsCaption: 'Plugins and settings',
  closingTitle: 'Try the editor in your browser first',
  closingText: 'Nothing to install — open it in a browser to run examples and take quizzes. To put it on your machine, the docs walk through installation.',
  closingRepoLink: 'GitHub repository',
  license: 'Open-source license',

  downloadTitle: 'Download Python You',
  downloadLede: 'Installers are published on GitHub Releases, and you do not need to install Python separately.',
  downloadGoGithub: 'Get it on GitHub',
  downloadUseWeb: 'Skip the install — use the web app',
  signingTitle: 'Code signing',
  signingText: 'The desktop installer is code-signed for free by SignPath.io, with a certificate issued by the SignPath Foundation.',
  otherWaysTitle: 'Other ways to get it',
  webEntryLabel: 'Web app',
  webEntryText: 'Nothing to install; it runs in any modern browser.',
  sourceEntryLabel: 'Source',
  sourceEntryText: 'The repository documents the build steps if you want to package it yourself.',
  downloadNotePrefix: 'Setup steps and first-launch notes are in',
  downloadNoteSuffix: '.',

  treeSearchPlaceholder: 'Search docs',
  treeSearchAria: 'Search docs',
  treeEmpty: 'No matching pages',
};

const UI: Record<SiteLocale, Record<UiKey, string>> = { zh: zhUi, en: enUi };

/* ---------------- 文档级 locale 应用 ---------------- */

const DOCUMENT_META: Record<SiteLocale, { lang: string; description: string; ogDescription: string }> = {
  zh: {
    lang: 'zh-CN',
    description: 'Python You：Windows 上的 Python 编辑器与教程，装完就能运行示例；不想装，可以在浏览器里直接试用。',
    ogDescription: 'Windows 上的 Python 编辑器：内置运行环境、教程与测验；也可以直接在浏览器里用。',
  },
  en: {
    lang: 'en',
    description: 'Python You: a Python editor and tutorial app for Windows — run examples right after install, or try it in the browser with nothing to set up.',
    ogDescription: 'A Python editor for Windows with a built-in runtime, tutorials, and quizzes; or use it straight from your browser.',
  },
};

const applyDocument = (next: SiteLocale) => {
  if (typeof document === 'undefined') return;
  const meta = DOCUMENT_META[next];
  document.documentElement.lang = meta.lang;
  const description = document.querySelector('meta[name="description"]');
  if (description) description.setAttribute('content', meta.description);
  const ogDescription = document.querySelector('meta[property="og:description"]');
  if (ogDescription) ogDescription.setAttribute('content', meta.ogDescription);
  const ogLocale = document.querySelector('meta[property="og:locale"]');
  if (ogLocale) ogLocale.setAttribute('content', next === 'zh' ? 'zh_CN' : 'en_US');
};

export function getLocale(): SiteLocale {
  return locale.value;
}

export function setLocale(next: SiteLocale, persist = true): void {
  if (!SUPPORTED_LOCALES.includes(next)) return;
  locale.value = next;
  applyDocument(next);
  if (persist) {
    try {
      localStorage.setItem(LOCALE_KEY, next);
    } catch {}
  }
  // 语言作为 URL 参数对外可见可分享；hash 路由与查询参数一起保留
  try {
    const url = new URL(location.href);
    url.searchParams.set('lang', next);
    history.replaceState(history.state, '', `${url.pathname}${url.search}${url.hash}`);
  } catch {}
}

export function toggleLocale(): void {
  setLocale(locale.value === 'zh' ? 'en' : 'zh');
}

export function t(key: UiKey): string {
  return UI[locale.value][key] ?? zhUi[key] ?? key;
}

export function tf(key: UiKey, vars: Record<string, string | number>): string {
  return Object.entries(vars).reduce(
    (text, [name, value]) => text.split(`{${name}}`).join(String(value)),
    t(key),
  );
}

applyDocument(locale.value);

export function useLocale() {
  return { locale: readonly(locale), t, tf, setLocale, toggleLocale, getLocale };
}
