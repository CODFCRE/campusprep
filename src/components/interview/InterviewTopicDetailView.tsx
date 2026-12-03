import React, { useEffect, useState } from 'react';
import {
  AppRoute,
  InterviewTopic,
  InterviewTopicActivityRecord,
} from '../../types';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Bot,
  Check,
  CheckCircle2,
  Circle,
  Clock,
  Eye,
  EyeOff,
  HelpCircle,
  PenLine,
  RotateCcw,
  Save,
} from 'lucide-react';

interface InterviewTopicDetailViewProps {
  topic: InterviewTopic;
  activity: InterviewTopicActivityRecord;
  nextTopic: InterviewTopic | null;
  onBackToPrep: () => void;
  onSelectTopic: (topicId: string) => void;
  onNavigate: (route: AppRoute) => void;
  onTopicOpened: (topicId: string) => void;
  onToggleReviewed: (topicId: string) => void;
  onSavePracticeAnswer: (topicId: string, questionId: string, answerText: string) => Promise<void>;
  onSaveQuizResult: (topicId: string, score: number, total: number) => Promise<void>;
}

type DetailTab = 'learn' | 'questions' | 'practice' | 'quiz';

export const InterviewTopicDetailView: React.FC<InterviewTopicDetailViewProps> = ({
  topic,
  activity,
  nextTopic,
  onBackToPrep,
  onSelectTopic,
  onNavigate,
  onTopicOpened,
  onToggleReviewed,
  onSavePracticeAnswer,
  onSaveQuizResult,
}) => {
  const [activeTab, setActiveTab] = useState<DetailTab>('learn');

  // Practice Mode state
  const [selectedQuestionId, setSelectedQuestionId] = useState<string>(
    topic.importantQuestions[0]?.id ?? ''
  );
  const [draftAnswers, setDraftAnswers] = useState<Record<string, string>>(
    () => activity.savedAnswers || {}
  );
  const [revealedSampleIds, setRevealedSampleIds] = useState<Record<string, boolean>>({});
  const [savingPractice, setSavingPractice] = useState(false);
  const [practiceStatusMessage, setPracticeStatusMessage] = useState<string | null>(null);

  // Quiz state
  const [selectedOptions, setSelectedOptions] = useState<Record<string, number>>({});
  const [checkedQuestions, setCheckedQuestions] = useState<Record<string, boolean>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [savingQuiz, setSavingQuiz] = useState(false);
  const [lastSubmittedScore, setLastSubmittedScore] = useState<number | null>(null);

  // Sync local draft state and notify backend when opening a topic
  useEffect(() => {
    setActiveTab('learn');
    setSelectedQuestionId(topic.importantQuestions[0]?.id ?? '');
    setDraftAnswers(activity.savedAnswers || {});
    setRevealedSampleIds({});
    setPracticeStatusMessage(null);
    setSelectedOptions({});
    setCheckedQuestions({});
    setQuizSubmitted(false);
    setLastSubmittedScore(null);
    onTopicOpened(topic.id);
    // Only reset/fire visit on topic.id change
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [topic.id]);

  // Merge newly persisted answers if updated from backend
  useEffect(() => {
    setDraftAnswers((prev) => ({
      ...activity.savedAnswers,
      ...prev,
    }));
  }, [activity.savedAnswers]);

  const activePracticeQuestion =
    topic.importantQuestions.find((q) => q.id === selectedQuestionId) ||
    topic.importantQuestions[0];

  const savedQuestionIds = new Set(
    Object.entries(activity.savedAnswers || {})
      .filter(([, txt]) => typeof txt === 'string' && txt.trim().length > 0)
      .map(([qid]) => qid)
  );
  for (const qid of activity.practicedQuestionIds || []) {
    savedQuestionIds.add(qid);
  }
  const practicedCount = topic.importantQuestions.filter((q) =>
    savedQuestionIds.has(q.id)
  ).length;

  const handleSaveCurrentPracticeAnswer = async () => {
    if (!activePracticeQuestion) return;
    const text = draftAnswers[activePracticeQuestion.id] ?? '';
    setSavingPractice(true);
    setPracticeStatusMessage(null);
    try {
      await onSavePracticeAnswer(topic.id, activePracticeQuestion.id, text);
      setPracticeStatusMessage(
        text.trim().length > 0
          ? 'Your practice answer has been saved to your account.'
          : 'Cleared saved answer for this question.'
      );
    } finally {
      setSavingPractice(false);
    }
  };

  const handleSelectQuizOption = (questionId: string, optionIndex: number) => {
    if (quizSubmitted || checkedQuestions[questionId]) return;
    setSelectedOptions((prev) => ({ ...prev, [questionId]: optionIndex }));
    setCheckedQuestions((prev) => ({ ...prev, [questionId]: true }));
  };

  const allQuizAnswered = topic.quizQuestions.every(
    (q) => typeof selectedOptions[q.id] === 'number'
  );

  const computedQuizScore = topic.quizQuestions.reduce((acc, q) => {
    return acc + (selectedOptions[q.id] === q.correctIndex ? 1 : 0);
  }, 0);

  const handleSubmitTopicQuiz = async () => {
    if (!allQuizAnswered || quizSubmitted) return;
    setSavingQuiz(true);
    try {
      const score = computedQuizScore;
      const total = topic.quizQuestions.length;
      setLastSubmittedScore(score);
      setQuizSubmitted(true);
      await onSaveQuizResult(topic.id, score, total);
    } finally {
      setSavingQuiz(false);
    }
  };

  const handleRetryQuiz = () => {
    setSelectedOptions({});
    setCheckedQuestions({});
    setQuizSubmitted(false);
    setLastSubmittedScore(null);
  };

  const levelTextClass = (level: InterviewTopic['importantQuestions'][number]['level']) => {
    if (level === 'Beginner') return 'text-emerald-700 dark:text-emerald-400';
    if (level === 'Intermediate') return 'text-[#1D4ED8] dark:text-sky-400';
    return 'text-[#0F294A] dark:text-amber-300';
  };

  return (
    <div className="space-y-6">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToPrep}
          className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-bold rounded-xl bg-white dark:bg-slate-900 border border-blue-100 dark:border-slate-800 hover:bg-blue-50 dark:hover:bg-slate-800 text-[#0F294A] dark:text-slate-100 shadow-2xs transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="w-4 h-4 text-[#1D4ED8] dark:text-sky-400" />
          <span>Back to Interview Preparation</span>
        </button>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => onToggleReviewed(topic.id)}
            className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              activity.reviewed
                ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800'
                : 'bg-white dark:bg-slate-900 text-[#0F294A] dark:text-slate-100 border-blue-200 dark:border-slate-700 hover:bg-blue-50 dark:hover:bg-slate-800'
            }`}
          >
            {activity.reviewed ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                <span>Reviewed</span>
              </>
            ) : (
              <>
                <Circle className="w-4 h-4" />
                <span>Mark as Reviewed</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => onNavigate('/ai-interviewer')}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl bg-[#0F294A] hover:bg-[#173B6B] text-white shadow-xs transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Bot className="w-4 h-4 text-sky-300" />
            <span>Meet Your AI Interviewer</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Topic Header & Section Navigation */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-blue-100 dark:border-slate-800 p-6 shadow-xs space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span className="font-semibold text-[#1D4ED8] dark:text-sky-400">
                {topic.track} Interviews
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                <Clock className="w-3.5 h-3.5" />
                {topic.estimatedTime}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">
                {topic.importantQuestions.length} Important Questions
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">
                {topic.quizQuestions.length} Quiz Questions
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0F294A] dark:text-white tracking-tight">
              {topic.title}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {topic.shortDescription}
            </p>
          </div>

          {/* Honest Live Topic Progress Summary */}
          <div className="flex flex-wrap lg:flex-col items-start lg:items-end gap-2 text-xs font-mono tabular-nums text-slate-600 dark:text-slate-300 shrink-0 pt-1">
            <div>
              Status:{' '}
              <span
                className={
                  activity.reviewed
                    ? 'font-bold text-emerald-700 dark:text-emerald-400'
                    : 'font-semibold text-[#0F294A] dark:text-sky-300'
                }
              >
                {activity.reviewed ? 'Reviewed' : 'In Progress'}
              </span>
            </div>
            <div>
              Practiced:{' '}
              <span className="font-bold text-[#0F294A] dark:text-white">
                {practicedCount} / {topic.importantQuestions.length}
              </span>
            </div>
            <div>
              Topic Quiz:{' '}
              <span className="font-bold text-[#0F294A] dark:text-white">
                {activity.quizCompleted && activity.bestQuizScore !== null
                  ? `Best ${activity.bestQuizScore}/${activity.quizTotal}`
                  : 'Not attempted'}
              </span>
            </div>
          </div>
        </div>

        {/* Workspace Mode Tabs */}
        <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-slate-100 dark:border-slate-800">
          {(
            [
              {
                id: 'learn' as DetailTab,
                label: 'Overview & Study Material',
                icon: <BookOpen className="w-3.5 h-3.5" />,
              },
              {
                id: 'questions' as DetailTab,
                label: `Important Questions (${topic.importantQuestions.length})`,
                icon: <HelpCircle className="w-3.5 h-3.5" />,
              },
              {
                id: 'practice' as DetailTab,
                label: `Practice Mode (${practicedCount}/${topic.importantQuestions.length})`,
                icon: <PenLine className="w-3.5 h-3.5" />,
              },
              {
                id: 'quiz' as DetailTab,
                label: `Topic Quiz (${topic.quizQuestions.length})`,
                icon: <CheckCircle2 className="w-3.5 h-3.5" />,
              },
            ] as const
          ).map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#0F294A] text-white shadow-xs'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-slate-700'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* SECTION A & B: Topic Overview + Study Material */}
      {activeTab === 'learn' && (
        <div className="space-y-6">
          {/* A. Topic Overview */}
          <section className="rounded-2xl bg-white dark:bg-slate-900 border border-blue-100 dark:border-slate-800 p-6 shadow-xs space-y-5">
            <div className="border-b border-slate-100 dark:border-slate-800 pb-3">
              <h2 className="text-lg font-bold text-[#0F294A] dark:text-white">
                Topic Overview
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8] dark:text-sky-400">
                  What This Topic Means
                </h3>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {topic.overview.meaning}
                </p>
              </div>

              <div className="space-y-1.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8] dark:text-sky-400">
                  Why Interviewers Ask About It
                </h3>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {topic.overview.whyAsked}
                </p>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F294A] dark:text-sky-300">
                What You Should Learn
              </h3>
              <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                {topic.overview.whatToLearn.map((goal) => (
                  <li key={goal} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#1D4ED8] dark:text-sky-400 shrink-0 mt-0.5" />
                    <span>{goal}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* B. Structured Study Material */}
          <section className="rounded-2xl bg-white dark:bg-slate-900 border border-blue-100 dark:border-slate-800 p-6 shadow-xs space-y-6">
            <div className="border-b border-slate-100 dark:border-slate-800 pb-3">
              <h2 className="text-lg font-bold text-[#0F294A] dark:text-white">
                Study Material
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Structured concepts and practical examples to build interview clarity.
              </p>
            </div>

            <div className="space-y-8">
              {topic.studySections.map((section, sIdx) => (
                <div
                  key={section.title}
                  className={
                    sIdx > 0 ? 'pt-6 border-t border-slate-100 dark:border-slate-800 space-y-4' : 'space-y-4'
                  }
                >
                  <div>
                    <h3 className="text-base font-bold text-[#0F294A] dark:text-white">
                      {sIdx + 1}. {section.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {section.summary}
                    </p>
                  </div>

                  <div className="space-y-5 pl-0 sm:pl-3">
                    {section.subsections.map((sub) => (
                      <div key={sub.heading} className="space-y-2.5">
                        <h4 className="text-sm font-bold text-[#1D4ED8] dark:text-sky-400">
                          {sub.heading}
                        </h4>
                        <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                          {sub.explanation}
                        </p>

                        {sub.keyPoints && sub.keyPoints.length > 0 && (
                          <ul className="space-y-1.5 text-sm text-slate-600 dark:text-slate-400 pt-1">
                            {sub.keyPoints.map((kp) => (
                              <li key={kp} className="flex items-start gap-2">
                                <span className="text-[#1D4ED8] dark:text-sky-400 font-bold">
                                  •
                                </span>
                                <span>{kp}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                        {sub.example && (
                          <div className="mt-2 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 p-4 space-y-1.5">
                            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                              {sub.example.label}
                            </div>
                            <pre className="text-xs sm:text-sm font-mono whitespace-pre-wrap text-slate-800 dark:text-slate-200 leading-relaxed">
                              {sub.example.content}
                            </pre>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Next step: review Beginner-to-Advanced interview questions or jump straight into Practice Mode.
              </span>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setActiveTab('questions')}
                  className="px-4 py-2 rounded-xl border border-blue-200 dark:border-slate-700 text-xs font-bold text-[#0F294A] dark:text-white hover:bg-blue-50 dark:hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  View Important Questions →
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('practice')}
                  className="px-4 py-2 rounded-xl bg-[#0F294A] hover:bg-[#173B6B] text-white text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Open Practice Mode →
                </button>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* SECTION C: Important Interview Questions (Beginner -> Intermediate -> Advanced) */}
      {activeTab === 'questions' && (
        <section className="space-y-4">
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-blue-100 dark:border-slate-800 p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-[#0F294A] dark:text-white">
                Important Interview Questions
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Ordered from Beginner to Advanced with sample answers and interviewer reasoning.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveTab('practice')}
              className="px-4 py-2 rounded-xl bg-[#0F294A] hover:bg-[#173B6B] text-white text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Draft Your Own Answers in Practice Mode →
            </button>
          </div>

          <div className="space-y-4">
            {topic.importantQuestions.map((q, index) => (
              <article
                key={q.id}
                className="rounded-2xl bg-white dark:bg-slate-900 border border-blue-100 dark:border-slate-800 p-6 shadow-xs space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                    <span>Question {index + 1}</span>
                    <span aria-hidden="true">·</span>
                    <span className={`font-sans font-bold ${levelTextClass(q.level)}`}>
                      {q.level}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedQuestionId(q.id);
                      setActiveTab('practice');
                    }}
                    className="text-xs font-bold text-[#1D4ED8] dark:text-sky-400 hover:underline cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Practice This Question →
                  </button>
                </div>

                <h3 className="text-base font-bold text-[#0F294A] dark:text-white leading-snug">
                  {q.question}
                </h3>

                <div className="space-y-2 pt-1">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Sample Answer
                  </div>
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-wrap">
                    {q.sampleAnswer}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-1">
                  <div className="text-xs font-bold text-[#1D4ED8] dark:text-sky-400">
                    Why This Answer Works
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {q.whyItWorks}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* SECTION D: Practice Mode */}
      {activeTab === 'practice' && activePracticeQuestion && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Question Selector Sidebar */}
          <aside className="lg:col-span-4 rounded-2xl bg-white dark:bg-slate-900 border border-blue-100 dark:border-slate-800 p-4 shadow-xs space-y-2">
            <div className="px-2 py-1 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Select Question to Practice
            </div>
            {topic.importantQuestions.map((q, idx) => {
              const isSelected = q.id === activePracticeQuestion.id;
              const isPracticed = savedQuestionIds.has(q.id);
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => {
                    setSelectedQuestionId(q.id);
                    setPracticeStatusMessage(null);
                  }}
                  className={`w-full text-left p-3 rounded-xl border transition-colors cursor-pointer space-y-1 ${
                    isSelected
                      ? 'bg-[#0F294A] border-[#0F294A] text-white'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono tabular-nums">
                    <span className={isSelected ? 'text-sky-200' : 'text-slate-500'}>
                      Q{idx + 1} · {q.level}
                    </span>
                    <span
                      className={`font-sans font-semibold ${
                        isPracticed
                          ? isSelected
                            ? 'text-emerald-300'
                            : 'text-emerald-700 dark:text-emerald-400'
                          : isSelected
                          ? 'text-slate-300'
                          : 'text-slate-400'
                      }`}
                    >
                      {isPracticed ? 'Saved' : 'Unanswered'}
                    </span>
                  </div>
                  <div className="text-xs font-semibold line-clamp-2 leading-snug">
                    {q.question}
                  </div>
                </button>
              );
            })}
          </aside>

          {/* Practice Workspace */}
          <div className="lg:col-span-8 rounded-2xl bg-white dark:bg-slate-900 border border-blue-100 dark:border-slate-800 p-6 shadow-xs space-y-5">
            <div className="space-y-1.5 border-b border-slate-100 dark:border-slate-800 pb-4">
              <div className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                Practice Prompt ·{' '}
                <span className={`font-sans font-bold ${levelTextClass(activePracticeQuestion.level)}`}>
                  {activePracticeQuestion.level}
                </span>
              </div>
              <h2 className="text-lg font-bold text-[#0F294A] dark:text-white leading-snug">
                {activePracticeQuestion.question}
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Hint: {activePracticeQuestion.promptHint}
              </p>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="practice-answer-input"
                className="block text-xs font-bold text-slate-700 dark:text-slate-300"
              >
                Your Answer Draft (Write how you would speak it in an interview)
              </label>
              <textarea
                id="practice-answer-input"
                rows={7}
                value={draftAnswers[activePracticeQuestion.id] ?? ''}
                onChange={(e) => {
                  const val = e.target.value;
                  setDraftAnswers((prev) => ({
                    ...prev,
                    [activePracticeQuestion.id]: val,
                  }));
                  setPracticeStatusMessage(null);
                }}
                placeholder="Write your structured answer here before revealing the sample answer..."
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-4 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#3B82F6] leading-relaxed"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  disabled={savingPractice}
                  onClick={handleSaveCurrentPracticeAnswer}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0F294A] hover:bg-[#173B6B] disabled:opacity-60 text-white text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>{savingPractice ? 'Saving...' : 'Save Answer'}</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setRevealedSampleIds((prev) => ({
                      ...prev,
                      [activePracticeQuestion.id]: !prev[activePracticeQuestion.id],
                    }))
                  }
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-blue-200 dark:border-slate-700 hover:bg-blue-50 dark:hover:bg-slate-800 text-[#0F294A] dark:text-slate-100 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {revealedSampleIds[activePracticeQuestion.id] ? (
                    <>
                      <EyeOff className="w-3.5 h-3.5 text-[#1D4ED8] dark:text-sky-400" />
                      <span>Hide Sample Answer</span>
                    </>
                  ) : (
                    <>
                      <Eye className="w-3.5 h-3.5 text-[#1D4ED8] dark:text-sky-400" />
                      <span>Show Sample Answer</span>
                    </>
                  )}
                </button>
              </div>

              {practiceStatusMessage && (
                <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  {practiceStatusMessage}
                </span>
              )}
            </div>

            {revealedSampleIds[activePracticeQuestion.id] && (
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-4">
                <div className="rounded-xl bg-blue-50/70 dark:bg-slate-800/70 border border-blue-100 dark:border-slate-700 p-4 space-y-2">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8] dark:text-sky-400">
                    Sample Answer for Comparison
                  </div>
                  <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed whitespace-pre-wrap">
                    {activePracticeQuestion.sampleAnswer}
                  </p>
                </div>

                <div className="space-y-1">
                  <div className="text-xs font-bold text-[#0F294A] dark:text-sky-300">
                    Self-Check Criteria (Why This Answer Works)
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {activePracticeQuestion.whyItWorks}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* SECTION E: Topic Quiz */}
      {activeTab === 'quiz' && (
        <section className="rounded-2xl bg-white dark:bg-slate-900 border border-blue-100 dark:border-slate-800 p-6 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
            <div>
              <h2 className="text-lg font-bold text-[#0F294A] dark:text-white">
                {topic.title} — Topic Quiz
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Answer all {topic.quizQuestions.length} quick checks to confirm core understanding and record your quiz score.
              </p>
            </div>

            {activity.quizCompleted && activity.bestQuizScore !== null && (
              <div className="text-xs font-mono tabular-nums text-slate-600 dark:text-slate-300">
                Saved Best: <span className="font-bold text-[#0F294A] dark:text-sky-300">{activity.bestQuizScore}/{activity.quizTotal}</span>{' '}
                · Attempts: <span className="font-bold">{activity.quizAttempts}</span>
              </div>
            )}
          </div>

          <div className="space-y-6">
            {topic.quizQuestions.map((qq, qIndex) => {
              const chosen = selectedOptions[qq.id];
              const isRevealed = Boolean(checkedQuestions[qq.id] || quizSubmitted);
              const isCorrect = chosen === qq.correctIndex;

              return (
                <div
                  key={qq.id}
                  className={
                    qIndex > 0 ? 'pt-6 border-t border-slate-100 dark:border-slate-800 space-y-3' : 'space-y-3'
                  }
                >
                  <div className="text-sm font-bold text-[#0F294A] dark:text-white">
                    {qIndex + 1}. {qq.question}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {qq.options.map((opt, optIdx) => {
                      const isPicked = chosen === optIdx;
                      const isRightOption = qq.correctIndex === optIdx;

                      let btnStyle =
                        'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:border-[#3B82F6] hover:bg-blue-50/40 dark:hover:bg-slate-800';

                      if (isRevealed) {
                        if (isRightOption) {
                          btnStyle =
                            'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 font-semibold';
                        } else if (isPicked && !isRightOption) {
                          btnStyle =
                            'border-rose-400 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200';
                        } else {
                          btnStyle =
                            'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 text-slate-500';
                        }
                      }

                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={isRevealed}
                          onClick={() => handleSelectQuizOption(qq.id, optIdx)}
                          className={`text-left px-4 py-3 rounded-xl border text-xs sm:text-sm transition-colors ${
                            isRevealed ? 'cursor-default' : 'cursor-pointer'
                          } ${btnStyle}`}
                        >
                          <span className="font-mono font-bold mr-2">
                            {String.fromCharCode(65 + optIdx)}.
                          </span>
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>

                  {isRevealed && (
                    <div
                      className={`text-xs sm:text-sm rounded-xl p-3.5 border ${
                        isCorrect
                          ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-900 text-emerald-900 dark:text-emerald-200'
                          : 'bg-rose-50/70 dark:bg-rose-950/30 border-rose-200 dark:border-rose-900 text-rose-900 dark:text-rose-200'
                      }`}
                    >
                      <span className="font-bold mr-1.5">
                        {isCorrect ? 'Correct:' : `Correct Answer is ${String.fromCharCode(65 + qq.correctIndex)}:`}
                      </span>
                      <span>{qq.explanation}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Quiz Footer */}
          <div className="pt-5 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
            {quizSubmitted && lastSubmittedScore !== null ? (
              <div className="space-y-1">
                <div className="text-base font-extrabold text-[#0F294A] dark:text-white font-mono tabular-nums">
                  Final Score: {lastSubmittedScore} / {topic.quizQuestions.length} (
                  {Math.round((lastSubmittedScore / topic.quizQuestions.length) * 100)}%)
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Your quiz completion and score have been saved to your student progress.
                </p>
              </div>
            ) : (
              <div className="text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                Answered {Object.keys(selectedOptions).length} / {topic.quizQuestions.length} questions
              </div>
            )}

            <div className="flex items-center gap-2.5">
              {(quizSubmitted || Object.keys(selectedOptions).length > 0) && (
                <button
                  type="button"
                  onClick={handleRetryQuiz}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Retry Quiz</span>
                </button>
              )}

              {!quizSubmitted && (
                <button
                  type="button"
                  disabled={!allQuizAnswered || savingQuiz}
                  onClick={handleSubmitTopicQuiz}
                  className="px-5 py-2.5 rounded-xl bg-[#0F294A] hover:bg-[#173B6B] disabled:opacity-50 disabled:cursor-not-allowed text-white text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {savingQuiz ? 'Saving Result...' : 'Finish & Save Quiz Score'}
                </button>
              )}
            </div>
          </div>
        </section>
      )}

      {/* SECTION F: Completion & Navigation Footer */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-blue-100 dark:border-slate-800 p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="text-sm font-bold text-[#0F294A] dark:text-white">
            Topic Completion Summary
          </div>
          <div className="text-xs text-slate-600 dark:text-slate-400 font-mono tabular-nums flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span>Opened: {activity.opened ? 'Yes' : 'Recording'}</span>
            <span aria-hidden="true">·</span>
            <span>
              Practice: {practicedCount}/{topic.importantQuestions.length} saved
            </span>
            <span aria-hidden="true">·</span>
            <span>
              Quiz:{' '}
              {activity.quizCompleted && activity.bestQuizScore !== null
                ? `${activity.bestQuizScore}/${activity.quizTotal}`
                : 'Pending'}
            </span>
            <span aria-hidden="true">·</span>
            <span>Reviewed: {activity.reviewed ? 'Yes' : 'No'}</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => onToggleReviewed(topic.id)}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              activity.reviewed
                ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800'
                : 'bg-blue-50 dark:bg-slate-800 text-[#0F294A] dark:text-slate-100 border-blue-200 dark:border-slate-700 hover:bg-blue-100 dark:hover:bg-slate-700'
            }`}
          >
            {activity.reviewed ? (
              <>
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Marked Reviewed</span>
              </>
            ) : (
              <>
                <Circle className="w-3.5 h-3.5" />
                <span>Mark as Reviewed</span>
              </>
            )}
          </button>

          {nextTopic && (
            <button
              type="button"
              onClick={() => onSelectTopic(nextTopic.id)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0F294A] hover:bg-[#173B6B] text-white text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Next: {nextTopic.title}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
