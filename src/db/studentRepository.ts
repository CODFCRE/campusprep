import { AsyncLocalStorage } from 'node:async_hooks';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { normalizePhoneForComparison } from '../data/registrationConfig';
import type {
  CompletedInterviewReport,
  InterviewTopicActivityRecord,
  RegisteredUser,
  StudentProgressData,
  TestAttemptRecord,
} from '../types';

export interface StoredStudentRecord {
  id: string;
  fullName: string;
  email: string;
  emailNormalized: string;
  phone: string;
  phoneNormalized: string;
  enrollmentNumber: string;
  enrollmentNormalized: string;
  programme: string;
  branch: string;
  graduationYear: number;
  passwordHash: string;
  acceptedTerms: boolean;
  acceptedTermsAt: string;
  verification: {
    emailVerified: boolean;
    phoneVerified: boolean;
    otpPhaseEnabled: boolean;
    otpPendingNotice: string;
  };
  asuId: string;
  college: string;
  degree: string;
  semester: string;
  gpa: number;
  targetRole: string;
  targetCompany: string;
  skills?: string[];
  targetCompanies?: string[];
  aptitudeAttempts?: TestAttemptRecord[];
  solvedProblemIds?: string[];
  interviewReports?: CompletedInterviewReport[];
  interviewPrepCompletedIds?: string[];
  interviewTopicProgress?: Record<string, InterviewTopicActivityRecord>;
  placementCycle: string;
  avatarUrl: string;
  createdAt: string;
}

export interface ProfileUpdatePayload {
  fullName: string;
  college: string;
  programme: string;
  branch: string;
  graduationYear: number;
  semester?: string;
  targetRole: string;
  skills: string[];
  targetCompanies: string[];
}

export type RegisterStudentOutcome =
  | {
      status: 201;
      user: RegisteredUser;
    }
  | {
      status: 409;
      error: string;
      fieldErrors: Record<string, string>;
    };

interface SupabaseStudentRow {
  id: string;
  full_name: string;
  email: string;
  email_normalized: string;
  phone: string;
  phone_normalized: string;
  enrollment_number: string;
  enrollment_normalized: string;
  programme: string;
  branch: string;
  graduation_year: number;
  semester: string;
  password_hash?: string;
  accepted_terms: boolean;
  accepted_terms_at: string;
  verification: StoredStudentRecord['verification'] | null;
  asu_id: string;
  college: string;
  degree: string;
  gpa: number | string;
  target_role: string;
  target_company: string;
  skills: string[] | null;
  target_companies: string[] | null;
  placement_cycle: string;
  avatar_url: string;
  created_at: string;
}

const SUPABASE_STUDENT_COLUMNS =
  'id, full_name, email, email_normalized, phone, phone_normalized, enrollment_number, enrollment_normalized, programme, branch, graduation_year, semester, accepted_terms, accepted_terms_at, verification, asu_id, college, degree, gpa, target_role, target_company, skills, target_companies, placement_cycle, avatar_url, created_at';

interface SupabaseAptitudeAttemptRow {
  id: string;
  student_id: string;
  set_id: string;
  set_title: string;
  difficulty: TestAttemptRecord['difficulty'];
  attempt_date: string;
  attempt_timestamp: number;
  total_questions: number;
  correct_count: number;
  score_percent: number;
  time_spent_seconds: number;
  avg_time_per_question_seconds: number | string;
  accuracy_percent: number;
  topic_breakdown: TestAttemptRecord['topicBreakdown'] | null;
  user_answers: Record<number, number> | null;
}

interface SupabaseInterviewReportRow {
  id: string;
  student_id: string;
  report_date: string;
  completed_at: string;
  overall_score: number;
  verdict: string;
  duration_minutes: number;
  total_questions: number;
  answered_count: number;
  average_pacing_wpm: number | string;
  total_filler_words: number;
  star_average_score: number | string;
  clarity_average_score: number | string;
  technical_average_score: number | string;
  confidence_score: number | string;
  responses: CompletedInterviewReport['responses'] | null;
  master_feedback: CompletedInterviewReport['masterFeedback'] | null;
}

interface SupabaseInterviewTopicProgressRow {
  student_id: string;
  topic_id: string;
  opened: boolean;
  opened_at: string | null;
  reviewed: boolean;
  reviewed_at: string | null;
  saved_answers: Record<string, string> | null;
  practiced_question_ids: string[] | null;
  quiz_completed: boolean;
  best_quiz_score: number | null;
  last_quiz_score: number | null;
  quiz_total: number;
  quiz_attempts: number;
  last_quiz_at: string | null;
}

const CURRENT_DIR =
  typeof import.meta !== 'undefined' && typeof import.meta.dirname === 'string'
    ? import.meta.dirname
    : typeof import.meta !== 'undefined' && typeof import.meta.url === 'string'
    ? path.dirname(fileURLToPath(import.meta.url))
    : process.cwd();
const BASE_DIR = path.resolve(CURRENT_DIR, '..', '..');
const IS_VERCEL = Boolean(process.env.VERCEL);
const DATA_DIR = IS_VERCEL
  ? path.resolve(os.tmpdir(), 'campus-prep-data')
  : path.resolve(BASE_DIR, 'data');
const STUDENTS_FILE = path.resolve(DATA_DIR, 'students.json');

if (!STUDENTS_FILE.startsWith(DATA_DIR + path.sep)) {
  throw new Error('Invalid student storage path configuration.');
}

let storeMutex: Promise<unknown> = Promise.resolve();
function withStoreLock<T>(fn: () => Promise<T>): Promise<T> {
  const next = storeMutex.then(fn, fn);
  storeMutex = next.catch(() => undefined);
  return next;
}

const supabaseRequestContext = new AsyncLocalStorage<SupabaseClient>();
let supabaseClient: SupabaseClient | null = null;

function getSupabaseConfig(): { url: string; publishableKey: string } | null {
  const url = (
    process.env.VITE_SUPABASE_URL ||
    process.env.SUPABASE_URL ||
    ''
  ).trim();
  const publishableKey = (process.env.VITE_SUPABASE_PUBLISHABLE_KEY || '').trim();

  return url && publishableKey ? { url, publishableKey } : null;
}

function createSupabaseClient(
  config: { url: string; publishableKey: string },
  accessToken?: string
): SupabaseClient {
  if (!isPublishableSupabaseKey(config.publishableKey)) {
    throw new Error('VITE_SUPABASE_PUBLISHABLE_KEY must contain a Supabase publishable or anon key.');
  }

  let parsed: URL;
  try {
    parsed = new URL(config.url);
  } catch {
    throw new Error('SUPABASE_URL is not a valid URL.');
  }

  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    throw new Error('SUPABASE_URL must use https: or http:.');
  }

  return createClient(
    parsed.toString().replace(/\/+$/, ''),
    config.publishableKey,
    {
      global: accessToken
        ? { headers: { Authorization: `Bearer ${accessToken}` } }
        : undefined,
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
      },
    }
  );
}

function isPublishableSupabaseKey(key: string): boolean {
  if (key.startsWith('sb_publishable_')) return true;
  const parts = key.split('.');
  if (parts.length !== 3) return false;
  try {
    const claims = JSON.parse(Buffer.from(parts[1], 'base64url').toString('utf8'));
    return claims.role === 'anon';
  } catch {
    return false;
  }
}

export function isSupabaseConfigured(): boolean {
  return getSupabaseConfig() !== null;
}

export function getSupabaseAuthClient(): SupabaseClient | null {
  const config = getSupabaseConfig();
  return config ? createSupabaseClient(config) : null;
}

export async function withSupabaseUserToken<T>(
  accessToken: string,
  callback: () => Promise<T>
): Promise<T> {
  const config = getSupabaseConfig();
  if (!config) {
    throw new Error('Supabase authentication is not configured.');
  }
  return supabaseRequestContext.run(createSupabaseClient(config, accessToken), callback);
}

function resolveSupabaseClient(): SupabaseClient | null {
  const requestClient = supabaseRequestContext.getStore();
  if (requestClient) return requestClient;
  if (supabaseClient) return supabaseClient;

  const config = getSupabaseConfig();
  if (!config) return null;

  supabaseClient = createSupabaseClient(config);
  return supabaseClient;
}

export function getStorageMode(): 'supabase' | 'local-json' {
  return isSupabaseConfigured() ? 'supabase' : 'local-json';
}

export function sanitizeStudent(record: StoredStudentRecord): RegisteredUser {
  const targetCompanies = Array.isArray(record.targetCompanies) ? record.targetCompanies : [];
  const skills = Array.isArray(record.skills) ? record.skills : [];
  return {
    id: record.id,
    name: record.fullName,
    email: record.email,
    phone: record.phone,
    enrollmentNumber: record.enrollmentNumber,
    programme: record.programme,
    branch: record.branch,
    graduationYear: record.graduationYear,
    acceptedTerms: record.acceptedTerms,
    verification: {
      emailVerified: record.verification?.emailVerified ?? false,
      phoneVerified: record.verification?.phoneVerified ?? false,
      otpPhaseEnabled: record.verification?.otpPhaseEnabled ?? false,
    },
    asuId: record.asuId,
    college: record.college,
    degree: record.degree,
    semester: record.semester,
    gpa: record.gpa,
    targetRole: record.targetRole,
    targetCompany:
      targetCompanies.length > 0 ? targetCompanies.join(' / ') : record.targetCompany,
    skills,
    targetCompanies,
    placementCycle: record.placementCycle,
    avatarUrl: '',
  };
}

export function extractProgress(record: StoredStudentRecord): StudentProgressData {
  const rawTopicMap =
    record.interviewTopicProgress &&
    typeof record.interviewTopicProgress === 'object' &&
    !Array.isArray(record.interviewTopicProgress)
      ? record.interviewTopicProgress
      : {};

  return {
    aptitudeAttempts: Array.isArray(record.aptitudeAttempts) ? record.aptitudeAttempts : [],
    solvedProblemIds: Array.isArray(record.solvedProblemIds) ? record.solvedProblemIds : [],
    interviewReports: Array.isArray(record.interviewReports) ? record.interviewReports : [],
    interviewPrepCompletedIds: Array.isArray(record.interviewPrepCompletedIds)
      ? record.interviewPrepCompletedIds
      : [],
    interviewTopicProgress: rawTopicMap,
  };
}

function mapSupabaseStudentRow(row: SupabaseStudentRow): StoredStudentRecord {
  return {
    id: row.id,
    fullName: row.full_name,
    email: row.email,
    emailNormalized: row.email_normalized,
    phone: row.phone,
    phoneNormalized: row.phone_normalized,
    enrollmentNumber: row.enrollment_number,
    enrollmentNormalized: row.enrollment_normalized,
    programme: row.programme,
    branch: row.branch,
    graduationYear: Number(row.graduation_year),
    passwordHash: row.password_hash ?? '',
    acceptedTerms: Boolean(row.accepted_terms),
    acceptedTermsAt: row.accepted_terms_at,
    verification: row.verification ?? {
      emailVerified: false,
      phoneVerified: false,
      otpPhaseEnabled: false,
      otpPendingNotice: 'OTP verification reserved for future release',
    },
    asuId: row.asu_id,
    college: row.college,
    degree: row.degree,
    semester: row.semester,
    gpa: Number(row.gpa ?? 0),
    targetRole: row.target_role,
    targetCompany: row.target_company,
    skills: Array.isArray(row.skills) ? row.skills : [],
    targetCompanies: Array.isArray(row.target_companies) ? row.target_companies : [],
    placementCycle: row.placement_cycle,
    avatarUrl: '',
    createdAt: row.created_at,
  };
}

function buildSupabaseStudentInsertRow(record: StoredStudentRecord) {
  return {
    id: record.id,
    full_name: record.fullName,
    email: record.email,
    email_normalized: record.emailNormalized,
    phone: record.phone,
    phone_normalized: record.phoneNormalized,
    enrollment_number: record.enrollmentNumber,
    enrollment_normalized: record.enrollmentNormalized,
    programme: record.programme,
    branch: record.branch,
    graduation_year: record.graduationYear,
    semester: record.semester,
    password_hash: record.passwordHash,
    accepted_terms: record.acceptedTerms,
    accepted_terms_at: record.acceptedTermsAt,
    verification: record.verification,
    asu_id: record.asuId,
    college: record.college,
    degree: record.degree,
    gpa: record.gpa,
    target_role: record.targetRole,
    target_company: record.targetCompany,
    skills: Array.isArray(record.skills) ? record.skills : [],
    target_companies: Array.isArray(record.targetCompanies) ? record.targetCompanies : [],
    placement_cycle: record.placementCycle,
    avatar_url: '',
    created_at: record.createdAt,
  };
}

function mapSupabaseAptitudeRow(row: SupabaseAptitudeAttemptRow): TestAttemptRecord {
  return {
    id: row.id,
    setId: row.set_id,
    setTitle: row.set_title,
    difficulty: row.difficulty,
    date: row.attempt_date,
    timestamp: Number(row.attempt_timestamp),
    totalQuestions: Number(row.total_questions),
    correctCount: Number(row.correct_count),
    scorePercent: Number(row.score_percent),
    timeSpentSeconds: Number(row.time_spent_seconds),
    avgTimePerQuestionSeconds: Number(row.avg_time_per_question_seconds),
    accuracyPercent: Number(row.accuracy_percent),
    topicBreakdown: Array.isArray(row.topic_breakdown) ? row.topic_breakdown : [],
    userAnswers: row.user_answers ?? {},
  };
}

function mapSupabaseInterviewRow(row: SupabaseInterviewReportRow): CompletedInterviewReport {
  return {
    id: row.id,
    date: row.report_date,
    completedAt: row.completed_at,
    overallScore: Number(row.overall_score),
    verdict: row.verdict,
    durationMinutes: Number(row.duration_minutes),
    totalQuestions: Number(row.total_questions),
    answeredCount: Number(row.answered_count),
    averagePacingWpm: Number(row.average_pacing_wpm),
    totalFillerWords: Number(row.total_filler_words),
    starAverageScore: Number(row.star_average_score),
    clarityAverageScore: Number(row.clarity_average_score),
    technicalAverageScore: Number(row.technical_average_score),
    confidenceScore: Number(row.confidence_score),
    responses: Array.isArray(row.responses) ? row.responses : [],
    masterFeedback: row.master_feedback ?? { strengths: [], improvements: [] },
  };
}

function mapSupabaseTopicProgressRow(
  row: SupabaseInterviewTopicProgressRow
): InterviewTopicActivityRecord {
  return {
    topicId: row.topic_id,
    opened: Boolean(row.opened),
    openedAt: row.opened_at ?? undefined,
    reviewed: Boolean(row.reviewed),
    reviewedAt: row.reviewed_at ?? undefined,
    savedAnswers:
      row.saved_answers && typeof row.saved_answers === 'object' ? row.saved_answers : {},
    practicedQuestionIds: Array.isArray(row.practiced_question_ids)
      ? row.practiced_question_ids
      : [],
    quizCompleted: Boolean(row.quiz_completed),
    bestQuizScore: typeof row.best_quiz_score === 'number' ? Number(row.best_quiz_score) : null,
    lastQuizScore: typeof row.last_quiz_score === 'number' ? Number(row.last_quiz_score) : null,
    quizTotal: Number(row.quiz_total ?? 0),
    quizAttempts: Number(row.quiz_attempts ?? 0),
    lastQuizAt: row.last_quiz_at ?? undefined,
  };
}

async function fetchSupabaseProgress(
  supabase: SupabaseClient,
  studentId: string
): Promise<StudentProgressData> {
  const [aptitudeRes, codingRes, interviewRes, prepRes, topicRes] = await Promise.all([
    supabase
      .from('student_aptitude_attempts')
      .select('*')
      .eq('student_id', studentId)
      .order('attempt_timestamp', { ascending: false }),
    supabase
      .from('student_solved_coding_questions')
      .select('problem_id, solved_at')
      .eq('student_id', studentId)
      .order('solved_at', { ascending: false }),
    supabase
      .from('student_interview_reports')
      .select('*')
      .eq('student_id', studentId)
      .order('created_at', { ascending: false }),
    supabase
      .from('student_interview_prep_progress')
      .select('module_id, completed_at')
      .eq('student_id', studentId)
      .order('completed_at', { ascending: false }),
    supabase
      .from('student_interview_topic_progress')
      .select('*')
      .eq('student_id', studentId),
  ]);

  if (aptitudeRes.error) throw aptitudeRes.error;
  if (codingRes.error) throw codingRes.error;
  if (interviewRes.error) throw interviewRes.error;
  if (prepRes.error) throw prepRes.error;

  const interviewTopicProgress: Record<string, InterviewTopicActivityRecord> = {};
  if (topicRes.error) {
    if (topicRes.error.code !== '42P01') {
      throw topicRes.error;
    }
  } else {
    for (const row of (topicRes.data as SupabaseInterviewTopicProgressRow[]) || []) {
      interviewTopicProgress[row.topic_id] = mapSupabaseTopicProgressRow(row);
    }
  }

  return {
    aptitudeAttempts: (aptitudeRes.data as SupabaseAptitudeAttemptRow[]).map(
      mapSupabaseAptitudeRow
    ),
    solvedProblemIds: (codingRes.data as Array<{ problem_id: string }>).map(
      (item) => item.problem_id
    ),
    interviewReports: (interviewRes.data as SupabaseInterviewReportRow[]).map(
      mapSupabaseInterviewRow
    ),
    interviewPrepCompletedIds: (prepRes.data as Array<{ module_id: string }>).map(
      (item) => item.module_id
    ),
    interviewTopicProgress,
  };
}

function buildDemoStudentRecord(passwordHash: string): StoredStudentRecord {
  return {
    id: 'stu-demo-001',
    fullName: 'Devin Chen',
    email: 'devin.chen@asu.edu',
    emailNormalized: 'devin.chen@asu.edu',
    phone: '+1 (480) 555-0192',
    phoneNormalized: normalizePhoneForComparison('+1 (480) 555-0192'),
    enrollmentNumber: 'CP20260001',
    enrollmentNormalized: 'CP20260001',
    programme: 'B.Tech',
    branch: 'Computer Science and Engineering (CSE)',
    graduationYear: 2028,
    passwordHash,
    acceptedTerms: true,
    acceptedTermsAt: '2026-09-01T00:00:00.000Z',
    verification: {
      emailVerified: false,
      phoneVerified: false,
      otpPhaseEnabled: false,
      otpPendingNotice: 'OTP verification disabled in current phase',
    },
    asuId: '1228490192',
    college: 'Campus Prep Institute of Technology',
    degree: 'B.Tech — Computer Science and Engineering (CSE)',
    semester: '4th',
    gpa: 3.88,
    targetRole: 'Software Development Engineer Intern',
    targetCompany: '',
    skills: [],
    targetCompanies: [],
    aptitudeAttempts: [],
    solvedProblemIds: [],
    interviewReports: [],
    interviewPrepCompletedIds: [],
    interviewTopicProgress: {},
    placementCycle: 'Class of 2028 Placement Cycle',
    avatarUrl: '',
    createdAt: '2026-09-01T00:00:00.000Z',
  };
}

function readLocalStudents(): StoredStudentRecord[] {
  if (!fs.existsSync(STUDENTS_FILE)) {
    return [];
  }
  const raw = fs.readFileSync(STUDENTS_FILE, 'utf8');
  const parsed = JSON.parse(raw);
  return Array.isArray(parsed) ? parsed : [];
}

function writeLocalStudentsAtomically(records: StoredStudentRecord[]): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const tempFile = path.resolve(DATA_DIR, `students.${crypto.randomBytes(6).toString('hex')}.tmp`);
  if (!tempFile.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid temp file path.');
  }
  fs.writeFileSync(tempFile, JSON.stringify(records, null, 2), 'utf8');
  fs.renameSync(tempFile, STUDENTS_FILE);
}

async function ensureLocalStudentStore(
  hashPasswordFn: (password: string) => Promise<string>
): Promise<StoredStudentRecord[]> {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(STUDENTS_FILE)) {
    const demoSeedPasswordHash = await hashPasswordFn(
      process.env.DEMO_STUDENT_PASSWORD || 'password123'
    );
    const seedStudent = buildDemoStudentRecord(demoSeedPasswordHash);
    writeLocalStudentsAtomically([seedStudent]);
    return [seedStudent];
  }
  return readLocalStudents();
}

export async function initStudentRepository(
  hashPasswordFn: (password: string) => Promise<string>
): Promise<void> {
  if (!resolveSupabaseClient()) {
    await ensureLocalStudentStore(hashPasswordFn);
  }
}

export async function findStudentByEmail(
  emailNormalized: string,
  hashPasswordFn: (password: string) => Promise<string>
): Promise<StoredStudentRecord | null> {
  const supabase = resolveSupabaseClient();
  if (!supabase) {
    const students = await ensureLocalStudentStore(hashPasswordFn);
    return students.find((s) => s.emailNormalized === emailNormalized) ?? null;
  }

  const { data, error } = await supabase
    .from('students')
    .select(SUPABASE_STUDENT_COLUMNS)
    .eq('email_normalized', emailNormalized)
    .maybeSingle();

  if (error) {
    throw error;
  }
  if (!data) {
    return null;
  }

  const student = mapSupabaseStudentRow(data as SupabaseStudentRow);
  const progress = await fetchSupabaseProgress(supabase, student.id);
  return {
    ...student,
    ...progress,
  };
}

export async function findStudentById(
  studentId: string,
  hashPasswordFn: (password: string) => Promise<string>
): Promise<{ user: RegisteredUser; progress: StudentProgressData } | null> {
  const supabase = resolveSupabaseClient();
  if (!supabase) {
    const students = await ensureLocalStudentStore(hashPasswordFn);
    const student = students.find((s) => s.id === studentId);
    if (!student) return null;
    return {
      user: sanitizeStudent(student),
      progress: extractProgress(student),
    };
  }

  const { data, error } = await supabase
    .from('students')
    .select(SUPABASE_STUDENT_COLUMNS)
    .eq('id', studentId)
    .maybeSingle();

  if (error) {
    throw error;
  }
  if (!data) {
    return null;
  }

  const student = mapSupabaseStudentRow(data as SupabaseStudentRow);
  const progress = await fetchSupabaseProgress(supabase, student.id);
  return {
    user: sanitizeStudent(student),
    progress,
  };
}

export async function registerStudent(
  newRecord: StoredStudentRecord,
  hashPasswordFn: (password: string) => Promise<string>
): Promise<RegisterStudentOutcome> {
  const supabase = resolveSupabaseClient();
  if (!supabase) {
    return withStoreLock(async (): Promise<RegisterStudentOutcome> => {
      const students = await ensureLocalStudentStore(hashPasswordFn);

      if (students.some((s) => s.emailNormalized === newRecord.emailNormalized)) {
        return {
          status: 409 as const,
          error: 'An account with this email address already exists.',
          fieldErrors: {
            email: 'This email address is already registered.',
          },
        };
      }

      if (students.some((s) => s.phoneNormalized === newRecord.phoneNormalized)) {
        return {
          status: 409 as const,
          error: 'An account with this phone number already exists.',
          fieldErrors: {
            phone: 'This phone number is already registered.',
          },
        };
      }

      if (students.some((s) => s.enrollmentNormalized === newRecord.enrollmentNormalized)) {
        return {
          status: 409 as const,
          error: 'This enrollment number is already registered.',
          fieldErrors: {
            enrollmentNumber: 'An account with this enrollment number already exists.',
          },
        };
      }

      writeLocalStudentsAtomically([newRecord, ...students]);
      return {
        status: 201 as const,
        user: sanitizeStudent(newRecord),
      };
    });
  }

  const [emailCheck, phoneCheck, enrollCheck] = await Promise.all([
    supabase
      .from('students')
      .select('id')
      .eq('email_normalized', newRecord.emailNormalized)
      .maybeSingle(),
    supabase
      .from('students')
      .select('id')
      .eq('phone_normalized', newRecord.phoneNormalized)
      .maybeSingle(),
    supabase
      .from('students')
      .select('id')
      .eq('enrollment_normalized', newRecord.enrollmentNormalized)
      .maybeSingle(),
  ]);

  if (emailCheck.error) throw emailCheck.error;
  if (phoneCheck.error) throw phoneCheck.error;
  if (enrollCheck.error) throw enrollCheck.error;

  if (emailCheck.data) {
    return {
      status: 409,
      error: 'An account with this email address already exists.',
      fieldErrors: {
        email: 'This email address is already registered.',
      },
    };
  }

  if (phoneCheck.data) {
    return {
      status: 409,
      error: 'An account with this phone number already exists.',
      fieldErrors: {
        phone: 'This phone number is already registered.',
      },
    };
  }

  if (enrollCheck.data) {
    return {
      status: 409,
      error: 'This enrollment number is already registered.',
      fieldErrors: {
        enrollmentNumber: 'An account with this enrollment number already exists.',
      },
    };
  }

  const { data, error } = await supabase
    .from('students')
    .insert(buildSupabaseStudentInsertRow(newRecord))
    .select(SUPABASE_STUDENT_COLUMNS)
    .single();

  if (error) {
    if (error.code === '23505') {
      const detail = `${error.message || ''} ${error.details || ''}`.toLowerCase();
      if (detail.includes('phone')) {
        return {
          status: 409,
          error: 'An account with this phone number already exists.',
          fieldErrors: { phone: 'This phone number is already registered.' },
        };
      }
      if (detail.includes('enrollment')) {
        return {
          status: 409,
          error: 'This enrollment number is already registered.',
          fieldErrors: {
            enrollmentNumber: 'An account with this enrollment number already exists.',
          },
        };
      }
      return {
        status: 409,
        error: 'An account with this email address already exists.',
        fieldErrors: { email: 'This email address is already registered.' },
      };
    }
    throw error;
  }

  return {
    status: 201,
    user: sanitizeStudent(mapSupabaseStudentRow(data as SupabaseStudentRow)),
  };
}

export async function updateStudentProfile(
  studentId: string,
  updates: ProfileUpdatePayload,
  hashPasswordFn: (password: string) => Promise<string>
): Promise<RegisteredUser | null> {
  const shortBranch = updates.branch.replace(/\s*\([^)]*\)/, '');
  const degree = `${updates.programme} — ${shortBranch}`;
  const placementCycle = `Batch of ${updates.graduationYear} Placement Cycle`;
  const targetCompany = updates.targetCompanies.join(' / ');

  const supabase = resolveSupabaseClient();
  if (!supabase) {
    return withStoreLock(async () => {
      const students = await ensureLocalStudentStore(hashPasswordFn);
      const idx = students.findIndex((s) => s.id === studentId);
      if (idx === -1) return null;

      const existing = students[idx];
      const nextRecord: StoredStudentRecord = {
        ...existing,
        fullName: updates.fullName,
        college: updates.college,
        programme: updates.programme,
        branch: updates.branch,
        graduationYear: updates.graduationYear,
        degree,
        semester: updates.semester || existing.semester,
        placementCycle,
        targetRole: updates.targetRole || existing.targetRole,
        skills: updates.skills,
        targetCompanies: updates.targetCompanies,
        targetCompany,
        avatarUrl: '',
      };

      const nextStudents = [...students];
      nextStudents[idx] = nextRecord;
      writeLocalStudentsAtomically(nextStudents);
      return sanitizeStudent(nextRecord);
    });
  }

  const { data: existingRow, error: fetchError } = await supabase
    .from('students')
    .select('semester, target_role')
    .eq('id', studentId)
    .maybeSingle();

  if (fetchError) throw fetchError;
  if (!existingRow) return null;

  const { data, error } = await supabase
    .from('students')
    .update({
      full_name: updates.fullName,
      college: updates.college,
      programme: updates.programme,
      branch: updates.branch,
      graduation_year: updates.graduationYear,
      degree,
      semester: updates.semester || existingRow.semester,
      placement_cycle: placementCycle,
      target_role: updates.targetRole || existingRow.target_role,
      skills: updates.skills,
      target_companies: updates.targetCompanies,
      target_company: targetCompany,
      avatar_url: '',
    })
    .eq('id', studentId)
    .select(SUPABASE_STUDENT_COLUMNS)
    .maybeSingle();

  if (error) throw error;
  if (!data) return null;
  return sanitizeStudent(mapSupabaseStudentRow(data as SupabaseStudentRow));
}

export async function updateStudentTargetCompanies(
  studentId: string,
  targetCompanies: string[],
  hashPasswordFn: (password: string) => Promise<string>
): Promise<RegisteredUser | null> {
  const targetCompany = targetCompanies.join(' / ');
  const supabase = resolveSupabaseClient();

  if (!supabase) {
    return withStoreLock(async () => {
      const students = await ensureLocalStudentStore(hashPasswordFn);
      const idx = students.findIndex((s) => s.id === studentId);
      if (idx === -1) return null;

      const nextRecord: StoredStudentRecord = {
        ...students[idx],
        targetCompanies,
        targetCompany,
      };
      const nextStudents = [...students];
      nextStudents[idx] = nextRecord;
      writeLocalStudentsAtomically(nextStudents);
      return sanitizeStudent(nextRecord);
    });
  }

  const { data, error } = await supabase
    .from('students')
    .update({
      target_companies: targetCompanies,
      target_company: targetCompany,
    })
    .eq('id', studentId)
    .select(SUPABASE_STUDENT_COLUMNS)
    .maybeSingle();

  if (error) throw error;
  if (!data) return null;
  return sanitizeStudent(mapSupabaseStudentRow(data as SupabaseStudentRow));
}

export async function recordAptitudeAttempt(
  studentId: string,
  record: TestAttemptRecord,
  hashPasswordFn: (password: string) => Promise<string>
): Promise<StudentProgressData | null> {
  const supabase = resolveSupabaseClient();
  if (!supabase) {
    return withStoreLock(async () => {
      const students = await ensureLocalStudentStore(hashPasswordFn);
      const idx = students.findIndex((s) => s.id === studentId);
      if (idx === -1) return null;

      const existing = students[idx];
      const currentAttempts = Array.isArray(existing.aptitudeAttempts)
        ? existing.aptitudeAttempts
        : [];
      const deduped = currentAttempts.filter((a) => a.id !== record.id);
      const nextRecord: StoredStudentRecord = {
        ...existing,
        aptitudeAttempts: [record, ...deduped],
      };
      const nextStudents = [...students];
      nextStudents[idx] = nextRecord;
      writeLocalStudentsAtomically(nextStudents);
      return extractProgress(nextRecord);
    });
  }

  const { data: studentExists, error: checkError } = await supabase
    .from('students')
    .select('id')
    .eq('id', studentId)
    .maybeSingle();

  if (checkError) throw checkError;
  if (!studentExists) return null;

  const { error: upsertError } = await supabase.from('student_aptitude_attempts').upsert(
    {
      id: record.id,
      student_id: studentId,
      set_id: record.setId,
      set_title: record.setTitle,
      difficulty: record.difficulty,
      attempt_date: record.date,
      attempt_timestamp: record.timestamp,
      total_questions: record.totalQuestions,
      correct_count: record.correctCount,
      score_percent: record.scorePercent,
      time_spent_seconds: record.timeSpentSeconds,
      avg_time_per_question_seconds: record.avgTimePerQuestionSeconds,
      accuracy_percent: record.accuracyPercent,
      topic_breakdown: record.topicBreakdown ?? [],
      user_answers: record.userAnswers ?? {},
    },
    { onConflict: 'id' }
  );

  if (upsertError) throw upsertError;
  return fetchSupabaseProgress(supabase, studentId);
}

export async function markCodingQuestionSolved(
  studentId: string,
  problemId: string,
  hashPasswordFn: (password: string) => Promise<string>
): Promise<StudentProgressData | null> {
  const supabase = resolveSupabaseClient();
  if (!supabase) {
    return withStoreLock(async () => {
      const students = await ensureLocalStudentStore(hashPasswordFn);
      const idx = students.findIndex((s) => s.id === studentId);
      if (idx === -1) return null;

      const existing = students[idx];
      const currentSolved = Array.isArray(existing.solvedProblemIds)
        ? existing.solvedProblemIds
        : [];
      const nextSolved = currentSolved.includes(problemId)
        ? currentSolved
        : [problemId, ...currentSolved];

      const nextRecord: StoredStudentRecord = {
        ...existing,
        solvedProblemIds: nextSolved,
      };
      const nextStudents = [...students];
      nextStudents[idx] = nextRecord;
      writeLocalStudentsAtomically(nextStudents);
      return extractProgress(nextRecord);
    });
  }

  const { data: studentExists, error: checkError } = await supabase
    .from('students')
    .select('id')
    .eq('id', studentId)
    .maybeSingle();

  if (checkError) throw checkError;
  if (!studentExists) return null;

  const { error: upsertError } = await supabase.from('student_solved_coding_questions').upsert(
    {
      student_id: studentId,
      problem_id: problemId,
    },
    { onConflict: 'student_id,problem_id', ignoreDuplicates: true }
  );

  if (upsertError) throw upsertError;
  return fetchSupabaseProgress(supabase, studentId);
}

export async function recordInterviewReport(
  studentId: string,
  report: CompletedInterviewReport,
  hashPasswordFn: (password: string) => Promise<string>
): Promise<StudentProgressData | null> {
  const supabase = resolveSupabaseClient();
  if (!supabase) {
    return withStoreLock(async () => {
      const students = await ensureLocalStudentStore(hashPasswordFn);
      const idx = students.findIndex((s) => s.id === studentId);
      if (idx === -1) return null;

      const existing = students[idx];
      const currentReports = Array.isArray(existing.interviewReports)
        ? existing.interviewReports
        : [];
      const deduped = currentReports.filter((r) => r.id !== report.id);
      const nextRecord: StoredStudentRecord = {
        ...existing,
        interviewReports: [report, ...deduped],
      };
      const nextStudents = [...students];
      nextStudents[idx] = nextRecord;
      writeLocalStudentsAtomically(nextStudents);
      return extractProgress(nextRecord);
    });
  }

  const { data: studentExists, error: checkError } = await supabase
    .from('students')
    .select('id')
    .eq('id', studentId)
    .maybeSingle();

  if (checkError) throw checkError;
  if (!studentExists) return null;

  const { error: upsertError } = await supabase.from('student_interview_reports').upsert(
    {
      id: report.id,
      student_id: studentId,
      report_date: report.date,
      completed_at: report.completedAt,
      overall_score: report.overallScore,
      verdict: report.verdict,
      duration_minutes: report.durationMinutes,
      total_questions: report.totalQuestions,
      answered_count: report.answeredCount,
      average_pacing_wpm: report.averagePacingWpm,
      total_filler_words: report.totalFillerWords,
      star_average_score: report.starAverageScore,
      clarity_average_score: report.clarityAverageScore,
      technical_average_score: report.technicalAverageScore,
      confidence_score: report.confidenceScore,
      responses: report.responses ?? [],
      master_feedback: report.masterFeedback ?? { strengths: [], improvements: [] },
    },
    { onConflict: 'id' }
  );

  if (upsertError) throw upsertError;
  return fetchSupabaseProgress(supabase, studentId);
}

function getOrInitLocalTopicRecord(
  map: Record<string, InterviewTopicActivityRecord> | undefined,
  topicId: string,
  completedIds: string[]
): InterviewTopicActivityRecord {
  const existing = map && typeof map === 'object' ? map[topicId] : undefined;
  if (existing) {
    return {
      topicId,
      opened: Boolean(existing.opened),
      openedAt: existing.openedAt,
      reviewed: Boolean(existing.reviewed || completedIds.includes(topicId)),
      reviewedAt: existing.reviewedAt,
      savedAnswers:
        existing.savedAnswers && typeof existing.savedAnswers === 'object'
          ? { ...existing.savedAnswers }
          : {},
      practicedQuestionIds: Array.isArray(existing.practicedQuestionIds)
        ? [...existing.practicedQuestionIds]
        : [],
      quizCompleted: Boolean(existing.quizCompleted),
      bestQuizScore: typeof existing.bestQuizScore === 'number' ? existing.bestQuizScore : null,
      lastQuizScore: typeof existing.lastQuizScore === 'number' ? existing.lastQuizScore : null,
      quizTotal: typeof existing.quizTotal === 'number' ? existing.quizTotal : 0,
      quizAttempts: typeof existing.quizAttempts === 'number' ? existing.quizAttempts : 0,
      lastQuizAt: existing.lastQuizAt,
    };
  }

  return {
    topicId,
    opened: false,
    reviewed: completedIds.includes(topicId),
    savedAnswers: {},
    practicedQuestionIds: [],
    quizCompleted: false,
    bestQuizScore: null,
    lastQuizScore: null,
    quizTotal: 0,
    quizAttempts: 0,
  };
}

export async function toggleInterviewPrepTopic(
  studentId: string,
  moduleId: string,
  hashPasswordFn: (password: string) => Promise<string>
): Promise<StudentProgressData | null> {
  const supabase = resolveSupabaseClient();
  const nowIso = new Date().toISOString();

  if (!supabase) {
    return withStoreLock(async () => {
      const students = await ensureLocalStudentStore(hashPasswordFn);
      const idx = students.findIndex((s) => s.id === studentId);
      if (idx === -1) return null;

      const existing = students[idx];
      const currentIds = Array.isArray(existing.interviewPrepCompletedIds)
        ? existing.interviewPrepCompletedIds
        : [];
      const wasReviewed = currentIds.includes(moduleId);
      const nextIds = wasReviewed
        ? currentIds.filter((id) => id !== moduleId)
        : [moduleId, ...currentIds];

      const currentMap =
        existing.interviewTopicProgress && typeof existing.interviewTopicProgress === 'object'
          ? { ...existing.interviewTopicProgress }
          : {};
      const topicEntry = getOrInitLocalTopicRecord(currentMap, moduleId, currentIds);
      topicEntry.opened = true;
      topicEntry.openedAt = topicEntry.openedAt || nowIso;
      topicEntry.reviewed = !wasReviewed;
      topicEntry.reviewedAt = !wasReviewed ? nowIso : undefined;
      currentMap[moduleId] = topicEntry;

      const nextRecord: StoredStudentRecord = {
        ...existing,
        interviewPrepCompletedIds: nextIds,
        interviewTopicProgress: currentMap,
      };
      const nextStudents = [...students];
      nextStudents[idx] = nextRecord;
      writeLocalStudentsAtomically(nextStudents);
      return extractProgress(nextRecord);
    });
  }

  const { data: studentExists, error: checkError } = await supabase
    .from('students')
    .select('id')
    .eq('id', studentId)
    .maybeSingle();

  if (checkError) throw checkError;
  if (!studentExists) return null;

  const { data: existingToggle, error: selectError } = await supabase
    .from('student_interview_prep_progress')
    .select('module_id')
    .eq('student_id', studentId)
    .eq('module_id', moduleId)
    .maybeSingle();

  if (selectError) throw selectError;

  const nextReviewed = !existingToggle;
  if (existingToggle) {
    const { error: deleteError } = await supabase
      .from('student_interview_prep_progress')
      .delete()
      .eq('student_id', studentId)
      .eq('module_id', moduleId);
    if (deleteError) throw deleteError;
  } else {
    const { error: insertError } = await supabase
      .from('student_interview_prep_progress')
      .insert({
        student_id: studentId,
        module_id: moduleId,
      });
    if (insertError) throw insertError;
  }

  const { error: topicUpsertError } = await supabase
    .from('student_interview_topic_progress')
    .upsert(
      {
        student_id: studentId,
        topic_id: moduleId,
        opened: true,
        opened_at: nowIso,
        reviewed: nextReviewed,
        reviewed_at: nextReviewed ? nowIso : null,
      },
      { onConflict: 'student_id,topic_id' }
    );

  if (topicUpsertError && topicUpsertError.code !== '42P01') {
    throw topicUpsertError;
  }

  return fetchSupabaseProgress(supabase, studentId);
}

export async function markInterviewTopicOpened(
  studentId: string,
  topicId: string,
  hashPasswordFn: (password: string) => Promise<string>
): Promise<StudentProgressData | null> {
  const supabase = resolveSupabaseClient();
  const nowIso = new Date().toISOString();

  if (!supabase) {
    return withStoreLock(async () => {
      const students = await ensureLocalStudentStore(hashPasswordFn);
      const idx = students.findIndex((s) => s.id === studentId);
      if (idx === -1) return null;

      const existing = students[idx];
      const currentIds = Array.isArray(existing.interviewPrepCompletedIds)
        ? existing.interviewPrepCompletedIds
        : [];
      const currentMap =
        existing.interviewTopicProgress && typeof existing.interviewTopicProgress === 'object'
          ? { ...existing.interviewTopicProgress }
          : {};
      const topicEntry = getOrInitLocalTopicRecord(currentMap, topicId, currentIds);
      topicEntry.opened = true;
      topicEntry.openedAt = topicEntry.openedAt || nowIso;
      currentMap[topicId] = topicEntry;

      const nextRecord: StoredStudentRecord = {
        ...existing,
        interviewTopicProgress: currentMap,
      };
      const nextStudents = [...students];
      nextStudents[idx] = nextRecord;
      writeLocalStudentsAtomically(nextStudents);
      return extractProgress(nextRecord);
    });
  }

  const { data: existingRow, error: fetchError } = await supabase
    .from('student_interview_topic_progress')
    .select('opened_at')
    .eq('student_id', studentId)
    .eq('topic_id', topicId)
    .maybeSingle();

  if (fetchError) {
    if (fetchError.code === '42P01') {
      return fetchSupabaseProgress(supabase, studentId);
    }
    throw fetchError;
  }

  const { error: upsertError } = await supabase
    .from('student_interview_topic_progress')
    .upsert(
      {
        student_id: studentId,
        topic_id: topicId,
        opened: true,
        opened_at: existingRow?.opened_at || nowIso,
      },
      { onConflict: 'student_id,topic_id' }
    );

  if (upsertError) throw upsertError;
  return fetchSupabaseProgress(supabase, studentId);
}

export async function saveInterviewPracticeAnswer(
  studentId: string,
  topicId: string,
  questionId: string,
  answerText: string,
  hashPasswordFn: (password: string) => Promise<string>
): Promise<StudentProgressData | null> {
  const supabase = resolveSupabaseClient();
  const nowIso = new Date().toISOString();
  const trimmed = answerText.trim();

  if (!supabase) {
    return withStoreLock(async () => {
      const students = await ensureLocalStudentStore(hashPasswordFn);
      const idx = students.findIndex((s) => s.id === studentId);
      if (idx === -1) return null;

      const existing = students[idx];
      const currentIds = Array.isArray(existing.interviewPrepCompletedIds)
        ? existing.interviewPrepCompletedIds
        : [];
      const currentMap =
        existing.interviewTopicProgress && typeof existing.interviewTopicProgress === 'object'
          ? { ...existing.interviewTopicProgress }
          : {};
      const topicEntry = getOrInitLocalTopicRecord(currentMap, topicId, currentIds);
      topicEntry.opened = true;
      topicEntry.openedAt = topicEntry.openedAt || nowIso;

      if (trimmed.length > 0) {
        topicEntry.savedAnswers[questionId] = answerText;
        if (!topicEntry.practicedQuestionIds.includes(questionId)) {
          topicEntry.practicedQuestionIds.push(questionId);
        }
      } else {
        delete topicEntry.savedAnswers[questionId];
        topicEntry.practicedQuestionIds = topicEntry.practicedQuestionIds.filter(
          (id) => id !== questionId
        );
      }

      currentMap[topicId] = topicEntry;
      const nextRecord: StoredStudentRecord = {
        ...existing,
        interviewTopicProgress: currentMap,
      };
      const nextStudents = [...students];
      nextStudents[idx] = nextRecord;
      writeLocalStudentsAtomically(nextStudents);
      return extractProgress(nextRecord);
    });
  }

  const { data: existingRow, error: fetchError } = await supabase
    .from('student_interview_topic_progress')
    .select('opened_at, saved_answers, practiced_question_ids')
    .eq('student_id', studentId)
    .eq('topic_id', topicId)
    .maybeSingle();

  if (fetchError) {
    if (fetchError.code === '42P01') {
      return fetchSupabaseProgress(supabase, studentId);
    }
    throw fetchError;
  }

  const nextSavedAnswers: Record<string, string> =
    existingRow?.saved_answers && typeof existingRow.saved_answers === 'object'
      ? { ...(existingRow.saved_answers as Record<string, string>) }
      : {};
  let nextPracticedIds: string[] = Array.isArray(existingRow?.practiced_question_ids)
    ? [...(existingRow.practiced_question_ids as string[])]
    : [];

  if (trimmed.length > 0) {
    nextSavedAnswers[questionId] = answerText;
    if (!nextPracticedIds.includes(questionId)) {
      nextPracticedIds.push(questionId);
    }
  } else {
    delete nextSavedAnswers[questionId];
    nextPracticedIds = nextPracticedIds.filter((id) => id !== questionId);
  }

  const { error: upsertError } = await supabase
    .from('student_interview_topic_progress')
    .upsert(
      {
        student_id: studentId,
        topic_id: topicId,
        opened: true,
        opened_at: existingRow?.opened_at || nowIso,
        saved_answers: nextSavedAnswers,
        practiced_question_ids: nextPracticedIds,
      },
      { onConflict: 'student_id,topic_id' }
    );

  if (upsertError) throw upsertError;
  return fetchSupabaseProgress(supabase, studentId);
}

export async function recordInterviewTopicQuizResult(
  studentId: string,
  topicId: string,
  score: number,
  total: number,
  hashPasswordFn: (password: string) => Promise<string>
): Promise<StudentProgressData | null> {
  const supabase = resolveSupabaseClient();
  const nowIso = new Date().toISOString();

  if (!supabase) {
    return withStoreLock(async () => {
      const students = await ensureLocalStudentStore(hashPasswordFn);
      const idx = students.findIndex((s) => s.id === studentId);
      if (idx === -1) return null;

      const existing = students[idx];
      const currentIds = Array.isArray(existing.interviewPrepCompletedIds)
        ? existing.interviewPrepCompletedIds
        : [];
      const currentMap =
        existing.interviewTopicProgress && typeof existing.interviewTopicProgress === 'object'
          ? { ...existing.interviewTopicProgress }
          : {};
      const topicEntry = getOrInitLocalTopicRecord(currentMap, topicId, currentIds);
      topicEntry.opened = true;
      topicEntry.openedAt = topicEntry.openedAt || nowIso;
      topicEntry.quizCompleted = true;
      topicEntry.lastQuizScore = score;
      topicEntry.bestQuizScore =
        topicEntry.bestQuizScore === null ? score : Math.max(topicEntry.bestQuizScore, score);
      topicEntry.quizTotal = total;
      topicEntry.quizAttempts = (topicEntry.quizAttempts || 0) + 1;
      topicEntry.lastQuizAt = nowIso;

      currentMap[topicId] = topicEntry;
      const nextRecord: StoredStudentRecord = {
        ...existing,
        interviewTopicProgress: currentMap,
      };
      const nextStudents = [...students];
      nextStudents[idx] = nextRecord;
      writeLocalStudentsAtomically(nextStudents);
      return extractProgress(nextRecord);
    });
  }

  const { data: existingRow, error: fetchError } = await supabase
    .from('student_interview_topic_progress')
    .select('opened_at, best_quiz_score, quiz_attempts')
    .eq('student_id', studentId)
    .eq('topic_id', topicId)
    .maybeSingle();

  if (fetchError) {
    if (fetchError.code === '42P01') {
      return fetchSupabaseProgress(supabase, studentId);
    }
    throw fetchError;
  }

  const prevBest =
    typeof existingRow?.best_quiz_score === 'number' ? Number(existingRow.best_quiz_score) : null;
  const bestQuizScore = prevBest === null ? score : Math.max(prevBest, score);
  const quizAttempts = Number(existingRow?.quiz_attempts ?? 0) + 1;

  const { error: upsertError } = await supabase
    .from('student_interview_topic_progress')
    .upsert(
      {
        student_id: studentId,
        topic_id: topicId,
        opened: true,
        opened_at: existingRow?.opened_at || nowIso,
        quiz_completed: true,
        best_quiz_score: bestQuizScore,
        last_quiz_score: score,
        quiz_total: total,
        quiz_attempts: quizAttempts,
        last_quiz_at: nowIso,
      },
      { onConflict: 'student_id,topic_id' }
    );

  if (upsertError) throw upsertError;
  return fetchSupabaseProgress(supabase, studentId);
}
