<script setup lang="ts">
import { computed } from 'vue';
import TutorialFormattedText from './TutorialFormattedText.vue';
import { getTopicQuiz } from './quizData';
import { useI18n } from '../../utils/i18n';
import {
  getWrongRecord,
  loadWrongRecords,
  sortWrongRecordsForReview,
  wrongBookRevision,
} from '../../utils/wrongBook';

const props = defineProps<{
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

const DAY_MS = 86_400_000;

// 复习面板：当前题在错题本里的状态 + 本主题待复习队列（只展示，作答仍在编辑器里完成）
const review = computed(() => {
  void wrongBookRevision.value;
  const now = Date.now();
  const record = getWrongRecord(props.topicId, props.questionId);
  const quiz = getTopicQuiz(props.topicId);
  const numberOf = (questionId: string) => {
    const index = quiz ? quiz.questions.findIndex(q => q.id === questionId) : -1;
    return index >= 0 ? index + 1 : null;
  };
  const rows = sortWrongRecordsForReview(loadWrongRecords(), now)
    .filter(item => item.topicId === props.topicId && !item.masteredAt)
    .map(item => {
      const number = numberOf(item.questionId);
      const due = item.dueAt <= now;
      const days = Math.max(Math.ceil((item.dueAt - now) / DAY_MS), 1);
      return {
        key: `${item.topicId}#${item.questionId}`,
        label: number === null ? '题目' : `第 ${number} 题`,
        current: item.questionId === props.questionId,
        due,
        meta: `错 ${item.wrongCount} 次 · ${due ? '今天到期' : `${days} 天后复习`}`,
      };
    });
  const current = record && !record.masteredAt
    ? {
      wrongCount: record.wrongCount,
      due: record.dueAt <= now,
      meta: record.dueAt <= now
        ? '今天到期'
        : `${Math.max(Math.ceil((record.dueAt - now) / DAY_MS), 1)} 天后复习`,
    }
    : null;
  return { current, rows, dueCount: rows.filter(row => row.due).length };
});
</script>

<template>
  <section class="quiz-task-pane" :class="{ 'is-passed': passed }">
    <div class="task-scroll">
      <div class="task-heading">
        <span class="task-number">{{ questionNumber ? tf('questionIndexText', { n: questionNumber }) :
          t('quizTaskTitle') }}</span>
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

      <!-- 错题复习：当前题的错题状态 + 本主题待复习队列（改完代码点「检查答案」即重新作答） -->
      <div v-if="review.rows.length > 0" class="task-review">
        <div class="task-block-title">
          <span class="material-symbols-rounded">history_edu</span>
          错题复习
          <span v-if="review.dueCount > 0" class="review-chip">{{ review.dueCount }} 道今天到期</span>
        </div>
        <p v-if="review.current" class="review-text">
          这道题已错 {{ review.current.wrongCount }} 次 · {{ review.current.meta }}
        </p>
        <ul class="review-list">
          <li v-for="row in review.rows" :key="row.key" class="review-item"
            :class="{ 'is-current': row.current, 'is-due': row.due }">
            <span class="review-item-label">{{ row.label }}</span>
            <span class="review-item-meta">{{ row.meta }}</span>
          </li>
        </ul>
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

/* 错题复习面板：与题干同宽，到期项用底色区分 */
.task-review {
  margin-top: 16px;
  padding: 10px 12px 8px;
  border: 1px solid color-mix(in srgb, var(--secondary) 14%, transparent);
  border-radius: 10px;
  background-color: var(--surface-container);
}

.review-chip {
  margin-left: auto;
  padding: 1px 8px;
  border-radius: 9999px;
  background-color: color-mix(in srgb, var(--primary) 12%, transparent);
  color: var(--primary);
  font-size: 0.6875rem;
  font-weight: 700;
}

.review-text {
  margin: 4px 0 8px;
  font-size: 0.75rem;
  line-height: 1.6;
  color: var(--text-secondary);
}

.review-list {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.review-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 4px 6px;
  border-radius: 8px;
  font-size: 0.75rem;
  color: var(--text-secondary);
}

.review-item.is-due {
  background-color: color-mix(in srgb, var(--primary) 6%, transparent);
}

.review-item.is-current {
  color: var(--text-color);
  font-weight: 600;
}

.review-item-label {
  flex-shrink: 0;
}

.review-item-meta {
  margin-left: auto;
  color: var(--text-tertiary);
}
</style>
