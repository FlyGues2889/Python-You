// 教程数据结构：内置教程与插件教程共用，放在 types 层供 utils 引用（避免 utils 反向依赖组件）

export type TutorialCalloutVariant = 'primary' | 'secondary' | 'tertiary' | 'error';

export interface TutorialCallout {
  variant: TutorialCalloutVariant;
  label?: string;
  content: string;
}

export interface TutorialTopic {
  id: string;
  title: string;
  stage: string;
  /** 'reference' = 参考手册：只渲染正文与表格（不出小节标题、不显示代码与贴士） */
  kind?: 'reference';
  summary: string;
  content: {
    overview: string;
    sections: {
      /** 参考手册（kind: 'reference'）只分段不出标题，故标题可选；两端渲染均按存在与否判断 */
      heading?: string;
      text: string;
      table?: {
        headers: string[];
        rows: string[][];
      };
      code?: string;
      notes?: string;
      callouts?: TutorialCallout[];
    }[];
    codeExample?: string;
    takeaways?: string[];
    tips?: string[];
  };
}

export interface TutorialStage {
  id: string;
  title: string;
  icon?: string;
  subcategories?: {
    id: string;
    title: string;
    topics: TutorialTopic[];
  }[];
  topics?: TutorialTopic[];
}

// 文章系列：学习页首页的入口，各系列下挂自己的阶段
export interface TutorialSeries {
  id: string;
  title: string;
  icon: string;
  summary: string;
  stages: TutorialStage[];
}
