import React from 'react';
import { AppRoute, RegisteredUser } from '../../types';
import {
  Brain,
  Code2,
  MessageSquare,
  Building2,
  Bot,
  ArrowRight,
  LayoutDashboard,
} from 'lucide-react';

interface HomepageViewProps {
  user: RegisteredUser;
  onNavigate: (route: AppRoute) => void;
}

export const HomepageView: React.FC<HomepageViewProps> = ({ user, onNavigate }) => {
  const firstName = user.name.trim().split(/\s+/)[0] || user.name;

  const preparationSections: {
    key: string;
    title: string;
    description: string;
    buttonLabel: string;
    route: AppRoute;
    icon: React.ReactNode;
    accentBg: string;
    featured?: boolean;
  }[] = [
    {
      key: 'aptitude',
      title: 'Aptitude',
      description:
        'Practise quantitative aptitude, logical reasoning, verbal ability and data interpretation.',
      buttonLabel: 'Open Aptitude Practice',
      route: '/aptitude',
      icon: <Brain className="w-6 h-6 text-[#1D4ED8] dark:text-sky-400" />,
      accentBg: 'bg-blue-50 dark:bg-blue-950/50 border-blue-100 dark:border-blue-900',
    },
    {
      key: 'coding',
      title: 'Programming Practice',
      description:
        'Master C17 programming step by step with topic concept guides, flowcharts, dry runs, and an interactive code runner.',
      buttonLabel: 'Open Programming Practice',
      route: '/coding',
      icon: <Code2 className="w-6 h-6 text-[#1D4ED8] dark:text-sky-400" />,
      accentBg: 'bg-blue-50 dark:bg-blue-950/50 border-blue-100 dark:border-blue-900',
    },
    {
      key: 'interview-prep',
      title: 'Interview Preparation',
      description: 'Prepare for HR, technical, project and resume interviews.',
      buttonLabel: 'Explore Interview Prep',
      route: '/interview-prep',
      icon: <MessageSquare className="w-6 h-6 text-[#1D4ED8] dark:text-sky-400" />,
      accentBg: 'bg-blue-50 dark:bg-blue-950/50 border-blue-100 dark:border-blue-900',
    },
    {
      key: 'companies',
      title: 'Company Guides',
      description: 'Explore company-specific placement preparation.',
      buttonLabel: 'Browse Company Guides',
      route: '/companies',
      icon: <Building2 className="w-6 h-6 text-[#1D4ED8] dark:text-sky-400" />,
      accentBg: 'bg-blue-50 dark:bg-blue-950/50 border-blue-100 dark:border-blue-900',
    },
    {
      key: 'ai-interviewer',
      title: 'Meet Your AI Interviewer',
      description: 'Practise realistic interviews with a human-like AI interviewer.',
      buttonLabel: 'Launch AI Interviewer',
      route: '/ai-interviewer',
      icon: <Bot className="w-6 h-6 text-white" />,
      accentBg: 'bg-[#0F294A] border-[#0F294A]',
      featured: true,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Personalized Welcome Hero */}
      <section className="rounded-2xl bg-[#0F294A] text-white p-6 sm:p-10 shadow-sm relative overflow-hidden">
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="text-xs font-semibold text-sky-300 tracking-wide">
              {user.programme || 'B.Tech'}
              {user.branch ? ` · ${user.branch}` : ''}
              {user.graduationYear ? ` · Class of ${user.graduationYear}` : ''}
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Welcome, {firstName}!
            </h1>

            <p className="text-base sm:text-lg text-blue-100 leading-relaxed">
              Ready to take another step towards your dream placement?
            </p>
          </div>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('/dashboard')}
              className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-white text-[#0F294A] hover:bg-blue-50 text-sm font-bold shadow-xs transition-colors cursor-pointer whitespace-nowrap"
            >
              <LayoutDashboard className="w-4 h-4 text-[#1D4ED8]" />
              <span>My Placement Dashboard</span>
            </button>
          </div>
        </div>
      </section>

      {/* 5 Core Preparation Sections */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold text-[#0F294A] dark:text-white tracking-tight">
              Placement Preparation Hub
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">
              Choose a focused track below to start practising or explore company hiring patterns.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {preparationSections.map((section) => {
            if (section.featured) {
              return (
                <div
                  key={section.key}
                  className="md:col-span-2 lg:col-span-2 rounded-2xl border border-[#0F294A] bg-linear-to-br from-[#0F294A] to-[#1E3A8A] text-white p-6 shadow-sm flex flex-col justify-between gap-6"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center shrink-0">
                      {section.icon}
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-xl font-bold text-white">{section.title}</h3>
                      <p className="text-sm text-blue-100 leading-relaxed max-w-xl">
                        {section.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-white/15">
                    <span className="text-xs text-sky-200 font-medium">
                      Interactive voice &amp; STAR evaluation session
                    </span>
                    <button
                      type="button"
                      onClick={() => onNavigate(section.route)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-[#0F294A] hover:bg-blue-50 text-xs sm:text-sm font-bold transition-colors cursor-pointer shrink-0"
                    >
                      <span>{section.buttonLabel}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            }

            return (
              <div
                key={section.key}
                className="rounded-2xl border border-blue-100 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xs hover:border-[#3B82F6] dark:hover:border-sky-500 transition-all flex flex-col justify-between gap-5"
              >
                <div className="space-y-4">
                  <div
                    className={`w-12 h-12 rounded-xl border flex items-center justify-center ${section.accentBg}`}
                  >
                    {section.icon}
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-lg font-bold text-[#0F294A] dark:text-white">
                      {section.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {section.description}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => onNavigate(section.route)}
                    className="w-full inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-blue-50/80 dark:bg-slate-800 hover:bg-[#0F294A] hover:text-white dark:hover:bg-[#1E3A8A] text-[#0F294A] dark:text-sky-300 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <span>{section.buttonLabel}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
