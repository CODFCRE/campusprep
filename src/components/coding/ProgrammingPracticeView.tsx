import React, { useMemo, useRef, useState } from 'react';
import {
  CTopicGroup,
  CTopicId,
  CodeExecutionResult,
  CQuestionDifficulty,
} from '../../types';
import { C_TOPIC_GUIDES, C_TOPIC_MAP } from '../../data/cTopicsData';
import {
  C_PROBLEMS_DATASET,
  READY_C_PROBLEMS,
  getCQuestionById,
  getCQuestionsByTopic,
  getCQuestionStats,
} from '../../data/cProblemsDataset';
import {
  ACTIVE_PROGRAMMING_LANGUAGE,
  DEFAULT_CPP_STARTER_CODE,
  getActiveLanguageConfig,
} from '../../data/languageConfig';
import {
  doesProgramRequireInput,
  parseCompilationError,
} from '../../utils/cppDiagnostics';
import { CTopicLessonPanel } from './CTopicLessonPanel';
import { CQuestionWorkspaceView } from './CQuestionWorkspaceView';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCheck,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  Code2,
  Copy,
  FileWarning,
  Loader2,
  Play,
  RotateCcw,
  Search,
  Terminal,
  Trash2,
} from 'lucide-react';

interface ProgrammingPracticeViewProps {
  authToken?: string | null;
  solvedProblemIds?: string[];
  onProblemSolved?: (problemId: string) => void;
  onBackToDashboard?: () => void;
  backLabel?: string;
}

const TOPIC_GROUPS: { group: CTopicGroup; subtitle: string }[] = [
  {
    group: 'Decision Making',
    subtitle: 'Branch program execution cleanly using relational checks, nested conditions, and switch-case menus.',
  },
  {
    group: 'Loops',
    subtitle: 'Master counter-controlled for loops, entry-controlled while loops, do-while menus, and nested patterns.',
  },
  {
    group: 'Functions and Recursion',
    subtitle: 'Modularize C programs with user-defined functions and solve problems using recursive base cases.',
  },
];

export const ProgrammingPracticeView: React.FC<ProgrammingPracticeViewProps> = ({
  authToken,
  solvedProblemIds = [],
  onProblemSolved,
  onBackToDashboard,
  backLabel = 'Back to Home',
}) => {
  const languageConfig = getActiveLanguageConfig(ACTIVE_PROGRAMMING_LANGUAGE);

  const [selectedTopicId, setSelectedTopicId] = useState<CTopicId | null>(null);
  const [topicViewTab, setTopicViewTab] = useState<'questions' | 'guide'>('questions');
  const [activeQuestionId, setActiveQuestionId] = useState<string | null>(null);

  // Filters
  const [hubSearch, setHubSearch] = useState('');
  const [topicSearch, setTopicSearch] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState<'All' | CQuestionDifficulty>('All');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Solved' | 'Todo'>('All');

  // Standalone C++17 Playground modal/view state
  const [playgroundOpen, setPlaygroundOpen] = useState(false);
  const [playgroundCode, setPlaygroundCode] = useState(DEFAULT_CPP_STARTER_CODE);
  const [playgroundStdin, setPlaygroundStdin] = useState('');
  const [copiedPlayground, setCopiedPlayground] = useState(false);
  const [isRunningPlayground, setIsRunningPlayground] = useState(false);
  const [playgroundResult, setPlaygroundResult] = useState<CodeExecutionResult | null>(null);
  const [playgroundMissingInput, setPlaygroundMissingInput] = useState<string | null>(null);
  const [showPlaygroundTechDetails, setShowPlaygroundTechDetails] = useState(false);
  const [playgroundCodeEdited, setPlaygroundCodeEdited] = useState(false);

  const playgroundEditorRef = useRef<HTMLTextAreaElement>(null);
  const playgroundGutterRef = useRef<HTMLDivElement>(null);
  const playgroundInputRef = useRef<HTMLTextAreaElement>(null);

  const playgroundLineNumbers = useMemo(() => {
    const count = Math.max(16, playgroundCode.split('\n').length);
    return Array.from({ length: count }, (_, idx) => idx + 1);
  }, [playgroundCode]);

  const playgroundDiagnostic = useMemo(() => {
    if (playgroundResult?.status === 'Compilation Error') {
      return parseCompilationError(playgroundResult.compileOutput);
    }
    return null;
  }, [playgroundResult]);

  const playgroundErrorLine = !playgroundCodeEdited
    ? playgroundDiagnostic?.lineNumber ?? null
    : null;

  const solvedSet = useMemo(() => new Set(solvedProblemIds), [solvedProblemIds]);
  const stats = useMemo(() => getCQuestionStats(solvedProblemIds), [solvedProblemIds]);

  const activeQuestion = useMemo(
    () => (activeQuestionId ? getCQuestionById(activeQuestionId) ?? null : null),
    [activeQuestionId]
  );

  const selectedGuide = selectedTopicId ? C_TOPIC_MAP[selectedTopicId] : null;

  const topicQuestions = useMemo(
    () => (selectedTopicId ? getCQuestionsByTopic(selectedTopicId) : []),
    [selectedTopicId]
  );

  const filteredTopicQuestions = useMemo(() => {
    const query = topicSearch.trim().toLowerCase();
    return topicQuestions.filter((q) => {
      const matchesSearch =
        !query ||
        q.title.toLowerCase().includes(query) ||
        q.originalStatement.toLowerCase().includes(query) ||
        String(q.number).includes(query);
      const matchesDiff = difficultyFilter === 'All' || q.difficulty === difficultyFilter;
      const isSolved = solvedSet.has(q.id);
      const matchesStatus =
        statusFilter === 'All' ||
        (statusFilter === 'Solved' && isSolved) ||
        (statusFilter === 'Todo' && !isSolved);
      return matchesSearch && matchesDiff && matchesStatus;
    });
  }, [topicQuestions, topicSearch, difficultyFilter, statusFilter, solvedSet]);

  const hubSearchResults = useMemo(() => {
    const query = hubSearch.trim().toLowerCase();
    if (!query) return [];
    return C_PROBLEMS_DATASET.filter(
      (q) =>
        q.title.toLowerCase().includes(query) ||
        q.originalStatement.toLowerCase().includes(query) ||
        q.topicName.toLowerCase().includes(query) ||
        String(q.number).includes(query)
    ).slice(0, 12);
  }, [hubSearch]);

  const handleOpenTopic = (topicId: CTopicId, tab: 'questions' | 'guide' = 'questions') => {
    setSelectedTopicId(topicId);
    setTopicViewTab(tab);
    setTopicSearch('');
    setDifficultyFilter('All');
    setStatusFilter('All');
    setActiveQuestionId(null);
    setPlaygroundOpen(false);
  };

  const handleOpenQuestion = (questionId: string, topicId?: CTopicId) => {
    if (topicId) {
      setSelectedTopicId(topicId);
    }
    setActiveQuestionId(questionId);
    setPlaygroundOpen(false);
  };

  const handleOpenPlaygroundWithCode = (code: string, sampleInput?: string) => {
    setPlaygroundCode(code);
    setPlaygroundStdin(sampleInput ?? '');
    setPlaygroundResult(null);
    setPlaygroundMissingInput(null);
    setShowPlaygroundTechDetails(false);
    setPlaygroundCodeEdited(false);
    setPlaygroundOpen(true);
    setActiveQuestionId(null);
  };

  const handleRunPlayground = async () => {
    if (isRunningPlayground) return;

    if (doesProgramRequireInput(playgroundCode) && playgroundStdin.trim().length === 0) {
      setPlaygroundMissingInput(
        'Your program expects keyboard input (such as scanf or cin). Please enter the required input in Custom Input, then click Run Code.'
      );
      setPlaygroundResult(null);
      setShowPlaygroundTechDetails(false);
      playgroundInputRef.current?.focus();
      return;
    }

    setPlaygroundMissingInput(null);
    setShowPlaygroundTechDetails(false);
    setPlaygroundCodeEdited(false);
    setIsRunningPlayground(true);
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
          sourceCode: playgroundCode,
          stdin: playgroundStdin,
        }),
      });
      const data = (await response.json().catch(() => null)) as CodeExecutionResult | null;
      setPlaygroundResult(
        data ?? {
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
        }
      );
    } catch {
      setPlaygroundResult({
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
      setIsRunningPlayground(false);
    }
  };

  // VIEW 3: DEDICATED QUESTION WORKSPACE
  if (activeQuestion) {
    const siblingList = selectedTopicId
      ? getCQuestionsByTopic(selectedTopicId)
      : C_PROBLEMS_DATASET;
    const currentIdx = siblingList.findIndex((q) => q.id === activeQuestion.id);

    return (
      <CQuestionWorkspaceView
        question={activeQuestion}
        isSolved={solvedSet.has(activeQuestion.id)}
        authToken={authToken}
        onBack={() => setActiveQuestionId(null)}
        onBackHome={onBackToDashboard}
        hasPrev={currentIdx > 0}
        hasNext={currentIdx >= 0 && currentIdx < siblingList.length - 1}
        onPrev={() => {
          if (currentIdx > 0) {
            setActiveQuestionId(siblingList[currentIdx - 1].id);
          }
        }}
        onNext={() => {
          if (currentIdx >= 0 && currentIdx < siblingList.length - 1) {
            setActiveQuestionId(siblingList[currentIdx + 1].id);
          }
        }}
        onSolved={onProblemSolved}
      />
    );
  }

  // VIEW 4: INDEPENDENT GENERAL-PURPOSE C++17 PLAYGROUND
  if (playgroundOpen) {
    return (
      <div className="space-y-5">
        <div className="bg-white dark:bg-slate-900 border border-blue-100 dark:border-slate-800 rounded-2xl px-5 py-4 shadow-xs flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setPlaygroundOpen(false)}
              className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-bold rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700 transition-colors cursor-pointer whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4 text-[#0F294A] dark:text-sky-400" />
              <span>{selectedTopicId ? 'Back to Topic' : 'Back to Topics'}</span>
            </button>
            <div>
              <h1 className="text-base sm:text-lg font-bold text-[#0F294A] dark:text-white">
                General-Purpose C++17 Playground
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Write, compile, and run any valid C++17 program independently.
              </p>
            </div>
          </div>
          <span className="text-xs font-mono font-semibold text-[#1D4ED8] dark:text-sky-400">
            {languageConfig.compilerLabel}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 bg-[#0F172A] rounded-2xl border border-slate-800 shadow-sm overflow-hidden flex flex-col">
            <div className="px-4 py-3 bg-slate-900 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2">
                <Code2 className="w-4 h-4 text-sky-400" />
                <span className="font-bold text-white">{languageConfig.fileName}</span>
                <span className="text-slate-500">·</span>
                <span className="font-mono text-sky-300">{languageConfig.compilerLabel}</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText(playgroundCode);
                    setCopiedPlayground(true);
                    setTimeout(() => setCopiedPlayground(false), 1800);
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium cursor-pointer"
                >
                  {copiedPlayground ? (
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
                  onClick={() => {
                    setPlaygroundCode(DEFAULT_CPP_STARTER_CODE);
                    setPlaygroundResult(null);
                    setPlaygroundMissingInput(null);
                    setShowPlaygroundTechDetails(false);
                    setPlaygroundCodeEdited(true);
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPlaygroundCode('');
                    setPlaygroundResult(null);
                    setPlaygroundMissingInput(null);
                    setShowPlaygroundTechDetails(false);
                    setPlaygroundCodeEdited(true);
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-rose-950/60 text-slate-200 hover:text-rose-300 text-xs font-medium cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Clear</span>
                </button>
              </div>
            </div>

            <div className="bg-[#0B1120] flex items-stretch overflow-hidden">
              <div
                ref={playgroundGutterRef}
                aria-hidden="true"
                className="py-4 pl-2 pr-2 bg-[#080D1A] border-r border-slate-800/80 text-right font-mono text-[13px] leading-relaxed text-slate-500 select-none overflow-hidden w-12 shrink-0 max-h-[540px]"
              >
                {playgroundLineNumbers.map((n) => (
                  <div
                    key={n}
                    className={
                      playgroundErrorLine === n
                        ? 'bg-rose-500/25 text-rose-300 font-bold rounded-xs px-1 -mx-0.5'
                        : 'px-0.5'
                    }
                  >
                    {n}
                  </div>
                ))}
              </div>
              <textarea
                ref={playgroundEditorRef}
                aria-label="Standalone C++17 Playground Editor"
                value={playgroundCode}
                onChange={(e) => {
                  setPlaygroundCode(e.target.value);
                  setPlaygroundCodeEdited(true);
                  if (playgroundMissingInput) {
                    setPlaygroundMissingInput(null);
                  }
                }}
                onScroll={() => {
                  if (playgroundEditorRef.current && playgroundGutterRef.current) {
                    playgroundGutterRef.current.scrollTop = playgroundEditorRef.current.scrollTop;
                  }
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Tab') {
                    e.preventDefault();
                    const target = e.currentTarget;
                    const start = target.selectionStart;
                    const end = target.selectionEnd;
                    setPlaygroundCode(
                      playgroundCode.substring(0, start) + '    ' + playgroundCode.substring(end)
                    );
                    setPlaygroundCodeEdited(true);
                    setPlaygroundMissingInput(null);
                    requestAnimationFrame(() => {
                      target.selectionStart = start + 4;
                      target.selectionEnd = start + 4;
                    });
                  }
                }}
                spellCheck={false}
                rows={16}
                className="w-full p-4 bg-transparent border-0 focus:outline-none resize-y font-mono text-[13px] text-emerald-300 placeholder-slate-500 leading-relaxed min-h-[320px] max-h-[540px]"
                placeholder="// Write any valid C++17 program here..."
              />
            </div>

            <div className="px-4 py-3 bg-slate-900 border-t border-slate-800 flex items-center justify-between gap-3">
              <span className="text-[11px] font-mono text-slate-400">
                Flags: {languageConfig.compilerOptions}
              </span>
              <button
                type="button"
                disabled={isRunningPlayground}
                onClick={handleRunPlayground}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                {isRunningPlayground ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Play className="w-3.5 h-3.5 fill-white" />
                )}
                <span>{isRunningPlayground ? 'Running...' : 'Run Code'}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-blue-100 dark:border-slate-800 rounded-2xl p-5 shadow-xs space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="cpp-playground-stdin"
                  className="text-xs font-bold text-[#0F294A] dark:text-white block"
                >
                  Custom Input
                </label>
                {playgroundStdin && (
                  <button
                    type="button"
                    onClick={() => {
                      setPlaygroundStdin('');
                      setPlaygroundMissingInput(null);
                    }}
                    className="text-xs text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 cursor-pointer"
                  >
                    Clear
                  </button>
                )}
              </div>
              <textarea
                ref={playgroundInputRef}
                id="cpp-playground-stdin"
                value={playgroundStdin}
                onChange={(e) => {
                  setPlaygroundStdin(e.target.value);
                  if (playgroundMissingInput) {
                    setPlaygroundMissingInput(null);
                  }
                }}
                rows={4}
                placeholder="Enter keyboard input for cin / scanf()..."
                className={`w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border font-mono text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 resize-y ${
                  playgroundMissingInput
                    ? 'border-amber-400 dark:border-amber-600 focus:ring-amber-400/30'
                    : 'border-slate-200 dark:border-slate-800 focus:ring-[#1D4ED8]/30'
                }`}
              />
            </div>

            <div className="space-y-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-[#0F294A] dark:text-sky-400" />
                <h2 className="text-sm font-bold text-[#0F294A] dark:text-white">Your Output</h2>
              </div>

              {isRunningPlayground ? (
                <div className="py-8 text-center text-xs text-slate-500 space-y-2">
                  <Loader2 className="w-5 h-5 animate-spin mx-auto text-[#1D4ED8]" />
                  <div>Compiling and running your C++17 program...</div>
                </div>
              ) : playgroundMissingInput ? (
                <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-bold text-amber-900 dark:text-amber-300">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    <span>Input Required</span>
                  </div>
                  <p className="text-xs text-amber-900/90 dark:text-amber-200 leading-relaxed">
                    {playgroundMissingInput}
                  </p>
                </div>
              ) : !playgroundResult ? (
                <div className="py-7 px-4 text-center rounded-xl bg-slate-50 dark:bg-slate-950/50 border border-dashed border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
                  Click <strong className="text-slate-700 dark:text-slate-200">Run Code</strong> to see your program output.
                </div>
              ) : !playgroundResult.configured || playgroundResult.status === 'Service Unavailable' ? (
                <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>
                    {playgroundResult.error ||
                      'Code execution is currently unavailable. Please try again in a moment.'}
                  </span>
                </div>
              ) : playgroundResult.status === 'Compilation Error' && playgroundDiagnostic ? (
                <div className="space-y-3">
                  <div className="p-3.5 rounded-xl bg-rose-50/90 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 space-y-1">
                    <div className="text-xs font-bold uppercase tracking-wide text-rose-700 dark:text-rose-400">
                      Compilation Error
                    </div>
                    <p className="text-sm font-bold text-rose-950 dark:text-rose-100">
                      {playgroundDiagnostic.summary}
                    </p>
                    <p className="text-xs text-rose-900/90 dark:text-rose-200">
                      Suggestion: {playgroundDiagnostic.suggestion}
                    </p>
                  </div>
                  {playgroundDiagnostic.rawDetails && (
                    <div>
                      <button
                        type="button"
                        onClick={() => setShowPlaygroundTechDetails((prev) => !prev)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-[#0F294A] dark:hover:text-white cursor-pointer"
                      >
                        {showPlaygroundTechDetails ? (
                          <ChevronUp className="w-3.5 h-3.5" />
                        ) : (
                          <ChevronDown className="w-3.5 h-3.5" />
                        )}
                        <span>Technical Details</span>
                      </button>
                      {showPlaygroundTechDetails && (
                        <pre className="mt-2 p-3.5 rounded-xl bg-slate-950 text-rose-300 font-mono text-xs overflow-x-auto whitespace-pre-wrap border border-rose-900/50">
                          {playgroundDiagnostic.rawDetails}
                        </pre>
                      )}
                    </div>
                  )}
                </div>
              ) : playgroundResult.status === 'Runtime Error' ||
                playgroundResult.status === 'Time Limit Exceeded' ? (
                <div className="space-y-2">
                  {playgroundResult.stdout && (
                    <pre className="p-3.5 rounded-xl bg-slate-950 text-slate-100 font-mono text-xs overflow-x-auto whitespace-pre-wrap border border-slate-800">
                      {playgroundResult.stdout}
                    </pre>
                  )}
                  <div className="text-xs font-bold text-rose-700 dark:text-rose-400">
                    {playgroundResult.status === 'Time Limit Exceeded'
                      ? 'Time Limit Exceeded'
                      : 'Runtime Error'}
                  </div>
                  <pre className="p-3.5 rounded-xl bg-slate-950 text-amber-300 font-mono text-xs overflow-x-auto whitespace-pre-wrap border border-amber-900/50">
                    {playgroundResult.stderr || playgroundResult.statusDescription}
                  </pre>
                </div>
              ) : (
                <pre className="p-4 rounded-xl bg-slate-950 text-slate-100 font-mono text-sm overflow-x-auto whitespace-pre-wrap border border-slate-800 min-h-[72px]">
                  {playgroundResult.stdout || '(No output printed)'}
                </pre>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // VIEW 2: TOPIC PRACTICE VIEW (CONCEPT GUIDE + TOPIC QUESTION LIST)
  if (selectedTopicId && selectedGuide) {
    const readyInTopic = topicQuestions.filter((q) => q.status === 'ready');
    const solvedInTopic = readyInTopic.filter((q) => solvedSet.has(q.id)).length;

    return (
      <div className="space-y-6">
        {/* Header Bar */}
        <div className="bg-white dark:bg-slate-900 border border-blue-100 dark:border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={() => setSelectedTopicId(null)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-xs font-bold text-[#0F294A] dark:text-slate-100 transition-colors cursor-pointer whitespace-nowrap"
              >
                <ArrowLeft className="w-3.5 h-3.5 text-[#1D4ED8] dark:text-sky-400" />
                <span>All Topics</span>
              </button>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {selectedGuide.group} · Topic Practice
              </span>
            </div>

            <h1 className="text-xl sm:text-2xl font-extrabold text-[#0F294A] dark:text-white tracking-tight">
              {String(selectedGuide.order).padStart(2, '0')}. {selectedGuide.title}
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
              {selectedGuide.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <div className="px-4 py-2.5 rounded-xl bg-blue-50/70 dark:bg-slate-800/70 border border-blue-100 dark:border-slate-700 text-xs">
              <div className="text-slate-500 dark:text-slate-400">Topic Progress</div>
              <div className="font-mono font-bold text-sm text-[#0F294A] dark:text-white tabular-nums mt-0.5">
                {solvedInTopic} / {readyInTopic.length} Solved
              </div>
            </div>

            <button
              type="button"
              onClick={() => setPlaygroundOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0F294A] hover:bg-[#173B6B] text-white text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
            >
              <Code2 className="w-4 h-4 text-sky-300" />
              <span>C++17 Playground</span>
            </button>
          </div>
        </div>

        {/* Sub-tabs: Questions vs Topic Concept Guide */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label="Topic sections"
            className="inline-flex items-center bg-white dark:bg-slate-900 p-1 rounded-xl border border-blue-100 dark:border-slate-800 text-xs"
          >
            <button
              type="button"
              role="tab"
              aria-selected={topicViewTab === 'questions'}
              onClick={() => setTopicViewTab('questions')}
              className={`px-4 py-2 rounded-lg font-bold transition-colors cursor-pointer whitespace-nowrap ${
                topicViewTab === 'questions'
                  ? 'bg-[#0F294A] text-white'
                  : 'text-slate-600 dark:text-slate-300 hover:text-[#0F294A] dark:hover:text-white'
              }`}
            >
              Classroom Coding Questions ({topicQuestions.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={topicViewTab === 'guide'}
              onClick={() => setTopicViewTab('guide')}
              className={`px-4 py-2 rounded-lg font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                topicViewTab === 'guide'
                  ? 'bg-[#0F294A] text-white'
                  : 'text-slate-600 dark:text-slate-300 hover:text-[#0F294A] dark:hover:text-white'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Concept Guide &amp; Examples</span>
            </button>
          </div>

          {topicViewTab === 'questions' && (
            <button
              type="button"
              onClick={() => setTopicViewTab('guide')}
              className="text-xs font-semibold text-[#1D4ED8] dark:text-sky-400 hover:underline cursor-pointer"
            >
              New to {selectedGuide.title}? Read the Concept Guide →
            </button>
          )}
        </div>

        {topicViewTab === 'guide' ? (
          <CTopicLessonPanel
            guide={selectedGuide}
            onTryExampleInPlayground={handleOpenPlaygroundWithCode}
          />
        ) : (
          <div className="space-y-4">
            {/* Search & Filter Controls */}
            <div className="bg-white dark:bg-slate-900 border border-blue-100 dark:border-slate-800 rounded-2xl p-4 shadow-xs flex flex-wrap items-center justify-between gap-3">
              <div className="relative flex-1 min-w-[220px]">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={topicSearch}
                  onChange={(e) => setTopicSearch(e.target.value)}
                  placeholder="Search questions in this topic..."
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/30"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2 text-xs">
                <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700">
                  {(['All', 'Easy', 'Medium', 'Hard'] as const).map((diff) => (
                    <button
                      key={diff}
                      type="button"
                      onClick={() => setDifficultyFilter(diff)}
                      className={`px-2.5 py-1 rounded-lg font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        difficultyFilter === diff
                          ? 'bg-white dark:bg-slate-900 text-[#0F294A] dark:text-white shadow-2xs'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                      }`}
                    >
                      {diff}
                    </button>
                  ))}
                </div>

                <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700">
                  {(['All', 'Solved', 'Todo'] as const).map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setStatusFilter(st)}
                      className={`px-2.5 py-1 rounded-lg font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        statusFilter === st
                          ? 'bg-white dark:bg-slate-900 text-[#0F294A] dark:text-white shadow-2xs'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Question List */}
            {filteredTopicQuestions.length === 0 ? (
              <div className="bg-white dark:bg-slate-900 border border-dashed border-slate-200 dark:border-slate-700 rounded-2xl p-10 text-center space-y-2">
                <div className="text-sm font-bold text-[#0F294A] dark:text-white">
                  No questions match your filter
                </div>
                <p className="text-xs text-slate-500">
                  Clear the search text or select &ldquo;All&rdquo; difficulty and status filters.
                </p>
              </div>
            ) : (
              <div className="bg-white dark:bg-slate-900 border border-blue-100 dark:border-slate-800 rounded-2xl divide-y divide-slate-100 dark:divide-slate-800 shadow-xs overflow-hidden">
                {filteredTopicQuestions.map((q) => {
                  const isSolved = solvedSet.has(q.id);
                  const isClarification = q.status === 'needs_clarification';
                  const diffClass =
                    q.difficulty === 'Easy'
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : q.difficulty === 'Medium'
                      ? 'text-amber-700 dark:text-amber-400'
                      : 'text-rose-700 dark:text-rose-400';

                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => handleOpenQuestion(q.id, q.topicId)}
                      className="w-full text-left px-5 py-4 hover:bg-blue-50/50 dark:hover:bg-slate-800/40 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer group"
                    >
                      <div className="flex items-start gap-3.5 min-w-0">
                        <div className="mt-0.5 shrink-0">
                          {isSolved ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                          ) : isClarification ? (
                            <FileWarning className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                          ) : (
                            <Circle className="w-4 h-4 text-slate-300 dark:text-slate-600" />
                          )}
                        </div>

                        <div className="space-y-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-mono text-xs font-bold text-slate-400 tabular-nums">
                              #{q.number}
                            </span>
                            <span className="text-sm font-bold text-[#0F294A] dark:text-white group-hover:text-[#1D4ED8] dark:group-hover:text-sky-400 transition-colors">
                              {q.title}
                            </span>
                          </div>
                          <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                            {q.originalStatement}
                          </p>
                          <div className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                            <span>{q.sourceRef}</span>
                            <span aria-hidden="true">·</span>
                            <span className={`font-semibold ${diffClass}`}>{q.difficulty}</span>
                            {isClarification && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="font-semibold text-amber-700 dark:text-amber-400">
                                  Needs Clarification
                                </span>
                              </>
                            )}
                            {isSolved && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                                  Solved
                                </span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 text-xs font-bold text-[#1D4ED8] dark:text-sky-400 shrink-0 pl-7 sm:pl-0 whitespace-nowrap">
                        <span>Open Practice</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  // VIEW 1: TOPIC HUB (9 TOPICS IN 3 GROUPS)
  return (
    <div className="space-y-7">
      {/* Header Banner */}
      <section className="bg-white dark:bg-slate-900 border border-blue-100 dark:border-slate-800 rounded-2xl p-6 sm:p-7 shadow-xs space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-2">
            {onBackToDashboard && (
              <button
                type="button"
                onClick={onBackToDashboard}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-[#0F294A] dark:hover:text-white cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>{backLabel}</span>
              </button>
            )}
            <div className="flex items-center gap-2 text-xs font-semibold text-[#1D4ED8] dark:text-sky-400">
              <span>Classroom Coding Questions</span>
              <span aria-hidden="true">·</span>
              <span>{languageConfig.compilerLabel}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0F294A] dark:text-white tracking-tight">
              Programming Practice
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
              Learn programming concepts step by step with flowcharts, dry runs, an independent C++17 playground, and automated test evaluation across nine structured topics.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <div className="px-4 py-3 rounded-xl bg-blue-50/70 dark:bg-slate-800/70 border border-blue-100 dark:border-slate-700">
              <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                Overall Solved
              </div>
              <div className="font-mono font-extrabold text-lg text-[#0F294A] dark:text-white tabular-nums">
                {stats.solvedReadyCount} / {READY_C_PROBLEMS.length}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setPlaygroundOpen(true)}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0F294A] hover:bg-[#173B6B] text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
            >
              <Code2 className="w-4 h-4 text-sky-300" />
              <span>Open C++17 Playground</span>
            </button>
          </div>
        </div>

        {/* Global Search Across All 98 Questions */}
        <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-3">
          <div className="relative max-w-xl">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={hubSearch}
              onChange={(e) => setHubSearch(e.target.value)}
              placeholder="Search any C question by title, topic, or number (e.g. prime, factorial, switch, recursion)..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/30"
            />
          </div>

          {hubSearch.trim() && (
            <div className="rounded-xl border border-blue-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 divide-y divide-slate-200/70 dark:divide-slate-800 overflow-hidden">
              {hubSearchResults.length === 0 ? (
                <div className="p-4 text-xs text-slate-500">
                  No matching classroom coding questions found for &ldquo;{hubSearch}&rdquo;.
                </div>
              ) : (
                hubSearchResults.map((q) => (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => handleOpenQuestion(q.id, q.topicId)}
                    className="w-full text-left px-4 py-3 hover:bg-white dark:hover:bg-slate-900 flex items-center justify-between gap-3 text-xs cursor-pointer transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="font-bold text-[#0F294A] dark:text-white truncate">
                        #{q.number} · {q.title}
                      </div>
                      <div className="text-[11px] text-slate-500 truncate">
                        {q.topicName} · {q.difficulty}
                        {solvedSet.has(q.id) ? ' · Solved' : ''}
                      </div>
                    </div>
                    <span className="text-[#1D4ED8] dark:text-sky-400 font-bold shrink-0 whitespace-nowrap">
                      Open →
                    </span>
                  </button>
                ))
              )}
            </div>
          )}
        </div>
      </section>

      {/* 3 Curriculum Groups Covering All 9 Topics */}
      <div className="space-y-8">
        {TOPIC_GROUPS.map(({ group, subtitle }) => {
          const guidesInGroup = C_TOPIC_GUIDES.filter((g) => g.group === group);

          return (
            <section key={group} className="space-y-4">
              <div className="space-y-0.5">
                <h2 className="text-lg font-bold text-[#0F294A] dark:text-white tracking-tight">
                  {group}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                  {subtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {guidesInGroup.map((guide) => {
                  const qs = getCQuestionsByTopic(guide.id);
                  const readyQs = qs.filter((q) => q.status === 'ready');
                  const solvedCount = readyQs.filter((q) => solvedSet.has(q.id)).length;
                  const pct =
                    readyQs.length > 0 ? Math.round((solvedCount / readyQs.length) * 100) : 0;

                  return (
                    <div
                      key={guide.id}
                      className="bg-white dark:bg-slate-900 border border-blue-100 dark:border-slate-800 hover:border-[#3B82F6] dark:hover:border-sky-500 rounded-2xl p-6 shadow-xs transition-colors flex flex-col justify-between gap-5"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                          <span className="font-mono font-bold text-[#1D4ED8] dark:text-sky-400 tabular-nums">
                            Topic {String(guide.order).padStart(2, '0')}
                          </span>
                          <span className="font-mono tabular-nums">
                            {qs.length} questions
                          </span>
                        </div>

                        <div className="space-y-1.5">
                          <h3 className="text-lg font-bold text-[#0F294A] dark:text-white">
                            {guide.friendlyName}
                          </h3>
                          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                            {guide.description}
                          </p>
                        </div>
                      </div>

                      <div className="space-y-3.5 pt-3 border-t border-slate-100 dark:border-slate-800">
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-slate-500 dark:text-slate-400">Progress</span>
                            <span className="font-mono font-bold text-[#0F294A] dark:text-white tabular-nums">
                              {solvedCount} / {readyQs.length} Solved
                            </span>
                          </div>
                          <div className="w-full h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                            <div
                              className="h-full rounded-full bg-[#0F294A] dark:bg-sky-400 transition-all duration-300"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleOpenTopic(guide.id, 'questions')}
                            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#0F294A] hover:bg-[#173B6B] text-white text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
                          >
                            <span>Practice Questions</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleOpenTopic(guide.id, 'guide')}
                            className="px-3 py-2.5 rounded-xl bg-blue-50/80 dark:bg-slate-800 hover:bg-blue-100 dark:hover:bg-slate-700 text-[#0F294A] dark:text-sky-300 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
                            title="Read Topic Concept Guide"
                          >
                            Concept Guide
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
