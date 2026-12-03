import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  CQuestionRecord,
  CodeExecutionResult,
  CodeSubmissionResult,
  FlowchartNode,
} from '../../types';
import {
  ACTIVE_PROGRAMMING_LANGUAGE,
  DEFAULT_CPP_STARTER_CODE,
  getActiveLanguageConfig,
} from '../../data/languageConfig';
import {
  doesProgramRequireInput,
  parseCompilationError,
} from '../../utils/cppDiagnostics';
import {
  AlertTriangle,
  ArrowDown,
  ArrowLeft,
  BookOpen,
  CheckCheck,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Code2,
  Copy,
  Eye,
  EyeOff,
  FileWarning,
  GitBranch,
  Loader2,
  Play,
  RotateCcw,
  Send,
  Terminal,
  Trash2,
} from 'lucide-react';

type QuestionInfoTab = 'problem' | 'algorithm' | 'solution';
type OutputActionType = 'run' | 'submit' | null;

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

  // Question reference tabs (Problem / Algorithm & Flowchart / Reference Solution)
  const [infoTab, setInfoTab] = useState<QuestionInfoTab>('problem');
  const [showReferenceSolution, setShowReferenceSolution] = useState(true);
  const [copiedReference, setCopiedReference] = useState(false);

  // General-purpose C++17 editor state (independent of opened question)
  const [code, setCode] = useState<string>(DEFAULT_CPP_STARTER_CODE);
  const [customInput, setCustomInput] = useState<string>('');
  const [copiedCode, setCopiedCode] = useState(false);

  // Execution & Submission state
  const [isRunning, setIsRunning] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [lastAction, setLastAction] = useState<OutputActionType>(null);
  const [runResult, setRunResult] = useState<CodeExecutionResult | null>(null);
  const [submitResult, setSubmitResult] = useState<CodeSubmissionResult | null>(null);
  const [missingInputMessage, setMissingInputMessage] = useState<string | null>(null);
  const [showTechnicalDetails, setShowTechnicalDetails] = useState(false);
  const [codeEditedSinceCompile, setCodeEditedSinceCompile] = useState(false);

  const editorRef = useRef<HTMLTextAreaElement>(null);
  const gutterRef = useRef<HTMLDivElement>(null);
  const customInputRef = useRef<HTMLTextAreaElement>(null);
  const outputRef = useRef<HTMLDivElement>(null);

  // When changing questions, clear any previous submission verdict so results match the active question only,
  // while keeping the student's general-purpose C++17 editor code intact.
  useEffect(() => {
    setSubmitResult(null);
    setMissingInputMessage(null);
    setShowTechnicalDetails(false);
    setLastAction((prev) => (prev === 'submit' ? null : prev));
  }, [question.id]);

  const lineNumbers = useMemo(() => {
    const count = Math.max(14, code.split('\n').length);
    return Array.from({ length: count }, (_, idx) => idx + 1);
  }, [code]);

  const compileDiagnostic = useMemo(() => {
    if (lastAction === 'run' && runResult?.status === 'Compilation Error') {
      return parseCompilationError(runResult.compileOutput);
    }
    if (lastAction === 'submit' && submitResult?.compileOutput) {
      return parseCompilationError(submitResult.compileOutput);
    }
    return null;
  }, [lastAction, runResult, submitResult]);

  const errorLineNumber = !codeEditedSinceCompile
    ? compileDiagnostic?.lineNumber ?? null
    : null;

  const handleCopyText = (
    value: string,
    setter: React.Dispatch<React.SetStateAction<boolean>>
  ) => {
    navigator.clipboard.writeText(value);
    setter(true);
    setTimeout(() => setter(false), 1800);
  };

  const handleEditorScroll = () => {
    if (editorRef.current && gutterRef.current) {
      gutterRef.current.scrollTop = editorRef.current.scrollTop;
    }
  };

  const handleEditorKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const target = e.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const next = code.substring(0, start) + '    ' + code.substring(end);
      setCode(next);
      setCodeEditedSinceCompile(true);
      setMissingInputMessage(null);
      requestAnimationFrame(() => {
        target.selectionStart = start + 4;
        target.selectionEnd = start + 4;
      });
    } else if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault();
      handleRunCode();
    }
  };

  const handleResetEditor = () => {
    setCode(DEFAULT_CPP_STARTER_CODE);
    setRunResult(null);
    setSubmitResult(null);
    setLastAction(null);
    setMissingInputMessage(null);
    setShowTechnicalDetails(false);
    setCodeEditedSinceCompile(true);
    editorRef.current?.focus();
  };

  const handleClearEditor = () => {
    setCode('');
    setRunResult(null);
    setSubmitResult(null);
    setLastAction(null);
    setMissingInputMessage(null);
    setShowTechnicalDetails(false);
    setCodeEditedSinceCompile(true);
    editorRef.current?.focus();
  };

  const handleLoadSampleInput = () => {
    setCustomInput(question.sampleInput === '(none)' ? '' : question.sampleInput);
    setMissingInputMessage(null);
  };

  // Action 1: Run any valid C++17 program independently (does NOT check against question or mark solved)
  const handleRunCode = async () => {
    if (isRunning || isSubmitting) return;

    if (doesProgramRequireInput(code) && customInput.trim().length === 0) {
      setMissingInputMessage(
        'Your program expects keyboard input (such as scanf or cin). Please enter the required input in Custom Input above, then click Run Code.'
      );
      setRunResult(null);
      setSubmitResult(null);
      setLastAction(null);
      setShowTechnicalDetails(false);
      customInputRef.current?.focus();
      return;
    }

    setMissingInputMessage(null);
    setShowTechnicalDetails(false);
    setCodeEditedSinceCompile(false);
    setIsRunning(true);
    setLastAction('run');
    setSubmitResult(null);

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
          sourceCode: code,
          stdin: customInput,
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
          error: 'Code execution is currently unavailable. Please try again later.',
        });
        return;
      }

      setRunResult(data);
    } catch {
      setRunResult({
        success: false,
        configured: false,
        language: ACTIVE_PROGRAMMING_LANGUAGE,
        status: 'Service Unavailable',
        statusDescription: 'Network Error',
        stdout: '',
        stderr: '',
        compileOutput: '',
        timeSeconds: null,
        memoryKb: null,
        error: 'Code execution is currently unavailable. Please check your connection and try again.',
      });
    } finally {
      setIsRunning(false);
    }
  };

  // Action 2: Submit Solution against the currently selected question's test cases
  const handleSubmitSolution = async () => {
    if (isRunning || isSubmitting) return;
    setMissingInputMessage(null);
    setShowTechnicalDetails(false);
    setCodeEditedSinceCompile(false);
    setIsSubmitting(true);
    setLastAction('submit');
    setRunResult(null);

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
          sourceCode: code,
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
          feedbackSummary: 'Code evaluation is currently unavailable. Please try again later.',
          suggestions: [],
          caseResults: [],
          error: 'Code evaluation is currently unavailable. Please try again later.',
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
        configured: false,
        language: ACTIVE_PROGRAMMING_LANGUAGE,
        compilationStatus: 'Not Compiled',
        verdict: 'Service Unavailable',
        passedCount: 0,
        totalCount: 0,
        scorePercent: 0,
        scoreLabel: '0 / 0',
        markedSolved: false,
        feedbackSummary: 'Code evaluation is currently unavailable. Please check your connection and try again.',
        suggestions: [],
        caseResults: [],
        error: 'Code evaluation is currently unavailable. Please check your connection and try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const difficultyColor =
    question.difficulty === 'Easy'
      ? 'text-emerald-700 dark:text-emerald-400'
      : question.difficulty === 'Medium'
      ? 'text-amber-700 dark:text-amber-400'
      : 'text-rose-700 dark:text-rose-400';

  const shortSubmitHint =
    submitResult && !submitResult.markedSolved
      ? submitResult.suggestions?.[0] || submitResult.feedbackSummary
      : '';

  return (
    <div className="space-y-5">
      {/* Top Question Header Bar */}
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

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={!hasPrev || !onPrev}
            onClick={onPrev}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors disabled:opacity-40 cursor-pointer"
            title="Previous Question"
            aria-label="Previous Question"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            disabled={!hasNext || !onNext}
            onClick={onNext}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors disabled:opacity-40 cursor-pointer"
            title="Next Question"
            aria-label="Next Question"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Responsive Split Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* LEFT COLUMN: Question Details, Algorithm, Flowchart & Reference Solution */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-blue-100 dark:border-slate-800 rounded-2xl shadow-xs overflow-hidden">
          <div
            role="tablist"
            aria-label="Question learning sections"
            className="flex items-center border-b border-blue-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-1.5 gap-1 text-xs"
          >
            <button
              type="button"
              role="tab"
              aria-selected={infoTab === 'problem'}
              onClick={() => setInfoTab('problem')}
              className={`flex-1 px-3 py-2 rounded-xl font-bold transition-colors cursor-pointer whitespace-nowrap ${
                infoTab === 'problem'
                  ? 'bg-[#0F294A] text-white shadow-2xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-[#0F294A] dark:hover:text-white'
              }`}
            >
              Problem
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={infoTab === 'algorithm'}
              onClick={() => setInfoTab('algorithm')}
              className={`flex-1 px-3 py-2 rounded-xl font-bold transition-colors cursor-pointer whitespace-nowrap ${
                infoTab === 'algorithm'
                  ? 'bg-[#0F294A] text-white shadow-2xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-[#0F294A] dark:hover:text-white'
              }`}
            >
              Algorithm &amp; Flowchart
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={infoTab === 'solution'}
              onClick={() => setInfoTab('solution')}
              className={`flex-1 px-3 py-2 rounded-xl font-bold transition-colors cursor-pointer whitespace-nowrap inline-flex items-center justify-center gap-1.5 ${
                infoTab === 'solution'
                  ? 'bg-[#0F294A] text-white shadow-2xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-[#0F294A] dark:hover:text-white'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Solution</span>
            </button>
          </div>

          <div className="p-5 space-y-5">
            {infoTab === 'problem' && (
              <>
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span>{question.sourceRef}</span>
                    <span>{languageConfig.compilerLabel}</span>
                  </div>
                  <h2 className="text-sm font-bold text-[#0F294A] dark:text-white">
                    Problem Description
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

                <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-[#0F294A] dark:text-white">
                      Sample Input &amp; Output
                    </h3>
                    <button
                      type="button"
                      onClick={handleLoadSampleInput}
                      className="text-xs font-semibold text-[#1D4ED8] dark:text-sky-400 hover:underline cursor-pointer whitespace-nowrap"
                    >
                      Use Sample Input →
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
              </>
            )}

            {infoTab === 'algorithm' && (
              <div className="space-y-5">
                <div className="space-y-2.5">
                  <h2 className="text-sm font-bold text-[#0F294A] dark:text-white">
                    Step-by-Step Algorithm
                  </h2>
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

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
                  <h3 className="text-sm font-bold text-[#0F294A] dark:text-white">
                    Algorithm Flowchart
                  </h3>
                  <FlowchartRenderer nodes={question.flowchart} />
                </div>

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
            )}

            {infoTab === 'solution' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-sm font-bold text-[#0F294A] dark:text-white">
                    Reference Solution
                  </h2>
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

                {showReferenceSolution &&
                  (question.c17Solution ? (
                    <pre className="p-4 rounded-xl bg-[#0B1120] text-emerald-300 text-xs font-mono overflow-x-auto leading-relaxed border border-slate-800">
                      <code>{question.c17Solution}</code>
                    </pre>
                  ) : (
                    <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400">
                      Reference solution paused pending clarification of the truncated prompt.
                    </div>
                  ))}

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-1.5">
                  <h3 className="text-xs font-bold text-[#0F294A] dark:text-sky-300">
                    Short Explanation
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {question.solutionExplanation}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: General-Purpose C++17 Editor, Custom Input & Simplified "Your Output" */}
        <div className="lg:col-span-7 space-y-4">
          {/* VS Code-style C++17 Editor */}
          <div className="bg-[#0F172A] rounded-2xl border border-slate-800 shadow-sm overflow-hidden flex flex-col">
            <div className="px-4 py-3 bg-slate-900 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2.5">
                <Code2 className="w-4 h-4 text-sky-400" />
                <span className="font-bold text-white">{languageConfig.fileName}</span>
                <span className="text-slate-500">·</span>
                <span className="font-mono text-sky-300 font-semibold">
                  {languageConfig.compilerLabel}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCopyText(code, setCopiedCode)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium transition-colors cursor-pointer"
                >
                  {copiedCode ? (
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
                  onClick={handleResetEditor}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium transition-colors cursor-pointer"
                  title="Reset to starter C++17 template"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>

                <button
                  type="button"
                  onClick={handleClearEditor}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-rose-950/60 text-slate-200 hover:text-rose-300 text-xs font-medium transition-colors cursor-pointer"
                  title="Clear all code in editor"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Clear</span>
                </button>
              </div>
            </div>

            {/* Line-numbered Code Area */}
            <div className="bg-[#0B1120] flex items-stretch overflow-hidden">
              <div
                ref={gutterRef}
                aria-hidden="true"
                className="py-4 pl-2 pr-2 bg-[#080D1A] border-r border-slate-800/80 text-right font-mono text-[13px] leading-relaxed text-slate-500 select-none overflow-hidden w-12 shrink-0 max-h-[540px]"
              >
                {lineNumbers.map((n) => (
                  <div
                    key={n}
                    className={
                      errorLineNumber === n
                        ? 'bg-rose-500/25 text-rose-300 font-bold rounded-xs px-1 -mx-0.5'
                        : 'px-0.5'
                    }
                  >
                    {n}
                  </div>
                ))}
              </div>
              <textarea
                ref={editorRef}
                aria-label="C++17 Code Editor"
                value={code}
                onChange={(e) => {
                  setCode(e.target.value);
                  setCodeEditedSinceCompile(true);
                  if (missingInputMessage) {
                    setMissingInputMessage(null);
                  }
                }}
                onScroll={handleEditorScroll}
                onKeyDown={handleEditorKeyDown}
                spellCheck={false}
                rows={14}
                className="w-full p-4 bg-transparent border-0 focus:outline-none resize-y font-mono text-[13px] text-emerald-300 placeholder-slate-500 leading-relaxed min-h-[320px] max-h-[540px]"
                placeholder="// Write any valid C++17 program here..."
              />
            </div>

            {/* Action Buttons: Run Code (independent) & Submit Solution (question-specific) */}
            <div className="px-4 py-3 bg-slate-900 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <span className="text-[11px] font-mono text-slate-400">
                Write and run any C++17 code · Ctrl/Cmd + Enter to run
              </span>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  disabled={isRunning || isSubmitting}
                  onClick={handleRunCode}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white transition-colors cursor-pointer whitespace-nowrap"
                >
                  {isRunning ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Play className="w-3.5 h-3.5 fill-white" />
                  )}
                  <span>{isRunning ? 'Running...' : 'Run Code'}</span>
                </button>

                <button
                  type="button"
                  disabled={isRunning || isSubmitting}
                  onClick={handleSubmitSolution}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] disabled:opacity-60 text-white transition-colors cursor-pointer whitespace-nowrap"
                >
                  {isSubmitting ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Send className="w-3.5 h-3.5" />
                  )}
                  <span>{isSubmitting ? 'Checking...' : 'Submit Solution'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Custom Input */}
          <div
            className={`bg-white dark:bg-slate-900 border rounded-2xl p-4 shadow-xs space-y-2 transition-colors ${
              missingInputMessage
                ? 'border-amber-400 dark:border-amber-600 ring-2 ring-amber-400/20'
                : 'border-blue-100 dark:border-slate-800'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="cpp-custom-input"
                className="text-xs font-bold text-[#0F294A] dark:text-white"
              >
                Custom Input
              </label>
              <div className="flex items-center gap-3 text-xs">
                <button
                  type="button"
                  onClick={handleLoadSampleInput}
                  className="font-semibold text-[#1D4ED8] dark:text-sky-400 hover:underline cursor-pointer"
                >
                  Use Sample Input
                </button>
                {customInput && (
                  <button
                    type="button"
                    onClick={() => {
                      setCustomInput('');
                      setMissingInputMessage(null);
                    }}
                    className="text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 cursor-pointer"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>
            <textarea
              ref={customInputRef}
              id="cpp-custom-input"
              value={customInput}
              onChange={(e) => {
                setCustomInput(e.target.value);
                if (missingInputMessage) {
                  setMissingInputMessage(null);
                }
              }}
              rows={3}
              placeholder="Enter keyboard input for cin / scanf() here..."
              className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 font-mono text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/30 resize-y"
            />
          </div>

          {/* Simplified Result Section: "Your Output" */}
          <div
            ref={outputRef}
            className="bg-white dark:bg-slate-900 border border-blue-100 dark:border-slate-800 rounded-2xl p-5 shadow-xs space-y-3"
          >
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-[#0F294A] dark:text-sky-400" />
              <h2 className="text-sm font-bold text-[#0F294A] dark:text-white">Your Output</h2>
            </div>

            {isRunning || isSubmitting ? (
              <div className="py-6 text-center text-xs text-slate-500 space-y-2">
                <Loader2 className="w-5 h-5 animate-spin mx-auto text-[#1D4ED8]" />
                <div>
                  {isSubmitting
                    ? 'Checking your solution against question test cases...'
                    : 'Compiling and running your C++17 program...'}
                </div>
              </div>
            ) : missingInputMessage ? (
              <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-amber-900 dark:text-amber-300">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>Input Required</span>
                </div>
                <p className="text-xs sm:text-sm text-amber-900/90 dark:text-amber-200 leading-relaxed">
                  {missingInputMessage}
                </p>
                {question.sampleInput && question.sampleInput !== '(none)' && (
                  <button
                    type="button"
                    onClick={handleLoadSampleInput}
                    className="inline-flex items-center text-xs font-bold text-[#1D4ED8] dark:text-sky-400 hover:underline cursor-pointer"
                  >
                    Use Sample Input →
                  </button>
                )}
              </div>
            ) : lastAction === null ? (
              <div className="py-5 px-4 text-center rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-dashed border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
                Click <strong className="text-slate-700 dark:text-slate-200">Run Code</strong> to see your program output, or{' '}
                <strong className="text-slate-700 dark:text-slate-200">Submit Solution</strong> to check your answer.
              </div>
            ) : lastAction === 'run' && runResult ? (
              !runResult.configured || runResult.status === 'Service Unavailable' ? (
                <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-xs sm:text-sm text-amber-900 dark:text-amber-200 flex items-start gap-2.5">
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>
                    {runResult.error ||
                      'Code execution is currently unavailable. Please try again in a moment.'}
                  </span>
                </div>
              ) : runResult.status === 'Compilation Error' && compileDiagnostic ? (
                <div className="space-y-3">
                  <div className="p-4 rounded-xl bg-rose-50/90 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 space-y-1.5">
                    <div className="text-xs font-bold uppercase tracking-wide text-rose-700 dark:text-rose-400">
                      Compilation Error
                    </div>
                    <p className="text-sm font-bold text-rose-950 dark:text-rose-100">
                      {compileDiagnostic.summary}
                    </p>
                    <p className="text-xs sm:text-sm text-rose-900/90 dark:text-rose-200">
                      Suggestion: {compileDiagnostic.suggestion}
                    </p>
                  </div>

                  {compileDiagnostic.rawDetails && (
                    <div>
                      <button
                        type="button"
                        onClick={() => setShowTechnicalDetails((prev) => !prev)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-[#0F294A] dark:hover:text-white cursor-pointer"
                      >
                        {showTechnicalDetails ? (
                          <ChevronUp className="w-3.5 h-3.5" />
                        ) : (
                          <ChevronDown className="w-3.5 h-3.5" />
                        )}
                        <span>Technical Details</span>
                      </button>
                      {showTechnicalDetails && (
                        <pre className="mt-2 p-3.5 rounded-xl bg-slate-950 text-rose-300 font-mono text-xs overflow-x-auto whitespace-pre-wrap leading-relaxed border border-rose-900/50">
                          {compileDiagnostic.rawDetails}
                        </pre>
                      )}
                    </div>
                  )}
                </div>
              ) : runResult.status === 'Runtime Error' ||
                runResult.status === 'Time Limit Exceeded' ? (
                <div className="space-y-2.5">
                  {runResult.stdout && (
                    <pre className="p-3.5 rounded-xl bg-slate-950 text-slate-100 font-mono text-xs overflow-x-auto whitespace-pre-wrap leading-relaxed border border-slate-800">
                      {runResult.stdout}
                    </pre>
                  )}
                  <div className="text-xs font-bold text-rose-700 dark:text-rose-400">
                    {runResult.status === 'Time Limit Exceeded'
                      ? 'Time Limit Exceeded'
                      : 'Runtime Error'}
                  </div>
                  <pre className="p-3.5 rounded-xl bg-slate-950 text-amber-300 font-mono text-xs overflow-x-auto whitespace-pre-wrap leading-relaxed border border-amber-900/50">
                    {runResult.stderr || runResult.statusDescription || 'Program stopped with an error.'}
                  </pre>
                </div>
              ) : (
                <pre className="p-4 rounded-xl bg-slate-950 text-slate-100 font-mono text-sm overflow-x-auto whitespace-pre-wrap leading-relaxed border border-slate-800 min-h-[60px]">
                  {runResult.stdout || '(No output printed)'}
                </pre>
              )
            ) : lastAction === 'submit' && submitResult ? (
              !submitResult.configured || submitResult.verdict === 'Service Unavailable' ? (
                <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-xs sm:text-sm text-amber-900 dark:text-amber-200 flex items-start gap-2.5">
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>
                    {submitResult.error ||
                      'Code evaluation is currently unavailable. Please try again in a moment.'}
                  </span>
                </div>
              ) : submitResult.verdict === 'Needs Clarification' ? (
                <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-xs sm:text-sm text-amber-900 dark:text-amber-200">
                  {submitResult.feedbackSummary}
                </div>
              ) : submitResult.markedSolved ? (
                <div className="p-5 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 space-y-1.5">
                  <div className="text-2xl sm:text-3xl font-extrabold text-emerald-700 dark:text-emerald-400 tracking-tight">
                    ✓ Right Answer
                  </div>
                  <p className="text-xs sm:text-sm text-emerald-900/90 dark:text-emerald-200">
                    Your solution passed all test cases and is marked as solved.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="p-5 rounded-xl bg-rose-50/80 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 space-y-1.5">
                    <div className="text-2xl sm:text-3xl font-extrabold text-rose-700 dark:text-rose-400 tracking-tight">
                      ✕ Wrong Answer
                    </div>
                    {compileDiagnostic ? (
                      <>
                        <p className="text-sm font-bold text-rose-950 dark:text-rose-100">
                          {compileDiagnostic.summary}
                        </p>
                        <p className="text-xs sm:text-sm text-rose-900/90 dark:text-rose-200">
                          Suggestion: {compileDiagnostic.suggestion}
                        </p>
                      </>
                    ) : (
                      shortSubmitHint && (
                        <p className="text-xs sm:text-sm text-rose-900/90 dark:text-rose-200">
                          {shortSubmitHint}
                        </p>
                      )
                    )}
                  </div>

                  {compileDiagnostic?.rawDetails && (
                    <div>
                      <button
                        type="button"
                        onClick={() => setShowTechnicalDetails((prev) => !prev)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-[#0F294A] dark:hover:text-white cursor-pointer"
                      >
                        {showTechnicalDetails ? (
                          <ChevronUp className="w-3.5 h-3.5" />
                        ) : (
                          <ChevronDown className="w-3.5 h-3.5" />
                        )}
                        <span>Technical Details</span>
                      </button>
                      {showTechnicalDetails && (
                        <pre className="mt-2 p-3.5 rounded-xl bg-slate-950 text-rose-300 font-mono text-xs overflow-x-auto whitespace-pre-wrap leading-relaxed border border-rose-900/50">
                          {compileDiagnostic.rawDetails}
                        </pre>
                      )}
                    </div>
                  )}

                  {!compileDiagnostic && submitResult.stderr && (
                    <pre className="p-3.5 rounded-xl bg-slate-950 text-amber-300 font-mono text-xs overflow-x-auto whitespace-pre-wrap leading-relaxed border border-amber-900/50">
                      {submitResult.stderr}
                    </pre>
                  )}
                </div>
              )
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
};
