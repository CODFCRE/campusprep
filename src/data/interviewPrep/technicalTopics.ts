import { InterviewTopic } from '../../types';

export const TECHNICAL_INTERVIEW_TOPICS: InterviewTopic[] = [
  {
    id: 'c-programming',
    track: 'Technical',
    order: 1,
    title: 'C Programming',
    estimatedTime: '22 mins',
    shortDescription:
      'Master pointers, memory layout (stack vs. heap), arrays vs. pointers, structs, and common undefined behaviors.',
    overview: {
      meaning:
        'Core C language mechanics tested heavily in systems, embedded, and foundational campus engineering rounds.',
      whyAsked:
        'C strips away high-level abstractions, testing whether you truly understand memory addresses, allocation, and control flow.',
      whatToLearn: [
        'Differentiate stack, heap, data/BSS, and code memory segments.',
        'Trace pointers, pointer arithmetic, pass-by-value vs. pass-by-reference.',
        'Identify dangling pointers, memory leaks, and buffer overflows.',
      ],
    },
    studySections: [
      {
        title: 'Pointers, Memory Segments & Dynamic Allocation',
        summary: 'Understand where variables live and how pointers manipulate addresses safely.',
        subsections: [
          {
            heading: 'Stack vs. Heap Memory',
            explanation:
              'Local variables and function call frames live on the Stack (fast, automatically freed when the function returns). Dynamically allocated blocks (`malloc`/`calloc`/`realloc`) live on the Heap and persist until explicitly released with `free()`.',
            keyPoints: [
              'Always check whether `malloc` returns `NULL` before dereferencing.',
              'Set freed pointers to `NULL` to avoid dangling pointer bugs and double-free crashes.',
            ],
            example: {
              label: 'Pointer & Swap Example',
              content:
                'void swap(int *a, int *b) {\n  int tmp = *a;\n  *a = *b;\n  *b = tmp;\n}',
            },
          },
          {
            heading: 'Arrays vs. Pointers & `sizeof`',
            explanation:
              'While an array name decays to a pointer to its first element in expressions (`arr == &arr[0]`), `sizeof(arr)` returns total byte size in the declaring scope, whereas `sizeof(ptr)` returns pointer width (4 or 8 bytes).',
          },
        ],
      },
      {
        title: 'Storage Classes & `const` / `static` Keywords',
        summary: 'Know scope, linkage, and lifetime rules tested frequently in output tracing.',
        subsections: [
          {
            heading: 'What `static` Means in Two Contexts',
            explanation:
              'Inside a function, a `static` local variable retains its value across calls (stored in static data memory, initialized once). At file scope, `static` limits symbol visibility (internal linkage) to that `.c` translation unit.',
          },
        ],
      },
    ],
    importantQuestions: [
      {
        id: 'c-q1',
        level: 'Beginner',
        question: 'What is the difference between `malloc()` and `calloc()` in C?',
        promptHint: 'Compare argument signature, zero-initialization, and performance.',
        sampleAnswer:
          '`malloc(size_t bytes)` takes a single total byte count and leaves allocated memory uninitialized (garbage values). `calloc(size_t count, size_t elemSize)` takes element count and size separately and initializes every byte to zero. Both return `void*` on success or `NULL` on failure, and both must be released using `free()`.',
        whyItWorks:
          'Accurate, concise comparison including failure handling and cleanup.',
      },
      {
        id: 'c-q2',
        level: 'Intermediate',
        question: 'What is a dangling pointer, and why is returning the address of a local variable undefined behavior?',
        promptHint: 'Tie lifetime to stack frame deallocation upon function return.',
        sampleAnswer:
          'A dangling pointer points to memory that has already been deallocated. Returning `&localVar` from a function leaves the caller holding an address inside a popped stack frame—subsequent function calls overwrite that stack space, causing unpredictable crashes or silent data corruption.',
        whyItWorks:
          'Directly explains the underlying stack mechanism rather than memorizing a definition.',
      },
      {
        id: 'c-q3',
        level: 'Intermediate',
        question: 'Explain `static` inside a function vs. `static` on a global variable in C.',
        promptHint: 'Distinguish lifetime extension from internal linkage.',
        sampleAnswer:
          'Inside a function, `static int count = 0;` is initialized once and preserves its value between calls across the program’s lifetime instead of resetting each stack call. Outside functions, `static` restricts visibility of that global variable or function to the current `.c` file, preventing linker symbol clashes across files.',
        whyItWorks:
          'Covers both meanings cleanly—a classic C interview favorite.',
      },
      {
        id: 'c-q4',
        level: 'Advanced',
        question: 'What is the difference between `const int *p` and `int * const p`?',
        promptHint: 'Read declarations right-to-left: pointer to const int vs. const pointer to int.',
        sampleAnswer:
          '`const int *p` is a mutable pointer to a constant integer—you can reassign `p` to point elsewhere, but you cannot modify `*p`. `int * const p` is a constant pointer to a mutable integer—`p` must be initialized once and cannot be repointed, though `*p` can change.',
        whyItWorks:
          'Right-to-left reading rule demonstrates solid mastery of C declarations.',
      },
    ],
    quizQuestions: [
      {
        id: 'c-quiz-1',
        question: 'Which function initializes dynamically allocated heap memory to zero?',
        options: ['malloc()', 'calloc()', 'sizeof()', 'scanf()'],
        correctIndex: 1,
        explanation: '`calloc` allocates `n * size` bytes and zero-initializes the entire block.',
      },
      {
        id: 'c-quiz-2',
        question: 'Why should you NEVER dereference a pointer after passing it to `free(ptr)`?',
        options: [
          'It creates a dangling pointer causing undefined behavior',
          'Because `free()` turns it into a global variable',
          'C automatically zeroes and locks the pointer',
          'It only fails inside `main()`',
        ],
        correctIndex: 0,
        explanation:
          'Once freed, the allocator may reuse that memory; reading or writing through the old pointer is undefined behavior.',
      },
      {
        id: 'c-quiz-3',
        question: 'What does `static` do when applied to a global variable in a `.c` file?',
        options: [
          'Moves it onto the heap',
          'Restricts its linkage/visibility to that single source file',
          'Makes it read-only constant',
          'Deletes it after the first function returns',
        ],
        correctIndex: 1,
        explanation: 'File-scope `static` gives internal linkage, hiding the symbol from other translation units.',
      },
      {
        id: 'c-quiz-4',
        question: 'In `int a = 5; int * const p = &a;`, which operation is ILLEGAL?',
        options: ['*p = 10;', 'printf("%d", *p);', 'int b = 7; p = &b;', 'a = 12;'],
        correctIndex: 2,
        explanation:
          '`p` itself is `const`, so you cannot reassign `p` to point to `b`, though `*p` remains mutable.',
      },
    ],
  },
  {
    id: 'cpp-programming',
    track: 'Technical',
    order: 2,
    title: 'C++ Programming',
    estimatedTime: '22 mins',
    shortDescription:
      'Cover references vs. pointers, RAII/smart pointers, STL containers, virtual functions, and move semantics basics.',
    overview: {
      meaning:
        'Modern C++ (C++11/17) features beyond C—memory safety with RAII, STL complexity guarantees, and polymorphism internals.',
      whyAsked:
        'C++ is the top language for campus DSA coding and performance-critical systems roles.',
      whatToLearn: [
        'Compare references vs. pointers and `vector` vs. `list` vs. `unordered_map`.',
        'Explain RAII, destructors, and smart pointers (`unique_ptr`, `shared_ptr`).',
        'Understand virtual functions, vtables, and virtual destructors.',
      ],
    },
    studySections: [
      {
        title: 'STL Containers & Performance Awareness',
        summary: 'Pick the right container based on lookup, insertion, and cache locality.',
        subsections: [
          {
            heading: 'Vector, Map, and Unordered Map',
            explanation:
              '`std::vector` stores elements contiguously (O(1) random access, amortized O(1) `push_back`). `std::map` is a balanced Red-Black tree (O(log n) ordered operations), while `std::unordered_map` uses hashing (O(1) average lookup, O(n) worst-case collision).',
            keyPoints: [
              'Pass large containers by `const vector<int>&` to avoid expensive deep copies.',
              'Be mindful of iterator invalidation when `vector` reallocates capacity.',
            ],
          },
          {
            heading: 'RAII & Smart Pointers',
            explanation:
              'Resource Acquisition Is Initialization ties heap memory, locks, or files to object lifetime so destructors automatically release them on scope exit or exception—preventing leaks with `std::unique_ptr` and `std::shared_ptr`.',
          },
        ],
      },
    ],
    importantQuestions: [
      {
        id: 'cpp-q1',
        level: 'Beginner',
        question: 'What is the difference between a C++ reference (`int&`) and a pointer (`int*`)?',
        promptHint: 'Compare nullability, reassignment, initialization requirement, and syntax.',
        sampleAnswer:
          'A reference is an alias to an existing object: it must be initialized when declared, cannot be `nullptr`, and cannot be reseated to refer to another variable later. A pointer holds a memory address as its own variable, can be `nullptr`, supports pointer arithmetic, and can be reassigned.',
        whyItWorks:
          'Hits every essential distinction clearly.',
      },
      {
        id: 'cpp-q2',
        level: 'Intermediate',
        question: 'Why should a polymorphic base class have a `virtual` destructor?',
        promptHint: 'Trace what happens when calling `delete basePtr` pointing to a derived object.',
        sampleAnswer:
          'If you delete a `Derived` object through a `Base*` pointer when `Base` has a non-virtual destructor, C++ calls only `Base::~Base()` and skips `Derived::~Derived()`, leaking derived resources or causing undefined behavior. Declaring `virtual ~Base() = default;` guarantees the derived destructor runs first via dynamic dispatch.',
        whyItWorks:
          'Essential C++ interview staple tied directly to resource safety.',
      },
      {
        id: 'cpp-q3',
        level: 'Intermediate',
        question: 'Compare `std::map` and `std::unordered_map` in C++ STL.',
        promptHint: 'Compare underlying structure, time complexity, ordering, and key requirements.',
        sampleAnswer:
          '`std::map` is implemented as a self-balancing BST (Red-Black tree), keeping keys sorted and guaranteeing O(log n) lookup/insertion—requiring `<` ordering. `std::unordered_map` uses a hash table, offering O(1) average lookup (O(n) worst-case), unordered iteration, and requiring a hash function + `==`.',
        whyItWorks:
          'Shows both asymptotic trade-offs and internal implementation.',
      },
      {
        id: 'cpp-q4',
        level: 'Advanced',
        question: 'Explain RAII and how `std::unique_ptr` improves exception safety over raw `new`/`delete`.',
        promptHint: 'Explain stack unwinding calling destructors automatically.',
        sampleAnswer:
          'With raw `new`/`delete`, an early `return` or thrown exception before `delete` leaks memory. Under RAII, `std::unique_ptr` owns the heap pointer on the stack; as soon as scope exits for any reason, stack unwinding runs `unique_ptr`’s destructor and frees the resource deterministically with zero overhead.',
        whyItWorks:
          'Cleanly links exception safety, stack unwinding, and zero-overhead abstraction.',
      },
    ],
    quizQuestions: [
      {
        id: 'cpp-quiz-1',
        question: 'Which statement about C++ references (`int& r = x;`) is TRUE?',
        options: [
          'A reference can be initialized to `nullptr`',
          'A reference can be reassigned later to alias a different variable',
          'A reference must be initialized at declaration and cannot be null',
          'References require `*` to read values',
        ],
        correctIndex: 2,
        explanation: 'References must bind to a valid object on creation and cannot be reseated.',
      },
      {
        id: 'cpp-quiz-2',
        question: 'What is the average lookup time complexity of `std::unordered_map`?',
        options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
        correctIndex: 0,
        explanation: '`unordered_map` is hash-table backed, giving O(1) average-case lookup.',
      },
      {
        id: 'cpp-quiz-3',
        question: 'Why pass a large `std::vector<int>` as `const std::vector<int>&` to a read-only helper?',
        options: [
          'To sort the vector automatically',
          'To avoid copying all elements while preventing accidental modification',
          'Because `vector` cannot be returned from functions',
          'To move it to the heap',
        ],
        correctIndex: 1,
        explanation: 'Const-reference passes just an alias (O(1)) without copying the elements.',
      },
      {
        id: 'cpp-quiz-4',
        question: 'When deleting a `Derived` object through a `Base*` pointer, what prevents derived resource leaks?',
        options: [
          'Making the constructor `static`',
          'Declaring the base class destructor `virtual`',
          'Using `printf` instead of `cout`',
          'Making all members `public`',
        ],
        correctIndex: 1,
        explanation: 'A `virtual` destructor dispatches cleanup starting from the actual derived runtime type.',
      },
    ],
  },
  {
    id: 'object-oriented-programming',
    track: 'Technical',
    order: 3,
    title: 'Object-Oriented Programming',
    estimatedTime: '20 mins',
    shortDescription:
      'Master the 4 OOP pillars, runtime vs. compile-time polymorphism, abstraction vs. encapsulation, and composition vs. inheritance.',
    overview: {
      meaning:
        'Core object-oriented design principles used across C++, Java, TypeScript, and low-level system design rounds.',
      whyAsked:
        'OOP checks whether you organize real-world software cleanly around responsibilities rather than giant procedural scripts.',
      whatToLearn: [
        'Explain Encapsulation, Abstraction, Inheritance, and Polymorphism with real examples.',
        'Distinguish compile-time overloading from runtime virtual overriding.',
        'Know why composition is often preferred over deep inheritance trees.',
      ],
    },
    studySections: [
      {
        title: 'The Four Pillars Without Textbook Jargon',
        summary: 'Use crisp practical engineering analogies for every OOP concept.',
        subsections: [
          {
            heading: 'Encapsulation vs. Abstraction',
            explanation:
              'Encapsulation bundles data and methods together and protects invariants via access modifiers (`private` balance field modified only through `deposit`/`withdraw`). Abstraction exposes only the essential contract (an interface like `PaymentProcessor::pay()`) while hiding implementation mechanics.',
          },
          {
            heading: 'Compile-Time vs. Runtime Polymorphism',
            explanation:
              'Function/operator overloading is resolved at compile time (static binding). Virtual method overriding via a base pointer/reference (`Shape* s = new Circle(); s->area();`) is resolved at runtime via dynamic dispatch (vtable).',
          },
        ],
      },
    ],
    importantQuestions: [
      {
        id: 'oop-q1',
        level: 'Beginner',
        question: 'Explain the difference between Encapsulation and Abstraction with a real example.',
        promptHint: 'Encapsulation = hiding/protecting state & invariants; Abstraction = hiding complexity behind clean interfaces.',
        sampleAnswer:
          'Encapsulation is wrapping internal state with controlled access—for example, making `accountBalance` private so callers cannot set it to `-5000`, forcing changes through validated `withdraw()` methods. Abstraction is exposing a clean `NotificationSender.send(user, msg)` interface so callers don’t care whether underneath it sends an email via SMTP or SMS via Twilio.',
        whyItWorks:
          'Crystal-clear separation—most students confuse these two.',
      },
      {
        id: 'oop-q2',
        level: 'Intermediate',
        question: 'What is the difference between method overloading and method overriding?',
        promptHint: 'Compare binding time, class scope, parameter signatures, and `virtual`/`override`.',
        sampleAnswer:
          'Overloading defines multiple methods in the same scope with the same name but different parameter lists—resolved at compile time. Overriding redefines a base-class `virtual` method in a derived class with the exact same signature—resolved at runtime based on the actual object type.',
        whyItWorks:
          'Covers compile-time vs. runtime binding and signature rules cleanly.',
      },
      {
        id: 'oop-q3',
        level: 'Intermediate',
        question: 'What is the Diamond Problem in multiple inheritance, and how do C++ and Java solve it?',
        promptHint: 'Explain ambiguous base subobjects (`D` inherits from `B` and `C` both inheriting `A`) -> `virtual` inheritance in C++ / interfaces in Java.',
        sampleAnswer:
          'When class `D` inherits from both `B` and `C`, and both `B` and `C` inherit from `A`, `D` ends up with two separate copies of `A`, causing ambiguous member calls. C++ solves this using `virtual` inheritance (`class B : virtual public A`) so `D` shares a single `A` subobject. Java avoids the state issue by permitting single class inheritance plus multiple interfaces.',
        whyItWorks:
          'Accurate across both major campus languages.',
      },
      {
        id: 'oop-q4',
        level: 'Advanced',
        question: 'Why do engineers often say "Prefer Composition over Inheritance"?',
        promptHint: 'Discuss tight coupling, fragile base class issues, and flexible runtime swapping.',
        sampleAnswer:
          'Inheritance creates tight compile-time coupling—changing a base class can silently break deep subclasses, and classes cannot change behavior at runtime. Composition ("has-a", injecting a strategy/dependency interface) keeps components small, testable with mocks, and swappable without deep hierarchy trees.',
        whyItWorks:
          'Directly connects OOP theory to clean production design.',
      },
    ],
    quizQuestions: [
      {
        id: 'oop-quiz-1',
        question: 'Which mechanism demonstrates Runtime Polymorphism?',
        options: [
          'Two functions with the same name and different parameter types in one class',
          'Overriding a `virtual` method in a subclass and invoking it via a base class pointer',
          'Declaring a `private` integer',
          'Using `#define` macros',
        ],
        correctIndex: 1,
        explanation: 'Virtual method dispatch resolves the concrete subclass method at runtime.',
      },
      {
        id: 'oop-quiz-2',
        question: 'Making class fields `private` and validating updates inside setter/business methods enforces:',
        options: ['Encapsulation', 'Multiple Inheritance', 'Operator Overloading', 'Recursion'],
        correctIndex: 0,
        explanation: 'Encapsulation protects internal state invariants from invalid direct mutation.',
      },
      {
        id: 'oop-quiz-3',
        question: 'How does C++ resolve the Diamond Problem when a class indirectly inherits a base class along two paths?',
        options: [
          'Using `static` constructors',
          'Using `virtual` base-class inheritance',
          'Using `goto` statements',
          'C++ forbids all inheritance',
        ],
        correctIndex: 1,
        explanation: '`virtual` inheritance ensures only one shared instance of the common base class exists.',
      },
      {
        id: 'oop-quiz-4',
        question: 'Why is Composition often favored over deep Inheritance hierarchies?',
        options: [
          'Composition prevents writing constructors',
          'It reduces tight coupling and allows behaviors to be swapped or mocked cleanly',
          'Inheritance runs in O(n^2) time',
          'Composition skips type checking',
        ],
        correctIndex: 1,
        explanation: '"Has-a" composition keeps modules decoupled and easy to evolve or test.',
      },
    ],
  },
  {
    id: 'data-structures',
    track: 'Technical',
    order: 4,
    title: 'Data Structures',
    estimatedTime: '25 mins',
    shortDescription:
      'Compare arrays, linked lists, stacks, queues, hash tables, trees, heaps, and graphs by operations and trade-offs.',
    overview: {
      meaning:
        'Selecting, implementing, and analyzing core data structures in technical coding and conceptual interviews.',
      whyAsked:
        'Choosing the right data structure often turns an O(n^2) brute-force into an O(n) or O(n log n) clean solution.',
      whatToLearn: [
        'Compare contiguous Arrays vs. Linked Lists (cache locality vs. O(1) splice).',
        'Know when to reach for Stack (monotonic/DFS), Queue (BFS), Heap (Top-K), or Hash Map (frequency/two-sum).',
        'Explain Tree traversals (inorder/preorder/postorder/level-order) and Graph representations (adjacency list vs. matrix).',
      ],
    },
    studySections: [
      {
        title: 'Linear & Associative Structures',
        summary: 'Match access patterns directly to Big-O costs.',
        subsections: [
          {
            heading: 'Arrays vs. Linked Lists',
            explanation:
              'Arrays give O(1) indexed access and great CPU cache locality, while inserting in the middle takes O(n) shifting. Linked lists avoid shifting on known-node O(1) insert/delete, but incur O(n) traversal and extra pointer memory.',
          },
          {
            heading: 'Hash Tables & Collision Handling',
            explanation:
              'Hash tables map keys via a hash function into buckets for O(1) expected insert/lookup. Collisions are handled via separate chaining (linked list/buckets) or open addressing (linear/quadratic probing), resizing when load factor grows too high.',
          },
        ],
      },
      {
        title: 'Trees, Heaps & Graphs',
        summary: 'Hierarchical and relational structures behind most SDE interviews.',
        subsections: [
          {
            heading: 'BST vs. Heap',
            explanation:
              'A Binary Search Tree maintains full sorted order (`left < root < right` -> O(h) search, sorted inorder traversal). A Binary Heap only maintains partial order (`parent >= children` in max-heap) for O(1) max/min peek and O(log n) push/pop.',
          },
        ],
      },
    ],
    importantQuestions: [
      {
        id: 'ds-q1',
        level: 'Beginner',
        question: 'When would you choose a Linked List over an Array (or `std::vector`)—and why do arrays usually win in practice?',
        promptHint: 'Discuss random access, cache locality, memory overhead, and O(1) splicing.',
        sampleAnswer:
          'Arrays give O(1) random access and contiguous memory, making sequential scans dramatically faster due to CPU cache locality. Linked lists win when you maintain iterators/pointers to nodes and frequently splice or reorder elements in O(1) without invalidating references—such as implementing an LRU Cache alongside a hash map.',
        whyItWorks:
          'Goes beyond textbook Big-O to mention cache locality and the real LRU Cache use case.',
      },
      {
        id: 'ds-q2',
        level: 'Intermediate',
        question: 'How would you implement a Queue using two Stacks (and what is its amortized complexity)?',
        promptHint: 'Use an `inStack` for enqueue and lazy transfer to `outStack` on dequeue when `outStack` is empty.',
        sampleAnswer:
          'Push new elements onto `inStack`. For `dequeue` or `peek`, if `outStack` is empty, pop all elements from `inStack` and push them onto `outStack`—reversing order to FIFO—then pop from `outStack`. Each element moves between stacks at most once, so amortized time per operation is O(1).',
        whyItWorks:
          'Clean classic problem with explicit amortized analysis.',
      },
      {
        id: 'ds-q3',
        level: 'Intermediate',
        question: 'Compare Adjacency List vs. Adjacency Matrix for representing a Graph.',
        promptHint: 'Compare space `O(V + E)` vs `O(V^2)`, edge-lookup speed, and sparse vs dense graphs.',
        sampleAnswer:
          'An Adjacency Matrix uses `O(V^2)` space and answers "is there an edge `(u, v)`?" in O(1), suited for small dense graphs. An Adjacency List uses `O(V + E)` space and iterates a vertex’s actual neighbors in `O(deg(u))`, making it far better for real-world sparse graphs like road networks or social graphs.',
        whyItWorks:
          'Exact complexity comparison plus practical sparse vs. dense guidance.',
      },
      {
        id: 'ds-q4',
        level: 'Advanced',
        question: 'Why does a balanced BST (or Heap) differ from a Hash Map when finding the Top-K largest elements or range queries?',
        promptHint: 'Hash Maps lack order; Min-Heap of size K solves Top-K in O(n log K); BST supports range queries.',
        sampleAnswer:
          'Hash maps store unordered keys—you cannot ask "give me keys between 50 and 100" without scanning everything. To find the Top-K largest items in a stream of `N` numbers, a Min-Heap of size `K` keeps the current K largest seen in `O(N log K)` time and `O(K)` space, whereas sorting takes `O(N log N)`.',
        whyItWorks:
          'Clearly shows why ordering requirements dictate the data structure.',
      },
    ],
    quizQuestions: [
      {
        id: 'ds-quiz-1',
        question: 'Which traversal of a Binary Search Tree (BST) yields node values in ascending sorted order?',
        options: ['Preorder', 'Inorder', 'Postorder', 'Level-order BFS'],
        correctIndex: 1,
        explanation: 'Inorder (Left → Root → Right) visits BST keys from smallest to largest.',
      },
      {
        id: 'ds-quiz-2',
        question: 'Which data structure gives O(1) access to the minimum element and O(log n) insertion/removal?',
        options: ['Singly Linked List', 'Min-Heap (Priority Queue)', 'Unordered Hash Set', 'Stack'],
        correctIndex: 1,
        explanation: 'A Min-Heap keeps the smallest item at the root while maintaining heap order in O(log n).',
      },
      {
        id: 'ds-quiz-3',
        question: 'What is the space complexity of an Adjacency Matrix for a graph with V vertices and E edges?',
        options: ['O(V + E)', 'O(V)', 'O(V^2)', 'O(E log V)'],
        correctIndex: 2,
        explanation: 'An adjacency matrix allocates a V × V grid regardless of how few edges exist.',
      },
      {
        id: 'ds-quiz-4',
        question: 'Which pair of data structures efficiently implements an O(1) LRU Cache?',
        options: [
          'Stack + Binary Tree',
          'Hash Map + Doubly Linked List',
          'Adjacency Matrix + Heap',
          'Two Queues',
        ],
        correctIndex: 1,
        explanation:
          'Hash Map gives O(1) node lookup while Doubly Linked List supports O(1) move-to-front and tail eviction.',
      },
    ],
  },
  {
    id: 'algorithms',
    track: 'Technical',
    order: 5,
    title: 'Algorithms',
    estimatedTime: '25 mins',
    shortDescription:
      'Analyze Big-O complexity, sorting trade-offs, binary search, recursion/backtracking, greedy, graphs (BFS/DFS), and DP.',
    overview: {
      meaning:
        'Core algorithmic paradigms and asymptotic analysis used to turn slow solutions into scalable code.',
      whyAsked:
        'Coding interviews test whether you recognize problem patterns and analyze time/space trade-offs accurately.',
      whatToLearn: [
        'Explain Merge Sort vs. Quick Sort (stability, worst-case, in-place behavior).',
        'Apply Binary Search (including binary search on answer), Two Pointers, and Sliding Window.',
        'Differentiate Greedy vs. Dynamic Programming (optimal substructure + overlapping subproblems).',
      ],
    },
    studySections: [
      {
        title: 'Sorting, Searching & Complexity Trade-Offs',
        summary: 'Know how standard algorithms behave across average and worst cases.',
        subsections: [
          {
            heading: 'Merge Sort vs. Quick Sort',
            explanation:
              'Merge Sort guarantees `O(n log n)` worst-case and is stable, but requires `O(n)` auxiliary space for arrays. Quick Sort sorts in-place (`O(log n)` stack space) and is fast in practice via cache locality, though bad pivot selection can degrade to `O(n^2)`.',
          },
          {
            heading: 'BFS vs. DFS on Graphs & Trees',
            explanation:
              'BFS uses a Queue to explore level-by-level, finding unweighted shortest paths cleanly. DFS uses Recursion/Stack to explore deep paths first, ideal for cycle detection, topological sorting, and connected components.',
          },
        ],
      },
    ],
    importantQuestions: [
      {
        id: 'algo-q1',
        level: 'Beginner',
        question: 'Why does Binary Search require O(log n) time, and why is `mid = low + (high - low) / 2` safer than `(low + high) / 2`?',
        promptHint: 'Explain halving the search space each step + avoiding 32-bit signed integer overflow.',
        sampleAnswer:
          'Each comparison eliminates half of the remaining sorted range (`n → n/2 → n/4 ... → 1`), taking at most `log2(n)` steps. Computing `low + (high - low) / 2` avoids signed 32-bit integer overflow when `low + high` exceeds `INT_MAX`.',
        whyItWorks:
          'Combines logarithmic intuition with a real production integer-overflow bug.',
      },
      {
        id: 'algo-q2',
        level: 'Intermediate',
        question: 'Compare Merge Sort and Quick Sort. When would you prefer each?',
        promptHint: 'Contrast stability, worst-case guarantees, auxiliary memory, and linked-list friendliness.',
        sampleAnswer:
          'Merge Sort guarantees `O(n log n)` in worst-case, is stable (preserves relative order of equal keys), and works wonderfully for linked lists or external disk sorting, at the cost of `O(n)` extra array memory. Quick Sort is in-place (`O(log n)` stack), cache-friendly, and typically faster on in-memory arrays when using randomized or median-of-three pivots.',
        whyItWorks:
          'Balanced comparison hitting stability, memory, and real hardware cache effects.',
      },
      {
        id: 'algo-q3',
        level: 'Intermediate',
        question: 'When does Dynamic Programming work where a Greedy algorithm fails?',
        promptHint: 'Use Coin Change (non-canonical coins) or 0/1 Knapsack as concrete proof.',
        sampleAnswer:
          'Greedy commits to a locally optimal choice without revisiting it, which fails when subproblem choices interact globally—like Coin Change with coins `[1, 3, 4]` for target `6` (greedy picks `4+1+1 = 3` coins, whereas optimal DP finds `3+3 = 2` coins). DP solves overlapping subproblems systematically and combines optimal sub-results.',
        whyItWorks:
          'The `[1, 3, 4]` counterexample proves understanding immediately.',
      },
      {
        id: 'algo-q4',
        level: 'Advanced',
        question: 'Compare Memoization (Top-Down DP) vs. Tabulation (Bottom-Up DP).',
        promptHint: 'Compare recursion stack overhead vs. iterative space optimization and subproblem evaluation.',
        sampleAnswer:
          'Top-Down memoization uses recursion plus a cache: easy to write and computes only reachable states, but risks stack overflow on deep inputs. Bottom-Up tabulation fills states iteratively in dependency order: avoids recursion overhead and often lets us compress space (e.g., from an `O(N*W)` 2D table down to an `O(W)` 1D array).',
        whyItWorks:
          'Clear trade-off including stack risk and 1D space compression.',
      },
    ],
    quizQuestions: [
      {
        id: 'algo-quiz-1',
        question: 'Which graph traversal guarantees finding the shortest path (minimum edges) in an UNWEIGHTED graph?',
        options: ['Depth-First Search (DFS)', 'Breadth-First Search (BFS)', 'Postorder Traversal', 'Quick Sort'],
        correctIndex: 1,
        explanation: 'BFS visits nodes in increasing edge-distance order from the source.',
      },
      {
        id: 'algo-quiz-2',
        question: 'Which sorting algorithm is BOTH stable and guaranteed `O(n log n)` in the worst case?',
        options: ['Quick Sort', 'Bubble Sort', 'Merge Sort', 'Selection Sort'],
        correctIndex: 2,
        explanation: 'Merge Sort consistently runs in `O(n log n)` and preserves equal-element relative order.',
      },
      {
        id: 'algo-quiz-3',
        question: 'What two properties qualify a problem for Dynamic Programming?',
        options: [
          'Unsorted input and recursion',
          'Overlapping subproblems and optimal substructure',
          'Random pivots and hashing',
          'No base cases',
        ],
        correctIndex: 1,
        explanation: 'DP avoids recomputing overlapping subproblems while building globally optimal solutions.',
      },
      {
        id: 'algo-quiz-4',
        question: 'What is the worst-case time complexity of standard Quick Sort if pivots consistently pick the smallest element?',
        options: ['O(1)', 'O(log n)', 'O(n log n)', 'O(n^2)'],
        correctIndex: 3,
        explanation: 'Completely unbalanced partitions degrade Quick Sort to `O(n^2)`.',
      },
    ],
  },
  {
    id: 'dbms',
    track: 'Technical',
    order: 6,
    title: 'DBMS',
    estimatedTime: '22 mins',
    shortDescription:
      'Review ACID properties, keys, normalization (1NF–BCNF), B+ tree indexing, and transaction isolation levels.',
    overview: {
      meaning:
        'Database Management System theory tested in virtually every campus technical interview.',
      whyAsked:
        'Every real application persists data concurrently; bugs in transactions, keys, or indexing cause corrupted records and outages.',
      whatToLearn: [
        'Illustrate Atomicity, Consistency, Isolation, Durability (ACID) with a real example.',
        'Explain 1NF, 2NF, 3NF, and BCNF and why controlled denormalization exists.',
        'Understand clustered vs. non-clustered indexes and dirty/phantom reads.',
      ],
    },
    studySections: [
      {
        title: 'ACID Transactions & Concurrency',
        summary: 'How relational databases keep multi-user updates trustworthy.',
        subsections: [
          {
            heading: 'ACID Through a Bank Transfer',
            explanation:
              'Atomicity ensures debit and credit happen as all-or-nothing. Consistency enforces constraints (`balance >= 0`). Isolation prevents concurrent transfers from reading partial intermediate values. Durability ensures committed transfers survive power loss via write-ahead logs.',
          },
          {
            heading: 'Normalization (1NF → 3NF / BCNF)',
            explanation:
              '1NF removes repeating/multi-valued columns (atomic values). 2NF removes partial dependencies on composite keys. 3NF removes transitive dependencies (`non-key -> non-key`) to prevent insert, update, and delete anomalies.',
          },
        ],
      },
    ],
    importantQuestions: [
      {
        id: 'dbms-q1',
        level: 'Beginner',
        question: 'Explain ACID properties in DBMS with a practical example.',
        promptHint: 'Walk through Atomicity, Consistency, Isolation, and Durability cleanly.',
        sampleAnswer:
          'In a UPI bank transfer of ₹500 from A to B: Atomicity guarantees if crediting B fails, debiting A rolls back. Consistency keeps total system balance and `>= 0` rules valid. Isolation prevents another concurrent check from seeing money missing mid-transfer. Durability ensures once "Success" is returned, a crash won’t undo the transfer.',
        whyItWorks:
          'Memorable, concrete, and covers all four guarantees accurately.',
      },
      {
        id: 'dbms-q2',
        level: 'Intermediate',
        question: 'What problems does Normalization solve, and why do systems sometimes intentionally denormalize?',
        promptHint: 'Discuss update/insert/delete anomalies vs. avoiding expensive multi-way joins on heavy reads.',
        sampleAnswer:
          'Normalization eliminates redundant copies of facts so updating a student’s department doesn’t leave stale copies elsewhere (preventing update/insert/delete anomalies). However, on read-heavy analytics dashboards where joining 6 tables slows queries down, teams sometimes intentionally denormalize summary columns while carefully keeping writes synchronized.',
        whyItWorks:
          'Shows balanced understanding rather than dogmatic textbook answers.',
      },
      {
        id: 'dbms-q3',
        level: 'Intermediate',
        question: 'How does an Index speed up `SELECT`, and why shouldn’t you index every column in a table?',
        promptHint: 'Explain B+ tree logarithmic lookup vs. storage overhead and slower `INSERT`/`UPDATE`/`DELETE`.',
        sampleAnswer:
          'An index maintains a sorted B+ tree structure mapping column values to row locations, turning `O(n)` full table scans into `O(log n)` lookups. Indexing every column hurts because every `INSERT`, `UPDATE`, or `DELETE` must update every index structure as well, consuming disk space and slowing writes.',
        whyItWorks:
          'Explicit read-vs-write trade-off is exactly what interviewers want.',
      },
      {
        id: 'dbms-q4',
        level: 'Advanced',
        question: 'Compare Primary Key, Candidate Key, Super Key, and Foreign Key.',
        promptHint: 'Super key = uniquely identifies; Candidate = minimal super key; Primary = chosen candidate; Foreign = cross-table reference.',
        sampleAnswer:
          'A Super Key is any set of columns uniquely identifying a row (e.g., `{id, email}`). A Candidate Key is a minimal super key with no redundant columns (`{id}` or `{email}`). The Primary Key is the single candidate key chosen as the table’s main identifier (non-null, unique). A Foreign Key references a primary/unique key in another table to enforce referential integrity.',
        whyItWorks:
          'Clean set-relationship hierarchy with concrete column examples.',
      },
    ],
    quizQuestions: [
      {
        id: 'dbms-quiz-1',
        question: 'Which ACID property guarantees that once a transaction commits, its data survives system crashes?',
        options: ['Atomicity', 'Isolation', 'Durability', 'Normalization'],
        correctIndex: 2,
        explanation: 'Durability ensures committed writes persist via WAL/disk even across power failures.',
      },
      {
        id: 'dbms-quiz-2',
        question: 'Third Normal Form (3NF) specifically eliminates which type of dependency?',
        options: [
          'Primary keys',
          'Transitive dependencies between non-key attributes',
          'Foreign keys',
          'All indexes',
        ],
        correctIndex: 1,
        explanation: '3NF ensures non-key attributes depend directly on the key, not on other non-key columns.',
      },
      {
        id: 'dbms-quiz-3',
        question: 'What is the main downside of adding too many indexes to a write-heavy table?',
        options: [
          'SELECT queries stop returning rows',
          'INSERT, UPDATE, and DELETE operations slow down because every index must be maintained',
          'Primary keys stop working',
          'Foreign keys are deleted',
        ],
        correctIndex: 1,
        explanation: 'Indexes accelerate reads at the cost of extra disk space and slower writes.',
      },
      {
        id: 'dbms-quiz-4',
        question: 'What happens if an isolation anomaly allows Transaction B to read uncommitted changes that Transaction A later rolls back?',
        options: ['Dirty Read', 'Deadlock', 'Cascade Delete', 'B+ Tree Split'],
        correctIndex: 0,
        explanation: 'Reading uncommitted data that may later roll back is called a Dirty Read.',
      },
    ],
  },
  {
    id: 'operating-systems',
    track: 'Technical',
    order: 7,
    title: 'Operating Systems',
    estimatedTime: '22 mins',
    shortDescription:
      'Understand processes vs. threads, CPU scheduling, deadlocks (Coffman conditions), synchronization, and virtual memory.',
    overview: {
      meaning:
        'How the OS schedules CPU cores, isolates memory, and coordinates concurrent tasks safely.',
      whyAsked:
        'Essential for debugging multi-threading, memory leaks, slow I/O, and systems roles.',
      whatToLearn: [
        'Compare Process vs. Thread (address space, shared heap, context switch cost).',
        'Memorize the 4 necessary conditions for Deadlock and how to prevent/break them.',
        'Explain Virtual Memory, Paging, Page Faults, and Thrashing.',
      ],
    },
    studySections: [
      {
        title: 'Processes, Threads & Synchronization',
        summary: 'Isolating programs vs. sharing memory safely inside one program.',
        subsections: [
          {
            heading: 'Process vs. Thread',
            explanation:
              'A Process has an isolated virtual address space, file descriptors, and PCB—switching processes requires flushing/updating page tables (expensive). Threads inside the same process share code, heap, and open files while keeping private registers and stack—making communication fast via shared memory, but requiring synchronization.',
          },
          {
            heading: 'Deadlock: The 4 Necessary Conditions',
            explanation:
              'Deadlock requires ALL four simultaneously: (1) Mutual Exclusion, (2) Hold and Wait, (3) No Preemption, and (4) Circular Wait. Breaking just one—such as enforcing a strict global lock acquisition order to prevent Circular Wait—eliminates deadlock.',
          },
        ],
      },
    ],
    importantQuestions: [
      {
        id: 'os-q1',
        level: 'Beginner',
        question: 'What is the difference between a Process and a Thread?',
        promptHint: 'Compare memory isolation, shared segments, context-switch overhead, and fault isolation.',
        sampleAnswer:
          'A process is an independent execution unit with its own isolated virtual address space; if one process crashes, others stay protected, and IPC requires pipes/sockets/shared memory. Threads exist inside a process, sharing the same heap and global data while owning separate stacks and CPU registers—giving faster creation and context switching, though one buggy thread can corrupt the whole process.',
        whyItWorks:
          'Covers isolation, shared vs. private state, and practical stability consequences.',
      },
      {
        id: 'os-q2',
        level: 'Intermediate',
        question: 'What are the 4 conditions for a Deadlock, and what is the easiest practical way to prevent it in code?',
        promptHint: 'List Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait; break Circular Wait via lock ordering.',
        sampleAnswer:
          'Deadlock occurs only when Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait all hold simultaneously. In application code, the cleanest prevention is breaking Circular Wait by imposing a consistent global lock acquisition order—if all threads always lock Mutex A before Mutex B, a cycle can never form.',
        whyItWorks:
          'Both theoretically exact and practically actionable.',
      },
      {
        id: 'os-q3',
        level: 'Intermediate',
        question: 'Compare a Mutex and a Semaphore.',
        promptHint: 'Ownership & locking semantics vs. signaling & resource-count tracking.',
        sampleAnswer:
          'A Mutex enforces strict mutual exclusion with ownership—only the thread that acquired the mutex should release it. A Semaphore maintains an integer counter (`wait`/`signal`) allowing up to `N` concurrent threads for a resource pool, and any thread can signal a semaphore to unblock a waiting thread.',
        whyItWorks:
          'Highlights the crucial ownership distinction interviewers look for.',
      },
      {
        id: 'os-q4',
        level: 'Advanced',
        question: 'Explain Virtual Memory, Paging, and what causes Thrashing.',
        promptHint: 'Virtual-to-physical translation via page tables + TLB, and excessive page-fault swapping.',
        sampleAnswer:
          'Virtual memory gives every process a contiguous private address space divided into fixed-size pages mapped onto physical RAM frames via page tables (accelerated by the TLB). When an accessed page isn’t in RAM, a Page Fault loads it from disk. Thrashing occurs when active working sets exceed available RAM, causing the OS to spend more time swapping pages to disk than executing instructions.',
        whyItWorks:
          'Clear end-to-end explanation of paging, TLB, page faults, and thrashing.',
      },
    ],
    quizQuestions: [
      {
        id: 'os-quiz-1',
        question: 'Which memory region do threads inside the SAME process share?',
        options: [
          'Call stack',
          'CPU register state',
          'Heap and global/static memory',
          'Thread-local stack pointer',
        ],
        correctIndex: 2,
        explanation: 'Threads share code, heap, and open files, while each thread has its own stack and registers.',
      },
      {
        id: 'os-quiz-2',
        question: 'Enforcing a rule that every thread acquires Lock 1 before Lock 2 prevents deadlock by breaking:',
        options: ['Mutual Exclusion', 'Circular Wait', 'CPU Scheduling', 'Paging'],
        correctIndex: 1,
        explanation: 'Global lock ordering makes circular wait cycles impossible.',
      },
      {
        id: 'os-quiz-3',
        question: 'What happens during a Page Fault when the requested page exists on disk swap rather than RAM?',
        options: [
          'The OS immediately deletes the file',
          'The OS loads the missing page from disk into a RAM frame and updates the page table',
          'The CPU doubles its clock speed',
          'The stack turns into a queue',
        ],
        correctIndex: 1,
        explanation: 'Valid page faults are handled transparently by the OS loading the page into RAM.',
      },
      {
        id: 'os-quiz-4',
        question: 'Which scheduling algorithm can cause starvation for long CPU-bound jobs if short jobs keep arriving?',
        options: ['Round Robin', 'First-Come First-Served (FCFS)', 'Shortest Job First (SJF) without aging', 'FIFO'],
        correctIndex: 2,
        explanation: 'Without aging, SJF continually prioritizes incoming short jobs ahead of long ones.',
      },
    ],
  },
  {
    id: 'computer-networks',
    track: 'Technical',
    order: 8,
    title: 'Computer Networks',
    estimatedTime: '20 mins',
    shortDescription:
      'Trace what happens when opening a URL, TCP vs. UDP, 3-way handshake, HTTP vs. HTTPS, DNS, and status codes.',
    overview: {
      meaning:
        'Internet protocols, transport reliability, web requests, and security basics tested across full-stack and backend interviews.',
      whyAsked:
        'Modern applications run over networks; developers must understand latency, DNS, TLS, TCP handshakes, and HTTP semantics.',
      whatToLearn: [
        'Trace "What happens when you type a URL and press Enter?" cleanly.',
        'Compare TCP (3-way handshake, reliable, ordered) vs. UDP (connectionless, low-latency).',
        'Know key HTTP methods, status codes (200/201/400/401/403/404/409/500), and HTTPS/TLS.',
      ],
    },
    studySections: [
      {
        title: 'TCP/IP, HTTP & End-to-End Web Flow',
        summary: 'From domain lookup to encrypted payload exchange.',
        subsections: [
          {
            heading: 'What Happens When You Open `https://example.com`?',
            explanation:
              '1. Browser checks DNS cache (OS/router/ISP/root) to resolve domain → IP address. 2. Client establishes a TCP connection via the 3-way handshake (`SYN` → `SYN-ACK` → `ACK`). 3. For HTTPS, TLS handshake verifies server certificate and negotiates symmetric session keys. 4. Browser sends an HTTP `GET` request; server returns HTTP response (`200 OK` + HTML); browser parses DOM and sub-resources.',
          },
          {
            heading: 'TCP vs. UDP',
            explanation:
              'TCP guarantees ordered, lossless delivery with congestion control and acknowledgments (ideal for web APIs, file transfer, DB connections). UDP sends lightweight datagrams without handshakes or retries (ideal for live video calls, gaming, DNS queries where low latency beats retrying stale packets).',
          },
        ],
      },
    ],
    importantQuestions: [
      {
        id: 'cn-q1',
        level: 'Beginner',
        question: 'What is the difference between TCP and UDP? Give real examples of each.',
        promptHint: 'Compare connection setup, reliability/ordering, overhead, and use cases.',
        sampleAnswer:
          'TCP is connection-oriented (3-way handshake) and guarantees ordered, error-checked delivery with retransmissions and flow control—used for HTTP/HTTPS web requests, SSH, and database connections. UDP is connectionless with minimal header overhead and no retransmission guarantees—used for live video streaming, VoIP, online gaming, and standard DNS lookups.',
        whyItWorks:
          'Accurate protocol properties paired with crisp real-world applications.',
      },
      {
        id: 'cn-q2',
        level: 'Intermediate',
        question: 'Explain the TCP 3-Way Handshake and why two steps would not be enough.',
        promptHint: 'SYN → SYN-ACK → ACK ensures both client and server confirm bidirectional sequence numbers.',
        sampleAnswer:
          'Client sends `SYN(seq=x)`; server replies `SYN-ACK(seq=y, ack=x+1)`; client confirms `ACK(ack=y+1)`. Three messages are necessary so BOTH sides verify that the other can send AND receive packets and agree on initial sequence numbers before sending application data.',
        whyItWorks:
          'Answers the deeper "why three?" follow-up cleanly.',
      },
      {
        id: 'cn-q3',
        level: 'Intermediate',
        question: 'Distinguish HTTP `401 Unauthorized` vs. `403 Forbidden`, and `PUT` vs. `PATCH`.',
        promptHint: '401 = unauthenticated (missing/invalid credentials); 403 = authenticated but lacks permission.',
        sampleAnswer:
          '`401` means the client is not authenticated (missing or expired token/login), whereas `403` means the server knows who the user is, but that account lacks permission for the resource. For updates, `PUT` replaces the target resource representation idempotently, while `PATCH` applies a partial update to specific fields.',
        whyItWorks:
          'Essential REST API precision interviewers test constantly.',
      },
      {
        id: 'cn-q4',
        level: 'Advanced',
        question: 'How does HTTPS protect data in transit using both asymmetric and symmetric encryption?',
        promptHint: 'TLS uses asymmetric keys during handshake to verify identity & agree on keys, then fast symmetric encryption for bulk data.',
        sampleAnswer:
          'During the TLS handshake, the server proves identity via its CA-signed X.509 certificate, and asymmetric cryptography (like ECDHE) securely establishes a shared session key. Once agreed, bulk HTTP traffic uses fast symmetric encryption (like AES-GCM) because symmetric encryption is orders of magnitude faster for large payloads.',
        whyItWorks:
          'Shows true understanding of hybrid TLS encryption.',
      },
    ],
    quizQuestions: [
      {
        id: 'cn-quiz-1',
        question: 'Which protocol resolves a human-readable domain name like `campusprep.edu` into an IP address?',
        options: ['ARP', 'DNS', 'SMTP', 'DHCP'],
        correctIndex: 1,
        explanation: 'DNS (Domain Name System) translates domain names into IP addresses.',
      },
      {
        id: 'cn-quiz-2',
        question: 'What is the correct message sequence of the TCP 3-way handshake?',
        options: [
          'ACK → SYN → FIN',
          'SYN → SYN-ACK → ACK',
          'GET → POST → OK',
          'RST → SYN → ACK',
        ],
        correctIndex: 1,
        explanation: 'Connections start with Client SYN, Server SYN-ACK, and Client ACK.',
      },
      {
        id: 'cn-quiz-3',
        question: 'A logged-in student tries to access an admin-only endpoint. Which HTTP status code should the server return?',
        options: ['200 OK', '401 Unauthorized', '403 Forbidden', '404 Not Found'],
        correctIndex: 2,
        explanation: 'The user is authenticated, so `403 Forbidden` indicates insufficient privileges.',
      },
      {
        id: 'cn-quiz-4',
        question: 'Why does TLS switch from asymmetric key exchange to symmetric encryption after the handshake?',
        options: [
          'Symmetric encryption is much faster for bulk application traffic',
          'Asymmetric encryption cannot run over TCP',
          'Browsers block AES',
          'Certificates expire every 2 milliseconds',
        ],
        correctIndex: 0,
        explanation: 'Symmetric ciphers like AES-GCM encrypt streams dramatically faster than RSA/ECDH.',
      },
    ],
  },
  {
    id: 'sql',
    track: 'Technical',
    order: 9,
    title: 'SQL',
    estimatedTime: '22 mins',
    shortDescription:
      'Practice `JOIN` types, `WHERE` vs. `HAVING`, `GROUP BY`, subqueries, `Nth` highest salary, and window functions.',
    overview: {
      meaning:
        'Writing accurate, efficient relational SQL queries on real schemas during coding and whiteboard interviews.',
      whyAsked:
        'Almost every backend, full-stack, and analyst interview includes live SQL query writing.',
      whatToLearn: [
        'Trace SQL logical execution order (`FROM/JOIN -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY -> LIMIT`).',
        'Use `INNER JOIN` vs. `LEFT JOIN` properly (and find missing/unmatched rows with `LEFT JOIN ... WHERE right.id IS NULL`).',
        'Solve top-N per group or Nth highest problems cleanly using `DENSE_RANK()`.',
      ],
    },
    studySections: [
      {
        title: 'Joins, Filtering & Window Functions',
        summary: 'Master the exact query patterns asked in 90% of SQL rounds.',
        subsections: [
          {
            heading: '`WHERE` vs. `HAVING`',
            explanation:
              '`WHERE` filters individual rows BEFORE `GROUP BY` aggregation runs. `HAVING` filters grouped aggregates AFTER `GROUP BY` (e.g., `HAVING COUNT(*) > 5`).',
          },
          {
            heading: 'Window Functions (`DENSE_RANK`, `ROW_NUMBER`)',
            explanation:
              'Unlike `GROUP BY`, window functions compute rankings or running totals across rows without collapsing individual rows.',
            example: {
              label: '2nd Highest Score (Tie-Safe)',
              content:
                'SELECT score FROM (\n  SELECT score, DENSE_RANK() OVER (ORDER BY score DESC) AS rnk\n  FROM attempts\n) t WHERE rnk = 2;',
            },
          },
        ],
      },
    ],
    importantQuestions: [
      {
        id: 'sql-q1',
        level: 'Beginner',
        question: 'Explain the difference between `WHERE` and `HAVING` in SQL.',
        promptHint: 'Explain row-level pre-grouping filtering vs. aggregate post-grouping filtering.',
        sampleAnswer:
          '`WHERE` filters raw rows before any grouping occurs and cannot reference aggregate functions like `COUNT()` or `SUM()`. `HAVING` runs after `GROUP BY` to filter entire groups based on aggregate conditions, such as `GROUP BY department HAVING AVG(gpa) >= 8.0`.',
        whyItWorks:
          'Accurate execution order + clear syntax rule.',
      },
      {
        id: 'sql-q2',
        level: 'Intermediate',
        question: 'How do you find all students who have NEVER submitted any aptitude test using SQL?',
        promptHint: 'Use `LEFT JOIN ... WHERE attempt.id IS NULL` or `NOT EXISTS`.',
        sampleAnswer:
          'Use `SELECT s.id, s.full_name FROM students s LEFT JOIN student_aptitude_attempts a ON s.id = a.student_id WHERE a.id IS NULL;`. A `LEFT JOIN` keeps every student, attaches `NULL` for attempt columns when no match exists, and `WHERE a.id IS NULL` filters to students with zero attempts. `NOT EXISTS` works cleanly too.',
        whyItWorks:
          'Classic `LEFT JOIN` anti-join pattern—also good to warn against `NOT IN` when `NULL` values exist.',
      },
      {
        id: 'sql-q3',
        level: 'Intermediate',
        question: 'Compare `RANK()`, `DENSE_RANK()`, and `ROW_NUMBER()` when handling ties.',
        promptHint: 'Trace values `[100, 100, 90]` through all three functions.',
        sampleAnswer:
          'For scores `[100, 100, 90]` ordered descending: `ROW_NUMBER()` assigns `[1, 2, 3]` uniquely; `RANK()` assigns `[1, 1, 3]` leaving a gap after ties; `DENSE_RANK()` assigns `[1, 1, 2]` with no gaps—making `DENSE_RANK()` ideal for "2nd highest distinct score".',
        whyItWorks:
          'One concrete 3-number example immediately proves complete clarity.',
      },
      {
        id: 'sql-q4',
        level: 'Advanced',
        question: 'Why does putting a function on an indexed column in `WHERE` (like `WHERE LOWER(email) = ...`) slow down queries, and how do you fix it?',
        promptHint: 'Wrap transformation breaks B-tree index usage; store normalized column or expression index.',
        sampleAnswer:
          'Applying `LOWER(email)` on every row prevents the database from using a standard index on `email`, forcing a full scan. We can fix it either by storing a pre-normalized `email_normalized` column with a standard unique index, or creating an expression index (`CREATE INDEX ON students (LOWER(email))`).',
        whyItWorks:
          'Non-sargable query optimization—matches real-world backend performance tuning.',
      },
    ],
    quizQuestions: [
      {
        id: 'sql-quiz-1',
        question: 'What is the correct logical evaluation order in an SQL query?',
        options: [
          'SELECT → FROM → WHERE → GROUP BY',
          'FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → ORDER BY',
          'ORDER BY → SELECT → FROM → WHERE',
          'HAVING → WHERE → FROM → SELECT',
        ],
        correctIndex: 1,
        explanation:
          'SQL evaluates `FROM`/`JOIN` first, filters with `WHERE`, groups, filters groups with `HAVING`, projects `SELECT`, and sorts via `ORDER BY`.',
      },
      {
        id: 'sql-quiz-2',
        question: 'For scores `[95, 95, 88]`, what ranks does `DENSE_RANK() OVER (ORDER BY score DESC)` produce?',
        options: ['1, 2, 3', '1, 1, 3', '1, 1, 2', '1, 2, 2'],
        correctIndex: 2,
        explanation: '`DENSE_RANK` gives equal rows the same rank without skipping the next rank number.',
      },
      {
        id: 'sql-quiz-3',
        question: 'Which command removes all rows from a table faster without logging individual row deletes (cannot usually be rolled back cleanly outside transactions in some dialects) and resets storage?',
        options: ['DELETE FROM t WHERE 1=1', 'TRUNCATE TABLE t', 'SELECT * FROM t', 'ALTER TABLE t'],
        correctIndex: 1,
        explanation: '`TRUNCATE TABLE` deallocates table data pages in one step rather than row-by-row deletion.',
      },
      {
        id: 'sql-quiz-4',
        question: 'What does `LEFT JOIN` return if a row in the left table has NO matching row in the right table?',
        options: [
          'Drops the left row completely',
          'Keeps the left row with `NULL` values for the right table’s columns',
          'Throws a SQL syntax error',
          'Duplicates the entire right table',
        ],
        correctIndex: 1,
        explanation: '`LEFT JOIN` preserves every left-table row regardless of whether a right match exists.',
      },
    ],
  },
  {
    id: 'problem-solving-questions',
    track: 'Technical',
    order: 10,
    title: 'Problem-Solving Questions',
    estimatedTime: '22 mins',
    shortDescription:
      'Practice thinking out loud through live coding prompts, logical puzzles, constraints, brute-force-to-optimal pivots, and dry runs.',
    overview: {
      meaning:
        'Structured approach to solving unseen coding or analytical problems live in front of an interviewer.',
      whyAsked:
        'Interviewers care just as much about HOW you think, clarify ambiguity, and test edge cases as whether you memorize solutions.',
      whatToLearn: [
        'Follow UMPIRE: Understand → Match pattern → Plan -> Implement -> Review/Dry-run -> Evaluate Big-O.',
        'Clarify input constraints (`N`, negatives, duplicates, empty input) BEFORE coding.',
        'Always verify your code line-by-line on a small sample + edge case.',
      ],
    },
    studySections: [
      {
        title: 'The 5-Step Live Problem-Solving Playbook',
        summary: 'Turn silent panic into structured engineering dialogue.',
        subsections: [
          {
            heading: '1. Clarify → 2. Brute Force → 3. Optimize → 4. Code → 5. Dry-Run',
            explanation:
              'Restate the problem in your own words with one small example. State a brute-force baseline and its Big-O in 20 seconds so you always have a working anchor, then look for redundant work (e.g., nested scan -> hash map or two pointers). Write modular code, then trace variables manually on edge cases.',
            keyPoints: [
              'Never dive into silent coding for 5 minutes without explaining your plan first.',
              'If stuck, check smaller examples (`N=1, 2, 3`) or state what invariant you wish you had.',
            ],
          },
        ],
      },
    ],
    importantQuestions: [
      {
        id: 'ps-q1',
        level: 'Beginner',
        question: 'Before writing any code for an interview problem like "Two Sum", what should you clarify first?',
        promptHint: 'Ask about array sortedness, duplicates, negative numbers, single vs. all pairs, and return format.',
        sampleAnswer:
          'I would clarify: (1) Is the array sorted or unsorted? (2) Can numbers be negative or duplicated, and can I use the same index twice? (3) Is there guaranteed to be a valid pair, and should I return indices or values? Those answers immediately determine whether Two Pointers (`O(1)` space if sorted) or a Hash Map (`O(n)` time if unsorted) is best.',
        whyItWorks:
          'Demonstrates how clarification directly shapes algorithm selection.',
      },
      {
        id: 'ps-q2',
        level: 'Intermediate',
        question: 'How do you move from an `O(n^2)` brute-force solution to an `O(n)` optimal solution when tackling array/string problems?',
        promptHint: 'Look for repeated inner work: replace linear lookup with Hash Map, or nested window recalculation with Sliding Window / Prefix Sum.',
        sampleAnswer:
          'I identify what the inner loop is repeatedly recomputing. If the inner loop searches for a matching value, a Hash Map/Set collapses it from `O(n)` to `O(1)`. If it recomputes subarray sums or counts, Prefix Sums or a Sliding Window reuse previous work. If monotonicity exists, Two Pointers or Binary Search cuts wasted states.',
        whyItWorks:
          'Actionable pattern-matching framework instead of guessing.',
      },
      {
        id: 'ps-q3',
        level: 'Intermediate',
        question: 'You have 45 minutes and completely freeze on an unseen problem—what do you say and do out loud?',
        promptHint: 'Solve a smaller case, write down brute force, check data structure hints, and communicate.',
        sampleAnswer:
          'First, I stay calm and articulate the brute-force solution so we make immediate progress. Next, I trace a tiny example (`N=3` or `4`) on the board to spot patterns, check whether sorting, hashing, or recursion applies, and verbalize the specific bottleneck I want to optimize—which also lets the interviewer give a helpful nudge cleanly.',
        whyItWorks:
          'Interviewers actively help candidates who think transparently out loud.',
      },
      {
        id: 'ps-q4',
        level: 'Advanced',
        question: 'Explain how you dry-run your code after finishing implementation in an interview.',
        promptHint: 'Trace variable values row-by-row on normal input + boundary inputs (empty, single element, off-by-one).',
        sampleAnswer:
          'Instead of just rereading syntax, I create a small trace table for index/variable values on a normal 3-element input, then specifically run boundary cases: empty or size-1 input, all identical elements, and extreme values (`0`, negative, `INT_MAX`). That catches off-by-one loop bounds (`<` vs `<=`) and uninitialized variables before saying "I am done."',
        whyItWorks:
          'Trace tables catch real bugs instead of rubber-stamping your own assumptions.',
      },
    ],
    quizQuestions: [
      {
        id: 'ps-quiz-1',
        question: 'What is the BEST immediate step right after reading a coding interview prompt?',
        options: [
          'Start typing code silently as fast as possible',
          'Restate the prompt, verify an example, and clarify constraints/edge cases',
          'Ask for the answer',
          'Assume inputs are always positive and sorted',
        ],
        correctIndex: 1,
        explanation: 'Clarifying assumptions upfront prevents solving the wrong problem.',
      },
      {
        id: 'ps-quiz-2',
        question: 'Why is stating a brute-force approach briefly a smart move?',
        options: [
          'It proves you always have a baseline correctness path and gives a clear bottleneck to optimize',
          'Because brute force is always optimal',
          'To avoid writing any code',
          'To skip Big-O analysis',
        ],
        correctIndex: 0,
        explanation: 'Anchoring correctness first makes finding the optimization bottleneck much easier.',
      },
      {
        id: 'ps-quiz-3',
        question: 'When optimizing a nested loop that repeatedly checks contiguous subarray sums, which technique fits best?',
        options: [
          'Bubble Sort',
          'Prefix Sums or Sliding Window',
          'Adjacency Matrix',
          'Binary Tree Inorder',
        ],
        correctIndex: 1,
        explanation: 'Prefix sums and sliding windows compute contiguous range sums in O(1) per step.',
      },
      {
        id: 'ps-quiz-4',
        question: 'What should you ALWAYS test before telling the interviewer your code is complete?',
        options: [
          'Only that variable names are short',
          'A step-by-step dry run on a sample case plus boundary inputs (empty, 1 element, duplicates)',
          'Whether the code looks symmetrical',
          'Only the largest 10^9 input in your head',
        ],
        correctIndex: 1,
        explanation: 'Dry-running small and boundary cases catches off-by-one and null/empty edge bugs immediately.',
      },
    ],
  },
];
