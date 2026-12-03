import React, { useEffect, useState } from 'react';
import { RegisteredUser } from '../../types';
import {
  PROGRAMME_OPTIONS,
  DEFAULT_PROGRAMME,
  BRANCH_OPTIONS,
  GRADUATION_YEAR_OPTIONS,
  SEMESTER_OPTIONS,
  validateEmailFormat,
  validatePhoneFormat,
  validatePasswordStrength,
} from '../../data/registrationConfig';
import {
  User,
  Mail,
  Phone,
  Hash,
  BookOpen,
  Building2,
  Calendar,
  Lock,
  ArrowRight,
  Eye,
  EyeOff,
  AlertCircle,
  CheckCircle2,
  Check,
  X,
  ArrowLeft,
  ShieldCheck,
  FileText,
  Loader2,
} from 'lucide-react';

interface RegisterViewProps {
  onRegisterSuccess: (newUser: RegisteredUser, confirmationRequired?: boolean) => void;
  onGoToLogin: () => void;
  onGoToWelcome: () => void;
}

type LegalModalType = 'terms' | 'privacy' | null;

interface RegistrationFormValues {
  fullName: string;
  email: string;
  phone: string;
  enrollmentNumber: string;
  programme: string;
  branch: string;
  graduationYear: string;
  semester: string;
  password: string;
  confirmPassword: string;
  acceptedTerms: boolean;
}

export const RegisterView: React.FC<RegisterViewProps> = ({
  onRegisterSuccess,
  onGoToLogin,
  onGoToWelcome,
}) => {
  const [form, setForm] = useState<RegistrationFormValues>({
    fullName: '',
    email: '',
    phone: '',
    enrollmentNumber: '',
    programme: DEFAULT_PROGRAMME,
    branch: '',
    graduationYear: '',
    semester: '',
    password: '',
    confirmPassword: '',
    acceptedTerms: false,
  });

  // Dynamically loadable options (with local fallback matching backend config)
  const [programmes, setProgrammes] = useState<string[]>(PROGRAMME_OPTIONS);
  const [branches, setBranches] = useState<string[]>(BRANCH_OPTIONS);
  const [graduationYears, setGraduationYears] = useState<number[]>(GRADUATION_YEAR_OPTIONS);
  const [semesters, setSemesters] = useState<string[]>(SEMESTER_OPTIONS);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [createdUser, setCreatedUser] = useState<RegisteredUser | null>(null);
  const [confirmationRequired, setConfirmationRequired] = useState(false);
  const [legalModal, setLegalModal] = useState<LegalModalType>(null);

  useEffect(() => {
    let active = true;
    fetch('/api/auth/options')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data) return;
        if (Array.isArray(data.programmes) && data.programmes.length > 0) {
          setProgrammes(data.programmes);
        }
        if (Array.isArray(data.branches) && data.branches.length > 0) {
          setBranches(data.branches);
        }
        if (Array.isArray(data.graduationYears) && data.graduationYears.length > 0) {
          const validYears = data.graduationYears
            .map((y: unknown) => Number(y))
            .filter((y: number) => Number.isInteger(y) && y >= 2027 && y <= 2035)
            .sort((a: number, b: number) => a - b);
          if (validYears.length > 0) {
            setGraduationYears(validYears);
          }
        }
        if (Array.isArray(data.semesters) && data.semesters.length > 0) {
          setSemesters(data.semesters);
        }
      })
      .catch(() => {
        // Keep static defaults from registrationConfig
      });
    return () => {
      active = false;
    };
  }, []);

  const passwordStrength = validatePasswordStrength(form.password);
  const passwordsMatch =
    form.confirmPassword.length > 0 && form.password === form.confirmPassword;

  const updateField = <K extends keyof RegistrationFormValues>(
    key: K,
    value: RegistrationFormValues[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setFieldErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
    if (formError) setFormError(null);
  };

  const validateClientForm = (): Record<string, string> => {
    const errors: Record<string, string> = {};

    if (!form.fullName.trim()) {
      errors.fullName = 'Full Name is required.';
    } else if (form.fullName.trim().length < 2) {
      errors.fullName = 'Please enter your full name (at least 2 characters).';
    }

    if (!form.email.trim()) {
      errors.email = 'Email Address is required.';
    } else if (!validateEmailFormat(form.email)) {
      errors.email = 'Please enter a valid email address (e.g., name@college.edu).';
    }

    if (!form.phone.trim()) {
      errors.phone = 'Phone Number is required.';
    } else if (!validatePhoneFormat(form.phone)) {
      errors.phone = 'Please enter a valid phone number (10 to 15 digits).';
    }

    if (!form.enrollmentNumber.trim()) {
      errors.enrollmentNumber = 'Enrollment Number is required.';
    } else if (!/^[A-Za-z0-9/_-]{3,32}$/.test(form.enrollmentNumber.trim())) {
      errors.enrollmentNumber =
        'Enrollment Number must be 3–32 characters using letters, numbers, hyphens, or slashes.';
    }

    if (!form.programme.trim()) {
      errors.programme = 'Please select your Programme.';
    }

    if (!form.branch.trim()) {
      errors.branch = 'Please select your Branch / Department.';
    }

    const gradYearNum = Number(form.graduationYear);
    if (!form.graduationYear.trim()) {
      errors.graduationYear = 'Please select your Graduation Year.';
    } else if (!Number.isInteger(gradYearNum) || gradYearNum < 2027 || gradYearNum > 2035) {
      errors.graduationYear = 'Graduation Year must be between 2027 and 2035.';
    }

    if (!form.semester.trim()) {
      errors.semester = 'Please select your Semester.';
    } else if (!semesters.includes(form.semester)) {
      errors.semester = 'Semester must be between 1st and 8th.';
    }

    if (!form.password) {
      errors.password = 'Create Password is required.';
    } else if (!passwordStrength.isValid) {
      errors.password =
        'Password is too weak. Meet all 5 requirements below (8+ chars, uppercase, lowercase, number, special character).';
    }

    if (!form.confirmPassword) {
      errors.confirmPassword = 'Confirm Password is required.';
    } else if (form.password !== form.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match. Confirm Password must match Create Password.';
    }

    if (!form.acceptedTerms) {
      errors.acceptedTerms =
        'You must accept the Terms and Conditions and Privacy Policy to create an account.';
    }

    return errors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const errors = validateClientForm();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setFormError(Object.values(errors)[0]);
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fullName: form.fullName.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          enrollmentNumber: form.enrollmentNumber.trim(),
          programme: form.programme,
          branch: form.branch,
          graduationYear: Number(form.graduationYear),
          semester: form.semester,
          password: form.password,
          confirmPassword: form.confirmPassword,
          acceptedTerms: form.acceptedTerms,
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || !data || data.success !== true || !data.user) {
        if (data?.fieldErrors && typeof data.fieldErrors === 'object') {
          setFieldErrors(data.fieldErrors);
        }
        setFormError(
          data?.error || 'Registration could not be completed. Please review your details and try again.'
        );
        return;
      }

      // Confirmed from backend before showing success screen (does NOT auto-open dashboard)
      setCreatedUser(data.user as RegisteredUser);
      setConfirmationRequired(data.confirmationRequired === true);
    } catch {
      setFormError('Unable to reach Campus Prep registration server. Please check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputBaseClass = (hasError: boolean) =>
    `w-full pl-10 pr-3.5 py-2.5 rounded-xl border text-sm transition-colors bg-slate-50/80 dark:bg-slate-950 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
      hasError
        ? 'border-rose-400 dark:border-rose-600 focus:ring-rose-500/30 focus:border-rose-500'
        : 'border-slate-200 dark:border-slate-800 focus:ring-[#3B82F6]/30 focus:border-[#0F294A] dark:focus:border-[#60A5FA]'
    }`;

  const selectBaseClass = (hasError: boolean) =>
    `w-full pl-10 pr-8 py-2.5 rounded-xl border text-sm transition-colors bg-slate-50/80 dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:ring-2 ${
      hasError
        ? 'border-rose-400 dark:border-rose-600 focus:ring-rose-500/30 focus:border-rose-500'
        : 'border-slate-200 dark:border-slate-800 focus:ring-[#3B82F6]/30 focus:border-[#0F294A] dark:focus:border-[#60A5FA]'
    }`;

  // Success state shown ONLY after backend confirms account creation
  if (createdUser) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center bg-[#F4F7FB] dark:bg-slate-950 px-4 py-10 text-slate-900 dark:text-slate-100">
        <div className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-2xl border border-blue-100 dark:border-slate-800 shadow-lg overflow-hidden">
          <div className="bg-[#0F294A] px-6 py-5 text-white flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center font-extrabold text-sm">
              CP
            </div>
            <div>
              <div className="text-lg font-extrabold tracking-tight">Campus Prep</div>
              <div className="text-xs text-blue-200">Student Registration Complete</div>
            </div>
          </div>

          <div className="p-6 sm:p-8 text-center space-y-5">
            <div className="w-14 h-14 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 text-[#0F294A] dark:text-blue-300 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
            </div>

            <div className="space-y-2">
              <h1 className="text-xl sm:text-2xl font-bold text-[#0F294A] dark:text-white">
                Your Campus Prep account has been created successfully!
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Welcome, <span className="font-semibold text-slate-900 dark:text-white">{createdUser.name}</span>.{' '}
                {confirmationRequired
                  ? 'Confirm your email using the link we sent before signing in.'
                  : 'Your B.Tech placement preparation profile is now registered and secured.'}
              </p>
            </div>

            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 p-4 text-left text-xs space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-slate-500">Email Address</span>
                <span className="font-mono font-semibold text-slate-900 dark:text-white">{createdUser.email}</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-slate-500">Enrollment Number</span>
                <span className="font-mono font-semibold text-slate-900 dark:text-white">{createdUser.enrollmentNumber}</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-slate-500">Programme &amp; Batch</span>
                <span className="font-semibold text-[#0F294A] dark:text-blue-300">
                  {createdUser.programme} · {createdUser.semester} Semester · Class of {createdUser.graduationYear}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-slate-500">Branch</span>
                <span className="font-medium text-slate-800 dark:text-slate-200 text-right">{createdUser.branch}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onRegisterSuccess(createdUser, confirmationRequired)}
              className="w-full py-3.5 px-5 rounded-xl bg-[#0F294A] hover:bg-[#173B6B] text-white text-sm font-bold shadow-sm transition-colors flex items-center justify-center gap-2 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:ring-offset-2"
            >
              <span>Continue to Login</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-[#F4F7FB] dark:bg-slate-950 px-4 py-8 sm:py-10 text-slate-900 dark:text-slate-100 transition-colors">
      <div className="w-full max-w-2xl space-y-6">
        {/* Top Back Action & Brand Header */}
        <div className="text-center space-y-2.5">
          <button
            type="button"
            onClick={onGoToWelcome}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-[#0F294A] dark:text-slate-400 dark:hover:text-blue-300 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </button>

          <div className="flex items-center justify-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#0F294A] text-white font-extrabold flex items-center justify-center text-sm shadow-sm tracking-tight">
              CP
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F294A] dark:text-white">
              Campus Prep
            </h1>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Student Registration — Create your B.Tech placement preparation account
          </p>
        </div>

        {/* Registration Card */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-blue-100 dark:border-slate-800 shadow-sm overflow-hidden">
          {/* Navy Header Strip */}
          <div className="bg-[#0F294A] px-6 py-4 text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              <h2 className="text-base font-bold tracking-tight">B.Tech Student Registration Form</h2>
              <p className="text-xs text-blue-200">
                All fields marked with * are mandatory. Passwords are encrypted securely.
              </p>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-blue-100 font-medium">
              <ShieldCheck className="w-4 h-4 text-sky-300 shrink-0" />
              <span>Secure Account Setup</span>
            </div>
          </div>

          <div className="p-6 sm:p-8 space-y-5">
            {formError && (
              <div
                role="alert"
                className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs text-rose-700 dark:text-rose-300 flex items-start gap-2.5"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span className="font-medium leading-relaxed">{formError}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Fields 1 to 9 in exact requested order */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* 1. Full Name */}
                <div>
                  <label
                    htmlFor="reg-full-name"
                    className="block text-xs font-semibold text-[#0F294A] dark:text-slate-200 mb-1.5"
                  >
                    1. Full Name <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="reg-full-name"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      value={form.fullName}
                      onChange={(e) => updateField('fullName', e.target.value)}
                      placeholder="Enter your full name"
                      required
                      aria-invalid={Boolean(fieldErrors.fullName)}
                      className={inputBaseClass(Boolean(fieldErrors.fullName))}
                    />
                  </div>
                  {fieldErrors.fullName && (
                    <p className="mt-1 text-[11px] text-rose-600 dark:text-rose-400 font-medium">
                      {fieldErrors.fullName}
                    </p>
                  )}
                </div>

                {/* 2. Email Address */}
                <div>
                  <label
                    htmlFor="reg-email"
                    className="block text-xs font-semibold text-[#0F294A] dark:text-slate-200 mb-1.5"
                  >
                    2. Email Address <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="reg-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      placeholder="student@university.edu"
                      required
                      aria-invalid={Boolean(fieldErrors.email)}
                      className={inputBaseClass(Boolean(fieldErrors.email))}
                    />
                  </div>
                  {fieldErrors.email && (
                    <p className="mt-1 text-[11px] text-rose-600 dark:text-rose-400 font-medium">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>

                {/* 3. Phone Number */}
                <div>
                  <label
                    htmlFor="reg-phone"
                    className="block text-xs font-semibold text-[#0F294A] dark:text-slate-200 mb-1.5"
                  >
                    3. Phone Number <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="reg-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      value={form.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      placeholder="+91 98765 43210"
                      required
                      aria-invalid={Boolean(fieldErrors.phone)}
                      className={inputBaseClass(Boolean(fieldErrors.phone))}
                    />
                  </div>
                  {fieldErrors.phone && (
                    <p className="mt-1 text-[11px] text-rose-600 dark:text-rose-400 font-medium">
                      {fieldErrors.phone}
                    </p>
                  )}
                </div>

                {/* 4. Enrollment Number */}
                <div>
                  <label
                    htmlFor="reg-enrollment"
                    className="block text-xs font-semibold text-[#0F294A] dark:text-slate-200 mb-1.5"
                  >
                    4. Enrollment Number <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <Hash className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="reg-enrollment"
                      name="enrollmentNumber"
                      type="text"
                      value={form.enrollmentNumber}
                      onChange={(e) => updateField('enrollmentNumber', e.target.value)}
                      placeholder="e.g. BT2027CS042"
                      required
                      aria-invalid={Boolean(fieldErrors.enrollmentNumber)}
                      className={inputBaseClass(Boolean(fieldErrors.enrollmentNumber))}
                    />
                  </div>
                  {fieldErrors.enrollmentNumber && (
                    <p className="mt-1 text-[11px] text-rose-600 dark:text-rose-400 font-medium">
                      {fieldErrors.enrollmentNumber}
                    </p>
                  )}
                </div>

                {/* 5. Programme */}
                <div>
                  <label
                    htmlFor="reg-programme"
                    className="block text-xs font-semibold text-[#0F294A] dark:text-slate-200 mb-1.5"
                  >
                    5. Programme <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <BookOpen className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <select
                      id="reg-programme"
                      name="programme"
                      value={form.programme}
                      onChange={(e) => updateField('programme', e.target.value)}
                      required
                      aria-invalid={Boolean(fieldErrors.programme)}
                      className={selectBaseClass(Boolean(fieldErrors.programme))}
                    >
                      {programmes.map((prog) => (
                        <option key={prog} value={prog}>
                          {prog}
                        </option>
                      ))}
                    </select>
                  </div>
                  {fieldErrors.programme && (
                    <p className="mt-1 text-[11px] text-rose-600 dark:text-rose-400 font-medium">
                      {fieldErrors.programme}
                    </p>
                  )}
                </div>

                {/* 6. Branch / Department */}
                <div>
                  <label
                    htmlFor="reg-branch"
                    className="block text-xs font-semibold text-[#0F294A] dark:text-slate-200 mb-1.5"
                  >
                    6. Branch / Department <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <Building2 className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <select
                      id="reg-branch"
                      name="branch"
                      value={form.branch}
                      onChange={(e) => updateField('branch', e.target.value)}
                      required
                      aria-invalid={Boolean(fieldErrors.branch)}
                      className={selectBaseClass(Boolean(fieldErrors.branch))}
                    >
                      <option value="">Select Branch / Department</option>
                      {branches.map((branchOption) => (
                        <option key={branchOption} value={branchOption}>
                          {branchOption}
                        </option>
                      ))}
                    </select>
                  </div>
                  {fieldErrors.branch && (
                    <p className="mt-1 text-[11px] text-rose-600 dark:text-rose-400 font-medium">
                      {fieldErrors.branch}
                    </p>
                  )}
                </div>

                {/* 7. Graduation Year */}
                <div>
                  <label
                    htmlFor="reg-graduation-year"
                    className="block text-xs font-semibold text-[#0F294A] dark:text-slate-200 mb-1.5"
                  >
                    7. Graduation Year <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <select
                      id="reg-graduation-year"
                      name="graduationYear"
                      value={form.graduationYear}
                      onChange={(e) => updateField('graduationYear', e.target.value)}
                      required
                      aria-invalid={Boolean(fieldErrors.graduationYear)}
                      className={selectBaseClass(Boolean(fieldErrors.graduationYear))}
                    >
                      <option value="">Select Graduation Year</option>
                      {graduationYears.map((year) => (
                        <option key={year} value={String(year)}>
                          {year}
                        </option>
                      ))}
                    </select>
                  </div>
                  {fieldErrors.graduationYear && (
                    <p className="mt-1 text-[11px] text-rose-600 dark:text-rose-400 font-medium">
                      {fieldErrors.graduationYear}
                    </p>
                  )}
                </div>

                {/* 8. Semester */}
                <div>
                  <label
                    htmlFor="reg-semester"
                    className="block text-xs font-semibold text-[#0F294A] dark:text-slate-200 mb-1.5"
                  >
                    8. Semester <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <BookOpen className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <select
                      id="reg-semester"
                      name="semester"
                      value={form.semester}
                      onChange={(e) => updateField('semester', e.target.value)}
                      required
                      aria-invalid={Boolean(fieldErrors.semester)}
                      className={selectBaseClass(Boolean(fieldErrors.semester))}
                    >
                      <option value="">Select Semester</option>
                      {semesters.map((sem) => (
                        <option key={sem} value={sem}>
                          {sem}
                        </option>
                      ))}
                    </select>
                  </div>
                  {fieldErrors.semester && (
                    <p className="mt-1 text-[11px] text-rose-600 dark:text-rose-400 font-medium">
                      {fieldErrors.semester}
                    </p>
                  )}
                </div>

                {/* 9. Create Password */}
                <div>
                  <label
                    htmlFor="reg-password"
                    className="block text-xs font-semibold text-[#0F294A] dark:text-slate-200 mb-1.5"
                  >
                    9. Create Password <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="reg-password"
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="new-password"
                      value={form.password}
                      onChange={(e) => updateField('password', e.target.value)}
                      placeholder="Create a strong password"
                      required
                      aria-invalid={Boolean(fieldErrors.password)}
                      className={`${inputBaseClass(Boolean(fieldErrors.password))} pr-10`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="p-1.5 text-slate-400 hover:text-[#0F294A] dark:hover:text-blue-300 absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {fieldErrors.password && (
                    <p className="mt-1 text-[11px] text-rose-600 dark:text-rose-400 font-medium">
                      {fieldErrors.password}
                    </p>
                  )}
                </div>

                {/* 10. Confirm Password */}
                <div>
                  <label
                    htmlFor="reg-confirm-password"
                    className="block text-xs font-semibold text-[#0F294A] dark:text-slate-200 mb-1.5"
                  >
                    10. Confirm Password <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="reg-confirm-password"
                      name="confirmPassword"
                      type={showConfirmPassword ? 'text' : 'password'}
                      autoComplete="new-password"
                      value={form.confirmPassword}
                      onChange={(e) => updateField('confirmPassword', e.target.value)}
                      placeholder="Re-enter your password"
                      required
                      aria-invalid={Boolean(fieldErrors.confirmPassword)}
                      className={`${inputBaseClass(Boolean(fieldErrors.confirmPassword))} pr-10`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword((prev) => !prev)}
                      aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
                      className="p-1.5 text-slate-400 hover:text-[#0F294A] dark:hover:text-blue-300 absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer"
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                  {fieldErrors.confirmPassword ? (
                    <p className="mt-1 text-[11px] text-rose-600 dark:text-rose-400 font-medium">
                      {fieldErrors.confirmPassword}
                    </p>
                  ) : passwordsMatch ? (
                    <p className="mt-1 text-[11px] text-emerald-600 dark:text-emerald-400 font-medium flex items-center gap-1">
                      <Check className="w-3 h-3" />
                      <span>Passwords match</span>
                    </p>
                  ) : null}
                </div>
              </div>

              {/* Password Strength Guidelines */}
              <div className="rounded-xl bg-blue-50/70 dark:bg-slate-800/60 border border-blue-100 dark:border-slate-700 p-3.5 space-y-2">
                <div className="text-[11px] font-semibold text-[#0F294A] dark:text-blue-200">
                  Password Requirements
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1.5 text-[11px]">
                  {[
                    { ok: passwordStrength.minLength, label: 'Minimum 8 characters' },
                    { ok: passwordStrength.hasUppercase, label: 'At least 1 uppercase letter' },
                    { ok: passwordStrength.hasLowercase, label: 'At least 1 lowercase letter' },
                    { ok: passwordStrength.hasNumber, label: 'At least 1 number' },
                    { ok: passwordStrength.hasSpecialChar, label: 'At least 1 special character' },
                  ].map((rule) => (
                    <div
                      key={rule.label}
                      className={`flex items-center gap-1.5 ${
                        rule.ok
                          ? 'text-emerald-700 dark:text-emerald-400 font-medium'
                          : 'text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {rule.ok ? (
                        <Check className="w-3.5 h-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <span className="w-3.5 h-3.5 shrink-0 inline-flex items-center justify-center text-slate-400">
                          ·
                        </span>
                      )}
                      <span>{rule.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Mandatory Terms and Conditions & Privacy Policy Checkbox */}
              <div className="rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 p-4 space-y-1.5">
                <label className="flex items-start gap-3 cursor-pointer select-none">
                  <input
                    id="reg-terms"
                    name="acceptedTerms"
                    type="checkbox"
                    checked={form.acceptedTerms}
                    onChange={(e) => updateField('acceptedTerms', e.target.checked)}
                    required
                    aria-invalid={Boolean(fieldErrors.acceptedTerms)}
                    className="mt-0.5 w-4 h-4 rounded border-slate-300 text-[#0F294A] accent-[#0F294A] focus:ring-[#3B82F6] shrink-0 cursor-pointer"
                  />
                  <span className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                    I agree to the{' '}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setLegalModal('terms');
                      }}
                      className="font-semibold text-[#0F294A] dark:text-blue-300 underline hover:text-[#1D4ED8] cursor-pointer"
                    >
                      Terms and Conditions
                    </button>{' '}
                    and{' '}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setLegalModal('privacy');
                      }}
                      className="font-semibold text-[#0F294A] dark:text-blue-300 underline hover:text-[#1D4ED8] cursor-pointer"
                    >
                      Privacy Policy
                    </button>
                    . <span className="text-rose-500">*</span>
                  </span>
                </label>
                {fieldErrors.acceptedTerms && (
                  <p className="text-[11px] text-rose-600 dark:text-rose-400 font-medium pl-7">
                    {fieldErrors.acceptedTerms}
                  </p>
                )}
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 px-5 rounded-xl bg-[#0F294A] hover:bg-[#173B6B] disabled:opacity-60 disabled:cursor-not-allowed text-white text-sm font-bold shadow-sm transition-all flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:ring-offset-2 cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Creating Campus Prep Account...</span>
                  </>
                ) : (
                  <>
                    <span>Create Campus Prep Account</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Switch to Login */}
        <div className="text-center text-xs text-slate-600 dark:text-slate-400">
          <span>Already registered on Campus Prep? </span>
          <button
            type="button"
            onClick={onGoToLogin}
            className="font-bold text-[#0F294A] dark:text-blue-300 hover:underline cursor-pointer"
          >
            Sign In Here
          </button>
        </div>
      </div>

      {/* Readable Terms & Conditions / Privacy Policy Modal */}
      {legalModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
        >
          <div className="w-full max-w-xl bg-white dark:bg-slate-900 rounded-2xl border border-blue-100 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
            <div className="bg-[#0F294A] px-6 py-4 text-white flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <FileText className="w-4 h-4 text-sky-300" />
                <h3 id="legal-modal-title" className="text-base font-bold">
                  {legalModal === 'terms'
                    ? 'Campus Prep — Terms and Conditions'
                    : 'Campus Prep — Privacy Policy'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                aria-label="Close modal"
                className="p-1.5 rounded-lg text-blue-100 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-4 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {legalModal === 'terms' ? (
                <>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                    Effective Date: November 2026 · Campus Prep Student Placement Platform
                  </p>
                  <div className="space-y-1.5">
                    <h4 className="font-bold text-[#0F294A] dark:text-white">
                      1. Student Account Eligibility &amp; Accuracy
                    </h4>
                    <p>
                      Campus Prep accounts are intended for enrolled engineering students preparing for internships and campus placement drives. You agree to provide accurate registration details, including your full name, valid email address, phone number, university enrollment number, programme, branch, and expected graduation year.
                    </p>
                  </div>
                  <div className="space-y-1.5">
                    <h4 className="font-bold text-[#0F294A] dark:text-white">
                      2. Acceptable Academic Use
                    </h4>
                    <p>
                      Aptitude practice sets, coding challenges, and mock interview evaluations on Campus Prep are provided solely for personal skill development. Sharing assessment keys or creating duplicate accounts under multiple enrollment numbers is prohibited.
                    </p>
                  </div>
                  <div className="space-y-1.5">
                    <h4 className="font-bold text-[#0F294A] dark:text-white">
                      3. Account Security &amp; Future Verification
                    </h4>
                    <p>
                      You are responsible for keeping your Campus Prep password confidential. In future platform updates, Campus Prep may introduce optional or mandatory email and SMS verification to protect your account.
                    </p>
                  </div>
                  <div className="space-y-1.5">
                    <h4 className="font-bold text-[#0F294A] dark:text-white">
                      4. Platform Updates
                    </h4>
                    <p>
                      Campus Prep may update placement modules, supported programmes, or these Terms from time to time to better serve B.Tech cohorts.
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                    Effective Date: November 2026 · Campus Prep Data Protection Commitment
                  </p>
                  <div className="space-y-1.5">
                    <h4 className="font-bold text-[#0F294A] dark:text-white">
                      1. Information We Collect
                    </h4>
                    <p>
                      When you register on Campus Prep, we collect your full name, email address, phone number, enrollment number, academic programme, branch/department, and graduation year, along with your test scores, coding submissions, and mock interview evaluations.
                    </p>
                  </div>
                  <div className="space-y-1.5">
                    <h4 className="font-bold text-[#0F294A] dark:text-white">
                      2. Secure Password &amp; Credential Handling
                    </h4>
                    <p>
                      Your password is never stored in plain text. Campus Prep hashes all passwords on the server using salted cryptographic key derivation before saving your account record.
                    </p>
                  </div>
                  <div className="space-y-1.5">
                    <h4 className="font-bold text-[#0F294A] dark:text-white">
                      3. How Your Data Is Used
                    </h4>
                    <p>
                      Your academic details and practice records are used strictly to personalize aptitude tests, coding benchmarks, cohort comparisons, and placement readiness feedback. We never sell student personal information to third parties.
                    </p>
                  </div>
                  <div className="space-y-1.5">
                    <h4 className="font-bold text-[#0F294A] dark:text-white">
                      4. Student Controls
                    </h4>
                    <p>
                      You may review your recorded assessment sheets and account settings anytime inside your Campus Prep profile after signing in.
                    </p>
                  </div>
                </>
              )}
            </div>

            <div className="px-6 py-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/80 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setLegalModal(legalModal === 'terms' ? 'privacy' : 'terms')}
                className="text-xs font-semibold text-[#0F294A] dark:text-blue-300 hover:underline cursor-pointer"
              >
                {legalModal === 'terms' ? 'Read Privacy Policy' : 'Read Terms and Conditions'}
              </button>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setLegalModal(null)}
                  className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    updateField('acceptedTerms', true);
                    setLegalModal(null);
                  }}
                  className="px-4 py-2 rounded-lg bg-[#0F294A] hover:bg-[#173B6B] text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  Accept &amp; Continue
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
