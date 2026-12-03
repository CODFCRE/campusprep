import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  AppRoute,
  AuthScreen,
  CompletedInterviewReport,
  DashboardSection,
  RegisteredUser,
  StudentAchievement,
  StudentProgressData,
  TestAttemptRecord,
} from './types';
import { WelcomeView } from './components/auth/WelcomeView';
import { LoginView } from './components/auth/LoginView';
import { RegisterView } from './components/auth/RegisterView';
import { Navbar } from './components/layout/Navbar';
import { HomepageView } from './components/home/HomepageView';
import { StudentDashboard } from './components/dashboard/StudentDashboard';
import { PracticeTestView } from './components/practice/PracticeTestView';
import { MockInterviewView } from './components/interview/MockInterviewView';
import { InterviewPrepView } from './components/interview/InterviewPrepView';
import { InterviewTopicDetailView } from './components/interview/InterviewTopicDetailView';
import {
  INTERVIEW_PREP_TOPICS,
  getInterviewTopicById,
  resolveTopicActivity,
} from './data/interviewPrepData';
import { ProgrammingPracticeView } from './components/coding/ProgrammingPracticeView';
import { CompanyGuidesView } from './components/companies/CompanyGuidesView';
import { ProfileView } from './components/profile/ProfileView';
import { SettingsView } from './components/settings/SettingsView';
import { supabaseBrowserClient } from './utils/supabaseClient';

const EMPTY_PROGRESS: StudentProgressData = {
  aptitudeAttempts: [],
  solvedProblemIds: [],
  interviewReports: [],
  interviewPrepCompletedIds: [],
  interviewTopicProgress: {},
};

const EMPTY_STUDENT_PROFILE: RegisteredUser = {
  id: '',
  name: '',
  email: '',
  phone: '',
  asuId: '',
  college: '',
  degree: '',
  semester: '',
  gpa: 0,
  targetRole: '',
  targetCompany: '',
  skills: [],
  targetCompanies: [],
  placementCycle: '',
  avatarUrl: '',
};

const VALID_DASHBOARD_SECTIONS: DashboardSection[] = [
  'overall',
  'aptitude',
  'coding',
  'interview-prep',
  'interview-history',
  'companies',
  'achievements',
  'portfolio',
];

function parseAppPathname(pathname: string): {
  authScreen: AuthScreen;
  route: AppRoute;
  dashboardSection: DashboardSection;
  interviewTopicId: string | null;
} {
  const cleanPath = pathname.replace(/\/+$/, '') || '/';

  if (cleanPath === '/login') {
    return { authScreen: 'login', route: '/', dashboardSection: 'overall', interviewTopicId: null };
  }
  if (cleanPath === '/register') {
    return { authScreen: 'register', route: '/', dashboardSection: 'overall', interviewTopicId: null };
  }
  if (cleanPath === '/aptitude') {
    return { authScreen: 'welcome', route: '/aptitude', dashboardSection: 'overall', interviewTopicId: null };
  }
  if (cleanPath === '/coding') {
    return { authScreen: 'welcome', route: '/coding', dashboardSection: 'overall', interviewTopicId: null };
  }
  if (cleanPath === '/interview-prep') {
    return { authScreen: 'welcome', route: '/interview-prep', dashboardSection: 'overall', interviewTopicId: null };
  }
  if (cleanPath.startsWith('/interview-prep/')) {
    const rawSlug = cleanPath.slice('/interview-prep/'.length);
    const decodedSlug = decodeURIComponent(rawSlug).trim();
    const matchedTopic = getInterviewTopicById(decodedSlug);
    return {
      authScreen: 'welcome',
      route: '/interview-prep',
      dashboardSection: 'overall',
      interviewTopicId: matchedTopic ? matchedTopic.id : null,
    };
  }
  if (cleanPath === '/ai-interviewer') {
    return { authScreen: 'welcome', route: '/ai-interviewer', dashboardSection: 'overall', interviewTopicId: null };
  }
  if (cleanPath === '/companies') {
    return { authScreen: 'welcome', route: '/companies', dashboardSection: 'overall', interviewTopicId: null };
  }
  if (cleanPath === '/profile') {
    return { authScreen: 'welcome', route: '/profile', dashboardSection: 'overall', interviewTopicId: null };
  }
  if (cleanPath === '/settings') {
    return { authScreen: 'welcome', route: '/settings', dashboardSection: 'overall', interviewTopicId: null };
  }
  if (cleanPath === '/dashboard' || cleanPath.startsWith('/dashboard/')) {
    const sub = cleanPath.slice('/dashboard/'.length) as DashboardSection;
    const section = VALID_DASHBOARD_SECTIONS.includes(sub) ? sub : 'overall';
    return { authScreen: 'welcome', route: '/dashboard', dashboardSection: section, interviewTopicId: null };
  }

  return { authScreen: 'welcome', route: '/', dashboardSection: 'overall', interviewTopicId: null };
}

export default function App() {
  const initialLocation = useMemo(
    () =>
      typeof window !== 'undefined'
        ? parseAppPathname(window.location.pathname)
        : {
            authScreen: 'welcome' as AuthScreen,
            route: '/' as AppRoute,
            dashboardSection: 'overall' as DashboardSection,
            interviewTopicId: null as string | null,
          },
    []
  );

  // Navigation & Auth State
  const [authScreen, setAuthScreen] = useState<AuthScreen>(initialLocation.authScreen);
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(initialLocation.route);
  const [dashboardSection, setDashboardSection] = useState<DashboardSection>(
    initialLocation.dashboardSection
  );
  const [interviewTopicId, setInterviewTopicId] = useState<string | null>(
    initialLocation.interviewTopicId
  );
  const [profileEditMode, setProfileEditMode] = useState(false);

  const [currentUser, setCurrentUser] = useState<RegisteredUser>(EMPTY_STUDENT_PROFILE);
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [prefilledEmail, setPrefilledEmail] = useState('');
  const [registrationMessage, setRegistrationMessage] = useState<string | null>(null);
  const [isDark, setIsDark] = useState(false);

  // Real Backend-Persisted Student Progress
  const [progress, setProgress] = useState<StudentProgressData>(EMPTY_PROGRESS);

  // Sync dark theme to <html>
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  // Listen to browser Back / Forward navigation
  useEffect(() => {
    const handlePopState = () => {
      const parsed = parseAppPathname(window.location.pathname);
      if (authToken) {
        setCurrentRoute(parsed.route);
        setDashboardSection(parsed.dashboardSection);
        setInterviewTopicId(parsed.interviewTopicId);
        if (parsed.route !== '/profile') {
          setProfileEditMode(false);
        }
      } else {
        setAuthScreen(parsed.authScreen);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [authToken]);

  useEffect(() => {
    const supabase = supabaseBrowserClient;
    if (!supabase) return;

    let active = true;
    const restoreSession = async () => {
      const { data, error } = await supabase.auth.getSession();
      if (error) throw error;
      if (!data.session) return;

      const response = await fetch('/api/auth/me', {
        headers: { Authorization: `Bearer ${data.session.access_token}` },
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.success || !result.user) {
        await supabase.auth.signOut();
        return;
      }
      if (!active) return;

      setCurrentUser(result.user as RegisteredUser);
      setProgress((result.progress as StudentProgressData | undefined) ?? EMPTY_PROGRESS);
      setAuthToken(data.session.access_token);
      setAuthScreen('authenticated');
      setCurrentRoute('/');
      if (window.location.pathname !== '/') {
        window.history.replaceState(null, '', '/');
      }
    };

    void restoreSession().catch((error: unknown) => {
      console.error('Unable to restore Supabase session:', error);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'TOKEN_REFRESHED' && session) {
        setAuthToken(session.access_token);
      } else if (event === 'SIGNED_OUT') {
        setAuthToken(null);
      }
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  const navigateAuthScreen = useCallback((screen: AuthScreen) => {
    setAuthScreen(screen);
    if (typeof window !== 'undefined') {
      const path = screen === 'login' ? '/login' : screen === 'register' ? '/register' : '/';
      if (window.location.pathname !== path) {
        window.history.pushState(null, '', path);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const navigateTo = useCallback(
    (route: AppRoute, options?: { editProfile?: boolean; dashboardSection?: string }) => {
      const nextSection =
        options?.dashboardSection &&
        VALID_DASHBOARD_SECTIONS.includes(options.dashboardSection as DashboardSection)
          ? (options.dashboardSection as DashboardSection)
          : 'overall';

      setCurrentRoute(route);
      setInterviewTopicId(null);
      setProfileEditMode(Boolean(options?.editProfile));
      if (route === '/dashboard') {
        setDashboardSection(nextSection);
      } else {
        setDashboardSection('overall');
      }

      if (typeof window !== 'undefined') {
        const targetPath =
          route === '/dashboard' && nextSection !== 'overall'
            ? `/dashboard/${nextSection}`
            : route;
        if (window.location.pathname !== targetPath) {
          window.history.pushState(null, '', targetPath);
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    []
  );

  const navigateToInterviewTopic = useCallback((topicId: string) => {
    const matched = getInterviewTopicById(topicId);
    if (!matched) {
      navigateTo('/interview-prep');
      return;
    }

    setCurrentRoute('/interview-prep');
    setInterviewTopicId(matched.id);
    setDashboardSection('overall');
    setProfileEditMode(false);

    if (typeof window !== 'undefined') {
      const targetPath = `/interview-prep/${matched.id}`;
      if (window.location.pathname !== targetPath) {
        window.history.pushState(null, '', targetPath);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [navigateTo]);

  const handleSelectDashboardSection = useCallback((section: DashboardSection) => {
    setDashboardSection(section);
    if (typeof window !== 'undefined') {
      const targetPath = section === 'overall' ? '/dashboard' : `/dashboard/${section}`;
      if (window.location.pathname !== targetPath) {
        window.history.pushState(null, '', targetPath);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleToggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  // Derive real earned achievements strictly from persisted student activity
  const achievements = useMemo<StudentAchievement[]>(() => {
    const list: StudentAchievement[] = [];
    const today = new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });

    if (progress.aptitudeAttempts.length >= 1) {
      list.push({
        id: 'ach-aptitude-1',
        title: 'Aptitude Explorer',
        description: `Completed ${progress.aptitudeAttempts.length} aptitude assessment${
          progress.aptitudeAttempts.length > 1 ? 's' : ''
        }.`,
        earnedAt: progress.aptitudeAttempts[0]?.date || today,
        category: 'Aptitude',
      });
    }

    if (progress.aptitudeAttempts.length >= 3) {
      list.push({
        id: 'ach-aptitude-3',
        title: 'Consistent Quantitative Practice',
        description: 'Completed 3 or more aptitude mock tests.',
        earnedAt: progress.aptitudeAttempts[0]?.date || today,
        category: 'Aptitude',
      });
    }

    if (progress.solvedProblemIds.length >= 1) {
      list.push({
        id: 'ach-coding-1',
        title: 'First Accepted C Solution',
        description: `Solved ${progress.solvedProblemIds.length} C programming question${
          progress.solvedProblemIds.length > 1 ? 's' : ''
        } in Programming Practice.`,
        earnedAt: today,
        category: 'Coding',
      });
    }

    if (progress.solvedProblemIds.length >= 5) {
      list.push({
        id: 'ach-coding-5',
        title: 'C Logic Builder',
        description: 'Solved 5 or more C17 programming questions.',
        earnedAt: today,
        category: 'Coding',
      });
    }

    if (progress.interviewPrepCompletedIds.length >= 1) {
      list.push({
        id: 'ach-prep-1',
        title: 'Interview Playbook Starter',
        description: `Reviewed ${progress.interviewPrepCompletedIds.length} interview preparation topic${
          progress.interviewPrepCompletedIds.length > 1 ? 's' : ''
        }.`,
        earnedAt: today,
        category: 'Interview',
      });
    }

    if (progress.interviewReports.length >= 1) {
      list.push({
        id: 'ach-ai-1',
        title: 'AI Mock Interview Finisher',
        description: `Completed ${progress.interviewReports.length} evaluated AI mock interview${
          progress.interviewReports.length > 1 ? 's' : ''
        }.`,
        earnedAt: progress.interviewReports[0]?.date || today,
        category: 'Interview',
      });
    }

    if ((currentUser.targetCompanies?.length ?? 0) >= 1) {
      list.push({
        id: 'ach-companies-1',
        title: 'Target Companies Shortlisted',
        description: `Tracking ${currentUser.targetCompanies!.length} target compan${
          currentUser.targetCompanies!.length > 1 ? 'ies' : 'y'
        } for placement prep.`,
        earnedAt: today,
        category: 'Profile',
      });
    }

    return list;
  }, [progress, currentUser.targetCompanies]);

  // Auth Handlers
  const handleRegisterSuccess = (newUser: RegisteredUser, confirmationRequired = false) => {
    setPrefilledEmail(newUser.email);
    setRegistrationMessage(confirmationRequired
      ? `Welcome ${newUser.name}! Confirm your email using the link we sent before signing in.`
      : `Welcome ${newUser.name}! Your Campus Prep account has been created successfully. Please sign in with your email and password.`);
    setAuthToken(null);
    setProgress(EMPTY_PROGRESS);
    navigateAuthScreen('login');
  };

  const handleLoginSuccess = async (user: RegisteredUser, token: string) => {
    let resolvedUser = user;
    let resolvedProgress = EMPTY_PROGRESS;

    try {
      const meRes = await fetch('/api/auth/me', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (meRes.ok) {
        const meData = await meRes.json();
        if (meData?.user) {
          resolvedUser = meData.user as RegisteredUser;
        }
        if (meData?.progress) {
          resolvedProgress = meData.progress as StudentProgressData;
        }
      }
    } catch {
      // Fall back to login payload user if /me fails transiently
    }

    setCurrentUser(resolvedUser);
    setProgress(resolvedProgress);
    setAuthToken(token);
    setRegistrationMessage(null);
    setAuthScreen('authenticated');

    // Always redirect to the Main Homepage after login
    setCurrentRoute('/');
    setInterviewTopicId(null);
    setDashboardSection('overall');
    setProfileEditMode(false);
    if (typeof window !== 'undefined') {
      if (window.location.pathname !== '/') {
        window.history.pushState(null, '', '/');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSignOut = () => {
    if (supabaseBrowserClient) {
      void supabaseBrowserClient.auth.signOut().then(({ error }) => {
        if (error) console.error('Supabase sign-out failed:', error);
      });
    }
    setAuthToken(null);
    setCurrentUser(EMPTY_STUDENT_PROFILE);
    setProgress(EMPTY_PROGRESS);
    setCurrentRoute('/');
    setInterviewTopicId(null);
    setDashboardSection('overall');
    setProfileEditMode(false);
    setRegistrationMessage(null);
    navigateAuthScreen('welcome');
  };

  // Real Persistence Handlers
  const handleSaveProfile = async (updatedFields: {
    name: string;
    college: string;
    programme: string;
    branch: string;
    graduationYear: number;
    semester: string;
    targetRole: string;
    skills: string[];
    targetCompanies: string[];
  }): Promise<{ success: boolean; error?: string }> => {
    if (!authToken) {
      return { success: false, error: 'Authentication required.' };
    }
    try {
      const res = await fetch('/api/student/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify(updatedFields),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.success || !data?.user) {
        return { success: false, error: data?.error || 'Could not update profile.' };
      }
      setCurrentUser(data.user as RegisteredUser);
      setProfileEditMode(false);
      return { success: true };
    } catch {
      return { success: false, error: 'Network error while saving profile.' };
    }
  };

  const handleToggleTargetCompany = async (companyName: string) => {
    if (!authToken) return;
    const current = Array.isArray(currentUser.targetCompanies)
      ? currentUser.targetCompanies
      : [];
    const nextCompanies = current.includes(companyName)
      ? current.filter((c) => c !== companyName)
      : [...current, companyName];

    setCurrentUser((prev) => ({
      ...prev,
      targetCompanies: nextCompanies,
      targetCompany: nextCompanies.join(' / '),
    }));

    try {
      const res = await fetch('/api/student/target-companies', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify({ targetCompanies: nextCompanies }),
      });
      const data = await res.json().catch(() => null);
      if (res.ok && data?.success && data?.user) {
        setCurrentUser(data.user as RegisteredUser);
      }
    } catch {
      // Revert on network failure
      setCurrentUser((prev) => ({
        ...prev,
        targetCompanies: current,
        targetCompany: current.join(' / '),
      }));
    }
  };

  const handleSaveTestAttempt = async (newRecord: TestAttemptRecord) => {
    setProgress((prev) => ({
      ...prev,
      aptitudeAttempts: [newRecord, ...prev.aptitudeAttempts],
    }));

    if (!authToken) return;
    try {
      const res = await fetch('/api/student/progress/aptitude', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify({ record: newRecord }),
      });
      const data = await res.json().catch(() => null);
      if (res.ok && data?.success && data?.progress) {
        setProgress(data.progress as StudentProgressData);
      }
    } catch {
      // Keep local update if offline
    }
  };

  const handleProblemSolved = async (problemId: string) => {
    setProgress((prev) => ({
      ...prev,
      solvedProblemIds: prev.solvedProblemIds.includes(problemId)
        ? prev.solvedProblemIds
        : [problemId, ...prev.solvedProblemIds],
    }));

    if (!authToken) return;
    try {
      const res = await fetch('/api/student/progress/coding', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify({ problemId }),
      });
      const data = await res.json().catch(() => null);
      if (res.ok && data?.success && data?.progress) {
        setProgress(data.progress as StudentProgressData);
      }
    } catch {
      // Keep local update if offline
    }
  };

  const handleInterviewFinished = async (report: CompletedInterviewReport) => {
    setProgress((prev) => ({
      ...prev,
      interviewReports: [report, ...prev.interviewReports],
    }));

    if (!authToken) return;
    try {
      const res = await fetch('/api/student/progress/interview', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify({ report }),
      });
      const data = await res.json().catch(() => null);
      if (res.ok && data?.success && data?.progress) {
        setProgress(data.progress as StudentProgressData);
      }
    } catch {
      // Keep local update if offline
    }
  };

  const handleTogglePrepModule = async (moduleId: string) => {
    setProgress((prev) => {
      const exists = prev.interviewPrepCompletedIds.includes(moduleId);
      const currentEntry = resolveTopicActivity(
        moduleId,
        prev.interviewPrepCompletedIds,
        prev.interviewTopicProgress
      );
      return {
        ...prev,
        interviewPrepCompletedIds: exists
          ? prev.interviewPrepCompletedIds.filter((id) => id !== moduleId)
          : [moduleId, ...prev.interviewPrepCompletedIds],
        interviewTopicProgress: {
          ...(prev.interviewTopicProgress || {}),
          [moduleId]: {
            ...currentEntry,
            opened: true,
            reviewed: !exists,
          },
        },
      };
    });

    if (!authToken) return;
    try {
      const res = await fetch('/api/student/progress/prep-topic', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify({ moduleId }),
      });
      const data = await res.json().catch(() => null);
      if (res.ok && data?.success && data?.progress) {
        setProgress(data.progress as StudentProgressData);
      }
    } catch {
      // Keep local update if offline
    }
  };

  const handleOpenPrepTopic = useCallback(
    async (topicId: string) => {
      setProgress((prev) => {
        const currentEntry = resolveTopicActivity(
          topicId,
          prev.interviewPrepCompletedIds,
          prev.interviewTopicProgress
        );
        if (currentEntry.opened) return prev;
        return {
          ...prev,
          interviewTopicProgress: {
            ...(prev.interviewTopicProgress || {}),
            [topicId]: {
              ...currentEntry,
              opened: true,
              openedAt: new Date().toISOString(),
            },
          },
        };
      });

      if (!authToken) return;
      try {
        const res = await fetch('/api/student/progress/interview-prep/open', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${authToken}`,
          },
          body: JSON.stringify({ topicId }),
        });
        const data = await res.json().catch(() => null);
        if (res.ok && data?.success && data?.progress) {
          setProgress(data.progress as StudentProgressData);
        }
      } catch {
        // Keep local update if offline
      }
    },
    [authToken]
  );

  const handleSavePrepPracticeAnswer = useCallback(
    async (topicId: string, questionId: string, answerText: string) => {
      setProgress((prev) => {
        const currentEntry = resolveTopicActivity(
          topicId,
          prev.interviewPrepCompletedIds,
          prev.interviewTopicProgress
        );
        const trimmed = answerText.trim();
        const nextAnswers = { ...currentEntry.savedAnswers };
        let nextPracticed = [...currentEntry.practicedQuestionIds];
        if (trimmed.length > 0) {
          nextAnswers[questionId] = answerText;
          if (!nextPracticed.includes(questionId)) {
            nextPracticed.push(questionId);
          }
        } else {
          delete nextAnswers[questionId];
          nextPracticed = nextPracticed.filter((id) => id !== questionId);
        }
        return {
          ...prev,
          interviewTopicProgress: {
            ...(prev.interviewTopicProgress || {}),
            [topicId]: {
              ...currentEntry,
              opened: true,
              savedAnswers: nextAnswers,
              practicedQuestionIds: nextPracticed,
            },
          },
        };
      });

      if (!authToken) return;
      try {
        const res = await fetch('/api/student/progress/interview-prep/practice', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${authToken}`,
          },
          body: JSON.stringify({ topicId, questionId, answerText }),
        });
        const data = await res.json().catch(() => null);
        if (res.ok && data?.success && data?.progress) {
          setProgress(data.progress as StudentProgressData);
        }
      } catch {
        // Keep local update if offline
      }
    },
    [authToken]
  );

  const handleSavePrepQuizResult = useCallback(
    async (topicId: string, score: number, total: number) => {
      setProgress((prev) => {
        const currentEntry = resolveTopicActivity(
          topicId,
          prev.interviewPrepCompletedIds,
          prev.interviewTopicProgress
        );
        return {
          ...prev,
          interviewTopicProgress: {
            ...(prev.interviewTopicProgress || {}),
            [topicId]: {
              ...currentEntry,
              opened: true,
              quizCompleted: true,
              lastQuizScore: score,
              bestQuizScore:
                currentEntry.bestQuizScore === null
                  ? score
                  : Math.max(currentEntry.bestQuizScore, score),
              quizTotal: total,
              quizAttempts: (currentEntry.quizAttempts || 0) + 1,
              lastQuizAt: new Date().toISOString(),
            },
          },
        };
      });

      if (!authToken) return;
      try {
        const res = await fetch('/api/student/progress/interview-prep/quiz', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${authToken}`,
          },
          body: JSON.stringify({ topicId, score, total }),
        });
        const data = await res.json().catch(() => null);
        if (res.ok && data?.success && data?.progress) {
          setProgress(data.progress as StudentProgressData);
        }
      } catch {
        // Keep local update if offline
      }
    },
    [authToken]
  );

  // Unauthenticated screens
  if (!authToken) {
    if (authScreen === 'login') {
      return (
        <LoginView
          onLoginSuccess={handleLoginSuccess}
          onGoToRegister={() => {
            setRegistrationMessage(null);
            navigateAuthScreen('register');
          }}
          onGoToWelcome={() => navigateAuthScreen('welcome')}
          prefilledEmail={prefilledEmail}
          registrationSuccessMessage={registrationMessage}
        />
      );
    }

    if (authScreen === 'register') {
      return (
        <RegisterView
          onRegisterSuccess={handleRegisterSuccess}
          onGoToLogin={() => {
            setRegistrationMessage(null);
            navigateAuthScreen('login');
          }}
          onGoToWelcome={() => navigateAuthScreen('welcome')}
        />
      );
    }

    return (
      <WelcomeView
        onEnter={() => navigateAuthScreen('login')}
        onRegister={() => navigateAuthScreen('register')}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7FB] dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
      {/* Top Navigation Bar */}
      <Navbar
        currentRoute={currentRoute}
        onNavigate={navigateTo}
        user={currentUser}
        achievements={achievements}
        onSignOut={handleSignOut}
      />

      {/* Main Content Viewport */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {/* Main Homepage (/) */}
        {currentRoute === '/' && (
          <HomepageView user={currentUser} onNavigate={navigateTo} />
        )}

        {/* Aptitude Practice (/aptitude) */}
        {currentRoute === '/aptitude' && (
          <PracticeTestView
            initialCategory="Aptitude"
            pastRecords={progress.aptitudeAttempts}
            onSaveTestAttempt={handleSaveTestAttempt}
            onBackToDashboard={() => navigateTo('/')}
            backLabel="Back to Home"
          />
        )}

        {/* Programming Practice (/coding) */}
        {currentRoute === '/coding' && (
          <ProgrammingPracticeView
            authToken={authToken}
            solvedProblemIds={progress.solvedProblemIds}
            onProblemSolved={handleProblemSolved}
            onBackToDashboard={() => navigateTo('/')}
            backLabel="Back to Home"
          />
        )}

        {/* Interview Preparation Guides (/interview-prep and /interview-prep/:topicId) */}
        {currentRoute === '/interview-prep' && (() => {
          const activeTopic = getInterviewTopicById(interviewTopicId);
          if (activeTopic) {
            const trackTopics = INTERVIEW_PREP_TOPICS.filter(
              (t) => t.track === activeTopic.track
            );
            const idxInTrack = trackTopics.findIndex((t) => t.id === activeTopic.id);
            const nextTopic =
              idxInTrack >= 0 && idxInTrack + 1 < trackTopics.length
                ? trackTopics[idxInTrack + 1]
                : null;
            return (
              <InterviewTopicDetailView
                topic={activeTopic}
                activity={resolveTopicActivity(
                  activeTopic.id,
                  progress.interviewPrepCompletedIds,
                  progress.interviewTopicProgress
                )}
                nextTopic={nextTopic}
                onBackToPrep={() => navigateTo('/interview-prep')}
                onSelectTopic={navigateToInterviewTopic}
                onNavigate={navigateTo}
                onTopicOpened={handleOpenPrepTopic}
                onToggleReviewed={handleTogglePrepModule}
                onSavePracticeAnswer={handleSavePrepPracticeAnswer}
                onSaveQuizResult={handleSavePrepQuizResult}
              />
            );
          }

          return (
            <InterviewPrepView
              completedModuleIds={progress.interviewPrepCompletedIds}
              topicProgressMap={progress.interviewTopicProgress}
              onToggleModuleCompleted={handleTogglePrepModule}
              onOpenTopic={navigateToInterviewTopic}
              onNavigate={navigateTo}
            />
          );
        })()}

        {/* Meet Your AI Interviewer (/ai-interviewer) */}
        {currentRoute === '/ai-interviewer' && (
          <MockInterviewView
            onBackToDashboard={() => navigateTo('/')}
            backLabel="Back to Home"
            studentName={currentUser.name}
            initialReport={progress.interviewReports[0] ?? null}
            onInterviewFinished={handleInterviewFinished}
          />
        )}

        {/* Company Guides (/companies) */}
        {currentRoute === '/companies' && (
          <CompanyGuidesView
            targetCompanies={
              Array.isArray(currentUser.targetCompanies) ? currentUser.targetCompanies : []
            }
            onToggleTargetCompany={handleToggleTargetCompany}
            onNavigate={navigateTo}
          />
        )}

        {/* Dedicated Personal Placement Dashboard (/dashboard) */}
        {currentRoute === '/dashboard' && (
          <StudentDashboard
            user={currentUser}
            progress={progress}
            achievements={achievements}
            activeSection={dashboardSection}
            onSelectSection={handleSelectDashboardSection}
            onNavigate={navigateTo}
            onRemoveTargetCompany={handleToggleTargetCompany}
          />
        )}

        {/* Dedicated Student Profile Page (/profile) */}
        {currentRoute === '/profile' && (
          <ProfileView
            user={currentUser}
            achievements={achievements}
            initialEditMode={profileEditMode}
            onSaveProfile={handleSaveProfile}
            onNavigate={navigateTo}
          />
        )}

        {/* Settings Page (/settings) */}
        {currentRoute === '/settings' && (
          <SettingsView
            user={currentUser}
            isDark={isDark}
            onToggleTheme={handleToggleTheme}
            onNavigate={navigateTo}
          />
        )}
      </main>

      {/* Footer (no private PII exposed) */}
      <footer className="border-t border-blue-100 dark:border-slate-800 bg-white dark:bg-slate-900 py-6 text-xs text-slate-500 dark:text-slate-400 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-bold text-[#0F294A] dark:text-sky-400">Campus Prep</span>
            <span>·</span>
            <span>Placement &amp; Career Readiness Platform</span>
          </div>

          <div className="flex items-center gap-4 text-[11px] font-medium">
            <button
              type="button"
              onClick={() => navigateTo('/')}
              className="hover:text-[#0F294A] dark:hover:text-white transition-colors cursor-pointer"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => navigateTo('/dashboard')}
              className="hover:text-[#0F294A] dark:hover:text-white transition-colors cursor-pointer"
            >
              My Placement Dashboard
            </button>
            <button
              type="button"
              onClick={() => navigateTo('/profile')}
              className="hover:text-[#0F294A] dark:hover:text-white transition-colors cursor-pointer"
            >
              My Profile
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
