import React, { useState } from 'react';
import { AppRoute, RegisteredUser } from '../../types';
import {
  ArrowLeft,
  Settings,
  Sun,
  Moon,
  ShieldCheck,
  CheckCircle2,
  Sliders,
} from 'lucide-react';

interface SettingsViewProps {
  user: RegisteredUser;
  isDark: boolean;
  onToggleTheme: () => void;
  onNavigate: (route: AppRoute) => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  user,
  isDark,
  onToggleTheme,
  onNavigate,
}) => {
  const [adaptivePrompts, setAdaptivePrompts] = useState(true);
  const [timerChimes, setTimerChimes] = useState(false);
  const [savedMessage, setSavedMessage] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedMessage(true);
    setTimeout(() => setSavedMessage(false), 2500);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between gap-3">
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
          onClick={() => onNavigate('/profile')}
          className="text-xs font-semibold text-[#1D4ED8] dark:text-sky-400 hover:underline cursor-pointer"
        >
          Go to My Profile →
        </button>
      </div>

      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-blue-100 dark:border-slate-800 p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex items-center gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
          <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/50 border border-blue-100 dark:border-blue-900 flex items-center justify-center">
            <Settings className="w-5 h-5 text-[#0F294A] dark:text-sky-400" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-[#0F294A] dark:text-white">
              Account &amp; Application Settings
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Customize your Campus Prep workspace theme and practice preferences.
            </p>
          </div>
        </div>

        {savedMessage && (
          <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-800 dark:text-emerald-200 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Preferences updated successfully.</span>
          </div>
        )}

        {/* Theme Section */}
        <div className="space-y-3">
          <h2 className="text-sm font-bold text-[#0F294A] dark:text-white">
            Display Theme
          </h2>
          <div className="flex items-center justify-between p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800">
            <div>
              <div className="text-xs font-semibold text-slate-900 dark:text-white">
                {isDark ? 'Dark Theme Active' : 'Light Theme Active'}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Switch between light navy/white and dark mode across Campus Prep.
              </div>
            </div>
            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0F294A] hover:bg-[#173B6B] text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              {isDark ? <Sun className="w-4 h-4 text-sky-300" /> : <Moon className="w-4 h-4" />}
              <span>{isDark ? 'Switch to Light' : 'Switch to Dark'}</span>
            </button>
          </div>
        </div>

        {/* Practice Preferences */}
        <form onSubmit={handleSave} className="space-y-4 pt-2 border-t border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2 text-sm font-bold text-[#0F294A] dark:text-white">
            <Sliders className="w-4 h-4 text-[#1D4ED8] dark:text-sky-400" />
            <span>Practice Session Preferences</span>
          </div>

          <label className="flex items-center justify-between p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 cursor-pointer">
            <div>
              <div className="text-xs font-semibold text-slate-900 dark:text-white">
                Show Guided Problem Hints
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Display step-by-step concept reminders inside coding practice sets.
              </div>
            </div>
            <input
              type="checkbox"
              checked={adaptivePrompts}
              onChange={(e) => setAdaptivePrompts(e.target.checked)}
              className="w-4 h-4 accent-[#0F294A]"
            />
          </label>

          <label className="flex items-center justify-between p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 cursor-pointer">
            <div>
              <div className="text-xs font-semibold text-slate-900 dark:text-white">
                Aptitude Timer Chimes
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Play an audio cue when 5 minutes remain in a timed aptitude test.
              </div>
            </div>
            <input
              type="checkbox"
              checked={timerChimes}
              onChange={(e) => setTimerChimes(e.target.checked)}
              className="w-4 h-4 accent-[#0F294A]"
            />
          </label>

          <div className="flex justify-end">
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-[#0F294A] hover:bg-[#173B6B] text-white text-xs font-bold transition-colors cursor-pointer"
            >
              Save Preferences
            </button>
          </div>
        </form>

        {/* Account Security Status */}
        <div className="p-4 rounded-xl bg-blue-50/70 dark:bg-slate-800/40 border border-blue-100 dark:border-slate-800 flex items-start gap-3 text-xs">
          <ShieldCheck className="w-5 h-5 text-[#1D4ED8] dark:text-sky-400 shrink-0 mt-0.5" />
          <div>
            <div className="font-bold text-[#0F294A] dark:text-white">
              Account Security Status
            </div>
            <p className="text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
              Signed in as <span className="font-semibold text-slate-900 dark:text-white">{user.name}</span>. Your password is protected with salted server-side cryptographic hashing. Email and SMS OTP verification will be configurable in a future release.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
