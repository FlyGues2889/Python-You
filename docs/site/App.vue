<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import DocTree from './DocTree.vue';
import { GROUPS, HIGHLIGHTS, PAGES, RELEASES, REPO, type DocPage } from './content';
import { paneScroller } from '../../src/utils/contentPane';

const APP_VERSION = __APP_VERSION__;
const ICON_URL = `${import.meta.env.BASE_URL}appIcon.ico`;
const THEME_KEY = 'python_you_doc_theme';
const WIDE_TOC_PX = 1180;

/* ---------------- 路由 ---------------- */

const parseHash = (): string => {
  const raw = location.hash.replace(/^#\/?/, '');
  const [id = ''] = raw.split('/');
  return id || 'home';
};

const routeId = ref(parseHash());
const page = computed<DocPage>(() => PAGES.find((entry) => entry.id === routeId.value) ?? PAGES[0]);
const isHome = computed(() => page.value.id === 'home');
const pageIndex = computed(() => PAGES.indexOf(page.value));
const prevPage = computed(() => PAGES[pageIndex.value - 1]);
const nextPage = computed(() => PAGES[pageIndex.value + 1]);

// 给每页的 h2 补稳定 id，m3e-toc 才能定位到小节
const bodyHtml = computed(() => {
  let index = 0;
  return page.value.body.replace(
    /<h([23])>/g,
    (_match, level: string) => `<h${level} id="${page.value.id}-${++index}">`,
  );
});

const readingMinutes = computed(() => {
  const text = page.value.body.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  return Math.max(1, Math.round(text.length / 320));
});

const pageTitle = computed(() =>
  isHome.value ? 'Python You · 文档' : `${page.value.title} · Python You 文档`);

const navigate = (id: string) => {
  drawerOpen.value = false;
  if (id === routeId.value) return;
  location.hash = `#/${id}`;
};

const syncRoute = () => {
  const id = parseHash();
  if (!PAGES.some((entry) => entry.id === id)) {
    location.replace('#/home');
    routeId.value = 'home';
    return;
  }
  routeId.value = id;
};

const openWeb = () => {
  location.href = './web/';
};

const openReleases = () => {
  window.open(RELEASES, '_blank', 'noreferrer');
};

/* ---------------- 主题 / 窄屏 ---------------- */

const dark = ref(false);
const narrowQuery = window.matchMedia('(max-width: 900px)');
const colorQuery = window.matchMedia('(prefers-color-scheme: dark)');
const isMobile = ref(narrowQuery.matches);
const drawerOpen = ref(false);
const tocVisible = ref(window.innerWidth >= WIDE_TOC_PX);

const applyTheme = (value: boolean, persist = false) => {
  dark.value = value;
  document.documentElement.classList.toggle('dark', value);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', value ? '#1a1c1e' : '#fdfcff');
  if (persist) {
    try {
      localStorage.setItem(THEME_KEY, value ? 'dark' : 'light');
    } catch {}
  }
};

const toggleTheme = () => applyTheme(!dark.value, true);

const onColorSchemeChange = (event: MediaQueryListEvent) => {
  let saved: string | null = null;
  try {
    saved = localStorage.getItem(THEME_KEY);
  } catch {}
  if (!saved) applyTheme(event.matches);
};

const onViewportChange = () => {
  isMobile.value = narrowQuery.matches;
  tocVisible.value = window.innerWidth >= WIDE_TOC_PX;
  if (!narrowQuery.matches) drawerOpen.value = false;
};

/* ---------------- 正文滚动 ---------------- */

const paneRef = ref<HTMLElement | null>(null);

const resetScroll = (tries = 0) => {
  const scroller = paneScroller(paneRef.value);
  if (scroller) {
    scroller.scrollTop = 0;
    return;
  }
  if (tries < 10) requestAnimationFrame(() => resetScroll(tries + 1));
};

watch(
  () => page.value.id,
  async () => {
    document.title = pageTitle.value;
    await nextTick();
    resetScroll();
  },
);

onMounted(() => {
  let saved: string | null = null;
  try {
    saved = localStorage.getItem(THEME_KEY);
  } catch {}
  applyTheme(saved ? saved === 'dark' : colorQuery.matches);

  if (!location.hash) history.replaceState(null, '', `${location.pathname}${location.search}#/home`);
  syncRoute();
  document.title = pageTitle.value;

  window.addEventListener('hashchange', syncRoute);
  narrowQuery.addEventListener('change', onViewportChange);
  colorQuery.addEventListener('change', onColorSchemeChange);
  window.addEventListener('resize', onViewportChange);
});

onBeforeUnmount(() => {
  window.removeEventListener('hashchange', syncRoute);
  narrowQuery.removeEventListener('change', onViewportChange);
  colorQuery.removeEventListener('change', onColorSchemeChange);
  window.removeEventListener('resize', onViewportChange);
});
</script>

<template>
  <div class="doc-app" :class="{ 'is-mobile': isMobile, 'is-drawer-open': drawerOpen }">
    <header v-if="isMobile" class="mobile-bar">
      <m3e-icon-button size="small" variant="standard" :title="drawerOpen ? '关闭目录' : '打开目录'"
        @click="drawerOpen = !drawerOpen">
        <span class="material-symbols-rounded">{{ drawerOpen ? 'close' : 'menu' }}</span>
      </m3e-icon-button>
      <a class="brand mobile-brand" href="#/home">
        <img class="brand-logo" :src="ICON_URL" alt="" />
        <span>Python You<em>文档</em></span>
      </a>
      <m3e-icon-button size="small" variant="standard" :title="dark ? '切换到亮色' : '切换到暗色'"
        @click="toggleTheme">
        <span class="material-symbols-rounded">{{ dark ? 'light_mode' : 'dark_mode' }}</span>
      </m3e-icon-button>
    </header>

    <aside class="doc-sidebar" aria-label="文档目录">
      <div class="side-head">
        <a class="brand" href="#/home">
          <img class="brand-logo" :src="ICON_URL" alt="" />
          <span>Python You<em>文档</em></span>
        </a>
        <span class="brand-version">v{{ APP_VERSION }}</span>
      </div>

      <DocTree :groups="GROUPS" :pages="PAGES" :active-id="page.id" @select="navigate" />

      <div class="side-foot">
        <m3e-icon-button size="small" variant="standard" :title="dark ? '切换到亮色' : '切换到暗色'"
          @click="toggleTheme">
          <span class="material-symbols-rounded">{{ dark ? 'light_mode' : 'dark_mode' }}</span>
        </m3e-icon-button>
        <m3e-icon-button size="small" variant="standard" title="打开网页端" @click="openWeb">
          <span class="material-symbols-rounded">open_in_new</span>
        </m3e-icon-button>
        <a :href="REPO" target="_blank" rel="noreferrer" class="foot-link" title="GitHub 仓库">
          <m3e-icon-button size="small" variant="standard" title="GitHub 仓库">
            <span class="material-symbols-rounded">code</span>
          </m3e-icon-button>
        </a>
      </div>
    </aside>

    <button v-if="isMobile && drawerOpen" type="button" class="drawer-backdrop" aria-label="关闭目录"
      @click="drawerOpen = false"></button>

    <main class="doc-main">
      <m3e-content-pane ref="paneRef" id="doc-article" class="doc-pane">
        <div class="content-wrapper">
          <article class="doc-article">
            <header class="article-head">
              <h1 class="article-title" m3e-toc-ignore>{{ page.title }}</h1>
              <p class="article-summary">{{ page.summary }}</p>

              <div v-if="isHome" class="home-actions">
                <m3e-button variant="filled" @click="openWeb">
                  <span slot="icon" class="material-symbols-rounded">open_in_new</span>
                  打开网页端
                </m3e-button>
                <m3e-button variant="outlined" @click="openReleases">
                  <span slot="icon" class="material-symbols-rounded">download</span>
                  下载桌面端
                </m3e-button>
              </div>

              <div class="meta-bar">
                <span class="meta-item">
                  <span class="material-symbols-rounded">schedule</span>
                  阅读约 {{ readingMinutes }} 分钟
                </span>
                <span class="meta-sep">·</span>
                <span class="meta-item">
                  <span class="material-symbols-rounded">new_releases</span>
                  v{{ APP_VERSION }}
                </span>
              </div>
            </header>

            <div v-if="isHome" class="home-highlights">
              <m3e-card v-for="item in HIGHLIGHTS" :key="item.title" variant="outlined" class="highlight-card">
                <div class="highlight-body">
                  <div class="highlight-head">
                    <span class="material-symbols-rounded">{{ item.icon }}</span>
                    <h3>{{ item.title }}</h3>
                  </div>
                  <p>{{ item.text }}</p>
                </div>
              </m3e-card>
            </div>

            <div class="doc-body" v-html="bodyHtml"></div>

            <nav class="page-nav" aria-label="翻页">
              <button v-if="prevPage" type="button" class="page-link" @click="navigate(prevPage.id)">
                <span class="material-symbols-rounded">arrow_back</span>
                {{ prevPage.title }}
              </button>
              <span v-else></span>
              <button v-if="nextPage" type="button" class="page-link is-next" @click="navigate(nextPage.id)">
                {{ nextPage.title }}
                <span class="material-symbols-rounded">arrow_forward</span>
              </button>
            </nav>
          </article>

          <aside v-if="tocVisible" class="toc-sidebar">
            <m3e-toc for="doc-article" max-depth="2" class="doc-toc">
              <span slot="overline">{{ page.title === '概览' ? '本站' : page.title }}</span>
              <span slot="title">本页目录</span>
            </m3e-toc>
          </aside>
        </div>
      </m3e-content-pane>
    </main>
  </div>
</template>

<style>
/* 文档站沿用桌面端教程页的布局：文件树侧栏 + content-pane 正文 + m3e-toc。 */
html,
body,
#root {
  height: 100%;
}

html {
  color-scheme: light;
}

html.dark {
  color-scheme: dark;
}

.doc-app {
  display: flex;
  height: 100%;
  overflow: hidden;
  background-color: var(--bg-color);
}

/* ---------- 侧栏 ---------- */

.doc-sidebar {
  width: 264px;
  flex-shrink: 0;
  height: 100%;
  display: flex;
  flex-direction: column;
  background-color: var(--surface-color);
  border-right: 1px solid var(--border-color-muted);
  z-index: 40;
}

.side-head {
  height: 52px;
  flex-shrink: 0;
  padding: 0 10px 0 12px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  color: var(--text-color);
  font-family: var(--font-headings);
  font-weight: 700;
  font-size: 0.9375rem;
  text-decoration: none;
}

.brand-logo {
  width: 24px;
  height: 24px;
  border-radius: 7px;
  flex-shrink: 0;
}

.brand em {
  font-style: normal;
  font-weight: 400;
  font-size: 0.75rem;
  color: var(--text-secondary);
  margin-left: 6px;
}

.brand-version {
  margin-left: auto;
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  color: var(--text-secondary);
  white-space: nowrap;
}

.side-foot {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  gap: 2px;
  padding: 6px 10px;
  border-top: 1px solid var(--border-color-muted);
}

.foot-link {
  display: inline-flex;
  margin-left: auto;
}

/* ---------- 正文 ---------- */

.doc-main {
  flex: 1;
  min-width: 0;
  display: flex;
  overflow: hidden;
}

.doc-pane {
  flex: 1;
  min-width: 0;
  min-height: 0;
  height: 100%;
  margin: 0;
  --m3e-content-pane-container-padding: 40px;
  --m3e-content-pane-container-shape: 0;
  --m3e-content-pane-container-color: var(--bg-color);
}

.content-wrapper {
  display: flex;
  gap: 48px;
  max-width: 1080px;
  margin: 0 auto;
  padding-bottom: 24px;
}

.doc-article {
  flex: 1;
  min-width: 0;
  max-width: 46rem;
}

.article-head {
  margin-bottom: 24px;
}

.article-title {
  font-size: 1.75rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.25;
  color: var(--text-color);
  margin: 0 0 8px;
}

.article-summary {
  font-size: 0.9375rem;
  color: var(--text-secondary);
  line-height: 1.65;
  margin: 0;
}

.home-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 20px;
}

.meta-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-top: 14px;
  font-size: 0.78rem;
  color: var(--text-secondary);
}

.meta-item {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.meta-item .material-symbols-rounded {
  font-size: 15px;
}

.meta-sep {
  opacity: 0.5;
}

.home-highlights {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 10px;
  margin-bottom: 30px;
}

.highlight-card {
  --m3e-card-container-shape: 12px;
  /* m3e-card 只给具名插槽（header/content/actions）加内边距，默认插槽没有；
     padding 加在宿主上只会把卡片表面往里缩，内容仍然贴着描边 */
  padding: 0;
}

.highlight-body {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 14px 16px;
}

.highlight-head {
  display: flex;
  align-items: center;
  gap: 7px;
  margin-bottom: 0;
}

.highlight-head .material-symbols-rounded {
  font-size: 1.05rem;
  color: var(--primary);
}

.highlight-head h3 {
  margin: 0;
  font-size: 0.875rem;
  font-weight: 700;
}

.highlight-card p {
  margin: 0;
  font-size: 0.8125rem;
  line-height: 1.6;
  color: var(--text-secondary);
}

.toc-sidebar {
  width: 184px;
  flex-shrink: 0;
  position: sticky;
  top: 0;
  align-self: flex-start;
  max-height: calc(100vh - 80px);
  overflow-y: auto;
  padding: 2px 0;
}

.doc-toc {
  --m3e-toc-item-font-size: 0.75rem;
  --m3e-toc-item-line-height: 1.5;
}

/* ---------- 正文排版 ---------- */

.doc-body > section {
  margin-bottom: 32px;
}

.doc-body h2 {
  font-size: 1.125rem;
  font-weight: 700;
  line-height: 1.4;
  color: var(--text-color);
  margin: 0 0 8px;
  scroll-margin-top: 24px;
}

.doc-body p {
  font-size: 0.9375rem;
  line-height: 1.8;
  margin: 0 0 10px;
}

.doc-body ul,
.doc-body ol {
  margin: 0 0 12px;
  padding-left: 20px;
}

.doc-body li {
  font-size: 0.9375rem;
  margin-bottom: 4px;
  line-height: 1.75;
}

.doc-body li::marker {
  color: var(--text-secondary);
}

.doc-body a {
  color: var(--primary);
  text-decoration-thickness: 1px;
  text-underline-offset: 2px;
}

.doc-body code {
  font-family: var(--font-mono);
  font-size: 0.875em;
  padding: 1px 4px;
  border-radius: 4px;
  background-color: var(--surface-variant);
}

.doc-body pre.code-block {
  margin: 0 0 14px;
  padding: 12px 14px;
  border-radius: 8px;
  background-color: var(--surface-variant);
  overflow-x: auto;
  font-size: 0.8125rem;
  line-height: 1.7;
}

.doc-body pre.code-block code {
  padding: 0;
  background: none;
  font-size: inherit;
  white-space: pre;
}

.doc-body kbd {
  font-family: var(--font-mono);
  font-size: 0.78em;
  padding: 1px 5px;
  border-radius: 4px;
  border: 1px solid var(--border-color-muted);
  background-color: var(--surface-color);
}

.doc-body m3e-callout {
  display: block;
  margin: 0 0 12px;
}

.doc-table {
  width: 100%;
  margin: 0 0 14px;
  border-collapse: collapse;
  font-size: 0.8125rem;
  font-variant-numeric: tabular-nums;
}

.doc-table th,
.doc-table td {
  padding: 7px 12px 7px 0;
  text-align: left;
  vertical-align: top;
  line-height: 1.6;
  border-bottom: 1px solid var(--border-color-muted);
}

.doc-table th {
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--text-secondary);
  white-space: nowrap;
  padding-bottom: 5px;
}

.doc-table tbody tr:last-child td {
  border-bottom: none;
}

/* ---------- 翻页 ---------- */

.page-nav {
  display: flex;
  gap: 16px;
  margin-top: 44px;
  padding-top: 16px;
  border-top: 1px solid var(--border-color-muted);
}

.page-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  max-width: 50%;
  padding: 2px 0;
  border: none;
  background: none;
  color: var(--text-secondary);
  font: inherit;
  font-size: 0.8125rem;
  cursor: pointer;
}

.page-link.is-next {
  margin-left: auto;
  text-align: right;
}

.page-link:hover {
  color: var(--primary);
}

.page-link .material-symbols-rounded {
  font-size: 16px;
}

/* ---------- 手机端 ---------- */

.mobile-bar {
  display: none;
}

.drawer-backdrop {
  display: none;
}

.doc-app.is-mobile {
  flex-direction: column;
}

.doc-app.is-mobile .mobile-bar {
  display: flex;
  align-items: center;
  gap: 4px;
  height: 52px;
  flex-shrink: 0;
  padding: 0 12px 0 6px;
  background-color: var(--surface-color);
  border-bottom: 1px solid var(--border-color-muted);
  z-index: 50;
}

.doc-app.is-mobile .mobile-brand {
  margin-left: 2px;
}

.doc-app.is-mobile .doc-sidebar {
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  width: min(288px, 84vw);
  height: 100%;
  transform: translateX(-102%);
  transition: transform 180ms ease;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.24);
  z-index: 60;
}

.doc-app.is-mobile .doc-sidebar .side-head {
  padding-left: 8px;
}

.doc-app.is-mobile.is-drawer-open .doc-sidebar {
  transform: none;
}

.doc-app.is-mobile .doc-sidebar .tree-search {
  padding-top: 2px;
}

.doc-app.is-mobile.is-drawer-open .drawer-backdrop {
  display: block;
  position: fixed;
  inset: 0;
  border: none;
  padding: 0;
  background-color: rgba(0, 0, 0, 0.42);
  z-index: 55;
}

.doc-app.is-mobile .doc-main {
  flex: 1;
  min-height: 0;
}

.doc-app.is-mobile .doc-pane {
  /* m3e-content-pane 把同一个变量用在 padding-block 与 padding-inline 上，
     写多值（如 20px 20px 48px）会让整条声明失效、内边距退化成 0，内容直接贴屏幕边缘 */
  --m3e-content-pane-container-padding: 16px;
}

.doc-app.is-mobile .content-wrapper {
  padding-bottom: 32px;
}

@media (max-width: 1180px) {
  .toc-sidebar {
    display: none;
  }
}

@media (max-width: 900px) {
  .article-title {
    font-size: 1.5rem;
  }

  .doc-table {
    display: block;
    overflow-x: auto;
  }

  .page-nav {
    flex-direction: column;
    gap: 10px;
  }

  .page-link {
    max-width: 100%;
  }

  .page-link.is-next {
    margin-left: 0;
  }
}
</style>
