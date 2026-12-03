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
  password_hash TEXT NOT NULL DEFAULT '',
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

ALTER TABLE public.students
  ALTER COLUMN password_hash SET DEFAULT '';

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

-- Supabase Auth creates one profile row for each new Auth user.
CREATE OR REPLACE FUNCTION public.create_campus_prep_student()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  metadata JSONB := NEW.raw_user_meta_data;
  student_phone TEXT := COALESCE(metadata ->> 'phone', '');
  phone_digits TEXT := regexp_replace(COALESCE(metadata ->> 'phone', ''), '[^0-9]', '', 'g');
  enrollment TEXT := COALESCE(metadata ->> 'enrollment_number', '');
  student_programme TEXT := COALESCE(metadata ->> 'programme', 'B.Tech');
  student_branch TEXT := COALESCE(metadata ->> 'branch', '');
  student_graduation_year INTEGER := (metadata ->> 'graduation_year')::INTEGER;
BEGIN
  IF char_length(trim(COALESCE(metadata ->> 'full_name', ''))) < 2 THEN
    RAISE EXCEPTION 'A full name is required.';
  END IF;
  IF student_phone !~ '^[+0-9][0-9[:space:]().-]{7,19}$' THEN
    RAISE EXCEPTION 'A valid phone number is required.';
  END IF;
  IF length(phone_digits) NOT BETWEEN 10 AND 15 THEN
    RAISE EXCEPTION 'A valid phone number is required.';
  END IF;
  IF enrollment !~ '^[A-Za-z0-9/_-]{3,32}$' THEN
    RAISE EXCEPTION 'A valid enrollment number is required.';
  END IF;
  IF student_programme NOT IN ('B.Tech') THEN
    RAISE EXCEPTION 'The selected programme is not supported.';
  END IF;
  IF student_branch NOT IN (
    'Computer Science and Engineering (CSE)',
    'Information Technology (IT)',
    'Electronics and Communication Engineering (ECE)',
    'Electrical Engineering (EE)',
    'Mechanical Engineering (ME)',
    'Civil Engineering (CE)',
    'Other'
  ) THEN
    RAISE EXCEPTION 'The selected branch is not supported.';
  END IF;
  IF student_graduation_year IS NULL OR student_graduation_year NOT BETWEEN 2027 AND 2035 THEN
    RAISE EXCEPTION 'The selected graduation year is not supported.';
  END IF;
  IF metadata ->> 'semester' NOT IN ('1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th') THEN
    RAISE EXCEPTION 'The selected semester is not supported.';
  END IF;
  IF COALESCE((metadata ->> 'accepted_terms')::BOOLEAN, FALSE) IS NOT TRUE THEN
    RAISE EXCEPTION 'Terms must be accepted before registration.';
  END IF;

  INSERT INTO public.students (
    id,
    full_name,
    email,
    email_normalized,
    phone,
    phone_normalized,
    enrollment_number,
    enrollment_normalized,
    programme,
    branch,
    graduation_year,
    semester,
    accepted_terms,
    asu_id,
    degree,
    placement_cycle
  )
  VALUES (
    NEW.id::TEXT,
    NULLIF(trim(metadata ->> 'full_name'), ''),
    NEW.email,
    lower(NEW.email),
    student_phone,
    CASE
      WHEN length(phone_digits) = 12 AND left(phone_digits, 2) = '91' THEN substring(phone_digits FROM 3)
      WHEN length(phone_digits) = 11 AND left(phone_digits, 1) = '1' THEN substring(phone_digits FROM 2)
      ELSE phone_digits
    END,
    enrollment,
    upper(enrollment),
    student_programme,
    student_branch,
    student_graduation_year,
    metadata ->> 'semester',
    COALESCE((metadata ->> 'accepted_terms')::BOOLEAN, FALSE),
    enrollment,
    student_programme || ' — ' || regexp_replace(student_branch, '\s*\([^)]*\)', ''),
    'Batch of ' || student_graduation_year::TEXT || ' Placement Cycle'
  );
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_auth_user_created_campus_prep_student ON auth.users;
CREATE TRIGGER trg_auth_user_created_campus_prep_student
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.create_campus_prep_student();

-- Row Level Security (RLS): every authenticated user can access only their own rows.
ALTER TABLE public.students ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.student_aptitude_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.student_solved_coding_questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.student_interview_reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.student_interview_prep_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.student_interview_topic_progress ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE
  public.students,
  public.student_aptitude_attempts,
  public.student_solved_coding_questions,
  public.student_interview_reports,
  public.student_interview_prep_progress,
  public.student_interview_topic_progress
FROM PUBLIC, anon, authenticated;

REVOKE SELECT (password_hash) ON TABLE public.students FROM authenticated;

GRANT SELECT (
  id,
  full_name,
  email,
  email_normalized,
  phone,
  phone_normalized,
  enrollment_number,
  enrollment_normalized,
  programme,
  branch,
  graduation_year,
  semester,
  accepted_terms,
  accepted_terms_at,
  verification,
  asu_id,
  college,
  degree,
  gpa,
  target_role,
  target_company,
  skills,
  target_companies,
  placement_cycle,
  avatar_url,
  created_at
) ON TABLE public.students TO authenticated;
GRANT UPDATE (
  full_name,
  college,
  programme,
  branch,
  graduation_year,
  semester,
  degree,
  placement_cycle,
  target_role,
  skills,
  target_companies,
  target_company,
  avatar_url
) ON TABLE public.students TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE
  public.student_aptitude_attempts,
  public.student_solved_coding_questions,
  public.student_interview_reports,
  public.student_interview_prep_progress,
  public.student_interview_topic_progress
TO authenticated;

DROP POLICY IF EXISTS students_read_own ON public.students;
CREATE POLICY students_read_own ON public.students
  FOR SELECT TO authenticated
  USING (id = (SELECT auth.uid()::TEXT));

DROP POLICY IF EXISTS students_update_own ON public.students;
CREATE POLICY students_update_own ON public.students
  FOR UPDATE TO authenticated
  USING (id = (SELECT auth.uid()::TEXT))
  WITH CHECK (id = (SELECT auth.uid()::TEXT));

DROP POLICY IF EXISTS aptitude_attempts_manage_own ON public.student_aptitude_attempts;
CREATE POLICY aptitude_attempts_manage_own ON public.student_aptitude_attempts
  FOR ALL TO authenticated
  USING (student_id = (SELECT auth.uid()::TEXT))
  WITH CHECK (student_id = (SELECT auth.uid()::TEXT));

DROP POLICY IF EXISTS solved_coding_manage_own ON public.student_solved_coding_questions;
CREATE POLICY solved_coding_manage_own ON public.student_solved_coding_questions
  FOR ALL TO authenticated
  USING (student_id = (SELECT auth.uid()::TEXT))
  WITH CHECK (student_id = (SELECT auth.uid()::TEXT));

DROP POLICY IF EXISTS interview_reports_manage_own ON public.student_interview_reports;
CREATE POLICY interview_reports_manage_own ON public.student_interview_reports
  FOR ALL TO authenticated
  USING (student_id = (SELECT auth.uid()::TEXT))
  WITH CHECK (student_id = (SELECT auth.uid()::TEXT));

DROP POLICY IF EXISTS interview_prep_manage_own ON public.student_interview_prep_progress;
CREATE POLICY interview_prep_manage_own ON public.student_interview_prep_progress
  FOR ALL TO authenticated
  USING (student_id = (SELECT auth.uid()::TEXT))
  WITH CHECK (student_id = (SELECT auth.uid()::TEXT));

DROP POLICY IF EXISTS interview_topic_manage_own ON public.student_interview_topic_progress;
CREATE POLICY interview_topic_manage_own ON public.student_interview_topic_progress
  FOR ALL TO authenticated
  USING (student_id = (SELECT auth.uid()::TEXT))
  WITH CHECK (student_id = (SELECT auth.uid()::TEXT));
