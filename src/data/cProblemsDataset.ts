import { CQuestionRecord, CTopicId } from '../types';
import { C_QUESTIONS_DECISION_MAKING } from './cQuestionsDecisionMaking';
import { C_QUESTIONS_LOOPS } from './cQuestionsLoops';
import { C_QUESTIONS_ADVANCED } from './cQuestionsAdvanced';

export const C_PROBLEMS_DATASET: CQuestionRecord[] = [
  ...C_QUESTIONS_DECISION_MAKING,
  ...C_QUESTIONS_LOOPS,
  ...C_QUESTIONS_ADVANCED,
];

export const READY_C_PROBLEMS: CQuestionRecord[] = C_PROBLEMS_DATASET.filter(
  (q) => q.status === 'ready'
);

export function getCQuestionById(id: string): CQuestionRecord | undefined {
  return C_PROBLEMS_DATASET.find((q) => q.id === id);
}

export function getCQuestionsByTopic(topicId: CTopicId): CQuestionRecord[] {
  return C_PROBLEMS_DATASET.filter((q) => q.topicId === topicId);
}

export function getCQuestionStats(solvedProblemIds: string[]) {
  const readyIds = new Set(READY_C_PROBLEMS.map((q) => q.id));
  const solvedReadyCount = solvedProblemIds.filter((id) => readyIds.has(id)).length;
  return {
    totalQuestions: C_PROBLEMS_DATASET.length,
    readyQuestions: READY_C_PROBLEMS.length,
    clarificationQuestions: C_PROBLEMS_DATASET.length - READY_C_PROBLEMS.length,
    solvedReadyCount,
  };
}
