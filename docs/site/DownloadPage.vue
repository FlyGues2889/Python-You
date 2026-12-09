<script setup lang="ts">
import { computed } from 'vue';
import LangSwitch from './LangSwitch.vue';
import { getContent, RELEASES, REPO } from './content';
import { t, useLocale } from './i18n';

defineProps<{
  dark: boolean;
  version: string;
}>();

const emit = defineEmits<{
  (event: 'toggle-theme'): void;
}>();

const { locale } = useLocale();
// 底部提示里的「下载与安装」直接复用文档页标题，避免两处各写一份译名
const installPageTitle = computed(
  () => getContent(locale.value).PAGES.find((entry) => entry.id === 'download')?.title ?? '',
);

const ICON_URL = `${import.meta.env.BASE_URL}appIcon.ico`;

const openReleases = () => {
  window.open(RELEASES, '_blank', 'noreferrer');
};

const openWeb = () => {
  location.href = './web/';
};
</script>

<template>
  <div class="download-page">
    <header class="download-nav">
      <a class="nav-brand" href="#/landing">
        <img class="nav-logo" :src="ICON_URL" alt="" />
        <span>Python You</span>
      </a>
      <nav class="nav-links" :aria-label="t('siteNavAria')">
        <a class="nav-link" href="#/home">{{ t('navDocs') }}</a>
        <a class="nav-link" :href="REPO" target="_blank" rel="noreferrer">GitHub</a>
        <LangSwitch class="nav-lang" />
        <m3e-icon-button size="small" variant="standard"
          :title="dark ? t('toggleToLight') : t('toggleToDark')" @click="emit('toggle-theme')">
          <span class="material-symbols-rounded">{{ dark ? 'light_mode' : 'dark_mode' }}</span>
        </m3e-icon-button>
      </nav>
    </header>

    <main class="download-main">
      <h1 class="download-title">{{ t('downloadTitle') }}</h1>
      <p class="download-lede">{{ t('downloadLede') }}</p>

      <div class="download-actions">
        <m3e-button variant="filled" @click="openReleases">
          <span slot="icon" class="material-symbols-rounded">download</span>
          {{ t('downloadGoGithub') }}
        </m3e-button>
        <m3e-button variant="tonal" @click="openWeb">
          <span slot="icon" class="material-symbols-rounded">open_in_new</span>
          {{ t('downloadUseWeb') }}
        </m3e-button>
      </div>

      <p class="download-meta">
        <span>v{{ version }}</span>
        <span>{{ t('platform') }}</span>
      </p>

      <section class="info-card signing">
        <div class="info-head">
          <span class="material-symbols-rounded">verified_user</span>
          <h2>{{ t('signingTitle') }}</h2>
        </div>
        <p>{{ t('signingText') }}</p>
      </section>

      <section class="info-card">
        <div class="info-head">
          <span class="material-symbols-rounded">alt_route</span>
          <h2>{{ t('otherWaysTitle') }}</h2>
        </div>
        <ul class="info-list">
          <li>
            <a href="./web/">{{ t('webEntryLabel') }}</a>
            <span>{{ t('webEntryText') }}</span>
          </li>
          <li>
            <a :href="REPO" target="_blank" rel="noreferrer">{{ t('sourceEntryLabel') }}</a>
            <span>{{ t('sourceEntryText') }}</span>
          </li>
        </ul>
      </section>

      <p class="download-note">
        {{ t('downloadNotePrefix') }} <a href="#/download">{{ installPageTitle }}</a>{{ t('downloadNoteSuffix') }}
      </p>
    </main>

    <footer class="download-foot">
      <span>Python You v{{ version }}</span>
      <a :href="`${REPO}/blob/main/LICENSE`" target="_blank" rel="noreferrer">{{ t('license') }}</a>
    </footer>
  </div>
</template>

<style scoped>
.download-page {
  height: 100%;
  overflow-y: auto;
  background-color: var(--bg-color);
  color: var(--text-color);
}

.download-nav {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 12px 24px;
  background-color: color-mix(in srgb, var(--bg-color) 86%, transparent);
  backdrop-filter: blur(10px);
}

.nav-brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 6px 10px 6px 6px;
  border-radius: 9999px;
  color: var(--text-color);
  font-family: var(--font-headings);
  font-size: 0.9375rem;
  font-weight: 700;
  text-decoration: none;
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
  border-radius: 9999px;
  color: var(--text-secondary);
  font-size: 0.8125rem;
  text-decoration: none;
}

.nav-link:hover {
  background-color: var(--surface-container-high);
  color: var(--text-color);
}

.download-main {
  max-width: 680px;
  margin: 0 auto;
  padding: 48px 24px 24px;
}

.download-title {
  margin: 0;
  font-family: var(--font-headings);
  font-size: clamp(2rem, 5vw, 2.75rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1.1;
}

.download-lede {
  margin: 16px 0 0;
  font-size: 0.9375rem;
  line-height: 1.75;
  color: var(--text-secondary);
}

.download-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-top: 26px;
}

.download-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin: 16px 0 0;
  font-size: 0.75rem;
  color: var(--text-secondary);
}

.info-card {
  margin-top: 16px;
  padding: 20px;
  border-radius: 24px;
  background-color: var(--surface-container);
}

.signing {
  margin-top: 36px;
  background-color: var(--primary-container);
  color: var(--on-primary-container);
}

.info-head {
  display: flex;
  align-items: center;
  gap: 10px;
}

.info-head .material-symbols-rounded {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border-radius: 9999px;
  background-color: var(--surface-container-high);
  color: var(--on-surface-variant);
  font-size: 1.125rem;
}

.signing .info-head .material-symbols-rounded {
  background-color: color-mix(in srgb, var(--on-primary-container) 14%, transparent);
  color: var(--on-primary-container);
}

.info-head h2 {
  margin: 0;
  font-size: 0.9375rem;
  font-weight: 700;
}

.info-card p {
  margin: 10px 0 0;
  font-size: 0.875rem;
  line-height: 1.7;
}

.signing p {
  opacity: 0.92;
}

.info-list {
  margin: 12px 0 0;
  padding: 0;
  list-style: none;
}

.info-list li {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 10px;
  padding: 8px 0;
  font-size: 0.875rem;
  line-height: 1.6;
  color: var(--text-secondary);
}

.info-list a {
  color: var(--primary);
  text-decoration: underline;
  text-underline-offset: 2px;
}

.download-note {
  margin: 24px 0 0;
  font-size: 0.8125rem;
  color: var(--text-secondary);
}

.download-note a {
  color: var(--primary);
}

.download-foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
  max-width: 680px;
  margin: 0 auto;
  padding: 24px 24px 36px;
  font-size: 0.75rem;
  color: var(--text-secondary);
}

.download-foot a {
  margin-left: auto;
  color: var(--text-secondary);
}

@media (max-width: 900px) {
  .download-nav {
    padding: 8px 12px;
  }

  .nav-link {
    padding: 7px 10px;
  }

  .download-main {
    padding: 32px 16px 16px;
  }

  .info-card {
    border-radius: 20px;
    padding: 18px;
  }

  .signing {
    margin-top: 28px;
  }
}
</style>
