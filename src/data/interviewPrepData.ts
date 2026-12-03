import {
  InterviewTopic,
  InterviewTopicActivityRecord,
  InterviewTrack,
} from '../types';
import { HR_INTERVIEW_TOPICS } from './interviewPrep/hrTopics';
import { TECHNICAL_INTERVIEW_TOPICS } from './interviewPrep/technicalTopics';
import { PROJECT_INTERVIEW_TOPICS } from './interviewPrep/projectTopics';
import { RESUME_INTERVIEW_TOPICS } from './interviewPrep/resumeTopics';

export const INTERVIEW_TRACKS: {
  id: InterviewTrack;
  label: string;
  shortLabel: string;
  description: string;
}[] = [
  {
    id: 'HR',
    label: 'HR Interviews',
    shortLabel: 'HR',
    description: 'Self-introduction, strengths, career clarity, STAR behavioral stories, and company fit.',
  },
  {
    id: 'Technical',
    label: 'Technical Interviews',
    shortLabel: 'Technical',
    description: 'C/C++, OOP, Data Structures, Algorithms, DBMS, OS, Computer Networks, SQL, and problem solving.',
  },
  {
    id: 'Project',
    label: 'Project Interviews',
    shortLabel: 'Project',
    description: 'Project pitching, architecture, tech trade-offs, database schemas, ownership, and scaling.',
  },
  {
    id: 'Resume',
    label: 'Resume Interviews',
    shortLabel: 'Resume',
    description: 'Resume walkthroughs, skill defense, truthful impact bullets, internships, and honest boundaries.',
  },
];

export const INTERVIEW_PREP_TOPICS: InterviewTopic[] = [
  ...HR_INTERVIEW_TOPICS,
  ...TECHNICAL_INTERVIEW_TOPICS,
  ...PROJECT_INTERVIEW_TOPICS,
  ...RESUME_INTERVIEW_TOPICS,
];

const TOPIC_MAP = new Map<string, InterviewTopic>(
  INTERVIEW_PREP_TOPICS.map((topic) => [topic.id, topic])
);

export function getInterviewTopicById(topicId: string | null | undefined): InterviewTopic | null {
  if (!topicId) return null;
  return TOPIC_MAP.get(topicId) ?? null;
}

export function isValidInterviewTopicId(topicId: string): boolean {
  return TOPIC_MAP.has(topicId);
}

export function createEmptyTopicActivity(topicId: string): InterviewTopicActivityRecord {
  return {
    topicId,
    opened: false,
    reviewed: false,
    savedAnswers: {},
    practicedQuestionIds: [],
    quizCompleted: false,
    bestQuizScore: null,
    lastQuizScore: null,
    quizTotal: 0,
    quizAttempts: 0,
  };
}

export function resolveTopicActivity(
  topicId: string,
  completedIds: string[],
  topicProgressMap?: Record<string, InterviewTopicActivityRecord>
): InterviewTopicActivityRecord {
  const base = createEmptyTopicActivity(topicId);
  const stored = topicProgressMap?.[topicId];
  const isReviewedInLegacyList = completedIds.includes(topicId);

  if (!stored) {
    return {
      ...base,
      reviewed: isReviewedInLegacyList,
    };
  }

  return {
    topicId,
    opened: Boolean(stored.opened),
    openedAt: stored.openedAt,
    reviewed: Boolean(stored.reviewed || isReviewedInLegacyList),
    reviewedAt: stored.reviewedAt,
    savedAnswers: stored.savedAnswers && typeof stored.savedAnswers === 'object' ? stored.savedAnswers : {},
    practicedQuestionIds: Array.isArray(stored.practicedQuestionIds)
      ? stored.practicedQuestionIds
      : [],
    quizCompleted: Boolean(stored.quizCompleted),
    bestQuizScore: typeof stored.bestQuizScore === 'number' ? stored.bestQuizScore : null,
    lastQuizScore: typeof stored.lastQuizScore === 'number' ? stored.lastQuizScore : null,
    quizTotal: typeof stored.quizTotal === 'number' ? stored.quizTotal : 0,
    quizAttempts: typeof stored.quizAttempts === 'number' ? stored.quizAttempts : 0,
    lastQuizAt: stored.lastQuizAt,
  };
}

export interface TrackProgressSummary {
  track: InterviewTrack;
  totalTopics: number;
  openedTopics: number;
  reviewedTopics: number;
  totalQuestions: number;
  practicedQuestions: number;
  savedAnswersCount: number;
  quizzesCompleted: number;
  averageQuizPercent: number | null;
}

export interface OverallInterviewPrepSummary {
  totalTopics: number;
  openedTopics: number;
  reviewedTopics: number;
  totalQuestions: number;
  practicedQuestions: number;
  savedAnswersCount: number;
  quizzesCompleted: number;
  averageQuizPercent: number | null;
  byTrack: Record<InterviewTrack, TrackProgressSummary>;
}

export function computeInterviewPrepSummary(
  completedIds: string[],
  topicProgressMap?: Record<string, InterviewTopicActivityRecord>
): OverallInterviewPrepSummary {
  const initTrack = (track: InterviewTrack): TrackProgressSummary => ({
    track,
    totalTopics: 0,
    openedTopics: 0,
    reviewedTopics: 0,
    totalQuestions: 0,
    practicedQuestions: 0,
    savedAnswersCount: 0,
    quizzesCompleted: 0,
    averageQuizPercent: null,
  });

  const byTrack: Record<InterviewTrack, TrackProgressSummary> = {
    HR: initTrack('HR'),
    Technical: initTrack('Technical'),
    Project: initTrack('Project'),
    Resume: initTrack('Resume'),
  };

  const trackQuizPercentages: Record<InterviewTrack, number[]> = {
    HR: [],
    Technical: [],
    Project: [],
    Resume: [],
  };

  let openedTopics = 0;
  let reviewedTopics = 0;
  let totalQuestions = 0;
  let practicedQuestions = 0;
  let savedAnswersCount = 0;
  let quizzesCompleted = 0;
  const allQuizPercentages: number[] = [];

  for (const topic of INTERVIEW_PREP_TOPICS) {
    const tSummary = byTrack[topic.track];
    const activity = resolveTopicActivity(topic.id, completedIds, topicProgressMap);

    tSummary.totalTopics += 1;
    tSummary.totalQuestions += topic.importantQuestions.length;
    totalQuestions += topic.importantQuestions.length;

    if (activity.opened || activity.reviewed || activity.practicedQuestionIds.length > 0 || activity.quizCompleted) {
      openedTopics += 1;
      tSummary.openedTopics += 1;
    }
    if (activity.reviewed) {
      reviewedTopics += 1;
      tSummary.reviewedTopics += 1;
    }

    const validQuestionIds = new Set(topic.importantQuestions.map((q) => q.id));
    const practicedSet = new Set(
      activity.practicedQuestionIds.filter((qid) => validQuestionIds.has(qid))
    );
    const savedKeys = Object.entries(activity.savedAnswers).filter(
      ([qid, text]) => validQuestionIds.has(qid) && typeof text === 'string' && text.trim().length > 0
    );
    for (const [qid] of savedKeys) {
      practicedSet.add(qid);
    }

    practicedQuestions += practicedSet.size;
    tSummary.practicedQuestions += practicedSet.size;

    savedAnswersCount += savedKeys.length;
    tSummary.savedAnswersCount += savedKeys.length;

    if (
      activity.quizCompleted &&
      activity.bestQuizScore !== null &&
      activity.quizTotal > 0
    ) {
      quizzesCompleted += 1;
      tSummary.quizzesCompleted += 1;
      const pct = Math.round((activity.bestQuizScore / activity.quizTotal) * 100);
      allQuizPercentages.push(pct);
      trackQuizPercentages[topic.track].push(pct);
    }
  }

  for (const trackKey of Object.keys(byTrack) as InterviewTrack[]) {
    const scores = trackQuizPercentages[trackKey];
    if (scores.length > 0) {
      byTrack[trackKey].averageQuizPercent = Math.round(
        scores.reduce((acc, s) => acc + s, 0) / scores.length
      );
    }
  }

  const averageQuizPercent =
    allQuizPercentages.length > 0
      ? Math.round(
          allQuizPercentages.reduce((acc, s) => acc + s, 0) / allQuizPercentages.length
        )
      : null;

  return {
    totalTopics: INTERVIEW_PREP_TOPICS.length,
    openedTopics,
    reviewedTopics,
    totalQuestions,
    practicedQuestions,
    savedAnswersCount,
    quizzesCompleted,
    averageQuizPercent,
    byTrack,
  };
}
