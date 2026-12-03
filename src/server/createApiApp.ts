import crypto from 'node:crypto';
import express from 'express';
import type { Express, Request, Response, NextFunction } from 'express';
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
} from '../data/registrationConfig';
import type {
  TestAttemptRecord,
  CompletedInterviewReport,
  StudentProgressData,
  CodeExecutionResult,
  CodeJudgeCaseResult,
  CodeSubmissionResult,
} from '../types';
import {
  ACTIVE_PROGRAMMING_LANGUAGE,
  PROGRAMMING_LANGUAGES,
} from '../data/languageConfig';
import { getCQuestionById } from '../data/cProblemsDataset';
import { getInterviewTopicById } from '../data/interviewPrepData';
import {
  checkRequiredConstruct,
  evaluateJudgeCaseOutput,
} from '../utils/cEvaluator';
import {
  extractProgress,
  findStudentByEmail,
  findStudentById,
  getSupabaseAuthClient,
  getStorageMode,
  initStudentRepository,
  isSupabaseConfigured,
  markCodingQuestionSolved,
  markInterviewTopicOpened,
  recordAptitudeAttempt,
  recordInterviewReport,
  recordInterviewTopicQuizResult,
  registerStudent,
  sanitizeStudent,
  saveInterviewPracticeAnswer,
  toggleInterviewPrepTopic,
  updateStudentProfile,
  updateStudentTargetCompanies,
  withSupabaseUserToken,
  type StoredStudentRecord,
} from '../db/studentRepository';

function resolveSessionSecret(): string {
  const explicit = (process.env.AUTH_SESSION_SECRET || '').trim();
  if (explicit.length >= 16) {
    return explicit;
  }
  return crypto.randomBytes(32).toString('hex');
}

const SESSION_SECRET = resolveSessionSecret();
const authenticatedStudentIds = new WeakMap<Request, string>();

export function hashPassword(password: string): Promise<string> {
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

function getAuthenticatedStudentId(req: Request): string | null {
  if (isSupabaseConfigured()) {
    return authenticatedStudentIds.get(req) ?? null;
  }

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
    process.env.CPP_SANDBOX_API_URL ??
    process.env.C_SANDBOX_API_URL ??
    'https://ce.judge0.com'
  ).trim();
  if (!rawUrl || rawUrl.toLowerCase() === 'disabled' || rawUrl.toLowerCase() === 'none') {
    return {
      configured: false,
      reason:
        'C++17 execution sandbox is not configured. Set CPP_SANDBOX_API_URL to a Judge0-compatible sandbox service in server environment settings.',
    };
  }

  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    return {
      configured: false,
      reason: 'CPP_SANDBOX_API_URL is not a valid URL.',
    };
  }

  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    return {
      configured: false,
      reason: 'CPP_SANDBOX_API_URL must use https: or http:.',
    };
  }

  const base = parsed.toString().replace(/\/+$/, '');
  const apiKey = (process.env.CPP_SANDBOX_API_KEY || process.env.C_SANDBOX_API_KEY || '').trim();
  const languageId =
    Number(process.env.CPP_SANDBOX_LANGUAGE_ID) ||
    PROGRAMMING_LANGUAGES.cpp.judgeLanguageId;

  return {
    configured: true,
    endpoint: `${base}/submissions?base64_encoded=false&wait=true`,
    apiKey,
    languageId,
    compilerOptions: PROGRAMMING_LANGUAGES.cpp.compilerOptions,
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
          'The external C++17 execution service is currently unavailable. Please try again in a moment.',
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
        ? 'Timed out waiting for the sandboxed C++17 execution service.'
        : 'Unable to reach the configured C++17 execution service.',
    };
  } finally {
    clearTimeout(timer);
  }
}

let repoInitPromise: Promise<void> | null = null;

export function ensureApiInitialized(): Promise<void> {
  if (!repoInitPromise) {
    repoInitPromise = initStudentRepository(hashPassword).catch((err) => {
      repoInitPromise = null;
      throw err;
    });
  }
  return repoInitPromise;
}

export function createApiApp(): Express {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '500kb' }));
  app.use((req: Request, _res: Response, next: NextFunction) => {
    if (req.url && !req.url.startsWith('/api')) {
      req.url = req.url.startsWith('/') ? `/api${req.url}` : `/api/${req.url}`;
    }
    next();
  });

  app.use('/api', async (req: Request, _res: Response, next: NextFunction) => {
    try {
      await ensureApiInitialized();
      const authHeader = req.headers.authorization;
      if (getStorageMode() === 'supabase' && authHeader?.startsWith('Bearer ')) {
        const accessToken = authHeader.slice('Bearer '.length).trim();
        const authClient = getSupabaseAuthClient();
        if (!accessToken || !authClient) {
          next();
          return;
        }

        const { data, error } = await authClient.auth.getUser(accessToken);
        if (!error && data.user) {
          authenticatedStudentIds.set(req, data.user.id);
          await withSupabaseUserToken(accessToken, async () => {
            next();
          });
          return;
        }
      }
      next();
    } catch (err) {
      next(err);
    }
  });

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({
      status: 'ok',
      service: 'Campus Prep Auth API',
      storage: getStorageMode(),
      runtime: process.env.VERCEL ? 'vercel' : 'node',
    });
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
      const now = new Date().toISOString();
      const shortBranch = branch.replace(/\s*\([^)]*\)/, '');
      const supabaseAuthMode = getStorageMode() === 'supabase';
      const authClient = supabaseAuthMode ? getSupabaseAuthClient() : null;
      let authUserId: string | null = null;
      let confirmationRequired = false;

      if (supabaseAuthMode) {
        if (!authClient) {
          return res.status(503).json({
            success: false,
            error: 'Supabase authentication is not configured. Set the project URL and publishable key.',
          });
        }

        const { data, error } = await authClient.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: fullName,
              phone,
              enrollment_number: enrollmentNumber,
              programme,
              branch,
              graduation_year: graduationYear,
              semester,
              accepted_terms: acceptedTerms,
            },
          },
        });

        if (error || !data.user) {
          console.error('Supabase registration error:', error?.message || 'Supabase returned no user.');
          return res.status(400).json({
            success: false,
            error:
              'Supabase could not create the account. Check that the database schema is installed and that the email, phone, and enrollment number are not already registered.',
          });
        }

        authUserId = data.user.id;
        confirmationRequired = !data.session;
      }

      const passwordHash = supabaseAuthMode ? '' : await hashPassword(password);

      const newRecord: StoredStudentRecord = {
        id: authUserId || `stu-${crypto.randomUUID()}`,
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
        interviewTopicProgress: {},
        placementCycle: `Batch of ${graduationYear} Placement Cycle`,
        avatarUrl: '',
        createdAt: now,
      };

      if (supabaseAuthMode) {
        return res.status(201).json({
          success: true,
          message: confirmationRequired
            ? 'Account created. Check your email to confirm your address before signing in.'
            : 'Your Campus Prep account has been created successfully!',
          user: sanitizeStudent(newRecord),
          confirmationRequired,
        });
      }

      const outcome = await registerStudent(newRecord, hashPassword);
      if (outcome.status === 409) {
        return res.status(409).json({
          success: false,
          error: outcome.error,
          fieldErrors: outcome.fieldErrors,
        });
      }

      return res.status(201).json({
        success: true,
        message: 'Your Campus Prep account has been created successfully!',
        user: outcome.user,
      });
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

      if (getStorageMode() === 'supabase') {
        const authClient = getSupabaseAuthClient();
        if (!authClient) {
          return res.status(503).json({
            success: false,
            error: 'Supabase authentication is not configured. Set the project URL and publishable key.',
          });
        }

        const { data, error } = await authClient.auth.signInWithPassword({ email, password });
        if (error || !data.session || !data.user) {
          const message = error?.message.toLowerCase() || '';
          return res.status(401).json({
            success: false,
            error: message.includes('email not confirmed')
              ? 'Confirm your email address before signing in.'
              : 'Invalid email or password. Please try again.',
          });
        }

        const account = await withSupabaseUserToken(data.session.access_token, () =>
          findStudentById(data.user.id, hashPassword)
        );
        if (!account) {
          return res.status(403).json({
            success: false,
            error: 'Student profile is missing. Apply the Campus Prep Supabase schema and registration trigger.',
          });
        }

        return res.status(200).json({
          success: true,
          token: data.session.access_token,
          refreshToken: data.session.refresh_token,
          user: account.user,
          progress: account.progress,
        });
      }

      const student = await findStudentByEmail(email, hashPassword);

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
    try {
      const account = await findStudentById(studentId, hashPassword);
      if (!account) {
        return res.status(401).json({ success: false, error: 'Account not found.' });
      }
      return res.json({
        success: true,
        user: account.user,
        progress: account.progress,
      });
    } catch (err) {
      console.error('Auth session fetch error:', err);
      return res.status(500).json({ success: false, error: 'Unable to load account.' });
    }
  });

  // Student Profile & Progress Endpoints (Protected by Bearer token)
  app.get('/api/student/progress', async (req: Request, res: Response) => {
    const studentId = getAuthenticatedStudentId(req);
    if (!studentId) {
      return res.status(401).json({ success: false, error: 'Authentication required.' });
    }
    try {
      const account = await findStudentById(studentId, hashPassword);
      if (!account) {
        return res.status(404).json({ success: false, error: 'Student account not found.' });
      }
      return res.json({
        success: true,
        user: account.user,
        progress: account.progress,
      });
    } catch (err) {
      console.error('Student progress fetch error:', err);
      return res.status(500).json({ success: false, error: 'Unable to load student progress.' });
    }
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

      const updatedUser = await updateStudentProfile(
        studentId,
        {
          fullName,
          college,
          programme,
          branch,
          graduationYear,
          semester: semesterInput || undefined,
          targetRole,
          skills,
          targetCompanies,
        },
        hashPassword
      );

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

    try {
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

      const updatedUser = await updateStudentTargetCompanies(
        studentId,
        targetCompanies,
        hashPassword
      );

      if (!updatedUser) {
        return res.status(404).json({ success: false, error: 'Student account not found.' });
      }
      return res.json({ success: true, user: updatedUser });
    } catch (err) {
      console.error('Target companies update error:', err);
      return res.status(500).json({ success: false, error: 'Unable to update target companies.' });
    }
  });

  app.post('/api/student/progress/aptitude', async (req: Request, res: Response) => {
    const studentId = getAuthenticatedStudentId(req);
    if (!studentId) {
      return res.status(401).json({ success: false, error: 'Authentication required.' });
    }

    try {
      const record = req.body?.record as TestAttemptRecord | undefined;
      if (!record || typeof record.id !== 'string' || typeof record.scorePercent !== 'number') {
        return res.status(400).json({ success: false, error: 'Valid test attempt record is required.' });
      }

      const progress = await recordAptitudeAttempt(studentId, record, hashPassword);
      if (!progress) {
        return res.status(404).json({ success: false, error: 'Student account not found.' });
      }
      return res.status(201).json({ success: true, progress });
    } catch (err) {
      console.error('Aptitude attempt save error:', err);
      return res.status(500).json({ success: false, error: 'Unable to save aptitude attempt.' });
    }
  });

  app.post('/api/student/progress/coding', async (req: Request, res: Response) => {
    const studentId = getAuthenticatedStudentId(req);
    if (!studentId) {
      return res.status(401).json({ success: false, error: 'Authentication required.' });
    }

    try {
      const problemId = typeof req.body?.problemId === 'string' ? req.body.problemId.trim() : '';
      if (!problemId) {
        return res.status(400).json({ success: false, error: 'Problem ID is required.' });
      }

      const progress = await markCodingQuestionSolved(studentId, problemId, hashPassword);
      if (!progress) {
        return res.status(404).json({ success: false, error: 'Student account not found.' });
      }
      return res.status(201).json({ success: true, progress });
    } catch (err) {
      console.error('Coding progress save error:', err);
      return res.status(500).json({ success: false, error: 'Unable to save coding progress.' });
    }
  });

  app.post('/api/student/progress/interview', async (req: Request, res: Response) => {
    const studentId = getAuthenticatedStudentId(req);
    if (!studentId) {
      return res.status(401).json({ success: false, error: 'Authentication required.' });
    }

    try {
      const report = req.body?.report as CompletedInterviewReport | undefined;
      if (!report || typeof report.id !== 'string' || typeof report.overallScore !== 'number') {
        return res.status(400).json({ success: false, error: 'Valid interview report is required.' });
      }

      const progress = await recordInterviewReport(studentId, report, hashPassword);
      if (!progress) {
        return res.status(404).json({ success: false, error: 'Student account not found.' });
      }
      return res.status(201).json({ success: true, progress });
    } catch (err) {
      console.error('Interview report save error:', err);
      return res.status(500).json({ success: false, error: 'Unable to save interview report.' });
    }
  });

  app.post('/api/student/progress/prep-topic', async (req: Request, res: Response) => {
    const studentId = getAuthenticatedStudentId(req);
    if (!studentId) {
      return res.status(401).json({ success: false, error: 'Authentication required.' });
    }

    try {
      const moduleId = typeof req.body?.moduleId === 'string' ? req.body.moduleId.trim() : '';
      if (!moduleId || moduleId.length > 100 || !getInterviewTopicById(moduleId)) {
        return res.status(400).json({ success: false, error: 'Valid interview topic ID is required.' });
      }

      const progress = await toggleInterviewPrepTopic(studentId, moduleId, hashPassword);
      if (!progress) {
        return res.status(404).json({ success: false, error: 'Student account not found.' });
      }
      return res.json({ success: true, progress });
    } catch (err) {
      console.error('Prep topic toggle error:', err);
      return res.status(500).json({ success: false, error: 'Unable to update prep topic progress.' });
    }
  });

  app.post('/api/student/progress/interview-prep/open', async (req: Request, res: Response) => {
    const studentId = getAuthenticatedStudentId(req);
    if (!studentId) {
      return res.status(401).json({ success: false, error: 'Authentication required.' });
    }

    try {
      const topicId = typeof req.body?.topicId === 'string' ? req.body.topicId.trim() : '';
      if (!topicId || !getInterviewTopicById(topicId)) {
        return res.status(400).json({ success: false, error: 'Valid interview topic ID is required.' });
      }

      const progress = await markInterviewTopicOpened(studentId, topicId, hashPassword);
      if (!progress) {
        return res.status(404).json({ success: false, error: 'Student account not found.' });
      }
      return res.json({ success: true, progress });
    } catch (err) {
      console.error('Interview topic open error:', err);
      return res.status(500).json({ success: false, error: 'Unable to record topic visit.' });
    }
  });

  app.post('/api/student/progress/interview-prep/practice', async (req: Request, res: Response) => {
    const studentId = getAuthenticatedStudentId(req);
    if (!studentId) {
      return res.status(401).json({ success: false, error: 'Authentication required.' });
    }

    try {
      const topicId = typeof req.body?.topicId === 'string' ? req.body.topicId.trim() : '';
      const questionId = typeof req.body?.questionId === 'string' ? req.body.questionId.trim() : '';
      const answerText = typeof req.body?.answerText === 'string' ? req.body.answerText : '';

      const topic = getInterviewTopicById(topicId);
      if (!topic) {
        return res.status(400).json({ success: false, error: 'Valid interview topic ID is required.' });
      }
      if (!questionId || !topic.importantQuestions.some((q) => q.id === questionId)) {
        return res.status(400).json({ success: false, error: 'Valid question ID is required.' });
      }
      if (answerText.length > 8000) {
        return res.status(400).json({
          success: false,
          error: 'Practice answer exceeds the 8,000 character limit.',
        });
      }

      const progress = await saveInterviewPracticeAnswer(
        studentId,
        topicId,
        questionId,
        answerText,
        hashPassword
      );
      if (!progress) {
        return res.status(404).json({ success: false, error: 'Student account not found.' });
      }
      return res.json({ success: true, progress });
    } catch (err) {
      console.error('Interview practice save error:', err);
      return res.status(500).json({ success: false, error: 'Unable to save practice answer.' });
    }
  });

  app.post('/api/student/progress/interview-prep/quiz', async (req: Request, res: Response) => {
    const studentId = getAuthenticatedStudentId(req);
    if (!studentId) {
      return res.status(401).json({ success: false, error: 'Authentication required.' });
    }

    try {
      const topicId = typeof req.body?.topicId === 'string' ? req.body.topicId.trim() : '';
      const score = Number(req.body?.score);
      const total = Number(req.body?.total);

      const topic = getInterviewTopicById(topicId);
      if (!topic) {
        return res.status(400).json({ success: false, error: 'Valid interview topic ID is required.' });
      }
      if (
        !Number.isInteger(score) ||
        !Number.isInteger(total) ||
        total !== topic.quizQuestions.length ||
        score < 0 ||
        score > total
      ) {
        return res.status(400).json({ success: false, error: 'Valid quiz score and total are required.' });
      }

      const progress = await recordInterviewTopicQuizResult(
        studentId,
        topicId,
        score,
        total,
        hashPassword
      );
      if (!progress) {
        return res.status(404).json({ success: false, error: 'Student account not found.' });
      }
      return res.json({ success: true, progress });
    } catch (err) {
      console.error('Interview topic quiz save error:', err);
      return res.status(500).json({ success: false, error: 'Unable to save topic quiz result.' });
    }
  });

  // General-Purpose Sandboxed C++17 Code Runner (independent of any opened question)
  app.post('/api/code/run', async (req: Request, res: Response) => {
    const studentId = getAuthenticatedStudentId(req);
    if (!studentId) {
      return res.status(401).json({ success: false, error: 'Authentication required.' });
    }

    const body = req.body ?? {};
    const language =
      typeof body.language === 'string'
        ? body.language.trim().toLowerCase()
        : ACTIVE_PROGRAMMING_LANGUAGE;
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
        error: 'Only C++ (C++17) is currently supported in Campus Prep.',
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
        compileOutput: 'Please write a C++17 program before clicking Run Code.',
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

  // Question-Specific C++17 Solution Judge (evaluates against visible + hidden test cases without leaking hidden cases)
  app.post('/api/code/submit', async (req: Request, res: Response) => {
    const studentId = getAuthenticatedStudentId(req);
    if (!studentId) {
      return res.status(401).json({ success: false, error: 'Authentication required.' });
    }

    const body = req.body ?? {};
    const problemId = typeof body.problemId === 'string' ? body.problemId.trim() : '';
    const language =
      typeof body.language === 'string'
        ? body.language.trim().toLowerCase()
        : ACTIVE_PROGRAMMING_LANGUAGE;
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
        feedbackSummary: 'Only C++ (C++17) submissions are currently supported.',
        suggestions: ['Write your solution in C++17 and click Submit Solution.'],
        caseResults: [],
        error: 'Only C++ (C++17) submissions are currently supported.',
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
        feedbackSummary: 'Your editor is empty. Write a C++17 program before submitting.',
        suggestions: ['Write a complete C++17 program with main() before clicking Submit Solution.'],
        caseResults: [],
        compileOutput: 'Please write a C++17 solution before submitting.',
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
        suggestions: ['Keep your C++17 file under 64 KB.'],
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
          'This question is flagged as needing clarification because part of its original problem options were truncated.',
        suggestions: ['Use Run Code with Custom Input to test your program.'],
        caseResults: [],
      } satisfies CodeSubmissionResult);
    }

    const totalCount = questionSpec.judgeCases.length;
    let passedCount = 0;
    let firstFailureHint: string | undefined;

    for (let idx = 0; idx < totalCount; idx++) {
      const jc = questionSpec.judgeCases[idx];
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
          feedbackSummary: execResult.error || 'The C++17 execution backend is currently unavailable.',
          suggestions: ['Please wait a moment and try again.'],
          caseResults: [],
          error: execResult.error || 'C++17 execution service unavailable.',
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
          feedbackSummary: 'Your code has a compilation error. Check syntax, semicolons, and headers.',
          suggestions: ['Fix the compilation error shown below and submit again.'],
          caseResults: [],
          compileOutput: execResult.compileOutput,
        } satisfies CodeSubmissionResult);
      }

      if (execResult.status === 'Time Limit Exceeded') {
        return res.json({
          success: false,
          configured: true,
          language: ACTIVE_PROGRAMMING_LANGUAGE,
          compilationStatus: 'Compiled',
          verdict: 'Time Limit Exceeded',
          passedCount,
          totalCount,
          scorePercent: Math.round((passedCount / totalCount) * 100),
          scoreLabel: `${passedCount} / ${totalCount}`,
          markedSolved: false,
          feedbackSummary: 'Your program took too long to finish. Check your loop or recursion termination conditions.',
          suggestions: ['Ensure loops update properly and recursive functions reach a base case.'],
          caseResults: [],
          stderr: execResult.stderr || 'Time Limit Exceeded',
        } satisfies CodeSubmissionResult);
      }

      if (execResult.status === 'Runtime Error') {
        return res.json({
          success: false,
          configured: true,
          language: ACTIVE_PROGRAMMING_LANGUAGE,
          compilationStatus: 'Compiled',
          verdict: 'Runtime Error',
          passedCount,
          totalCount,
          scorePercent: Math.round((passedCount / totalCount) * 100),
          scoreLabel: `${passedCount} / ${totalCount}`,
          markedSolved: false,
          feedbackSummary: 'Your program stopped with a runtime error. Check division by zero or invalid memory access.',
          suggestions: ['Check array bounds, pointer addresses, and divisors before running operations.'],
          caseResults: [],
          stderr: execResult.stderr || execResult.statusDescription,
        } satisfies CodeSubmissionResult);
      }

      const evalRes = evaluateJudgeCaseOutput(execResult.stdout, jc);
      if (evalRes.passed) {
        passedCount++;
      } else if (!firstFailureHint) {
        firstFailureHint = jc.isHidden
          ? 'Check boundary conditions and edge inputs such as 0, negative numbers, or formatting.'
          : jc.failureHint || 'Compare your output logic against the problem statement and sample output.';
      }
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
      suggestions.push('All test cases passed. This question is marked as solved.');
    } else if (!constructCheck.passed && constructCheck.suggestion) {
      suggestions.push(constructCheck.suggestion);
    } else if (firstFailureHint) {
      suggestions.push(firstFailureHint);
    } else {
      suggestions.push('Review your conditions, input reading, and output format.');
    }

    const feedbackSummary = markedSolved
      ? 'All test cases passed.'
      : !constructCheck.passed && constructCheck.reason
      ? constructCheck.reason
      : firstFailureHint || 'Your output did not match all expected test cases.';

    let updatedProgress: StudentProgressData | undefined;

    if (markedSolved) {
      try {
        updatedProgress =
          (await markCodingQuestionSolved(studentId, problemId, hashPassword)) ?? undefined;
      } catch (err) {
        console.error('Failed to persist solved coding question:', err);
      }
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
      caseResults: [] as CodeJudgeCaseResult[],
    } satisfies CodeSubmissionResult);
  });

  app.use('/api', (_req: Request, res: Response) => {
    res.status(404).json({ success: false, error: 'API endpoint not found.' });
  });

  app.use('/api', (err: unknown, _req: Request, res: Response, _next: NextFunction) => {
    console.error('Unhandled API error:', err);
    res.status(500).json({ success: false, error: 'Internal server error.' });
  });

  return app;
}
