-- Campus Prep — Supabase PostgreSQL Schema
-- Run this file in your Supabase project's SQL Editor (Database -> SQL Editor -> New Query).
-- Safe to re-run: uses IF NOT EXISTS and CREATE OR REPLACE throughout.

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- Shared updated_at trigger function
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

-- 1. Core Student Accounts & Profile Table
CREATE TABLE IF NOT EXISTS public.students (
  id TEXT PRIMARY KEY,
  full_name TEXT NOT NULL CHECK (char_length(trim(full_name)) >= 2),
  email TEXT NOT NULL,
  email_normalized TEXT NOT NULL UNIQUE,
  phone TEXT NOT NULL,
  phone_normalized TEXT NOT NULL UNIQUE,
  enrollment_number TEXT NOT NULL,
  enrollment_normalized TEXT NOT NULL UNIQUE,
  programme TEXT NOT NULL DEFAULT 'B.Tech' CHECK (programme IN ('B.Tech')),
  branch TEXT NOT NULL,
  graduation_year INTEGER NOT NULL CHECK (graduation_year BETWEEN 2027 AND 2035),
  semester TEXT NOT NULL CHECK (semester IN ('1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th')),
  password_hash TEXT NOT NULL,
  accepted_terms BOOLEAN NOT NULL DEFAULT FALSE,
  accepted_terms_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  verification JSONB NOT NULL DEFAULT '{"emailVerified": false, "phoneVerified": false, "otpPhaseEnabled": false, "otpPendingNotice": "OTP verification reserved for future release"}'::jsonb,
  asu_id TEXT NOT NULL DEFAULT '',
  college TEXT NOT NULL DEFAULT 'Campus Prep Engineering Portal',
  degree TEXT NOT NULL DEFAULT '',
  gpa NUMERIC(4, 2) NOT NULL DEFAULT 0 CHECK (gpa >= 0 AND gpa <= 10),
  target_role TEXT NOT NULL DEFAULT 'Software Development Engineer',
  target_company TEXT NOT NULL DEFAULT '',
  skills TEXT[] NOT NULL DEFAULT '{}',
  target_companies TEXT[] NOT NULL DEFAULT '{}',
  placement_cycle TEXT NOT NULL DEFAULT '',
  avatar_url TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

DROP TRIGGER IF EXISTS trg_students_updated_at ON public.students;
CREATE TRIGGER trg_students_updated_at
  BEFORE UPDATE ON public.students
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

-- 2. Aptitude Test Attempts Table
CREATE TABLE IF NOT EXISTS public.student_aptitude_attempts (
  id TEXT PRIMARY KEY,
  student_id TEXT NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
  set_id TEXT NOT NULL,
  set_title TEXT NOT NULL,
  difficulty TEXT NOT NULL CHECK (difficulty IN ('Easy', 'Moderate', 'Hard', 'Mixed')),
  attempt_date TEXT NOT NULL,
  attempt_timestamp BIGINT NOT NULL,
  total_questions INTEGER NOT NULL CHECK (total_questions >= 0),
  correct_count INTEGER NOT NULL CHECK (correct_count >= 0),
  score_percent INTEGER NOT NULL CHECK (score_percent BETWEEN 0 AND 100),
  time_spent_seconds INTEGER NOT NULL CHECK (time_spent_seconds >= 0),
  avg_time_per_question_seconds NUMERIC(8, 2) NOT NULL DEFAULT 0,
  accuracy_percent INTEGER NOT NULL CHECK (accuracy_percent BETWEEN 0 AND 100),
  topic_breakdown JSONB NOT NULL DEFAULT '[]'::jsonb,
  user_answers JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_aptitude_attempts_student_ts
  ON public.student_aptitude_attempts (student_id, attempt_timestamp DESC);

-- 3. Solved C17 Programming Practice Questions Table
CREATE TABLE IF NOT EXISTS public.student_solved_coding_questions (
  student_id TEXT NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
  problem_id TEXT NOT NULL,
  solved_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (student_id, problem_id)
);

CREATE INDEX IF NOT EXISTS idx_solved_coding_student_solved_at
  ON public.student_solved_coding_questions (student_id, solved_at DESC);

-- 4. AI Mock Interview Reports Table
CREATE TABLE IF NOT EXISTS public.student_interview_reports (
  id TEXT PRIMARY KEY,
  student_id TEXT NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
  report_date TEXT NOT NULL,
  completed_at TEXT NOT NULL,
  overall_score INTEGER NOT NULL CHECK (overall_score BETWEEN 0 AND 100),
  verdict TEXT NOT NULL,
  duration_minutes INTEGER NOT NULL CHECK (duration_minutes >= 0),
  total_questions INTEGER NOT NULL CHECK (total_questions >= 0),
  answered_count INTEGER NOT NULL CHECK (answered_count >= 0),
  average_pacing_wpm NUMERIC(6, 2) NOT NULL DEFAULT 0,
  total_filler_words INTEGER NOT NULL DEFAULT 0,
  star_average_score NUMERIC(5, 2) NOT NULL DEFAULT 0,
  clarity_average_score NUMERIC(5, 2) NOT NULL DEFAULT 0,
  technical_average_score NUMERIC(5, 2) NOT NULL DEFAULT 0,
  confidence_score NUMERIC(5, 2) NOT NULL DEFAULT 0,
  responses JSONB NOT NULL DEFAULT '[]'::jsonb,
  master_feedback JSONB NOT NULL DEFAULT '{"strengths": [], "improvements": []}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_interview_reports_student_created
  ON public.student_interview_reports (student_id, created_at DESC);

-- 5. Interview Preparation Topic Completion Table
CREATE TABLE IF NOT EXISTS public.student_interview_prep_progress (
  student_id TEXT NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
  module_id TEXT NOT NULL,
  completed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (student_id, module_id)
);

CREATE INDEX IF NOT EXISTS idx_interview_prep_student
  ON public.student_interview_prep_progress (student_id, completed_at DESC);

-- 6. Detailed Interview Topic Activity, Practice Answers & Quiz Progress Table
CREATE TABLE IF NOT EXISTS public.student_interview_topic_progress (
  student_id TEXT NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
  topic_id TEXT NOT NULL,
  opened BOOLEAN NOT NULL DEFAULT FALSE,
  opened_at TIMESTAMPTZ,
  reviewed BOOLEAN NOT NULL DEFAULT FALSE,
  reviewed_at TIMESTAMPTZ,
  saved_answers JSONB NOT NULL DEFAULT '{}'::jsonb,
  practiced_question_ids TEXT[] NOT NULL DEFAULT '{}',
  quiz_completed BOOLEAN NOT NULL DEFAULT FALSE,
  best_quiz_score INTEGER,
  last_quiz_score INTEGER,
  quiz_total INTEGER NOT NULL DEFAULT 0 CHECK (quiz_total >= 0),
  quiz_attempts INTEGER NOT NULL DEFAULT 0 CHECK (quiz_attempts >= 0),
  last_quiz_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (student_id, topic_id)
);

DROP TRIGGER IF EXISTS trg_interview_topic_progress_updated_at ON public.student_interview_topic_progress;
CREATE TRIGGER trg_interview_topic_progress_updated_at
  BEFORE UPDATE ON public.student_interview_topic_progress
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

CREATE INDEX IF NOT EXISTS idx_interview_topic_progress_student
  ON public.student_interview_topic_progress (student_id, updated_at DESC);

-- Row Level Security (RLS)
-- Campus Prep authenticates students on the Express server and queries Supabase
-- strictly from the backend using SUPABASE_SERVICE_ROLE_KEY.
-- Enabling RLS with no public policies blocks all direct browser/anon API access.
ALTER TABLE public.students ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.student_aptitude_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.student_solved_coding_questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.student_interview_reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.student_interview_prep_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.student_interview_topic_progress ENABLE ROW LEVEL SECURITY;
