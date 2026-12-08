// 测验题型定义：内置题库与插件题库共用，放在 types 层避免 utils 依赖组件目录
export type OutputExpectation =
  | string
  | string[]
  | { mode: 'include'; lines: string[] }
  | { mode: 'regex'; pattern: string; flags?: string };

export interface QuizChoiceQuestion {
  id: string;
  type: 'choice';
  question: string;
  options: string[];
  answerIndex: number;
  explanation?: string;
}

// 多选题：answerIndexes 列出全部正确选项（少选或多选都判错）
export interface QuizMultiQuestion {
  id: string;
  type: 'multi';
  question: string;
  options: string[];
  answerIndexes: number[];
  explanation?: string;
}

// 填空题：question 中用 ____ 占位，blanks[i] 是第 i 个空的可接受答案（忽略大小写与首尾空格）
export interface QuizBlankQuestion {
  id: string;
  type: 'blank';
  question: string;
  blanks: string[][];
  explanation?: string;
}

// 排序题：items 为打乱后的条目，correctOrder 是正确顺序（items 的下标序列）
export interface QuizOrderQuestion {
  id: string;
  type: 'order';
  question: string;
  items: string[];
  correctOrder: number[];
  explanation?: string;
}

export interface QuizCodeQuestion {
  id: string;
  type: 'code';
  question: string;
  starterCode: string;
  /** 期望输出：字符串（行序列严格相等）或 B-7 的其它匹配方式 */
  expectedOutput: OutputExpectation;
  hint?: string;
}

export type QuizQuestion =
  | QuizChoiceQuestion
  | QuizMultiQuestion
  | QuizBlankQuestion
  | QuizOrderQuestion
  | QuizCodeQuestion;

/** 在测验页内作答、由判分器判定的题目（即除代码题外的全部题型） */
export type QuizInlineQuestion = Exclude<QuizQuestion, QuizCodeQuestion>;

export interface TopicQuiz {
  topicId: string;
  questions: QuizQuestion[];
}

/**
 * 错题本记录：一道题一条，由判分结果归集而来（不改判分，只记账）。
 * 记录随复习队列走：答错排入队列，答对后置 masteredAt 移出队列，但统计字段保留。
 */
export interface QuizWrongRecord {
  topicId: string;
  questionId: string;
  /** 题型：取自题库，题库移除后仍按记录时的题型展示 */
  type: QuizQuestion['type'];
  /** 累计答错次数 */
  wrongCount: number;
  /** 首次 / 最近答错时间（毫秒时间戳） */
  firstWrongAt: number;
  lastWrongAt: number;
  /** 连续答错档位 0..3：决定下次复习间隔（1/3/7/15 天），答对后归零 */
  scheduleStep: number;
  /** 下次复习到期时间（毫秒时间戳） */
  dueAt: number;
  /** 答对并移出复习队列的时间；undefined 表示仍在队列里 */
  masteredAt?: number;
  /** 最近一次观察到的判定结果：只在状态变化时记账，同一次答错不重复累加 */
  lastResult: 'pass' | 'fail' | null;
  /** 最近一次判错时的作答签名（作答内容变了即视为新的一次答错；代码题不记） */
  lastAnswer?: string;
}
