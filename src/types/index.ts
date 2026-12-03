export type AppRoute =
  | '/'
  | '/aptitude'
  | '/coding'
  | '/interview-prep'
  | '/ai-interviewer'
  | '/companies'
  | '/dashboard'
  | '/profile'
  | '/settings';

export type DashboardSection =
  | 'overall'
  | 'aptitude'
  | 'coding'
  | 'interview-prep'
  | 'interview-history'
  | 'companies'
  | 'achievements'
  | 'portfolio';

export type NavigationTab =
  | 'home'
  | 'aptitude'
  | 'coding'
  | 'interview-prep'
  | 'ai-interviewer'
  | 'companies'
  | 'dashboard'
  | 'profile'
  | 'settings';

export type AuthScreen = 'welcome' | 'login' | 'register' | 'authenticated';

export interface AccountVerificationState {
  emailVerified: boolean;
  phoneVerified: boolean;
  otpPhaseEnabled: boolean;
}

export interface RegisteredUser {
  id?: string;
  name: string;
  email: string;
  phone: string;
  password?: string;
  enrollmentNumber?: string;
  programme?: string;
  branch?: string;
  graduationYear?: number;
  acceptedTerms?: boolean;
  verification?: AccountVerificationState;
  asuId: string;
  college: string;
  degree: string;
  semester: string;
  gpa: number;
  targetRole: string;
  targetCompany: string;
  skills: string[];
  targetCompanies: string[];
  placementCycle: string;
  avatarUrl?: string;
}

export type StudentProfile = RegisteredUser;

export interface StudentAchievement {
  id: string;
  title: string;
  description: string;
  category: 'Aptitude' | 'Coding' | 'Interview' | 'Profile';
  earnedAt: string;
}

export type InterviewTrack = 'HR' | 'Technical' | 'Project' | 'Resume';

export type InterviewQuestionDifficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export interface InterviewStudySubSection {
  heading: string;
  explanation: string;
  keyPoints?: string[];
  example?: {
    label: string;
    content: string;
  };
}

export interface InterviewStudySection {
  title: string;
  summary: string;
  subsections: InterviewStudySubSection[];
}

export interface InterviewQuestionItem {
  id: string;
  level: InterviewQuestionDifficulty;
  question: string;
  promptHint: string;
  sampleAnswer: string;
  whyItWorks: string;
}

export interface InterviewQuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface InterviewTopic {
  id: string;
  track: InterviewTrack;
  order: number;
  title: string;
  estimatedTime: string;
  shortDescription: string;
  overview: {
    meaning: string;
    whyAsked: string;
    whatToLearn: string[];
  };
  studySections: InterviewStudySection[];
  importantQuestions: InterviewQuestionItem[];
  quizQuestions: InterviewQuizQuestion[];
}

export interface InterviewTopicActivityRecord {
  topicId: string;
  opened: boolean;
  openedAt?: string;
  reviewed: boolean;
  reviewedAt?: string;
  savedAnswers: Record<string, string>;
  practicedQuestionIds: string[];
  quizCompleted: boolean;
  bestQuizScore: number | null;
  lastQuizScore: number | null;
  quizTotal: number;
  quizAttempts: number;
  lastQuizAt?: string;
}

export interface StudentProgressData {
  aptitudeAttempts: TestAttemptRecord[];
  solvedProblemIds: string[];
  interviewReports: CompletedInterviewReport[];
  interviewPrepCompletedIds: string[];
  interviewTopicProgress?: Record<string, InterviewTopicActivityRecord>;
}

export interface CompanyGuide {
  id: string;
  name: string;
  roleFocus: string;
  difficulty: 'Moderate' | 'Competitive' | 'Highly Selective';
  overview: string;
  hiringProcess: string[];
  keyTopics: {
    aptitude: string[];
    coding: string[];
    interview: string[];
  };
  tips: string[];
}

export interface PillarScore {
  name: string;
  key: 'aptitude' | 'coding' | 'communication' | 'technical';
  score: number;
  benchmark: number;
  testsCompleted: number;
  status: 'Strong' | 'On Track' | 'Needs Focus';
  trend: string;
  topWeakness: string;
}

export interface ActivityDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface PracticeQuestion {
  id: string;
  category: 'Aptitude' | 'Coding' | 'Communication' | 'Technical';
  subTopic: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  question: string;
  codeSnippet?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  companyTags: string[];
}

export interface MockInterviewQuestion {
  id: string;
  role: string;
  type: 'Technical' | 'Behavioral (STAR)' | 'System Design' | 'Campus Specific';
  prompt: string;
  context: string;
  keyEvaluationPoints: string[];
  sampleModelAnswer: string;
}

export interface InterviewEvaluation {
  clarityScore: number;
  pacingWpm: number;
  fillerWordCount: number;
  technicalDepthScore: number;
  starStructureScore: number;
  confidenceScore: number;
  strengths: string[];
  weaknesses: string[];
  suggestedAnswer: string;
}

export interface InterviewQuestionResponse {
  questionId: string;
  questionPrompt: string;
  questionType: string;
  transcript: string;
  evaluation: InterviewEvaluation;
}

export interface CompletedInterviewReport {
  id: string;
  date: string;
  completedAt: string;
  overallScore: number;
  verdict: string;
  durationMinutes: number;
  totalQuestions: number;
  answeredCount: number;
  averagePacingWpm: number;
  totalFillerWords: number;
  starAverageScore: number;
  clarityAverageScore: number;
  technicalAverageScore: number;
  confidenceScore: number;
  responses: InterviewQuestionResponse[];
  masterFeedback: {
    strengths: string[];
    improvements: string[];
  };
}

export type SupportedProgrammingLanguage = 'cpp';

export type CTopicId =
  | '01_if_else'
  | '02_nested_if'
  | '03_switch_case'
  | '04_for_loop'
  | '05_while_loop'
  | '06_do_while_loop'
  | '07_nested_loops'
  | '08_functions'
  | '09_recursion';

export type CTopicGroup = 'Decision Making' | 'Loops' | 'Functions and Recursion';

export type CQuestionDifficulty = 'Easy' | 'Medium' | 'Hard';

export type CQuestionStatus = 'ready' | 'needs_clarification';

export type CRequiredConstruct =
  | 'if_else'
  | 'nested_if'
  | 'switch'
  | 'for'
  | 'while'
  | 'do_while'
  | 'nested_loops'
  | 'function'
  | 'recursion';

export interface FlowchartNode {
  id: string;
  label: string;
  detail: string;
  shape: 'start' | 'process' | 'decision' | 'end';
}

export interface CTopicExample {
  title: string;
  code: string;
  sampleInput?: string;
  sampleOutput: string;
  explanation: string;
}

export interface CTopicGuide {
  id: CTopicId;
  order: number;
  title: string;
  friendlyName: string;
  group: CTopicGroup;
  description: string;
  conceptExplanation: string;
  whenUsed: string[];
  syntax: string;
  examples: CTopicExample[];
  howItWorks: string[];
  commonMistakes: string[];
}

export interface CJudgeCase {
  label: string;
  stdin: string;
  expectedStdout: string;
  isHidden?: boolean;
  matchType?: 'text_keywords' | 'number_exact' | 'float_approx' | 'number_sequence' | 'pattern_lines';
  requiredKeywords?: string[];
  forbiddenKeywords?: string[];
  expectedNumbers?: number[];
  floatTolerance?: number;
  failureHint?: string;
}

export interface CQuestionRecord {
  id: string;
  number: number;
  topicId: CTopicId;
  topicName: string;
  sourceRef: string;
  title: string;
  originalStatement: string;
  difficulty: CQuestionDifficulty;
  status: CQuestionStatus;
  clarificationNote?: string;
  problemExplanation: string;
  inputFormat: string;
  outputFormat: string;
  algorithm: string[];
  flowchart: FlowchartNode[];
  sampleInput: string;
  sampleOutput: string;
  dryRun: string[];
  c17Solution: string;
  solutionExplanation: string;
  requiredConstruct?: CRequiredConstruct;
  judgeCases: CJudgeCase[];
}

export interface CodeExecutionResult {
  success: boolean;
  configured: boolean;
  language: SupportedProgrammingLanguage;
  status:
    | 'Accepted'
    | 'Compilation Error'
    | 'Runtime Error'
    | 'Time Limit Exceeded'
    | 'Service Unavailable';
  statusDescription: string;
  stdout: string;
  stderr: string;
  compileOutput: string;
  timeSeconds: string | null;
  memoryKb: number | null;
  error?: string;
}

export interface CodeJudgeCaseResult {
  caseNumber: number;
  label: string;
  isHidden: boolean;
  input?: string;
  expectedOutput?: string;
  actualOutput?: string;
  passed: boolean;
  statusDescription: string;
  hint?: string;
  compileOutput?: string;
  stderr?: string;
  timeSeconds?: string | null;
  memoryKb?: number | null;
}

export interface CodeSubmissionResult {
  success: boolean;
  configured: boolean;
  language: SupportedProgrammingLanguage;
  compilationStatus: 'Compiled' | 'Compilation Error' | 'Not Compiled';
  verdict:
    | 'Passed'
    | 'Partial'
    | 'Wrong Answer'
    | 'Compilation Error'
    | 'Runtime Error'
    | 'Time Limit Exceeded'
    | 'Needs Clarification'
    | 'Service Unavailable';
  passedCount: number;
  totalCount: number;
  scorePercent: number;
  scoreLabel: string;
  markedSolved: boolean;
  feedbackSummary: string;
  suggestions: string[];
  progress?: StudentProgressData;
  caseResults: CodeJudgeCaseResult[];
  compileOutput?: string;
  stderr?: string;
  error?: string;
}

export interface CodingProblem {
  id: string;
  number: number;
  title: string;
  difficulty: 'Easy' | 'Med.' | 'Hard';
  acceptance: string;
  category: 'Algorithms' | 'Database' | 'Concurrency' | 'JavaScript' | 'Shell';
  tags: string[];
  companies: string[];
  status: 'solved' | 'attempted' | 'todo';
  isDaily?: boolean;
  frequency: number;
  solutionVerified?: boolean;
  description: string;
  examples: {
    input: string;
    output: string;
    explanation?: string;
  }[];
  constraints: string[];
  starterCode: {
    javascript?: string;
    python?: string;
    cpp: string;
    java?: string;
  };
  testCases: {
    input: string;
    expected: string;
  }[];
}

export interface PeerCodingProblem {
  id: string;
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  acceptanceRate: string;
  description: string;
  examples: {
    input: string;
    output: string;
    explanation?: string;
  }[];
  starterCode: Record<string, string>;
  testCases: {
    input: string;
    expected: string;
  }[];
}

export interface StudyPathModule {
  id: string;
  title: string;
  duration: string;
  description: string;
  topics: string[];
  completed: boolean;
  industryAlignment: string;
  resourceCount: number;
}

export interface StudyTrack {
  id: string;
  title: string;
  category: string;
  description: string;
  recommendedFor: string;
  totalWeeks: number;
  completedPercent: number;
  partnerCompanies: string[];
  modules: StudyPathModule[];
}

export interface PlanItem {
  id: string;
  day: number;
  title: string;
  pillar: 'Aptitude' | 'Coding' | 'Communication' | 'Technical';
  estimatedMinutes: number;
  completed: boolean;
  priority: 'High' | 'Medium' | 'Routine';
  actionType: 'test' | 'code' | 'interview' | 'read';
}

export type SetDifficultyLevel = 'Easy' | 'Moderate' | 'Hard' | 'Mixed';

export interface AptitudeQuestion {
  id: string;
  topic: string;
  subtopic: string;
  difficulty: 'Easy' | 'Moderate' | 'Hard';
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  formulaOrConcept?: string;
  companyTag?: string;
}

export interface AptitudeSet {
  id: string;
  setNumber: number;
  title: string;
  difficulty: SetDifficultyLevel;
  questionCount: number;
  timeMinutes: number;
  category: string;
  description: string;
  companyTags: string[];
  bestScore?: number;
  attemptsCount: number;
  questions: AptitudeQuestion[];
}

export interface TestAttemptRecord {
  id: string;
  setId: string;
  setTitle: string;
  difficulty: SetDifficultyLevel;
  date: string;
  timestamp: number;
  totalQuestions: number;
  correctCount: number;
  scorePercent: number;
  timeSpentSeconds: number;
  avgTimePerQuestionSeconds: number;
  accuracyPercent: number;
  topicBreakdown: {
    topic: string;
    correct: number;
    total: number;
  }[];
  userAnswers: Record<number, number>;
}
