import { CTopicGuide, CTopicId } from '../types';

export const C_TOPIC_GUIDES: CTopicGuide[] = [
  {
    id: '01_if_else',
    order: 1,
    title: 'If & If-Else Statements',
    friendlyName: 'If-Else Practice',
    group: 'Decision Making',
    description:
      'Make decisions in C programs based on a true or false condition such as positive/negative, even/odd, or pass/fail.',
    conceptExplanation:
      'In C, programs normally execute line by line from top to bottom. Decision-making statements let your program choose which block of code to run depending on whether a relational or logical condition evaluates to true (non-zero) or false (0).',
    whenUsed: [
      'When an action should happen only if a condition is satisfied (using if).',
      'When there are two mutually exclusive outcomes, such as Even vs Odd or Pass vs Fail (using if-else).',
      'When validating inputs like eligibility age, divisibility rules, or leap years.',
    ],
    syntax: `// Simple if
if (condition) {
    // runs only when condition is true
}

// if-else
if (condition) {
    // runs when condition is true
} else {
    // runs when condition is false
}`,
    examples: [
      {
        title: 'Check Even or Odd Number',
        code: `#include <stdio.h>

int main() {
    int n;
    printf("Enter a number: ");
    scanf("%d", &n);
    if (n % 2 == 0) {
        printf("Even\\n");
    } else {
        printf("Odd\\n");
    }
    return 0;
}`,
        sampleInput: '14',
        sampleOutput: 'Even',
        explanation:
          'The modulo operator % gives the remainder after dividing n by 2. If the remainder is 0, n is Even; otherwise the else block prints Odd.',
      },
      {
        title: 'Pass Check (Simple if)',
        code: `#include <stdio.h>

int main() {
    int marks;
    printf("Enter marks: ");
    scanf("%d", &marks);
    if (marks >= 40) {
        printf("Pass\\n");
    }
    return 0;
}`,
        sampleInput: '65',
        sampleOutput: 'Pass',
        explanation:
          'Here only the passing message is required when marks >= 40, so a standalone if statement checks the threshold without needing an else branch.',
      },
    ],
    howItWorks: [
      'The expression inside if (...) is evaluated first.',
      'In C, any non-zero value means true and 0 means false.',
      'If true, the statements inside the if braces run and the else block is skipped.',
      'If false, the if block is skipped and the else block (if present) executes.',
    ],
    commonMistakes: [
      'Writing = (assignment) instead of == (equality comparison), e.g., if (n = 5) instead of if (n == 5).',
      'Putting a semicolon right after if (condition); which turns the body into an empty statement.',
      'Forgetting curly braces { } when an if or else block contains more than one statement.',
    ],
  },
  {
    id: '02_nested_if',
    order: 2,
    title: 'Nested If Statements',
    friendlyName: 'Nested If Practice',
    group: 'Decision Making',
    description:
      'Place an if statement inside another if/else branch or chain else-if conditions to handle multi-step decisions.',
    conceptExplanation:
      'Sometimes a single true/false check is not enough. A nested if places one if-else statement inside the body of another if or else branch so a second check runs only after the first condition is decided. An if-else-if ladder checks multiple mutually exclusive conditions in order.',
    whenUsed: [
      'Comparing three numbers to find the largest, smallest, or equality relationships.',
      'Checking a prerequisite condition first (e.g., passed all subjects) before checking a secondary tier (e.g., distinction/average >= 60).',
      'Categorizing values into multiple ranges such as age brackets or grade bands.',
    ],
    syntax: `// Nested if inside another if
if (outer_condition) {
    if (inner_condition) {
        // runs when both are true
    } else {
        // runs when outer is true, inner is false
    }
} else {
    // runs when outer is false
}

// if - else if - else ladder
if (cond1) {
    // branch 1
} else if (cond2) {
    // branch 2
} else {
    // fallback branch
}`,
    examples: [
      {
        title: 'Largest of Three Numbers Using Nested If',
        code: `#include <stdio.h>

int main() {
    int a, b, c;
    printf("Enter first number: ");
    scanf("%d", &a);
    printf("Enter second number: ");
    scanf("%d", &b);
    printf("Enter third number: ");
    scanf("%d", &c);
    if (a >= b) {
        if (a >= c) {
            printf("Largest = %d\\n", a);
        } else {
            printf("Largest = %d\\n", c);
        }
    } else {
        if (b >= c) {
            printf("Largest = %d\\n", b);
        } else {
            printf("Largest = %d\\n", c);
        }
    }
    return 0;
}`,
        sampleInput: '12 45 27',
        sampleOutput: 'Largest = 45',
        explanation:
          'First a and b are compared. Whichever is greater is then compared against c inside the nested if block to find the maximum.',
      },
    ],
    howItWorks: [
      'C evaluates the outer condition first.',
      'Only if control enters that outer branch does it evaluate the inner if condition.',
      'Indentation and curly braces clarify exactly which else belongs to which if.',
    ],
    commonMistakes: [
      'Dangling else bug: omitting braces { } causes an else to attach to the nearest unmatched if rather than the outer one.',
      'Using >= vs > inconsistently when two or three input numbers are equal.',
      'Checking redundant conditions instead of structuring branches cleanly.',
    ],
  },
  {
    id: '03_switch_case',
    order: 3,
    title: 'Switch Case',
    friendlyName: 'Switch Case Practice',
    group: 'Decision Making',
    description:
      'Select cleanly among fixed integer or character choices such as days of the week, arithmetic operators, and menus.',
    conceptExplanation:
      'The switch statement evaluates an integer or character expression once and jumps directly to the matching case label. It is cleaner and easier to read than a long chain of else-if checks when matching exact discrete constants.',
    whenUsed: [
      'Mapping fixed numbers (1–7 for weekdays, 1–12 for months) to names.',
      'Handling single-character commands like +, -, *, / or traffic signals R, Y, G.',
      'Building clean menu-driven console programs.',
    ],
    syntax: `switch (expression) {
    case constant1:
        // statements
        break;
    case constant2:
        // statements
        break;
    default:
        // runs if no case matches
        break;
}`,
    examples: [
      {
        title: 'Day of the Week Using switch-case',
        code: `#include <stdio.h>

int main() {
    int day;
    printf("Enter day number: ");
    scanf("%d", &day);
    switch (day) {
        case 1:
            printf("Monday\\n");
            break;
        case 2:
            printf("Tuesday\\n");
            break;
        case 3:
            printf("Wednesday\\n");
            break;
        case 4:
            printf("Thursday\\n");
            break;
        case 5:
            printf("Friday\\n");
            break;
        case 6:
            printf("Saturday\\n");
            break;
        case 7:
            printf("Sunday\\n");
            break;
        default:
            printf("Invalid day\\n");
            break;
    }
    return 0;
}`,
        sampleInput: '4',
        sampleOutput: 'Thursday',
        explanation:
          'switch jumps directly to case 4, prints Thursday, and break exits the switch block so later cases do not execute.',
      },
    ],
    howItWorks: [
      'The switch expression must evaluate to an integer type (int, char, short, etc.), not float or string.',
      'Execution jumps to the matching case constant (or default if none match).',
      'break exits the switch immediately; without break, execution falls through into the next case.',
    ],
    commonMistakes: [
      'Forgetting break; at the end of a case, causing unintended fall-through to subsequent cases.',
      'Trying to use float/double values or relational ranges like case x > 10: (not allowed in C).',
      'When reading a char after a number with scanf("%c", &ch), forgetting a leading space " %c" to skip leftover whitespace/newline.',
    ],
  },
  {
    id: '04_for_loop',
    order: 4,
    title: 'For Loop',
    friendlyName: 'For Loop Practice',
    group: 'Loops',
    description:
      'Repeat a block a known number of times with initialization, loop condition, and update all in one clear header.',
    conceptExplanation:
      'A for loop is ideal when you know how many iterations are needed or when counting through a sequence from a start value to an end value. It keeps the loop variable initialization, continuation condition, and update expression neatly grouped in one line.',
    whenUsed: [
      'Printing sequences from 1 to N or even numbers from 1 to 100.',
      'Calculating sums, factorials, powers x^n, and Fibonacci terms up to N.',
      'Testing divisors from 2 up to sqrt(N) to check primality.',
    ],
    syntax: `for (initialization; condition; update) {
    // body executed while condition is true
}`,
    examples: [
      {
        title: 'Sum of First N Natural Numbers',
        code: `#include <stdio.h>

int main() {
    int n, i;
    long long sum = 0;
    printf("Enter a number: ");
    scanf("%d", &n);
    for (i = 1; i <= n; i++) {
        sum += i;
    }
    printf("Sum = %lld\\n", sum);
    return 0;
}`,
        sampleInput: '5',
        sampleOutput: 'Sum = 15',
        explanation:
          'i starts at 1, runs while i <= 5, and increments by 1 after each pass, adding 1+2+3+4+5 = 15 into sum.',
      },
    ],
    howItWorks: [
      '1. Initialization runs once at the start (e.g., int i = 1).',
      '2. Condition is tested before every iteration; if false, the loop ends.',
      '3. Loop body executes if the condition is true.',
      '4. Update step runs (e.g., i++), then control returns to step 2.',
    ],
    commonMistakes: [
      'Off-by-one errors such as writing i < n instead of i <= n when N should be included.',
      'Forgetting to initialize accumulator variables (like sum = 0 or fact = 1) before the loop.',
      'Placing a semicolon after for (...); which causes the body to run only once after the loop finishes.',
    ],
  },
  {
    id: '05_while_loop',
    order: 5,
    title: 'While Loop',
    friendlyName: 'While Loop Practice',
    group: 'Loops',
    description:
      'Repeat statements as long as a condition holds true, especially when the number of steps depends on input or digits.',
    conceptExplanation:
      'A while loop is an entry-controlled loop: it evaluates the condition before each pass and keeps repeating as long as the condition remains true. It shines when you do not know in advance how many iterations are needed—such as processing digits of an integer or reading until a sentinel value like 0.',
    whenUsed: [
      'Extracting digits using % 10 and / 10 (digit sum, digit count, reverse, palindrome, Armstrong number).',
      'Reading numbers repeatedly until the user enters 0 or a prime number.',
      'Finding LCM by testing candidate multiples until divisibility holds.',
    ],
    syntax: `initialization;
while (condition) {
    // statements to repeat
    update;
}`,
    examples: [
      {
        title: 'Sum of Digits Using while Loop',
        code: `#include <stdio.h>

int main() {
    int n, sum = 0;
    printf("Enter a number: ");
    scanf("%d", &n);
    if (n < 0) {
        n = -n;
    }
    while (n > 0) {
        sum += n % 10;
        n /= 10;
    }
    printf("Sum of digits = %d\\n", sum);
    return 0;
}`,
        sampleInput: '472',
        sampleOutput: 'Sum of digits = 13',
        explanation:
          'Each iteration extracts the last digit with n % 10, adds it to sum, and drops the last digit with n /= 10 until n reaches 0.',
      },
    ],
    howItWorks: [
      'Condition is checked before entering the loop body.',
      'If the condition is initially false, the body runs zero times.',
      'Something inside the loop body must update the condition variable so the loop eventually stops.',
    ],
    commonMistakes: [
      'Creating an infinite loop by forgetting to update the loop variable inside the body (e.g., forgetting n /= 10 or i++).',
      'Destroying the original number n during digit extraction when you still need it later (e.g., for palindrome or Armstrong checks—always save a copy!).',
      'Mishandling 0 when counting digits (0 itself has 1 digit).',
    ],
  },
  {
    id: '06_do_while_loop',
    order: 6,
    title: 'Do-While Loop',
    friendlyName: 'Do-While Loop Practice',
    group: 'Loops',
    description:
      'Execute a block at least once before checking the continuation condition, ideal for menus and interactive loops.',
    conceptExplanation:
      'Unlike for and while loops, a do-while loop is exit-controlled: its body executes first, and only then is the condition evaluated. If the condition is true, it repeats; if false, it exits. Notice the required semicolon after while (condition);.',
    whenUsed: [
      'Menu-driven programs that must display options at least once before checking if the user chose Exit.',
      'Digit processing when 0 must still pass through the loop at least once.',
      'Interactive loops asking "Do you want to continue? (y/n)" after each entry.',
    ],
    syntax: `do {
    // runs at least once
} while (condition);`,
    examples: [
      {
        title: 'Sum Numbers Until User Stops (do-while)',
        code: `#include <stdio.h>

int main() {
    int num, sum = 0;
    char choice;
    do {
        printf("Enter a number: ");
        scanf("%d", &num);
        sum += num;
        printf("Do you want to continue (y/n): ");
        scanf(" %c", &choice);
    } while (choice == 'y' || choice == 'Y');
    printf("Total Sum = %d\\n", sum);
    return 0;
}`,
        sampleInput: '10 y 25 n',
        sampleOutput: 'Total Sum = 35',
        explanation:
          'The loop reads the first number and adds it to sum before checking whether choice is y/Y, guaranteeing at least one input cycle.',
      },
    ],
    howItWorks: [
      '1. Control enters the do { ... } body immediately without checking any condition.',
      '2. After the closing brace, the while (condition); expression is evaluated.',
      '3. If true, control jumps back to do; if false, execution continues after the semicolon.',
    ],
    commonMistakes: [
      'Forgetting the trailing semicolon after while (condition); — this causes a compilation error in C.',
      'Entering an infinite loop when reading a char choice without skipping whitespace (" %c").',
      'Using wrong loop bounds when N could be 0 (guard with an if check if N < 1 when summing 1..N).',
    ],
  },
  {
    id: '07_nested_loops',
    order: 7,
    title: 'Nested Loops',
    friendlyName: 'Nested Loops Practice',
    group: 'Loops',
    description:
      'Use an outer loop for rows or numbers and an inner loop for columns, patterns, tables, primes, and Armstrong ranges.',
    conceptExplanation:
      'A nested loop places one loop completely inside the body of another loop. For every single iteration of the outer loop, the inner loop runs all the way from start to finish. In row-column patterns, the outer loop controls which row you are on, and the inner loop prints each column in that row.',
    whenUsed: [
      'Printing star triangles, inverted triangles, squares, pyramids, and number grids.',
      'Printing multiplication tables across a range (e.g., 1 to 10).',
      'Testing every number from 1 to N for a property that itself requires a loop (primes, factors, Armstrong numbers, Pascal’s Triangle).',
    ],
    syntax: `for (int row = 1; row <= rows; row++) {
    for (int col = 1; col <= row; col++) {
        printf("*");
    }
    printf("\\n"); // move to next row
}`,
    examples: [
      {
        title: 'Increasing Star Pattern',
        code: `#include <stdio.h>

int main() {
    int i, j;
    for (i = 1; i <= 5; i++) {
        for (j = 1; j <= i; j++) {
            printf("*");
        }
        printf("\\n");
    }
    return 0;
}`,
        sampleOutput: `*\n**\n***\n****\n*****`,
        explanation:
          'When i is 1, j runs once printing *. When i is 2, j runs twice printing **, and so on up to 5 stars, with a newline after each row.',
      },
    ],
    howItWorks: [
      'Outer loop starts with i = 1.',
      'Inner loop initializes j = 1 and completes all its iterations for that i.',
      'After the inner loop finishes, printf("\\n") ends the row and the outer loop advances i.',
    ],
    commonMistakes: [
      'Using the same loop variable name (like i) for both the outer and inner loop.',
      'Forgetting printf("\\n"); between the end of the inner loop and the end of the outer loop.',
      'Forgetting to reset inner flags/accumulators (like isPrime = 1 or sum = 0) at the start of every outer loop iteration.',
    ],
  },
  {
    id: '08_functions',
    order: 8,
    title: 'Functions',
    friendlyName: 'Functions Practice',
    group: 'Functions and Recursion',
    description:
      'Break programs into reusable C functions with clear parameters, return types, prototypes, and library helpers.',
    conceptExplanation:
      'A function is a named, self-contained block of code that performs one clear task. Breaking a C program into user-defined functions (such as isPrime, factorial, or maxOfThree) avoids repeating logic, keeps main() clean, and lets you test each calculation independently.',
    whenUsed: [
      'Modularizing calculators into separate add(), subtract(), multiply(), and divide() functions.',
      'Reusing predicates like isEven(n) or isPrime(n) across a program.',
      'Using standard C library functions such as sqrt() and pow() from <math.h>.',
    ],
    syntax: `// Function declaration (prototype)
return_type function_name(parameter_list);

// Function definition
return_type function_name(parameter_list) {
    // statements
    return value;
}`,
    examples: [
      {
        title: 'User-Defined Function to Check Prime',
        code: `#include <stdio.h>

int isPrime(int n) {
    int i;
    if (n < 2) {
        return 0;
    }
    for (i = 2; i * i <= n; i++) {
        if (n % i == 0) {
            return 0;
        }
    }
    return 1;
}

int main() {
    int n;
    printf("Enter a number: ");
    scanf("%d", &n);
    if (isPrime(n)) {
        printf("Prime\\n");
    } else {
        printf("Not prime\\n");
    }
    return 0;
}`,
        sampleInput: '17',
        sampleOutput: 'Prime',
        explanation:
          'isPrime(n) returns 1 when n has no divisors from 2 to sqrt(n) and 0 otherwise, keeping main() concise and readable.',
      },
    ],
    howItWorks: [
      'A function prototype tells the compiler the function name, return type, and parameter types before main().',
      'When main() calls a function, arguments are passed by value into the function parameters.',
      'return sends the computed result back to the caller (or void functions return no value).',
    ],
    commonMistakes: [
      'Calling a function before declaring or defining it (missing prototype above main).',
      'Declaring a non-void return type (like int or double) and forgetting the return statement.',
      'Printing inside a value-returning helper when the caller expects a returned value (or mixing up void vs int).',
    ],
  },
  {
    id: '09_recursion',
    order: 9,
    title: 'Recursion',
    friendlyName: 'Recursion Practice',
    group: 'Functions and Recursion',
    description:
      'Solve problems where a function calls itself on a smaller subproblem until reaching a stopping base case.',
    conceptExplanation:
      'Recursion is a technique in which a function calls itself directly to break a problem down into smaller instances of the exact same problem. Every valid recursive function has two essential parts: a Base Case that stops recursion, and a Recursive Step that moves closer to the base case.',
    whenUsed: [
      'Mathematical definitions like factorial(n) = n * factorial(n - 1) and Fibonacci numbers.',
      'Divide-and-step algorithms like Euclid’s GCD(a, b) = GCD(b, a % b) and decimal-to-binary conversion.',
      'Digit breakdown such as recursive sum of digits or recursive integer reversal.',
    ],
    syntax: `return_type solve(int n) {
    if (base_condition) {
        return base_value;   // Base Case: stops recursion
    }
    return combine(n, solve(smaller_n)); // Recursive Step
}`,
    examples: [
      {
        title: 'Recursive Factorial Function',
        code: `#include <stdio.h>

unsigned long long factorial(int n) {
    if (n <= 1) {
        return 1;
    }
    return (unsigned long long)n * factorial(n - 1);
}

int main() {
    int n;
    printf("Enter a number: ");
    scanf("%d", &n);
    if (n < 0) {
        printf("Factorial not defined for negative numbers\\n");
    } else {
        printf("Factorial = %llu\\n", factorial(n));
    }
    return 0;
}`,
        sampleInput: '5',
        sampleOutput: 'Factorial = 120',
        explanation:
          'factorial(5) calls factorial(4) -> ... -> factorial(1), which hits the base case and returns 1 back up the call stack: 5*4*3*2*1 = 120.',
      },
    ],
    howItWorks: [
      'Each recursive call gets its own fresh set of local parameters on the call stack.',
      'Calls keep stacking until the base case returns without making another recursive call.',
      'Results unwind backward from the deepest call to the original caller.',
    ],
    commonMistakes: [
      'Missing or unreachable base case, which causes infinite recursion and a stack overflow crash.',
      'Forgetting to return the result of the recursive call (e.g., writing factorial(n - 1); instead of return n * factorial(n - 1);).',
      'Using static or global variables carelessly across recursive calls without resetting them.',
    ],
  },
];

export const C_TOPIC_MAP: Record<CTopicId, CTopicGuide> = C_TOPIC_GUIDES.reduce(
  (acc, topic) => {
    acc[topic.id] = topic;
    return acc;
  },
  {} as Record<CTopicId, CTopicGuide>
);
