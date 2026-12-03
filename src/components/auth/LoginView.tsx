import React, { useState, useEffect } from 'react';
import { RegisteredUser } from '../../types';
import { CURRENT_STUDENT } from '../../data/mockData';
import { supabaseBrowserClient } from '../../utils/supabaseClient';
import {
  Lock,
  Mail,
  ArrowRight,
  Eye,
  EyeOff,
  AlertCircle,
  CheckCircle2,
  ArrowLeft,
  Loader2,
} from 'lucide-react';

interface LoginViewProps {
  onLoginSuccess: (user: RegisteredUser, token: string) => void;
  onGoToRegister: () => void;
  onGoToWelcome: () => void;
  prefilledEmail?: string;
  registrationSuccessMessage?: string | null;
}

export const LoginView: React.FC<LoginViewProps> = ({
  onLoginSuccess,
  onGoToRegister,
  onGoToWelcome,
  prefilledEmail = '',
  registrationSuccessMessage,
}) => {
  const [email, setEmail] = useState(prefilledEmail || '');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (prefilledEmail) {
      setEmail(prefilledEmail);
    }
  }, [prefilledEmail]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setNotice(null);

    if (!email.trim() || !password) {
      setError('Please provide both your registered email address and password.');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: email.trim(),
          password,
        }),
      });

      const data = await response.json().catch(() => null);
      if (!response.ok || !data || data.success !== true || !data.user || !data.token) {
        setError(data?.error || 'Invalid email or password. Please try again.');
        return;
      }

      if (supabaseBrowserClient) {
        if (typeof data.refreshToken !== 'string') {
          setError('Supabase did not return a refresh token. Please try signing in again.');
          return;
        }
        const { error: sessionError } = await supabaseBrowserClient.auth.setSession({
          access_token: data.token,
          refresh_token: data.refreshToken,
        });
        if (sessionError) {
          setError('Unable to establish your Supabase session. Please try again.');
          return;
        }
      }

      onLoginSuccess(data.user as RegisteredUser, data.token as string);
    } catch {
      setError('Unable to reach Campus Prep authentication server. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUseDemoAccount = () => {
    setEmail(CURRENT_STUDENT.email);
    setPassword('password123');
    setError(null);
    setNotice('Demo student credentials filled. Click Sign In to enter Campus Prep.');
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-[#F4F7FB] dark:bg-slate-950 px-4 py-8 text-slate-900 dark:text-slate-100 transition-colors">
      <div className="w-full max-w-md space-y-6">
        {/* Brand / Logo */}
        <div className="text-center space-y-2">
          <button
            type="button"
            onClick={onGoToWelcome}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-[#0F294A] dark:hover:text-blue-300 mb-2 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </button>

          <div className="flex items-center justify-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-[#0F294A] text-white font-extrabold flex items-center justify-center text-sm shadow-sm">
              CP
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight text-[#0F294A] dark:text-white">
              Campus Prep
            </h1>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Sign in to access your placement dashboard and interview simulations
          </p>
        </div>

        {/* Registration Confirmation Banner */}
        {registrationSuccessMessage && (
          <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 text-xs text-[#0F294A] dark:text-blue-200 shadow-xs flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <div className="font-bold">Account Ready for Sign In</div>
              <div className="mt-0.5 text-slate-700 dark:text-blue-300">
                {registrationSuccessMessage}
              </div>
            </div>
          </div>
        )}

        {/* Main Login Card */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-blue-100 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-5">
          {error && (
            <div
              role="alert"
              className="p-3 rounded-lg bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 text-xs text-rose-700 dark:text-rose-300 flex items-center gap-2"
            >
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {notice && !error && (
            <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 text-xs text-[#0F294A] dark:text-blue-200 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0 text-blue-600 dark:text-blue-400" />
              <span>{notice}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="login-email"
                className="block text-xs font-semibold text-[#0F294A] dark:text-slate-300 mb-1.5"
              >
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="login-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="student@university.edu"
                  required
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/30 focus:border-[#0F294A]"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor="login-password"
                  className="block text-xs font-semibold text-[#0F294A] dark:text-slate-300"
                >
                  Password
                </label>
                <button
                  type="button"
                  onClick={() =>
                    setNotice('Password reset instructions will be configurable once email delivery is enabled.')
                  }
                  className="text-[11px] font-medium text-[#1D4ED8] dark:text-blue-300 hover:underline cursor-pointer"
                >
                  Forgot password?
                </button>
              </div>

              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/30 focus:border-[#0F294A]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="p-1 text-slate-400 hover:text-[#0F294A] dark:hover:text-slate-200 absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 px-4 rounded-xl bg-[#0F294A] hover:bg-[#173B6B] disabled:opacity-60 text-white text-sm font-bold shadow-sm transition-all flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:ring-offset-2 cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Signing In...</span>
                </>
              ) : (
                <>
                  <span>Sign In to Campus Prep</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {!supabaseBrowserClient && (
            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
              <span className="text-slate-500">Need quick testing?</span>
              <button
                type="button"
                onClick={handleUseDemoAccount}
                className="font-semibold text-[#1D4ED8] dark:text-blue-300 hover:underline cursor-pointer"
              >
                Fill Demo Student Credentials
              </button>
            </div>
          )}
        </div>

        {/* Switch to Registration */}
        <div className="text-center text-xs text-slate-600 dark:text-slate-400">
          <span>Don&apos;t have a Campus Prep account yet? </span>
          <button
            type="button"
            onClick={onGoToRegister}
            className="font-bold text-[#0F294A] dark:text-blue-300 hover:underline cursor-pointer"
          >
            Register Here
          </button>
        </div>
      </div>
    </div>
  );
};
