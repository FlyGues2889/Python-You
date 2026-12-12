<script setup lang="ts">
import { computed, ref, watch, nextTick, onMounted, onBeforeUnmount } from 'vue';
import EmptyState from '../selfComponents/emptyState.vue';
import {
  getTopicQuiz,
  getQuizQuestionResult,
  isQuizAllCorrect,
  isAnswerCorrect,
  loadQuizResults,
  saveQuizResults,
  setQuizQuestionResult,
  syncQuizCompletion,
  getQuizAnswers,
  setQuizAnswer,
  clearQuizAnswers,
  clearQuizQuestionResult,
  initialOrderFor,
  type QuizQuestion,
  type QuizInlineQuestion,
  type QuizMultiQuestion,
  type QuizBlankQuestion,
  type QuizOrderQuestion,
  type QuizCodeQuestion,
  type QuizAnswerValue
} from './quizData';
import { type TutorialStage, type TutorialTopic } from './tutorialData';
import { clearQuizCodeDrafts } from './quizDrafts';
import { clearTopicWrongRecords } from '../../utils/wrongBook';
import TutorialFormattedText from './TutorialFormattedText.vue';
import { useI18n } from '../../utils/i18n';
import { pushNotification } from '../../utils/notifications';
import { safeStorage } from '../../utils/storage';
import { paneScroller, whenPaneScroller } from '../../utils/contentPane';

const { t, tf } = useI18n();

const props = defineProps<{
  topicId: string;
  /** 当前系列的阶段（由 TutorialView 传入；题目与「下一节」都限定在本系列内） */
  stages?: TutorialStage[];
  seriesTitle?: string;
  /** 复习模式：只渲染这些题（按传入顺序），并隐藏跨主题导航；不传时行为与原先完全一致 */
  questionIds?: string[];
}>();

const emit = defineEmits<{
  (e: 'back'): void;
  (e: 'back-to-tutorial'): void;
  (e: 'back-to-home'): void;
  (e: 'load-code-to-editor', payload: { code: string; topicId: string; topicTitle: string; isQuiz: boolean; questionId: string; expectedOutput: string; question: string; hint?: string }): void;
  (e: 'results-changed'): void;
  (e: 'next-topic', topicId: string): void;
  /** 仅复习模式：这一轮的题全部判过之后发出一次 */
  (e: 'review-finished', payload: { total: number; passed: number }): void;
}>();

const seriesTopics = computed<TutorialTopic[]>(() => {
  const topics: TutorialTopic[] = [];
  for (const stage of props.stages || []) {
    stage.topics?.forEach(topic => topics.push(topic));
    stage.subcategories?.forEach(sub => sub.topics.forEach(topic => topics.push(topic)));
  }
  return topics;
});

const topic = computed<TutorialTopic | undefined>(() =>
  seriesTopics.value.find(t => t.id === props.topicId)
);

const quiz = computed(() => getTopicQuiz(props.topicId));

// 复习模式：questionIds 非空时只保留这些题，并按传入顺序排列
const reviewIds = computed<string[] | null>(() =>
  (props.questionIds && props.questionIds.length > 0 ? [...props.questionIds] : null)
);
const isReviewMode = computed(() => reviewIds.value !== null);

const pickQuestions = <T extends { id: string }>(list: T[]): T[] => {
  const ids = reviewIds.value;
  if (!ids) return list;
  const rank = new Map(ids.map((id, index) => [id, index]));
  return list
    .filter(item => rank.has(item.id))
    .sort((a, b) => (rank.get(a.id) ?? 0) - (rank.get(b.id) ?? 0));
};

// 在测验页内作答的题目（单选 / 多选 / 填空 / 排序）与代码题分开渲染
const inlineQuestions = computed(() => pickQuestions(
  (quiz.value?.questions.filter(q => q.type !== 'code') || []) as QuizInlineQuestion[]
));

const codeQuestions = computed(() => pickQuestions(
  (quiz.value?.questions.filter(q => q.type === 'code') || []) as QuizCodeQuestion[]
));

const answers = ref<Record<string, QuizAnswerValue>>({});
const submitted = ref(false);
const refreshTick = ref(0);

const syncSubmitted = () => {
  submitted.value = inlineQuestions.value.some(q => getQuizQuestionResult(props.topicId, q.id));
};

// 复习模式的入口快照：进题时的判定状态，用来区分「进来前就判过」和「这一轮真的判过」
const reviewBaseline = new Map<string, 'pass' | 'fail' | null>();
const reviewEmitted = ref(false);
const reviewTouched = ref(false);

const snapshotReviewBaseline = () => {
  reviewBaseline.clear();
  reviewEmitted.value = false;
  reviewTouched.value = false;
  if (!reviewIds.value) return;
  for (const q of [...inlineQuestions.value, ...codeQuestions.value]) {
    reviewBaseline.set(q.id, getQuizQuestionResult(props.topicId, q.id) ?? null);
  }
};

watch(
  () => props.topicId,
  () => {
    answers.value = getQuizAnswers(props.topicId);
    refreshTick.value++;
    syncSubmitted();
    syncQuizCompletion(props.topicId);
    snapshotReviewBaseline();
  },
  { immediate: true }
);

// 子集是在挂载之后才传进来的（App 先切 tab 再调 openQuizExternally），子集变化要重新取快照
watch(() => props.questionIds, () => snapshotReviewBaseline());

// 每道测验的滚动位置：换题前存旧题，换题后恢复新题（没有记录就回到顶部）。
// 同一个 QuizView 实例承接不同题目，不处理会停在上一题的滚动位置。
const viewRef = ref<HTMLElement | null>(null);
const scrollKeyOf = (topicId: string) => `python_you_quiz_scroll_${topicId}`;

const saveScroll = (topicId: string) => {
  const sc = paneScroller(viewRef.value);
  if (sc && topicId) safeStorage.setItem(scrollKeyOf(topicId), sc.scrollTop.toString());
};

const restoreScroll = (topicId: string) => {
  whenPaneScroller(viewRef.value, (sc) => {
    const raw = safeStorage.getItem(scrollKeyOf(topicId));
    const top = raw ? Number(raw) : 0;
    sc.scrollTop = Number.isFinite(top) ? Math.max(0, top) : 0;
  });
};

// 从编辑器答完代码题回来：跳过恢复阅读位置，直接滚到下一道还没通过的题
const focusNextUnfinished = (topicId: string) => {
  whenPaneScroller(viewRef.value, (sc) => {
    // 从编辑器回来通常刚做完/没做完一道代码题：优先定位下一道未通过的代码题，
    // 没有代码题可看时再退回第一道未通过的普通题
    const next = codeQuestions.value.find(q => getQuizQuestionResult(topicId, q.id) !== 'pass')
      || [...inlineQuestions.value, ...codeQuestions.value]
        .find(q => getQuizQuestionResult(topicId, q.id) !== 'pass');
    if (!next) return;
    let left = 60;
    const attempt = () => {
      const el = viewRef.value?.querySelector<HTMLElement>(`#quiz-q-${CSS.escape(next.id)}`);
      if (el && el.getBoundingClientRect().height > 0) {
        const delta = el.getBoundingClientRect().top - sc.getBoundingClientRect().top - 24;
        if (Math.abs(delta) > 1) sc.scrollTop = Math.max(0, sc.scrollTop + delta);
        return;
      }
      if (left-- > 0) requestAnimationFrame(attempt);
    };
    attempt();
  });
};

const QUIZ_FOCUS_KEY = 'python_you_quiz_focus_topic';

let lastScrollTopicId = props.topicId;

watch(() => props.topicId, (newId, oldId) => {
  if (oldId) saveScroll(oldId);
  lastScrollTopicId = newId;
  nextTick(() => restoreScroll(newId));
});

const onWindowFocus = () => {
  refreshTick.value++;
  syncSubmitted();
};

onMounted(() => {
  const focusTopic = safeStorage.getItem(QUIZ_FOCUS_KEY);
  if (focusTopic === props.topicId) {
    safeStorage.removeItem(QUIZ_FOCUS_KEY);
    nextTick(() => focusNextUnfinished(props.topicId));
  } else {
    restoreScroll(props.topicId);
  }
  window.addEventListener('focus', onWindowFocus);
});
onBeforeUnmount(() => {
  saveScroll(lastScrollTopicId);
  window.removeEventListener('focus', onWindowFocus);
});

// 全部题目（含代码题）通过 → 显示「下一节」入口
const allPassed = computed(() => {
  void refreshTick.value;
  return isQuizAllCorrect(props.topicId);
});

const totalQuestionCount = computed(() => inlineQuestions.value.length + codeQuestions.value.length);

const passedCount = computed(() => {
  void refreshTick.value;
  return [...inlineQuestions.value, ...codeQuestions.value]
    .filter(q => getQuizQuestionResult(props.topicId, q.id) === 'pass').length;
});

// 当前系列目录中的下一节；已是最后一节时为 null
const nextTopic = computed<TutorialTopic | null>(() => {
  const topics = seriesTopics.value;
  const idx = topics.findIndex(topic => topic.id === props.topicId);
  return idx >= 0 && idx < topics.length - 1 ? topics[idx + 1] : null;
});

const hasAnswer = (q: QuizInlineQuestion): boolean => {
  const value = answers.value[q.id];
  switch (q.type) {
    case 'choice': return typeof value === 'number';
    case 'multi': return Array.isArray(value) && value.length > 0;
    case 'blank': return Array.isArray(value) && (value as string[]).some(text => String(text ?? '').trim().length > 0);
    // 排序题始终有一份展示顺序，未手动调整也算已作答（提交后可再改）
    case 'order': return true;
  }
};

const answeredCount = computed(() => inlineQuestions.value.filter(hasAnswer).length);

// 进度条跟随「已填写」而不是「已通过」：填写动作本身就能看到进度变化
const progressPercent = computed(() =>
  inlineQuestions.value.length === 0 ? 0 : Math.round((answeredCount.value / inlineQuestions.value.length) * 100)
);

// 提交前必须每道非代码题都有作答；提交后只有未通过的题可以改，已通过的题锁住
const canSubmit = computed(() =>
  inlineQuestions.value.length > 0 && inlineQuestions.value.every(hasAnswer)
);

const typeLabel = (q: QuizInlineQuestion): string => {
  switch (q.type) {
    case 'choice': return t('questionTypeChoice');
    case 'multi': return t('questionTypeMulti');
    case 'blank': return t('questionTypeBlank');
    default: return t('questionTypeOrder');
  }
};

const questionResult = (q: QuizQuestion): 'pass' | 'fail' | null => {
  void refreshTick.value;
  return getQuizQuestionResult(props.topicId, q.id);
};

const questionLocked = (q: QuizInlineQuestion): boolean => questionResult(q) === 'pass';

const saveAnswer = (q: QuizInlineQuestion, value: QuizAnswerValue) => {
  answers.value[q.id] = value;
  setQuizAnswer(props.topicId, q.id, value);
  // 改一道判过「错误」的题：先撤销旧判定，卡片回到待提交状态
  if (getQuizQuestionResult(props.topicId, q.id) === 'fail') {
    clearQuizQuestionResult(props.topicId, q.id);
  }
  refreshTick.value++;
  syncSubmitted();
};

// 单选
const selectChoice = (q: QuizInlineQuestion, optionIndex: number) => {
  if (questionLocked(q)) return;
  saveAnswer(q, optionIndex);
};

// 多选：某选项是否已勾选
const multiSelected = (q: QuizMultiQuestion, optionIndex: number): boolean => {
  const value = answers.value[q.id];
  return Array.isArray(value) && (value as number[]).includes(optionIndex);
};

// m3e-radio / m3e-checkbox 的 @change：按项目约定用方法引用（内联语句拿不到事件），
// 题目与选项序号经 data 属性带回
const onOptionChange = (e: Event) => {
  const el = e.currentTarget as HTMLElement;
  const q = inlineQuestions.value.find(item => item.id === el.dataset.qid);
  const optionIndex = Number(el.dataset.oi);
  if (!q || Number.isNaN(optionIndex)) return;
  if (q.type === 'choice') selectChoice(q, optionIndex);
  else if (q.type === 'multi') toggleMulti(q, optionIndex);
};

const toggleMulti = (q: QuizMultiQuestion, optionIndex: number) => {
  if (questionLocked(q)) return;
  const current = Array.isArray(answers.value[q.id]) ? [...(answers.value[q.id] as number[])] : [];
  const at = current.indexOf(optionIndex);
  if (at >= 0) current.splice(at, 1);
  else current.push(optionIndex);
  saveAnswer(q, current.sort((a, b) => a - b));
};

// 填空：按空位读写作答文本（未作答时为空串）
const blankValues = (q: QuizBlankQuestion): string[] => {
  const value = answers.value[q.id];
  return Array.isArray(value) ? [...(value as string[])] : [];
};

const setBlank = (q: QuizBlankQuestion, index: number, text: string) => {
  if (questionLocked(q)) return;
  const next = blankValues(q);
  next[index] = text;
  saveAnswer(q, next);
};

// 排序：当前顺序（未作答时为打乱后的初始顺序，见 initialOrderFor）
const orderValues = (q: QuizOrderQuestion): number[] => {
  const value = answers.value[q.id];
  return Array.isArray(value) ? [...(value as number[])] : initialOrderFor(q);
};

const moveOrderItem = (q: QuizOrderQuestion, position: number, delta: number) => {
  if (questionLocked(q)) return;
  const order = orderValues(q);
  const target = position + delta;
  if (target < 0 || target >= order.length) return;
  [order[position], order[target]] = [order[target], order[position]];
  saveAnswer(q, order);
};

// 提交测验的反馈通知（通过标题栏通知区显示）
const showQuizSnack = (msg: string) => {
  pushNotification(msg);
};

const submitAnswers = () => {
  if (!canSubmit.value) return;
  let correct = 0;
  const total = inlineQuestions.value.length;
  for (const q of inlineQuestions.value) {
    const pass = isAnswerCorrect(q, answers.value[q.id]);
    if (pass) correct++;
    setQuizQuestionResult(props.topicId, q.id, pass ? 'pass' : 'fail');
  }
  syncSubmitted();
  syncQuizCompletion(props.topicId);
  refreshTick.value++;
  if (isReviewMode.value) reviewTouched.value = true;
  emit('results-changed');
  // 提交反馈：全部答对 → 通过提示；否则给出得分
  showQuizSnack(correct === total ? t('quizSubmitPassed') : tf('quizSubmitScore', { correct, total }));
};

const resetQuiz = () => {
  const results = loadQuizResults();
  delete results[props.topicId];
  saveQuizResults(results);
  clearQuizAnswers(props.topicId);
  clearQuizCodeDrafts(props.topicId);
  // 本主题的作答与判定都清掉了，复习队列里的对应错题一并移除（与「重新测验」同口径）
  clearTopicWrongRecords(props.topicId);
  answers.value = {};
  submitted.value = false;
  refreshTick.value++;
  emit('results-changed');
  showQuizSnack(t('quizResetDone'));
};

const expectedText = (value: QuizCodeQuestion['expectedOutput']): string => {
  if (typeof value === 'string') return value;
  if (Array.isArray(value)) return value.join('\n');
  if (value.mode === 'include') return value.lines.join('\n');
  return value.pattern;
};

const loadToEditor = (q: QuizQuestion) => {
  if (q.type !== 'code') return;
  emit('load-code-to-editor', {
    code: q.starterCode,
    topicId: props.topicId,
    topicTitle: topic.value?.title || '',
    isQuiz: true,
    questionId: q.id,
    expectedOutput: expectedText(q.expectedOutput),
    question: q.question,
    hint: q.hint,
  });
};

const getCodeStatus = (q: QuizQuestion): 'pass' | 'fail' | null => questionResult(q);

const isQuestionPass = (q: QuizQuestion) => questionResult(q) === 'pass';

const unfinishedCount = computed(() =>
  inlineQuestions.value.filter(q => questionResult(q) !== 'pass').length
);

// 复习模式收尾：这一轮的题全部判过、且确实产生过新判定，才发一次 review-finished
const reviewProgress = computed(() => {
  void refreshTick.value;
  if (!reviewIds.value) return null;
  const all = [...inlineQuestions.value, ...codeQuestions.value];
  let judged = 0;
  let passed = 0;
  let changed = 0;
  for (const q of all) {
    const result = getQuizQuestionResult(props.topicId, q.id) ?? null;
    if (result) judged++;
    if (result === 'pass') passed++;
    if (result !== (reviewBaseline.get(q.id) ?? null)) changed++;
  }
  return { total: all.length, judged, passed, changed };
});

watch(reviewProgress, (progress) => {
  if (!progress || reviewEmitted.value || progress.total === 0) return;
  if (!reviewTouched.value && progress.changed === 0) return;
  if (progress.judged < progress.total) return;
  reviewEmitted.value = true;
  emit('review-finished', { total: progress.total, passed: progress.passed });
}, { immediate: true });
</script>

<template>
  <m3e-content-pane ref="viewRef" class="quiz-view">
    <div class="quiz-wrapper">
      <!-- 面包屑：保留学习首页、当前系列与当前题目；中间的「测验」层级由题头承担 -->
      <m3e-breadcrumb v-if="!isReviewMode" class="quiz-breadcrumb density-3">
        <m3e-breadcrumb-item @click="emit('back-to-home')">{{ t('navTutorial') }}</m3e-breadcrumb-item>
        <m3e-breadcrumb-item @click="emit('back-to-tutorial')">{{ seriesTitle }}</m3e-breadcrumb-item>
        <m3e-breadcrumb-item>{{ topic?.title || topicId }}</m3e-breadcrumb-item>
      </m3e-breadcrumb>

      <div class="quiz-header">
        <!-- 题头返回按钮：回上一步（通常是所属文章），面包屑的「学习」仍可回首页 -->
        <m3e-icon-button v-if="!isReviewMode" class="quiz-back-btn" variant="tonal" :title="t('backToPrevious')"
          @click="emit('back')">
          <span class="material-symbols-rounded">arrow_back</span>
        </m3e-icon-button>
        <div class="quiz-title-group">
          <div>
            <div class="quiz-title">{{ isReviewMode ? t('reviewSessionLabel') : t('quizAfterClass') }}</div>
            <div class="quiz-topic-title">
              <TutorialFormattedText :text="topic?.title || topicId" />
            </div>
          </div>
        </div>
      </div>

      <!-- 粘性进度：已答 / 已通过随时可见，长测验不用滚到底猜还剩几题 -->
      <div v-if="quiz && quiz.questions.length > 0" class="quiz-progress">
        <div class="quiz-progress-text">
          <span>{{ tf('quizProgressAnswered', { answered: answeredCount, total: inlineQuestions.length }) }}</span>
          <span class="quiz-progress-sep">·</span>
          <span>{{ tf('quizProgressPassed', { passed: passedCount, total: totalQuestionCount }) }}</span>
        </div>
        <m3e-linear-progress-indicator class="quiz-progress-bar" :value="progressPercent">
        </m3e-linear-progress-indicator>
      </div>

      <div v-if="!quiz || quiz.questions.length === 0" class="quiz-empty">
        <EmptyState icon="quiz" :text="t('quizEmpty')" />
        <m3e-button variant="tonal" size="small" @click="emit('back')">
          <span slot="icon" class="material-symbols-rounded">arrow_back</span>
          {{ t('returnToArticle') }}
        </m3e-button>
      </div>

      <template v-else>
        <!-- 单选 / 多选 / 填空 / 排序（卡片与设置界面同款） -->
        <m3e-card v-for="(q, qi) in inlineQuestions" :id="`quiz-q-${q.id}`" :key="q.id" variant="outlined"
          class="quiz-question-card" :class="{ 'is-passed': isQuestionPass(q), 'is-failed': questionResult(q) === 'fail' }">
          <div slot="header" class="quiz-card-header">
            <h4 class="quiz-card-title">
              <span class="q-index">{{ t('questionIndexText').replace('{n}', String(qi + 1)) }}</span>
              <span class="q-type-chip" :class="`chip-${q.type}`">{{ typeLabel(q) }}</span>
            </h4>
            <span v-if="questionResult(q)" class="q-result-chip"
              :class="isQuestionPass(q) ? 'chip-pass' : 'chip-fail'">
              {{ isQuestionPass(q) ? t('answerCorrect') : t('answerWrong') }}
            </span>
          </div>
          <div slot="content" class="quiz-card-content">
            <p class="question-text">
              <TutorialFormattedText :text="q.question" />
            </p>

            <!-- 单选：整行是 label，点行内任意处都能选中；对错仍由行的 is-correct/is-wrong 配色表达 -->
            <div v-if="q.type === 'choice'" class="option-list">
              <label v-for="(opt, oi) in q.options" :key="oi" class="option-item" :class="{
                'is-selected': answers[q.id] === oi,
                'is-correct': questionResult(q) === 'pass' && oi === q.answerIndex,
                'is-wrong': questionResult(q) === 'fail' && answers[q.id] === oi && oi !== q.answerIndex,
                'is-locked': questionLocked(q)
              }">
                <m3e-radio class="option-control" :checked="answers[q.id] === oi" :disabled="questionLocked(q)"
                  :data-qid="q.id" :data-oi="oi" @change="onOptionChange" />
                <span class="option-text">
                  <TutorialFormattedText :text="opt" />
                </span>
              </label>
            </div>

            <!-- 多选 -->
            <div v-else-if="q.type === 'multi'" class="option-list">
              <label v-for="(opt, oi) in q.options" :key="oi" class="option-item" :class="{
                'is-selected': multiSelected(q, oi),
                'is-correct': questionResult(q) === 'pass' && q.answerIndexes.includes(oi),
                'is-wrong': questionResult(q) === 'fail' && multiSelected(q, oi) && !q.answerIndexes.includes(oi),
                'is-locked': questionLocked(q)
              }">
                <m3e-checkbox class="option-control" :checked="multiSelected(q, oi)" :disabled="questionLocked(q)"
                  :data-qid="q.id" :data-oi="oi" @change="onOptionChange" />
                <span class="option-text">
                  <TutorialFormattedText :text="opt" />
                </span>
              </label>
            </div>

            <!-- 填空 -->
            <div v-else-if="q.type === 'blank'" class="blank-list">
              <label v-for="(_, i) in q.blanks" :key="i" class="blank-row">
                <span class="blank-label">{{ tf('blankLabel', { n: i + 1 }) }}</span>
                <input class="blank-input" type="text" spellcheck="false" autocomplete="off" :disabled="questionLocked(q)"
                  :placeholder="t('blankPlaceholder')" :value="blankValues(q)[i] || ''"
                  @input="setBlank(q, i, ($event.target as HTMLInputElement).value)" />
              </label>
            </div>

            <!-- 排序 -->
            <div v-else class="order-list">
              <div v-for="(itemIndex, pos) in orderValues(q)" :key="itemIndex" class="order-item">
                <span class="order-pos">{{ pos + 1 }}</span>
                <code class="order-text">{{ q.items[itemIndex] }}</code>
                <span class="order-actions">
                  <m3e-icon-button size="extra-small" :disabled="questionLocked(q) || pos === 0" :title="t('moveUp')"
                    @click="moveOrderItem(q, pos, -1)">
                    <span class="material-symbols-rounded">keyboard_arrow_up</span>
                  </m3e-icon-button>
                  <m3e-icon-button size="extra-small" :disabled="questionLocked(q) || pos === orderValues(q).length - 1"
                    :title="t('moveDown')" @click="moveOrderItem(q, pos, 1)">
                    <span class="material-symbols-rounded">keyboard_arrow_down</span>
                  </m3e-icon-button>
                </span>
              </div>
            </div>

            <div v-if="questionResult(q) && q.explanation" class="explanation-box">
              <span class="material-symbols-rounded">lightbulb</span>
              <span>
                <TutorialFormattedText :text="q.explanation" />
              </span>
            </div>
          </div>
        </m3e-card>

        <!-- 代码题（卡片与设置界面同款） -->
        <m3e-card v-for="(q, qi) in codeQuestions" :id="`quiz-q-${q.id}`" :key="q.id" variant="outlined"
          class="quiz-question-card" :class="{ 'is-passed': getCodeStatus(q) === 'pass' }">
          <div slot="header" class="quiz-card-header">
            <h4 class="quiz-card-title">
              <span class="q-index">{{ t('questionIndexText').replace('{n}', String(inlineQuestions.length + qi + 1))
                }}</span>
              <span class="q-type-chip chip-code">{{ t('questionTypeCode') }}</span>
            </h4>
            <span v-if="getCodeStatus(q)" class="q-result-chip"
              :class="getCodeStatus(q) === 'pass' ? 'chip-pass' : 'chip-fail'">
              {{ getCodeStatus(q) === 'pass' ? t('codePassed') : t('codeFailed') }}
            </span>
            <span v-else class="q-result-chip chip-pending">{{ t('notAnswered') }}</span>
          </div>
          <div slot="content" class="quiz-card-content">
            <p class="question-text">
              <TutorialFormattedText :text="q.question" />
            </p>
            <p v-if="q.hint" class="code-question-hint">
              <TutorialFormattedText :text="q.hint" />
            </p>
            <div class="code-question-block">
              <pre class="code-preview"><code>{{ q.starterCode }}</code></pre>
              <div class="code-question-actions">
                <m3e-button class="quiz-run-btn" variant="filled" size="extra-small" @click="loadToEditor(q)">
                  <span slot="icon" class="material-symbols-rounded">open_in_new</span>
                  {{ t('putInEditor') }}
                </m3e-button>
              </div>
            </div>
          </div>
        </m3e-card>

        <!-- 底部操作 -->
        <div class="quiz-actions">
          <m3e-button v-if="inlineQuestions.length > 0" variant="filled" size="medium"
            :disabled="!canSubmit || (submitted && unfinishedCount === 0)"
            :title="canSubmit ? '' : t('quizNeedAllAnswers')" @click="submitAnswers">
            <span slot="icon" class="material-symbols-rounded">task_alt</span>
            {{ submitted ? (unfinishedCount === 0 ? t('choiceSubmitted') : t('quizResubmit')) : t('submitQuizText') }}
          </m3e-button>
          <m3e-button v-if="!isReviewMode" variant="tonal" size="medium" @click="resetQuiz">
            <span slot="icon" class="material-symbols-rounded">restart_alt</span>
            {{ t('retakeQuiz') }}
          </m3e-button>
          <!-- 测验全部通过后才出现：跳到课程目录的下一节 -->
          <m3e-button v-if="!isReviewMode && allPassed && nextTopic" variant="filled" size="medium"
            @click="emit('next-topic', nextTopic.id)">
            <span slot="icon" class="material-symbols-rounded">arrow_forward</span>
            {{ t('nextSectionBtn') }}
          </m3e-button>
        </div>
      </template>
    </div>
  </m3e-content-pane>
</template>

<style scoped>
.quiz-view {
  flex: 1;
  /* flex item 的 min-width 默认 auto = 内容最小宽度：宽表格/长代码会把它钉在
     最小宽度上，窗口变窄时面板不收缩（与上面的 min-height 同理） */
  min-width: 0;
  min-height: 0;
  height: 100%;
  margin: 0 12px 0;
  --m3e-content-pane-container-shape: 1rem;
  --m3e-content-pane-container-color: var(--surface-1);
  --m3e-content-pane-container-padding: 32px;
  user-select: text;
}

.quiz-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 24px 0;
}

.quiz-wrapper {
  max-width: 860px;
  margin: 0 auto;
}

.quiz-breadcrumb {
  margin-bottom: 16px;
  --m3e-breadcrumb-item-container-height: 32px;
}

.quiz-header {
  position: sticky;
  top: -32px;
  z-index: 10;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px 0 16px;
  /* 吸顶时与正文底色无缝衔接（跟随 .quiz-view 的 surface-1） */
  background-color: var(--surface-1);
}

.quiz-back-btn {
  flex-shrink: 0;
}

.quiz-progress {
  position: sticky;
  top: 40px;
  z-index: 9;
  padding: 6px 0 10px;
  background-color: var(--surface-1);
}

.quiz-progress-text {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 6px;
  font-size: 0.75rem;
  color: var(--text-tertiary);
}

.quiz-progress-sep {
  opacity: 0.5;
}

.quiz-progress-bar {
  width: 100%;
}

.quiz-title-group {
  display: flex;
  align-items: center;
  gap: 10px;
  flex: 1;
  min-width: 0;
}

.quiz-title {
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--text-tertiary);
  letter-spacing: 1px;
}

.quiz-topic-title {
  font-size: 1.25rem;
  font-weight: 800;
  color: var(--text-color);
  line-height: 1.3;
}

/* 题目卡片沿用全局 m3e-card 外观（描边/圆角/内边距），这里只调底色与间距。
   底色必须反过来取 --surface-color：正文底已是 --bg-color，卡片再取 --bg-color
   就和底同色、只剩一道描边（与文章里 .overview-box/.tips-box 在浅色纸面上的取法一致） */
.quiz-question-card {
  margin-bottom: 20px;
  --m3e-card-container-color: var(--bg-color);
}

/* 代码题已通过：绿色描边 + 加粗状态 chip，明确「已通过」 */
.quiz-question-card.is-passed {
  --m3e-card-outline-color: var(--accent-emerald-border);
}

.quiz-question-card.is-failed {
  --m3e-card-outline-color: color-mix(in srgb, var(--error, #ba1a1a) 38%, transparent);
}

.code-question-hint {
  margin: -6px 0 12px;
  font-size: 0.8125rem;
  line-height: 1.55;
  color: var(--text-secondary);
}

.quiz-card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;

  h4 {
    line-height: 2.4rem;
  }
}

.quiz-card-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 1rem;
  font-weight: 700;
  color: var(--secondary);
  margin: 0;
}

.q-index {
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--primary);
}

.q-type-chip {
  font-family: var(--font-sans);
  font-size: 0.6875rem;
  font-weight: 600;
  line-height: 1.5;
  padding: 2px 10px;
  border-radius: 9999px;
  background-color: var(--secondary-container);
  color: var(--on-secondary-container);
}

.q-type-chip.chip-code {
  background-color: var(--primary-container);
  color: var(--on-primary-container);
}

.q-type-chip.chip-multi {
  background-color: var(--primary-container);
  color: var(--on-primary-container);
}

.q-type-chip.chip-blank,
.q-type-chip.chip-order {
  background-color: var(--tertiary-container);
  color: var(--on-tertiary-container);
}

/* 填空题 */
.blank-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.blank-row {
  display: flex;
  align-items: center;
  gap: 10px;
}

.blank-label {
  flex-shrink: 0;
  min-width: 4.5rem;
  font-size: 0.75rem;
  color: var(--text-tertiary);
}

.blank-input {
  flex: 1;
  min-width: 0;
  height: 34px;
  padding: 0 10px;
  font-family: var(--font-mono);
  font-size: 0.875rem;
  color: var(--text-color);
  background-color: var(--surface-variant);
  border: 1px solid var(--border-color-muted);
  border-radius: 8px;
  outline: none;
}

.blank-input:focus {
  border: 2px solid var(--primary);
  padding: 0 9px;
}

.blank-input:disabled {
  opacity: 0.7;
}

/* 排序题 */
.order-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.order-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 6px 8px 6px 10px;
  border: 1px solid var(--border-color-muted);
  border-radius: 8px;
  background-color: var(--surface-variant);
}

.order-pos {
  flex-shrink: 0;
  min-width: 1.2rem;
  text-align: center;
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--text-tertiary);
}

.order-text {
  flex: 1;
  min-width: 0;
  overflow-x: auto;
  white-space: pre;
  font-family: var(--font-mono);
  font-size: 0.8125rem;
  color: var(--text-color);
}

.order-actions {
  display: flex;
  align-items: center;
  gap: 2px;
  flex-shrink: 0;
}

.q-result-chip {
  font-family: var(--font-sans);
  font-size: 0.6875rem;
  font-weight: 600;
  line-height: 1.5;
  padding: 2px 10px;
  border-radius: 9999px;
}

.chip-pass {
  background-color: color-mix(in srgb, var(--accent-emerald-border) 20%, transparent);
  color: var(--accent-emerald-text);
  font-weight: 700;
}

.chip-fail {
  background-color: color-mix(in srgb, var(--error, #ba1a1a) 12%, transparent);
  color: var(--error, #ba1a1a);
}

.chip-pending {
  background-color: var(--surface-variant);
  color: var(--text-tertiary);
}

.question-text {
  font-size: 0.9375rem;
  line-height: 1.6;
  color: var(--text-color);
  margin-bottom: 14px;
}

.option-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.option-item {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  text-align: left;
  padding: 10px 14px;
  /* 选项行落在 12px 的题目卡片里：M3 要求 inner = outer − padding，容器与子元素
     不得用同一半径，否则内圆角会跟着外圆角一起"涨"，取小一档 CornerSmall */
  border-radius: 8px;
  border: 1px solid none;
  background-color: var(--bg-color);
  color: var(--text-color);
  font-size: 0.875rem;
  cursor: pointer;
  transition: background-color var(--motion-effects-fast), border-color var(--motion-effects-fast),
    color var(--motion-effects-fast);
}

.option-item:hover:not(.is-locked) {
  background-color: var(--surface-variant);
}

.option-item.is-selected {
  background-color: var(--surface-container);
  color: var(--on-primary-container);
}

.option-item.is-correct {
  border-color: var(--accent-emerald-border);
  background-color: color-mix(in srgb, var(--accent-emerald-border) 12%, var(--surface-color));
  color: var(--accent-emerald-text);
}

.option-item.is-wrong {
  border-color: var(--error, #ba1a1a);
  background-color: color-mix(in srgb, var(--error, #ba1a1a) 10%, var(--surface-color));
  color: var(--error, #ba1a1a);
}

.option-item.is-locked {
  cursor: default;
}

/* m3e-radio / m3e-checkbox：库默认容器 40px（触控尺寸），放在行内会把行撑高，
   收到 24px 图标仍为 18px，与原先 1.125rem 的字形同高 */
.option-control {
  --m3e-radio-container-size: 24px;
  --m3e-radio-icon-size: 18px;
  --m3e-checkbox-container-size: 24px;
  --m3e-checkbox-icon-size: 18px;
  flex-shrink: 0;
}

.option-text {
  flex: 1;
  min-width: 0;
}

.explanation-box {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  margin-top: 14px;
  padding: 10px 14px;
  border-radius: 8px; /* 落在 12px 题目卡片内，取小一档（inner = outer − padding） */
  background-color: var(--surface-variant);
  font-size: 0.8125rem;
  color: var(--text-secondary);
  line-height: 1.5;
}

.explanation-box .material-symbols-rounded {
  font-size: 1rem;
  color: var(--secondary);
  flex-shrink: 0;
  margin-top: 1px;
}

.code-question-block {
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid var(--border-color-muted);
}

.code-preview {
  margin: 0;
  padding: 14px 16px;
  font-family: var(--font-mono);
  font-size: 0.8125rem;
  line-height: 1.55;
  overflow-x: auto;
  white-space: pre;
  user-select: text;
}

.code-question-actions {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 14px;
  background-color: var(--surface-variant);
}

.quiz-actions {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 8px;
}
</style>
