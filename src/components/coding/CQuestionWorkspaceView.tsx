import React, { useState, useRef } from 'react';
import {
  CQuestionRecord,
  CodeExecutionResult,
  CodeSubmissionResult,
  FlowchartNode,
} from '../../types';
import {
  ACTIVE_PROGRAMMING_LANGUAGE,
  DEFAULT_C_STARTER_CODE,
  getActiveLanguageConfig,
} from '../../data/languageConfig';
import {
  ArrowLeft,
  ArrowDown,
  BookOpen,
  CheckCheck,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  Copy,
  Eye,
  EyeOff,
  FileWarning,
  FlaskConical,
  GitBranch,
  AlertTriangle,
  Loader2,
  Play,
  RotateCcw,
  Send,
  Terminal,
  Trash2,
  XCircle,
} from 'lucide-react';

type WorkspaceMode = 'learn' | 'practice' | 'test';

interface CQuestionWorkspaceViewProps {
  question: CQuestionRecord;
  isSolved: boolean;
  authToken?: string | null;
  onBack: () => void;
  onBackHome?: () => void;
  onNext?: () => void;
  onPrev?: () => void;
  hasPrev?: boolean;
  hasNext?: boolean;
  onSolved?: (questionId: string) => void;
}

const FlowchartRenderer: React.FC<{ nodes: FlowchartNode[] }> = ({ nodes }) => {
  return (
    <div className="flex flex-col items-center py-2 space-y-1">
      {nodes.map((node, index) => {
        const isTerminal = node.shape === 'start' || node.shape === 'end';
        const isDecision = node.shape === 'decision';

        return (
          <React.Fragment key={node.id}>
            <div
              className={`w-full max-w-md px-4 py-2.5 border text-xs transition-colors ${
                isTerminal
                  ? 'rounded-full bg-[#0F294A] text-white border-[#0F294A] text-center'
                  : isDecision
                  ? 'rounded-xl bg-amber-50/80 dark:bg-amber-950/30 border-amber-300 dark:border-amber-800 text-slate-900 dark:text-amber-100'
                  : 'rounded-xl bg-slate-50 dark:bg-slate-800/70 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100'
              }`}
            >
              <div className="flex items-center justify-center gap-2 font-bold">
                {isDecision && (
                  <GitBranch className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
                )}
                <span>{node.label}</span>
              </div>
              <div
                className={`text-[11px] mt-0.5 leading-snug text-center ${
                  isTerminal
                    ? 'text-blue-100'
                    : isDecision
                    ? 'text-amber-900/90 dark:text-amber-200/90'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {node.detail}
              </div>
            </div>
            {index < nodes.length - 1 && (
              <div className="flex flex-col items-center text-slate-400 py-0.5" aria-hidden="true">
                <div className="w-px h-2.5 bg-slate-300 dark:bg-slate-700" />
                <ArrowDown className="w-3.5 h-3.5 -mt-1" />
              </div>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};

export const CQuestionWorkspaceView: React.FC<CQuestionWorkspaceViewProps> = ({
  question,
  isSolved,
  authToken,
  onBack,
  onBackHome,
  onNext,
  onPrev,
  hasPrev = false,
  hasNext = false,
  onSolved,
}) => {
  const languageConfig = getActiveLanguageConfig(ACTIVE_PROGRAMMING_LANGUAGE);

  // Explicit 3-mode state: Learn vs Practice vs Test
  const [mode, setMode] = useState<WorkspaceMode>('learn');

  // Learn Mode state
  const [showReferenceSolution, setShowReferenceSolution] = useState(true);
  const [copiedReference, setCopiedReference] = useState(false);

  // Independent General-Purpose C17 Practice Editor (never overwritten when changing questions)
  const [practiceCode, setPracticeCode] = useState<string>(DEFAULT_C_STARTER_CODE);
  const [practiceStdin, setPracticeStdin] = useState<string>('');
  const [copiedPractice, setCopiedPractice] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [runResult, setRunResult] = useState<CodeExecutionResult | null>(null);

  // Test Mode Editor & Submission Evaluation (strictly hides Learn solutions/hints)
  const [testCode, setTestCode] = useState<string>(DEFAULT_C_STARTER_CODE);
  const [copiedTest, setCopiedTest] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<CodeSubmissionResult | null>(null);

  const testEditorRef = useRef<HTMLTextAreaElement>(null);

  const handleCopyText = (
    value: string,
    setter: React.Dispatch<React.SetStateAction<boolean>>
  ) => {
    navigator.clipboard.writeText(value);
    setter(true);
    setTimeout(() => setter(false), 1800);
  };

  const handleTabIndent = (
    e: React.KeyboardEvent<HTMLTextAreaElement>,
    value: string,
    setter: React.Dispatch<React.SetStateAction<string>>
  ) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const target = e.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const next = value.substring(0, start) + '    ' + value.substring(end);
      setter(next);
      requestAnimationFrame(() => {
        target.selectionStart = start + 4;
        target.selectionEnd = start + 4;
      });
    }
  };

  const handleCopySampleToPractice = () => {
    setPracticeStdin(question.sampleInput === '(none)' ? '' : question.sampleInput);
    setMode('practice');
  };

  // Run arbitrary C17 program in Practice Mode
  const handleRunPracticeCode = async () => {
    if (isRunning || isSubmitting) return;
    setIsRunning(true);

    try {
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      if (authToken) {
        headers.Authorization = `Bearer ${authToken}`;
      }

      const response = await fetch('/api/code/run', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          language: ACTIVE_PROGRAMMING_LANGUAGE,
          sourceCode: practiceCode,
          stdin: practiceStdin,
        }),
      });

      const data = (await response.json().catch(() => null)) as CodeExecutionResult | null;
      if (!data) {
        setRunResult({
          success: false,
          configured: false,
          language: ACTIVE_PROGRAMMING_LANGUAGE,
          status: 'Service Unavailable',
          statusDescription: `HTTP ${response.status}`,
          stdout: '',
          stderr: '',
          compileOutput: '',
          timeSeconds: null,
          memoryKb: null,
          error: 'Could not reach the C17 execution backend. Verify server status.',
        });
        return;
      }

      setRunResult(data);
    } catch {
      setRunResult({
        success: false,
        configured: true,
        language: ACTIVE_PROGRAMMING_LANGUAGE,
        status: 'Service Unavailable',
        statusDescription: 'Network Error',
        stdout: '',
        stderr: '',
        compileOutput: '',
        timeSeconds: null,
        memoryKb: null,
        error: 'Network error communicating with the C17 execution endpoint.',
      });
    } finally {
      setIsRunning(false);
    }
  };

  // Evaluate solution in Test Mode
  const handleSubmitTestCode = async () => {
    if (isRunning || isSubmitting) return;
    setIsSubmitting(true);

    try {
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      if (authToken) {
        headers.Authorization = `Bearer ${authToken}`;
      }

      const response = await fetch('/api/code/submit', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          problemId: question.id,
          language: ACTIVE_PROGRAMMING_LANGUAGE,
          sourceCode: testCode,
        }),
      });

      const data = (await response.json().catch(() => null)) as CodeSubmissionResult | null;
      if (!data) {
        setSubmitResult({
          success: false,
          configured: false,
          language: ACTIVE_PROGRAMMING_LANGUAGE,
          compilationStatus: 'Not Compiled',
          verdict: 'Service Unavailable',
          passedCount: 0,
          totalCount: 0,
          scorePercent: 0,
          scoreLabel: '0 / 0',
          markedSolved: false,
          feedbackSummary: 'Could not reach the C17 evaluation backend.',
          suggestions: ['Verify the server is running and try submitting again.'],
          caseResults: [],
          error: 'Could not reach the C17 judge backend.',
        });
        return;
      }

      setSubmitResult(data);
      if (data.markedSolved && onSolved) {
        onSolved(question.id);
      }
    } catch {
      setSubmitResult({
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
        feedbackSummary: 'Network error communicating with the evaluation server.',
        suggestions: ['Check your connection and click Retry.'],
        caseResults: [],
        error: 'Network error communicating with the C17 evaluation server.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRetryTest = () => {
    setSubmitResult(null);
    testEditorRef.current?.focus();
  };

  const handleSelectQuestionChange = (dir: 'prev' | 'next') => {
    setSubmitResult(null);
    if (dir === 'prev' && onPrev) onPrev();
    if (dir === 'next' && onNext) onNext();
  };

  const difficultyColor =
    question.difficulty === 'Easy'
      ? 'text-emerald-700 dark:text-emerald-400'
      : question.difficulty === 'Medium'
      ? 'text-amber-700 dark:text-amber-400'
      : 'text-rose-700 dark:text-rose-400';

  return (
    <div className="space-y-5">
      {/* Top Action & Mode Bar */}
      <div className="bg-white dark:bg-slate-900 border border-blue-100 dark:border-slate-800 rounded-2xl px-4 sm:px-5 py-3.5 shadow-xs flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-bold rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700 transition-colors cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4 text-[#0F294A] dark:text-sky-400" />
            <span>Back to Topic</span>
          </button>

          {onBackHome && (
            <button
              type="button"
              onClick={onBackHome}
              className="px-2.5 py-1.5 text-xs font-semibold rounded-lg text-slate-600 dark:text-slate-300 hover:text-[#0F294A] dark:hover:text-white hover:bg-blue-50 dark:hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap"
            >
              Home
            </button>
          )}

          <div className="h-4 w-px bg-slate-200 dark:bg-slate-700 hidden sm:block" />

          <div className="space-y-0.5">
            <div className="flex items-center gap-2 flex-wrap text-xs text-slate-500 dark:text-slate-400">
              <span className="font-mono font-bold tabular-nums">#{question.number}</span>
              <span aria-hidden="true">·</span>
              <span>{question.topicName}</span>
              <span aria-hidden="true">·</span>
              <span className={`font-semibold ${difficultyColor}`}>{question.difficulty}</span>
              {isSolved && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-400">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Solved</span>
                  </span>
                </>
              )}
            </div>
            <h1 className="text-base sm:text-lg font-bold text-[#0F294A] dark:text-white">
              {question.title}
            </h1>
          </div>
        </div>

        {/* Mode Switch + Prev/Next */}
        <div className="flex items-center gap-2.5 flex-wrap">
          <div
            role="tablist"
            aria-label="Workspace modes"
            className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700 text-xs"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'learn'}
              onClick={() => setMode('learn')}
              className={`px-3.5 py-1.5 rounded-lg flex items-center gap-1.5 font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                mode === 'learn'
                  ? 'bg-white dark:bg-slate-900 text-[#0F294A] dark:text-white shadow-2xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Understand</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'practice'}
              onClick={() => setMode('practice')}
              className={`px-3.5 py-1.5 rounded-lg flex items-center gap-1.5 font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                mode === 'practice'
                  ? 'bg-white dark:bg-slate-900 text-[#0F294A] dark:text-white shadow-2xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>Practice</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'test'}
              onClick={() => setMode('test')}
              className={`px-3.5 py-1.5 rounded-lg flex items-center gap-1.5 font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                mode === 'test'
                  ? 'bg-[#0F294A] text-white shadow-2xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <FlaskConical className="w-3.5 h-3.5" />
              <span>Test</span>
            </button>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              disabled={!hasPrev || !onPrev}
              onClick={() => handleSelectQuestionChange('prev')}
              className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors disabled:opacity-40 cursor-pointer"
              title="Previous Question"
              aria-label="Previous Question"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              disabled={!hasNext || !onNext}
              onClick={() => handleSelectQuestionChange('next')}
              className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors disabled:opacity-40 cursor-pointer"
              title="Next Question"
              aria-label="Next Question"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* MODE 1: UNDERSTAND / LEARN */}
      {mode === 'learn' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Problem Statement, Algorithm, Sample I/O, Dry Run */}
          <div className="lg:col-span-6 space-y-5">
            <div className="bg-white dark:bg-slate-900 border border-blue-100 dark:border-slate-800 rounded-2xl p-6 shadow-xs space-y-5">
              {/* Original Classroom Statement */}
              <div className="space-y-2 pb-4 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span>{question.sourceRef}</span>
                  <span>{languageConfig.compilerLabel}</span>
                </div>
                <h2 className="text-sm font-bold text-[#0F294A] dark:text-white">
                  Problem Statement
                </h2>
                <p className="text-sm text-slate-800 dark:text-slate-100 leading-relaxed font-medium">
                  {question.originalStatement}
                </p>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {question.problemExplanation}
                </p>
                <div className="pt-2 space-y-1 text-xs text-slate-600 dark:text-slate-400">
                  <div>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      Input Format:
                    </span>{' '}
                    {question.inputFormat}
                  </div>
                  <div>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      Output Format:
                    </span>{' '}
                    {question.outputFormat}
                  </div>
                </div>
              </div>

              {/* Clarification banner when applicable */}
              {question.status === 'needs_clarification' && question.clarificationNote && (
                <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 text-xs space-y-1.5">
                  <div className="font-bold text-amber-900 dark:text-amber-300 flex items-center gap-1.5">
                    <FileWarning className="w-4 h-4 shrink-0" />
                    <span>Needs Clarification</span>
                  </div>
                  <p className="text-amber-800 dark:text-amber-200 leading-relaxed">
                    {question.clarificationNote}
                  </p>
                </div>
              )}

              {/* Numbered Algorithm */}
              <div className="space-y-2.5">
                <h3 className="text-sm font-bold text-[#0F294A] dark:text-white">
                  Step-by-Step Algorithm
                </h3>
                <ol className="space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                  {question.algorithm.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                      <span className="w-5 h-5 rounded-md bg-blue-50 dark:bg-blue-950/60 text-[#0F294A] dark:text-sky-300 font-mono font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                        {idx + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Sample Input & Sample Output */}
              <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-[#0F294A] dark:text-white">
                    Sample Input &amp; Output
                  </h3>
                  <button
                    type="button"
                    onClick={handleCopySampleToPractice}
                    className="text-xs font-semibold text-[#1D4ED8] dark:text-sky-400 hover:underline cursor-pointer whitespace-nowrap"
                  >
                    Try Input in Practice →
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
                  <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1">
                    <div className="font-sans text-[11px] font-semibold text-slate-500">
                      Sample Input
                    </div>
                    <pre className="text-slate-900 dark:text-slate-100 whitespace-pre-wrap break-words">
                      {question.sampleInput || '(none)'}
                    </pre>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1">
                    <div className="font-sans text-[11px] font-semibold text-slate-500">
                      Sample Output
                    </div>
                    <pre className="text-emerald-700 dark:text-emerald-400 font-bold whitespace-pre-wrap break-words">
                      {question.sampleOutput}
                    </pre>
                  </div>
                </div>
              </div>

              {/* Dry Run */}
              {question.dryRun.length > 0 && (
                <div className="space-y-2 pt-4 border-t border-slate-100 dark:border-slate-800">
                  <h3 className="text-sm font-bold text-[#0F294A] dark:text-white">
                    Dry Run Walkthrough
                  </h3>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                    {question.dryRun.map((line, idx) => (
                      <li key={idx} className="flex items-start gap-2 leading-relaxed">
                        <span className="font-mono text-xs text-[#1D4ED8] dark:text-sky-400 mt-0.5 tabular-nums">
                          {idx + 1}.
                        </span>
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Flowchart + C17 Reference Solution + Solution Explanation */}
          <div className="lg:col-span-6 space-y-5">
            {/* Flowchart */}
            <div className="bg-white dark:bg-slate-900 border border-blue-100 dark:border-slate-800 rounded-2xl p-6 shadow-xs space-y-3">
              <h3 className="text-sm font-bold text-[#0F294A] dark:text-white">
                Algorithm Flowchart
              </h3>
              <FlowchartRenderer nodes={question.flowchart} />
            </div>

            {/* C17 Reference Solution + Explanation */}
            <div className="bg-white dark:bg-slate-900 border border-blue-100 dark:border-slate-800 rounded-2xl p-6 shadow-xs space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-[#0F294A] dark:text-white">
                  Complete C17 Program
                </h3>
                <div className="flex items-center gap-3">
                  {question.c17Solution && (
                    <button
                      type="button"
                      onClick={() => handleCopyText(question.c17Solution, setCopiedReference)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-[#0F294A] dark:hover:text-white cursor-pointer"
                    >
                      {copiedReference ? (
                        <>
                          <CheckCheck className="w-3.5 h-3.5 text-emerald-500" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setShowReferenceSolution((prev) => !prev)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D4ED8] dark:text-sky-400 hover:underline cursor-pointer"
                  >
                    {showReferenceSolution ? (
                      <>
                        <EyeOff className="w-3.5 h-3.5" />
                        <span>Hide Code</span>
                      </>
                    ) : (
                      <>
                        <Eye className="w-3.5 h-3.5" />
                        <span>Show Code</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {showReferenceSolution && (
                question.c17Solution ? (
                  <pre className="p-4 rounded-xl bg-[#0B1120] text-emerald-300 text-xs font-mono overflow-x-auto leading-relaxed border border-slate-800">
                    <code>{question.c17Solution}</code>
                  </pre>
                ) : (
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400">
                    Reference solution paused pending clarification of the truncated classroom prompt.
                  </div>
                )
              )}

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-1.5">
                <h4 className="text-xs font-bold text-[#0F294A] dark:text-sky-300">
                  How This Solution Works
                </h4>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {question.solutionExplanation}
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setMode('practice')}
                  className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-[#0F294A] dark:text-white text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
                >
                  Open C17 Playground
                </button>
                <button
                  type="button"
                  onClick={() => setMode('test')}
                  className="px-4 py-2 rounded-xl bg-[#0F294A] hover:bg-[#173B6B] text-white text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
                >
                  Go to Test Mode →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODE 2: PRACTICE (INDEPENDENT GENERAL-PURPOSE C17 CODE RUNNER) */}
      {mode === 'practice' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Question Prompt Reference + Playground Note */}
          <div className="lg:col-span-4 bg-white dark:bg-slate-900 border border-blue-100 dark:border-slate-800 rounded-2xl p-5 shadow-xs space-y-4">
            <div className="space-y-1 pb-3 border-b border-slate-100 dark:border-slate-800">
              <div className="text-xs font-semibold text-[#1D4ED8] dark:text-sky-400">
                Independent C17 Playground
              </div>
              <h2 className="text-base font-bold text-[#0F294A] dark:text-white">
                {question.title}
              </h2>
            </div>

            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {question.originalStatement}
            </p>

            <div className="p-3.5 rounded-xl bg-blue-50/60 dark:bg-slate-800/50 border border-blue-100 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
              Write and run any valid C17 program here — Hello World, addition, factorial, Fibonacci, patterns, or functions. Switching questions will never erase your Practice code.
            </div>

            <div className="space-y-2 text-xs font-mono">
              <div className="flex items-center justify-between font-sans">
                <span className="font-bold text-[#0F294A] dark:text-white">Sample Reference</span>
                <button
                  type="button"
                  onClick={() =>
                    setPracticeStdin(question.sampleInput === '(none)' ? '' : question.sampleInput)
                  }
                  className="text-xs font-semibold text-[#1D4ED8] dark:text-sky-400 hover:underline cursor-pointer"
                >
                  Use Sample Input
                </button>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <div className="font-sans text-[11px] text-slate-500">Input</div>
                <pre className="mt-0.5 whitespace-pre-wrap text-slate-900 dark:text-slate-100">
                  {question.sampleInput || '(none)'}
                </pre>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <div className="font-sans text-[11px] text-slate-500">Expected Output</div>
                <pre className="mt-0.5 whitespace-pre-wrap text-emerald-700 dark:text-emerald-400 font-semibold">
                  {question.sampleOutput}
                </pre>
              </div>
            </div>
          </div>

          {/* Right: C17 Editor & Run Console */}
          <div className="lg:col-span-8 space-y-4">
            <div className="bg-[#0F172A] rounded-2xl border border-slate-800 shadow-sm overflow-hidden flex flex-col">
              <div className="px-4 py-3 bg-slate-900 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2.5">
                  <Code2 className="w-4 h-4 text-sky-400" />
                  <span className="font-bold text-white">C17 Code Runner</span>
                  <span className="text-slate-500">·</span>
                  <span className="font-mono text-sky-300 font-semibold">
                    {languageConfig.compilerLabel}
                  </span>
                  <span className="text-slate-500">·</span>
                  <span className="font-mono text-slate-400">{languageConfig.fileName}</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopyText(practiceCode, setCopiedPractice)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium transition-colors cursor-pointer"
                  >
                    {copiedPractice ? (
                      <>
                        <CheckCheck className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setPracticeCode(DEFAULT_C_STARTER_CODE)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Hello World</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPracticeCode('')}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-rose-950/60 text-slate-200 hover:text-rose-300 text-xs font-medium transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Clear Code</span>
                  </button>
                </div>
              </div>

              <div className="p-4 bg-[#0B1120]">
                <textarea
                  aria-label="Practice C17 Code Editor"
                  value={practiceCode}
                  onChange={(e) => setPracticeCode(e.target.value)}
                  onKeyDown={(e) => handleTabIndent(e, practiceCode, setPracticeCode)}
                  spellCheck={false}
                  rows={15}
                  className="w-full bg-transparent border-0 focus:outline-none resize-y font-mono text-[13px] text-emerald-300 placeholder-slate-500 leading-relaxed min-h-[290px]"
                  placeholder="// Write any valid C17 program here..."
                />
              </div>

              <div className="px-4 py-3 bg-slate-900 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
                <span className="text-[11px] font-mono text-slate-400">
                  Compiler flags: {languageConfig.compilerOptions} · 2s CPU · 128MB RAM
                </span>
                <button
                  type="button"
                  disabled={isRunning || isSubmitting}
                  onClick={handleRunPracticeCode}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white transition-colors cursor-pointer whitespace-nowrap"
                >
                  {isRunning ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Play className="w-3.5 h-3.5 fill-white" />
                  )}
                  <span>{isRunning ? 'Compiling & Running...' : 'Run Code'}</span>
                </button>
              </div>
            </div>

            {/* Custom Standard Input & Console Output */}
            <div className="bg-white dark:bg-slate-900 border border-blue-100 dark:border-slate-800 rounded-2xl p-5 shadow-xs space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="c17-practice-stdin"
                    className="text-xs font-bold text-[#0F294A] dark:text-white"
                  >
                    Custom Input (stdin)
                  </label>
                  {practiceStdin && (
                    <button
                      type="button"
                      onClick={() => setPracticeStdin('')}
                      className="text-xs text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 cursor-pointer"
                    >
                      Clear Input
                    </button>
                  )}
                </div>
                <textarea
                  id="c17-practice-stdin"
                  value={practiceStdin}
                  onChange={(e) => setPracticeStdin(e.target.value)}
                  rows={3}
                  placeholder="Optional standard input read by scanf()..."
                  className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 font-mono text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/30 resize-y"
                />
              </div>

              {isRunning ? (
                <div className="py-8 text-center text-xs text-slate-500 space-y-2">
                  <Loader2 className="w-5 h-5 animate-spin mx-auto text-emerald-600" />
                  <div>Compiling and running your C17 program...</div>
                </div>
              ) : !runResult ? (
                <div className="py-7 text-center rounded-xl bg-slate-50 dark:bg-slate-950/50 border border-dashed border-slate-200 dark:border-slate-800 space-y-1.5">
                  <Terminal className="w-5 h-5 text-slate-400 mx-auto" />
                  <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Ready to execute your C17 code
                  </div>
                  <p className="text-[11px] text-slate-500 max-w-md mx-auto">
                    Click Run Code to compile with GCC 14.1 (-std=c17 -lm) and inspect stdout, warnings, or errors.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  <div
                    className={`p-3.5 rounded-xl border flex flex-wrap items-center justify-between gap-2 text-xs ${
                      runResult.status === 'Accepted'
                        ? 'bg-emerald-50/70 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
                        : 'bg-rose-50/70 dark:bg-rose-950/20 border-rose-200 dark:border-rose-800 text-rose-900 dark:text-rose-200'
                    }`}
                  >
                    <div className="flex items-center gap-2 font-bold">
                      {runResult.status === 'Accepted' ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                      ) : (
                        <AlertTriangle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
                      )}
                      <span>Status: {runResult.status}</span>
                    </div>
                    {(runResult.timeSeconds !== null || runResult.memoryKb !== null) && (
                      <div className="font-mono text-[11px] tabular-nums">
                        {runResult.timeSeconds !== null ? `${runResult.timeSeconds}s` : '--'} ·{' '}
                        {runResult.memoryKb !== null ? `${runResult.memoryKb} KB` : '--'}
                      </div>
                    )}
                  </div>

                  {runResult.error && (
                    <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-xs text-amber-900 dark:text-amber-200">
                      {runResult.error}
                    </div>
                  )}

                  {runResult.compileOutput && (
                    <div className="space-y-1">
                      <div className="text-xs font-bold text-rose-700 dark:text-rose-400">
                        Compilation Error
                      </div>
                      <pre className="p-3.5 rounded-xl bg-slate-950 text-rose-300 font-mono text-xs overflow-x-auto whitespace-pre-wrap leading-relaxed border border-rose-900/60">
                        {runResult.compileOutput}
                      </pre>
                    </div>
                  )}

                  {runResult.stderr && (
                    <div className="space-y-1">
                      <div className="text-xs font-bold text-rose-700 dark:text-rose-400">
                        Standard Error
                      </div>
                      <pre className="p-3.5 rounded-xl bg-slate-950 text-amber-300 font-mono text-xs overflow-x-auto whitespace-pre-wrap leading-relaxed border border-amber-900/60">
                        {runResult.stderr}
                      </pre>
                    </div>
                  )}

                  {runResult.status === 'Accepted' && (
                    <div className="space-y-1">
                      <div className="text-xs font-bold text-slate-700 dark:text-slate-300">
                        Standard Output
                      </div>
                      <pre className="p-3.5 rounded-xl bg-slate-950 text-emerald-300 font-mono text-xs overflow-x-auto whitespace-pre-wrap leading-relaxed border border-slate-800 min-h-[56px]">
                        {runResult.stdout || '(Program exited with empty stdout)'}
                      </pre>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* MODE 3: TEST (EVALUATED SUBMISSION — HIDES REFERENCE SOLUTION & HINTS) */}
      {mode === 'test' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Strictly Problem Specification Only (No Solution, No Algorithm, No Dry Run) */}
          <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-blue-100 dark:border-slate-800 rounded-2xl p-6 shadow-xs space-y-5">
            <div className="space-y-1 pb-3 border-b border-slate-100 dark:border-slate-800">
              <div className="text-xs font-semibold text-[#1D4ED8] dark:text-sky-400">
                Test Mode · Solution &amp; Hints Hidden
              </div>
              <h2 className="text-lg font-bold text-[#0F294A] dark:text-white">
                {question.title}
              </h2>
            </div>

            <div className="space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Problem Statement
              </h3>
              <p className="text-sm text-slate-800 dark:text-slate-100 leading-relaxed font-medium">
                {question.originalStatement}
              </p>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {question.problemExplanation}
              </p>
            </div>

            <div className="space-y-1.5 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300">
              <div>
                <span className="font-bold text-slate-900 dark:text-white">Input Format:</span>{' '}
                {question.inputFormat}
              </div>
              <div>
                <span className="font-bold text-slate-900 dark:text-white">Output Format:</span>{' '}
                {question.outputFormat}
              </div>
            </div>

            <div className="space-y-2.5 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs font-mono">
              <h3 className="font-sans text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Sample Reference
              </h3>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <div className="font-sans text-[11px] font-semibold text-slate-500">
                  Sample Input
                </div>
                <pre className="mt-1 whitespace-pre-wrap text-slate-900 dark:text-slate-100">
                  {question.sampleInput || '(none)'}
                </pre>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <div className="font-sans text-[11px] font-semibold text-slate-500">
                  Sample Output
                </div>
                <pre className="mt-1 whitespace-pre-wrap text-emerald-700 dark:text-emerald-400 font-bold">
                  {question.sampleOutput}
                </pre>
              </div>
            </div>

            {question.status === 'needs_clarification' && (
              <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-xs text-amber-900 dark:text-amber-200 space-y-1">
                <div className="font-bold flex items-center gap-1.5">
                  <FileWarning className="w-4 h-4 shrink-0" />
                  <span>Needs Clarification</span>
                </div>
                <p className="leading-relaxed">
                  {question.clarificationNote ||
                    'Automated grading is paused for this question because part of the original classroom menu options were cut off.'}
                </p>
              </div>
            )}
          </div>

          {/* Right: Test Editor + Evaluation Report */}
          <div className="lg:col-span-7 space-y-4">
            <div className="bg-[#0F172A] rounded-2xl border border-slate-800 shadow-sm overflow-hidden flex flex-col">
              <div className="px-4 py-3 bg-slate-900 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2.5">
                  <FlaskConical className="w-4 h-4 text-sky-400" />
                  <span className="font-bold text-white">Test Submission Editor</span>
                  <span className="text-slate-500">·</span>
                  <span className="font-mono text-sky-300 font-semibold">
                    {languageConfig.compilerLabel}
                  </span>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  <button
                    type="button"
                    onClick={() => setTestCode(practiceCode)}
                    className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium transition-colors cursor-pointer"
                    title="Import your code from Practice mode"
                  >
                    Import from Practice
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCopyText(testCode, setCopiedTest)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium transition-colors cursor-pointer"
                  >
                    {copiedTest ? (
                      <>
                        <CheckCheck className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setTestCode(DEFAULT_C_STARTER_CODE)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setTestCode('')}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-rose-950/60 text-slate-200 hover:text-rose-300 text-xs font-medium transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Clear</span>
                  </button>
                </div>
              </div>

              <div className="p-4 bg-[#0B1120]">
                <textarea
                  ref={testEditorRef}
                  aria-label="Test Mode C17 Code Editor"
                  value={testCode}
                  onChange={(e) => setTestCode(e.target.value)}
                  onKeyDown={(e) => handleTabIndent(e, testCode, setTestCode)}
                  spellCheck={false}
                  rows={15}
                  className="w-full bg-transparent border-0 focus:outline-none resize-y font-mono text-[13px] text-emerald-300 placeholder-slate-500 leading-relaxed min-h-[290px]"
                  placeholder="// Write your complete C17 solution here and submit for automated grading..."
                />
              </div>

              <div className="px-4 py-3 bg-slate-900 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
                <span className="text-[11px] font-mono text-slate-400">
                  Evaluated against normal &amp; hidden boundary cases
                </span>
                <button
                  type="button"
                  disabled={isRunning || isSubmitting}
                  onClick={handleSubmitTestCode}
                  className="inline-flex items-center gap-1.5 px-5 py-2 text-xs font-bold rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] disabled:opacity-60 text-white transition-colors cursor-pointer whitespace-nowrap"
                >
                  {isSubmitting ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Send className="w-3.5 h-3.5" />
                  )}
                  <span>{isSubmitting ? 'Evaluating Solution...' : 'Submit Solution'}</span>
                </button>
              </div>
            </div>

            {/* Automated Evaluation Report */}
            <div className="bg-white dark:bg-slate-900 border border-blue-100 dark:border-slate-800 rounded-2xl p-5 shadow-xs space-y-4">
              {isSubmitting ? (
                <div className="py-8 text-center text-xs text-slate-500 space-y-2">
                  <Loader2 className="w-5 h-5 animate-spin mx-auto text-[#1D4ED8]" />
                  <div>Compiling with GCC C17 and running all visible &amp; hidden test cases...</div>
                </div>
              ) : !submitResult ? (
                <div className="py-7 text-center rounded-xl bg-slate-50 dark:bg-slate-950/50 border border-dashed border-slate-200 dark:border-slate-800 space-y-1.5">
                  <Send className="w-5 h-5 text-slate-400 mx-auto" />
                  <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Ready for Evaluation
                  </div>
                  <p className="text-[11px] text-slate-500 max-w-md mx-auto">
                    Submit your C17 solution to receive compilation diagnostics, test case pass/fail scores, and correctness feedback. Only passing submissions mark this question as Solved.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Verdict + Score Header */}
                  <div
                    className={`p-4 rounded-xl border flex flex-wrap items-center justify-between gap-3 ${
                      submitResult.verdict === 'Passed'
                        ? 'bg-emerald-50/70 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
                        : submitResult.verdict === 'Needs Clarification'
                        ? 'bg-amber-50/70 dark:bg-amber-950/20 border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200'
                        : 'bg-rose-50/70 dark:bg-rose-950/20 border-rose-200 dark:border-rose-800 text-rose-900 dark:text-rose-200'
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-sm font-bold">
                        {submitResult.verdict === 'Passed' ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        ) : submitResult.verdict === 'Needs Clarification' ? (
                          <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                        ) : (
                          <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                        )}
                        <span>Verdict: {submitResult.verdict}</span>
                      </div>
                      <div className="text-xs opacity-90">
                        Compilation: {submitResult.compilationStatus}
                        {submitResult.markedSolved ? ' · Marked as Solved' : ' · Not Marked Solved'}
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      {submitResult.totalCount > 0 && (
                        <div className="text-right font-mono tabular-nums">
                          <div className="text-base font-extrabold">
                            {submitResult.scoreLabel} ({submitResult.scorePercent}%)
                          </div>
                          <div className="text-[11px] opacity-80">Test Cases Passed</div>
                        </div>
                      )}
                      {!submitResult.markedSolved && (
                        <button
                          type="button"
                          onClick={handleRetryTest}
                          className="px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 text-xs font-bold hover:bg-slate-50 cursor-pointer whitespace-nowrap"
                        >
                          Retry
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Diagnostic Feedback & Suggestions */}
                  {submitResult.feedbackSummary && (
                    <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 space-y-2 text-xs">
                      <div className="font-bold text-[#0F294A] dark:text-white">
                        Feedback Summary
                      </div>
                      <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        {submitResult.feedbackSummary}
                      </p>
                      {submitResult.suggestions && submitResult.suggestions.length > 0 && (
                        <ul className="space-y-1 pt-1 text-slate-600 dark:text-slate-400">
                          {submitResult.suggestions.map((s, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span>·</span>
                              <span>{s}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}

                  {submitResult.compileOutput && (
                    <div className="space-y-1">
                      <div className="text-xs font-bold text-rose-700 dark:text-rose-400">
                        Compiler Error Output
                      </div>
                      <pre className="p-3.5 rounded-xl bg-slate-950 text-rose-300 font-mono text-xs overflow-x-auto whitespace-pre-wrap border border-rose-900/60">
                        {submitResult.compileOutput}
                      </pre>
                    </div>
                  )}

                  {submitResult.stderr && (
                    <div className="space-y-1">
                      <div className="text-xs font-bold text-rose-700 dark:text-rose-400">
                        Runtime Error Output
                      </div>
                      <pre className="p-3.5 rounded-xl bg-slate-950 text-amber-300 font-mono text-xs overflow-x-auto whitespace-pre-wrap border border-amber-900/60">
                        {submitResult.stderr}
                      </pre>
                    </div>
                  )}

                  {/* Test Case Breakdown (Hidden inputs/expected outputs stay private) */}
                  {submitResult.caseResults.length > 0 && (
                    <div className="space-y-2.5">
                      <div className="text-xs font-bold text-[#0F294A] dark:text-white">
                        Test Case Results
                      </div>
                      {submitResult.caseResults.map((tc) => (
                        <div
                          key={tc.caseNumber}
                          className={`p-3.5 rounded-xl border text-xs space-y-2 ${
                            tc.passed
                              ? 'bg-emerald-50/40 dark:bg-emerald-950/10 border-emerald-200 dark:border-emerald-900/60'
                              : 'bg-rose-50/40 dark:bg-rose-950/10 border-rose-200 dark:border-rose-900/60'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-bold text-slate-900 dark:text-white">
                              Case {tc.caseNumber}: {tc.label}
                            </span>
                            <span
                              className={`font-semibold ${
                                tc.passed
                                  ? 'text-emerald-700 dark:text-emerald-400'
                                  : 'text-rose-700 dark:text-rose-400'
                              }`}
                            >
                              {tc.statusDescription}
                            </span>
                          </div>

                          {tc.isHidden ? (
                            <p className="text-[11px] text-slate-600 dark:text-slate-400">
                              {tc.passed
                                ? 'Hidden boundary test case passed.'
                                : tc.hint ||
                                  'Hidden test case failed. Test boundary values such as zero, negative inputs, or loop limits.'}
                            </p>
                          ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 font-mono text-[11px]">
                              <div className="p-2 rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                                <div className="font-sans text-[10px] text-slate-500">Input</div>
                                <div className="mt-0.5 break-words whitespace-pre-wrap">
                                  {tc.input || '(none)'}
                                </div>
                              </div>
                              <div className="p-2 rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                                <div className="font-sans text-[10px] text-slate-500">Expected</div>
                                <div className="mt-0.5 break-words whitespace-pre-wrap text-emerald-700 dark:text-emerald-400">
                                  {tc.expectedOutput}
                                </div>
                              </div>
                              <div className="p-2 rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                                <div className="font-sans text-[10px] text-slate-500">
                                  Your Output
                                </div>
                                <div
                                  className={`mt-0.5 break-words whitespace-pre-wrap ${
                                    tc.passed
                                      ? 'text-emerald-700 dark:text-emerald-400'
                                      : 'text-rose-700 dark:text-rose-400'
                                  }`}
                                >
                                  {tc.actualOutput || '(empty)'}
                                </div>
                              </div>
                            </div>
                          )}

                          {!tc.isHidden && !tc.passed && tc.hint && (
                            <p className="text-[11px] text-rose-800 dark:text-rose-300">
                              Suggestion: {tc.hint}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
