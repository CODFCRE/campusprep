import React, { useState } from 'react';
import { AppRoute } from '../../types';
import { INTERVIEW_PREP_MODULES, InterviewPrepModule } from '../../data/companyGuidesData';
import {
  ArrowLeft,
  Bot,
  CheckCircle2,
  Circle,
  Clock,
  MessageSquare,
  Briefcase,
  Cpu,
  FileText,
  ArrowRight,
} from 'lucide-react';

interface InterviewPrepViewProps {
  completedModuleIds: string[];
  onToggleModuleCompleted: (moduleId: string) => void;
  onNavigate: (route: AppRoute) => void;
}

type TrackFilter = 'All' | 'HR' | 'Technical' | 'Project' | 'Resume';

export const InterviewPrepView: React.FC<InterviewPrepViewProps> = ({
  completedModuleIds,
  onToggleModuleCompleted,
  onNavigate,
}) => {
  const [selectedTrack, setSelectedTrack] = useState<TrackFilter>('All');

  const tracks: TrackFilter[] = ['All', 'HR', 'Technical', 'Project', 'Resume'];

  const filteredModules =
    selectedTrack === 'All'
      ? INTERVIEW_PREP_MODULES
      : INTERVIEW_PREP_MODULES.filter((m) => m.track === selectedTrack);

  const getTrackIcon = (track: InterviewPrepModule['track']) => {
    switch (track) {
      case 'HR':
        return <MessageSquare className="w-4 h-4 text-[#1D4ED8] dark:text-sky-400" />;
      case 'Technical':
        return <Cpu className="w-4 h-4 text-[#1D4ED8] dark:text-sky-400" />;
      case 'Project':
        return <Briefcase className="w-4 h-4 text-[#1D4ED8] dark:text-sky-400" />;
      case 'Resume':
        return <FileText className="w-4 h-4 text-[#1D4ED8] dark:text-sky-400" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-bold rounded-xl bg-white dark:bg-slate-900 border border-blue-100 dark:border-slate-800 hover:bg-blue-50 dark:hover:bg-slate-800 text-[#0F294A] dark:text-slate-100 shadow-2xs transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-[#1D4ED8] dark:text-sky-400" />
          <span>Back to Home</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('/ai-interviewer')}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl bg-[#0F294A] hover:bg-[#173B6B] text-white shadow-xs transition-colors cursor-pointer"
        >
          <Bot className="w-4 h-4 text-sky-300" />
          <span>Meet Your AI Interviewer</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Header */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-blue-100 dark:border-slate-800 p-6 shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold text-[#0F294A] dark:text-white tracking-tight">
              Interview Preparation
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              Structured guides to help you prepare for HR, technical, project, and resume interviews.
            </p>
          </div>
          <div className="text-xs font-mono tabular-nums text-slate-600 dark:text-slate-300 bg-blue-50 dark:bg-slate-800 px-3.5 py-2 rounded-xl border border-blue-100 dark:border-slate-700 shrink-0">
            {completedModuleIds.length} / {INTERVIEW_PREP_MODULES.length} Guides Reviewed
          </div>
        </div>

        {/* Track Filter Buttons */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
          {tracks.map((track) => (
            <button
              key={track}
              type="button"
              onClick={() => setSelectedTrack(track)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                selectedTrack === track
                  ? 'bg-[#0F294A] text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-slate-700'
              }`}
            >
              {track === 'All' ? 'All Tracks' : `${track} Interviews`}
            </button>
          ))}
        </div>
      </div>

      {/* Modules Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {filteredModules.map((mod) => {
          const isCompleted = completedModuleIds.includes(mod.id);
          return (
            <div
              key={mod.id}
              className="rounded-2xl bg-white dark:bg-slate-900 border border-blue-100 dark:border-slate-800 p-6 shadow-xs flex flex-col justify-between gap-5"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5 text-xs text-slate-500 dark:text-slate-400">
                    {getTrackIcon(mod.track)}
                    <span className="font-semibold text-[#0F294A] dark:text-sky-300">
                      {mod.track} Interview
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                      <Clock className="w-3.5 h-3.5" />
                      {mod.duration}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleModuleCompleted(mod.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer shrink-0 ${
                      isCompleted
                        ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                        : 'bg-blue-50 dark:bg-slate-800 text-[#0F294A] dark:text-slate-200 hover:bg-blue-100 dark:hover:bg-slate-700'
                    }`}
                  >
                    {isCompleted ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Reviewed</span>
                      </>
                    ) : (
                      <>
                        <Circle className="w-3.5 h-3.5" />
                        <span>Mark Reviewed</span>
                      </>
                    )}
                  </button>
                </div>

                <div>
                  <h2 className="text-lg font-bold text-[#0F294A] dark:text-white">
                    {mod.title}
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                    {mod.summary}
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Key Preparation Checklist
                  </div>
                  <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
                    {mod.checklist.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="text-[#1D4ED8] dark:text-sky-400 font-bold mt-0.5">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <div className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Common Interview Questions
                  </div>
                  <div className="space-y-2">
                    {mod.sampleQuestions.map((sq) => (
                      <div
                        key={sq.question}
                        className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 text-xs"
                      >
                        <div className="font-semibold text-[#0F294A] dark:text-white">
                          {sq.question}
                        </div>
                        <div className="text-slate-600 dark:text-slate-400 mt-1">
                          {sq.tip}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
