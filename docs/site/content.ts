// 文档站内容入口：类型、仓库地址与按语言取内容。正文按语言拆在 content.zh.ts / content.en.ts，
// 两份的页面、段落与表格结构一一对应。
import * as en from './content.en';
import * as zh from './content.zh';
import type { SiteLocale } from './i18n';

export { REPO, RELEASES } from './repo';

export interface DocGroup {
  id: string;
  label: string;
}

export interface DocPage {
  id: string;
  group: string;
  title: string;
  icon: string;
  summary: string;
  body: string;
}

export interface SeriesEntry {
  name: string;
  stages: number;
  topics: number;
  desc: string;
}

export interface Highlight {
  icon: string;
  title: string;
  text: string;
}

export interface SiteContent {
  GROUPS: DocGroup[];
  SERIES: SeriesEntry[];
  HIGHLIGHTS: Highlight[];
  PAGES: DocPage[];
}

const SOURCES: Record<SiteLocale, SiteContent> = {
  zh: { GROUPS: zh.GROUPS, SERIES: zh.SERIES, HIGHLIGHTS: zh.HIGHLIGHTS, PAGES: zh.PAGES },
  en: { GROUPS: en.GROUPS, SERIES: en.SERIES, HIGHLIGHTS: en.HIGHLIGHTS, PAGES: en.PAGES },
};

export function getContent(locale: SiteLocale): SiteContent {
  return SOURCES[locale] ?? SOURCES.zh;
}
