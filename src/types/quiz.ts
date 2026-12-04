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
