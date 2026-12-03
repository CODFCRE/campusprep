import { CQuestionRecord } from '../types';

export const C_QUESTIONS_LOOPS: CQuestionRecord[] = [
  // =========================================================
  // TOPIC 04: FOR LOOP (13 questions)
  // =========================================================
  {
    id: '04_for_loop_01',
    number: 27,
    topicId: '04_for_loop',
    topicName: 'For Loop',
    sourceRef: 'Topic 04 · Q1',
    title: 'Print Even Numbers Between 1 and 100 (For Loop)',
    originalStatement: 'Print all even numbers between 1 and 100 using a for loop.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Use a for loop starting at 2 up to 100 (incrementing by 2 each iteration) to print every even integer between 1 and 100.',
    inputFormat: 'No input required.',
    outputFormat: 'All even numbers from 2 to 100 separated by spaces.',
    algorithm: [
      'Start.',
      'Initialize a for loop with i = 2.',
      'Repeat while i <= 100, increasing i by 2 after each step.',
      'Print i in each iteration.',
      'Print a newline and stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'Begin execution', shape: 'start' },
      { id: 'n2', label: 'Initialize i = 2', detail: 'First even number', shape: 'process' },
      { id: 'n3', label: 'Is i <= 100?', detail: 'Check loop bound', shape: 'decision' },
      { id: 'n4', label: 'Print i & i += 2', detail: 'Output even integer and step by 2', shape: 'process' },
      { id: 'n5', label: 'End', detail: 'Return 0', shape: 'end' },
    ],
    sampleInput: '(No input required)',
    sampleOutput:
      '2 4 6 8 10 12 14 16 18 20 22 24 26 28 30 32 34 36 38 40 42 44 46 48 50 52 54 56 58 60 62 64 66 68 70 72 74 76 78 80 82 84 86 88 90 92 94 96 98 100',
    dryRun: [
      'Iteration 1: i = 2 (<= 100) -> prints 2, then i becomes 4.',
      'Iteration 2: i = 4 (<= 100) -> prints 4, then i becomes 6.',
      '...',
      'Iteration 50: i = 100 (<= 100) -> prints 100, then i becomes 102.',
      'Check i <= 100: 102 <= 100 is false -> loop terminates.',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    for (int i = 2; i <= 100; i += 2) {
        if (i > 2) {
            printf(" ");
        }
        printf("%d", i);
    }
    printf("\\n");
    return 0;
}`,
    solutionExplanation:
      'Stepping i += 2 from 2 prints all 50 even integers from 2 through 100 without needing an extra modulo check inside the loop.',
    requiredConstruct: 'for',
    judgeCases: [
      {
        label: 'All 50 even numbers 2..100',
        stdin: '\n',
        expectedStdout:
          '2 4 6 8 10 12 14 16 18 20 22 24 26 28 30 32 34 36 38 40 42 44 46 48 50 52 54 56 58 60 62 64 66 68 70 72 74 76 78 80 82 84 86 88 90 92 94 96 98 100',
        matchType: 'number_sequence',
        expectedNumbers: Array.from({ length: 50 }, (_, idx) => (idx + 1) * 2),
      },
    ],
  },
  {
    id: '04_for_loop_02',
    number: 28,
    topicId: '04_for_loop',
    topicName: 'For Loop',
    sourceRef: 'Topic 04 · Q2',
    title: 'Sum of First N Natural Numbers (For Loop)',
    originalStatement: 'Find the sum of the first N natural numbers using a for loop.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Read a positive integer N and accumulate 1 + 2 + ... + N inside a for loop.',
    inputFormat: 'A single integer N.',
    outputFormat: 'Print the sum (e.g., "Sum = 55").',
    algorithm: [
      'Start and read integer n.',
      'Initialize sum = 0.',
      'Run a for loop from i = 1 to i <= n, adding i to sum.',
      'Print sum and stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'Begin execution', shape: 'start' },
      { id: 'n2', label: 'Input n, sum = 0', detail: 'Read limit N and reset accumulator', shape: 'process' },
      { id: 'n3', label: 'Is i <= n?', detail: 'for i = 1 to n', shape: 'decision' },
      { id: 'n4', label: 'sum += i; i++', detail: 'Add current integer to sum', shape: 'process' },
      { id: 'n5', label: 'Print sum & End', detail: 'Output total sum', shape: 'end' },
    ],
    sampleInput: '10',
    sampleOutput: 'Sum = 55',
    dryRun: [
      'Input read: n = 10, sum = 0.',
      'i = 1 -> sum = 1; i = 2 -> sum = 3; ... i = 10 -> sum = 55.',
      'Loop exits when i becomes 11; prints "Sum = 55".',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    int n;
    long long sum = 0;
    printf("Enter a positive integer: ");
    if (scanf("%d", &n) != 1) {
        return 0;
    }
    for (int i = 1; i <= n; i++) {
        sum += i;
    }
    printf("Sum = %lld\\n", sum);
    return 0;
}`,
    solutionExplanation:
      'Using long long for sum prevents integer overflow when N is large.',
    requiredConstruct: 'for',
    judgeCases: [
      {
        label: 'N = 10',
        stdin: '10\n',
        expectedStdout: 'Sum = 55',
        matchType: 'number_exact',
        expectedNumbers: [55],
      },
      {
        label: 'N = 1 boundary',
        stdin: '1\n',
        expectedStdout: 'Sum = 1',
        isHidden: true,
        matchType: 'number_exact',
        expectedNumbers: [1],
      },
      {
        label: 'N = 100',
        stdin: '100\n',
        expectedStdout: 'Sum = 5050',
        isHidden: true,
        matchType: 'number_exact',
        expectedNumbers: [5050],
      },
    ],
  },
  {
    id: '04_for_loop_03',
    number: 29,
    topicId: '04_for_loop',
    topicName: 'For Loop',
    sourceRef: 'Topic 04 · Q3',
    title: 'Factorial of a Number (For Loop)',
    originalStatement: 'Find the factorial of a given number using a for loop.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Read a non-negative integer n and compute n! = 1 × 2 × ... × n using a for loop (with 0! = 1).',
    inputFormat: 'A single integer n.',
    outputFormat: 'Print "Factorial = <value>" or an error message if n < 0.',
    algorithm: [
      'Start and read integer n.',
      'If n < 0, print that factorial is not defined for negative integers and exit.',
      'Initialize fact = 1.',
      'Run a for loop from i = 1 to i <= n multiplying fact *= i.',
      'Print fact and stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'Begin execution', shape: 'start' },
      { id: 'n2', label: 'Input n', detail: 'Read integer n', shape: 'process' },
      { id: 'n3', label: 'Is n < 0?', detail: 'Guard negative input', shape: 'decision' },
      { id: 'n4', label: 'for i = 1..n: fact *= i', detail: 'Multiply 1 through n', shape: 'process' },
      { id: 'n5', label: 'Print Factorial & End', detail: 'Display result', shape: 'end' },
    ],
    sampleInput: '5',
    sampleOutput: 'Factorial = 120',
    dryRun: [
      'Input read: n = 5, fact = 1.',
      'i=1: fact=1; i=2: fact=2; i=3: fact=6; i=4: fact=24; i=5: fact=120.',
      'Print "Factorial = 120".',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    int n;
    unsigned long long fact = 1;
    printf("Enter a number: ");
    if (scanf("%d", &n) != 1) {
        return 0;
    }
    if (n < 0) {
        printf("Factorial is not defined for negative integers\\n");
        return 0;
    }
    for (int i = 1; i <= n; i++) {
        fact *= (unsigned long long)i;
    }
    printf("Factorial = %llu\\n", fact);
    return 0;
}`,
    solutionExplanation:
      'Starting fact at 1 ensures 0! evaluates cleanly to 1 because the for loop performs zero iterations.',
    requiredConstruct: 'for',
    judgeCases: [
      {
        label: 'Factorial of 5',
        stdin: '5\n',
        expectedStdout: 'Factorial = 120',
        matchType: 'number_exact',
        expectedNumbers: [120],
      },
      {
        label: 'Factorial of 0 boundary',
        stdin: '0\n',
        expectedStdout: 'Factorial = 1',
        isHidden: true,
        matchType: 'number_exact',
        expectedNumbers: [1],
        failureHint: 'By definition, 0! = 1.',
      },
      {
        label: 'Factorial of 7',
        stdin: '7\n',
        expectedStdout: 'Factorial = 5040',
        isHidden: true,
        matchType: 'number_exact',
        expectedNumbers: [5040],
      },
    ],
  },
  {
    id: '04_for_loop_04',
    number: 30,
    topicId: '04_for_loop',
    topicName: 'For Loop',
    sourceRef: 'Topic 04 · Q4',
    title: 'Multiplication Table of a Number',
    originalStatement: 'Print the multiplication table of a number entered by the user.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Read an integer n and print its multiplication table from 1 to 10 in the form "n x i = product".',
    inputFormat: 'A single integer n.',
    outputFormat: '10 lines showing n x 1 through n x 10.',
    algorithm: [
      'Start and read integer n.',
      'Run a for loop with i from 1 to 10.',
      'In each step print n, i, and n * i.',
      'Stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'Begin execution', shape: 'start' },
      { id: 'n2', label: 'Input n', detail: 'Read multiplier n', shape: 'process' },
      { id: 'n3', label: 'Is i <= 10?', detail: 'for i = 1 to 10', shape: 'decision' },
      { id: 'n4', label: 'Print n x i = n*i', detail: 'Output table row', shape: 'process' },
      { id: 'n5', label: 'End', detail: 'Return 0', shape: 'end' },
    ],
    sampleInput: '7',
    sampleOutput:
      '7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35\n7 x 6 = 42\n7 x 7 = 49\n7 x 8 = 56\n7 x 9 = 63\n7 x 10 = 70',
    dryRun: [
      'Input read: n = 7.',
      'i = 1 -> prints "7 x 1 = 7".',
      '...',
      'i = 10 -> prints "7 x 10 = 70" and loop ends.',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    int n;
    printf("Enter a number: ");
    if (scanf("%d", &n) != 1) {
        return 0;
    }
    for (int i = 1; i <= 10; i++) {
        printf("%d x %d = %d\\n", n, i, n * i);
    }
    return 0;
}`,
    solutionExplanation:
      'A single for loop runs i from 1 to 10 and computes n * i on each line.',
    requiredConstruct: 'for',
    judgeCases: [
      {
        label: 'Table of 7',
        stdin: '7\n',
        expectedStdout:
          '7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35\n7 x 6 = 42\n7 x 7 = 49\n7 x 8 = 56\n7 x 9 = 63\n7 x 10 = 70',
        matchType: 'number_sequence',
        expectedNumbers: [7, 1, 7, 7, 2, 14, 7, 3, 21, 7, 4, 28, 7, 5, 35, 7, 6, 42, 7, 7, 49, 7, 8, 56, 7, 9, 63, 7, 10, 70],
      },
      {
        label: 'Table of 3',
        stdin: '3\n',
        expectedStdout:
          '3 x 1 = 3\n3 x 2 = 6\n3 x 3 = 9\n3 x 4 = 12\n3 x 5 = 15\n3 x 6 = 18\n3 x 7 = 21\n3 x 8 = 24\n3 x 9 = 27\n3 x 10 = 30',
        isHidden: true,
        matchType: 'number_sequence',
        expectedNumbers: [3, 1, 3, 3, 2, 6, 3, 3, 9, 3, 4, 12, 3, 5, 15, 3, 6, 18, 3, 7, 21, 3, 8, 24, 3, 9, 27, 3, 10, 30],
      },
    ],
  },
  {
    id: '04_for_loop_05',
    number: 31,
    topicId: '04_for_loop',
    topicName: 'For Loop',
    sourceRef: 'Topic 04 · Q5',
    title: 'Count Digits in an Integer (For Loop)',
    originalStatement: 'Count the number of digits in an integer using a for loop.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Read an integer n and count how many digits it contains using a for loop that repeatedly divides by 10. Handle 0 (which has 1 digit) and negative integers properly.',
    inputFormat: 'A single integer n.',
    outputFormat: 'Print "Digits = <count>".',
    algorithm: [
      'Start and read integer n.',
      'If n == 0, set count = 1.',
      'Otherwise take absolute value t = (n < 0) ? -n : n and run for (; t != 0; t /= 10) incrementing count.',
      'Print count and stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'Begin execution', shape: 'start' },
      { id: 'n2', label: 'Input n', detail: 'Read integer n', shape: 'process' },
      { id: 'n3', label: 'Is n == 0?', detail: '0 has 1 digit', shape: 'decision' },
      { id: 'n4', label: 'for (; t != 0; t /= 10)', detail: 'Increment count each division', shape: 'process' },
      { id: 'n5', label: 'Print Digits & End', detail: 'Output digit count', shape: 'end' },
    ],
    sampleInput: '94025',
    sampleOutput: 'Digits = 5',
    dryRun: [
      'Input read: n = 94025, t = 94025, count = 0.',
      'Pass 1: count=1, t=9402; Pass 2: count=2, t=940; Pass 3: count=3, t=94; Pass 4: count=4, t=9; Pass 5: count=5, t=0.',
      'Loop ends; prints "Digits = 5".',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    long long n;
    int count = 0;
    printf("Enter an integer: ");
    if (scanf("%lld", &n) != 1) {
        return 0;
    }
    if (n == 0) {
        count = 1;
    } else {
        long long t;
        if (n < 0) {
            t = -n;
        } else {
            t = n;
        }
        for (; t != 0; t /= 10) {
            count++;
        }
    }
    printf("Digits = %d\\n", count);
    return 0;
}`,
    solutionExplanation:
      'Uses the update expression of the for loop (t /= 10) to strip one digit per pass until t becomes 0.',
    requiredConstruct: 'for',
    judgeCases: [
      {
        label: '5-digit integer',
        stdin: '94025\n',
        expectedStdout: 'Digits = 5',
        matchType: 'number_exact',
        expectedNumbers: [5],
      },
      {
        label: 'Zero boundary',
        stdin: '0\n',
        expectedStdout: 'Digits = 1',
        isHidden: true,
        matchType: 'number_exact',
        expectedNumbers: [1],
        failureHint: 'The integer 0 has 1 digit.',
      },
      {
        label: 'Negative integer',
        stdin: '-1024\n',
        expectedStdout: 'Digits = 4',
        isHidden: true,
        matchType: 'number_exact',
        expectedNumbers: [4],
      },
    ],
  },
  {
    id: '04_for_loop_06',
    number: 32,
    topicId: '04_for_loop',
    topicName: 'For Loop',
    sourceRef: 'Topic 04 · Q6',
    title: 'Sum of Odd Numbers Between 1 and N',
    originalStatement: 'Calculate the sum of all odd numbers between 1 and N.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Read integer N and find the sum of all odd integers from 1 up to N (inclusive if N is odd).',
    inputFormat: 'A single integer N.',
    outputFormat: 'Print "Sum of odd numbers = <value>".',
    algorithm: [
      'Start and read integer n.',
      'Initialize sum = 0.',
      'Run for (int i = 1; i <= n; i += 2) adding i to sum.',
      'Print sum and stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'Begin execution', shape: 'start' },
      { id: 'n2', label: 'Input n, sum = 0', detail: 'Read upper limit N', shape: 'process' },
      { id: 'n3', label: 'Is i <= n?', detail: 'for i = 1; i <= n; i += 2', shape: 'decision' },
      { id: 'n4', label: 'sum += i', detail: 'Add each odd number', shape: 'process' },
      { id: 'n5', label: 'Print sum & End', detail: 'Display total', shape: 'end' },
    ],
    sampleInput: '9',
    sampleOutput: 'Sum of odd numbers = 25',
    dryRun: [
      'Input read: n = 9, sum = 0.',
      'Odd values visited: 1, 3, 5, 7, 9.',
      'sum = 1 + 3 + 5 + 7 + 9 = 25.',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    int n;
    long long sum = 0;
    printf("Enter a positive integer: ");
    if (scanf("%d", &n) != 1) {
        return 0;
    }
    for (int i = 1; i <= n; i += 2) {
        sum += i;
    }
    printf("Sum of odd numbers = %lld\\n", sum);
    return 0;
}`,
    solutionExplanation:
      'Starting at 1 and incrementing by 2 visits only odd integers up to N.',
    requiredConstruct: 'for',
    judgeCases: [
      {
        label: 'Odd limit 9',
        stdin: '9\n',
        expectedStdout: 'Sum of odd numbers = 25',
        matchType: 'number_exact',
        expectedNumbers: [25],
      },
      {
        label: 'Even limit 10',
        stdin: '10\n',
        expectedStdout: 'Sum of odd numbers = 25',
        isHidden: true,
        matchType: 'number_exact',
        expectedNumbers: [25],
      },
      {
        label: 'Limit 1',
        stdin: '1\n',
        expectedStdout: 'Sum of odd numbers = 1',
        isHidden: true,
        matchType: 'number_exact',
        expectedNumbers: [1],
      },
    ],
  },
  {
    id: '04_for_loop_07',
    number: 33,
    topicId: '04_for_loop',
    topicName: 'For Loop',
    sourceRef: 'Topic 04 · Q7',
    title: 'Fibonacci Series up to N Terms (For Loop)',
    originalStatement: 'Print the first N terms of the Fibonacci series using a for loop.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Generate and print the first N terms of the Fibonacci sequence starting with 0 and 1 (0, 1, 1, 2, 3, 5, ...) using a for loop.',
    inputFormat: 'A single integer N (>= 1).',
    outputFormat: 'First N Fibonacci numbers separated by spaces.',
    algorithm: [
      'Start and read integer n.',
      'Initialize a = 0, b = 1.',
      'Run a for loop from i = 1 to n.',
      'In each step print a, compute next = a + b, then shift a = b and b = next.',
      'Stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'Begin execution', shape: 'start' },
      { id: 'n2', label: 'Input n; a=0, b=1', detail: 'Set first two Fibonacci terms', shape: 'process' },
      { id: 'n3', label: 'Is i <= n?', detail: 'for i = 1 to n', shape: 'decision' },
      { id: 'n4', label: 'Print a; update a, b', detail: 'next = a + b; a = b; b = next', shape: 'process' },
      { id: 'n5', label: 'End', detail: 'Return 0', shape: 'end' },
    ],
    sampleInput: '7',
    sampleOutput: '0 1 1 2 3 5 8',
    dryRun: [
      'n = 7, a = 0, b = 1.',
      'i=1: print 0, a=1, b=1; i=2: print 1, a=1, b=2; i=3: print 1, a=2, b=3;',
      'i=4: print 2; i=5: print 3; i=6: print 5; i=7: print 8.',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    int n;
    long long a = 0, b = 1;
    printf("Enter number of terms: ");
    if (scanf("%d", &n) != 1) {
        return 0;
    }
    for (int i = 1; i <= n; i++) {
        if (i > 1) {
            printf(" ");
        }
        printf("%lld", a);
        long long next = a + b;
        a = b;
        b = next;
    }
    printf("\\n");
    return 0;
}`,
    solutionExplanation:
      'Printing a before advancing (a, b) -> (b, a + b) handles N = 1, N = 2, and larger values uniformly.',
    requiredConstruct: 'for',
    judgeCases: [
      {
        label: 'First 7 terms',
        stdin: '7\n',
        expectedStdout: '0 1 1 2 3 5 8',
        matchType: 'number_sequence',
        expectedNumbers: [0, 1, 1, 2, 3, 5, 8],
      },
      {
        label: 'Single term N = 1',
        stdin: '1\n',
        expectedStdout: '0',
        isHidden: true,
        matchType: 'number_sequence',
        expectedNumbers: [0],
      },
      {
        label: 'First 10 terms',
        stdin: '10\n',
        expectedStdout: '0 1 1 2 3 5 8 13 21 34',
        isHidden: true,
        matchType: 'number_sequence',
        expectedNumbers: [0, 1, 1, 2, 3, 5, 8, 13, 21, 34],
      },
    ],
  },
  {
    id: '04_for_loop_08',
    number: 34,
    topicId: '04_for_loop',
    topicName: 'For Loop',
    sourceRef: 'Topic 04 · Q8',
    title: 'Check Prime Number (For Loop)',
    originalStatement: 'Check whether a given number is prime or not using a for loop.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Read an integer n. Numbers less than 2 are not prime. For n >= 2, use a for loop to check if any integer i from 2 while i * i <= n divides n evenly.',
    inputFormat: 'A single integer n.',
    outputFormat: 'Print "Prime" or "Not prime".',
    algorithm: [
      'Start and read integer n.',
      'Initialize isPrime = 1.',
      'If n < 2, set isPrime = 0.',
      'Otherwise loop i from 2 while i * i <= n: if n % i == 0, set isPrime = 0 and break.',
      'Print "Prime" if isPrime is 1; otherwise print "Not prime".',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'Begin execution', shape: 'start' },
      { id: 'n2', label: 'Input n', detail: 'Read integer n', shape: 'process' },
      { id: 'n3', label: 'Is n < 2?', detail: '0, 1, negative are not prime', shape: 'decision' },
      { id: 'n4', label: 'for i=2; i*i<=n; i++', detail: 'Check if n % i == 0', shape: 'decision' },
      { id: 'n5', label: 'Print Prime / Not prime', detail: 'Display primality result', shape: 'end' },
    ],
    sampleInput: '29',
    sampleOutput: 'Prime',
    dryRun: [
      'Input read: n = 29, isPrime = 1.',
      'Loop i = 2, 3, 4, 5 (since 5*5=25 <= 29, 6*6=36 > 29): none divides 29.',
      'isPrime remains 1 -> prints "Prime".',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    int n, isPrime = 1;
    printf("Enter a number: ");
    if (scanf("%d", &n) != 1) {
        return 0;
    }
    if (n < 2) {
        isPrime = 0;
    } else {
        for (int i = 2; i * i <= n; i++) {
            if (n % i == 0) {
                isPrime = 0;
                break;
            }
        }
    }
    if (isPrime) {
        printf("Prime\\n");
    } else {
        printf("Not prime\\n");
    }
    return 0;
}`,
    solutionExplanation:
      'Testing divisors only up to sqrt(n) via i * i <= n is both fast and exact, while n < 2 guards 1, 0, and negatives.',
    requiredConstruct: 'for',
    judgeCases: [
      {
        label: 'Prime 29',
        stdin: '29\n',
        expectedStdout: 'Prime',
        matchType: 'text_keywords',
        requiredKeywords: ['prime'],
        forbiddenKeywords: ['not prime', 'not a prime'],
      },
      {
        label: 'Edge case 1',
        stdin: '1\n',
        expectedStdout: 'Not prime',
        isHidden: true,
        matchType: 'text_keywords',
        requiredKeywords: ['not'],
        failureHint: '1 is NOT a prime number.',
      },
      {
        label: 'Even prime 2',
        stdin: '2\n',
        expectedStdout: 'Prime',
        isHidden: true,
        matchType: 'text_keywords',
        requiredKeywords: ['prime'],
        forbiddenKeywords: ['not prime', 'not a prime'],
      },
      {
        label: 'Composite 49',
        stdin: '49\n',
        expectedStdout: 'Not prime',
        isHidden: true,
        matchType: 'text_keywords',
        requiredKeywords: ['not'],
      },
    ],
  },
  {
    id: '04_for_loop_09',
    number: 35,
    topicId: '04_for_loop',
    topicName: 'For Loop',
    sourceRef: 'Topic 04 · Q9',
    title: 'Reverse Digits of an Integer (For Loop)',
    originalStatement: 'Reverse the digits of a given integer using a for loop.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Read an integer n and reverse its digits using a for loop (for example, 1234 becomes 4321, and -120 becomes -21).',
    inputFormat: 'A single integer n.',
    outputFormat: 'Print "Reverse = <value>".',
    algorithm: [
      'Start and read integer n.',
      'Preserve sign if n < 0 and work with positive t.',
      'Initialize rev = 0.',
      'Use for (; t != 0; t /= 10) to shift rev = rev * 10 + (t % 10).',
      'Reapply negative sign if original n < 0, print rev, and stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'Begin execution', shape: 'start' },
      { id: 'n2', label: 'Input n; t = |n|, rev = 0', detail: 'Save sign and initialize rev', shape: 'process' },
      { id: 'n3', label: 'Is t != 0?', detail: 'for (; t != 0; t /= 10)', shape: 'decision' },
      { id: 'n4', label: 'rev = rev*10 + t%10', detail: 'Append last digit to rev', shape: 'process' },
      { id: 'n5', label: 'Print Reverse & End', detail: 'Apply sign and print rev', shape: 'end' },
    ],
    sampleInput: '1234',
    sampleOutput: 'Reverse = 4321',
    dryRun: [
      'n = 1234 -> t = 1234, rev = 0.',
      'Pass 1: rev = 4, t = 123; Pass 2: rev = 43, t = 12;',
      'Pass 3: rev = 432, t = 1; Pass 4: rev = 4321, t = 0 -> print 4321.',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    int n;
    long long t, rev = 0;
    printf("Enter an integer: ");
    if (scanf("%d", &n) != 1) {
        return 0;
    }
    if (n < 0) {
        t = -(long long)n;
    } else {
        t = (long long)n;
    }
    for (; t != 0; t /= 10) {
        rev = rev * 10 + (t % 10);
    }
    if (n < 0) {
        rev = -rev;
    }
    printf("Reverse = %lld\\n", rev);
    return 0;
}`,
    solutionExplanation:
      'The for loop header puts the exit test t != 0 and digit-drop t /= 10 cleanly in one place while preserving the sign.',
    requiredConstruct: 'for',
    judgeCases: [
      {
        label: 'Positive 1234',
        stdin: '1234\n',
        expectedStdout: 'Reverse = 4321',
        matchType: 'number_exact',
        expectedNumbers: [4321],
      },
      {
        label: 'Zero boundary',
        stdin: '0\n',
        expectedStdout: 'Reverse = 0',
        isHidden: true,
        matchType: 'number_exact',
        expectedNumbers: [0],
      },
      {
        label: 'Negative integer',
        stdin: '-508\n',
        expectedStdout: 'Reverse = -805',
        isHidden: true,
        matchType: 'number_exact',
        expectedNumbers: [-805],
      },
    ],
  },
  {
    id: '04_for_loop_10',
    number: 36,
    topicId: '04_for_loop',
    topicName: 'For Loop',
    sourceRef: 'Topic 04 · Q10',
    title: 'Sum of Digits (For Loop)',
    originalStatement: 'Find the sum of digits of a given number.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Read an integer n and calculate the sum of all its individual digits using a for loop.',
    inputFormat: 'A single integer n.',
    outputFormat: 'Print "Sum of digits = <value>".',
    algorithm: [
      'Start and read integer n.',
      'Convert negative input to positive magnitude t.',
      'Initialize sum = 0.',
      'Use for (; t > 0; t /= 10) to add t % 10 into sum.',
      'Print sum and stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'Begin execution', shape: 'start' },
      { id: 'n2', label: 'Input n; t = |n|, sum = 0', detail: 'Initialize accumulator', shape: 'process' },
      { id: 'n3', label: 'Is t > 0?', detail: 'for (; t > 0; t /= 10)', shape: 'decision' },
      { id: 'n4', label: 'sum += t % 10', detail: 'Add rightmost digit', shape: 'process' },
      { id: 'n5', label: 'Print Sum & End', detail: 'Display sum of digits', shape: 'end' },
    ],
    sampleInput: '459',
    sampleOutput: 'Sum of digits = 18',
    dryRun: [
      'n = 459 -> t = 459, sum = 0.',
      'Pass 1: sum = 9, t = 45; Pass 2: sum = 14, t = 4; Pass 3: sum = 18, t = 0.',
      'Prints "Sum of digits = 18".',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    long long n, t;
    int sum = 0;
    printf("Enter an integer: ");
    if (scanf("%lld", &n) != 1) {
        return 0;
    }
    if (n < 0) {
        t = -n;
    } else {
        t = n;
    }
    for (; t > 0; t /= 10) {
        sum += (int)(t % 10);
    }
    printf("Sum of digits = %d\\n", sum);
    return 0;
}`,
    solutionExplanation:
      'Taking t = |n| handles negative inputs cleanly and the for loop strips digits with t /= 10.',
    requiredConstruct: 'for',
    judgeCases: [
      {
        label: '3-digit integer',
        stdin: '459\n',
        expectedStdout: 'Sum of digits = 18',
        matchType: 'number_exact',
        expectedNumbers: [18],
      },
      {
        label: 'Zero boundary',
        stdin: '0\n',
        expectedStdout: 'Sum of digits = 0',
        isHidden: true,
        matchType: 'number_exact',
        expectedNumbers: [0],
      },
      {
        label: 'Negative integer',
        stdin: '-908\n',
        expectedStdout: 'Sum of digits = 17',
        isHidden: true,
        matchType: 'number_exact',
        expectedNumbers: [17],
      },
    ],
  },
  {
    id: '04_for_loop_11',
    number: 37,
    topicId: '04_for_loop',
    topicName: 'For Loop',
    sourceRef: 'Topic 04 · Q11',
    title: 'Palindrome Number Check (For Loop)',
    originalStatement: 'Check whether a given number is a palindrome or not.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'A number is a palindrome if it reads the same forward and backward (e.g., 121, 1331). Negative numbers are not palindromes.',
    inputFormat: 'A single integer n.',
    outputFormat: 'Print "Palindrome" or "Not palindrome".',
    algorithm: [
      'Start and read integer n.',
      'If n < 0, print "Not palindrome" and stop.',
      'Reverse a copy t = n using a for loop: for (; t > 0; t /= 10).',
      'Compare reversed == n and print "Palindrome" or "Not palindrome".',
      'Stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'Begin execution', shape: 'start' },
      { id: 'n2', label: 'Input n', detail: 'Read integer n', shape: 'process' },
      { id: 'n3', label: 'Reverse copy t using for', detail: 'Build reversed integer', shape: 'process' },
      { id: 'n4', label: 'n >= 0 && rev == n?', detail: 'Compare reversed with original', shape: 'decision' },
      { id: 'n5', label: 'Print Result & End', detail: 'Palindrome / Not palindrome', shape: 'end' },
    ],
    sampleInput: '1221',
    sampleOutput: 'Palindrome',
    dryRun: [
      'n = 1221, t = 1221, rev = 0.',
      'After reversing via for loop: rev = 1221.',
      '1221 == 1221 is true -> prints "Palindrome".',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    long long n, rev = 0;
    printf("Enter an integer: ");
    if (scanf("%lld", &n) != 1) {
        return 0;
    }
    for (long long t = n; t > 0; t /= 10) {
        rev = rev * 10 + (t % 10);
    }
    if (n >= 0 && n == rev) {
        printf("Palindrome\\n");
    } else {
        printf("Not palindrome\\n");
    }
    return 0;
}`,
    solutionExplanation:
      'Keep original n untouched by reversing a copy t inside the for loop so the final n == rev check is accurate.',
    requiredConstruct: 'for',
    judgeCases: [
      {
        label: 'Even-digit palindrome',
        stdin: '1221\n',
        expectedStdout: 'Palindrome',
        matchType: 'text_keywords',
        requiredKeywords: ['palindrome'],
        forbiddenKeywords: ['not palindrome', 'not a palindrome'],
      },
      {
        label: 'Non-palindrome',
        stdin: '1234\n',
        expectedStdout: 'Not palindrome',
        isHidden: true,
        matchType: 'text_keywords',
        requiredKeywords: ['not'],
      },
      {
        label: 'Negative number',
        stdin: '-121\n',
        expectedStdout: 'Not palindrome',
        isHidden: true,
        matchType: 'text_keywords',
        requiredKeywords: ['not'],
        failureHint: 'Negative integers are not palindromes.',
      },
    ],
  },
  {
    id: '04_for_loop_12',
    number: 38,
    topicId: '04_for_loop',
    topicName: 'For Loop',
    sourceRef: 'Topic 04 · Q12',
    title: 'Calculate x^n Without pow()',
    originalStatement: 'Calculate x^n without using the built-in power function.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Read base x and non-negative integer exponent n, then compute x^n by multiplying result by x exactly n times in a for loop.',
    inputFormat: 'Two integers x and n (n >= 0).',
    outputFormat: 'Print "Power = <value>".',
    algorithm: [
      'Start and read integers x and n.',
      'Initialize result = 1.',
      'Run a for loop from i = 1 to n, updating result *= x.',
      'Print result and stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'Begin execution', shape: 'start' },
      { id: 'n2', label: 'Input x, n; result = 1', detail: 'Read base and exponent', shape: 'process' },
      { id: 'n3', label: 'Is i <= n?', detail: 'for i = 1 to n', shape: 'decision' },
      { id: 'n4', label: 'result *= x', detail: 'Multiply base x iteratively', shape: 'process' },
      { id: 'n5', label: 'Print Power & End', detail: 'Output result', shape: 'end' },
    ],
    sampleInput: '2 5',
    sampleOutput: 'Power = 32',
    dryRun: [
      'x = 2, n = 5, result = 1.',
      'i=1: 2; i=2: 4; i=3: 8; i=4: 16; i=5: 32.',
      'Prints "Power = 32".',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    long long x;
    int n;
    long long result = 1;
    printf("Enter base: ");
    if (scanf("%lld", &x) != 1) {
        return 0;
    }
    printf("Enter exponent: ");
    if (scanf("%d", &n) != 1) {
        return 0;
    }
    for (int i = 1; i <= n; i++) {
        result *= x;
    }
    printf("Power = %lld\\n", result);
    return 0;
}`,
    solutionExplanation:
      'When n == 0, the loop runs zero times and result stays 1, satisfying x^0 = 1.',
    requiredConstruct: 'for',
    judgeCases: [
      {
        label: '2^5',
        stdin: '2 5\n',
        expectedStdout: 'Power = 32',
        matchType: 'number_exact',
        expectedNumbers: [32],
      },
      {
        label: 'Exponent 0 boundary',
        stdin: '9 0\n',
        expectedStdout: 'Power = 1',
        isHidden: true,
        matchType: 'number_exact',
        expectedNumbers: [1],
      },
      {
        label: 'Negative base odd exponent',
        stdin: '-3 3\n',
        expectedStdout: 'Power = -27',
        isHidden: true,
        matchType: 'number_exact',
        expectedNumbers: [-27],
      },
    ],
  },
  {
    id: '04_for_loop_13',
    number: 39,
    topicId: '04_for_loop',
    topicName: 'For Loop',
    sourceRef: 'Topic 04 · Q13',
    title: 'Print All Prime Numbers Between 1 and N',
    originalStatement: 'Print all prime numbers between 1 and N.',
    difficulty: 'Medium',
    status: 'ready',
    problemExplanation:
      'Read N and print every prime integer from 2 up to N.',
    inputFormat: 'A single integer N.',
    outputFormat: 'Space-separated list of all primes <= N.',
    algorithm: [
      'Start and read integer n.',
      'For each candidate num from 2 to n:',
      'Assume isPrime = 1 and test divisors d from 2 while d * d <= num.',
      'If num % d == 0, mark isPrime = 0 and break.',
      'If isPrime == 1, print num.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'Begin execution', shape: 'start' },
      { id: 'n2', label: 'Input n', detail: 'Read upper limit N', shape: 'process' },
      { id: 'n3', label: 'For num = 2..n', detail: 'Test each candidate', shape: 'decision' },
      { id: 'n4', label: 'Check divisors d*d<=num', detail: 'Print num if no divisor found', shape: 'process' },
      { id: 'n5', label: 'End', detail: 'Return 0', shape: 'end' },
    ],
    sampleInput: '20',
    sampleOutput: '2 3 5 7 11 13 17 19',
    dryRun: [
      'n = 20.',
      '2, 3, 5, 7, 11, 13, 17, 19 have no divisors between 2 and sqrt(num).',
      'Printed output: 2 3 5 7 11 13 17 19.',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    int n, first = 1;
    printf("Enter upper limit: ");
    if (scanf("%d", &n) != 1) {
        return 0;
    }
    for (int num = 2; num <= n; num++) {
        int isPrime = 1;
        for (int d = 2; d * d <= num; d++) {
            if (num % d == 0) {
                isPrime = 0;
                break;
            }
        }
        if (isPrime) {
            if (!first) {
                printf(" ");
            }
            printf("%d", num);
            first = 0;
        }
    }
    printf("\\n");
    return 0;
}`,
    solutionExplanation:
      'Resets isPrime = 1 for every candidate num from 2 to N and breaks out of the divisor check as soon as a factor is found.',
    requiredConstruct: 'for',
    judgeCases: [
      {
        label: 'Primes up to 20',
        stdin: '20\n',
        expectedStdout: '2 3 5 7 11 13 17 19',
        matchType: 'number_sequence',
        expectedNumbers: [2, 3, 5, 7, 11, 13, 17, 19],
      },
      {
        label: 'Primes up to 2',
        stdin: '2\n',
        expectedStdout: '2',
        isHidden: true,
        matchType: 'number_sequence',
        expectedNumbers: [2],
      },
      {
        label: 'Primes up to 30',
        stdin: '30\n',
        expectedStdout: '2 3 5 7 11 13 17 19 23 29',
        isHidden: true,
        matchType: 'number_sequence',
        expectedNumbers: [2, 3, 5, 7, 11, 13, 17, 19, 23, 29],
      },
    ],
  },

  // =========================================================
  // TOPIC 05: WHILE LOOP (15 questions)
  // =========================================================
  {
    id: '05_while_loop_01',
    number: 40,
    topicId: '05_while_loop',
    topicName: 'While Loop',
    sourceRef: 'Topic 05 · Q1',
    title: 'Print Numbers from 1 to 20 (While Loop)',
    originalStatement: 'Print numbers from 1 to 20 using a while loop.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Initialize a counter i = 1 and print each number up to 20 inside a while loop.',
    inputFormat: 'No input required.',
    outputFormat: 'Numbers 1 through 20 separated by spaces.',
    algorithm: [
      'Start and set i = 1.',
      'While i <= 20:',
      'Print i and increment i by 1.',
      'Print newline and stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'Set i = 1', shape: 'start' },
      { id: 'n2', label: 'Is i <= 20?', detail: 'Check while condition', shape: 'decision' },
      { id: 'n3', label: 'Print i & i++', detail: 'Display i and advance counter', shape: 'process' },
      { id: 'n4', label: 'End', detail: 'Return 0', shape: 'end' },
    ],
    sampleInput: '(No input required)',
    sampleOutput: '1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20',
    dryRun: [
      'Start with i = 1.',
      'Prints 1, then 2, ..., up to 20.',
      'When i reaches 21, i <= 20 is false and the while loop terminates.',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    int i = 1;
    while (i <= 20) {
        if (i > 1) {
            printf(" ");
        }
        printf("%d", i);
        i++;
    }
    printf("\\n");
    return 0;
}`,
    solutionExplanation:
      'Initializes i before the while loop and increments i inside the body so the loop advances cleanly toward 20.',
    requiredConstruct: 'while',
    judgeCases: [
      {
        label: 'Sequence 1..20',
        stdin: '\n',
        expectedStdout: '1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20',
        matchType: 'number_sequence',
        expectedNumbers: Array.from({ length: 20 }, (_, idx) => idx + 1),
      },
    ],
  },
  {
    id: '05_while_loop_02',
    number: 41,
    topicId: '05_while_loop',
    topicName: 'While Loop',
    sourceRef: 'Topic 05 · Q2',
    title: 'Print Odd Numbers Between 1 and 100 (While Loop)',
    originalStatement: 'Print all odd numbers between 1 and 100 using a while loop.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Use a while loop starting at 1 and stepping by 2 up to 99 to print all odd numbers between 1 and 100.',
    inputFormat: 'No input required.',
    outputFormat: 'Odd integers 1 through 99 separated by spaces.',
    algorithm: [
      'Start and set i = 1.',
      'While i <= 100:',
      'Print i and add 2 to i.',
      'Stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'Set i = 1', shape: 'start' },
      { id: 'n2', label: 'Is i <= 100?', detail: 'while loop guard', shape: 'decision' },
      { id: 'n3', label: 'Print i & i += 2', detail: 'Output odd integer', shape: 'process' },
      { id: 'n4', label: 'End', detail: 'Return 0', shape: 'end' },
    ],
    sampleInput: '(No input required)',
    sampleOutput:
      '1 3 5 7 9 11 13 15 17 19 21 23 25 27 29 31 33 35 37 39 41 43 45 47 49 51 53 55 57 59 61 63 65 67 69 71 73 75 77 79 81 83 85 87 89 91 93 95 97 99',
    dryRun: [
      'Start i = 1 -> prints 1, i = 3 -> prints 3, ..., i = 99 -> prints 99.',
      'Next i = 101 fails i <= 100 -> loop stops.',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    int i = 1;
    while (i <= 100) {
        if (i > 1) {
            printf(" ");
        }
        printf("%d", i);
        i += 2;
    }
    printf("\\n");
    return 0;
}`,
    solutionExplanation:
      'Advancing by i += 2 visits only odd integers from 1 through 99.',
    requiredConstruct: 'while',
    judgeCases: [
      {
        label: 'All 50 odd numbers 1..99',
        stdin: '\n',
        expectedStdout:
          '1 3 5 7 9 11 13 15 17 19 21 23 25 27 29 31 33 35 37 39 41 43 45 47 49 51 53 55 57 59 61 63 65 67 69 71 73 75 77 79 81 83 85 87 89 91 93 95 97 99',
        matchType: 'number_sequence',
        expectedNumbers: Array.from({ length: 50 }, (_, idx) => idx * 2 + 1),
      },
    ],
  },
  {
    id: '05_while_loop_03',
    number: 42,
    topicId: '05_while_loop',
    topicName: 'While Loop',
    sourceRef: 'Topic 05 · Q3',
    title: 'Sum of Digits (While Loop)',
    originalStatement: 'Find the sum of digits of a given number using a while loop.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Use a while loop to extract digits from n via % 10 and divide n by 10 until n reaches 0.',
    inputFormat: 'A single integer n.',
    outputFormat: 'Print "Sum of digits = <value>".',
    algorithm: [
      'Start and read integer n.',
      'If n < 0, make n positive.',
      'Initialize sum = 0.',
      'While n > 0: add n % 10 to sum, then set n = n / 10.',
      'Print sum and stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'Begin execution', shape: 'start' },
      { id: 'n2', label: 'Input n; n = |n|, sum = 0', detail: 'Normalize sign', shape: 'process' },
      { id: 'n3', label: 'Is n > 0?', detail: 'while loop condition', shape: 'decision' },
      { id: 'n4', label: 'sum += n%10; n /= 10', detail: 'Accumulate digit & drop last digit', shape: 'process' },
      { id: 'n5', label: 'Print Sum & End', detail: 'Return 0', shape: 'end' },
    ],
    sampleInput: '837',
    sampleOutput: 'Sum of digits = 18',
    dryRun: [
      'n = 837, sum = 0.',
      'Pass 1: sum = 7, n = 83; Pass 2: sum = 10, n = 8; Pass 3: sum = 18, n = 0.',
      'While n > 0 stops -> prints "Sum of digits = 18".',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    long long n;
    int sum = 0;
    printf("Enter an integer: ");
    if (scanf("%lld", &n) != 1) {
        return 0;
    }
    if (n < 0) {
        n = -n;
    }
    while (n > 0) {
        sum += (int)(n % 10);
        n /= 10;
    }
    printf("Sum of digits = %d\\n", sum);
    return 0;
}`,
    solutionExplanation:
      'Uses a true while (n > 0) loop; when n is 0, sum stays 0 as expected.',
    requiredConstruct: 'while',
    judgeCases: [
      {
        label: 'Positive 837',
        stdin: '837\n',
        expectedStdout: 'Sum of digits = 18',
        matchType: 'number_exact',
        expectedNumbers: [18],
      },
      {
        label: 'Zero boundary',
        stdin: '0\n',
        expectedStdout: 'Sum of digits = 0',
        isHidden: true,
        matchType: 'number_exact',
        expectedNumbers: [0],
      },
      {
        label: 'Negative -451',
        stdin: '-451\n',
        expectedStdout: 'Sum of digits = 10',
        isHidden: true,
        matchType: 'number_exact',
        expectedNumbers: [10],
      },
    ],
  },
  {
    id: '05_while_loop_04',
    number: 43,
    topicId: '05_while_loop',
    topicName: 'While Loop',
    sourceRef: 'Topic 05 · Q4',
    title: 'Reverse an Integer (While Loop)',
    originalStatement: 'Reverse a given integer using a while loop.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Use a while loop to build the reversed integer digit by digit from right to left.',
    inputFormat: 'A single integer n.',
    outputFormat: 'Print "Reverse = <value>".',
    algorithm: [
      'Start and read integer n.',
      'Set t = (n < 0) ? -n : n and rev = 0.',
      'While t != 0: rev = rev * 10 + (t % 10), then t /= 10.',
      'If n < 0, negate rev.',
      'Print rev and stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'Begin execution', shape: 'start' },
      { id: 'n2', label: 'Input n; t=|n|, rev=0', detail: 'Prepare copy t', shape: 'process' },
      { id: 'n3', label: 'Is t != 0?', detail: 'while loop guard', shape: 'decision' },
      { id: 'n4', label: 'rev = rev*10 + t%10; t /= 10', detail: 'Shift and append digit', shape: 'process' },
      { id: 'n5', label: 'Print Reverse & End', detail: 'Return 0', shape: 'end' },
    ],
    sampleInput: '5678',
    sampleOutput: 'Reverse = 8765',
    dryRun: [
      'n = 5678, t = 5678, rev = 0.',
      'rev transitions: 8 -> 87 -> 876 -> 8765 as t drops to 0.',
      'Prints "Reverse = 8765".',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    int n;
    long long t, rev = 0;
    printf("Enter an integer: ");
    if (scanf("%d", &n) != 1) {
        return 0;
    }
    if (n < 0) {
        t = -(long long)n;
    } else {
        t = (long long)n;
    }
    while (t != 0) {
        rev = rev * 10 + (t % 10);
        t /= 10;
    }
    if (n < 0) {
        rev = -rev;
    }
    printf("Reverse = %lld\\n", rev);
    return 0;
}`,
    solutionExplanation:
      'Taking magnitude before reversing avoids platform-specific modulo quirks on negative integers and restores the minus sign afterward.',
    requiredConstruct: 'while',
    judgeCases: [
      {
        label: 'Positive 5678',
        stdin: '5678\n',
        expectedStdout: 'Reverse = 8765',
        matchType: 'number_exact',
        expectedNumbers: [8765],
      },
      {
        label: 'Zero boundary',
        stdin: '0\n',
        expectedStdout: 'Reverse = 0',
        isHidden: true,
        matchType: 'number_exact',
        expectedNumbers: [0],
      },
      {
        label: 'Negative -246',
        stdin: '-246\n',
        expectedStdout: 'Reverse = -642',
        isHidden: true,
        matchType: 'number_exact',
        expectedNumbers: [-642],
      },
    ],
  },
  {
    id: '05_while_loop_05',
    number: 44,
    topicId: '05_while_loop',
    topicName: 'While Loop',
    sourceRef: 'Topic 05 · Q5',
    title: 'Palindrome Number Check (While Loop)',
    originalStatement: 'Check whether a given number is a palindrome using a while loop.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Reverse a copy of the non-negative integer using a while loop and compare it with the original number.',
    inputFormat: 'A single integer n.',
    outputFormat: 'Print "Palindrome" or "Not palindrome".',
    algorithm: [
      'Start and read integer n.',
      'Set t = n and rev = 0.',
      'While t > 0: rev = rev * 10 + (t % 10), then t /= 10.',
      'If n >= 0 and n == rev, print "Palindrome"; else print "Not palindrome".',
      'Stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'Begin execution', shape: 'start' },
      { id: 'n2', label: 'Input n; t=n, rev=0', detail: 'Copy n so original stays intact', shape: 'process' },
      { id: 'n3', label: 'while (t > 0)', detail: 'Reverse digits of t', shape: 'decision' },
      { id: 'n4', label: 'n >= 0 && n == rev?', detail: 'Compare original and reversed', shape: 'decision' },
      { id: 'n5', label: 'Print Result & End', detail: 'Palindrome / Not palindrome', shape: 'end' },
    ],
    sampleInput: '1331',
    sampleOutput: 'Palindrome',
    dryRun: [
      'n = 1331, t = 1331, rev = 0.',
      'Loop produces rev = 1331.',
      '1331 >= 0 && 1331 == 1331 is true -> "Palindrome".',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    long long n, t, rev = 0;
    printf("Enter an integer: ");
    if (scanf("%lld", &n) != 1) {
        return 0;
    }
    t = n;
    while (t > 0) {
        rev = rev * 10 + (t % 10);
        t /= 10;
    }
    if (n >= 0 && n == rev) {
        printf("Palindrome\\n");
    } else {
        printf("Not palindrome\\n");
    }
    return 0;
}`,
    solutionExplanation:
      'Saving n in t before the while loop ensures n is still available for the final comparison.',
    requiredConstruct: 'while',
    judgeCases: [
      {
        label: 'Palindrome 1331',
        stdin: '1331\n',
        expectedStdout: 'Palindrome',
        matchType: 'text_keywords',
        requiredKeywords: ['palindrome'],
        forbiddenKeywords: ['not palindrome', 'not a palindrome'],
      },
      {
        label: 'Zero boundary',
        stdin: '0\n',
        expectedStdout: 'Palindrome',
        isHidden: true,
        matchType: 'text_keywords',
        requiredKeywords: ['palindrome'],
        forbiddenKeywords: ['not palindrome', 'not a palindrome'],
      },
      {
        label: 'Non-palindrome 123',
        stdin: '123\n',
        expectedStdout: 'Not palindrome',
        isHidden: true,
        matchType: 'text_keywords',
        requiredKeywords: ['not'],
      },
    ],
  },
  {
    id: '05_while_loop_06',
    number: 45,
    topicId: '05_while_loop',
    topicName: 'While Loop',
    sourceRef: 'Topic 05 · Q6',
    title: 'Count Digits in an Integer (While Loop)',
    originalStatement: 'Count the number of digits in an integer using a while loop.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Count how many decimal digits an integer contains using a while loop, handling 0 (1 digit) and negative integers properly.',
    inputFormat: 'A single integer n.',
    outputFormat: 'Print "Digits = <count>".',
    algorithm: [
      'Start and read integer n.',
      'If n == 0, count = 1.',
      'Else take positive t = |n|, set count = 0, and while (t > 0) divide t /= 10 and increment count.',
      'Print count and stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'Begin execution', shape: 'start' },
      { id: 'n2', label: 'Input n', detail: 'Read integer n', shape: 'process' },
      { id: 'n3', label: 'Is n == 0?', detail: '0 has 1 digit', shape: 'decision' },
      { id: 'n4', label: 'while (t > 0)', detail: 't /= 10; count++', shape: 'process' },
      { id: 'n5', label: 'Print Digits & End', detail: 'Return 0', shape: 'end' },
    ],
    sampleInput: '7051',
    sampleOutput: 'Digits = 4',
    dryRun: [
      'n = 7051, t = 7051, count = 0.',
      't becomes 705 (1), 70 (2), 7 (3), 0 (4).',
      'Prints "Digits = 4".',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    long long n;
    int count = 0;
    printf("Enter an integer: ");
    if (scanf("%lld", &n) != 1) {
        return 0;
    }
    if (n == 0) {
        count = 1;
    } else {
        long long t;
        if (n < 0) {
            t = -n;
        } else {
            t = n;
        }
        while (t > 0) {
            t /= 10;
            count++;
        }
    }
    printf("Digits = %d\\n", count);
    return 0;
}`,
    solutionExplanation:
      'Special-casing n == 0 avoids returning 0 digits because the while (t > 0) loop runs 0 times for 0.',
    requiredConstruct: 'while',
    judgeCases: [
      {
        label: '4-digit number',
        stdin: '7051\n',
        expectedStdout: 'Digits = 4',
        matchType: 'number_exact',
        expectedNumbers: [4],
      },
      {
        label: 'Zero boundary',
        stdin: '0\n',
        expectedStdout: 'Digits = 1',
        isHidden: true,
        matchType: 'number_exact',
        expectedNumbers: [1],
      },
      {
        label: 'Negative 3-digit',
        stdin: '-999\n',
        expectedStdout: 'Digits = 3',
        isHidden: true,
        matchType: 'number_exact',
        expectedNumbers: [3],
      },
    ],
  },
  {
    id: '05_while_loop_07',
    number: 46,
    topicId: '05_while_loop',
    topicName: 'While Loop',
    sourceRef: 'Topic 05 · Q7',
    title: 'Factorial of a Number (While Loop)',
    originalStatement: 'Find the factorial of a number using a while loop.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Compute n! using a while loop (multiplying from i = 1 up to n) rather than a for loop.',
    inputFormat: 'A single integer n.',
    outputFormat: 'Print "Factorial = <value>" or negative-input message.',
    algorithm: [
      'Start and read integer n.',
      'If n < 0, print negative error message and exit.',
      'Initialize fact = 1 and i = 1.',
      'While i <= n: multiply fact *= i and increment i++.',
      'Print fact and stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'Begin execution', shape: 'start' },
      { id: 'n2', label: 'Input n; fact=1, i=1', detail: 'Initialize loop state', shape: 'process' },
      { id: 'n3', label: 'Is n < 0?', detail: 'Check invalid negative input', shape: 'decision' },
      { id: 'n4', label: 'while (i <= n)', detail: 'fact *= i; i++', shape: 'process' },
      { id: 'n5', label: 'Print Factorial & End', detail: 'Display factorial', shape: 'end' },
    ],
    sampleInput: '6',
    sampleOutput: 'Factorial = 720',
    dryRun: [
      'n = 6, fact = 1, i = 1.',
      'while i<=6 multiplies 1*2*3*4*5*6 -> fact = 720.',
      'Prints "Factorial = 720".',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    int n, i = 1;
    unsigned long long fact = 1;
    printf("Enter a number: ");
    if (scanf("%d", &n) != 1) {
        return 0;
    }
    if (n < 0) {
        printf("Factorial is not defined for negative integers\\n");
        return 0;
    }
    while (i <= n) {
        fact *= (unsigned long long)i;
        i++;
    }
    printf("Factorial = %llu\\n", fact);
    return 0;
}`,
    solutionExplanation:
      'Uses an explicit counter i = 1 and while (i <= n) loop to satisfy the while-loop constraint.',
    requiredConstruct: 'while',
    judgeCases: [
      {
        label: 'Factorial of 6',
        stdin: '6\n',
        expectedStdout: 'Factorial = 720',
        matchType: 'number_exact',
        expectedNumbers: [720],
      },
      {
        label: 'Factorial of 0 boundary',
        stdin: '0\n',
        expectedStdout: 'Factorial = 1',
        isHidden: true,
        matchType: 'number_exact',
        expectedNumbers: [1],
      },
      {
        label: 'Negative input',
        stdin: '-2\n',
        expectedStdout: 'Factorial is not defined for negative integers',
        isHidden: true,
        matchType: 'text_keywords',
        requiredKeywords: ['not defined'],
      },
    ],
  },
  {
    id: '05_while_loop_08',
    number: 47,
    topicId: '05_while_loop',
    topicName: 'While Loop',
    sourceRef: 'Topic 05 · Q8',
    title: 'Fibonacci Series up to N Terms (While Loop)',
    originalStatement: 'Generate the Fibonacci series up to N terms using a while loop.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Print the first N Fibonacci numbers (starting from 0, 1) using a while loop.',
    inputFormat: 'A single integer N (>= 1).',
    outputFormat: 'First N Fibonacci numbers separated by spaces.',
    algorithm: [
      'Start and read integer n.',
      'Set a = 0, b = 1, count = 1.',
      'While count <= n: print a, compute next = a + b, shift a = b, b = next, and increment count.',
      'Stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'a=0, b=1, count=1', shape: 'start' },
      { id: 'n2', label: 'Input n', detail: 'Read number of terms', shape: 'process' },
      { id: 'n3', label: 'while (count <= n)', detail: 'Loop N times', shape: 'decision' },
      { id: 'n4', label: 'Print a & advance a, b', detail: 'next = a+b; a=b; b=next; count++', shape: 'process' },
      { id: 'n5', label: 'End', detail: 'Return 0', shape: 'end' },
    ],
    sampleInput: '8',
    sampleOutput: '0 1 1 2 3 5 8 13',
    dryRun: [
      'n = 8, a = 0, b = 1, count = 1.',
      'Prints 0, 1, 1, 2, 3, 5, 8, 13 across 8 iterations of while (count <= 8).',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    int n, count = 1;
    long long a = 0, b = 1;
    printf("Enter number of terms: ");
    if (scanf("%d", &n) != 1) {
        return 0;
    }
    while (count <= n) {
        if (count > 1) {
            printf(" ");
        }
        printf("%lld", a);
        long long next = a + b;
        a = b;
        b = next;
        count++;
    }
    printf("\\n");
    return 0;
}`,
    solutionExplanation:
      'Maintains a explicit count variable inside a while loop so exactly N terms are printed.',
    requiredConstruct: 'while',
    judgeCases: [
      {
        label: '8 terms',
        stdin: '8\n',
        expectedStdout: '0 1 1 2 3 5 8 13',
        matchType: 'number_sequence',
        expectedNumbers: [0, 1, 1, 2, 3, 5, 8, 13],
      },
      {
        label: '2 terms boundary',
        stdin: '2\n',
        expectedStdout: '0 1',
        isHidden: true,
        matchType: 'number_sequence',
        expectedNumbers: [0, 1],
      },
    ],
  },
  {
    id: '05_while_loop_09',
    number: 48,
    topicId: '05_while_loop',
    topicName: 'While Loop',
    sourceRef: 'Topic 05 · Q9',
    title: 'Check Prime Number (While Loop)',
    originalStatement: 'Check whether a given number is prime using a while loop.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Test divisors starting from i = 2 up to i * i <= n using a while loop to determine if n is Prime.',
    inputFormat: 'A single integer n.',
    outputFormat: 'Print "Prime" or "Not prime".',
    algorithm: [
      'Start and read integer n.',
      'Initialize isPrime = 1 and i = 2.',
      'If n < 2, set isPrime = 0.',
      'While i * i <= n and isPrime: if n % i == 0 set isPrime = 0, else i++.',
      'Print "Prime" or "Not prime" and stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'isPrime = 1, i = 2', shape: 'start' },
      { id: 'n2', label: 'Input n', detail: 'Read integer n', shape: 'process' },
      { id: 'n3', label: 'Is n < 2?', detail: 'Mark not prime if < 2', shape: 'decision' },
      { id: 'n4', label: 'while (i*i <= n && isPrime)', detail: 'Test divisibility n % i == 0', shape: 'decision' },
      { id: 'n5', label: 'Print Result & End', detail: 'Prime / Not prime', shape: 'end' },
    ],
    sampleInput: '19',
    sampleOutput: 'Prime',
    dryRun: [
      'n = 19, isPrime = 1, i = 2.',
      'i=2 (19%2!=0), i=3 (19%3!=0), i=4 (19%4!=0), i=5 (25>19 loop ends).',
      'isPrime == 1 -> prints "Prime".',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    int n, i = 2, isPrime = 1;
    printf("Enter a number: ");
    if (scanf("%d", &n) != 1) {
        return 0;
    }
    if (n < 2) {
        isPrime = 0;
    }
    while (isPrime && i * i <= n) {
        if (n % i == 0) {
            isPrime = 0;
        }
        i++;
    }
    if (isPrime) {
        printf("Prime\\n");
    } else {
        printf("Not prime\\n");
    }
    return 0;
}`,
    solutionExplanation:
      'The while loop checks i * i <= n and exits early as soon as any divisor sets isPrime = 0.',
    requiredConstruct: 'while',
    judgeCases: [
      {
        label: 'Prime 19',
        stdin: '19\n',
        expectedStdout: 'Prime',
        matchType: 'text_keywords',
        requiredKeywords: ['prime'],
        forbiddenKeywords: ['not prime', 'not a prime'],
      },
      {
        label: 'Composite 25',
        stdin: '25\n',
        expectedStdout: 'Not prime',
        isHidden: true,
        matchType: 'text_keywords',
        requiredKeywords: ['not'],
      },
      {
        label: 'Boundary 0',
        stdin: '0\n',
        expectedStdout: 'Not prime',
        isHidden: true,
        matchType: 'text_keywords',
        requiredKeywords: ['not'],
      },
    ],
  },
  {
    id: '05_while_loop_10',
    number: 49,
    topicId: '05_while_loop',
    topicName: 'While Loop',
    sourceRef: 'Topic 05 · Q10',
    title: 'Sum Numbers Until Zero is Entered',
    originalStatement:
      'Repeatedly accept numbers from the user and calculate their sum until the user enters 0.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Read integers one by one inside a while loop. Stop reading when 0 is entered (sentinel value) and print the total sum.',
    inputFormat: 'A sequence of integers ending with 0.',
    outputFormat: 'Print "Sum = <total>".',
    algorithm: [
      'Start and initialize sum = 0.',
      'Read the first integer num.',
      'While num != 0: add num to sum and read the next integer.',
      'Print sum and stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'sum = 0', shape: 'start' },
      { id: 'n2', label: 'Read num', detail: 'Read first number', shape: 'process' },
      { id: 'n3', label: 'while (num != 0)', detail: 'Stop on sentinel 0', shape: 'decision' },
      { id: 'n4', label: 'sum += num; read next num', detail: 'Accumulate and fetch next', shape: 'process' },
      { id: 'n5', label: 'Print Sum & End', detail: 'Return 0', shape: 'end' },
    ],
    sampleInput: '10 25 -5 12 0',
    sampleOutput: 'Sum = 42',
    dryRun: [
      'Read 10 (!=0): sum = 10.',
      'Read 25 (!=0): sum = 35.',
      'Read -5 (!=0): sum = 30.',
      'Read 12 (!=0): sum = 42.',
      'Read 0 (==0): loop ends -> prints "Sum = 42".',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    long long num, sum = 0;
    printf("Enter a number (enter zero to stop): ");
    while (scanf("%lld", &num) == 1 && num != 0) {
        sum += num;
        printf("Enter a number (enter zero to stop): ");
    }
    printf("Sum = %lld\\n", sum);
    return 0;
}`,
    solutionExplanation:
      'Checking num != 0 in the while condition cleanly terminates the loop when the sentinel 0 is entered, even if 0 is the very first input.',
    requiredConstruct: 'while',
    judgeCases: [
      {
        label: 'Mixed integers ending in 0',
        stdin: '10 25 -5 12 0\n',
        expectedStdout: 'Sum = 42',
        matchType: 'number_exact',
        expectedNumbers: [42],
      },
      {
        label: 'Immediate 0 boundary',
        stdin: '0\n',
        expectedStdout: 'Sum = 0',
        isHidden: true,
        matchType: 'number_exact',
        expectedNumbers: [0],
      },
    ],
  },
  {
    id: '05_while_loop_11',
    number: 50,
    topicId: '05_while_loop',
    topicName: 'While Loop',
    sourceRef: 'Topic 05 · Q11',
    title: 'Count Positive and Negative Inputs Until 0',
    originalStatement:
      'Repeatedly accept numbers and count how many positive and negative numbers are entered. Stop when 0 is entered.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Read integers until 0 is entered. Increment a positive counter when num > 0 and a negative counter when num < 0, then print both counts.',
    inputFormat: 'A sequence of integers terminated by 0.',
    outputFormat: 'Print "Positive = <p>, Negative = <n>".',
    algorithm: [
      'Start and initialize pos = 0, neg = 0.',
      'Read integer num in a while loop until num == 0.',
      'If num > 0 increment pos; else increment neg.',
      'Print pos and neg and stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'pos = 0, neg = 0', shape: 'start' },
      { id: 'n2', label: 'Read num', detail: 'Read integer from stdin', shape: 'process' },
      { id: 'n3', label: 'while (num != 0)', detail: 'Stop when 0 entered', shape: 'decision' },
      { id: 'n4', label: 'num > 0 ? pos++ : neg++', detail: 'Update counters', shape: 'process' },
      { id: 'n5', label: 'Print Counts & End', detail: 'Return 0', shape: 'end' },
    ],
    sampleInput: '4 -2 9 -7 -1 0',
    sampleOutput: 'Positive = 2, Negative = 3',
    dryRun: [
      '4 -> pos=1; -2 -> neg=1; 9 -> pos=2; -7 -> neg=2; -1 -> neg=3.',
      '0 ends the loop -> prints "Positive = 2, Negative = 3".',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    int num, pos = 0, neg = 0;
    printf("Enter a number (enter zero to stop): ");
    while (scanf("%d", &num) == 1 && num != 0) {
        if (num > 0) {
            pos++;
        } else {
            neg++;
        }
        printf("Enter a number (enter zero to stop): ");
    }
    printf("Positive = %d, Negative = %d\\n", pos, neg);
    return 0;
}`,
    solutionExplanation:
      'Because 0 terminates the while loop before entering the body, every number counted inside is strictly positive or strictly negative.',
    requiredConstruct: 'while',
    judgeCases: [
      {
        label: '2 positive, 3 negative',
        stdin: '4 -2 9 -7 -1 0\n',
        expectedStdout: 'Positive = 2, Negative = 3',
        matchType: 'number_sequence',
        expectedNumbers: [2, 3],
      },
      {
        label: 'All positive',
        stdin: '5 8 12 0\n',
        expectedStdout: 'Positive = 3, Negative = 0',
        isHidden: true,
        matchType: 'number_sequence',
        expectedNumbers: [3, 0],
      },
    ],
  },
  {
    id: '05_while_loop_12',
    number: 51,
    topicId: '05_while_loop',
    topicName: 'While Loop',
    sourceRef: 'Topic 05 · Q12',
    title: 'Largest Digit in an Integer (While Loop)',
    originalStatement: 'Find the largest digit present in a given integer.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Extract each digit of the integer using % 10 inside a while loop and track the maximum digit seen (0–9).',
    inputFormat: 'A single integer n.',
    outputFormat: 'Print "Largest digit = <digit>".',
    algorithm: [
      'Start and read integer n.',
      'Convert negative n to positive magnitude and initialize maxDigit = 0.',
      'While n > 0: extract d = n % 10; if d > maxDigit update maxDigit = d; divide n /= 10.',
      'Print maxDigit and stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'maxDigit = 0', shape: 'start' },
      { id: 'n2', label: 'Input n; n = |n|', detail: 'Read integer', shape: 'process' },
      { id: 'n3', label: 'while (n > 0)', detail: 'Inspect each digit', shape: 'decision' },
      { id: 'n4', label: 'if (n%10 > maxDigit) update', detail: 'Track max digit, n /= 10', shape: 'process' },
      { id: 'n5', label: 'Print Largest Digit & End', detail: 'Return 0', shape: 'end' },
    ],
    sampleInput: '49271',
    sampleOutput: 'Largest digit = 9',
    dryRun: [
      'n = 49271, maxDigit = 0.',
      'Digits checked: 1 -> max=1; 7 -> max=7; 2 -> max=7; 9 -> max=9; 4 -> max=9.',
      'Prints "Largest digit = 9".',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    long long n;
    int maxDigit = 0;
    printf("Enter an integer: ");
    if (scanf("%lld", &n) != 1) {
        return 0;
    }
    if (n < 0) {
        n = -n;
    }
    while (n > 0) {
        int d = (int)(n % 10);
        if (d > maxDigit) {
            maxDigit = d;
        }
        n /= 10;
    }
    printf("Largest digit = %d\\n", maxDigit);
    return 0;
}`,
    solutionExplanation:
      'Initializing maxDigit = 0 handles both multi-digit integers and the input 0 directly.',
    requiredConstruct: 'while',
    judgeCases: [
      {
        label: 'Largest digit 9',
        stdin: '49271\n',
        expectedStdout: 'Largest digit = 9',
        matchType: 'number_exact',
        expectedNumbers: [9],
      },
      {
        label: 'Zero boundary',
        stdin: '0\n',
        expectedStdout: 'Largest digit = 0',
        isHidden: true,
        matchType: 'number_exact',
        expectedNumbers: [0],
      },
      {
        label: 'Negative integer',
        stdin: '-384\n',
        expectedStdout: 'Largest digit = 8',
        isHidden: true,
        matchType: 'number_exact',
        expectedNumbers: [8],
      },
    ],
  },
  {
    id: '05_while_loop_13',
    number: 52,
    topicId: '05_while_loop',
    topicName: 'While Loop',
    sourceRef: 'Topic 05 · Q13',
    title: 'Armstrong Number Check (While Loop)',
    originalStatement: 'Determine whether a given number is an Armstrong number.',
    difficulty: 'Medium',
    status: 'ready',
    problemExplanation:
      'A k-digit non-negative integer is an Armstrong (narcissistic) number if the sum of its digits each raised to the k-th power equals the number itself (e.g., 153 = 1^3 + 5^3 + 3^3, 9474 = 9^4 + 4^4 + 7^4 + 4^4).',
    inputFormat: 'A single integer n.',
    outputFormat: 'Print "Armstrong number" or "Not an Armstrong number".',
    algorithm: [
      'Start and read integer n.',
      'If n < 0, print "Not an Armstrong number".',
      'Count digits k of n using a while loop (with k = 1 if n == 0).',
      'Copy t = n, sum = 0. While t > 0, compute digit^k via integer multiplication and add to sum, then t /= 10.',
      'Compare sum == n and print result.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'Begin execution', shape: 'start' },
      { id: 'n2', label: 'Count digits k', detail: 'while loop on copy of n', shape: 'process' },
      { id: 'n3', label: 'Sum digit^k', detail: 'while (t > 0) accumulate digit^k', shape: 'process' },
      { id: 'n4', label: 'Is sum == n?', detail: 'Compare against original n', shape: 'decision' },
      { id: 'n5', label: 'Print Result & End', detail: 'Armstrong / Not Armstrong', shape: 'end' },
    ],
    sampleInput: '153',
    sampleOutput: 'Armstrong number',
    dryRun: [
      'n = 153 -> digit count k = 3.',
      'Digits: 3^3 = 27, 5^3 = 125, 1^3 = 1 -> sum = 27 + 125 + 1 = 153.',
      '153 == 153 is true -> prints "Armstrong number".',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    long long n, temp, sum = 0;
    int digits = 0;
    printf("Enter a number: ");
    if (scanf("%lld", &n) != 1) {
        return 0;
    }
    if (n < 0) {
        printf("Not an Armstrong number\\n");
        return 0;
    }
    temp = n;
    if (temp == 0) {
        digits = 1;
    } else {
        while (temp > 0) {
            digits++;
            temp /= 10;
        }
    }
    temp = n;
    while (temp > 0) {
        long long d = temp % 10;
        long long p = 1;
        int c = 0;
        while (c < digits) {
            p *= d;
            c++;
        }
        sum += p;
        temp /= 10;
    }
    if (sum == n) {
        printf("Armstrong number\\n");
    } else {
        printf("Not an Armstrong number\\n");
    }
    return 0;
}`,
    solutionExplanation:
      'Using exact integer multiplication for digit^digits avoids floating-point rounding inaccuracies from pow().',
    requiredConstruct: 'while',
    judgeCases: [
      {
        label: '3-digit Armstrong 153',
        stdin: '153\n',
        expectedStdout: 'Armstrong number',
        matchType: 'text_keywords',
        requiredKeywords: ['armstrong'],
        forbiddenKeywords: ['not an armstrong', 'not armstrong'],
      },
      {
        label: '4-digit Armstrong 9474',
        stdin: '9474\n',
        expectedStdout: 'Armstrong number',
        isHidden: true,
        matchType: 'text_keywords',
        requiredKeywords: ['armstrong'],
        forbiddenKeywords: ['not an armstrong', 'not armstrong'],
      },
      {
        label: 'Non-Armstrong 125',
        stdin: '125\n',
        expectedStdout: 'Not an Armstrong number',
        isHidden: true,
        matchType: 'text_keywords',
        requiredKeywords: ['not'],
      },
    ],
  },
  {
    id: '05_while_loop_14',
    number: 53,
    topicId: '05_while_loop',
    topicName: 'While Loop',
    sourceRef: 'Topic 05 · Q14',
    title: 'LCM of Two Numbers (While Loop)',
    originalStatement: 'Find the LCM of two numbers using a while loop.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Find the Least Common Multiple (smallest positive integer divisible by both a and b) using a while loop.',
    inputFormat: 'Two positive integers a and b.',
    outputFormat: 'Print "LCM = <value>".',
    algorithm: [
      'Start and read integers a and b.',
      'Start lcm = (a > b) ? a : b.',
      'While (lcm % a != 0 || lcm % b != 0), increment lcm++ (or compute via GCD in a while loop).',
      'Print lcm and stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'Begin execution', shape: 'start' },
      { id: 'n2', label: 'Input a, b; m = max(a, b)', detail: 'Start from larger value', shape: 'process' },
      { id: 'n3', label: 'while (m%a != 0 || m%b != 0)', detail: 'Check common multiple', shape: 'decision' },
      { id: 'n4', label: 'm++', detail: 'Advance candidate', shape: 'process' },
      { id: 'n5', label: 'Print LCM & End', detail: 'Display LCM', shape: 'end' },
    ],
    sampleInput: '12 18',
    sampleOutput: 'LCM = 36',
    dryRun: [
      'a = 12, b = 18, m = 18.',
      '18 % 12 != 0 -> increments up until m = 36.',
      '36 % 12 == 0 && 36 % 18 == 0 -> stops and prints "LCM = 36".',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    int a, b;
    long long m;
    printf("Enter first positive integer: ");
    if (scanf("%d", &a) != 1) {
        return 0;
    }
    printf("Enter second positive integer: ");
    if (scanf("%d", &b) != 1) {
        return 0;
    }
    if (a <= 0 || b <= 0) {
        printf("LCM = 0\\n");
        return 0;
    }
    if (a > b) {
        m = a;
    } else {
        m = b;
    }
    while (m % a != 0 || m % b != 0) {
        m++;
    }
    printf("LCM = %lld\\n", m);
    return 0;
}`,
    solutionExplanation:
      'Starting at max(a, b) and testing divisibility in a while loop finds the exact smallest common multiple.',
    requiredConstruct: 'while',
    judgeCases: [
      {
        label: 'LCM(12, 18)',
        stdin: '12 18\n',
        expectedStdout: 'LCM = 36',
        matchType: 'number_exact',
        expectedNumbers: [36],
      },
      {
        label: 'Coprime numbers LCM(7, 5)',
        stdin: '7 5\n',
        expectedStdout: 'LCM = 35',
        isHidden: true,
        matchType: 'number_exact',
        expectedNumbers: [35],
      },
      {
        label: 'One divides other LCM(6, 24)',
        stdin: '6 24\n',
        expectedStdout: 'LCM = 24',
        isHidden: true,
        matchType: 'number_exact',
        expectedNumbers: [24],
      },
    ],
  },
  {
    id: '05_while_loop_15',
    number: 54,
    topicId: '05_while_loop',
    topicName: 'While Loop',
    sourceRef: 'Topic 05 · Q15',
    title: 'Keep Reading Until a Prime Number is Entered',
    originalStatement:
      'Repeatedly ask the user to enter a number until a prime number is entered.',
    difficulty: 'Medium',
    status: 'ready',
    problemExplanation:
      'Continuously read integers inside a while loop. If the number is not prime, report that it is not prime and continue asking; as soon as a prime number is entered, display it and stop.',
    inputFormat: 'One or more integers ending with a prime integer.',
    outputFormat: 'Messages for non-prime attempts followed by "Prime number entered: <n>".',
    algorithm: [
      'Start.',
      'Enter a while loop reading integer n.',
      'Check primality of n using a while loop from i = 2 while i * i <= n.',
      'If n is prime, print "Prime number entered: <n>" and break.',
      'Otherwise print "<n> is not prime" and repeat for the next input.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'Begin input loop', shape: 'start' },
      { id: 'n2', label: 'Read n', detail: 'while (scanf("%d", &n) == 1)', shape: 'process' },
      { id: 'n3', label: 'Is n prime?', detail: 'Test divisors i*i <= n via while', shape: 'decision' },
      { id: 'n4', label: 'Not prime -> repeat', detail: 'Print not prime and read next n', shape: 'process' },
      { id: 'n5', label: 'Print Prime & End', detail: 'Stop once prime is entered', shape: 'end' },
    ],
    sampleInput: '1 4 9 13',
    sampleOutput: '1 is not prime\n4 is not prime\n9 is not prime\nPrime number entered: 13',
    dryRun: [
      'Read 1 -> < 2 (not prime) -> continue.',
      'Read 4 -> divisible by 2 (not prime) -> continue.',
      'Read 9 -> divisible by 3 (not prime) -> continue.',
      'Read 13 -> prime! Print "Prime number entered: 13" and exit.',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    int n;
    printf("Enter a number: ");
    while (scanf("%d", &n) == 1) {
        int isPrime = 1;
        if (n < 2) {
            isPrime = 0;
        } else {
            int i = 2;
            while (i * i <= n) {
                if (n % i == 0) {
                    isPrime = 0;
                    break;
                }
                i++;
            }
        }
        if (isPrime) {
            printf("Prime number entered: %d\\n", n);
            break;
        } else {
            printf("%d is not prime\\n", n);
            printf("Enter a number: ");
        }
    }
    return 0;
}`,
    solutionExplanation:
      'Uses nested while loops: the outer while reads numbers until a prime is found, and the inner while tests primality.',
    requiredConstruct: 'while',
    judgeCases: [
      {
        label: 'Stops at 4th input 13',
        stdin: '1 4 9 13\n',
        expectedStdout: '1 is not prime\n4 is not prime\n9 is not prime\nPrime number entered: 13',
        matchType: 'number_exact',
        expectedNumbers: [13],
      },
      {
        label: 'First number is already prime',
        stdin: '7 10\n',
        expectedStdout: 'Prime number entered: 7',
        isHidden: true,
        matchType: 'number_exact',
        expectedNumbers: [7],
        failureHint: 'Stop immediately once the first prime (7) is entered without reading 10.',
      },
    ],
  },

  // =========================================================
  // TOPIC 06: DO-WHILE LOOP (11 ready + 1 needs_clarification)
  // =========================================================
  {
    id: '06_do_while_loop_01',
    number: 55,
    topicId: '06_do_while_loop',
    topicName: 'Do-While Loop',
    sourceRef: 'Topic 06 · Q1',
    title: 'Print Even Numbers from 1 to 50 (Do-While Loop)',
    originalStatement: 'Print all even numbers from 1 to 50 using a do-while loop.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Use a do-while loop starting at 2 and stepping by 2 up to 50 to display all even numbers between 1 and 50.',
    inputFormat: 'No input required.',
    outputFormat: 'Even integers from 2 to 50 separated by spaces.',
    algorithm: [
      'Start and initialize i = 2.',
      'Execute do { print i; i += 2; } while (i <= 50);.',
      'Print newline and stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'Initialize i = 2', shape: 'start' },
      { id: 'n2', label: 'Print i & i += 2', detail: 'Execute loop body first', shape: 'process' },
      { id: 'n3', label: 'Is i <= 50?', detail: 'Exit-controlled do-while check', shape: 'decision' },
      { id: 'n4', label: 'End', detail: 'Return 0', shape: 'end' },
    ],
    sampleInput: '(No input required)',
    sampleOutput:
      '2 4 6 8 10 12 14 16 18 20 22 24 26 28 30 32 34 36 38 40 42 44 46 48 50',
    dryRun: [
      'i = 2 -> prints 2, i becomes 4 (4 <= 50 true).',
      '... -> i = 50 -> prints 50, i becomes 52 (52 <= 50 false -> loop ends).',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    int i = 2;
    do {
        if (i > 2) {
            printf(" ");
        }
        printf("%d", i);
        i += 2;
    } while (i <= 50);
    printf("\\n");
    return 0;
}`,
    solutionExplanation:
      'The do-while body executes at least once before evaluating while (i <= 50);.',
    requiredConstruct: 'do_while',
    judgeCases: [
      {
        label: 'Even numbers 2..50',
        stdin: '\n',
        expectedStdout:
          '2 4 6 8 10 12 14 16 18 20 22 24 26 28 30 32 34 36 38 40 42 44 46 48 50',
        matchType: 'number_sequence',
        expectedNumbers: Array.from({ length: 25 }, (_, idx) => (idx + 1) * 2),
      },
    ],
  },
  {
    id: '06_do_while_loop_02',
    number: 56,
    topicId: '06_do_while_loop',
    topicName: 'Do-While Loop',
    sourceRef: 'Topic 06 · Q2',
    title: 'Sum of First N Natural Numbers (Do-While Loop)',
    originalStatement:
      'Find the sum of the first N natural numbers using a do-while loop.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Read N and compute 1 + 2 + ... + N using a do-while loop (guarding N <= 0 cleanly).',
    inputFormat: 'A single integer N.',
    outputFormat: 'Print "Sum = <value>".',
    algorithm: [
      'Start and read integer n.',
      'Initialize sum = 0 and i = 1.',
      'If n >= 1, run do { sum += i; i++; } while (i <= n);.',
      'Print sum and stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'sum = 0, i = 1', shape: 'start' },
      { id: 'n2', label: 'Input n', detail: 'Read N', shape: 'process' },
      { id: 'n3', label: 'sum += i; i++', detail: 'Inside do block (if n >= 1)', shape: 'process' },
      { id: 'n4', label: 'while (i <= n)', detail: 'Repeat until i exceeds n', shape: 'decision' },
      { id: 'n5', label: 'Print Sum & End', detail: 'Return 0', shape: 'end' },
    ],
    sampleInput: '10',
    sampleOutput: 'Sum = 55',
    dryRun: [
      'n = 10, i = 1, sum = 0.',
      'do-while adds 1, 2, ..., 10 while i <= 10 -> sum = 55.',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    int n, i = 1;
    long long sum = 0;
    printf("Enter a positive integer: ");
    if (scanf("%d", &n) != 1) {
        return 0;
    }
    if (n >= 1) {
        do {
            sum += i;
            i++;
        } while (i <= n);
    }
    printf("Sum = %lld\\n", sum);
    return 0;
}`,
    solutionExplanation:
      'Guarding with if (n >= 1) prevents the exit-controlled do-while from adding 1 when N is 0.',
    requiredConstruct: 'do_while',
    judgeCases: [
      {
        label: 'N = 10',
        stdin: '10\n',
        expectedStdout: 'Sum = 55',
        matchType: 'number_exact',
        expectedNumbers: [55],
      },
      {
        label: 'N = 0 boundary',
        stdin: '0\n',
        expectedStdout: 'Sum = 0',
        isHidden: true,
        matchType: 'number_exact',
        expectedNumbers: [0],
      },
    ],
  },
  {
    id: '06_do_while_loop_03',
    number: 57,
    topicId: '06_do_while_loop',
    topicName: 'Do-While Loop',
    sourceRef: 'Topic 06 · Q3',
    title: 'Factorial of a Number (Do-While Loop)',
    originalStatement: 'Find the factorial of a number using a do-while loop.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Compute n! using a do-while loop while handling n = 0 (1) and n < 0 safely.',
    inputFormat: 'A single integer n.',
    outputFormat: 'Print "Factorial = <value>" or negative error message.',
    algorithm: [
      'Start and read integer n.',
      'If n < 0, print negative error and exit.',
      'Initialize fact = 1, i = 1.',
      'If n >= 1, execute do { fact *= i; i++; } while (i <= n);.',
      'Print fact and stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'fact = 1, i = 1', shape: 'start' },
      { id: 'n2', label: 'Input n', detail: 'Read integer n', shape: 'process' },
      { id: 'n3', label: 'n >= 1?', detail: 'Skip loop if n == 0', shape: 'decision' },
      { id: 'n4', label: 'do { fact *= i; i++; } while (i <= n)', detail: 'Multiply up to n', shape: 'process' },
      { id: 'n5', label: 'Print Factorial & End', detail: 'Return 0', shape: 'end' },
    ],
    sampleInput: '5',
    sampleOutput: 'Factorial = 120',
    dryRun: [
      'n = 5, fact = 1, i = 1.',
      'do-while multiplies 1, 2, 3, 4, 5 -> fact = 120.',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    int n, i = 1;
    unsigned long long fact = 1;
    printf("Enter a number: ");
    if (scanf("%d", &n) != 1) {
        return 0;
    }
    if (n < 0) {
        printf("Factorial is not defined for negative integers\\n");
        return 0;
    }
    if (n >= 1) {
        do {
            fact *= (unsigned long long)i;
            i++;
        } while (i <= n);
    }
    printf("Factorial = %llu\\n", fact);
    return 0;
}`,
    solutionExplanation:
      'Uses a true do-while loop to accumulate the factorial product.',
    requiredConstruct: 'do_while',
    judgeCases: [
      {
        label: 'Factorial of 5',
        stdin: '5\n',
        expectedStdout: 'Factorial = 120',
        matchType: 'number_exact',
        expectedNumbers: [120],
      },
      {
        label: 'Factorial of 0 boundary',
        stdin: '0\n',
        expectedStdout: 'Factorial = 1',
        isHidden: true,
        matchType: 'number_exact',
        expectedNumbers: [1],
      },
    ],
  },
  {
    id: '06_do_while_loop_04',
    number: 58,
    topicId: '06_do_while_loop',
    topicName: 'Do-While Loop',
    sourceRef: 'Topic 06 · Q4',
    title: 'Multiplication Table (Do-While Loop)',
    originalStatement:
      'Print the multiplication table of a given number using a do-while loop.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Read integer n and print n x 1 through n x 10 using a do-while loop.',
    inputFormat: 'A single integer n.',
    outputFormat: '10 lines showing n x i = n * i.',
    algorithm: [
      'Start and read integer n.',
      'Set i = 1.',
      'Execute do { printf("%d x %d = %d\\n", n, i, n * i); i++; } while (i <= 10);.',
      'Stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'i = 1', shape: 'start' },
      { id: 'n2', label: 'Input n', detail: 'Read integer n', shape: 'process' },
      { id: 'n3', label: 'Print n x i = n*i; i++', detail: 'Inside do block', shape: 'process' },
      { id: 'n4', label: 'while (i <= 10)', detail: 'Repeat 10 times', shape: 'decision' },
      { id: 'n5', label: 'End', detail: 'Return 0', shape: 'end' },
    ],
    sampleInput: '6',
    sampleOutput:
      '6 x 1 = 6\n6 x 2 = 12\n6 x 3 = 18\n6 x 4 = 24\n6 x 5 = 30\n6 x 6 = 36\n6 x 7 = 42\n6 x 8 = 48\n6 x 9 = 54\n6 x 10 = 60',
    dryRun: [
      'n = 6, i = 1.',
      'Prints 6 x 1 = 6 ... up to 6 x 10 = 60, then i = 11 ends the do-while loop.',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    int n, i = 1;
    printf("Enter a number: ");
    if (scanf("%d", &n) != 1) {
        return 0;
    }
    do {
        printf("%d x %d = %d\\n", n, i, n * i);
        i++;
    } while (i <= 10);
    return 0;
}`,
    solutionExplanation:
      'A do-while loop always prints at least row 1 and continues through i == 10.',
    requiredConstruct: 'do_while',
    judgeCases: [
      {
        label: 'Table of 6',
        stdin: '6\n',
        expectedStdout:
          '6 x 1 = 6\n6 x 2 = 12\n6 x 3 = 18\n6 x 4 = 24\n6 x 5 = 30\n6 x 6 = 36\n6 x 7 = 42\n6 x 8 = 48\n6 x 9 = 54\n6 x 10 = 60',
        matchType: 'number_sequence',
        expectedNumbers: [6, 1, 6, 6, 2, 12, 6, 3, 18, 6, 4, 24, 6, 5, 30, 6, 6, 36, 6, 7, 42, 6, 8, 48, 6, 9, 54, 6, 10, 60],
      },
    ],
  },
  {
    id: '06_do_while_loop_05',
    number: 59,
    topicId: '06_do_while_loop',
    topicName: 'Do-While Loop',
    sourceRef: 'Topic 06 · Q5',
    title: 'Reverse Digits of an Integer (Do-While Loop)',
    originalStatement: 'Reverse the digits of an integer using a do-while loop.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Reverse an integer using a do-while loop while preserving sign and handling 0 properly.',
    inputFormat: 'A single integer n.',
    outputFormat: 'Print "Reverse = <value>".',
    algorithm: [
      'Start and read integer n.',
      'Set t = |n| and rev = 0.',
      'Execute do { rev = rev * 10 + (t % 10); t /= 10; } while (t > 0);.',
      'If n < 0, negate rev, print rev, and stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'rev = 0', shape: 'start' },
      { id: 'n2', label: 'Input n; t = |n|', detail: 'Store magnitude', shape: 'process' },
      { id: 'n3', label: 'rev = rev*10 + t%10; t /= 10', detail: 'Inside do block', shape: 'process' },
      { id: 'n4', label: 'while (t > 0)', detail: 'Repeat while digits remain', shape: 'decision' },
      { id: 'n5', label: 'Print Reverse & End', detail: 'Restore sign and print', shape: 'end' },
    ],
    sampleInput: '4321',
    sampleOutput: 'Reverse = 1234',
    dryRun: [
      'n = 4321, t = 4321, rev = 0.',
      'do-while produces rev = 1234 when t drops to 0.',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    int n;
    long long t, rev = 0;
    printf("Enter an integer: ");
    if (scanf("%d", &n) != 1) {
        return 0;
    }
    if (n < 0) {
        t = -(long long)n;
    } else {
        t = (long long)n;
    }
    do {
        rev = rev * 10 + (t % 10);
        t /= 10;
    } while (t > 0);
    if (n < 0) {
        rev = -rev;
    }
    printf("Reverse = %lld\\n", rev);
    return 0;
}`,
    solutionExplanation:
      'When n = 0, the do-while body runs once producing rev = 0 without needing a separate if branch.',
    requiredConstruct: 'do_while',
    judgeCases: [
      {
        label: '4321 -> 1234',
        stdin: '4321\n',
        expectedStdout: 'Reverse = 1234',
        matchType: 'number_exact',
        expectedNumbers: [1234],
      },
      {
        label: 'Zero boundary',
        stdin: '0\n',
        expectedStdout: 'Reverse = 0',
        isHidden: true,
        matchType: 'number_exact',
        expectedNumbers: [0],
      },
      {
        label: 'Negative -71',
        stdin: '-71\n',
        expectedStdout: 'Reverse = -17',
        isHidden: true,
        matchType: 'number_exact',
        expectedNumbers: [-17],
      },
    ],
  },
  {
    id: '06_do_while_loop_06',
    number: 60,
    topicId: '06_do_while_loop',
    topicName: 'Do-While Loop',
    sourceRef: 'Topic 06 · Q6',
    title: 'Sum of Digits (Do-While Loop)',
    originalStatement: 'Find the sum of digits of a number using a do-while loop.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Use a do-while loop to sum the digits of an integer.',
    inputFormat: 'A single integer n.',
    outputFormat: 'Print "Sum of digits = <value>".',
    algorithm: [
      'Start and read integer n.',
      'Take magnitude t = |n| and sum = 0.',
      'Execute do { sum += t % 10; t /= 10; } while (t > 0);.',
      'Print sum and stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'sum = 0', shape: 'start' },
      { id: 'n2', label: 'Input n; t = |n|', detail: 'Normalize negative sign', shape: 'process' },
      { id: 'n3', label: 'sum += t%10; t /= 10', detail: 'Inside do block', shape: 'process' },
      { id: 'n4', label: 'while (t > 0)', detail: 'Continue while digits remain', shape: 'decision' },
      { id: 'n5', label: 'Print Sum & End', detail: 'Return 0', shape: 'end' },
    ],
    sampleInput: '678',
    sampleOutput: 'Sum of digits = 21',
    dryRun: [
      't = 678, sum = 0.',
      'Pass 1: sum=8, t=67; Pass 2: sum=15, t=6; Pass 3: sum=21, t=0 -> exits.',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    long long n, t;
    int sum = 0;
    printf("Enter an integer: ");
    if (scanf("%lld", &n) != 1) {
        return 0;
    }
    if (n < 0) {
        t = -n;
    } else {
        t = n;
    }
    do {
        sum += (int)(t % 10);
        t /= 10;
    } while (t > 0);
    printf("Sum of digits = %d\\n", sum);
    return 0;
}`,
    solutionExplanation:
      'Executes at least once for 0 (giving 0) and loops until t reaches 0 for multi-digit numbers.',
    requiredConstruct: 'do_while',
    judgeCases: [
      {
        label: '678 -> 21',
        stdin: '678\n',
        expectedStdout: 'Sum of digits = 21',
        matchType: 'number_exact',
        expectedNumbers: [21],
      },
      {
        label: 'Zero boundary',
        stdin: '0\n',
        expectedStdout: 'Sum of digits = 0',
        isHidden: true,
        matchType: 'number_exact',
        expectedNumbers: [0],
      },
    ],
  },
  {
    id: '06_do_while_loop_07',
    number: 61,
    topicId: '06_do_while_loop',
    topicName: 'Do-While Loop',
    sourceRef: 'Topic 06 · Q7',
    title: 'Palindrome Number Check (Do-While Loop)',
    originalStatement: 'Check whether a number is a palindrome using a do-while loop.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Reverse a copy of the number using a do-while loop and check whether it equals the original non-negative integer.',
    inputFormat: 'A single integer n.',
    outputFormat: 'Print "Palindrome" or "Not palindrome".',
    algorithm: [
      'Start and read integer n.',
      'If n < 0, print "Not palindrome" and exit.',
      'Set t = n, rev = 0 and run do { rev = rev * 10 + (t % 10); t /= 10; } while (t > 0);.',
      'Compare rev == n and print "Palindrome" or "Not palindrome".',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'Begin execution', shape: 'start' },
      { id: 'n2', label: 'Input n; t = n, rev = 0', detail: 'Read integer', shape: 'process' },
      { id: 'n3', label: 'do { reverse digit } while (t > 0)', detail: 'Build rev via do-while', shape: 'process' },
      { id: 'n4', label: 'n >= 0 && rev == n?', detail: 'Check palindrome', shape: 'decision' },
      { id: 'n5', label: 'Print Result & End', detail: 'Return 0', shape: 'end' },
    ],
    sampleInput: '121',
    sampleOutput: 'Palindrome',
    dryRun: [
      'n = 121, t = 121, rev = 0.',
      'do-while computes rev = 121 -> matches n -> "Palindrome".',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    long long n, t, rev = 0;
    printf("Enter an integer: ");
    if (scanf("%lld", &n) != 1) {
        return 0;
    }
    if (n >= 0) {
        t = n;
        do {
            rev = rev * 10 + (t % 10);
            t /= 10;
        } while (t > 0);
    }
    if (n >= 0 && n == rev) {
        printf("Palindrome\\n");
    } else {
        printf("Not palindrome\\n");
    }
    return 0;
}`,
    solutionExplanation:
      'Reverses digits inside a do-while loop and confirms n >= 0 && n == rev.',
    requiredConstruct: 'do_while',
    judgeCases: [
      {
        label: 'Palindrome 121',
        stdin: '121\n',
        expectedStdout: 'Palindrome',
        matchType: 'text_keywords',
        requiredKeywords: ['palindrome'],
        forbiddenKeywords: ['not palindrome', 'not a palindrome'],
      },
      {
        label: 'Non-palindrome 245',
        stdin: '245\n',
        expectedStdout: 'Not palindrome',
        isHidden: true,
        matchType: 'text_keywords',
        requiredKeywords: ['not'],
      },
    ],
  },
  {
    id: '06_do_while_loop_08',
    number: 62,
    topicId: '06_do_while_loop',
    topicName: 'Do-While Loop',
    sourceRef: 'Topic 06 · Q8',
    title: 'Fibonacci Series (Do-While Loop)',
    originalStatement: 'Generate the Fibonacci series using a do-while loop.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Read number of terms N (>= 1) and print the first N terms of the Fibonacci series using a do-while loop.',
    inputFormat: 'A single integer N (>= 1).',
    outputFormat: 'First N Fibonacci terms separated by spaces.',
    algorithm: [
      'Start and read integer n.',
      'If n <= 0, return 0.',
      'Set a = 0, b = 1, i = 1.',
      'Run do { print a; update next = a + b, a = b, b = next; i++; } while (i <= n);.',
      'Stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'a=0, b=1, i=1', shape: 'start' },
      { id: 'n2', label: 'Input n', detail: 'Read number of terms', shape: 'process' },
      { id: 'n3', label: 'Print a & advance a, b', detail: 'Inside do block', shape: 'process' },
      { id: 'n4', label: 'while (i <= n)', detail: 'Exit-controlled loop check', shape: 'decision' },
      { id: 'n5', label: 'End', detail: 'Return 0', shape: 'end' },
    ],
    sampleInput: '6',
    sampleOutput: '0 1 1 2 3 5',
    dryRun: [
      'n = 6, a = 0, b = 1, i = 1.',
      '6 passes print 0 1 1 2 3 5 before i = 7 fails i <= 6.',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    int n, i = 1;
    long long a = 0, b = 1;
    printf("Enter number of terms: ");
    if (scanf("%d", &n) != 1 || n <= 0) {
        return 0;
    }
    do {
        if (i > 1) {
            printf(" ");
        }
        printf("%lld", a);
        long long next = a + b;
        a = b;
        b = next;
        i++;
    } while (i <= n);
    printf("\\n");
    return 0;
}`,
    solutionExplanation:
      'Guarantees at least term 1 (0) is printed when n >= 1 and repeats until N terms are produced.',
    requiredConstruct: 'do_while',
    judgeCases: [
      {
        label: '6 terms',
        stdin: '6\n',
        expectedStdout: '0 1 1 2 3 5',
        matchType: 'number_sequence',
        expectedNumbers: [0, 1, 1, 2, 3, 5],
      },
      {
        label: '1 term boundary',
        stdin: '1\n',
        expectedStdout: '0',
        isHidden: true,
        matchType: 'number_sequence',
        expectedNumbers: [0],
      },
    ],
  },
  {
    id: '06_do_while_loop_09',
    number: 63,
    topicId: '06_do_while_loop',
    topicName: 'Do-While Loop',
    sourceRef: 'Topic 06 · Q9',
    title: 'Menu-Driven Calculator Using Do-While',
    originalStatement:
      'Create a menu-driven calculator using do-while. Continue displaying the menu until Exit is selected.',
    difficulty: 'Medium',
    status: 'ready',
    problemExplanation:
      'Build a repeating calculator menu with options: 1. Add, 2. Subtract, 3. Multiply, 4. Divide, 5. Exit. Keep looping with do-while until option 5 is chosen.',
    inputFormat: 'Menu choice (1–5); for choices 1–4 followed by two numbers a and b.',
    outputFormat: 'Computed result for each calculation and exit confirmation when 5 is selected.',
    algorithm: [
      'Start and declare choice, a, b.',
      'Enter do { ... } while (choice != 5);.',
      'Read choice; if choice is 1..4 read a and b and compute using switch-case (checking b != 0 for division).',
      'When choice == 5, print exit message and terminate.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'Begin calculator loop', shape: 'start' },
      { id: 'n2', label: 'Read choice & switch', detail: '1:+ 2:- 3:* 4:/ 5:Exit', shape: 'process' },
      { id: 'n3', label: 'Perform operation', detail: 'Read a, b and print result', shape: 'process' },
      { id: 'n4', label: 'while (choice != 5)', detail: 'Repeat until Exit selected', shape: 'decision' },
      { id: 'n5', label: 'End', detail: 'Return 0', shape: 'end' },
    ],
    sampleInput: '1 10 5 3 4 6 5',
    sampleOutput: 'Result = 15.00\nResult = 24.00\nExiting calculator',
    dryRun: [
      'Choice 1 with 10, 5 -> prints 15.00 (1 != 5 -> repeat).',
      'Choice 3 with 4, 6 -> prints 24.00 (3 != 5 -> repeat).',
      'Choice 5 -> prints "Exiting calculator", while (5 != 5) is false -> stop.',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    int choice = 5;
    double a, b;

    do {
        printf("Enter choice: ");
        if (scanf("%d", &choice) != 1) {
            break;
        }
        switch (choice) {
            case 1:
                printf("Enter first number: ");
                if (scanf("%lf", &a) == 1) {
                    printf("Enter second number: ");
                    if (scanf("%lf", &b) == 1) {
                        printf("Result = %.2f\\n", a + b);
                    }
                }
                break;
            case 2:
                printf("Enter first number: ");
                if (scanf("%lf", &a) == 1) {
                    printf("Enter second number: ");
                    if (scanf("%lf", &b) == 1) {
                        printf("Result = %.2f\\n", a - b);
                    }
                }
                break;
            case 3:
                printf("Enter first number: ");
                if (scanf("%lf", &a) == 1) {
                    printf("Enter second number: ");
                    if (scanf("%lf", &b) == 1) {
                        printf("Result = %.2f\\n", a * b);
                    }
                }
                break;
            case 4:
                printf("Enter first number: ");
                if (scanf("%lf", &a) == 1) {
                    printf("Enter second number: ");
                    if (scanf("%lf", &b) == 1) {
                        if (b == 0) {
                            printf("Cannot divide by zero\\n");
                        } else {
                            printf("Result = %.2f\\n", a / b);
                        }
                    }
                }
                break;
            case 5:
                printf("Exiting calculator\\n");
                break;
            default:
                printf("Invalid choice\\n");
                break;
        }
    } while (choice != 5);

    return 0;
}`,
    solutionExplanation:
      'Combines a do-while outer menu loop with a switch dispatcher so the menu runs until option 5 (Exit) is entered.',
    requiredConstruct: 'do_while',
    judgeCases: [
      {
        label: 'Add, Multiply, Exit',
        stdin: '1 10 5 3 4 6 5\n',
        expectedStdout: 'Result = 15.00\nResult = 24.00\nExiting calculator',
        matchType: 'number_sequence',
        expectedNumbers: [15, 24],
      },
      {
        label: 'Subtract, Divide, Exit',
        stdin: '2 20 8 4 9 2 5\n',
        expectedStdout: 'Result = 12.00\nResult = 4.50\nExiting calculator',
        isHidden: true,
        matchType: 'number_sequence',
        expectedNumbers: [12, 4.5],
      },
    ],
  },
  {
    id: '06_do_while_loop_10',
    number: 64,
    topicId: '06_do_while_loop',
    topicName: 'Do-While Loop',
    sourceRef: 'Topic 06 · Q10',
    title: 'Sum Numbers with Continue/Stop Confirmation',
    originalStatement:
      'Accept numbers and find their sum; ask whether the user wants to continue or stop.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Accept an integer, add it to sum, and read a confirmation character (\'y\' to continue, \'n\' to stop) in a do-while loop.',
    inputFormat: 'Alternating pairs of integer and y/n choice (e.g. "12 y 8 y 5 n").',
    outputFormat: 'Print "Total Sum = <sum>".',
    algorithm: [
      'Start and initialize sum = 0.',
      'In a do-while loop: read integer num, add num to sum, then read char choice.',
      'Continue while choice == \'y\' || choice == \'Y\'.',
      'Print sum and stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'sum = 0', shape: 'start' },
      { id: 'n2', label: 'Read num; sum += num', detail: 'Accept number & update sum', shape: 'process' },
      { id: 'n3', label: 'Read choice (y/n)', detail: 'Ask whether to continue', shape: 'process' },
      { id: 'n4', label: "choice == 'y'?", detail: 'while (choice==\'y\' || choice==\'Y\')', shape: 'decision' },
      { id: 'n5', label: 'Print Total Sum & End', detail: 'Return 0', shape: 'end' },
    ],
    sampleInput: '12 y 8 y 5 n',
    sampleOutput: 'Total Sum = 25',
    dryRun: [
      'Pass 1: num=12, sum=12, choice=\'y\' -> continue.',
      'Pass 2: num=8, sum=20, choice=\'y\' -> continue.',
      'Pass 3: num=5, sum=25, choice=\'n\' -> stop -> prints "Total Sum = 25".',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    long long num, sum = 0;
    char choice = 'n';
    do {
        printf("Enter a number: ");
        if (scanf("%lld", &num) != 1) {
            break;
        }
        sum += num;
        printf("Enter y to continue or n to stop: ");
        if (scanf(" %c", &choice) != 1) {
            break;
        }
    } while (choice == 'y' || choice == 'Y');
    printf("Total Sum = %lld\\n", sum);
    return 0;
}`,
    solutionExplanation:
      'The space in " %c" consumes leftover whitespace or newlines before reading the y/n confirmation.',
    requiredConstruct: 'do_while',
    judgeCases: [
      {
        label: 'Three numbers ending with n',
        stdin: '12 y 8 y 5 n\n',
        expectedStdout: 'Total Sum = 25',
        matchType: 'number_exact',
        expectedNumbers: [25],
      },
      {
        label: 'Single number then stop',
        stdin: '40 n\n',
        expectedStdout: 'Total Sum = 40',
        isHidden: true,
        matchType: 'number_exact',
        expectedNumbers: [40],
      },
    ],
  },
  {
    id: '06_do_while_loop_11',
    number: 65,
    topicId: '06_do_while_loop',
    topicName: 'Do-While Loop',
    sourceRef: 'Topic 06 · Q11',
    title: 'Sum Numbers Until User Chooses to Stop (Sentinel 0)',
    originalStatement:
      'Accept numbers and calculate their sum until the user chooses to stop.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Continuously read numbers inside a do-while loop and add them to sum until the user enters 0 to stop.',
    inputFormat: 'A sequence of integers ending with 0.',
    outputFormat: 'Print "Total Sum = <sum>".',
    algorithm: [
      'Start and initialize sum = 0.',
      'Inside a do-while loop, read num and add num to sum.',
      'Repeat while (num != 0);.',
      'Print sum and stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'sum = 0', shape: 'start' },
      { id: 'n2', label: 'Read num; sum += num', detail: 'Inside do block', shape: 'process' },
      { id: 'n3', label: 'while (num != 0)', detail: 'Stop when 0 is entered', shape: 'decision' },
      { id: 'n4', label: 'Print Total Sum & End', detail: 'Return 0', shape: 'end' },
    ],
    sampleInput: '15 20 10 0',
    sampleOutput: 'Total Sum = 45',
    dryRun: [
      'num=15 -> sum=15; num=20 -> sum=35; num=10 -> sum=45; num=0 -> sum=45 and loop stops.',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    long long num = 0, sum = 0;
    do {
        printf("Enter a number (enter zero to stop): ");
        if (scanf("%lld", &num) != 1) {
            break;
        }
        sum += num;
    } while (num != 0);
    printf("Total Sum = %lld\\n", sum);
    return 0;
}`,
    solutionExplanation:
      'Using 0 as the sentinel value works naturally inside do-while because adding 0 leaves sum unchanged before exiting.',
    requiredConstruct: 'do_while',
    judgeCases: [
      {
        label: 'Sum 15 + 20 + 10 then 0',
        stdin: '15 20 10 0\n',
        expectedStdout: 'Total Sum = 45',
        matchType: 'number_exact',
        expectedNumbers: [45],
      },
      {
        label: 'Immediate 0',
        stdin: '0\n',
        expectedStdout: 'Total Sum = 0',
        isHidden: true,
        matchType: 'number_exact',
        expectedNumbers: [0],
      },
    ],
  },
  {
    id: '06_do_while_loop_12',
    number: 66,
    topicId: '06_do_while_loop',
    topicName: 'Do-While Loop',
    sourceRef: 'Topic 06 · Q12',
    title: 'ATM Menu Using Do-While (Screenshot Cut Off)',
    originalStatement:
      'Implement a simple ATM menu using do-while. The screenshot cuts off the list of ATM options.',
    difficulty: 'Medium',
    status: 'needs_clarification',
    clarificationNote:
      'Needs Clarification: The original classroom assignment screenshot cut off the required list of ATM menu options. To stay strictly faithful to your instructor’s requirements, this question is marked as Needs Clarification instead of inventing unverified ATM rules. You can still write and test your own ATM program in Practice mode.',
    problemExplanation:
      'This question is preserved from your classroom set, but the exact ATM menu options were cut off in the original assignment screenshot.',
    inputFormat: 'Pending complete ATM menu specification from instructor.',
    outputFormat: 'Pending complete ATM menu specification from instructor.',
    algorithm: [
      'Display the ATM menu inside a do-while loop.',
      'Read the user’s option choice.',
      'Process the specified ATM options (exact list pending clarification from instructor).',
      'Repeat while the selected option is not Exit.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'Initialize ATM state', shape: 'start' },
      { id: 'n2', label: 'Display Menu & Read Choice', detail: 'Inside do-while body', shape: 'process' },
      { id: 'n3', label: 'Process Option (Clarification Needed)', detail: 'Menu options cut off in source screenshot', shape: 'decision' },
      { id: 'n4', label: 'while (choice != Exit)', detail: 'Repeat until Exit', shape: 'decision' },
      { id: 'n5', label: 'End', detail: 'Return 0', shape: 'end' },
    ],
    sampleInput: 'Clarification needed — exact ATM options not shown in source material.',
    sampleOutput: 'Clarification needed — refer to instructor handout for full option list.',
    dryRun: [
      'Exact ATM option numbers and rules were cut off in the classroom screenshot.',
      'See Switch Case Q8 (Simple ATM Menu) for a complete worked ATM example.',
    ],
    c17Solution: `/* Needs Clarification: The original assignment screenshot cut off the ATM options list.\n * Practice writing a do-while menu in the Practice tab, or review Switch Case Q8.\n */`,
    solutionExplanation:
      'Marked Needs Clarification rather than fabricating unverified requirements from a cropped assignment screenshot.',
    judgeCases: [],
  },
];
