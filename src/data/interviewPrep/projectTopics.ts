import { InterviewTopic } from '../../types';

export const PROJECT_INTERVIEW_TOPICS: InterviewTopic[] = [
  {
    id: 'project-introduction',
    track: 'Project',
    order: 1,
    title: 'Project Introduction',
    estimatedTime: '15 mins',
    shortDescription:
      'Summarize your academic or personal project in 60 seconds with clear purpose, scope, and outcome.',
    overview: {
      meaning:
        'Your high-level opening pitch whenever an interviewer says "Tell me about the main project on your resume."',
      whyAsked:
        'Reveals whether you actually built and understood the system—and sets the direction for deep technical follow-up questions.',
      whatToLearn: [
        'Use the 4-part hook: Problem → Users → Core Solution → Your Role & Stack.',
        'Avoid jumping straight into file names or CSS colors.',
        'Keep the overview crisp so the panel knows which part to explore deeper.',
      ],
    },
    studySections: [
      {
        title: 'The 60-Second Project Pitch Formula',
        summary: 'Give interviewers a crystal-clear mental model before diving into code details.',
        subsections: [
          {
            heading: 'Purpose → Core Workflow → Tech Stack → Your Ownership',
            explanation:
              'Start with who uses the application and what manual pain it solves. Then trace one main user journey and briefly state the stack and what portion you personally built.',
            example: {
              label: 'Pitch Example',
              content:
                '"I built Campus Prep, a placement preparation portal for B.Tech students. Instead of juggling scattered PDFs and mock tests, students practice timed aptitude sets, run C++ code in a sandboxed judge, and track persistent progress. I built the REST APIs, database schema, and progress dashboard using React, Node.js, and PostgreSQL."',
            },
          },
        ],
      },
    ],
    importantQuestions: [
      {
        id: 'proj-intro-q1',
        level: 'Beginner',
        question: 'Walk me through the best project on your resume.',
        promptHint: 'Give a 45–60 second overview covering goal, main features, stack, and your contribution.',
        sampleAnswer:
          'My primary project is a full-stack Event & Lab Resource Booking Portal built for college clubs and faculty. Students previously booked seminar halls over scattered emails, causing double-bookings. Our app provides live availability slots, role-based approval for faculty coordinators, and automatic conflict detection. Using React, Express, and MySQL, I designed the relational schema, booking validation API, and conflict check logic.',
        whyItWorks:
          'Clear problem context, understandable user workflow, and immediate statement of personal contribution.',
      },
      {
        id: 'proj-intro-q2',
        level: 'Intermediate',
        question: 'Why did you choose to build this particular project instead of a standard clone?',
        promptHint: 'Explain the real-world campus problem or technical learning goal that motivated it.',
        sampleAnswer:
          'I wanted a project that tested real state transitions and concurrency checks rather than just static CRUD screens. Hall booking forced me to solve overlapping time-slot validation, user roles, and clean error messages—all real issues I observed our college clubs facing every semester.',
        whyItWorks:
          'Shows independent thinking and engineering purpose beyond following a video tutorial.',
      },
      {
        id: 'proj-intro-q3',
        level: 'Intermediate',
        question: 'If a non-technical stakeholder used your project, how would you explain what it does?',
        promptHint: 'Focus entirely on user value and outcomes without backend jargon.',
        sampleAnswer:
          'It is a shared online calendar and approval desk for college rooms—club leads pick an open slot in seconds, see instantly if a room is already taken, and get confirmation as soon as the faculty coordinator approves.',
        whyItWorks:
          'Translating engineering into plain user value proves product clarity.',
      },
      {
        id: 'proj-intro-q4',
        level: 'Advanced',
        question: 'What was the single most important design decision in your project?',
        promptHint: 'Highlight one architectural or data-integrity rule that kept the app reliable.',
        sampleAnswer:
          'Enforcing overlap checks inside a server-side database transaction rather than only checking availability on the frontend UI. Even if two club leads click "Book" in the same second, the backend guarantees only one booking succeeds and returns a clear conflict error to the second request.',
        whyItWorks:
          'Immediately elevates the conversation to senior-level correctness thinking.',
      },
    ],
    quizQuestions: [
      {
        id: 'proj-intro-quiz-1',
        question: 'What should come FIRST when introducing your project to an interviewer?',
        options: [
          'Reciting every npm package in package.json',
          'The problem solved, target users, and overall purpose in plain English',
          'Complaining about your teammates',
          'Reading HTML class names',
        ],
        correctIndex: 1,
        explanation:
          'Starting with purpose and user context helps the interviewer understand every technical detail that follows.',
      },
      {
        id: 'proj-intro-quiz-2',
        question: 'If it was a team project, what MUST your project introduction clarify early?',
        options: [
          'Only the team’s name',
          'Your specific individual module and responsibilities',
          'How much coffee the team drank',
          'Exact line count of CSS',
        ],
        correctIndex: 1,
        explanation:
          'Interviewers evaluate YOU, so separating your ownership from the team’s overall scope is critical.',
      },
      {
        id: 'proj-intro-quiz-3',
        question: 'Why are real problem projects stronger in interviews than identical tutorial clones?',
        options: [
          'They usually have fancier logos',
          'You made genuine trade-offs, hit real edge cases, and can defend every choice',
          'Tutorial clones never run locally',
          'Interviewers never check GitHub',
        ],
        correctIndex: 1,
        explanation:
          'Original constraints create authentic debugging and design stories that tutorials lack.',
      },
      {
        id: 'proj-intro-quiz-4',
        question: 'How long should your initial project summary be before waiting for follow-up questions?',
        options: ['10 seconds', '45–75 seconds', '10 minutes', '25 minutes'],
        correctIndex: 1,
        explanation:
          'Under 75 seconds keeps the interview conversational so the panel can ask targeted follow-ups.',
      },
    ],
  },
  {
    id: 'problem-statement',
    track: 'Project',
    order: 2,
    title: 'Problem Statement',
    estimatedTime: '12 mins',
    shortDescription:
      'Define the real pain point, constraints, edge cases, and success criteria that drove your project design.',
    overview: {
      meaning:
        'Clearly articulating what broken workflow or technical gap your project addresses and why existing manual methods fell short.',
      whyAsked:
        'Strong engineers solve problems—they do not just stitch APIs blindly. Interviewers check if you understood the domain constraints.',
      whatToLearn: [
        'Frame the baseline problem, stakeholders, and measurable friction.',
        'Identify non-functional constraints (accuracy, latency, security, scale).',
        'Define how you measured whether your solution actually worked.',
      ],
    },
    studySections: [
      {
        title: 'From Vague Idea to Engineering Problem Statement',
        summary: 'Sharpen your project motivation with clear constraints and metrics.',
        subsections: [
          {
            heading: 'Who, Pain, Constraint, and Success Metric',
            explanation:
              'Avoid vague statements like "My project is to manage library books." Specify the bottleneck: slow manual lookup, lack of overdue tracking, duplicate issue entries, or concurrent update bugs.',
            example: {
              label: 'Sharpened Problem Statement',
              content:
                '"Students lacked instant verification of C++ code against hidden edge cases in coursework. The challenge was running untrusted student code safely in an isolated sandbox with bounded CPU/memory while giving clear feedback under 3 seconds."',
            },
          },
        ],
      },
    ],
    importantQuestions: [
      {
        id: 'prob-stmt-q1',
        level: 'Beginner',
        question: 'What exact problem does your project solve, and who benefits from it?',
        promptHint: 'Name the user group, old broken process, and concrete improvement.',
        sampleAnswer:
          'Our campus lost-and-found portal targets students and campus security staff. Previously, lost item notices were scattered across dozens of WhatsApp groups and expired quickly. Our platform centralizes categorized item listings with date/location filters and verified claim requests so owners can match items reliably.',
        whyItWorks:
          'Clearly identifies users, friction in the status quo, and the targeted solution.',
      },
      {
        id: 'prob-stmt-q2',
        level: 'Intermediate',
        question: 'What core technical constraints did this problem impose on your design?',
        promptHint: 'Discuss security, latency, concurrency, validation, or data consistency requirements.',
        sampleAnswer:
          'Three main constraints shaped our code runner: first, student submissions are untrusted code and must never execute on our main API server; second, infinite loops must time out reliably; and third, hidden test-case inputs must stay on the backend so they cannot be inspected in browser DevTools.',
        whyItWorks:
          'Turns a feature list into real engineering constraints.',
      },
      {
        id: 'prob-stmt-q3',
        level: 'Intermediate',
        question: 'Which assumptions did you make when scoping the problem for a college project?',
        promptHint: 'Acknowledge realistic MVP boundaries honestly.',
        sampleAnswer:
          'We scoped our initial release for single-campus student traffic—around a few hundred concurrent users—so we used a single relational database instance rather than multi-region caching, while keeping API endpoints stateless so scaling later stays straightforward.',
        whyItWorks:
          'Demonstrates practical MVP scoping without over-engineering.',
      },
      {
        id: 'prob-stmt-q4',
        level: 'Advanced',
        question: 'How did you validate that your project actually solved the stated problem?',
        promptHint: 'Describe test scenarios, user walkthroughs, or edge-case benchmarks.',
        sampleAnswer:
          'We tested with 15 classmates using realistic test flows—double submissions, empty fields, malformed inputs, and concurrent edits—measured API response times under repeated requests, and verified zero duplicate records were created.',
        whyItWorks:
          'Proves you verified the solution against real requirements.',
      },
    ],
    quizQuestions: [
      {
        id: 'prob-stmt-quiz-1',
        question: 'What makes an engineering problem statement strong in an interview?',
        options: [
          'Saying "Everyone needs an AI app today"',
          'Specifying the target user, current pain point, and technical constraints',
          'Listing every CSS library you installed',
          'Avoiding any mention of constraints',
        ],
        correctIndex: 1,
        explanation:
          'Specific user friction and system constraints prove you thought like an engineer.',
      },
      {
        id: 'prob-stmt-quiz-2',
        question: 'Why do interviewers ask about project assumptions or scope limits?',
        options: [
          'To trick you into admitting failure',
          'To see if you understand MVP trade-offs versus production scale',
          'Because projects should have zero scope',
          'To check your typing speed',
        ],
        correctIndex: 1,
        explanation: 'Intentional MVP scoping shows strong engineering judgment.',
      },
      {
        id: 'prob-stmt-quiz-3',
        question: 'Which of the following is a technical constraint rather than a UI preference?',
        options: [
          'Using blue buttons instead of green',
          'Preventing race conditions during simultaneous seat bookings',
          'Adding a rounded border radius',
          'Naming a file App.tsx',
        ],
        correctIndex: 1,
        explanation: 'Concurrency safety is a core functional/technical constraint.',
      },
      {
        id: 'prob-stmt-quiz-4',
        question: 'How should you validate that your solution addressed the problem?',
        options: [
          'Assume it works because the homepage loads',
          'Test realistic workflows, boundary cases, and error states with actual inputs',
          'Ask AI to say it looks good',
          'Only test with one hardcoded happy path',
        ],
        correctIndex: 1,
        explanation: 'Testing edge cases and realistic workflows confirms problem resolution.',
      },
    ],
  },
  {
    id: 'project-architecture',
    track: 'Project',
    order: 3,
    title: 'Project Architecture',
    estimatedTime: '20 mins',
    shortDescription:
      'Trace end-to-end request flow across client UI, API routes, auth middleware, database, and external services.',
    overview: {
      meaning:
        'Explaining how the moving parts of your application fit together and communicate over a request lifecycle.',
      whyAsked:
        'Tests system-level understanding—separating presentation, business logic, security boundaries, and persistence.',
      whatToLearn: [
        'Trace a single user click all the way from browser to database and back.',
        'Explain authentication, validation, and error handling layers cleanly.',
        'Discuss decoupling and why certain logic runs on the server instead of the browser.',
      ],
    },
    studySections: [
      {
        title: 'Tracing the End-to-End Request Flow',
        summary: 'Think in clear architectural layers when sketching or explaining on a whiteboard.',
        subsections: [
          {
            heading: 'Client → API Gateway/Server → Business Logic → Data Layer',
            explanation:
              'Show how React renders views and sends JSON requests with auth headers; Express validates payloads and verifies tokens; the repository layer executes parameterized queries against PostgreSQL/Supabase; and structured responses flow back.',
            keyPoints: [
              'Always know which validations happen on the server (auth, ownership, scoring) vs. client (UX hints).',
              'Know how errors propagate cleanly without leaking stack traces.',
            ],
          },
          {
            heading: 'Handling External Services Safely',
            explanation:
              'Keep API keys and third-party sandbox integrations behind backend endpoints (`/api/*`) with timeouts and graceful fallback responses.',
          },
        ],
      },
    ],
    importantQuestions: [
      {
        id: 'arch-q1',
        level: 'Beginner',
        question: 'Trace what happens from the moment a user clicks "Submit" until the UI updates.',
        promptHint: 'Walk sequentially through client handler, HTTP request, server validation, DB write, and response.',
        sampleAnswer:
          'When the user clicks Submit, the React component disables the button to prevent duplicate sends and fires a POST request with the JSON payload and Bearer token. Express checks the HMAC-signed session token, validates input lengths and types, calls the repository function to execute a parameterized insert/upsert in PostgreSQL, and returns 201 JSON with updated state so React updates the UI.',
        whyItWorks:
          'Linear, layer-by-layer trace showing mastery of full-stack request lifecycle.',
      },
      {
        id: 'arch-q2',
        level: 'Intermediate',
        question: 'Why did you keep business validation or external API calls on the backend instead of the frontend?',
        promptHint: 'Explain trust boundaries, secret protection, and tamper resistance.',
        sampleAnswer:
          'Frontend code runs in the user’s browser and can be inspected or modified in DevTools. Keeping secret keys, grading/test cases, and authorization checks on the Express backend ensures credentials stay private and students cannot bypass test evaluations or modify another user’s records.',
        whyItWorks:
          'Clean explanation of server-side trust boundaries.',
      },
      {
        id: 'arch-q3',
        level: 'Intermediate',
        question: 'How did you structure your backend code so routes stayed clean and maintainable?',
        promptHint: 'Discuss separating route handlers, validation/evaluation logic, and repository/database access.',
        sampleAnswer:
          'I separated HTTP routing and request parsing in the server layer from database queries in a dedicated repository module, and kept domain evaluation rules in focused utility functions. That separation let us support both local JSON fallback during development and PostgreSQL/Supabase in production without rewriting route handlers.',
        whyItWorks:
          'Demonstrates separation of concerns and real maintainability benefits.',
      },
      {
        id: 'arch-q4',
        level: 'Advanced',
        question: 'Where is the main single point of failure or bottleneck in your current architecture?',
        promptHint: 'Identify the weakest link honestly (e.g., external sandbox latency, single DB instance) and how to mitigate it.',
        sampleAnswer:
          'Currently, synchronous calls to the external code execution API during multi-test submissions can increase response latency if the sandbox service slows down. We added strict request timeouts and clean 503 handling today; at higher scale, I would move multi-case judging onto an async job queue with worker concurrency limits.',
        whyItWorks:
          'Honest bottleneck analysis plus practical scaling architecture.',
      },
    ],
    quizQuestions: [
      {
        id: 'arch-quiz-1',
        question: 'Why must API keys and hidden grading test cases live on the backend rather than React state?',
        options: [
          'React cannot read JSON',
          'Browser code and network payloads can be inspected or altered by any user',
          'Backend servers have faster CSS',
          'Browsers block POST requests',
        ],
        correctIndex: 1,
        explanation:
          'Anything shipped to the browser is readable by users; secrets and authoritative checks belong on the server.',
      },
      {
        id: 'arch-quiz-2',
        question: 'What is the main benefit of separating database queries into a repository module?',
        options: [
          'It doubles the number of HTTP calls',
          'Route handlers stay readable and storage implementation can evolve independently',
          'It skips input validation',
          'It removes the need for primary keys',
        ],
        correctIndex: 1,
        explanation:
          'Layered separation keeps HTTP concerns, business rules, and SQL queries cleanly decoupled.',
      },
      {
        id: 'arch-quiz-3',
        question: 'What should happen if an external third-party API hangs or returns 500?',
        options: [
          'Hang the server request indefinitely',
          'Use an AbortController timeout and return a clear fallback/unavailable error',
          'Crash the entire Node process',
          'Return a fake 200 OK success',
        ],
        correctIndex: 1,
        explanation:
          'Timeouts and explicit error responses prevent cascading server hangs and misleading results.',
      },
      {
        id: 'arch-quiz-4',
        question: 'Where should authorization ("can user A edit record B?") ALWAYS be verified?',
        options: [
          'Only by hiding the button in CSS',
          'Only in client-side React state',
          'On the backend using the authenticated user’s verified identity',
          'In URL query strings',
        ],
        correctIndex: 2,
        explanation:
          'Server-side enforcement using the verified session token prevents unauthorized API access.',
      },
    ],
  },
  {
    id: 'technology-stack',
    track: 'Project',
    order: 4,
    title: 'Technology Stack',
    estimatedTime: '15 mins',
    shortDescription:
      'Justify why you selected each framework, language, and database—and compare practical alternatives.',
    overview: {
      meaning:
        'Defending your choice of frontend, backend, database, and tooling based on project needs rather than hype.',
      whyAsked:
        'Interviewers test whether you understand the trade-offs behind tools on your resume (SQL vs. NoSQL, TypeScript vs. JS, REST vs. GraphQL).',
      whatToLearn: [
        'Explain "Why X over Y?" for every major item in your stack.',
        'Mention strengths AND limitations of your chosen tools.',
        'Avoid saying "Because a YouTube video used it."',
      ],
    },
    studySections: [
      {
        title: 'Defending Every Layer of Your Stack',
        summary: 'Prepare crisp 2-sentence trade-off comparisons for your tools.',
        subsections: [
          {
            heading: 'Frontend & Type Safety',
            explanation:
              'For example: React + TypeScript gives reusable component composition and compile-time type checking on API contracts, catching payload mismatches before runtime.',
          },
          {
            heading: 'Backend & Database Fit',
            explanation:
              'Explain why relational SQL (PostgreSQL) fits structured student profiles and foreign-key progress records better than schemaless documents—or when NoSQL would make sense instead.',
          },
        ],
      },
    ],
    importantQuestions: [
      {
        id: 'stack-q1',
        level: 'Beginner',
        question: 'Why did you choose React and TypeScript for your frontend?',
        promptHint: 'Highlight component modularity, interactive state updates, and compile-time safety.',
        sampleAnswer:
          'Our app has many interactive stateful views like timed quizzes, code editors, and filtered dashboards. React’s component model kept UI pieces reusable, and TypeScript caught mismatched API response fields during compilation instead of breaking in the browser.',
        whyItWorks:
          'Ties the choice directly to actual app behavior and bug prevention.',
      },
      {
        id: 'stack-q2',
        level: 'Intermediate',
        question: 'Why did you use a relational database (PostgreSQL/MySQL) instead of MongoDB?',
        promptHint: 'Focus on structured relationships, foreign keys, uniqueness constraints, and joins.',
        sampleAnswer:
          'Our data is heavily relational—students link to aptitude attempts, solved coding IDs, and interview reports, and we need strict uniqueness on emails and enrollment numbers. PostgreSQL gave us foreign-key cascade deletes, ACID transactions, and JSONB support where nested breakdowns were convenient.',
        whyItWorks:
          'Accurate comparison recognizing both relational integrity and practical flexibility.',
      },
      {
        id: 'stack-q3',
        level: 'Intermediate',
        question: 'Why did you choose REST APIs over GraphQL or gRPC for this project?',
        promptHint: 'Highlight simplicity, HTTP caching/status semantics, and clear endpoint boundaries.',
        sampleAnswer:
          'Our frontend endpoints have straightforward resource actions like login, fetching progress, and submitting code. REST with JSON was simple to inspect in DevTools, avoided extra schema-resolver boilerplate, and made standard HTTP status codes like 401 and 409 crystal clear.',
        whyItWorks:
          'Avoids over-engineering and shows appreciation for simplicity.',
      },
      {
        id: 'stack-q4',
        level: 'Advanced',
        question: 'What is one limitation of your current stack, and when would you switch tools?',
        promptHint: 'Show balanced objectivity about Node.js CPU limits or client bundle growth.',
        sampleAnswer:
          'Node.js is great for I/O-heavy API orchestration, but its single-threaded event loop is not suited for heavy CPU-bound compilation inside the API process itself. That is why we offloaded C++ execution to an isolated sandbox service—and if we added heavy ML inference later, I would isolate it in a dedicated Python/Go worker.',
        whyItWorks:
          'Shows deep awareness of runtime strengths and boundaries.',
      },
    ],
    quizQuestions: [
      {
        id: 'stack-quiz-1',
        question: 'What is the strongest reason to give for choosing PostgreSQL over MongoDB in a student portal?',
        options: [
          'PostgreSQL has nicer font styling',
          'Strong relational integrity, foreign keys, and ACID constraints across linked tables',
          'MongoDB cannot store strings',
          'PostgreSQL requires zero schema planning',
        ],
        correctIndex: 1,
        explanation:
          'Structured multi-table relationships and strict uniqueness constraints play directly to SQL strengths.',
      },
      {
        id: 'stack-quiz-2',
        question: 'What primary advantage does TypeScript add over plain JavaScript in a full-stack app?',
        options: [
          'Faster internet speed',
          'Catching type mismatches and missing properties at compile time',
          'Automatic SQL database creation',
          'Eliminating the need for backend validation',
        ],
        correctIndex: 1,
        explanation:
          'Static types prevent entire classes of undefined-property and contract bugs early.',
      },
      {
        id: 'stack-quiz-3',
        question: 'What is the worst answer to "Why did you choose this framework?"',
        options: [
          'Explaining how its features fit your app’s state and routing needs',
          '"Everyone else was using it / the tutorial used it"',
          'Comparing its trade-offs against one alternative',
          'Citing maintainability and ecosystem support',
        ],
        correctIndex: 1,
        explanation: 'Always connect tool selection to engineering requirements and trade-offs.',
      },
      {
        id: 'stack-quiz-4',
        question: 'Why should Node.js/Express offload CPU-heavy tasks like compiling untrusted code?',
        options: [
          'To keep the event loop responsive and isolate untrusted execution safely',
          'Because Node.js cannot make HTTP calls',
          'Because JSON files cannot hold code',
          'To increase browser memory usage',
        ],
        correctIndex: 0,
        explanation:
          'Heavy CPU work blocks the Node event loop and running untrusted code in-process is a severe security risk.',
      },
    ],
  },
  {
    id: 'database-design',
    track: 'Project',
    order: 5,
    title: 'Database Design',
    estimatedTime: '18 mins',
    shortDescription:
      'Explain your tables, primary/foreign keys, normalization, indexing choices, and query efficiency.',
    overview: {
      meaning:
        'Walking interviewers through your ER model, schema constraints, indexes, and how your tables evolve safely.',
      whyAsked:
        'Application bugs often stem from poor data modeling—duplicate rows, slow scans, or broken references.',
      whatToLearn: [
        'Explain primary keys, foreign keys (`ON DELETE CASCADE`), and composite keys.',
        'Justify where you normalized tables vs. used JSONB columns intentionally.',
        'Identify which columns need indexes for your app’s main queries.',
      ],
    },
    studySections: [
      {
        title: 'Schema Structure, Constraints, and Indexes',
        summary: 'Design tables so invalid states cannot even be saved.',
        subsections: [
          {
            heading: 'Database-Level Integrity',
            explanation:
              'Enforce uniqueness (`email_normalized UNIQUE`), `CHECK` constraints, and foreign keys in the schema rather than hoping application code never slips up.',
          },
          {
            heading: 'Indexing Common Access Patterns',
            explanation:
              'If your dashboard constantly queries recent attempts for one student (`WHERE student_id = ? ORDER BY attempt_timestamp DESC`), add a composite index on `(student_id, attempt_timestamp DESC)` to prevent full table scans.',
          },
        ],
      },
    ],
    importantQuestions: [
      {
        id: 'dbdesign-q1',
        level: 'Beginner',
        question: 'Describe the main tables and relationships in your project’s database.',
        promptHint: 'List core entities, primary keys, and 1-to-many / many-to-many foreign keys.',
        sampleAnswer:
          'We have a central `students` table with `id` as the primary key and unique normalized email/enrollment columns. Child progress tables—like `student_aptitude_attempts`, `student_solved_coding_questions`, and `student_interview_reports`—hold `student_id` as a foreign key referencing `students(id)` with `ON DELETE CASCADE`.',
        whyItWorks:
          'Clear relational map with explicit integrity guarantees.',
      },
      {
        id: 'dbdesign-q2',
        level: 'Intermediate',
        question: 'How did you prevent duplicate records, such as saving the same solved problem twice?',
        promptHint: 'Explain composite primary keys or unique constraints + idempotent upserts.',
        sampleAnswer:
          'In the solved coding table, we used a composite primary key `(student_id, problem_id)` and performed an idempotent upsert (`onConflict: student_id,problem_id`). Even if a student submits the same question twice or retries after a network hiccup, the database guarantees exactly one solved record.',
        whyItWorks:
          'Composite PK + idempotent upsert is an ideal production pattern.',
      },
      {
        id: 'dbdesign-q3',
        level: 'Intermediate',
        question: 'Where did you use JSON/JSONB versus separate normalized columns, and why?',
        promptHint: 'Keep queryable/filterable fields as typed columns and semi-structured payloads in JSONB.',
        sampleAnswer:
          'Fields we filter, sort, or constrain—like `student_id`, `score_percent`, and `attempt_timestamp`—live in typed relational columns so indexes and `CHECK` constraints work directly on them. Nested per-question diagnostic breakdowns live in a `JSONB` column because they are always fetched and displayed alongside the attempt summary.',
        whyItWorks:
          'Pragmatic hybrid modeling widely used in modern PostgreSQL apps.',
      },
      {
        id: 'dbdesign-q4',
        level: 'Advanced',
        question: 'Which queries in your project could become slow at 100,000 rows, and how do indexes help?',
        promptHint: 'Name a real query (`WHERE` + `ORDER BY`) and match it with a composite B-tree index.',
        sampleAnswer:
          'Loading a student’s attempt history sorted newest-first filters by `student_id` and sorts by `attempt_timestamp DESC`. Without an index, PostgreSQL scans every student’s rows. Adding a composite index `(student_id, attempt_timestamp DESC)` narrows the lookup straight to that student’s pre-sorted entries in logarithmic time.',
        whyItWorks:
          'Connects actual app query patterns directly to index column order.',
      },
    ],
    quizQuestions: [
      {
        id: 'dbdesign-quiz-1',
        question: 'What does `ON DELETE CASCADE` on a foreign key accomplish?',
        options: [
          'Prevents inserting new rows',
          'Automatically deletes dependent child rows when the parent student row is deleted',
          'Encrypts passwords automatically',
          'Deletes the entire table on every update',
        ],
        correctIndex: 1,
        explanation:
          'Cascade deletes keep the database free of orphaned child records when a parent row is removed.',
      },
      {
        id: 'dbdesign-quiz-2',
        question: 'Which primary key best prevents duplicate `(student_id, problem_id)` entries?',
        options: [
          'Auto-increment integer only with no uniqueness rule',
          'Composite primary key `(student_id, problem_id)`',
          'Storing comma-separated IDs in a text field',
          'Checking only in React state',
        ],
        correctIndex: 1,
        explanation:
          'A composite primary key enforces uniqueness directly in the database engine.',
      },
      {
        id: 'dbdesign-quiz-3',
        question: 'Why normalize email into a lowercase column (`email_normalized UNIQUE`)?',
        options: [
          'To make emails shorter',
          'To prevent duplicate registrations differing only by letter casing (`User@x.com` vs `user@x.com`)',
          'Because SQL cannot store uppercase letters',
          'To hide user emails',
        ],
        correctIndex: 1,
        explanation:
          'Case-normalized unique constraints block duplicate accounts with mixed-case email variations.',
      },
      {
        id: 'dbdesign-quiz-4',
        question: 'When is a composite index `(student_id, attempt_timestamp DESC)` most useful?',
        options: [
          'When querying all rows regardless of student',
          'When frequently fetching one student’s attempts ordered by newest timestamp',
          'When the table only has 3 rows forever',
          'Instead of having a primary key',
        ],
        correctIndex: 1,
        explanation:
          'Leading with the equality filter column (`student_id`) and trailing with the sort column optimizes student history queries.',
      },
    ],
  },
  {
    id: 'individual-contribution',
    track: 'Project',
    order: 6,
    title: 'Individual Contribution',
    estimatedTime: '12 mins',
    shortDescription:
      'Isolate your exact technical ownership, commits, modules, and problem-solving inside group projects.',
    overview: {
      meaning:
        'Clarifying what YOU personally designed, coded, integrated, and tested within a multi-person college project.',
      whyAsked:
        'Panels frequently encounter students who claim credit for work done entirely by a teammate; deep follow-ups expose vague answers quickly.',
      whatToLearn: [
        'Use "I" accurately for your own modules and "we" only for shared planning.',
        'Be ready to explain exact functions, edge cases, and schemas inside your own part.',
        'Respect teammates’ work without exaggerating your scope.',
      ],
    },
    studySections: [
      {
        title: 'Mapping Your Exact Slice of Ownership',
        summary: 'Prepare crisp boundaries before walking into any technical round.',
        subsections: [
          {
            heading: 'Owned Modules vs. Shared Integration',
            explanation:
              'State the split clearly: e.g., "In our 3-person team, I owned authentication, database schema, and the evaluation API; another teammate owned frontend charts; the third built PDF export." Then trace how you defined shared interfaces between them.',
          },
        ],
      },
    ],
    importantQuestions: [
      {
        id: 'contrib-q1',
        level: 'Beginner',
        question: 'In this group project, what parts did you personally write?',
        promptHint: 'Give a clean breakdown by module/layer without claiming the entire app if it was a team effort.',
        sampleAnswer:
          'Out of our 3-member team, I owned the backend Express API routes, PostgreSQL schema, and the frontend state sync for user login and progress saving. My two teammates built the landing page layout and visual charts, and we collaborated together on testing the final integration.',
        whyItWorks:
          'Transparent, credible, and invites deep questions on the modules you actually know best.',
      },
      {
        id: 'contrib-q2',
        level: 'Intermediate',
        question: 'How did your code integrate with your teammates’ modules?',
        promptHint: 'Explain API contracts, shared TypeScript types, Git branches, or PR reviews.',
        sampleAnswer:
          'Before splitting work, we agreed on exact JSON request/response shapes in a shared TypeScript types file. That let frontend work proceed with predictable structures while I implemented the real database endpoints, and we merged through feature branches to avoid overwriting each other’s changes.',
        whyItWorks:
          'Demonstrates real team engineering workflow (interface contracts + Git branching).',
      },
      {
        id: 'contrib-q3',
        level: 'Intermediate',
        question: 'Can you explain a bug in a teammate’s module that depended on your API?',
        promptHint: 'Show cross-module understanding and helpful debugging rather than blame.',
        sampleAnswer:
          'On the dashboard chart, test dates looked unsorted initially because the frontend expected oldest-first order while my API returned newest-first for the history table. Once we spotted it together, we kept the API deterministic and reversed a shallow copy in the chart mapper without mutating state.',
        whyItWorks:
          'Proves you understand both sides of the boundary and avoid mutating shared arrays.',
      },
      {
        id: 'contrib-q4',
        level: 'Advanced',
        question: 'If you had to rebuild this entire project solo from scratch, which part would take the most care?',
        promptHint: 'Shows realistic estimation and appreciation for areas outside your primary module.',
        sampleAnswer:
          'While I could rebuild the API and SQL layer quickly, responsive state coordination across timed quizzes and accessibility details on complex forms would take the most care—working closely with my frontend teammate taught me not to underestimate UI edge states like loading locks and keyboard escape handling.',
        whyItWorks:
          'Balanced engineering perspective respecting full-stack complexity.',
      },
    ],
    quizQuestions: [
      {
        id: 'contrib-quiz-1',
        question: 'What happens if you claim credit for a module written entirely by your teammate?',
        options: [
          'You always get extra points',
          'Targeted follow-up questions expose the gap immediately and hurt credibility',
          'Interviewers never ask follow-ups about code',
          'Nothing changes',
        ],
        correctIndex: 1,
        explanation:
          'Technical interviewers dig 2–3 layers deep; honesty about your real contribution builds trust.',
      },
      {
        id: 'contrib-quiz-2',
        question: 'How can two teammates work on frontend and backend in parallel without constant blocking?',
        options: [
          'Wait until backend is 100% done before starting frontend',
          'Agree upfront on typed API request/response contracts',
          'Edit the exact same file simultaneously without Git',
          'Skip integration until 5 minutes before grading',
        ],
        correctIndex: 1,
        explanation: 'Clear API contracts let both sides build cleanly in parallel.',
      },
      {
        id: 'contrib-quiz-3',
        question: 'Which pronoun phrasing best answers "What did you build?"',
        options: [
          '"We kind of did everything together"',
          '"I designed X and Y, while my teammate handled Z"',
          '"Nobody remembers who wrote what"',
          '"Someone else handled all the hard parts"',
        ],
        correctIndex: 1,
        explanation: 'Explicitly naming your owned parts gives interviewers clarity.',
      },
      {
        id: 'contrib-quiz-4',
        question: 'Why mention Git branches or code reviews when discussing group work?',
        options: [
          'To sound trendy',
          'It proves real collaborative engineering workflow and conflict prevention',
          'Because Git replaces databases',
          'Only senior architects use Git',
        ],
        correctIndex: 1,
        explanation: 'Version-control discipline translates directly to workplace readiness.',
      },
    ],
  },
  {
    id: 'challenges-and-solutions',
    track: 'Project',
    order: 7,
    title: 'Challenges and Solutions',
    estimatedTime: '18 mins',
    shortDescription:
      'Walk through tough real-world bugs, race conditions, or performance hurdles and how you debugged them.',
    overview: {
      meaning:
        'Sharing a concrete technical obstacle encountered during development, how you diagnosed the root cause, and how you verified the fix.',
      whyAsked:
        'Everyone can build happy paths; real engineering ability shows up when things fail silently or behave unpredictably.',
      whatToLearn: [
        'Follow Symptom → Hypothesis/Diagnosis → Root Cause → Fix → Verification.',
        'Avoid trivial bugs like "I forgot a semicolon."',
        'Pick one challenge with genuine logic, state, data, or integration depth.',
      ],
    },
    studySections: [
      {
        title: 'Structuring Strong Debugging Stories',
        summary: 'Show systematic root-cause analysis instead of random trial and error.',
        subsections: [
          {
            heading: 'Symptom → Diagnosis → Fix → Prevention',
            explanation:
              'Describe how the bug manifested, which logs/debugger/minimal repro confirmed the cause, why your chosen fix worked permanently, and what guardrails prevent regression.',
            example: {
              label: 'Debugging Story Example',
              content:
                '"Local JSON writes occasionally corrupted under rapid concurrent registrations. I reproduced it with parallel requests, isolated the unsynchronized read-modify-write race, and added an async mutex plus atomic temp-file rename (`write` → `renameSync`) so partial writes never corrupt user records."',
            },
          },
        ],
      },
    ],
    importantQuestions: [
      {
        id: 'chal-q1',
        level: 'Beginner',
        question: 'What was the hardest bug you encountered in your project, and how did you fix it?',
        promptHint: 'Pick a real logic, API, or state bug and explain how you narrowed it down.',
        sampleAnswer:
          'When integrating our C++ sandbox runner, programs with `scanf("%d %d", &a, &b)` failed whenever students did not click into the input box cleanly or left trailing whitespace. I inspected the exact JSON payload sent to the sandbox and realized our client was trimming or dropping newlines unexpectedly. Preserving raw stdin verbatim and checking exit/status codes separately fixed input parsing across both `cin` and `scanf`.',
        whyItWorks:
          'Concrete symptom, clean inspection step, and permanent fix.',
      },
      {
        id: 'chal-q2',
        level: 'Intermediate',
        question: 'Describe a performance or data-consistency issue you solved.',
        promptHint: 'Discuss race conditions, duplicate writes, N+1 queries, or stale state.',
        sampleAnswer:
          'Initially, refreshing or clicking Back after viewing a dashboard sub-route reset the page to home because our state lived only in React memory. I fixed it by parsing `window.location.pathname` on boot, updating URLs via `history.pushState`, and listening to `popstate` events so browser Back/Forward always stays synchronized.',
        whyItWorks:
          'Addresses a subtle stateful SPA issue cleanly.',
      },
      {
        id: 'chal-q3',
        level: 'Intermediate',
        question: 'How do you approach debugging when an API returns a 500 error with no obvious frontend clue?',
        promptHint: 'Walk from Network tab → payload/status → server logs → minimal isolated reproduction.',
        sampleAnswer:
          'I check the browser Network tab first to verify the exact request URL, headers, and payload sent. Next, I inspect the server terminal logs to trace which line or database query threw. Finally, I reproduce the failing call with a small `curl` or test script so I can verify the fix deterministically.',
        whyItWorks:
          'Methodical full-stack debugging process.',
      },
      {
        id: 'chal-q4',
        level: 'Advanced',
        question: 'Tell me about a time your first attempted fix did not work—what did you do next?',
        promptHint: 'Show iterative hypothesis testing and willingness to question assumptions.',
        sampleAnswer:
          'When an aptitude timer drifted slightly while switching browser tabs, my first fix tried subtracting 1 every `setInterval(1000)` tick, which still lagged when browsers throttled background tabs. Realizing intervals aren’t guaranteed exact, I switched to computing remaining time from `Date.now()` against a fixed end timestamp, making the timer accurate even across tab switches.',
        whyItWorks:
          'Classic engineering insight: fixing the root model instead of patching symptoms.',
      },
    ],
    quizQuestions: [
      {
        id: 'chal-quiz-1',
        question: 'Which bug story is LEAST impressive in a project interview?',
        options: [
          'Fixing a race condition in concurrent file/DB writes',
          '"I misspelled a variable name and fixed the typo after 5 minutes"',
          'Fixing timer drift by comparing timestamps instead of counting ticks',
          'Debugging a silent CORS/auth header mismatch via Network logs',
        ],
        correctIndex: 1,
        explanation:
          'Simple typos do not showcase your diagnostic depth; choose bugs involving logic, data, state, or integration.',
      },
      {
        id: 'chal-quiz-2',
        question: 'What step should happen BEFORE applying a fix to a hard bug?',
        options: [
          'Rewrite the whole file blindly',
          'Reproduce and isolate the actual root cause using logs or minimal test inputs',
          'Delete test cases that fail',
          'Restart your laptop 5 times',
        ],
        correctIndex: 1,
        explanation: 'Reproducing and isolating the root cause prevents guesswork and side-effect bugs.',
      },
      {
        id: 'chal-quiz-3',
        question: 'Why does `Date.now()` comparison beat `remaining--` inside `setInterval(1000)` for timers?',
        options: [
          'It looks longer',
          'Browsers throttle background timers, whereas comparing against an end timestamp stays drift-free',
          '`setInterval` does not exist in React',
          'It reduces database size',
        ],
        correctIndex: 1,
        explanation: 'Wall-clock timestamp diffs remain accurate even when timer callbacks are delayed.',
      },
      {
        id: 'chal-quiz-4',
        question: 'What closes a strong debugging story?',
        options: [
          'Stopping after saying "eventually it worked"',
          'Explaining how you verified the fix and prevented regressions',
          'Changing the subject',
          'Blaming the compiler',
        ],
        correctIndex: 1,
        explanation: 'Verification closes the loop and proves thoroughness.',
      },
    ],
  },
  {
    id: 'future-improvements',
    track: 'Project',
    order: 8,
    title: 'Future Improvements',
    estimatedTime: '12 mins',
    shortDescription:
      'Discuss realistic next iterations: scalability, testing, security hardening, and UX polish.',
    overview: {
      meaning:
        'Explaining what you would refactor, scale, or add if given more time or 10x user traffic.',
      whyAsked:
        'Tests architectural foresight and awareness that software is never truly "finished"—separating realistic priorities from random wishlists.',
      whatToLearn: [
        'Prioritize engineering improvements: automated tests, caching/indexing, async queues, observability.',
        'Connect improvements to real bottlenecks in your current design.',
        'Avoid unrealistic sci-fi ideas ("add blockchain and AI everything").',
      ],
    },
    studySections: [
      {
        title: 'Engineering Priorities Beyond v1',
        summary: 'Think across Reliability, Scale, Security, and User Experience.',
        subsections: [
          {
            heading: 'What Interviewers Love Hearing',
            explanation:
              'Mentioning end-to-end automated test suites, rate limiting on auth/execution routes, database connection pooling/caching for read-heavy endpoints, or asynchronous job queues shows genuine production thinking.',
          },
        ],
      },
    ],
    importantQuestions: [
      {
        id: 'future-q1',
        level: 'Beginner',
        question: 'If you had two more months on this project, what would you improve first?',
        promptHint: 'Pick 2–3 grounded engineering improvements prioritized by impact.',
        sampleAnswer:
          'First, I would add automated integration tests covering login, authorization boundaries, and quiz submission edge cases so future edits never break existing flows. Second, I would add API rate limiting on login and code-execution routes to protect against abuse. Third, I would add a spaced-repetition reminder for topics where quiz scores were lowest.',
        whyItWorks:
          'Balances reliability (tests), security (rate limiting), and learner value.',
      },
      {
        id: 'future-q2',
        level: 'Intermediate',
        question: 'What would break first if 5,000 students used your app simultaneously during a campus exam?',
        promptHint: 'Identify real bottlenecks (DB connections, synchronous sandbox calls) and concrete fixes.',
        sampleAnswer:
          'Two things would bottleneck first: synchronous code-judge requests exhausting server connections, and repeated reads of static problem datasets or heavy dashboard aggregations. I would fix that by adding a job queue (like Redis + workers) for code evaluation, caching static question data, and tuning PostgreSQL connection pooling.',
        whyItWorks:
          'Targeted capacity planning tied directly to realistic failure modes.',
      },
      {
        id: 'future-q3',
        level: 'Intermediate',
        question: 'Is there any technical debt in your current codebase you wish you had refactored?',
        promptHint: 'Be candid about an area that could be cleaner without dismissing your whole project.',
        sampleAnswer:
          'Some large React view components handle both presentation and fetch orchestration in one file. Extracting custom hooks or smaller subcomponents would make unit testing and maintenance much cleaner as the app grows.',
        whyItWorks:
          'Shows healthy code hygiene awareness.',
      },
      {
        id: 'future-q4',
        level: 'Advanced',
        question: 'How would you monitor and detect failures silently happening in production after launch?',
        promptHint: 'Discuss structured logging, error tracking, health checks, and latency alerts.',
        sampleAnswer:
          'I would replace plain `console.error` calls with structured JSON request logs carrying correlation IDs, track 5xx rates and P95 latency on critical endpoints like `/api/code/submit`, and configure health checks for both database connectivity and external sandbox availability.',
        whyItWorks:
          'Shows readiness for operating real production software.',
      },
    ],
    quizQuestions: [
      {
        id: 'future-quiz-1',
        question: 'Which future improvement best impresses a backend engineering interviewer?',
        options: [
          'Adding animated rainbow confetti on every button',
          'Adding automated integration tests, rate limiting, and async queues for heavy tasks',
          'Rewriting the entire app in 5 different languages for fun',
          'Saying the app is already 100% perfect',
        ],
        correctIndex: 1,
        explanation:
          'Tests, abuse protection, and async scaling directly solve real production risks.',
      },
      {
        id: 'future-quiz-2',
        question: 'Why should your answer to "What breaks at 10x traffic?" reference specific components?',
        options: [
          'Because generic buzzwords show you haven’t analyzed your own system',
          'To confuse the interviewer',
          'Because databases never bottleneck',
          'So you can skip explaining your architecture',
        ],
        correctIndex: 0,
        explanation: 'Pinpointing actual choke points proves you understand your system deeply.',
      },
      {
        id: 'future-quiz-3',
        question: 'What does acknowledging minor "technical debt" demonstrate?',
        options: [
          'That you wrote unusable code',
          'Engineering maturity—recognizing shortcuts taken for speed and how to clean them up',
          'Lack of confidence',
          'That TypeScript failed',
        ],
        correctIndex: 1,
        explanation: 'Every real codebase trades perfection for delivery speed; knowing where to refactor shows maturity.',
      },
      {
        id: 'future-quiz-4',
        question: 'Which practice catches silent production failures fastest?',
        options: [
          'Waiting for angry student emails',
          'Structured error logging, P95 latency monitoring, and health-check probes',
          'Removing try/catch blocks',
          'Checking the homepage once a month',
        ],
        correctIndex: 1,
        explanation: 'Observability and health probes surface issues before users report them.',
      },
    ],
  },
];
