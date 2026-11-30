import React, { useEffect, useState } from 'react';
import { AppRoute, RegisteredUser, StudentAchievement } from '../../types';
import {
  PROGRAMME_OPTIONS,
  BRANCH_OPTIONS,
  GRADUATION_YEAR_OPTIONS,
  SEMESTER_OPTIONS,
  DEFAULT_PROGRAMME,
} from '../../data/registrationConfig';
import { COMPANY_GUIDES } from '../../data/companyGuidesData';
import {
  ArrowLeft,
  Award,
  BookOpen,
  Building2,
  Calendar,
  CheckCircle2,
  Edit3,
  GraduationCap,
  LayoutDashboard,
  Loader2,
  Plus,
  Save,
  Shield,
  X,
} from 'lucide-react';

interface ProfileViewProps {
  user: RegisteredUser;
  achievements: StudentAchievement[];
  initialEditMode?: boolean;
  onSaveProfile: (updatedFields: {
    name: string;
    college: string;
    programme: string;
    branch: string;
    graduationYear: number;
    semester: string;
    targetRole: string;
    skills: string[];
    targetCompanies: string[];
  }) => Promise<{ success: boolean; error?: string }>;
  onNavigate: (route: AppRoute) => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  user,
  achievements,
  initialEditMode = false,
  onSaveProfile,
  onNavigate,
}) => {
  const [isEditing, setIsEditing] = useState(initialEditMode);
  const [name, setName] = useState(user.name);
  const [college, setCollege] = useState(user.college);
  const [programme, setProgramme] = useState(user.programme || DEFAULT_PROGRAMME);
  const [branch, setBranch] = useState(user.branch || BRANCH_OPTIONS[0]);
  const [graduationYear, setGraduationYear] = useState<number>(
    user.graduationYear && GRADUATION_YEAR_OPTIONS.includes(user.graduationYear)
      ? user.graduationYear
      : GRADUATION_YEAR_OPTIONS[0]
  );
  const [semester, setSemester] = useState<string>(
    user.semester && SEMESTER_OPTIONS.includes(user.semester)
      ? user.semester
      : SEMESTER_OPTIONS[0]
  );
  const [targetRole, setTargetRole] = useState(user.targetRole);
  const [skills, setSkills] = useState<string[]>(Array.isArray(user.skills) ? user.skills : []);
  const [newSkill, setNewSkill] = useState('');
  const [targetCompanies, setTargetCompanies] = useState<string[]>(
    Array.isArray(user.targetCompanies) ? user.targetCompanies : []
  );
  const [newCompany, setNewCompany] = useState('');

  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [saveSuccess, setSaveSuccess] = useState<string | null>(null);

  useEffect(() => {
    setIsEditing(initialEditMode);
  }, [initialEditMode]);

  useEffect(() => {
    setName(user.name);
    setCollege(user.college);
    setProgramme(user.programme || DEFAULT_PROGRAMME);
    setBranch(user.branch || BRANCH_OPTIONS[0]);
    setGraduationYear(
      user.graduationYear && GRADUATION_YEAR_OPTIONS.includes(user.graduationYear)
        ? user.graduationYear
        : GRADUATION_YEAR_OPTIONS[0]
    );
    setSemester(
      user.semester && SEMESTER_OPTIONS.includes(user.semester)
        ? user.semester
        : SEMESTER_OPTIONS[0]
    );
    setTargetRole(user.targetRole);
    setSkills(Array.isArray(user.skills) ? user.skills : []);
    setTargetCompanies(Array.isArray(user.targetCompanies) ? user.targetCompanies : []);
  }, [user]);

  const handleAddSkill = () => {
    const trimmed = newSkill.trim();
    if (!trimmed) return;
    if (!skills.includes(trimmed)) {
      setSkills((prev) => [...prev, trimmed]);
    }
    setNewSkill('');
  };

  const handleAddCompany = (companyName?: string) => {
    const trimmed = (companyName ?? newCompany).trim();
    if (!trimmed) return;
    if (!targetCompanies.includes(trimmed)) {
      setTargetCompanies((prev) => [...prev, trimmed]);
    }
    if (!companyName) setNewCompany('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaveError(null);
    setSaveSuccess(null);

    if (!name.trim() || name.trim().length < 2) {
      setSaveError('Full Name must be at least 2 characters.');
      return;
    }
    if (!college.trim() || college.trim().length < 2) {
      setSaveError('University or college name is required.');
      return;
    }

    setIsSaving(true);
    const result = await onSaveProfile({
      name: name.trim(),
      college: college.trim(),
      programme,
      branch,
      graduationYear,
      semester,
      targetRole: targetRole.trim() || 'Software Development Engineer',
      skills,
      targetCompanies,
    });
    setIsSaving(false);

    if (!result.success) {
      setSaveError(result.error || 'Could not save profile changes.');
      return;
    }

    setSaveSuccess('Your Campus Prep profile has been saved.');
    setIsEditing(false);
  };

  const displaySkills = Array.isArray(user.skills) ? user.skills : [];
  const displayCompanies = Array.isArray(user.targetCompanies) ? user.targetCompanies : [];

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-bold rounded-xl bg-white dark:bg-slate-900 border border-blue-100 dark:border-slate-800 hover:bg-blue-50 dark:hover:bg-slate-800 text-[#0F294A] dark:text-slate-100 shadow-2xs transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-[#1D4ED8] dark:text-sky-400" />
          <span>Back to Home</span>
        </button>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => onNavigate('/dashboard')}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-xl bg-white dark:bg-slate-900 border border-blue-100 dark:border-slate-800 hover:bg-blue-50 dark:hover:bg-slate-800 text-[#0F294A] dark:text-slate-100 transition-colors cursor-pointer"
          >
            <LayoutDashboard className="w-3.5 h-3.5 text-[#1D4ED8] dark:text-sky-400" />
            <span>My Placement Dashboard</span>
          </button>

          {!isEditing && (
            <button
              type="button"
              onClick={() => {
                setSaveSuccess(null);
                setSaveError(null);
                setIsEditing(true);
              }}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl bg-[#0F294A] hover:bg-[#173B6B] text-white shadow-xs transition-colors cursor-pointer"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>Edit Profile</span>
            </button>
          )}
        </div>
      </div>

      {saveSuccess && (
        <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-800 dark:text-emerald-200 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span className="font-semibold">{saveSuccess}</span>
        </div>
      )}

      {saveError && (
        <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs text-rose-700 dark:text-rose-300">
          {saveError}
        </div>
      )}

      {isEditing ? (
        /* Edit Profile Form */
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl bg-white dark:bg-slate-900 border border-blue-100 dark:border-slate-800 p-6 sm:p-8 shadow-xs space-y-6"
        >
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
            <div>
              <h1 className="text-xl font-bold text-[#0F294A] dark:text-white">
                Edit Student Profile
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Update your academic details, skills, and target companies.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="text-xs font-semibold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 cursor-pointer"
            >
              Cancel
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label
                htmlFor="profile-name"
                className="block font-semibold text-[#0F294A] dark:text-slate-200 mb-1.5"
              >
                Full Name
              </label>
              <input
                id="profile-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/30"
              />
            </div>

            <div>
              <label
                htmlFor="profile-college"
                className="block font-semibold text-[#0F294A] dark:text-slate-200 mb-1.5"
              >
                University / College
              </label>
              <input
                id="profile-college"
                type="text"
                value={college}
                onChange={(e) => setCollege(e.target.value)}
                required
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/30"
              />
            </div>

            <div>
              <label
                htmlFor="profile-programme"
                className="block font-semibold text-[#0F294A] dark:text-slate-200 mb-1.5"
              >
                Programme
              </label>
              <select
                id="profile-programme"
                value={programme}
                onChange={(e) => setProgramme(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/30"
              >
                {PROGRAMME_OPTIONS.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="profile-branch"
                className="block font-semibold text-[#0F294A] dark:text-slate-200 mb-1.5"
              >
                Branch / Department
              </label>
              <select
                id="profile-branch"
                value={branch}
                onChange={(e) => setBranch(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/30"
              >
                {BRANCH_OPTIONS.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="profile-grad-year"
                className="block font-semibold text-[#0F294A] dark:text-slate-200 mb-1.5"
              >
                Graduation Year
              </label>
              <select
                id="profile-grad-year"
                value={String(graduationYear)}
                onChange={(e) => setGraduationYear(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/30"
              >
                {GRADUATION_YEAR_OPTIONS.map((yr) => (
                  <option key={yr} value={String(yr)}>
                    {yr}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="profile-semester"
                className="block font-semibold text-[#0F294A] dark:text-slate-200 mb-1.5"
              >
                Semester
              </label>
              <select
                id="profile-semester"
                value={semester}
                onChange={(e) => setSemester(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/30"
              >
                {SEMESTER_OPTIONS.map((sem) => (
                  <option key={sem} value={sem}>
                    {sem}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="profile-role"
                className="block font-semibold text-[#0F294A] dark:text-slate-200 mb-1.5"
              >
                Target Role
              </label>
              <input
                id="profile-role"
                type="text"
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                placeholder="e.g. Software Development Engineer"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/30"
              />
            </div>
          </div>

          {/* Skills Editor */}
          <div className="space-y-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
            <label
              htmlFor="profile-skill-input"
              className="block text-xs font-semibold text-[#0F294A] dark:text-slate-200"
            >
              Skills
            </label>
            <div className="flex gap-2">
              <input
                id="profile-skill-input"
                type="text"
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddSkill();
                  }
                }}
                placeholder="Add a skill (e.g. Java, React, SQL, Data Structures)"
                className="flex-1 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/30"
              />
              <button
                type="button"
                onClick={handleAddSkill}
                className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-blue-50 dark:bg-slate-800 text-[#0F294A] dark:text-sky-300 text-xs font-semibold hover:bg-blue-100 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add</span>
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-blue-50 dark:bg-blue-950/50 border border-blue-100 dark:border-blue-900 text-xs font-medium text-[#0F294A] dark:text-sky-300"
                >
                  <span>{skill}</span>
                  <button
                    type="button"
                    onClick={() => setSkills((prev) => prev.filter((s) => s !== skill))}
                    aria-label={`Remove ${skill}`}
                    className="text-slate-400 hover:text-rose-600 cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* Target Companies Editor */}
          <div className="space-y-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
            <label
              htmlFor="profile-company-input"
              className="block text-xs font-semibold text-[#0F294A] dark:text-slate-200"
            >
              Target Companies
            </label>
            <div className="flex gap-2">
              <input
                id="profile-company-input"
                type="text"
                value={newCompany}
                onChange={(e) => setNewCompany(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddCompany();
                  }
                }}
                placeholder="Add a target company (e.g. Amazon, Google, TCS)"
                className="flex-1 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/30"
              />
              <button
                type="button"
                onClick={() => handleAddCompany()}
                className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-blue-50 dark:bg-slate-800 text-[#0F294A] dark:text-sky-300 text-xs font-semibold hover:bg-blue-100 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add</span>
              </button>
            </div>

            <div className="flex flex-wrap gap-1.5 text-[11px]">
              <span className="text-slate-400 self-center mr-1">Quick add:</span>
              {COMPANY_GUIDES.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => handleAddCompany(g.name)}
                  className="px-2 py-1 rounded-md border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-slate-800 cursor-pointer"
                >
                  + {g.name}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap gap-2">
              {targetCompanies.map((company) => (
                <span
                  key={company}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#0F294A] text-white text-xs font-medium"
                >
                  <span>{company}</span>
                  <button
                    type="button"
                    onClick={() =>
                      setTargetCompanies((prev) => prev.filter((c) => c !== company))
                    }
                    aria-label={`Remove ${company}`}
                    className="text-blue-200 hover:text-white cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0F294A] hover:bg-[#173B6B] disabled:opacity-60 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
            >
              {isSaving ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Saving...</span>
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  <span>Save Changes</span>
                </>
              )}
            </button>
          </div>
        </form>
      ) : (
        /* Public Student Profile View (No Email, Phone, or Enrollment Number Displayed) */
        <div className="space-y-6">
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-blue-100 dark:border-slate-800 p-6 sm:p-8 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-6 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#0F294A] text-white text-2xl sm:text-3xl font-extrabold flex items-center justify-center shadow-xs shrink-0">
                  {user.name.trim().charAt(0).toUpperCase() || 'S'}
                </div>

                <div>
                  <h1 className="text-2xl font-extrabold text-[#0F294A] dark:text-white tracking-tight">
                    {user.name}
                  </h1>
                  <div className="text-sm text-slate-600 dark:text-slate-300 font-medium mt-0.5">
                    {user.college}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    Target Role: {user.targetRole}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 bg-blue-50/70 dark:bg-slate-800/60 px-3.5 py-2 rounded-xl border border-blue-100 dark:border-slate-700 shrink-0">
                <Shield className="w-4 h-4 text-[#1D4ED8] dark:text-sky-400" />
                <span>Private contact &amp; ID details hidden</span>
              </div>
            </div>

            {/* Core Academic Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 space-y-1">
                <div className="flex items-center gap-1.5 text-slate-500 font-medium">
                  <GraduationCap className="w-3.5 h-3.5 text-[#1D4ED8]" />
                  <span>Programme</span>
                </div>
                <div className="text-sm font-bold text-[#0F294A] dark:text-white">
                  {user.programme || 'B.Tech'}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 space-y-1">
                <div className="flex items-center gap-1.5 text-slate-500 font-medium">
                  <Building2 className="w-3.5 h-3.5 text-[#1D4ED8]" />
                  <span>Branch / Department</span>
                </div>
                <div className="text-sm font-bold text-[#0F294A] dark:text-white">
                  {user.branch || user.degree}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 space-y-1">
                <div className="flex items-center gap-1.5 text-slate-500 font-medium">
                  <BookOpen className="w-3.5 h-3.5 text-[#1D4ED8]" />
                  <span>Semester</span>
                </div>
                <div className="text-sm font-bold text-[#0F294A] dark:text-white">
                  {user.semester || '1st'}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 space-y-1">
                <div className="flex items-center gap-1.5 text-slate-500 font-medium">
                  <Calendar className="w-3.5 h-3.5 text-[#1D4ED8]" />
                  <span>Graduation Year</span>
                </div>
                <div className="text-sm font-bold font-mono tabular-nums text-[#0F294A] dark:text-white">
                  {user.graduationYear || '2028'}
                </div>
              </div>
            </div>
          </div>

          {/* Skills & Target Companies */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-blue-100 dark:border-slate-800 p-6 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-[#0F294A] dark:text-white">
                  Skills
                </h2>
                <button
                  type="button"
                  onClick={() => setIsEditing(true)}
                  className="text-xs font-semibold text-[#1D4ED8] dark:text-sky-400 hover:underline cursor-pointer"
                >
                  + Manage
                </button>
              </div>
              {displaySkills.length === 0 ? (
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  No skills added yet. Click Edit Profile to list your programming languages, frameworks, and tools.
                </p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {displaySkills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 rounded-lg bg-blue-50 dark:bg-blue-950/50 border border-blue-100 dark:border-blue-900 text-xs font-semibold text-[#0F294A] dark:text-sky-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-blue-100 dark:border-slate-800 p-6 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-[#0F294A] dark:text-white">
                  Target Companies
                </h2>
                <button
                  type="button"
                  onClick={() => onNavigate('/companies')}
                  className="text-xs font-semibold text-[#1D4ED8] dark:text-sky-400 hover:underline cursor-pointer"
                >
                  Browse Guides
                </button>
              </div>
              {displayCompanies.length === 0 ? (
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  No target companies added yet. Add companies in Edit Profile or from Company Guides.
                </p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {displayCompanies.map((comp) => (
                    <span
                      key={comp}
                      className="px-3 py-1 rounded-lg bg-[#0F294A] text-white text-xs font-semibold"
                    >
                      {comp}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Achievements */}
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-blue-100 dark:border-slate-800 p-6 shadow-xs space-y-4">
            <h2 className="text-base font-bold text-[#0F294A] dark:text-white">
              Achievements
            </h2>
            {achievements.length === 0 ? (
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Your preparation journey starts here. Complete your first practice session to earn achievements.
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {achievements.map((ach) => (
                  <div
                    key={ach.id}
                    className="p-3.5 rounded-xl border border-blue-100 dark:border-slate-800 bg-blue-50/40 dark:bg-slate-800/40 flex items-start gap-3"
                  >
                    <Award className="w-4 h-4 text-[#1D4ED8] dark:text-sky-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-bold text-[#0F294A] dark:text-white">
                        {ach.title}
                      </div>
                      <div className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">
                        {ach.description}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
