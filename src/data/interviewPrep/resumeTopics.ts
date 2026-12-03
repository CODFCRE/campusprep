import { InterviewTopic } from '../../types';

export const RESUME_INTERVIEW_TOPICS: InterviewTopic[] = [
  {
    id: 'resume-introduction',
    track: 'Resume',
    order: 1,
    title: 'Resume Introduction',
    estimatedTime: '12 mins',
    shortDescription:
      'Walk interviewers smoothly through your 1-page resume narrative without reading bullet points word-for-word.',
    overview: {
      meaning:
        'Connecting the sections on your resume—education, technical skills, projects, and activities—into one cohesive story.',
      whyAsked:
        'Interviewers often glance at a resume for 30 seconds and ask "Walk me through your resume" to see what YOU prioritize.',
      whatToLearn: [
        'Follow a logical top-to-bottom narrative tailored to the target job.',
        'Spend 70% of the walkthrough on projects, internships, and core technical readiness.',
        'Keep every claim on your resume accurate and ready for deep probing.',
      ],
    },
    studySections: [
      {
        title: 'The 90-Second Resume Walkthrough',
        summary: 'Narrate themes and impact rather than reading dates and college street addresses.',
        subsections: [
          {
            heading: 'Education → Core Stack → Proof (Projects/Internships) → Closing',
            explanation:
              'Give your academic snapshot in 1 sentence, summarize the engineering stack you focus on, highlight 1–2 strongest projects with outcomes, and tie back to why this role fits.',
            example: {
              label: 'Walkthrough Snippet',
              content:
                '"Alongside my B.Tech CSE coursework in OS, DBMS, and Algorithms, I focused on backend engineering in C++ and Node.js. On my resume, that shows up primarily in two areas: my Campus Prep portal project where I built the SQL schema and API layer, and my summer web development mini-internship."',
            },
          },
        ],
      },
    ],
    importantQuestions: [
      {
        id: 'res-intro-q1',
        level: 'Beginner',
        question: 'Walk me through your resume.',
        promptHint: 'Connect education, top technical focus, 1–2 key projects/experiences, and goal.',
        sampleAnswer:
          'I am currently pursuing my B.Tech in Computer Science, maintaining strong coursework in Data Structures, DBMS, and Operating Systems. Technically, I focus on C++ problem solving and full-stack TypeScript/SQL development. The centerpiece of my resume is my placement preparation web application, where I built authentication, progress tracking, and sandboxed code judging. Alongside projects, I actively practice algorithmic coding and led a small coding club study group this semester.',
        whyItWorks:
          'Synthesizes the entire resume into themes without reciting bullet dates verbatim.',
      },
      {
        id: 'res-intro-q2',
        level: 'Intermediate',
        question: 'Which section on your resume best represents your readiness for an engineering role?',
        promptHint: 'Point to hands-on projects or internships and explain what skills they prove.',
        sampleAnswer:
          'My Projects section best reflects my readiness because it shows end-to-end execution beyond classroom theory—handling database normalization, server-side input validation, authentication tokens, and debugging real integration issues.',
        whyItWorks:
          'Directs the panel’s attention straight to tangible engineering proof.',
      },
      {
        id: 'res-intro-q3',
        level: 'Intermediate',
        question: 'Why did you keep your resume to one page / organize the sections in this order?',
        promptHint: 'Explain prioritizing technical impact (skills, projects, internships) near the top.',
        sampleAnswer:
          'As a graduating student, keeping a crisp one-page resume forces clarity—putting education, verified technical skills, and key projects at the top so reviewers immediately see engineering fit without wading through filler.',
        whyItWorks:
          'Shows intentional communication and respect for reviewer time.',
      },
      {
        id: 'res-intro-q4',
        level: 'Advanced',
        question: 'Is there anything important about your engineering preparation that did not fit on your resume?',
        promptHint: 'Share a genuine habit—like systematic debugging logs, peer code reviews, or consistent daily study.',
        sampleAnswer:
          'One thing hard to capture in bullet points is my habit of writing short post-mortems whenever I fail a tough test case or project bug—recording why my initial assumption failed and how to spot it next time. That habit has steadily improved my accuracy under interview pressure.',
        whyItWorks:
          'Adds human depth and authentic engineering discipline beyond bullet text.',
      },
    ],
    quizQuestions: [
      {
        id: 'res-intro-quiz-1',
        question: 'When asked to "Walk me through your resume," you should:',
        options: [
          'Read every word and date from top to bottom slowly',
          'Synthesize education, core skills, and key projects into a focused 90-second story',
          'Skip projects completely and read hobbies',
          'Say "You already have it in front of you"',
        ],
        correctIndex: 1,
        explanation: 'A thematic walkthrough highlights impact and steers the interview cleanly.',
      },
      {
        id: 'res-intro-quiz-2',
        question: 'Which sections deserve the most speaking time for a B.Tech fresher?',
        options: [
          '10th-grade extracurricular certificates',
          'Projects, internships, and core technical skills',
          'Permanent home address',
          'Hobbies and favorite movies',
        ],
        correctIndex: 1,
        explanation: 'Projects and practical experience give the strongest evidence of job readiness.',
      },
      {
        id: 'res-intro-quiz-3',
        question: 'What is the golden rule regarding every single keyword on your resume?',
        options: [
          'Include 25 buzzwords to beat keyword filters even if you never used them',
          'Be ready to explain and demonstrate fundamentals for anything you listed',
          'Put skills in white text so no one reads them',
          'List friends’ projects as your own',
        ],
        correctIndex: 1,
        explanation: 'Anything on your resume is fair game for deep technical questioning.',
      },
      {
        id: 'res-intro-quiz-4',
        question: 'How long is ideal for a fresh graduate’s campus placement resume?',
        options: ['1 page', '4 pages', '7 pages', 'Half a sticky note'],
        correctIndex: 0,
        explanation: 'A concise 1-page resume presents key qualifications cleanly for recruiters.',
      },
    ],
  },
  {
    id: 'questions-about-technical-skills',
    track: 'Resume',
    order: 2,
    title: 'Questions About Technical Skills',
    estimatedTime: '15 mins',
    shortDescription:
      'Defend every language, library, database, and tool on your Skills section with practical depth.',
    overview: {
      meaning:
        'Rapid-fire and deep-dive technical questions triggered directly by the Languages, Frameworks, and Tools listed on your resume.',
      whyAsked:
        'Recruiters audit skill lists carefully to separate true working knowledge from superficial keyword stuffing.',
      whatToLearn: [
        'Group skills accurately (e.g., Core: C++, SQL; Familiar/Working: React, Git).',
        'Know internals and "why" behind each listed tool, not just basic syntax.',
        'Remove outdated or one-day-tutorial buzzwords before submitting your resume.',
      ],
    },
    studySections: [
      {
        title: 'The Resume Audit Test',
        summary: 'Prepare three things for every item in your Skills block.',
        subsections: [
          {
            heading: 'Definition + Use Case + Gotcha',
            explanation:
              'For every skill listed—say C++, React, PostgreSQL, or Git—be ready to answer: (1) what core problem it solves, (2) where you actually used it, and (3) one common pitfall or edge case.',
            example: {
              label: 'Skill Audit Example (Git)',
              content:
                'Don’t list Git if you only know `git add . && git push`. Know `git rebase` vs `merge`, resolving merge conflicts, and why we avoid committing `.env` secrets.',
            },
          },
        ],
      },
    ],
    importantQuestions: [
      {
        id: 'tech-skills-q1',
        level: 'Beginner',
        question: 'Out of all the languages on your resume, which one are you strongest in and why?',
        promptHint: 'Pick one primary language cleanly and explain what concepts you know deeply in it.',
        sampleAnswer:
          'I am strongest in C++ because I use it daily for data structures, memory awareness, and algorithmic problem solving. I am very comfortable with pointers/references, STL containers like `vector` and `unordered_map`, time complexity guarantees, and modular function design.',
        whyItWorks:
          'Clear self-ranking invites coding problems in your strongest language.',
      },
      {
        id: 'tech-skills-q2',
        level: 'Intermediate',
        question: 'You listed SQL and PostgreSQL—can you explain how you used them beyond basic SELECT queries?',
        promptHint: 'Mention joins, constraints, indexes, transactions, or aggregations you actually wrote.',
        sampleAnswer:
          'In my project, I designed multi-table schemas linked with foreign keys, enforced case-normalized unique constraints to prevent duplicate registrations, added composite indexes on student timestamp lookups, and wrote parameterized queries with `JOIN` and `ON CONFLICT` upserts.',
        whyItWorks:
          'Connects a resume keyword directly to production-grade database patterns.',
      },
      {
        id: 'tech-skills-q3',
        level: 'Intermediate',
        question: 'You listed React—what problems did you solve with hooks or state management in your app?',
        promptHint: 'Explain `useState`, `useEffect` cleanup, derived `useMemo`, or avoiding stale closures.',
        sampleAnswer:
          'I used `useEffect` with proper cleanup listeners for browser `popstate` history synchronization and modal Escape handlers, kept derived metrics computed cleanly via `useMemo` instead of duplicating state, and avoided firing duplicate API saves by disabling buttons during in-flight requests.',
        whyItWorks:
          'Shows real React fluency rather than superficial JSX copying.',
      },
      {
        id: 'tech-skills-q4',
        level: 'Advanced',
        question: 'Why did you list a skill you have not used in a major project yet?',
        promptHint: 'Explain how you categorized coursework/familiar tools vs. core tools honestly.',
        sampleAnswer:
          'I keep my Skills list clearly separated—listing C++, TypeScript, and SQL under Proficient because I have built projects and solved dozens of problems with them, while putting tools like Docker under Familiar because I have used basic container setups in labs but not complex orchestration yet.',
        whyItWorks:
          'Transparency prevents credibility traps during deep interviews.',
      },
    ],
    quizQuestions: [
      {
        id: 'tech-skills-quiz-1',
        question: 'What is the safest way to organize a long Technical Skills section on a resume?',
        options: [
          'Put 30 random tools in one unstructured list',
          'Group cleanly by category or proficiency (Proficient vs. Familiar) and keep only what you can defend',
          'Bold tools you have never installed',
          'List Microsoft Word as a programming language',
        ],
        correctIndex: 1,
        explanation:
          'Categorized, honest proficiency levels set accurate expectations for technical rounds.',
      },
      {
        id: 'tech-skills-quiz-2',
        question: 'If an interviewer quizzes you on a tool listed on your resume, they expect:',
        options: [
          'Only that you know how to spell it',
          'Core fundamentals, how you used it, and common trade-offs or pitfalls',
          'Exact release year of v1.0',
          'Marketing slogans from its website',
        ],
        correctIndex: 1,
        explanation: 'Practical concepts and actual usage experience matter far more than trivia.',
      },
      {
        id: 'tech-skills-quiz-3',
        question: 'Which statement best defends listing Git on your resume?',
        options: [
          '"I uploaded a zip file to GitHub once"',
          '"I manage feature branches, resolve merge conflicts, inspect diffs, and exclude secrets with .gitignore"',
          '"I know Git stands for Global Internet Tool"',
          '"Only my teammate ran Git commands"',
        ],
        correctIndex: 1,
        explanation: 'Branching, conflict resolution, and clean commits demonstrate real workflow knowledge.',
      },
      {
        id: 'tech-skills-quiz-4',
        question: 'Before submitting your resume for an interview, you should remove:',
        options: [
          'Your strongest programming language',
          'Frameworks you only watched a 10-minute video on and cannot explain',
          'Your college degree details',
          'Your project GitHub links',
        ],
        correctIndex: 1,
        explanation: 'Every weak keyword creates an avoidable risk of failing a technical follow-up.',
      },
    ],
  },
  {
    id: 'project-based-resume-questions',
    track: 'Resume',
    order: 3,
    title: 'Project-Based Resume Questions',
    estimatedTime: '18 mins',
    shortDescription:
      'Turn bullet points on your resume into crisp technical explanations covering metrics, trade-offs, and code specifics.',
    overview: {
      meaning:
        'Questions triggered by specific bullet lines in your Resume Projects section—especially numbers, verbs, and architectural claims.',
      whyAsked:
        'Interviewers test whether claims like "Improved latency" or "Built secure auth" reflect genuine work or inflated resume copy.',
      whatToLearn: [
        'Write XYZ bullets (Accomplished X, measured by Y, by doing Z) only using truthful data.',
        'Be ready to explain every single noun and metric on each bullet point.',
        'Connect UI features down to API endpoints and DB tables.',
      ],
    },
    studySections: [
      {
        title: 'Defending Resume Bullet Claims',
        summary: 'Every verb and number on your resume is an invitation to go deeper.',
        subsections: [
          {
            heading: 'Truthful Action + Context + Result',
            explanation:
              'Never invent fake user counts like "10,000 active users" for a college lab app. Use honest engineering metrics: number of test cases passed, latency measured locally, tables normalized, or response validation coverage.',
            example: {
              label: 'Honest Resume Bullet',
              content:
                '"Built a C++17 code evaluation backend with 12-second sandbox timeouts and server-side hidden test verification across 30+ structured programming problems."',
            },
          },
        ],
      },
    ],
    importantQuestions: [
      {
        id: 'proj-res-q1',
        level: 'Beginner',
        question: 'Your resume says you "built authentication and progress tracking." How did you implement authentication securely?',
        promptHint: 'Explain password hashing (scrypt/bcrypt), signed tokens, and protected backend checks.',
        sampleAnswer:
          'Passwords are never stored in plain text—we hash them with a random per-user salt using `scrypt` and verify with `crypto.timingSafeEqual`. After login, the server issues an HMAC-SHA256 signed session token sent via `Authorization: Bearer` headers, and every progress endpoint derives `studentId` from that verified token rather than trusting a user ID from the request body.',
        whyItWorks:
          'Every technical detail directly backs up the resume claim with real security knowledge.',
      },
      {
        id: 'proj-res-q2',
        level: 'Intermediate',
        question: 'Your bullet mentions "improving query/load performance." How did you measure before and after?',
        promptHint: 'Be honest about exact measurement methods (DevTools Network timing, SQL EXPLAIN, or bundle splitting).',
        sampleAnswer:
          'When fetching dashboard attempts grew slow in testing, I checked the query plan and network response time in Chrome DevTools. Adding a composite index on `(student_id, attempt_timestamp DESC)` and returning only required summary fields dropped response times cleanly from ~180ms to under 20ms in local benchmarks.',
        whyItWorks:
          'Honest measurement scope ("in local benchmarks") without exaggerating scale.',
      },
      {
        id: 'proj-res-q3',
        level: 'Intermediate',
        question: 'Why did you list two projects instead of five smaller ones on your resume?',
        promptHint: 'Depth and end-to-end engineering beat five shallow half-finished demos.',
        sampleAnswer:
          'I prioritized two substantial projects where I tackled real edge cases—validation, persistence, error states, and responsive UI—rather than crowding the page with five small calculator or to-do clones.',
        whyItWorks:
          'Shows focus on depth and craftsmanship.',
      },
      {
        id: 'proj-res-q4',
        level: 'Advanced',
        question: 'If I opened your project’s GitHub repository right now, what file would you walk me through first?',
        promptHint: 'Name a real core module (e.g., server API + repository or state orchestration) and summarize it cleanly.',
        sampleAnswer:
          'I would open the backend repository and API route handler file first, because it shows our complete vertical slice: input validation, cryptographic session verification, parameterized SQL/storage updates, and consistent HTTP error handling.',
        whyItWorks:
          'Instant readiness to talk about actual code files signals authentic authorship.',
      },
    ],
    quizQuestions: [
      {
        id: 'proj-res-quiz-1',
        question: 'What happens if you exaggerate metrics on your resume (e.g., claiming "50,000 users" for a class project)?',
        options: [
          'Recruiters are always impressed without asking questions',
          'Follow-up questions about hosting costs, caching, and traffic quickly expose the exaggeration',
          'It automatically guarantees an offer',
          'It improves your technical score',
        ],
        correctIndex: 1,
        explanation:
          'Honest scope metrics (test coverage, latency benchmarks, problem count) withstand deep scrutiny.',
      },
      {
        id: 'proj-res-quiz-2',
        question: 'Which resume bullet is strongest for a student placement project?',
        options: [
          '"Made a cool website with buttons and colors"',
          '"Designed normalized PostgreSQL tables and REST APIs with server-side validation for student test tracking"',
          '"Helped team with project stuff"',
          '"Used HTML and CSS"',
        ],
        correctIndex: 1,
        explanation: 'Specific engineering actions and technical mechanisms carry real weight.',
      },
      {
        id: 'proj-res-quiz-3',
        question: 'Why do interviewers ask which file in your repository they should inspect first?',
        options: [
          'To check your font size',
          'To verify you genuinely wrote and understand the core codebase',
          'To steal your CSS theme',
          'Because they forgot how Git works',
        ],
        correctIndex: 1,
        explanation: 'Genuine authors immediately know where the core logic lives.',
      },
      {
        id: 'proj-res-quiz-4',
        question: 'What is better on a 1-page student resume?',
        options: [
          '2 deep, well-understood projects with clear engineering details',
          '8 tiny unfinished tutorial exercises',
          'Zero projects',
          'Copying someone else’s open-source repo description',
        ],
        correctIndex: 0,
        explanation: 'Quality and depth beat quantity on placement resumes.',
      },
    ],
  },
  {
    id: 'internship-experience',
    track: 'Resume',
    order: 4,
    title: 'Internship Experience',
    estimatedTime: '15 mins',
    shortDescription:
      'Discuss real industry or virtual internship tasks, mentorship feedback, engineering workflow, and impact—or frame lack of one honestly.',
    overview: {
      meaning:
        'Explaining what you built, learned, and shipped during an internship (or addressing why you focused on academic projects/open work instead).',
      whyAsked:
        'Employers want to see how you operate in real team workflows: tickets, PR reviews, testing, and deadlines.',
      whatToLearn: [
        'Explain the company/team context briefly, then focus on your assigned deliverables.',
        'Highlight production habits learned: code reviews, testing, documentation, staging vs. prod.',
        'If you do NOT have an internship yet, highlight equivalent team projects cleanly without apologizing.',
      ],
    },
    studySections: [
      {
        title: 'Framing Internships (With or Without Prior Experience)',
        summary: 'Focus on engineering habits and real deliverables in both cases.',
        subsections: [
          {
            heading: 'If You Completed an Internship',
            explanation:
              'Describe the team’s product in one sentence, the exact tickets or feature you built, one code-review lesson you received, and the measurable result (bug fixed, API shipped, manual task automated).',
          },
          {
            heading: 'If You Have Not Done an Industry Internship Yet',
            explanation:
              'Stay confident: point to multi-week team projects, Git collaborations, or college technical club systems where you practiced deadlines, code reviews, and debugging.',
          },
        ],
      },
    ],
    importantQuestions: [
      {
        id: 'intern-q1',
        level: 'Beginner',
        question: 'Tell me about your internship experience and what you delivered.',
        promptHint: 'Cover team context, your specific task, workflow (Git/reviews), and outcome.',
        sampleAnswer:
          'During my 8-week summer internship on a small web engineering team, I worked on the internal customer support dashboard. My main task was building a filterable ticket-export endpoint and pagination component in Node.js and React. Through weekly code reviews with my mentor, I learned how to write cleaner input validation and handle empty states safely, and the feature went into internal staging before my term ended.',
        whyItWorks:
          'Realistic student intern scope, concrete deliverable, and clear takeaway from mentorship.',
      },
      {
        id: 'intern-q2',
        level: 'Intermediate',
        question: 'What was the biggest difference between college coding and real internship work?',
        promptHint: 'Contrast greenfield solo files against reading existing codebases, reviews, and maintainability.',
        sampleAnswer:
          'In college assignments, we usually write small files from scratch and discard them after grading. During my internship, 70% of the work was reading existing code carefully so my changes did not break another module, writing clear PR descriptions, and responding thoughtfully to code review comments.',
        whyItWorks:
          'Captures the exact mindset shift companies look for.',
      },
      {
        id: 'intern-q3',
        level: 'Intermediate',
        question: 'I notice you do not have a prior corporate internship on your resume—how are you prepared for a team role?',
        promptHint: 'Bridge confidently through collaborative engineering projects, Git workflows, and coding discipline.',
        sampleAnswer:
          'While I focused my previous breaks on building deep full-stack projects and strengthening core DSA/CS fundamentals rather than a corporate internship, I practiced the exact habits needed in a team: branching and pull requests on Git, breaking tasks cleanly with teammates, testing edge cases thoroughly, and debugging systematically.',
        whyItWorks:
          'Confident, non-defensive, and grounded in real transferable habits.',
      },
      {
        id: 'intern-q4',
        level: 'Advanced',
        question: 'Tell me about a time during an internship or team project when you got stuck—when did you ask for help?',
        promptHint: 'Show the 30–45 minute rule: research and narrow down first, then ask structured questions.',
        sampleAnswer:
          'When I hit an unfamiliar database migration error, I spent 30 minutes reading the logs, checking recent config changes, and testing two hypotheses so I would not waste my mentor’s time. Once I isolated the exact schema mismatch, I brought my findings and asked a focused question—which got us unblocked in five minutes.',
        whyItWorks:
          'Shows independence paired with smart communication efficiency.',
      },
    ],
    quizQuestions: [
      {
        id: 'intern-quiz-1',
        question: 'What differentiates real internship engineering from solo classroom assignments most sharply?',
        options: [
          'Using darker IDE color themes',
          'Working inside an existing shared codebase with code reviews, testing, and backward compatibility',
          'Never needing to read existing code',
          'Writing code without any requirements',
        ],
        correctIndex: 1,
        explanation:
          'Reading existing code, passing peer reviews, and avoiding regressions define team software engineering.',
      },
      {
        id: 'intern-quiz-2',
        question: 'If you have NO prior internship on your resume, what is the best response when asked about it?',
        options: [
          'Invent a fake startup internship',
          'Apologize repeatedly',
          'Highlight real collaborative projects, Git workflows, and strong CS fundamentals confidently',
          'Blame the placement cell',
        ],
        correctIndex: 2,
        explanation: 'Never fabricate experience; demonstrate readiness through real team project habits.',
      },
      {
        id: 'intern-quiz-3',
        question: 'When stuck on a bug during an internship, what is the best time to ask a senior engineer for help?',
        options: [
          'After 3 days without telling anyone',
          'After 10 seconds without reading the error message',
          'After doing 30–45 minutes of focused investigation so you bring clear context and what you tried',
          'Never ask anyone anything',
        ],
        correctIndex: 2,
        explanation:
          'Trying first respects others’ time while asking timely focused questions prevents multi-day stalls.',
      },
      {
        id: 'intern-quiz-4',
        question: 'Why should you highlight code review feedback in internship discussions?',
        options: [
          'It shows you failed',
          'It demonstrates coachability and how you improved code quality under mentorship',
          'It fills awkward silence',
          'Because interns never write features',
        ],
        correctIndex: 1,
        explanation: 'Learning quickly from feedback is the #1 quality managers evaluate in interns/freshers.',
      },
    ],
  },
  {
    id: 'certifications',
    track: 'Resume',
    order: 5,
    title: 'Certifications',
    estimatedTime: '10 mins',
    shortDescription:
      'Discuss online courses and certifications honestly by connecting what you learned to practical application.',
    overview: {
      meaning:
        'Explaining certifications (NPTEL, Coursera, AWS Cloud Practitioner, SQL/C++ tracks) in terms of real knowledge applied rather than PDF collection.',
      whyAsked:
        'Anyone can click through video lectures; interviewers test whether you actually retained and applied the concepts.',
      whatToLearn: [
        'Only list certifications whose topics you can explain comfortably today.',
        'Pair a certification with a mini-project or coding practice where you applied it.',
        'Keep the Certifications section concise so it does not overshadow real projects.',
      ],
    },
    studySections: [
      {
        title: 'Turning Certificates Into Credible Learning Proof',
        summary: 'Focus on "What can I build or explain because of it?"',
        subsections: [
          {
            heading: 'Concept + Application',
            explanation:
              'Instead of saying "I completed a 40-hour DBMS certificate," say "That course clarified normalization and transaction isolation levels, which I immediately applied when structuring our project’s SQL tables."',
          },
        ],
      },
    ],
    importantQuestions: [
      {
        id: 'cert-q1',
        level: 'Beginner',
        question: 'I see a certification on your resume—what was the most valuable concept you learned from it?',
        promptHint: 'Pick one concrete technical concept from that course and explain it briefly.',
        sampleAnswer:
          'In my DBMS certification, the most valuable concept was understanding how B+ tree indexes and isolation levels affect both read speed and concurrent writes. Instead of treating SQL as magic, I learned why adding an index speeds up lookups at the cost of small write overhead.',
        whyItWorks:
          'Proves real conceptual retention rather than certificate collecting.',
      },
      {
        id: 'cert-q2',
        level: 'Intermediate',
        question: 'How did you apply what you learned in that course outside the video lectures?',
        promptHint: 'Tie the certificate to a project, coding exercise, or query refactor.',
        sampleAnswer:
          'Right after finishing the SQL module, I went back to my semester project schema, normalized a redundant student-skills text column, and added proper foreign-key constraints and composite indexes to test the query improvements hands-on.',
        whyItWorks:
          'Shows initiative to turn passive coursework into applied engineering.',
      },
      {
        id: 'cert-q3',
        level: 'Intermediate',
        question: 'Why do you think hands-on projects matter more than having ten certificates?',
        promptHint: 'Show balanced perspective: courses give structure, projects prove debugging and synthesis.',
        sampleAnswer:
          'Courses give a structured mental map quickly, which is helpful early on, but real projects force you to connect multiple pieces together and solve bugs that video lectures never cover. That is why I only kept two relevant certifications on my resume and spent most of my time building projects.',
        whyItWorks:
          'Signals mature judgment that recruiters completely agree with.',
      },
      {
        id: 'cert-q4',
        level: 'Advanced',
        question: 'If I ask you a technical question from a certification you took a year ago, how prepared are you?',
        promptHint: 'Explain how you keep listed certifications fresh or prune old ones.',
        sampleAnswer:
          'Before putting any certification on my placement resume, I reviewed my notes and re-practiced the core concepts—like joins and normalization for SQL—so anything still listed on the page is material I can actively explain today.',
        whyItWorks:
          'Demonstrates diligence and resume honesty.',
      },
    ],
    quizQuestions: [
      {
        id: 'cert-quiz-1',
        question: 'What makes a certification valuable in a technical interview?',
        options: [
          'The fancy gold border on the PDF',
          'Your ability to explain core concepts from it and show where you applied them',
          'Having 20 unrelated certificates listed',
          'Paying the highest course fee',
        ],
        correctIndex: 1,
        explanation: 'Applied understanding matters far more than certificate count.',
      },
      {
        id: 'cert-quiz-2',
        question: 'When should you leave a past online certificate OFF your placement resume?',
        options: [
          'When it is directly relevant to the job',
          'When you took it long ago, forgot the material, and cannot answer basic questions on it',
          'When you used it in a project',
          'Never—put all 30 certificates on page 2',
        ],
        correctIndex: 1,
        explanation: 'Unprepared resume items invite avoidable stumbles during questioning.',
      },
      {
        id: 'cert-quiz-3',
        question: 'Which answer is best when asked about a course you completed?',
        options: [
          '"It was 12 hours long and had 5 quizzes"',
          'Name one core technical takeaway and how you used it in code or design',
          '"I just watched it on 2x speed for college credits"',
          '"I forgot the syllabus"',
        ],
        correctIndex: 1,
        explanation: 'Concrete concepts plus application demonstrate genuine learning.',
      },
      {
        id: 'cert-quiz-4',
        question: 'Where should Certifications typically sit on a B.Tech engineering resume?',
        options: [
          'As the very first giant section above Education and Projects',
          'Concise section near the bottom, letting Projects and Skills lead',
          'Replacing the Projects section completely',
          'On a separate 3-page attachment',
        ],
        correctIndex: 1,
        explanation: 'Skills and Projects carry primary weight; certifications support them cleanly.',
      },
    ],
  },
  {
    id: 'achievements',
    track: 'Resume',
    order: 6,
    title: 'Achievements',
    estimatedTime: '12 mins',
    shortDescription:
      'Present academic ranks, coding milestones, hackathons, and leadership honors cleanly without overclaiming.',
    overview: {
      meaning:
        'Explaining accomplishments on your resume—hackathon placements, competitive coding progress, scholarships, or technical club milestones.',
      whyAsked:
        'Achievements highlight consistency, drive, and initiative beyond minimum syllabus requirements.',
      whatToLearn: [
        'Provide fair context for any award (e.g., "Top 5 out of 40 campus teams").',
        'Explain the actual effort or technical build behind the achievement.',
        'Never inflate unverified rankings or participation badges as "1st Prize".',
      ],
    },
    studySections: [
      {
        title: 'Framing Honest, High-Signal Achievements',
        summary: 'Context + Effort + Takeaway turns a one-liner into a strong story.',
        subsections: [
          {
            heading: 'What Counts as a Worthwhile Achievement',
            explanation:
              'Hackathon finalist/winner spots, consistent problem-solving milestones, top semester GPA/merit scholarships, open-source PRs merged, or organizing a 200-student campus coding workshop all signal real initiative.',
          },
        ],
      },
    ],
    importantQuestions: [
      {
        id: 'ach-q1',
        level: 'Beginner',
        question: 'Which achievement on your resume are you most proud of, and why?',
        promptHint: 'Highlight the hard work, setback overcome, or technical learning behind the milestone.',
        sampleAnswer:
          'I am most proud of reaching the top 5 out of 45 teams in our annual campus hackathon. Our prototype broke midway through the night due to a database schema conflict, and pulling together with my teammates to debug and present a clean working demo taught me how well I can perform under real deadline pressure.',
        whyItWorks:
          'Includes clear scale (top 5 of 45) and emphasizes growth rather than bragging.',
      },
      {
        id: 'ach-q2',
        level: 'Intermediate',
        question: 'How did you build consistency for your coding or academic achievements?',
        promptHint: 'Explain your repeatable daily/weekly study system rather than claiming natural genius.',
        sampleAnswer:
          'Instead of long erratic bursts before placements, I set a manageable daily target—two coding problems or one CS core revision block every evening—and tracked weak topics in a notebook so I revisited mistakes weekly.',
        whyItWorks:
          'Repeatable systems predict reliable workplace performance.',
      },
      {
        id: 'ach-q3',
        level: 'Intermediate',
        question: 'What if your achievements are mostly team-based rather than individual awards?',
        promptHint: 'Frame collaborative achievement positively while noting your concrete contribution.',
        sampleAnswer:
          'I view team awards positively because real software is shipped by teams. In our college technical fest event, while the award recognized all three of us, I specifically led the backend API build and live demo stability—both of which directly earned high marks from the judges.',
        whyItWorks:
          'Combines humility with clear individual ownership.',
      },
      {
        id: 'ach-q4',
        level: 'Advanced',
        question: 'You have an extracurricular or leadership achievement outside coding—why include it?',
        promptHint: 'Connect non-coding leadership (club coordination, sports, volunteering) to communication and ownership.',
        sampleAnswer:
          'Coordinating logistics and onboarding 80 first-year students in our department tech club sharpened my communication, planning, and conflict-handling skills—habits that directly help when collaborating across engineering and product teammates.',
        whyItWorks:
          'Connects leadership experiences back to workplace effectiveness.',
      },
    ],
    quizQuestions: [
      {
        id: 'ach-quiz-1',
        question: 'Why does adding context like "Top 5 out of 45 teams" improve an achievement bullet?',
        options: [
          'It makes the font bigger',
          'It gives recruiters an honest sense of scale and competitiveness',
          'It hides what the competition was about',
          'It is required by law',
        ],
        correctIndex: 1,
        explanation: 'Scale turns vague claims like "Finalist" into meaningful benchmarks.',
      },
      {
        id: 'ach-quiz-2',
        question: 'Which approach is risky when listing coding or hackathon achievements?',
        options: [
          'Stating your exact role and verified placement',
          'Labeling simple event participation certificates as "Winner"',
          'Explaining the technical challenge your team solved',
          'Including measurable academic merit honors',
        ],
        correctIndex: 1,
        explanation: 'Overstating participation as winning breaks trust immediately.',
      },
      {
        id: 'ach-quiz-3',
        question: 'What do interviewers actually look for behind an achievement story?',
        options: [
          'Consistency, initiative, and how you overcame obstacles',
          'Only trophy size',
          'Whether you got lucky',
          'Memorized event dates',
        ],
        correctIndex: 0,
        explanation: 'Habits and resilience behind the win predict future success at work.',
      },
      {
        id: 'ach-quiz-4',
        question: 'How should you discuss team achievements on your resume?',
        options: [
          'Pretend you were the only team member',
          'Acknowledge the team while clearly highlighting your personal contribution',
          'Say you only watched',
          'Leave team projects off your resume completely',
        ],
        correctIndex: 1,
        explanation: 'Crediting teammates while owning your specific role shows maturity and honesty.',
      },
    ],
  },
  {
    id: 'explaining-skill-levels-honestly',
    track: 'Resume',
    order: 7,
    title: 'Explaining Skill Levels Honestly',
    estimatedTime: '12 mins',
    shortDescription:
      'Handle tough questions gracefully when you do not know an answer or have beginner-level familiarity with a tool.',
    overview: {
      meaning:
        'Navigating moments in resume or technical interviews where you reach the edge of your knowledge—without bluffing.',
      whyAsked:
        'Interviewers purposefully probe deeper until every candidate hits something they don’t know, just to observe honesty, composure, and reasoning.',
      whatToLearn: [
        'Never bluff or invent technical definitions when unsure.',
        'Use the Honest Pivot: state what you DO know + reason logically + explain how you would verify/learn it.',
        'Calibrate proficiency ratings accurately (avoid rating yourself 9/10 in C++ unless truly expert).',
      ],
    },
    studySections: [
      {
        title: 'How to Say "I Don’t Know" Like a Strong Engineer',
        summary: 'Admitting a knowledge boundary calmly builds MORE trust than guessing wildly.',
        subsections: [
          {
            heading: 'The 3-Step Honest Response',
            explanation:
              '1. Acknowledge clearly without panic ("I have not used Redis Cluster in production yet"). 2. Share related knowledge accurately ("From caching fundamentals, I understand in-memory key eviction and TTL trade-offs"). 3. State how you would check docs or benchmark it.',
            example: {
              label: 'Avoiding the 10/10 Trap',
              content:
                'If asked "Rate yourself 1–10 in Java or C++," a balanced 7/10 ("strong in core DSA, memory basics, and everyday syntax, still deepening advanced concurrency/template internals") feels far more credible than claiming 9.5/10.',
            },
          },
        ],
      },
    ],
    importantQuestions: [
      {
        id: 'honest-q1',
        level: 'Beginner',
        question: 'How would you rate yourself out of 10 in your primary programming language?',
        promptHint: 'Give a realistic score (typically 6.5–8) and clearly justify both strengths and next growth areas.',
        sampleAnswer:
          'I would rate myself around 7.5 out of 10 in C++. I am very comfortable writing clean functions, using STL containers, pointers, and solving DSA problems under time limits. To reach a 9+, I am actively building deeper familiarity with advanced concurrency primitives and low-level compiler optimizations.',
        whyItWorks:
          'Grounded, self-aware, and calibrated to an engineering student’s real experience level.',
      },
      {
        id: 'honest-q2',
        level: 'Intermediate',
        question: 'What do you do when an interviewer asks about a concept you only know superficially?',
        promptHint: 'Do not bluff—be transparent about your current depth and share accurate related fundamentals.',
        sampleAnswer:
          'I state clearly what I do and do not know rather than guessing. For example, if asked about Kubernetes pod autoscaling when I have only used basic Dockerfiles locally, I say honestly that I haven’t configured Kubernetes yet, explain what I do understand about container isolation, and reason from principles if invited.',
        whyItWorks:
          'Proves trustworthiness—engineers who hide gaps cause costly production mistakes.',
      },
      {
        id: 'honest-q3',
        level: 'Intermediate',
        question: 'Which technical skill on your resume are you currently weakest at or still learning?',
        promptHint: 'Pick an honest secondary/advanced skill and show structured practice steps.',
        sampleAnswer:
          'Out of my listed tools, I am still building deeper fluency in advanced SQL query tuning and partitioning at large scale. While I comfortably write joins, constraints, and basic indexes for project tables, I am working through query execution plans (`EXPLAIN ANALYZE`) to understand optimizer decisions better.',
        whyItWorks:
          'Specific, honest, and actively improving.',
      },
      {
        id: 'honest-q4',
        level: 'Advanced',
        question: 'Suppose you miss a question in a technical round—how do you recover mentally for the next question?',
        promptHint: 'Show composure, take any hint constructively, and reset cleanly.',
        sampleAnswer:
          'I remind myself that interviews deliberately probe until the boundary of what I know, so hitting one unknown question does not mean failing the round. I note the concept cleanly, listen closely if the interviewer offers a hint, and reset my full focus onto the next question.',
        whyItWorks:
          'Emotional resilience keeps one stumble from ruining the entire interview.',
      },
    ],
    quizQuestions: [
      {
        id: 'honest-quiz-1',
        question: 'If an interviewer asks a deep technical detail you genuinely do not know, what is BEST?',
        options: [
          'Confidently make up a fake definition and hope they don’t notice',
          'Admit honestly you are not sure, share related fundamentals you do know, and show willingness to reason',
          'Go silent for 2 minutes',
          'Say "That is a bad question"',
        ],
        correctIndex: 1,
        explanation:
          'Bluffing destroys credibility immediately; calm honesty paired with logical reasoning earns respect.',
      },
      {
        id: 'honest-quiz-2',
        question: 'Why is rating yourself "10/10 in C++" risky in a campus interview?',
        options: [
          '10/10 means zero room to learn',
          'Interviewers may jump immediately to obscure compiler/standard internals to test a 10/10 claim',
          '10 is an invalid number',
          'Companies dislike C++',
        ],
        correctIndex: 1,
        explanation: 'A realistic 7–8/10 sets fair expectations for deep fresher/SDE-1 evaluation.',
      },
      {
        id: 'honest-quiz-3',
        question: 'Why do interviewers sometimes keep asking harder follow-ups until you say "I don’t know"?',
        options: [
          'Because they are angry',
          'To map the true ceiling of your knowledge and observe how honestly you handle unknowns',
          'To waste time',
          'Because you already failed question 1',
        ],
        correctIndex: 1,
        explanation: 'Calibrated interviews probe boundaries intentionally to gauge depth and honesty.',
      },
      {
        id: 'honest-quiz-4',
        question: 'How should you classify a tool you used once in a lab assignment?',
        options: [
          'Expert / Production Mastery',
          'Familiar / Basic Working Knowledge',
          'Author / Maintainer',
          '10/10 Guru',
        ],
        correctIndex: 1,
        explanation: 'Accurate labeling aligns expectations and avoids unfair deep-dive traps.',
      },
    ],
  },
];
