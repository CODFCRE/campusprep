import React from 'react';
import {
  AppRoute,
  DashboardSection,
  RegisteredUser,
  StudentAchievement,
  StudentProgressData,
} from '../../types';
import {
  C_PROBLEMS_DATASET,
  READY_C_PROBLEMS,
  getCQuestionStats,
} from '../../data/cProblemsDataset';
import { COMPANY_GUIDES } from '../../data/companyGuidesData';
import {
  INTERVIEW_PREP_TOPICS,
  INTERVIEW_TRACKS,
  computeInterviewPrepSummary,
} from '../../data/interviewPrepData';
import { PerformanceAreaChart } from '../charts/PerformanceAreaChart';
import { ReadinessRadarChart } from '../charts/ReadinessRadarChart';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BarChart2,
  Bot,
  Brain,
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  Code2,
  Compass,
  FolderKanban,
  GraduationCap,
  MessageSquare,
  Target,
  Trash2,
  TrendingUp,
} from 'lucide-react';

interface StudentDashboardProps {
  user: RegisteredUser;
  progress: StudentProgressData;
  achievements: StudentAchievement[];
  activeSection: DashboardSection;
  onSelectSection: (section: DashboardSection) => void;
  onNavigate: (route: AppRoute) => void;
  onRemoveTargetCompany: (companyName: string) => void;
}

export const StudentDashboard: React.FC<StudentDashboardProps> = ({
  user,
  progress,
  achievements,
  activeSection,
  onSelectSection,
  onNavigate,
  onRemoveTargetCompany,
}) => {
  const {
    aptitudeAttempts,
    solvedProblemIds,
    interviewReports,
    interviewPrepCompletedIds,
  } = progress;

  const targetCompanies = Array.isArray(user.targetCompanies) ? user.targetCompanies : [];
  const skills = Array.isArray(user.skills) ? user.skills : [];

  const prepSummary = computeInterviewPrepSummary(
    interviewPrepCompletedIds,
    progress.interviewTopicProgress
  );

  const totalActivities =
    aptitudeAttempts.length +
    solvedProblemIds.length +
    interviewReports.length +
    prepSummary.reviewedTopics +
    prepSummary.practicedQuestions +
    prepSummary.quizzesCompleted;

  const hasAnyActivity = totalActivities > 0 || prepSummary.openedTopics > 0;

  // Compute honest overall progress percentage strictly from real activity milestones
  // Weights (25% each across 4 real pillars):
  // - Aptitude: up to 5 tests -> 25%
  // - Coding: up to 10 solved problems -> 25%
  // - Interview Prep: reviewed topics / total 33 topics -> 25%
  // - AI Mock Interview: up to 2 interviews -> 25%
  const aptitudeProgress = Math.min(25, Math.round((aptitudeAttempts.length / 5) * 25));
  const codingProgress = Math.min(25, Math.round((solvedProblemIds.length / 10) * 25));
  const prepProgress =
    prepSummary.totalTopics > 0
      ? Math.round((prepSummary.reviewedTopics / prepSummary.totalTopics) * 25)
      : 0;
  const interviewProgress = Math.min(25, Math.round((interviewReports.length / 2) * 25));
  const overallProgressPercent = hasAnyActivity
    ? aptitudeProgress + codingProgress + prepProgress + interviewProgress
    : 0;

  // Real averages (only when data exists)
  const avgAptitudeScore =
    aptitudeAttempts.length > 0
      ? Math.round(
          aptitudeAttempts.reduce((sum, a) => sum + a.scorePercent, 0) /
            aptitudeAttempts.length
        )
      : null;

  const avgInterviewScore =
    interviewReports.length > 0
      ? Math.round(
          interviewReports.reduce((sum, r) => sum + r.overallScore, 0) /
            interviewReports.length
        )
      : null;

  const codingStats = getCQuestionStats(solvedProblemIds);
  const solvedCodingCount = codingStats.solvedReadyCount;

  const solvedProblemsList = C_PROBLEMS_DATASET.filter((q) =>
    solvedProblemIds.includes(q.id)
  );

  // Real chart data derived only from actual DB attempts
  const realAreaChartData =
    aptitudeAttempts.length > 0
      ? [...aptitudeAttempts]
          .slice(0, 8)
          .reverse()
          .map((a, idx) => ({
            week: `Test ${idx + 1}`,
            aptitude: a.scorePercent,
            coding: Math.min(100, solvedProblemIds.length * 10),
            technical:
              interviewReports.length > 0 ? interviewReports[0].overallScore : 0,
            overall: a.scorePercent,
          }))
      : [];

  const realRadarData = [
    {
      subject: 'Aptitude',
      student: avgAptitudeScore ?? 0,
      benchmark: 75,
    },
    {
      subject: 'Coding',
      student: Math.min(100, solvedProblemIds.length * 10),
      benchmark: 75,
    },
    {
      subject: 'Interview Prep',
      student:
        prepSummary.totalTopics > 0
          ? Math.round((prepSummary.reviewedTopics / prepSummary.totalTopics) * 100)
          : 0,
      benchmark: 75,
    },
    {
      subject: 'AI Interview',
      student: avgInterviewScore ?? 0,
      benchmark: 75,
    },
    {
      subject: 'Company Readiness',
      student: Math.min(100, targetCompanies.length * 25),
      benchmark: 75,
    },
    {
      subject: 'Skills Portfolio',
      student: Math.min(100, skills.length * 20),
      benchmark: 75,
    },
  ];

  const dashboardNavItems: {
    id: DashboardSection;
    label: string;
    icon: React.ReactNode;
    countLabel?: string;
  }[] = [
    {
      id: 'overall',
      label: 'Overall Performance Report',
      icon: <BarChart2 className="w-4 h-4" />,
      countLabel: `${overallProgressPercent}%`,
    },
    {
      id: 'aptitude',
      label: 'Aptitude Journey',
      icon: <Brain className="w-4 h-4" />,
      countLabel: String(aptitudeAttempts.length),
    },
    {
      id: 'coding',
      label: 'Programming Practice Journey',
      icon: <Code2 className="w-4 h-4" />,
      countLabel: String(solvedCodingCount),
    },
    {
      id: 'interview-prep',
      label: 'Interview Preparation Journey',
      icon: <MessageSquare className="w-4 h-4" />,
      countLabel: `${prepSummary.reviewedTopics}/${prepSummary.totalTopics}`,
    },
    {
      id: 'interview-history',
      label: 'AI Mock Interview History',
      icon: <Bot className="w-4 h-4" />,
      countLabel: String(interviewReports.length),
    },
    {
      id: 'companies',
      label: 'Target Companies',
      icon: <Target className="w-4 h-4" />,
      countLabel: String(targetCompanies.length),
    },
    {
      id: 'achievements',
      label: 'Achievements',
      icon: <Award className="w-4 h-4" />,
      countLabel: String(achievements.length),
    },
    {
      id: 'portfolio',
      label: 'Preparation Portfolio',
      icon: <FolderKanban className="w-4 h-4" />,
    },
  ];

  const renderEmptyState = (
    ctaLabel: string,
    ctaRoute: AppRoute,
    subMessage?: string
  ) => (
    <div className="rounded-2xl border border-dashed border-blue-200 dark:border-slate-700 bg-blue-50/40 dark:bg-slate-900/40 p-8 sm:p-10 text-center space-y-4">
      <div className="w-12 h-12 rounded-2xl bg-blue-100 dark:bg-blue-950/60 text-[#0F294A] dark:text-sky-400 flex items-center justify-center mx-auto">
        <Compass className="w-6 h-6" />
      </div>
      <div className="space-y-1.5 max-w-lg mx-auto">
        <h3 className="text-base font-bold text-[#0F294A] dark:text-white">
          Your preparation journey starts here. Complete your first practice session to see your progress.
        </h3>
        {subMessage && (
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            {subMessage}
          </p>
        )}
      </div>
      <div>
        <button
          type="button"
          onClick={() => onNavigate(ctaRoute)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0F294A] hover:bg-[#173B6B] text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
        >
          <span>{ctaLabel}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Top Action Strip with Back to Home */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-bold rounded-xl bg-white dark:bg-slate-900 border border-blue-100 dark:border-slate-800 hover:bg-blue-50 dark:hover:bg-slate-800 text-[#0F294A] dark:text-slate-100 shadow-2xs transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-[#1D4ED8] dark:text-sky-400" />
          <span>Back to Home</span>
        </button>

        <div className="flex items-center gap-3 text-xs">
          <button
            type="button"
            onClick={() => onNavigate('/profile')}
            className="font-semibold text-[#0F294A] dark:text-sky-400 hover:underline cursor-pointer"
          >
            View My Profile →
          </button>
        </div>
      </div>

      {/* Student Profile Summary Banner (Public/Permitted Fields Only) */}
      <div className="rounded-2xl border border-blue-100 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center gap-4">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#0F294A] text-white text-2xl font-bold flex items-center justify-center shrink-0">
              {user.name.trim().charAt(0).toUpperCase() || 'S'}
            </div>

            <div className="space-y-1">
              <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0F294A] dark:text-white">
                {user.name}
              </h1>
              <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-medium">
                {user.college}
              </div>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                <span className="inline-flex items-center gap-1 font-semibold text-[#0F294A] dark:text-sky-400">
                  <GraduationCap className="w-3.5 h-3.5" />
                  <span>{user.programme || 'B.Tech'}</span>
                </span>
                <span aria-hidden="true">·</span>
                <span>{user.branch || user.degree}</span>
                {user.semester && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{user.semester} Semester</span>
                  </>
                )}
                {user.graduationYear && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>Graduation {user.graduationYear}</span>
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 border-t lg:border-t-0 lg:border-l border-slate-100 dark:border-slate-800 pt-4 lg:pt-0 lg:pl-6 shrink-0">
            <div className="text-left sm:text-right">
              <div className="text-xs text-slate-500 dark:text-slate-400">
                Placement Dashboard
              </div>
              <div className="text-2xl font-extrabold font-mono tabular-nums text-[#0F294A] dark:text-white mt-0.5">
                {overallProgressPercent}%
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                {hasAnyActivity
                  ? `${totalActivities} recorded activities`
                  : 'No completed sessions yet'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 5 Performance Cards (Strictly Real Data) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <button
          type="button"
          onClick={() => onSelectSection('overall')}
          className="text-left rounded-2xl border border-blue-100 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-xs hover:border-[#3B82F6] transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Overall Placement Progress</span>
            <TrendingUp className="w-4 h-4 text-[#1D4ED8] dark:text-sky-400" />
          </div>
          <div className="text-2xl font-extrabold font-mono tabular-nums text-[#0F294A] dark:text-white mt-2">
            {overallProgressPercent}%
          </div>
          <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden mt-2.5">
            <div
              className="bg-[#0F294A] dark:bg-sky-400 h-full rounded-full transition-all duration-300"
              style={{ width: `${overallProgressPercent}%` }}
            />
          </div>
          <div className="text-[11px] text-slate-500 mt-2">
            {hasAnyActivity ? 'Based on recorded sessions' : 'Start practising to track'}
          </div>
        </button>

        <button
          type="button"
          onClick={() => onSelectSection('aptitude')}
          className="text-left rounded-2xl border border-blue-100 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-xs hover:border-[#3B82F6] transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Aptitude Tests Completed</span>
            <Brain className="w-4 h-4 text-[#1D4ED8] dark:text-sky-400" />
          </div>
          <div className="text-2xl font-extrabold font-mono tabular-nums text-[#0F294A] dark:text-white mt-2">
            {aptitudeAttempts.length}
          </div>
          <div className="text-[11px] text-slate-500 mt-2 font-mono tabular-nums">
            {avgAptitudeScore !== null
              ? `Avg. Score: ${avgAptitudeScore}%`
              : 'No tests completed yet'}
          </div>
        </button>

        <button
          type="button"
          onClick={() => onSelectSection('coding')}
          className="text-left rounded-2xl border border-blue-100 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-xs hover:border-[#3B82F6] transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>C Questions Solved</span>
            <Code2 className="w-4 h-4 text-[#1D4ED8] dark:text-sky-400" />
          </div>
          <div className="text-2xl font-extrabold font-mono tabular-nums text-[#0F294A] dark:text-white mt-2">
            {solvedCodingCount}
          </div>
          <div className="text-[11px] text-slate-500 mt-2 font-mono tabular-nums">
            Out of {READY_C_PROBLEMS.length} questions
          </div>
        </button>

        <button
          type="button"
          onClick={() => onSelectSection('interview-history')}
          className="text-left rounded-2xl border border-blue-100 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-xs hover:border-[#3B82F6] transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>AI Mock Interviews Completed</span>
            <Bot className="w-4 h-4 text-[#1D4ED8] dark:text-sky-400" />
          </div>
          <div className="text-2xl font-extrabold font-mono tabular-nums text-[#0F294A] dark:text-white mt-2">
            {interviewReports.length}
          </div>
          <div className="text-[11px] text-slate-500 mt-2 font-mono tabular-nums">
            {avgInterviewScore !== null
              ? `Avg. Rating: ${avgInterviewScore}%`
              : 'No interviews completed'}
          </div>
        </button>

        <button
          type="button"
          onClick={() => onSelectSection('companies')}
          className="text-left rounded-2xl border border-blue-100 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-xs hover:border-[#3B82F6] transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Target Companies</span>
            <Building2 className="w-4 h-4 text-[#1D4ED8] dark:text-sky-400" />
          </div>
          <div className="text-2xl font-extrabold font-mono tabular-nums text-[#0F294A] dark:text-white mt-2">
            {targetCompanies.length}
          </div>
          <div className="text-[11px] text-slate-500 mt-2 truncate">
            {targetCompanies.length > 0
              ? targetCompanies.slice(0, 2).join(', ')
              : 'No companies targeted yet'}
          </div>
        </button>
      </div>

      {/* Main 8-Section Dashboard Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Navigation for the 8 Dashboard Subpages */}
        <aside className="lg:col-span-3 rounded-2xl border border-blue-100 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 shadow-xs space-y-1">
          <div className="px-3 py-2 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            Dashboard Sections
          </div>
          {dashboardNavItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectSection(item.id)}
                className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#0F294A] text-white shadow-xs'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-slate-800'
                }`}
              >
                <span className="flex items-center gap-2.5 truncate">
                  {item.icon}
                  <span className="truncate">{item.label}</span>
                </span>
                {item.countLabel !== undefined && (
                  <span
                    className={`font-mono text-[11px] px-1.5 py-0.5 rounded-md tabular-nums shrink-0 ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {item.countLabel}
                  </span>
                )}
              </button>
            );
          })}
        </aside>

        {/* Right Content Subpage Area */}
        <div className="lg:col-span-9 space-y-6">
          {/* 1. Overall Performance Report */}
          {activeSection === 'overall' && (
            <div className="rounded-2xl border border-blue-100 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xs space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <h2 className="text-lg font-bold text-[#0F294A] dark:text-white">
                    Overall Performance Report
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Real-time summary calculated directly from your recorded practice sessions.
                  </p>
                </div>
                <span className="text-xs font-mono tabular-nums text-[#0F294A] dark:text-sky-400 font-semibold">
                  {totalActivities} Total Sessions Recorded
                </span>
              </div>

              {!hasAnyActivity ? (
                <div className="space-y-4">
                  {renderEmptyState(
                    'Start First Aptitude Test',
                    '/aptitude',
                    'Try an aptitude test, solve a coding problem, review an interview guide, or complete a voice mock interview.'
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <button
                      type="button"
                      onClick={() => onNavigate('/aptitude')}
                      className="p-3.5 rounded-xl border border-blue-100 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-[#3B82F6] text-xs font-semibold text-[#0F294A] dark:text-white flex items-center justify-between cursor-pointer"
                    >
                      <span>Aptitude Practice</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#1D4ED8]" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('/coding')}
                      className="p-3.5 rounded-xl border border-blue-100 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-[#3B82F6] text-xs font-semibold text-[#0F294A] dark:text-white flex items-center justify-between cursor-pointer"
                    >
                      <span>Programming Practice</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#1D4ED8]" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('/ai-interviewer')}
                      className="p-3.5 rounded-xl border border-blue-100 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-[#3B82F6] text-xs font-semibold text-[#0F294A] dark:text-white flex items-center justify-between cursor-pointer"
                    >
                      <span>Meet Your AI Interviewer</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#1D4ED8]" />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  <div className="lg:col-span-5 space-y-2">
                    <h3 className="text-sm font-bold text-[#0F294A] dark:text-white">
                      Skill Readiness Breakdown
                    </h3>
                    <ReadinessRadarChart data={realRadarData} />
                  </div>
                  <div className="lg:col-span-7 space-y-2">
                    <h3 className="text-sm font-bold text-[#0F294A] dark:text-white">
                      Recorded Test Progression
                    </h3>
                    {realAreaChartData.length > 0 ? (
                      <PerformanceAreaChart data={realAreaChartData} />
                    ) : (
                      <div className="h-56 rounded-xl border border-dashed border-slate-200 dark:border-slate-700 flex flex-col items-center justify-center p-6 text-center text-xs text-slate-500">
                        <p>Complete an aptitude test to plot your test-by-test score progression.</p>
                        <button
                          type="button"
                          onClick={() => onNavigate('/aptitude')}
                          className="mt-3 text-[#1D4ED8] dark:text-sky-400 font-semibold hover:underline cursor-pointer"
                        >
                          Take an Aptitude Test →
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* 2. Aptitude Journey */}
          {activeSection === 'aptitude' && (
            <div className="rounded-2xl border border-blue-100 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xs space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <h2 className="text-lg font-bold text-[#0F294A] dark:text-white">
                    Aptitude Journey
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    History of all quantitative, logical, and verbal aptitude sets you have completed.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('/aptitude')}
                  className="px-4 py-2 rounded-xl bg-[#0F294A] hover:bg-[#173B6B] text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  Take Aptitude Test
                </button>
              </div>

              {aptitudeAttempts.length === 0 ? (
                renderEmptyState(
                  'Start Aptitude Practice',
                  '/aptitude',
                  'Your completed aptitude tests, accuracy scores, and time spent will appear here.'
                )
              ) : (
                <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-blue-50/60 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300">
                      <tr>
                        <th className="py-3 px-4 font-semibold">Test Set</th>
                        <th className="py-3 px-3 font-semibold">Difficulty</th>
                        <th className="py-3 px-3 font-semibold">Date</th>
                        <th className="py-3 px-3 font-semibold text-right">Score</th>
                        <th className="py-3 px-4 font-semibold text-right">Time</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {aptitudeAttempts.map((attempt) => (
                        <tr key={attempt.id}>
                          <td className="py-3 px-4 font-semibold text-slate-900 dark:text-white">
                            {attempt.setTitle}
                          </td>
                          <td className="py-3 px-3 text-slate-600 dark:text-slate-400">
                            {attempt.difficulty}
                          </td>
                          <td className="py-3 px-3 font-mono text-slate-500 tabular-nums">
                            {attempt.date}
                          </td>
                          <td className="py-3 px-3 text-right font-mono font-bold text-[#0F294A] dark:text-sky-400 tabular-nums">
                            {attempt.scorePercent}% ({attempt.correctCount}/{attempt.totalQuestions})
                          </td>
                          <td className="py-3 px-4 text-right font-mono text-slate-500 tabular-nums">
                            {Math.floor(attempt.timeSpentSeconds / 60)}m {attempt.timeSpentSeconds % 60}s
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* 3. Programming Practice Journey */}
          {activeSection === 'coding' && (
            <div className="rounded-2xl border border-blue-100 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xs space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <h2 className="text-lg font-bold text-[#0F294A] dark:text-white">
                    Programming Practice Journey
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    C17 programming questions you have solved in Test Mode.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('/coding')}
                  className="px-4 py-2 rounded-xl bg-[#0F294A] hover:bg-[#173B6B] text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  Open Programming Practice
                </button>
              </div>

              {solvedProblemsList.length === 0 ? (
                renderEmptyState(
                  'Solve First C Question',
                  '/coding',
                  'Submit working C17 solutions in Programming Practice Test Mode to track your solved questions by topic.'
                )
              ) : (
                <div className="space-y-2.5">
                  {solvedProblemsList.map((prob) => (
                    <div
                      key={prob.id}
                      className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <div>
                          <div className="text-sm font-bold text-[#0F294A] dark:text-white">
                            #{prob.number}. {prob.title}
                          </div>
                          <div className="text-xs text-slate-500 mt-0.5">
                            {prob.topicName} · {prob.sourceRef}
                          </div>
                        </div>
                      </div>
                      <span className="text-xs font-mono font-semibold text-slate-600 dark:text-slate-300">
                        {prob.difficulty}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 4. Interview Preparation Journey */}
          {activeSection === 'interview-prep' && (
            <div className="rounded-2xl border border-blue-100 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xs space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <h2 className="text-lg font-bold text-[#0F294A] dark:text-white">
                    Interview Preparation Journey
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Real progress across HR, Technical, Project, and Resume interview topics, saved practice answers, and topic quizzes.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('/interview-prep')}
                  className="px-4 py-2 rounded-xl bg-[#0F294A] hover:bg-[#173B6B] text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  Open Interview Prep
                </button>
              </div>

              {/* 4-Category Real Breakdown */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {INTERVIEW_TRACKS.map((trackMeta) => {
                  const tStat = prepSummary.byTrack[trackMeta.id];
                  return (
                    <div
                      key={trackMeta.id}
                      className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 space-y-1.5"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-[#0F294A] dark:text-white">
                          {trackMeta.label}
                        </span>
                        <span className="font-mono font-bold tabular-nums text-[#1D4ED8] dark:text-sky-400">
                          {tStat.reviewedTopics}/{tStat.totalTopics} reviewed
                        </span>
                      </div>
                      <div className="text-[11px] font-mono tabular-nums text-slate-600 dark:text-slate-400">
                        {tStat.openedTopics} opened · {tStat.savedAnswersCount} saved answers ·{' '}
                        {tStat.quizzesCompleted} quizzes
                        {tStat.averageQuizPercent !== null
                          ? ` (${tStat.averageQuizPercent}% avg)`
                          : ''}
                      </div>
                    </div>
                  );
                })}
              </div>

              {prepSummary.openedTopics === 0 &&
              prepSummary.reviewedTopics === 0 &&
              prepSummary.practicedQuestions === 0 &&
              prepSummary.quizzesCompleted === 0 ? (
                renderEmptyState(
                  'Start Interview Preparation',
                  '/interview-prep',
                  'Open HR, technical, project, or resume topics to read guides, practice answers, take quizzes, and mark topics reviewed.'
                )
              ) : (
                <div className="space-y-2.5">
                  {INTERVIEW_PREP_TOPICS.filter((topic) =>
                    interviewPrepCompletedIds.includes(topic.id)
                  ).map((topic) => (
                    <div
                      key={topic.id}
                      className="p-4 rounded-xl border border-blue-100 dark:border-slate-800 bg-blue-50/40 dark:bg-slate-800/40 flex items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <div>
                          <div className="text-sm font-bold text-[#0F294A] dark:text-white">
                            {topic.title}
                          </div>
                          <div className="text-xs text-slate-500 mt-0.5">
                            {topic.track} Interviews · {topic.estimatedTime}
                          </div>
                        </div>
                      </div>
                      <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                        Reviewed
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 5. AI Mock Interview History */}
          {activeSection === 'interview-history' && (
            <div className="rounded-2xl border border-blue-100 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xs space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <h2 className="text-lg font-bold text-[#0F294A] dark:text-white">
                    AI Mock Interview History
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Completed voice interview sessions and evaluation reports.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('/ai-interviewer')}
                  className="px-4 py-2 rounded-xl bg-[#0F294A] hover:bg-[#173B6B] text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  Start AI Mock Interview
                </button>
              </div>

              {interviewReports.length === 0 ? (
                renderEmptyState(
                  'Meet Your AI Interviewer',
                  '/ai-interviewer',
                  'Complete a mock interview session and select End Interview to record your full evaluation report.'
                )
              ) : (
                <div className="space-y-3">
                  {interviewReports.map((rep) => (
                    <div
                      key={rep.id}
                      className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="text-sm font-bold text-[#0F294A] dark:text-white">
                          Mock Interview Session — {rep.date}
                        </div>
                        <div className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">
                          {rep.overallScore}% · {rep.verdict}
                        </div>
                      </div>
                      <div className="text-xs text-slate-600 dark:text-slate-400 flex flex-wrap gap-4 font-mono tabular-nums">
                        <span>Questions: {rep.answeredCount}/{rep.totalQuestions}</span>
                        <span>Clarity: {rep.clarityAverageScore}%</span>
                        <span>Technical: {rep.technicalAverageScore}%</span>
                        <span>STAR: {rep.starAverageScore}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 6. Target Companies */}
          {activeSection === 'companies' && (
            <div className="rounded-2xl border border-blue-100 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xs space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <h2 className="text-lg font-bold text-[#0F294A] dark:text-white">
                    Target Companies
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Companies you have added to your personal placement goal list.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('/companies')}
                  className="px-4 py-2 rounded-xl bg-[#0F294A] hover:bg-[#173B6B] text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  Browse Company Guides
                </button>
              </div>

              {targetCompanies.length === 0 ? (
                renderEmptyState(
                  'Explore Company Guides',
                  '/companies',
                  'Add companies from Company Guides or Edit Profile to track your target placement drives.'
                )
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {targetCompanies.map((companyName) => {
                    const guide = COMPANY_GUIDES.find((g) => g.name === companyName);
                    return (
                      <div
                        key={companyName}
                        className="p-4 rounded-xl border border-blue-100 dark:border-slate-800 bg-blue-50/40 dark:bg-slate-800/40 flex items-start justify-between gap-3"
                      >
                        <div className="space-y-1">
                          <div className="text-sm font-bold text-[#0F294A] dark:text-white">
                            {companyName}
                          </div>
                          <div className="text-xs text-slate-600 dark:text-slate-400">
                            {guide ? guide.roleFocus : 'Saved Target Company'}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveTargetCompany(companyName)}
                          aria-label={`Remove ${companyName}`}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* 7. Achievements */}
          {activeSection === 'achievements' && (
            <div className="rounded-2xl border border-blue-100 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xs space-y-5">
              <div className="pb-4 border-b border-slate-100 dark:border-slate-800">
                <h2 className="text-lg font-bold text-[#0F294A] dark:text-white">
                  Achievements
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Milestones unlocked strictly from your actual Campus Prep activity.
                </p>
              </div>

              {achievements.length === 0 ? (
                renderEmptyState(
                  'Begin Practice',
                  '/aptitude',
                  'Achievements unlock automatically as you complete aptitude tests, coding challenges, mock interviews, and profile setup.'
                )
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {achievements.map((ach) => (
                    <div
                      key={ach.id}
                      className="p-4 rounded-xl border border-blue-100 dark:border-slate-800 bg-blue-50/40 dark:bg-slate-800/40 flex items-start gap-3"
                    >
                      <div className="w-9 h-9 rounded-lg bg-[#0F294A] text-white flex items-center justify-center shrink-0">
                        <Award className="w-4 h-4 text-sky-300" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-[#0F294A] dark:text-white">
                          {ach.title}
                        </div>
                        <div className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                          {ach.description}
                        </div>
                        <div className="text-[11px] font-mono text-slate-400 mt-1">
                          {ach.category} · {ach.earnedAt}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 8. Preparation Portfolio */}
          {activeSection === 'portfolio' && (
            <div className="rounded-2xl border border-blue-100 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xs space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <h2 className="text-lg font-bold text-[#0F294A] dark:text-white">
                    Preparation Portfolio
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Consolidated view of your academic details, skills, target companies, and completed sessions.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('/profile')}
                  className="px-4 py-2 rounded-xl bg-[#0F294A] hover:bg-[#173B6B] text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  Edit Portfolio in Profile
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 space-y-1.5">
                  <div className="font-bold text-[#0F294A] dark:text-white flex items-center gap-1.5">
                    <Briefcase className="w-3.5 h-3.5 text-[#1D4ED8]" />
                    <span>Academic Track</span>
                  </div>
                  <div className="text-slate-700 dark:text-slate-300">
                    {user.programme || 'B.Tech'} · {user.branch || user.degree}
                  </div>
                  <div className="text-slate-500">
                    {user.college}
                    {user.semester ? ` · ${user.semester} Semester` : ''}
                    {user.graduationYear ? ` · Class of ${user.graduationYear}` : ''}
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 space-y-1.5">
                  <div className="font-bold text-[#0F294A] dark:text-white">
                    Verified Skills ({skills.length})
                  </div>
                  {skills.length === 0 ? (
                    <div className="text-slate-500">
                      No skills added yet. Add skills in My Profile.
                    </div>
                  ) : (
                    <div className="text-slate-700 dark:text-slate-300">
                      {skills.join(' · ')}
                    </div>
                  )}
                </div>
              </div>

              {!hasAnyActivity &&
                renderEmptyState(
                  'Complete Your First Session',
                  '/aptitude',
                  'Your preparation portfolio populates automatically as you complete practice tests, coding problems, and mock interviews.'
                )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
