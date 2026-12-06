<script setup lang="ts">
import TutorialFormattedText from './TutorialFormattedText.vue';
import { useI18n } from '../../utils/i18n';

defineProps<{
  topicId: string;
  topicTitle: string;
  questionId: string;
  questionNumber?: number;
  question: string;
  hint?: string;
  starterCode?: string;
  expectedOutput?: string;
  passed?: boolean;
}>();

const emit = defineEmits<{
  (e: 'return-to-quiz'): void;
  (e: 'check-answer'): void;
}>();

const { t, tf } = useI18n();
</script>

<template>
  <section class="quiz-task-pane" :class="{ 'is-passed': passed }">
    <div class="task-scroll">
      <div class="task-heading">
        <span class="task-number">{{ questionNumber ? tf('questionIndexText', { n: questionNumber }) :
          t('quizTaskTitle') }}</span>
        <span class="task-type">{{ t('questionTypeCode') }}</span>
        <span v-if="passed" class="task-status">
          <span class="material-symbols-rounded">check_circle</span>
          {{ t('codePassed') }}
        </span>
      </div>

      <p class="task-question">
        <TutorialFormattedText :text="question" />
      </p>

      <p v-if="hint" class="task-hint">
        <TutorialFormattedText :text="hint" />
      </p>

      <div v-if="starterCode" class="task-code-block">
        <div class="task-block-title">
          <span class="material-symbols-rounded">code</span>
          {{ t('quizTaskCode') }}
        </div>
        <pre class="task-code"><code>{{ starterCode }}</code></pre>
      </div>

      <div v-if="expectedOutput" class="task-expected-block">
        <div class="task-block-title">
          <span class="material-symbols-rounded">output</span>
          {{ t('quizTaskExpected') }}
        </div>
        <pre class="task-expected"><code>{{ expectedOutput }}</code></pre>
      </div>
    </div>

    <footer class="task-footer">
      <div class="task-actions">
        <m3e-button variant="text" size="small" @click="emit('return-to-quiz')">
          <span slot="icon" class="material-symbols-rounded">arrow_back</span>
          {{ t('returnToQuiz') }}
        </m3e-button>
        <span class="task-actions-spacer"></span>
        <m3e-button variant="filled" size="small" class="task-check" :class="{ 'is-passed': passed }"
          @click="emit('check-answer')">
          <span slot="icon" class="material-symbols-rounded">{{ passed ? 'check_circle' : 'task_alt' }}</span>
          {{ passed ? t('quizAnswerCorrectDesc') : t('checkAnswer') }}
        </m3e-button>
      </div>
    </footer>
  </section>
</template>

<style scoped>
.quiz-task-pane {
  flex: 1;
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  background-color: var(--surface-color);
}

.task-scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 16px 16px 8px;
}

.task-heading {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;
}

.task-number {
  font-size: 1.0625rem;
  font-weight: 700;
  color: var(--text-color);
}

.task-type {
  padding: 1px 8px;
  border-radius: 9999px;
  background-color: color-mix(in srgb, var(--primary) 12%, transparent);
  color: var(--primary);
  font-size: 0.6875rem;
  font-weight: 700;
}

.task-status {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  margin-left: auto;
  flex-shrink: 0;
  padding: 1px 8px;
  border-radius: 9999px;
  background-color: var(--accent-emerald-container, color-mix(in srgb, var(--accent-emerald-border) 18%, transparent));
  color: var(--accent-emerald-text);
  font-size: 0.6875rem;
  font-weight: 700;
}

.task-status .material-symbols-rounded {
  font-size: 0.875rem;
}

.task-question {
  margin: 0;
  font-size: 0.9375rem;
  line-height: 1.7;
  color: var(--text-color);
}

.task-hint {
  margin: 8px 0 0;
  font-size: 0.8125rem;
  line-height: 1.6;
  color: var(--text-secondary);
}

.task-code-block {
  margin-top: 14px;
}

.task-block-title {
  display: flex;
  align-items: center;
  gap: 5px;
  margin-bottom: 6px;
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--text-secondary);
}

.task-block-title .material-symbols-rounded {
  font-size: 16px;
  color: var(--text-tertiary);
}

.task-code {
  margin: 0;
  padding: 10px 12px;
  border: 1px solid color-mix(in srgb, var(--secondary) 12%, transparent);
  border-radius: 10px;
  background-color: var(--surface-container);
  color: var(--text-color);
  font-family: var(--font-mono);
  font-size: 0.8125rem;
  line-height: 1.6;
  overflow-x: auto;
  white-space: pre;
}

.task-footer {
  flex: none;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 10px 16px 12px;
  border-top: 1px solid color-mix(in srgb, var(--secondary) 10%, transparent);
  background-color: var(--surface-container);
}

.task-expected-block {
  min-height: 0;
  margin-top: 14px;
}

.task-expected {
  margin: 0;
  max-height: 24vh;
  overflow: auto;
  padding: 8px 10px;
  border-radius: 8px;
  background-color: var(--surface-color);
  color: var(--text-color);
  font-family: var(--font-mono);
  font-size: 0.75rem;
  line-height: 1.55;
  white-space: pre-wrap;
}

.task-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.task-actions-spacer {
  flex: 1;
}
</style>
