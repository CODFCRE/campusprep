import React from 'react';
import {
  Brain,
  Code2,
  MessageSquare,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';

interface WelcomeViewProps {
  onEnter: () => void;
  onRegister: () => void;
}

export const WelcomeView: React.FC<WelcomeViewProps> = ({ onEnter, onRegister }) => {
  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7FB] dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
      {/* Top Bar for Welcome page */}
      <header className="w-full border-b border-blue-100 dark:border-slate-800/80 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#0F294A] text-white font-extrabold flex items-center justify-center text-sm shadow-xs tracking-tight">
              CP
            </div>
            <span className="text-xl font-extrabold tracking-tight text-[#0F294A] dark:text-white">
              Campus Prep
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onEnter}
              className="text-xs font-semibold text-[#0F294A] dark:text-slate-300 hover:text-[#1D4ED8] dark:hover:text-white px-3 py-2 rounded-lg transition-colors cursor-pointer"
            >
              Log In
            </button>
            <button
              type="button"
              onClick={onRegister}
              className="px-4 py-2 text-xs font-semibold text-white bg-[#0F294A] hover:bg-[#173B6B] rounded-lg shadow-xs transition-colors cursor-pointer"
            >
              Register
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="flex-1 flex flex-col justify-center max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Text Zone */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-100/80 dark:bg-blue-950/60 text-[#0F294A] dark:text-blue-200 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-[#1D4ED8] dark:text-sky-300" />
              <span>Placement Preparation &amp; Mock Interview System</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#0F294A] dark:text-white leading-[1.1]">
              Master your campus placements with{' '}
              <span className="text-[#1D4ED8] dark:text-sky-400">Campus Prep</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
              An intelligent, adaptive platform built for B.Tech engineering students starting from semester 1. Regular practice in aptitude, coding, communication, and technical mock interviews to achieve your dream company offer.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={onEnter}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-bold text-white bg-[#0F294A] hover:bg-[#173B6B] rounded-xl shadow-md transition-all hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:ring-offset-2 cursor-pointer"
              >
                <span>Enter Campus Prep</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onRegister}
                className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#0F294A] dark:text-slate-200 bg-white dark:bg-slate-900 hover:bg-blue-50 dark:hover:bg-slate-800 border border-blue-200 dark:border-slate-800 rounded-xl transition-colors cursor-pointer"
              >
                <span>Create New Student Account</span>
              </button>
            </div>

            {/* Micro Trust Proof */}
            <div className="flex flex-wrap items-center gap-6 pt-4 text-xs text-slate-500 dark:text-slate-400">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#1D4ED8] dark:text-sky-400" />
                <span>B.Tech Curriculum Aligned</span>
              </div>
              <span aria-hidden="true">·</span>
              <div className="flex items-center gap-1.5">
                <TrendingUp className="w-4 h-4 text-[#0F294A] dark:text-sky-300" />
                <span>Real-Time Progress Analytics</span>
              </div>
            </div>
          </div>

          {/* Right Image & Feature Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden border border-blue-100 dark:border-slate-800 shadow-xl bg-white dark:bg-slate-900">
              <img
                src="/assets/aistudio/images_b364835a.jpg"
                alt="University Campus"
                className="w-full h-64 object-cover"
              />

              <div className="p-5 space-y-3.5">
                <div className="text-xs font-bold text-[#0F294A]/70 dark:text-slate-400 uppercase tracking-wider">
                  3 Core Preparation Pillars
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-3 rounded-lg bg-blue-50/70 dark:bg-slate-800/60 border border-blue-100 dark:border-slate-800 flex items-start gap-2.5">
                    <Brain className="w-4 h-4 text-[#1D4ED8] dark:text-sky-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-bold text-[#0F294A] dark:text-white">Aptitude Practice</div>
                      <div className="text-[11px] text-slate-500 mt-0.5">Quant, logical &amp; reasoning drills</div>
                    </div>
                  </div>

                  <div className="p-3 rounded-lg bg-blue-50/70 dark:bg-slate-800/60 border border-blue-100 dark:border-slate-800 flex items-start gap-2.5">
                    <Code2 className="w-4 h-4 text-[#1D4ED8] dark:text-sky-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-bold text-[#0F294A] dark:text-white">Coding Practice</div>
                      <div className="text-[11px] text-slate-500 mt-0.5">DSA, code runner &amp; tests</div>
                    </div>
                  </div>

                  <div className="p-3 rounded-lg bg-blue-50/70 dark:bg-slate-800/60 border border-blue-100 dark:border-slate-800 flex items-start gap-2.5">
                    <MessageSquare className="w-4 h-4 text-[#0F294A] dark:text-sky-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-bold text-[#0F294A] dark:text-white">Mock Interview</div>
                      <div className="text-[11px] text-slate-500 mt-0.5">AI interviewer with voice &amp; STAR</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-blue-100 dark:border-slate-800 bg-white dark:bg-slate-900 py-5 text-xs text-slate-500 dark:text-slate-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="font-semibold text-[#0F294A] dark:text-white">
            Campus Prep © 2026
          </div>
          <div>Empowering 1st semester to final year student placement readiness</div>
        </div>
      </footer>
    </div>
  );
};
