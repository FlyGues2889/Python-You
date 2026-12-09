<script setup lang="ts">
import { useLocale } from './i18n';

const { locale, setLocale, t } = useLocale();
</script>

<template>
  <div class="lang-switch" role="group" :aria-label="t('switchLanguage')">
    <button type="button" class="lang-option" :class="{ 'is-active': locale === 'zh' }"
      :aria-pressed="locale === 'zh'" @click="setLocale('zh')">中文</button>
    <button type="button" class="lang-option" :class="{ 'is-active': locale === 'en' }"
      :aria-pressed="locale === 'en'" @click="setLocale('en')">English</button>
  </div>
</template>

<style scoped>
.lang-switch {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 2px;
  border-radius: 9999px;
  background-color: var(--surface-container);
}

.lang-option {
  padding: 4px 9px;
  border: none;
  border-radius: 9999px;
  background: none;
  color: var(--text-secondary);
  font: inherit;
  font-size: 0.75rem;
  line-height: 1.4;
  cursor: pointer;
  transition: background-color 180ms ease, color 180ms ease;
}

.lang-option:hover {
  background-color: var(--surface-container-high);
  color: var(--text-color);
}

.lang-option.is-active {
  background-color: var(--primary-container);
  color: var(--on-primary-container);
  font-weight: 600;
}

@media (prefers-reduced-motion: reduce) {
  .lang-option {
    transition: none;
  }
}
</style>
