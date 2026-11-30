import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import {
  PROGRAMME_OPTIONS,
  DEFAULT_PROGRAMME,
  BRANCH_OPTIONS,
  GRADUATION_YEAR_OPTIONS,
  SEMESTER_OPTIONS,
  validateEmailFormat,
  normalizePhoneForComparison,
  validatePhoneFormat,
  validatePasswordStrength,
} from './src/data/registrationConfig.ts';
import type {
  RegisteredUser,
  TestAttemptRecord,
  CompletedInterviewReport,
  StudentProgressData,
  CodeExecutionResult,
  CodeJudgeCaseResult,
  CodeSubmissionResult,
} from './src/types/index.ts';
import {
  ACTIVE_PROGRAMMING_LANGUAGE,
  PROGRAMMING_LANGUAGES,
} from './src/data/languageConfig.ts';
import { getCQuestionById } from './src/data/cProblemsDataset.ts';
import {
  checkRequiredConstruct,
  evaluateJudgeCaseOutput,
} from './src/utils/cEvaluator.ts';

interface StoredStudentRecord {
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
  placementCycle: string;
  avatarUrl: string;
  createdAt: string;
}

const PORT = Number(process.env.PORT) || 3000;
const BASE_DIR = path.resolve(import.meta.dirname);
const DATA_DIR = path.resolve(BASE_DIR, 'data');
const STUDENTS_FILE = path.resolve(DATA_DIR, 'students.json');
const SESSION_SECRET =
  process.env.AUTH_SESSION_SECRET && process.env.AUTH_SESSION_SECRET.trim().length >= 16
    ? process.env.AUTH_SESSION_SECRET.trim()
    : crypto.randomBytes(32).toString('hex');

if (!STUDENTS_FILE.startsWith(DATA_DIR + path.sep)) {
  throw new Error('Invalid student storage path configuration.');
}

function hashPassword(password: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const salt = crypto.randomBytes(16).toString('hex');
    crypto.scrypt(password, salt, 64, (err, derivedKey) => {
      if (err) return reject(err);
      resolve(`scrypt:${salt}:${derivedKey.toString('hex')}`);
    });
  });
}

function verifyPassword(password: string, storedHash: string): Promise<boolean> {
  return new Promise((resolve, reject) => {
    const parts = storedHash.split(':');
    if (parts.length !== 3 || parts[0] !== 'scrypt') {
      return resolve(false);
    }
    const [, salt, originalHex] = parts;
    const originalBuf = Buffer.from(originalHex, 'hex');
    crypto.scrypt(password, salt, 64, (err, derivedKey) => {
      if (err) return reject(err);
      if (derivedKey.length !== originalBuf.length) {
        return resolve(false);
      }
      resolve(crypto.timingSafeEqual(derivedKey, originalBuf));
    });
  });
}

function createSessionToken(studentId: string, email: string): string {
  const payload = {
    sub: studentId,
    email,
    iat: Date.now(),
    exp: Date.now() + 1000 * 60 * 60 * 24 * 7,
  };
  const encodedPayload = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const signature = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(encodedPayload)
    .digest('base64url');
  return `${encodedPayload}.${signature}`;
}

function verifySessionToken(token: string): { sub: string; email: string } | null {
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encodedPayload, signature] = parts;
  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(encodedPayload)
    .digest('base64url');
  const sigBuf = Buffer.from(signature);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }
  try {
    const parsed = JSON.parse(Buffer.from(encodedPayload, 'base64url').toString('utf8'));
    if (!parsed || typeof parsed.sub !== 'string' || typeof parsed.exp !== 'number') {
      return null;
    }
    if (Date.now() > parsed.exp) {
      return null;
    }
    return { sub: parsed.sub, email: parsed.email };
  } catch {
    return null;
  }
}

function sanitizeStudent(record: StoredStudentRecord): RegisteredUser {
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

function extractProgress(record: StoredStudentRecord): StudentProgressData {
  return {
    aptitudeAttempts: Array.isArray(record.aptitudeAttempts) ? record.aptitudeAttempts : [],
    solvedProblemIds: Array.isArray(record.solvedProblemIds) ? record.solvedProblemIds : [],
    interviewReports: Array.isArray(record.interviewReports) ? record.interviewReports : [],
    interviewPrepCompletedIds: Array.isArray(record.interviewPrepCompletedIds)
      ? record.interviewPrepCompletedIds
      : [],
  };
}

async function ensureStudentStore(): Promise<StoredStudentRecord[]> {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(STUDENTS_FILE)) {
    const demoSeedPasswordHash = await hashPassword(
      process.env.DEMO_STUDENT_PASSWORD || 'password123'
    );
    const seedStudent: StoredStudentRecord = {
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
      passwordHash: demoSeedPasswordHash,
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
      placementCycle: 'Class of 2028 Placement Cycle',
      avatarUrl: '',
      createdAt: '2026-09-01T00:00:00.000Z',
    };
    writeStudentsAtomically([seedStudent]);
    return [seedStudent];
  }

  const raw = fs.readFileSync(STUDENTS_FILE, 'utf8');
  const parsed = JSON.parse(raw);
  return Array.isArray(parsed) ? parsed : [];
}

function writeStudentsAtomically(records: StoredStudentRecord[]): void {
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

let storeMutex: Promise<unknown> = Promise.resolve();
function withStoreLock<T>(fn: () => Promise<T>): Promise<T> {
  const next = storeMutex.then(fn, fn);
  storeMutex = next.catch(() => undefined);
  return next;
}

function getAuthenticatedStudentId(req: Request): string | null {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }
  const token = authHeader.slice('Bearer '.length).trim();
  const verified = verifySessionToken(token);
  return verified ? verified.sub : null;
}

const MAX_C_SOURCE_BYTES = 65536;
const MAX_C_STDIN_BYTES = 32768;
const MAX_C_OUTPUT_CHARS = 65536;
const SANDBOX_TIMEOUT_MS = 12000;

function truncateOutput(text: unknown): string {
  if (typeof text !== 'string') return '';
  if (text.length <= MAX_C_OUTPUT_CHARS) return text;
  return `${text.slice(0, MAX_C_OUTPUT_CHARS)}\n... [Output truncated at 64 KB limit]`;
}

function resolveSandboxConfig():
  | {
      configured: true;
      endpoint: string;
      apiKey: string;
      languageId: number;
      compilerOptions: string;
    }
  | { configured: false; reason: string } {
  const rawUrl = (
    process.env.C_SANDBOX_API_URL ??
    process.env.CPP_SANDBOX_API_URL ??
    'https://ce.judge0.com'
  ).trim();
  if (!rawUrl || rawUrl.toLowerCase() === 'disabled' || rawUrl.toLowerCase() === 'none') {
    return {
      configured: false,
      reason:
        'C17 execution sandbox is not configured. Set C_SANDBOX_API_URL to a Judge0-compatible sandbox service in server environment settings.',
    };
  }

  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    return {
      configured: false,
      reason: 'C_SANDBOX_API_URL is not a valid URL.',
    };
  }

  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    return {
      configured: false,
      reason: 'C_SANDBOX_API_URL must use https: or http:.',
    };
  }

  const base = parsed.toString().replace(/\/+$/, '');
  const apiKey = (process.env.C_SANDBOX_API_KEY || process.env.CPP_SANDBOX_API_KEY || '').trim();
  const languageId =
    Number(process.env.C_SANDBOX_LANGUAGE_ID || process.env.CPP_SANDBOX_LANGUAGE_ID) ||
    PROGRAMMING_LANGUAGES.c.judgeLanguageId;

  return {
    configured: true,
    endpoint: `${base}/submissions?base64_encoded=false&wait=true`,
    apiKey,
    languageId,
    compilerOptions: PROGRAMMING_LANGUAGES.c.compilerOptions,
  };
}

async function executeCInSandbox(
  sourceCode: string,
  stdin: string
): Promise<CodeExecutionResult> {
  const cfg = resolveSandboxConfig();
  if (!cfg.configured) {
    return {
      success: false,
      configured: false,
      language: ACTIVE_PROGRAMMING_LANGUAGE,
      status: 'Service Unavailable',
      statusDescription: 'Sandbox Not Configured',
      stdout: '',
      stderr: '',
      compileOutput: '',
      timeSeconds: null,
      memoryKb: null,
      error: cfg.reason,
    };
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), SANDBOX_TIMEOUT_MS);

  try {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };
    if (cfg.apiKey) {
      headers['X-Auth-Token'] = cfg.apiKey;
      headers['X-RapidAPI-Key'] = cfg.apiKey;
    }

    const response = await fetch(cfg.endpoint, {
      method: 'POST',
      headers,
      signal: controller.signal,
      body: JSON.stringify({
        source_code: sourceCode,
        language_id: cfg.languageId,
        compiler_options: cfg.compilerOptions,
        stdin,
        cpu_time_limit: 2,
        wall_time_limit: 5,
        memory_limit: 128000,
        max_processes_and_or_threads: 30,
        enable_network: false,
        max_file_size: 1024,
      }),
    });

    if (!response.ok) {
      return {
        success: false,
        configured: true,
        language: ACTIVE_PROGRAMMING_LANGUAGE,
        status: 'Service Unavailable',
        statusDescription: `Sandbox HTTP ${response.status}`,
        stdout: '',
        stderr: '',
        compileOutput: '',
        timeSeconds: null,
        memoryKb: null,
        error:
          'The external C17 sandbox execution service is temporarily unavailable or rate-limited. Please try again in a moment.',
      };
    }

    const payload = (await response.json()) as {
      stdout?: string | null;
      stderr?: string | null;
      compile_output?: string | null;
      message?: string | null;
      time?: string | null;
      memory?: number | null;
      status?: { id?: number; description?: string };
    };

    const statusId = payload.status?.id ?? 0;
    const statusDescription = payload.status?.description || 'Executed';
    const stdout = truncateOutput(payload.stdout);
    const compileOutput = truncateOutput(payload.compile_output);
    const stderrRaw = [payload.stderr, payload.message]
      .filter((part): part is string => typeof part === 'string' && part.trim().length > 0)
      .join('\n');
    const stderr = truncateOutput(stderrRaw);

    let mappedStatus: CodeExecutionResult['status'] = 'Runtime Error';
    if (statusId === 3) {
      mappedStatus = 'Accepted';
    } else if (statusId === 6) {
      mappedStatus = 'Compilation Error';
    } else if (statusId === 5) {
      mappedStatus = 'Time Limit Exceeded';
    } else if (statusId === 13) {
      mappedStatus = 'Service Unavailable';
    }

    return {
      success: statusId === 3,
      configured: true,
      language: ACTIVE_PROGRAMMING_LANGUAGE,
      status: mappedStatus,
      statusDescription,
      stdout,
      stderr,
      compileOutput,
      timeSeconds: payload.time ?? null,
      memoryKb: typeof payload.memory === 'number' ? payload.memory : null,
      ...(mappedStatus === 'Service Unavailable'
        ? { error: 'External sandbox experienced an internal error.' }
        : {}),
    };
  } catch (err) {
    const timedOut = err instanceof Error && err.name === 'AbortError';
    return {
      success: false,
      configured: true,
      language: ACTIVE_PROGRAMMING_LANGUAGE,
      status: 'Service Unavailable',
      statusDescription: timedOut ? 'Sandbox Request Timeout' : 'Sandbox Unreachable',
      stdout: '',
      stderr: '',
      compileOutput: '',
      timeSeconds: null,
      memoryKb: null,
      error: timedOut
        ? 'Timed out waiting for the sandboxed C17 execution service.'
        : 'Unable to reach the configured C17 sandbox execution service.',
    };
  } finally {
    clearTimeout(timer);
  }
}

async function startServer() {
  await ensureStudentStore();

  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '500kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok', service: 'Campus Prep Auth API' });
  });

  app.get('/api/auth/options', (_req: Request, res: Response) => {
    res.json({
      programmes: PROGRAMME_OPTIONS,
      defaultProgramme: DEFAULT_PROGRAMME,
      branches: BRANCH_OPTIONS,
      graduationYears: GRADUATION_YEAR_OPTIONS,
      semesters: SEMESTER_OPTIONS,
      otpEnabled: false,
    });
  });

  app.post('/api/auth/register', async (req: Request, res: Response) => {
    try {
      const body = req.body ?? {};
      const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
      const email = typeof body.email === 'string' ? body.email.trim() : '';
      const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
      const enrollmentNumber =
        typeof body.enrollmentNumber === 'string' ? body.enrollmentNumber.trim() : '';
      const programme = typeof body.programme === 'string' ? body.programme.trim() : '';
      const branch = typeof body.branch === 'string' ? body.branch.trim() : '';
      const graduationYearRaw = body.graduationYear;
      const graduationYear =
        typeof graduationYearRaw === 'number'
          ? graduationYearRaw
          : typeof graduationYearRaw === 'string' && graduationYearRaw.trim() !== ''
          ? Number(graduationYearRaw.trim())
          : NaN;
      const semester = typeof body.semester === 'string' ? body.semester.trim() : '';
      const password = typeof body.password === 'string' ? body.password : '';
      const confirmPassword = typeof body.confirmPassword === 'string' ? body.confirmPassword : '';
      const acceptedTerms = body.acceptedTerms === true;

      const fieldErrors: Record<string, string> = {};

      if (!fullName || fullName.length < 2) {
        fieldErrors.fullName = 'Please enter your full name (minimum 2 characters).';
      }

      if (!email) {
        fieldErrors.email = 'Email address is required.';
      } else if (!validateEmailFormat(email)) {
        fieldErrors.email = 'Please enter a valid email address.';
      }

      if (!phone) {
        fieldErrors.phone = 'Phone number is required.';
      } else if (!validatePhoneFormat(phone)) {
        fieldErrors.phone = 'Please enter a valid phone number (10 to 15 digits).';
      }

      if (!enrollmentNumber) {
        fieldErrors.enrollmentNumber = 'Enrollment number is required.';
      } else if (!/^[A-Za-z0-9/_-]{3,32}$/.test(enrollmentNumber)) {
        fieldErrors.enrollmentNumber =
          'Enrollment number must be 3–32 characters using letters, numbers, hyphens, or slashes.';
      }

      if (!programme || !PROGRAMME_OPTIONS.includes(programme)) {
        fieldErrors.programme = 'Please select a valid programme.';
      }

      if (!branch) {
        fieldErrors.branch = 'Please select your branch / department.';
      } else if (!BRANCH_OPTIONS.includes(branch)) {
        fieldErrors.branch = 'Selected branch / department is invalid.';
      }

      if (
        !Number.isInteger(graduationYear) ||
        !GRADUATION_YEAR_OPTIONS.includes(graduationYear)
      ) {
        fieldErrors.graduationYear = 'Please select a graduation year between 2027 and 2035.';
      }

      if (!semester) {
        fieldErrors.semester = 'Please select your semester.';
      } else if (!SEMESTER_OPTIONS.includes(semester)) {
        fieldErrors.semester = 'Selected semester must be between 1st and 8th.';
      }

      const pwResult = validatePasswordStrength(password);
      if (!password) {
        fieldErrors.password = 'Please create a password.';
      } else if (!pwResult.isValid) {
        fieldErrors.password =
          'Password must be at least 8 characters and include uppercase, lowercase, a number, and a special character.';
      }

      if (!confirmPassword) {
        fieldErrors.confirmPassword = 'Please confirm your password.';
      } else if (password !== confirmPassword) {
        fieldErrors.confirmPassword = 'Confirm password does not match Create Password.';
      }

      if (!acceptedTerms) {
        fieldErrors.acceptedTerms =
          'You must agree to the Terms and Conditions and Privacy Policy before creating an account.';
      }

      if (Object.keys(fieldErrors).length > 0) {
        const firstError = Object.values(fieldErrors)[0];
        return res.status(400).json({
          success: false,
          error: firstError,
          fieldErrors,
        });
      }

      const emailNormalized = email.toLowerCase();
      const phoneNormalized = normalizePhoneForComparison(phone);
      const enrollmentNormalized = enrollmentNumber.toUpperCase();

      const result = await withStoreLock(async () => {
        const students = await ensureStudentStore();

        const duplicateEmail = students.find((s) => s.emailNormalized === emailNormalized);
        if (duplicateEmail) {
          return {
            status: 409 as const,
            payload: {
              success: false,
              error: 'An account with this email address already exists.',
              fieldErrors: {
                email: 'This email address is already registered.',
              },
            },
          };
        }

        const duplicatePhone = students.find((s) => s.phoneNormalized === phoneNormalized);
        if (duplicatePhone) {
          return {
            status: 409 as const,
            payload: {
              success: false,
              error: 'An account with this phone number already exists.',
              fieldErrors: {
                phone: 'This phone number is already registered.',
              },
            },
          };
        }

        const duplicateEnrollment = students.find(
          (s) => s.enrollmentNormalized === enrollmentNormalized
        );
        if (duplicateEnrollment) {
          return {
            status: 409 as const,
            payload: {
              success: false,
              error: 'This enrollment number is already registered.',
              fieldErrors: {
                enrollmentNumber: 'An account with this enrollment number already exists.',
              },
            },
          };
        }

        const passwordHash = await hashPassword(password);
        const now = new Date().toISOString();
        const shortBranch = branch.replace(/\s*\([^)]*\)/, '');

        const newRecord: StoredStudentRecord = {
          id: `stu-${crypto.randomUUID()}`,
          fullName,
          email,
          emailNormalized,
          phone,
          phoneNormalized,
          enrollmentNumber,
          enrollmentNormalized,
          programme,
          branch,
          graduationYear,
          passwordHash,
          acceptedTerms: true,
          acceptedTermsAt: now,
          verification: {
            emailVerified: false,
            phoneVerified: false,
            otpPhaseEnabled: false,
            otpPendingNotice: 'OTP verification reserved for future release',
          },
          asuId: enrollmentNumber,
          college: 'Campus Prep Engineering Portal',
          degree: `${programme} — ${shortBranch}`,
          semester,
          gpa: 0,
          targetRole: 'Software Development Engineer',
          targetCompany: '',
          skills: [],
          targetCompanies: [],
          aptitudeAttempts: [],
          solvedProblemIds: [],
          interviewReports: [],
          interviewPrepCompletedIds: [],
          placementCycle: `Batch of ${graduationYear} Placement Cycle`,
          avatarUrl: '',
          createdAt: now,
        };

        const updatedStudents = [newRecord, ...students];
        writeStudentsAtomically(updatedStudents);

        return {
          status: 201 as const,
          payload: {
            success: true,
            message: 'Your Campus Prep account has been created successfully!',
            user: sanitizeStudent(newRecord),
          },
        };
      });

      return res.status(result.status).json(result.payload);
    } catch (err) {
      console.error('Registration error:', err);
      return res.status(500).json({
        success: false,
        error: 'Unable to complete registration right now. Please try again.',
      });
    }
  });

  app.post('/api/auth/login', async (req: Request, res: Response) => {
    try {
      const body = req.body ?? {};
      const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
      const password = typeof body.password === 'string' ? body.password : '';

      if (!email || !password) {
        return res.status(400).json({
          success: false,
          error: 'Please provide both your registered email address and password.',
        });
      }

      const students = await ensureStudentStore();
      const student = students.find((s) => s.emailNormalized === email);

      if (!student) {
        return res.status(401).json({
          success: false,
          error: 'No account found with this email address. Please register first.',
        });
      }

      const validPassword = await verifyPassword(password, student.passwordHash);
      if (!validPassword) {
        return res.status(401).json({
          success: false,
          error: 'Incorrect password. Please verify your password and try again.',
        });
      }

      const token = createSessionToken(student.id, student.email);
      return res.status(200).json({
        success: true,
        token,
        user: sanitizeStudent(student),
        progress: extractProgress(student),
      });
    } catch (err) {
      console.error('Login error:', err);
      return res.status(500).json({
        success: false,
        error: 'Unable to sign in right now. Please try again.',
      });
    }
  });

  app.get('/api/auth/me', async (req: Request, res: Response) => {
    const studentId = getAuthenticatedStudentId(req);
    if (!studentId) {
      return res.status(401).json({ success: false, error: 'Authentication required.' });
    }
    const students = await ensureStudentStore();
    const student = students.find((s) => s.id === studentId);
    if (!student) {
      return res.status(401).json({ success: false, error: 'Account not found.' });
    }
    return res.json({
      success: true,
      user: sanitizeStudent(student),
      progress: extractProgress(student),
    });
  });

  // Student Profile & Progress Endpoints (Protected by Bearer token)
  app.get('/api/student/progress', async (req: Request, res: Response) => {
    const studentId = getAuthenticatedStudentId(req);
    if (!studentId) {
      return res.status(401).json({ success: false, error: 'Authentication required.' });
    }
    const students = await ensureStudentStore();
    const student = students.find((s) => s.id === studentId);
    if (!student) {
      return res.status(404).json({ success: false, error: 'Student account not found.' });
    }
    return res.json({
      success: true,
      user: sanitizeStudent(student),
      progress: extractProgress(student),
    });
  });

  app.put('/api/student/profile', async (req: Request, res: Response) => {
    const studentId = getAuthenticatedStudentId(req);
    if (!studentId) {
      return res.status(401).json({ success: false, error: 'Authentication required.' });
    }

    try {
      const body = req.body ?? {};
      const fullName = typeof body.name === 'string' ? body.name.trim() : '';
      const college = typeof body.college === 'string' ? body.college.trim() : '';
      const programme = typeof body.programme === 'string' ? body.programme.trim() : '';
      const branch = typeof body.branch === 'string' ? body.branch.trim() : '';
      const graduationYear = Number(body.graduationYear);
      const semesterInput = typeof body.semester === 'string' ? body.semester.trim() : '';
      const targetRole = typeof body.targetRole === 'string' ? body.targetRole.trim() : '';

      if (!fullName || fullName.length < 2) {
        return res.status(400).json({ success: false, error: 'Full Name must be at least 2 characters.' });
      }
      if (!college || college.length < 2) {
        return res.status(400).json({ success: false, error: 'University or college name is required.' });
      }
      if (!PROGRAMME_OPTIONS.includes(programme)) {
        return res.status(400).json({ success: false, error: 'Invalid programme selected.' });
      }
      if (!BRANCH_OPTIONS.includes(branch)) {
        return res.status(400).json({ success: false, error: 'Invalid branch selected.' });
      }
      if (!GRADUATION_YEAR_OPTIONS.includes(graduationYear)) {
        return res.status(400).json({ success: false, error: 'Graduation year must be between 2027 and 2035.' });
      }
      if (semesterInput && !SEMESTER_OPTIONS.includes(semesterInput)) {
        return res.status(400).json({ success: false, error: 'Semester must be between 1st and 8th.' });
      }

      const rawSkills: unknown[] = Array.isArray(body.skills) ? body.skills : [];
      const skills: string[] = Array.from(
        new Set<string>(
          rawSkills
            .filter((s: unknown): s is string => typeof s === 'string')
            .map((s: string) => s.trim())
            .filter((s: string) => s.length > 0 && s.length <= 40)
        )
      ).slice(0, 25);

      const rawCompanies: unknown[] = Array.isArray(body.targetCompanies)
        ? body.targetCompanies
        : [];
      const targetCompanies: string[] = Array.from(
        new Set<string>(
          rawCompanies
            .filter((c: unknown): c is string => typeof c === 'string')
            .map((c: string) => c.trim())
            .filter((c: string) => c.length > 0 && c.length <= 50)
        )
      ).slice(0, 15);

      const updatedUser = await withStoreLock(async () => {
        const students = await ensureStudentStore();
        const idx = students.findIndex((s) => s.id === studentId);
        if (idx === -1) return null;

        const existing = students[idx];
        const shortBranch = branch.replace(/\s*\([^)]*\)/, '');
        const nextRecord: StoredStudentRecord = {
          ...existing,
          fullName,
          college,
          programme,
          branch,
          graduationYear,
          degree: `${programme} — ${shortBranch}`,
          semester: semesterInput || existing.semester,
          placementCycle: `Batch of ${graduationYear} Placement Cycle`,
          targetRole: targetRole || existing.targetRole,
          skills,
          targetCompanies,
          targetCompany: targetCompanies.join(' / '),
          avatarUrl: '',
        };

        const nextStudents = [...students];
        nextStudents[idx] = nextRecord;
        writeStudentsAtomically(nextStudents);
        return sanitizeStudent(nextRecord);
      });

      if (!updatedUser) {
        return res.status(404).json({ success: false, error: 'Student account not found.' });
      }

      return res.json({
        success: true,
        message: 'Profile updated successfully.',
        user: updatedUser,
      });
    } catch (err) {
      console.error('Profile update error:', err);
      return res.status(500).json({ success: false, error: 'Unable to update profile.' });
    }
  });

  app.put('/api/student/target-companies', async (req: Request, res: Response) => {
    const studentId = getAuthenticatedStudentId(req);
    if (!studentId) {
      return res.status(401).json({ success: false, error: 'Authentication required.' });
    }

    const rawCompanies: unknown[] = Array.isArray(req.body?.targetCompanies)
      ? req.body.targetCompanies
      : [];
    const targetCompanies: string[] = Array.from(
      new Set<string>(
        rawCompanies
          .filter((c: unknown): c is string => typeof c === 'string')
          .map((c: string) => c.trim())
          .filter((c: string) => c.length > 0 && c.length <= 50)
      )
    ).slice(0, 15);

    const updatedUser = await withStoreLock(async () => {
      const students = await ensureStudentStore();
      const idx = students.findIndex((s) => s.id === studentId);
      if (idx === -1) return null;

      const nextRecord: StoredStudentRecord = {
        ...students[idx],
        targetCompanies,
        targetCompany: targetCompanies.join(' / '),
      };
      const nextStudents = [...students];
      nextStudents[idx] = nextRecord;
      writeStudentsAtomically(nextStudents);
      return sanitizeStudent(nextRecord);
    });

    if (!updatedUser) {
      return res.status(404).json({ success: false, error: 'Student account not found.' });
    }
    return res.json({ success: true, user: updatedUser });
  });

  app.post('/api/student/progress/aptitude', async (req: Request, res: Response) => {
    const studentId = getAuthenticatedStudentId(req);
    if (!studentId) {
      return res.status(401).json({ success: false, error: 'Authentication required.' });
    }

    const record = req.body?.record as TestAttemptRecord | undefined;
    if (!record || typeof record.id !== 'string' || typeof record.scorePercent !== 'number') {
      return res.status(400).json({ success: false, error: 'Valid test attempt record is required.' });
    }

    const progress = await withStoreLock(async () => {
      const students = await ensureStudentStore();
      const idx = students.findIndex((s) => s.id === studentId);
      if (idx === -1) return null;

      const existing = students[idx];
      const currentAttempts = Array.isArray(existing.aptitudeAttempts) ? existing.aptitudeAttempts : [];
      const deduped = currentAttempts.filter((a) => a.id !== record.id);
      const nextRecord: StoredStudentRecord = {
        ...existing,
        aptitudeAttempts: [record, ...deduped],
      };
      const nextStudents = [...students];
      nextStudents[idx] = nextRecord;
      writeStudentsAtomically(nextStudents);
      return extractProgress(nextRecord);
    });

    if (!progress) {
      return res.status(404).json({ success: false, error: 'Student account not found.' });
    }
    return res.status(201).json({ success: true, progress });
  });

  app.post('/api/student/progress/coding', async (req: Request, res: Response) => {
    const studentId = getAuthenticatedStudentId(req);
    if (!studentId) {
      return res.status(401).json({ success: false, error: 'Authentication required.' });
    }

    const problemId = typeof req.body?.problemId === 'string' ? req.body.problemId.trim() : '';
    if (!problemId) {
      return res.status(400).json({ success: false, error: 'Problem ID is required.' });
    }

    const progress = await withStoreLock(async () => {
      const students = await ensureStudentStore();
      const idx = students.findIndex((s) => s.id === studentId);
      if (idx === -1) return null;

      const existing = students[idx];
      const currentSolved = Array.isArray(existing.solvedProblemIds) ? existing.solvedProblemIds : [];
      const nextSolved = currentSolved.includes(problemId)
        ? currentSolved
        : [problemId, ...currentSolved];

      const nextRecord: StoredStudentRecord = {
        ...existing,
        solvedProblemIds: nextSolved,
      };
      const nextStudents = [...students];
      nextStudents[idx] = nextRecord;
      writeStudentsAtomically(nextStudents);
      return extractProgress(nextRecord);
    });

    if (!progress) {
      return res.status(404).json({ success: false, error: 'Student account not found.' });
    }
    return res.status(201).json({ success: true, progress });
  });

  app.post('/api/student/progress/interview', async (req: Request, res: Response) => {
    const studentId = getAuthenticatedStudentId(req);
    if (!studentId) {
      return res.status(401).json({ success: false, error: 'Authentication required.' });
    }

    const report = req.body?.report as CompletedInterviewReport | undefined;
    if (!report || typeof report.id !== 'string' || typeof report.overallScore !== 'number') {
      return res.status(400).json({ success: false, error: 'Valid interview report is required.' });
    }

    const progress = await withStoreLock(async () => {
      const students = await ensureStudentStore();
      const idx = students.findIndex((s) => s.id === studentId);
      if (idx === -1) return null;

      const existing = students[idx];
      const currentReports = Array.isArray(existing.interviewReports) ? existing.interviewReports : [];
      const deduped = currentReports.filter((r) => r.id !== report.id);
      const nextRecord: StoredStudentRecord = {
        ...existing,
        interviewReports: [report, ...deduped],
      };
      const nextStudents = [...students];
      nextStudents[idx] = nextRecord;
      writeStudentsAtomically(nextStudents);
      return extractProgress(nextRecord);
    });

    if (!progress) {
      return res.status(404).json({ success: false, error: 'Student account not found.' });
    }
    return res.status(201).json({ success: true, progress });
  });

  app.post('/api/student/progress/prep-topic', async (req: Request, res: Response) => {
    const studentId = getAuthenticatedStudentId(req);
    if (!studentId) {
      return res.status(401).json({ success: false, error: 'Authentication required.' });
    }

    const moduleId = typeof req.body?.moduleId === 'string' ? req.body.moduleId.trim() : '';
    if (!moduleId) {
      return res.status(400).json({ success: false, error: 'Module ID is required.' });
    }

    const progress = await withStoreLock(async () => {
      const students = await ensureStudentStore();
      const idx = students.findIndex((s) => s.id === studentId);
      if (idx === -1) return null;

      const existing = students[idx];
      const currentIds = Array.isArray(existing.interviewPrepCompletedIds)
        ? existing.interviewPrepCompletedIds
        : [];
      const nextIds = currentIds.includes(moduleId)
        ? currentIds.filter((id) => id !== moduleId)
        : [moduleId, ...currentIds];

      const nextRecord: StoredStudentRecord = {
        ...existing,
        interviewPrepCompletedIds: nextIds,
      };
      const nextStudents = [...students];
      nextStudents[idx] = nextRecord;
      writeStudentsAtomically(nextStudents);
      return extractProgress(nextRecord);
    });

    if (!progress) {
      return res.status(404).json({ success: false, error: 'Student account not found.' });
    }
    return res.json({ success: true, progress });
  });

  // General-Purpose Sandboxed C17 Code Runner (independent of any opened question)
  app.post('/api/code/run', async (req: Request, res: Response) => {
    const studentId = getAuthenticatedStudentId(req);
    if (!studentId) {
      return res.status(401).json({ success: false, error: 'Authentication required.' });
    }

    const body = req.body ?? {};
    const language = typeof body.language === 'string' ? body.language.trim().toLowerCase() : 'c';
    const sourceCode = typeof body.sourceCode === 'string' ? body.sourceCode : '';
    const stdin = typeof body.stdin === 'string' ? body.stdin : '';

    if (language !== ACTIVE_PROGRAMMING_LANGUAGE) {
      return res.status(400).json({
        success: false,
        configured: true,
        language: ACTIVE_PROGRAMMING_LANGUAGE,
        status: 'Service Unavailable',
        statusDescription: 'Unsupported Language',
        stdout: '',
        stderr: '',
        compileOutput: '',
        timeSeconds: null,
        memoryKb: null,
        error: 'Only C (C17) is currently supported in Campus Prep.',
      });
    }

    if (!sourceCode.trim()) {
      return res.status(400).json({
        success: false,
        configured: true,
        language: ACTIVE_PROGRAMMING_LANGUAGE,
        status: 'Compilation Error',
        statusDescription: 'Empty Source Code',
        stdout: '',
        stderr: '',
        compileOutput: 'Please write a C17 program before clicking Run Code.',
        timeSeconds: null,
        memoryKb: null,
        error: 'Source code cannot be empty.',
      });
    }

    if (Buffer.byteLength(sourceCode, 'utf8') > MAX_C_SOURCE_BYTES) {
      return res.status(400).json({
        success: false,
        configured: true,
        language: ACTIVE_PROGRAMMING_LANGUAGE,
        status: 'Compilation Error',
        statusDescription: 'Source Too Large',
        stdout: '',
        stderr: '',
        compileOutput: 'Source code exceeds the 64 KB limit.',
        timeSeconds: null,
        memoryKb: null,
        error: 'Source code exceeds the 64 KB size limit.',
      });
    }

    if (Buffer.byteLength(stdin, 'utf8') > MAX_C_STDIN_BYTES) {
      return res.status(400).json({
        success: false,
        configured: true,
        language: ACTIVE_PROGRAMMING_LANGUAGE,
        status: 'Runtime Error',
        statusDescription: 'Input Too Large',
        stdout: '',
        stderr: 'Custom input exceeds the 32 KB limit.',
        compileOutput: '',
        timeSeconds: null,
        memoryKb: null,
        error: 'Custom input exceeds the 32 KB size limit.',
      });
    }

    const result = await executeCInSandbox(sourceCode, stdin);
    if (!result.configured || result.status === 'Service Unavailable') {
      return res.status(503).json(result);
    }
    return res.json(result);
  });

  // Question-Specific C17 Solution Judge (evaluates against visible + hidden test cases and required construct)
  app.post('/api/code/submit', async (req: Request, res: Response) => {
    const studentId = getAuthenticatedStudentId(req);
    if (!studentId) {
      return res.status(401).json({ success: false, error: 'Authentication required.' });
    }

    const body = req.body ?? {};
    const problemId = typeof body.problemId === 'string' ? body.problemId.trim() : '';
    const language = typeof body.language === 'string' ? body.language.trim().toLowerCase() : 'c';
    const sourceCode = typeof body.sourceCode === 'string' ? body.sourceCode : '';

    if (language !== ACTIVE_PROGRAMMING_LANGUAGE) {
      return res.status(400).json({
        success: false,
        configured: true,
        language: ACTIVE_PROGRAMMING_LANGUAGE,
        compilationStatus: 'Not Compiled',
        verdict: 'Service Unavailable',
        passedCount: 0,
        totalCount: 0,
        scorePercent: 0,
        scoreLabel: '0 / 0',
        markedSolved: false,
        feedbackSummary: 'Only C (C17) submissions are currently supported.',
        suggestions: ['Write your solution in C17 and click Submit Solution.'],
        caseResults: [],
        error: 'Only C (C17) submissions are currently supported.',
      } satisfies CodeSubmissionResult);
    }

    if (!problemId) {
      return res.status(400).json({
        success: false,
        configured: true,
        language: ACTIVE_PROGRAMMING_LANGUAGE,
        compilationStatus: 'Not Compiled',
        verdict: 'Needs Clarification',
        passedCount: 0,
        totalCount: 0,
        scorePercent: 0,
        scoreLabel: '0 / 0',
        markedSolved: false,
        feedbackSummary: 'Question ID is required for automated evaluation.',
        suggestions: ['Open a Programming Practice question before submitting.'],
        caseResults: [],
        error: 'Question ID is required for submission.',
      } satisfies CodeSubmissionResult);
    }

    if (!sourceCode.trim()) {
      return res.status(400).json({
        success: false,
        configured: true,
        language: ACTIVE_PROGRAMMING_LANGUAGE,
        compilationStatus: 'Not Compiled',
        verdict: 'Compilation Error',
        passedCount: 0,
        totalCount: 0,
        scorePercent: 0,
        scoreLabel: '0 / 0',
        markedSolved: false,
        feedbackSummary: 'Your editor is empty. Write a C17 program before submitting.',
        suggestions: ['Include <stdio.h>, define int main(void), read inputs with scanf, and print output with printf.'],
        caseResults: [],
        compileOutput: 'Please write a C17 solution before submitting.',
        error: 'Source code cannot be empty.',
      } satisfies CodeSubmissionResult);
    }

    if (Buffer.byteLength(sourceCode, 'utf8') > MAX_C_SOURCE_BYTES) {
      return res.status(400).json({
        success: false,
        configured: true,
        language: ACTIVE_PROGRAMMING_LANGUAGE,
        compilationStatus: 'Not Compiled',
        verdict: 'Compilation Error',
        passedCount: 0,
        totalCount: 0,
        scorePercent: 0,
        scoreLabel: '0 / 0',
        markedSolved: false,
        feedbackSummary: 'Submitted source code exceeds the 64 KB limit.',
        suggestions: ['Remove unused code and keep your C17 file under 64 KB.'],
        caseResults: [],
        compileOutput: 'Submitted source code exceeds the 64 KB limit.',
        error: 'Submitted source code exceeds the 64 KB limit.',
      } satisfies CodeSubmissionResult);
    }

    const questionSpec = getCQuestionById(problemId);
    if (!questionSpec) {
      return res.status(404).json({
        success: false,
        configured: true,
        language: ACTIVE_PROGRAMMING_LANGUAGE,
        compilationStatus: 'Not Compiled',
        verdict: 'Needs Clarification',
        passedCount: 0,
        totalCount: 0,
        scorePercent: 0,
        scoreLabel: '0 / 0',
        markedSolved: false,
        feedbackSummary: 'The requested Programming Practice question was not found.',
        suggestions: ['Select a question from the Programming Practice catalog and try again.'],
        caseResults: [],
        error: 'Question not found.',
      } satisfies CodeSubmissionResult);
    }

    if (questionSpec.status === 'needs_clarification' || questionSpec.judgeCases.length === 0) {
      return res.json({
        success: false,
        configured: true,
        language: ACTIVE_PROGRAMMING_LANGUAGE,
        compilationStatus: 'Not Compiled',
        verdict: 'Needs Clarification',
        passedCount: 0,
        totalCount: 0,
        scorePercent: 0,
        scoreLabel: '0 / 0',
        markedSolved: false,
        feedbackSummary:
          questionSpec.clarificationNote ||
          'This classroom question is flagged as needing clarification because part of its original problem options were truncated.',
        suggestions: [
          'Use Practice mode (Run Code) to test your C17 menu logic with custom inputs.',
        ],
        caseResults: [],
      } satisfies CodeSubmissionResult);
    }

    const totalCount = questionSpec.judgeCases.length;
    const caseResults: CodeJudgeCaseResult[] = [];
    let passedCount = 0;

    for (let idx = 0; idx < totalCount; idx++) {
      const jc = questionSpec.judgeCases[idx];
      const isHidden = Boolean(jc.isHidden);
      const displayLabel = isHidden ? `Hidden Test Case #${idx + 1}` : jc.label;
      const execResult = await executeCInSandbox(sourceCode, jc.stdin);

      if (!execResult.configured || execResult.status === 'Service Unavailable') {
        return res.status(503).json({
          success: false,
          configured: execResult.configured,
          language: ACTIVE_PROGRAMMING_LANGUAGE,
          compilationStatus: 'Not Compiled',
          verdict: 'Service Unavailable',
          passedCount,
          totalCount,
          scorePercent: Math.round((passedCount / totalCount) * 100),
          scoreLabel: `${passedCount} / ${totalCount}`,
          markedSolved: false,
          feedbackSummary: execResult.error || 'The C17 execution sandbox is temporarily unavailable.',
          suggestions: ['Wait a few seconds and retry submitting your solution.'],
          caseResults,
          error: execResult.error || 'C17 sandbox service unavailable.',
        } satisfies CodeSubmissionResult);
      }

      if (execResult.status === 'Compilation Error') {
        return res.json({
          success: false,
          configured: true,
          language: ACTIVE_PROGRAMMING_LANGUAGE,
          compilationStatus: 'Compilation Error',
          verdict: 'Compilation Error',
          passedCount: 0,
          totalCount,
          scorePercent: 0,
          scoreLabel: `0 / ${totalCount}`,
          markedSolved: false,
          feedbackSummary: 'Your C17 code failed to compile with GCC (-std=c17 -lm). Fix the compiler error and retry.',
          suggestions: [
            'Check missing semicolons, mismatched braces, or incorrect scanf/printf format specifiers.',
            'Include <stdio.h> for I/O and <math.h> if using sqrt() or pow().',
          ],
          caseResults: [
            {
              caseNumber: idx + 1,
              label: displayLabel,
              isHidden,
              ...(isHidden
                ? {}
                : {
                    input: jc.stdin.trimEnd(),
                    expectedOutput: jc.expectedStdout,
                    actualOutput: '',
                  }),
              passed: false,
              statusDescription: execResult.statusDescription,
              compileOutput: execResult.compileOutput,
            },
          ],
          compileOutput: execResult.compileOutput,
        } satisfies CodeSubmissionResult);
      }

      if (execResult.status === 'Time Limit Exceeded') {
        caseResults.push({
          caseNumber: idx + 1,
          label: displayLabel,
          isHidden,
          ...(isHidden
            ? {}
            : {
                input: jc.stdin.trimEnd(),
                expectedOutput: jc.expectedStdout,
                actualOutput: execResult.stdout,
              }),
          passed: false,
          statusDescription: execResult.statusDescription,
          hint: isHidden
            ? 'Your program timed out on a hidden boundary case.'
            : jc.failureHint || 'Check loop termination conditions.',
          stderr: execResult.stderr || 'Time Limit Exceeded',
          timeSeconds: execResult.timeSeconds,
          memoryKb: execResult.memoryKb,
        });
        const scorePercent = Math.round((passedCount / totalCount) * 100);
        return res.json({
          success: false,
          configured: true,
          language: ACTIVE_PROGRAMMING_LANGUAGE,
          compilationStatus: 'Compiled',
          verdict: 'Time Limit Exceeded',
          passedCount,
          totalCount,
          scorePercent,
          scoreLabel: `${passedCount} / ${totalCount}`,
          markedSolved: false,
          feedbackSummary: `Compiled cleanly, but execution exceeded the time limit on ${displayLabel}.`,
          suggestions: [
            'Verify that your loop counter updates on every iteration so the condition eventually becomes false.',
            'Check recursive base cases so recursive calls strictly move toward termination.',
          ],
          caseResults,
          stderr: execResult.stderr || 'Time Limit Exceeded',
        } satisfies CodeSubmissionResult);
      }

      if (execResult.status === 'Runtime Error') {
        caseResults.push({
          caseNumber: idx + 1,
          label: displayLabel,
          isHidden,
          ...(isHidden
            ? {}
            : {
                input: jc.stdin.trimEnd(),
                expectedOutput: jc.expectedStdout,
                actualOutput: execResult.stdout,
              }),
          passed: false,
          statusDescription: execResult.statusDescription,
          hint: isHidden
            ? 'Your program crashed during execution on a hidden boundary case.'
            : jc.failureHint || 'Check division by zero, scanf addresses (&), or recursion depth.',
          stderr: execResult.stderr,
          timeSeconds: execResult.timeSeconds,
          memoryKb: execResult.memoryKb,
        });
        const scorePercent = Math.round((passedCount / totalCount) * 100);
        return res.json({
          success: false,
          configured: true,
          language: ACTIVE_PROGRAMMING_LANGUAGE,
          compilationStatus: 'Compiled',
          verdict: 'Runtime Error',
          passedCount,
          totalCount,
          scorePercent,
          scoreLabel: `${passedCount} / ${totalCount}`,
          markedSolved: false,
          feedbackSummary: `Compiled cleanly, but encountered a runtime error on ${displayLabel}.`,
          suggestions: [
            'Ensure every scanf variable (except char arrays) uses & (address-of operator).',
            'Guard against division/modulo by zero before computing a / b or a % b.',
          ],
          caseResults,
          stderr: execResult.stderr || execResult.statusDescription,
        } satisfies CodeSubmissionResult);
      }

      const evalRes = evaluateJudgeCaseOutput(execResult.stdout, jc);
      if (evalRes.passed) passedCount++;

      caseResults.push({
        caseNumber: idx + 1,
        label: displayLabel,
        isHidden,
        ...(isHidden
          ? {}
          : {
              input: jc.stdin.trimEnd(),
              expectedOutput: evalRes.normalizedExpected,
              actualOutput: evalRes.normalizedActual,
            }),
        passed: evalRes.passed,
        statusDescription: evalRes.passed ? 'Passed' : 'Wrong Answer',
        ...(evalRes.passed
          ? {}
          : {
              hint:
                jc.failureHint ||
                (isHidden
                  ? 'Check edge values such as 0, negative inputs, or boundary conditions.'
                  : 'Compare your printed output formatting and logic against the expected output.'),
            }),
        timeSeconds: execResult.timeSeconds,
        memoryKb: execResult.memoryKb,
      });
    }

    const constructCheck = checkRequiredConstruct(sourceCode, questionSpec.requiredConstruct);
    const outputsAllPassed = passedCount === totalCount;
    const markedSolved = outputsAllPassed && constructCheck.passed;
    const scorePercent = Math.round((passedCount / totalCount) * 100);
    const scoreLabel = `${passedCount} / ${totalCount}`;

    let verdict: CodeSubmissionResult['verdict'] = 'Wrong Answer';
    if (markedSolved) {
      verdict = 'Passed';
    } else if (outputsAllPassed && !constructCheck.passed) {
      verdict = 'Partial';
    } else if (passedCount > 0) {
      verdict = 'Partial';
    }

    const suggestions: string[] = [];
    if (markedSolved) {
      suggestions.push('All visible and hidden test cases passed with the expected C17 control flow.');
    } else {
      if (!constructCheck.passed && constructCheck.suggestion) {
        suggestions.push(constructCheck.suggestion);
      }
      const firstFailed = caseResults.find((c) => !c.passed);
      if (firstFailed?.hint) {
        suggestions.push(firstFailed.hint);
      }
      if (!outputsAllPassed) {
        suggestions.push(
          'Test your program in Practice mode with boundary inputs (e.g., 0, negative values, or smallest/largest allowed values).'
        );
      }
    }

    let feedbackSummary = '';
    if (markedSolved) {
      feedbackSummary = `Great work! Passed all ${totalCount} test cases (${scorePercent}%) using the expected ${questionSpec.topicName} approach. Marked as Solved.`;
    } else if (outputsAllPassed && !constructCheck.passed) {
      feedbackSummary = `Your outputs matched all ${totalCount} test cases, but this topic requires using the target C construct: ${constructCheck.reason}`;
    } else if (passedCount > 0) {
      feedbackSummary = `Passed ${passedCount} out of ${totalCount} test cases (${scorePercent}%). Review the failed cases and boundary conditions before retrying.`;
    } else {
      feedbackSummary = `0 out of ${totalCount} test cases passed. Verify how you read input with scanf and check your conditional/loop logic.`;
    }

    let updatedProgress: StudentProgressData | undefined;

    if (markedSolved) {
      updatedProgress =
        (await withStoreLock(async () => {
          const students = await ensureStudentStore();
          const idx = students.findIndex((s) => s.id === studentId);
          if (idx === -1) return undefined;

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
          writeStudentsAtomically(nextStudents);
          return extractProgress(nextRecord);
        })) ?? undefined;
    }

    return res.json({
      success: markedSolved,
      configured: true,
      language: ACTIVE_PROGRAMMING_LANGUAGE,
      compilationStatus: 'Compiled',
      verdict,
      passedCount,
      totalCount,
      scorePercent,
      scoreLabel,
      markedSolved,
      feedbackSummary,
      suggestions,
      progress: updatedProgress,
      caseResults,
    } satisfies CodeSubmissionResult);
  });

  app.use('/api', (_req: Request, res: Response) => {
    res.status(404).json({ success: false, error: 'API endpoint not found.' });
  });

  if (process.env.NODE_ENV === 'production') {
    const distDir = path.resolve(BASE_DIR, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
    console.error('Unhandled server error:', err);
    res.status(500).json({ success: false, error: 'Internal server error.' });
  });

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Campus Prep server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start Campus Prep server:', err);
  process.exit(1);
});
