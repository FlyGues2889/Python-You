// 代码题草稿：所有代码题共用 tutorial_demo.py，切换题目时把当前内容存到
// 「主题 + 题目」名下，再回来时恢复，避免后一题覆盖前一题写好的答案。
import { safeStorage } from '../../utils/storage';

const DRAFTS_KEY = 'python_you_quiz_code_drafts';

type DraftMap = Record<string, Record<string, string>>;

const load = (): DraftMap => {
  try {
    const raw = safeStorage.getItem(DRAFTS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') return parsed as DraftMap;
    }
  } catch {}
  return {};
};

const save = (map: DraftMap) => {
  try {
    safeStorage.setItem(DRAFTS_KEY, JSON.stringify(map));
  } catch {}
};

export function getQuizCodeDraft(topicId: string, questionId: string): string {
  if (!topicId || !questionId) return '';
  return load()[topicId]?.[questionId] || '';
}

export function setQuizCodeDraft(topicId: string, questionId: string, code: string) {
  if (!topicId || !questionId) return;
  const map = load();
  if (!map[topicId]) map[topicId] = {};
  if (code) map[topicId][questionId] = code;
  else delete map[topicId][questionId];
  if (Object.keys(map[topicId]).length === 0) delete map[topicId];
  save(map);
}

export function clearQuizCodeDrafts(topicId: string) {
  const map = load();
  if (!map[topicId]) return;
  delete map[topicId];
  save(map);
}
