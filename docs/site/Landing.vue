<script setup lang="ts">
import { computed } from 'vue';
import LangSwitch from './LangSwitch.vue';
import { getContent, REPO } from './content';
import { t, useLocale } from './i18n';

defineProps<{
  dark: boolean;
  version: string;
}>();

const emit = defineEmits<{
  (event: 'enter-docs'): void;
  (event: 'toggle-theme'): void;
}>();

const { locale } = useLocale();
const highlights = computed(() => getContent(locale.value).HIGHLIGHTS);

// 站点按 /Python-You/ 子路径部署，截图与图标都从 publicDir 出来的站点根取
const asset = (name: string) => `${import.meta.env.BASE_URL}web/${name}`;
const ICON_URL = `${import.meta.env.BASE_URL}appIcon.ico`;

const openWeb = () => {
  location.href = './web/';
};

const openDownloadPage = () => {
  location.hash = '#/download-page';
};
</script>

<template>
  <div class="landing">
    <header class="landing-nav">
      <button type="button" class="nav-brand" @click="emit('enter-docs')">
        <img class="nav-logo" :src="ICON_URL" alt="" />
        <span>Python You</span>
      </button>

      <nav class="nav-links" :aria-label="t('siteNavAria')">
        <button type="button" class="nav-link" @click="emit('enter-docs')">{{ t('navDocs') }}</button>
        <button type="button" class="nav-link" @click="openDownloadPage">{{ t('navDownload') }}</button>
        <a class="nav-link" href="./web/">{{ t('navWeb') }}</a>
        <a class="nav-link" :href="REPO" target="_blank" rel="noreferrer">GitHub</a>
        <LangSwitch class="nav-lang" />
        <m3e-icon-button size="small" variant="standard"
          :title="dark ? t('toggleToLight') : t('toggleToDark')" @click="emit('toggle-theme')">
          <span class="material-symbols-rounded">{{ dark ? 'light_mode' : 'dark_mode' }}</span>
        </m3e-icon-button>
      </nav>
    </header>

    <main class="landing-main">
      <section class="hero">
        <div class="hero-copy">
          <h1 class="hero-title">Python You</h1>
          <p class="hero-subtitle">{{ t('heroSubtitle') }}</p>
          <p class="hero-desc">{{ t('heroDesc') }}</p>

          <div class="hero-actions">
            <m3e-button variant="filled" @click="emit('enter-docs')">
              <span slot="icon" class="material-symbols-rounded">menu_book</span>
              {{ t('heroStartReading') }}
            </m3e-button>
            <m3e-button variant="tonal" @click="openWeb">
              <span slot="icon" class="material-symbols-rounded">open_in_new</span>
              {{ t('openWeb') }}
            </m3e-button>
            <m3e-button variant="text" @click="openDownloadPage">
              <span slot="icon" class="material-symbols-rounded">download</span>
              {{ t('downloadDesktop') }}
            </m3e-button>
          </div>

          <p class="hero-meta">
            <span>v{{ version }}</span>
            <span>{{ t('platform') }}</span>
          </p>
        </div>

        <figure class="hero-visual">
          <img :src="asset('screenshoot1.png')" :alt="t('heroAlt')" />
        </figure>
      </section>

      <section class="features" :aria-label="t('featuresAria')">
        <m3e-card v-for="item in highlights" :key="item.title" variant="filled" class="feature-card">
          <div class="feature-body">
            <div class="feature-head">
              <span class="material-symbols-rounded">{{ item.icon }}</span>
              <h2>{{ item.title }}</h2>
            </div>
            <p>{{ item.text }}</p>
          </div>
        </m3e-card>
      </section>

      <section class="gallery" :aria-label="t('galleryAria')">
        <figure class="shot">
          <div class="shot-frame">
            <img :src="asset('screenshoot2.png')" :alt="t('shotQuizAlt')" />
          </div>
          <figcaption>{{ t('shotQuizCaption') }}</figcaption>
        </figure>
        <figure class="shot">
          <div class="shot-frame">
            <img :src="asset('screenshoot3.png')" :alt="t('shotPluginsAlt')" />
          </div>
          <figcaption>{{ t('shotPluginsCaption') }}</figcaption>
        </figure>
      </section>

      <section class="closing">
        <h2>{{ t('closingTitle') }}</h2>
        <p>{{ t('closingText') }}</p>
        <div class="closing-actions">
          <m3e-button variant="filled" @click="openWeb">{{ t('openWeb') }}</m3e-button>
          <a class="closing-link" href="#/home">{{ t('heroStartReading') }}</a>
          <a class="closing-link" :href="REPO" target="_blank" rel="noreferrer">{{ t('closingRepoLink') }}</a>
        </div>
      </section>
    </main>

    <footer class="landing-foot">
      <span>Python You v{{ version }}</span>
      <a :href="`${REPO}/blob/main/LICENSE`" target="_blank" rel="noreferrer">{{ t('license') }}</a>
    </footer>
  </div>
</template>

<style scoped>
/* 语言：M3 Expressive —— 用色调层次（surface container 阶梯）和不同半径区分区块，
   不用描边和分割线；颜色全部走项目主题 token，明暗两套自动适配。 */
.landing {
  height: 100%;
  overflow-y: auto;
  background-color: var(--bg-color);
  color: var(--text-color);
}

.landing-nav {
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 10px 24px;
  background-color: color-mix(in srgb, var(--bg-color) 86%, transparent);
  backdrop-filter: blur(10px);
}

.nav-brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 6px 10px 6px 6px;
  border: none;
  border-radius: 9999px;
  background: none;
  color: var(--text-color);
  font-family: var(--font-headings);
  font-size: 0.9375rem;
  font-weight: 700;
  cursor: pointer;
  transition: background-color 180ms ease;
}

.nav-brand:hover {
  background-color: var(--surface-container-high);
}

.nav-logo {
  width: 24px;
  height: 24px;
  border-radius: 7px;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-left: auto;
}

.nav-link {
  padding: 7px 14px;
  border: none;
  border-radius: 9999px;
  background: none;
  color: var(--text-secondary);
  font: inherit;
  font-size: 0.8125rem;
  text-decoration: none;
  cursor: pointer;
  transition: background-color 180ms ease, color 180ms ease;
}

.nav-link:hover {
  background-color: var(--surface-container-high);
  color: var(--text-color);
}

.landing-main {
  max-width: 1120px;
  margin: 0 auto;
  padding: 44px 24px 24px;
}

.hero {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);
  align-items: center;
  gap: 48px;
}

.hero-title {
  margin: 0;
  font-family: var(--font-headings);
  font-size: clamp(2.5rem, 6vw, 3.75rem);
  font-weight: 700;
  letter-spacing: -0.035em;
  line-height: 1.02;
  color: var(--text-color);
}

.hero-subtitle {
  margin: 16px 0 0;
  font-size: clamp(1.0625rem, 2.4vw, 1.375rem);
  font-weight: 600;
  letter-spacing: -0.01em;
  color: var(--primary);
}

.hero-desc {
  margin: 16px 0 0;
  max-width: 34em;
  font-size: 0.9375rem;
  line-height: 1.75;
  color: var(--text-secondary);
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-top: 26px;
}

.hero-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px;
  margin: 18px 0 0;
  font-size: 0.75rem;
  color: var(--text-secondary);
}

/* 主视觉：外层容器用高一级的 surface，圆角 28；图片半径 = 28 - 12 内边距 */
.hero-visual {
  margin: 0;
  padding: 12px;
  border-radius: 28px;
  background-color: var(--surface-container-high);
}

.hero-visual img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 16px;
}

.features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 12px;
  margin-top: 48px;
}

.feature-card {
  --m3e-card-shape: 20px;
  --m3e-filled-card-container-color: var(--surface-container);
  --m3e-filled-card-hover-state-layer-opacity: 0.06;
  padding: 0;
  transition: transform 200ms ease;
}

.feature-card:hover {
  transform: translateY(-2px);
}

.feature-body {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 18px;
}

.feature-head {
  display: flex;
  align-items: center;
  gap: 10px;
}

/* 图标做成色调圆片：四张卡片轮换主/次/三级容器，靠色块建立层次而不是描边 */
.feature-head .material-symbols-rounded {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border-radius: 9999px;
  background-color: var(--primary-container);
  color: var(--on-primary-container);
  font-size: 1.125rem;
}

.feature-card:nth-of-type(2) .feature-head .material-symbols-rounded {
  background-color: var(--secondary-container);
  color: var(--on-secondary-container);
}

.feature-card:nth-of-type(3) .feature-head .material-symbols-rounded {
  background-color: var(--tertiary-container);
  color: var(--on-tertiary-container);
}

.feature-card:nth-of-type(4) .feature-head .material-symbols-rounded {
  background-color: var(--surface-container-high);
  color: var(--on-surface-variant);
}

.feature-head h2 {
  margin: 0;
  font-size: 0.875rem;
  font-weight: 700;
}

.feature-body p {
  margin: 0;
  font-size: 0.8125rem;
  line-height: 1.6;
  color: var(--text-secondary);
}

.gallery {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  margin-top: 48px;
}

.shot {
  margin: 0;
}

.shot-frame {
  padding: 8px;
  border-radius: 24px;
  background-color: var(--surface-container-low);
}

.shot-frame img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 16px;
}

.shot figcaption {
  margin-top: 10px;
  font-size: 0.75rem;
  color: var(--text-secondary);
  text-align: center;
}

/* 收尾区：一次高强调的色调块，不用描边也能和正文分开 */
.closing {
  margin-top: 56px;
  padding: 36px 32px;
  border-radius: 32px;
  background-color: var(--primary-container);
  color: var(--on-primary-container);
  text-align: center;
}

.closing h2 {
  margin: 0;
  font-family: var(--font-headings);
  font-size: 1.5rem;
  font-weight: 700;
  letter-spacing: -0.02em;
}

.closing p {
  margin: 10px auto 0;
  max-width: 46em;
  font-size: 0.875rem;
  line-height: 1.7;
  opacity: 0.86;
}

.closing-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 14px;
  margin-top: 22px;
}

.closing-link {
  font-size: 0.8125rem;
  color: inherit;
  text-decoration: underline;
  text-underline-offset: 2px;
  opacity: 0.86;
}

.closing-link:hover {
  opacity: 1;
}

.landing-foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
  max-width: 1120px;
  margin: 0 auto;
  padding: 28px 24px 36px;
  font-size: 0.75rem;
  color: var(--text-secondary);
}

.landing-foot a {
  margin-left: auto;
  color: var(--text-secondary);
}

@media (max-width: 900px) {
  .landing-nav {
    padding: 8px 12px;
  }

  .nav-link {
    padding: 7px 10px;
  }

  .landing-main {
    padding: 28px 16px 16px;
  }

  .hero {
    grid-template-columns: minmax(0, 1fr);
    gap: 26px;
  }

  .hero-visual {
    order: 2;
    border-radius: 24px;
    padding: 10px;
  }

  .hero-visual img {
    border-radius: 14px;
  }

  .features,
  .gallery {
    margin-top: 32px;
  }

  .gallery {
    grid-template-columns: minmax(0, 1fr);
  }

  .closing {
    margin-top: 36px;
    padding: 26px 18px;
    border-radius: 24px;
  }
}

/* 手机宽度放不下三个文字入口：只留品牌与主题切换，导航入口由 hero / 收尾区的按钮承担 */
@media (max-width: 599.98px) {
  .nav-brand {
    font-size: 0.875rem;
  }

  .nav-links .nav-link {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .nav-brand,
  .nav-link,
  .feature-card {
    transition: none;
  }

  .feature-card:hover {
    transform: none;
  }
}
</style>
