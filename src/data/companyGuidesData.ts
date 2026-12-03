import { CompanyGuide } from '../types';

export interface InterviewPrepModule {
  id: string;
  track: 'HR' | 'Technical' | 'Project' | 'Resume';
  title: string;
  duration: string;
  summary: string;
  checklist: string[];
  sampleQuestions: {
    question: string;
    tip: string;
  }[];
}

export const INTERVIEW_PREP_MODULES: InterviewPrepModule[] = [
  {
    id: 'prep-hr-1',
    track: 'HR',
    title: 'Self-Introduction & Career Narrative',
    duration: '15 mins',
    summary: 'Structure a clear 60-second introduction linking your B.Tech background, core strengths, and target engineering role.',
    checklist: [
      'Open with your academic programme, branch, and current focus.',
      'Highlight 1–2 concrete technical skills or projects you built.',
      'Explain why you are excited about campus engineering internships or placements.',
    ],
    sampleQuestions: [
      {
        question: 'Tell me about yourself.',
        tip: 'Use the Present–Past–Future structure in under 90 seconds without reading your entire resume verbatim.',
      },
      {
        question: 'Why should we hire you for this role?',
        tip: 'Match two verified skills from your coursework or projects directly to the job requirements.',
      },
    ],
  },
  {
    id: 'prep-hr-2',
    track: 'HR',
    title: 'STAR Method for Behavioral Questions',
    duration: '20 mins',
    summary: 'Answer teamwork, conflict, ownership, and leadership questions using Situation, Task, Action, and Result.',
    checklist: [
      'Spend only 20% of your answer on Situation and Task.',
      'Emphasize individual Actions using "I designed / implemented" rather than vague "we".',
      'Close with a concrete Result or lesson learned.',
    ],
    sampleQuestions: [
      {
        question: 'Describe a time you faced a difficult bug or setback in a team project.',
        tip: 'Focus on how you diagnosed the root cause, communicated with teammates, and verified the fix.',
      },
      {
        question: 'Tell me about a time you had to learn a new technology quickly.',
        tip: 'Walk through your learning strategy, documentation/prototyping steps, and final deliverable.',
      },
    ],
  },
  {
    id: 'prep-tech-1',
    track: 'Technical',
    title: 'Data Structures & Algorithms Walkthroughs',
    duration: '25 mins',
    summary: 'Communicate brute-force approaches, optimize time and space complexity, and handle edge cases out loud.',
    checklist: [
      'Clarify input constraints, types, and edge cases before coding.',
      'State brute-force complexity first, then derive the optimal O(n) or O(n log n) approach.',
      'Dry-run your code line by line on a small test input.',
    ],
    sampleQuestions: [
      {
        question: 'When would you choose a Hash Map over a Balanced BST?',
        tip: 'Compare O(1) average lookup vs O(log n) ordered traversal and range query support.',
      },
      {
        question: 'Explain the time and space trade-off between recursion and iteration in DFS.',
        tip: 'Discuss call stack depth limits, stack overflow risks on skewed graphs, and explicit stack usage.',
      },
    ],
  },
  {
    id: 'prep-tech-2',
    track: 'Technical',
    title: 'Core CS Subjects (OS, DBMS & Computer Networks)',
    duration: '25 mins',
    summary: 'Master foundational B.Tech interview questions across indexing, ACID properties, scheduling, memory, and HTTP.',
    checklist: [
      'Understand processes vs threads, deadlocks, and virtual memory paging.',
      'Be ready to write SQL joins, explain normalization, and discuss B+ tree indexes.',
      'Trace what happens end-to-end when you enter a URL in a browser.',
    ],
    sampleQuestions: [
      {
        question: 'What is the difference between a process and a thread?',
        tip: 'Highlight isolated address space vs shared heap, context switch overhead, and synchronization.',
      },
      {
        question: 'Explain ACID properties in relational databases with an example.',
        tip: 'Use a bank transfer scenario to illustrate Atomicity, Consistency, Isolation, and Durability.',
      },
    ],
  },
  {
    id: 'prep-project-1',
    track: 'Project',
    title: 'Project Architecture & Engineering Trade-offs',
    duration: '20 mins',
    summary: 'Explain your academic and personal projects with clarity on architecture, database design, and bottlenecks.',
    checklist: [
      'Draw or verbalize the end-to-end flow: client, API layer, database, and external services.',
      'Prepare one design trade-off you made (e.g., SQL vs NoSQL, client vs server validation).',
      'Identify one thing you would improve if user traffic grew 10x.',
    ],
    sampleQuestions: [
      {
        question: 'Walk me through the architecture of your most challenging project.',
        tip: 'Start with the problem statement, then explain data flow, API boundaries, and error handling.',
      },
      {
        question: 'What was the toughest technical bottleneck you solved in this project?',
        tip: 'Explain how you measured or reproduced the issue and why your chosen fix worked.',
      },
    ],
  },
  {
    id: 'prep-resume-1',
    track: 'Resume',
    title: 'Defending Resume Points & Skills Honestly',
    duration: '15 mins',
    summary: 'Prepare deep follow-ups for every programming language, framework, and achievement listed on your resume.',
    checklist: [
      'Review every listed skill—be ready to explain fundamentals, not just syntax.',
      'Connect each project bullet point to measurable outcomes or real functionality.',
      'Keep explanations concise and honest if you are still learning an advanced topic.',
    ],
    sampleQuestions: [
      {
        question: 'You listed React and Node.js—how did you handle authentication and error states?',
        tip: 'Walk through token validation, HTTP status handling, and form feedback clearly.',
      },
      {
        question: 'Which topic on your resume are you currently strengthening?',
        tip: 'Frame your ongoing learning plan positively with specific practice steps.',
      },
    ],
  },
];

export const COMPANY_GUIDES: CompanyGuide[] = [
  {
    id: 'comp-amazon',
    name: 'Amazon',
    roleFocus: 'SDE Intern / SDE-1',
    difficulty: 'Competitive',
    overview:
      'Amazon campus hiring emphasizes clean data structures & algorithms coding plus strong alignment with Amazon Leadership Principles (Ownership, Customer Obsession, Dive Deep).',
    hiringProcess: [
      'Online Assessment: 2 DSA coding problems + Work Style & Leadership behavioral simulation',
      'Technical Interview 1: Data structures, trees/graphs, sliding window, and complexity analysis',
      'Technical + Bar Raiser Interview: DSA problem solving + STAR behavioral scenarios',
    ],
    keyTopics: {
      aptitude: ['Debugging & Logical Reasoning', 'Work Simulation Scenarios'],
      coding: ['Arrays & Hashing', 'Trees & BFS/DFS', 'Sliding Window', 'Dynamic Programming'],
      interview: ['STAR Behavioral Stories', 'Time/Space Optimization', 'Clean Modular Code'],
    },
    tips: [
      'Always clarify edge cases and constraints before writing code.',
      'Prepare 4–5 concrete STAR stories covering Ownership, Bias for Action, and Learning from Failure.',
    ],
  },
  {
    id: 'comp-google',
    name: 'Google',
    roleFocus: 'Software Engineering Intern / STEP / SWE',
    difficulty: 'Highly Selective',
    overview:
      'Google interviews test algorithmic problem solving under ambiguity, clean code quality without IDE autocomplete, and General Cognitive Ability.',
    hiringProcess: [
      'Online Coding Challenge: 2 medium-to-hard algorithmic problems',
      'Technical Round 1: Graph/Tree/DP problem solving with follow-up scaling constraints',
      'Technical Round 2: Algorithm design, edge-case testing, and "Googleyness" collaboration discussion',
    ],
    keyTopics: {
      aptitude: ['Combinatorics', 'Probability & Algorithmic Estimation'],
      coding: ['Graphs & Shortest Paths', 'Dynamic Programming', 'Binary Search on Answer', 'Tries'],
      interview: ['Thinking Out Loud', 'Handling Ambiguous Prompts', 'Dry-Running Edge Cases'],
    },
    tips: [
      'Narrate your thought process continuously so the interviewer understands how you evaluate trade-offs.',
      'Write helper functions and clean variable names directly during live coding.',
    ],
  },
  {
    id: 'comp-microsoft',
    name: 'Microsoft',
    roleFocus: 'SWE Intern / Software Engineer',
    difficulty: 'Competitive',
    overview:
      'Microsoft evaluates solid CS fundamentals, object-oriented design, practical debugging skills, and collaborative engineering mindset.',
    hiringProcess: [
      'Online Coding Assessment: 2–3 DSA problems (strings, arrays, linked lists, trees)',
      'Technical Interview 1: Live coding + CS fundamentals (OS/DBMS)',
      'Technical Interview 2: Project deep-dive + OOP / Low-Level Design + HR fit',
    ],
    keyTopics: {
      aptitude: ['Logical Puzzles', 'Code Output Tracing'],
      coding: ['Strings & Two Pointers', 'Linked Lists', 'Binary Trees', 'Recursion & Backtracking'],
      interview: ['OOP Design Principles', 'Project Architecture', 'Growth Mindset Stories'],
    },
    tips: [
      'Be ready to refactor your first working solution for readability and edge-case safety.',
      'Understand your academic projects deeply, including database schemas and API choices.',
    ],
  },
  {
    id: 'comp-tcs',
    name: 'TCS (Ninja / Digital / Prime)',
    roleFocus: 'System Engineer / Prime Developer',
    difficulty: 'Moderate',
    overview:
      'TCS NQT campus drives evaluate quantitative speed, logical reasoning, verbal ability, and hands-on programming fundamentals across C/C++/Java/Python.',
    hiringProcess: [
      'TCS NQT Foundation: Numerical Ability, Verbal Ability, Reasoning Ability',
      'TCS NQT Advanced: Advanced Quant/Reasoning + 2 Coding Problems',
      'Technical + Managerial + HR Interview: Core CS basics, project explanation, and communication',
    ],
    keyTopics: {
      aptitude: ['Percentages & Ratios', 'Time, Speed & Distance', 'Permutations & Probability', 'Syllogisms'],
      coding: ['Array Manipulation', 'String Parsing', 'Number Theory & Loops', 'Sorting & Searching'],
      interview: ['OOP Concepts', 'SQL Queries & Joins', 'Project Walkthrough & HR Readiness'],
    },
    tips: [
      'Time management in the Foundation aptitude section directly unlocks higher Digital/Prime shortlists.',
      'Practice writing bug-free input/output parsing for array and string problems.',
    ],
  },
  {
    id: 'comp-intel',
    name: 'Intel',
    roleFocus: 'Firmware / Systems / Software Intern',
    difficulty: 'Competitive',
    overview:
      'Intel campus interviews look for strong C/C++ memory understanding, bit manipulation, operating systems concepts, and structured problem solving.',
    hiringProcess: [
      'Online Technical Assessment: Aptitude, C/C++ pointers, OS/Computer Architecture MCQs + Coding',
      'Technical Interview 1: C/C++, bit manipulation, arrays, and operating systems',
      'Managerial & HR Round: Project discussion, debugging approach, and team collaboration',
    ],
    keyTopics: {
      aptitude: ['Number Systems & Binary Logic', 'Quantitative Speed Drills'],
      coding: ['Bit Manipulation', 'Pointers & Memory Layout', 'Linked Lists', 'Sorting Algorithms'],
      interview: ['Processes vs Threads', 'Deadlocks & Mutexes', 'Embedded / Systems Projects'],
    },
    tips: [
      'Review bitwise operators, stack vs heap allocation, and volatile/const semantics.',
      'Walk through how you debugged low-level or performance bugs in past coursework.',
    ],
  },
  {
    id: 'comp-deloitte',
    name: 'Deloitte',
    roleFocus: 'Analyst / Technology Consultant',
    difficulty: 'Moderate',
    overview:
      'Deloitte campus hiring balances quantitative/verbal aptitude, SQL/programming basics, and strong structured communication during case and HR interviews.',
    hiringProcess: [
      'Online Aptitude & Technical Test: Quant, Logical Reasoning, Verbal, and Basic Coding/SQL',
      'Case / Group Discussion or JAM Round: Structured communication and analytical thinking',
      'Technical + HR Interview: Project walkthrough, SDLC/DBMS fundamentals, and situational fit',
    ],
    keyTopics: {
      aptitude: ['Data Interpretation', 'Profit & Loss', 'Verbal Comprehension', 'Logical Puzzles'],
      coding: ['Basic Arrays & Strings', 'SQL Queries (GROUP BY, JOIN)', 'Sorting Basics'],
      interview: ['Structured Communication', 'Business Impact Framing', 'Teamwork Scenarios'],
    },
    tips: [
      'Structure your answers cleanly in bullet points when explaining technical concepts to non-technical stakeholders.',
      'Practice data interpretation charts alongside core SQL query writing.',
    ],
  },
];
