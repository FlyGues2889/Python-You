<script setup lang="ts">
import { computed, ref } from 'vue';
import TutorialContent from './TutorialContent.vue';
import QuizTaskPanel from './QuizTaskPanel.vue';
import { getSeriesByTopicId, getTutorialSeries, type TutorialSeries, type TutorialTopic } from './tutorialData';
import { safeStorage } from '../../utils/storage';
import { useI18n } from '../../utils/i18n';

const props = defineProps<{
  topicId?: string;
  codeTheme?: string;
  collapsed?: boolean;
  /** 当前代码题：只有 tutorial_demo.py 在前台时由 App 传入，直接替换教程正文显示 */
  quizTask?: {
    topicId: string;
    topicTitle: string;
    questionId: string;
    questionNumber?: number;
    question: string;
    hint?: string;
    starterCode?: string;
    expectedOutput?: string;
    passed?: boolean;
  } | null;
}>();

const emit = defineEmits<{
  (e: 'collapse'): void;
  (e: 'return-to-quiz'): void;
  (e: 'check-answer'): void;
  (e: 'load-code-to-editor', payload: { code: string; topicId: string; topicTitle: string; isQuiz?: boolean; questionId?: string; expectedOutput?: string }): void;
  (e: 'open-quiz', topicId: string): void;
  (e: 'select-topic', topicId: string): void;
  (e: 'contextmenu-tutorial', event: MouseEvent): void;
}>();

const { t } = useI18n();
const COMPLETED_KEY = 'python_you_completed_topics';
const completedTopics = ref<Set<string>>(new Set());
const breadcrumbRef = ref<HTMLElement | null>(null);
const pickerMenuRef = ref<HTMLElement & { isOpen?: boolean; show?: (trigger: HTMLElement) => Promise<void>; hide?: () => void; hideAll?: (focus?: boolean) => void } | null>(null);

const loadCompleted = () => {
  try {
    const raw = safeStorage.getItem(COMPLETED_KEY);
    if (!raw) return;
    const arr = JSON.parse(raw);
    if (Array.isArray(arr)) completedTopics.value = new Set(arr);
  } catch {}
};

const toggleCompleted = (topicId: string) => {
  if (completedTopics.value.has(topicId)) completedTopics.value.delete(topicId);
  else completedTopics.value.add(topicId);
  safeStorage.setItem(COMPLETED_KEY, JSON.stringify(Array.from(completedTopics.value)));
};

loadCompleted();

const series = computed(() => (props.topicId ? getSeriesByTopicId(props.topicId) : undefined));

const findTopic = (): TutorialTopic | null => {
  if (!series.value || !props.topicId) return null;
  for (const stage of series.value.stages) {
    const direct = stage.topics?.find((topic) => topic.id === props.topicId);
    if (direct) return direct;
    for (const sub of stage.subcategories || []) {
      const found = sub.topics.find((topic) => topic.id === props.topicId);
      if (found) return found;
    }
  }
  return null;
};

const currentTopic = computed(findTopic);
const isCompleted = computed(() => !!props.topicId && completedTopics.value.has(props.topicId));

const topicsOf = (series: TutorialSeries): TutorialTopic[] => {
  const topics: TutorialTopic[] = [];
  for (const stage of series.stages) {
    stage.topics?.forEach((topic) => topics.push(topic));
    stage.subcategories?.forEach((sub) => sub.topics.forEach((topic) => topics.push(topic)));
  }
  return topics;
};
const allSeries = computed(() => getTutorialSeries().filter((series) => topicsOf(series).length > 0));

const openPicker = () => {
  const menu = pickerMenuRef.value;
  const trigger = breadcrumbRef.value;
  if (!menu || !trigger || !menu.show) return;
  if (menu.isOpen) {
    menu.hide?.();
    return;
  }
  window.setTimeout(() => { void menu.show?.(trigger); }, 0);
};

const pickTopic = (topicId: string) => {
  pickerMenuRef.value?.hideAll?.(true);
  emit('select-topic', topicId);
};
</script>

<template>
  <div class="tutorial-editor-pane" :class="{ 'is-collapsed': collapsed }">
    <div class="tutorial-editor-header">
      <button v-if="!quizTask" ref="breadcrumbRef" class="tutorial-breadcrumb" type="button" @click.stop="openPicker">
        <span class="material-symbols-rounded tutorial-breadcrumb-arrow">menu</span>
        <span class="tutorial-breadcrumb-series">{{ series?.title || t('tutorialEditorPaneEmptyTitle') }}</span>
        <template v-if="currentTopic">
          <span class="tutorial-breadcrumb-sep">/</span>
          <span class="tutorial-breadcrumb-topic">{{ currentTopic.title }}</span>
        </template>
      </button>
      <div v-else class="tutorial-task-heading">
        <span class="material-symbols-rounded tutorial-task-icon">fact_check</span>
        <span class="tutorial-breadcrumb-series">{{ t('quizTaskTitle') }}</span>
        <span class="tutorial-breadcrumb-sep">/</span>
        <span class="tutorial-breadcrumb-topic">{{ quizTask.topicTitle }}</span>
      </div>
      <m3e-icon-button class="tutorial-collapse-btn" size="extra-small" :title="t('collapseTutorialPane')"
        @click="emit('collapse')">
        <span class="material-symbols-rounded-fill">right_panel_close</span>
      </m3e-icon-button>
    </div>

    <m3e-menu ref="pickerMenuRef" id="tutorialPickerMenu" class="tutorial-picker-menu"
      position-x="after" position-y="below">
      <m3e-menu-item v-for="seriesItem in allSeries" :key="seriesItem.id">
        <span slot="icon" class="material-symbols-rounded">{{ seriesItem.icon || 'school' }}</span>
        <m3e-menu-trigger :for="`tutorial-picker-${seriesItem.id}`">{{ seriesItem.title }}</m3e-menu-trigger>
      </m3e-menu-item>
    </m3e-menu>

    <m3e-menu v-for="seriesItem in allSeries" :key="`sub-${seriesItem.id}`"
      :id="`tutorial-picker-${seriesItem.id}`" class="tutorial-picker-menu"
      position-x="after" position-y="below">
      <m3e-menu-item v-for="topic in topicsOf(seriesItem)" :key="topic.id" @click="pickTopic(topic.id)">
        <span>{{ topic.title }}</span>
      </m3e-menu-item>
    </m3e-menu>

    <QuizTaskPanel v-if="quizTask" :topic-id="quizTask.topicId" :topic-title="quizTask.topicTitle"
      :question-id="quizTask.questionId" :question-number="quizTask.questionNumber" :question="quizTask.question"
      :hint="quizTask.hint" :starter-code="quizTask.starterCode" :expected-output="quizTask.expectedOutput"
      :passed="quizTask.passed" @return-to-quiz="emit('return-to-quiz')"
      @check-answer="emit('check-answer')" />

    <TutorialContent
      v-else-if="currentTopic"
      :topic="currentTopic"
      :is-completed="isCompleted"
      :stages="series?.stages || []"
      :series-title="series?.title || ''"
      :code-theme="codeTheme"
      :search-target="null"
      :return-to-quiz-topic-id="''"
      :show-toc-drawer="false"
      embedded
      @select-topic="(topicId: string) => emit('select-topic', topicId)"
      @load-code-to-editor="(payload: any) => emit('load-code-to-editor', payload)"
      @toggle-completed="props.topicId && toggleCompleted(props.topicId)"
      @open-quiz="() => props.topicId && emit('open-quiz', props.topicId)"
      @return-to-quiz="() => {}"
      @contextmenu-tutorial="(event: MouseEvent) => emit('contextmenu-tutorial', event)"
      @back-to-home="() => {}"
    />

    <div v-else class="tutorial-editor-empty">
      <span class="material-symbols-rounded tutorial-editor-empty-icon">menu_book</span>
      <h3>{{ t('tutorialEditorPaneEmptyTitle') }}</h3>
      <p>{{ t('tutorialEditorPaneEmptyText') }}</p>
    </div>
  </div>
</template>

<style scoped>
.tutorial-editor-pane {
  height: 100%;
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-radius: 16px;
  background-color: var(--surface-color);
}

.tutorial-editor-header {
  flex: none;
  height: 36px;
  display: flex;
  align-items: center;
  padding: 0 8px;
  background-color: var(--bg-color);
  border-bottom: 2px solid color-mix(in srgb, var(--secondary) 10%, transparent);
  color: var(--text-color);
  user-select: none;
}

.tutorial-breadcrumb {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 4px 8px;
  border: 0;
  border-radius: 9999px;
  background: transparent;
  color: var(--text-color);
  font: inherit;
  font-size: 0.8125rem;
  text-align: left;
  cursor: pointer;
}

.tutorial-breadcrumb:hover {
  background-color: var(--surface-variant);
}

.tutorial-breadcrumb-series,
.tutorial-breadcrumb-topic {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.tutorial-breadcrumb-series {
  flex: 0 1 auto;
  color: var(--text-secondary);
}

.tutorial-breadcrumb-topic {
  flex: 1 1 auto;
  font-weight: 600;
}

.tutorial-breadcrumb-sep {
  flex: none;
  color: var(--text-tertiary);
}

.tutorial-breadcrumb-arrow {
  flex: none;
  font-size: 18px;
  color: var(--text-tertiary);
}

.tutorial-picker-menu {
  --m3e-menu-container-min-width: 200px;
  --m3e-menu-container-max-height: 360px;
}

.tutorial-collapse-btn {
  flex: none;
  margin-left: 2px;
}

.tutorial-task-heading {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 4px 8px;
  font-size: 0.8125rem;
}

.tutorial-task-icon {
  flex: none;
  font-size: 16px;
  color: var(--primary);
}

.tutorial-editor-pane.is-collapsed :deep(.tutorial-back-to-top) {
  display: none;
}

.tutorial-editor-pane :deep(.tutorial-content-view) {
  flex: 1;
  min-width: 0;
  min-height: 0;
  margin: 0;
  --m3e-content-pane-container-padding: 20px;
  --m3e-content-pane-container-shape: 0;
}

.tutorial-editor-empty {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 24px;
  text-align: center;
  color: var(--text-tertiary);
}

.tutorial-editor-empty-icon {
  font-size: 40px;
  color: var(--secondary);
}

.tutorial-editor-empty h3 {
  margin: 0;
  font-size: 1rem;
  font-weight: 600;
  color: var(--text-color);
}

.tutorial-editor-empty p {
  margin: 0;
  max-width: 28rem;
  font-size: 0.8125rem;
  line-height: 1.6;
}
</style>
