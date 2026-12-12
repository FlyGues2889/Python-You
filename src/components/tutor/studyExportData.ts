// 把教程目录 / 测验成绩 / 错题本读成导出用的中立快照。
// 目录与题库都在 components 层，utils 不能反向依赖它们，所以数据读取留在这里，
// utils/studyExport 只负责聚合与格式化。
import { getTutorialSeries } from './tutorialData';
import { getTopicQuiz, getTopicQuizScore } from './quizData';
import { readCompletedTopics, getStudySummary } from './studyStats';
import { loadWrongRecords } from '../../utils/wrongBook';
import type { StudyExportInput, StudyExportSeriesInput, StudyExportWrongInput } from '../../utils/studyExport';
import type { TopicQuiz } from '../../types/quiz';

export function readStudyExportInput(now = Date.now()): StudyExportInput {
  const completed = readCompletedTopics();
  const series: StudyExportSeriesInput[] = [];
  const topicMeta = new Map<string, { seriesTitle: string; topicTitle: string }>();
  const quizzes = new Map<string, TopicQuiz | null>();

  for (const item of getTutorialSeries()) {
    const topics: StudyExportSeriesInput['topics'] = [];
    for (const stage of item.stages) {
      const stageTopics = [...(stage.topics || []), ...(stage.subcategories || []).flatMap(sub => sub.topics)];
      for (const topic of stageTopics) {
        // 参考手册不计入完成度（与学习报告同口径）
        if (topic.kind === 'reference') continue;
        topicMeta.set(topic.id, { seriesTitle: item.title, topicTitle: topic.title });
        const quiz = getTopicQuiz(topic.id);
        quizzes.set(topic.id, quiz);
        const score = quiz ? getTopicQuizScore(topic.id) : null;
        topics.push({
          id: topic.id,
          title: topic.title,
          completed: completed.has(topic.id),
          quizTotal: score ? score.total : 0,
          quizPassed: score ? score.correct : 0,
        });
      }
    }
    series.push({ id: item.id, title: item.title, topics });
  }

  const wrong: StudyExportWrongInput[] = loadWrongRecords().map(record => {
    const meta = topicMeta.get(record.topicId);
    const quiz = quizzes.get(record.topicId) || null;
    const question = quiz ? quiz.questions.find(item => item.id === record.questionId) : undefined;
    return {
      topicId: record.topicId,
      questionId: record.questionId,
      seriesTitle: meta?.seriesTitle || '',
      topicTitle: meta?.topicTitle || record.topicId,
      stem: question?.question || '',
      wrongCount: record.wrongCount,
      mastered: !!record.masteredAt,
      due: !record.masteredAt && record.dueAt <= now,
      lastWrongAt: record.lastWrongAt,
    };
  });

  const study = getStudySummary(now);

  return { series, wrong, generatedAt: now, study: { streak: study.streak, activeDays: study.activeDays, totalSeconds: study.totalSeconds } };
}
