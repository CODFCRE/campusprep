import React, { useMemo, useState } from 'react';
import {
  AppRoute,
  InterviewTopic,
  InterviewTopicActivityRecord,
  InterviewTrack,
} from '../../types';
import {
  INTERVIEW_PREP_TOPICS,
  INTERVIEW_TRACKS,
  computeInterviewPrepSummary,
  resolveTopicActivity,
} from '../../data/interviewPrepData';
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  Briefcase,
  CheckCircle2,
  Circle,
  Clock,
  Cpu,
  FileText,
  MessageSquare,
} from 'lucide-react';

interface InterviewPrepViewProps {
  completedModuleIds: string[];
  topicProgressMap?: Record<string, InterviewTopicActivityRecord>;
  onToggleModuleCompleted: (moduleId: string) => void;
  onOpenTopic: (topicId: string) => void;
  onNavigate: (route: AppRoute) => void;
}

type TrackFilter = 'All' | InterviewTrack;

export const InterviewPrepView: React.FC<InterviewPrepViewProps> = ({
  completedModuleIds,
  topicProgressMap,
  onToggleModuleCompleted,
  onOpenTopic,
  onNavigate,
}) => {
  const [selectedTrack, setSelectedTrack] = useState<TrackFilter>('All');

  const tracks: { id: TrackFilter; label: string }[] = [
    { id: 'All', label: 'All Tracks' },
    { id: 'HR', label: 'HR Interviews' },
    { id: 'Technical', label: 'Technical Interviews' },
    { id: 'Project', label: 'Project Interviews' },
    { id: 'Resume', label: 'Resume Interviews' },
  ];

  const summary = useMemo(
    () => computeInterviewPrepSummary(completedModuleIds, topicProgressMap),
    [completedModuleIds, topicProgressMap]
  );

  const filteredTopics = useMemo(
    () =>
      selectedTrack === 'All'
        ? INTERVIEW_PREP_TOPICS
        : INTERVIEW_PREP_TOPICS.filter((topic) => topic.track === selectedTrack),
    [selectedTrack]
  );

  const hasAnyInterviewPrepActivity =
    summary.openedTopics > 0 ||
    summary.reviewedTopics > 0 ||
    summary.practicedQuestions > 0 ||
    summary.quizzesCompleted > 0;

  const getTrackIcon = (track: InterviewTopic['track']) => {
    switch (track) {
      case 'HR':
        return <MessageSquare className="w-4 h-4 text-[#1D4ED8] dark:text-sky-400 shrink-0" />;
      case 'Technical':
        return <Cpu className="w-4 h-4 text-[#1D4ED8] dark:text-sky-400 shrink-0" />;
      case 'Project':
        return <Briefcase className="w-4 h-4 text-[#1D4ED8] dark:text-sky-400 shrink-0" />;
      case 'Resume':
        return <FileText className="w-4 h-4 text-[#1D4ED8] dark:text-sky-400 shrink-0" />;
    }
  };

  const getTopicProgressSummary = (topic: InterviewTopic) => {
    const activity = resolveTopicActivity(topic.id, completedModuleIds, topicProgressMap);
    const validQIds = new Set(topic.importantQuestions.map((q) => q.id));
    const practicedSet = new Set(
      activity.practicedQuestionIds.filter((qid) => validQIds.has(qid))
    );
    for (const [qid, text] of Object.entries(activity.savedAnswers)) {
      if (validQIds.has(qid) && typeof text === 'string' && text.trim().length > 0) {
        practicedSet.add(qid);
      }
    }
    const practicedCount = practicedSet.size;
    const totalQuestions = topic.importantQuestions.length;

    let stepScore = 0;
    if (activity.opened || activity.reviewed) stepScore += 1;
    if (practicedCount > 0) stepScore += 1;
    if (activity.quizCompleted) stepScore += 1;
    if (activity.reviewed) stepScore += 1;
    const progressPercent = Math.round((stepScore / 4) * 100);

    const statusParts: string[] = [];
    if (activity.reviewed) {
      statusParts.push('Reviewed');
    } else if (activity.opened) {
      statusParts.push('Opened');
    } else {
      statusParts.push('Not started');
    }

    if (practicedCount > 0) {
      statusParts.push(`${practicedCount}/${totalQuestions} practiced`);
    }
    if (activity.quizCompleted && activity.bestQuizScore !== null && activity.quizTotal > 0) {
      statusParts.push(`Quiz ${activity.bestQuizScore}/${activity.quizTotal}`);
    }

    return {
      activity,
      practicedCount,
      progressPercent,
      statusLine: statusParts.join(' · '),
    };
  };

  return (
    <div className="space-y-6">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-bold rounded-xl bg-white dark:bg-slate-900 border border-blue-100 dark:border-slate-800 hover:bg-blue-50 dark:hover:bg-slate-800 text-[#0F294A] dark:text-slate-100 shadow-2xs transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="w-4 h-4 text-[#1D4ED8] dark:text-sky-400" />
          <span>Back to Home</span>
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

      {/* Header + 5 Filter Tabs + Category Progress */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-blue-100 dark:border-slate-800 p-6 shadow-xs space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold text-[#0F294A] dark:text-white tracking-tight">
              Interview Preparation
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              Open any topic to read structured study material, review progressive Q&amp;As, draft practice answers, and complete topic quizzes.
            </p>
          </div>
          <div className="text-xs font-mono tabular-nums text-slate-600 dark:text-slate-300 bg-blue-50 dark:bg-slate-800 px-3.5 py-2 rounded-xl border border-blue-100 dark:border-slate-700 shrink-0">
            {summary.reviewedTopics} / {summary.totalTopics} Topics Reviewed
          </div>
        </div>

        {/* Real Student Progress Across the 4 Categories */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 pt-2 border-t border-slate-100 dark:border-slate-800">
          {INTERVIEW_TRACKS.map((trackMeta) => {
            const tStat = summary.byTrack[trackMeta.id];
            const completionPct =
              tStat.totalTopics > 0
                ? Math.round((tStat.reviewedTopics / tStat.totalTopics) * 100)
                : 0;
            const isSelectedTrack = selectedTrack === trackMeta.id;

            return (
              <button
                key={trackMeta.id}
                type="button"
                onClick={() => setSelectedTrack(trackMeta.id)}
                className={`text-left p-4 rounded-xl border transition-colors cursor-pointer space-y-2.5 ${
                  isSelectedTrack
                    ? 'border-[#1D4ED8] bg-blue-50/70 dark:bg-blue-950/30 dark:border-sky-500'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 hover:border-blue-300 dark:hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F294A] dark:text-white">
                    {getTrackIcon(trackMeta.id)}
                    <span>{trackMeta.label}</span>
                  </span>
                  <span className="text-xs font-mono font-bold tabular-nums text-[#1D4ED8] dark:text-sky-400">
                    {tStat.reviewedTopics}/{tStat.totalTopics}
                  </span>
                </div>

                <div className="w-full bg-slate-200 dark:bg-slate-700 h-1.5 rounded-full overflow-hidden">
                  <div
                    className="bg-[#0F294A] dark:bg-sky-400 h-full rounded-full transition-all duration-300"
                    style={{ width: `${completionPct}%` }}
                  />
                </div>

                <div className="text-[11px] font-mono tabular-nums text-slate-600 dark:text-slate-400 flex flex-wrap gap-x-2 gap-y-0.5">
                  <span>{tStat.openedTopics} opened</span>
                  <span aria-hidden="true">·</span>
                  <span>{tStat.savedAnswersCount} answers</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {tStat.quizzesCompleted > 0 && tStat.averageQuizPercent !== null
                      ? `${tStat.quizzesCompleted} quiz (${tStat.averageQuizPercent}%)`
                      : '0 quizzes'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Overall Honest Progress Strip */}
        <div className="text-xs text-slate-600 dark:text-slate-400 flex flex-wrap items-center justify-between gap-2 pt-1">
          {hasAnyInterviewPrepActivity ? (
            <div className="font-mono tabular-nums flex flex-wrap items-center gap-x-3 gap-y-1">
              <span>Topics opened: {summary.openedTopics}/{summary.totalTopics}</span>
              <span aria-hidden="true">·</span>
              <span>Questions practiced: {summary.practicedQuestions}/{summary.totalQuestions}</span>
              <span aria-hidden="true">·</span>
              <span>Saved answers: {summary.savedAnswersCount}</span>
              <span aria-hidden="true">·</span>
              <span>
                Quizzes completed: {summary.quizzesCompleted}/{summary.totalTopics}
                {summary.averageQuizPercent !== null ? ` (Avg ${summary.averageQuizPercent}%)` : ''}
              </span>
            </div>
          ) : (
            <span>
              No interview preparation progress recorded yet. Click any topic card below to start studying, practicing answers, and taking topic quizzes.
            </span>
          )}
        </div>

        {/* Track Filter Buttons (Exact 5 Tabs Preserved) */}
        <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
          {tracks.map((track) => {
            const count =
              track.id === 'All'
                ? INTERVIEW_PREP_TOPICS.length
                : INTERVIEW_PREP_TOPICS.filter((t) => t.track === track.id).length;
            return (
              <button
                key={track.id}
                type="button"
                onClick={() => setSelectedTrack(track.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  selectedTrack === track.id
                    ? 'bg-[#0F294A] text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-slate-700'
                }`}
              >
                {track.label} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Topic Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredTopics.map((topic) => {
          const { activity, progressPercent, statusLine } = getTopicProgressSummary(topic);

          return (
            <article
              key={topic.id}
              onClick={() => onOpenTopic(topic.id)}
              className="group rounded-2xl bg-white dark:bg-slate-900 border border-blue-100 dark:border-slate-800 hover:border-[#3B82F6] dark:hover:border-sky-500 p-5 shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                {/* Category + Time + Mark Reviewed */}
                <div className="flex items-start justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                    {getTrackIcon(topic.track)}
                    <span className="font-semibold text-[#0F294A] dark:text-sky-300">
                      {topic.track} Interview
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                      <Clock className="w-3 h-3" />
                      {topic.estimatedTime}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleModuleCompleted(topic.id);
                    }}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer shrink-0 whitespace-nowrap ${
                      activity.reviewed
                        ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                        : 'bg-blue-50 dark:bg-slate-800 text-[#0F294A] dark:text-slate-200 hover:bg-blue-100 dark:hover:bg-slate-700'
                    }`}
                  >
                    {activity.reviewed ? (
                      <>
                        <CheckCircle2 className="w-3 h-3" />
                        <span>Reviewed</span>
                      </>
                    ) : (
                      <>
                        <Circle className="w-3 h-3" />
                        <span>Mark Reviewed</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Title + Short Description */}
                <div>
                  <h2 className="text-base font-bold text-[#0F294A] dark:text-white group-hover:text-[#1D4ED8] dark:group-hover:text-sky-400 transition-colors">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenTopic(topic.id);
                      }}
                      className="text-left focus:outline-none focus-visible:underline cursor-pointer"
                    >
                      {topic.title}
                    </button>
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed line-clamp-3">
                    {topic.shortDescription}
                  </p>
                </div>
              </div>

              {/* Metadata & Study Progress Footer */}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
                <div className="flex items-center justify-between text-[11px] font-mono tabular-nums text-slate-500 dark:text-slate-400">
                  <span>{topic.importantQuestions.length} Important Questions</span>
                  <span className="font-semibold text-[#0F294A] dark:text-sky-300">
                    {progressPercent}%
                  </span>
                </div>

                <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      activity.reviewed
                        ? 'bg-emerald-600 dark:bg-emerald-400'
                        : 'bg-[#1D4ED8] dark:bg-sky-400'
                    }`}
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>

                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="text-slate-500 dark:text-slate-400 truncate">
                    {statusLine}
                  </span>
                  <span className="inline-flex items-center gap-1 font-bold text-[#1D4ED8] dark:text-sky-400 whitespace-nowrap shrink-0">
                    <span>Open Topic</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
