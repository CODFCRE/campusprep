import React, { useState } from 'react';
import { AppRoute } from '../../types';
import { COMPANY_GUIDES } from '../../data/companyGuidesData';
import {
  ArrowLeft,
  Building2,
  Search,
  Check,
  Plus,
  ArrowRight,
  Layers,
} from 'lucide-react';

interface CompanyGuidesViewProps {
  targetCompanies: string[];
  onToggleTargetCompany: (companyName: string) => void;
  onNavigate: (route: AppRoute) => void;
}

export const CompanyGuidesView: React.FC<CompanyGuidesViewProps> = ({
  targetCompanies,
  onToggleTargetCompany,
  onNavigate,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState<string>('All');

  const filteredGuides = COMPANY_GUIDES.filter((company) => {
    const matchesSearch =
      company.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      company.roleFocus.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDiff =
      difficultyFilter === 'All' || company.difficulty === difficultyFilter;
    return matchesSearch && matchesDiff;
  });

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
          onClick={() => onNavigate('/dashboard', )}
          className="text-xs font-semibold text-[#1D4ED8] dark:text-sky-400 hover:underline cursor-pointer"
        >
          View Saved Target Companies in Dashboard →
        </button>
      </div>

      {/* Header & Search */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-blue-100 dark:border-slate-800 p-6 shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold text-[#0F294A] dark:text-white tracking-tight">
              Company Guides
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              Explore company-specific placement preparation, interview stages, and recommended practice topics.
            </p>
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search company or role..."
              className="w-full pl-10 pr-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/30"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-2">
            {['All', 'Moderate', 'Competitive', 'Highly Selective'].map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => setDifficultyFilter(level)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  difficultyFilter === level
                    ? 'bg-[#0F294A] text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-slate-700'
                }`}
              >
                {level}
              </button>
            ))}
          </div>

          <div className="text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
            {targetCompanies.length} Target {targetCompanies.length === 1 ? 'Company' : 'Companies'} Saved
          </div>
        </div>
      </div>

      {/* Company Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {filteredGuides.map((company) => {
          const isTargeted = targetCompanies.includes(company.name);
          return (
            <div
              key={company.id}
              className="rounded-2xl bg-white dark:bg-slate-900 border border-blue-100 dark:border-slate-800 p-6 shadow-xs flex flex-col justify-between gap-5"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-100 dark:border-blue-900 flex items-center justify-center shrink-0">
                      <Building2 className="w-5 h-5 text-[#0F294A] dark:text-sky-400" />
                    </div>
                    <div>
                      <h2 className="text-lg font-bold text-[#0F294A] dark:text-white">
                        {company.name}
                      </h2>
                      <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2 mt-0.5">
                        <span>{company.roleFocus}</span>
                        <span aria-hidden="true">·</span>
                        <span>{company.difficulty}</span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleTargetCompany(company.name)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer shrink-0 ${
                      isTargeted
                        ? 'bg-[#0F294A] text-white'
                        : 'bg-blue-50 dark:bg-slate-800 text-[#0F294A] dark:text-sky-300 hover:bg-blue-100 dark:hover:bg-slate-700'
                    }`}
                  >
                    {isTargeted ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Targeted</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add Target</span>
                      </>
                    )}
                  </button>
                </div>

                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {company.overview}
                </p>

                <div className="space-y-2">
                  <div className="text-xs font-bold text-[#0F294A] dark:text-slate-200 flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-[#1D4ED8] dark:text-sky-400" />
                    <span>Typical Hiring Rounds</span>
                  </div>
                  <ol className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400 list-decimal list-inside">
                    {company.hiringProcess.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
                  <div>
                    <div className="font-semibold text-[#0F294A] dark:text-slate-200 mb-1">
                      Aptitude Focus
                    </div>
                    <div className="text-slate-600 dark:text-slate-400 leading-relaxed">
                      {company.keyTopics.aptitude.join(', ')}
                    </div>
                  </div>
                  <div>
                    <div className="font-semibold text-[#0F294A] dark:text-slate-200 mb-1">
                      Coding Topics
                    </div>
                    <div className="text-slate-600 dark:text-slate-400 leading-relaxed">
                      {company.keyTopics.coding.join(', ')}
                    </div>
                  </div>
                  <div>
                    <div className="font-semibold text-[#0F294A] dark:text-slate-200 mb-1">
                      Interview Focus
                    </div>
                    <div className="text-slate-600 dark:text-slate-400 leading-relaxed">
                      {company.keyTopics.interview.join(', ')}
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('/coding')}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8] dark:text-sky-400 hover:underline cursor-pointer"
                >
                  <span>Practise Coding Questions</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/ai-interviewer')}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F294A] dark:text-white hover:underline cursor-pointer"
                >
                  <span>Simulate Interview</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
