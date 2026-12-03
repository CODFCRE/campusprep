import { InterviewTopic } from '../../types';

export const HR_INTERVIEW_TOPICS: InterviewTopic[] = [
  {
    id: 'self-introduction',
    track: 'HR',
    order: 1,
    title: 'Self Introduction',
    estimatedTime: '15 mins',
    shortDescription:
      'Deliver a crisp 60–90 second Present–Past–Future pitch tailored to campus engineering placements.',
    overview: {
      meaning:
        'A structured opening summary of your academic background, hands-on technical work, and interest in the role—delivered when an interviewer asks "Tell me about yourself."',
      whyAsked:
        'Interviewers use your introduction to gauge communication clarity, confidence, and which skills or projects they should probe next.',
      whatToLearn: [
        'Use the Present–Past–Future formula without reciting your resume line by line.',
        'Anchor your pitch with 1–2 concrete technical skills and one flagship project.',
        'End with why this specific engineering role aligns with your preparation.',
      ],
    },
    studySections: [
      {
        title: 'The Present–Past–Future Framework',
        summary: 'Keep your introduction structured into three concise 20–30 second parts.',
        subsections: [
          {
            heading: 'Present: Who You Are Today',
            explanation:
              'State your current degree, branch, college, and primary technical focus area (for example, C++, Data Structures, or full-stack web development).',
            keyPoints: [
              'Avoid repeating personal details like parents’ names or school marks unless explicitly asked.',
              'Highlight what you are actively building or practicing this semester.',
            ],
            example: {
              label: 'Opening Example',
              content:
                '"I am a final-year B.Tech Computer Science student at Campus Prep Institute of Technology, focusing on backend development with C++, Node.js, and SQL databases."',
            },
          },
          {
            heading: 'Past: Proof of Skills Through Work',
            explanation:
              'Mention one standout project, internship, or technical milestone with a clear outcome rather than listing ten unrelated buzzwords.',
            keyPoints: [
              'Quantify impact or scope where honest (e.g., solved 150+ DSA problems, built an API handling student registrations).',
              'Use active verbs: designed, implemented, debugged, optimized.',
            ],
          },
          {
            heading: 'Future: Why This Role Next',
            explanation:
              'Connect your background directly to what the hiring team needs from an entry-level engineer or intern.',
            example: {
              label: 'Closing Example',
              content:
                '"I am excited about this Software Engineer role because it lets me apply my C++ and database fundamentals to reliable production systems while learning from experienced mentors."',
            },
          },
        ],
      },
      {
        title: 'Common Mistakes to Avoid',
        summary: 'Eliminate filler habits that weaken first impressions.',
        subsections: [
          {
            heading: 'Over-Long Recitation vs. Natural Delivery',
            explanation:
              'Speaking for 4 minutes loses the panel’s attention, while speaking for 15 seconds leaves no hooks for technical follow-ups.',
            keyPoints: [
              'Target 60 to 90 seconds (roughly 130–170 words).',
              'Maintain steady pacing instead of rushing a memorized script.',
            ],
          },
        ],
      },
    ],
    importantQuestions: [
      {
        id: 'self-intro-q1',
        level: 'Beginner',
        question: 'Tell me about yourself.',
        promptHint: 'Combine your B.Tech branch, key skills, one project, and role interest in ~75 seconds.',
        sampleAnswer:
          'I am a B.Tech CSE student currently in my 7th semester, with strong fundamentals in C++, Data Structures, and SQL. Recently, I built a student placement tracker using React, Node.js, and PostgreSQL where I designed the authentication and test analytics modules. Outside coursework, I regularly practice algorithmic problem solving and participate in team hackathons. I am looking forward to starting my career as a Software Development Engineer where I can contribute to dependable backend and product features.',
        whyItWorks:
          'It follows Present–Past–Future cleanly, drops immediate technical hooks (C++, SQL, authentication, test analytics), and stays concise.',
      },
      {
        id: 'self-intro-q2',
        level: 'Intermediate',
        question: 'Walk me through your journey from your first year of engineering to today.',
        promptHint: 'Show progression: fundamentals in year 1–2, projects in year 3, placement readiness now.',
        sampleAnswer:
          'I started my first year learning C and core programming logic, which helped me build strong debugging habits early on. In my second and third years, I moved into OOP with C++, DBMS, and operating systems while building two full-stack coursework projects to see how classroom theory applies to real users. Over the last few months, I focused on combining timed coding practice with collaborative project reviews so I am ready to contribute smoothly in a team engineering environment.',
        whyItWorks:
          'Demonstrates steady growth, self-awareness, and an engineering mindset rather than random skill hopping.',
      },
      {
        id: 'self-intro-q3',
        level: 'Intermediate',
        question: 'How would your classmates or project teammates describe you?',
        promptHint: 'Pick two professional traits backed by one real project behavior.',
        sampleAnswer:
          'My teammates usually describe me as dependable and calm during debugging sprints. During our 6th-semester capstone project, our API integration broke a day before evaluation, and I systematically checked request logs, isolated a payload mismatch, and helped the frontend teammate patch it on time.',
        whyItWorks:
          'Backups claims with evidence instead of empty adjectives like "hardworking".',
      },
      {
        id: 'self-intro-q4',
        level: 'Advanced',
        question: 'Introduce yourself to a non-technical HR recruiter versus a senior engineering manager.',
        promptHint: 'Explain how you adjust jargon while keeping the core story consistent.',
        sampleAnswer:
          'With an HR recruiter, I emphasize collaboration, adaptability, and user outcomes—for instance, how our team delivered a portal that helped students track mock tests easily. With an engineering manager, I keep the same timeline but swap in technical specifics like schema design, query indexing, and latency reduction.',
        whyItWorks:
          'Shows audience awareness—a hallmark of mature engineering communication.',
      },
    ],
    quizQuestions: [
      {
        id: 'self-intro-quiz-1',
        question: 'What is the ideal duration for a campus placement self-introduction?',
        options: ['15–20 seconds', '60–90 seconds', '4–5 minutes', '8–10 minutes'],
        correctIndex: 1,
        explanation:
          '60 to 90 seconds gives enough time for Present, Past, and Future without losing interviewer engagement.',
      },
      {
        id: 'self-intro-quiz-2',
        question: 'Which item should generally be left OUT of a standard "Tell me about yourself" opening?',
        options: [
          'Your current branch and semester',
          'A concrete technical project you built',
          'Detailed family occupation history',
          'Why you are interested in the engineering role',
        ],
        correctIndex: 2,
        explanation:
          'Campus placements focus on professional and academic readiness; personal family background is unnecessary unless specifically requested.',
      },
      {
        id: 'self-intro-quiz-3',
        question: 'Why should your introduction include at least one specific project or skill?',
        options: [
          'So the interviewer can end the interview early',
          'To provide natural hooks for follow-up questions in your strong areas',
          'To prove you memorized your resume word-for-word',
          'To avoid answering behavioral questions',
        ],
        correctIndex: 1,
        explanation:
          'Mentioning strong projects steers subsequent questions toward topics you know deeply.',
      },
      {
        id: 'self-intro-quiz-4',
        question: 'What is the recommended sequence in the Present–Past–Future structure?',
        options: [
          'Childhood schooling → Hobbies → Expected salary',
          'Current degree & focus → Relevant projects/experience → Alignment with the role',
          'Company history → Favorite subject → Future MBA plans',
          'Only list every programming language ever seen',
        ],
        correctIndex: 1,
        explanation:
          'Starting with your current focus, backing it with past execution, and closing with role fit keeps the narrative logical.',
      },
    ],
  },
  {
    id: 'strengths-and-weaknesses',
    track: 'HR',
    order: 2,
    title: 'Strengths and Weaknesses',
    estimatedTime: '15 mins',
    shortDescription:
      'Present genuine strengths with concrete proof and frame real areas of improvement constructively.',
    overview: {
      meaning:
        'Questions asking about your top capabilities and genuine areas where you are still improving.',
      whyAsked:
        'Recruiters test self-awareness, honesty, and coachability—avoiding fake weaknesses like "I work too hard."',
      whatToLearn: [
        'Pair every strength with a specific coursework or coding example.',
        'Choose a real, non-disqualifying weakness and explain the active steps you take to manage it.',
        'Avoid cliché disguised-strength answers.',
      ],
    },
    studySections: [
      {
        title: 'Framing Authentic Strengths',
        summary: 'Evidence turns generic traits into credible differentiators.',
        subsections: [
          {
            heading: 'The Claim + Evidence Rule',
            explanation:
              'Never just say "I am a fast learner" or "I am good at problem solving." Immediately attach a brief 1–2 sentence incident proving it.',
            example: {
              label: 'Strong Framing',
              content:
                '"One of my key strengths is systematic debugging. When a team C++ parser kept failing edge cases, I wrote small isolated test cases and traced pointer offsets until we fixed the off-by-one bug."',
            },
          },
        ],
      },
      {
        title: 'Framing Constructive Weaknesses',
        summary: 'Show growth mindset without disqualifying yourself for the job.',
        subsections: [
          {
            heading: 'Select → Impact → Corrective System',
            explanation:
              'Pick a genuine technical or workflow habit you noticed (e.g., spending too long perfecting UI polish before testing edge cases, or initial stage fright during presentations) and show the concrete system you now use to counter it.',
            keyPoints: [
              'Never pick a core dealbreaker like "I hate coding" or "I miss every deadline."',
              'Never use fake humblebrags like "I am a perfectionist who works too hard."',
            ],
          },
        ],
      },
    ],
    importantQuestions: [
      {
        id: 'sw-q1',
        level: 'Beginner',
        question: 'What are your greatest strengths?',
        promptHint: 'Pick 2 strengths relevant to engineering roles and attach one short example.',
        sampleAnswer:
          'My biggest strength is breaking ambiguous problems into testable steps. While building our DBMS mini-project, I split the complex registration logic into independent SQL queries and validated each edge case before integrating the UI. My second strength is consistency—I maintain a steady daily study routine across coding and core CS subjects rather than cramming right before tests.',
        whyItWorks:
          'Specific engineering behaviors (decomposition and consistency) immediately signal reliability.',
      },
      {
        id: 'sw-q2',
        level: 'Beginner',
        question: 'What is your biggest weakness?',
        promptHint: 'Share a real skill/habit gap and the concrete steps you are taking to improve.',
        sampleAnswer:
          'Early in my 4th semester, I used to jump straight into coding without mapping out edge cases on paper first, which caused avoidable rework. To fix that, I built a habit of writing 3–4 sample inputs and boundary checks—like empty inputs or overflow values—before touching the keyboard, which significantly cut my debugging time.',
        whyItWorks:
          'Honest, directly relatable to students, and showcases an actionable fix already producing results.',
      },
      {
        id: 'sw-q3',
        level: 'Intermediate',
        question: 'Tell me about a skill you realized you were weak at during a project.',
        promptHint: 'Focus on how feedback or a bottleneck exposed the gap and how you closed it.',
        sampleAnswer:
          'During my first backend project, I realized my SQL join optimization was weak when dashboard queries became noticeably slow on a few thousand rows. I read up on B-tree indexes, checked query execution plans, and added composite indexes on foreign keys, which made the page load near-instantaneous.',
        whyItWorks:
          'Shows technical humility and initiative to learn on the job.',
      },
      {
        id: 'sw-q4',
        level: 'Advanced',
        question: 'How would your weakness affect you in this job, and how will you prevent it?',
        promptHint: 'Acknowledge the risk proactively and describe your safeguard.',
        sampleAnswer:
          'Sometimes I spend extra time researching multiple library options before committing to one approach. In a fast-paced sprint, that could slow down delivery if left unchecked. My safeguard is time-boxing exploration to 45 minutes, writing down the pros and cons, and consulting a mentor or senior teammate early.',
        whyItWorks:
          'Proves professional maturity by connecting personal awareness directly to workplace velocity.',
      },
    ],
    quizQuestions: [
      {
        id: 'sw-quiz-1',
        question: 'Which of the following is the WORST way to answer "What is your biggest weakness?"',
        options: [
          '"I sometimes over-explain technical details, so I now outline 3 key points beforehand."',
          '"I am a perfectionist and I care too much about my work."',
          '"I struggled with dynamic programming initially, so I practice two medium problems weekly."',
          '"I used to hesitate asking clarifying questions early, so I now confirm requirements upfront."',
        ],
        correctIndex: 1,
        explanation:
          '"Perfectionist / work too hard" sounds insincere and signals a lack of genuine self-reflection.',
      },
      {
        id: 'sw-quiz-2',
        question: 'What makes a strength claim believable in an HR interview?',
        options: [
          'Repeating the adjective three times',
          'Backing it with a specific past example or measurable behavior',
          'Claiming to have no weaknesses',
          'Listing 10 strengths at once',
        ],
        correctIndex: 1,
        explanation: 'A brief real example validates your claim and makes your answer memorable.',
      },
      {
        id: 'sw-quiz-3',
        question: 'What should ALWAYS follow after stating a genuine weakness?',
        options: [
          'Blaming a teammate or professor',
          'Changing the topic quickly',
          'Describing the concrete action or habit you use to improve it',
          'Saying you cannot fix it',
        ],
        correctIndex: 2,
        explanation: 'Showing active corrective steps demonstrates coachability and growth mindset.',
      },
      {
        id: 'sw-quiz-4',
        question: 'Which weakness is unsafe to state for an SDE role?',
        options: [
          'Public speaking nervousness in large auditoriums',
          'Needing more hands-on practice with cloud deployment tools',
          'Disliking teamwork and ignoring code reviews',
          'Used to spend too long on initial UI styling before core logic',
        ],
        correctIndex: 2,
        explanation:
          'Refusing teamwork and code reviews directly disqualifies a candidate from collaborative software teams.',
      },
    ],
  },
  {
    id: 'career-goals',
    track: 'HR',
    order: 3,
    title: 'Career Goals',
    estimatedTime: '12 mins',
    shortDescription:
      'Articulate realistic short-term and long-term engineering goals that align with campus hiring.',
    overview: {
      meaning:
        'Questions like "Where do you see yourself in 3 to 5 years?" assess ambition, stability, and role alignment.',
      whyAsked:
        'Companies invest months training campus hires; they want to know you intend to grow as an engineer rather than leaving immediately.',
      whatToLearn: [
        'Break goals into Short-Term (first 1–2 years) and Long-Term (3–5 years).',
        'Focus on mastering engineering craft, ownership, and mentoring.',
        'Avoid vague answers ("become CEO") or conflicting plans ("leaving in 6 months for an unrelated degree").',
      ],
    },
    studySections: [
      {
        title: 'Short-Term vs. Long-Term Alignment',
        summary: 'Connect your first two years directly to learning and contribution.',
        subsections: [
          {
            heading: 'Years 1–2: Execution & Reliability',
            explanation:
              'Your short-term goal as a B.Tech graduate should center on writing clean production code, absorbing team engineering standards, and owning small-to-medium modules end-to-end.',
          },
          {
            heading: 'Years 3–5: Architecture & Mentorship',
            explanation:
              'Your medium-to-long-term goal should reflect deeper system design ownership, cross-team collaboration, and mentoring newer campus recruits.',
            example: {
              label: 'Balanced 3–5 Year Statement',
              content:
                '"In the first year, I want to become reliable on the team’s core codebase and shipping cycle. Over 3 to 5 years, I aim to grow into a senior engineer who designs scalable services and mentors incoming interns."',
            },
          },
        ],
      },
    ],
    importantQuestions: [
      {
        id: 'goals-q1',
        level: 'Beginner',
        question: 'Where do you see yourself in the next 3 to 5 years?',
        promptHint: 'Split clearly into immediate learning goals and 3–5 year ownership goals.',
        sampleAnswer:
          'In the first 1 to 2 years, my goal is to master the engineering standards of the team, ship dependable features, and get strong feedback from code reviews. Within 3 to 5 years, I see myself taking ownership of larger system modules, contributing to architectural trade-offs, and mentoring new campus hires as a strong Software Engineer.',
        whyItWorks:
          'Realistic, growth-oriented, and shows long-term commitment to engineering depth.',
      },
      {
        id: 'goals-q2',
        level: 'Intermediate',
        question: 'What are your short-term career goals right after graduation?',
        promptHint: 'Highlight smooth transition from academic coding to production engineering.',
        sampleAnswer:
          'Right after graduation, I want to transition from writing academic assignments to maintaining real production software—learning automated testing, deployment pipelines, and debugging live user issues quickly under experienced engineers.',
        whyItWorks:
          'Demonstrates practical awareness of what differentiates industry work from college projects.',
      },
      {
        id: 'goals-q3',
        level: 'Intermediate',
        question: 'Do you have plans for higher studies like an MS or MBA soon?',
        promptHint: 'Be honest and clear about your immediate multi-year commitment to industry work.',
        sampleAnswer:
          'Right now, my priority is gaining hands-on industry experience and solving real engineering problems full-time. I want to build strong practical depth for the next several years before ever considering part-time specialization.',
        whyItWorks:
          'Reassures the recruiter that you are committed to contributing in the role you are interviewing for.',
      },
      {
        id: 'goals-q4',
        level: 'Advanced',
        question: 'How does this specific role help you achieve your long-term goals?',
        promptHint: 'Link company scale/domain directly to skills you want to build.',
        sampleAnswer:
          'Because your engineering teams work on high-volume customer workflows with structured mentorship for fresh graduates, starting here lets me learn testing discipline, performance tuning, and collaborative design reviews early—the exact foundation needed to grow into a reliable technical lead over time.',
        whyItWorks:
          'Shows mutual fit: both you and the company benefit from your growth.',
      },
    ],
    quizQuestions: [
      {
        id: 'goals-quiz-1',
        question: 'What do interviewers primarily check when asking "Where do you see yourself in 5 years?"',
        options: [
          'Whether you can predict exact job titles',
          'Motivation, realistic career trajectory, and alignment with the company',
          'Your target salary in 5 years',
          'Whether you want to leave engineering immediately',
        ],
        correctIndex: 1,
        explanation:
          'Interviewers look for realistic growth plans that fit within an engineering career path at the organization.',
      },
      {
        id: 'goals-quiz-2',
        question: 'Which short-term goal is strongest for a fresh B.Tech candidate?',
        options: [
          'Managing a 50-person department in month two',
          'Becoming an expert in the codebase, shipping tested features, and learning from reviews',
          'Working completely alone without team interaction',
          'Switching domains after 3 months',
        ],
        correctIndex: 1,
        explanation:
          'Strong freshers focus first on execution quality, learning team practices, and reliability.',
      },
      {
        id: 'goals-quiz-3',
        question: 'Which detail helps make a 3–5 year goal sound authentic?',
        options: [
          'Mentioning specific engineering responsibilities like module ownership and mentoring',
          'Using generic phrases like "I want to be successful and rich"',
          'Saying you have never thought about the future',
          'Promising to work 16 hours every day',
        ],
        correctIndex: 0,
        explanation: 'Concrete responsibilities show you understand how engineering careers progress.',
      },
      {
        id: 'goals-quiz-4',
        question: 'What should you emphasize if asked about higher studies during a full-time placement drive?',
        options: [
          'That you already paid an admissions deposit to leave in 6 months',
          'Your commitment to gaining full-time industry experience and growing in the role',
          'Refuse to answer the question',
          'Say engineering jobs are just a backup',
        ],
        correctIndex: 1,
        explanation:
          'Employers want confidence that selected graduates intend to join and invest in the role.',
      },
    ],
  },
  {
    id: 'why-should-we-hire-you',
    track: 'HR',
    order: 4,
    title: 'Why Should We Hire You?',
    estimatedTime: '15 mins',
    shortDescription:
      'Build a persuasive value pitch matching your verified technical skills and mindset to the job description.',
    overview: {
      meaning:
        'A direct prompt asking you to summarize why you stand out among fellow campus applicants.',
      whyAsked:
        'Tests whether you understand the job requirements and can synthesize your strengths without arrogance.',
      whatToLearn: [
        'Use a 3-pillar structure: Technical Readiness + Execution Proof + Team Adaptability.',
        'Map points directly to the target role (SDE, Analyst, Systems Engineer).',
        'Stay confident and evidence-based rather than pleading or boasting.',
      ],
    },
    studySections: [
      {
        title: 'The 3-Pillar Value Pitch',
        summary: 'Give the interviewer three clear, distinct reasons in under a minute.',
        subsections: [
          {
            heading: 'Pillar 1: Core Role Readiness',
            explanation:
              'Reference the exact languages, CS fundamentals, or problem-solving practice listed in the job description.',
          },
          {
            heading: 'Pillar 2: Proven Ownership',
            explanation:
              'Point to a project or problem where you did not stop at tutorials—you built, debugged, and shipped a complete solution.',
          },
          {
            heading: 'Pillar 3: Fast Ramp-Up Attitude',
            explanation:
              'Demonstrate how you pick up unfamiliar tools quickly and collaborate cleanly with teammates.',
            example: {
              label: 'Value Summary Example',
              content:
                '"Three reasons: first, my C++ and SQL fundamentals match your backend stack; second, I have already built and debugged end-to-end projects under deadlines; and third, I adapt quickly when learning new codebases."',
            },
          },
        ],
      },
    ],
    importantQuestions: [
      {
        id: 'hire-q1',
        level: 'Beginner',
        question: 'Why should we hire you over other candidates with a similar CGPA?',
        promptHint: 'Highlight hands-on execution, debugging depth, and adaptability without putting peers down.',
        sampleAnswer:
          'While many students share similar coursework, I combine strong C++, DSA, and DBMS fundamentals with hands-on project execution. Beyond writing code that compiles, I actively test edge cases, document API endpoints, and enjoy debugging complex issues with teammates. That balance means I can ramp up smoothly on real team tasks from early on.',
        whyItWorks:
          'Focuses purely on your own positive evidence without criticizing other applicants.',
      },
      {
        id: 'hire-q2',
        level: 'Intermediate',
        question: 'What unique value can a fresh graduate like you bring to our engineering team?',
        promptHint: 'Pair fresh curiosity and foundational rigor with hunger to learn best practices.',
        sampleAnswer:
          'As a fresh graduate, I bring strong up-to-date CS fundamentals, energy to tackle foundational engineering work like test automation and bug triage, and zero rigid habits—making it easy for me to adopt your team’s architecture and coding standards right away.',
        whyItWorks:
          'Frames fresher status as an asset (coachability + foundation) rather than an apology.',
      },
      {
        id: 'hire-q3',
        level: 'Intermediate',
        question: 'You have not worked in industry yet—why should we trust you with production tasks?',
        promptHint: 'Show disciplined engineering habits developed in projects, version control, and testing.',
        sampleAnswer:
          'Even in university projects, I practiced industry-style discipline: using Git branches, writing modular functions, validating inputs server-side, and testing edge cases before demos. Paired with structured code reviews from your team, those habits help prevent careless production mistakes.',
        whyItWorks:
          'Bridges the campus-to-industry gap through concrete engineering practices.',
      },
      {
        id: 'hire-q4',
        level: 'Advanced',
        question: 'If hired, what would you focus on in your first 90 days?',
        promptHint: 'Days 1–30 learn & set up, Days 31–60 ship small fixes/features, Days 61–90 own an area.',
        sampleAnswer:
          'In the first 30 days, I would focus on setting up the dev environment, reading architecture docs, and closing small starter bugs to learn team workflows. By days 31 to 60, I aim to deliver small well-tested features independently and absorb code review feedback. By day 90, I want to be a dependable contributor who takes clear ownership of assigned sprint tasks.',
        whyItWorks:
          'A realistic 30-60-90 mindset shows uncommon readiness for an entry-level candidate.',
      },
    ],
    quizQuestions: [
      {
        id: 'hire-quiz-1',
        question: 'What is the strongest tone when answering "Why should we hire you?"',
        options: [
          'Desperate ("Please give me a chance, I really need a job")',
          'Arrogant ("I am much smarter than everyone else in my class")',
          'Evidence-based and confident ("My skills and project work match what your team needs")',
          'Indifferent ("Either way is fine with me")',
        ],
        correctIndex: 2,
        explanation:
          'Confident, factual alignment with the role requirements is persuasive and professional.',
      },
      {
        id: 'hire-quiz-2',
        question: 'How should you compare yourself to other campus candidates?',
        options: [
          'Point out flaws in your classmates',
          'Highlight your verified skills, projects, and habits without criticizing peers',
          'Say you have never met other candidates',
          'Claim your CGPA is the only metric that matters',
        ],
        correctIndex: 1,
        explanation: 'Focus strictly on your strengths and proof rather than putting others down.',
      },
      {
        id: 'hire-quiz-3',
        question: 'Which approach helps make your answer memorable?',
        options: [
          'Using a clear 3-point structure linking skills, execution, and adaptability',
          'Reading your entire resume word-for-word',
          'Giving a one-word answer',
          'Talking only about sports hobbies',
        ],
        correctIndex: 0,
        explanation: 'A concise 3-pillar summary is easy for interviewers to recall in debriefs.',
      },
      {
        id: 'hire-quiz-4',
        question: 'What does a 30-60-90 day perspective demonstrate?',
        options: [
          'You expect a promotion in 90 days',
          'You understand how new engineers ramp up systematically on a team',
          'You refuse to take training',
          'You already know the company’s private code',
        ],
        correctIndex: 1,
        explanation:
          'Showing a phased ramp-up plan (learn → contribute → own) reflects high professional maturity.',
      },
    ],
  },
  {
    id: 'teamwork-and-leadership',
    track: 'HR',
    order: 5,
    title: 'Teamwork and Leadership',
    estimatedTime: '18 mins',
    shortDescription:
      'Use the STAR method to showcase collaboration, ownership, and leadership during college projects or clubs.',
    overview: {
      meaning:
        'Behavioral questions assessing how you share credit, coordinate tasks, support teammates, and take initiative without authority.',
      whyAsked:
        'Software engineering is a team sport; solo coders who cannot communicate or support peers hurt team velocity.',
      whatToLearn: [
        'Use STAR (Situation, Task, Action, Result) with 60%+ focus on your specific Actions.',
        'Distinguish between "we did" and "I specifically did".',
        'Show leadership as enabling the team, not bossing people around.',
      ],
    },
    studySections: [
      {
        title: 'Mastering STAR for Team Stories',
        summary: 'Structure behavioral stories cleanly so interviewers follow your personal contribution.',
        subsections: [
          {
            heading: 'S & T (20%) → A (60%) → R (20%)',
            explanation:
              'Keep the Situation and Task brief (2–3 sentences). Spend most of your answer explaining the exact steps YOU took to unblock teammates, divide work, or align milestones.',
            keyPoints: [
              'Say "I coordinated the API contract" instead of "We somehow finished it."',
              'Include the tangible Result (project delivered on time, zero integration errors at demo).',
            ],
          },
          {
            heading: 'Leadership Without a Formal Title',
            explanation:
              'You do not need to be a club president to show leadership. Stepping up when a team is stuck, organizing shared Git repos, or helping a struggling teammate learn a module all count as strong leadership.',
          },
        ],
      },
    ],
    importantQuestions: [
      {
        id: 'team-q1',
        level: 'Beginner',
        question: 'Tell me about a successful team project you worked on. What was your role?',
        promptHint: 'Give quick context, clearly isolate your own tasks, and state the final outcome.',
        sampleAnswer:
          'In our 5th-semester 4-person web application project (Situation), we needed to build an attendance and quiz portal in four weeks (Task). I volunteered to design the database schema and REST APIs, wrote clear endpoint documentation for the two frontend teammates, and set up daily 10-minute check-ins so UI and backend stayed synced (Action). As a result, we integrated everything two days early and earned top marks in the lab evaluation (Result).',
        whyItWorks:
          'Clean STAR pacing with concrete collaboration habits (API docs, check-ins) and personal ownership.',
      },
      {
        id: 'team-q2',
        level: 'Intermediate',
        question: 'Describe a time you stepped up to lead a team when things were disorganized.',
        promptHint: 'Show how you brought clarity, fair task division, and calm execution.',
        sampleAnswer:
          'During a 24-hour college hackathon, our 3-member team spent the first three hours debating features without writing code. I stepped in and suggested we list our must-have MVP features on a whiteboard, divide them by strength—UI, backend, and pitch—and set 4-hour milestones. Everyone agreed, we kept scope focused, and we shipped a working live prototype before judging.',
        whyItWorks:
          'Illustrates practical leadership through clarity and consensus rather than authority.',
      },
      {
        id: 'team-q3',
        level: 'Intermediate',
        question: 'How do you handle working with a teammate who has a very different pace or style from yours?',
        promptHint: 'Emphasize empathy, clear interfaces/contracts, and constructive support.',
        sampleAnswer:
          'When paired with a teammate who preferred slower, detail-heavy exploration while I liked prototyping quickly, I suggested we agree upfront on shared interfaces—such as exact function signatures and deadlines for integration. That gave them space to work thoroughly without blocking my progress, and we reviewed each other’s code smoothly.',
        whyItWorks:
          'Demonstrates adaptability and technical coordination.',
      },
      {
        id: 'team-q4',
        level: 'Advanced',
        question: 'Tell me about a time you helped a teammate succeed even though it was not your assigned task.',
        promptHint: 'Highlight team-first ownership without taking over or condescending.',
        sampleAnswer:
          'Before a project presentation, a teammate was stuck on CORS and token header bugs on the frontend module. After finishing my backend tasks, I sat with them for 40 minutes, walked through browser network logs together, and helped them spot the missing header configuration. They solved the remaining endpoints themselves and presented confidently.',
        whyItWorks:
          'Shows mentorship, debugging collaboration, and respect for teammates.',
      },
    ],
    quizQuestions: [
      {
        id: 'team-quiz-1',
        question: 'Which part of a STAR behavioral answer should take the largest share of your speaking time?',
        options: ['Situation', 'Task', 'Action', 'Company background'],
        correctIndex: 2,
        explanation:
          'The Action section (~60%) reveals how you actually think, collaborate, and solve problems.',
      },
      {
        id: 'team-quiz-2',
        question: 'Why should you limit saying "we did X" in teamwork questions?',
        options: [
          'It makes the team look small',
          'Interviewers cannot tell what you personally contributed versus your teammates',
          'Teamwork is discouraged in tech companies',
          'It violates confidentiality',
        ],
        correctIndex: 1,
        explanation:
          'Always specify your individual role ("I built...", "I coordinated...") within the team effort.',
      },
      {
        id: 'team-quiz-3',
        question: 'What best reflects engineering leadership at the student level?',
        options: [
          'Rewriting everyone else’s code silently without telling them',
          'Organizing shared milestones, unblocking peers, and driving clarity',
          'Taking credit for the team’s presentation',
          'Refusing to delegate any tasks',
        ],
        correctIndex: 1,
        explanation:
          'True leadership multiplies team effectiveness through clarity, trust, and support.',
      },
      {
        id: 'team-quiz-4',
        question: 'What should close every STAR teamwork story?',
        options: [
          'An apology for your teammates',
          'The measurable Result or concrete takeaway from the collaboration',
          'A list of unrelated courses',
          'Asking the interviewer for their opinion immediately',
        ],
        correctIndex: 1,
        explanation:
          'Closing with the Result proves your actions actually made the project succeed.',
      },
    ],
  },
  {
    id: 'conflict-resolution',
    track: 'HR',
    order: 6,
    title: 'Conflict Resolution',
    estimatedTime: '15 mins',
    shortDescription:
      'Explain technical or interpersonal disagreements professionally, focusing on data, empathy, and shared goals.',
    overview: {
      meaning:
        'Questions probing how you handle disagreements with teammates, project partners, or mentors.',
      whyAsked:
        'Disagreements about tech choices, deadlines, and code reviews happen weekly in real companies; recruiters screen for ego vs. constructive resolution.',
      whatToLearn: [
        'Separate the person from the technical or process problem.',
        'Listen first, compare options objectively (benchmarks, trade-offs), and commit to the agreed decision.',
        'Never trash-talk past teammates.',
      ],
    },
    studySections: [
      {
        title: 'Resolving Disagreements Professionally',
        summary: 'Follow a calm 4-step resolution flow.',
        subsections: [
          {
            heading: 'Listen → Objectify → Align → Commit',
            explanation:
              'Understand the other person’s concern first (e.g., deadline risk vs. performance). Compare alternatives against project constraints instead of arguing who is smarter.',
            keyPoints: [
              'Avoid blaming language ("My teammate was lazy and useless").',
              'Show how the team reached a workable compromise or data-backed decision.',
            ],
          },
        ],
      },
    ],
    importantQuestions: [
      {
        id: 'conflict-q1',
        level: 'Beginner',
        question: 'Tell me about a time you disagreed with a teammate on how to approach a problem.',
        promptHint: 'Describe a technical or planning disagreement resolved through objective comparison.',
        sampleAnswer:
          'In a group DBMS project, a teammate wanted to store nested user submissions in a single unstructured JSON string to save setup time, while I preferred normalized tables for easier reporting. Instead of arguing opinions, I listened to their timeline concern, then showed in 15 minutes how two simple relational tables would simplify the grade summary queries we needed later. They saw the benefit and agreed, and our analytics queries stayed clean.',
        whyItWorks:
          'A textbook engineering disagreement resolved with empathy and a quick proof-of-concept.',
      },
      {
        id: 'conflict-q2',
        level: 'Intermediate',
        question: 'What do you do if a teammate is not delivering their assigned part before a deadline?',
        promptHint: 'Check in privately first to uncover blockers, rebalance realistically, and keep communication respectful.',
        sampleAnswer:
          'First, I check in with them privately without accusing them—often they are blocked on a bug or unclear requirements. In one lab project, a teammate fell behind because they had never used Git merge workflows. I spent 20 minutes walking them through branch pulls and helped split their remaining tasks into smaller chunks so they finished on time.',
        whyItWorks:
          'Demonstrates emotional intelligence, proactive check-ins, and problem solving.',
      },
      {
        id: 'conflict-q3',
        level: 'Intermediate',
        question: 'Describe a time you received critical feedback on your work and how you reacted.',
        promptHint: 'Show openness rather than defensiveness, plus what you changed afterward.',
        sampleAnswer:
          'During a project review, a senior mentor pointed out that my functions were 120 lines long and mixed input parsing with database calls. Initially I felt protective because the code worked, but I stepped back, saw how hard it was to test, and refactored it into smaller single-purpose functions. Since then, modular separation is my default habit.',
        whyItWorks:
          'Shows you welcome code reviews and grow from constructive criticism.',
      },
      {
        id: 'conflict-q4',
        level: 'Advanced',
        question: 'What if your team chooses an approach you still think is suboptimal after you shared your view?',
        promptHint: 'Explain "disagree and commit" constructively while noting risk mitigation.',
        sampleAnswer:
          'If I have shared my technical concerns clearly with trade-offs and the team still decides on the other path, I commit fully to making that chosen path succeed rather than slowing the group down. I also suggest adding simple logging or tests around the risky area so if issues appear later, we can catch and refine them quickly.',
        whyItWorks:
          'Reflects mature "disagree and commit" engineering culture valued by top tech companies.',
      },
    ],
    quizQuestions: [
      {
        id: 'conflict-quiz-1',
        question: 'What is the biggest red flag in a conflict resolution answer?',
        options: [
          'Describing a disagreement over database design',
          'Insulting your past teammates as incompetent or lazy',
          'Mentioning that you listened to their concerns first',
          'Using measurable trade-offs to decide',
        ],
        correctIndex: 1,
        explanation:
          'Bad-mouthing teammates makes interviewers worry how you will treat colleagues on their team.',
      },
      {
        id: 'conflict-quiz-2',
        question: 'What is the best first step when two engineers disagree on implementation?',
        options: [
          'Escalate immediately to upper management',
          'Listen to each other’s constraints and compare options objectively',
          'Quietly delete the other person’s code',
          'Refuse to participate in the project',
        ],
        correctIndex: 1,
        explanation: 'Understanding constraints and evaluating trade-offs resolves most technical debates cleanly.',
      },
      {
        id: 'conflict-quiz-3',
        question: 'What does "disagree and commit" mean in software teams?',
        options: [
          'Never voice your opinion during design reviews',
          'Voice concerns respectfully, then fully support the team’s final decision',
          'Commit broken code to Git when upset',
          'Argue until everyone quits',
        ],
        correctIndex: 1,
        explanation:
          'Healthy teams debate openly before a decision, then unite to execute once decided.',
      },
      {
        id: 'conflict-quiz-4',
        question: 'Why do interviewers ask about times you received tough feedback?',
        options: [
          'To check whether you respond defensively or learn from code reviews',
          'To lower your score automatically',
          'To test your memory of exact dates',
          'To hear gossip about your college',
        ],
        correctIndex: 0,
        explanation: 'Code reviews are daily in software jobs; coachability is essential.',
      },
    ],
  },
  {
    id: 'handling-difficult-situations',
    track: 'HR',
    order: 7,
    title: 'Handling Difficult Situations',
    estimatedTime: '15 mins',
    shortDescription:
      'Demonstrate composure under pressure, tight deadlines, sudden failures, and ambiguous requirements.',
    overview: {
      meaning:
        'Situational and behavioral prompts exploring how you respond to high stress, tight deadlines, unexpected bugs, or setbacks.',
      whyAsked:
        'Production outages, shifting client requirements, and exam/hackathon crunch times reveal true problem-solving character.',
      whatToLearn: [
        'Show triage thinking: stabilize first, prioritize ruthlessly, communicate early.',
        'Frame setbacks or failures around accountability and concrete lessons learned.',
        'Stay calm and methodical rather than panicking.',
      ],
    },
    studySections: [
      {
        title: 'Crisis & Pressure Response Pattern',
        summary: 'A calm engineering checklist under tight deadlines or failure.',
        subsections: [
          {
            heading: 'Triage → Communicate → Execute → Reflect',
            explanation:
              'When something breaks right before a deadline, list what is critical vs. optional, inform stakeholders honestly if scope must shift, fix the root cause step by step, and document prevention steps afterward.',
            keyPoints: [
              'Own mistakes openly without making excuses.',
              'Show how a setback changed your process permanently.',
            ],
          },
        ],
      },
    ],
    importantQuestions: [
      {
        id: 'diff-q1',
        level: 'Beginner',
        question: 'Tell me about a time you worked under a tight deadline. How did you manage it?',
        promptHint: 'Highlight prioritization, cutting non-essential scope, and steady execution.',
        sampleAnswer:
          'During finals week, two project demos landed within 48 hours of each other. I listed every remaining task, separated core grading requirements from optional extra animations, and blocked focused 90-minute coding windows for each project. Communicating clearly with my lab partner kept us calm, and both demos ran smoothly without all-nighter bugs.',
        whyItWorks:
          'Prioritization beats panic—showing practical time management under real student constraints.',
      },
      {
        id: 'diff-q2',
        level: 'Intermediate',
        question: 'Describe a failure or major mistake you made and what you learned from it.',
        promptHint: 'Take full ownership, explain the impact calmly, and prove what changed afterward.',
        sampleAnswer:
          'In an early coding contest, I submitted a solution without testing boundary constraints like N=0 and negative values, costing our team valuable penalty points. I stopped blaming time pressure, started keeping a 5-point edge-case checklist beside me—empty input, single item, duplicates, max limits, negative values—and caught similar bugs immediately in later tests.',
        whyItWorks:
          'Real ownership plus a permanent personal engineering habit.',
      },
      {
        id: 'diff-q3',
        level: 'Intermediate',
        question: 'What would you do if a critical demo breaks 30 minutes before presentation?',
        promptHint: 'Stay calm, check recent changes/Git diff, restore last working state, or isolate broken feature.',
        sampleAnswer:
          'First, I would stay calm and avoid making random edits. I would check recent commits or server logs to see what changed since the last working run. If the bug is isolated to a new feature, I would safely roll back to the last stable build so the core demo works, and clearly explain the scope during Q&A while noting how we plan to patch it.',
        whyItWorks:
          'Rollback and log triage mirror real production incident response.',
      },
      {
        id: 'diff-q4',
        level: 'Advanced',
        question: 'How do you handle a situation where project requirements are vague or keep changing?',
        promptHint: 'Ask clarifying questions early, build in small iterations, and confirm assumptions.',
        sampleAnswer:
          'When requirements are ambiguous, I write down my core assumptions and 2–3 key questions to clarify with the mentor or stakeholder upfront before coding too deep. Then I build an early minimal slice so we can validate direction quickly rather than discovering misunderstandings at the end.',
        whyItWorks:
          'Iterative validation and early clarification prevent wasted engineering effort.',
      },
    ],
    quizQuestions: [
      {
        id: 'diff-quiz-1',
        question: 'When facing an impossible deadline, what is the smartest engineering action?',
        options: [
          'Hide the delay until after the deadline passes',
          'Prioritize core requirements, cut nice-to-haves, and communicate status early',
          'Skip all testing to finish faster',
          'Blame the requirements',
        ],
        correctIndex: 1,
        explanation: 'Early communication and scope prioritization build trust under pressure.',
      },
      {
        id: 'diff-quiz-2',
        question: 'When asked about a past failure in an HR interview, you should:',
        options: [
          'Claim you have never failed at anything',
          'Take honest responsibility and highlight the system/lesson you gained',
          'Pick a failure from 10 years ago in elementary school',
          'Blame bad luck',
        ],
        correctIndex: 1,
        explanation:
          'Accountability and visible learning prove resilience and self-awareness.',
      },
      {
        id: 'diff-quiz-3',
        question: 'If a demo breaks minutes before an evaluation, what is usually best?',
        options: [
          'Make random blind edits across ten files',
          'Inspect logs/recent changes and revert to the last known stable state if needed',
          'Cancel the demo without telling anyone',
          'Delete the project repository',
        ],
        correctIndex: 1,
        explanation: 'Isolating recent diffs or falling back to a stable build protects the core demo.',
      },
      {
        id: 'diff-quiz-4',
        question: 'How should you deal with unclear problem requirements?',
        options: [
          'Guess silently and hope for the best',
          'List assumptions and ask focused clarifying questions before deep implementation',
          'Wait passively until someone notices you stopped',
          'Copy a random solution from another problem',
        ],
        correctIndex: 1,
        explanation: 'Clarifying assumptions upfront saves hours of rework.',
      },
    ],
  },
  {
    id: 'company-and-role-awareness',
    track: 'HR',
    order: 8,
    title: 'Company and Role Awareness',
    estimatedTime: '15 mins',
    shortDescription:
      'Research the company’s products, engineering culture, and job description to answer "Why this company?" convincingly.',
    overview: {
      meaning:
        'Questions evaluating how much genuine research you did on the company, its business model, tech stack, and the specific role.',
      whyAsked:
        'Distinguishes candidates genuinely interested in building a career at the company from mass-applicants who know nothing about it.',
      whatToLearn: [
        'Spend 20 minutes before any interview researching products, clients, scale, and role responsibilities.',
        'Connect one specific company product or engineering value to your own preparation.',
        'Prepare 2–3 thoughtful questions to ask the interviewer at the end.',
      ],
    },
    studySections: [
      {
        title: 'The 20-Minute Pre-Interview Research Checklist',
        summary: 'Know four essential facts before stepping into the interview room.',
        subsections: [
          {
            heading: 'What to Look Up Before Every Drive',
            explanation:
              'Review the company’s flagship products or services, its customer base (B2B/enterprise vs. consumer), the primary skills in the job description, and any recent engineering blog or campus program focus.',
            keyPoints: [
              'Avoid saying "I want to join because it is a big/rich MNC."',
              'Reference actual products, domain challenges, or learning culture.',
            ],
          },
          {
            heading: 'Smart Questions to Ask the Interviewer',
            explanation:
              'When asked "Do you have any questions for us?", never say "No, nothing." Asking thoughtful questions signals curiosity and genuine interest.',
            example: {
              label: 'Strong Closing Question',
              content:
                '"What does a typical onboarding month look like for a fresh graduate joining your engineering team, and what habits help new hires succeed early?"',
            },
          },
        ],
      },
    ],
    importantQuestions: [
      {
        id: 'comp-q1',
        level: 'Beginner',
        question: 'Why do you want to join our company?',
        promptHint: 'Combine something real about their products/scale with your desire to grow in the role.',
        sampleAnswer:
          'I have followed how your platform handles large-scale enterprise workflows reliably, and your job description emphasizes strong backend fundamentals, SQL optimization, and clean code—the exact areas I enjoy working on. Joining a structured engineering team where campus hires receive code-review mentorship makes this an ideal place to start and contribute meaningfully.',
        whyItWorks:
          'Specific to the company’s engineering domain and ties directly to the student’s skills.',
      },
      {
        id: 'comp-q2',
        level: 'Intermediate',
        question: 'What do you know about our products, services, and engineering culture?',
        promptHint: 'Summarize their core product/clients cleanly in 3–4 informed sentences.',
        sampleAnswer:
          'From researching your engineering portal and product suite, I understand you build cloud-first software solutions serving global enterprise and consumer users, with strong focus on reliability, security, and cross-functional agile squads. I also noticed your campus hiring emphasizes strong CS fundamentals alongside collaborative ownership.',
        whyItWorks:
          'Shows genuine homework without reciting Wikipedia founding dates.',
      },
      {
        id: 'comp-q3',
        level: 'Intermediate',
        question: 'Are you comfortable relocating or working across different technology stacks if assigned?',
        promptHint: 'Show flexibility and emphasize fundamentals over attachment to one tool.',
        sampleAnswer:
          'Yes, I am open to relocating where the team needs me. While my strongest comfort today is in C++ and JavaScript/SQL, I view languages as tools—strong data structures, debugging, and database principles transfer quickly, and I am eager to pick up whatever stack my assigned project uses.',
        whyItWorks:
          'Reassures campus recruiters about mobility and tech adaptability.',
      },
      {
        id: 'comp-q4',
        level: 'Advanced',
        question: 'Do you have any questions for us at the end of the interview?',
        promptHint: 'Ask about team engineering practices, onboarding, or growth—avoid salary/leave in technical rounds.',
        sampleAnswer:
          'Yes—I would love to hear about a recent technical challenge your team solved and what qualities differentiate fresh graduates who ramp up fastest in their first six months here.',
        whyItWorks:
          'Signals genuine curiosity about engineering work and high standards.',
      },
    ],
    quizQuestions: [
      {
        id: 'comp-quiz-1',
        question: 'Which answer to "Why do you want to join our company?" is weakest?',
        options: [
          'Connecting their product engineering challenges to your skills',
          '"Because your company is very famous and offers good salary packages"',
          'Mentioning their structured mentorship and engineering stack from the JD',
          'Highlighting alignment with their customer-focused domain',
        ],
        correctIndex: 1,
        explanation:
          'Focusing only on fame or salary shows zero real interest in the company’s work.',
      },
      {
        id: 'comp-quiz-2',
        question: 'How should you respond when the interviewer asks "Do you have any questions for us?"',
        options: [
          '"No, I am good."',
          '"How many paid vacations do I get in month one?"',
          'Ask 1–2 thoughtful questions about team workflow, onboarding, or engineering projects',
          '"Did I pass the interview?"',
        ],
        correctIndex: 2,
        explanation: 'Thoughtful questions show engagement, preparation, and professional maturity.',
      },
      {
        id: 'comp-quiz-3',
        question: 'Which preparation habit helps most before a specific company interview?',
        options: [
          'Memorizing the CEO’s birthday',
          'Reading the job description, core products, and recent engineering focus areas',
          'Ignoring the role description completely',
          'Practicing only unrelated trivia',
        ],
        correctIndex: 1,
        explanation: 'Understanding the JD and products lets you tailor examples naturally.',
      },
      {
        id: 'comp-quiz-4',
        question: 'What is the best mindset regarding assigned tech stacks for fresh graduates?',
        options: [
          'Refuse to learn anything outside one preferred framework',
          'Focus on strong CS fundamentals and openness to learn the team’s stack',
          'Claim you already master every framework in existence',
          'Ask to switch teams before joining',
        ],
        correctIndex: 1,
        explanation:
          'Campus hires are valued for strong fundamentals and adaptability across project stacks.',
      },
    ],
  },
];
