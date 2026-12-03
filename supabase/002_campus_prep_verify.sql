-- Campus Prep — Supabase Verification Queries
-- Run after 001_campus_prep_schema.sql to verify tables, row-level security, and indexes.

-- 1. Confirm all Campus Prep tables exist and have RLS enabled
SELECT
  schemaname,
  tablename,
  rowsecurity AS rls_enabled
FROM pg_tables
WHERE schemaname = 'public'
  AND tablename IN (
    'students',
    'student_aptitude_attempts',
    'student_solved_coding_questions',
    'student_interview_reports',
    'student_interview_prep_progress',
    'student_interview_topic_progress'
  )
ORDER BY tablename;

-- 2. Inspect row counts across tables
SELECT 'students' AS table_name, COUNT(*) AS row_count FROM public.students
UNION ALL
SELECT 'student_aptitude_attempts', COUNT(*) FROM public.student_aptitude_attempts
UNION ALL
SELECT 'student_solved_coding_questions', COUNT(*) FROM public.student_solved_coding_questions
UNION ALL
SELECT 'student_interview_reports', COUNT(*) FROM public.student_interview_reports
UNION ALL
SELECT 'student_interview_prep_progress', COUNT(*) FROM public.student_interview_prep_progress
UNION ALL
SELECT 'student_interview_topic_progress', COUNT(*) FROM public.student_interview_topic_progress;
