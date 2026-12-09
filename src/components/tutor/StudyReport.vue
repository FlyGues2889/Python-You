<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { buildReportModel, type ReportModel } from './studyStats';
import { exportReportHtml, exportReportPng } from './reportSvg';
import { useI18n } from '../../utils/i18n';

const emit = defineEmits<{
  (e: 'back'): void;
}>();

const { t, tf } = useI18n();

// 报告是快照：进入时算一次，导出与屏幕显示用的是同一份数据
const model = computed<ReportModel>(() => buildReportModel());

const seriesRows = computed(() => model.value.series
  .filter(item => item.total > 0 || item.quizTotal > 0)
  .map(item => ({
    ...item,
    meta: item.quizTotal > 0
      ? `${tf('reportSeriesLine', { done: item.done, total: item.total, percent: item.percent })} · ${tf('reportSeriesQuiz', { passed: item.quizPassed, total: item.quizTotal })}`
      : tf('reportSeriesLine', { done: item.done, total: item.total, percent: item.percent }),
  })));

const typeLabel = (type: string) => {
  switch (type) {
    case 'choice': return t('questionTypeChoice');
    case 'multi': return t('questionTypeMulti');
    case 'blank': return t('questionTypeBlank');
    case 'order': return t('questionTypeOrder');
    default: return t('questionTypeCode');
  }
};

const durationLabel = (seconds: number) => {
  const minutes = Math.round(seconds / 60);
  if (minutes < 60) return tf('reportDurationMinutes', { minutes });
  return tf('reportDurationHours', { hours: Math.floor(minutes / 60), minutes: minutes % 60 });
};

const dateLabel = (ts: number) => {
  const date = new Date(ts);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
};

// 打印样式只在报告在场时生效，否则在别的页面按 Ctrl+P 会把整页藏成空白
onMounted(() => document.body.classList.add('is-printing-report'));
onBeforeUnmount(() => document.body.classList.remove('is-printing-report'));

const maxTypeCount = computed(() => Math.max(...model.value.wrong.byType.map(row => row.count), 1));

const exportFailed = ref(false);

const onExportPng = async () => {
  exportFailed.value = false;
  try {
    await exportReportPng(model.value);
  } catch {
    // 极少数环境（canvas 被禁用 / SVG 图片解码失败）拿不到 PNG，退回静态页更稳妥
    exportFailed.value = true;
  }
};

const onExportHtml = () => {
  exportFailed.value = false;
  exportReportHtml(model.value);
};

// 打印走系统对话框（另存为 PDF）；极端环境没有 print 实现时退回静态页导出
const onPrint = () => {
  if (typeof window.print === 'function') window.print();
  else exportReportHtml(model.value);
};
</script>

<template>
  <div class="report-view">
    <div class="report-toolbar">
      <m3e-button variant="text" size="small" @click="emit('back')">
        <span slot="icon" class="material-symbols-rounded">arrow_back</span>
        {{ t('reportBack') }}
      </m3e-button>
      <span class="toolbar-spacer"></span>
      <m3e-button variant="outlined" size="small" @click="onExportHtml">
        <span slot="icon" class="material-symbols-rounded">html</span>
        {{ t('reportExportHtml') }}
      </m3e-button>
      <m3e-button variant="outlined" size="small" @click="onExportPng">
        <span slot="icon" class="material-symbols-rounded">image</span>
        {{ t('reportExportPng') }}
      </m3e-button>
      <m3e-button variant="filled" size="small" @click="onPrint">
        <span slot="icon" class="material-symbols-rounded">print</span>
        {{ t('reportPrint') }}
      </m3e-button>
    </div>

    <p v-if="exportFailed" class="export-error">{{ t('reportExportFailed') }}</p>

    <section class="report-sheet">
      <header class="sheet-head">
        <div class="brand">PY</div>
        <div class="head-text">
          <h2 class="sheet-title">{{ t('reportTitle') }}</h2>
          <p class="sheet-meta">{{ tf('reportGeneratedAt', { date: dateLabel(model.generatedAt) }) }}</p>
        </div>
        <span class="sheet-brand">{{ t('reportBrand') }}</span>
      </header>

      <div class="kpi-grid">
        <div class="kpi">
          <span class="kpi-label">{{ t('reportKpiCompletion') }}</span>
          <span class="kpi-value">{{ model.overall.percent }}%</span>
          <span class="kpi-hint">{{ tf('reportKpiTopics', { done: model.overall.done, total: model.overall.total }) }}</span>
        </div>
        <div class="kpi">
          <span class="kpi-label">{{ t('reportKpiQuiz') }}</span>
          <span class="kpi-value">{{ model.overall.quizPercent }}%</span>
          <span class="kpi-hint">
            {{ model.overall.quizTotal === 0 ? t('learnSeriesQuizNone')
              : tf('reportKpiQuizHint', { done: model.overall.quizPassed, total: model.overall.quizTotal }) }}
          </span>
        </div>
        <div class="kpi">
          <span class="kpi-label">{{ t('reportKpiWrong') }}</span>
          <span class="kpi-value">{{ model.wrong.pending }}</span>
          <span class="kpi-hint">{{ tf('reportKpiWrongHint', { due: model.wrong.due, mastered: model.wrong.mastered }) }}</span>
        </div>
        <div class="kpi">
          <span class="kpi-label">{{ t('reportKpiStreak') }}</span>
          <span class="kpi-value">{{ tf('reportDays', { days: model.study.streak }) }}</span>
          <span class="kpi-hint">{{ durationLabel(model.study.totalSeconds) }}</span>
        </div>
      </div>

      <section class="sheet-section">
        <h3 class="section-title">{{ t('reportSectionSeries') }}</h3>
        <div v-for="row in seriesRows" :key="row.id" class="series-row">
          <div class="series-line">
            <span class="series-name">{{ row.title }}</span>
            <span class="series-meta">{{ row.meta }}</span>
          </div>
          <m3e-linear-progress-indicator class="series-bar" :value="row.percent" aria-hidden="true">
          </m3e-linear-progress-indicator>
        </div>
        <p v-if="seriesRows.length === 0" class="section-empty">{{ t('reportNoSeries') }}</p>
      </section>

      <section class="sheet-section">
        <h3 class="section-title">{{ t('reportSectionWrong') }}</h3>
        <div class="wrong-columns">
          <div class="wrong-col">
            <div class="col-title">{{ t('reportWrongByType') }}</div>
            <div v-for="row in model.wrong.byType" :key="row.type" class="type-row">
              <span class="type-name">{{ typeLabel(row.type) }}</span>
              <span class="type-track">
                <span class="type-fill" :style="{ width: (row.count / maxTypeCount) * 100 + '%' }"></span>
              </span>
              <span class="type-count">{{ row.count }}</span>
            </div>
            <p v-if="model.wrong.byType.length === 0" class="section-empty">{{ t('reportNoWrong') }}</p>
          </div>
          <div class="wrong-col">
            <div class="col-title">{{ t('reportWrongBySeries') }}</div>
            <div v-for="row in model.wrong.bySeries" :key="row.title" class="serie-wrong-row">
              <span class="type-name">{{ row.title }}</span>
              <span class="type-count">{{ row.count }}</span>
            </div>
            <p v-if="model.wrong.bySeries.length === 0" class="section-empty">{{ t('reportNoWrong') }}</p>
          </div>
        </div>
      </section>

      <footer class="sheet-foot">
        {{ tf('reportFooter', { days: model.study.activeDays, time: durationLabel(model.study.totalSeconds) }) }}
      </footer>
    </section>
  </div>
</template>

<style scoped>
.report-view {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 1040px;
  margin: 0 auto;
}

.report-toolbar {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.toolbar-spacer {
  flex: 1;
}

.export-error {
  margin: 0;
  font-size: 0.75rem;
  color: var(--error, #ba1a1a);
}

.report-sheet {
  padding: 28px 32px;
  border-radius: 1.25rem;
  background-color: #f6f8fb;
  color: #0f172a;
}

.sheet-head {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 20px;
}

.brand {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background-color: #e7ecfd;
  color: #3b5bdb;
  font-size: 1rem;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
}

.head-text {
  flex: 1;
  min-width: 0;
}

.sheet-title {
  margin: 0;
  font-size: 1.375rem;
  font-weight: 800;
}

.sheet-meta {
  margin: 2px 0 0;
  font-size: 0.75rem;
  color: #64748b;
}

.sheet-brand {
  font-size: 0.75rem;
  color: #64748b;
}

.kpi-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
  margin-bottom: 24px;
}

.kpi {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 12px 14px;
  border: 1px solid #e2e8f0;
  border-radius: 1rem;
  background-color: #ffffff;
}

.kpi-label {
  font-size: 0.6875rem;
  font-weight: 600;
  color: #64748b;
}

.kpi-value {
  font-size: 1.5rem;
  font-weight: 800;
  line-height: 1.2;
}

.kpi-hint {
  font-size: 0.6875rem;
  color: #64748b;
}

.sheet-section {
  margin-bottom: 24px;
}

.section-title {
  margin: 0 0 12px;
  font-size: 0.875rem;
  font-weight: 700;
}

.series-row {
  margin-bottom: 10px;
}

.series-line {
  display: flex;
  align-items: baseline;
  gap: 8px;
}

.series-name {
  font-size: 0.8125rem;
  font-weight: 600;
}

.series-meta {
  margin-left: auto;
  font-size: 0.75rem;
  color: #64748b;
}

.series-bar {
  margin-top: 4px;
}

.wrong-columns {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 24px;
}

.col-title {
  margin-bottom: 8px;
  font-size: 0.75rem;
  font-weight: 600;
  color: #64748b;
}

.type-row,
.serie-wrong-row {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 3px 0;
  font-size: 0.8125rem;
}

.type-name {
  width: 6.5rem;
  flex-shrink: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.type-track {
  flex: 1;
  height: 8px;
  border-radius: 4px;
  background-color: #eef2f7;
  overflow: hidden;
}

.type-fill {
  display: block;
  height: 100%;
  border-radius: 4px;
  background-color: #c2410c;
}

.type-count {
  margin-left: auto;
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: #64748b;
}

.section-empty {
  margin: 0;
  font-size: 0.75rem;
  color: #94a3b8;
}

.sheet-foot {
  padding-top: 12px;
  border-top: 1px solid #e2e8f0;
  font-size: 0.6875rem;
  color: #64748b;
}

@media (max-width: 720px) {
  .kpi-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .wrong-columns {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>

<!-- 打印时只留报告纸张：屏幕上其它面板不进入 PDF -->
<style>
@page {
  size: A4;
  margin: 10mm;
}

@media print {

  body.is-printing-report * {
    visibility: hidden;
  }

  body.is-printing-report .report-sheet,
  body.is-printing-report .report-sheet * {
    visibility: visible;
  }

  body.is-printing-report .report-sheet {
    position: absolute;
    inset: 0;
    margin: 0;
    border-radius: 0;
  }
}
</style>
